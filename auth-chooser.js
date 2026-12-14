// Uplyncio header auth chooser.
// Sign In / Get Started in the header of every public page first asks
// "Are you a Publisher or a Buyer?", then opens that role's login
// (Sign In) or signup (Get Started) form. Signed-in users go straight
// to their own dashboard instead of being asked again.
(function () {
  'use strict';
  if (window.__uplyncioAuthChooser) return;
  window.__uplyncioAuthChooser = true;

  function signedInRole() {
    try {
      if (localStorage.getItem('uplyncio_loggedIn') !== '1') return null;
      var u = JSON.parse(localStorage.getItem('uplyncio_user') || 'null');
      if (u && (u.role === 'buyer' || u.role === 'publisher')) return u.role;
    } catch (e) {}
    return null;
  }

  function openRole(role, mode) {
    try { localStorage.setItem('uplyncio_oauth_role', role); } catch (e) {}
    // Homepage already has both role modals: open in place.
    if (document.getElementById('buyerModal') && document.getElementById('publisherModal')) {
      if (role === 'publisher' && typeof window.openPublisherSignup === 'function') {
        window.openPublisherSignup();
        if (mode === 'login' && typeof window.switchPubForm === 'function') window.switchPubForm('login');
        return;
      }
      if (role === 'buyer' && typeof window.openBuyerSignup === 'function') {
        window.openBuyerSignup();
        if (mode === 'login' && typeof window.switchBuyerForm === 'function') window.switchBuyerForm('login');
        return;
      }
    }
    // Any other page: homepage auto-opens that role's form (?auth=login|signup).
    var param = role === 'publisher' ? 'openPublisher=1' : 'openBuyer=1';
    window.location.href = '/?' + param + '&auth=' + mode;
  }

  function closeChooser() {
    var el = document.getElementById('uplAuthChooser');
    if (el) el.remove();
    document.body.style.overflow = '';
    document.removeEventListener('keydown', onKey);
  }
  function onKey(e) { if (e.key === 'Escape') closeChooser(); }

  function showChooser(mode) {
    closeChooser();
    var el = document.createElement('div');
    el.id = 'uplAuthChooser';
    el.setAttribute('role', 'dialog');
    el.setAttribute('aria-modal', 'true');
    el.setAttribute('aria-label', 'Are you a Publisher or a Buyer?');
    el.style.cssText = 'position:fixed;inset:0;background:rgba(4,10,24,.82);z-index:2147483000;display:flex;align-items:center;justify-content:center;padding:16px;backdrop-filter:blur(6px);font-family:Plus Jakarta Sans,Manrope,Arial,sans-serif';
    var card = 'background:#ffffff;border-radius:18px;padding:24px 16px;cursor:pointer;font-family:inherit;text-align:center;width:100%';
    el.innerHTML =
      '<div style="background:#0b1220;border:2px solid rgba(46,230,200,.55);border-radius:24px;width:560px;max-width:96vw;padding:30px 28px;box-shadow:0 30px 90px rgba(0,0,0,.55);text-align:center;position:relative">' +
      '<button type="button" data-close="1" aria-label="Close" style="position:absolute;top:12px;right:12px;width:32px;height:32px;border-radius:50%;border:1px solid rgba(255,255,255,.25);background:transparent;color:#fff;font-size:15px;cursor:pointer;line-height:1">✕</button>' +
      '<img src="/logo128.png" alt="Uplyncio" width="52" height="52" style="display:block;margin:0 auto 10px">' +
      '<div style="font-size:23px;font-weight:800;color:#ffffff;line-height:1.25">Are you a Publisher or a Buyer?</div>' +
      '<p style="font-size:13.5px;color:#c7d6ee;line-height:1.6;margin:10px 0 22px">' +
      (mode === 'login'
        ? 'Choose your account type and we will open your login.'
        : 'Choose how you will use Uplyncio and we will open the right signup.') +
      '</p>' +
      '<div style="display:grid;grid-template-columns:1fr 1fr;gap:14px" class="upl-auth-grid">' +
      '<button type="button" data-role="publisher" style="' + card + ';border:2px solid #4f7cff">' +
      '<span style="display:block;font-size:34px;line-height:1">🌐</span>' +
      '<span style="display:block;font-size:17px;font-weight:800;color:#06121f;margin:10px 0 6px">I am a Publisher</span>' +
      '<span style="display:block;font-size:12.5px;color:#3d4c63;line-height:1.55">I have a website and want to earn from guest post orders</span></button>' +
      '<button type="button" data-role="buyer" style="' + card + ';border:2px solid #2ee6c8">' +
      '<span style="display:block;font-size:34px;line-height:1">🛒</span>' +
      '<span style="display:block;font-size:17px;font-weight:800;color:#06121f;margin:10px 0 6px">I am a Buyer</span>' +
      '<span style="display:block;font-size:12.5px;color:#3d4c63;line-height:1.55">I want to buy guest posts &amp; backlinks from publisher sites</span></button>' +
      '</div>' +
      '<style>@media(max-width:480px){#uplAuthChooser .upl-auth-grid{grid-template-columns:1fr!important}}</style>' +
      '</div>';
    document.body.appendChild(el);
    document.body.style.overflow = 'hidden';
    document.addEventListener('keydown', onKey);
    el.addEventListener('click', function (e) { if (e.target === el) closeChooser(); });
    el.querySelector('[data-close]').addEventListener('click', closeChooser);
    el.querySelectorAll('button[data-role]').forEach(function (b) {
      b.addEventListener('click', function () {
        var role = b.getAttribute('data-role');
        closeChooser();
        openRole(role, mode);
      });
    });
  }

  function modeFor(link) {
    var t = (link.textContent || '').replace(/\s+/g, ' ').trim().toLowerCase();
    if (t === 'sign in' || t === 'log in' || t === 'login') return 'login';
    if (t === 'get started' || t === 'sign up' || t === 'start free') return 'signup';
    return null;
  }

  // Header buttons only: uplh-* header (74 public pages) and the
  // homepage nav (#navRight). Body CTAs keep their own behaviour.
  document.addEventListener('click', function (e) {
    var link = e.target.closest ? e.target.closest('a,button') : null;
    if (!link) return;
    var inHeader = link.closest('.uplh-nav, .uplh-header, header, nav, #navRight');
    var isHeaderBtn = link.classList.contains('uplh-ghost') || link.classList.contains('uplh-accent') ||
      (inHeader && link.closest('#navRight'));
    if (!isHeaderBtn) return;
    var mode = modeFor(link);
    if (!mode) return;
    e.preventDefault();
    e.stopPropagation();
    var role = signedInRole();
    if (role) {
      window.location.href = role === 'publisher' ? '/publisher.html' : '/buyer.html';
      return;
    }
    showChooser(mode);
  }, true);

  window.UplyncioAuthChooser = { show: showChooser };
})();

// Service pages: make sure the latest order + custom strategy system (v2)
// is loaded even on pages that still reference the old version or none.
(function () {
  var SERVICE_PAGES = ['on-page-seo.html','off-page-seo.html','technical-seo.html','technical-seo-audit.html','local-seo.html','white-label-local-seo.html','local-seo-audit.html','local-seo-reporting.html','google-business-profile-optimization.html','local-citation-building.html','multi-location-local-seo.html','guest-posting.html','guest-posting-packages.html','high-authority-guest-posts.html','link-building.html','link-building-packages.html','high-da-links.html','niche-edits.html','white-label.html','content-writing-services.html','press-release.html','social-media.html','web-development.html','ai-agents.html','blogger-outreach-service.html','seo-backlink-service.html','link-insertions.html','guest-posting-marketplace.html'];
  var file = (location.pathname.split('/').pop() || '').toLowerCase();
  if (SERVICE_PAGES.indexOf(file) === -1) return;
  if (window.__uplyncioServiceOrderV2) return;
  if (document.querySelector('script[src*="service-order.js?v=2"]')) return;
  var s = document.createElement('script');
  s.src = '/service-order.js?v=2';
  s.defer = true;
  document.head.appendChild(s);
})();
