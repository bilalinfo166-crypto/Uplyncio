/* Uplyncio secure password settings — masked password, email-code or
   authenticator verification before a new password can be saved.
   The current password is never displayed: Supabase stores it hashed,
   so there is no safe way to reveal it. Verification unlocks setting
   a new password instead. */
(function () {
  'use strict';
  if (window.__uplPasswordSecurity) return;
  window.__uplPasswordSecurity = true;

  var SB = (typeof SUPABASE_URL !== 'undefined' && SUPABASE_URL) ||
    'https://ridafwpazwqjhimecyyl.supabase.co';
  var KEY = (typeof SUPABASE_ANON_KEY !== 'undefined' && SUPABASE_ANON_KEY) ||
    'sb_publishable_WU1giuRq6nM-GbGhZZGJxg_dnWSwYS3';
  var MASK = '••••••••';

  var state = {
    purpose: 'password', /* password | email | setup2fa | disable2fa */
    nextAfterVerify: '',
    lastEmailSentAt: 0,
    resendTimer: null,
    step: 'choose',
    email: '',
    factor: null,
    factorChecked: false,
    factorError: '',
    enrollId: '',
    verified: null, /* {token, refresh, method, expires} */
    emailSent: false,
    busy: false
  };

  function $(id) { return document.getElementById(id); }
  function esc(x) {
    return String(x == null ? '' : x).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }
  /* Supabase qr_code may be raw SVG or data:image/svg+xml;utf-8,<svg…#…>;
     an <img src> breaks on the raw '#'/quotes — render the <svg> inline. */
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
      return '<div class="upl-pw-qrbox" role="img" aria-label="Authenticator QR code">' + svg + '</div>';
    }
    if (/^data:image\/(png|jpeg|gif);base64,/i.test(qr) || /^https:\/\//i.test(qr))
      return '<img class="upl-pw-qr" alt="Authenticator QR code" src="' + esc(qr) + '">';
    return '';
  }
  function jsonParse(raw, fallback) {
    try { var v = JSON.parse(raw); return v == null ? fallback : v; }
    catch (e) { return fallback; }
  }
  function toast(msg, color) {
    if (typeof window.toast === 'function') window.toast(msg, color || '#16a34a');
    else if (typeof window.showToast === 'function') window.showToast(msg);
  }
  function localUser() {
    var u = jsonParse(localStorage.getItem('uplyncio_user') || 'null', {}) || {};
    try {
      var uid = localStorage.getItem('uplyncio_currentUid') || u.uid || u.id;
      var d = uid ? jsonParse(localStorage.getItem('uplyncio_data_' + uid) || 'null', null) : null;
      if (d && d.email && !u.email) u = Object.assign({}, d, u);
    } catch (e) {}
    return u || {};
  }
  function accountEmail() {
    var u = localUser();
    var email = String(u.email || '').trim().toLowerCase();
    if (!email) {
      var el = $('settEmail');
      if (el) email = String(el.value || '').trim().toLowerCase();
    }
    return email;
  }
  function findToken() {
    try {
      var direct = localStorage.getItem('uplyncio_access_token') || '';
      if (direct) return direct;
      for (var i = 0; i < localStorage.length; i++) {
        var k = localStorage.key(i);
        if (!k || !/auth-token$/.test(k)) continue;
        var v = jsonParse(localStorage.getItem(k) || 'null', null);
        var t = v && (v.access_token ||
          (v.currentSession && v.currentSession.access_token) ||
          (v.session && v.session.access_token));
        if (t) return t;
      }
    } catch (e) {}
    return '';
  }
  function findRefreshToken() {
    try {
      var direct = localStorage.getItem('uplyncio_refresh_token') || '';
      if (direct) return direct;
      for (var i = 0; i < localStorage.length; i++) {
        var k = localStorage.key(i);
        if (!k || !/auth-token$/.test(k)) continue;
        var v = jsonParse(localStorage.getItem(k) || 'null', null);
        var t = v && (v.refresh_token ||
          (v.currentSession && v.currentSession.refresh_token) ||
          (v.session && v.session.refresh_token));
        if (t) return t;
      }
    } catch (e) {}
    return '';
  }
  function storeSession(access, refresh) {
    try {
      if (access) localStorage.setItem('uplyncio_access_token', access);
      if (refresh) localStorage.setItem('uplyncio_refresh_token', refresh);
    } catch (e) {}
  }
  function errText(d, fallback) {
    var msg = (d && (d.msg || d.message || d.error_description || d.error)) || fallback;
    if (/invalid.*code|otp.*invalid|token.*invalid|expired/i.test(msg)) {
      return '❌ Wrong or expired code. Please check the 6-digit code and try again.';
    }
    if (/rate limit|too many/i.test(msg)) {
      return '❌ Too many attempts. Please wait a little, then try again.';
    }
    if (/aal2|assurance/i.test(msg)) {
      return '❌ Authenticator verification is required for this action.';
    }
    return '❌ ' + msg;
  }
  async function authFetch(path, opts, tokenOverride) {
    opts = opts || {};
    var headers = {
      apikey: KEY,
      'Content-Type': 'application/json'
    };
    var token = tokenOverride || findToken();
    if (token) headers.Authorization = 'Bearer ' + token;
    var ctl = window.AbortController ? new AbortController() : null;
    var timer = ctl ? setTimeout(function () { ctl.abort(); }, opts.timeoutMs || 20000) : null;
    var r;
    try {
      r = await fetch(SB + '/auth/v1/' + path, {
        method: opts.method || 'GET',
        headers: headers,
        body: opts.body == null ? undefined : JSON.stringify(opts.body),
        signal: ctl ? ctl.signal : undefined
      });
    } catch (e) {
      if (timer) clearTimeout(timer);
      if (e && e.name === 'AbortError') {
        var te = new Error('❌ Server is overloaded and the code was not sent. Please resend after 1 minute.');
        te.code = 'timeout';
        throw te;
      }
      throw new Error('❌ Connection error. Please check your internet and try again.');
    }
    if (timer) clearTimeout(timer);
    var d = {};
    try { d = await r.json(); } catch (e) {}
    return { ok: r.ok, status: r.status, data: d };
  }
  async function refreshSession() {
    var refresh = findRefreshToken();
    if (!refresh) return '';
    var res = await authFetch('token?grant_type=refresh_token', {
      method: 'POST', body: { refresh_token: refresh }
    }, KEY);
    if (!res.ok || !res.data.access_token) return '';
    storeSession(res.data.access_token, res.data.refresh_token || '');
    return res.data.access_token;
  }
  async function sessionUser() {
    var token = findToken();
    if (!token) return null;
    var res = await authFetch('user', {}, token);
    if ((res.status === 401 || res.status === 403)) {
      token = await refreshSession();
      if (!token) return null;
      res = await authFetch('user', {}, token);
    }
    if (!res.ok) throw new Error(errText(res.data, 'Could not check your account session.'));
    return res.data;
  }
  function verifiedTotpFactor(user) {
    var factors = user && Array.isArray(user.factors) ? user.factors : [];
    return factors.filter(function (f) {
      return (f.factor_type === 'totp' || f.type === 'totp') &&
        String(f.status || '').toLowerCase() === 'verified';
    })[0] || null;
  }
  function setToggle(enabled) {
    try {
      var uid = localStorage.getItem('uplyncio_currentUid') || '';
      if (uid) {
        var ud = jsonParse(localStorage.getItem('uplyncio_data_' + uid) || '{}', {});
        ud.twoFaEnabled = !!enabled;
        delete ud.twoFaSecret; /* never keep an authenticator secret locally */
        localStorage.setItem('uplyncio_data_' + uid, JSON.stringify(ud));
      }
    } catch (e) {}
    var toggle = $('twoFaToggle');
    if (toggle) {
      toggle.style.background = enabled ? '#22c55e' : '#e2e8f0';
      toggle.setAttribute('data-on', enabled ? '1' : '0');
      if (toggle.firstElementChild) {
        toggle.firstElementChild.style.left = enabled ? '21px' : '3px';
      }
    }
    if ($('uplSettSecurity')) $('uplSettSecurity').textContent = enabled ? '2FA On' : 'Standard';
    if ($('uplSettSecuritySub')) {
      $('uplSettSecuritySub').textContent = enabled ?
        'Authenticator protection active' : 'Enable 2FA in Activity';
    }
  }
  async function syncFactorStatus(force) {
    if (state.factorChecked && !force) return state.factor;
    state.factorError = '';
    try {
      var user = await sessionUser();
      if (!user) {
        state.factor = null;
        state.factorChecked = true;
        state.factorError = 'session';
        return null;
      }
      if (user.email) state.email = String(user.email).toLowerCase();
      state.factor = verifiedTotpFactor(user);
      state.factorChecked = true;
      setToggle(!!state.factor);
      return state.factor;
    } catch (e) {
      state.factorChecked = true;
      state.factorError = e.message || 'Could not check authenticator status.';
      return null;
    }
  }

  /* ---------- styles + modal ---------- */
  function injectStyles() {
    if ($('uplPwStyles')) return;
    var s = document.createElement('style');
    s.id = 'uplPwStyles';
    s.textContent =
      '.upl-pw-overlay{position:fixed;inset:0;z-index:2147483000;background:rgba(15,23,42,.48);' +
      'backdrop-filter:blur(8px) saturate(1.12);-webkit-backdrop-filter:blur(8px) saturate(1.12);' +
      'display:none;align-items:center;justify-content:center;padding:14px;box-sizing:border-box;' +
      "font-family:'Plus Jakarta Sans',Segoe UI,system-ui,sans-serif}" +
      '.upl-pw-card{background:#fff;width:min(470px,100%);max-height:calc(100dvh - 28px);overflow-y:auto;' +
      'border-radius:22px;box-shadow:0 28px 80px rgba(2,12,35,.35);color:#0f172a}' +
      '.upl-pw-head{background:linear-gradient(120deg,#0b1e4b,#155e9c 58%,#00a889);color:#fff;' +
      'padding:16px 18px;display:flex;align-items:center;gap:10px;position:sticky;top:0;z-index:2}' +
      '.upl-pw-back{border:1px solid rgba(255,255,255,.45);background:rgba(255,255,255,.14);color:#fff;' +
      'border-radius:999px;padding:7px 12px;font:800 12.5px inherit;cursor:pointer;white-space:nowrap}' +
      '.upl-pw-title{flex:1;min-width:0}.upl-pw-title b{display:block;font-size:18px;line-height:1.2;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}' +
      'html body.upl-pw-open #ace-launcher,html body.upl-pw-open #ace-box{display:none!important;visibility:hidden!important;pointer-events:none!important}' +
      '.upl-pw-title span{display:block;font-size:12px;opacity:.82;margin-top:2px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;text-decoration:none}' +
      '.upl-pw-x{width:36px;height:36px;min-width:36px;border-radius:50%;border:1px solid rgba(255,255,255,.45);' +
      'background:rgba(255,255,255,.14);color:#fff;font-size:17px;line-height:1;cursor:pointer;display:grid;place-items:center}' +
      '.upl-pw-body{padding:20px}.upl-pw-note{background:#eef6ff;border:1px solid #c7ddff;color:#1e40af;' +
      'border-radius:13px;padding:12px 14px;font-size:13px;line-height:1.55;margin-bottom:14px}' +
      '.upl-pw-note.green{background:#f0fdf4;border-color:#bbf7d0;color:#166534}' +
      '.upl-pw-note.amber{background:#fffbeb;border-color:#fde68a;color:#92400e}' +
      '.upl-pw-method{width:100%;display:flex;gap:13px;align-items:center;text-align:left;background:#f8fbff;' +
      'border:1.5px solid #dbe7f5;border-radius:16px;padding:15px;margin:0 0 11px;cursor:pointer;font-family:inherit;color:#0f172a}' +
      '.upl-pw-method:hover{border-color:#4f7cff;background:#f2f7ff}.upl-pw-method:disabled{opacity:.62;cursor:wait}' +
      '.upl-pw-ico{width:44px;height:44px;min-width:44px;border-radius:13px;display:grid;place-items:center;font-size:21px;' +
      'background:linear-gradient(135deg,#e0ebff,#ccfbf1)}.upl-pw-method b{display:block;font-size:14.5px}' +
      '.upl-pw-method span{display:block;font-size:12.5px;color:#64748b;line-height:1.45;margin-top:2px;overflow-wrap:anywhere;text-decoration:none}' +
      '.upl-pw-label{display:block;font-size:12px;font-weight:900;letter-spacing:.35px;color:#475569;margin:13px 0 7px;text-transform:uppercase}' +
      '.upl-pw-input{width:100%;box-sizing:border-box;border:1.5px solid #dbe3ef;border-radius:12px;padding:13px 44px 13px 14px;' +
      'font:600 16px inherit;color:#0f172a;background:#fbfdff;outline:none}.upl-pw-input:focus{border-color:#4f7cff;box-shadow:0 0 0 3px rgba(79,124,255,.14)}' +
      '.upl-pw-input.err{border-color:#dc2626!important;box-shadow:0 0 0 3px rgba(220,38,38,.15)!important}' +
      '.upl-pw-code{text-align:center;font-size:25px!important;letter-spacing:9px;font-family:ui-monospace,Menlo,Consolas,monospace!important;padding-right:14px!important}' +
      '.upl-pw-wrap{position:relative}.upl-pw-eye{position:absolute;right:7px;top:50%;transform:translateY(-50%);width:34px;height:34px;' +
      'border:none;background:transparent;cursor:pointer;font-size:17px;border-radius:50%}' +
      '.upl-pw-btn{width:100%;border:none;border-radius:13px;padding:14px 16px;margin-top:15px;cursor:pointer;' +
      'background:linear-gradient(90deg,#4f7cff,#00a889);color:#fff;font:900 14.5px inherit;box-shadow:0 10px 24px rgba(37,99,235,.24)}' +
      '.upl-pw-btn:disabled{opacity:.58;cursor:wait;box-shadow:none}.upl-pw-btn.secondary{background:#eef2f7;color:#334155;box-shadow:none}' +
      '.upl-pw-status{min-height:19px;font-size:13px;line-height:1.45;margin-top:10px;color:#64748b}' +
      '.upl-pw-status.err{color:#dc2626;font-weight:750}.upl-pw-status.ok{color:#15803d;font-weight:750}' +
      '.upl-pw-qr{display:block;width:196px;height:196px;object-fit:contain;margin:8px auto 12px;background:#fff;border:1px solid #e2e8f0;border-radius:14px;padding:8px;box-sizing:border-box}' +
      '.upl-pw-qrbox{width:224px;height:224px;max-width:78vw;max-height:78vw;margin:8px auto 12px;padding:12px;box-sizing:border-box;background:#fff;border:2px solid #e2e8f0;border-radius:16px}' +
      '.upl-pw-qrbox svg{display:block;width:100%!important;height:100%!important}' +
      '.upl-pw-secret{word-break:break-all;background:#f8fafc;border:1px dashed #cbd5e1;border-radius:11px;padding:10px 12px;' +
      'font:700 12.5px ui-monospace,Menlo,Consolas,monospace;text-align:center;color:#334155}' +
      '.upl-pw-req{display:grid;grid-template-columns:1fr 1fr;gap:5px 12px;margin-top:10px;font-size:12px;color:#94a3b8}' +
      '.upl-pw-req .ok{color:#15803d;font-weight:800}.upl-pw-center{text-align:center}' +
      '.upl-pw-bigcheck{width:68px;height:68px;border-radius:50%;background:#dcfce7;color:#16a34a;display:grid;place-items:center;font-size:34px;margin:8px auto 14px}' +
      '@media(max-width:520px){.upl-pw-overlay{padding:10px;align-items:center;height:100dvh;overscroll-behavior:contain}.upl-pw-card{border-radius:22px;max-height:calc(100dvh - 20px);margin:auto}' +
      '.upl-pw-head{padding:13px 12px;gap:8px}.upl-pw-back{padding:6px 9px;font-size:12px}' +
      '.upl-pw-x{width:32px;height:32px;min-width:32px}.upl-pw-body{padding:16px}' +
      '.upl-pw-title b{font-size:15.5px}.upl-pw-title span{font-size:11.5px}' +
      '.upl-pw-method{padding:13px;gap:11px}.upl-pw-ico{width:40px;height:40px;min-width:40px}' +
      '.upl-pw-req{grid-template-columns:1fr}}';
    document.head.appendChild(s);
  }
  function modalHtml() {
    return '<div class="upl-pw-card" role="dialog" aria-modal="true" aria-labelledby="uplPwTitle">' +
      '<div class="upl-pw-head">' +
        '<button type="button" class="upl-pw-back" id="uplPwBack">← Back</button>' +
        '<div class="upl-pw-title"><b id="uplPwTitle">Verify your account</b>' +
        '<span id="uplPwSub">Password security</span></div>' +
        '<button type="button" class="upl-pw-x" id="uplPwClose" aria-label="Close">✕</button>' +
      '</div><div class="upl-pw-body" id="uplPwBody"></div></div>';
  }
  function ensureModal() {
    injectStyles();
    var m = $('uplPwModal');
    if (!m) {
      m = document.createElement('div');
      m.id = 'uplPwModal';
      m.className = 'upl-pw-overlay';
      m.innerHTML = modalHtml();
      document.body.appendChild(m);
      $('uplPwClose').onclick = closeModal;
      $('uplPwBack').onclick = goBack;
      m.addEventListener('click', function (e) { if (e.target === m) closeModal(); });
      document.addEventListener('keydown', function (e) {
        if (e.key === 'Escape' && m.style.display === 'flex') closeModal();
      });
    }
    return m;
  }
  function setHead(title, sub) {
    if ($('uplPwTitle')) $('uplPwTitle').textContent = title;
    if ($('uplPwSub')) $('uplPwSub').textContent = sub || state.email || 'Password security';
  }
  function status(id, msg, kind) {
    var el = $(id);
    if (!el) return;
    el.textContent = msg || '';
    el.className = 'upl-pw-status' + (kind ? ' ' + kind : '');
  }
  function setBusy(busy, btnId, busyText, normalText) {
    state.busy = !!busy;
    var btn = btnId ? $(btnId) : null;
    if (btn) {
      btn.disabled = !!busy;
      if (busy && busyText) btn.textContent = busyText;
      if (!busy && normalText) btn.textContent = normalText;
    }
  }
  function cleanupSecrets() {
    state.verified = null;
    /* emailSent + lastEmailSentAt rehne do: popup band karke dobara kholne
       par naya code bhej kar mail quota zaya na ho (1-minute cooldown). */
    ['uplPwEmailCode', 'uplPwAuthCode', 'uplPwNew', 'uplPwConfirm'].forEach(function (id) {
      if ($(id)) $(id).value = '';
    });
  }
  async function discardUnverifiedFactor() {
    if (!state.enrollId) return;
    var id = state.enrollId;
    state.enrollId = '';
    try { await authFetch('factors/' + encodeURIComponent(id), { method: 'DELETE' }); }
    catch (e) {}
  }
  function closeModal() {
    var m = $('uplPwModal');
    if (m) m.style.display = 'none';
    document.body.classList.remove('upl-pw-open');
    document.body.style.overflow = '';
    cleanupSecrets();
    discardUnverifiedFactor();
    lockField();
  }
  function goBack() {
    if (state.busy) return;
    if (state.step === 'choose' || state.step === 'success') { closeModal(); return; }
    cleanupSecrets();
    state.nextAfterVerify = '';
    discardUnverifiedFactor();
    if (state.purpose === 'password' || state.purpose === 'email') renderChoose();
    else closeModal();
  }

  /* ---------- steps ---------- */
  function authStatusText() {
    if (!state.factorChecked) return 'Checking authenticator status…';
    if (state.factor) return 'Enabled — enter the 6-digit code from your authenticator app.';
    if (state.factorError === 'session') return 'Tap to set up — first verify by email code, then scan the QR code.';
    if (state.factorError) return 'Could not check status. Tap to retry or set up.';
    return 'Not set up yet — tap to set up Google Authenticator / Authy.';
  }
  function renderChoose() {
    state.step = 'choose';
    setHead('Verify your account', state.email || 'Password security');
    var isEmail = state.purpose === 'email';
    $('uplPwBody').innerHTML =
      '<div class="upl-pw-note">🔒 ' + (isEmail ?
        'Verify your identity first, then you can change your account email.' :
        'Your password stays hidden as <b>••••••••</b>. For security, the current password ' +
        'cannot be displayed. Verify your identity first, then you can set and save a new password.') + '</div>' +
      '<button type="button" class="upl-pw-method" id="uplPwChooseEmail">' +
        '<span class="upl-pw-ico">✉️</span><span><b>Email verification code</b>' +
        '<span>Tap and a 6-digit code will be sent instantly to ' + esc(state.email || 'your account email') + '.</span></span></button>' +
      '<button type="button" class="upl-pw-method" id="uplPwChooseAuth">' +
        '<span class="upl-pw-ico">📱</span><span><b>Authenticator app (Two-Factor)</b>' +
        '<span id="uplPwAuthStatus">' + esc(authStatusText()) + '</span></span></button>' +
      '<div class="upl-pw-status" id="uplPwChooseStatus"></div>';
    $('uplPwChooseEmail').onclick = renderEmail;
    $('uplPwChooseAuth').onclick = function () { renderAuthenticator(); };
    syncFactorStatus(false).then(function () {
      var el = $('uplPwAuthStatus');
      if (el && state.step === 'choose') el.textContent = authStatusText();
    });
  }
  function renderEmail() {
    state.step = 'email';
    setHead('Email verification', state.email || 'Password security');
    $('uplPwBody').innerHTML =
      '<div class="upl-pw-note">📩 Sending a <b>6-digit code</b> to <b>' +
      esc(state.email || 'your account email') + '</b> now. Paste the code here — it will verify automatically.</div>' +
      '<label class="upl-pw-label" for="uplPwEmailCode">6-digit code</label>' +
      '<input class="upl-pw-input upl-pw-code" id="uplPwEmailCode" inputmode="numeric" autocomplete="one-time-code" maxlength="6" placeholder="000000">' +
      '<button type="button" class="upl-pw-btn" id="uplPwVerifyEmail">Verify code →</button>' +
      '<button type="button" class="upl-pw-btn secondary" id="uplPwSendEmail">Resend verification code</button>' +
      '<div class="upl-pw-status" id="uplPwEmailStatus"></div>';
    $('uplPwSendEmail').onclick = sendEmailCode;
    $('uplPwVerifyEmail').onclick = verifyEmailCode;
    $('uplPwEmailCode').addEventListener('input', function () {
      this.value = this.value.replace(/\D/g, '').slice(0, 6);
      this.classList.remove('err');
      status('uplPwEmailStatus', '', '');
      if (this.value.length === 6) setTimeout(verifyEmailCode, 250);
    });
    /* Code lazmi: email option select karte hi code khud bhej do */
    setTimeout(function () { if (state.step === 'email') sendEmailCode(); }, 60);
    $('uplPwEmailCode').addEventListener('keydown', function (e) {
      if (e.key === 'Enter') verifyEmailCode();
    });
  }
  function resendCooldownLeft() {
    return Math.max(0, 60 - Math.floor((Date.now() - state.lastEmailSentAt) / 1000));
  }
  function startResendCooldown() {
    if (state.resendTimer) clearInterval(state.resendTimer);
    var tick = function () {
      var btn = $('uplPwSendEmail');
      if (!btn) { clearInterval(state.resendTimer); return; }
      var left = resendCooldownLeft();
      btn.disabled = left > 0;
      btn.textContent = left > 0 ? 'Resend code in 0:' + (left < 10 ? '0' : '') + left : 'Resend verification code';
      if (left <= 0) clearInterval(state.resendTimer);
    };
    tick();
    state.resendTimer = setInterval(tick, 1000);
  }
  async function sendEmailCode() {
    if (state.busy) return;
    if (state.emailSent && resendCooldownLeft() > 0) {
      status('uplPwEmailStatus',
        '✅ Code already sent to ' + state.email + '. Check inbox and spam, then paste the newest code.', 'ok');
      startResendCooldown();
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(state.email)) {
      status('uplPwEmailStatus', '❌ Account email was not found. Please sign in again.', 'err');
      return;
    }
    state.lastEmailSentAt = Date.now();
    setBusy(true, 'uplPwSendEmail', 'Sending code…');
    status('uplPwEmailStatus', 'Sending 6-digit code… please wait, do not close this popup.', '');
    try {
      var res;
      if (window.UplyncioAuth && typeof UplyncioAuth.recover === 'function') {
        res = await UplyncioAuth.recover(state.email);
        if (!res.success) throw new Error(res.error || 'Could not send code.');
      } else {
        var r = await authFetch('recover?redirect_to=' +
          encodeURIComponent('https://uplyncio.com' + location.pathname),
          { method: 'POST', body: { email: state.email }, timeoutMs: 90000 }, KEY);
        if (!r.ok) throw new Error(errText(r.data, 'Could not send code.'));
      }
      state.emailSent = true;
      status('uplPwEmailStatus',
        '✅ Code sent to ' + state.email + '. Check inbox and spam, then enter the newest code.', 'ok');
      var input = $('uplPwEmailCode');
      if (input) { input.value = ''; input.focus(); }
    } catch (e) {
      state.emailSent = false; /* timeout/504 = code not sent, resend must work */
      status('uplPwEmailStatus', e.message || '❌ Could not send code. Please try again.', 'err');
    } finally {
      setBusy(false, 'uplPwSendEmail', '', 'Resend verification code');
      startResendCooldown();
    }
  }
  async function verifyEmailCode() {
    if (state.busy) return;
    var code = (($('uplPwEmailCode') || {}).value || '').replace(/\D/g, '');
    if (code.length !== 6) {
      status('uplPwEmailStatus', '❌ Please enter the full 6-digit code from your email.', 'err');
      if ($('uplPwEmailCode')) $('uplPwEmailCode').classList.add('err');
      if ($('uplPwEmailCode')) $('uplPwEmailCode').focus();
      return;
    }
    setBusy(true, 'uplPwVerifyEmail', 'Verifying…');
    status('uplPwEmailStatus', 'Verifying code…', '');
    try {
      var token = '', refresh = '';
      if (window.UplyncioAuth && typeof UplyncioAuth.verifyRecovery === 'function') {
        var res = await UplyncioAuth.verifyRecovery(state.email, code);
        if (!res.success || !res.access_token) {
          throw new Error(/invalid|expired|wrong/i.test(res.error || '') ?
            '❌ Wrong or expired code. Please check the 6-digit code in your email and try again.' :
            (res.error || '❌ Wrong or expired code. Please try again.'));
        }
        token = res.access_token;
        refresh = res.refresh_token || '';
      } else {
        var r = await authFetch('verify', {
          method: 'POST', timeoutMs: 90000, body: { type: 'recovery', email: state.email, token: code }
        }, KEY);
        if (!r.ok || !r.data.access_token) {
          throw new Error(errText(r.data, 'Wrong or expired code. Please try again.'));
        }
        token = r.data.access_token;
        refresh = r.data.refresh_token || '';
      }
      state.verified = {
        token: token, refresh: refresh, method: 'email code',
        expires: Date.now() + 10 * 60 * 1000
      };
      storeSession(token, refresh);
      state.emailSent = false; /* code use ho gaya, agli dafa naya code */
      state.factorChecked = false;
      if (state.nextAfterVerify === 'authenticator') {
        state.nextAfterVerify = '';
        await syncFactorStatus(true);
        renderAuthenticator();
      } else if (state.purpose === 'email') {
        renderNewEmail();
      } else {
        renderNewPassword();
      }
    } catch (e) {
      status('uplPwEmailStatus', e.message || '❌ Wrong or expired code. Please try again.', 'err');
      if ($('uplPwEmailCode')) $('uplPwEmailCode').classList.add('err');
    } finally {
      setBusy(false, 'uplPwVerifyEmail', '', 'Verify code →');
    }
  }

  async function renderAuthenticator() {
    state.step = 'authenticator';
    setHead(state.purpose === 'disable2fa' ? 'Disable authenticator' : 'Authenticator verification',
      state.email || 'Password security');
    $('uplPwBody').innerHTML =
      '<div class="upl-pw-note">Checking your authenticator status…</div>' +
      '<div class="upl-pw-status" id="uplPwAuthMsg"></div>';
    await syncFactorStatus(true);
    if (state.step !== 'authenticator') return;
    if (state.factorError === 'session' || !findToken()) {
      $('uplPwBody').innerHTML =
        '<div class="upl-pw-note">📱 To turn on the authenticator, first verify by email code. ' +
        'Tap below — a 6-digit code will be sent instantly to <b>' + esc(state.email || 'your account email') +
        '</b>. After verification, the QR code to set up Google Authenticator / Authy will open here.</div>' +
        '<button type="button" class="upl-pw-btn" id="uplPwUseEmail">Send email code & continue →</button>' +
        '<div class="upl-pw-status" id="uplPwAuthMsg"></div>';
      $('uplPwUseEmail').onclick = function () {
        state.nextAfterVerify = 'authenticator';
        renderEmail();
      };
      return;
    }
    if (state.factor) {
      $('uplPwBody').innerHTML =
        '<div class="upl-pw-note green">✅ Authenticator is enabled for this account. ' +
        'Enter the current 6-digit code from Google Authenticator, Authy, or your TOTP app.</div>' +
        '<label class="upl-pw-label" for="uplPwAuthCode">Authenticator code</label>' +
        '<input class="upl-pw-input upl-pw-code" id="uplPwAuthCode" inputmode="numeric" autocomplete="one-time-code" maxlength="6" placeholder="000000">' +
        '<button type="button" class="upl-pw-btn" id="uplPwVerifyAuth">' +
        (state.purpose === 'disable2fa' ? 'Verify & disable authenticator' : 'Verify authenticator →') + '</button>' +
        '<div class="upl-pw-status" id="uplPwAuthMsg"></div>';
      $('uplPwVerifyAuth').onclick = function () { verifyAuthenticator(state.factor.id, false); };
      bindAuthCode(function () { verifyAuthenticator(state.factor.id, false); });
      return;
    }
    $('uplPwBody').innerHTML =
      '<div class="upl-pw-note">📱 Authenticator is not set up on this account yet. ' +
      'Set it up once with Google Authenticator, Authy, or any TOTP app, then use its 6-digit code here.</div>' +
      (state.factorError && state.factorError !== 'session' ?
        '<div class="upl-pw-note amber">' + esc(state.factorError) + '</div>' : '') +
      '<button type="button" class="upl-pw-btn" id="uplPwSetupAuth">Set up authenticator</button>' +
      (state.purpose === 'password' || state.purpose === 'email' ?
        '<button type="button" class="upl-pw-btn secondary" id="uplPwUseEmail">Use email code instead</button>' : '') +
      '<div class="upl-pw-status" id="uplPwAuthMsg"></div>';
    $('uplPwSetupAuth').onclick = setupAuthenticator;
    if ($('uplPwUseEmail')) $('uplPwUseEmail').onclick = renderEmail;
  }
  function bindAuthCode(fn) {
    var input = $('uplPwAuthCode');
    if (!input) return;
    input.addEventListener('input', function () {
      this.value = this.value.replace(/\D/g, '').slice(0, 6);
      this.classList.remove('err');
      status('uplPwAuthMsg', '', '');
      if (this.value.length === 6) setTimeout(fn, 250);
    });
    input.addEventListener('keydown', function (e) { if (e.key === 'Enter') fn(); });
    setTimeout(function () { input.focus(); }, 80);
  }
  async function setupAuthenticator() {
    if (state.busy) return;
    setBusy(true, 'uplPwSetupAuth', 'Creating QR code…');
    status('uplPwAuthMsg', 'Creating your authenticator QR code…', '');
    try {
      var email = (window.Uplyncio2FA && Uplyncio2FA.accountEmail()) || state.email || accountEmail();
      var label = window.Uplyncio2FA ? Uplyncio2FA.labelFor(email) : ('Uplyncio: ' + email);
      var res = await authFetch('factors', {
        method: 'POST',
        body: {
          factor_type: 'totp',
          friendly_name: label,
          issuer: 'Uplyncio'
        }
      });
      if (!res.ok || !res.data.id) {
        throw new Error(errText(res.data, 'Could not start authenticator setup.'));
      }
      state.enrollId = res.data.id;
      var totp = res.data.totp || {};
      var qrBox = window.Uplyncio2FA
        ? await Uplyncio2FA.qrHtmlFor(totp, email, 'upl-pw-qrbox', qrHtml(totp.qr_code))
        : qrHtml(totp.qr_code);
      $('uplPwBody').innerHTML =
        '<div class="upl-pw-note">Scan this QR code with <b>Google Authenticator</b>, <b>Authy</b>, ' +
        'or any TOTP app. It will appear as <b>' + esc(label) + '</b>. Then enter the 6-digit code shown in the app.</div>' +
        (qrBox || '<div class="upl-pw-note">QR code could not be shown. Please add the manual setup key below in your authenticator app instead.</div>') +
        (totp.secret ?
          '<label class="upl-pw-label">Manual setup key</label>' +
          '<div style="font-size:12.5px;color:#64748b">Account name: <b>' + esc(label) + '</b></div>' +
          '<div class="upl-pw-secret">' + esc(totp.secret) + '</div>' : '') +
        '<label class="upl-pw-label" for="uplPwAuthCode">Authenticator code</label>' +
        '<input class="upl-pw-input upl-pw-code" id="uplPwAuthCode" inputmode="numeric" autocomplete="one-time-code" maxlength="6" placeholder="000000">' +
        '<button type="button" class="upl-pw-btn" id="uplPwVerifyAuth">Verify & enable authenticator</button>' +
        '<div class="upl-pw-status" id="uplPwAuthMsg"></div>';
      $('uplPwVerifyAuth').onclick = function () { verifyAuthenticator(state.enrollId, true); };
      bindAuthCode(function () { verifyAuthenticator(state.enrollId, true); });
    } catch (e) {
      status('uplPwAuthMsg', e.message || '❌ Could not start authenticator setup.', 'err');
    } finally {
      setBusy(false, 'uplPwSetupAuth', '', 'Set up authenticator');
    }
  }
  async function verifyAuthenticator(factorId, isSetup) {
    if (state.busy) return;
    var code = (($('uplPwAuthCode') || {}).value || '').replace(/\D/g, '');
    if (!factorId) {
      status('uplPwAuthMsg', '❌ Authenticator setup expired. Please start again.', 'err');
      return;
    }
    if (code.length !== 6) {
      status('uplPwAuthMsg', '❌ Please enter the full 6-digit authenticator code.', 'err');
      if ($('uplPwAuthCode')) $('uplPwAuthCode').classList.add('err');
      if ($('uplPwAuthCode')) $('uplPwAuthCode').focus();
      return;
    }
    setBusy(true, 'uplPwVerifyAuth', 'Verifying…');
    status('uplPwAuthMsg', 'Verifying authenticator code…', '');
    try {
      var challenge = await authFetch(
        'factors/' + encodeURIComponent(factorId) + '/challenge',
        { method: 'POST', body: {} });
      if (!challenge.ok || !challenge.data.id) {
        throw new Error(errText(challenge.data, 'Could not create authenticator challenge.'));
      }
      var verified = await authFetch(
        'factors/' + encodeURIComponent(factorId) + '/verify',
        { method: 'POST', body: { challenge_id: challenge.data.id, code: code } });
      if (!verified.ok || !verified.data.access_token) {
        throw new Error(errText(verified.data, 'Wrong authenticator code. Please try again.'));
      }
      storeSession(verified.data.access_token, verified.data.refresh_token || '');
      state.factor = { id: factorId, factor_type: 'totp', status: 'verified', friendly_name: window.Uplyncio2FA ? Uplyncio2FA.labelFor() : '' };
      state.factorChecked = true;
      state.factorError = '';
      state.enrollId = '';
      setToggle(true);

      if (state.purpose === 'disable2fa') {
        var del = await authFetch('factors/' + encodeURIComponent(factorId),
          { method: 'DELETE' }, verified.data.access_token);
        if (!del.ok) throw new Error(errText(del.data, 'Authenticator could not be disabled.'));
        state.factor = null;
        setToggle(false);
        renderSuccess('Authenticator disabled',
          'Two-factor authentication has been removed from this account.');
        toast('🔓 Authenticator disabled', '#64748b');
        return;
      }
      if (state.purpose === 'setup2fa') {
        renderSuccess('Authenticator enabled',
          'Your authenticator app is now connected. You can use its 6-digit code for password changes.');
        toast('🔐 Authenticator enabled successfully!', '#16a34a');
        return;
      }
      state.verified = {
        token: verified.data.access_token,
        refresh: verified.data.refresh_token || '',
        method: 'authenticator',
        expires: Date.now() + 10 * 60 * 1000
      };
      if (state.purpose === 'email') renderNewEmail();
      else renderNewPassword();
    } catch (e) {
      status('uplPwAuthMsg', e.message || '❌ Wrong authenticator code. Please try again.', 'err');
      if ($('uplPwAuthCode')) $('uplPwAuthCode').classList.add('err');
    } finally {
      setBusy(false, 'uplPwVerifyAuth', '',
        isSetup ? 'Verify & enable authenticator' :
          (state.purpose === 'disable2fa' ? 'Verify & disable authenticator' : 'Verify authenticator →'));
    }
  }

  function renderNewEmail() {
    state.step = 'new-email';
    setHead('Change account email', 'Verified by ' + (state.verified ? state.verified.method : 'verification'));
    $('uplPwBody').innerHTML =
      '<div class="upl-pw-note green">✅ Identity verified. Current email: <b>' + esc(state.email) + '</b></div>' +
      '<label class="upl-pw-label" for="uplPwNewEmail">New email address</label>' +
      '<input class="upl-pw-input" id="uplPwNewEmail" type="email" autocomplete="email" placeholder="new@email.com" style="padding-right:14px">' +
      '<button type="button" class="upl-pw-btn" id="uplPwSaveEmail">Save new email</button>' +
      '<div class="upl-pw-status" id="uplPwSaveEmailStatus"></div>';
    $('uplPwSaveEmail').onclick = saveNewEmail;
    $('uplPwNewEmail').addEventListener('keydown', function (e) {
      if (e.key === 'Enter') saveNewEmail();
    });
    setTimeout(function () { if ($('uplPwNewEmail')) $('uplPwNewEmail').focus(); }, 80);
  }
  async function saveNewEmail() {
    if (state.busy) return;
    if (!state.verified || Date.now() > state.verified.expires) {
      cleanupSecrets(); renderChoose();
      status('uplPwChooseStatus', '❌ Verification expired. Please verify again.', 'err');
      return;
    }
    var next = String((($('uplPwNewEmail') || {}).value || '')).trim().toLowerCase();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(next)) {
      status('uplPwSaveEmailStatus', '❌ Please enter a valid new email address.', 'err');
      return;
    }
    if (next === state.email) {
      status('uplPwSaveEmailStatus', '❌ This is already your account email.', 'err');
      return;
    }
    setBusy(true, 'uplPwSaveEmail', 'Saving email…');
    status('uplPwSaveEmailStatus', 'Saving your new email…', '');
    try {
      var res = await authFetch('user', {
        method: 'PUT', body: { email: next }
      }, state.verified.token);
      if (!res.ok) throw new Error(errText(res.data, 'Email could not be changed. Please verify again.'));
      var confirmed = String((res.data && res.data.email) || '').toLowerCase() === next;
      if (confirmed) {
        state.email = next;
        var el = $('settEmail'); if (el) el.value = next;
        try {
          var u = localUser(); u.email = next;
          localStorage.setItem('uplyncio_user', JSON.stringify(u));
        } catch (e) {}
      }
      cleanupSecrets();
      renderSuccess(confirmed ? 'Email changed' : 'Confirm your new email',
        confirmed ? 'Your account email is now ' + next + '.' :
          'A confirmation link has been sent to ' + next + '. Open that email and click the link to finish the change. Until then, ' + state.email + ' stays active.');
      toast('✅ Email change saved!', '#16a34a');
    } catch (e) {
      status('uplPwSaveEmailStatus', e.message || '❌ Email could not be changed. Please try again.', 'err');
    } finally {
      setBusy(false, 'uplPwSaveEmail', '', 'Save new email');
    }
  }
  function passwordChecks(p) {
    return [
      ['At least 8 characters', p.length >= 8],
      ['Uppercase letter (A-Z)', /[A-Z]/.test(p)],
      ['Lowercase letter (a-z)', /[a-z]/.test(p)],
      ['Number (0-9)', /[0-9]/.test(p)],
      ['Special character (!@#$%)', /[^A-Za-z0-9]/.test(p)]
    ];
  }
  function renderNewPassword() {
    state.step = 'new-password';
    setHead('Set a new password', 'Verified by ' + (state.verified ? state.verified.method : 'verification'));
    $('uplPwBody').innerHTML =
      '<div class="upl-pw-note green">✅ Identity verified. Your current password remains hidden ' +
      'because it is stored securely hashed. Enter a new password below and save it.</div>' +
      '<label class="upl-pw-label" for="uplPwNew">New password</label>' +
      '<div class="upl-pw-wrap"><input class="upl-pw-input" id="uplPwNew" type="password" ' +
      'autocomplete="new-password" placeholder="Enter new password">' +
      '<button type="button" class="upl-pw-eye" data-eye="uplPwNew" aria-label="Show or hide new password">👁️</button></div>' +
      '<div class="upl-pw-req" id="uplPwReq"></div>' +
      '<label class="upl-pw-label" for="uplPwConfirm">Confirm new password</label>' +
      '<div class="upl-pw-wrap"><input class="upl-pw-input" id="uplPwConfirm" type="password" ' +
      'autocomplete="new-password" placeholder="Enter new password again">' +
      '<button type="button" class="upl-pw-eye" data-eye="uplPwConfirm" aria-label="Show or hide confirm password">👁️</button></div>' +
      '<button type="button" class="upl-pw-btn" id="uplPwSave">Save new password</button>' +
      '<div class="upl-pw-status" id="uplPwSaveStatus"></div>';
    Array.prototype.forEach.call(document.querySelectorAll('[data-eye]'), function (btn) {
      btn.onclick = function () {
        var input = $(btn.getAttribute('data-eye'));
        if (input) input.type = input.type === 'password' ? 'text' : 'password';
      };
    });
    function renderReq() {
      var p = $('uplPwNew').value || '';
      $('uplPwReq').innerHTML = passwordChecks(p).map(function (c) {
        return '<span class="' + (c[1] ? 'ok' : '') + '">' + (c[1] ? '✓ ' : '• ') + esc(c[0]) + '</span>';
      }).join('');
      status('uplPwSaveStatus', '', '');
    }
    $('uplPwNew').addEventListener('input', renderReq);
    $('uplPwConfirm').addEventListener('input', function () {
      status('uplPwSaveStatus', '', '');
    });
    $('uplPwConfirm').addEventListener('keydown', function (e) {
      if (e.key === 'Enter') saveNewPassword();
    });
    $('uplPwSave').onclick = saveNewPassword;
    renderReq();
    setTimeout(function () { if ($('uplPwNew')) $('uplPwNew').focus(); }, 80);
  }
  async function saveNewPassword() {
    if (state.busy) return;
    if (!state.verified || Date.now() > state.verified.expires) {
      cleanupSecrets();
      renderChoose();
      status('uplPwChooseStatus', '❌ Verification expired. Please verify again.', 'err');
      return;
    }
    var p1 = ($('uplPwNew') || {}).value || '';
    var p2 = ($('uplPwConfirm') || {}).value || '';
    var failed = passwordChecks(p1).filter(function (c) { return !c[1]; })[0];
    if (failed) {
      status('uplPwSaveStatus', '❌ Password needs: ' + failed[0] + '.', 'err');
      if ($('uplPwNew')) $('uplPwNew').focus();
      return;
    }
    if (p1 !== p2) {
      status('uplPwSaveStatus', '❌ New password and confirm password do not match.', 'err');
      if ($('uplPwConfirm')) $('uplPwConfirm').focus();
      return;
    }
    setBusy(true, 'uplPwSave', 'Saving password…');
    status('uplPwSaveStatus', 'Saving your new password…', '');
    try {
      var res = await authFetch('user', {
        method: 'PUT', body: { password: p1 }
      }, state.verified.token);
      if (!res.ok) {
        throw new Error(errText(res.data,
          'Password could not be saved. Please verify again.'));
      }
      storeSession(state.verified.token, state.verified.refresh);
      cleanupSecrets();
      lockField();
      renderSuccess('Password saved',
        'Your new password has been saved. Use it the next time you sign in with email and password.');
      toast('✅ Password changed successfully!', '#16a34a');
    } catch (e) {
      status('uplPwSaveStatus', e.message || '❌ Password could not be saved. Please try again.', 'err');
    } finally {
      setBusy(false, 'uplPwSave', '', 'Save new password');
    }
  }
  function renderSuccess(title, text) {
    state.step = 'success';
    setHead(title, state.email || 'Password security');
    $('uplPwBody').innerHTML =
      '<div class="upl-pw-center"><div class="upl-pw-bigcheck">✓</div>' +
      '<div style="font-size:17px;font-weight:900;margin-bottom:7px">' + esc(title) + '</div>' +
      '<div style="font-size:13.5px;color:#64748b;line-height:1.6">' + esc(text) + '</div></div>' +
      '<button type="button" class="upl-pw-btn" id="uplPwDone">Done</button>';
    $('uplPwDone').onclick = closeModal;
  }

  function openModal(purpose) {
    state.purpose = purpose || 'password';
    state.email = accountEmail();
    cleanupSecrets();
    state.nextAfterVerify = '';
    var m = ensureModal();
    m.style.display = 'flex';
    document.body.classList.add('upl-pw-open');
    document.body.style.overflow = 'hidden';
    if (state.purpose === 'password' || state.purpose === 'email') renderChoose();
    else renderAuthenticator();
  }

  /* ---------- settings field lock ---------- */
  function lockField() {
    var mail = $('settEmail');
    if (mail) {
      mail.readOnly = true;
      mail.title = 'Verify your account to change your email';
      var mwrap = mail.parentElement;
      var mbtn = mwrap ? mwrap.querySelector('button') : null;
      if (mbtn) mbtn.innerHTML = '✏️';
      if (mbtn && !mbtn.__uplPwBound) {
        mbtn.__uplPwBound = true;
        mbtn.type = 'button';
        mbtn.title = 'Verify account to change email';
        mbtn.setAttribute('aria-label', 'Verify account to change email');
        mbtn.removeAttribute('onclick');
        mbtn.onclick = function (e) { e.preventDefault(); openModal('email'); };
      }
    }
    var pass = $('settPass');
    if (!pass) return;
    pass.readOnly = true;
    pass.type = 'password';
    pass.value = MASK;
    pass.placeholder = MASK;
    pass.autocomplete = 'current-password';
    pass.setAttribute('aria-label', 'Password hidden. Verify your account to change it.');
    pass.title = 'Verify your account to change your password';
    pass.style.letterSpacing = '2px';
    pass.onclick = function () { openModal('password'); };

    var wrap = pass.parentElement;
    var labelWrap = wrap && wrap.parentElement;
    var label = labelWrap ? labelWrap.querySelector('label') : null;
    if (label && label.textContent !== 'Password *') label.textContent = 'Password *';

    if (wrap) {
      var btn = wrap.querySelector('button');
      if (btn) btn.innerHTML = '✏️';
      if (btn && !btn.__uplPwBound) {
        btn.__uplPwBound = true;
        btn.type = 'button';
        btn.title = 'Verify account to change password';
        btn.setAttribute('aria-label', 'Verify account to change password');
        btn.removeAttribute('onclick');
        btn.onclick = function (e) {
          e.preventDefault();
          openModal('password');
        };
      }
      if (labelWrap && !$('uplPwFieldNote')) {
        var note = document.createElement('div');
        note.id = 'uplPwFieldNote';
        note.style.cssText = 'font-size:11.5px;color:#64748b;line-height:1.45;margin-top:6px';
        note.textContent = '🔒 Protected — verify with email code or authenticator to change it.';
        labelWrap.appendChild(note);
      }
    }
  }

  /* Main Save Changes must never treat the masked bullets as a password. */
  var previousSave = window.saveSettings;
  if (typeof previousSave === 'function' && !previousSave.__uplPwSafe) {
    var safeSave = async function () {
      var pass = $('settPass');
      if (pass) pass.value = '';
      try {
        return await previousSave.apply(this, arguments);
      } finally {
        lockField();
      }
    };
    safeSave.__uplPwSafe = true;
    window.saveSettings = safeSave;
  }

  var previousEditField = window.editField;
  window.editField = function (id) {
    if (id === 'settPass') { openModal('password'); return; }
    if (id === 'settEmail') { openModal('email'); return; }
    if (typeof previousEditField === 'function') {
      return previousEditField.apply(this, arguments);
    }
  };
  window.openChangePassword = function () { openModal('password'); };
  window.openPasswordSecurity = function () { openModal('password'); };
  window.openChangeEmail = function () { openModal('email'); };

  /* Replace the old /api/2fa setup with real Supabase authenticator MFA. */
  window.open2FASetup = function () { openModal('setup2fa'); };
  window.load2FAState = function () { syncFactorStatus(true); };
  window.toggleTwoFa = async function () {
    await syncFactorStatus(true);
    if (state.factor) openModal('disable2fa');
    else openModal('setup2fa');
  };

  ['showBuyerSettings', 'showSettings'].forEach(function (name) {
    var old = window[name];
    if (typeof old !== 'function' || old.__uplPwWrapped) return;
    var wrapped = function () {
      var result = old.apply(this, arguments);
      setTimeout(function () {
        lockField();
        syncFactorStatus(false);
      }, 140);
      return result;
    };
    wrapped.__uplPwWrapped = true;
    window[name] = wrapped;
  });

  function init() {
    lockField();
    syncFactorStatus(false);
  }
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
  setTimeout(lockField, 700);
  setTimeout(lockField, 1600);
})();
