/* Uplyncio Cart/Saved safai (18 Dec 2026, Bilal):
   Cart/Saved browser localStorage mein rehte hain. Jo site platform se
   delete ho jaye ya Live na rahe, wo yahan bhi nahi rehni chahiye.
   Page load par har Cart/Saved site ko asal Live sites (static snapshot +
   Supabase database) se validate karo; jo Live list mein nahi, use
   Cart/Saved aur us ki per-site keys se remove karke counts foran
   update karo. Dono sources fail ho jayen to kuch remove nahi hota
   (ghalti se asal site na ude). */
(function () {
  'use strict';
  var SB_URL = 'https://ridafwpazwqjhimecyyl.supabase.co';
  var SB_KEY = 'sb_publishable_WU1giuRq6nM-GbGhZZGJxg_dnWSwYS3';
  var CART_KEY = 'uplyncio_cart_items';
  var SAVED_KEY = 'uplyncio_saved_sites';

  function norm(u) {
    return String(u || '').trim().toLowerCase()
      .replace(/^https?:\/\//, '')
      .replace(/^www\./, '')
      .replace(/\/.*$/, '')
      .replace(/\.$/, '');
  }
  function readArr(k) {
    try {
      var v = JSON.parse(localStorage.getItem(k) || '[]');
      return Array.isArray(v) ? v : [];
    } catch (e) { return []; }
  }
  function fetchTimeout(url, opts, ms) {
    opts = opts || {};
    if (typeof AbortController !== 'undefined') {
      var c = new AbortController();
      opts.signal = c.signal;
      var t = setTimeout(function () { try { c.abort(); } catch (e) {} }, ms || 10000);
      return fetch(url, opts).then(function (r) { clearTimeout(t); return r; })
        .catch(function (e) { clearTimeout(t); throw e; });
    }
    return fetch(url, opts);
  }

  function snapshotUrls() {
    return fetchTimeout('buyer-sites.json?v=20261218li', { cache: 'force-cache' }, 10000)
      .then(function (r) { return r.ok ? r.json() : null; })
      .then(function (rows) {
        if (!Array.isArray(rows)) return null;
        var set = {};
        rows.forEach(function (s) { var d = norm(s && s.url); if (d) set[d] = true; });
        return set;
      })
      .catch(function () { return null; });
  }

  function dbUrls() {
    var set = {};
    var PAGE = 1000;
    function page(offset) {
      var url = SB_URL + '/rest/v1/publisher_sites?select=url' +
        '&status=in.(Live,live,Approved,approved,Active,active)' +
        '&order=url.asc&limit=' + PAGE + '&offset=' + offset;
      return fetchTimeout(url, {
        headers: { 'apikey': SB_KEY, 'Authorization': 'Bearer ' + SB_KEY }
      }, 10000).then(function (r) {
        if (!r.ok) throw new Error('HTTP ' + r.status);
        return r.json();
      }).then(function (rows) {
        if (!Array.isArray(rows)) throw new Error('bad rows');
        rows.forEach(function (s) { var d = norm(s && s.url); if (d) set[d] = true; });
        if (rows.length === PAGE && offset < PAGE * 40) return page(offset + PAGE);
        return set;
      });
    }
    return page(0).catch(function () { return null; });
  }

  function refreshUi() {
    try { if (typeof window.updateCartSavedCounts === 'function') window.updateCartSavedCounts(); } catch (e) {}
    try { if (typeof window.updateCartNav === 'function') window.updateCartNav(); } catch (e) {}
    /* Cart page par list bhi dobara render karo taake delete hui site
       screen par na rahe. Buyer page par ye functions nahi hote. */
    try {
      var vc = document.getElementById('viewCart');
      if (vc && vc.style.display !== 'none' && typeof window.renderCart === 'function') window.renderCart();
    } catch (e) {}
    try {
      var vs = document.getElementById('viewSaved');
      if (vs && vs.style.display !== 'none' && typeof window.renderSaved === 'function') window.renderSaved();
    } catch (e) {}
    /* Buyer page par site cards ke Add to Cart / heart button bhi theek karo. */
    try { if (typeof window.applyFilters === 'function' && document.getElementById('sitesGrid')) window.applyFilters(); } catch (e) {}
  }

  function prune(live) {
    var changed = false;
    [CART_KEY, SAVED_KEY].forEach(function (k) {
      var items = readArr(k);
      var kept = items.filter(function (it) { return it && live[norm(it.url)]; });
      if (kept.length !== items.length) {
        try { localStorage.setItem(k, JSON.stringify(kept)); } catch (e) {}
        changed = true;
      }
    });
    /* Per-site keys (cart_<url>, cart_li_<url>, saved_<url>) bhi saaf karo,
       warna delete hui site par "Added"/heart laga reh jata hai. */
    try {
      var dead = [];
      for (var i = 0; i < localStorage.length; i++) {
        var key = localStorage.key(i);
        if (!key) continue;
        var m = key.match(/^(?:cart_li_|cart_|saved_)(.+)$/);
        if (m && key !== 'cartTab' && !live[norm(m[1])]) dead.push(key);
      }
      dead.forEach(function (key) { localStorage.removeItem(key); changed = true; });
    } catch (e) {}
    if (changed) refreshUi();
    return changed;
  }

  window.__uplPruneCartSaved = function () {
    var cart = readArr(CART_KEY);
    var saved = readArr(SAVED_KEY);
    if (!cart.length && !saved.length) return Promise.resolve(false);
    /* Perf: pehle cached snapshot; database ki saari URLs sirf tab
       mango jab snapshot fail/khaali ho — load par do bhari download nahi. */
    return snapshotUrls().then(function (snap) {
      if (snap && Object.keys(snap).length) return [snap, null];
      return dbUrls().then(function (db) { return [snap, db]; });
    }).then(function (res) {
      var snap = res[0], db = res[1];
      if (!snap && !db) return false; /* dono fail: kuch mat hatao */
      var live = {};
      [snap, db].forEach(function (set) {
        if (set) Object.keys(set).forEach(function (d) { live[d] = true; });
      });
      /* Snapshot khaali + database fail = shakki haalat, prune mat karo. */
      if (!db && snap && Object.keys(snap).length === 0) return false;
      return prune(live);
    }).catch(function () { return false; });
  };

  /* Perf: prune load ke baad idle mein, pehle paint/sites se compete nahi. */
  function startPrune() {
    if (window.requestIdleCallback) requestIdleCallback(function () { window.__uplPruneCartSaved(); }, { timeout: 8000 });
    else setTimeout(function () { window.__uplPruneCartSaved(); }, 6000);
  }
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', startPrune);
  } else {
    startPrune();
  }
})();

/* Bilal 20Dec: menu section switch instant — Loading overlay kabhi nahi.
   Cart/Saved se My Orders / Order Content / Campaigns par click ho to
   seedha buyer section khule. Purani cached cart.html mein overlay wala
   uplCartGo ho tab bhi ye override use rok deta hai. Buyer page aur us
   ki app file idle mein prefetch, taake click par page foran aye. */
(function () {
  'use strict';
  function prefetch(href, as) {
    try {
      if (document.querySelector('link[rel="prefetch"][href="' + href + '"]')) return;
      var l = document.createElement('link');
      l.rel = 'prefetch'; l.href = href; if (as) l.as = as;
      document.head.appendChild(l);
    } catch (e) {}
  }
  function warmBuyer() {
    prefetch('buyer.html');
    prefetch('/buyer-app.js?v=20261220-campaigntabs1', 'script');
    prefetch('/buyer-app.css?v=20261220-campaigntabs1', 'style');
  }
  if (/cart(\.html)?\/?$/.test(location.pathname)) {
    window.uplCartGo = function (page) {
      try { sessionStorage.setItem('buyer_page_state', JSON.stringify({ page: page, data: {}, ts: Date.now() })); } catch (e) {}
      var hash = { orders: 'orders', content: 'content', campaigns: 'campaigns', settings: 'settings', addFunds: 'add-funds', balance: 'balance' }[page] || '';
      var o = document.getElementById('uplNavOverlay');
      if (o) o.remove();
      location.href = 'buyer.html' + (hash ? ('#' + hash) : '');
    };
    if (window.requestIdleCallback) requestIdleCallback(warmBuyer, { timeout: 3000 });
    else setTimeout(warmBuyer, 1200);
  } else if (/buyer(\.html)?\/?$/.test(location.pathname)) {
    /* Saved/Cart buyer se full page hai — pehle se prefetch, click foran. */
    if (window.requestIdleCallback) requestIdleCallback(function () { prefetch('cart.html'); }, { timeout: 3000 });
    else setTimeout(function () { prefetch('cart.html'); }, 1200);
  }
})();
