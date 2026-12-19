/* Uplyncio Referral Program (Bilal, 19 Dec 2026)
   - Har account ka unique stable code (account ID se), link: uplyncio.com/?ref=CODE
   - ?ref= capture 30 din tak yaad rehta hai, login/signup ke baad referrals
     table mein record hota hai (table na ho to khamoshi se skip — page nahi rukta).
   - Stats asal referrals table se; table na ho to 0.
   - Buyer + Publisher dono sides same system. Fees cross-hidden: yahan koi
     fee percentage nahi dikhaya jata. */
(function(){
'use strict';
var LS_REF='uplyncio_referred_by', LS_CLAIM='uplyncio_ref_claimed_';
function uid(){try{return localStorage.getItem('uplyncio_currentUid')||'';}catch(e){return '';}}
function myEmail(){try{var u=JSON.parse(localStorage.getItem('uplyncio_user')||'{}');return (u&&u.email)||'';}catch(e){return '';}}
/* Account ID se unique stable code — naam se nahi, takay do accounts ka
   code kabhi aik jaisa na ho. */
function codeFor(id){
  id=String(id||''); if(!id) return '';
  var h1=0x811c9dc5,h2=0x01000193;
  for(var i=0;i<id.length;i++){var c=id.charCodeAt(i);h1^=c;h1=Math.imul(h1,0x01000193);h2=Math.imul(h2^c,0x85ebca6b);}
  var s=(h1>>>0).toString(36).toUpperCase()+(h2>>>0).toString(36).toUpperCase();
  s=(s+'00000000').slice(0,8);
  return 'UPL-'+s.slice(0,4)+'-'+s.slice(4,8);
}
function myCode(){return codeFor(uid());}
function myLink(){var c=myCode();return c?('https://uplyncio.com/?ref='+encodeURIComponent(c)):'https://uplyncio.com/';}
/* ── ?ref= capture ── */
function capture(){
  try{
    var m=/[?&]ref=([A-Za-z0-9\-]{3,32})/.exec(location.search||'');
    if(m){localStorage.setItem(LS_REF,JSON.stringify({code:m[1].toUpperCase(),ts:Date.now()}));}
  }catch(e){}
}
function storedRef(){
  try{var r=JSON.parse(localStorage.getItem(LS_REF)||'null');
    if(r&&r.code&&(Date.now()-(r.ts||0))<30*24*3600*1000)return r.code;}catch(e){}
  return '';
}
function sbBase(){return (typeof SUPABASE_URL!=='undefined')?SUPABASE_URL:'';}
function sbKey(){return (typeof SUPABASE_ANON_KEY!=='undefined')?SUPABASE_ANON_KEY:'';}
function sbHeaders(extra){
  var h={'apikey':sbKey(),'Content-Type':'application/json'};
  var tok='';try{tok=localStorage.getItem('uplyncio_access_token')||'';}catch(e){}
  h['Authorization']='Bearer '+(tok||sbKey());
  if(extra)for(var k in extra)h[k]=extra[k];
  return h;
}
/* Login/signup ke baad: stored referral ko account se jor do (aik dafa). */
function claim(){
  var id=uid(),ref=storedRef();
  if(!id||!ref||ref===myCode()||!sbBase())return;
  try{if(localStorage.getItem(LS_CLAIM+id))return;}catch(e){}
  fetch(sbBase()+'/rest/v1/referrals',{method:'POST',
    headers:sbHeaders({'Prefer':'return=minimal'}),
    body:JSON.stringify({referrer_code:ref,referred_user_id:id,referred_email:myEmail()||null,status:'pending'})})
  .then(function(r){if(r.status===201||r.status===409){try{localStorage.setItem(LS_CLAIM+id,'1');}catch(e){}}})
  .catch(function(){});
}
/* ── Asal stats ── */
function stats(cb){
  var out={total:0,active:0,pending:0,earned:0};
  var c=myCode();
  if(!c||!sbBase()){cb(out);return;}
  fetch(sbBase()+'/rest/v1/referrals?select=status,reward_amount&referrer_code=eq.'+encodeURIComponent(c),
    {headers:sbHeaders()})
  .then(function(r){return r.ok?r.json():[];})
  .then(function(rows){
    if(Array.isArray(rows))rows.forEach(function(x){
      out.total++;
      var st=String(x.status||'pending').toLowerCase();
      if(st==='completed'||st==='approved'||st==='paid'){out.active++;out.earned+=parseFloat(x.reward_amount)||0;}
      else if(st!=='rejected')out.pending++;
    });
    cb(out);
  }).catch(function(){cb(out);});
}
function paintStats(ids){
  stats(function(s){
    var set=function(id,v){var e=document.getElementById(id);if(e)e.textContent=v;};
    set(ids.total,s.total);set(ids.active,s.active);set(ids.pending,s.pending);
    set(ids.earned,'$'+(Math.round(s.earned*100)/100).toLocaleString('en-US'));
  });
}
/* ── Copy / Share ── */
function copy(btn){
  var url=myLink();
  function done(){if(btn){var t=btn.textContent;btn.textContent='✅ Copied!';btn.style.background='#16a34a';
    setTimeout(function(){btn.textContent=t;btn.style.background='';},2500);}}
  if(navigator.clipboard&&navigator.clipboard.writeText){
    navigator.clipboard.writeText(url).then(done).catch(function(){fallback();});
  }else fallback();
  function fallback(){var ta=document.createElement('textarea');ta.value=url;
    ta.style.position='fixed';ta.style.opacity='0';document.body.appendChild(ta);
    ta.select();try{document.execCommand('copy');}catch(e){}
    document.body.removeChild(ta);done();}
}
function shareMsg(role){
  return role==='buyer'
    ? 'Join Uplyncio — buy guest posts and link insertions from verified publisher sites. Sign up using my referral link: '+myLink()
    : 'Join Uplyncio — list your sites and earn from guest post orders worldwide. Sign up using my referral link: '+myLink();
}
function share(platform,role){
  var url=myLink(),msg=shareMsg(role),u='';
  if(platform==='whatsapp')u='https://wa.me/?text='+encodeURIComponent(msg);
  else if(platform==='email')u='mailto:?subject='+encodeURIComponent('Join Uplyncio')+'&body='+encodeURIComponent(msg);
  else if(platform==='linkedin')u='https://www.linkedin.com/sharing/share-offsite/?url='+encodeURIComponent(url);
  else if(platform==='native'&&navigator.share){navigator.share({title:'Uplyncio Referral',text:msg,url:url}).catch(function(){});return;}
  if(u)window.open(u,'_blank','noopener');
}
/* ── Buyer popup (publisher jaisa hi program, compact) ── */
function esc(s){return String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;');}
function openBuyerReferral(){
  closeBuyerReferral();
  var link=myLink();
  var wrap=document.createElement('div');
  wrap.id='uplBuyerReferral';
  wrap.setAttribute('style','position:fixed;inset:0;z-index:10050;background:rgba(15,23,42,.55);overflow-y:auto;padding:14px;box-sizing:border-box');
  wrap.innerHTML=
  '<div style="max-width:640px;margin:24px auto;background:#f0f2f7;border-radius:18px;overflow:hidden;box-shadow:0 24px 60px rgba(0,0,0,.3);font-family:inherit">'
  +'<div style="background:linear-gradient(135deg,#0f172a,#1e3a5f);padding:22px 22px 18px;position:relative">'
  +'<button type="button" onclick="UplReferral.closeBuyer()" aria-label="Close" style="position:absolute;top:14px;right:14px;width:34px;height:34px;border-radius:50%;border:1px solid rgba(255,255,255,.35);background:rgba(255,255,255,.12);color:#fff;font-size:16px;cursor:pointer">✕</button>'
  +'<div style="display:inline-flex;gap:7px;align-items:center;background:rgba(79,124,255,.2);border:1px solid rgba(79,124,255,.4);border-radius:100px;padding:5px 12px;font-size:12px;font-weight:700;color:#93c5fd">🎁 Uplyncio Referral Program</div>'
  +'<h2 style="color:#fff;font-size:23px;font-weight:900;margin:12px 0 6px;line-height:1.3">Earn by referring<br>buyers &amp; publishers</h2>'
  +'<p style="color:rgba(255,255,255,.7);font-size:13.5px;line-height:1.65;margin:0 0 16px">Share your unique referral link. When someone signs up with it and completes their first order, your reward is added to your Bonus Balance automatically.</p>'
  +'<div style="background:rgba(255,255,255,.08);border:1px solid rgba(255,255,255,.16);border-radius:12px;padding:12px 14px;display:flex;gap:10px;align-items:center;flex-wrap:wrap">'
  +'<div style="flex:1;min-width:180px"><div style="font-size:10px;font-weight:700;color:rgba(255,255,255,.45);text-transform:uppercase;letter-spacing:.6px;margin-bottom:3px">Your Referral Link</div>'
  +'<div id="uplBuyerRefLink" style="font-size:13px;color:#93c5fd;font-weight:600;word-break:break-all">'+esc(link)+'</div></div>'
  +'<button type="button" onclick="UplReferral.copy(this)" style="background:#4f7cff;color:#fff;border:none;border-radius:9px;padding:10px 18px;font-size:13px;font-weight:700;cursor:pointer;font-family:inherit">📋 Copy Link</button></div>'
  +'<div style="display:flex;gap:8px;margin-top:12px;flex-wrap:wrap">'
  +'<button type="button" onclick="UplReferral.share(\'whatsapp\',\'buyer\')" style="background:rgba(37,211,102,.15);border:1px solid rgba(37,211,102,.35);color:#4ade80;border-radius:8px;padding:8px 14px;font-size:12px;font-weight:700;cursor:pointer;font-family:inherit">Share on WhatsApp</button>'
  +'<button type="button" onclick="UplReferral.share(\'email\',\'buyer\')" style="background:rgba(79,124,255,.15);border:1px solid rgba(79,124,255,.35);color:#93c5fd;border-radius:8px;padding:8px 14px;font-size:12px;font-weight:700;cursor:pointer;font-family:inherit">✉️ Share via Email</button>'
  +'<button type="button" onclick="UplReferral.share(\'linkedin\',\'buyer\')" style="background:rgba(10,102,194,.2);border:1px solid rgba(10,102,194,.35);color:#93c5fd;border-radius:8px;padding:8px 14px;font-size:12px;font-weight:700;cursor:pointer;font-family:inherit">💼 Share on LinkedIn</button>'
  +(navigator.share?'<button type="button" onclick="UplReferral.share(\'native\',\'buyer\')" style="background:rgba(255,255,255,.1);border:1px solid rgba(255,255,255,.3);color:#fff;border-radius:8px;padding:8px 14px;font-size:12px;font-weight:700;cursor:pointer;font-family:inherit">Share…</button>':'')
  +'</div></div>'
  +'<div style="padding:16px">'
  +'<div style="display:grid;grid-template-columns:1fr 1fr;gap:12px" class="upl-ref-cards">'
  +'<div style="background:#fff;border:1px solid #e2e8f0;border-radius:14px;padding:16px"><div style="font-size:20px">🛒</div><div style="font-weight:800;font-size:15px;color:#0f172a;margin:6px 0 2px">Refer a Buyer</div>'
  +'<div style="font-size:22px;font-weight:900;color:#0d9488">5% <span style="font-size:12px;color:#64748b">of first order</span></div>'
  +'<div style="font-size:12.5px;color:#475569;line-height:1.65;margin-top:6px">✓ Paid after their first order is <strong>completed</strong><br>✓ Example: $200 order = <strong>$10 bonus</strong><br>✓ Maximum <strong>$50 per buyer</strong></div></div>'
  +'<div style="background:#fff;border:1px solid #e2e8f0;border-radius:14px;padding:16px"><div style="font-size:20px">👤</div><div style="font-weight:800;font-size:15px;color:#0f172a;margin:6px 0 2px">Refer a Publisher</div>'
  +'<div style="font-size:22px;font-weight:900;color:#4f7cff">$10 <span style="font-size:12px;color:#64748b">per publisher</span></div>'
  +'<div style="font-size:12.5px;color:#475569;line-height:1.65;margin-top:6px">✓ They list at least <strong>1 active site</strong><br>✓ Paid after their <strong>first completed order</strong><br>✓ No limit on referrals</div></div>'
  +'</div>'
  +'<div style="display:grid;grid-template-columns:repeat(4,1fr);gap:10px;margin-top:12px" class="upl-ref-stats">'
  +[['uplBRefTotal','Total Referrals','#4f7cff'],['uplBRefActive','Active','#16a34a'],['uplBRefPending','Pending','#d97706'],['uplBRefEarned','Total Earned','#4f7cff']].map(function(x){
      return '<div style="background:#fff;border:1px solid #e2e8f0;border-radius:14px;padding:14px 8px;text-align:center"><div id="'+x[0]+'" style="font-size:24px;font-weight:900;color:'+x[2]+'">0</div><div style="font-size:11px;color:#64748b;margin-top:3px">'+x[1]+'</div></div>';}).join('')
  +'</div>'
  +'<div style="background:#fff;border:1px solid #e2e8f0;border-radius:14px;padding:16px;margin-top:12px">'
  +'<div style="font-size:13px;font-weight:800;color:#0f172a;text-transform:uppercase;letter-spacing:.5px;margin-bottom:10px">📋 How it works</div>'
  +'<div style="font-size:13px;color:#475569;line-height:1.8"><strong>1.</strong> Copy your link &nbsp; <strong>2.</strong> Share it anywhere &nbsp; <strong>3.</strong> They sign up &amp; complete a first order &nbsp; <strong>4.</strong> Bonus added automatically</div></div>'
  +'<div style="background:#fff;border:1px solid #e2e8f0;border-radius:14px;padding:16px;margin-top:12px">'
  +'<div style="font-size:13px;font-weight:800;color:#0f172a;text-transform:uppercase;letter-spacing:.5px;margin-bottom:10px">📜 Program Terms</div>'
  +'<div style="font-size:12.5px;color:#475569;line-height:1.75">'
  +'• Your link is unique to your account — fake accounts and self-referrals are disqualified and may suspend your account.<br>'
  +'• The person must sign up using your link, otherwise the referral cannot be tracked.<br>'
  +'• Rewards go to your <strong>Bonus Balance</strong> and can be used on orders; withdrawal follows the normal balance rules.<br>'
  +'• Pending or rejected first orders do not qualify.<br>'
  +'• Uplyncio may modify or cancel the program; rewards already credited are not affected.'
  +'</div></div>'
  +'<button type="button" onclick="UplReferral.closeBuyer()" style="width:100%;margin-top:14px;background:#0f172a;color:#fff;border:none;border-radius:11px;padding:13px;font-size:14px;font-weight:700;cursor:pointer;font-family:inherit">← Back</button>'
  +'</div></div>'
  +'<style>@media(max-width:560px){#uplBuyerReferral .upl-ref-cards{grid-template-columns:1fr!important}#uplBuyerReferral .upl-ref-stats{grid-template-columns:1fr 1fr!important}}</style>';
  document.body.appendChild(wrap);
  wrap.addEventListener('click',function(e){if(e.target===wrap)closeBuyerReferral();});
  document.body.style.overflow='hidden';
  paintStats({total:'uplBRefTotal',active:'uplBRefActive',pending:'uplBRefPending',earned:'uplBRefEarned'});
}
function closeBuyerReferral(){
  var w=document.getElementById('uplBuyerReferral');
  if(w)w.remove();
  document.body.style.overflow='';
}
capture();
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',claim);else claim();
setTimeout(claim,4000);
window.UplReferral={codeFor:codeFor,myCode:myCode,myLink:myLink,copy:copy,share:share,
  stats:stats,paintStats:paintStats,claim:claim,openBuyer:openBuyerReferral,closeBuyer:closeBuyerReferral};
})();
