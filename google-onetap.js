// Uplyncio Google One Tap — sign in on uplyncio.com without leaving the site.
// Flow: Google Identity Services prompt -> ID token -> Supabase Auth
// signInWithIdToken equivalent (POST /auth/v1/token?grant_type=id_token).
// Fallback: the existing Supabase OAuth redirect (googleLogin) is kept intact
// and used whenever One Tap is unavailable, blocked, or in cooldown.
// The Google client ID is public by design (it appears in every OAuth URL).
(function () {
  'use strict';
  var GOOGLE_CLIENT_ID = '371948125554-033b1d8f92id1a1k8t0qrb3r1309la3h.apps.googleusercontent.com';
  var SUPABASE_URL = 'https://ridafwpazwqjhimecyyl.supabase.co';
  var SUPABASE_ANON_KEY = 'sb_publishable_WU1giuRq6nM-GbGhZZGJxg_dnWSwYS3';

  // Only run on the real site (Google requires an authorized JS origin).
  if (!/(^|\.)uplyncio\.com$/i.test(location.hostname)) return;
  // Already signed in — no prompt.
  try { if (localStorage.getItem('uplyncio_loggedIn') === '1') return; } catch (e) {}

  function pageRole() {
    if (/publisher/i.test(location.pathname)) return 'publisher';
    if (/buyer/i.test(location.pathname)) return 'buyer';
    return window._selectedRole || localStorage.getItem('uplyncio_oauth_role') || 'buyer';
  }

  // ---- Nonce (Supabase pattern): raw nonce stays here, its SHA-256 hex
  // hash goes to Google, raw nonce goes to Supabase for verification. ----
  function makeNonce() {
    var bytes = new Uint8Array(32);
    crypto.getRandomValues(bytes);
    var raw = btoa(String.fromCharCode.apply(null, bytes))
      .replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
    return crypto.subtle.digest('SHA-256', new TextEncoder().encode(raw)).then(function (buf) {
      var hashed = Array.prototype.map.call(new Uint8Array(buf), function (b) {
        return ('0' + b.toString(16)).slice(-2);
      }).join('');
      return { raw: raw, hashed: hashed };
    });
  }

  var rawNonce = null;
  var gisReady = false;
  var explicitClick = false;   // user pressed a Continue with Google button
  var pendingRole = null;
  var fallbackTimer = null;

  function fallbackRedirect(role) {
    role = role || pendingRole || pageRole();
    try { localStorage.setItem('uplyncio_oauth_role', role); } catch (e) {}
    var redirect = 'https://uplyncio.com/oauth-bridge.html';
    location.href = SUPABASE_URL + '/auth/v1/authorize?provider=google&redirect_to=' +
      encodeURIComponent(redirect);
  }

  function saveAndGo(session, user) {
    if (window.Uplyncio2FA && session.access_token) {
      Uplyncio2FA.gate(session.access_token).then(function (g) {
        if (!g.ok) return;
        if (g.access_token) session.access_token = g.access_token;
        if (g.refresh_token) session.refresh_token = g.refresh_token;
        try { sessionStorage.setItem('upl_2fa_gate_done', '1'); } catch (e) {}
        saveAndGoVerified(session, user);
      });
      return;
    }
    saveAndGoVerified(session, user);
  }
  function saveAndGoVerified(session, user) {
    var meta = (user && user.user_metadata) || {};
    var explicitRole = explicitClick ? (pendingRole || pageRole()) : null;
    var ensureRole = window.UplyncioRole
      ? UplyncioRole.ensure({ user: { id: user.id, email: user.email, name: meta.full_name || meta.name },
          metadataRole: meta.role, explicitRole: explicitRole, token: session.access_token })
      : Promise.resolve(meta.role || explicitRole || 'buyer');
    ensureRole.then(function (role) { finishSave(session, user, meta, role); });
  }
  function finishSave(session, user, meta, role) {
    if (role !== 'publisher') role = 'buyer';
    var uid = user.id;
    var full = {
      uid: uid, id: uid,
      name: meta.full_name || meta.name || (user.email || '').split('@')[0],
      email: user.email, role: role,
      verified: true, email_verified: true,
      publisher_verified: meta.publisher_verified || false, google: true
    };
    try {
      if (session.access_token) localStorage.setItem('uplyncio_access_token', session.access_token);
      if (session.refresh_token) localStorage.setItem('uplyncio_refresh_token', session.refresh_token);
      localStorage.setItem('uplyncio_loggedIn', '1');
      localStorage.setItem('uplyncio_currentUid', uid);
      localStorage.setItem('uplyncio_user', JSON.stringify(full));
      localStorage.setItem('uplyncio_data_' + uid, JSON.stringify(full));
      localStorage.setItem('uplyncio_settings', JSON.stringify({ settName: full.name, settEmail: full.email }));
    } catch (e) {}
    var track = window.UplyncioTrackLoginCountry ? Promise.race([UplyncioTrackLoginCountry(full.email, role), new Promise(function(r){setTimeout(r,2500);})]) : Promise.resolve();
    var go = function () { location.replace(role === 'publisher' ? '/publisher.html' : '/buyer.html'); };
    // First-ever Google sign-in = new account: queue the welcome email once.
    if (window.UplyncioEmail && UplyncioEmail.welcomeOnce) {
      var wu = { id: uid, email: user.email, name: full.name, role: role, created_at: user.created_at };
      Promise.all([track, Promise.race([UplyncioEmail.welcomeOnce(wu), new Promise(function (r) { setTimeout(r, 1500); })])]).then(go, go);
    } else { track.then(go, go); }
  }

  function onCredential(response) {
    if (!response || !response.credential) return;
    fetch(SUPABASE_URL + '/auth/v1/token?grant_type=id_token', {
      method: 'POST',
      headers: { 'apikey': SUPABASE_ANON_KEY, 'Content-Type': 'application/json' },
      body: JSON.stringify({ provider: 'google', id_token: response.credential, nonce: rawNonce })
    }).then(function (r) { return r.json().then(function (d) { return { ok: r.ok, d: d }; }); })
      .then(function (res) {
        if (res.ok && res.d && res.d.access_token && res.d.user) {
          saveAndGo(res.d, res.d.user);
        } else if (explicitClick) {
          // One Tap token exchange failed on an explicit click — use the
          // classic OAuth redirect so the user can still sign in.
          fallbackRedirect();
        }
      }).catch(function () { if (explicitClick) fallbackRedirect(); });
  }

  function promptOneTap() {
    if (!gisReady || !window.google || !google.accounts || !google.accounts.id) return false;
    try {
      google.accounts.id.prompt(function (notification) {
        if (!explicitClick) return;
        // Explicit button click but prompt could not show (cooldown,
        // origin not authorized yet, FedCM blocked...) -> classic flow.
        if (notification.isNotDisplayed && notification.isNotDisplayed()) {
          clearTimeout(fallbackTimer); fallbackRedirect();
        } else if (notification.isSkippedMoment && notification.isSkippedMoment()) {
          var reason = notification.getSkippedReason && notification.getSkippedReason();
          if (reason !== 'user_cancel') { clearTimeout(fallbackTimer); fallbackRedirect(); }
        } else if (notification.isDisplayed && notification.isDisplayed()) {
          clearTimeout(fallbackTimer);
        }
      });
      return true;
    } catch (e) { return false; }
  }

  // Wrap the existing Continue with Google buttons: try One Tap first,
  // fall back to the old OAuth redirect if it does not appear.
  function wrapGoogleLogin() {
    var original = window.googleLogin;
    window.googleLogin = function (role) {
      pendingRole = role || pageRole();
      explicitClick = true;
      try { localStorage.setItem('uplyncio_oauth_role', pendingRole); localStorage.setItem('uplyncio_oauth_role_explicit', '1'); } catch (e) {}
      // Perf (18 Dec): GIS (104KiB) page load par nahi, sirf click par load.
      loadGis(function () {
        if (promptOneTap()) {
          clearTimeout(fallbackTimer);
          fallbackTimer = setTimeout(function () { fallbackRedirect(); }, 2500);
        } else if (typeof original === 'function' &&
                   !/requires backend setup/.test(String(original))) {
          original(pendingRole);
        } else {
          fallbackRedirect(pendingRole);
        }
      });
      // GIS load hi na ho to classic flow (user atakna nahi chahiye).
      clearTimeout(fallbackTimer);
      fallbackTimer = setTimeout(function () { if (!gisReady) fallbackRedirect(); }, 4000);
    };
  }

  function init() {
    makeNonce().then(function (n) {
      rawNonce = n.raw;
      google.accounts.id.initialize({
        client_id: GOOGLE_CLIENT_ID,
        callback: onCredential,
        nonce: n.hashed,
        auto_select: false,
        cancel_on_tap_outside: true,
        itp_support: true,
        use_fedcm_for_prompt: false,
        context: 'signin'
      });
      gisReady = true;
      // Gentle auto-prompt shortly after load (Google controls frequency).
      setTimeout(function () { if (!explicitClick) promptOneTap(); }, 900);
    }).catch(function () { /* One Tap unavailable — classic flow remains */ });
  }

  var gisLoading = false, gisCallbacks = [];
  function loadGis(cb) {
    if (gisReady) { if (cb) cb(); return; }
    if (cb) gisCallbacks.push(cb);
    if (gisLoading) return;
    gisLoading = true;
    var s = document.createElement('script');
    s.src = 'https://accounts.google.com/gsi/client';
    s.async = true; s.defer = true;
    s.onload = function () {
      init();
      // init async hai (nonce) — gisReady honay tak thoda wait karke callbacks
      var tries = 0;
      (function wait() {
        if (gisReady || ++tries > 40) { gisCallbacks.splice(0).forEach(function (f) { f(); }); }
        else setTimeout(wait, 100);
      })();
    };
    s.onerror = function () { gisCallbacks.splice(0).forEach(function (f) { f(); }); };
    document.head.appendChild(s);
  }

  function boot() {
    wrapGoogleLogin();
    // Perf: GIS sirf pehli interaction par load ho (login/signup khulna bhi
    // interaction hai), page load / PageSpeed audit mein 104KiB nahi aata.
    ['pointerdown', 'keydown', 'touchstart'].forEach(function (e) {
      window.addEventListener(e, function () { loadGis(); }, { once: true, passive: true });
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', boot);
  } else { boot(); }
})();
