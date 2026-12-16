// Uplyncio Client — Auth goes direct to Supabase Auth (static hosting, no /api)
// The anon key is intentionally public (read-only, RLS protected)
// NEVER put service_role key here

const SUPABASE_URL = 'https://ridafwpazwqjhimecyyl.supabase.co';
const SUPABASE_ANON_KEY = 'sb_publishable_WU1giuRq6nM-GbGhZZGJxg_dnWSwYS3';

const SB_HEADERS = {
  'apikey': SUPABASE_ANON_KEY,
  'Authorization': `Bearer ${SUPABASE_ANON_KEY}`,
  'Content-Type': 'application/json'
};

// ── AUTH (direct Supabase Auth — no /api backend needed) ──
// NOTE: Turnstile is client-side presence check only; server-side
// verification needs a phase-2 backend.
function _sbUser(u, fallbackRole, fallbackName){
  var m=(u&&u.user_metadata)||{};
  return {id:u&&u.id, email:(u&&u.email||'').toLowerCase(),
    name:m.name||m.full_name||fallbackName||((u&&u.email||'').split('@')[0]),
    role:m.role||fallbackRole||'buyer',
    verified:!!(u&&u.email_confirmed_at), email_verified:!!(u&&u.email_confirmed_at)};
}
async function _sbAuth(path, body){
  var r=await fetch(SUPABASE_URL+'/auth/v1/'+path,{method:'POST',
    headers:{'apikey':SUPABASE_ANON_KEY,'Content-Type':'application/json'},
    body:JSON.stringify(body)});
  var d={}; try{d=await r.json();}catch(e){}
  return {ok:r.ok,status:r.status,data:d};
}
function _sbErr(d,fallback){
  var msg=(d&&(d.msg||d.message||d.error_description||d.error))||fallback;
  if(/already registered|already exists/i.test(msg)) return 'Email already registered. Please login instead.';
  if(/invalid login credentials/i.test(msg)) return 'Invalid email or password';
  if(/email not confirmed/i.test(msg)) return 'Please confirm your email first — check your inbox for the confirmation link, then login.';
  if(/signups not allowed|signup.*disabled/i.test(msg)) return 'Signups are currently disabled. Please contact support.';
  return msg;
}
function _sbMarkLogin(email){
  try{
    var now=Date.now();
    localStorage.setItem('uplyncio_last_login_at',String(now));
    localStorage.setItem('uplyncio_session_started_at',String(now));
    localStorage.removeItem('uplyncio_restricted');
    // Server-side activity record (activates once ACCOUNT_RECOVERY.sql is run)
    fetch(SUPABASE_URL+'/rest/v1/rpc/record_login_activity',{method:'POST',
      headers:{'apikey':SUPABASE_ANON_KEY,'Authorization':'Bearer '+(localStorage.getItem('uplyncio_access_token')||SUPABASE_ANON_KEY),'Content-Type':'application/json'},
      body:JSON.stringify({})}).catch(function(){});
  }catch(e){}
}
function _authRedirectUrl(){
  var path=(location.pathname||'/');
  if(!/\/(index\.html|buyer\.html|publisher\.html|admin\.html)?$/.test(path)) path='/';
  return 'https://uplyncio.com'+path;
}
const UplyncioAuth = {
  async signup(email, password, name, role) {
    var res=await _sbAuth('signup',{email:email,password:password,
      data:{name:name,full_name:name,role:role},
      options:{email_redirect_to:_authRedirectUrl()}});
    var d=res.data;
    if(!res.ok) return {success:false,error:_sbErr(d,'Failed to create account')};
    var user=d.user||d;
    if(user && Array.isArray(user.identities) && user.identities.length===0)
      return {success:false,error:'Email already registered. Please login instead.'};
    var u=_sbUser(user,role,name);
    if(d.access_token){
      localStorage.setItem('uplyncio_access_token',d.access_token);
      if(d.refresh_token) localStorage.setItem('uplyncio_refresh_token',d.refresh_token);
      return {success:true,user:u,session:true};
    }
    return {success:true,user:u,needsEmailConfirm:true};
  },
  async verify(email, code) {
    var res=await _sbAuth('verify',{type:'signup',email:email,token:code});
    var d=res.data;
    if(!res.ok) return {success:false,error:_sbErr(d,'Invalid code. Please try again.')};
    if(d.access_token) localStorage.setItem('uplyncio_access_token',d.access_token);
    return {success:true,user:_sbUser(d.user||d)};
  },
  async resend(email){
    var res=await _sbAuth('resend',{type:'signup',email:email,
      options:{email_redirect_to:_authRedirectUrl()}});
    return {success:res.ok,error:res.ok?null:_sbErr(res.data,'Could not resend')};
  },
  async recover(email){
    var res=await _sbAuth('recover?redirect_to='+encodeURIComponent(_authRedirectUrl()),{email:email});
    return {success:res.ok,error:res.ok?null:_sbErr(res.data,'Could not send reset code')};
  },
  async verifyRecovery(email, code){
    var res=await _sbAuth('verify',{type:'recovery',email:email,token:code});
    var d=res.data||{};
    if(!res.ok || !d.access_token){
      var msg=_sbErr(d,'Invalid code. Please try again.');
      if(/expired|invalid|otp|token/i.test(msg)) msg='Invalid or expired code. Please check the 6-digit code in your email, or resend a new code.';
      return {success:false,error:msg};
    }
    return {success:true,access_token:d.access_token,refresh_token:d.refresh_token||'',
      user:_sbUser(d.user||d)};
  },
  async updatePassword(accessToken, password){
    var r=await fetch(SUPABASE_URL+'/auth/v1/user',{method:'PUT',
      headers:{'apikey':SUPABASE_ANON_KEY,'Authorization':'Bearer '+accessToken,'Content-Type':'application/json'},
      body:JSON.stringify({password:password})});
    var d={}; try{d=await r.json();}catch(e){}
    if(!r.ok) return {success:false,error:_sbErr(d,'Could not update password. Please request a new code.')};
    return {success:true,user:_sbUser(d)};
  },
  async login(email, password) {
    var res=await _sbAuth('token?grant_type=password',{email:email,password:password});
    var d=res.data;
    if(!res.ok){
      var msg=_sbErr(d,'Invalid email or password');
      if(/confirm your email/i.test(msg)) return {success:false,needsEmailConfirm:true,error:msg};
      return {success:false,error:msg};
    }
    localStorage.setItem('uplyncio_access_token',d.access_token);
    if(d.refresh_token) localStorage.setItem('uplyncio_refresh_token',d.refresh_token);
    _sbMarkLogin(d.user && d.user.email);
    return {success:true,user:_sbUser(d.user)};
  },
  saveSession(user) {
    try{ if(!localStorage.getItem('uplyncio_last_login_at')) _sbMarkLogin(user && user.email); }catch(e){}
    const safe = {id:user.id,email:user.email,name:user.name,role:user.role,
      verified:user.verified,email_verified:user.email_verified,
      publisher_verified:user.publisher_verified,
      account_status:user.account_status||'active'};
    localStorage.setItem('uplyncio_user', JSON.stringify(safe));
    localStorage.setItem('uplyncio_loggedIn','1');
    localStorage.setItem('uplyncio_currentUid', user.id);
  },
  logout() {
    ['uplyncio_user','uplyncio_loggedIn','uplyncio_currentUid','uplyncio_access_token',
     'uplyncio_refresh_token','uplyncio_data_','uplyncio_settings','uplyncio_last_email'].forEach(k => {
      if (k.endsWith('_')) {
        Object.keys(localStorage).filter(x => x.startsWith(k)).forEach(x => localStorage.removeItem(x));
      } else { localStorage.removeItem(k); }
    });
  },
  getUser() {
    try { return JSON.parse(localStorage.getItem('uplyncio_user') || 'null'); }
    catch { return null; }
  },
  isLoggedIn() {
    if(!(localStorage.getItem('uplyncio_loggedIn') === '1' && !!this.getUser())) return false;
    // Inactivity rules: 15 days without login -> must log in again.
    // 30 days without login -> account temporarily restricted (reactivate via chatbot email code).
    try{
      var last=parseInt(localStorage.getItem('uplyncio_last_login_at')||'0',10);
      if(last){
        var days=(Date.now()-last)/86400000;
        if(days>=30){ localStorage.setItem('uplyncio_restricted','1'); this.logout(); return false; }
        if(days>=15){ this.logout(); return false; }
      }
    }catch(e){}
    return true;
  }
};

// ── DB (read-only queries with anon key — RLS protects data) ──
const UplyncioDB = {
  // Sites are public — anyone can browse
  async getSites(filters = {}) {
    let url = `${SUPABASE_URL}/rest/v1/publisher_sites?select=*&status=eq.live&order=created_at.desc`;
    if (filters.publisher_id) url += `&publisher_id=eq.${encodeURIComponent(filters.publisher_id)}`;
    if (filters.limit) url += `&limit=${parseInt(filters.limit)||50}`;
    const r = await fetch(url, { headers: SB_HEADERS });
    return r.json();
  },

  // Write operations go through API (server validates identity)
  async addSite(site) {
    const r = await fetch('/api/sites', {
      method: 'POST', headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(site)
    });
    return r.json();
  },

  async updateSite(id, updates) {
    const r = await fetch(`/api/sites?id=${encodeURIComponent(id)}`, {
      method: 'PATCH', headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(updates)
    });
    return r.json();
  },

  async deleteSite(id) {
    const r = await fetch(`/api/sites?id=${encodeURIComponent(id)}`, { method: 'DELETE' });
    return r.ok;
  },

  // Orders go through API for validation
  async getOrders(filters = {}) {
    const params = new URLSearchParams();
    if (filters.buyer_id) params.set('buyer_id', filters.buyer_id);
    if (filters.publisher_id) params.set('publisher_id', filters.publisher_id);
    const r = await fetch(`/api/orders?${params}`, { headers: { 'Content-Type': 'application/json' } });
    return r.json();
  },

  async createOrder(order) {
    const r = await fetch('/api/orders', {
      method: 'POST', headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(order)
    });
    return r.json();
  },

  // Notifications (read-only, anon key safe with RLS)
  async getNotifications(userId) {
    if (!userId) return [];
    const url = `${SUPABASE_URL}/rest/v1/notifications?user_id=eq.${encodeURIComponent(userId)}&order=created_at.desc&limit=50`;
    const r = await fetch(url, { headers: SB_HEADERS });
    return r.json();
  },

  async markNotifRead(id) {
    await fetch(`${SUPABASE_URL}/rest/v1/notifications?id=eq.${encodeURIComponent(id)}`, {
      method: 'PATCH',
      headers: { ...SB_HEADERS, 'Prefer': 'return=minimal' },
      body: JSON.stringify({ read: true })
    });
  }
};

// ── XSS Protection: HTML escape utility ──
function escapeHtml(str) {
  if (typeof str !== 'string') return '';
  return str
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}
window.escapeHtml = escapeHtml;

window.UplyncioAuth = UplyncioAuth;
window.UplyncioDB = UplyncioDB;

/* ---------- Password recovery link handler (type=recovery) ---------- */
(function(){
  var hash=(location.hash||'').replace(/^#/,'');
  var p=new URLSearchParams(hash);
  var q=new URLSearchParams(location.search||'');
  ['type','access_token','refresh_token','error','error_code','error_description'].forEach(function(k){ if(!p.get(k)&&q.get(k))p.set(k,q.get(k)); });
  var authType=(p.get('type')||'').toLowerCase();
  var isRecovery=(authType==='recovery'||authType==='invite');
  var isVerify=['signup','email','magiclink','email_change'].indexOf(authType)>=0;
  var token=p.get('access_token');
  var errDesc=p.get('error_description')||p.get('error');
  if(!isRecovery && !isVerify && !errDesc) return;
  // Capture then clean auth tokens/errors from the address bar.
  try{history.replaceState(null,'',location.pathname);}catch(e){}
  function show(){
    if(document.getElementById('uplyncioRecovery')) return;
    if(isVerify || (errDesc && !isRecovery)){
      var v=document.createElement('div');v.id='uplyncioRecovery';
      v.setAttribute('style','position:fixed;inset:0;z-index:99999;background:rgba(3,10,24,.92);display:flex;align-items:center;justify-content:center;padding:20px;font-family:Segoe UI,system-ui,sans-serif');
      var good=!!token&&!errDesc;
      v.innerHTML='<div style="width:100%;max-width:420px;background:linear-gradient(160deg,#0d2142,#0a1a33);border:1px solid rgba(45,212,191,.25);border-radius:22px;padding:36px 32px;text-align:center;color:#e8f1fb;box-shadow:0 30px 80px rgba(0,0,0,.55)">'
        +'<div style="font-size:30px;font-weight:800">Up<span style="color:#14e0c8">lyncio</span></div>'
        +'<div style="font-size:44px;margin:18px 0 6px">'+(good?'✅':'⚠️')+'</div>'
        +'<h2 style="margin:0 0 10px;font-size:22px">'+(good?'Email verified!':'Verification link expired')+'</h2>'
        +'<p style="color:#a8bde0;font-size:14px;line-height:1.6;margin:0 0 22px">'+(good?'Your email is verified. Continue to your Uplyncio dashboard.':'This link is invalid, expired or already used. Please request a fresh code/link and use the newest email only.')+'</p>'
        +'<button id="verifyContinueBtn" style="width:100%;padding:14px;border:none;border-radius:12px;background:linear-gradient(135deg,#14e0c8,#0ea5e9);color:#04222b;font-size:15px;font-weight:800;cursor:pointer">'+(good?'Continue →':'Request a new code')+'</button></div>';
      document.body.appendChild(v);
      document.getElementById('verifyContinueBtn').onclick=async function(){
        if(!good){v.remove();if(typeof openForgotModal==='function')openForgotModal();else location.href='https://uplyncio.com/';return;}
        try{
          localStorage.setItem('uplyncio_access_token',token);
          if(p.get('refresh_token'))localStorage.setItem('uplyncio_refresh_token',p.get('refresh_token'));
          var r=await fetch(SUPABASE_URL+'/auth/v1/user',{headers:{'apikey':SUPABASE_ANON_KEY,'Authorization':'Bearer '+token}});
          var user=await r.json();var role=(user.user_metadata&&user.user_metadata.role)||(/publisher/.test(location.pathname)?'publisher':'buyer');
          if(typeof _sbUser==='function')UplyncioAuth.saveSession(_sbUser(user,role));
          location.href=role==='publisher'?'https://uplyncio.com/publisher.html':'https://uplyncio.com/buyer.html';
        }catch(e){location.href='https://uplyncio.com/';}
      };
      return;
    }
    var wrap=document.createElement('div');
    wrap.id='uplyncioRecovery';
    wrap.setAttribute('style','position:fixed;inset:0;z-index:99999;background:radial-gradient(900px 500px at 85% -10%,rgba(20,224,200,.16),transparent 60%),#050d1d;display:flex;align-items:center;justify-content:center;padding:20px;font-family:Segoe UI,system-ui,-apple-system,Helvetica,Arial,sans-serif');
    var inp='width:100%;padding:13px 15px;background:rgba(255,255,255,.05);border:1.5px solid rgba(255,255,255,.14);border-radius:12px;color:#e8f1fb;font-size:15px;outline:none;box-sizing:border-box;margin-top:7px';
    var lbl='display:block;font-size:12px;font-weight:700;color:#8fa8c4;letter-spacing:1px;text-transform:uppercase;margin-top:16px';
    wrap.innerHTML='<div style="width:100%;max-width:420px;background:linear-gradient(160deg,#0d2142,#0a1a33);border:1px solid rgba(45,212,191,.2);border-radius:22px;padding:36px 32px;box-shadow:0 30px 80px rgba(0,0,0,.55);color:#e8f1fb">'
      +'<div style="text-align:center;font-size:30px;font-weight:800">Up<span style="color:#14e0c8">lyncio</span></div>'
      +'<div style="text-align:center;color:#8fa8c4;font-size:12px;letter-spacing:2.5px;text-transform:uppercase;margin:6px 0 8px">Set new password</div>'
      +'<p style="text-align:center;color:#8fa8c4;font-size:14px;margin:0">Choose a new password for your account.</p>'
      +'<label style="'+lbl+'">New password</label><input id="recPass1" type="password" placeholder="Min 8 chars, uppercase, number, special" autocomplete="new-password" style="'+inp+'">'
      +'<label style="'+lbl+'">Confirm password</label><input id="recPass2" type="password" placeholder="Repeat new password" autocomplete="new-password" style="'+inp+'">'
      +'<div id="recErr" style="display:none;margin-top:14px;background:rgba(251,113,133,.12);border:1px solid rgba(251,113,133,.4);color:#fda4af;padding:11px 14px;border-radius:10px;font-size:13px"></div>'
      +'<div id="recOk" style="display:none;margin-top:14px;background:rgba(52,211,153,.12);border:1px solid rgba(52,211,153,.4);color:#6ee7b7;padding:11px 14px;border-radius:10px;font-size:13px"></div>'
      +'<button id="recBtn" style="width:100%;margin-top:24px;padding:14px;border:none;border-radius:12px;background:linear-gradient(135deg,#14e0c8,#0ea5e9);color:#04222b;font-size:15px;font-weight:800;cursor:pointer">🔐 Set password &amp; login</button>'
      +'</div>';
    document.body.appendChild(wrap);
    var err=document.getElementById('recErr'),ok=document.getElementById('recOk'),btn=document.getElementById('recBtn');
    function fail(m){err.textContent='⚠️ '+m;err.style.display='block';btn.disabled=false;btn.textContent='🔐 Set password & login';}
    if(!token){fail(errDesc?decodeURIComponent(errDesc.replace(/\+/g,' ')):'This reset link is invalid or expired. Please request a new one.');btn.disabled=true;return;}
    btn.onclick=async function(){
      var a=document.getElementById('recPass1').value,b=document.getElementById('recPass2').value;
      err.style.display='none';
      if(a.length<8||!/[A-Z]/.test(a)||!/[a-z]/.test(a)||!/[0-9]/.test(a)||!/[^A-Za-z0-9]/.test(a))return fail('Password must be 8+ characters with uppercase, lowercase, number and special character.');
      if(a!==b)return fail('Passwords do not match.');
      btn.disabled=true;btn.textContent='Saving…';
      try{
        var SBURL=(typeof SUPABASE_URL!=='undefined')?SUPABASE_URL:SB;
        var SBKEY=(typeof SUPABASE_ANON_KEY!=='undefined')?SUPABASE_ANON_KEY:KEY;
        var r=await fetch(SBURL+'/auth/v1/user',{method:'PUT',headers:{'apikey':SBKEY,'Authorization':'Bearer '+token,'Content-Type':'application/json'},body:JSON.stringify({password:a})});
        var j={};try{j=await r.json()}catch(e){}
        if(!r.ok)throw new Error(j.msg||j.message||j.error_description||'Could not set password — link may have expired.');
        var user=j;
        if(!user.email){
          var r2=await fetch(SBURL+'/auth/v1/user',{headers:{'apikey':SBKEY,'Authorization':'Bearer '+token}});
          try{user=await r2.json()}catch(e){}
        }
        var email=(user.email||'').toLowerCase();
        history.replaceState(null,'',location.pathname+location.search);
        if(typeof ADMINS!=='undefined' && typeof enterApp==='function'){
          if(ADMINS.indexOf(email)<0)return fail('Password set, but this email is not an Uplyncio admin.');
          session={access_token:token,refresh_token:p.get('refresh_token')||'',email:email};
          localStorage.setItem('uplyncio_admin_session',JSON.stringify(session));
          wrap.remove();enterApp();return;
        }
        localStorage.setItem('uplyncio_access_token',token);
        if(p.get('refresh_token'))localStorage.setItem('uplyncio_refresh_token',p.get('refresh_token'));
        var role=/publisher/.test(location.pathname)?'publisher':'buyer';
        if(typeof UplyncioAuth!=='undefined'&&typeof _sbUser==='function'){UplyncioAuth.saveSession(_sbUser(user,role));}
        if(typeof _sbMarkLogin==='function')_sbMarkLogin(email);
        ok.textContent='✅ Password updated — logging you in…';ok.style.display='block';
        setTimeout(function(){location.reload()},900);
      }catch(e){fail(e.message)}
    };
    document.getElementById('recPass2').addEventListener('keydown',function(e){if(e.key==='Enter')btn.click()});
  }
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',show);else show();
})();
