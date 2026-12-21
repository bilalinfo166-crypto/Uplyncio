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
async function _sbAuth(path, body, timeoutMs){
  var ctl=window.AbortController?new AbortController():null;
  var timer=ctl?setTimeout(function(){ctl.abort()},timeoutMs||20000):null;
  try{
    var r=await fetch(SUPABASE_URL+'/auth/v1/'+path,{method:'POST',
      headers:{'apikey':SUPABASE_ANON_KEY,'Content-Type':'application/json'},
      body:JSON.stringify(body),signal:ctl?ctl.signal:undefined});
    if(timer)clearTimeout(timer);
    var d={}; try{d=await r.json();}catch(e){}
    if(r.status===504||r.status===502||r.status===503) d={message:'Server is overloaded and the code was not sent. Please resend after 1 minute.'};
    return {ok:r.ok,status:r.status,data:d};
  }catch(e){
    if(timer)clearTimeout(timer);
    if(e&&e.name==='AbortError') return {ok:false,status:0,timeout:true,data:{message:'Server is overloaded and the code was not sent. Please resend after 1 minute.'}};
    return {ok:false,status:0,data:{message:'Connection error. Please check your internet and try again.'}};
  }
}
function _sbErr(d,fallback){
  var msg=(d&&(d.msg||d.message||d.error_description||d.error))||fallback;
  if(/already registered|already exists/i.test(msg)) return 'Email already registered. Please login instead.';
  if(/invalid login credentials/i.test(msg)) return 'Invalid email or password';
  if(/email not confirmed/i.test(msg)) return 'Please confirm your email first — check your inbox for the confirmation link, then login.';
  if(/signups not allowed|signup.*disabled/i.test(msg)) return 'Signups are currently disabled. Please contact support.';
  var rl=msg.match(/only request this after (\d+) seconds/i);
  if(rl) return 'A code was just sent to your email. Please check your inbox and spam folder and enter that code, or request a new code in '+rl[1]+' seconds.';
  if(/rate limit|too many requests/i.test(msg)) return 'A code was just sent to your email. Please check your inbox and spam folder and enter that code, or wait a minute and try again.';
  return msg;
}
function _sbCountryName(code){
  try{return new Intl.DisplayNames(['en'],{type:'region'}).of(code)||code}catch(e){return code}
}
async function _sbDetectLoginCountry(){
  // IP + country for the user's own Profile activity login history (Bilal, 18 Dec 2026).
  try{
    var ctl=window.AbortController?new AbortController():null;
    var timer=ctl?setTimeout(function(){ctl.abort()},3500):null;
    var r=await fetch('https://ipapi.co/json/',ctl?{signal:ctl.signal}:{});
    if(timer)clearTimeout(timer);
    var d=await r.json();
    if(d&&d.country_code)return {code:String(d.country_code).toUpperCase(),name:d.country_name||_sbCountryName(d.country_code),ip:d.ip||'',source:'ipapi'};
  }catch(e){}
  try{
    var t=await (await fetch('https://www.cloudflare.com/cdn-cgi/trace')).text();
    var m=t.match(/^loc=([A-Z]{2})$/m);
    var ipm=t.match(/^ip=(.+)$/m);
    if(m)return {code:m[1],name:_sbCountryName(m[1]),ip:ipm?ipm[1].trim():'',source:'cloudflare'};
  }catch(e){}
  return null;
}
function _sbDeviceLabel(){
  try{
    var ua=navigator.userAgent||'';
    var os=/Windows/i.test(ua)?'Windows':/Android/i.test(ua)?'Android':/(iPhone|iPad|iOS)/i.test(ua)?'iPhone/iPad':/Mac OS/i.test(ua)?'Mac':/Linux/i.test(ua)?'Linux':'Device';
    var br=/Edg\//i.test(ua)?'Edge':/OPR\//i.test(ua)?'Opera':/Chrome\//i.test(ua)?'Chrome':/Firefox\//i.test(ua)?'Firefox':/Safari\//i.test(ua)?'Safari':'Browser';
    return br+' on '+os;
  }catch(e){return ''}
}
async function _sbTrackLoginCountry(email,role){
  try{
    role=(role==='publisher')?'publisher':'buyer';
    var c=await _sbDetectLoginCountry(); if(!c)return null;
    var rec={code:c.code,name:c.name,ip:c.ip||'',device:_sbDeviceLabel(),role:role,email:String(email||'').toLowerCase(),at:new Date().toISOString(),source:c.source};
    try{
      var hist=JSON.parse(localStorage.getItem('uplyncio_login_history')||'[]');
      if(!Array.isArray(hist))hist=[];
      var lastH=hist[0];
      if(!(lastH&&lastH.ip===rec.ip&&lastH.code===rec.code&&(Date.now()-new Date(lastH.at).getTime())<10*60*1000)){
        hist.unshift(rec);localStorage.setItem('uplyncio_login_history',JSON.stringify(hist.slice(0,20)));
      }
    }catch(e){}
    localStorage.setItem('uplyncio_login_country',JSON.stringify(rec));
    localStorage.setItem('uplyncio_login_country_'+role,JSON.stringify(rec));
    try{
      var u=JSON.parse(localStorage.getItem('uplyncio_user')||'null');
      if(u){u.login_country=c.name;u.login_country_code=c.code;u.country=c.name;localStorage.setItem('uplyncio_user',JSON.stringify(u));}
      var st=JSON.parse(localStorage.getItem('uplyncio_settings')||'{}');
      if(!st.settCountry){st.settCountry=c.name;localStorage.setItem('uplyncio_settings',JSON.stringify(st));}
    }catch(e){}
    var token=localStorage.getItem('uplyncio_access_token')||'';
    if(token){
      // Persist on the Supabase account itself (buyer + publisher), no SQL needed.
      fetch(SUPABASE_URL+'/auth/v1/user',{method:'PUT',
        headers:{'apikey':SUPABASE_ANON_KEY,'Authorization':'Bearer '+token,'Content-Type':'application/json'},
        body:JSON.stringify({data:{login_country:c.name,login_country_code:c.code,login_role:role,last_login_country_at:rec.at}})}).catch(function(){});
      // History table/RPC: IP+device after LOGIN_IP_ACTIVITY.sql; falls back to country-only RPC until then.
      var rpcH={'apikey':SUPABASE_ANON_KEY,'Authorization':'Bearer '+token,'Content-Type':'application/json'};
      fetch(SUPABASE_URL+'/rest/v1/rpc/record_login_country',{method:'POST',headers:rpcH,
        body:JSON.stringify({p_country_code:c.code,p_country_name:c.name,p_role:role,p_ip:rec.ip,p_device:rec.device})})
        .then(function(r){if(!r.ok)return fetch(SUPABASE_URL+'/rest/v1/rpc/record_login_country',{method:'POST',headers:rpcH,
          body:JSON.stringify({p_country_code:c.code,p_country_name:c.name,p_role:role})});})
        .catch(function(){});
    }
    return rec;
  }catch(e){return null}
}
window.UplyncioTrackLoginCountry=_sbTrackLoginCountry;
function _sbMarkLogin(email,role){
  try{
    var now=Date.now();
    localStorage.setItem('uplyncio_last_login_at',String(now));
    localStorage.setItem('uplyncio_session_started_at',String(now));
    localStorage.removeItem('uplyncio_restricted');
    fetch(SUPABASE_URL+'/rest/v1/rpc/record_login_activity',{method:'POST',
      headers:{'apikey':SUPABASE_ANON_KEY,'Authorization':'Bearer '+(localStorage.getItem('uplyncio_access_token')||SUPABASE_ANON_KEY),'Content-Type':'application/json'},
      body:JSON.stringify({})}).catch(function(){});
    _sbTrackLoginCountry(email,role);
  }catch(e){}
}
function _authRedirectUrl(){
  var path=(location.pathname||'/');
  if(!/\/(index\.html|buyer\.html|publisher\.html|admin\.html)?$/.test(path)) path='/';
  return 'https://uplyncio.com'+path;
}

// ── Top-level account security (21 Dec 2026) ──
// Passwords are NEVER stored by Uplyncio: Supabase Auth keeps only a
// one-way hash. Nobody (including admin) can see or recover the original;
// a forgotten password is replaced only after email-code verification.
var _UPL_COMMON_PW=['password','password123','12345678','123456789','qwerty123','uplyncio','letmein123','admin123','welcome123','pakistan123'];
function _uplPasswordError(password,email,name){
  var pw=String(password||'');
  if(pw.length<10)return 'Password must be at least 10 characters long.';
  if(pw.length>128)return 'Password is too long. Please use 128 characters or less.';
  if(!/[A-Z]/.test(pw))return 'Add at least one uppercase letter (A-Z) to your password.';
  if(!/[a-z]/.test(pw))return 'Add at least one lowercase letter (a-z) to your password.';
  if(!/[0-9]/.test(pw))return 'Add at least one number (0-9) to your password.';
  if(!/[^A-Za-z0-9]/.test(pw))return 'Add at least one special character (like @ # $ !) to your password.';
  var low=pw.toLowerCase();
  if(_UPL_COMMON_PW.indexOf(low)>=0)return 'This password is too common. Please choose a stronger, unique password.';
  var local=String(email||'').split('@')[0].toLowerCase();
  if(local&&local.length>=4&&low.indexOf(local)>=0)return 'Password must not contain your email name.';
  var nm=String(name||'').toLowerCase().replace(/[^a-z]/g,'');
  if(nm&&nm.length>=5&&low.replace(/[^a-z]/g,'').indexOf(nm)>=0)return 'Password must not contain your name.';
  if(/(.)\1\1\1/.test(pw))return 'Password must not repeat the same character 4 times.';
  return null;
}
window.UplyncioPasswordError=_uplPasswordError;
// Gentle anti-brute-force cooldown: never a permanent lock (user kabhi
// atke na) — 5 wrong tries = 60s wait, phir har galti par +60s (max 5 min),
// sahi login/code par counter saaf. Asli rate-limit Supabase server par hai.
function _uplGuardKey(kind,email){
  var h=0,str=kind+':'+String(email||'').toLowerCase().trim();
  for(var i=0;i<str.length;i++){h=((h<<5)-h+str.charCodeAt(i))|0;}
  return 'upl_guard_'+kind+'_'+(h>>>0).toString(36);
}
function _uplGuardWait(kind,email){
  try{
    var g=JSON.parse(localStorage.getItem(_uplGuardKey(kind,email))||'null');
    if(g&&g.until>Date.now())return Math.ceil((g.until-Date.now())/1000);
  }catch(e){}
  return 0;
}
function _uplGuardFail(kind,email){
  try{
    var k=_uplGuardKey(kind,email),g=JSON.parse(localStorage.getItem(k)||'null')||{n:0,until:0};
    g.n=(g.n||0)+1;
    if(g.n>=5)g.until=Date.now()+Math.min(300,(g.n-4)*60)*1000;
    localStorage.setItem(k,JSON.stringify(g));
    return _uplGuardWait(kind,email);
  }catch(e){return 0;}
}
function _uplGuardClear(kind,email){try{localStorage.removeItem(_uplGuardKey(kind,email));}catch(e){}}
function _uplWaitMsg(sec,what){
  return 'Too many wrong attempts. Please wait '+sec+' seconds, then try again. '+(what||'');
}
function _uplNormCode(code){return String(code||'').replace(/[^0-9]/g,'');}
// Signup email bhej diya gaya hai: dobara Create dabane par Supabase
// 60s rate-limit ("only request this after 51 seconds") deta tha aur user
// signup form par atka rehta tha. Ab recent signup yaad rakho: dobara
// click par naya request nahi jayega, seedha code-verify step khulega.
function _uplMarkCodeSent(email,seconds){
  var until=Date.now()+Math.max(5,seconds||60)*1000;
  try{
    localStorage.setItem(_uplGuardKey('signup-sent',email),JSON.stringify({n:5,until:until}));
    localStorage.setItem(_uplGuardKey('resend',email),JSON.stringify({n:5,until:until}));
  }catch(e){}
}
var _uplSignupInFlight={};
var _uplVerifyInFlight={};

const UplyncioAuth = {
  async signup(email, password, name, role) {
    email=String(email||'').trim().toLowerCase();
    // Double-click / dobara click: aik hi request jayegi.
    if(_uplSignupInFlight[email]) return _uplSignupInFlight[email];
    var job=(async()=>{
    var pwErr=_uplPasswordError(password,email,name);
    if(pwErr) return {success:false,error:pwErr};
    // Code abhi bheja gaya tha: naya signup request mat bhejo (warna
    // Supabase 51-seconds wala rate-limit error deta hai) — user ko
    // seedha code-verify step par le jao, wo atke na.
    var sentWait=_uplGuardWait('signup-sent',email);
    if(sentWait) return {success:true,needsEmailConfirm:true,alreadySent:true,waitSeconds:sentWait,
      user:{email:email,name:name,role:role,verified:false,email_verified:false}};
    var res=await _sbAuth('signup',{email:email,password:password,
      data:{name:name,full_name:name,role:role},
      options:{email_redirect_to:_authRedirectUrl()}});
    var d=res.data;
    if(!res.ok){
      // Account ban chuka hai aur confirmation email ja chuka hai, sirf
      // 60s rate-limit laga hai: ye failure nahi hai, verify step kholo.
      var rawMsg=(d&&(d.msg||d.message||d.error_description||d.error))||'';
      var rl=rawMsg.match(/only request this after (\d+) seconds/i);
      if(res.status===429||rl){
        var wait=rl?parseInt(rl[1],10):60;
        _uplMarkCodeSent(email,wait);
        return {success:true,needsEmailConfirm:true,alreadySent:true,waitSeconds:wait,
          user:{email:email,name:name,role:role,verified:false,email_verified:false}};
      }
      return {success:false,error:_sbErr(d,'Failed to create account')};
    }
    var user=d.user||d;
    if(user && Array.isArray(user.identities) && user.identities.length===0)
      return {success:false,error:'Email already registered. Please login instead.'};
    var u=_sbUser(user,role,name);
    // Har banda verify: email confirm hue baghair session nahi milega,
    // chahe server session de bhi de. Code/link email par jayega.
    if(d.access_token&&!(user&&user.email_confirmed_at)){
      try{localStorage.removeItem('uplyncio_access_token');localStorage.removeItem('uplyncio_refresh_token');}catch(e){}
      _uplMarkCodeSent(email,60);
      return {success:true,user:u,needsEmailConfirm:true};
    }
    if(d.access_token){
      localStorage.setItem('uplyncio_access_token',d.access_token);
      if(d.refresh_token) localStorage.setItem('uplyncio_refresh_token',d.refresh_token);
      _sbMarkLogin(u.email,role); return {success:true,user:u,session:true};
    }
    _uplMarkCodeSent(email,60);
    return {success:true,user:u,needsEmailConfirm:true};
    })();
    _uplSignupInFlight[email]=job;
    try{return await job;}finally{delete _uplSignupInFlight[email];}
  },
  async verify(email, code) {
    email=String(email||'').trim().toLowerCase(); code=_uplNormCode(code);
    if(code.length!==6&&code.length!==8) return {success:false,error:'Please enter the complete 6-digit code from your email.'};
    var wait=_uplGuardWait('code',email);
    if(wait) return {success:false,error:_uplWaitMsg(wait,'Use the newest code from your email, or resend a fresh code after the wait.')};
    // Double-click / auto-submit + button: aik hi verify request jayegi,
    // warna pehli request code use kar leti hai aur dusri par
    // "Token has expired or is invalid" aa jata hai.
    var key=email+':'+code;
    if(_uplVerifyInFlight[key]) return _uplVerifyInFlight[key];
    var job=(async()=>{
    var res=await _sbAuth('verify',{type:'signup',email:email,token:code});
    var d=res.data;
    if(!res.ok){
      var raw=(d&&(d.msg||d.message||d.error_description||d.error))||'';
      var msg=/expired|invalid|otp|token/i.test(raw)
        ? 'Wrong or expired code. Please enter the newest code from your email. If you asked for a new code, the old code no longer works.'
        : _sbErr(d,'Invalid code. Please try again.');
      var w=_uplGuardFail('code',email);
      return {success:false,error:w?_uplWaitMsg(w,'Use the newest code from your email.'):msg};
    }
    _uplGuardClear('code',email);
    _uplGuardClear('resend',email); _uplGuardClear('signup-sent',email);
    if(d.access_token) localStorage.setItem('uplyncio_access_token',d.access_token);
    if(d.refresh_token) localStorage.setItem('uplyncio_refresh_token',d.refresh_token);
    var vu=_sbUser(d.user||d); _sbMarkLogin(vu.email,vu.role);
    return {success:true,user:vu};
    })();
    _uplVerifyInFlight[key]=job;
    try{return await job;}finally{delete _uplVerifyInFlight[key];}
  },
  async resend(email){
    email=String(email||'').trim().toLowerCase();
    var wait=_uplGuardWait('resend',email);
    if(wait) return {success:false,waitSeconds:wait,error:'A code was just sent. Please check your inbox and spam folder, or resend in '+wait+' seconds.'};
    var res=await _sbAuth('resend',{type:'signup',email:email,
      options:{email_redirect_to:_authRedirectUrl()}});
    if(res.ok){_uplMarkCodeSent(email,60);return {success:true,waitSeconds:60};}
    var rl=String((res.data&&(res.data.msg||res.data.message))||'').match(/only request this after (\d+) seconds/i);
    if(rl)_uplMarkCodeSent(email,parseInt(rl[1],10));
    return {success:false,waitSeconds:rl?parseInt(rl[1],10):0,error:_sbErr(res.data,'Could not resend')};
  },
  async recover(email){
    email=String(email||'').trim().toLowerCase();
    var wait=_uplGuardWait('resend',email);
    if(wait) return {success:false,waitSeconds:wait,error:'A code was just sent. Please check your inbox and spam folder, or resend in '+wait+' seconds.'};
    var res=await _sbAuth('recover?redirect_to='+encodeURIComponent(_authRedirectUrl()),{email:email},90000);
    if(res.ok){_uplMarkCodeSent(email,60);return {success:true,waitSeconds:60};}
    var rl2=String((res.data&&(res.data.msg||res.data.message))||'').match(/only request this after (\d+) seconds/i);
    if(rl2)_uplMarkCodeSent(email,parseInt(rl2[1],10));
    return {success:false,waitSeconds:rl2?parseInt(rl2[1],10):0,error:_sbErr(res.data,'Could not send reset code')};
  },
  async verifyRecovery(email, code){
    email=String(email||'').trim().toLowerCase(); code=_uplNormCode(code);
    if(code.length!==6&&code.length!==8) return {success:false,error:'Please enter the complete 6-digit code from your email.'};
    var wait=_uplGuardWait('code',email);
    if(wait) return {success:false,error:_uplWaitMsg(wait,'Use the newest code from your email, or resend a fresh code after the wait.')};
    var res=await _sbAuth('verify',{type:'recovery',email:email,token:code},90000);
    var d=res.data||{};
    if(!res.ok || !d.access_token){
      var msg=_sbErr(d,'Invalid code. Please try again.');
      if(/expired|invalid|otp|token/i.test(msg)) msg='Wrong or expired code. Please enter the newest code from your email. If you asked for a new code, the old code no longer works.';
      var w=_uplGuardFail('code',email);
      return {success:false,error:w?_uplWaitMsg(w,'Use the newest code from your email.'):msg};
    }
    _uplGuardClear('code',email);
    return {success:true,access_token:d.access_token,refresh_token:d.refresh_token||'',
      user:_sbUser(d.user||d)};
  },
  async updatePassword(accessToken, password){
    var pwErr=_uplPasswordError(password,'','');
    if(pwErr) return {success:false,error:pwErr};
    var r=await fetch(SUPABASE_URL+'/auth/v1/user',{method:'PUT',
      headers:{'apikey':SUPABASE_ANON_KEY,'Authorization':'Bearer '+accessToken,'Content-Type':'application/json'},
      body:JSON.stringify({password:password})});
    var d={}; try{d=await r.json();}catch(e){}
    if(!r.ok) return {success:false,error:_sbErr(d,'Could not update password. Please request a new code.')};
    return {success:true,user:_sbUser(d)};
  },
  async login(email, password) {
    email=String(email||'').trim().toLowerCase();
    var wait=_uplGuardWait('login',email);
    if(wait) return {success:false,error:_uplWaitMsg(wait,'Forgot your password? Use "Forgot password" to get a code by email.')};
    var res=await _sbAuth('token?grant_type=password',{email:email,password:password});
    var d=res.data;
    if(!res.ok){
      var msg=_sbErr(d,'Invalid email or password');
      if(/confirm your email/i.test(msg)) return {success:false,needsEmailConfirm:true,error:msg};
      var w=_uplGuardFail('login',email);
      return {success:false,error:w?_uplWaitMsg(w,'Forgot your password? Use "Forgot password" to get a code by email.'):msg};
    }
    _uplGuardClear('login',email);
    if(window.Uplyncio2FA){
      var g=await Uplyncio2FA.gate(d.access_token);
      if(!g.ok) return {success:false,error:g.error||'Two-factor verification failed.'};
      if(g.access_token) d.access_token=g.access_token;
      if(g.refresh_token) d.refresh_token=g.refresh_token;
      try{sessionStorage.setItem('upl_2fa_gate_done','1');}catch(e){}
    }
    localStorage.setItem('uplyncio_access_token',d.access_token);
    if(d.refresh_token) localStorage.setItem('uplyncio_refresh_token',d.refresh_token);
    _sbMarkLogin(d.user && d.user.email,_sbUser(d.user).role);
    return {success:true,user:_sbUser(d.user)};
  },
  saveSession(user) {
    try{ _sbMarkLogin(user && user.email,user && user.role); }catch(e){}
    const safe = {id:user.id,email:user.email,name:user.name,role:user.role,
      verified:user.verified,email_verified:user.email_verified,
      publisher_verified:user.publisher_verified,
      account_status:user.account_status||'active',login_country:user.login_country||'',login_country_code:user.login_country_code||'',country:user.country||user.login_country||''};
    localStorage.setItem('uplyncio_user', JSON.stringify(safe));
    localStorage.setItem('uplyncio_loggedIn','1');
    localStorage.setItem('uplyncio_currentUid', user.id);
  },
  logout() {
    try{
      var _tok=localStorage.getItem('uplyncio_access_token');
      if(_tok)fetch(SUPABASE_URL+'/auth/v1/logout',{method:'POST',headers:{'apikey':SUPABASE_ANON_KEY,'Authorization':'Bearer '+_tok}}).catch(function(){});
      sessionStorage.removeItem('upl_2fa_gate_done');
    }catch(e){}
    ['uplyncio_user','uplyncio_loggedIn','uplyncio_currentUid','uplyncio_access_token',
     'uplyncio_direct_access','uplyncio_direct_buyer_access','uplyncio_cache_owner',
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
      v.setAttribute('style','position:fixed;inset:0;z-index:99999;background:rgba(15,23,42,.42);backdrop-filter:blur(8px) saturate(1.15);-webkit-backdrop-filter:blur(8px) saturate(1.15);display:flex;align-items:center;justify-content:center;padding:16px;box-sizing:border-box;overflow-y:auto;font-family:Segoe UI,system-ui,sans-serif');
      var good=!!token&&!errDesc;
      v.innerHTML='<div style="width:360px;max-width:calc(100vw - 32px);max-height:calc(100dvh - 32px);overflow-y:auto;box-sizing:border-box;background:#fff;border:1px solid #e2e8f0;border-radius:24px;padding:22px 22px 20px;position:relative;text-align:center;color:#0f172a;box-shadow:0 24px 60px rgba(15,23,42,.25);margin:auto"><button aria-label="Close" onclick="this.parentElement.parentElement.remove()" style="position:absolute;top:12px;right:12px;width:32px;height:32px;border-radius:50%;border:1px solid #e2e8f0;background:#f8faff;color:#64748b;cursor:pointer;font-size:15px;line-height:1">✕</button>'
        +'<div style="font-size:24px;font-weight:800;color:#0f172a">Up<span style="color:#00b894">lyncio</span></div>'
        +'<div style="font-size:36px;margin:12px 0 4px">'+(good?'✅':'⚠️')+'</div>'
        +'<h2 style="margin:0 0 8px;font-size:19px;color:#0f172a">'+(good?'Email verified!':'Verification link expired')+'</h2>'
        +'<p style="color:#64748b;font-size:13px;line-height:1.55;margin:0 0 16px">'+(good?'Your email is verified. Continue to your Uplyncio dashboard.':'This link is invalid, expired or already used. Please request a fresh code/link and use the newest email only.')+'</p>'
        +'<button id="verifyContinueBtn" style="width:100%;padding:12px;border:none;border-radius:10px;background:linear-gradient(135deg,#4f7cff,#6366f1);color:#fff;font-size:14px;font-weight:700;cursor:pointer">'+(good?'Continue →':'Request a new code')+'</button><div style="text-align:center;margin-top:12px"><button type="button" onclick="this.parentElement.parentElement.parentElement.remove()" style="background:none;border:none;padding:0;margin:0;font-family:inherit;text-align:left;font-size:12.5px;color:#64748b;cursor:pointer;font-weight:600">&#8592; Back</button></div></div>';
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
    wrap.setAttribute('style','position:fixed;inset:0;z-index:99999;background:rgba(15,23,42,.42);backdrop-filter:blur(8px) saturate(1.15);-webkit-backdrop-filter:blur(8px) saturate(1.15);display:flex;align-items:center;justify-content:center;padding:16px;box-sizing:border-box;overflow-y:auto;font-family:Segoe UI,system-ui,-apple-system,Helvetica,Arial,sans-serif');
    var inp='width:100%;padding:11px 13px;background:#fff;border:1.5px solid #e2e8f0;border-radius:10px;color:#0f172a;font-size:14px;outline:none;box-sizing:border-box;margin-top:5px';
    var lbl='display:block;font-size:12.5px;font-weight:700;color:#374151;margin-top:14px';
    wrap.innerHTML='<div style="width:360px;max-width:calc(100vw - 32px);max-height:calc(100dvh - 32px);overflow-y:auto;box-sizing:border-box;background:#fff;border:1px solid #e2e8f0;border-radius:24px;padding:22px 22px 20px;position:relative;box-shadow:0 24px 60px rgba(15,23,42,.25);color:#0f172a;margin:auto"><button aria-label="Close" onclick="this.parentElement.parentElement.remove()" style="position:absolute;top:12px;right:12px;width:32px;height:32px;border-radius:50%;border:1px solid #e2e8f0;background:#f8faff;color:#64748b;cursor:pointer;font-size:15px;line-height:1">✕</button>'
      +'<div style="text-align:center;font-size:24px;font-weight:800;color:#0f172a">Up<span style="color:#00b894">lyncio</span></div>'
      +'<div style="text-align:center;color:#64748b;font-size:11.5px;letter-spacing:2px;text-transform:uppercase;margin:4px 0 6px;font-weight:700">Set new password</div>'
      +'<p style="text-align:center;color:#64748b;font-size:13px;margin:0">Choose a new password for your account.</p>'
      +'<label style="'+lbl+'">New password</label><input id="recPass1" type="password" placeholder="Min 10 chars, uppercase, number, special" autocomplete="new-password" style="'+inp+'">'
      +'<label style="'+lbl+'">Confirm password</label><input id="recPass2" type="password" placeholder="Repeat new password" autocomplete="new-password" style="'+inp+'">'
      +'<div id="recErr" style="display:none;margin-top:14px;background:#fef2f2;border:1px solid #fecaca;color:#b91c1c;padding:11px 14px;border-radius:10px;font-size:13px"></div>'
      +'<div id="recOk" style="display:none;margin-top:14px;background:#f0fdf4;border:1px solid #bbf7d0;color:#15803d;padding:11px 14px;border-radius:10px;font-size:13px"></div>'
      +'<button id="recBtn" style="width:100%;margin-top:18px;padding:12px;border:none;border-radius:10px;background:linear-gradient(135deg,#00c27a,#00d4aa);color:#fff;font-size:14px;font-weight:700;cursor:pointer">🔐 Set password &amp; login</button><div style="text-align:center;margin-top:12px"><button type="button" onclick="this.parentElement.parentElement.parentElement.remove()" style="background:none;border:none;padding:0;margin:0;font-family:inherit;text-align:left;font-size:12.5px;color:#64748b;cursor:pointer;font-weight:600">&#8592; Back</button></div>'
      +'</div>';
    document.body.appendChild(wrap);
    var err=document.getElementById('recErr'),ok=document.getElementById('recOk'),btn=document.getElementById('recBtn');
    function fail(m){err.textContent='⚠️ '+m;err.style.display='block';btn.disabled=false;btn.textContent='🔐 Set password & login';}
    if(!token){fail(errDesc?decodeURIComponent(errDesc.replace(/\+/g,' ')):'This reset link is invalid or expired. Please request a new one.');btn.disabled=true;return;}
    btn.onclick=async function(){
      var a=document.getElementById('recPass1').value,b=document.getElementById('recPass2').value;
      err.style.display='none';
      var _pe=_uplPasswordError(a,'','');if(_pe)return fail(_pe);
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
