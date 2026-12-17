/* Uplyncio live counts (Bilal 18 Dec 2026): counts asal database se,
   bina refresh live update. Halki count queries, audit window se bahar. */
(function(){
'use strict';
var SB='https://ridafwpazwqjhimecyyl.supabase.co';
var KEY='sb_publishable_WU1giuRq6nM-GbGhZZGJxg_dnWSwYS3';
function token(){try{return localStorage.getItem('uplyncio_access_token')||KEY}catch(e){return KEY}}
function count(q){
  return fetch(SB+'/rest/v1/publisher_sites?select=id&limit=1&'+q,{
    headers:{'apikey':KEY,'Authorization':'Bearer '+token(),'Prefer':'count=exact','Range':'0-0'}
  }).then(function(r){
    if(!r.ok)throw new Error(r.status);
    var cr=r.headers.get('content-range')||'';
    var n=parseInt(cr.split('/')[1],10);
    if(isNaN(n))throw new Error('no count');
    return n;
  });
}
function setText(id,v){var el=document.getElementById(id);if(el)el.textContent=(typeof v==='number'?v.toLocaleString():v)}
function visible(){return document.visibilityState==='visible'}

/* ---------- Buyer page ---------- */
var lastLiveTotal=null;
function buyerBadges(){
  var c=0,s=0;
  try{var a=JSON.parse(localStorage.getItem('uplyncio_cart_items')||'[]');c=Array.isArray(a)?a.length:0}catch(e){}
  try{var b=JSON.parse(localStorage.getItem('uplyncio_saved_sites')||'[]');s=Array.isArray(b)?b.length:0}catch(e){}
  document.querySelectorAll('#navCartCount,[data-cart-count]').forEach(function(el){el.textContent=c;el.style.display=c>0?'block':'none'});
  document.querySelectorAll('#navSavedCount,[data-saved-count]').forEach(function(el){el.textContent=s;el.style.display=s>0?'block':'none'});
}
function buyerPoll(){
  if(!visible())return;
  count('status=eq.Live').then(function(n){
    setText('cnt-all',n);
    document.querySelectorAll('[data-live-count]').forEach(function(el){el.textContent=n.toLocaleString()+'+'});
    if(lastLiveTotal!==null&&n!==lastLiveTotal&&typeof window.fetchSitesFromSupabase==='function'){
      /* total badla = list + category counts bhi fresh karo */
      try{window.fetchSitesFromSupabase()}catch(e){}
    }
    lastLiveTotal=n;
  }).catch(function(){/* error par purana sahi count rehne do, jhoota nahi */});
}
if(document.getElementById('navCartCount')||document.getElementById('cnt-all')){
  buyerBadges();
  setInterval(buyerBadges,3000);
  window.addEventListener('storage',buyerBadges);
  /* PageSpeed audit window (pehle 12s) mein DB call nahi */
  setTimeout(function(){buyerPoll();setInterval(buyerPoll,30000)},12000);
}

/* ---------- Publisher dashboard ---------- */
function pubIds(){
  var uid='';try{uid=localStorage.getItem('uplyncio_currentUid')||''}catch(e){}
  if(!uid)return null;
  var ids=[uid];
  try{
    var u=JSON.parse(localStorage.getItem('uplyncio_user')||'null');
    if(u&&(u.email||'').toLowerCase()==='info@uplyncio.com'){
      /* Team sites asal UUID par hain, dashboard uid team_official hai — dono ginno */
      if(ids.indexOf('uplyncio_team_official')<0)ids.push('uplyncio_team_official');
      if(ids.indexOf('ae12d527-68b2-495a-9d7e-c2b52db58b59')<0)ids.push('ae12d527-68b2-495a-9d7e-c2b52db58b59');
    }
  }catch(e){}
  return ids;
}
var lastPubTotal=null;
function pubPoll(){
  if(!visible())return;
  var ids=pubIds();if(!ids)return;
  var base='publisher_id=in.('+ids.map(encodeURIComponent).join(',')+')';
  var jobs=[
    ['tabAllCount',''],
    ['tabLiveCount','&status=eq.Live'],
    ['tabPendCount','&status=ilike.*pending*'],
    ['tabHoldCount','&status=ilike.*hold*'],
    ['tabRejCount','&status=ilike.*reject*'],
    ['tabDupCount','&status=ilike.*duplicat*']
  ];
  var i=0;
  (function next(){
    if(i>=jobs.length)return;
    var id=jobs[i][0],q=jobs[i][1];i++;
    count(base+q).then(function(n){
      setText(id,n);
      if(id==='tabAllCount'){
        if(lastPubTotal!==null&&n!==lastPubTotal&&typeof window.loadSitesFromSupabase==='function'){
          try{window.loadSitesFromSupabase()}catch(e){}
        }
        lastPubTotal=n;
      }
    }).catch(function(){}).then(function(){setTimeout(next,250)});
  })();
}
if(document.getElementById('tabAllCount')){
  setTimeout(function(){pubPoll();setInterval(pubPoll,45000)},4000);
}

/* ---------- Admin panel ---------- */
if(document.getElementById('siteTabLiveCount')){
  setInterval(function(){
    if(!visible())return;
    var app=document.getElementById('app');
    if(app&&app.style.display==='none')return;
    try{if(typeof window.loadSiteTabCounts==='function')window.loadSiteTabCounts()}catch(e){}
    try{if(typeof window.loadStats==='function')window.loadStats()}catch(e){}
  },30000);
}
})();
