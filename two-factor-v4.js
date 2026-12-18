/* Uplyncio Two-Factor Authentication — real Supabase TOTP MFA.
   Settings card (one place only): status Off/On, Activate with QR scan,
   Disable with authenticator code. Login gate: if a verified factor
   exists and the session is AAL1, the 6-digit code is required. */
(function () {
  'use strict';
  if (window.__upl2FA) return;
  window.__upl2FA = true;
  var SB = (typeof SUPABASE_URL !== 'undefined' && SUPABASE_URL) || 'https://ridafwpazwqjhimecyyl.supabase.co';
  var KEY = (typeof SUPABASE_ANON_KEY !== 'undefined' && SUPABASE_ANON_KEY) || 'sb_publishable_WU1giuRq6nM-GbGhZZGJxg_dnWSwYS3';
  var factor = null, checked = false, busy = false, enrollId = '', authEmail = '', authProviders = [], qrLibPromise = null;
  var refreshing = false, pollStarted = false, statusError = false, retryTimer = null;

  function $(id) { return document.getElementById(id); }
  function esc(x) { return String(x == null ? '' : x).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  function storedValue(field) {
    try {
      var direct = localStorage.getItem(field === 'access_token' ? 'uplyncio_access_token' : 'uplyncio_refresh_token') || '';
      if (direct) return direct;
      /* Mobile Google/SDK sign-in may keep the session only under
         sb-<project>-auth-token — same fallback settings-tabs and
         password-security already use. */
      for (var i = 0; i < localStorage.length; i++) {
        var k = localStorage.key(i);
        if (!k || !/auth-token$/.test(k)) continue;
        var v = null;
        try { v = JSON.parse(localStorage.getItem(k) || 'null'); } catch (e) {}
        var t = v && (v[field] || (v.currentSession && v.currentSession[field]) || (v.session && v.session[field]));
        if (t) return t;
      }
    } catch (e) {}
    return '';
  }
  function token() { return storedValue('access_token'); }
  function refreshToken() { return storedValue('refresh_token'); }
  /* Every saved session pair in this browser: the direct uplyncio_*
     keys AND the Supabase SDK sb-*-auth-token key. Mobile Google
     sign-in and laptop email sign-in can leave DIFFERENT pairs
     behind; reading only the first one made mobile show Off while
     the factor lived on the other session. Pairs stay matched —
     an access token is only refreshed with its own refresh token. */
  function sessions() {
    var out = [], seen = {};
    function add(a, r) {
      if (!a && !r) return;
      var k = a || r;
      if (seen[k]) return;
      seen[k] = 1;
      out.push({ access: a || '', refresh: r || '' });
    }
    try {
      add(localStorage.getItem('uplyncio_access_token') || '',
          localStorage.getItem('uplyncio_refresh_token') || '');
      for (var i = 0; i < localStorage.length; i++) {
        var k = localStorage.key(i);
        if (!k || !/auth-token$/.test(k)) continue;
        var v = null;
        try { v = JSON.parse(localStorage.getItem(k) || 'null'); } catch (e) {}
        if (!v) continue;
        add(v.access_token || (v.currentSession && v.currentSession.access_token) || (v.session && v.session.access_token) || '',
            v.refresh_token || (v.currentSession && v.currentSession.refresh_token) || (v.session && v.session.refresh_token) || '');
      }
    } catch (e) {}
    return out;
  }
  async function refreshPair(sess) {
    if (!sess || !sess.refresh) return '';
    try {
      var r = await fetch(SB + '/auth/v1/token?grant_type=refresh_token', {
        method: 'POST',
        headers: { apikey: KEY, 'Content-Type': 'application/json' },
        body: JSON.stringify({ refresh_token: sess.refresh })
      });
      var d = {}; try { d = await r.json(); } catch (e) {}
      if (r.ok && d.access_token) {
        sess.access = d.access_token;
        if (d.refresh_token) sess.refresh = d.refresh_token;
        return d.access_token;
      }
    } catch (e) {}
    return '';
  }
  function tokenExpired(t) {
    try {
      var p = String(t || '').split('.')[1]; if (!p) return true;
      p = p.replace(/-/g, '+').replace(/_/g, '/');
      while (p.length % 4) p += '=';
      var exp = (JSON.parse(atob(p)) || {}).exp || 0;
      return !exp || exp * 1000 < Date.now() + 30000;
    } catch (e) { return true; }
  }
  var refreshingSession = null;
  function refreshSession() {
    if (refreshingSession) return refreshingSession;
    var rt = refreshToken();
    if (!rt) return Promise.resolve('');
    refreshingSession = (async function () {
      try {
        var r = await fetch(SB + '/auth/v1/token?grant_type=refresh_token', {
          method: 'POST',
          headers: { apikey: KEY, 'Content-Type': 'application/json' },
          body: JSON.stringify({ refresh_token: rt })
        });
        var d = {}; try { d = await r.json(); } catch (e) {}
        if (r.ok && d.access_token) { storeSession(d.access_token, d.refresh_token); return d.access_token; }
      } catch (e) {}
      return '';
    })();
    refreshingSession.then(function () { setTimeout(function () { refreshingSession = null; }, 1000); });
    return refreshingSession;
  }

  /* Authenticator label must always be the current account email:
     "Uplyncio: <email>". Supabase builds the QR account name from the
     auth record, which can be an old email, so we set the factor
     friendly_name to the label and rebuild the QR from a corrected
     otpauth URI (same secret, same codes) before showing it. */
  function uiEmail() {
    try {
      var el = $('settEmail');
      var v = el ? String(el.value || '').trim().toLowerCase() : '';
      if (v && v.indexOf('@') > 0) return v;
      var u = JSON.parse(localStorage.getItem('uplyncio_user') || '{}') || {};
      if (u.email) return String(u.email).trim().toLowerCase();
      var uid = localStorage.getItem('uplyncio_currentUid') || u.uid || u.id;
      if (uid) {
        var d = JSON.parse(localStorage.getItem('uplyncio_data_' + uid) || '{}') || {};
        if (d.email) return String(d.email).trim().toLowerCase();
      }
    } catch (e) {}
    return '';
  }
  function accountEmail() { return uiEmail() || authEmail || ''; }
  function labelFor(email) { var e = email || accountEmail(); return e ? 'Uplyncio: ' + e : 'Uplyncio'; }
  function labelMismatch() {
    if (!factor) return false;
    var email = accountEmail();
    if (!email) return false;
    return String(factor.friendly_name || '') !== labelFor(email);
  }
  function correctedUri(totp, email) {
    var secret = (totp && totp.secret) || '';
    var uri = String((totp && totp.uri) || '');
    var params = '';
    var qi = uri.indexOf('?');
    if (qi >= 0) params = uri.slice(qi + 1);
    var pairs = params ? params.split('&').filter(function (kv) {
      return kv && !/^issuer=/i.test(kv);
    }) : [];
    if (secret && !pairs.some(function (kv) { return /^secret=/i.test(kv); }))
      pairs.unshift('secret=' + encodeURIComponent(secret));
    pairs.push('issuer=Uplyncio');
    return 'otpauth://totp/' + encodeURIComponent(labelFor(email)) + '?' + pairs.join('&');
  }
  function loadQrLib() {
    if (window.qrcode) return Promise.resolve(true);
    if (qrLibPromise) return qrLibPromise;
    qrLibPromise = new Promise(function (resolve) {
      var done = false;
      var finish = function (ok) { if (!done) { done = true; resolve(ok); } };
      var sc = document.createElement('script');
      sc.src = 'https://cdnjs.cloudflare.com/ajax/libs/qrcode-generator/1.4.4/qrcode.min.js';
      sc.integrity = 'sha512-ZDSPMa/JM1D+7kdg2x3BsruQ6T/JpJo3jWDWkCZsP+5yVyp1KfESqLI+7RqB5k24F7p2cV7i2YHh/890y6P6Sw==';
      sc.crossOrigin = 'anonymous';
      sc.onload = function () { finish(!!window.qrcode); };
      sc.onerror = function () { finish(false); };
      setTimeout(function () { finish(!!window.qrcode); }, 8000);
      document.head.appendChild(sc);
    });
    return qrLibPromise;
  }
  /* Rebuild QR with corrected label; fall back to Supabase QR if the
     QR library cannot load. cls = wrapper class for the caller. */
  async function qrHtmlFor(totp, email, cls, fallbackHtml) {
    try {
      var ok = await loadQrLib();
      if (ok && window.qrcode) {
        var q = window.qrcode(0, 'M');
        q.addData(correctedUri(totp, email));
        q.make();
        var svg = q.createSvgTag({ cellSize: 6, margin: 12, scalable: true });
        return '<div class="' + cls + '" role="img" aria-label="Two-factor QR code">' + svg + '</div>';
      }
    } catch (e) {}
    return fallbackHtml || '';
  }

  function storeSession(a, r) { try { if (a) localStorage.setItem('uplyncio_access_token', a); if (r) localStorage.setItem('uplyncio_refresh_token', r); } catch (e) {} }
  function aalOf(t) {
    try {
      var p = String(t || '').split('.')[1]; if (!p) return '';
      p = p.replace(/-/g, '+').replace(/_/g, '/');
      while (p.length % 4) p += '=';
      return (JSON.parse(atob(p)) || {}).aal || '';
    } catch (e) { return ''; }
  }
  function errText(d, fb) {
    var m = (d && (d.msg || d.message || d.error_description || d.error)) || fb;
    if (/invalid|expired|otp|code/i.test(m)) return '❌ Wrong or expired code. Please check the 6-digit code in your authenticator app and try again.';
    if (/rate|too many/i.test(m)) return '❌ Too many attempts. Please wait a little, then try again.';
    return '❌ ' + m;
  }
  async function api(path, opts, tok) {
    opts = opts || {};
    var ctl = window.AbortController ? new AbortController() : null;
    var timer = ctl ? setTimeout(function () { ctl.abort(); }, 20000) : null;
    try {
      var r = await fetch(SB + '/auth/v1/' + path, {
        method: opts.method || 'GET',
        headers: { apikey: KEY, 'Content-Type': 'application/json', Authorization: 'Bearer ' + (tok || token()) },
        body: opts.body == null ? undefined : JSON.stringify(opts.body),
        signal: ctl ? ctl.signal : undefined
      });
      if (timer) clearTimeout(timer);
      var d = {}; try { d = await r.json(); } catch (e) {}
      return { ok: r.ok, status: r.status, data: d };
    } catch (e) {
      if (timer) clearTimeout(timer);
      throw new Error('❌ Connection error. Please check your internet and try again.');
    }
  }
  function captureAuth(user) {
    if (!user) return;
    if (user.email) authEmail = String(user.email).trim().toLowerCase();
    var provs = [];
    if (Array.isArray(user.identities)) user.identities.forEach(function (i) { if (i && i.provider) provs.push(String(i.provider).toLowerCase()); });
    if (user.app_metadata && Array.isArray(user.app_metadata.providers)) user.app_metadata.providers.forEach(function (x) { provs.push(String(x).toLowerCase()); });
    if (provs.length) authProviders = provs.filter(function (x, i) { return provs.indexOf(x) === i; });
  }
  function verifiedFactor(user) {
    var f = user && Array.isArray(user.factors) ? user.factors : [];
    return f.filter(function (x) { return (x.factor_type === 'totp' || x.type === 'totp') && String(x.status || '').toLowerCase() === 'verified'; })[0] || null;
  }
  async function fetchFactor(tok) {
    /* Always fresh from Supabase (never local cache), so mobile and
       laptop show the same On/Off for the same account. EVERY saved
       session in this browser is checked: a verified factor on any
       of them means On. Off is painted only when every session was
       checked successfully and none has a factor. Any failure is
       NOT "Off" — it throws and Checking/retry stays. */
    if (tok) {
      var single = await api('user', {}, tok);
      if (!single.ok) throw new Error('status-check-failed-' + single.status);
      captureAuth(single.data);
      return verifiedFactor(single.data);
    }
    var list = sessions();
    if (!list.length) throw new Error('status-check-no-session');
    var checkedOk = 0, failed = 0, lastEmail = '';
    for (var i = 0; i < list.length; i++) {
      var sess = list[i];
      try {
        var useTok = sess.access;
        if (!useTok || tokenExpired(useTok)) {
          var fresh = await refreshPair(sess);
          if (fresh) useTok = fresh;
        }
        if (!useTok) { failed++; continue; }
        var res = await api('user', {}, useTok);
        if (!res.ok && (res.status === 401 || res.status === 403)) {
          var fresh2 = await refreshPair(sess);
          if (fresh2 && fresh2 !== useTok) { useTok = fresh2; res = await api('user', {}, useTok); }
        }
        if (!res.ok) { failed++; continue; }
        checkedOk++;
        captureAuth(res.data);
        if (res.data && res.data.email) lastEmail = String(res.data.email).trim().toLowerCase();
        var f = verifiedFactor(res.data);
        if (f) {
          /* The factor's session becomes the main session, so the
             login gate, disable and re-setup act on the same user
             that actually has 2FA On. */
          authEmail = lastEmail || authEmail;
          storeSession(useTok, sess.refresh);
          return f;
        }
      } catch (e) { failed++; }
    }
    if (checkedOk && !failed) {
      if (lastEmail) authEmail = lastEmail;
      return null;
    }
    throw new Error('status-check-failed');
  }

  /* ---------- settings card status (one place) ---------- */
  function paint() {
    var badge = $('upl2faBadge'), btn = $('upl2faBtn'), note = $('upl2faNote');
    var on = !!factor;
    if (badge) {
      badge.textContent = checked ? (on ? '● On' : '○ Off') : 'Checking…';
      badge.style.background = on ? '#dcfce7' : '#f1f5f9';
      badge.style.color = on ? '#15803d' : '#64748b';
    }
    if (btn) { btn.textContent = checked ? (on ? 'Disable 2FA' : 'Activate 2FA') : 'Checking…'; btn.disabled = !checked; }
    var rs = $('upl2faResetup');
    if (rs) rs.style.display = (on && labelMismatch()) ? '' : 'none';
    if (note) note.textContent = !checked ? (statusError ? 'Could not check your Two-Factor status. Retrying…' : 'Checking your Two-Factor status…') : on
      ? (labelMismatch()
          ? 'Authenticator is active, but its name in your app is outdated. Tap Re-setup and scan the new QR code so it shows ' + labelFor() + '.'
          : 'Authenticator is active as ' + labelFor() + '. A 6-digit code will be asked at every login.')
      : 'Scan a QR code with Google Authenticator or Authy, then enter its 6-digit code to activate.';
    var acct = $('upl2faAccount');
    if (acct) {
      var ui = uiEmail();
      if (checked && authEmail) {
        var mismatch = ui && ui !== authEmail;
        acct.style.display = '';
        acct.style.color = mismatch ? '#b45309' : '#64748b';
        acct.style.fontWeight = mismatch ? '700' : '600';
        acct.textContent = mismatch
          ? '⚠️ Signed in as ' + authEmail + ', but your profile email is ' + ui + '. Two-Factor belongs to the signed-in account (' + authEmail + '). Sign in with ' + authEmail + ' on every device, or link your Google account below so both logins open this same account.'
          : 'Signed in as ' + authEmail + ' — Two-Factor status above is for this account on every device.';
      } else { acct.style.display = 'none'; }
    }
    var lk = $('upl2faLinkGoogle');
    if (lk) lk.style.display = (checked && authEmail && authProviders.indexOf('google') < 0) ? '' : 'none';
    var t = $('twoFaToggle');
    if (t) {
      /* While Checking, the toggle is amber with the thumb in the
         middle — never grey/Off-looking before the real status. */
      t.style.background = !checked ? '#f59e0b' : on ? '#22c55e' : '#e2e8f0';
      t.setAttribute('data-on', checked && on ? '1' : '0');
      var th = t.firstElementChild;
      if (th) th.style.left = !checked ? '12px' : on ? '21px' : '3px';
    }
    if ($('uplSettSecurity')) $('uplSettSecurity').textContent = !checked ? 'Checking…' : on ? '2FA On' : 'Standard';
    if ($('uplSettSecuritySub')) $('uplSettSecuritySub').textContent = !checked ? 'Checking Two-Factor status' : on ? 'Authenticator protection active' : 'Enable 2FA in Settings';
    try {
      var uid = checked ? (localStorage.getItem('uplyncio_currentUid') || '') : '';
      if (uid) {
        var ud = JSON.parse(localStorage.getItem('uplyncio_data_' + uid) || '{}');
        ud.twoFaEnabled = on; delete ud.twoFaSecret;
        localStorage.setItem('uplyncio_data_' + uid, JSON.stringify(ud));
      }
    } catch (e) {}
  }
  function ensureAccountLine(card) {
    if (!card || $('upl2faAccount')) return;
    var host = card.firstElementChild || card;
    var d = document.createElement('div');
    d.id = 'upl2faAccount';
    d.style.cssText = 'display:none;font-size:12px;line-height:1.55;margin-top:8px;color:#64748b';
    host.appendChild(d);
    var b = document.createElement('button');
    b.type = 'button'; b.id = 'upl2faLinkGoogle'; b.textContent = 'Link Google account';
    b.style.cssText = 'display:none;margin-top:8px;padding:9px 18px;background:#fff;color:#1e40af;border:1.5px solid #93c5fd;border-radius:9px;font-size:13px;font-weight:800;cursor:pointer;font-family:inherit';
    b.onclick = function () { linkGoogleIdentity(); };
    host.appendChild(b);
  }
  function enhanceCard() {
    var t = $('twoFaToggle');
    if (!t) return;
    var card = t.parentElement;
    if (!card) return;
    card.id = 'upl2faCard';
    /* No-repeat rule: 2FA sirf Account settings (first tab) mein, Profile activity mein nahi. */
    var account = $('stab-account-content'), contact = $('stab-contact-content');
    if (account && (card.parentElement !== account ||
        (contact && contact.parentElement === account &&
         (card.compareDocumentPosition(contact) & Node.DOCUMENT_POSITION_PRECEDING)))) {
      if (contact && contact.parentElement === account) account.insertBefore(card, contact);
      else account.appendChild(card);
    }
    if ($('upl2faBtn')) {
      ensureAccountLine(card);
      if (!$('upl2faResetup')) {
        var rb = document.createElement('button');
        rb.type = 'button'; rb.id = 'upl2faResetup'; rb.textContent = 'Re-setup';
        rb.style.cssText = 'display:none;padding:9px 18px;background:#fff7ed;color:#c2410c;border:1.5px solid #fdba74;border-radius:9px;font-size:13px;font-weight:800;cursor:pointer;font-family:inherit';
        rb.onclick = function () { resetup(); };
        $('upl2faBtn').parentElement.insertBefore(rb, $('upl2faBtn').nextSibling);
      }
      paint(); return;
    }
    var textBox = card.firstElementChild;
    if (!textBox) return;
    var row = document.createElement('div');
    row.style.cssText = 'display:flex;align-items:center;gap:10px;flex-wrap:wrap;margin-top:10px';
    row.innerHTML =
      '<span id="upl2faBadge" style="font-size:12px;font-weight:800;padding:4px 12px;border-radius:999px;background:#f1f5f9;color:#64748b">Checking…</span>' +
      '<button type="button" id="upl2faBtn" style="padding:9px 18px;background:linear-gradient(135deg,#4f7cff,#00a889);color:#fff;border:none;border-radius:9px;font-size:13px;font-weight:800;cursor:pointer;font-family:inherit">Activate 2FA</button>' +
      '<button type="button" id="upl2faResetup" style="display:none;padding:9px 18px;background:#fff7ed;color:#c2410c;border:1.5px solid #fdba74;border-radius:9px;font-size:13px;font-weight:800;cursor:pointer;font-family:inherit">Re-setup</button>' +
      '<span id="upl2faNote" style="font-size:12px;color:#64748b;line-height:1.5;flex:1;min-width:180px"></span>';
    textBox.appendChild(row);
    ensureAccountLine(card);
    $('upl2faBtn').onclick = function () { window.toggleTwoFa(); };
    if ($('upl2faResetup')) $('upl2faResetup').onclick = function () { resetup(); };
    paint();
  }
  async function linkGoogleIdentity() {
    /* Manual identity linking: attach the Google account to THIS
       signed-in user, so Google sign-in on mobile and email sign-in
       on laptop open one account with one Two-Factor status.
       Requires Supabase Auth manual linking enabled; if it is off,
       Supabase returns an error and we say so plainly. */
    var btn = $('upl2faLinkGoogle');
    if (btn) { btn.disabled = true; btn.textContent = 'Opening Google…'; }
    try {
      var redirect = location.origin + '/oauth-bridge.html';
      var res = await api('user/identities/authorize?provider=google&redirect_to=' + encodeURIComponent(redirect), {});
      if (res.ok && res.data && res.data.url) { location.href = res.data.url; return; }
      var m = (res.data && (res.data.msg || res.data.message || res.data.error_description || res.data.error)) || '';
      alert(/manual|linking|disabled|not enabled/i.test(m)
        ? 'Google linking is not enabled yet. Please enable Manual Linking in Supabase (Authentication settings), then tap Link Google account again. Until then, sign in with ' + (authEmail || 'the same email') + ' on every device.'
        : 'Could not start Google linking. ' + (m || 'Please sign in again and try once more.'));
    } catch (e) {
      alert('Could not start Google linking. Please check your internet and try again.');
    }
    if (btn) { btn.disabled = false; btn.textContent = 'Link Google account'; }
  }
  function broadcastChange() {
    /* Same-device other tabs refresh instantly; other devices pick it
       up on their next poll / focus / refresh from Supabase. */
    try { localStorage.setItem('upl_2fa_status_changed', String(Date.now())); } catch (e) {}
  }
  async function refreshStatus(enforceGate) {
    enhanceCard();
    if (!token() && !refreshToken()) {
      var signedIn = false;
      try { signedIn = localStorage.getItem('uplyncio_loggedIn') === '1'; } catch (e) {}
      if (signedIn) {
        /* Looks signed in but no usable session token: never paint a
           false Off — keep Checking and retry shortly. */
        statusError = true; paint();
        if (!retryTimer) retryTimer = setTimeout(function () { retryTimer = null; refreshStatus(enforceGate); }, 5000);
        return factor;
      }
      factor = null; checked = true; statusError = false; paint(); return null;
    }
    if (refreshing) return factor;
    refreshing = true;
    var prevId = factor ? factor.id : '';
    try {
      factor = await fetchFactor();
      checked = true; statusError = false; paint();
      var nowId = factor ? factor.id : '';
      if (nowId !== prevId) broadcastChange();
      /* Turned On from another device while this device is signed in
         at AAL1: ask the code here too. Turned Off: status flips to
         Off and no code is asked. */
      if (enforceGate && factor && aalOf(token()) !== 'aal2' && !busy &&
          !($('upl2faModal') && $('upl2faModal').style.display === 'flex')) {
        var doneFor = '';
        try { doneFor = sessionStorage.getItem('upl_2fa_gate_done') || ''; } catch (e) {}
        if (doneFor !== factor.id) {
          var fid = factor.id;
          gate(token()).then(function (r) {
            try { sessionStorage.setItem('upl_2fa_gate_done', fid); } catch (e) {}
            if (r.ok && r.access_token) storeSession(r.access_token, r.refresh_token);
            if (!r.ok && window.UplyncioAuth) { UplyncioAuth.logout(); location.reload(); }
          });
        }
      }
    } catch (e) {
      /* Keep last known status; never paint a false Off on error.
         Show Checking/retrying and try again in 5 seconds. */
      statusError = true; paint();
      if (!retryTimer) retryTimer = setTimeout(function () { retryTimer = null; refreshStatus(enforceGate); }, 5000);
    }
    refreshing = false;
    return factor;
  }
  function startSync() {
    if (pollStarted) return;
    pollStarted = true;
    /* Cross-device sync: poll Supabase every 15s while page is open,
       plus instant refresh when the tab/app comes back into focus. */
    setInterval(function () {
      if (!document.hidden && token()) refreshStatus(true);
    }, 15000);
    window.addEventListener('focus', function () { if (token()) refreshStatus(true); });
    document.addEventListener('visibilitychange', function () {
      if (!document.hidden && token()) refreshStatus(true);
    });
    window.addEventListener('storage', function (e) {
      if (e && e.key === 'upl_2fa_status_changed' && token()) refreshStatus(true);
    });
    document.addEventListener('click', function (e) {
      var t = e.target;
      if (t && t.closest && t.closest('#stab-account,[onclick*="openSettings"],[onclick*="showSettings"],[onclick*="Settings"]'))
        setTimeout(function () { refreshStatus(false); }, 60);
    }, true);
  }

  /* ---------- modal ---------- */
  function ensureModal() {
    if ($('upl2faModal')) return $('upl2faModal');
    var s = document.createElement('style');
    s.textContent =
      '.upl2fa-ov{position:fixed;inset:0;z-index:2147483001;background:rgba(15,23,42,.5);backdrop-filter:blur(8px);display:none;align-items:center;justify-content:center;padding:14px;box-sizing:border-box;font-family:\'Plus Jakarta Sans\',Segoe UI,system-ui,sans-serif}' +
      '.upl2fa-card{background:#fff;width:min(440px,100%);max-height:calc(100dvh - 28px);overflow-y:auto;border-radius:22px;box-shadow:0 28px 80px rgba(2,12,35,.35);color:#0f172a}' +
      '.upl2fa-head{background:linear-gradient(120deg,#0b1e4b,#155e9c 58%,#00a889);color:#fff;padding:16px 18px;display:flex;align-items:center;gap:10px;position:sticky;top:0;z-index:2}' +
      'html body.upl2fa-open #ace-launcher,html body.upl2fa-open #ace-box{display:none!important;visibility:hidden!important;pointer-events:none!important}' +
      '.upl2fa-head b{flex:1;min-width:0;font-size:17px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.upl2fa-x{width:36px;height:36px;border-radius:50%;border:1px solid rgba(255,255,255,.45);background:rgba(255,255,255,.14);color:#fff;font-size:16px;cursor:pointer}' +
      '.upl2fa-body{padding:20px;text-align:center}.upl2fa-note{background:#eef6ff;border:1px solid #c7ddff;color:#1e40af;border-radius:13px;padding:12px 14px;font-size:13px;line-height:1.55;margin-bottom:14px;text-align:left}' +
      '.upl2fa-note.green{background:#f0fdf4;border-color:#bbf7d0;color:#166534}.upl2fa-note.amber{background:#fffbeb;border-color:#fde68a;color:#92400e}' +
      '.upl2fa-qr{width:210px;height:210px;max-width:80vw;border:3px solid #f1f5f9;border-radius:14px;background:#fff}' +
      '.upl2fa-qrbox{width:232px;height:232px;max-width:78vw;max-height:78vw;margin:4px auto 6px;padding:12px;box-sizing:border-box;border:3px solid #e2e8f0;border-radius:16px;background:#fff}' +
      '.upl2fa-qrbox svg{display:block;width:100%!important;height:100%!important}' +
      '.upl2fa-code.err{border-color:#dc2626!important;box-shadow:0 0 0 3px rgba(220,38,38,.15)!important}' +
      '.upl2fa-secret{font-family:ui-monospace,Menlo,Consolas,monospace;font-size:14px;font-weight:700;letter-spacing:2px;word-break:break-all;background:#f8faff;border:1px solid #e2e8f0;border-radius:10px;padding:10px;margin:8px 0 4px}' +
      '.upl2fa-label{display:block;text-align:left;font-size:12px;font-weight:900;letter-spacing:.35px;color:#475569;margin:14px 0 7px;text-transform:uppercase}' +
      '.upl2fa-code{width:100%;box-sizing:border-box;border:1.5px solid #dbe3ef;border-radius:12px;padding:13px;font-size:25px;letter-spacing:9px;text-align:center;font-family:ui-monospace,Menlo,Consolas,monospace;color:#0f172a;background:#fbfdff;outline:none}' +
      '.upl2fa-code:focus{border-color:#4f7cff;box-shadow:0 0 0 3px rgba(79,124,255,.14)}' +
      '.upl2fa-btn{width:100%;border:none;border-radius:13px;padding:14px 16px;margin-top:15px;cursor:pointer;background:linear-gradient(135deg,#4f7cff,#00a889);color:#fff;font:800 14.5px inherit}' +
      '.upl2fa-btn:disabled{opacity:.6;cursor:wait}.upl2fa-btn.sec{background:#f1f5f9;color:#475569}' +
      '@media(max-width:520px){.upl2fa-ov{padding:10px;align-items:center;height:100dvh;overscroll-behavior:contain}.upl2fa-card{max-height:calc(100dvh - 20px);margin:auto}.upl2fa-head{padding:13px 12px;gap:8px}.upl2fa-head b{font-size:15px}.upl2fa-body{padding:16px}}' +
      '.upl2fa-msg{font-size:13px;line-height:1.5;margin-top:12px;min-height:18px}.upl2fa-msg.err{color:#dc2626;font-weight:700}.upl2fa-msg.ok{color:#15803d;font-weight:700}';
    document.head.appendChild(s);
    var m = document.createElement('div');
    m.id = 'upl2faModal'; m.className = 'upl2fa-ov';
    m.innerHTML = '<div class="upl2fa-card"><div class="upl2fa-head"><b id="upl2faTitle">🔐 Two-Factor Authentication</b>' +
      '<button type="button" class="upl2fa-x" id="upl2faClose" aria-label="Close">✕</button></div>' +
      '<div class="upl2fa-body" id="upl2faBody"></div></div>';
    document.body.appendChild(m);
    return m;
  }
  function openModal(title) {
    var m = ensureModal();
    $('upl2faTitle').textContent = title || '🔐 Two-Factor Authentication';
    m.style.display = 'flex';
    document.body.classList.add('upl2fa-open');['ace-launcher','ace-box'].forEach(function(i){var e=$(i);if(e){e.dataset.uplPrev=e.style.display;e.style.setProperty('display','none','important');}});
    document.body.style.overflow = 'hidden';
    return $('upl2faBody');
  }
  function closeModal() {
    var m = $('upl2faModal');
    if (m) m.style.display = 'none';
    document.body.classList.remove('upl2fa-open');['ace-launcher','ace-box'].forEach(function(i){var e=$(i);if(e){e.style.removeProperty('display');}});
    document.body.style.overflow = '';
    if (enrollId) { var id = enrollId; enrollId = ''; api('factors/' + encodeURIComponent(id), { method: 'DELETE' }).catch(function () {}); }
  }
  function msg(t, kind) {
    var e = $('upl2faMsg'); if (e) { e.textContent = t || ''; e.className = 'upl2fa-msg ' + (kind || ''); }
    var inp = $('upl2faCode'); if (inp) inp.classList.toggle('err', kind === 'err');
  }
  /* Supabase qr_code formats vary: raw SVG, <?xml?><svg>, or
     data:image/svg+xml;utf-8,<svg ...fill="#000"...>. Putting that in an
     <img src> breaks on the raw '#' / quotes, so extract the <svg> and
     render it inline — always visible and scannable. */
  function qrHtml(qr) {
    qr = String(qr || '');
    var s = qr;
    var m = /^data:image\/svg\+xml[^,]*,([\s\S]*)$/i.exec(s);
    if (m) { s = m[1]; try { s = decodeURIComponent(s); } catch (e) {} }
    var i = s.search(/<svg[\s>]/i);
    if (i >= 0) {
      var svg = s.slice(i);
      var end = svg.search(/<\/svg>/i);
      if (end >= 0) svg = svg.slice(0, end + 6);
      svg = svg.replace(/<script[\s\S]*?<\/script>/gi, '').replace(/\son\w+="[^"]*"/gi, '');
      return '<div class="upl2fa-qrbox" role="img" aria-label="Two-factor QR code">' + svg + '</div>';
    }
    if (/^data:image\/(png|jpeg|gif);base64,/i.test(qr) || /^https:\/\//i.test(qr))
      return '<img class="upl2fa-qr" alt="Two-factor QR code" src="' + esc(qr) + '">';
    return '';
  }
  function codeInputHtml(btnText) {
    return '<label class="upl2fa-label" for="upl2faCode">6-digit code</label>' +
      '<input class="upl2fa-code" id="upl2faCode" inputmode="numeric" autocomplete="one-time-code" maxlength="6" placeholder="000000">' +
      '<button type="button" class="upl2fa-btn" id="upl2faGo">' + btnText + '</button>' +
      '<div class="upl2fa-msg" id="upl2faMsg"></div>';
  }
  function bindCode(fn) {
    var inp = $('upl2faCode');
    if (!inp) return;
    inp.addEventListener('input', function () {
      this.value = this.value.replace(/\D/g, '').slice(0, 6);
      msg('');
      if (this.value.length === 6) setTimeout(fn, 250);
    });
    inp.addEventListener('keydown', function (e) { if (e.key === 'Enter') fn(); });
    setTimeout(function () { inp.focus(); }, 80);
  }
  function getCode() { return (($('upl2faCode') || {}).value || '').replace(/\D/g, ''); }
  async function challengeVerify(factorId, code, tok) {
    var ch = await api('factors/' + encodeURIComponent(factorId) + '/challenge', { method: 'POST', body: {} }, tok);
    if (!ch.ok || !ch.data.id) throw new Error(errText(ch.data, 'Could not start verification. Please try again.'));
    var v = await api('factors/' + encodeURIComponent(factorId) + '/verify',
      { method: 'POST', body: { challenge_id: ch.data.id, code: code } }, tok);
    if (!v.ok || !v.data.access_token) throw new Error(errText(v.data, 'Wrong code. Please try again.'));
    return v.data;
  }
  function success(title, text) {
    var b = openModal('🔐 Two-Factor Authentication');
    b.innerHTML = '<div style="font-size:44px;margin:6px 0">✅</div><div style="font-size:17px;font-weight:800;margin-bottom:8px">' + esc(title) + '</div>' +
      '<div class="upl2fa-note green" style="text-align:left">' + text + '</div>' +
      '<button type="button" class="upl2fa-btn" id="upl2faDone">Done</button>';
    $('upl2faClose').onclick = closeModal;
    $('upl2faDone').onclick = closeModal;
  }

  /* ---------- activate (QR scan) ---------- */
  async function activate() {
    if (!token()) { alert('Please sign in again to activate Two-Factor Authentication.'); return; }
    var b = openModal('🔐 Activate Two-Factor Authentication');
    $('upl2faClose').onclick = closeModal;
    b.innerHTML = '<div class="upl2fa-note">Creating your QR code…</div><div class="upl2fa-msg" id="upl2faMsg"></div>';
    try {
      await fetchFactor().catch(function () { return null; });
      var email = accountEmail();
      var res = await api('factors', { method: 'POST', body: { factor_type: 'totp', friendly_name: labelFor(email), issuer: 'Uplyncio' } });
      if (!res.ok || !res.data.id) throw new Error(errText(res.data, 'Could not start setup. Please try again.'));
      enrollId = res.data.id;
      var totp = res.data.totp || {};
      var qrBox = await qrHtmlFor(totp, email, 'upl2fa-qrbox', qrHtml(totp.qr_code));
      b.innerHTML =
        '<div class="upl2fa-note"><b>Step 1:</b> Download <b>Google Authenticator</b> or <b>Authy</b> on your mobile, then scan this QR code with the app.<br>' +
        '<b>Step 2:</b> Enter the 6-digit code shown in the app to activate.<br>' +
        'It will appear in your app as <b>' + esc(labelFor(email)) + '</b>.</div>' +
        (qrBox || '<div class="upl2fa-note amber">QR code could not be shown. Please add the manual setup key below in your authenticator app instead.</div>') +
        (totp.secret ? '<label class="upl2fa-label">Can\'t scan? Manual setup key</label>' +
          '<div style="font-size:12.5px;color:#64748b;text-align:left">Account name: <b>' + esc(labelFor(email)) + '</b></div>' +
          '<div class="upl2fa-secret">' + esc(totp.secret) + '</div>' +
          '<button type="button" class="upl2fa-btn sec" id="upl2faCopy" style="margin-top:6px;padding:9px">Copy key</button>' : '') +
        codeInputHtml('✓ Verify & Activate');
      if ($('upl2faCopy')) $('upl2faCopy').onclick = function () {
        if (navigator.clipboard) navigator.clipboard.writeText(totp.secret);
        this.textContent = 'Copied ✓';
      };
      var go = async function () {
        if (busy) return;
        var code = getCode();
        if (code.length !== 6) { msg('❌ Please enter the full 6-digit code from your authenticator app.', 'err'); return; }
        busy = true; $('upl2faGo').disabled = true; msg('Verifying code…');
        try {
          var v = await challengeVerify(enrollId, code);
          storeSession(v.access_token, v.refresh_token);
          factor = { id: enrollId, factor_type: 'totp', status: 'verified', friendly_name: labelFor(email) };
          enrollId = ''; checked = true; paint(); broadcastChange();
          try { sessionStorage.setItem('upl_2fa_gate_done', factor.id); } catch (e) {}
          success('Two-Factor Authentication is On',
            'Your authenticator app is connected. From now on, a 6-digit code will be asked at every login.<br><br>' +
            'Keep your authenticator app safe. If you lose it, contact <b>info@uplyncio.com</b> from your account email to recover access.');
        } catch (e) { msg(e.message, 'err'); }
        busy = false; var g = $('upl2faGo'); if (g) g.disabled = false;
      };
      $('upl2faGo').onclick = go;
      bindCode(go);
    } catch (e) {
      b.innerHTML = '<div class="upl2fa-note amber">' + esc(e.message) + '</div>' +
        '<button type="button" class="upl2fa-btn" id="upl2faRetry">Try again</button>';
      $('upl2faRetry').onclick = activate;
    }
  }


  /* ---------- re-setup (old/outdated authenticator name) ---------- */
  function resetup() {
    if (!factor) { activate(); return; }
    var b = openModal('🔐 Re-setup Two-Factor Authentication');
    $('upl2faClose').onclick = closeModal;
    b.innerHTML = '<div class="upl2fa-note amber">Your authenticator name will be updated to <b>' + esc(labelFor()) + '</b>. ' +
      'First enter the current 6-digit code from your authenticator app. Then scan the new QR code and delete the old entry from your app.</div>' +
      codeInputHtml('Verify & Continue');
    var go = async function () {
      if (busy) return;
      var code = getCode();
      if (code.length !== 6) { msg('❌ Please enter the full 6-digit code from your authenticator app.', 'err'); return; }
      busy = true; $('upl2faGo').disabled = true; msg('Verifying code…');
      try {
        var oldId = factor.id;
        var v = await challengeVerify(oldId, code);
        storeSession(v.access_token, v.refresh_token);
        var del = await api('factors/' + encodeURIComponent(oldId), { method: 'DELETE' }, v.access_token);
        if (!del.ok) throw new Error(errText(del.data, 'Could not remove the old authenticator. Please try again.'));
        factor = null; checked = true; paint(); broadcastChange();
        busy = false;
        await activate();
        return;
      } catch (e) { msg(e.message, 'err'); }
      busy = false; var g = $('upl2faGo'); if (g) g.disabled = false;
    };
    $('upl2faGo').onclick = go;
    bindCode(go);
  }

  /* ---------- disable (code required) ---------- */
  function disable() {
    var b = openModal('🔐 Disable Two-Factor Authentication');
    $('upl2faClose').onclick = closeModal;
    b.innerHTML = '<div class="upl2fa-note amber">Enter the current 6-digit code from your authenticator app to disable Two-Factor Authentication. ' +
      'Your account will then be protected by password / Google sign-in only.</div>' + codeInputHtml('Verify & Disable 2FA');
    var go = async function () {
      if (busy) return;
      var code = getCode();
      if (code.length !== 6) { msg('❌ Please enter the full 6-digit code from your authenticator app.', 'err'); return; }
      busy = true; $('upl2faGo').disabled = true; msg('Verifying code…');
      try {
        var v = await challengeVerify(factor.id, code);
        storeSession(v.access_token, v.refresh_token);
        var del = await api('factors/' + encodeURIComponent(factor.id), { method: 'DELETE' }, v.access_token);
        if (!del.ok) throw new Error(errText(del.data, 'Could not disable. Please try again.'));
        factor = null; checked = true; paint(); broadcastChange();
        success('Two-Factor Authentication is Off', 'The authenticator has been removed from this account. You can activate it again anytime from Account Settings.');
      } catch (e) { msg(e.message, 'err'); }
      busy = false; var g = $('upl2faGo'); if (g) g.disabled = false;
    };
    $('upl2faGo').onclick = go;
    bindCode(go);
  }

  /* ---------- login gate (AAL2) ---------- */
  function gate(accessToken) {
    return new Promise(async function (resolve) {
      try {
        if (!accessToken || aalOf(accessToken) === 'aal2') return resolve({ ok: true, access_token: accessToken });
        /* Fresh factor check at login: On from any device = code asked,
           Off from any device = no code. One retry on a network error. */
        var f;
        try { f = await fetchFactor(accessToken); }
        catch (e1) {
          await new Promise(function (r) { setTimeout(r, 800); });
          f = await fetchFactor(accessToken);
        }
        /* Gate checks ONE token (the signing-in user). No factor on
           that token must NOT paint Off on the settings card — the
           factor may live on another saved session, and the card
           status comes only from refreshStatus() checking them all.
           This was the mobile-Off bug: gate painted Off over it. */
        if (f) { factor = f; checked = true; paint(); }
        if (!f) return resolve({ ok: true, access_token: accessToken });
        var b = openModal('🔐 Two-Factor Authentication');
        b.innerHTML = '<div class="upl2fa-note">Enter the 6-digit code from your authenticator app to finish signing in.</div>' +
          codeInputHtml('Verify & Sign In') +
          '<div style="font-size:12px;color:#64748b;line-height:1.6;margin-top:6px">Lost your authenticator? Contact <b>info@uplyncio.com</b> from your account email to recover access.</div>';
        var settled = false;
        var cancel = function () { if (!settled) { settled = true; closeModal(); resolve({ ok: false, error: 'Two-factor verification was cancelled.' }); } };
        $('upl2faClose').onclick = cancel;
        var go = async function () {
          if (busy || settled) return;
          var code = getCode();
          if (code.length !== 6) { msg('❌ Please enter the full 6-digit code from your authenticator app.', 'err'); return; }
          busy = true; $('upl2faGo').disabled = true; msg('Verifying code…');
          try {
            var v = await challengeVerify(f.id, code, accessToken);
            settled = true; closeModal();
            resolve({ ok: true, access_token: v.access_token, refresh_token: v.refresh_token || '' });
          } catch (e) { msg(e.message, 'err'); }
          busy = false; var g = $('upl2faGo'); if (g) g.disabled = false;
        };
        $('upl2faGo').onclick = go;
        bindCode(go);
      } catch (e) {
        /* Factor check itself failed (network) — do not lock the user out. */
        resolve({ ok: true, access_token: accessToken });
      }
    });
  }

  window.Uplyncio2FA = { gate: gate, refreshStatus: refreshStatus, accountEmail: accountEmail, labelFor: labelFor, qrHtmlFor: qrHtmlFor, resetup: resetup, linkGoogle: linkGoogleIdentity, authEmail: function () { return authEmail; } };
  window.toggleTwoFa = async function () {
    await refreshStatus();
    if (factor) disable(); else activate();
  };
  window.__upl2faToggle = window.toggleTwoFa;
  window.open2FASetup = function () { window.toggleTwoFa(); };
  window.load2FAState = function () { refreshStatus(); };
  window.close2FAModal = closeModal;

  function init() {
    enhanceCard();
    startSync();
    refreshStatus(false);
    /* Existing signed-in session with 2FA on but AAL1: ask once per tab. */
    try {
      if (localStorage.getItem('uplyncio_loggedIn') === '1' && token() &&
          aalOf(token()) !== 'aal2' && !sessionStorage.getItem('upl_2fa_gate_done')) {
        gate(token()).then(function (r) {
          sessionStorage.setItem('upl_2fa_gate_done', '1');
          if (r.ok && r.access_token) storeSession(r.access_token, r.refresh_token);
          if (!r.ok && window.UplyncioAuth) { UplyncioAuth.logout(); location.reload(); }
        });
      }
    } catch (e) {}
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
  setTimeout(enhanceCard, 800);
  setTimeout(function () { refreshStatus(false); }, 1600);
})();
