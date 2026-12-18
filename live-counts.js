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
function buyerBadges(){
  /* Cart/Saved badge counts localStorage se; buyer page ka apna
     updateCartNav ho to wahi chalao (pehle ye function missing tha,
     is liye live-counts buyer par error de kar ruk jata tha). */
  try{
    if(typeof window.updateCartNav==='function'){window.updateCartNav();return;}
    var c=0,s=0;
    try{var ci=JSON.parse(localStorage.getItem('uplyncio_cart_items')||'[]');c=Array.isArray(ci)?ci.length:0;}catch(e){}
    try{var sv=JSON.parse(localStorage.getItem('uplyncio_saved_sites')||'[]');s=Array.isArray(sv)?sv.length:0;}catch(e){}
    var ce=document.getElementById('navCartCount');if(ce){ce.textContent=c;ce.style.display=c>0?'block':'none';}
    var se=document.getElementById('navSavedCount');if(se){se.textContent=s;se.style.display=s>0?'block':'none';}
  }catch(e){}
}
var lastLiveFp=null;
function buyerFingerprint(){
  /* Aik halki query: Live count (header) + sab se taza updated_at.
     Approve/reject/delete par count badalta hai, edit par updated_at —
     dono mein buyer list foran fresh hoti hai. */
  return fetch(SB+'/rest/v1/publisher_sites?select=updated_at&status=in.(Live,live,Approved,approved,Active,active)&order=updated_at.desc.nullslast&limit=1',{
    headers:{'apikey':KEY,'Authorization':'Bearer '+token(),'Prefer':'count=exact','Range':'0-0'}
  }).then(function(r){
    if(!r.ok)throw new Error(r.status);
    var cr=r.headers.get('content-range')||'';
    var n=parseInt(cr.split('/')[1],10);
    if(isNaN(n))throw new Error('no count');
    return r.json().catch(function(){return[]}).then(function(d){
      return {n:n,fp:n+'|'+((d&&d[0]&&d[0].updated_at)||'')};
    });
  });
}
function buyerPoll(){
  if(!visible())return;
  buyerFingerprint().then(function(res){
    if(lastLiveFp!==null&&res.fp!==lastLiveFp&&typeof window.fetchSitesFromSupabase==='function'){
      /* Approve/reject/edit hua = list, categories, search sab fresh —
         snapshot purana ho tab bhi nayi site database se aati hai. */
      try{window.fetchSitesFromSupabase(true)}catch(e){}
    }
    lastLiveFp=res.fp;
  }).catch(function(){/* error par purana sahi data rehne do */});
}
if(document.getElementById('navCartCount')||document.getElementById('cnt-all')){
  buyerBadges();
  setInterval(buyerBadges,15000);
  window.addEventListener('storage',buyerBadges);
  /* Bilal 18 Dec: price/LI/category/status change foran buyer par —
     har 5s halki fingerprint query (1 row), tab focus par foran.
     Change mile to poori list fresh database se, bina page reload. */
  setTimeout(function(){buyerPoll();setInterval(buyerPoll,5000)},1500);
  document.addEventListener('visibilitychange',function(){if(visible())buyerPoll()});
  window.addEventListener('focus',buyerPoll);
  window.__uplBuyerPollNow=buyerPoll;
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
