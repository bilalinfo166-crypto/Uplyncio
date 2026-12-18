// Uplyncio chatbot — bottom-right on every page, lifted above footer bars so Contact links stay visible, trained via /chatbot-kb.js
(function () {
  if (window.__uplyncioChatbot) return;
  window.__uplyncioChatbot = true;
  var OPEN = false, MSGS = [];
  var QUICK = ['💰 Pricing', '📝 How to order', '🌐 Become a publisher', '🔑 Forgot password', '✉️ Contact Us'];
  var FLOW = null; // account recovery / reactivation state machine
  var SB_URL='https://ridafwpazwqjhimecyyl.supabase.co';
  var SB_KEY='sb_publishable_WU1giuRq6nM-GbGhZZGJxg_dnWSwYS3';

  var STYLE = [
    '#ace-launcher{position:fixed!important;bottom:calc(18px + env(safe-area-inset-bottom))!important;right:max(16px,env(safe-area-inset-right))!important;top:auto!important;left:auto!important;margin:0!important;z-index:2147483646!important;display:flex!important;transform:none!important;max-width:calc(100vw - 24px)!important;isolation:isolate;align-items:center;gap:10px;opacity:1!important;visibility:visible!important;pointer-events:auto!important;font-family:"Plus Jakarta Sans",Arial,sans-serif;touch-action:none;cursor:grab}',
    '#ace-launcher.ace-dragging{cursor:grabbing;transition:none!important}',
    '#ace-help-pill{display:flex;align-items:center;background:rgba(255,255,255,.97);border:1px solid rgba(6,42,58,.18);border-radius:999px;box-shadow:0 8px 28px rgba(6,42,58,.28),0 0 0 2px rgba(255,255,255,.65);padding:3px 5px 3px 12px;min-height:38px;box-sizing:border-box}',
    '#ace-help-main{appearance:none;-webkit-appearance:none;background:transparent;border:none;cursor:pointer;color:#073b4c;font:700 13px/1 "Plus Jakarta Sans",Arial,sans-serif;padding:5px 5px 5px 0;white-space:nowrap}',
    '#ace-help-close{appearance:none;-webkit-appearance:none;background:transparent;border:none;cursor:pointer;color:#073b4c;font:400 18px/1 Arial,sans-serif;width:24px;height:24px;min-width:24px!important;min-height:24px!important;aspect-ratio:1/1;flex:0 0 auto;padding:0;display:flex;align-items:center;justify-content:center;border-radius:50%}',
    '#ace-help-close:hover{background:rgba(6,42,58,.08)}',
    '#ace-btn{position:relative;appearance:none;-webkit-appearance:none;width:60px;height:60px;flex:0 0 60px;border-radius:50%;background:linear-gradient(135deg,#3b82f6,#1d4ed8);border:none;box-shadow:0 10px 28px rgba(29,78,216,.42);cursor:pointer;color:#fff;padding:0;margin:0;display:flex;align-items:center;justify-content:center;transition:transform .18s ease,box-shadow .18s ease}',
    '#ace-btn:hover{transform:scale(1.06)}#ace-icon{display:flex;align-items:center;justify-content:center;line-height:0}#ace-icon svg{width:31px;height:31px;display:block}',
    '#ace-badge{position:absolute;top:-4px;right:-4px;background:#ef4444;color:#fff;font-size:9px;font-weight:800;width:18px;height:18px;border-radius:50%;display:none;align-items:center;justify-content:center;border:2px solid #fff;font-family:Arial,sans-serif;z-index:2}',
    '#ace-box{position:fixed!important;bottom:90px!important;right:16px!important;top:auto!important;left:auto!important;width:min(440px,calc(100vw - 24px));height:min(700px,calc(100dvh - 106px));background:#fff;border-radius:20px;box-shadow:0 24px 80px rgba(0,0,0,.25);z-index:2147483647!important;display:none;transform:none;flex-direction:column;overflow:hidden;font-family:"Plus Jakarta Sans",Arial,sans-serif}',
    '#ace-box.open{display:flex;animation:aceUp .3s cubic-bezier(.34,1.56,.64,1)}',
    '@keyframes aceUp{from{opacity:0;transform:translateY(16px) scale(.96)}to{opacity:1;transform:none}}',
    '#ace-head{background:linear-gradient(135deg,#0a2a44,#0b7c86);padding:15px 18px;display:flex;align-items:center;gap:12px}',
    '#ace-av{width:42px;height:42px;border-radius:50%;background:#fff;display:flex;align-items:center;justify-content:center;font-size:21px;flex-shrink:0}',
    '#ace-head{color:#fff!important}#ace-info{flex:1}#ace-info h4{color:#ffffff!important;font-size:15px;font-weight:700;margin:0 0 2px}#ace-info p{color:rgba(255,255,255,.92)!important;font-size:11.5px;margin:0}',
    '.ace-hbtn{background:rgba(255,255,255,.15);border:none;color:#fff;cursor:pointer;width:32px;height:32px;min-width:32px!important;min-height:32px!important;aspect-ratio:1/1;flex:0 0 auto;padding:0;line-height:1;display:inline-flex;align-items:center;justify-content:center;border-radius:50%;font-size:15px}',
    '#ace-msgs{flex:1;overflow-y:auto;padding:16px;display:flex;flex-direction:column;gap:12px;background:#f0f4fa}',
    '.ace-row{display:flex;gap:8px;align-items:flex-end;max-width:90%}',
    '.ace-row.bot{align-self:flex-start}.ace-row.user{align-self:flex-end;flex-direction:row-reverse}',
    '.ace-av-sm{width:28px;height:28px;border-radius:50%;background:linear-gradient(135deg,#0a2a44,#0b7c86);display:flex;align-items:center;justify-content:center;font-size:13px;flex-shrink:0}',
    '.ace-bubble{padding:11px 14px;border-radius:16px;font-size:13.5px;line-height:1.6;word-break:break-word}',
    '.bot .ace-bubble{background:#fff;color:#1a202c;border:1px solid #e5e9f0;border-bottom-left-radius:4px}',
    '.user .ace-bubble{background:linear-gradient(135deg,#00c9a7,#0b7c86);color:#fff;border-bottom-right-radius:4px}',
    '.ace-bubble a{color:#0b7c86;font-weight:600}',
    '#ace-quick{padding:10px 14px;display:none;gap:7px;flex-wrap:wrap;border-top:1px solid #f0f2f5;background:#fff}',
    '.ace-qbtn{padding:7px 13px;background:#fff;border:1.5px solid #d1d9e6;color:#374151;border-radius:100px;font-size:12px;font-weight:600;cursor:pointer;font-family:inherit}',
    '.ace-qbtn:hover{background:#e6fbf5;border-color:#00c9a7;color:#0b7c86}',
    '#ace-input-wrap{padding:12px 14px;border-top:1px solid #e8ecf1;display:flex;gap:8px;align-items:flex-end;background:#fff}',
    '#ace-input{flex:1;border:1.5px solid #e2e8f0;border-radius:18px;padding:14px 16px;font-size:14px;line-height:1.5;font-family:inherit;outline:none;resize:vertical;min-height:58px;max-height:160px;box-sizing:border-box;background:#f8faff;color:#1a202c}',
    '#ace-send{width:40px;height:40px;border-radius:50%;background:linear-gradient(135deg,#00c9a7,#0b7c86);border:none;cursor:pointer;color:#fff;font-size:17px;flex-shrink:0}',
    '.ace-typing{display:flex;gap:4px;padding:12px 14px;background:#fff;border:1px solid #e5e9f0;border-radius:16px;border-bottom-left-radius:4px}',
    '.ace-tdot{width:7px;height:7px;border-radius:50%;background:#94a3b8;animation:ab 1.2s infinite}.ace-tdot:nth-child(2){animation-delay:.2s}.ace-tdot:nth-child(3){animation-delay:.4s}',
    '@keyframes ab{0%,60%,100%{transform:none}30%{transform:translateY(-6px)}}',
    '.ace-cform{display:flex;flex-direction:column;gap:8px;margin-top:8px}',
    '.ace-cform input,.ace-cform textarea{width:100%;box-sizing:border-box;border:1.5px solid #d1d9e6;border-radius:10px;padding:9px 12px;font-size:13px;font-family:inherit;outline:none;background:#f8faff;color:#1a202c}',
    '.ace-cform input:focus,.ace-cform textarea:focus{border-color:#00c9a7}',
    '.ace-cform textarea{resize:vertical;min-height:180px;line-height:1.55;padding:12px 14px;font-size:14px}',
    '.ace-cbtns{display:flex;gap:8px}',
    '.ace-csend{flex:1;background:linear-gradient(135deg,#00c9a7,#0b7c86);color:#fff;border:none;border-radius:10px;padding:10px;font-size:13px;font-weight:700;cursor:pointer;font-family:inherit}',
    '.ace-csend:disabled{opacity:.55;cursor:wait}',
    '.ace-ccancel{background:#fff;border:1.5px solid #d1d9e6;color:#374151;border-radius:10px;padding:10px 14px;font-size:13px;font-weight:600;cursor:pointer;font-family:inherit}',
    '.ace-cerr{color:#dc2626;font-size:12px;font-weight:600;display:none}',
    '@media(max-width:480px){#ace-box{right:12px!important;bottom:84px!important;height:min(680px,calc(100dvh - 100px))}#ace-launcher{bottom:calc(16px + env(safe-area-inset-bottom))!important;right:max(12px,env(safe-area-inset-right))!important;gap:8px}#ace-help-pill{min-height:34px;padding:2px 4px 2px 10px}#ace-help-main{font-size:12px;padding-right:4px}#ace-help-close{width:24px;height:24px;min-width:24px!important;min-height:24px!important;font-size:16px}#ace-btn{width:54px;height:54px;flex-basis:54px}#ace-icon svg{width:28px;height:28px}}'
  ].join('\n');

  var ICON_CHAT = '<svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M12 3C6.48 3 2 6.58 2 11c0 2.52 1.46 4.75 3.74 6.17-.12 1.02-.52 2.35-1.24 3.33 1.9-.18 3.62-.92 4.83-1.83.83.22 1.72.33 2.67.33 5.52 0 10-3.58 10-8S17.52 3 12 3Z" fill="#fff"/><circle cx="8" cy="11" r="1.35" fill="#1d4ed8"/><circle cx="12" cy="11" r="1.35" fill="#1d4ed8"/><circle cx="16" cy="11" r="1.35" fill="#1d4ed8"/></svg>';
  var ICON_CLOSE = '<svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18" stroke="#fff" stroke-width="2.6" stroke-linecap="round"/></svg>';
  function esc(s) { return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;'); }
  function fmt(s) {
    return esc(s)
      .replace(/\[([^\]]+)\]\((\/[a-z0-9\-\/\.#]*)\)/gi, '<a href="$2">$1</a>')
      .replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>')
      .replace(/\n/g, '<br>');
  }
  function append(role, text) {
    var msgs = document.getElementById('ace-msgs');
    var row = document.createElement('div');
    row.className = 'ace-row ' + role;
    row.innerHTML = (role === 'bot' ? '<div class="ace-av-sm">🤖</div>' : '') +
      '<div class="ace-bubble">' + fmt(text) + '</div>';
    msgs.appendChild(row);
    msgs.scrollTop = msgs.scrollHeight;
    MSGS.push({ role: role, content: text });
  }
  function quick(list) {
    var qw = document.getElementById('ace-quick');
    qw.innerHTML = '';
    (list || []).forEach(function (r) {
      var b = document.createElement('button');
      b.className = 'ace-qbtn'; b.textContent = r;
      b.onclick = function () {
        var label = r.replace(/^[^\w]+/, '').trim();
        if (/^contact us$/i.test(label)) { append('user', 'Contact Us'); quick([]); openContactForm(); }
        else ask(label);
      };
      qw.appendChild(b);
    });
    qw.style.display = list && list.length ? 'flex' : 'none';
  }

  function rpc(name, body) {
    return fetch(SB_URL + '/rest/v1/rpc/' + name, { method: 'POST',
      headers: { apikey: SB_KEY, Authorization: 'Bearer ' + SB_KEY, 'Content-Type': 'application/json' },
      body: JSON.stringify(body) }).then(function (r) {
        return r.text().then(function (t) { var d=null; try{d=JSON.parse(t);}catch(e){}
          return { ok: r.ok, status: r.status, data: d }; });
      }).catch(function(){ return { ok:false, status:0, data:null }; });
  }
  function botSay(text, q) { append('bot', text); quick(q || QUICK); }
  function startFlow(purpose) {
    FLOW = { step: 'email', purpose: purpose };
    botSay(purpose === 'reactivate'
      ? "🔒 No problem — I can reactivate your account. Please type your **registered email address** (the one you signed up with)."
      : "🔑 No problem — I'll help you recover your account. Please type your **registered email address** (the one you signed up with). Never share your password with anyone, including me.", []);
  }
  function flowHandle(text) {
    var t = text.trim();
    if (/^(cancel|stop|band karo|rehne do)$/i.test(t)) { FLOW = null; botSay('Okay, cancelled. Anything else I can help with?'); return true; }
    if (FLOW.step === 'email') {
      var m = t.match(/[^\s@]+@[^\s@]+\.[^\s@]+/);
      if (!m) { botSay("That doesn't look like an email address. Please type your registered email, e.g. **you@example.com**", []); return true; }
      FLOW.email = m[0].toLowerCase(); FLOW.step = 'role';
      botSay('Thanks. Is this a **Buyer** account or a **Publisher** account?', ['🛒 Buyer', '🌐 Publisher']);
      return true;
    }
    if (FLOW.step === 'role') {
      if (/buyer/i.test(t)) FLOW.role = 'buyer';
      else if (/publisher/i.test(t)) FLOW.role = 'publisher';
      else { botSay('Please choose: **Buyer** or **Publisher**?', ['🛒 Buyer', '🌐 Publisher']); return true; }
      FLOW.step = 'sending'; quick([]);
      append('bot', '📧 Sending a 6-digit code to **' + FLOW.email + '**…');
      rpc('request_account_code', { p_email: FLOW.email, p_role: FLOW.role, p_purpose: FLOW.purpose }).then(function (r) {
        if (r.ok) {
          FLOW.step = 'code';
          botSay('✅ If that email is registered as a ' + FLOW.role + ', a **6-digit code** is on its way to **' + FLOW.email + '** (check spam too). It expires in **10 minutes**. Paste the code here.', []);
        } else {
          // Backend code system not installed yet — secure fallback: Supabase reset email.
          var em = FLOW.email; FLOW = null;
          fetch(SB_URL + '/auth/v1/recover', { method: 'POST',
            headers: { apikey: SB_KEY, 'Content-Type': 'application/json' },
            body: JSON.stringify({ email: em }) }).catch(function(){});
          botSay('📧 I have sent a **secure password-reset link** to that email instead. Open it to set a new password — never type your password in chat. If nothing arrives in a few minutes, check spam or email **info@uplyncio.com**.');
        }
      });
      return true;
    }
    if (FLOW.step === 'code') {
      var code = t.replace(/\D/g, '');
      if (!/^\d{6}$/.test(code)) { botSay('Please paste the **6-digit code** from your email (numbers only).', []); return true; }
      var f = FLOW; FLOW = null; quick([]);
      append('bot', '🔎 Checking your code…');
      rpc('verify_account_code', { p_email: f.email, p_code: code, p_purpose: f.purpose }).then(function (r) {
        var ok = r.ok && r.data && (r.data === true || r.data.ok === true);
        if (!ok) {
          FLOW = { step: 'code', email: f.email, role: f.role, purpose: f.purpose };
          botSay('❌ That code is incorrect or expired. Check the latest email and paste the code again — or type **cancel** to stop. After 5 wrong tries the code stops working and you must request a new one.', []);
          return;
        }
        if (f.purpose === 'reactivate') {
          botSay('🎉 **Your account is active again!** Please log in now with your email and password. Remember: if you stay logged out for 15 days you will need to log in again, and after 1 month of no login the account is temporarily restricted until reactivated here.');
        } else {
          fetch(SB_URL + '/auth/v1/recover', { method: 'POST',
            headers: { apikey: SB_KEY, 'Content-Type': 'application/json' },
            body: JSON.stringify({ email: f.email }) }).then(function () {
            botSay('✅ **Identity confirmed.** I have emailed you a **secure link to set a new password** — open it, choose your new password there, then log in. For your safety, passwords are never set inside chat.');
          }).catch(function () {
            botSay('✅ Identity confirmed, but the reset email could not be sent just now. Please use **Forgot Password** on the login screen, or email **info@uplyncio.com**.');
          });
        }
      });
      return true;
    }
    return false;
  }
  // Fuzzy account-help detection: any spelling/typo/Roman-Urdu wording about
  // password/login/account trouble starts the recovery flow — never fallback.
  function lev(a, b) {
    if (Math.abs(a.length - b.length) > 2) return 9;
    var prev = [], i, j;
    for (j = 0; j <= b.length; j++) prev[j] = j;
    for (i = 1; i <= a.length; i++) {
      var cur = [i];
      for (j = 1; j <= b.length; j++) {
        cur[j] = Math.min(prev[j] + 1, cur[j - 1] + 1,
          prev[j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
      }
      prev = cur;
    }
    return prev[b.length];
  }
  function nearWord(tokens, targets) {
    for (var i = 0; i < tokens.length; i++) {
      for (var j = 0; j < targets.length; j++) {
        var w = tokens[i], t = targets[j];
        if (w === t) return true;
        if (t.length >= 7 && lev(w, t) <= 2) return true;
        if (t.length >= 5 && lev(w, t) <= 1) return true;
      }
    }
    return false;
  }
  function flowIntent(text) {
    var t = ' ' + text.toLowerCase().replace(/[^a-z0-9@. ]+/g, ' ').replace(/\s+/g, ' ') + ' ';
    var tokens = t.trim().split(' ');
    // Reactivation / restriction — English + Roman Urdu + typos
    if (/(restrict|reactivat|account band|account lock|locked|inactive|dobara active|active karo|active kr|band ho gaya|band hogya)/.test(t) ||
        nearWord(tokens, ['reactivate', 'restricted', 'locked'])) return 'reactivate';
    // Password / login trouble — exact, typo'd, or Roman Urdu
    var pwWord = nearWord(tokens, ['password', 'pasword', 'passwrod', 'login', 'signin', 'forgot', 'bhool', 'reset']) ||
      /(pass ?word|log ?in|sign ?in)/.test(t);
    var trouble = /(lost|lose|forgot|bhool|bhul|yaad n|yad n|nahi|nhi|nh |not |cant|can t|cannot|galat|ghalat|wrong|problem|masla|issue|error|fail|change|reset|recover|help|kaise|kese|karwa|krwa|khul|open n|access)/.test(t);
    if (pwWord && (trouble || tokens.length <= 4)) return 'password';
    if (/(mera account|my account|account nahi|account nh|account khul|account recover|account wapas|wapas chahiye)/.test(t)) return 'password';
    return null;
  }

  // ── Contact Us: direct message to the team (info@uplyncio.com) ──
  // Queued in email_queue; the send-email-queue function delivers via Resend.
  // Subject auto: "Bot Inquiry — <name> (<email>)"
  function openContactForm() {
    var msgs = document.getElementById('ace-msgs');
    var preName = '', preEmail = '';
    try {
      var u = JSON.parse(localStorage.getItem('uplyncio_user') || 'null');
      if (u) { preName = u.name || ''; preEmail = u.email || ''; }
    } catch (e) {}
    var row = document.createElement('div');
    row.className = 'ace-row bot';
    row.innerHTML = '<div class="ace-av-sm">🤖</div><div class="ace-bubble" style="width:100%">' +
      '✉️ <strong>Message our team directly.</strong> Fill this in and it goes straight to <strong>info@uplyncio.com</strong> — we reply to your email.' +
      '<div class="ace-cform">' +
      '<input id="ace-cname" type="text" maxlength="80" placeholder="Your name *" autocomplete="name">' +
      '<input id="ace-cemail" type="email" maxlength="120" placeholder="Your email *" autocomplete="email">' +
      '<textarea id="ace-cmsg" rows="8" maxlength="2000" placeholder="Your message *"></textarea>' +
      '<input id="ace-cweb" type="text" tabindex="-1" autocomplete="off" style="display:none" aria-hidden="true">' +
      '<div class="ace-cerr" id="ace-cerr"></div>' +
      '<div class="ace-cbtns"><button type="button" class="ace-csend" id="ace-csend">Send Message ➤</button>' +
      '<button type="button" class="ace-ccancel" id="ace-ccancel">Cancel</button></div>' +
      '</div></div>';
    msgs.appendChild(row);
    msgs.scrollTop = msgs.scrollHeight;
    var nameEl = row.querySelector('#ace-cname'), emailEl = row.querySelector('#ace-cemail'),
        msgEl = row.querySelector('#ace-cmsg'), errEl = row.querySelector('#ace-cerr'),
        sendBtn = row.querySelector('#ace-csend');
    if (preName) nameEl.value = preName;
    if (preEmail) emailEl.value = preEmail;
    (preName ? (preEmail ? msgEl : emailEl) : nameEl).focus();
    row.querySelector('#ace-ccancel').onclick = function () {
      row.remove(); botSay('Okay, cancelled. Anything else I can help with?');
    };
    sendBtn.onclick = function () {
      var name = nameEl.value.trim(), email = emailEl.value.trim(), message = msgEl.value.trim();
      function err(t) { errEl.textContent = t; errEl.style.display = 'block'; }
      errEl.style.display = 'none';
      if (row.querySelector('#ace-cweb').value) return; // honeypot: silently drop bots
      if (!name) return err('Please write your name.');
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return err('Please write a valid email address.');
      if (!message) return err('Please write your message.');
      try {
        var last = parseInt(localStorage.getItem('ace_contact_last') || '0', 10);
        if (Date.now() - last < 60000) return err('Please wait a minute before sending another message.');
      } catch (e) {}
      sendBtn.disabled = true; sendBtn.textContent = 'Sending…';
      var subject = 'Bot Inquiry — ' + name + ' (' + email + ')';
      var html = '<div style="font-family:Arial,sans-serif;max-width:560px;margin:0 auto">' +
        '<div style="background:#06121f;padding:22px;text-align:center"><h2 style="color:#fff;margin:0">Uplyncio — Bot Inquiry</h2></div>' +
        '<div style="padding:24px;border:1px solid #e2e8f0">' +
        '<p><strong>Name:</strong> ' + esc(name) + '<br><strong>Email:</strong> ' + esc(email) + '</p>' +
        '<p style="white-space:pre-wrap;background:#f8faff;border:1px solid #e8edf5;border-radius:8px;padding:14px 16px">' + esc(message) + '</p>' +
        '<p style="color:#64748b;font-size:13px">Sent via Lio chat on ' + esc(location.href) + ' — reply to ' + esc(email) + '</p>' +
        '</div></div>';
      fetch(SB_URL + '/rest/v1/email_queue', { method: 'POST',
        headers: { apikey: SB_KEY, Authorization: 'Bearer ' + SB_KEY, 'Content-Type': 'application/json', Prefer: 'return=minimal' },
        body: JSON.stringify({ to_email: 'info@uplyncio.com', subject: subject, html: html,
          summary: { type: 'bot_inquiry', name: name, email: email, message: message, page: location.href },
          status: 'pending' }) })
      .then(function (r) {
        if (!r.ok) throw new Error('queue ' + r.status);
        try { localStorage.setItem('ace_contact_last', String(Date.now())); } catch (e) {}
        row.remove();
        append('user', message);
        botSay('✅ **Message sent!** Our team received it at **info@uplyncio.com** and will reply to **' + email + '**. Anything else I can help with?');
      })
      .catch(function () {
        sendBtn.disabled = false; sendBtn.textContent = 'Send Message ➤';
        err('Could not send just now — please email info@uplyncio.com directly.');
      });
    };
  }
  function reply(text) {
    var msgs = document.getElementById('ace-msgs');
    var t = document.createElement('div');
    t.className = 'ace-row bot'; t.id = 'ace-typing';
    t.innerHTML = '<div class="ace-av-sm">🤖</div><div class="ace-typing"><div class="ace-tdot"></div><div class="ace-tdot"></div><div class="ace-tdot"></div></div>';
    msgs.appendChild(t); msgs.scrollTop = msgs.scrollHeight;
    setTimeout(function () {
      t.remove();
      var hit = window.UPL_CHATBOT_KB ? window.UPL_CHATBOT_KB.match(text) : null;
      if (hit) { append('bot', hit.a); quick(hit.q || QUICK); }
      else {
        append('bot', "I don't have a certain answer for that yet. 🙏 Tap **✉️ Contact Us** below to message our team directly, email **info@uplyncio.com**, or use the [contact page](/contact.html) and our team will help — include your tracking ID if it's about an order. Meanwhile, I can help with ordering, publishing, payments, or SEO basics.");
        quick(QUICK);
      }
    }, 450);
  }
  function ask(text) { if (!text) return; append('user', text); quick([]);
    if (!FLOW && /^(contact us|contact|talk to a human|human|message (the )?team|direct message)$/i.test(text.trim())) { openContactForm(); return; }
    if (FLOW && flowHandle(text)) return;
    var intent = flowIntent(text);
    if (intent) {
      startFlow(intent);
      // Email already in the first message? Skip straight to role step.
      if (/[^\s@]+@[^\s@]+\.[^\s@]+/.test(text)) flowHandle(text);
      return;
    }
    reply(text); }

  function init() {
    var s = document.createElement('style'); s.textContent = STYLE; document.head.appendChild(s);
    var launcher = document.createElement('div');
    launcher.id = 'ace-launcher';
    var pill = document.createElement('div');
    pill.id = 'ace-help-pill';
    pill.innerHTML = '<button id="ace-help-main" type="button" aria-label="Need Help, open chat">Need Help</button>' +
      '<button id="ace-help-close" type="button" aria-label="Hide Need Help" title="Hide">×</button>';
    var btn = document.createElement('button');
    btn.id = 'ace-btn'; btn.type = 'button'; btn.title = 'Chat with Lio'; btn.setAttribute('aria-label', 'Open chat');
    btn.setAttribute('aria-expanded', 'false');
    btn.innerHTML = '<span id="ace-icon">' + ICON_CHAT + '</span><span id="ace-badge">1</span>';
    launcher.appendChild(pill);
    launcher.appendChild(btn);
    var box = document.createElement('div');
    box.id = 'ace-box';
    box.innerHTML =
      '<div id="ace-head"><div id="ace-av">🤖</div><div id="ace-info"><h4>Lio — Uplyncio Assistant</h4><p>● Typically replies in seconds</p></div>' +
      '<button class="ace-hbtn" id="ace-close" title="Close">✕</button></div>' +
      '<div id="ace-msgs"></div><div id="ace-quick"></div>' +
      '<div id="ace-input-wrap"><textarea id="ace-input" placeholder="Ask about orders, publishing, SEO..." rows="1"></textarea>' +
      '<button id="ace-send" title="Send">➤</button></div>';
    document.body.appendChild(launcher);
    document.body.appendChild(box);
    // Movable launcher (Bilal): default neeche bottom-right, user drag karke
    // kahin bhi adjust kar sakta hai; position yaad rehti hai.
    var POS_KEY='ace_launcher_pos_v3', suppressClick=false, positioned=false;
    function clampPos(x,y){
      // Bilal: chatbot hamesha kisi ek side se chipka rahe, mid mein kabhi na ruke.
      // Sirf upar-neeche move hota hai; pointer jis half mein ho, usi side chipak jata hai.
      var w=launcher.offsetWidth||60,h=launcher.offsetHeight||60;
      var sideX=(x+w/2<window.innerWidth/2)?12:Math.max(12,window.innerWidth-w-12);
      return {x:sideX,y:Math.max(6,Math.min(y,window.innerHeight-h-6))};
    }
    function applyFree(x,y){ positioned=true;
      // Drag ke doran pointer ke saath chalta hai; chhorne par applyPos side snap karega.
      var w=launcher.offsetWidth||60,h=launcher.offsetHeight||60;
      var fx=Math.max(6,Math.min(x,window.innerWidth-w-6));
      var fy=Math.max(6,Math.min(y,window.innerHeight-h-6));
      [['position','fixed'],['left',fx+'px'],['top',fy+'px'],['right','auto'],['bottom','auto'],
       ['margin','0'],['z-index','2147483646'],['transform','none']].forEach(function(kv){
        launcher.style.setProperty(kv[0],kv[1],'important');
      });
    }
    function snapCurrent(save){
      if(!positioned)return; // default jagah (mobile safe-area) ko mat chhero
      var r=launcher.getBoundingClientRect();applyPos(r.left,r.top,!!save);
    }
    function applyPos(x,y,save){ positioned=true;
      var p=clampPos(x,y);
      [['position','fixed'],['left',p.x+'px'],['top',p.y+'px'],['right','auto'],['bottom','auto'],
       ['margin','0'],['z-index','2147483646'],['transform','none'],['opacity','1'],['visibility','visible'],['display','flex'],['max-width','calc(100vw - 24px)']].forEach(function(kv){
        launcher.style.setProperty(kv[0],kv[1],'important');
      });
      if(save){try{localStorage.setItem(POS_KEY,JSON.stringify(p));}catch(e){}}
      positionBox();
    }
    function positionBox(){
      try{
        var r=launcher.getBoundingClientRect();
        var bw=Math.min(440,window.innerWidth-24);
        var left=Math.max(12,Math.min(r.right-bw,window.innerWidth-bw-12));
        box.style.setProperty('position','fixed','important');
        box.style.setProperty('left',left+'px','important');
        box.style.setProperty('right','auto','important');
        box.style.setProperty('z-index','2147483647','important');
        if(r.top>window.innerHeight/2){
          box.style.setProperty('bottom',(window.innerHeight-r.top+12)+'px','important');
          box.style.setProperty('top','auto','important');
          box.style.maxHeight='calc(100dvh - '+(window.innerHeight-r.top+24)+'px)';
        }else{
          box.style.setProperty('top',(r.bottom+12)+'px','important');
          box.style.setProperty('bottom','auto','important');
          box.style.maxHeight='calc(100dvh - '+(r.bottom+24)+'px)';
        }
      }catch(e){}
    }
    (function initPos(){
      var saved=null;
      try{saved=JSON.parse(localStorage.getItem(POS_KEY)||'null');}catch(e){}
      if(saved&&typeof saved.x==='number'&&typeof saved.y==='number'){applyPos(saved.x,saved.y,false);}
      else{
        [['position','fixed'],['top','auto'],['left','auto'],
         ['bottom','calc(18px + env(safe-area-inset-bottom))'],
         ['right','max(16px, env(safe-area-inset-right))'],
         ['margin','0'],['z-index','2147483646'],['transform','none'],['opacity','1'],['visibility','visible'],['display','flex'],['max-width','calc(100vw - 24px)']].forEach(function(kv){
          launcher.style.setProperty(kv[0],kv[1],'important');
        });
        positionBox();
      }
    })();
    window.addEventListener('resize',function(){
      if(positioned)snapCurrent(false); else positionBox();
    });
    // Drag: 6px se zyada move = drag (click suppress), warna normal tap = chat open
    (function makeDraggable(){
      var startX=0,startY=0,origX=0,origY=0,dragging=false,pointerId=null;
      launcher.addEventListener('pointerdown',function(e){
        if(e.target.closest&&e.target.closest('#ace-help-close'))return;
        var r=launcher.getBoundingClientRect();
        startX=e.clientX;startY=e.clientY;origX=r.left;origY=r.top;dragging=false;pointerId=e.pointerId;
      });
      launcher.addEventListener('pointermove',function(e){
        if(pointerId===null||e.pointerId!==pointerId)return;
        var dx=e.clientX-startX,dy=e.clientY-startY;
        if(!dragging&&Math.hypot(dx,dy)<6)return;
        if(!dragging){dragging=true;launcher.classList.add('ace-dragging');
          try{launcher.setPointerCapture(e.pointerId);}catch(err){}}
        applyFree(origX+dx,origY+dy);
        e.preventDefault();
      });
      function endDrag(e){
        if(pointerId===null||e.pointerId!==pointerId)return;
        pointerId=null;launcher.classList.remove('ace-dragging');
        if(dragging){
          // Chhorne par nearest side (left/right) chipak jayega — center mein kabhi nahi rukega.
          snapCurrent(true);
          suppressClick=true;setTimeout(function(){suppressClick=false;},350);
        }else if(e.type==='pointerup'){
          // Tap: pointerup par hi chat toggle karo, taake click retarget/capture
          // ki wajah se gum ho jaye tab bhi chat lazmi khule. Baad wala click suppress hoga.
          if(!(e.target.closest&&e.target.closest('#ace-help-close'))){
            suppressClick=true;setTimeout(function(){suppressClick=false;},350);
            toggle();
          }
        }
        dragging=false;
      }
      launcher.addEventListener('pointerup',endDrag);
      launcher.addEventListener('pointercancel',endDrag);
      launcher.addEventListener('click',function(e){
        if(suppressClick){e.stopPropagation();e.preventDefault();}
      },true);
    })();

    var pillDismissed = false;
    try { pillDismissed = sessionStorage.getItem('ace_help_pill_hidden') === '1'; } catch (e) {}
    function syncPill() { pill.style.display = (OPEN || pillDismissed) ? 'none' : 'flex'; }
    syncPill(); snapCurrent(false);
    function toggle() {
      OPEN = !OPEN;
      box.classList.toggle('open', OPEN); if(OPEN)positionBox();
      btn.setAttribute('aria-expanded', OPEN ? 'true' : 'false');
      btn.setAttribute('aria-label', OPEN ? 'Close chat' : 'Open chat');
      syncPill(); snapCurrent(false);
      btn.querySelector('#ace-icon').innerHTML = OPEN ? ICON_CLOSE : ICON_CHAT;
      var badge = document.getElementById('ace-badge'); if (badge) badge.style.display = 'none';
      if (OPEN && MSGS.length === 0) {
        append('bot', "Hey there! 👋 I'm **Lio**, your Uplyncio assistant. Ask me about buying links, listing your site, orders, payments — or anything SEO.");
        quick(QUICK);
      }
      if (OPEN) setTimeout(function () { document.getElementById('ace-input').focus(); }, 150);
    }
    // Click launcher par central hai: drag wala pointer-capture click ko btn se
    // hata deta tha, is liye pehle click kaam nahi karta tha. Ab tap = toggle,
    // drag ke baad wala click suppressClick se ruk jata hai.
    launcher.addEventListener('click',function(e){
      if(suppressClick)return;
      if(e.target.closest&&e.target.closest('#ace-help-close'))return;
      toggle();
    });
    document.getElementById('ace-help-close').onclick = function (e) {
      e.stopPropagation();
      pillDismissed = true;
      try { sessionStorage.setItem('ace_help_pill_hidden', '1'); } catch (err) {}
      syncPill(); snapCurrent(true);
    };
    document.getElementById('ace-close').onclick = toggle;
    var input = document.getElementById('ace-input');
    function send() { var v = input.value.trim(); if (!v) return; input.value = ''; input.style.height = 'auto'; ask(v); }
    document.getElementById('ace-send').onclick = send;
    input.addEventListener('keydown', function (e) { if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); send(); } });
    input.addEventListener('input', function () { input.style.height = 'auto'; input.style.height = Math.min(input.scrollHeight, 160) + 'px'; });

    // Button stays visible on every background (white/dark/footer) — no fade-out.
    setTimeout(function () {
      try {
        if (!OPEN && !localStorage.getItem('ace_welcomed')) {
          document.getElementById('ace-badge').style.display = 'flex';
          localStorage.setItem('ace_welcomed', '1');
        }
      } catch (e) {}
    }, 3000);
  }

  function boot() {
    if (window.UPL_CHATBOT_KB) { init(); return; }
    var sc = document.createElement('script');
    sc.src = '/chatbot-kb.js?v=1';
    sc.onload = init;
    sc.onerror = init; // fallback answers still work via support message
    document.head.appendChild(sc);
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot);
  else boot();
})();
