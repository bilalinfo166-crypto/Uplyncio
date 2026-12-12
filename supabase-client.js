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
const UplyncioAuth = {
  async signup(email, password, name, role) {
    var res=await _sbAuth('signup',{email:email,password:password,
      data:{name:name,full_name:name,role:role}});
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
    var res=await _sbAuth('resend',{type:'signup',email:email});
    return {success:res.ok,error:res.ok?null:_sbErr(res.data,'Could not resend')};
  },
  async recover(email){
    var res=await _sbAuth('recover',{email:email});
    return {success:res.ok,error:res.ok?null:_sbErr(res.data,'Could not send reset email')};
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
