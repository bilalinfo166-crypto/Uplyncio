// Uplyncio first-login role chooser.
// Asks "Are you a Buyer or a Publisher?" once, only when no role is set
// (Supabase user_metadata.role, an explicit Buyer/Publisher login choice,
// or a previously confirmed local role). Choice is saved locally and to
// Supabase user_metadata where a session token is available.
(function () {
  'use strict';
  var SUPABASE_URL = 'https://ridafwpazwqjhimecyyl.supabase.co';
  var ANON = 'sb_publishable_WU1giuRq6nM-GbGhZZGJxg_dnWSwYS3';
  function valid(r) { return r === 'buyer' || r === 'publisher' ? r : null; }
  function key(uid) { return 'uplyncio_role_confirmed_' + uid; }
  function confirmed(uid) {
    if (!uid) return null;
    try { return valid(localStorage.getItem(key(uid))); } catch (e) { return null; }
  }
  function save(role, user, token) {
    role = valid(role) || 'buyer';
    user = user || {};
    var uid = user.id || user.uid;
    try {
      if (uid) localStorage.setItem(key(uid), role);
      localStorage.setItem('uplyncio_oauth_role', role);
      var cur = JSON.parse(localStorage.getItem('uplyncio_user') || 'null');
      if (cur && (!uid || cur.uid === uid || cur.id === uid)) {
        cur.role = role; cur.role_confirmed = true;
        localStorage.setItem('uplyncio_user', JSON.stringify(cur));
        if (uid) localStorage.setItem('uplyncio_data_' + uid, JSON.stringify(cur));
      }
    } catch (e) {}
    token = token || null;
    try { token = token || localStorage.getItem('uplyncio_access_token'); } catch (e) {}
    if (token) {
      // Persist to Supabase user_metadata so the choice follows the account
      // across devices/browsers. Fire-and-forget; local save already done.
      fetch(SUPABASE_URL + '/auth/v1/user', {
        method: 'PUT',
        headers: { 'apikey': ANON, 'Authorization': 'Bearer ' + token, 'Content-Type': 'application/json' },
        body: JSON.stringify({ data: { role: role } })
      }).catch(function () {});
    }
    return role;
  }
  function show(user, token) {
    return new Promise(function (resolve) {
      var old = document.getElementById('uplRoleChooser'); if (old) old.remove();
      var name = (user && user.name) ? String(user.name).split(' ')[0] : '';
      var el = document.createElement('div');
      el.id = 'uplRoleChooser';
      el.setAttribute('role', 'dialog'); el.setAttribute('aria-modal', 'true');
      el.style.cssText = 'position:fixed;inset:0;background:rgba(4,10,24,.82);z-index:2147483000;display:flex;align-items:center;justify-content:center;padding:16px;backdrop-filter:blur(6px);font-family:Plus Jakarta Sans,Manrope,Arial,sans-serif';
      el.innerHTML =
        '<div style="background:#0b1220;border:2px solid rgba(46,230,200,.55);border-radius:24px;width:560px;max-width:96vw;padding:30px 28px;box-shadow:0 30px 90px rgba(0,0,0,.55);text-align:center">' +
        '<img src="/logo128.png" alt="Uplyncio" width="52" height="52" style="display:block;margin:0 auto 10px">' +
        '<div style="font-size:23px;font-weight:800;color:#ffffff;line-height:1.25">Are you a Buyer or a Publisher?</div>' +
        '<p style="font-size:13.5px;color:#c7d6ee;line-height:1.6;margin:10px 0 22px">' +
        (name ? 'Welcome, ' + name.replace(/[<>&"]/g, '') + '! ' : 'Welcome to Uplyncio! ') +
        'Choose how you will use Uplyncio. We will open the right dashboard for you.</p>' +
        '<div style="display:grid;grid-template-columns:1fr 1fr;gap:14px" class="upl-role-grid">' +
        '<button type="button" data-role="buyer" style="background:#ffffff;border:2px solid #2ee6c8;border-radius:18px;padding:22px 14px;cursor:pointer;font-family:inherit;text-align:center">' +
        '<span style="display:block;font-size:34px;line-height:1">🛒</span>' +
        '<span style="display:block;font-size:17px;font-weight:800;color:#06121f;margin:10px 0 6px">I am a Buyer</span>' +
        '<span style="display:block;font-size:12.5px;color:#3d4c63;line-height:1.55">Buy guest posts &amp; backlinks from publisher sites</span></button>' +
        '<button type="button" data-role="publisher" style="background:#ffffff;border:2px solid #4f7cff;border-radius:18px;padding:22px 14px;cursor:pointer;font-family:inherit;text-align:center">' +
        '<span style="display:block;font-size:34px;line-height:1">🌐</span>' +
        '<span style="display:block;font-size:17px;font-weight:800;color:#06121f;margin:10px 0 6px">I am a Publisher</span>' +
        '<span style="display:block;font-size:12.5px;color:#3d4c63;line-height:1.55">List my sites &amp; earn from guest post orders</span></button>' +
        '</div>' +
        '<p style="font-size:11.5px;color:#8fa6c4;margin:18px 0 0">You only choose once. Need the other account later? Use Switch in your dashboard menu.</p>' +
        '</div>' +
        '<style>@media(max-width:480px){#uplRoleChooser .upl-role-grid{grid-template-columns:1fr!important}}</style>';
      document.body.appendChild(el);
      document.body.style.overflow = 'hidden';
      el.querySelectorAll('button[data-role]').forEach(function (b) {
        b.addEventListener('click', function () {
          var role = save(b.getAttribute('data-role'), user, token);
          el.remove(); document.body.style.overflow = '';
          resolve(role);
        });
      });
    });
  }
  // opts: {user:{id,email,name}, metadataRole, explicitRole, token}
  // explicitRole = user already picked Buyer/Publisher (role modal/button),
  // so no need to ask again. Returns Promise<role>.
  function ensure(opts) {
    opts = opts || {};
    var user = opts.user || {};
    var uid = user.id || user.uid;
    var known = valid(opts.metadataRole) || confirmed(uid) || valid(opts.explicitRole);
    if (known) return Promise.resolve(save(known, user, opts.token));
    return show(user, opts.token);
  }
  window.UplyncioRole = { ensure: ensure, save: save, confirmed: confirmed, show: show };

  // Dashboard guard: a signed-in user whose role was never confirmed
  // (e.g. first Google One Tap login defaulted them) is asked once here.
  function guard() {
    if (!/\/(buyer|publisher)(\.html)?$/i.test(location.pathname)) return;
    var u = null;
    try {
      if (localStorage.getItem('uplyncio_loggedIn') !== '1') return;
      u = JSON.parse(localStorage.getItem('uplyncio_user') || 'null');
    } catch (e) { return; }
    if (!u || !u.email || u.email === 'info@uplyncio.com') return;
    var uid = u.uid || u.id;
    if (confirmed(uid) || u.role_confirmed) { if (uid && u.role) save(u.role, u); return; }
    ensure({ user: u }).then(function (role) {
      var go = function () {
        var want = role === 'publisher' ? '/publisher.html' : '/buyer.html';
        if (location.pathname !== want) location.replace(want);
      };
      if (window.UplyncioEmail && UplyncioEmail.welcomeOnce) {
        Promise.race([
          UplyncioEmail.welcomeOnce({ id: uid, email: u.email, name: u.name, role: role, created_at: u.created_at }),
          new Promise(function (r) { setTimeout(r, 1500); })
        ]).then(go, go);
      } else go();
    });
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', guard);
  else guard();
})();
