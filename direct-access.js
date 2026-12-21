/* Uplyncio direct access — Bilal private link (19 Dec 2026)
   Sirf secret link se info@ publisher dashboard direct khulta hai.
   Aam publisher.html par login waisa hi hai.
   Code mein sirf token ka SHA-256 hash hai, asal token nahi.
   Band karna: direct-access.json mein enabled:false kar do (ya epoch badal do)
   aur yahan ENABLED=false — direct session khud khatam ho jayega,
   login dobara active ho jayega. */
(function(){
'use strict';
var ENABLED=true;
var EPOCH=1;
var HASH='b5e762407d7b638647137582f11729199661bf835a6ae5767c1fd0f628cd11fd';
var BUYER_HASH='7fd75dc2e5614b6c03f3674dc1d55bb76e22cf882972c67104caf365d6d835ca';
var IS_BUYER=/buyer(\.html)?\/?$/.test(location.pathname);
var IS_PUBLISHER=/publisher(\.html)?\/?$/.test(location.pathname);
var LS=window.localStorage;
function sha256(ascii){
 function rr(v,a){return (v>>>a)|(v<<(32-a));}
 var maxWord=Math.pow(2,32),i,j,result='';
 var words=[],asciiBitLength=ascii.length*8;
 var hash=sha256.h=sha256.h||[],k=sha256.k=sha256.k||[];
 var primeCounter=k.length,isComposite={};
 for(var candidate=2;primeCounter<64;candidate++){
  if(!isComposite[candidate]){
   for(i=0;i<313;i+=candidate)isComposite[i]=candidate;
   hash[primeCounter]=(Math.pow(candidate,.5)*maxWord)|0;
   k[primeCounter++]=(Math.pow(candidate,1/3)*maxWord)|0;
  }
 }
 ascii+='\x80';
 while(ascii.length%64-56)ascii+='\x00';
 for(i=0;i<ascii.length;i++){
  j=ascii.charCodeAt(i);if(j>>8)return '';
  words[i>>2]|=j<<((3-i)%4)*8;
 }
 words[words.length]=(asciiBitLength/maxWord)|0;
 words[words.length]=asciiBitLength;
 for(j=0;j<words.length;){
  var w=words.slice(j,j+=16),oldHash=hash;
  hash=hash.slice(0,8);
  for(i=0;i<64;i++){
   var w15=w[i-15],w2=w[i-2];
   var a=hash[0],e=hash[4];
   var temp1=hash[7]
    +(rr(e,6)^rr(e,11)^rr(e,25))
    +((e&hash[5])^((~e)&hash[6]))
    +k[i]
    +(w[i]=(i<16)?w[i]:(w[i-16]
      +(rr(w15,7)^rr(w15,18)^(w15>>>3))
      +w[i-7]
      +(rr(w2,17)^rr(w2,19)^(w2>>>10))
     )|0);
   var temp2=(rr(a,2)^rr(a,13)^rr(a,22))
    +((a&hash[1])^(a&hash[2])^(hash[1]&hash[2]));
   hash=[(temp1+temp2)|0].concat(hash);
   hash[4]=(hash[4]+temp1)|0;
  }
  for(i=0;i<8;i++)hash[i]=(hash[i]+oldHash[i])|0;
 }
 for(i=0;i<8;i++){
  for(j=3;j+1;j--){
   var b=(hash[i]>>(j*8))&255;
   result+=((b<16)?'0':'')+b.toString(16);
  }
 }
 return result;
}
function clearDirectSession(){
 try{
  LS.removeItem('uplyncio_direct_access');
  LS.removeItem('uplyncio_direct_buyer_access');
  LS.removeItem('uplyncio_loggedIn');
  LS.removeItem('uplyncio_user');
  LS.removeItem('uplyncio_currentUid');
  LS.removeItem('uplyncio_cache_owner');
 }catch(e){}
}
function startDirectSession(origAt){
 try{
  LS.removeItem('uplyncio_direct_buyer_access');
  /* Doosre account ka token raha to account-guard data saaf kar dega */
  LS.removeItem('uplyncio_access_token');
  for(var i=LS.length-1;i>=0;i--){var key=LS.key(i);if(key&&/auth-token$/.test(key))LS.removeItem(key);}
  LS.setItem('uplyncio_user',JSON.stringify({
   id:'uplyncio_team_official',uid:'uplyncio_team_official',
   email:'info@uplyncio.com',name:'Uplyncio Team',
   role:'publisher',verified:true,email_verified:true,publisherVerified:true
  }));
  LS.setItem('uplyncio_currentUid','uplyncio_team_official');
  LS.setItem('uplyncio_loggedIn','1');
  LS.setItem('uplyncio_direct_access',JSON.stringify({epoch:EPOCH,at:origAt||Date.now()}));
  LS.setItem('uplyncio_cache_owner',JSON.stringify({uid:'uplyncio_team_official',email:'info@uplyncio.com'}));
 }catch(e){}
}

function startBuyerDirectSession(origAt){
 try{
  LS.removeItem('uplyncio_access_token');
  LS.removeItem('uplyncio_direct_access');
  for(var i=LS.length-1;i>=0;i--){var key=LS.key(i);if(key&&/auth-token$/.test(key))LS.removeItem(key);}
  LS.setItem('uplyncio_user',JSON.stringify({
   id:'a6fcc9ed-fe1d-44dc-a23c-93185341a99e',uid:'a6fcc9ed-fe1d-44dc-a23c-93185341a99e',
   email:'sample-buyer@uplyncio.com',name:'Sample Buyer',
   role:'buyer',verified:true,email_verified:true
  }));
  LS.setItem('uplyncio_currentUid','a6fcc9ed-fe1d-44dc-a23c-93185341a99e');
  LS.setItem('uplyncio_loggedIn','1');
  LS.setItem('uplyncio_direct_buyer_access',JSON.stringify({epoch:EPOCH,at:origAt||Date.now()}));
  LS.setItem('uplyncio_cache_owner',JSON.stringify({uid:'a6fcc9ed-fe1d-44dc-a23c-93185341a99e',email:'sample-buyer@uplyncio.com'}));
  LS.setItem('uplyncio_settings',JSON.stringify({settEmail:'sample-buyer@uplyncio.com',settName:'Sample Buyer'}));
 }catch(e){}
}
/* Secret link check — token URL hash mein aata hai, server par nahi jata */
try{
 var m=(location.hash||'').match(/direct=([A-Za-z0-9\-_]+)/)||(location.search||'').match(/[?&]direct=([A-Za-z0-9\-_]+)/);
 if(m){
  if(ENABLED&&IS_PUBLISHER&&sha256(m[1])===HASH)startDirectSession();
  if(ENABLED&&IS_BUYER&&sha256(m[1])===BUYER_HASH)startBuyerDirectSession();
  try{history.replaceState(null,'',location.pathname+location.search.replace(/([?&])direct=[^&]*&?/,'$1').replace(/[?&]$/,''));}catch(e){}
 }
}catch(e){}
/* Revoke switch: direct session ho to server switch check karo.
   Bilal kahe to direct-access.json enabled:false — session khatam, login active. */
try{
 var flag=null;try{flag=JSON.parse(LS.getItem(IS_BUYER?'uplyncio_direct_buyer_access':'uplyncio_direct_access')||'null');}catch(e){}
 if(flag&&(IS_BUYER||IS_PUBLISHER)){
  var MAX_AGE=7*24*60*60*1000;
  if(!ENABLED||flag.epoch!==EPOCH||!flag.at||(Date.now()-flag.at)>MAX_AGE){clearDirectSession();location.replace(IS_BUYER?'buyer.html':'/?openPublisher=1');return;}
  /* Bilal mobile fix 19 Dec: direct session har publisher load par
     dobara info@ par set ho — buyer/doosra account session override
     na kare, warna dashboard khul kar bhi sites khali dikhti hain
     (query doosre uid par chalti hai). Account-guard is ke baad
     chalta hai, owner info@ match karega, data mix nahi hoga. */
  if(IS_BUYER)startBuyerDirectSession(flag.at);else startDirectSession(flag.at);
  fetch('/direct-access.json?t='+Date.now(),{cache:'no-store'})
   .then(function(r){return r.json();})
   .then(function(cfg){
    if(!cfg||cfg.enabled!==true||cfg.epoch!==EPOCH){
     clearDirectSession();location.replace(IS_BUYER?'buyer.html':'/?openPublisher=1');
    }
   }).catch(function(){});
 }
}catch(e){}

/* Bilal 19 Dec buyer direct fix: session re-assert — koi script login
   popup khole ya session saaf kare to direct buyer session wapas set ho,
   login modal band rahe. Sirf direct flag honay par. */
try{
 if(IS_BUYER&&LS.getItem('uplyncio_direct_buyer_access')){
  var reassert=function(){
   try{
    var u=JSON.parse(LS.getItem('uplyncio_user')||'null');
    if(LS.getItem('uplyncio_loggedIn')!=='1'||!u||u.email!=='sample-buyer@uplyncio.com'){var _f=null;try{_f=JSON.parse(LS.getItem('uplyncio_direct_buyer_access')||'null');}catch(e){}startBuyerDirectSession(_f&&_f.at);}
    var lm=document.getElementById('loginModal');
    if(lm&&lm.style.display&&lm.style.display!=='none'){lm.style.display='none';document.body.style.overflow='';}
    var gn=document.getElementById('guestNav'),un=document.getElementById('userNav');
    if(gn&&un&&un.style.display==='none'){gn.style.display='none';un.style.display='flex';}
   }catch(e){}
  };
  document.addEventListener('DOMContentLoaded',reassert);
  window.addEventListener('load',reassert);
  var n=0,t=setInterval(function(){reassert();if(++n>20)clearInterval(t);},500);
 }
}catch(e){}
/* Bilal 20Dec: signed-in buyer ke menu sections instant khulen —
   buyer-app.js pehle se preload (signed-out PageSpeed par asar nahi),
   taake All Sites / My Orders / Order Content / Campaigns click par
   Loading ya wait na aye. */
try{
 if(IS_BUYER&&LS.getItem('uplyncio_loggedIn')==='1'){
  var pl=document.createElement('link');
  pl.rel='preload';pl.as='script';
  pl.href='/buyer-app.js?v=20261220-guarantee12';try{pl.fetchPriority='high'}catch(e){}
  document.head.appendChild(pl);
 }
}catch(e){}
})();
