// Uplyncio service order request — form on every service page.
// Sends the request to info@uplyncio.com via the email_queue (same system as Lio Contact Us).
(function () {
  if (window.__uplyncioServiceOrder) return;
  window.__uplyncioServiceOrder = true;

  var SB_URL = 'https://ridafwpazwqjhimecyyl.supabase.co';
  var SB_KEY = 'sb_publishable_WU1giuRq6nM-GbGhZZGJxg_dnWSwYS3';

  var SERVICES = {
    'on-page-seo.html': ['On-Page SEO', ['On-Page SEO Audit', 'Single Page Optimization', 'Full Website On-Page SEO', 'Monthly On-Page SEO', 'Custom Package']],
    'off-page-seo.html': ['Off-Page SEO', ['Starter Off-Page Package', 'Growth Off-Page Package', 'Authority Off-Page Package', 'Custom Package']],
    'technical-seo.html': ['Technical SEO', ['Technical SEO Audit', 'Technical Fixes (Implementation)', 'Monthly Technical SEO', 'Custom Package']],
    'technical-seo-audit.html': ['Technical SEO Audit', ['Basic Audit Report', 'Full Audit + Fix Plan', 'Audit + Implementation', 'Custom Package']],
    'local-seo.html': ['Local SEO', ['Local SEO Audit', 'Google Business Profile Optimization', 'Monthly Local SEO', 'Multi-Location Local SEO', 'Custom Package']],
    'white-label-local-seo.html': ['White Label Local SEO', ['White Label — Single Client', 'White Label — Agency (Multiple Clients)', 'Custom Package']],
    'local-seo-audit.html': ['Local SEO Audit', ['Basic Local Audit', 'Full Local Audit + Action Plan', 'Custom Package']],
    'local-seo-reporting.html': ['Local SEO Reporting', ['Monthly Reporting', 'White Label Reporting', 'Custom Package']],
    'google-business-profile-optimization.html': ['Google Business Profile Optimization', ['Profile Setup', 'Profile Optimization', 'Monthly GBP Management', 'Custom Package']],
    'local-citation-building.html': ['Local Citation Building', ['25 Citations', '50 Citations', '100 Citations', 'Custom Package']],
    'multi-location-local-seo.html': ['Multi-Location Local SEO', ['2–5 Locations', '6–20 Locations', '20+ Locations', 'Custom Package']],
    'guest-posting.html': ['Guest Posting', ['Single Guest Post (from $15)', '5 Guest Posts', '10 Guest Posts', 'Bulk / Agency Order', 'Custom Package']],
    'guest-posting-packages.html': ['Guest Posting Packages', ['Starter Package', 'Growth Package', 'Authority Package', 'Custom Package']],
    'high-authority-guest-posts.html': ['High Authority Guest Posts', ['Single High Authority Post', '5 High Authority Posts', '10 High Authority Posts', 'Custom Package']],
    'link-building.html': ['Link Building', ['Starter — $149 / 3 links', 'Growth — $349 / 8 links', 'Authority — $799 / 20 links', 'Custom Package']],
    'link-building-packages.html': ['Link Building Packages', ['Starter — $149 / 3 links', 'Growth — $349 / 8 links', 'Authority — $799 / 20 links', 'Custom Package']],
    'high-da-links.html': ['High DA Links', ['Single High DA Link', '5 High DA Links', '10 High DA Links', 'Custom Package']],
    'niche-edits.html': ['Niche Edits / Link Insertions', ['Single Link Insertion', '5 Link Insertions', '10 Link Insertions', 'Custom Package']],
    'white-label.html': ['White Label Link Building', ['White Label — Starter', 'White Label — Growth', 'White Label — Authority', 'Custom Package']],
    'content-writing-services.html': ['Content Writing', ['500 Words — $15', '1,000 Words — $29', '1,500 Words — $45', 'Bulk Content Order', 'Custom Package']],
    'press-release.html': ['Press Release', ['Single Press Release', 'Press Release + Distribution', 'Monthly Press Releases', 'Custom Package']],
    'social-media.html': ['Social Media', ['Social Media Setup', 'Monthly Social Media Management', 'Custom Package']],
    'web-development.html': ['Web Development', ['Landing Page', 'Business Website', 'Ecommerce Website', 'Website Fixes / Maintenance', 'Custom Package']],
    'ai-agents.html': ['AI Agents', ['AI Chatbot Setup', 'Custom AI Agent', 'Custom Package']]
  };

  var file = (location.pathname.split('/').pop() || '').toLowerCase();
  var info = SERVICES[file];
  if (!info) return;
  var service = info[0], packages = info[1];

  function esc(s) { return String(s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }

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
    '@media(max-width:640px){#upl-order .uo-grid{grid-template-columns:1fr}#upl-order form{padding:20px}#upl-order h2{font-size:24px}}'
  ].join('');
  document.head.appendChild(style);

  var opts = packages.map(function (p) { return '<option value="' + esc(p) + '">' + esc(p) + '</option>'; }).join('');
  var section = document.createElement('section');
  section.id = 'upl-order';
  section.innerHTML =
    '<div class="uo-wrap">' +
    '<h2>Order ' + esc(service) + '</h2>' +
    '<p class="uo-sub">Tell us what you need — choose a package, share your website, and our team will reply with the next steps and final quote. No payment needed to send a request.</p>' +
    '<form id="uo-form" novalidate>' +
    '<div class="uo-grid">' +
    '<div><label for="uo-name">Your Name *</label><input id="uo-name" type="text" placeholder="Full name" autocomplete="name"></div>' +
    '<div><label for="uo-email">Email Address *</label><input id="uo-email" type="email" placeholder="you@company.com" autocomplete="email"></div>' +
    '<div><label for="uo-site">Your Website URL *</label><input id="uo-site" type="url" placeholder="https://yourwebsite.com"></div>' +
    '<div><label for="uo-pkg">Select Package *</label><select id="uo-pkg">' + opts + '</select></div>' +
    '<div class="uo-full"><label for="uo-msg">Project Details</label><textarea id="uo-msg" placeholder="Tell us about your project — goals, target pages/keywords, timeline, anything we should know…"></textarea></div>' +
    '</div>' +
    '<input type="text" id="uo-web" style="display:none" tabindex="-1" autocomplete="off">' +
    '<div class="uo-err" id="uo-err"></div>' +
    '<button type="submit" id="uo-btn">Send Order Request ➤</button>' +
    '</form>' +
    '<div class="uo-ok" id="uo-ok"></div>' +
    '<p class="uo-note">Prefer email? Write to <a href="mailto:info@uplyncio.com" style="color:#00d4aa;font-weight:700">info@uplyncio.com</a> — typical reply within 1 business day.</p>' +
    '</div>';

  var footer = document.querySelector('footer');
  if (footer && footer.parentNode) footer.parentNode.insertBefore(section, footer);
  else document.body.appendChild(section);

  var form = section.querySelector('#uo-form');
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
    if (!name) return err('Please write your name.');
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return err('Please write a valid email address.');
    if (!site) return err('Please write your website URL.');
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
})();
