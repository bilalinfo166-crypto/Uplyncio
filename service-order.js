// Uplyncio service order request — form on every service page.
// Sends the request to info@uplyncio.com via the email_queue (same system as Lio Contact Us).
(function () {
  if (window.__uplyncioServiceOrderV2) return;
  window.__uplyncioServiceOrderV2 = true;
  window.__uplyncioServiceOrder = true;

  var SB_URL = 'https://ridafwpazwqjhimecyyl.supabase.co';
  var SB_KEY = 'sb_publishable_WU1giuRq6nM-GbGhZZGJxg_dnWSwYS3';

  var SERVICES = {
    'on-page-seo.html': ['On-Page SEO', ['On-Page SEO Audit', 'Single Page Optimization', 'Full Website On-Page SEO', 'Monthly On-Page SEO', 'Custom Package']],
    'off-page-seo.html': ['Off-Page SEO', ['Essential Off-Page SEO', 'Advanced Off-Page SEO', 'Premium Off-Page SEO', 'White Label Off-Page SEO', 'Custom Package']],
    'technical-seo.html': ['Technical SEO', ['Free Technical SEO Audit', 'Essential Technical SEO', 'Advanced Technical SEO', 'Monthly Technical SEO', 'White Label Technical SEO', 'Custom Package']],
    'technical-seo-audit.html': ['Technical SEO Audit', ['Basic Audit Report', 'Full Audit + Fix Plan', 'Audit + Implementation', 'Custom Package']],
    'local-seo.html': ['Local SEO', ['Local SEO Audit', 'Google Business Profile Optimization', 'Monthly Local SEO', 'Multi-Location Local SEO', 'Custom Package']],
    'white-label-local-seo.html': ['White Label Local SEO', ['White Label — Single Client', 'White Label — Agency (Multiple Clients)', 'Custom Package']],
    'local-seo-audit.html': ['Local SEO Audit', ['Basic Local Audit', 'Full Local Audit + Action Plan', 'Custom Package']],
    'local-seo-reporting.html': ['Local SEO Reporting', ['Monthly Reporting', 'White Label Reporting', 'Custom Package']],
    'google-business-profile-optimization.html': ['Google Business Profile Optimization', ['Profile Setup', 'Profile Optimization', 'Monthly GBP Management', 'Custom Package']],
    'local-citation-building.html': ['Local Citation Building', ['25 Citations', '50 Citations', '100 Citations', 'Custom Package']],
    'multi-location-local-seo.html': ['Multi-Location Local SEO', ['2–5 Locations', '6–20 Locations', '20+ Locations', 'Custom Package']],
    'guest-posting.html': ['Guest Posting', ['Free Backlink Audit', 'Starter Guest Posting — $249/month (3 posts)', 'Growth Guest Posting — $449/month (8 posts)', 'Authority Guest Posting — $999/month (20 posts)', 'Custom Guest Posting Package']],
    'guest-posting-packages.html': ['Guest Posting Packages', ['Starter Package', 'Growth Package', 'Authority Package', 'Custom Package']],
    'high-authority-guest-posts.html': ['High Authority Guest Posts', ['Single High Authority Post', '5 High Authority Posts', '10 High Authority Posts', 'Custom Package']],
    'link-building.html': ['Link Building', ['Free Backlink Audit', 'Starter — $449 / month (3 links)', 'Growth — $999 / month (8 links)', 'Authority — $2499 / month (20 links)', 'Custom Link Building Package']],
    'link-building-packages.html': ['Link Building Packages', ['Starter — $449 / month (3 links)', 'Growth — $999 / month (8 links)', 'Authority — $2499 / month (20 links)', 'Custom Package']],
    'high-da-links.html': ['High DA Links', ['Free Backlink Audit', 'High DA Links DA 50+ — from $149/link', 'High DA Links DA 70+ — from $299/link', 'High DA Links DA 80+ — from $499/link', 'Custom High DA Links Package']],
    'niche-edits.html': ['Niche Edits / Link Insertions', ['Free Backlink Audit', 'Essential Niche Edits — from $99/link', 'Advanced Niche Edits — from $149/link', 'Premium Niche Edits — from $249/link', 'Custom Niche Edits Package']],
    'white-label.html': ['White Label Link Building', ['Free Agency Audit', 'White Label Starter — $449/month', 'White Label Growth — $999/month', 'White Label Authority — $2499/month', 'Custom White Label Package']],
    'content-writing-services.html': ['Content Writing', ['500 Words — $15', '1,000 Words — $29', '1,500 Words — $45', 'Bulk Content Order', 'Custom Package']],
    'press-release.html': ['Press Release', ['Free PR Consultation', 'Essential Press Release — $299/release', 'Growth Press Release — $499/release', 'Premium Press Release — $899/release', 'Custom Press Release Package']],
    'social-media.html': ['Social Media', ['Social Media Setup', 'Monthly Social Media Management', 'Custom Package']],
    'web-development.html': ['Web Development', ['Landing Page', 'Business Website', 'Ecommerce Website', 'Website Fixes / Maintenance', 'Custom Package']],
    'ai-agents.html': ['AI Agents', ['AI Chatbot Setup', 'Custom AI Agent', 'Custom Package']],
    'blogger-outreach-service.html': ['Blogger Outreach', ['Single Outreach Placement', '5 Outreach Placements', 'Monthly Outreach Campaign', 'Custom Package']],
    'seo-backlink-service.html': ['SEO Backlink Service', ['Starter Backlink Package', 'Growth Backlink Package', 'Authority Backlink Package', 'Custom Package']],
    'link-insertions.html': ['Link Insertions', ['Single Link Insertion', '5 Link Insertions', '10 Link Insertions', 'Custom Package']],
    'guest-posting-marketplace.html': ['Guest Posting Marketplace', ['Single Guest Post (from $19)', '5 Guest Posts', '10 Guest Posts', 'Bulk / Agency Order', 'Custom Package']]
  };

  var file = (location.pathname.split('/').pop() || '').toLowerCase();
  var info = SERVICES[file];
  if (!info) return;
  var service = info[0], packages = info[1];

  function esc(s) { return String(s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }


  // ---------- Red field validation (all popups + order form) ----------
  // Bilal rule: if any part is left empty and Send is clicked, that part turns
  // red with a "please fill" message; the request is sent only when every
  // part is filled. Filling a field clears its red state immediately.
  var vStyle = document.createElement('style');
  vStyle.textContent = [
    'input.upl-invalid,select.upl-invalid,textarea.upl-invalid{border-color:#dc2626!important;background:#fff5f5!important;box-shadow:0 0 0 3px rgba(220,38,38,.16)!important}',
    'label.upl-invalid-label{color:#dc2626!important}',
    '.upl-field-msg{color:#dc2626;font-size:12.5px;font-weight:700;margin-top:5px;line-height:1.4}',
    '.upl-chips-invalid{outline:2px solid #dc2626;outline-offset:5px;border-radius:12px;background:#fff5f5;padding:8px}',
    '#upl-popup,#upl-strategy,#upl-popup *,#upl-strategy *{scrollbar-width:none!important;-ms-overflow-style:none!important;scroll-behavior:smooth!important;-webkit-overflow-scrolling:touch!important}',
    '#upl-popup::-webkit-scrollbar,#upl-strategy::-webkit-scrollbar,#upl-popup *::-webkit-scrollbar,#upl-strategy *::-webkit-scrollbar{display:none!important;width:0!important;height:0!important}' /* Bilal 21 Dec: popup scroll line nahi, smooth scroll rahe */
  ].join('');
  document.head.appendChild(vStyle);

  function fieldLabel(el) {
    var lab = el.id ? document.querySelector('label[for="' + el.id + '"]') : null;
    return lab ? lab.textContent.replace(/\s*\*\s*$/, '').trim() : 'This field';
  }
  function markInvalid(el, msg) {
    el.classList.add('upl-invalid');
    el.setAttribute('aria-invalid', 'true');
    var lab = el.id ? document.querySelector('label[for="' + el.id + '"]') : null;
    if (lab) lab.classList.add('upl-invalid-label');
    var old = el.parentNode.querySelector('.upl-field-msg[data-for="' + el.id + '"]');
    if (old) old.remove();
    var m = document.createElement('div');
    m.className = 'upl-field-msg';
    m.setAttribute('data-for', el.id);
    m.textContent = msg;
    el.parentNode.appendChild(m);
  }
  function clearInvalid(el) {
    el.classList.remove('upl-invalid');
    el.removeAttribute('aria-invalid');
    var lab = el.id ? document.querySelector('label[for="' + el.id + '"]') : null;
    if (lab) lab.classList.remove('upl-invalid-label');
    var m = el.parentNode ? el.parentNode.querySelector('.upl-field-msg[data-for="' + el.id + '"]') : null;
    if (m) m.remove();
  }
  function fieldOk(el) {
    var v = (el.value || '').trim();
    if (!v) return false;
    if (el.type === 'email') return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v);
    if (el.type === 'number') return Number(v) > 0;
    return true;
  }
  // specs: [{el, msg}] — marks EVERY empty/invalid field red, returns count.
  function validateAll(specs, errFn) {
    var bad = [];
    specs.forEach(function (sp) {
      if (!sp.el) return;
      if (fieldOk(sp.el)) clearInvalid(sp.el);
      else { markInvalid(sp.el, sp.msg); bad.push(sp.el); }
    });
    if (bad.length) {
      errFn('⚠ Please fill the red field' + (bad.length > 1 ? 's' : '') + ' marked below — ' +
        bad.length + ' field' + (bad.length > 1 ? 's are' : ' is') + ' still empty. Your request will be sent once everything is filled.');
      try { bad[0].scrollIntoView({ behavior: 'auto', block: 'center' }); } catch (ex) {}
      setTimeout(function () { try { bad[0].focus({ preventScroll: true }); } catch (ex) { bad[0].focus(); } }, 350);
    }
    return bad.length;
  }
  // Live-clear: as soon as a red field is filled correctly, red goes away.
  function liveClear(root) {
    ['input', 'change'].forEach(function (ev) {
      root.addEventListener(ev, function (e) {
        var el = e.target;
        if (el && el.classList && el.classList.contains('upl-invalid') && fieldOk(el)) clearInvalid(el);
      });
    });
  }

  var style = document.createElement('style');
  style.textContent = [
    '#upl-order{background:linear-gradient(135deg,#06121f,#0a1f3a);padding:56px 20px}',
    '#upl-order .uo-wrap{max-width:880px;margin:0 auto}',
    '#upl-order h2{color:#fff;font-size:30px;font-weight:800;text-align:center;margin:0 0 8px;line-height:1.25}',
    '#upl-order .uo-sub{color:#b9c9e4;text-align:center;font-size:15px;margin:0 0 28px}',
    '#upl-order form{background:#fff;border-radius:16px;padding:28px;box-shadow:0 18px 50px rgba(0,0,0,.35)}',
    '#upl-order .uo-grid{display:grid;grid-template-columns:1fr 1fr;gap:14px}',
    '#upl-order label{display:block;font-size:13px;font-weight:700;color:#0f2a44;margin:0 0 6px}',
    '#upl-order input,#upl-order select,#upl-order textarea{width:100%;box-sizing:border-box;border:1.5px solid #d7e2f2;border-radius:10px;padding:12px 14px;font-size:14.5px;font-family:inherit;color:#10233c;background:#fbfdff}',
    '#upl-order input:focus,#upl-order select:focus,#upl-order textarea:focus{outline:none;border-color:#00d4aa;box-shadow:0 0 0 3px rgba(0,212,170,.18)}',
    '#upl-order .uo-full{grid-column:1/-1}',
    '#upl-order textarea{min-height:110px;resize:vertical}',
    '#upl-order button{width:100%;margin-top:18px;background:linear-gradient(90deg,#4f7cff,#00d4aa);color:#fff;border:none;border-radius:11px;padding:15px;font-size:16px;font-weight:800;cursor:pointer;font-family:inherit}',
    '#upl-order button:disabled{opacity:.6;cursor:wait}',
    '#upl-order .uo-note{color:#8fa8c9;text-align:center;font-size:13px;margin-top:16px}',
    '#upl-order .uo-err{display:none;background:#fff1f2;color:#be123c;border:1px solid #fecdd3;border-radius:10px;padding:11px 14px;font-size:13.5px;margin-top:14px}',
    '#upl-order .uo-ok{display:none;background:#ecfdf5;color:#065f46;border:1px solid #a7f3d0;border-radius:12px;padding:18px;font-size:15px;text-align:center;font-weight:600}',
    '#upl-order .uo-strategy{display:flex;flex-wrap:wrap;gap:14px;align-items:center;justify-content:space-between;background:rgba(255,255,255,.07);border:1.5px solid rgba(0,212,170,.45);border-radius:14px;padding:18px 20px;margin:0 0 22px}',
    '#upl-order .uo-strategy p{color:#e6eefc;font-size:15px;margin:0;flex:1;min-width:220px;line-height:1.55}',
    '#upl-order .uo-strategy strong{color:#fff}',
    '#upl-order .uo-strategy button{width:auto;margin:0;padding:13px 22px;font-size:15px;white-space:nowrap}',
    '@media(max-width:640px){#upl-order .uo-grid{grid-template-columns:1fr}#upl-order form{padding:20px}#upl-order h2{font-size:24px}#upl-order .uo-strategy button{width:100%}}'
  ].join('');
  document.head.appendChild(style);

  var opts = packages.map(function (p) { return '<option value="' + esc(p) + '">' + esc(p) + '</option>'; }).join('');
  var section = document.createElement('section');
  section.id = 'upl-order';
  section.innerHTML =
    '<div class="uo-wrap">' +
    '<h2>Order ' + esc(service) + '</h2>' +
    '<p class="uo-sub">Tell us what you need — choose a package, share your website, and our team will reply with the next steps and final quote. No payment needed to send a request.</p>' +
    '<div class="uo-strategy"><p><strong>Not sure which package fits?</strong><br>Get a free custom ' + esc(service) + ' strategy — tell us your goals, budget and timeline, and our team will send a tailored plan.</p>' +
    '<button type="button" id="uo-strategy-btn">📋 Get Custom Strategy</button></div>' +
    '<form id="uo-form" novalidate>' +
    '<div class="uo-grid">' +
    '<div><label for="uo-name">Your Name *</label><input id="uo-name" type="text" placeholder="Full name" autocomplete="name"></div>' +
    '<div><label for="uo-email">Email Address *</label><input id="uo-email" type="email" placeholder="you@company.com" autocomplete="email"></div>' +
    '<div><label for="uo-site">Your Website URL *</label><input id="uo-site" type="url" placeholder="https://yourwebsite.com"></div>' +
    '<div><label for="uo-pkg">Select Package *</label><select id="uo-pkg">' + opts + '</select></div>' +
    '<div class="uo-full"><label for="uo-msg">Project Details *</label><textarea id="uo-msg" placeholder="Tell us about your project — goals, target pages/keywords, timeline, anything we should know…"></textarea></div>' +
    '</div>' +
    '<input type="text" id="uo-web" style="display:none" tabindex="-1" autocomplete="off">' +
    '<div class="uo-err" id="uo-err"></div>' +
    '<button type="submit" id="uo-btn">Send Order Request ➤</button>' +
    '</form>' +
    '<div class="uo-ok" id="uo-ok"></div>' +
    '<p class="uo-note">Prefer email? Write to <a href="mailto:info@uplyncio.com" style="color:#00d4aa;font-weight:700">info@uplyncio.com</a> — typical reply within 1 business day.</p>' +
    '</div>';

  var oldSection = document.getElementById('upl-order');
  if (oldSection) oldSection.remove();
  var footer = document.querySelector('footer');
  if (footer && footer.parentNode) footer.parentNode.insertBefore(section, footer);
  else document.body.appendChild(section);

  var form = section.querySelector('#uo-form');
  liveClear(form);
  form.addEventListener('submit', function (e) {
    e.preventDefault();
    var name = section.querySelector('#uo-name').value.trim();
    var email = section.querySelector('#uo-email').value.trim();
    var site = section.querySelector('#uo-site').value.trim();
    var pkg = section.querySelector('#uo-pkg').value;
    var msg = section.querySelector('#uo-msg').value.trim();
    var errEl = section.querySelector('#uo-err');
    var btn = section.querySelector('#uo-btn');
    function err(t) { errEl.textContent = t; errEl.style.display = 'block'; }
    errEl.style.display = 'none';
    if (section.querySelector('#uo-web').value) return; // honeypot
    if (validateAll([
      { el: section.querySelector('#uo-name'), msg: 'Please fill your name.' },
      { el: section.querySelector('#uo-email'), msg: email ? 'Please write a valid email address.' : 'Please fill your email address.' },
      { el: section.querySelector('#uo-site'), msg: 'Please fill your website URL.' },
      { el: section.querySelector('#uo-pkg'), msg: 'Please select a package.' },
      { el: section.querySelector('#uo-msg'), msg: 'Please fill your project details.' }
    ], err)) return;
    try {
      var last = parseInt(localStorage.getItem('upl_order_last') || '0', 10);
      if (Date.now() - last < 60000) return err('Please wait a minute before sending another request.');
    } catch (ex) {}
    btn.disabled = true; btn.textContent = 'Sending…';
    var subject = 'Service Order — ' + service + ' — ' + pkg + ' — ' + name + ' (' + email + ')';
    var html = '<div style="font-family:Arial,sans-serif;max-width:560px;margin:0 auto">' +
      '<div style="background:#06121f;padding:22px;text-align:center"><h2 style="color:#fff;margin:0">Uplyncio — Service Order Request</h2></div>' +
      '<div style="padding:24px;border:1px solid #e2e8f0">' +
      '<p><strong>Service:</strong> ' + esc(service) + '<br><strong>Package:</strong> ' + esc(pkg) +
      '<br><strong>Name:</strong> ' + esc(name) + '<br><strong>Email:</strong> ' + esc(email) +
      '<br><strong>Website:</strong> ' + esc(site) + '</p>' +
      (msg ? '<p style="white-space:pre-wrap;background:#f8faff;border:1px solid #e8edf5;border-radius:8px;padding:14px 16px">' + esc(msg) + '</p>' : '') +
      '<p style="color:#64748b;font-size:13px">Sent from ' + esc(location.href) + ' — reply to ' + esc(email) + '</p>' +
      '</div></div>';
    fetch(SB_URL + '/rest/v1/email_queue', {
      method: 'POST',
      headers: { apikey: SB_KEY, Authorization: 'Bearer ' + SB_KEY, 'Content-Type': 'application/json', Prefer: 'return=minimal' },
      body: JSON.stringify({
        to_email: 'info@uplyncio.com', subject: subject, html: html,
        summary: { type: 'service_order', service: service, package: pkg, name: name, email: email, website: site, message: msg, page: location.href },
        status: 'pending'
      })
    }).then(function (r) {
      if (!r.ok) throw new Error('queue ' + r.status);
      try { localStorage.setItem('upl_order_last', String(Date.now())); } catch (ex) {}
      form.style.display = 'none';
      var ok = section.querySelector('#uo-ok');
      ok.innerHTML = '✅ <strong>Order request sent!</strong><br>Our team received your ' + esc(service) + ' request (' + esc(pkg) + ') and will reply to <strong>' + esc(email) + '</strong> with the next steps.';
      ok.style.display = 'block';
    }).catch(function () {
      btn.disabled = false; btn.textContent = 'Send Order Request ➤';
      err('Could not send just now — please email info@uplyncio.com directly with your package and website.');
    });
  });

  // ---------- Get Custom Strategy: tailored inquiry modal on every service page ----------
  var GROUPS = {
    links: ['off-page-seo.html','guest-posting.html','guest-posting-packages.html','high-authority-guest-posts.html','link-building.html','link-building-packages.html','high-da-links.html','niche-edits.html','white-label.html','press-release.html','blogger-outreach-service.html','seo-backlink-service.html','link-insertions.html','guest-posting-marketplace.html'],
    seo: ['on-page-seo.html','technical-seo.html','technical-seo-audit.html'],
    local: ['local-seo.html','white-label-local-seo.html','local-seo-audit.html','local-seo-reporting.html','google-business-profile-optimization.html','local-citation-building.html','multi-location-local-seo.html'],
    content: ['content-writing-services.html'],
    growth: ['social-media.html','web-development.html','ai-agents.html']
  };
  var group = 'growth';
  Object.keys(GROUPS).forEach(function (g) { if (GROUPS[g].indexOf(file) !== -1) group = g; });

  var EXTRA = {
    links: {
      checksLabel: 'What do you need? (select all that apply)',
      checks: ['Guest Posts', 'Link Insertions', 'High DA (70+)', 'Press Releases', 'White Label', 'Fully Managed'],
      selects: [
        ['Links / posts per month', ['1–5 per month', '6–15 per month', '16–30 per month', '30+ per month', 'One-time order']],
        ['Preferred DA / DR range', ['DA 10–30', 'DA 31–50', 'DA 51–70', 'DA 70+', 'No preference — recommend for me']]
      ],
      textLabel: 'Target keywords & pages to rank',
      textPh: "e.g. 'best project management software' → yoursite.com/features",
      extraInput: ['Main competitors', 'competitor1.com, competitor2.com']
    },
    seo: {
      checksLabel: 'Main issues you are facing (select all that apply)',
      checks: ['Low rankings', 'Indexing issues', 'Slow website speed', 'Thin / weak content', 'Internal linking', 'Schema / structured data', 'Core Web Vitals', 'Not sure — audit first'],
      selects: [
        ['Website platform', ['WordPress', 'Shopify', 'Wix / Squarespace', 'Custom coded', 'Other']],
        ['Number of pages on website', ['1–10 pages', '11–50 pages', '51–200 pages', '200+ pages']]
      ],
      textLabel: 'Target keywords & important pages',
      textPh: 'Keywords you want to rank for and your most important pages…',
      extraInput: ['Current monthly traffic (if known)', 'e.g. 5,000 visitors/month']
    },
    local: {
      checksLabel: 'Your main local goals (select all that apply)',
      checks: ['More calls & bookings', 'Google Maps rankings', 'More reviews', 'Citations / listings', 'Monthly reporting', 'White label for clients'],
      selects: [
        ['Number of business locations', ['1 location', '2–5 locations', '6–20 locations', '20+ locations']],
        ['Google Business Profile status', ['Already have & verified', 'Have it, not optimized', 'Not created yet', 'Not sure']]
      ],
      textLabel: 'Your services & service categories',
      textPh: 'e.g. Plumbing, emergency plumber, drain cleaning…',
      extraInput: ['Business city / area', 'e.g. London, UK']
    },
    content: {
      checksLabel: 'Content types you need (select all that apply)',
      checks: ['Blog articles', 'Guest post content', 'Website / service pages', 'Product descriptions', 'SEO landing pages', 'Other'],
      selects: [
        ['Articles per month', ['1–4 articles', '5–10 articles', '11–20 articles', '20+ articles', 'One-time order']],
        ['Words per article', ['500 words', '1,000 words', '1,500 words', '2,000+ words', 'Mixed']]
      ],
      textLabel: 'Topics / keywords to cover',
      textPh: 'Topics, target keywords, or example articles you like…',
      extraInput: ['Preferred tone', 'e.g. Professional, friendly, expert']
    },
    growth: {
      checksLabel: 'What do you need? (select all that apply)',
      checks: ['New setup', 'Monthly management', 'Redesign / rebuild', 'Fixes & maintenance', 'Custom features', 'Not sure — advise me'],
      selects: [
        ['Current status', ['Starting from zero', 'Already have something, needs improvement', 'Replacing an existing provider']],
        ['Project size', ['Small / starter', 'Medium', 'Large / advanced']]
      ],
      textLabel: 'Describe your project',
      textPh: 'What do you want to achieve? Pages, features, platforms, examples you like…',
      extraInput: ['Example websites / profiles you like', 'https://example.com']
    }
  }[group];

  var sStyle = document.createElement('style');
  sStyle.textContent = [
    '#upl-strategy{display:none;position:fixed;inset:0;background:rgba(2,6,16,.88);z-index:100050;overflow:hidden;padding:22px 14px;box-sizing:border-box}',
    '#upl-strategy.open{display:flex;align-items:flex-start;justify-content:center}',
    '#upl-strategy .us-box{background:#fff;border:2px solid #00d4aa;border-radius:20px;width:100%;max-width:780px;max-height:calc(100dvh - 44px);overflow-y:auto;overflow-x:hidden;overscroll-behavior:contain;-webkit-overflow-scrolling:touch;touch-action:pan-y;scroll-behavior:smooth;scrollbar-width:none;box-shadow:0 24px 60px rgba(0,0,0,.55);font-family:inherit}',
    '#upl-strategy .us-head{background:linear-gradient(135deg,#0a2a4a,#123f6e);border-bottom:3px solid #00d4aa;padding:24px 28px;display:flex;justify-content:space-between;gap:16px;align-items:flex-start}',
    '#upl-strategy .us-head h3{color:#fff;font-size:23px;font-weight:800;margin:0 0 6px;line-height:1.3}',
    '#upl-strategy .us-head p{color:#b9c9e4;font-size:14px;margin:0;line-height:1.55}',
    '#upl-strategy .us-close{background:rgba(255,255,255,.12);border:1px solid rgba(255,255,255,.25);color:#fff;width:34px;height:34px;border-radius:9px;font-size:16px;cursor:pointer;flex-shrink:0}',
    '#upl-strategy .us-body{padding:26px 28px}',
    '#upl-strategy .us-sec{font-size:13px;font-weight:800;letter-spacing:.6px;text-transform:uppercase;color:#0a7c66;margin:22px 0 12px}',
    '#upl-strategy .us-sec:first-child{margin-top:0}',
    '#upl-strategy .us-grid{display:grid;grid-template-columns:1fr 1fr;gap:14px}',
    '#upl-strategy label{display:block;font-size:13px;font-weight:700;color:#0f2a44;margin:0 0 6px}',
    '#upl-strategy input,#upl-strategy select,#upl-strategy textarea{width:100%;box-sizing:border-box;border:1.5px solid #d7e2f2;border-radius:10px;padding:12px 14px;font-size:14.5px;font-family:inherit;color:#10233c;background:#fbfdff}',
    '#upl-strategy input:focus,#upl-strategy select:focus,#upl-strategy textarea:focus{outline:none;border-color:#00d4aa;box-shadow:0 0 0 3px rgba(0,212,170,.18)}',
    '#upl-strategy .us-full{grid-column:1/-1}',
    '#upl-strategy textarea{min-height:86px;resize:vertical}',
    '#upl-strategy .us-chips{display:flex;flex-wrap:wrap;gap:9px}',
    '#upl-strategy .us-chip{border:1.5px solid #c9d8ef;background:#f4f8ff;color:#16324f;border-radius:999px;padding:9px 15px;font-size:13.5px;font-weight:700;cursor:pointer;font-family:inherit}',
    '#upl-strategy .us-chip.sel{background:linear-gradient(90deg,#4f7cff,#00b894);border-color:transparent;color:#fff}',
    '#upl-strategy .us-submit{width:100%;margin-top:24px;background:linear-gradient(90deg,#4f7cff,#00d4aa);color:#fff;border:none;border-radius:11px;padding:16px;font-size:16px;font-weight:800;cursor:pointer;font-family:inherit}',
    '#upl-strategy .us-submit:disabled{opacity:.6;cursor:wait}',
    '#upl-strategy .us-err{display:none;background:#fff1f2;color:#be123c;border:1px solid #fecdd3;border-radius:10px;padding:11px 14px;font-size:13.5px;margin-top:14px}',
    '#upl-strategy .us-ok{display:none;text-align:center;padding:34px 10px}',
    '#upl-strategy .us-ok h4{color:#065f46;font-size:21px;margin:0 0 10px}',
    '#upl-strategy .us-ok p{color:#33475e;font-size:15px;line-height:1.65;margin:0}',
    '#upl-strategy .us-note{color:#64748b;text-align:center;font-size:13px;margin:14px 0 0}',
    '@media(max-width:640px){#upl-strategy{padding:12px 8px}#upl-strategy .us-box{max-height:calc(100dvh - 24px)}#upl-strategy .us-grid{grid-template-columns:1fr}#upl-strategy .us-body{padding:20px}#upl-strategy .us-head{padding:20px}}'
  ].join('');
  document.head.appendChild(sStyle);

  function selOpts(list, first) {
    return '<option value="">' + esc(first) + '</option>' + list.map(function (o) {
      return '<option value="' + esc(o) + '">' + esc(o) + '</option>';
    }).join('');
  }
  var niches = ['SaaS / Software', 'E-commerce / Retail', 'Finance / Fintech', 'Health / Medical', 'Legal Services', 'Real Estate', 'Marketing / Agency', 'Education', 'Travel', 'Home Services', 'Crypto / Web3', 'Gaming', 'Other'];
  var budgets = ['Under $250', '$250 – $500', '$500 – $1,000', '$1,000 – $2,500', '$2,500 – $10,000', '$10,000+', 'Not sure — recommend a budget'];
  var timelines = ['As soon as possible', 'Within 2 weeks', 'Within a month', 'Just researching'];

  var modal = document.createElement('div');
  modal.id = 'upl-strategy';
  modal.setAttribute('role', 'dialog');
  modal.setAttribute('aria-modal', 'true');
  modal.innerHTML =
    '<div class="us-box">' +
    '<div class="us-head"><div><h3>📋 Get Your Custom ' + esc(service) + ' Strategy</h3>' +
    '<p>Tell us about your website and goals — our team will prepare a tailored ' + esc(service) + ' plan with recommended package, pricing and timeline. Free, no payment needed.</p></div>' +
    '<button type="button" class="us-close" id="us-close" aria-label="Close">✕</button></div>' +
    '<div class="us-body">' +
    '<form id="us-form" novalidate>' +
    '<div class="us-sec">1 · Your Details</div><div class="us-grid">' +
    '<div><label for="us-name">Full Name *</label><input id="us-name" type="text" placeholder="Full name" autocomplete="name"></div>' +
    '<div><label for="us-email">Email Address *</label><input id="us-email" type="email" placeholder="you@company.com" autocomplete="email"></div>' +
    '<div><label for="us-phone">Phone / WhatsApp *</label><input id="us-phone" type="tel" placeholder="+1 234 567 8900" autocomplete="tel"></div>' +
    '<div><label for="us-site">Your Website URL *</label><input id="us-site" type="url" placeholder="https://yourwebsite.com"></div>' +
    '<div><label for="us-niche">Industry / Niche *</label><select id="us-niche">' + selOpts(niches, 'Select niche…') + '</select></div>' +
    '<div><label for="us-extra-input">' + esc(EXTRA.extraInput[0]) + ' *</label><input id="us-extra-input" type="text" placeholder="' + esc(EXTRA.extraInput[1]) + '"></div>' +
    '</div>' +
    '<div class="us-sec">2 · Your ' + esc(service) + ' Requirements</div>' +
    '<label id="us-chips-label">' + esc(EXTRA.checksLabel) + ' *</label><div class="us-chips" id="us-chips">' +
    EXTRA.checks.map(function (c) { return '<button type="button" class="us-chip">' + esc(c) + '</button>'; }).join('') +
    '</div><div class="us-grid" style="margin-top:16px">' +
    '<div><label for="us-sel1">' + esc(EXTRA.selects[0][0]) + ' *</label><select id="us-sel1">' + selOpts(EXTRA.selects[0][1], 'Select…') + '</select></div>' +
    '<div><label for="us-sel2">' + esc(EXTRA.selects[1][0]) + ' *</label><select id="us-sel2">' + selOpts(EXTRA.selects[1][1], 'Select…') + '</select></div>' +
    '<div class="us-full"><label for="us-text">' + esc(EXTRA.textLabel) + ' *</label><textarea id="us-text" placeholder="' + esc(EXTRA.textPh) + '"></textarea></div>' +
    '</div>' +
    '<div class="us-sec">3 · Budget &amp; Timeline</div><div class="us-grid">' +
    '<div><label for="us-budget">Monthly / Project Budget *</label><select id="us-budget">' + selOpts(budgets, 'Select budget…') + '</select></div>' +
    '<div><label for="us-timeline">When do you want to start? *</label><select id="us-timeline">' + selOpts(timelines, 'Select timeline…') + '</select></div>' +
    '<div class="us-full"><label for="us-notes">Anything else we should know? *</label><textarea id="us-notes" placeholder="Past experience, penalties, specific pages, deadlines — anything that helps us build your strategy…"></textarea></div>' +
    '</div>' +
    '<input type="text" id="us-web" style="display:none" tabindex="-1" autocomplete="off">' +
    '<div class="us-err" id="us-err"></div>' +
    '<button type="submit" class="us-submit" id="us-btn">Send My Strategy Request ➤</button>' +
    '<p class="us-note">🔒 Confidential · ⚡ Reply within 1 business day · ✅ Free strategy — prefer email? <a href="mailto:info@uplyncio.com" style="color:#0a7c66;font-weight:700">info@uplyncio.com</a></p>' +
    '</form>' +
    '<div class="us-ok" id="us-ok"></div>' +
    '</div></div>';
  document.body.appendChild(modal);

  function openStrategy() {
    // prefill from the order form if the client already typed there
    var pairs = [['#uo-name', '#us-name'], ['#uo-email', '#us-email'], ['#uo-site', '#us-site']];
    pairs.forEach(function (pr) {
      var from = section.querySelector(pr[0]), to = modal.querySelector(pr[1]);
      if (from && to && !to.value && from.value) to.value = from.value;
    });
    document.querySelectorAll('nav .dropdown.open,nav .sub-drop.open,nav.upl-open').forEach(function (el) { el.classList.remove('open'); el.classList.remove('upl-open'); });
    modal.classList.add('open');
    document.body.style.overflow = 'hidden';
    var box = modal.querySelector('.us-box'); if (box) box.scrollTop = 0;
    var first = modal.querySelector('#us-name');
    if (first) setTimeout(function () { try { first.focus({ preventScroll: true }); } catch (e) { first.focus(); } }, 60);
  }
  function closeStrategy() {
    modal.classList.remove('open');
    document.body.style.overflow = '';
  }
  window.UplyncioStrategy = { open: openStrategy, close: closeStrategy };

  var sBtn = section.querySelector('#uo-strategy-btn');
  if (sBtn) sBtn.addEventListener('click', openStrategy);
  modal.querySelector('#us-close').addEventListener('click', closeStrategy);
  modal.addEventListener('click', function (e) { if (e.target === modal) closeStrategy(); });
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && modal.classList.contains('open')) closeStrategy();
  });
  liveClear(modal.querySelector('#us-form'));
  modal.querySelectorAll('.us-chip').forEach(function (chip) {
    chip.addEventListener('click', function () {
      chip.classList.toggle('sel');
      if (modal.querySelector('.us-chip.sel')) {
        modal.querySelector('#us-chips').classList.remove('upl-chips-invalid');
        var cl = modal.querySelector('#us-chips-label');
        if (cl) cl.classList.remove('upl-invalid-label');
        var cm2 = modal.querySelector('.upl-field-msg[data-for="us-chips"]');
        if (cm2) cm2.remove();
      }
    });
  });
  // Existing page buttons ("Get Custom Strategy" / "Get Strategy") open this
  // system instead of any old page modal.
  document.addEventListener('click', function (e) {
    var el = e.target.closest ? e.target.closest('a,button') : null;
    if (!el || el.id === 'uo-strategy-btn' || modal.contains(el)) return;
    var t = (el.textContent || '').replace(/\s+/g, ' ').trim().toLowerCase();
    if (t.indexOf('custom strategy') !== -1 || t === '📋 get strategy' || t === 'get strategy') {
      e.preventDefault();
      e.stopPropagation();
      openStrategy();
    }
  }, true);

  modal.querySelector('#us-form').addEventListener('submit', function (e) {
    e.preventDefault();
    function val(id) { return modal.querySelector(id).value.trim(); }
    var name = val('#us-name'), email = val('#us-email'), phone = val('#us-phone'),
      site = val('#us-site'), niche = val('#us-niche'), extraInput = val('#us-extra-input'),
      sel1 = val('#us-sel1'), sel2 = val('#us-sel2'), text = val('#us-text'),
      budget = val('#us-budget'), timeline = val('#us-timeline'), notes = val('#us-notes');
    var needs = [];
    modal.querySelectorAll('.us-chip.sel').forEach(function (c) { needs.push(c.textContent.trim()); });
    var errEl = modal.querySelector('#us-err'), btn = modal.querySelector('#us-btn');
    function err(t) { errEl.textContent = t; errEl.style.display = 'block'; }
    errEl.style.display = 'none';
    if (modal.querySelector('#us-web').value) return; // honeypot
    var chipsBox = modal.querySelector('#us-chips');
    var chipsBad = needs.length === 0;
    chipsBox.classList.toggle('upl-chips-invalid', chipsBad);
    var chipsLab = modal.querySelector('#us-chips-label');
    if (chipsLab) chipsLab.classList.toggle('upl-invalid-label', chipsBad);
    var chipsMsgOld = modal.querySelector('.upl-field-msg[data-for="us-chips"]');
    if (chipsMsgOld) chipsMsgOld.remove();
    if (chipsBad) {
      var cm = document.createElement('div');
      cm.className = 'upl-field-msg'; cm.setAttribute('data-for', 'us-chips');
      cm.textContent = 'Please select at least one option above.';
      chipsBox.parentNode.insertBefore(cm, chipsBox.nextSibling);
    }
    var badCount = validateAll([
      { el: modal.querySelector('#us-name'), msg: 'Please fill your full name.' },
      { el: modal.querySelector('#us-email'), msg: email ? 'Please write a valid email address.' : 'Please fill your email address.' },
      { el: modal.querySelector('#us-phone'), msg: 'Please fill your phone / WhatsApp number.' },
      { el: modal.querySelector('#us-site'), msg: 'Please fill your website URL.' },
      { el: modal.querySelector('#us-niche'), msg: 'Please select your industry / niche.' },
      { el: modal.querySelector('#us-extra-input'), msg: 'Please fill this field.' },
      { el: modal.querySelector('#us-sel1'), msg: 'Please select an option.' },
      { el: modal.querySelector('#us-sel2'), msg: 'Please select an option.' },
      { el: modal.querySelector('#us-text'), msg: 'Please fill this field.' },
      { el: modal.querySelector('#us-budget'), msg: 'Please select your budget.' },
      { el: modal.querySelector('#us-timeline'), msg: 'Please select when you want to start.' },
      { el: modal.querySelector('#us-notes'), msg: 'Please fill this field — write anything we should know.' }
    ], err);
    if (chipsBad && !badCount) {
      err('⚠ Please select at least one option in the red section below. Your request will be sent once everything is filled.');
      chipsBox.scrollIntoView({ behavior: 'auto', block: 'center' });
    }
    if (badCount || chipsBad) return;
    try {
      var last = parseInt(localStorage.getItem('upl_strategy_last') || '0', 10);
      if (Date.now() - last < 60000) return err('Please wait a minute before sending another request.');
    } catch (ex) {}
    btn.disabled = true; btn.textContent = 'Sending…';
    var details = {};
    details['Service'] = service;
    details['Needs'] = needs.join(', ') || 'Not specified';
    details[EXTRA.selects[0][0]] = sel1 || 'Not specified';
    details[EXTRA.selects[1][0]] = sel2 || 'Not specified';
    details[EXTRA.textLabel] = text || 'Not specified';
    details[EXTRA.extraInput[0]] = extraInput || 'Not specified';
    details['Budget'] = budget || 'Not specified';
    details['Timeline'] = timeline || 'Not specified';
    var rows = Object.keys(details).map(function (k) {
      return '<tr><td style="padding:8px 12px;border:1px solid #e2e8f0;background:#f8faff;font-weight:700;width:38%">' + esc(k) +
        '</td><td style="padding:8px 12px;border:1px solid #e2e8f0;white-space:pre-wrap">' + esc(details[k]) + '</td></tr>';
    }).join('');
    var subject = 'Custom Strategy — ' + service + ' — ' + name + ' (' + email + ')';
    var html = '<div style="font-family:Arial,sans-serif;max-width:620px;margin:0 auto">' +
      '<div style="background:#06121f;padding:22px;text-align:center"><h2 style="color:#fff;margin:0">Uplyncio — Custom ' + esc(service) + ' Strategy Request</h2></div>' +
      '<div style="padding:24px;border:1px solid #e2e8f0">' +
      '<p><strong>Name:</strong> ' + esc(name) + '<br><strong>Email:</strong> ' + esc(email) +
      (phone ? '<br><strong>Phone / WhatsApp:</strong> ' + esc(phone) : '') +
      '<br><strong>Website:</strong> ' + esc(site) + '<br><strong>Niche:</strong> ' + esc(niche) + '</p>' +
      '<table style="border-collapse:collapse;width:100%;font-size:14px">' + rows + '</table>' +
      (notes ? '<p style="white-space:pre-wrap;background:#f8faff;border:1px solid #e8edf5;border-radius:8px;padding:14px 16px;margin-top:16px"><strong>Notes:</strong><br>' + esc(notes) + '</p>' : '') +
      '<p style="color:#64748b;font-size:13px">Sent from ' + esc(location.href) + ' — reply to ' + esc(email) + ' with the custom strategy, recommended package and quote.</p>' +
      '</div></div>';
    fetch(SB_URL + '/rest/v1/email_queue', {
      method: 'POST',
      headers: { apikey: SB_KEY, Authorization: 'Bearer ' + SB_KEY, 'Content-Type': 'application/json', Prefer: 'return=minimal' },
      body: JSON.stringify({
        to_email: 'info@uplyncio.com', subject: subject, html: html,
        summary: { type: 'custom_strategy', service: service, name: name, email: email, phone: phone, website: site, niche: niche, details: details, notes: notes, page: location.href },
        status: 'pending'
      })
    }).then(function (r) {
      if (!r.ok) throw new Error('queue ' + r.status);
      try { localStorage.setItem('upl_strategy_last', String(Date.now())); } catch (ex) {}
      modal.querySelector('#us-form').style.display = 'none';
      var ok = modal.querySelector('#us-ok');
      ok.innerHTML = '<div style="font-size:44px">✅</div><h4>Strategy request sent!</h4>' +
        '<p>Our team received your <strong>' + esc(service) + '</strong> details and will reply to <strong>' + esc(email) +
        '</strong> within 1 business day with your custom strategy, recommended package and quote.</p>' +
        '<button type="button" class="us-submit" id="us-done" style="max-width:260px">Done</button>';
      ok.style.display = 'block';
      ok.querySelector('#us-done').addEventListener('click', closeStrategy);
    }).catch(function () {
      btn.disabled = false; btn.textContent = 'Send My Strategy Request ➤';
      err('Could not send just now — please email info@uplyncio.com directly with your website and requirements.');
    });
  });

  // ---------- Audit / pricing / Get Started / Build My Package popup ----------
  // Local + On-Page + Off-Page + Technical: audit, pricing-card and Get Started
  // clicks open a details popup. Guest Posting Packages: only the Custom
  // card's "Build My Package" button opens it. Link Building Packages:
  // pricing-card Get Started opens it with that package selected, and the
  // Custom card's "Build My Package" opens it too (links, DA, niche and
  // budget are required, red validation). Submitting emails info@uplyncio.com.
  if (file === 'local-seo.html' || file === 'on-page-seo.html' || file === 'off-page-seo.html' || file === 'technical-seo.html' || file === 'guest-posting-packages.html' || file === 'link-building-packages.html' || file === 'guest-posting.html' || file === 'link-building.html' || file === 'niche-edits.html' || file === 'press-release.html' || file === 'high-da-links.html' || file === 'white-label.html') {
    var isLocal = file === 'local-seo.html';
    var isOff = file === 'off-page-seo.html';
    var isTech = file === 'technical-seo.html';
    var isGuestPkg = file === 'guest-posting-packages.html';
    var isLinkPkg = file === 'link-building-packages.html';
    var isPkg = isGuestPkg || isLinkPkg;
    var svc6 = { 'guest-posting.html': ['Free Backlink Audit', 'Starter Guest Posting — $249/month (3 posts)', 'Growth Guest Posting — $449/month (8 posts)', 'Authority Guest Posting — $999/month (20 posts)', 'Custom Guest Posting Package'], 'link-building.html': ['Free Backlink Audit', 'Starter — $449 / month (3 links)', 'Growth — $999 / month (8 links)', 'Authority — $2499 / month (20 links)', 'Custom Link Building Package'], 'niche-edits.html': ['Free Backlink Audit', 'Essential Niche Edits — from $99/link', 'Advanced Niche Edits — from $149/link', 'Premium Niche Edits — from $249/link', 'Custom Niche Edits Package'], 'press-release.html': ['Free PR Consultation', 'Essential Press Release — $299/release', 'Growth Press Release — $499/release', 'Premium Press Release — $899/release', 'Custom Press Release Package'], 'high-da-links.html': ['Free Backlink Audit', 'High DA Links DA 50+ — from $149/link', 'High DA Links DA 70+ — from $299/link', 'High DA Links DA 80+ — from $499/link', 'Custom High DA Links Package'], 'white-label.html': ['Free Agency Audit', 'White Label Starter — $449/month', 'White Label Growth — $999/month', 'White Label Authority — $2499/month', 'Custom White Label Package'] }[file];
    var popupPackages = svc6 ? svc6 : isGuestPkg
      ? ['Custom Guest Posting Package', 'Starter Package', 'Growth Package', 'Authority Package']
      : isLinkPkg
        ? ['Custom Link Building Package', 'Starter — $449 / month (3 links)', 'Growth — $999 / month (8 links)', 'Authority — $2499 / month (20 links)']
        : isLocal
      ? ['Free Local SEO Audit', 'Essential Local SEO', 'Advanced Local SEO', 'Multi-Location Local SEO', 'White Label Local SEO', 'Custom Package']
      : isOff
        ? ['Free Off-Page SEO Recommendations', 'Essential Off-Page SEO', 'Advanced Off-Page SEO', 'Premium Off-Page SEO', 'White Label Off-Page SEO', 'Custom Package']
        : isTech
          ? ['Free Technical SEO Audit', 'Essential Technical SEO', 'Advanced Technical SEO', 'Monthly Technical SEO', 'White Label Technical SEO', 'Custom Package']
          : ['On-Page SEO Audit', 'Per-Page Optimization', 'Monthly On-Page SEO', 'White Label On-Page SEO', 'Custom Package'];
    var pStyle = document.createElement('style');
    pStyle.textContent = [
      '#upl-popup{display:none;position:fixed;inset:0;background:rgba(2,6,16,.88);z-index:100060;overflow:hidden;padding:22px 14px;box-sizing:border-box}',
      '#upl-popup.open{display:flex;align-items:flex-start;justify-content:center}',
      '#upl-popup .up-box{background:#fff;border:2px solid #00d4aa;border-radius:20px;width:100%;max-width:640px;max-height:calc(100dvh - 44px);overflow-y:auto;overflow-x:hidden;overscroll-behavior:contain;-webkit-overflow-scrolling:touch;touch-action:pan-y;scroll-behavior:smooth;scrollbar-width:none;box-shadow:0 24px 60px rgba(0,0,0,.55);font-family:inherit}',
      '#upl-popup .up-head{background:linear-gradient(135deg,#0a2a4a,#123f6e);border-bottom:3px solid #00d4aa;padding:22px 26px;display:flex;justify-content:space-between;gap:16px;align-items:flex-start}',
      '#upl-popup .up-head h3{color:#fff;font-size:22px;font-weight:800;margin:0 0 6px;line-height:1.3}',
      '#upl-popup .up-head p{color:#b9c9e4;font-size:14px;margin:0;line-height:1.55}',
      '#upl-popup .up-close{background:rgba(255,255,255,.12);border:1px solid rgba(255,255,255,.25);color:#fff;width:34px;height:34px;border-radius:9px;font-size:16px;cursor:pointer;flex-shrink:0}',
      '#upl-popup .up-body{padding:24px 26px}',
      '#upl-popup .up-grid{display:grid;grid-template-columns:1fr 1fr;gap:14px}',
      '#upl-popup label{display:block;font-size:13px;font-weight:700;color:#0f2a44;margin:0 0 6px}',
      '#upl-popup input,#upl-popup select,#upl-popup textarea{width:100%;box-sizing:border-box;border:1.5px solid #d7e2f2;border-radius:10px;padding:12px 14px;font-size:16px;font-family:inherit;color:#10233c;background:#fbfdff}',
      '#upl-popup input:focus,#upl-popup select:focus,#upl-popup textarea:focus{outline:none;border-color:#00d4aa;box-shadow:0 0 0 3px rgba(0,212,170,.18)}',
      '#upl-popup .up-full{grid-column:1/-1}',
      '#upl-popup textarea{min-height:84px;resize:vertical}',
      '#upl-popup .up-submit{width:100%;margin-top:20px;background:linear-gradient(90deg,#4f7cff,#00d4aa);color:#fff;border:none;border-radius:11px;padding:15px;font-size:16px;font-weight:800;cursor:pointer;font-family:inherit}',
      '#upl-popup .up-submit:disabled{opacity:.6;cursor:wait}',
      '#upl-popup .up-err{display:none;background:#fff1f2;color:#be123c;border:1px solid #fecdd3;border-radius:10px;padding:11px 14px;font-size:13.5px;margin-top:14px}',
      '#upl-popup .up-ok{display:none;text-align:center;padding:30px 10px}',
      '#upl-popup .up-ok h4{color:#065f46;font-size:21px;margin:0 0 10px}',
      '#upl-popup .up-ok p{color:#33475e;font-size:15px;line-height:1.65;margin:0}',
      '#upl-popup .up-note{color:#64748b;text-align:center;font-size:13px;margin:14px 0 0}',
      '@media(max-width:640px){#upl-popup{padding:12px 8px}#upl-popup .up-box{max-height:calc(100dvh - 24px)}#upl-popup .up-grid{grid-template-columns:1fr}#upl-popup .up-body{padding:20px}#upl-popup .up-head{padding:20px}}'
    ].join('');
    document.head.appendChild(pStyle);

    var popup = document.createElement('div');
    popup.id = 'upl-popup';
    popup.setAttribute('role', 'dialog');
    popup.setAttribute('aria-modal', 'true');
    popup.innerHTML =
      '<div class="up-box">' +
      '<div class="up-head"><div><h3 id="up-title">Order ' + esc(service) + '</h3>' +
      '<p id="up-sub">Fill in your details and our team will reply with the next steps and a clear fixed quote. No payment needed to send your request.</p></div>' +
      '<button type="button" class="up-close" id="up-close" aria-label="Close">✕</button></div>' +
      '<div class="up-body">' +
      '<form id="up-form" novalidate><div class="up-grid">' +
      '<div><label for="up-name">Your Name *</label><input id="up-name" type="text" placeholder="Full name" autocomplete="name"></div>' +
      '<div><label for="up-email">Email Address *</label><input id="up-email" type="email" placeholder="you@company.com" autocomplete="email"></div>' +
      '<div><label for="up-phone">Phone / WhatsApp *</label><input id="up-phone" type="tel" placeholder="+1 234 567 8900" autocomplete="tel"></div>' +
      '<div><label for="up-site">Your Website URL *</label><input id="up-site" type="url" placeholder="https://yourwebsite.com"></div>' +
      '<div class="up-full"><label for="up-pkg">Select Package *</label><select id="up-pkg">' +
      popupPackages.map(function (p) { return '<option value="' + esc(p) + '">' + esc(p) + '</option>'; }).join('') +
      '</select></div>' +
      (isPkg
        ? '<div><label for="up-links">Links Needed Per Month *</label><input id="up-links" type="number" min="1" step="1" inputmode="numeric" placeholder="e.g. 10"></div>' +
          '<div><label for="up-da">Preferred DA Range *</label><select id="up-da"><option value="">Select DA range…</option><option>DA 30–50</option><option>DA 40–70</option><option>DA 50+</option><option>DA 70+</option><option>No preference — recommend for me</option></select></div>' +
          '<div><label for="up-niche">Your Niche *</label><input id="up-niche" type="text" placeholder="e.g. SaaS, finance, health, travel"></div>' +
          '<div><label for="up-budget">Monthly Budget *</label><select id="up-budget"><option value="">Select budget…</option>' + (isLinkPkg ? '<option>Under $449 / month</option><option>$449–$999 / month</option><option>$999–$2499 / month</option><option>$2499+ / month</option>' : '<option>Under $249 / month</option><option>$249–$449 / month</option><option>$449–$999 / month</option><option>$999+ / month</option>') + '</select></div>'
        : svc6
        ? '<div class="up-full"><label for="up-pages">' + (file === 'press-release.html' ? 'Announcement / Target Pages *' : 'Niche / Target Pages *') + '</label><input id="up-pages" type="text" placeholder="' + (file === 'press-release.html' ? 'e.g. Product launch — page you want featured' : 'e.g. SaaS — yoursite.com/features page you want links to') + '"></div>'
        : isLocal
        ? '<div><label for="up-city">Business City / Area *</label><input id="up-city" type="text" placeholder="e.g. London, UK"></div>' +
          '<div><label for="up-locations">Number of Locations *</label><select id="up-locations"><option value="">Select…</option><option>1 location</option><option>2–5 locations</option><option>6–20 locations</option><option>20+ locations</option></select></div>'
        : isOff
          ? '<div class="up-full"><label for="up-pages">Niche / Target Pages *</label><input id="up-pages" type="text" placeholder="e.g. SaaS — yoursite.com/features page you want links to"></div>'
          : isTech
            ? '<div><label for="up-pages">Website Platform *</label><input id="up-pages" type="text" placeholder="e.g. WordPress, Shopify, custom"></div>' +
              '<div><label for="up-locations">Approximate Site Size *</label><select id="up-locations"><option value="">Select…</option><option>Under 50 pages</option><option>50–500 pages</option><option>500–5,000 pages</option><option>5,000+ pages</option></select></div>'
            : '<div class="up-full"><label for="up-pages">Target Pages / Keywords *</label><input id="up-pages" type="text" placeholder="e.g. yoursite.com/services — keyword you want to rank for"></div>') +
      '<div class="up-full"><label for="up-msg">Project Details *</label><textarea id="up-msg" placeholder="' +
      (isPkg ? 'Target pages, anchor text ideas, countries, timeline — anything we should know…' : isLocal ? 'Your services, goals, current Google Maps position — anything we should know…' : isOff ? 'Your niche, competitors, monthly link goals — anything we should know…' : isTech ? 'Known issues, Search Console warnings, speed or indexing problems — anything we should know…' : 'Your goals, timeline, current rankings — anything we should know…') +
      '"></textarea></div>' +
      '</div>' +
      '<input type="text" id="up-web" style="display:none" tabindex="-1" autocomplete="off">' +
      '<div class="up-err" id="up-err"></div>' +
      '<button type="submit" class="up-submit" id="up-btn">Send Request ➤</button>' +
      '<p class="up-note">🔒 Confidential · ⚡ Reply within 1 business day · Prefer email? <a href="mailto:info@uplyncio.com" style="color:#0a7c66;font-weight:700">info@uplyncio.com</a></p>' +
      '</form>' +
      '<div class="up-ok" id="up-ok"></div>' +
      '</div></div>';
    document.body.appendChild(popup);

    function openPopup(pkg, title) {
      var sel = popup.querySelector('#up-pkg');
      if (pkg && popupPackages.indexOf(pkg) !== -1) sel.value = pkg;
      popup.querySelector('#up-title').textContent = title || ('Order ' + service);
      popup.querySelector('#up-sub').textContent = isPkg
        ? 'Tell us how many links you need, your DA range, niche and monthly budget — our team will build your package and reply with sites and pricing. No payment needed to send your request.'
        : 'Fill in your details and our team will reply with the next steps and a clear fixed quote. No payment needed to send your request.';
      popup.querySelector('#up-form').style.display = '';
      popup.querySelector('#up-ok').style.display = 'none';
      popup.querySelector('#up-err').style.display = 'none';
      var btn = popup.querySelector('#up-btn');
      btn.disabled = false; btn.textContent = 'Send Request ➤';
      // prefill from the bottom order form if already typed there
      [['#uo-name', '#up-name'], ['#uo-email', '#up-email'], ['#uo-site', '#up-site']].forEach(function (pr) {
        var from = section.querySelector(pr[0]), to = popup.querySelector(pr[1]);
        if (from && to && !to.value && from.value) to.value = from.value;
      });
      document.querySelectorAll('nav .dropdown.open,nav .sub-drop.open,nav.upl-open').forEach(function (el) { el.classList.remove('open'); el.classList.remove('upl-open'); });
      popup.classList.add('open');
      document.body.style.overflow = 'hidden';
      var pbox = popup.querySelector('.up-box'); if (pbox) pbox.scrollTop = 0;
      var first = popup.querySelector('#up-name');
      if (first) setTimeout(function () { try { first.focus({ preventScroll: true }); } catch (e) { first.focus(); } }, 60);
    }
    function closePopup() {
      popup.classList.remove('open');
      document.body.style.overflow = '';
    }
    window.UplyncioOrderPopup = { open: openPopup, close: closePopup };
    popup.querySelector('#up-close').addEventListener('click', closePopup);
    popup.addEventListener('click', function (e) { if (e.target === popup) closePopup(); });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && popup.classList.contains('open')) closePopup();
    });

    // Which package a pricing card belongs to (card heading wins over button text).
    function packageFor(el, text) {
      var card = el.closest ? el.closest('[class*="price-card"],[class*="pricing"] article,article') : null;
      var head = card ? card.querySelector('h3') : null;
      var probe = ((head ? head.textContent : '') + ' ' + text).toLowerCase();
      var dpkg = el.getAttribute && el.getAttribute('data-upl-package');
      if (dpkg && popupPackages.indexOf(dpkg) !== -1) return dpkg;
      if (isGuestPkg) return 'Custom Guest Posting Package';
      if (isLinkPkg) {
        var dp = el.getAttribute && el.getAttribute('data-upl-package');
        return dp || 'Custom Link Building Package';
      }
      if (isLocal) {
        if (probe.indexOf('essential') !== -1) return 'Essential Local SEO';
        if (probe.indexOf('advanced') !== -1) return 'Advanced Local SEO';
        if (probe.indexOf('multi') !== -1) return 'Multi-Location Local SEO';
        if (probe.indexOf('white label') !== -1) return 'White Label Local SEO';
        return 'Free Local SEO Audit';
      }
      if (isTech) {
        if (probe.indexOf('essential') !== -1 || probe.indexOf('start with an audit') !== -1) return 'Essential Technical SEO';
        if (probe.indexOf('advanced') !== -1 || probe.indexOf('fix my website') !== -1) return 'Advanced Technical SEO';
        if (probe.indexOf('monthly') !== -1 || probe.indexOf('monitor my site') !== -1) return 'Monthly Technical SEO';
        if (probe.indexOf('white label') !== -1 || probe.indexOf('talk to us') !== -1) return 'White Label Technical SEO';
        return 'Free Technical SEO Audit';
      }
      if (isOff) {
        if (probe.indexOf('essential') !== -1 || probe.indexOf('start with guest') !== -1) return 'Essential Off-Page SEO';
        if (probe.indexOf('advanced') !== -1 || probe.indexOf('build my authority') !== -1) return 'Advanced Off-Page SEO';
        if (probe.indexOf('premium') !== -1) return 'Premium Off-Page SEO';
        if (probe.indexOf('white label') !== -1 || probe.indexOf('talk to us') !== -1) return 'White Label Off-Page SEO';
        return 'Free Off-Page SEO Recommendations';
      }
      if (probe.indexOf('per-page') !== -1 || probe.indexOf('optimize my pages') !== -1) return 'Per-Page Optimization';
      if (probe.indexOf('monthly') !== -1) return 'Monthly On-Page SEO';
      if (probe.indexOf('white label') !== -1 || probe.indexOf('talk to us') !== -1) return 'White Label On-Page SEO';
      return 'On-Page SEO Audit';
    }

    document.addEventListener('click', function (e) {
      var el = e.target.closest ? e.target.closest('a,button') : null;
      if (!el || popup.contains(el) || modal.contains(el) || section.contains(el)) return;
      var t = (el.textContent || '').replace(/\s+/g, ' ').trim().toLowerCase();
      var href = (el.getAttribute && el.getAttribute('href')) || '';
      var inPricing = !!(el.closest && el.closest('#local-pricing,#onpage-pricing,#offpage-pricing,#technical-pricing,#link-pricing,#guest-pricing,#niche-pricing,#press-pricing,#highda-pricing,#white-pricing'));
      var onclick = (el.getAttribute && el.getAttribute('onclick')) || '';
      var isAudit = (t.indexOf('audit') !== -1 || t.indexOf('recommendations') !== -1) && (href === 'contact.html' || href === '#upl-order' || inPricing || onclick.indexOf('openForm') !== -1);
      var isGetStarted = t === 'get started' || t.indexOf('get started') === 0;
      var inCard = !!(el.closest && el.closest('[class*="price-card"],.card'));
      var isPricingCta = inPricing && inCard && href !== '' && href.indexOf('mailto:') !== 0;
      var isNextSteps = href === 'contact.html' && t === 'contact page';
      var isBuild = t.indexOf('build my package') !== -1 || (el.getAttribute && el.getAttribute('data-build-package'));
      if (isGuestPkg && !isBuild) return; // guest packages: only Build My Package opens the popup
      if (isLinkPkg && !isBuild && !isPricingCta) return; // link packages: pricing cards + Build My Package open it; header/marketplace links stay
      if (!isBuild && !isAudit && !isGetStarted && !isPricingCta && !isNextSteps) return;
      e.preventDefault();
      e.stopPropagation();
      var pkg = packageFor(el, t);
      var title = isBuild ? 'Build My Package'
        : (isAudit && (pkg.toLowerCase().indexOf('audit') !== -1 || pkg.toLowerCase().indexOf('recommendations') !== -1))
        ? (isLocal ? 'Get Your Free Local SEO Audit' : isOff ? 'Get Off-Page SEO Recommendations' : isTech ? 'Get Your Free Technical SEO Audit' : svc6 ? pkg : 'Request an On-Page SEO Audit')
        : (pkg.indexOf('Free ') === 0 ? pkg : 'Order ' + pkg);
      openPopup(pkg, title);
    }, true);

    liveClear(popup.querySelector('#up-form'));
    popup.querySelector('#up-form').addEventListener('submit', function (e) {
      e.preventDefault();
      function val(id) { var n = popup.querySelector(id); return n ? n.value.trim() : ''; }
      var name = val('#up-name'), email = val('#up-email'), phone = val('#up-phone'),
        site = val('#up-site'), pkg = val('#up-pkg'), msg = val('#up-msg'),
        city = val('#up-city'), locations = val('#up-locations'), pages = val('#up-pages'),
        links = val('#up-links'), da = val('#up-da'), niche = val('#up-niche'), budget = val('#up-budget');
      var errEl = popup.querySelector('#up-err'), btn = popup.querySelector('#up-btn');
      function err(t) { errEl.textContent = t; errEl.style.display = 'block'; }
      errEl.style.display = 'none';
      if (popup.querySelector('#up-web').value) return; // honeypot
      if (validateAll([
        { el: popup.querySelector('#up-name'), msg: 'Please fill your name.' },
        { el: popup.querySelector('#up-email'), msg: email ? 'Please write a valid email address.' : 'Please fill your email address.' },
        { el: popup.querySelector('#up-phone'), msg: 'Please fill your phone / WhatsApp number.' },
        { el: popup.querySelector('#up-site'), msg: 'Please fill your website URL.' },
        { el: popup.querySelector('#up-pkg'), msg: 'Please select a package.' },
        { el: popup.querySelector('#up-city'), msg: 'Please fill your business city / area.' },
        { el: popup.querySelector('#up-locations'), msg: 'Please select the number of locations.' },
        { el: popup.querySelector('#up-pages'), msg: 'Please fill this field.' },
        { el: popup.querySelector('#up-links'), msg: links ? 'Please write how many links you need (1 or more).' : 'Please fill how many links you need per month.' },
        { el: popup.querySelector('#up-da'), msg: 'Please select your preferred DA range.' },
        { el: popup.querySelector('#up-niche'), msg: 'Please fill your niche.' },
        { el: popup.querySelector('#up-budget'), msg: 'Please select your monthly budget.' },
        { el: popup.querySelector('#up-msg'), msg: 'Please fill your project details.' }
      ], err)) return;
      try {
        var last = parseInt(localStorage.getItem('upl_popup_last') || '0', 10);
        if (Date.now() - last < 60000) return err('Please wait a minute before sending another request.');
      } catch (ex) {}
      btn.disabled = true; btn.textContent = 'Sending…';
      var isAuditPkg = pkg.toLowerCase().indexOf('audit') !== -1 || pkg.toLowerCase().indexOf('recommendations') !== -1;
      var isCustomPkg = pkg.toLowerCase().indexOf('custom') === 0;
      var subject = (isCustomPkg ? 'Custom Package Request — ' : isAuditPkg ? 'Audit Request — ' : 'Service Order — ') + service + ' — ' + pkg + ' — ' + name + ' (' + email + ')';
      var html = '<div style="font-family:Arial,sans-serif;max-width:560px;margin:0 auto">' +
        '<div style="background:#06121f;padding:22px;text-align:center"><h2 style="color:#fff;margin:0">Uplyncio — ' + esc(service) + (isAuditPkg ? ' Audit Request' : ' Order Request') + '</h2></div>' +
        '<div style="padding:24px;border:1px solid #e2e8f0">' +
        '<p><strong>Service:</strong> ' + esc(service) + '<br><strong>Package:</strong> ' + esc(pkg) +
        '<br><strong>Name:</strong> ' + esc(name) + '<br><strong>Email:</strong> ' + esc(email) +
        (phone ? '<br><strong>Phone / WhatsApp:</strong> ' + esc(phone) : '') +
        '<br><strong>Website:</strong> ' + esc(site) +
        (city ? '<br><strong>Business City / Area:</strong> ' + esc(city) : '') +
        (locations ? '<br><strong>' + (isTech ? 'Site Size' : 'Locations') + ':</strong> ' + esc(locations) : '') +
        (pages ? '<br><strong>' + (isTech ? 'Website Platform' : 'Target Pages / Keywords') + ':</strong> ' + esc(pages) : '') +
        (links ? '<br><strong>Links Needed Per Month:</strong> ' + esc(links) : '') +
        (da ? '<br><strong>Preferred DA Range:</strong> ' + esc(da) : '') +
        (niche ? '<br><strong>Niche:</strong> ' + esc(niche) : '') +
        (budget ? '<br><strong>Monthly Budget:</strong> ' + esc(budget) : '') + '</p>' +
        (msg ? '<p style="white-space:pre-wrap;background:#f8faff;border:1px solid #e8edf5;border-radius:8px;padding:14px 16px">' + esc(msg) + '</p>' : '') +
        '<p style="color:#64748b;font-size:13px">Sent from ' + esc(location.href) + ' — reply to ' + esc(email) + '</p>' +
        '</div></div>';
      fetch(SB_URL + '/rest/v1/email_queue', {
        method: 'POST',
        headers: { apikey: SB_KEY, Authorization: 'Bearer ' + SB_KEY, 'Content-Type': 'application/json', Prefer: 'return=minimal' },
        body: JSON.stringify({
          to_email: 'info@uplyncio.com', subject: subject, html: html,
          summary: { type: isCustomPkg ? 'custom_package_request' : isAuditPkg ? 'audit_request' : 'service_order', source: 'popup', service: service, package: pkg, name: name, email: email, phone: phone, website: site, city: city, locations: locations, target_pages: pages, links_per_month: links, da_range: da, niche: niche, monthly_budget: budget, message: msg, page: location.href },
          status: 'pending'
        })
      }).then(function (r) {
        if (!r.ok) throw new Error('queue ' + r.status);
        try { localStorage.setItem('upl_popup_last', String(Date.now())); } catch (ex) {}
        popup.querySelector('#up-form').style.display = 'none';
        var ok = popup.querySelector('#up-ok');
        ok.innerHTML = '<div style="font-size:44px">✅</div><h4>Request sent!</h4>' +
          '<p>Our team received your <strong>' + esc(pkg) + '</strong> request and will reply to <strong>' + esc(email) +
          '</strong> within 1 business day with the next steps.</p>' +
          '<button type="button" class="up-submit" id="up-done" style="max-width:260px">Done</button>';
        ok.style.display = 'block';
        ok.querySelector('#up-done').addEventListener('click', closePopup);
      }).catch(function () {
        btn.disabled = false; btn.textContent = 'Send Request ➤';
        err('Could not send just now — please email info@uplyncio.com directly with your package and website.');
      });
    });
  }

})();
