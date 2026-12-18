/* Uplyncio site ownership claim system (2026-12-12)
   Real owner can claim a domain listed by another publisher by proving
   ownership: DNS TXT record, meta tag / verification file, or domain email.
   Bilal 18 Dec 2026: system khud proof check kare ga — verified owner
   approve + apni price, proof na mile to contributor compete price. */
(function(){
'use strict';
var SB='https://ridafwpazwqjhimecyyl.supabase.co';
var KEY='sb_publishable_WU1giuRq6nM-GbGhZZGJxg_dnWSwYS3';
function norm(v){return String(v||'').trim().toLowerCase().replace(/^https?:\/\//,'').replace(/^www\./,'').split('/')[0].split('?')[0].replace(/\.+$/,'');}
function esc(s){return String(s==null?'':s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;');}
function headers(){var t='';try{t=localStorage.getItem('uplyncio_access_token')||'';}catch(e){}return {'apikey':KEY,'Authorization':'Bearer '+(t||KEY),'Content-Type':'application/json'};}
function me(){try{var u=JSON.parse(localStorage.getItem('uplyncio_user')||'{}');return {id:localStorage.getItem('uplyncio_currentUid')||u.id||'',email:u.email||'',name:u.name||''};}catch(e){return {id:'',email:'',name:''};}}
function genCode(){var c='ABCDEFGHJKLMNPQRSTUVWXYZ23456789',s='';for(var i=0;i<8;i++)s+=c[Math.floor(Math.random()*c.length)];return 'uplyncio-ownership-'+s.toLowerCase();}

/* ── Automated proof checks (best effort from browser) ── */
async function checkDns(domain,code){
  try{
    var r=await fetch('https://dns.google/resolve?name='+encodeURIComponent('_uplyncio.'+domain)+'&type=TXT');
    var d=await r.json();
    var ans=(d.Answer||[]).map(function(a){return String(a.data||'').replace(/"/g,'');});
    if(ans.some(function(x){return x.indexOf(code)>-1;}))return {ok:true,note:'DNS TXT record found at _uplyncio.'+domain};
    var r2=await fetch('https://dns.google/resolve?name='+encodeURIComponent(domain)+'&type=TXT');
    var d2=await r2.json();
    var ans2=(d2.Answer||[]).map(function(a){return String(a.data||'').replace(/"/g,'');});
    if(ans2.some(function(x){return x.indexOf(code)>-1;}))return {ok:true,note:'DNS TXT record found on '+domain};
    return {ok:false,note:'DNS TXT code not found yet (DNS can take time to update)'};
  }catch(e){return {ok:false,note:'DNS check could not run: '+e.message};}
}
async function checkMetaFile(domain,code,method){
  var url=method==='file'?('https://'+domain+'/uplyncio-ownership.txt'):('https://'+domain+'/');
  try{
    var r=await fetch(url,{mode:'cors'});
    var t=await r.text();
    if(t.indexOf(code)>-1)return {ok:true,note:(method==='file'?'Verification file':'Meta tag')+' found at '+url};
    return {ok:false,note:'Code not found at '+url+' yet'};
  }catch(e){
    /* Most sites block cross-origin reads — admin verifies manually via the link. */
    return {ok:false,manual:true,note:'Automatic check blocked by the website (CORS). Admin will open '+url+' and verify manually.'};
  }
}
function checkEmail(domain,email){
  var d=String(email||'').split('@')[1]||'';
  if(norm(d)===domain)return {ok:true,note:'Claimant email is on the domain: '+email};
  return {ok:false,note:'Claimant email ('+email+') is not on '+domain+' — admin must confirm a domain email reply.'};
}
async function runCheck(claim){
  if(claim.method==='dns')return checkDns(claim.domain,claim.code);
  if(claim.method==='meta'||claim.method==='file')return checkMetaFile(claim.domain,claim.code,claim.method);
  if(claim.method==='email')return checkEmail(claim.domain,claim.claimant_email);
  return {ok:false,note:'Unknown method'};
}

/* ═══════════ PUBLISHER SIDE ═══════════ */
function modal(html){
  var old=document.getElementById('uplClaimModal');if(old)old.remove();
  var w=document.createElement('div');w.id='uplClaimModal';
  w.style.cssText='position:fixed;inset:0;background:rgba(6,18,31,.62);z-index:10000;display:flex;align-items:center;justify-content:center;padding:16px';
  w.innerHTML='<div style="background:#fff;border-radius:16px;max-width:640px;width:100%;max-height:90vh;overflow:auto;padding:24px;font-family:inherit;color:#0f172a;box-shadow:0 24px 60px rgba(0,0,0,.35)">'+html+'</div>';
  w.addEventListener('click',function(e){if(e.target===w)w.remove();});
  document.body.appendChild(w);return w;
}
window.uplClaimOwnership=function(prefill,opts){
  opts=opts||{};var _done=false;function done(v){if(_done)return;_done=true;if(opts.onDone)opts.onDone(!!v);}
  var u=me();
  if(!u.email){alert('Please sign in to your publisher account first, then claim ownership.');return;}
  var code=genCode();
  var inp='width:100%;padding:11px;border:1px solid #cbd5e1;border-radius:9px;margin:6px 0 14px;font-size:15px;box-sizing:border-box;font-family:inherit';
  var w=modal('<h3 style="margin:0 0 10px;font-size:20px">👑 '+(opts.title||'Verify ownership of your site')+'</h3>'
  +'<p style="font-size:14px;color:#475569;line-height:1.6">'+(opts.intro||'Prove you are the real owner of this site. A verified owner is preferred over a contributor: after admin approval the listing stays with the owner and any contributor listing for the same domain is removed. Choose one proof method, add your unique code, then submit.')+'</p>'
  +'<label style="font-size:13px;font-weight:700">Your domain</label>'
  +'<input id="uplClaimDomain" type="text" placeholder="yoursite.com" value="'+esc(norm(prefill||''))+'" '+(opts.lockDomain?'readonly ':'')+'style="'+inp+'">'
  +'<label style="font-size:13px;font-weight:700">Your price for this site ($) — optional</label>'
  +'<input id="uplClaimPrice" type="number" min="1" step="1" placeholder="e.g. 40" value="'+esc(opts.price||'')+'" style="'+inp+'">'
  +'<label style="font-size:13px;font-weight:700">Proof method</label>'
  +'<div id="uplClaimMethods" style="margin:8px 0 6px;font-size:14px;line-height:2">'
  +'<label style="display:block;cursor:pointer"><input type="radio" name="uplClaimMethod" value="dns" checked> <strong>DNS TXT record</strong> (recommended)</label>'
  +'<label style="display:block;cursor:pointer"><input type="radio" name="uplClaimMethod" value="meta"> <strong>Meta tag</strong> on homepage</label>'
  +'<label style="display:block;cursor:pointer"><input type="radio" name="uplClaimMethod" value="file"> <strong>Verification file</strong> on website</label>'
  +'<label style="display:block;cursor:pointer"><input type="radio" name="uplClaimMethod" value="email"> <strong>Domain email</strong> (your account email must be @yourdomain)</label></div>'
  +'<div id="uplClaimHow" style="background:#f0fdfa;border:1px solid #99f6e4;border-radius:10px;padding:12px 14px;font-size:13.5px;line-height:1.65;color:#134e4a;margin-bottom:14px"></div>'
  +'<div id="uplClaimMsg" style="font-size:13.5px;line-height:1.6;margin-bottom:12px"></div>'
  +'<div style="display:flex;gap:10px;flex-wrap:wrap"><button id="uplClaimCheck" style="background:#0b1b2e;color:#fff;border:none;border-radius:9px;padding:11px 18px;font-weight:700;cursor:pointer;font-family:inherit">Check my proof</button>'
  +'<button id="uplClaimSubmit" style="background:#0f766e;color:#fff;border:none;border-radius:9px;padding:11px 18px;font-weight:700;cursor:pointer;font-family:inherit">Submit claim</button>'
  +'<button id="uplClaimSkip" style="background:#e2e8f0;color:#0f172a;border:none;border-radius:9px;padding:11px 18px;font-weight:700;cursor:pointer;font-family:inherit">'+(opts.skipLabel||'Close')+'</button></div>');
  document.getElementById('uplClaimSkip').onclick=function(){w.remove();done(false);};
  w.addEventListener('click',function(e){if(e.target===w)done(false);});
  function method(){var r=w.querySelector('input[name=uplClaimMethod]:checked');return r?r.value:'dns';}
  function domain(){return norm(document.getElementById('uplClaimDomain').value);}
  function how(){
    var d=domain()||'yourdomain.com',m=method(),h='';
    if(m==='dns')h='Add a <strong>TXT record</strong> in your DNS:<br>Name: <code>_uplyncio.'+esc(d)+'</code> (or just <code>_uplyncio</code>)<br>Value: <code>'+code+'</code><br>DNS updates can take a few minutes to a few hours.';
    else if(m==='meta')h='Add this tag inside the <code>&lt;head&gt;</code> of your homepage:<br><code>&lt;meta name="uplyncio-ownership" content="'+code+'"&gt;</code>';
    else if(m==='file')h='Create a file at <code>https://'+esc(d)+'/uplyncio-ownership.txt</code> containing only:<br><code>'+code+'</code>';
    else h='Your Uplyncio account email must be on your domain (for example <code>you@'+esc(d)+'</code>). You are signed in as <strong>'+esc(u.email)+'</strong>. If that is not a domain email, choose DNS, meta tag or file instead — or sign in with your domain email.';
    document.getElementById('uplClaimHow').innerHTML=h;
  }
  w.querySelectorAll('input[name=uplClaimMethod]').forEach(function(r){r.onchange=how;});
  document.getElementById('uplClaimDomain').addEventListener('input',how);
  how();
  document.getElementById('uplClaimCheck').onclick=async function(){
    var msg=document.getElementById('uplClaimMsg');
    if(!domain()){msg.innerHTML='<span style="color:#b91c1c;font-weight:700">Enter your domain first.</span>';return;}
    msg.textContent='Checking…';
    var res=await runCheck({domain:domain(),code:code,method:method(),claimant_email:u.email});
    msg.innerHTML=res.ok?'<span style="color:#047857;font-weight:800">✅ Proof verified: '+esc(res.note)+' Submit to get owner approval.</span>':'<span style="color:#b91c1c;font-weight:700">❌ Ownership not verified: '+esc(res.note)+' Add the proof and check again, or continue as a Contributor at a compete price.</span>';
  };
  document.getElementById('uplClaimSubmit').onclick=async function(){
    var msg=document.getElementById('uplClaimMsg'),d=domain();
    if(!d||d.indexOf('.')<1){msg.innerHTML='<span style="color:#b91c1c;font-weight:700">Enter a valid domain.</span>';return;}
    var btn=this;btn.disabled=true;btn.textContent='Submitting…';
    var check=await runCheck({domain:d,code:code,method:method(),claimant_email:u.email});
    var claim={domain:d,claimant_id:u.id||null,claimant_email:u.email,claimant_name:u.name||null,
      method:method(),code:code,price:parseFloat(document.getElementById('uplClaimPrice').value)||null,
      status:check.ok?'approved':'pending',proof_status:check.ok?'verified':'unverified',proof_note:check.note};
    var saved=false,tableMissing=false;
    try{
      var h=headers();h['Prefer']='return=minimal';
      var r=await fetch(SB+'/rest/v1/ownership_claims',{method:'POST',headers:h,body:JSON.stringify(claim)});
      saved=r.ok;if(r.status===404||r.status===400)tableMissing=true;
    }catch(e){}
    try{var q=JSON.parse(localStorage.getItem('uplyncio_ownership_claims')||'[]');q.push(Object.assign({at:new Date().toISOString()},claim));localStorage.setItem('uplyncio_ownership_claims',JSON.stringify(q.slice(-20)));}catch(e){}
    if(window.UplyncioEmail){
      UplyncioEmail.queue('admin_ownership_claim',UplyncioEmail.adminEmail,
        {name:'Admin',site_url:d,claimant_email:u.email,method:claim.method,code:code,proof_status:claim.proof_status,proof_note:check.note,price:claim.price?('$'+claim.price):'—'});
      UplyncioEmail.queue('ownership_claim_submitted',u.email,
        {name:u.name||'Publisher',site_url:d,method:claim.method,code:code,proof_status:claim.proof_status});
    }
    if(check.ok){
      window._uplOwnershipVerified=d;
      msg.innerHTML='<span style="color:#047857;font-weight:800">✅ Ownership verified — you are approved as the owner of '+esc(d)+'.</span><br><span style="color:#475569">You can list this site at your own price. Keep your proof ('+esc(claim.method)+') in place.</span>';
      btn.textContent='Owner approved ✓';
      if(opts.onDone){setTimeout(function(){w.remove();done(true);},900);}
    }else{
      /* Proof nahi mila: owner approve nahi — contributor compete price */
      msg.innerHTML='<span style="color:#b91c1c;font-weight:800">❌ Ownership not verified for '+esc(d)+'.</span><br><span style="color:#475569">'+esc(check.note)+' You are not approved as owner yet, so please add this site <strong>as a Contributor at a compete price</strong> — lower than the existing listing price. If you are the real owner, add the proof above and check again.</span>';
      btn.disabled=false;btn.textContent='Check proof again';
      var skip=document.getElementById('uplClaimSkip');
      if(skip&&opts.onDone)skip.textContent='Continue as Contributor';
    }
  };
};
window.uplVerifyOwnership=function(domain,price,onDone){
  window.uplClaimOwnership(domain,{lockDomain:true,price:price||'',title:'Verify ownership of your site',
    skipLabel:onDone?'Skip — add as Contributor':'Close',onDone:onDone||null});
};
/* Entry points on publisher page */
function publisherInit(){/* Ownership option is NOT shown at URL/add step (2026-12-15): it appears after site details when Owner is selected, and as Verify ownership in each dashboard site dropdown. */}

/* ═══════════ ADMIN SIDE ═══════════ */
var _claims=[];
async function loadClaims(){
  var tb=document.getElementById('claimsTbody');if(!tb)return;
  tb.innerHTML='<tr><td colspan="7" class="empty">Loading claims...</td></tr>';
  try{
    var r=await fetch(SB+'/rest/v1/ownership_claims?select=*&order=created_at.desc&limit=200',{headers:headers()});
    if(!r.ok)throw new Error('HTTP '+r.status);
    _claims=await r.json();
  }catch(e){
    tb.innerHTML='<tr><td colspan="7" class="empty">Claims table not ready yet ('+esc(e.message)+'). Run OWNERSHIP_CLAIMS.sql in Supabase SQL Editor, then reload. Claims submitted meanwhile arrive by admin email.</td></tr>';
    return;
  }
  if(!_claims.length){tb.innerHTML='<tr><td colspan="7" class="empty">No ownership claims yet.</td></tr>';return;}
  tb.innerHTML=_claims.map(function(c,i){
    var proof=c.proof_status==='verified'?'<span style="color:#047857;font-weight:800">✅ verified</span>':'<span style="color:#b45309;font-weight:700">⏳ unverified</span>';
    var acts=c.status==='pending'
      ?'<button onclick="uplClaimVerify('+i+')" class="btn btn-ghost" style="padding:4px 10px;font-size:11px;margin-right:4px">🔍 Verify</button>'
       +'<button onclick="uplClaimDecide('+i+',true)" class="btn btn-success" style="padding:4px 10px;font-size:11px;margin-right:4px">✅ Approve &amp; transfer</button>'
       +'<button onclick="uplClaimDecide('+i+',false)" style="padding:4px 10px;font-size:11px;background:#fee2e2;color:#991b1b;border:none;border-radius:6px;cursor:pointer;font-weight:700">Reject</button>'
      :'<span style="font-weight:800;color:'+(c.status==='approved'?'#047857':'#991b1b')+'">'+esc(c.status)+'</span>';
    return '<tr><td><strong>'+esc(c.domain)+'</strong><br><span style="font-size:11px;color:#64748b">'+esc(c.created_at?new Date(c.created_at).toLocaleString('en-GB'):'')+'</span></td>'
      +'<td>'+esc(c.claimant_name||'')+'<br><span style="font-size:11px;color:#64748b">'+esc(c.claimant_email)+'</span></td>'
      +'<td>'+esc(c.method)+'<br><code style="font-size:11px">'+esc(c.code)+'</code></td>'
      +'<td>'+proof+'<br><span style="font-size:11px;color:#64748b" id="claimNote'+i+'">'+esc(c.proof_note||'')+'</span></td>'
      +'<td>'+(c.price?('$'+c.price):'—')+'</td><td>'+esc(c.status)+'</td><td>'+acts+'</td></tr>';
  }).join('');
}
window.uplClaimVerify=async function(i){
  var c=_claims[i];if(!c)return;
  var note=document.getElementById('claimNote'+i);if(note)note.textContent='Checking…';
  var res=await runCheck(c);
  c.proof_status=res.ok?'verified':'unverified';c.proof_note=res.note;
  try{await fetch(SB+'/rest/v1/ownership_claims?id=eq.'+encodeURIComponent(c.id),{method:'PATCH',headers:headers(),body:JSON.stringify({proof_status:c.proof_status,proof_note:c.proof_note})});}catch(e){}
  if(typeof toast==='function')toast(res.ok?'✅ Proof verified for '+c.domain:'⏳ Not verified: '+res.note,res.ok?'#16a34a':'#b45309');
  loadClaims();
};
window.uplClaimDecide=async function(i,approve){
  var c=_claims[i];if(!c)return;
  var reason='';
  if(!approve){reason=prompt('Reason for rejecting the claim for '+c.domain+'?','Ownership proof could not be verified.');if(reason===null)return;}
  else if(!confirm('Approve claim and transfer '+c.domain+' to '+c.claimant_email+'?'))return;
  /* Find current listing rows + old publisher */
  var rows=[];
  try{
    var variants=[c.domain,'www.'+c.domain];
    var r=await fetch(SB+'/rest/v1/publisher_sites?select=id,domain,publisher_id,publisher_email,publisher_name,price,status&domain=in.('+variants.map(function(d){return '"'+d+'"';}).join(',')+')&limit=100',{headers:headers()});
    rows=await r.json();if(!Array.isArray(rows))rows=[];
  }catch(e){}
  rows=rows.filter(function(x){return norm(x.domain)===c.domain;});
  var _team=['uplyncio_team_official','ae12d527-68b2-495a-9d7e-c2b52db58b59'];
  if(approve&&rows.some(function(x){return _team.indexOf(String(x.publisher_id||''))>-1||String(x.publisher_email||'').toLowerCase()==='info@uplyncio.com';})){
    alert('This is an official Uplyncio (info@) listing — it stays first and is never transferred. The verified owner listing can be approved separately in review.');
    return;
  }
  var oldEmails={};rows.forEach(function(x){if(x.publisher_email&&x.publisher_email.toLowerCase()!==String(c.claimant_email).toLowerCase())oldEmails[x.publisher_email]=x.publisher_name||'Publisher';});
  if(approve){
    if(!rows.length){alert('No listing found for '+c.domain+' — nothing to transfer. Claim marked approved anyway? Cancel and check.');return;}
    rows.sort(function(a,b){return (parseFloat(a.price)||0)-(parseFloat(b.price)||0);});
    var target=rows[0];
    var patch={publisher_id:c.claimant_id||target.publisher_id,publisher_email:c.claimant_email,publisher_name:c.claimant_name||target.publisher_name,domain:c.domain,role:'Owner'}; /* verified owner preferred: contributor rows for this domain are deleted below */
    if(c.price)patch.price=c.price;
    var h=headers();h['Prefer']='return=representation';
    var pr=await fetch(SB+'/rest/v1/publisher_sites?id=eq.'+encodeURIComponent(target.id),{method:'PATCH',headers:h,body:JSON.stringify(patch)});
    if(!pr.ok){alert('Transfer failed (HTTP '+pr.status+'). Claim left pending.');return;}
    for(var k=1;k<rows.length;k++){try{await fetch(SB+'/rest/v1/publisher_sites?id=eq.'+encodeURIComponent(rows[k].id),{method:'DELETE',headers:headers()});}catch(e){}}
  }
  try{await fetch(SB+'/rest/v1/ownership_claims?id=eq.'+encodeURIComponent(c.id),{method:'PATCH',headers:headers(),body:JSON.stringify({status:approve?'approved':'rejected',admin_note:reason||null,decided_at:new Date().toISOString()})});}catch(e){}
  if(window.UplyncioEmail){
    var key=approve?'ownership_claim_approved':'ownership_claim_rejected';
    UplyncioEmail.queue(key,c.claimant_email,{name:c.claimant_name||'Publisher',site_url:c.domain,method:c.method,reason:reason||'Ownership proof verified by admin.',price:c.price?('$'+c.price):'—'});
    Object.keys(oldEmails).forEach(function(em){
      UplyncioEmail.queue(key,em,{name:oldEmails[em],site_url:c.domain,method:c.method,
        reason:approve?'The verified real owner claimed this site, so the listing moved to the owner account.':'An ownership claim for this site was reviewed and rejected, so your listing stays as it is.',
        price:'—'});
    });
  }
  if(typeof toast==='function')toast(approve?'✅ '+c.domain+' transferred to owner':'Claim rejected for '+c.domain,approve?'#16a34a':'#991b1b');
  loadClaims();
};
function adminInit(){
  var sidebar=document.querySelector('.sidebar');
  if(!sidebar||document.getElementById('page-claims'))return;
  var nav=document.createElement('div');nav.className='nav-item';nav.id='claimsNav';
  nav.innerHTML='<span class="icon">👑</span> Ownership Claims';
  nav.onclick=function(){showClaimsPage(nav);};
  var sitesNav=null;
  sidebar.querySelectorAll('.nav-item').forEach(function(n){if(n.textContent.indexOf('Sites')>-1&&!sitesNav)sitesNav=n;});
  if(sitesNav&&sitesNav.parentElement)sitesNav.parentElement.insertBefore(nav,sitesNav.nextSibling);
  else sidebar.appendChild(nav);
  var main=document.querySelector('.main');if(!main)return;
  var page=document.createElement('div');page.id='page-claims';page.className='page';
  page.innerHTML='<div class="header"><div class="page-title">👑 Ownership Claims</div><button class="btn btn-ghost" id="claimsRefresh">🔄 Refresh</button></div>'
    +'<p style="padding:0 4px 12px;font-size:13px;color:#64748b;line-height:1.6">Real owners claiming a domain listed by another publisher. Verify the proof (DNS TXT / meta tag / file / domain email), then approve to transfer the listing to the owner. Both publishers get an email either way.</p>'
    +'<div class="card"><div style="overflow-x:auto"><table><thead><tr><th>Domain</th><th>Claimant</th><th>Method / Code</th><th>Proof</th><th>Price</th><th>Status</th><th>Actions</th></tr></thead><tbody id="claimsTbody"><tr><td colspan="7" class="empty">Loading claims...</td></tr></tbody></table></div></div>';
  main.appendChild(page);
  document.getElementById('claimsRefresh').onclick=loadClaims;
  function showClaimsPage(el){
    document.querySelectorAll('.page').forEach(function(p){p.classList.remove('active');});
    document.querySelectorAll('.nav-item').forEach(function(n){n.classList.remove('active');});
    page.classList.add('active');if(el)el.classList.add('active');
    loadClaims();
  }
  window.uplShowClaims=showClaimsPage;
}
function init(){publisherInit();adminInit();}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',init);else init();
setTimeout(init,1200);
})();
