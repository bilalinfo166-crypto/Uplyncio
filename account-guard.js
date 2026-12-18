/* Uplyncio account data isolation guard — 2026-12-18
   Har account ka cached data sirf usi account ko dikhe.
   Wajah-e-masla: uplyncio_user / uplyncio_settings / balance / orders / cart
   waghera global keys thay, account se bandhay nahi thay. Aik account ka
   email, naam, phone, payment method, balance aur orders doosre account
   ke login par bhi pehle paint mein dikh jatay thay.
   Ye guard head mein sab se pehle chalta hai:
   - Signed-in account token (JWT sub + email) se pehchanta hai.
   - Cache ka owner stamp signed-in account se match na kare to saara
     account-scoped cache pehle paint se pehle saaf kar deta hai.
   - Login par token/user badlay to purana data foran saaf.
   - Logout ke baad koi personal cache baqi nahi rehta. */
(function(){
'use strict';
var LS=window.localStorage;
var OWNER_KEY='uplyncio_cache_owner';
var TEAM_UID='uplyncio_team_official',TEAM_EMAIL='info@uplyncio.com';
/* Account-scoped keys: ye sirf signed-in account ke hain. */
var SCOPED_EXACT=[
 'uplyncio_user','uplyncio_settings','uplyncio_settings_extra','uplyncio_billing',
 'uplyncio_notif','uplyncio_google_state','uplyncio_balance','uplyncio_buyer_orders',
 'uplyncio_orders','uplyncio_content_orders','uplyncio_cart_items','uplyncio_saved_sites',
 'uplyncio_buyer_photo','uplyncio_login_history','uplyncio_last_login_at',
 'uplyncio_login_country','uplyncio_hold_queue','uplyncio_email_queue',
 'uplyncio_sites_cache','uplyncio_sites_cache_v1','uplyncio_sites_cache_v2',
 'uplyncio_sites_lastUpdate','uplyncio_pub_lastchange','uplyncio_restricted'
];
var SCOPED_PREFIX=[
 'uplyncio_balance_cache_','uplyncio_bulk_orders_','uplyncio_notifs_',
 'uplyncio_buyer_notifs_','uplyncio_upload_history_','uplyncio_login_country_',
 'cart_','cart_li_','saved_'
];
function isScoped(k){
 if(SCOPED_EXACT.indexOf(k)>-1)return true;
 for(var i=0;i<SCOPED_PREFIX.length;i++)if(k.indexOf(SCOPED_PREFIX[i])===0)return true;
 return false;
}
function jget(k){try{return JSON.parse(LS.getItem(k)||'null')}catch(e){return null}}
function decodeJwt(t){
 try{
  var p=String(t||'').split('.')[1];if(!p)return null;
  p=p.replace(/-/g,'+').replace(/_/g,'/');
  while(p.length%4)p+='=';
  return JSON.parse(decodeURIComponent(escape(atob(p))));
 }catch(e){return null}
}
function tokenIdentity(){
 var toks=[];
 var t=LS.getItem('uplyncio_access_token');if(t)toks.push(t);
 for(var i=0;i<LS.length;i++){
  var k=LS.key(i);
  if(/auth-token$/.test(k)){
   var v=jget(k)||{};
   var at=v.access_token||(v.currentSession&&v.currentSession.access_token);
   if(at&&toks.indexOf(at)<0)toks.push(at);
  }
 }
 for(var n=0;n<toks.length;n++){
  var c=decodeJwt(toks[n]);
  if(c&&(c.sub||c.email)){
   var meta=c.user_metadata||{};
   return{uid:String(c.sub||''),email:String(c.email||meta.email||'').toLowerCase(),
          name:meta.full_name||meta.name||''};
  }
 }
 return null;
}
function identity(){
 var ti=tokenIdentity();if(ti&&(ti.uid||ti.email))return ti;
 /* Local-only login (bina Supabase token): uplyncio_user hi pehchan hai. */
 if(LS.getItem('uplyncio_loggedIn')==='1'){
  var u=jget('uplyncio_user')||{};
  var uid=String(u.id||u.uid||LS.getItem('uplyncio_currentUid')||'');
  var email=String(u.email||'').toLowerCase();
  if(uid||email)return{uid:uid,email:email,name:u.name||'',local:true};
 }
 return null;
}
function normUid(uid,email){
 uid=String(uid||'');
 if(uid===TEAM_UID&&email===TEAM_EMAIL)return TEAM_UID;
 return uid;
}
function mismatch(a,b){
 if(!a||!b)return false;
 var ae=String(a.email||'').toLowerCase(),be=String(b.email||'').toLowerCase();
 if(ae&&be&&ae!==be)return true;
 var au=normUid(a.uid,ae),bu=normUid(b.uid,be);
 if(au&&bu&&au!==bu&&(!ae||!be)){
  /* Email dono taraf ho aur same ho to aik hi shakhs ka cache hai
     (local uid aur Supabase sub alag ho sakte hain) — saaf na karo. */
  return true;
 }
 return false;
}
function cacheOwner(){
 var o=jget(OWNER_KEY);
 if(o&&(o.uid||o.email))return{uid:String(o.uid||''),email:String(o.email||'').toLowerCase()};
 var u=jget('uplyncio_user')||{},s=jget('uplyncio_settings')||{};
 var email=String(u.email||s.settEmail||'').toLowerCase();
 var uid=String(u.id||u.uid||'');
 if(email||uid)return{uid:uid,email:email,legacy:true};
 return null;
}
function hasScopedData(){
 for(var i=0;i<LS.length;i++)if(isScoped(LS.key(i)))return true;
 return false;
}
var rawSet=LS.setItem.bind(LS),rawRemove=LS.removeItem.bind(LS);
function wipeScoped(){
 var keys=[];
 for(var i=0;i<LS.length;i++){var k=LS.key(i);if(isScoped(k))keys.push(k)}
 keys.forEach(function(k){rawRemove(k)});
 try{sessionStorage.removeItem('buyer_page_state')}catch(e){}
}
function stamp(id){
 if(id&&(id.uid||id.email))rawSet(OWNER_KEY,JSON.stringify({uid:id.uid||'',email:id.email||''}));
}
function seed(id){
 /* Pehle paint mein sahi account ka email/name dikhe, purana nahi. */
 if(!id||!id.email)return;
 rawSet('uplyncio_user',JSON.stringify({id:id.uid||'',uid:id.uid||'',email:id.email,name:id.name||''}));
 rawSet('uplyncio_settings',JSON.stringify({settEmail:id.email,settName:id.name||''}));
}
function check(reloadIfWiped){
 var id=identity();
 if(!id){
  /* Signed out: koi personal cache baqi na rahe. */
  if(LS.getItem('uplyncio_loggedIn')!=='1'&&(jget(OWNER_KEY)||hasScopedData())){
   wipeScoped();rawRemove(OWNER_KEY);
   rawRemove('uplyncio_currentUid');
  }
  return false;
 }
 var owner=cacheOwner();
 if(owner&&mismatch(owner,id)){
  wipeScoped();stamp(id);seed(id);
  if(reloadIfWiped&&!sessionStorage.getItem('upl_acct_guard_reloaded')){
   try{sessionStorage.setItem('upl_acct_guard_reloaded','1')}catch(e){}
   location.reload();
  }
  return true;
 }
 if(!owner&&hasScopedData()&&!id.local){
  /* Bina owner stamp wala purana cache verify nahi ho sakta: saaf karo.
     (Legacy cache jis ka email match kare, wo upar owner ban jata hai.) */
  wipeScoped();stamp(id);seed(id);
  return true;
 }
 stamp(id);
 return false;
}
/* Pehle paint se pehle check. */
check(false);
/* Login/account switch isi page par ho to purana data foran saaf. */
LS.setItem=function(k,v){
 try{
  if(k==='uplyncio_access_token'){
   var c=decodeJwt(v);
   if(c&&(c.sub||c.email)){
    var nid={uid:String(c.sub||''),email:String(c.email||'').toLowerCase()};
    var owner=cacheOwner();
    if(owner&&mismatch(owner,nid)){wipeScoped();seed(nid)}
    stamp(nid);
   }
  }else if(k==='uplyncio_user'){
   var u=null;try{u=JSON.parse(v)}catch(e){}
   if(u&&(u.id||u.uid||u.email)){
    var uid2={uid:String(u.id||u.uid||''),email:String(u.email||'').toLowerCase()};
    var owner2=cacheOwner();
    /* Apna hi user dobara likhna aam hai; sirf doosra account saaf kare. */
    if(owner2&&mismatch(owner2,uid2))wipeScoped();
    stamp(uid2);
   }
  }
 }catch(e){}
 return rawSet(k,v);
};
/* Doosre tab/device par account badlay ya logout ho to yahan bhi saaf. */
window.addEventListener('storage',function(e){
 if(!e.key||e.key==='uplyncio_access_token'||e.key==='uplyncio_user'||
    e.key==='uplyncio_loggedIn'||e.key===OWNER_KEY)check(true);
});
document.addEventListener('visibilitychange',function(){if(!document.hidden)check(true)});
setInterval(function(){check(true)},3000);
window.UplAccountGuard={
 check:function(){return check(false)},
 identity:identity,
 clear:function(){wipeScoped();rawRemove(OWNER_KEY);rawRemove('uplyncio_currentUid');rawRemove('uplyncio_loggedIn')}
};
})();
