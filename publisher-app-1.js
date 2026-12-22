/* publisher inline block 221186 */
/* Branded email wrapper (Bilal 22 Dec 2026): sites notifications bhi confirm-email
   template jaisi — logo header, teal accent, icon circle, branded footer. */
window._uplBrandedEmail=function(title,icon,label,bodyHtml){
var F='Segoe UI,Helvetica,Arial,sans-serif';
var social=[['linkedin','https://www.linkedin.com/company/uplyncio','LinkedIn'],['x','https://x.com/uplyncio','X'],['facebook','https://www.facebook.com/profile.php?id=61579091653953','Facebook'],['instagram','https://www.instagram.com/uplyncio','Instagram'],['youtube','https://www.youtube.com/@uplyncio','YouTube'],['pinterest','https://www.pinterest.com/uplyncio/','Pinterest'],['tiktok','https://www.tiktok.com/@uplyncio1','TikTok']].map(function(x){return '<a href="'+x[1]+'" title="'+x[2]+'" style="display:inline-block;margin-left:6px;text-decoration:none"><img src="https://uplyncio.com/emails/icons/'+x[0]+'.png" width="34" height="34" alt="'+x[2]+'" style="display:block;width:34px;height:34px;border:0"></a>';}).join('');
return '<div style="margin:0;background:#e8eef7;padding:24px 12px;font-family:'+F+'"><table role="presentation" width="100%" cellpadding="0" cellspacing="0"><tr><td align="center">'
+'<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="max-width:600px;background:#fff;border:1px solid #cbd9ec;border-radius:16px;overflow:hidden;box-shadow:0 8px 28px rgba(11,27,46,.12)">'
+'<tr><td style="background:#06121f;padding:22px 28px;border-bottom:4px solid #2ee6c8"><table cellpadding="0" cellspacing="0"><tr><td valign="middle"><img src="https://uplyncio.com/emails/logo-email-old.png" width="52" height="52" alt="Uplyncio logo" style="display:block;width:52px;height:52px;border:0"></td><td valign="middle" style="padding-left:10px;color:#fff;font:900 26px '+F+'">Uply<span style="color:#2ee6c8">ncio</span><div style="color:#c7d5ea;font:600 11px '+F+';letter-spacing:1.6px;text-transform:uppercase;margin-top:3px">Guest posting marketplace</div></td></tr></table></td></tr>'
+'<tr><td style="padding:30px 28px"><h1 style="color:#0b1b2e;font:800 26px/1.25 '+F+';margin:0 0 12px">'+title+'</h1>'
+'<div style="text-align:center;margin:6px 0 18px"><span style="display:inline-block;width:64px;height:64px;line-height:64px;border-radius:50%;background:#ecfdf8;border:2px solid #0ea5a4;font-size:30px">'+icon+'</span><div style="margin-top:8px;color:#0ea5a4;font:800 11px '+F+';letter-spacing:1.8px;text-transform:uppercase">'+label+'</div></div>'
+bodyHtml
+'<p style="margin:24px 0 6px"><a href="https://uplyncio.com/publisher.html" style="display:inline-block;background:#14d8b5;color:#03231b;text-decoration:none;font:800 15px '+F+';padding:14px 22px;border-radius:10px">Open your dashboard \u2192</a></p>'
+'<p style="color:#64748b;font:400 13px/1.6 '+F+'">Need help? Contact <a href="mailto:info@uplyncio.com" style="color:#047857;font-weight:700">info@uplyncio.com</a>.</p></td></tr>'
+'<tr><td style="background:#06121f;padding:20px 28px;color:#c7d5ea;font:400 12px/1.6 '+F+'"><table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="margin-bottom:12px"><tr><td valign="middle"><table cellpadding="0" cellspacing="0" role="presentation"><tr><td valign="middle"><img src="https://uplyncio.com/emails/logo-email-old.png" width="46" height="46" alt="Uplyncio logo" style="display:block;width:46px;height:46px;border:0"></td><td valign="middle" style="padding-left:9px;color:#fff;font:900 23px '+F+'">Uply<span style="color:#2ee6c8">ncio</span><div style="color:#c7d5ea;font:600 10px '+F+';letter-spacing:1.5px;text-transform:uppercase;margin-top:2px">Guest posting marketplace</div></td></tr></table></td><td valign="middle" align="right">'+social+'</td></tr></table>Premium guest posting and link building marketplace.<br><a href="https://uplyncio.com/?home" style="color:#2ee6c8">Home</a> \u00b7 <a href="https://uplyncio.com/buyer.html" style="color:#2ee6c8">Marketplace</a> \u00b7 <a href="https://uplyncio.com/publisher.html" style="color:#2ee6c8">Publisher</a> \u00b7 <a href="https://uplyncio.com/blog.html" style="color:#2ee6c8">Blog</a><br>\u00a9 2026 Uplyncio \u00b7 <a href="mailto:info@uplyncio.com" style="color:#2ee6c8">info@uplyncio.com</a></td></tr>'
+'</table></td></tr></table></div>';
};


// Auto-save sites whenever user navigates
document.addEventListener('visibilitychange', function(){
if(document.hidden){ saveSites(); }
});
window.addEventListener('beforeunload', function(){ saveSites(); });

// Add aur Edit alag flows hain: Edit save/cancel par dashboard, Add hamesha blank form se start.
function setSingleSiteFormMode(isEdit){
window._siteFormMode=isEdit?'edit':'add';
var crumb=document.getElementById('siteFormCrumbLink');
var current=document.getElementById('siteFormCrumbCurrent');
var subtitle=document.getElementById('siteFormSubtitle');
var back=document.getElementById('siteFormBackBtn');
var submitBtn=document.getElementById('siteFormSubmitBtn');
var progress=document.getElementById('siteFormProgress');
if(crumb){crumb.textContent=isEdit?'Edit website':'Add website(s)';crumb.onclick=isEdit?function(){cancelSiteEdit();}:function(){go(3);};}
if(current)current.textContent=isEdit?'Edit your website info':'Add your website info';
if(subtitle)subtitle.textContent=isEdit?'Update your details, then save to return to your dashboard':'Fill in all details to complete your listing';
if(back)back.innerHTML=isEdit?'&#8592; Back to Dashboard':'&#8592; Back';
if(submitBtn)submitBtn.innerHTML=isEdit?'Save Changes':'Next &#8594;';
if(progress)progress.style.width=isEdit?'100%':'75%';
}
function resetSingleSiteForm(){
window._editingId=null;
window._uplOwnershipResolved='';window._uplOwnershipSubmitted=false;
var urlIn=document.getElementById('urlIn');if(urlIn)urlIn.value='';
var du=document.getElementById('du');if(du)du.textContent='yoursite.com';
document.querySelectorAll('.ic2 .fi,.pi-w input').forEach(function(el){el.value='';el.style.borderColor='';el.style.background='';el.style.boxShadow='';el.removeAttribute('aria-invalid');});
var req=document.getElementById('specialRequirements')||document.querySelector('textarea.ta');
if(req){req.value='';req.style.borderColor='';req.style.background='';req.style.boxShadow='';}
document.querySelectorAll('input[name="siteRole"]').forEach(function(r){r.checked=false;});
['role-owner-lbl','role-contrib-lbl'].forEach(function(id){var l=document.getElementById(id);if(l){l.style.borderColor='var(--br)';l.style.background='';}});
document.querySelectorAll('input[name="lt"]').forEach(function(r,i){r.checked=(i===0);var l=r.closest('.ro');if(l){l.classList.toggle('sel',i===0);l.style.borderColor='';l.style.background='';}});
document.querySelectorAll('.wc').forEach(function(w,i){w.classList.toggle('on',i===0);});
var ml=document.getElementById('maxLinksSel');if(ml)ml.value='';
var linksBox=document.getElementById('links');
if(linksBox)linksBox.innerHTML='<div class="lr"><input class="lf" type="url" placeholder="https://yoursite.com/article-title" oninput="validateSampleLink(this)"><button class="la" onclick="addL()">+</button></div>';
var lerr=document.getElementById('linksError');if(lerr)lerr.style.display='none';
var lv=document.getElementById('langVal'),cv=document.getElementById('countryVal'),cd=document.getElementById('catsDisplay');
if(lv)lv.textContent='English';if(cv)cv.textContent='USA';if(cd)cd.innerHTML='';
if(typeof clearUrlError==='function')clearUrlError();
setSingleSiteFormMode(false);
}
function cancelSiteEdit(){
window._editingId=null;
setSingleSiteFormMode(false);
if(typeof showMain==='function')showMain();else go(1);
}
function siteFormBack(){
if(window._siteFormMode==='edit'||window._editingId)cancelSiteEdit();
else go(3);
}
function go(n){
if(n===2&&typeof resetSingleSiteForm==='function')resetSingleSiteForm();
// Only save step if it is a real navigation (not init)
if(n>1) saveState("main",{step:n});
else saveState("main",{step:1});
for(var i=1;i<=5;i++){
var e=document.getElementById('s'+i);
if(e) e.style.display=(i==n)?'block':'none';
}
// Always render sites on step 1 so empty state shows
if(n===1 && typeof renderSites==='function') renderSites();
window.scrollTo(0,0);
}
// Initialization handled by DOMContentLoaded above
function stab(el,id){
document.querySelectorAll('.utab').forEach(function(t){t.classList.remove('on');});
['t1','t2','t3','t4'].forEach(function(t){var e=document.getElementById(t);if(e)e.style.display='none';});
el.classList.add('on');
var e=document.getElementById(id);
if(e) e.style.display='block';
if(id==='t2') renderRecentUploads();
}
function spt(el,id){
document.querySelectorAll('.utab').forEach(function(t){t.classList.remove('on');});
['pa','pl'].forEach(function(t){var e=document.getElementById(t);if(e)e.style.display='none';});
el.classList.add('on');
var e=document.getElementById(id);
if(e) e.style.display='block';
}
function clearUrlError(){
var input=document.getElementById('urlIn');
var wrap=document.getElementById('urlWrap');
var err=document.getElementById('urlInError');
if(input){input.style.background='';input.removeAttribute('aria-invalid');}
if(wrap){wrap.style.borderColor='';wrap.style.boxShadow='';}
if(err)err.style.display='none';
}
function next3(){
var input=document.getElementById('urlIn');
var v=input.value.trim();
var domainCheck=v.replace(/https?:\/\//i,'').replace(/^www\./i,'').replace(/\/.*$/,'').trim();
if(!domainCheck){
var wrap=document.getElementById('urlWrap');
var err=document.getElementById('urlInError');
input.style.background='#fef2f2';
input.setAttribute('aria-invalid','true');
if(wrap){wrap.style.borderColor='#ef4444';wrap.style.boxShadow='0 0 0 3px rgba(239,68,68,.15)';}
if(err){err.textContent='Add your site';err.style.display='block';}
input.focus();
return;
}
var fakeReason=_uplFakeDomainReason(domainCheck);
if(fakeReason){
var wrap2=document.getElementById('urlWrap');
var err2=document.getElementById('urlInError');
input.style.background='#fef2f2';
input.setAttribute('aria-invalid','true');
if(wrap2){wrap2.style.borderColor='#ef4444';wrap2.style.boxShadow='0 0 0 3px rgba(239,68,68,.15)';}
if(err2){err2.textContent=fakeReason;err2.style.display='block';}
input.focus();
return;
}
var ownDup=_uplOwnDuplicate(domainCheck,window._siteFormMode==='edit'?window._editingId:null);
if(ownDup){
var wrap3=document.getElementById('urlWrap');
var err3=document.getElementById('urlInError');
input.style.background='#fef2f2';
input.setAttribute('aria-invalid','true');
if(wrap3){wrap3.style.borderColor='#ef4444';wrap3.style.boxShadow='0 0 0 3px rgba(239,68,68,.15)';}
if(err3){err3.textContent=_uplAlreadyAddedReason();err3.style.display='block';}
input.focus();
return;
}
clearUrlError();
var clean=v.replace(/https?:\/\//,'').replace(/\/.*$/,'');
var d=document.getElementById('du');
if(d) d.textContent=clean;
autoDetect(clean);
go(4);
}
function addL(){
var d=document.createElement('div');
d.className='lr';
d.innerHTML='<input class="lf" type="url" placeholder="https://yoursite.com/article" oninput="validateSampleLink(this)"><button class="lrm" onclick="this.parentElement.remove()">-</button>';
document.getElementById('links').appendChild(d);
// Focus new input
var inp=d.querySelector('input');
if(inp) inp.focus();
}
function _hostOf(v){
var h=String(v||'').toLowerCase().trim().replace(/^https?:\/\//,'').replace(/^[^@]*@/,'').split('/')[0].split('?')[0].split('#')[0].split(':')[0].replace(/^www\./,'').replace(/\.+$/,'');
return h;
}
function sampleMatchesDomain(siteUrl, sampleUrl){
if(!sampleUrl||!String(sampleUrl).trim()) return true;
var site=_hostOf(siteUrl), sample=_hostOf(sampleUrl);
if(!site||!sample) return false;
return sample===site || sample.endsWith('.'+site) || site.endsWith('.'+sample);
}
function sampleMismatchReason(siteUrl, sampleUrl){
return 'Sample post rejected: sample domain "'+_hostOf(sampleUrl)+'" does not match the site domain "'+_hostOf(siteUrl)+'". The sample post must be a link from '+_hostOf(siteUrl)+' itself.';
}
function validateSampleLink(input){
var siteUrl = document.getElementById('urlIn')?document.getElementById('urlIn').value:'';
var val = input.value.trim();
var err=document.getElementById('linksError');
if(!_hostOf(siteUrl) || !val){
input.style.borderColor=''; input.style.background='';
if(err) err.style.display='none';
return;
}
if(!sampleMatchesDomain(siteUrl,val)){
input.style.borderColor='#ef4444';
input.style.background='#fef2f2';
if(err){ err.textContent='⚠️ '+sampleMismatchReason(siteUrl,val); err.style.display='block'; }
} else {
input.style.borderColor='#16a34a';
input.style.background='#f0fdf4';
if(err) err.style.display='none';
}
}
function validateAllSampleLinks(){
var siteUrl = document.getElementById('urlIn')?document.getElementById('urlIn').value:'';
if(!_hostOf(siteUrl)) return true;
var inputs = document.querySelectorAll('#links .lf');
var bad=null;
inputs.forEach(function(inp){
if(!inp.value.trim()) return;
if(!sampleMatchesDomain(siteUrl,inp.value)){ if(!bad) bad=inp.value.trim(); inp.style.borderColor='#ef4444'; inp.style.background='#fef2f2'; }
});
if(bad){
var err=document.getElementById('linksError');
if(err){ err.textContent='⚠️ '+sampleMismatchReason(siteUrl,bad); err.style.display='block'; }
return false;
}
return true;
}
function setWC(el){
document.querySelectorAll('.wc').forEach(function(e){e.classList.remove('on');});
el.classList.add('on');
}
// ── PERSISTENT SITES STORAGE ──
// 18 Dec 2026: purana local sites cache delete hui sites ko database mein
// wapas sync kar raha tha. Aik dafa saara purana sites cache saaf karo
// (orders/balance/profile mehfooz), phir database hi source of truth hai.
(function(){
try{
if(localStorage.getItem('uplyncio_sites_cache_v')==='20261218-no-autosync')return;
Object.keys(localStorage).forEach(function(k){
 if(k.indexOf('uplyncio_data_')===0){
  try{var d=JSON.parse(localStorage.getItem(k)||'{}');if(d&&Array.isArray(d.sites)){d.sites=[];localStorage.setItem(k,JSON.stringify(d));}}catch(e){}
 }else if(k.indexOf('uplyncio_last_sheet_')===0||k.indexOf('uplyncio_sheet_')===0){
  localStorage.removeItem(k);
 }
});
localStorage.removeItem('uplyncio_pub_registry');
localStorage.removeItem('uplyncio_sites_lastUpdate');
localStorage.removeItem('uplyncio_pub_lastchange');
localStorage.setItem('uplyncio_sites_cache_v','20261218-no-autosync');
}catch(e){}
})();
function loadSites(){
try{
var uid = localStorage.getItem('uplyncio_currentUid')||'';
if(!uid){
// Not logged in — return empty (will reload after login)
return [];
}
var userData = JSON.parse(localStorage.getItem('uplyncio_data_'+uid)||'{}');
if(userData.sites && Array.isArray(userData.sites)){
return userData.sites; // Return even if empty array — user's real data
}
}catch(e){ console.warn('loadSites error:', e); }
return [];
}
function saveSites(explicitSites){
try{
var uid = localStorage.getItem('uplyncio_currentUid')||'';
if(!uid) return;
// Strip heavy text to fit in localStorage (5MB limit)
var lightSites = mySites.map(function(s){
var lite = {};
// Only keep essential fields
['id','url','da','dr','traffic','cat','lt','price','p1','p2','p3',
'liAccepted','liPrice','liOk','liP','lang','country','maxLinks',
'wordCount','status','samplePost','guestPostPrice','writePublishPrice',
'publisherUid','isTeamSite','role','_syncPending','_competeBulk','reviewReason','priceIssues','rejectReason','organicKeywords','keywords','domainAge','samplePost','updatedAt','createdAt','tat','tatMin','tatMax','tatLabel','requirements','_prevStatus'].forEach(function(k){
if(s[k] !== undefined && s[k] !== '') lite[k] = s[k];
});
// Trim long text fields to 150 chars max
if(s.notes) lite.notes = s.notes;
if(s.requirements) lite.req = s.requirements;
if(s.liReq) lite.liReq = s.liReq;
return lite;
});
var userData = JSON.parse(localStorage.getItem('uplyncio_data_'+uid)||'{}');
userData.sites = lightSites; // Cache all sites in localStorage
try{ localStorage.setItem('uplyncio_data_'+uid, JSON.stringify(userData)); }catch(e){ console.warn('Storage full, trimming...'); userData.sites = lightSites.map(function(s){ delete s.notes; delete s.req; delete s.liReq; return s; }); try{ localStorage.setItem('uplyncio_data_'+uid, JSON.stringify(userData)); }catch(e2){ console.error('Cannot save sites:', e2); } }
localStorage.setItem('uplyncio_sites_lastUpdate', Date.now().toString());
// ── Sync registry for same-browser buyer page ──
try{
var reg = JSON.parse(localStorage.getItem('uplyncio_pub_registry')||'{}');
reg[uid] = mySites.filter(function(s){
var st=(s.status||'').toLowerCase();
return st==='live'||st==='active'||st==='approved'||st==='';
});
localStorage.setItem('uplyncio_pub_registry', JSON.stringify(reg));
localStorage.setItem('uplyncio_pub_lastchange', Date.now().toString());
}catch(e){}
// ── Database write SIRF explicit action par (add/edit/bulk/compete) ──
// Page load, login, tab counts, unload waghera par saveSites() sirf local
// cache likhta hai, database mein kuch add/upsert nahi karta.
if(Array.isArray(explicitSites)&&explicitSites.length){
 explicitSites.forEach(function(es){var d=_uplDomainKey(es.url||es.domain);
  mySites.forEach(function(x){if(_uplDomainKey(x.url||x.domain)===d)x._syncPending=1;});});
 try{var ud2=JSON.parse(localStorage.getItem('uplyncio_data_'+uid)||'{}');
  if(Array.isArray(ud2.sites)){ud2.sites.forEach(function(x){var d=_uplDomainKey(x.url||x.domain);
   if(explicitSites.some(function(es){return _uplDomainKey(es.url||es.domain)===d;}))x._syncPending=1;});
  localStorage.setItem('uplyncio_data_'+uid,JSON.stringify(ud2));}}catch(e){}
 syncSitesToSupabase(uid, explicitSites);}
}catch(e){ console.warn('saveSites error:', e); }
}
function syncSitesToSupabase(uid, sites){
if(!uid || !Array.isArray(sites) || !sites.length) return;
var actualUid = (uid === 'uplyncio_team_official') ? 
(localStorage.getItem('uplyncio_currentUid')||uid) : uid;
var userData = JSON.parse(localStorage.getItem('uplyncio_user')||'{}');
var publisherName = userData.name || '';
var publisherEmail = userData.email || '';
// Batch: send 50 sites per request
var batch = [];
sites.forEach(function(s){
var domain = _uplDomainKey(s.url||s.domain);
if(!domain) return;
batch.push({
publisher_id: actualUid,
publisher_name: publisherName,
publisher_email: publisherEmail,
url: s.url||'', domain: domain,
da: parseFloat(s.da)||0, dr: parseFloat(s.dr)||0,
traffic: parseFloat(String(s.traffic||'').replace(/,/g,''))||0,
category: s.category||s.cat||'',
link_type: s.linkType||s.lt||'',
price: parseFloat((s.guestPostPrice||s.p1||s.price||'0').toString().replace('$',''))||0,
write_publish_price: parseFloat((s.writePublishPrice||s.p2||'0').toString().replace('$',''))||0,
link_insertion_price: parseFloat(((s.p5!==undefined&&s.p5!==null&&s.p5!=='')?s.p5:(s.liPrice||'0')).toString().replace('$',''))||0,
li_accepted: (parseFloat(((s.p5!==undefined&&s.p5!==null&&s.p5!=='')?s.p5:(s.liPrice||'0')).toString().replace('$',''))>0),
language: s.language||s.lang||'',
country: s.country||'',
tat: parseInt(s.tatMax)||parseInt(s.tat)||null,
tat_min: parseInt(s.tatMin)||null,
tat_max: parseInt(s.tatMax)||parseInt(s.tat)||null,
requirements: (s.requirements||s.req||''),
max_links: (s.maxLinks!==undefined&&s.maxLinks!==''&&s.maxLinks!=='No limit')?(parseInt(s.maxLinks)||null):null,
sample_url: s.samplePost||s.sample_url||'',
organic_keywords: parseFloat(s.organicKeywords||s.keywords)||null,
rejection_reason: s.status==='rejected'?(s.rejectReason||'Did not meet listing criteria'):null,
review_reason: (s.status==='pending'||s.status==='compete')?(s.reviewReason||s.rejectReason||null):null,
_competeBulk: !!s._competeBulk,
role: s.role||'Contributor',
status: s.status==='Live'?'Live':(s.status==='compete'?'Pending Review':(s.status==='pending'?'Pending Review':(s.status==='hold'?'On Hold':(s.status==='rejected'?'Rejected':(s.status==='Inactive'||s.status==='Deactivated'?'Inactive':'Pending Review'))))),
domain_age: parseInt(s.domainAge)||null,
min_words: parseInt(s.wordCount)||null,
site_id_local: s.id ? s.id.toString() : ''
});
});
// Send in batches of 50
var batchSize = 20;
var i = 0;
function sendBatch(){
if(i >= batch.length){ 
console.log('[Sync] All '+batch.length+' sites synced to Supabase');
// ── START MODERATION PROCESS (only for non-admin publishers) ──
var userEmail = (JSON.parse(localStorage.getItem('uplyncio_user')||'{}')).email||'';
if(userEmail.toLowerCase() !== 'info@uplyncio.com'){
  // Inventory review: new sites stay Pending Review for admin approval —
  // no automatic approval run.
  console.log('[Sync] Sites submitted — Pending Review (admin approval required)');
} else {
  console.log('[Sync] Admin account — sites added directly as Live, no moderation needed');
  if(typeof renderSites === 'function'){ mySites = loadSites(); renderSites(); }
}
return; 
}
var chunk = batch.slice(i, i+batchSize);
i += batchSize;
_sbSitesReq('/api/sites?upsert=1&batch=1', {
method:'POST',
headers:{'Content-Type':'application/json'},
body: JSON.stringify({sites: chunk})
}).then(function(r){ return r.json(); })
.then(function(res){
 /* Save confirm lazmi: fail ho to sites local mein _syncPending reh kar
    refresh par bhi dikhengi aur dobara sync hongi, chup-chaap gayab nahi. */
 var savedDomains={};
 ((res&&res.sites)||[]).forEach(function(x){savedDomains[_uplDomainKey(x.domain||x.url)]=1;});
 var failed=chunk.filter(function(c){return !savedDomains[_uplDomainKey(c.domain||c.url)];});
 if(failed.length){
  failed.forEach(function(c){var d=_uplDomainKey(c.domain||c.url);
   mySites.forEach(function(x){if(_uplDomainKey(x.url||x.domain)===d)x._syncPending=1;});});
  saveSites();
  if(typeof toast==='function')toast('⚠️ '+failed.length+' site(s) database mein save nahi huin — dashboard mein rakhi hain, refresh par dobara try hoga. Dobara upload na karein.','#d97706');
 }else{
  chunk.forEach(function(c){var d=_uplDomainKey(c.domain||c.url);
   mySites.forEach(function(x){if(_uplDomainKey(x.url||x.domain)===d)delete x._syncPending;});});
  saveSites();
 }
 setTimeout(sendBatch, 200); })
.catch(function(){ setTimeout(sendBatch, 500); });
}
sendBatch();
}

// ── SITE MODERATION SYSTEM ──
var _modStats = { approved: 0, rejected: 0, duplicate: 0, reasons: [] };
function startSiteModeration(publisherId, totalSites){
if(!totalSites || totalSites < 1) return; // Don't show for 0 sites
_modStats = { approved: 0, rejected: 0, duplicate: 0, reasons: [] };
// Show moderation progress UI
showModProgress(totalSites);
// Call start
_sbSitesReq('/api/sites', {
method:'POST', headers:{'Content-Type':'application/json'},
body: JSON.stringify({ action:'start', mod:'start', publisher_id: publisherId })
}).then(function(r){ return r.json(); }).then(function(res){
console.log('[Mod] Started:', res);
// Begin processing batches
setTimeout(function(){ processModBatch(publisherId); }, 12000); // Wait 12s before first batch
}).catch(function(e){ console.log('[Mod] Start error:', e); });
}
function processModBatch(publisherId){
_sbSitesReq('/api/sites', {
method:'POST', headers:{'Content-Type':'application/json'},
body: JSON.stringify({ action:'process', mod:'process', publisher_id: publisherId })
}).then(function(r){ return r.json(); }).then(function(res){
if(!res.success) return;
_modStats.approved += (res.approved||0);
_modStats.rejected += (res.rejected||0);
if(res.reasons) _modStats.reasons = _modStats.reasons.concat(res.reasons);
updateModProgress(_modStats.approved, _modStats.rejected, res.remaining||0);
if(res.done){
// All done — send summary email
_sbSitesReq('/api/sites', {
method:'POST', headers:{'Content-Type':'application/json'},
body: JSON.stringify({ action:'complete', mod:'complete', publisher_id: publisherId, totalApproved: _modStats.approved, totalRejected: _modStats.rejected, totalDuplicate: _modStats.duplicate, reasons: _modStats.reasons.slice(0,20) })
}).then(function(){ console.log('[Mod] Complete email sent'); }).catch(function(){});
hideModProgress(true);
// Reload sites to show updated statuses
if(typeof renderSites === 'function'){ mySites = loadSites(); renderSites(); }
} else {
// Process next batch in 12-18 seconds
var delay = 12000 + Math.floor(Math.random()*6000);
setTimeout(function(){ processModBatch(publisherId); }, delay);
}
}).catch(function(e){
console.log('[Mod] Process error:', e);
setTimeout(function(){ processModBatch(publisherId); }, 15000);
});
}
function showModProgress(total){
var existing = document.getElementById('modProgressBar');
if(existing) existing.remove();
var el = document.createElement('div');
el.id = 'modProgressBar';
el.style.cssText = 'position:fixed;top:58px;left:210px;right:0;background:#fff;border-bottom:2px solid #e2e8f0;padding:12px 24px;z-index:300;display:flex;align-items:center;gap:16px;box-shadow:0 4px 16px rgba(0,0,0,.08)';
el.innerHTML = '<div style="width:20px;height:20px;border:3px solid #e2e8f0;border-top-color:#4f7cff;border-radius:50%;animation:spin 1s linear infinite;flex-shrink:0"></div>'
+'<div style="flex:1"><div style="font-size:13px;font-weight:700;color:#0f172a">🔍 Reviewing your sites...</div>'
+'<div id="modProgressText" style="font-size:12px;color:#64748b;margin-top:2px">Our team is checking each site for quality standards. This may take a few minutes.</div></div>'
+'<div style="text-align:right;min-width:120px"><div id="modCountApproved" style="font-size:11px;color:#16a34a;font-weight:700">✓ 0 approved</div>'
+'<div id="modCountRejected" style="font-size:11px;color:#ef4444;font-weight:700">✗ 0 rejected</div></div>';
document.body.appendChild(el);
// Add spin animation if not exists
if(!document.getElementById('modSpinStyle')){
var s = document.createElement('style');
s.id = 'modSpinStyle';
s.textContent = '@keyframes spin{to{transform:rotate(360deg)}}';
document.head.appendChild(s);
}
}
function updateModProgress(approved, rejected, remaining){
var at = document.getElementById('modCountApproved');
var rt = document.getElementById('modCountRejected');
var pt = document.getElementById('modProgressText');
if(at) at.textContent = '✓ ' + approved + ' approved';
if(rt) rt.textContent = '✗ ' + rejected + ' rejected';
if(pt) pt.textContent = remaining + ' sites remaining — reviewing quality, DA, and domain validity...';
}
function hideModProgress(success){
var el = document.getElementById('modProgressBar');
if(!el) return;
if(success){
el.style.background = '#f0fdf4';
el.style.borderBottomColor = '#bbf7d0';
el.innerHTML = '<div style="font-size:18px;flex-shrink:0">✅</div>'
+'<div style="flex:1"><div style="font-size:13px;font-weight:700;color:#15803d">Review complete!</div>'
+'<div style="font-size:12px;color:#16a34a;margin-top:2px">' + _modStats.approved + ' sites approved, ' + _modStats.rejected + ' rejected. Check your email for the full report.</div></div>'
+'<button onclick="document.getElementById(\'modProgressBar\').remove()" style="background:#16a34a;color:#fff;border:none;border-radius:8px;padding:6px 14px;font-size:12px;font-weight:700;cursor:pointer">OK</button>';
} else {
el.remove();
}
}
// Force push ALL sites to Supabase with visible feedback
window.forceSyncAllSites = function(){
var uid = localStorage.getItem('uplyncio_currentUid')||'';
if(!uid || uid === 'uplyncio_team_official'){ 
var ud = JSON.parse(localStorage.getItem('uplyncio_user')||'{}');
uid = ud.id || ud.uid || uid;
}
var liveSites = mySites.filter(function(s){ return s.status==='Live'; });
if(!liveSites.length){ toast('No Live sites to sync. Make sure sites are approved first.','#d97706'); return; }
toast('⏳ Syncing '+liveSites.length+' sites to marketplace...','#4f7cff');
var done=0, failed=0;
var userData = JSON.parse(localStorage.getItem('uplyncio_user')||'{}');
Promise.all(liveSites.map(function(s){
var domain=(s.url||'').replace(/https?:\/\//,'').replace(/\/.*$/,'').toLowerCase();
return _sbSitesReq('/api/sites?upsert=1',{
method:'POST',
headers:{'Content-Type':'application/json'},
body: JSON.stringify({
publisher_id: uid,
publisher_name: userData.name||'',
publisher_email: userData.email||'',
url: s.url||'',
domain: domain,
da: parseFloat(s.da)||0,
dr: parseFloat(s.dr)||0,
traffic: parseFloat(String(s.traffic||'').replace(/,/g,''))||0,
price: parseFloat((s.guestPostPrice||s.p1||s.price||'0').toString().replace('$',''))||0,
write_publish_price: parseFloat((s.writePublishPrice||s.p2||'0').toString().replace('$',''))||0,
link_insertion_price: parseFloat(((s.p5!==undefined&&s.p5!==null&&s.p5!=='')?s.p5:(s.liPrice||'0')).toString().replace('$',''))||0,
li_accepted: (parseFloat(((s.p5!==undefined&&s.p5!==null&&s.p5!=='')?s.p5:(s.liPrice||'0')).toString().replace('$',''))>0),
category: s.category||s.cat||'',
link_type: s.linkType||s.lt||'',
language: s.language||s.lang||'',
country: s.country||'',
tat: parseInt(s.tatMax)||parseInt(s.tat)||null,
tat_min: parseInt(s.tatMin)||null,
tat_max: parseInt(s.tatMax)||parseInt(s.tat)||null,
max_links: (s.maxLinks!==undefined&&s.maxLinks!==''&&s.maxLinks!=='No limit')?(parseInt(s.maxLinks)||null):null,
sample_url: s.samplePost||s.sample_url||'',
requirements: s.requirements||s.req||'',
organic_keywords: parseFloat(s.organicKeywords||s.keywords)||null,
site_id_local: s.id?s.id.toString():''
})
}).then(function(r){return r.json();})
.then(function(res){ if(res.success||res.action) done++; else{ failed++; console.error('Sync failed:', domain, res); } })
.catch(function(e){ failed++; console.error('Sync error:', domain, e.message); });
})).then(function(){
if(failed>0){
toast('⚠️ Synced '+done+'/'+liveSites.length+' sites. '+failed+' failed — check browser console (F12) for details.','#d97706');
} else {
toast('✅ '+done+' sites synced to buyer marketplace!','#16a34a');
}
});
};
// Load ALL sites from Supabase using pagination
var _allSupabaseSites = [];
var _loadOffset = 0;
function loadSitesFromSupabase(){
var uid = localStorage.getItem('uplyncio_currentUid')||'';
if(!uid) return;
_allSupabaseSites = [];
_loadOffset = 0;
_loadPage(uid);
}
function _loadPage(uid){
var _page=function(off){return _sbSitesReq('/api/sites?publisher_id='+encodeURIComponent(uid)+'&limit=1000&offset='+off)
.then(function(r){return r.json();})
.then(function(res){return (res.success&&Array.isArray(res.sites))?res.sites:null;})
.catch(function(){return null;});};
// Pehla page aate hi prices ke saath render — baqi pages ka wait nahi
_page(0).then(function(first){
if(first===null){setTimeout(function(){_page(0).then(function(retry){
if(retry===null){if(mySites.length){applyFilters();updateTabCounts();}else{var ee=document.getElementById('emptyState');if(ee)ee.style.display='none';if(!window._uplSitesRetry){window._uplSitesRetry=1;setTimeout(loadSitesFromSupabase,4000);}}return;}
_allSupabaseSites=retry.slice();_mergeSBSites(_allSupabaseSites,retry.length>=1000);
if(retry.length>=1000)loadSitesFromSupabase();
});},1200);return;}
if(!first.length){
 var _em='';try{_em=(JSON.parse(localStorage.getItem('uplyncio_user')||'{}').email||'').toLowerCase();}catch(e){}
 if(_em&&_em!=='info@uplyncio.com'){
  _sbSitesReq('/api/sites?publisher_email='+encodeURIComponent(_em)+'&limit=1000&offset=0')
  .then(function(r){return r.json();})
  .then(function(res){
   var byEmail=(res&&res.success&&Array.isArray(res.sites))?res.sites:[];
   _allSupabaseSites=byEmail.slice();_mergeSBSites(_allSupabaseSites);
  }).catch(function(){_mergeSBSites([]);});
  return;
 }
}
_allSupabaseSites=first.slice();
if(first.length)_mergeSBSites(_allSupabaseSites,true);
if(first.length<1000){_mergeSBSites(_allSupabaseSites);return;}
var wave=function(start){
var offs=[];for(var i=0;i<9;i++)offs.push(start+i*1000);
return Promise.all(offs.map(_page)).then(function(pages){
var full=false;
pages.forEach(function(pg){if(pg){_allSupabaseSites=_allSupabaseSites.concat(pg);if(pg.length>=1000)full=true;}});
if(full&&pages[pages.length-1].length>=1000)return wave(start+9000);
_mergeSBSites(_allSupabaseSites);
});
};
return wave(1000);
});
}
function _mergeSBSites(sbSites,_partial){
// Remove loading indicator
var li = document.getElementById('loadingIndicator');
if(li) li.remove();

if(!sbSites.length){
  /* Database khaali lekin local mein save-pending sites hain to woh
     refresh par saaf nahi hongi — dikhao aur dobara sync karo. */
  var _pend=(mySites||[]).filter(function(x){return x._syncPending;});
  if(_pend.length){
   mySites=_pend;saveSites();applyFilters();updateTabCounts();
   var _uid2=localStorage.getItem('uplyncio_currentUid')||'';
   if(_uid2&&!window._uplResyncTried){window._uplResyncTried=1;syncSitesToSupabase(_uid2,_pend);}
   return;
  }
  mySites = [];
  saveSites();
  applyFilters();
  updateTabCounts();
  return;
}

// Build full list from Supabase (Supabase is source of truth)
var supaMap = {};
var supaList = [];
sbSites.forEach(function(sb){
var d=_uplDomainKey(sb.url||sb.domain);
if(!d) return;
if(supaMap[d]) return; // skip dupes
supaMap[d] = true;
supaList.push({
id: sb.site_id_local || sb.id || ('sb_'+Date.now()+'_'+Math.random().toString(36).substr(2,5)),
_fromSB: true,
url: d, da: String(sb.da==null?'':sb.da), dr: String(sb.dr==null?'':sb.dr),
traffic: String(sb.traffic==null?'':sb.traffic),
cat: sb.category||'', lt: sb.link_type||'',
price: '$'+(sb.price||0), p1: String(sb.price||0),
p2: String(sb.write_publish_price||0),
guestPostPrice: String(sb.price||0),
writePublishPrice: String(sb.write_publish_price||0),
liAccepted: (parseFloat(sb.link_insertion_price)>0?'Yes':'No'),
liPrice: String(sb.link_insertion_price||''),
liOk: parseFloat(sb.link_insertion_price)>0,
p3: '', p4: '', p5: String(sb.link_insertion_price||''),
lang: sb.language||'', country: sb.country||'',
maxLinks: (sb.max_links==null?'':String(sb.max_links)),
tat: sb.tat_max||sb.tat||'', tatMin: sb.tat_min||'', tatMax: sb.tat_max||sb.tat||'',
tatLabel: (sb.tat_min&&sb.tat_max&&sb.tat_min!==sb.tat_max)?(sb.tat_min+'\u2013'+sb.tat_max+' days'):((sb.tat_max||sb.tat)?((sb.tat_max||sb.tat)+' days'):''),
req: (sb.requirements||''),
status: sb.status==='Live'?'Live':(sb.status==='Compete'?'compete':(sb.status==='On Hold'?'hold':(sb.status==='Rejected'?'rejected':(sb.status==='Inactive'||sb.status==='Deactivated'?'Inactive':'pending')))),
publisherName: sb.publisher_name||'',
role: sb.role||'Contributor',
rejectReason: sb.review_reason||sb.rejection_reason||'',
organicKeywords: sb.organic_keywords||'', keywords: sb.organic_keywords||'',
domainAge: sb.domain_age||'', samplePost: sb.sample_url||'',
updatedAt: sb.updated_at||'', createdAt: sb.created_at||'',
wordCount: String(sb.min_words||''), requirements: sb.requirements||'',
competeWonAt: sb.compete_won_at||'',
competePrevPublisher: sb.compete_prev_publisher||'',
competePrevPrice: sb.compete_prev_price||''
});
});

// LocalStorage-only sites database mein wapas add NAHI hoti.
// Database hi source of truth hai (18 Dec 2026 auto-sync band).
var _localPend=(mySites||[]).filter(function(x){return x._syncPending&&!supaMap[_uplDomainKey(x.url||x.domain)];});
mySites = supaList.concat(_localPend);
if(_localPend.length&&!window._uplResyncTried){window._uplResyncTried=1;
 var _uid3=localStorage.getItem('uplyncio_currentUid')||'';
 if(_uid3)syncSitesToSupabase(_uid3,_localPend);}
if(!_partial)saveSites();
applyFilters();
updateTabCounts();
var countEl = document.getElementById('siteCount');
if(countEl) countEl.textContent = mySites.length + ' site' + (mySites.length!==1?'s':'');
var totalEl = document.getElementById('totalSiteCount');
if(totalEl) totalEl.textContent = mySites.length;
console.log('[Supabase] Loaded '+mySites.length+' total sites');
}
// Reload sites when UID becomes available (after login)
function reloadSitesForUser(){
var uid = localStorage.getItem('uplyncio_currentUid')||'';
if(!uid) return;
mySites = loadSites();
applyFilters();
}
var mySites = [];
// Load from localStorage as fast cache
var _cachedSites = loadSites();
if(_cachedSites.length > 0) mySites = _cachedSites;
// Cached sites/prices pehle foran render, fresh data background mein
try{ if(mySites.length&&document.getElementById('sitesTbody')){ applyFilters(); } }catch(e){}
// Immediately load ALL sites from Supabase (replaces cache)
loadSitesFromSupabase();
// Bilal 18 Dec: refresh par Loading indicator nahi — cached sites foran, fresh background mein
// Auto-sync on load band hai (18 Dec 2026): page load/login par sites
// database mein khud se add/upsert nahi hoti.

// ── Required single-site fields: DA, DR, Traffic, price, link type, links count, role, special requirements (min 2 words) ──
window._validateSingleSite=function(){
var missing=[];
function mark(el,bad){ if(!el)return; el.style.borderColor=bad?'#ef4444':''; el.style.background=bad?'#fef2f2':''; el.style.boxShadow=bad?'0 0 0 2px rgba(239,68,68,.18)':'';
 if(!el._uplReqBound){el._uplReqBound=1;el.addEventListener('input',function(){mark(el,false);});el.addEventListener('change',function(){mark(el,false);});} }
var fis=document.querySelectorAll('.ic2 .fi');
var daEl=fis[0],drEl=fis[1],trEl=fis[2];
function num(v){return parseFloat(String(v||'').replace(/,/g,''));}
function trafficNum(v){v=String(v||'').trim().toUpperCase().replace(/,/g,'');var n=parseFloat(v);if(isNaN(n))return NaN;if(/M$/.test(v))n*=1000000;else if(/K$/.test(v))n*=1000;return n;}
if(!(num(daEl&&daEl.value)>=0&&daEl.value.trim()!=='')){missing.push('DA');mark(daEl,true);}else mark(daEl,false);
if(!(num(drEl&&drEl.value)>=0&&drEl.value.trim()!=='')){missing.push('DR');mark(drEl,true);}else mark(drEl,false);
if(!(trafficNum(trEl&&trEl.value)>0)){missing.push('Traffic');mark(trEl,true);}else mark(trEl,false);
var pi=document.querySelectorAll('.pi-w input');
var priceOk=[0,1,4].some(function(i){return pi[i]&&parseFloat(pi[i].value)>0;});
[0,1,4].forEach(function(i){mark(pi[i],!priceOk);});
if(!priceOk)missing.push('Price');
var lt=document.querySelector('input[name="lt"]:checked');
document.querySelectorAll('.ro').forEach(function(l){l.style.borderColor=lt?'':'#ef4444';l.style.background=lt?'':'#fef2f2';});
if(!lt)missing.push('Dofollow/Nofollow');
var ml=document.getElementById('maxLinksSel')||document.querySelector('.ic2 select.fis');
if(!ml||!ml.value){missing.push('Links count');mark(ml,true);}else mark(ml,false);
var role=document.querySelector('input[name="siteRole"]:checked');
['role-owner-lbl','role-contrib-lbl'].forEach(function(id){var l=document.getElementById(id);if(l){l.style.borderColor=role?'':'#ef4444';l.style.background=role?'':'#fef2f2';}});
if(!role)missing.push('Owner/Contributor');
var reqEl=document.getElementById('specialRequirements')||document.querySelector('textarea.ta');
function reqWordCount(v){return String(v||'').trim().split(/\s+/).filter(Boolean).length;}
var reqOk=reqWordCount(reqEl&&reqEl.value)>=2;
mark(reqEl,!reqOk);
if(reqEl&&!reqEl._uplReqWordsBound){reqEl._uplReqWordsBound=1;reqEl.addEventListener('input',function(){mark(reqEl,reqWordCount(reqEl.value)<2);});}
if(!reqOk)missing.push('Special requirements (min 2 words)');
if(missing.length){
 if(typeof toast==='function')toast('❌ Please fill required fields: '+missing.join(', '),'#ef4444');
 var first=document.querySelector('.ic2 [style*="239, 68, 68"]');
 if(first)first.scrollIntoView({behavior:'smooth',block:'center'});
 return false;
}
return true;
};
function submit(){
if(!window._validateSingleSite())return;
var url = document.getElementById('urlIn').value.trim();
if(!url){ alert('Please go back and enter your site URL'); return; }
// Validate sample links match site domain
if(!validateAllSampleLinks()){ return; }
// ── DOMAIN VALIDATION ──
var cleanUrl = url.replace(/https?:\/\//i, '').replace(/^www\./i, '').replace(/\/.*/, '').replace(/\s+/g,'').toLowerCase().trim();
// Remove any trailing dots or special chars
cleanUrl = cleanUrl.replace(/[,;:!?'"<>(){}[\]]/g, '').replace(/\.+$/, '');
// Must look like a real domain
var domainPattern = /^[a-z0-9][a-z0-9\-\.]*\.[a-z]{2,}$/i;
if(!cleanUrl || !domainPattern.test(cleanUrl)){
toast('❌ Invalid domain. Enter your real domain, like: yourblog.com', '#ef4444');
return;
}
var fakeReason=_uplFakeDomainReason(cleanUrl);
if(fakeReason){toast('❌ '+fakeReason,'#ef4444');return;}
// ── DUPLICATE CHECK ──
var isDuplicate = !!_uplOwnDuplicate(cleanUrl,window._editingId);
if(isDuplicate){
toast('❌ ' + _uplAlreadyAddedReason(), '#ef4444');
return;
}

// ── OWNER: ownership details after details Next; skip = Contributor ──
var _roleNow=document.querySelector('input[name="siteRole"]:checked');
var _meNow={};try{_meNow=JSON.parse(localStorage.getItem('uplyncio_user')||'{}');}catch(e){}
var _alreadyOwner=false;
if(window._editingId){var _ex=mySites.find(function(x){return String(x.id)===String(window._editingId);});_alreadyOwner=!!(_ex&&_ex.role==='Owner');}
if(_roleNow&&_roleNow.value==='Owner'&&_meNow.email!=='info@uplyncio.com'&&!_alreadyOwner&&window._uplOwnershipResolved!==cleanUrl){
 if(typeof window.uplVerifyOwnership!=='function'){toast('⚠️ Ownership verification could not open — site will be added as Contributor.','#d97706');}
 else{
  var _pi=document.querySelectorAll('.pi-w input');
  var _price=_pi[0]&&parseFloat(_pi[0].value)>0?parseFloat(_pi[0].value):(_pi[1]&&parseFloat(_pi[1].value)>0?parseFloat(_pi[1].value):(_pi[4]?parseFloat(_pi[4].value)||'':''));
  window.uplVerifyOwnership(cleanUrl,_price,function(submitted){
    window._uplOwnershipResolved=cleanUrl;
    window._uplOwnershipSubmitted=!!submitted;
    if(!submitted){
      var c=document.getElementById('role-contrib');if(c){c.checked=true;if(typeof updateRoleDisplay==='function')updateRoleDisplay();}
      toast('❌ Ownership not verified — add this site as a Contributor at a compete price (lower than the existing listing).','#ef4444');
    }
    window.submit();
  });
  return;
 }
}
// ── OFFICIAL PRICE FLOOR — mark as Issues instead of blocking ──
// Will be checked and marked after site is created (checkAndMarkSiteIssues)
// Collect form data
var da = document.querySelector('.ic2 input[type=number]') ? document.querySelector('.ic2 .two input:nth-child(1)') : null;
var allInputs = document.querySelectorAll('.ic2 .fi');
var daVal = allInputs[0] ? allInputs[0].value || '—' : '—';
var drVal = allInputs[1] ? allInputs[1].value || '—' : '—';
var trVal = allInputs[2] ? allInputs[2].value || '—' : '—';
// Get selected categories
var catSel = document.querySelector('.ic2 select[multiple]');
var cats = [];
if(catSel){ for(var i=0;i<catSel.options.length;i++){ if(catSel.options[i].selected) cats.push(catSel.options[i].value); } }
var catStr = cats.length ? cats.join(', ') : 'General';
// Get link type
var ltInp = document.querySelector('input[name="lt"]:checked');
var lt = ltInp ? ltInp.closest('.ro').textContent.trim() : 'Dofollow';
// Get price
var priceInps = document.querySelectorAll('.pi-w input');
var price = '—';
for(var j=0;j<priceInps.length;j++){ if(priceInps[j].value){ price='$'+priceInps[j].value; break; } }
// Get prices
var piInputs = document.querySelectorAll('.pi-w input');
var p1 = piInputs[0]?piInputs[0].value:''; // Content placement
var p2 = piInputs[1]?piInputs[1].value:''; // Writing & placement
var p3 = piInputs[2]?piInputs[2].value:''; // Extra-size content (per 500w)
var p4 = piInputs[3]?piInputs[3].value:''; // Special topic
var p5 = piInputs[4]?piInputs[4].value:''; // Link Insertion
var mainPrice = p1||p2||p3||'0';
// Save word count selection
var wcEl = document.querySelector('.wc.on');
var wordCount = wcEl ? wcEl.textContent.trim() : '500';
// Get lang/country from auto-detect display
var langTxt = document.getElementById('langVal')?document.getElementById('langVal').textContent:'English';
var countryTxt = document.getElementById('countryVal')?document.getElementById('countryVal').textContent:'USA';
// Max links
var maxLinksEl = document.querySelector('.ic2 select.fis:last-of-type');
var maxLinks = maxLinksEl?maxLinksEl.value:'No limit';
// Get Owner/Contributor role
var roleInp = document.querySelector('input[name="siteRole"]:checked');
var siteRole = roleInp ? roleInp.value : 'Contributor';
if(siteRole==='Owner'&&window._uplOwnershipSubmitted&&window._uplOwnershipResolved===cleanUrl)siteRole='Owner'; /* submitted = system auto-verified proof */
// Uplyncio Team account override
var _currentUser = JSON.parse(localStorage.getItem('uplyncio_user')||'{}');
if(_currentUser.email === 'info@uplyncio.com'){ siteRole = 'Uplyncio Team'; }
// Get special requirements from textarea
var reqTextarea = document.querySelector('textarea.ta');
var reqVal = reqTextarea ? reqTextarea.value.trim() : '';
// Sample post links (validated above to match this site's domain) — first one is shown to buyers
var sampleLinks = Array.prototype.map.call(document.querySelectorAll('#links .lf'),function(i){return i.value.trim();}).filter(Boolean);
var samplePostVal = sampleLinks.length ? (sampleLinks[0].indexOf('http')===0?sampleLinks[0]:'https://'+sampleLinks[0]) : '';
var site = {
url: url.replace(/https?:\/\//, ''),
da: daVal, dr: drVal, traffic: trVal,
cat: catStr, lt: lt, price: '$'+mainPrice,
p1: p1, p2: p2, p3: p3, p4: p4, p5: p5,
liPrice: p5, liAccepted: (parseFloat(p5)>0?'Yes':'No'), extraWordPrice: p3, specialTopicPrice: p4,
lang: langTxt, country: countryTxt,
maxLinks: maxLinks,
role: siteRole,
isTeamSite: (siteRole === 'Uplyncio Team'),
publisherUid: localStorage.getItem('uplyncio_currentUid')||'',
wordCount: wordCount,
samplePost: samplePostVal,
requirements: reqVal,
req: reqVal,
id: Date.now()
};
// ── FULL SITE APPROVAL SYSTEM ──
var daNum = parseFloat(site.da) || 0;
var drNum = parseFloat(site.dr) || 0;
var domain = (site.url||'').toLowerCase();
var domainAge = site.domainAge || 0; // months

// ── AUTO-REJECT checks ──
var rejectReason = '';
if(daNum === 0 && drNum === 0) rejectReason = 'DA and DR are both 0 — site has no authority';
else if(/\.(blogspot|wordpress|wix|weebly|tumblr|squarespace)\.(com|co)/.test(domain)) rejectReason = 'Free hosting platforms are not accepted (blogspot, wix, etc.)';
else if(/casino|gambl|porn|xxx|adult|escort|viagra|cialis/i.test(domain)) rejectReason = 'Adult, gambling or pharmaceutical domains are not allowed';
else if(_uplOwnDuplicate(site.url,site.id)) rejectReason = _uplAlreadyAddedReason();

var _wasEditing=!!window._editingId;
var _savedSite=site;
if(window._editingId){
  var idx=mySites.findIndex(function(x){return String(x.id)===String(window._editingId);});
  if(idx<0){toast('❌ Site not found. Please go back to your dashboard and try Edit again.','#ef4444');return;}
  if(idx>-1){
    site.id=window._editingId;
    site.status = mySites[idx].status || 'pending';
    ['organicKeywords','keywords','domainAge','updatedAt','createdAt','tat','competeWonAt','competePrevPublisher','competePrevPrice','rejectReason','_prevStatus','_fromSB'].forEach(function(k){ if(site[k]===undefined||site[k]==='') site[k]=mySites[idx][k]; });
    site.updatedAt=new Date().toISOString();
    mySites[idx]=site;
    _savedSite=mySites[idx];
  }
  window._editingId=null;
  toast('✅ Changes saved successfully!', '#16a34a');
} else if(rejectReason){
  // ── AUTO-REJECT ──
  site.status = 'rejected';
  site.rejectReason = rejectReason;
  mySites.push(site);
  showSiteRejection(site.url, rejectReason);
} else if(site.isTeamSite){
  // ── Uplyncio Team site: Live directly ──
  site.status = 'Live';
  mySites.push(site);
  showSiteApproval(site.url, daNum, drNum, 'auto');
} else {
  // ── PENDING REVIEW: every new publisher site waits for admin review ──
  site.status = 'pending';
  mySites.push(site);
  toast('⏳ Site submitted — Pending Review. Our team will review it before it goes live.', '#d97706');
}
// Run price analysis — if issues found, site goes to Issues tab
checkAndMarkSiteIssues(_savedSite);
saveSites([_savedSite]);
applyFilters();
document.getElementById('urlIn').value = '';
window._uplOwnershipResolved='';window._uplOwnershipSubmitted=false;
setSingleSiteFormMode(false);
if(_wasEditing&&typeof showMain==='function')showMain();else go(1);
}
/* Bilal 22 Dec flow: ek site EK hi bucket mein — Live / Compete /
   Pending Review (sirf nayi sites) / Rejected (sirf criteria fail).
   Compete sites Pending mein dobara nahi ginni jayengi, warna
   125 total par 123 pending + 125 compete jaisay counts aatay hain. */
window._uplSiteBucket=function(s){
if(!s)return 'pending';
if(s.status==='rejected')return 'rejected';
if(s.status==='hold')return 'hold';
if(s.status==='duplicate')return 'duplicate';
if(s.status==='Inactive'||s.status==='Deactivated')return 'inactive';
if(s.status==='Live')return 'live';
if(s.status==='compete')return 'compete';
if(s.status==='pending'){
/* Purani compete sites DB mein 'Pending Review' status par pari hain —
   sirf async _competeOthers par depend karne se woh Pending mein ginni
   jati thi (123 pending wala masla). Reason marker / bulk flag se bhi
   pehchano: Pending Review mein SIRF nayi sites dikhengi (Bilal 22 Dec). */
var _rs=String(s.reviewReason||s.rejectReason||'').toLowerCase();
if(s._competeBulk||s._compete||(s._competeOthers&&s._competeOthers.length)||_rs.indexOf('compete')>-1||_rs.indexOf('already added')>-1)return 'compete';
}
return 'pending';
};
var currentTab = 'all';
function filterTab(el, tab){
document.querySelectorAll('.stab').forEach(function(t){
t.style.color='var(--mu)';
t.style.borderBottomColor='transparent';
});
el.style.color='var(--ac)';
el.style.borderBottomColor='var(--ac)';
currentTab = tab;
applyFilters();
}
function pubApplyFilters(){
// Update active filter count badge
var count = 0;
if(document.getElementById('siteSearch') && document.getElementById('siteSearch').value.trim()) count++;
if(document.getElementById('priceMin') && document.getElementById('priceMin').value) count++;
if(document.getElementById('priceMax') && document.getElementById('priceMax').value) count++;
if(document.getElementById('daMin') && document.getElementById('daMin').value) count++;
if(document.getElementById('daMax') && document.getElementById('daMax').value) count++;
if(document.getElementById('ltFilter') && document.getElementById('ltFilter').value) count++;
if(document.getElementById('catFilter') && document.getElementById('catFilter').value) count++;
if(document.getElementById('actFilter') && document.getElementById('actFilter').value) count++;
if(document.getElementById('crowdPost') && document.getElementById('crowdPost').checked) count++;
var badge = document.getElementById('pubActiveFilterCount');
if(badge){ badge.textContent = count + ' active'; badge.style.display = count>0 ? 'inline' : 'none'; }
applyFilters();
// Scroll to table
var el = document.getElementById('sitesList');
if(el) el.scrollIntoView({behavior:'smooth', block:'start'});
}
window._pubCat='';
function pubEsc(t){return String(t==null?'':t).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;');}
function renderPubCategories(){
var el=document.getElementById('pubCatList'); if(!el) return;
var counts={};
(mySites||[]).forEach(function(x){ String(x.cat||x.category||'General').split(',').forEach(function(c){ c=c.trim(); if(c) counts[c]=(counts[c]||0)+1; }); });
var cats=Object.keys(counts).sort(function(a,b){return counts[b]-counts[a]||a.localeCompare(b);});
var html='<button onclick="selectPubCategory(\'\')" style="display:flex;justify-content:space-between;align-items:center;width:100%;text-align:left;padding:8px;border:none;border-radius:8px;cursor:pointer;font-family:inherit;font-size:13px;font-weight:'+(!window._pubCat?'800':'600')+';background:'+(!window._pubCat?'#e0e7ff':'transparent')+';color:'+(!window._pubCat?'var(--ac)':'var(--t2)')+'"><span>All Categories</span><span style="font-size:11px;font-weight:800;background:#eef2ff;color:var(--ac);padding:2px 8px;border-radius:100px">'+(mySites||[]).length+'</span></button>';
cats.forEach(function(c){
var on=window._pubCat===c;
html+='<button data-cat="'+pubEsc(c)+'" onclick="selectPubCategory(this.getAttribute(\'data-cat\'))" style="display:flex;justify-content:space-between;align-items:center;width:100%;text-align:left;padding:8px;border:none;border-radius:8px;cursor:pointer;font-family:inherit;font-size:13px;font-weight:'+(on?'800':'600')+';background:'+(on?'#e0e7ff':'transparent')+';color:'+(on?'var(--ac)':'var(--t2)')+'"><span>'+pubEsc(c)+'</span><span style="font-size:11px;font-weight:800;background:#eef2ff;color:var(--ac);padding:2px 8px;border-radius:100px">'+counts[c]+'</span></button>';
});
el.innerHTML=html;
}
function selectPubCategory(c){
window._pubCat=c||'';
var sel=document.getElementById('catFilter');
if(sel){ var found=false; for(var i=0;i<sel.options.length;i++){ if(sel.options[i].value===window._pubCat){found=true;break;} } if(!found&&window._pubCat){ var o=document.createElement('option'); o.value=window._pubCat; o.textContent=window._pubCat; sel.appendChild(o);} sel.value=window._pubCat; }
applyFilters();
}
function applyFilters(){
_sitePage=1;
var q=(document.getElementById('siteSearch')||{value:''}).value.toLowerCase();
var lt=(document.getElementById('ltFilter')||{value:''}).value;
var cat=(window._pubCat!==undefined&&window._pubCat!=='')?window._pubCat:(document.getElementById('catFilter')||{value:''}).value;
var pMin=parseInt((document.getElementById('priceMin')||{value:''}).value)||0;
var pMax=parseInt((document.getElementById('priceMax')||{value:''}).value)||999999;
var daMin=parseInt((document.getElementById('daMin')||{value:''}).value)||0;
var daMax=parseInt((document.getElementById('daMax')||{value:''}).value)||100;
// Advanced filters
var drMin=parseInt((document.getElementById('drMin')||{value:''}).value)||0;
var drMax=parseInt((document.getElementById('drMax')||{value:''}).value)||100;
var tMin=parseInt((document.getElementById('trafficMin')||{value:''}).value)||0;
var tMax=parseInt((document.getElementById('trafficMax')||{value:''}).value)||999999999;
var country=(document.getElementById('countryFilter')||{value:''}).value.toLowerCase();
var lang=(document.getElementById('langFilter')||{value:''}).value.toLowerCase();
var filtered = mySites.filter(function(s){
if(q && !s.url.toLowerCase().includes(q)) return false;
if(lt && s.lt !== lt) return false;
if(cat && String(s.cat||s.category||'').toLowerCase().indexOf(cat.toLowerCase())<0) return false;
var sp = parseInt(String(s.price||'0').replace('$',''))||0;
if(sp < pMin || sp > pMax) return false;
var da = parseInt(s.da)||0;
if(da < daMin || da > daMax) return false;
var dr = parseInt(s.dr)||0;
if(dr < drMin || dr > drMax) return false;
var traffic = parseInt(s.traffic)||0;
if(traffic < tMin || traffic > tMax) return false;
if(country && (s.country||'').toLowerCase().indexOf(country)<0) return false;
if(lang && (s.lang||s.language||'').toLowerCase().indexOf(lang)<0) return false;
var _bk=window._uplSiteBucket(s);
if(currentTab==='live' && _bk!=='live') return false;
if(currentTab==='pending' && _bk!=='pending') return false;
if(currentTab==='hold' && _bk!=='hold') return false;
if(currentTab==='rejected' && _bk!=='rejected') return false;
if(currentTab==='issues' && s.status!=='Issues') return false;
if(currentTab==='duplicate' && _bk!=='duplicate') return false;
if(currentTab==='compete' && _bk!=='compete') return false;
return true;
});
renderSites(filtered);
if(window._renderCompeteOpp)window._renderCompeteOpp();
var cm=document.getElementById('pubCatCountMsg');
if(cm) cm.textContent=cat?(filtered.length+' site'+(filtered.length===1?'':'s')+' available in '+cat+' category'):(filtered.length+' site'+(filtered.length===1?'':'s')+' available');
var nr=document.getElementById('noResultsMsg');
if(nr&&filtered.length===0) nr.textContent=q?('No site found for \u201c'+q+'\u201d — this site is not available yet. It has not been added by anyone.'):'No sites match your filters';
}
function clearFilters(){
window._pubCat='';
['siteSearch','ltFilter','catFilter','priceMin','priceMax','daMin','daMax','drMin','drMax','trafficMin','trafficMax','countryFilter','langFilter'].forEach(function(id){
var el=document.getElementById(id);
if(el) el.value='';
});
applyFilters();
}
function renderPagination(totalPages, totalItems){
var pg = document.getElementById('sitesPagination');
var info = document.getElementById('pgInfo');
var btns = document.getElementById('pgButtons');
if(!pg) return;
if(totalPages <= 1){ pg.style.display='none'; return; }
pg.style.display='flex';
info.textContent = 'Page ' + _sitePage + ' of ' + totalPages + ' (' + totalItems + ' sites)';
var html = '';
// Prev button
html += "<button onclick='goSitePage(" + (_sitePage-1) + ")' " + (_sitePage===1?'disabled':'') + " style='padding:6px 12px;border-radius:7px;border:1px solid #e2e8f0;background:" + (_sitePage===1?'#f1f5f9':'#fff') + ";color:" + (_sitePage===1?'#94a3b8':'#4f7cff') + ";font-size:12px;font-weight:600;cursor:" + (_sitePage===1?'default':'pointer') + ";font-family:inherit'>&#8592; Prev</button>";
// Page numbers
var start = Math.max(1, _sitePage-2);
var end = Math.min(totalPages, start+4);
if(end-start < 4) start = Math.max(1, end-4);
if(start > 1) html += "<button onclick='goSitePage(1)' style='padding:6px 10px;border-radius:7px;border:1px solid #e2e8f0;background:#fff;color:#475569;font-size:12px;font-weight:600;cursor:pointer;font-family:inherit'>1</button>";
if(start > 2) html += "<span style='font-size:12px;color:#94a3b8;padding:0 4px'>…</span>";
for(var i=start;i<=end;i++){
var active = i===_sitePage;
html += "<button onclick='goSitePage("+i+")' style='padding:6px 10px;border-radius:7px;border:1px solid " + (active?'#4f7cff':'#e2e8f0') + ";background:" + (active?'#4f7cff':'#fff') + ";color:" + (active?'#fff':'#475569') + ";font-size:12px;font-weight:600;cursor:pointer;font-family:inherit'>"+i+"</button>";
}
if(end < totalPages-1) html += "<span style='font-size:12px;color:#94a3b8;padding:0 4px'>…</span>";
if(end < totalPages) html += "<button onclick='goSitePage("+totalPages+")' style='padding:6px 10px;border-radius:7px;border:1px solid #e2e8f0;background:#fff;color:#475569;font-size:12px;font-weight:600;cursor:pointer;font-family:inherit'>"+totalPages+"</button>";
// Next button
html += "<button onclick='goSitePage(" + (_sitePage+1) + ")' " + (_sitePage===totalPages?'disabled':'') + " style='padding:6px 12px;border-radius:7px;border:1px solid #e2e8f0;background:" + (_sitePage===totalPages?'#f1f5f9':'#fff') + ";color:" + (_sitePage===totalPages?'#94a3b8':'#4f7cff') + ";font-size:12px;font-weight:600;cursor:" + (_sitePage===totalPages?'default':'pointer') + ";font-family:inherit'>Next &#8594;</button>";
btns.innerHTML = html;
}
function goSitePage(p){
var totalPages = Math.max(1, Math.ceil(_currentList.length / _SITES_PER_PAGE));
if(p < 1 || p > totalPages) return;
_sitePage = p;
renderSites(_currentList);
// Scroll to top of table
var el = document.getElementById('sitesList');
if(el) el.scrollIntoView({behavior:'smooth', block:'start'});
}
function updateTabCounts(){
document.getElementById('tabAllCount').textContent = mySites.length;
document.getElementById('tabLiveCount').textContent = mySites.filter(function(s){return window._uplSiteBucket(s)==='live';}).length;
document.getElementById('tabPendCount').textContent = mySites.filter(function(s){return window._uplSiteBucket(s)==='pending';}).length;
var holdEl = document.getElementById('tabHoldCount');
var rejEl = document.getElementById('tabRejCount');
var dupEl = document.getElementById('tabDupCount');
if(holdEl) holdEl.textContent = mySites.filter(function(s){return s.status==='hold';}).length;
if(rejEl) rejEl.textContent = mySites.filter(function(s){return window._uplSiteBucket(s)==='rejected';}).length;
if(dupEl) dupEl.textContent = mySites.filter(function(s){return s.status==='duplicate';}).length;
try{renderPubCategories();}catch(e){}
var compEl = document.getElementById('tabCompeteCount');
if(compEl) compEl.textContent = mySites.filter(function(s){return window._uplSiteBucket(s)==='compete';}).length;
// saveSites yahan nahi: har render par poori list localStorage mein
// likhna load slow karta tha. Cache explicit actions/merge par banta hai.
}
var _sitePage = 1;
var _SITES_PER_PAGE = 25;
var _currentList = [];
function renderSites(list){
if(list===undefined) list=mySites;
_currentList = list;
updateTabCounts();
var tbody = document.getElementById('sitesTbody');
var emptyEl = document.getElementById('emptyState');
var listEl = document.getElementById('sitesList');
var countEl = document.getElementById('siteCount');
var noRes = document.getElementById('noResultsMsg');
if(mySites.length === 0){
emptyEl.style.display = 'block';
listEl.style.display = 'none';
return;
}
emptyEl.style.display = 'none';
listEl.style.display = 'block';
if(noRes) noRes.style.display = list.length===0?'block':'none';
var totalPages = Math.max(1, Math.ceil(list.length / _SITES_PER_PAGE));
if(_sitePage > totalPages) _sitePage = 1;
var start = (_sitePage - 1) * _SITES_PER_PAGE;
var pageList = list.slice(start, start + _SITES_PER_PAGE);
if(countEl) countEl.textContent = 'Showing ' + (start+1) + '–' + Math.min(start+_SITES_PER_PAGE, list.length) + ' of ' + list.length + ' site' + (list.length>1?'s':'');
renderPagination(totalPages, list.length);
try{ var tc=document.getElementById('totalSiteCount'); if(tc) tc.textContent=mySites.length; }catch(e){}
tbody.innerHTML = pageList.map(function(s){

var statusColor, statusBg, statusText;
if(window._uplSiteBucket(s)==='compete'){
statusColor='#ea580c'; statusBg='#ea580c'; statusText='⚔️ Compete';
} else if(s.status==='pending'){
statusColor='#d97706'; statusBg='#d97706'; statusText='Pending Review';
} else if(s.status==='hold'){
statusColor='#7c3aed'; statusBg='#7c3aed'; statusText='On Hold';
} else if(s.status==='rejected'){
statusColor='#ef4444'; statusBg='#ef4444'; statusText='Rejected';
} else if(s.active===false){
statusColor='#94a3b8'; statusBg='#94a3b8'; statusText='Inactive';
} else {
statusColor='#16a34a'; statusBg='#16a34a'; statusText='Active';
}
return "<tr style='border-bottom:1px solid #e2e8f0' onmouseover=\"this.style.background='#f8faff'\" onmouseout=\"this.style.background='#fff'\">" +
"<td style='padding:12px 16px;white-space:nowrap'><div class='upl-site-head'><div class='upl-site-name' style='font-weight:700;font-size:13px'>" + s.url + "</div>" + (s.country?("<div class='upl-flag-wrap'>" + (typeof uplFlagHtml==='function'?uplFlagHtml(s.country,30):'') + "<span class='upl-flag-label'>Top Traffic Country</span></div>"):"") + "</div><div class='upl-mob-meta'>Keywords <span class='upl-kw-num'>" + ((s.keywords===''||s.keywords==null)?'—':Number(String(s.keywords).replace(/,/g,'')).toLocaleString('en-US')) + "</span></div>" +
(s.status==='rejected'&&(s.rejectReason||s.reviewReason)?"<div style='font-size:11px;color:#ef4444;font-weight:600;white-space:normal;max-width:300px;margin-top:3px;line-height:1.45'>🚫 Reason: "+String(s.rejectReason||s.reviewReason).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;')+"</div>":"") +
(s._compete?"<div style='font-size:11px;color:#ea580c;font-weight:700;white-space:normal;max-width:300px;margin-top:3px;line-height:1.45'>⚔️ "+(s._competeOthers&&s._competeOthers.length?("Competing with "+s._competeOthers.length+" other publisher"+(s._competeOthers.length>1?"s":"")+" · lowest $"+s._competeLowest+" · "+(s._competeWinning?"🏆 you are winning":(s._competeTie?"same price — lower your price to win":"lower your price to win"))):("Won by compete"+(s.competePrevPublisher?" from "+String(s.competePrevPublisher).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;'):"")+(s.competePrevPrice?" ($"+s.competePrevPrice+")":"")))+"</div>":"") +
"</td>" +
"<td style='padding:12px 16px;white-space:nowrap'><span style='background:#e0e7ff;color:#4f7cff;font-size:11px;font-weight:700;padding:3px 8px;border-radius:5px;white-space:nowrap'>DA " + (s.da===''||s.da==null?'—':s.da) + "</span></td>" +
"<td style='padding:12px 16px;white-space:nowrap'><span style='background:#ccfbf1;color:#0d9488;font-size:11px;font-weight:700;padding:3px 8px;border-radius:5px;white-space:nowrap'>DR " + (s.dr===''||s.dr==null?'—':s.dr) + "</span></td>" +
"<td style='padding:12px 16px;font-size:13px;color:#475569;white-space:nowrap'><span class='upl-tr-val'>" + (s.traffic===''||s.traffic==null?'—':Number(String(s.traffic).replace(/,/g,'')).toLocaleString('en-US')) + "</span></td>" +
"<td style='padding:12px 16px;white-space:nowrap'><span style='background:#dcfce7;color:#16a34a;font-size:11px;font-weight:700;padding:3px 8px;border-radius:5px;white-space:nowrap'>" + (s.lt||'—') + "</span></td>" +
"<td style='padding:12px 16px;font-family:Manrope,sans-serif;font-size:14px;font-weight:800;white-space:nowrap'>$" + (s.gP||String(s.price||'0').replace('$','')) + "</td>" +
"<td style='padding:12px 16px;white-space:nowrap'><span style='display:inline-flex;align-items:center;gap:5px;font-size:12px;font-weight:600;color:"+statusColor+"'><span style='width:6px;height:6px;border-radius:50%;background:"+statusBg+";display:inline-block;flex-shrink:0'></span>" + statusText + "</span></td>" +
"<td style='padding:12px 16px;white-space:nowrap'>" +
"<div style='display:flex;align-items:center;gap:6px'>" +
"<button data-action='edit' data-sid='" + s.id + "' style=\"display:inline-flex;align-items:center;gap:4px;background:#4f7cff;border:none;color:#fff;border-radius:7px;padding:6px 12px;font-size:12px;font-weight:600;cursor:pointer;font-family:inherit\"><svg width=\"12\" height=\"12\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2.5\"><path d=\"M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7\"/><path d=\"M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z\"/></svg> Edit</button>" +
(window._uplSiteBucket(s)==='compete'?"<button onclick=\"window._openCompetePopup('" + s.id + "')\" style=\"display:inline-flex;align-items:center;gap:4px;background:#ea580c;border:none;color:#fff;border-radius:7px;padding:6px 12px;font-size:12px;font-weight:700;cursor:pointer;font-family:inherit\">⚔️ Compete</button>" : "") +
"<button data-action='toggle' data-sid='" + s.id + "' style=\"background:#f1f5f9;border:1px solid #e2e8f0;color:#475569;border-radius:7px;padding:6px 8px;font-size:12px;font-weight:700;cursor:pointer;font-family:inherit;letter-spacing:1px\">···</button>" +
"</div>" +
"</td></tr>" +
"<tr id='det-" + s.id + "' style='display:none'>" +
"<td colspan='8' style='padding:0'>" +
"<div class='upl-det' style='background:linear-gradient(135deg,#f8faff 0%,#f0f4ff 100%);padding:24px 24px 20px;border-left:4px solid #4f7cff'>" +
/* TOP STATS ROW */
"<div class='upl-det-stats' style='display:grid;grid-template-columns:repeat(4,1fr);gap:0;background:#fff;border:1px solid #e2e8f0;border-radius:12px;overflow:hidden;margin-bottom:18px;box-shadow:0 1px 6px rgba(0,0,0,.06)'>" +
(function(){
var sc = s.status==='Live'?'#22c55e':s.status==='pending'?'#f59e0b':s.status==='hold'?'#7c3aed':'#ef4444';
var st = s.status==='Live'?'Live':s.status==='pending'?'Pending Review':s.status==='hold'?'On Hold':s.status==='Inactive'?'Inactive':'Rejected';
var stc = s.status==='Live'?'#15803d':s.status==='pending'?'#92400e':s.status==='hold'?'#5b21b6':'#b91c1c';
return "<div style='padding:16px 20px;border-right:1px solid #e2e8f0'><div style='font-size:10px;font-weight:700;color:#94a3b8;text-transform:uppercase;letter-spacing:.8px;margin-bottom:6px'>Status</div><div style='display:flex;align-items:center;gap:6px'><span style='width:8px;height:8px;border-radius:50%;background:"+sc+";display:inline-block'></span><span style='font-size:14px;font-weight:800;color:"+stc+"'>"+st+"</span></div><div style='font-size:11px;color:#94a3b8;margin-top:2px'>"+(s.role||'Contributor')+"</div></div>";
})() +
(function(){var o=window._siteOrderStats?window._siteOrderStats(s):{done:0,total:0,earn:0};var pct=o.total?Math.round(o.done/o.total*100)+'%':'—';return "<div style='padding:16px 20px;border-right:1px solid #e2e8f0'><div style='font-size:10px;font-weight:700;color:#94a3b8;text-transform:uppercase;letter-spacing:.8px;margin-bottom:6px'>Completion Rate</div><div style='font-size:14px;font-weight:800;color:#0f172a'>"+pct+" <span style='font-size:11px;color:#94a3b8;font-weight:600'>("+o.done+"/"+o.total+" orders)</span></div></div>";})() +
"<div style='padding:16px 20px;border-right:1px solid #e2e8f0'><div style='font-size:10px;font-weight:700;color:#94a3b8;text-transform:uppercase;letter-spacing:.8px;margin-bottom:6px'>Avg Lifetime of Links</div><div style='font-size:14px;font-weight:800;color:#0f172a'>Permanent ♾️</div></div>" +
"<div style='padding:16px 20px'><div style='font-size:10px;font-weight:700;color:#94a3b8;text-transform:uppercase;letter-spacing:.8px;margin-bottom:6px'>Turnaround Time</div><div style='font-size:14px;font-weight:800;color:#0f172a'>"+(s.tatLabel||(s.tat?s.tat+" days":"—"))+"</div></div>" +
"</div>" +
(window._siteExtraHtml?window._siteExtraHtml(s):"") +
/* MAIN DETAIL CARDS */
"<div class='upl-det-main' style='display:grid;grid-template-columns:1.2fr 1fr 1fr;gap:14px;margin-bottom:18px'>" +
/* PRICING CARD */
"<div class='upl-det-card' style='background:#fff;border:1px solid #e2e8f0;border-radius:12px;overflow:hidden;box-shadow:0 1px 6px rgba(0,0,0,.05)'>" +
"<div class='upl-det-head' style='padding:12px 16px;background:#f8faff;border-bottom:1px solid #e2e8f0;display:flex;align-items:center;gap:7px'><span style='font-size:15px'>💰</span><span style='font-size:12px;font-weight:800;color:#0f172a;text-transform:uppercase;letter-spacing:.5px'>Pricing</span></div>" +
"<div style='padding:14px 16px'>" +
"<div style='display:flex;align-items:center;justify-content:space-between;padding:8px 0;border-bottom:1px solid #f1f5f9'>" +
"<span style='font-size:13px;color:#64748b'>Content placement</span>" +
"<div style='display:flex;align-items:center;gap:8px'>" +
"<span style='font-size:16px;font-weight:900;font-family:Manrope,sans-serif;color:" + (s.priceIssues&&s.priceIssues.length?'#f59e0b':'#0f172a') + "' id='p1-" + s.id + "'>" + (s.p1?'$'+s.p1:'N/A') + "</span>" +
(s.priceIssues&&s.priceIssues.length?"<button onclick=\"openChangePriceModal('"+s.id+"',1)\" title='"+s.priceIssues[0]+"' style='background:#fff7ed;border:1px solid #fcd34d;color:#f59e0b;border-radius:6px;width:26px;height:26px;cursor:pointer;font-size:13px;display:flex;align-items:center;justify-content:center'>⚠️</button>":"") +
"<button onclick=\"editPrice('" + s.id + "',1)\" style='background:#f0f4ff;border:1px solid #c7d7ff;color:#4f7cff;border-radius:6px;width:26px;height:26px;cursor:pointer;font-size:13px;display:flex;align-items:center;justify-content:center'>✏️</button>" +
"</div>" +
"</div>" +
"<div style='display:flex;align-items:center;justify-content:space-between;padding:8px 0;border-bottom:1px solid #f1f5f9'>" +
"<span style='font-size:13px;color:#64748b'>Writing &amp; placement</span>" +
"<div style='display:flex;align-items:center;gap:8px'><span style='font-size:16px;font-weight:900;color:#0f172a;font-family:Manrope,sans-serif' id='p2-" + s.id + "'>" + (s.p2?'$'+s.p2:'N/A') + "</span><button onclick=\"editPrice('" + s.id + "',2)\" style='background:#f0f4ff;border:1px solid #c7d7ff;color:#4f7cff;border-radius:6px;width:26px;height:26px;cursor:pointer;font-size:13px;display:flex;align-items:center;justify-content:center'>✏️</button></div>" +
"</div>" +
"<div style='display:flex;align-items:center;justify-content:space-between;padding:8px 0'>" +
"<span style='font-size:13px;color:#64748b'>Link insertion (1 link; 2 links +50%)</span>" +
"<div style='display:flex;align-items:center;gap:8px'><span style='font-size:16px;font-weight:900;color:#0f172a;font-family:Manrope,sans-serif' id='p5-" + s.id + "'>" + ((parseFloat(s.p5||s.liPrice)>0)?'$'+(s.p5||s.liPrice):'N/A') + "</span><button onclick=\"editPrice('" + s.id + "',5)\" style='background:#f0f4ff;border:1px solid #c7d7ff;color:#4f7cff;border-radius:6px;width:26px;height:26px;cursor:pointer;font-size:13px;display:flex;align-items:center;justify-content:center'>✏️</button></div>" +
"</div>" +
"</div>" +
"</div>" +
/* SITE INFO CARD */
"<div class='upl-det-card' style='background:#fff;border:1px solid #e2e8f0;border-radius:12px;overflow:hidden;box-shadow:0 1px 6px rgba(0,0,0,.05)'>" +
"<div class='upl-det-head' style='padding:12px 16px;background:#f8faff;border-bottom:1px solid #e2e8f0;display:flex;align-items:center;gap:7px'><span style='font-size:15px'>🌐</span><span style='font-size:12px;font-weight:800;color:#0f172a;text-transform:uppercase;letter-spacing:.5px'>Site Info</span></div>" +
"<div style='padding:14px 16px;display:flex;flex-direction:column;gap:9px'>" +
"<div style='display:flex;justify-content:space-between;align-items:center'><span style='font-size:12px;color:#64748b'>Categories</span><span style='font-size:13px;font-weight:700;color:#0f172a;text-align:right;max-width:140px'>" + (String(s.cat||'').replace(/&/g,'&amp;').replace(/</g,'&lt;')||'—') + "</span></div>" +
"<div style='display:flex;justify-content:space-between;align-items:center'><span style='font-size:12px;color:#64748b'>Top Traffic Country</span><span style='font-size:13px;font-weight:700;color:#0f172a;display:inline-flex;align-items:center;gap:6px'><span class='upl-det-flag'>" + (s.country&&typeof uplFlagHtml==='function'?uplFlagHtml(s.country,24):'') + "</span>" + (s.country||'—') + "</span></div>" +
"<div style='display:flex;justify-content:space-between;align-items:center'><span style='font-size:12px;color:#64748b'>Language</span><span style='font-size:13px;font-weight:700;color:#0f172a'>" + (s.lang||'—') + "</span></div>" +
"<div style='display:flex;justify-content:space-between;align-items:center'><span style='font-size:12px;color:#64748b'>Max links/article</span><span style='font-size:13px;font-weight:700;color:#0f172a'>" + ((s.maxLinks===''||s.maxLinks==null)?'—':s.maxLinks) + "</span></div>" +
"</div>" +
"</div>" +
/* CONTENT POLICY CARD */
"<div class='upl-det-card' style='background:#fff;border:1px solid #e2e8f0;border-radius:12px;overflow:hidden;box-shadow:0 1px 6px rgba(0,0,0,.05)'>" +
"<div class='upl-det-head' style='padding:12px 16px;background:#f8faff;border-bottom:1px solid #e2e8f0;display:flex;align-items:center;gap:7px'><span style='font-size:15px'>📋</span><span style='font-size:12px;font-weight:800;color:#0f172a;text-transform:uppercase;letter-spacing:.5px'>Content Policy</span></div>" +
"<div style='padding:14px 16px;display:flex;flex-direction:column;gap:9px'>" +
"<div style='display:flex;justify-content:space-between;align-items:center'><span style='font-size:12px;color:#64748b'>Link type</span><span style='background:#dcfce7;color:#16a34a;font-size:11px;font-weight:700;padding:3px 10px;border-radius:100px'>" + (s.lt||'—') + "</span></div>" +
"<div style='display:flex;justify-content:space-between;align-items:center'><span style='font-size:12px;color:#64748b'>LI Links Allowed</span><span style='font-size:13px;font-weight:700;color:#0f172a'>1 (2 links +50%)</span></div>" +
"<div style='display:flex;justify-content:space-between;align-items:center'><span style='font-size:12px;color:#64748b'>Links Allowed</span><span style='font-size:13px;font-weight:700;color:#0f172a'>"+((s.maxLinks===''||s.maxLinks==null)?'—':s.maxLinks)+"</span></div>" +
"<div style='display:flex;justify-content:space-between;align-items:center'><span style='font-size:12px;color:#64748b'>TAT</span><span style='font-size:13px;font-weight:700;color:#0f172a'>"+(s.tatLabel||(s.tat?s.tat+' days':'—'))+"</span></div>" +
(s.wordCount?"<div style='display:flex;justify-content:space-between;align-items:center'><span style='font-size:12px;color:#64748b'>Min. Words</span><span style='font-size:13px;font-weight:700;color:#0f172a'>"+s.wordCount+"+ words</span></div>":"") +
"</div>" +
"</div>" +
"</div>" +
/* ACTION BUTTONS */
"<div class='upl-det-actions' style='display:flex;align-items:center;gap:10px'>" +
"<button data-action='deactivate' data-sid='" + s.id + "' style='background:"+(s.status==='Inactive'?'#16a34a':'#0f172a')+";color:#fff;border:none;border-radius:8px;padding:10px 20px;font-size:13px;font-weight:700;cursor:pointer;font-family:inherit;display:flex;align-items:center;gap:7px'>"+(s.status==='Inactive'?'▶️ Activate':'⏸️ Deactivate')+"</button>" +
"<button data-action='edit' data-sid='" + s.id + "' style='background:#f0f4ff;border:1px solid #c7d7ff;color:#4f7cff;border-radius:8px;padding:10px 20px;font-size:13px;font-weight:700;cursor:pointer;font-family:inherit;display:flex;align-items:center;gap:7px'>✏️ Edit Site</button>" +
(!s.isTeamSite?"<button onclick=\"window.uplVerifyOwnership&&window.uplVerifyOwnership('"+String(s.url||'').replace(/'/g,'')+"','"+(parseFloat(String(s.price||'').replace('$',''))||'')+"')\" style='background:#fffbeb;border:1px solid #fcd34d;color:#b45309;border-radius:8px;padding:10px 20px;font-size:13px;font-weight:700;cursor:pointer;font-family:inherit;display:flex;align-items:center;gap:7px'>👑 Verify ownership</button>":"") +
"<button data-action='delete' data-sid='" + s.id + "' style='background:#ef4444;color:#fff;border:none;border-radius:8px;padding:10px 18px;font-size:13px;font-weight:700;cursor:pointer;font-family:inherit;display:flex;align-items:center;gap:7px'>🗑 Delete Site</button>" +
"</div>" +
"</div>" +
"</td>" +
"</tr>";
}).join('');
}
function toggleDetails(id){
var row = document.getElementById('det-'+id);
if(row) row.style.display = row.style.display==='none'?'table-row':'none';
}
function editSite(id){
var s = mySites.find(function(x){return String(x.id)===String(id);});
if(!s) return;
// Edit hamesha normal boxes se khule: purani add-form validation ki red styling saaf karo.
// (Save par _validateSingleSite dobara chalega, is liye missing field tab hi red hoga.)
document.querySelectorAll('.ic2 input,.ic2 textarea,.ic2 select,.pi-w input,.ro,#role-owner-lbl,#role-contrib-lbl').forEach(function(el){
el.style.borderColor='';el.style.background='';el.style.boxShadow='';el.removeAttribute('aria-invalid');
});
if(typeof clearUrlError==='function')clearUrlError();
// ── URL ──
var urlIn = document.getElementById('urlIn');
if(urlIn) urlIn.value = s.url;
var du = document.getElementById('du');
if(du) du.textContent = s.url;
// ── DA, DR, Traffic, Semrush ──
var allInputs = document.querySelectorAll('.ic2 .fi');
if(allInputs[0]) allInputs[0].value = s.da||'';
if(allInputs[1]) allInputs[1].value = s.dr||'';
if(allInputs[2]) allInputs[2].value = s.traffic||'';
// ── Language & Country (auto-detected display) ──
var lv=document.getElementById('langVal'), cv=document.getElementById('countryVal');
if(lv) lv.textContent = s.lang||'English';
if(cv) cv.textContent = s.country||'USA';
// ── Categories display ──
var cd=document.getElementById('catsDisplay');
if(cd && s.cat){
var colors=['#e0e7ff:#4f7cff','#fef3c7:#d97706','#fce7f3:#db2777'];
cd.innerHTML=s.cat.split(',').map(function(cat,i){
var col=colors[i%3]; var bg=col.split(':')[0],tx=col.split(':')[1];
return '<span style="background:'+bg+';color:'+tx+';font-size:12px;font-weight:700;padding:5px 12px;border-radius:100px">'+cat.trim()+'</span>';
}).join('');
}
// ── Link Type (radio) ──
var ltVal = (s.lt||s.linkType||'Dofollow').trim();
document.querySelectorAll('input[name="lt"]').forEach(function(r){
var label = r.closest('.ro');
if(label && label.textContent.trim()===ltVal){
r.checked=true;
document.querySelectorAll('.ro').forEach(function(l){l.classList.remove('sel');});
label.classList.add('sel');
}
});
// ── Word Count ──
var wcVal = s.wordCount||'500';
document.querySelectorAll('.wc').forEach(function(w){
w.classList.remove('on');
if(w.textContent.trim()===wcVal) w.classList.add('on');
});
// ── Prices ──
var piInputs=document.querySelectorAll('.pi-w input');
if(piInputs[0]) piInputs[0].value=s.p1||'';
if(piInputs[1]) piInputs[1].value=s.p2||'';
if(piInputs[2]) piInputs[2].value=s.p3||'';
if(piInputs[3]) piInputs[3].value=s.p4||'';
if(piInputs[4]) piInputs[4].value=s.p5||'';
// ── Max Links ──
var mlSel=document.querySelector('.ic2 select.fis:last-of-type')||document.querySelector('select.fis');
if(mlSel && s.maxLinks){ mlSel.value=s.maxLinks; }
// ── Owner / Contributor Role ──
var roleVal = (s.role&&s.role.indexOf('Owner')===0)?'Owner':'Contributor';
document.querySelectorAll('input[name="siteRole"]').forEach(function(r){
r.checked = (r.value===roleVal);
var lbl = document.getElementById('role-'+r.value.toLowerCase()+'-lbl');
if(lbl){
lbl.style.borderColor = r.checked?'var(--ac)':'var(--br)';
lbl.style.background = r.checked?'var(--ac-soft)':'';
}
});
// ── Requirements ──
var reqTa=document.querySelector('textarea.ta');
if(reqTa) reqTa.value=s.requirements||s.req||'';
// ── Sample post ──
var linksBox=document.getElementById('links');
if(linksBox){
var sp=s.samplePost||s.sample_url||'';
linksBox.innerHTML='<div class="lr"><input class="lf" type="url" placeholder="https://yoursite.com/article-title" oninput="validateSampleLink(this)"><button class="la" onclick="addL()">+</button></div>';
var spInp=linksBox.querySelector('.lf'); if(spInp) spInp.value=sp;
var lerr=document.getElementById('linksError'); if(lerr) lerr.style.display='none';
}
window._editingId=id;
setSingleSiteFormMode(true);
go(4);
}
// ── PRICE ANALYSIS & CHANGE PRICE MODAL ──
function getPriceAnalysis(siteId, priceNum){
var s = mySites.find(function(x){ return String(x.id) === String(siteId); });
if(!s) return null;
var myPrice = parseFloat(s['p'+priceNum]||s.p1||0);
if(!myPrice) return null;
var mySiteDA = parseFloat(s.da)||0;
// Calculate market median from comparable DA sites
var comparablePrices = [];
try{
var reg = JSON.parse(localStorage.getItem('uplyncio_pub_registry')||'{}');
var myUid = localStorage.getItem('uplyncio_currentUid')||'';
Object.keys(reg).forEach(function(uid){
if(uid === myUid) return;
(reg[uid]||[]).forEach(function(cs){
var csDA = parseFloat(cs.da)||0;
var csP = parseFloat(cs.p1||cs.price||0);
if(csDA > 0 && csP > 0 && Math.abs(csDA - mySiteDA) <= 15) comparablePrices.push(csP);
});
});
}catch(e){}
var median = null;
if(comparablePrices.length >= 3){
comparablePrices.sort(function(a,b){return a-b;});
var mid = Math.floor(comparablePrices.length/2);
median = comparablePrices.length%2===0
? (comparablePrices[mid-1]+comparablePrices[mid])/2
: comparablePrices[mid];
median = Math.round(median);
} else {
if(mySiteDA >= 70) median = 400;
else if(mySiteDA >= 50) median = 150;
else if(mySiteDA >= 30) median = 70;
else median = 30;
}
var pct = median > 0 ? ((myPrice - median) / median * 100) : 0;
var hasIssue = pct > 20 && median > 0;
var issues = hasIssue
? [{type:'too_high', msg:'Your price is '+Math.abs(pct).toFixed(0)+'% higher than similar sites. Lower pricing = more orders!', recommended: median}]
: [];
return {
myPrice: myPrice,
median: median,
pct: pct,
issues: issues,
recommended: median,
hasIssue: hasIssue
};
}
function getSuggestedPrice(da, dr){
// Max acceptable price per DA range — above this = red warning
if(da >= 80) return {max:250, s1:80, s2:120, s3:180};
if(da >= 70) return {max:180, s1:50, s2:80, s3:120};
if(da >= 60) return {max:120, s1:30, s2:50, s3:80};
if(da >= 50) return {max:80, s1:20, s2:35, s3:50};
if(da >= 40) return {max:50, s1:10, s2:20, s3:30};
if(da >= 30) return {max:30, s1:5, s2:10, s3:20};
return {max:20, s1:3, s2:5, s3:10};
}
function openChangePriceModal(siteId, priceNum){
var analysis = getPriceAnalysis(siteId, priceNum);
var s = mySites.find(function(x){ return String(x.id) === String(siteId); });
if(!s || !analysis) return;
var old = document.getElementById('changePriceMdl');
if(old) old.remove();
var da = parseInt(s.da)||0;
var dr = parseInt(s.dr)||0;
var suggest = getSuggestedPrice(da, dr);
var issue = analysis.issues[0] || {};
var priceColor = analysis.hasIssue ? '#f59e0b' : '#16a34a';
var insightText = issue.msg || 'Your price looks good for this DA range.';
// Smart suggestion text
var suggestText = '';
var isTooHigh = analysis.myPrice > suggest.max;
if(isTooHigh){
suggestText = '⚠️ Your price is <strong>too high</strong> for DA '+da+' sites. Most buyers skip sites priced above $'+suggest.max+'. Lower your price to start getting orders.';
priceColor = '#ef4444';
} else {
suggestText = '✅ Good price! Keep it competitive to attract more buyers.';
}
var el = document.createElement('div');
el.id = 'changePriceMdl';
el.style.cssText = 'position:fixed;inset:0;background:rgba(0,0,0,.55);z-index:999999;display:flex;align-items:center;justify-content:center;backdrop-filter:blur(4px)';
el.innerHTML =
'<div style="background:#fff;border-radius:20px;padding:36px 38px;width:440px;max-width:92vw;position:relative;box-shadow:0 30px 80px rgba(0,0,0,.25)">'
+'<button onclick="document.getElementById(\'changePriceMdl\').remove()" style="position:absolute;top:16px;right:16px;background:none;border:none;font-size:22px;cursor:pointer;color:#94a3b8">×</button>'
+'<div style="font-family:Manrope,sans-serif;font-size:22px;font-weight:800;color:#0f172a;margin-bottom:6px;text-align:center">Change price</div>'
+'<div style="font-size:13px;color:#94a3b8;text-align:center;margin-bottom:22px">'+s.url+' · DA '+da+' · DR '+dr+'</div>'
// Current price
+'<div style="background:#f8faff;border-radius:12px;padding:16px 18px;margin-bottom:16px;text-align:center">'
+'<div style="font-size:11px;color:#94a3b8;font-weight:600;margin-bottom:6px">YOUR CURRENT PRICE</div>'
+'<div style="font-size:28px;font-weight:900;color:'+priceColor+';font-family:Manrope,sans-serif">$'+analysis.myPrice.toFixed(0)+'</div>'
+'</div>'
// Suggestion
+'<div style="background:'+(analysis.hasIssue?'#fff7ed':'#f0fdf4')+';border-radius:10px;padding:14px 16px;margin-bottom:16px;font-size:13px;color:'+(analysis.hasIssue?'#92400e':'#166534')+';line-height:1.6">'+suggestText+'</div>'
// Quick price buttons

// Custom price input

+'<input id="cpmNewPrice" type="number" value="'+analysis.myPrice+'" placeholder="Enter price" style="width:100%;padding:13px 16px;border:1.5px solid #e2e8f0;border-radius:12px;font-size:15px;font-family:inherit;box-sizing:border-box;margin-bottom:14px;outline:none;background:#fff;color:#1a202c" onfocus="this.style.borderColor=\'#4f7cff\'" onblur="this.style.borderColor=\'#e2e8f0\'">'
+'<button onclick="applyCustomPrice(\''+siteId+'\','+priceNum+')" style="width:100%;padding:14px;background:#4f7cff;color:#fff;border:none;border-radius:12px;font-size:14px;font-weight:700;cursor:pointer;font-family:inherit">Update Price</button>'
+'</div>';
document.body.appendChild(el);
el.addEventListener('click', function(e){ if(e.target===el) el.remove(); });
}
function applyCustomPrice(siteId, priceNum){
var inp = document.getElementById('cpmNewPrice');
var val = parseFloat(inp ? inp.value : 0);
if(!val || val <= 0){ toast('⚠️ Enter a valid price', '#d97706'); return; }
applyPriceChange(siteId, priceNum, val);
var el = document.getElementById('changePriceMdl');
if(el) el.remove();
toast('✅ Price updated to $'+val, '#16a34a');
}
function applyPriceChange(siteId, priceNum, newPrice){
var s = mySites.find(function(x){ return String(x.id) === String(siteId); });
if(!s) return;
var key = 'p'+priceNum;
s[key] = newPrice.toString();
if(priceNum === 1){ s.price = '$'+newPrice; s.guestPostPrice = newPrice.toString(); }
if(priceNum === 2){ s.writePublishPrice = newPrice.toString(); }
if(priceNum === 5){ s.liPrice = newPrice.toString(); s.liAccepted = 'Yes'; }
// Re-check for issues after price change
checkAndMarkSiteIssues(s);
saveSites([s]);
applyFilters();
toast('✅ Price updated to $'+newPrice, '#16a34a');
}
function editPrice(siteId, priceNum){
openChangePriceModal(siteId, priceNum);
}
function checkAndMarkSiteIssues(s){
var myPrice = parseFloat(s.p1||s.guestPostPrice||0);
if(!myPrice) return;
var mySiteDA = parseFloat(s.da)||0;
var issues = [];
// Only flag: price too HIGH vs market median (>20% above)
// No floor/too-low check — buyer page pricing guarantees minimum buyer price automatically
var comparablePrices = [];
try{
var reg = JSON.parse(localStorage.getItem('uplyncio_pub_registry')||'{}');
var myUid = localStorage.getItem('uplyncio_currentUid')||'';
Object.keys(reg).forEach(function(uid){
if(uid === myUid) return;
(reg[uid]||[]).forEach(function(cs){
var csDA = parseFloat(cs.da)||0;
var csP = parseFloat(cs.p1||cs.price||0);
if(csDA > 0 && csP > 0 && Math.abs(csDA - mySiteDA) <= 15) comparablePrices.push(csP);
});
});
}catch(e){}
if(comparablePrices.length >= 3){
comparablePrices.sort(function(a,b){return a-b;});
var mid = Math.floor(comparablePrices.length/2);
var median = comparablePrices.length%2===0
? (comparablePrices[mid-1]+comparablePrices[mid])/2
: comparablePrices[mid];
var pct = (myPrice - median) / median * 100;
if(pct > 20){
issues.push('Price '+pct.toFixed(1)+'% above market median ($'+Math.round(median)+') — may receive fewer orders');
}
}
s.priceIssues = issues;
if(issues.length && (s.status==='Live'||s.status==='pending')){
if(!s.priceIssueStatus) s.priceIssueStatus = s.status;
s.status = 'Issues';
} else if(!issues.length && s.status==='Issues'){
s.status = s.priceIssueStatus || 'Live';
s.priceIssueStatus = null;
}
}
function checkAllSiteIssues(){
mySites.forEach(function(s){ checkAndMarkSiteIssues(s); });
}
async function deactivateSite(id){
var s=mySites.find(function(x){return String(x.id)===String(id);});
if(!s) return;
var isActive = s.status!=='Inactive' && s.status!=='Deactivated';
if(!confirm((isActive?'Deactivate':'Activate')+' '+s.url+'?')) return;
var prev=s.status;
if(isActive){ s._prevStatus=(prev==='Live'||prev==='pending'||prev==='hold')?prev:'Live'; s.status='Inactive'; }
else { s.status=s._prevStatus||'Live'; }
s.updatedAt=new Date().toISOString();
applyFilters(); /* foran UI */
var dbStatus=s.status==='Live'?'Live':s.status==='compete'?'Pending Review':s.status==='pending'?'Pending Review':s.status==='hold'?'On Hold':s.status==='rejected'?'Rejected':'Inactive';
var ok=await window._patchSiteStatus(s,dbStatus);
if(!ok){ s.status=prev; applyFilters(); showToast('⚠️ Could not update — please try again'); return; }
saveSites(); applyFilters();
showToast(isActive ? '⏸️ Site deactivated — hidden from buyers' : '▶️ Site activated — visible to buyers');
}
function delSite(id){
if(!confirm('Remove this site from your listings?')) return;
var s = mySites.find(function(x){ return String(x.id)===String(id); });
if(s){
var domain = (s.url||'').replace(/https?:\/\//,'').replace(/\/.*/,'').toLowerCase();
var uid = localStorage.getItem('uplyncio_currentUid')||'';
if(domain && uid){
_sbSitesReq('/api/sites?domain='+encodeURIComponent(domain)+'&publisher_id='+encodeURIComponent(uid), {
method:'DELETE'
}).catch(function(){});
}
}
mySites = mySites.filter(function(x){ return String(x.id) !== String(id); });
saveSites();
applyFilters();
showToast('🗑️ Site removed from your listings');
}
// saveSites defined above
document.querySelectorAll('.ro input').forEach(function(inp){
inp.addEventListener('change',function(){
var g=this.name;
document.querySelectorAll('input[name="'+g+'"]').forEach(function(i){i.closest('.ro').classList.remove('sel');});
this.closest('.ro').classList.add('sel');
});
});
// ── AUTO DETECT ──
function autoDetectInfo(url){
var u=url.toLowerCase();
var lang='English', country='USA';
if(u.match(/\.pk$|\.pk\//)) {lang='Urdu/English';country='Pakistan';}
else if(u.match(/\.de$|\.de\//)) {lang='German';country='Germany';}
else if(u.match(/\.fr$|\.fr\//)) {lang='French';country='France';}
else if(u.match(/\.es$|\.es\//)) {lang='Spanish';country='Spain';}
else if(u.match(/\.in$|\.in\//)) {lang='English';country='India';}
else if(u.match(/\.co\.uk$|\.uk$/)){lang='English';country='UK';}
else if(u.match(/\.com\.au$|\.au$/)){lang='English';country='Australia';}
else if(u.match(/\.ca$|\.ca\//)) {lang='English';country='Canada';}
else if(u.match(/\.br$|\.br\//)) {lang='Portuguese';country='Brazil';}
else if(u.match(/\.ae$|\.ae\//)) {lang='Arabic';country='UAE';}
else if(u.match(/\.sa$|\.sa\//)) {lang='Arabic';country='Saudi Arabia';}
else if(u.match(/\.nl$|\.nl\//)) {lang='Dutch';country='Netherlands';}
else if(u.match(/\.it$|\.it\//)) {lang='Italian';country='Italy';}
else if(u.match(/\.jp$|\.jp\//)) {lang='Japanese';country='Japan';}
var cats=[];
if(u.match(/tech|digital|code|dev|software|app|cyber|gadget|hack|program/)) cats.push('Tech');
if(u.match(/finance|money|invest|bank|forex|trading|stock|fund|wealth|economy/)) cats.push('Finance');
if(u.match(/health|medical|fitness|wellness|diet|pharma|doctor|clinic/)) cats.push('Health');
if(u.match(/market|seo|social|brand|content|agency|advertis|growth/)) cats.push('Marketing');
if(u.match(/saas|software|tool|platform|cloud|crm|automation/)) cats.push('SaaS');
if(u.match(/business|entrepreneur|startup|company|corp|enterprise|biz/)) cats.push('Business');
if(u.match(/crypto|bitcoin|blockchain|nft|web3|defi|coin/)) cats.push('Crypto');
if(u.match(/travel|tour|hotel|holiday|trip|flight|vacation/)) cats.push('Travel');
if(u.match(/law|legal|attorney|lawyer|court|justice/)) cats.push('Law');
if(u.match(/edu|learn|course|school|college|university|tutor/)) cats.push('Education');
if(u.match(/fashion|style|beauty|makeup|skincare|lifestyle/)) cats.push('Lifestyle');
if(u.match(/food|recipe|restaurant|cook|chef|meal/)) cats.push('Food');
if(u.match(/sport|football|cricket|soccer|fitness|gym/)) cats.push('Sports');
if(u.match(/news|press|media|journal|magazine|report/)) cats.push('News');
if(u.match(/realestate|property|home|house|realtor|mortgage/)) cats.push('Real Estate');
if(cats.length===0) cats=['Tech','Business'];
return {lang:lang, country:country, cats:cats.slice(0,3)};
}
// ── SINGLE URL AUTO DETECT (Step 3 → Step 4) ──
function autoDetect(url){
var info=autoDetectInfo(url);
var lv=document.getElementById('langVal');
var cv=document.getElementById('countryVal');
if(lv) lv.textContent=info.lang;
if(cv) cv.textContent=info.country;
var colors=['#e0e7ff:#4f7cff','#fef3c7:#d97706','#fce7f3:#db2777'];
var disp=document.getElementById('catsDisplay');
if(disp){
disp.innerHTML=info.cats.map(function(cat,i){
var c2=colors[i]||colors[0];
return '<span style="background:'+c2.split(':')[0]+';color:'+c2.split(':')[1]+';font-size:12px;font-weight:700;padding:5px 12px;border-radius:100px">'+cat+'</span>';
}).join('');
}
}
// ── CSV/EXCEL BULK UPLOAD ──
var parsedSites=[];
// Bilal 22 Dec 2026: file select/drag par auto-upload NAHI hoga.
// File pehle stage hogi, Upload button click par hi processing start hogi.
var _uplPendingUploadFile=null;
function _uplEscHtml(t){return String(t==null?'':t).replace(/[&<>"']/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c];});}
function _uplPendingBox(){
var box=document.getElementById('uplPendingUpload');
if(box) return box;
var dz=document.getElementById('dropZone');
if(!dz||!dz.parentNode) return null;
box=document.createElement('div');
box.id='uplPendingUpload';
box.style.display='none';
dz.parentNode.insertBefore(box,dz.nextSibling);
return box;
}
function stageUploadFile(file){
if(!file) return;
var name=String(file.name||'').toLowerCase();
if(!(name.endsWith('.csv')||name.endsWith('.xlsx')||name.endsWith('.xls'))){
_uplPendingUploadFile=null;
var b0=_uplPendingBox(); if(b0){b0.style.display='none';b0.innerHTML='';}
var fi0=document.getElementById('fileInput'); if(fi0) fi0.value='';
showStatus('error','❌ Please upload .csv, .xlsx or .xls file');
return;
}
_uplPendingUploadFile=file;
var us=document.getElementById('uploadStatus'); if(us) us.style.display='none';
var pw=document.getElementById('previewWrap'); if(pw) pw.style.display='none';
var size=file.size>=1048576?(file.size/1048576).toFixed(2)+' MB':Math.max(1,Math.round(file.size/1024))+' KB';
var box=_uplPendingBox(); if(!box) return;
box.setAttribute('style','display:flex;flex-wrap:wrap;align-items:center;gap:12px;background:#f0f4ff;border:1.5px solid #c7d7ff;border-radius:12px;padding:14px 16px;margin-top:14px');
box.innerHTML='<div style="flex:1;min-width:min(240px,100%)">'
+'<div style="font-size:13.5px;font-weight:800;color:#0f172a;word-break:break-all">📄 '+_uplEscHtml(file.name)+'</div>'
+'<div style="font-size:12px;color:#64748b;margin-top:2px">'+size+' · File selected — uploading abhi start nahi hui. Upload dabane par start hogi.</div></div>'
+'<button type="button" onclick="cancelPendingUpload()" style="padding:11px 20px;background:#fff;color:#475569;border:1.5px solid #cbd5e1;border-radius:10px;font-size:13.5px;font-weight:800;cursor:pointer;font-family:inherit">✕ Cancel</button>'
+'<button type="button" id="uplStartUploadBtn" onclick="startPendingUpload()" style="padding:11px 30px;background:linear-gradient(135deg,#00d4aa,#00b894);color:#fff;border:none;border-radius:10px;font-size:14px;font-weight:800;cursor:pointer;font-family:inherit;box-shadow:0 2px 10px rgba(0,212,170,.35)">⬆️ Upload</button>';
try{box.scrollIntoView({behavior:'smooth',block:'nearest'});}catch(e){}
}
function startPendingUpload(){
if(!_uplPendingUploadFile) return;
var file=_uplPendingUploadFile;
_uplPendingUploadFile=null;
var box=_uplPendingBox(); if(box){box.style.display='none';box.innerHTML='';}
var fi=document.getElementById('fileInput'); if(fi) fi.value='';
handleFile(file);
}
function cancelPendingUpload(){
_uplPendingUploadFile=null;
var box=_uplPendingBox(); if(box){box.style.display='none';box.innerHTML='';}
var fi=document.getElementById('fileInput'); if(fi) fi.value='';
var us=document.getElementById('uploadStatus'); if(us) us.style.display='none';
}
function handleDrop(e){
e.preventDefault();
document.getElementById('dropZone').style.background='#fafbff';
document.getElementById('dropZone').style.borderColor='#c7d7ff';
var file=e.dataTransfer.files[0];
if(file) stageUploadFile(file);
}
function handleFile(file){
if(!file) return;
var name=file.name.toLowerCase();
showStatus('processing','⏳ Processing '+file.name+'...');
if(name.endsWith('.csv')){
var r=new FileReader();
r.onload=function(e){parseCSV(e.target.result,file.name);};
r.readAsText(file);
} else if(name.endsWith('.xlsx')||name.endsWith('.xls')){
if(typeof XLSX==='undefined'){
showStatus('processing','⏳ Loading Excel reader...');
var s=document.createElement('script');
s.src='https://cdnjs.cloudflare.com/ajax/libs/xlsx/0.18.5/xlsx.full.min.js';
s.onload=function(){
console.log('[Upload] SheetJS loaded successfully');
readExcel(file);
};
s.onerror=function(){
console.error('[Upload] Failed to load SheetJS from CDN');
showStatus('error','❌ Could not load Excel reader. Please try uploading as CSV instead, or check your internet connection.');
};
document.head.appendChild(s);
} else { readExcel(file); }
} else { showStatus('error','❌ Please upload .csv, .xlsx or .xls file'); }
}
function readExcel(file){
var r=new FileReader();
r.onload=function(e){
try{
var wb=XLSX.read(e.target.result,{type:'array'});
var ws=wb.Sheets[wb.SheetNames[0]];
var _aoa=XLSX.utils.sheet_to_json(ws,{header:1,defval:''});var _hi=_aoa.findIndex(function(r){return r.some(function(c){return /website url|^url$|^domain$/i.test(String(c).trim());});});if(_hi<0)_hi=0;var _heads=_aoa[_hi].map(function(c){return String(c).trim();});var json=_aoa.slice(_hi+1).filter(function(r){return r.some(function(c){return String(c).trim()!=='';});}).map(function(r){var o={};_heads.forEach(function(h,i){if(h)o[h]=r[i];});return o;});
if(!json||!json.length){showStatus('error','❌ Sheet is empty');return;}
parseJSON(json, file.name);
} catch(err){ showStatus('error','❌ Could not read file: '+err.message); }
};
r.readAsArrayBuffer(file);
}

/* Bilal 22 Dec: template sample/rules rows kabhi data nahi - sirf asal sites uthao */
function _uplValidDomain(u){u=String(u||'').trim().toLowerCase().replace(/^www\./,'');return /^[a-z0-9]([a-z0-9-]*[a-z0-9])?(\.[a-z0-9]([a-z0-9-]*[a-z0-9])?)+$/.test(u)&&/\.[a-z]{2,}$/.test(u);}
function _uplTemplateSkip(url,allText,da,price){
 var t=String(allText||'');
 if(/sample data showing|delete the sample rows|add your websites in the same format|^\s*rules\s*:|ranked keywords[^\n]*site age|data updated every 15 days|example\s*-\s*delete this row|sites with organic keywords/i.test(t))return true;
 var fp={'google.com':'100|2500','forbes.com':'95|2200','bbc.com':'96|2000','cnn.com':'94|1900','techcrunch.com':'93|1500','entrepreneur.com':'92|1400','hubspot.com':'93|1300','mashable.com':'92|1200','wired.com':'94|1450','businessinsider.com':'93|1700','theguardian.com':'95|1800','wikipedia.org':'100|2000'};
 var k=(typeof _uplDomainKey==='function')?_uplDomainKey(url):String(url||'').toLowerCase();
 return !!(fp[k]&&fp[k]===(String(Math.round(parseFloat(da)||0))+'|'+String(Math.round(parseFloat(price)||0))));
}
function parseJSON(rows, fname){
parsedSites=[];window._uplBulkParseDuplicates=[];window._uplBulkParseSamples=[];
var errors=0;
var _seenDomains={};
var sampleErrors=[];
// Debug: log first row keys
if(rows.length > 0){
var keys = Object.keys(rows[0]);
console.log('[Excel] Column headers found:', keys);
console.log('[Excel] First row data:', JSON.stringify(rows[0]).substring(0,500));
}
rows.forEach(function(row, i){
// Find URL column — try ALL possible header names + first column fallback
var url='';
var allKeys = Object.keys(row);
['Url','url','URL','Website URL','website url','website_url','Domain','domain','Site URL','site url','Website','website','Site','site'].forEach(function(k){
if(!url && row[k]) url=String(row[k]).trim().replace(/https?:\/\//,'').replace(/\/.*$/,'').replace(/['"]/g,'');
});
// Fallback: if no match, try first column that looks like a domain
if(!url && allKeys.length > 0){
for(var ki=0; ki<Math.min(allKeys.length, 3); ki++){
var val = String(row[allKeys[ki]]||'').trim();
if(val.includes('.') && val.length > 3 && !val.includes(' ') && /\.[a-z]{2,}$/i.test(val)){
url = val.replace(/https?:\/\//,'').replace(/\/.*$/,'').replace(/['"]/g,'');
break;
}
}
}
var _allText=Object.keys(row).map(function(k){return row[k];}).join(' ');var _rawDa=row['DA']||row['da']||'';var _rawPrice=row['Guest Post Price ($)']||row['GP Price ($)']||row['Guest Post Price']||row['Price']||row['price']||'';if(_uplTemplateSkip(url,_allText,_rawDa,_rawPrice))return;if(!url||!_uplValidDomain(url)){errors++;return;}
var _fakeR=_uplFakeDomainReason(url);if(_fakeR){errors++;sampleErrors.push(_fakeR);(window._uplBulkParseSamples=window._uplBulkParseSamples||[]).push(_uplDomainKey(url));return;}
var _domainKey=_uplDomainKey(url);
if(_seenDomains[_domainKey]||_uplOwnDuplicate(_domainKey)){errors++;sampleErrors.push(_domainKey+': '+_uplAlreadyAddedReason());(window._uplBulkParseDuplicates=window._uplBulkParseDuplicates||[]).push(_domainKey);return;}
_seenDomains[_domainKey]=1;
var da=0,dr=0;
['DA','da','DA (Domain Authority)','Domain Authority'].forEach(function(k){ if(row[k]) da=parseFloat(String(row[k]).replace(/[^0-9.]/g,''))||0; });
['DR','dr','DR (Domain Rating)','Domain Rating'].forEach(function(k){ if(row[k]) dr=parseFloat(String(row[k]).replace(/[^0-9.]/g,''))||0; });
var traffic=0;
['Traffic (monthly)','Traffic','traffic','Monthly Traffic','monthly traffic','Visitors'].forEach(function(k){ if(row[k]) traffic=parseFloat(String(row[k]).replace(/[^0-9]/g,''))||0; });
var cat='';
['Niche / Category','Category','category','Niche','niche','Categories'].forEach(function(k){ if(row[k]) cat=String(row[k]).trim(); });
var lt='';
['Link Type (Dofollow/Nofollow)','Link Type (Dofollow/Nofollow/Sponsored)','Link Type (DF/NF)','Link Type','link type','linktype'].forEach(function(k){ if(row[k]) lt=String(row[k]).trim(); });
var gpPrice=0;
['GP Price ($)','GP Price','Guest Post Price ($)','Guest Post Price','guest_post_price','Price','price'].forEach(function(k){ if(row[k]) gpPrice=parseFloat(String(row[k]).replace(/[^0-9.]/g,''))||0; });
var wpPrice=0;
['Write & Publish Price ($)','Write & Publish Price','W&P Price','writing price'].forEach(function(k){ if(row[k]) wpPrice=parseFloat(String(row[k]).replace(/[^0-9.]/g,''))||0; });
var maxLinks='';
['Links Allowed','How many links are allow','How many links','Max Links Per Article','max links','Max Links'].forEach(function(k){ if(row[k]) maxLinks=String(row[k]).trim(); });
var samplePost='';
['Sample post','Sample Post','Sample Post URL','sample post'].forEach(function(k){ if(row[k]) samplePost=String(row[k]).trim(); });
if(samplePost && !sampleMatchesDomain(url,samplePost)){ errors++; sampleErrors.push(url+': '+sampleMismatchReason(url,samplePost)); return; }
var tatMin=0,tatMax=0;
['TAT (days)','TAT','tat','Turnaround Time','turnaround'].forEach(function(k){ if(row[k]){var _tn=String(row[k]).match(/\d+/g)||[];if(_tn.length){tatMin=parseInt(_tn[0]);tatMax=parseInt(_tn[_tn.length-1]);}} });
var tat=tatMax;
var gpReq='';
['Requirements','requirements','Guest Post Requirements'].forEach(function(k){ if(row[k]) gpReq=String(row[k]).trim(); });
var liAccepted='No';
['Link Insertion Accepted (Yes/No)','Link Insertion Accepted','li accepted'].forEach(function(k){
if(row[k]){var v=String(row[k]).trim().toLowerCase(); liAccepted=(v==='yes'||v==='true'||v==='1')?'Yes':'No';}
});
var liPrice=0;
['Link Insertion Price ($)','Link Insertion Price','LI Price','li price'].forEach(function(k){ if(row[k]) liPrice=parseFloat(String(row[k]).replace(/[^0-9.]/g,''))||0; });
// Auto-detect LI accepted from LI price
if(liPrice > 0) liAccepted='Yes';
var liReq='';
['Link Insertion Requirements','li requirements'].forEach(function(k){ if(row[k]) liReq=String(row[k]).trim(); });
var kw=0;['Ranked Keywords (Organic)','Ranked Keywords','Organic Keywords','Keywords'].forEach(function(k){ if(row[k]) kw=parseFloat(String(row[k]).replace(/[^0-9]/g,''))||0; });
var sheetLang='',sheetCountry='';['Language','language'].forEach(function(k){ if(row[k]) sheetLang=String(row[k]).trim(); });['Country','country'].forEach(function(k){ if(row[k]) sheetCountry=String(row[k]).trim(); });
var detected=autoDetectInfo(url);
if(!cat) cat=detected.cats.join(', ');
parsedSites.push({
id:Date.now()+i,
url:url,
da:da?String(da):'',
dr:dr?String(dr):'',
traffic:traffic?String(traffic):'',
cat:cat,
lt:lt,
price:gpPrice,
wpPrice:wpPrice,
p1:gpPrice?String(gpPrice):'',
p2:wpPrice?String(wpPrice):'',
guestPostPrice:gpPrice?String(gpPrice):'',
writePublishPrice:wpPrice?String(wpPrice):'',
p3:'', p4:'', p5:liPrice?String(liPrice):'',
liAccepted:liAccepted,
liPrice:liPrice?String(liPrice):'',
liOk:liAccepted==='Yes',
liP:liPrice,
liReq:liReq,
samplePost:samplePost,
tat:tat?String(tat):'',tatMin:tatMin||'',tatMax:tatMax||'',
tatLabel:(tatMin&&tatMax&&tatMin!==tatMax)?(tatMin+'\u2013'+tatMax+' days'):(tatMax?(tatMax+' days'):''),
lang:sheetLang||detected.lang,
country:sheetCountry||detected.country,
organicKeywords:kw,keywords:kw,
maxLinks:maxLinks,
notes:gpReq,
requirements:gpReq,
req:gpReq,
wordCount:gpReq.match(/(\d+)\s*word/i)?gpReq.match(/(\d+)\s*word/i)[1]:'',
status:'pending'
});
});
if(!parsedSites.length){showStatus('error','❌ No valid sites found ('+errors+' rows skipped)'+(sampleErrors.length?' — '+sampleErrors.slice(0,3).join(' | '):''));return;}
try{
var uid=localStorage.getItem('uplyncio_currentUid')||'guest';
localStorage.setItem('uplyncio_sheet_'+uid, JSON.stringify({fname:fname,uploadedAt:new Date().toISOString(),data:parsedSites.length}));
window._uplCurrentUploadFile=fname;saveUploadHistory(fname, parsedSites.length, 'Preview ready');
}catch(e){}
showStatus(sampleErrors.length?'error':'success',(sampleErrors.length?'⚠️ ':'✅ ')+'Found '+parsedSites.length+' sites'+(errors?' ('+errors+' rows skipped)':'')+(sampleErrors.length?' — rejected: '+sampleErrors.slice(0,3).join(' | ')+(sampleErrors.length>3?' (+'+(sampleErrors.length-3)+' more sample mismatches)':''):''));
showPreview();
}
function parseCSV(text, fname){
// Proper CSV parser that handles quoted fields with commas
function csvSplit(line){
var result=[], current='', inQuotes=false;
for(var c=0;c<line.length;c++){
var ch=line[c];
if(ch==='"'){ inQuotes=!inQuotes; continue; }
if(ch===','&&!inQuotes){ result.push(current.trim()); current=''; continue; }
current+=ch;
}
result.push(current.trim());
return result;
}
var lines=text.trim().split(/\r?\n/);
if(lines.length<2){showStatus('error','❌ File is empty or has no data rows');return;}
var _hdrIdx=0;for(var _li=0;_li<Math.min(lines.length,6);_li++){if(/website url|(^|,)\s*url\s*(,|$)|(^|,)\s*domain\s*(,|$)/i.test(lines[_li])){_hdrIdx=_li;break;}}
var headers=csvSplit(lines[_hdrIdx]).map(function(h){
return h.trim().replace(/['"]/g,'').trim();
});
console.log('[CSV] Headers found:', headers);
function col(names){
for(var i=0;i<names.length;i++){
for(var j=0;j<headers.length;j++){
if(headers[j].toLowerCase()===names[i].toLowerCase()) return j;
}
}
// Partial match fallback
for(var i=0;i<names.length;i++){
for(var j=0;j<headers.length;j++){
if(headers[j].toLowerCase().indexOf(names[i].toLowerCase())>-1) return j;
}
}
return -1;
}
var urlIdx=col(['Url','URL','Website URL','website_url','Domain','site url']);
var daIdx =col(['DA','da','Domain Authority']);
var drIdx =col(['DR','dr','Domain Rating']);
var trIdx =col(['Traffic (monthly)','Traffic','Monthly Traffic','traffic']);
var ltIdx =col(['Link Type (Dofollow/Nofollow/Sponsored)','Link Type (DF/NF)','Link Type','link type']);
var mlIdx =col(['Links Allowed','How many links are allow','How many links','Max Links Per Article','Max Links','max links']);
var prIdx =col(['GP Price ($)','GP Price','Guest Post Price ($)','Guest Post Price','Price','price']);
var wpIdx =col(['Write & Publish Price ($)','Write & Publish Price','writing price']);
var liPrIdx=col(['Link Insertion Price ($)','Link Insertion Price','LI Price','li price']);
var spIdx =col(['Sample post','Sample Post','Sample Post URL','sample post']);
var tatIdx=col(['TAT (days)','TAT','tat','Turnaround']);
var reqIdx=col(['Requirements','requirements','Guest Post Requirements','notes']);
var catIdx=col(['Niche / Category','Category','category','Niche','niche']);
var kwIdx=col(['Ranked Keywords (Organic)','Ranked Keywords','Organic Keywords','Keywords']);
var langIdx=col(['Language','lang']);
var cntIdx=col(['Country','location']);
if(urlIdx===-1){showStatus('error','❌ Could not find "Url" column. Check your sheet format.');return;}
console.log('[CSV] Column mapping:', {url:urlIdx,da:daIdx,dr:drIdx,tr:trIdx,lt:ltIdx,ml:mlIdx,pr:prIdx,wp:wpIdx,li:liPrIdx,sp:spIdx,tat:tatIdx,req:reqIdx});
parsedSites=[];window._uplBulkParseDuplicates=[];window._uplBulkParseSamples=[];
var errors=0;
var sampleErrors=[];
var _seenDomains={};
for(var i=_hdrIdx+1;i<lines.length;i++){
var row=csvSplit(lines[i]);
if(!row[urlIdx]||!row[urlIdx].trim()){errors++;continue;}
var url=row[urlIdx].trim().replace(/https?:\/\//,'').replace(/\/.*$/,'').replace(/['"]/g,'');
if(_uplTemplateSkip(url,row.join(' '),daIdx>-1?row[daIdx]:'',prIdx>-1?row[prIdx]:''))continue;if(!url||!_uplValidDomain(url)){errors++;continue;}
var _fakeR=_uplFakeDomainReason(url);if(_fakeR){errors++;sampleErrors.push(_fakeR);(window._uplBulkParseSamples=window._uplBulkParseSamples||[]).push(_uplDomainKey(url));continue;}
var _domainKey=_uplDomainKey(url);
if(_seenDomains[_domainKey]||_uplOwnDuplicate(_domainKey)){errors++;sampleErrors.push(_domainKey+': '+_uplAlreadyAddedReason());(window._uplBulkParseDuplicates=window._uplBulkParseDuplicates||[]).push(_domainKey);continue;}
_seenDomains[_domainKey]=1;
var detected=autoDetectInfo(url);
var finalCat=(catIdx>-1&&row[catIdx]&&row[catIdx].trim()) ? row[catIdx].trim() : detected.cats.join(', ');
var finalLang=(langIdx>-1&&row[langIdx]&&row[langIdx].trim()) ? row[langIdx].trim() : detected.lang;
var finalCnt =(cntIdx>-1&&row[cntIdx]&&row[cntIdx].trim()) ? row[cntIdx].trim() : detected.country;
function cleanN(v){ return parseFloat(String(v||'0').replace(/[^0-9.]/g,''))||0; }
function cleanS(v){ return String(v||'').replace(/['"]/g,'').trim(); }
var gpPrice = prIdx>-1 ? cleanN(row[prIdx]) : 0;
var wpPrice = wpIdx>-1 ? cleanN(row[wpIdx]) : 0;
var liPrice = liPrIdx>-1 ? cleanN(row[liPrIdx]) : 0;
var liAccepted = liPrice > 0 ? 'Yes' : 'No';
var spVal = spIdx>-1 ? cleanS(row[spIdx]) : '';
if(spVal && !sampleMatchesDomain(url,spVal)){ errors++; sampleErrors.push(url+': '+sampleMismatchReason(url,spVal)); continue; }
var _tatNums = tatIdx>-1 ? (String(row[tatIdx]||'').match(/\d+/g)||[]) : []; var tatMinVal=_tatNums.length?parseInt(_tatNums[0]):0; var tatMaxVal=_tatNums.length?parseInt(_tatNums[_tatNums.length-1]):0; var tatVal=tatMaxVal;
var reqVal = reqIdx>-1 ? cleanS(row[reqIdx]) : '';
parsedSites.push({
id:Date.now()+i,
url:url,
da: daIdx>-1&&cleanN(row[daIdx]) ? String(cleanN(row[daIdx])) : '',
dr: drIdx>-1&&cleanN(row[drIdx]) ? String(cleanN(row[drIdx])) : '',
traffic: trIdx>-1&&cleanN(row[trIdx]) ? String(cleanN(row[trIdx])) : '',
cat: finalCat,
lt: ltIdx>-1 ? cleanS(row[ltIdx]) : '',
price: gpPrice,
wpPrice: wpPrice,
p1: gpPrice?String(gpPrice):'',
p2: wpPrice?String(wpPrice):'',
p3: '', p4: '', p5: liPrice ? String(liPrice) : '',
liAccepted: liAccepted,
liPrice: liPrice ? String(liPrice) : '',
liOk: liAccepted==='Yes',
liP: liPrice,
liReq: '',
samplePost: spVal,
tat: tatVal?String(tatVal):'', tatMin: tatMinVal||'', tatMax: tatMaxVal||'',
tatLabel: (tatMinVal&&tatMaxVal&&tatMinVal!==tatMaxVal)?(tatMinVal+'\u2013'+tatMaxVal+' days'):(tatMaxVal?(tatMaxVal+' days'):''),
lang: finalLang, country: finalCnt,
organicKeywords: kwIdx>-1?cleanN(row[kwIdx]):0, keywords: kwIdx>-1?cleanN(row[kwIdx]):0,
maxLinks: mlIdx>-1 ? cleanS(row[mlIdx]) : '',
notes: reqVal,
requirements: reqVal,
req: reqVal,
guestPostPrice: gpPrice?String(gpPrice):'',
writePublishPrice: wpPrice?String(wpPrice):'',
wordCount: reqVal.match(/(\d+)\s*word/i) ? reqVal.match(/(\d+)\s*word/i)[1] : '',
status: 'pending'
});
}
if(parsedSites.length===0){showStatus('error','❌ No valid sites found in the file'+(sampleErrors.length?' — '+sampleErrors.slice(0,3).join(' | '):''));return;}
// Save raw sheet data to localStorage for smart re-upload comparison
try{
var uid = localStorage.getItem('uplyncio_currentUid')||'guest';
localStorage.setItem('uplyncio_sheet_'+uid, JSON.stringify({
fname: fname,
uploadedAt: new Date().toISOString(),
data: parsedSites.map(function(s){ return {url:s.url, p1:s.p1, p2:s.p2, liPrice:s.liPrice, da:s.da, dr:s.dr}; })
}));
// Save to recent uploads history
window._uplCurrentUploadFile=fname;saveUploadHistory(fname, parsedSites.length, 'Preview ready');
}catch(e){}
showStatus(sampleErrors.length?'error':'success',(sampleErrors.length?'⚠️ ':'✅ ')+'Found '+parsedSites.length+' sites'+(errors?' ('+errors+' rows skipped)':'')+' from '+fname+(sampleErrors.length?' — rejected: '+sampleErrors.slice(0,3).join(' | ')+(sampleErrors.length>3?' (+'+(sampleErrors.length-3)+' more sample mismatches)':''):''));
showPreview();
}
function toggleBulkPreview(){
var pw=document.getElementById('previewWrap');if(!pw)return;
if(!parsedSites||!parsedSites.length){if(window.toast)toast('Preview ke liye file dobara upload karein','#d97706');return;}
var open=pw.style.display!=='none'&&pw.style.display!=='';
pw.style.display=open?'none':'block';
if(!open)pw.scrollIntoView({behavior:'smooth',block:'start'});
}
window.toggleBulkPreview=toggleBulkPreview;
function showPreview(){
document.getElementById('previewWrap').style.display='none';
document.getElementById('previewCount').textContent='('+parsedSites.length+' sites)';
var tbody=document.getElementById('previewTbody');
tbody.innerHTML=parsedSites.slice(0,50).map(function(s){
return "<tr style='border-bottom:1px solid #f1f5f9'>" +
"<td style='padding:8px 12px;font-size:13px;font-weight:600;color:#0f172a;white-space:nowrap'>"+s.url+"</td>" +
"<td style='padding:8px 12px'><span style='background:#e0e7ff;color:#4f7cff;font-size:11px;font-weight:700;padding:2px 7px;border-radius:4px'>"+s.da+"</span></td>" +
"<td style='padding:8px 12px'><span style='background:#ccfbf1;color:#0d9488;font-size:11px;font-weight:700;padding:2px 7px;border-radius:4px'>"+s.dr+"</span></td>" +
"<td style='padding:8px 12px;font-size:12px;color:#64748b'>"+s.traffic+"</td>" +
"<td style='padding:8px 12px'><span style='background:#dcfce7;color:#16a34a;font-size:11px;font-weight:700;padding:2px 7px;border-radius:4px'>"+s.lt+"</span></td>" +
"<td style='padding:8px 12px;font-size:12px;color:#64748b'>"+(s.maxLinks||'—')+"</td>" +
"<td style='padding:8px 12px;font-weight:800;color:#0f172a'>$"+s.price+"</td>" +
"<td style='padding:8px 12px;font-size:12px;color:#64748b'>"+(s.wpPrice?'$'+s.wpPrice:'—')+"</td>" +
"<td style='padding:8px 12px;font-size:12px;color:#64748b'>"+(s.liPrice?'$'+s.liPrice:'—')+"</td>" +
"<td style='padding:8px 12px;font-size:12px;color:#4f7cff;max-width:120px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap'>"+(s.samplePost||'—')+"</td>" +
"<td style='padding:8px 12px;font-size:12px;color:#64748b'>"+(s.tatLabel||(s.tat?s.tat+' days':'—'))+"</td>" +
"<td style='padding:8px 12px;font-size:12px;color:#64748b;white-space:normal'>"+String(s.req||'—').replace(/&/g,'&amp;').replace(/</g,'&lt;')+"</td>" +
"</tr>";
}).join('')+(parsedSites.length>50?'<tr><td colspan="12" style="padding:10px;text-align:center;font-size:12px;color:#64748b">...and '+(parsedSites.length-50)+' more sites</td></tr>':'');
}
function importSites(){
if(!parsedSites.length) return;
var _cu = JSON.parse(localStorage.getItem('uplyncio_user')||'{}');
var isTeam = _cu.email === 'info@uplyncio.com';
var uid = localStorage.getItem('uplyncio_currentUid')||'';
var approved=0, pending=0, held=0, rejected=0, duplicates=0, priceUpdated=0, duplicateDomains=[];
var invalidPattern = /\s|price|increased|updated|discount|promo|\d{1,2}\s*(jan|feb|mar|apr|may|jun|jul|aug|sep|oct|nov|dec)/i;
var domainPattern = /^[a-z0-9][a-z0-9\-\.]+\.[a-z]{2,}$/i;
var newSites = [];
parsedSites.forEach(function(s){
var cleanUrl = _uplDomainKey(s.url||s.domain);
if(isTeam){ s.role='Uplyncio Team'; s.isTeamSite=true; s.publisherUid=uid; }
// Same account + same site (or same site twice in this import) = error, never a second listing
var existingIdx = mySites.concat(newSites).findIndex(function(ex){
return _uplDomainKey(ex.url||ex.domain) === cleanUrl;
});
var _fakeReason=_uplFakeDomainReason(cleanUrl);
if(_fakeReason){s.status='rejected';s.rejectReason=_fakeReason;rejected++;return;}
// Bad domain format — reject outright
if(invalidPattern.test(cleanUrl) || !domainPattern.test(cleanUrl)){
s.status = 'rejected';
s.rejectReason = 'Invalid domain format';
rejected++;
return;
}
if(s.samplePost && !sampleMatchesDomain(cleanUrl,s.samplePost)){
s.status = 'rejected';
s.rejectReason = sampleMismatchReason(cleanUrl,s.samplePost);
rejected++;
return;
}
if(existingIdx > -1){
s.status = 'duplicate';
s.dupReason = _uplAlreadyAddedReason();
s.rejectReason = _uplAlreadyAddedReason();
duplicates++;
duplicateDomains.push(cleanUrl);
newSites.push(s);
} else {
// Brand new site — run approval checks
var daNum = parseFloat(s.da)||0;
var rejectReason = '';
/* DA missing/0 = review mein Ahrefs check hoga, bulk se auto-reject/approve nahi (Bilal 18 Dec) */
if(/\.(blogspot|wordpress|wix|weebly|tumblr|squarespace)\.(com|co)/.test(cleanUrl)) rejectReason = 'Free hosting not accepted';
else if(/casino|gambl|porn|xxx|adult|escort|viagra|cialis/i.test(cleanUrl)) rejectReason = 'Prohibited domain';
if(rejectReason){ s.status='rejected'; s.rejectReason=rejectReason; rejected++; }
else if(s._bulkDecision){ s.status=s._bulkDecision; if(s.status==='Live')approved++; else if(s.status==='rejected')rejected++; else if(s.status==='compete')held++; else pending++; }
else if(isTeam){ s.status='Live'; approved++; }
else { s.status='pending'; pending++; }
newSites.push(s);
}
});
// Save the uploaded sheet data for smart re-upload detection
try{
var sheetKey = 'uplyncio_last_sheet_'+uid;
localStorage.setItem(sheetKey, JSON.stringify({
sites: parsedSites.map(function(s){ return { url:s.url, p1:s.p1, p2:s.p2, liPrice:s.liPrice, da:s.da, dr:s.dr }; }),
uploadedAt: new Date().toISOString()
}));
}catch(e){}
mySites = mySites.concat(newSites.filter(function(s){ return s.status !== 'duplicate'; }));
// Run price check on all new sites
mySites.forEach(function(s){ checkAndMarkSiteIssues(s); });
// Duplicates are tracked separately (not re-added to mySites)
parsedSites=[];
saveSites(newSites.filter(function(s){return s.status!=='duplicate';}));
clearUpload();

// Show loading progress popup for gradual approval (skip for admin)
var totalNew = newSites.filter(function(s){return s.status!=='duplicate'&&s.status!=='rejected';}).length;
var isAdminUser = (JSON.parse(localStorage.getItem('uplyncio_user')||'{}')).email||'';
if(totalNew > 10 && isAdminUser.toLowerCase() !== 'info@uplyncio.com'){
showImportProgress(totalNew, approved, priceUpdated, duplicates-priceUpdated, held, rejected);
} else {
applyFilters();
go(1);
}
setTimeout(function(){
var parts = [];
if(approved) parts.push('✅ '+approved+' approved');
if(held) parts.push('⏸ '+held+' on hold');
if(priceUpdated) parts.push('💰 '+priceUpdated+' updated');
if(duplicates > 0) parts.push('❌ '+duplicates+' duplicate(s): '+_uplAlreadyAddedReason()+(duplicateDomains.length?' ('+duplicateDomains.slice(0,3).join(', ')+(duplicateDomains.length>3?' +'+(duplicateDomains.length-3)+' more':'')+')':''));
if(rejected) parts.push('❌ '+rejected+' rejected');
toast(parts.join(' · '), duplicates?'#ef4444':'#4f7cff');
// Send email notification to publisher
var userEmail = '';
var userName = '';
try{ var u = JSON.parse(localStorage.getItem('uplyncio_user')||'{}'); userEmail = u.email||''; userName = u.name||'Publisher'; }catch(e){}
if(userEmail){
fetch('/api/email', {
method:'POST',
headers:{'Content-Type':'application/json'},
body:JSON.stringify({
to: userEmail,
subject: '📊 Sheet Upload Complete — Uplyncio',
html: window._uplBrandedEmail('Sheet upload complete','📊','Sites summary',
'<p style="color:#334155;font:400 15px/1.65 Segoe UI,Helvetica,Arial,sans-serif;margin:0 0 6px">Hi <strong>'+userName+'</strong>,</p>'
+'<p style="color:#334155;font:400 15px/1.65 Segoe UI,Helvetica,Arial,sans-serif;margin:0 0 18px">Your sites sheet has been processed. Here is the summary:</p>'
+'<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:#f8fbff;border:1px solid #d3dfee;border-radius:14px;margin:0 0 18px">'
+(approved?'<tr><td style="padding:13px 16px;border-bottom:1px solid #e2e8f0;color:#64748b;font:700 13px Segoe UI,Helvetica,Arial,sans-serif">✅ Sites approved (live)</td><td style="padding:13px 16px;border-bottom:1px solid #e2e8f0;color:#16a34a;font:900 18px Segoe UI,Helvetica,Arial,sans-serif;text-align:right">'+approved+'</td></tr>':'')
+(priceUpdated?'<tr><td style="padding:13px 16px;border-bottom:1px solid #e2e8f0;color:#64748b;font:700 13px Segoe UI,Helvetica,Arial,sans-serif">💰 Sites updated (prices changed)</td><td style="padding:13px 16px;border-bottom:1px solid #e2e8f0;color:#4f7cff;font:900 18px Segoe UI,Helvetica,Arial,sans-serif;text-align:right">'+priceUpdated+'</td></tr>':'')
+((duplicates-priceUpdated>0)?'<tr><td style="padding:13px 16px;border-bottom:1px solid #e2e8f0;color:#64748b;font:700 13px Segoe UI,Helvetica,Arial,sans-serif">🔁 Sites unchanged (already listed)</td><td style="padding:13px 16px;border-bottom:1px solid #e2e8f0;color:#64748b;font:900 18px Segoe UI,Helvetica,Arial,sans-serif;text-align:right">'+(duplicates-priceUpdated)+'</td></tr>':'')
+(held?'<tr><td style="padding:13px 16px;border-bottom:1px solid #e2e8f0;color:#64748b;font:700 13px Segoe UI,Helvetica,Arial,sans-serif">⏸ Sites on hold (DA too low)</td><td style="padding:13px 16px;border-bottom:1px solid #e2e8f0;color:#d97706;font:900 18px Segoe UI,Helvetica,Arial,sans-serif;text-align:right">'+held+'</td></tr>':'')
+(rejected?'<tr><td style="padding:13px 16px;border-bottom:1px solid #e2e8f0;color:#64748b;font:700 13px Segoe UI,Helvetica,Arial,sans-serif">❌ Sites rejected</td><td style="padding:13px 16px;border-bottom:1px solid #e2e8f0;color:#dc2626;font:900 18px Segoe UI,Helvetica,Arial,sans-serif;text-align:right">'+rejected+'</td></tr>':'')
+'<tr><td style="padding:13px 16px;color:#0b1b2e;font:800 13px Segoe UI,Helvetica,Arial,sans-serif">📦 Total sites in dashboard</td><td style="padding:13px 16px;color:#0b1b2e;font:900 18px Segoe UI,Helvetica,Arial,sans-serif;text-align:right">'+mySites.length+'</td></tr>'
+'</table>'
+'<p style="color:#64748b;font:400 13px/1.6 Segoe UI,Helvetica,Arial,sans-serif;margin:0">Set competitive pricing to attract more buyers!</p>')
})
}).catch(function(){});
}
}, 300);
}
function clearUpload(){
_uplPendingUploadFile=null;
var _pb=document.getElementById('uplPendingUpload'); if(_pb){_pb.style.display='none';_pb.innerHTML='';}
parsedSites=[];
var pw=document.getElementById('previewWrap');
var us=document.getElementById('uploadStatus');
var fi=document.getElementById('fileInput');
if(pw) pw.style.display='none';
if(us) us.style.display='none';
if(fi) fi.value='';
}
function showStatus(type,msg){
var el=document.getElementById('uploadStatus');
if(!el) return;
var styles={
processing:'background:#f0f4ff;border:1px solid #c7d7ff;color:#3b5bdb',
success:'background:#f0fdf4;border:1px solid #bbf7d0;color:#15803d',
error:'background:#fef2f2;border:1px solid #fecaca;color:#dc2626'
};
el.setAttribute('style','display:block;'+(styles[type]||styles.processing)+';border-radius:8px;padding:11px 14px;font-size:13px;font-weight:600');
el.textContent=msg;
}
// ── APPROVAL SYSTEM ──
// ── REAL SITE CHECKER QUEUE ──
var _checkQueue = []; // pending/new sites to check
var _holdQueue = {}; // hold sites: { siteId: { attempts, nextCheck } }
var _checkRunning = false;
var _holdTimer = null;
function queueSiteCheck(siteId){
if(_checkQueue.indexOf(siteId)===-1) _checkQueue.push(siteId);
if(!_checkRunning) runCheckQueue();
}
function scheduleHoldRecheck(siteId, attemptsSoFar){
// Fixed 24-hour recheck interval
var wait = 24 * 60 * 60 * 1000;
// ±5% jitter so sites don't all pile up at same time
var jitter = wait * 0.05 * (Math.random() * 2 - 1);
wait = Math.round(wait + jitter);
_holdQueue[siteId] = {
attempts: attemptsSoFar + 1,
nextCheck: Date.now() + wait
};
console.log('[Uplyncio] Hold site', siteId, 'will recheck in 24h (attempt', attemptsSoFar+1, ')');
try { localStorage.setItem('uplyncio_hold_queue', JSON.stringify(_holdQueue)); } catch(e){}
ensureHoldMonitor();
}
function ensureHoldMonitor(){
if(_holdTimer) return;
_holdTimer = setInterval(function(){
var now = Date.now();
var due = Object.keys(_holdQueue).filter(function(id){
return _holdQueue[id].nextCheck <= now;
});
if(!due.length) return;
due.forEach(function(id){
// Only recheck if site is still in hold status
var s = mySites.find(function(x){ return x.id == id; });
if(!s || s.status !== 'hold'){
delete _holdQueue[id];
return;
}
// Move from holdQueue to main check queue
delete _holdQueue[id];
_checkQueue.push(id);
});
try { localStorage.setItem('uplyncio_hold_queue', JSON.stringify(_holdQueue)); } catch(e){}
if(!_checkRunning && _checkQueue.length) runCheckQueue();
}, 60000); // poll every minute
}
function restoreHoldQueue(){
// On page load, restore any pending hold rechecks
try{
var saved = JSON.parse(localStorage.getItem('uplyncio_hold_queue')||'{}');
Object.keys(saved).forEach(function(id){
var s = mySites.find(function(x){ return x.id == id; });
if(s && s.status === 'hold'){
_holdQueue[id] = saved[id];
}
});
if(Object.keys(_holdQueue).length) ensureHoldMonitor();
}catch(e){}
}
function runCheckQueue(){
if(!_checkQueue.length){ _checkRunning=false; return; }
_checkRunning = true;
// Take up to 8 sites from queue
var batch = _checkQueue.splice(0, 8);
var urls = [];
batch.forEach(function(id){
var s = mySites.find(function(x){ return x.id===id; });
if(s && (s.status==='pending'||s.status==='hold')) urls.push({ id:id, url:s.url });
});
if(!urls.length){
_checkRunning = false;
return;
}
_sbSitesReq('/api/sites', {
method:'POST',
headers:{'Content-Type':'application/json'},
body: JSON.stringify({ sites: urls.map(function(u){ return u.url; }) })
})
.then(function(r){ return r.json(); })
.then(function(res){
if(!res.success || !Array.isArray(res.results)) return;
var changed = false;
res.results.forEach(function(result, i){
var siteId = urls[i] ? urls[i].id : null;
if(!siteId) return;
var idx = mySites.findIndex(function(x){ return x.id===siteId; });
if(idx===-1) return;
var s = mySites[idx];
var prevStatus = s.status;
if(result.status === 'approved'){
// ✅ Entered safe zone — back to Pending Review for admin approval
s.status = 'pending';
s.checkReason = null;
s.holdReason = null;
s.badScore = result.badScore||0;
delete _holdQueue[siteId];
try{ localStorage.setItem('uplyncio_hold_queue', JSON.stringify(_holdQueue)); }catch(e){}
if(prevStatus === 'hold'){
toast('🎉 "'+s.url+'" passed re-check — now live on marketplace!', '#16a34a');
} else {
toast('✅ "'+s.url+'" approved and live on marketplace!', '#16a34a');
}
} else if(result.status === 'rejected'){
// ❌ Left safe zone into reject territory
s.status = 'rejected';
s.rejectReason = result.reason || 'Did not pass quality check';
s.badScore = result.badScore||100;
delete _holdQueue[siteId];
try{ localStorage.setItem('uplyncio_hold_queue', JSON.stringify(_holdQueue)); }catch(e){}
if(prevStatus === 'hold'){
toast('❌ "'+s.url+'" failed re-check and was rejected: '+s.rejectReason, '#ef4444');
} else {
toast('❌ "'+s.url+'" rejected: '+s.rejectReason, '#ef4444');
}
} else {
// ⏸ Still in hold zone — schedule next recheck with backoff
s.status = 'hold';
s.holdReason = result.reason || 'Will re-check automatically';
s.badScore = result.badScore||0;
var attempts = (_holdQueue[siteId]||{}).attempts || 0;
scheduleHoldRecheck(siteId, attempts);
}
changed = true;
});
if(changed){ saveSites(); applyFilters(); }
})
.catch(function(){
// Network error — re-queue without incrementing attempt count
urls.forEach(function(u){ _checkQueue.push(u.id); });
})
.finally(function(){
if(_checkQueue.length > 0){
setTimeout(runCheckQueue, 62000);
} else {
_checkRunning = false;
}
});
}
function scheduleApproval(siteId, delay){
setTimeout(function(){ queueSiteCheck(siteId); }, Math.min(delay, 5000));
}
function startHoldMonitor(siteId){
// Called for sites that are already in hold on page load
var attempts = (_holdQueue[siteId]||{}).attempts || 0;
scheduleHoldRecheck(siteId, attempts);
}
// On page load — clean bad domains + resume pending approvals
function resumeApprovals(){
// Only reject domains with obvious junk text (spaces + promo words)
// Do NOT reject valid domains
var badPattern = /\s+(price|increased|updated|discount|promo|-\s*\d)/i;
var changed = false;
mySites.forEach(function(s){
var rawUrl = (s.url||'');
if(s.status !== 'rejected'){
if(badPattern.test(rawUrl)){
s.status = 'rejected';
s.rejectReason = 'Invalid domain format';
changed = true;
}
}
});
if(changed){ saveSites(); applyFilters(); }
mySites.forEach(function(s){
if(s.status === 'pending'){
var delay = (60 + Math.floor(Math.random()*60)) * 1000;
scheduleApproval(s.id, delay);
} else if(s.status === 'hold'){
startHoldMonitor(s.id);
}
});
}
// ── BALANCE SYSTEM ──
function _paintBalance(balance,reserved,bonus){
var fmt=function(v){return '$'+(parseFloat(v)||0).toFixed(2);};
[['balanceAmt',balance],['reservedAmt',reserved],['bonusAmt',bonus],
 ['balCardMain',balance],['balCardReserved',reserved],['balCardBonus',bonus]].forEach(function(p){
var el=document.getElementById(p[0]); if(el) el.textContent=fmt(p[1]);
});
}
function _saveBalanceCache(balance,reserved,bonus){
try{
var uid=localStorage.getItem('uplyncio_currentUid')||'';
var email=''; try{email=(JSON.parse(localStorage.getItem('uplyncio_user')||'{}').email||'').toLowerCase();}catch(e){}
var c={balance:balance,reserved:reserved,bonus:bonus,ts:Date.now()};
if(uid)localStorage.setItem('uplyncio_balance_cache_'+uid,JSON.stringify(c));
if(email)localStorage.setItem('uplyncio_balance_cache_'+email,JSON.stringify(c));
window._balanceCache=c;
}catch(e){}
}
function updateBalance(){
if(!Array.isArray(sampleOrders)) return;
var balance = 0, reserved = 0;
sampleOrders.forEach(function(o){
var _amt=parseFloat(o.publisherPrice!=null&&o.publisherPrice!==''?o.publisherPrice:o.price)||0;
if(o.status==='completed') balance += _amt;
else if(['acceptance','review','progress','approval','improvement','guarantee'].indexOf(o.status)>-1) reserved += _amt;
});
balance -= (window._linkDeductedTotal||0); balance -= (window._wdHeldTotal||0); // pending+paid withdrawals already requested
var bonus=(window._balanceCache&&parseFloat(window._balanceCache.bonus))||0;
/* DB orders abhi load nahi hue aur local list khaali hai to cached
   asal values ko $0 se overwrite mat karo (refresh flash ki wajah). */
if(!window._ordersDbLoaded && sampleOrders.length===0 && window._balanceCache){
_paintBalance(window._balanceCache.balance,window._balanceCache.reserved,bonus);
return;
}
_paintBalance(balance,reserved,bonus);
_saveBalanceCache(balance,reserved,bonus);
if(window._uplPubBalanceSync)window._uplPubBalanceSync(balance,reserved);
}

// ── BUYER ORDER EVENT EMAILS (accepted / link live) ──
function _uplOrderEmailData(o,extra){
  var dl=o.deadline||o.expected_live_date||'';
  if(!dl&&o.date){var d=new Date(o.date);if(!isNaN(d)){d.setDate(d.getDate()+(parseInt(o.tat||o.turnaround||7,10)||7));dl=d.toLocaleDateString('en-GB',{weekday:'long',day:'numeric',month:'long',year:'numeric'});}}
  var data={name:o.buyerName||o.buyer_name||'there',order_id:o.tracking_id||o.order_id||o.id||'',site_url:o.siteUrl||o.site||o.site_url||'',service_type:o.serviceType||o.service_type||o.type||'Guest post',target_url:o.targetUrl||o.target_url||'',anchor_text:o.anchorText||o.anchor_text||'',deadline:dl,published_url:(extra&&extra.published_url)||o.publishedUrl||o.published_url||'',buyer_email:o.buyerEmail||o.buyer_email||'',publisher_email:''};
  try{var _u=JSON.parse(localStorage.getItem('uplyncio_user')||'{}');var _st=JSON.parse(localStorage.getItem('uplyncio_settings')||'{}');data.publisher_email=_u.email||_st.settEmail||'';}catch(e){}
  return data;
}
function notifyBuyerOrderEvent(template,order,extra){
  try{
    if(!window.UplyncioEmail||!order)return;
    var data=_uplOrderEmailData(order,extra||{});
    if(data.buyer_email)UplyncioEmail.queue(template,data.buyer_email,data);
    var adminData=Object.assign({},data,{name:'Admin'});
    var adminTemplate=(template==='link_live'&&UplyncioEmail.templates&&UplyncioEmail.templates.admin_link_live)?'admin_link_live':template;
    UplyncioEmail.queue(adminTemplate,UplyncioEmail.adminEmail,adminData);
  }catch(e){}
}
// ── ORDER FLOW RULES (16 Dec 2026) ──
// Acceptance 3 days (auto-reject) · In Progress 10 days, reminder at day 7
// (auto-reject after day 10) · live link checked before Approval ·
// max 3 improvements · 12-month link-recovery guarantee.
var _DAY_MS = 86400000;
function _orderStart(o){ return new Date(o.createdAt||o.created_at||o.date||Date.now()).getTime(); }
function _orderAcceptedAt(o){ return o.acceptedAt||o.accepted_at ? new Date(o.acceptedAt||o.accepted_at).getTime() : null; }
function orderDeadlineInfo(o){
var now = Date.now();
if(o.status==='acceptance'){
var left = Math.ceil((_orderStart(o)+3*_DAY_MS-now)/_DAY_MS);
return {kind:'acceptance', daysLeft:left, text: left>0 ? ('⏳ Accept within '+left+' day'+(left===1?'':'s')+' — auto-rejected after 3 days if not accepted') : '❌ Acceptance time over — auto-rejected'};
}
if(o.status==='progress'||o.status==='improvement'){
var acc=_orderAcceptedAt(o)||_orderStart(o);
var age=Math.floor((now-acc)/_DAY_MS);
var left2=Math.ceil((acc+10*_DAY_MS-now)/_DAY_MS);
if(left2<=0) return {kind:'delivery', daysLeft:left2, text:'❌ 10-day delivery time over — auto-rejected'};
if(age>=7) return {kind:'reminder', daysLeft:left2, text:'⚠️ Reminder: this order is still incomplete — complete it as soon as possible, it will be auto-rejected in '+left2+' day'+(left2===1?'':'s')};
return {kind:'delivery', daysLeft:left2, text:'⚙️ In Progress — '+left2+' day'+(left2===1?'':'s')+' left to submit the live link (10 days from acceptance)'};
}
return null;
}
function processOrderDeadlines(){
if(!Array.isArray(sampleOrders)) return false;
var changed=false, now=Date.now();
sampleOrders.forEach(function(o){
if(o.status==='acceptance' && now-_orderStart(o) > 3*_DAY_MS){
o.status='rejected'; o.rejectReason='Auto-rejected: not accepted within 3 days';
if(!o.statusHistory)o.statusHistory=[];
o.statusHistory.push({status:'rejected',timestamp:new Date().toISOString(),note:o.rejectReason});
changed=true;
} else if((o.status==='progress'||o.status==='improvement')){
var acc=_orderAcceptedAt(o);
if(acc && now-acc > 10*_DAY_MS){
o.status='rejected'; o.rejectReason='Auto-rejected: live link not submitted within 10 days of accepting';
if(!o.statusHistory)o.statusHistory=[];
o.statusHistory.push({status:'rejected',timestamp:new Date().toISOString(),note:o.rejectReason});
changed=true;
}
}
});
if(changed && window.OrderManager) OrderManager.save(sampleOrders);
return changed;
}
// Fallback link check in the browser (used only if the API route is unavailable):
// reads the published page and confirms client link + exact anchor. Never bypasses.
async function _clientLinkCheck(order,url){
var target=order.targetUrl||order.target_url||order.promotedUrl||'';
var anchorT=order.anchorText||order.anchor_text||order.anchor||'';
if(!target) return ['This order has no client target URL saved, so the link cannot be verified. Please contact Uplyncio support.'];
var text='';
try{
var r=await fetch('https://r.jina.ai/'+url,{headers:{'Accept':'text/plain'}});
if(!r.ok) return ['The published URL could not be opened (HTTP '+r.status+'). Please check the URL is live and public, then try again.'];
text=await r.text();
}catch(e){ return ['We could not open this URL to verify it. Please make sure the article is live and publicly accessible, then try again.']; }
function nu(u){ try{var x=new URL(u);return (x.hostname.replace(/^www\./,'')+x.pathname.replace(/\/+$/,'')).toLowerCase();}catch(e){return String(u||'').toLowerCase().replace(/^https?:\/\//,'').replace(/^www\./,'').replace(/\/+$/,'');} }
function nt(t){ return String(t||'').replace(/<[^>]*>/g,' ').replace(/\s+/g,' ').trim().toLowerCase(); }
var links=[], m, re=/\[([^\]]*)\]\((https?:\/\/[^)\s]+)\)/g;
while((m=re.exec(text))!==null) links.push({text:nt(m[1]),href:m[2]});
var re2=/<a\b[^>]*href\s*=\s*["']([^"']+)["'][^>]*>([\s\S]*?)<\/a>/gi;
while((m=re2.exec(text))!==null) links.push({text:nt(m[2]),href:m[1]});
var toTarget=links.filter(function(a){return nu(a.href)===nu(target);});
if(!toTarget.length) return ['Client link is missing: no link to '+target+' was found in this article. Please add the client link first, then send for approval.'];
if(anchorT && !toTarget.some(function(a){return a.text===nt(anchorT);}))
return ['Anchor text is wrong: the link to '+target+' uses "'+(toTarget[0].text||'(no text)')+'" but the client anchor is "'+anchorT+'". Please fix the anchor text exactly, then send for approval.'];
return [];
}
// Live-link check: 5s loading, system verifies client link + exact anchor.
// Pass -> Approval + buyer notified. Fail -> red box + exact problem below.
async function verifyAndSendForApproval(order, url){
var input=document.getElementById('odPublishedUrl');
var msg=document.getElementById('odLinkCheckMsg');
var btn=document.getElementById('odSendApprovalBtn');
var started=Date.now();
if(input){ input.style.borderColor='#4f7cff'; }
if(btn){ btn.disabled=true; btn.textContent='⏳ Checking link…'; }
if(msg){ msg.style.display='block'; msg.style.background='#eff6ff'; msg.style.border='1px solid #bfdbfe'; msg.style.color='#1d4ed8';
msg.innerHTML='⏳ <strong>Checking your live link…</strong> Verifying the client link and anchor text in the article. Please wait.'; }
var problems=null, verified=false;
try{
var orderId=order.order_id||order.taskId||order.id;
var r=await fetch('/api/orders?action=deliver&order_id='+encodeURIComponent(orderId),{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({live_url:url})});
var res=await r.json().catch(function(){return {};});
if(r.ok && res.success){ verified=true; }
else if(res.problems && res.problems.length){ problems=res.problems; }
else if(r.status===404){ problems=await _clientLinkCheck(order,url); verified=!problems.length; }
else { problems=[res.error||'The link could not be verified. Please check the URL and try again.']; }
}catch(e){ problems=await _clientLinkCheck(order,url); verified=!problems.length; }
// Loading stays at least 5 seconds so the check is clear, never instant.
var wait=5000-(Date.now()-started);
if(wait>0) await new Promise(function(res2){ setTimeout(res2,wait); });
if(btn){ btn.disabled=false; btn.textContent='✓ Send for Approval'; }
if(!verified){
if(input){ input.style.borderColor='#ef4444'; input.style.boxShadow='0 0 0 3px rgba(239,68,68,.15)'; input.focus(); }
if(msg){ msg.style.display='block'; msg.style.background='#fef2f2'; msg.style.border='1.5px solid #fecaca'; msg.style.color='#b91c1c';
msg.innerHTML='<strong>❌ This link cannot be sent for approval yet:</strong><br>'+problems.map(function(x){return '• '+x;}).join('<br>')+'<br><strong>Please fix this first, then send for approval again.</strong>'; }
toast('❌ Link check failed — fix the problem shown in red, then resend.','#ef4444');
return false;
}
if(input){ input.style.borderColor='#16a34a'; input.style.boxShadow='none'; }
if(msg){ msg.style.display='block'; msg.style.background='#f0fdf4'; msg.style.border='1px solid #bbf7d0'; msg.style.color='#15803d';
msg.innerHTML='✅ <strong>Link verified</strong> — client link and anchor text are correct. Sent to Approval; the client has been notified to check and approve.'; }
sampleOrders = OrderManager.saveContent(sampleOrders, order.id, (document.getElementById('odArticleBox')||{}).innerHTML||order.articleContent||'', url);
order.publishedUrl=url; order.live_url=url;
sampleOrders = OrderManager.updateStatus(sampleOrders, order.id, 'approval', 'Article published at: '+url+' — link verified, sent for client approval');
notifyBuyerOrderEvent('link_live', order, {published_url:url});
renderOrders(); updateBalance();
toast('✅ Link verified — sent for approval! Client has been notified.','#9333ea');
setTimeout(function(){ closeOrderDetail(); }, 900);
return true;
}
// ── SEND FOR APPROVAL ──
async function sendForApproval(){
if(!currentOrderId) return;
var url = document.getElementById('odPublishedUrl').value.trim();
var input=document.getElementById('odPublishedUrl');
if(!url || !/^https?:\/\//i.test(url)){
if(input){ input.style.borderColor='#ef4444'; input.focus(); }
var msg=document.getElementById('odLinkCheckMsg');
if(msg){ msg.style.display='block'; msg.style.background='#fef2f2'; msg.style.border='1.5px solid #fecaca'; msg.style.color='#b91c1c'; msg.innerHTML='<strong>❌ Please enter the published article URL first</strong> (starting with https://), then send for approval.'; }
return;
}
var order=sampleOrders.find(function(x){return x.id===currentOrderId;});
if(!order) return;
await verifyAndSendForApproval(order, url);
}
// ── CHAT SYSTEM ──
var currentChatOrderId = null;
function openChat(orderId){
currentChatOrderId = orderId;
var o = sampleOrders.find(function(x){return x.id===orderId;});
if(!o) return;
o.unreadChat = false;
OrderManager.save(sampleOrders);
var title = document.getElementById('chatOrderTitle');
var idEl = document.getElementById('chatOrderId');
if(title) title.textContent = 'Buyer';
if(idEl) idEl.textContent = 'Order '+o.taskId;
renderChatMessages(o);
document.getElementById('chatModal').style.display='flex';
document.body.style.overflow='hidden';
setTimeout(function(){
var msgs = document.getElementById('chatMessages');
if(msgs) msgs.scrollTop = msgs.scrollHeight;
var inp = document.getElementById('chatInput');
if(inp) inp.focus();
},100);
}
function closeChat(){
document.getElementById('chatModal').style.display='none';
document.body.style.overflow='';
currentChatOrderId = null;
renderOrders();
}
function renderChatMessages(o){
var container = document.getElementById('chatMessages');
if(!container) return;
var msgs = o.chat||[];
if(msgs.length===0){
container.innerHTML='<div style="text-align:center;color:#94a3b8;font-size:13px;margin-top:60px"><div style="font-size:36px;margin-bottom:10px">💬</div>No messages yet</div>';
return;
}
container.innerHTML = msgs.map(function(m){
var isMe = m.sender==='publisher';
var isFile = m.isFile;
var msgContent = isFile
? '📎 <a href="'+(m.fileUrl||'#')+'" style="color:'+(isMe?'#fff':'#4f7cff')+';text-decoration:underline" target="_blank">'+m.text+'</a>'
: m.text;
return '<div style="display:flex;flex-direction:'+(isMe?'row-reverse':'row')+';gap:8px;align-items:flex-end">'+
'<div style="width:30px;height:30px;border-radius:50%;background:'+(isMe?'linear-gradient(135deg,#4f7cff,#00d4aa)':'linear-gradient(135deg,#f59e0b,#ef4444)')+';display:flex;align-items:center;justify-content:center;font-size:12px;font-weight:800;color:#fff;flex-shrink:0">'+'💬'+'</div>'+
'<div style="max-width:72%">'+
'<div style="background:'+(isMe?'#4f7cff':'#fff')+';color:'+(isMe?'#fff':'#0f172a')+';border-radius:'+(isMe?'16px 16px 4px 16px':'16px 16px 16px 4px')+';padding:10px 14px;font-size:13.5px;line-height:1.55;border:1px solid '+(isMe?'transparent':'#e2e8f0')+'">'+msgContent+'</div>'+
'<div style="font-size:10px;color:#94a3b8;margin-top:3px;text-align:'+(isMe?'right':'left')+'">'+fmtDate(m.timestamp)+'</div>'+
'</div>'+
'</div>';
}).join('');
}
function sendChatMsg(){
if(!currentChatOrderId) return;
var inp = document.getElementById('chatInput');
var text = inp.value.trim();
if(!text) return;
// Check message against filter BEFORE sending
checkChatFilter(text, currentChatOrderId).then(function(result) {
if(result.blocked) {
showChatError(result.message, result.tip);
return; // Block message
}
if(result.warning) {
showChatError(result.message, result.tip);
// Warning only - still allow send
}
var o = sampleOrders.find(function(x){return x.id===currentChatOrderId;});
if(!o) return;
if(!o.chat) o.chat=[];
o.chat.push({sender:'publisher', text:text, timestamp:new Date().toISOString(), read:false});
inp.value='';
OrderManager.save(sampleOrders);
renderChatMessages(o);
var msgs = document.getElementById('chatMessages');
if(msgs) msgs.scrollTop = msgs.scrollHeight;
// Send email notification to buyer
try {
var uid = localStorage.getItem('uplyncio_currentUid')||'';
var userData = JSON.parse(localStorage.getItem('uplyncio_data_'+uid)||'{}');
var sett = JSON.parse(localStorage.getItem('uplyncio_settings')||'{}');
var publisherName = userData.name || sett.settName || 'Publisher';
if(o.buyerEmail) {
fetch('/api/auth', {
method: 'POST',
headers: {'Content-Type':'application/json'},
body: JSON.stringify({
action: 'send_message_notif',
to: o.buyerEmail,
name: o.buyerName || 'Buyer',
from: publisherName,
role: 'buyer',
orderId: o.id,
siteUrl: o.site || o.siteUrl || ''
})
}).catch(function(){});
}
} catch(e) {}
});
}
// ── IMPROVEMENT ──
var improvementOrderId = null;
function openImprovementFromClient(){
closeClientReview();
setTimeout(function(){ openImprovement(improvementOrderId||currentChatOrderId); }, 200);
}
function openImprovement(orderId){
improvementOrderId = orderId;
var o = sampleOrders.find(function(x){return x.id===orderId;});
if(!o) return;
var el = document.getElementById('impOrderId');
if(el) el.textContent = o.taskId+' — '+o.siteUrl;
document.getElementById('improvementNote').value='';
document.getElementById('improvementModal').style.display='flex';
document.body.style.overflow='hidden';
}
function closeImprovement(){
document.getElementById('improvementModal').style.display='none';
document.body.style.overflow='';
}
function submitImprovement(){
var note = document.getElementById('improvementNote').value.trim();
if(!note){ alert('Please describe what needs to be improved.'); return; }
var _impOrd=sampleOrders.find(function(x){return x.id===improvementOrderId;});
if(_impOrd && (_impOrd.improvementCount||0) >= 3){ alert('Improvement limit reached — the publisher is responsible for up to 3 improvements on this order, and all 3 have been used.'); return; }
if(_impOrd) _impOrd.improvementCount=(_impOrd.improvementCount||0)+1;
var orderId = improvementOrderId;
sampleOrders = OrderManager.updateStatus(sampleOrders, orderId, 'improvement', 'Client requested improvement: '+note);
// Add to chat as client message
var o = sampleOrders.find(function(x){return x.id===orderId;});
if(o){
if(!o.chat) o.chat=[];
o.chat.push({sender:'client', text:'📝 Improvement requested: '+note, timestamp:new Date().toISOString(), read:false});
o.unreadChat = true;
OrderManager.save(sampleOrders);
}
var impOrder = sampleOrders.find(function(x){return x.id===improvementOrderId;});
var impNote = document.getElementById('improvementNote').value.trim();
closeImprovement();
renderOrders();
updateBalance();
updateInboxDot();
if(impOrder) sendNotification('improvement', impOrder, impNote);
toast('📝 Improvement request sent to publisher.','#f59e0b');
}
// ── CLIENT REVIEW (simulate) ──
function openClientReview(orderId){
var o = sampleOrders.find(function(x){return x.id===orderId;});
if(!o) return;
improvementOrderId = orderId;
var el = document.getElementById('crOrderId');
if(el) el.textContent = o.taskId+' — Simulating client dashboard';
var urlEl = document.getElementById('crPublishedUrl');
if(urlEl){ urlEl.href=o.publishedUrl||'#'; urlEl.textContent=o.publishedUrl||'No URL provided'; }
document.getElementById('clientReviewModal').style.display='flex';
document.body.style.overflow='hidden';
}
function closeClientReview(){
document.getElementById('clientReviewModal').style.display='none';
document.body.style.overflow='';
}
function clientComplete(){
var orderId = improvementOrderId;
sampleOrders = OrderManager.updateStatus(sampleOrders, orderId, 'completed', 'Client approved and marked as complete');
checkAndGrantBadges();
// Add chat message
var o = sampleOrders.find(function(x){return x.id===orderId;});
if(o){
if(!o.chat) o.chat=[];
o.chat.push({sender:'client', text:'✅ Order completed! Payment has been released. Great work!', timestamp:new Date().toISOString(), read:false});
o.unreadChat = true;
OrderManager.save(sampleOrders);
}
var compOrder = sampleOrders.find(function(x){return x.id===improvementOrderId;});
closeClientReview();
renderOrders();
updateBalance();
updateInboxDot();
if(compOrder) sendNotification('order_completed', compOrder);
toast('🎉 Order completed! Payment added to your balance.','#16a34a');
}
// ── VERIFIED BADGE SYSTEM ──
function notifyPublisherVerified(method,completedOrders){
try{
var uid=localStorage.getItem('uplyncio_currentUid')||'';
var key='uplyncio_data_'+uid;
var data=JSON.parse(localStorage.getItem(key)||'{}');
if(data.verifiedEmailQueued) return;
var user=JSON.parse(localStorage.getItem('uplyncio_user')||'{}');
var email=user.email||data.email||'';
if(!email||!window.UplyncioEmail) return;
data.verifiedEmailQueued=true;localStorage.setItem(key,JSON.stringify(data));
UplyncioEmail.queue('publisher_verified',email,{name:user.name||data.name||'Publisher',email:email,method:method||'Verified',completed_orders:String(completedOrders==null?'—':completedOrders),date:new Date().toLocaleDateString('en-GB',{day:'numeric',month:'long',year:'numeric'})});
}catch(e){}
}

function checkAndGrantBadges(){
try {
var uid = localStorage.getItem('uplyncio_currentUid');
if(!uid) return;
var key = 'uplyncio_data_' + uid;
var data = JSON.parse(localStorage.getItem(key)||'{}');
// Count completed orders for publisher
var completedOrders = (sampleOrders||[]).filter(function(o){ return o.status==='completed'; }).length;
// Grant verified badge at 10 completed orders
if(completedOrders >= 10 && !data.publisherVerified){
data.publisherVerified = true;
data.publisherVerifiedDate = new Date().toISOString();
localStorage.setItem(key, JSON.stringify(data));
try{ var _u=JSON.parse(localStorage.getItem('uplyncio_user')||'{}'); _u.publisher_verified=true; localStorage.setItem('uplyncio_user',JSON.stringify(_u)); fetch('/api/auth',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({action:'sync_user',id:uid,email:_u.email||data.email||'',name:_u.name||data.name||'',role:'publisher',verified:true,publisher_verified:true,completed_orders:completedOrders})}).catch(function(){}); }catch(e){}
// Show badges
var pb = document.getElementById('pubVerifiedBadge');
if(pb) pb.style.display = 'inline';
var pnb = document.getElementById('pubNavVerifiedBadge');
if(pnb) pnb.style.display = 'inline';
var pcb = document.getElementById('pubCrownBadge');
if(pcb) pcb.style.display = 'inline';
// Show celebration toast
setTimeout(function(){
notifyPublisherVerified('Free — 10 completed orders',completedOrders);
toast('🎉 Congratulations! You earned the 👑 Verified Publisher badge! Your sites now show a verified badge to buyers.', '#16a34a');
}, 500);
}
return completedOrders;
} catch(e) {}
}
function isPublisherVerified(uid){
try {
var data = JSON.parse(localStorage.getItem('uplyncio_data_' + uid)||'{}');
return !!data.publisherVerified;
} catch(e){ return false; }
}
function updatePubVerifStatusCard(){
var card = document.getElementById('pubVerifStatusCard');
var icon = document.getElementById('pubVerifIcon');
var title = document.getElementById('pubVerifTitle');
var desc = document.getElementById('pubVerifDesc');
var action = document.getElementById('pubVerifAction');
if(!card) return;
var uid = localStorage.getItem('uplyncio_currentUid')||'';
var userData = JSON.parse(localStorage.getItem('uplyncio_user')||'{}');
var isTeam = (userData.email||'').toLowerCase() === 'info@uplyncio.com';
var verified = isTeam || isPublisherVerified(uid) || userData.publisher_verified;
// Count completed orders
var completedOrders = 0;
try{
var pData = JSON.parse(localStorage.getItem('uplyncio_data_'+uid)||'{}');
completedOrders = pData.ordersCompleted || pData.orders_completed || (typeof sampleOrders!=='undefined'?(sampleOrders||[]).filter(function(o){return o.status==='completed';}).length:0);
}catch(e){}
if(verified){
card.style.background = 'linear-gradient(135deg,#f0fdf4,#dcfce7)';
card.style.border = '1px solid #86efac';
icon.textContent = '👑';
icon.style.background = 'linear-gradient(135deg,#fef9c3,#fde68a)';
title.textContent = '👑 Verified Publisher';
desc.textContent = isTeam
? 'Official Uplyncio Team account — always verified'
: 'Your profile is verified. Animated crown badge shows on all your sites.';
action.innerHTML = '<span style="background:#f0fdf4;color:#16a34a;border:1px solid #86efac;border-radius:100px;padding:8px 18px;font-size:12.5px;font-weight:700;display:inline-flex;align-items:center;gap:6px">✅ Verified</span>';
} else {
card.style.background = 'linear-gradient(135deg,#fffbeb,#fef3c7)';
card.style.border = '1px solid #fde68a';
icon.textContent = '🔓';
icon.style.background = '#fef9c3';
var remaining = Math.max(0, 10 - completedOrders);
title.textContent = 'Not Verified Yet';
var _pct=Math.min(100,Math.round(completedOrders/10*100));
desc.innerHTML = (completedOrders > 0
? 'You have <strong>'+completedOrders+' completed orders</strong> — need <strong>'+remaining+' more</strong> for free verification, or get verified now for <strong>$20</strong>'
: 'Complete 10 orders for <strong>free</strong> verification — or skip the wait and get verified instantly for <strong>$20</strong>')
+ '<div style="margin-top:10px;max-width:340px"><div style="display:flex;justify-content:space-between;font-size:11px;font-weight:800;color:#92400e;margin-bottom:4px"><span>Free verification progress</span><span>'+Math.min(completedOrders,10)+'/10 orders</span></div><div style="height:9px;background:#fde68a;border-radius:20px;overflow:hidden"><div style="height:100%;width:'+_pct+'%;background:linear-gradient(90deg,#f59e0b,#16a34a);border-radius:20px"></div></div></div>';
action.innerHTML = '<button onclick="openBuyVerifiedModal()" style="background:linear-gradient(135deg,#f59e0b,#d97706);color:#fff;border:none;border-radius:10px;padding:10px 20px;font-size:13px;font-weight:800;cursor:pointer;font-family:inherit;white-space:nowrap;box-shadow:0 4px 14px rgba(245,158,11,.3)">👑 Get Verified — $20</button>';
}
}
// ── BUY VERIFIED BADGE ($20 one-time) ──
function openBuyVerifiedModal(){
var old = document.getElementById('buyVerifiedModal');
if(old) old.remove();
var el = document.createElement('div');
el.id = 'buyVerifiedModal';
el.style.cssText = 'position:fixed;inset:0;background:rgba(0,0,0,.6);z-index:999999;display:flex;align-items:center;justify-content:center;backdrop-filter:blur(6px);padding:16px';
el.innerHTML = `
<style>
#buyVerifiedModal *{box-sizing:border-box}
#buyVerifiedModal .bv-card{background:#fff;border-radius:22px;width:520px;max-width:100%;max-height:92vh;overflow:hidden;box-shadow:0 24px 60px rgba(2,6,23,.38);display:flex;flex-direction:column;font-family:Inter,Manrope,system-ui,sans-serif}
#buyVerifiedModal .bv-head{background:linear-gradient(135deg,#0b1b2e,#17335f);padding:18px 20px;display:flex;align-items:center;justify-content:space-between;gap:14px;flex-shrink:0}
#buyVerifiedModal .bv-head-l{display:flex;align-items:center;gap:12px;min-width:0}
#buyVerifiedModal .bv-crown{width:44px;height:44px;border-radius:14px;background:linear-gradient(135deg,#fef9c3,#fde68a);display:flex;align-items:center;justify-content:center;font-size:23px;flex-shrink:0}
#buyVerifiedModal .bv-title{font-size:18px;font-weight:800;color:#fff;font-family:Manrope,sans-serif;line-height:1.2}
#buyVerifiedModal .bv-sub{font-size:12px;color:#c7d5ea;margin-top:3px}
#buyVerifiedModal .bv-x{width:34px;height:34px;border-radius:50%;border:1px solid rgba(255,255,255,.22);background:rgba(255,255,255,.1);color:#fff;font-size:15px;cursor:pointer;display:flex;align-items:center;justify-content:center;flex-shrink:0}
#buyVerifiedModal .bv-body{overflow-y:auto;padding:18px;scrollbar-width:none;-webkit-overflow-scrolling:touch}
#buyVerifiedModal .bv-body::-webkit-scrollbar{display:none}
#buyVerifiedModal .bv-options{display:grid;grid-template-columns:1fr 1fr;gap:12px;margin-bottom:14px}
#buyVerifiedModal .bv-option{border-radius:18px;padding:16px 14px;text-align:center;display:flex;flex-direction:column;align-items:center}
#buyVerifiedModal .bv-free{background:#f0fdf4;border:1.5px solid #86efac}
#buyVerifiedModal .bv-paid{background:#fffbeb;border:1.5px solid #fbbf24}
#buyVerifiedModal .bv-pill{font-size:10px;font-weight:800;letter-spacing:.8px;text-transform:uppercase;padding:4px 10px;border-radius:999px;margin-bottom:10px}
#buyVerifiedModal .bv-free .bv-pill{background:#dcfce7;color:#15803d}
#buyVerifiedModal .bv-paid .bv-pill{background:#fef3c7;color:#92400e}
#buyVerifiedModal .bv-opt-icon{font-size:24px;line-height:1;margin-bottom:8px}
#buyVerifiedModal .bv-opt-title{font-size:15px;font-weight:800;margin-bottom:6px}
#buyVerifiedModal .bv-free .bv-opt-title{color:#15803d}
#buyVerifiedModal .bv-paid .bv-opt-title{color:#92400e}
#buyVerifiedModal .bv-opt-text{font-size:12.5px;line-height:1.55}
#buyVerifiedModal .bv-free .bv-opt-text{color:#166534}
#buyVerifiedModal .bv-paid .bv-opt-text{color:#78350f}
#buyVerifiedModal .bv-benefits{background:#f8faff;border:1px solid #e2e8f0;border-radius:18px;padding:16px;margin-bottom:14px}
#buyVerifiedModal .bv-benefits h3{margin:0 0 12px;font-size:12px;font-weight:800;color:#0f172a;text-transform:uppercase;letter-spacing:.6px}
#buyVerifiedModal .bv-benefit{display:flex;align-items:flex-start;gap:11px;padding:9px 0;border-top:1px solid #e8eef7}
#buyVerifiedModal .bv-benefit:first-of-type{border-top:none;padding-top:0}
#buyVerifiedModal .bv-benefit:last-child{padding-bottom:0}
#buyVerifiedModal .bv-b-icon{width:30px;height:30px;background:#fef9c3;border:1px solid #fde68a;border-radius:50%;display:flex;align-items:center;justify-content:center;font-size:14px;flex-shrink:0}
#buyVerifiedModal .bv-b-title{font-size:13.5px;font-weight:750;color:#0f172a;line-height:1.35}
#buyVerifiedModal .bv-b-text{font-size:12.5px;color:#64748b;line-height:1.45;margin-top:2px}
#buyVerifiedModal .bv-price{display:flex;align-items:center;justify-content:space-between;gap:14px;padding:14px 16px;background:#f8faff;border:1px solid #e2e8f0;border-radius:16px;margin-bottom:16px}
#buyVerifiedModal .bv-price-label{font-size:13px;color:#0f172a;font-weight:750}
#buyVerifiedModal .bv-price-note{font-size:12px;color:#64748b;margin-top:2px}
#buyVerifiedModal .bv-amount{font-size:26px;font-weight:900;color:#0f172a;font-family:Manrope,sans-serif;white-space:nowrap}
#buyVerifiedModal .bv-pay-title{font-size:13px;font-weight:800;color:#0f172a;margin-bottom:9px}
#buyVerifiedModal .bv-tabs{display:grid;grid-template-columns:1fr 1fr 1.25fr;gap:8px;margin-bottom:12px}
#buyVerifiedModal .bv-tab{padding:11px 6px;background:#fff;color:#475569;border:1.5px solid #e2e8f0;border-radius:12px;font-size:12.5px;font-weight:750;cursor:pointer;font-family:inherit;line-height:1.25}
#buyVerifiedModal .bv-tab small{display:block;font-size:10px;font-weight:800;letter-spacing:.4px;text-transform:uppercase;margin-top:2px}
#buyVerifiedModal .bv-tab[disabled]{background:#f8fafc;color:#94a3b8;border-style:dashed;cursor:not-allowed}
#buyVerifiedModal .bv-tab[disabled] small{color:#b45309}
#buyVerifiedModal .bv-panel{border-radius:16px;padding:16px;text-align:center;margin-bottom:12px}
#buyVerifiedModal .bv-panel p{margin:0 0 9px;font-size:13px;color:#1e293b}
#buyVerifiedModal .bv-dest{font-size:14px;font-weight:800;color:#0f172a;background:#fff;padding:11px 14px;border-radius:10px;border:1px solid #cbd5e1;display:inline-block;max-width:100%;overflow-wrap:anywhere}
#buyVerifiedModal .bv-panel .bv-note{font-size:12px;color:#64748b;line-height:1.6;margin:10px 0 0}
#buyVerifiedModal .bv-action{width:100%;padding:13px;color:#fff;border:none;border-radius:13px;font-size:14px;font-weight:800;cursor:pointer;font-family:inherit}
#buyVerifiedModal .bv-foot{text-align:center;margin-top:13px;font-size:11.5px;color:#94a3b8;line-height:1.5}
@media(max-width:430px){#buyVerifiedModal{padding:10px!important}#buyVerifiedModal .bv-body{padding:14px}#buyVerifiedModal .bv-options{gap:9px}#buyVerifiedModal .bv-option{padding:14px 10px}#buyVerifiedModal .bv-opt-text{font-size:12px}#buyVerifiedModal .bv-tabs{grid-template-columns:1fr 1fr}#buyVerifiedModal .bv-tab-card{grid-column:1/-1}}
</style>
<div class="bv-card" role="dialog" aria-modal="true" aria-label="Get Verified Badge">
  <div class="bv-head">
    <div class="bv-head-l"><span class="bv-crown">👑</span><div><div class="bv-title">Get Verified Badge</div><div class="bv-sub">One-time · Badge never expires</div></div></div>
    <button class="bv-x" aria-label="Close" onclick="document.getElementById('buyVerifiedModal').remove()">✕</button>
  </div>
  <div class="bv-body">
    <div class="bv-options">
      <div class="bv-option bv-free"><span class="bv-pill">Free</span><div class="bv-opt-icon">🆓</div><div class="bv-opt-title">Free Way</div><div class="bv-opt-text">Complete <strong>10 orders</strong> successfully and your badge activates automatically — no payment needed.</div></div>
      <div class="bv-option bv-paid"><span class="bv-pill">One-time</span><div class="bv-opt-icon">👑</div><div class="bv-opt-title">Pay $20 Once</div><div class="bv-opt-text">Skip the wait — pay <strong>$20 one-time</strong> and get verified after payment confirmation, even with 0 orders.</div></div>
    </div>
    <div class="bv-benefits">
      <h3>What you unlock with 👑 Verified</h3>
      <div class="bv-benefit"><span class="bv-b-icon">👑</span><div><div class="bv-b-title">Animated 3D Crown on all your site listings</div><div class="bv-b-text">Floating gold crown above your avatar — catches buyer attention immediately.</div></div></div>
      <div class="bv-benefit"><span class="bv-b-icon">🏅</span><div><div class="bv-b-title">“👑 Verified” badge on every site card</div><div class="bv-b-text">Instantly signals trust to buyers comparing publishers.</div></div></div>
      <div class="bv-benefit"><span class="bv-b-icon">🚀</span><div><div class="bv-b-title">Priority placement above unverified publishers</div><div class="bv-b-text">Your sites appear first in filtered results — more visibility, more clicks.</div></div></div>
      <div class="bv-benefit"><span class="bv-b-icon">🤝</span><div><div class="bv-b-title">Higher buyer trust</div><div class="bv-b-text">A verified badge helps buyers choose your sites with confidence.</div></div></div>
    </div>
    <div class="bv-price"><div><div class="bv-price-label">One-time payment</div><div class="bv-price-note">Never pay again — badge is permanent</div></div><div class="bv-amount">$20.00</div></div>
    <div class="bv-pay-title">Choose payment method</div>
    <div class="bv-tabs">
      <button type="button" onclick="bvTab(this,'bv-usdt')" id="bv-tab-usdt" class="bv-tab" style="background:#eff6ff;color:#1d4ed8;border-color:#4f7cff">💰 USDT</button>
      <button type="button" onclick="bvTab(this,'bv-paypal')" id="bv-tab-paypal" class="bv-tab">🅿️ PayPal</button>
      <button type="button" id="bv-tab-card" class="bv-tab bv-tab-card" disabled aria-disabled="true" title="Card payments are coming very soon">💳 Card<small>Very Soon</small></button>
    </div>
    <div id="bv-usdt">
      <div class="bv-panel" style="background:#f0fdf4;border:1px solid #bbf7d0">
        <p>Send <strong>$20 USDT (TRC20 network)</strong> to:</p>
        <div class="bv-dest" style="font-size:11px;font-family:monospace;border-color:#86efac">TJYtLbRbBuAuTnrR7rQqhGpqJxX6Yb3Rn7</div>
        <p class="bv-note">⚠️ Only send on <strong>TRC20 network</strong> — other networks will not arrive.<br>Badge activated within <strong>24 hours</strong> after confirmation.</p>
      </div>
      <button class="bv-action" onclick="processVerifiedPayment('usdt')" style="background:#16a34a">✅ I've Sent the USDT</button>
    </div>
    <div id="bv-paypal" style="display:none">
      <div class="bv-panel" style="background:#e8f0fe;border:1px solid #c7d7ff">
        <p>Send <strong>$20.00 USD</strong> via PayPal to:</p>
        <div class="bv-dest" style="border-color:#c7d7ff">info@uplyncio.com</div>
        <p class="bv-note">Add reference: <strong>“Verified Badge - [your email]”</strong><br>We activate your badge within <strong>24 hours</strong> of receiving payment.</p>
      </div>
      <button class="bv-action" onclick="processVerifiedPayment('paypal')" style="background:#0070ba">✅ I've Sent the PayPal Payment</button>
    </div>
    <div class="bv-foot">🔒 Badge is permanent once activated · Support: info@uplyncio.com</div>
  </div>
</div>`;
document.body.appendChild(el);
el.addEventListener('click', function(e){ if(e.target===el) el.remove(); });
}
function bvTab(btn, tabId){
['bv-paypal','bv-usdt'].forEach(function(id){
var el = document.getElementById(id);
if(el) el.style.display = id===tabId ? 'block' : 'none';
var tb = document.getElementById('bv-tab-'+id.replace('bv-',''));
if(tb){
tb.style.background = id===tabId ? '#eff6ff' : '#fff';
tb.style.color = id===tabId ? '#1d4ed8' : '#475569';
tb.style.borderColor = id===tabId ? '#4f7cff' : '#e2e8f0';
}
});
}
function processVerifiedPayment(method){
var old = document.getElementById('buyVerifiedModal');
if(old) old.remove();
if(method === 'usdt' || method === 'crypto'){
// Show USDT TRC20 payment for $20 verification
var usdtAddr = 'TSuGGoDjDkRxaYrunyHSSZJt9HZuT6QwZ6';
var m = document.createElement('div');
m.id = 'usdtVerifyModal';
m.onclick = function(e){ if(e.target===m) m.remove(); };
m.style.cssText = 'position:fixed;inset:0;background:rgba(0,0,0,.6);z-index:999999;display:flex;align-items:center;justify-content:center;backdrop-filter:blur(6px);padding:20px';
m.innerHTML = '<div style="background:#fff;border-radius:20px;width:460px;max-width:95vw;padding:32px;position:relative;box-shadow:0 30px 80px rgba(0,0,0,.3)">'
+'<button onclick="document.getElementById(\'usdtVerifyModal\').remove()" style="position:absolute;top:12px;right:12px;width:32px;height:32px;border-radius:50%;border:1px solid #e2e8f0;background:#f8faff;cursor:pointer;font-size:16px;color:#64748b;display:flex;align-items:center;justify-content:center">✕</button>'
+'<div style="text-align:center;margin-bottom:20px"><div style="font-size:40px;margin-bottom:8px">👑</div>'
+'<div style="font-family:Manrope,sans-serif;font-size:20px;font-weight:800;color:#0f172a">Verification Payment</div>'
+'<div style="font-size:13px;color:#64748b;margin-top:4px">Pay $20 USDT to get verified instantly</div></div>'
+'<div style="background:#fef3c7;border:1px solid #fcd34d;border-radius:12px;padding:16px;text-align:center;margin-bottom:16px">'
+'<div style="font-family:Manrope,sans-serif;font-size:32px;font-weight:800;color:#0f172a">$20.00 <span style="font-size:14px;color:#64748b">USDT</span></div></div>'
+'<div style="margin-bottom:16px"><div style="font-size:11px;font-weight:700;color:#374151;text-transform:uppercase;margin-bottom:6px">TRC20 Wallet Address</div>'
+'<div style="background:#f8faff;border:1.5px solid #e2e8f0;border-radius:10px;padding:12px;display:flex;align-items:center;gap:8px">'
+'<code style="flex:1;font-size:12px;word-break:break-all;color:#0f172a;font-weight:600">'+usdtAddr+'</code>'
+'<button onclick="navigator.clipboard.writeText(\''+usdtAddr+'\');this.textContent=\'✓ Copied\';var b=this;setTimeout(function(){b.textContent=\'Copy\'},2000)" style="background:#4f7cff;color:#fff;border:none;border-radius:6px;padding:6px 14px;font-size:12px;font-weight:700;cursor:pointer;white-space:nowrap">Copy</button></div></div>'
+'<div style="background:#fffbeb;border:1px solid #fde68a;border-radius:10px;padding:12px;margin-bottom:16px;font-size:12px;color:#92400e;line-height:1.6">'
+'⚠️ Send only <strong>USDT</strong> on <strong>TRC20</strong> network · Send exact <strong>$20.00</strong> · After sending, share <strong>TxID</strong> below</div>'
+'<div style="margin-bottom:14px"><label style="font-size:11px;font-weight:700;color:#374151;display:block;margin-bottom:4px">Transaction Hash (TxID)</label>'
+'<input id="verifyTxHash" type="text" placeholder="Paste TxID after sending" style="width:100%;padding:11px 14px;border:1.5px solid #e2e8f0;border-radius:10px;font-size:13px;font-family:inherit;outline:none;box-sizing:border-box"></div>'
+'<button onclick="submitVerifyPayment()" style="width:100%;padding:13px;background:linear-gradient(135deg,#f59e0b,#d97706);color:#fff;border:none;border-radius:10px;font-size:14px;font-weight:700;cursor:pointer;font-family:inherit">👑 Verify My Account</button>'
+'<div style="text-align:center;font-size:11px;color:#94a3b8;margin-top:10px">Badge activates within 30 minutes after payment verification</div></div>';
document.body.appendChild(m);
} else if(method === 'paypal'){
var ppUser = {};
try{ ppUser = JSON.parse(localStorage.getItem('uplyncio_user')||'{}'); }catch(e){}
if(window.UplyncioEmail){UplyncioEmail.queue('admin_payment_alert',UplyncioEmail.adminEmail,{name:'Admin',buyer_email:ppUser.email||'',amount:'$20.00',method:'PayPal — publisher verification',transaction_id:'PayPal reference: Verified Badge - '+(ppUser.email||''),status:'Verification payment submitted — activate badge after checking PayPal',reason:'Publisher says $20 verification fee sent by PayPal',date:new Date().toLocaleString('en-GB')});}
showToast('✅ Payment submitted! Your verified badge will be activated within 24 hours after confirmation.');
} else {
// Card payments are not live yet
showToast('💳 Card payments are coming very soon! Please use USDT or PayPal for now.');
setTimeout(function(){ openBuyVerifiedModal(); }, 1500);
}
}
function submitVerifyPayment(){
var txHash = (document.getElementById('verifyTxHash')||{}).value||'';
if(!txHash || txHash.length < 10){ showToast('⚠️ Please enter a valid transaction hash'); return; }
var user = JSON.parse(localStorage.getItem('uplyncio_user')||'{}');
fetch('/api/auth', {method:'POST', headers:{'Content-Type':'application/json'}, body:JSON.stringify({
action:'send_message_notif', to:'info@uplyncio.com', name:'Admin',
from: user.name||'Publisher', role:'publisher',
orderId:'VERIFY-'+Date.now(), siteUrl:'Verification $20 USDT | TxID: '+txHash+' | Email: '+(user.email||'')
})}).catch(function(){});
if(window.UplyncioEmail){UplyncioEmail.queue('admin_payment_alert',UplyncioEmail.adminEmail,{name:'Admin',buyer_email:user.email||'',amount:'$20.00',method:'USDT TRC20 — publisher verification',transaction_id:txHash,status:'Verification payment submitted — activate badge after checking',reason:'Publisher paid $20 verification fee, TxID submitted',date:new Date().toLocaleString('en-GB')});}
var m = document.getElementById('usdtVerifyModal'); if(m) m.remove();
showToast('✅ Payment submitted! Your verified badge will be activated within 30 minutes.');
}

function closePayComingSoon(){ var m=document.getElementById("payComingSoonModal"); if(m) m.remove(); }
function showPaymentComingSoon(){
var old2 = document.getElementById('payComingSoonModal');
if(old2) old2.remove();
var el = document.createElement('div');
el.id = 'payComingSoonModal';
el.style.cssText = 'position:fixed;inset:0;background:rgba(0,0,0,.6);z-index:999999;display:flex;align-items:center;justify-content:center;backdrop-filter:blur(6px);padding:16px;box-sizing:border-box';
el.innerHTML = '<div style="background:#fff;border-radius:18px;width:480px;max-width:100%;max-height:90vh;overflow-y:auto;box-shadow:0 24px 60px rgba(0,0,0,.35)">'
+'<div style="background:linear-gradient(135deg,#0f1628,#1a2d5a);padding:16px 18px;display:flex;align-items:center;justify-content:space-between;gap:10px">'
+'<button type="button" aria-label="Back to previous step" onclick="closePayComingSoon();if(window._payComingSoonFromVerify){window._payComingSoonFromVerify=false;openBuyVerifiedModal();}" style="flex:0 0 auto;height:34px;padding:0 12px;border-radius:999px;border:1.5px solid rgba(255,255,255,.35);background:rgba(255,255,255,.14);color:#fff;font-family:inherit;font-size:12.5px;font-weight:800;cursor:pointer;white-space:nowrap">← Back</button>'
+'<div style="display:flex;align-items:center;gap:10px;min-width:0;flex:1"><span style="font-size:22px">💳</span>'
+'<div><div style="font-size:16px;font-weight:800;color:#fff;font-family:Manrope,sans-serif">Payment System</div>'
+'<div style="font-size:11px;color:rgba(255,255,255,.5)">Uplyncio · Secure Payments</div></div></div>'
+'<button onclick="closePayComingSoon()" style="background:rgba(255,255,255,.1);border:none;color:#fff;font-size:16px;cursor:pointer;width:28px;height:28px;border-radius:7px;display:flex;align-items:center;justify-content:center">✕</button>'
+'</div>'
+'<div style="padding:26px">'
+'<div style="text-align:center;margin-bottom:22px">'
+'<div style="width:60px;height:60px;background:#fff7ed;border-radius:50%;display:flex;align-items:center;justify-content:center;font-size:30px;margin:0 auto 12px">🚀</div>'
+'<div style="font-family:Manrope,sans-serif;font-size:19px;font-weight:800;color:#0f172a;margin-bottom:7px">Payment Coming Soon!</div>'
+'<div style="font-size:13px;color:#64748b;line-height:1.7">We are currently integrating our payment gateway.<br>Please contact us to complete your payment manually.</div>'
+'</div>'
+'<div style="background:#f0fdf4;border:1px solid #bbf7d0;border-radius:12px;padding:14px 16px;margin-bottom:18px">'
+'<div style="font-size:12px;font-weight:700;color:#15803d;margin-bottom:8px">📧 Contact us to proceed:</div>'
+'<a href="mailto:info@uplyncio.com" style="display:flex;align-items:center;gap:8px;font-size:14px;font-weight:700;color:#0f172a;text-decoration:none">'
+'<span style="width:28px;height:28px;background:#4f7cff;border-radius:7px;display:flex;align-items:center;justify-content:center;font-size:13px">✉️</span>'
+'info@uplyncio.com</a>'
+'<div style="font-size:11.5px;color:#64748b;margin-top:6px;padding-left:36px">Mention your email and payment amount</div>'
+'</div>'
+'<div style="display:flex;gap:10px">'
+'<button onclick="closePayComingSoon()" style="flex:1;padding:11px;background:#f1f5f9;border:1px solid #e2e8f0;border-radius:10px;font-size:13px;font-weight:700;cursor:pointer;font-family:inherit;color:#475569">Close</button>'
+'<a href="mailto:info@uplyncio.com?subject=Payment Request - Uplyncio" style="flex:1;padding:11px;background:linear-gradient(135deg,#4f7cff,#6366f1);color:#fff;border:none;border-radius:10px;font-size:13px;font-weight:700;cursor:pointer;font-family:inherit;text-decoration:none;display:flex;align-items:center;justify-content:center;gap:5px">✉️ Email Us Now</a>'
+'</div></div></div>';
document.body.appendChild(el);
el.addEventListener('click',function(e){if(e.target===el) el.remove();});
}
function markPublisherVerified(uid, userData, method){
// Save verified status locally
if(uid){
var data = JSON.parse(localStorage.getItem('uplyncio_data_'+uid)||'{}');
data.publisherVerified = true;
data.verifiedAt = new Date().toISOString();
data.verifiedMethod = method;
localStorage.setItem('uplyncio_data_'+uid, JSON.stringify(data));
}
// Update user object
var user = JSON.parse(localStorage.getItem('uplyncio_user')||'{}');
user.publisher_verified = true;
user.badge = 'verified';
localStorage.setItem('uplyncio_user', JSON.stringify(user));
// Sync to Supabase
fetch('/api/auth', {
method:'POST', headers:{'Content-Type':'application/json'},
body: JSON.stringify({ action:'sync_user', id:uid, email:userData.email, name:userData.name, role:'publisher', verified:true, publisher_verified:true })
}).catch(function(){});
// Send confirmation email
notifyPublisherVerified(method==='card'?'Paid — $20 verification fee':'Paid — $20 verification fee ('+method+')',null);
// Close modal
var modal = document.getElementById('buyVerifiedModal');
if(modal) modal.remove();
// Show crown badge in nav
var pcb = document.getElementById('pubCrownBadge');
if(pcb) pcb.style.display = 'inline';
var pnb = document.getElementById('pubNavVerifiedBadge');
if(pnb) pnb.style.display = 'inline-flex';
// Hide Get Verified button
var gvb = document.getElementById('pubNavGetVerifiedBtn');
if(gvb) gvb.style.display = 'none';
// Hide main page nudge card
var nudge = document.getElementById('mainVerifNudge');
if(nudge) nudge.style.display = 'none';
// Celebrate
var msg = method==='card'
? '🎉 Payment successful! 👑 Verified badge activated! Your sites now show a verified badge to all buyers.'
: '🎉 Payment received! 👑 Your Verified badge will be activated within 24 hours. Thank you!';
toast(msg, '#16a34a');
// Refresh the verification status card
setTimeout(updatePubVerifStatusCard, 300);
}
// Update renderOrders to call updateBalance
// ── INBOX / GLOBAL CHAT ──
function getTotalUnread(){
if(!Array.isArray(sampleOrders)) return 0;
return sampleOrders.filter(function(o){ return o.unreadChat; }).length;
}
function updateInboxDot(){
var n = getTotalUnread();
var dot = document.getElementById('inboxDot');
if(dot){ dot.style.display = n>0?'block':'none'; dot.textContent = n>9?'9+':n; }
if(typeof renderNotifDot==='function') renderNotifDot();
}
function openInbox(){
renderInboxList();
document.getElementById('inboxModal').style.display='flex';
// Reset to empty state
document.getElementById('inboxChatEmpty').style.display='flex';
document.getElementById('inboxChatPanel').style.display='none';
document.body.style.overflow='hidden';
}
function closeInbox(){
document.getElementById('inboxModal').style.display='none';
document.body.style.overflow='';
}
var currentInboxOrderId = null;
function openInboxChat(orderId){
currentInboxOrderId = orderId;
var o = sampleOrders.find(function(x){return x.id===orderId;});
if(!o) return;
o.unreadChat = false;
OrderManager.save(sampleOrders);
updateInboxDot();
renderInboxList();
var isCompleted = o.status==='completed';
var sc = statusConfig[o.status]||{label:o.status,bg:'#f1f5f9',color:'#64748b'};
document.getElementById('inboxChatTitle').textContent = 'Buyer';
document.getElementById('inboxChatSubtitle').textContent = o.taskId+' · '+fmtDateShort(o.createdAt);
// Show TAT deadline
try{
var orderDate = new Date(o.createdAt);
var maxDays = 10;
var deadlineDate = new Date(orderDate);
deadlineDate.setDate(deadlineDate.getDate() + maxDays);
var now = new Date();
var daysLeft = Math.ceil((deadlineDate - now)/(1000*60*60*24));
var acceptDeadline = new Date(orderDate);
acceptDeadline.setDate(acceptDeadline.getDate() + 3);
var acceptLeft = Math.ceil((acceptDeadline - now)/(1000*60*60*24));
var tatEl = document.getElementById('orderTatDeadline');
if(tatEl){
if(o.status==='acceptance'){
tatEl.innerHTML = acceptLeft>0
? '<span style="color:#d97706">⏱ Accept within: <strong>'+acceptLeft+' day'+(acceptLeft>1?'s':'')+' left</strong></span>'
: '<span style="color:#dc2626">⚠️ Acceptance deadline passed!</span>';
} else if(['progress','improvement'].indexOf(o.status)>=0){
tatEl.innerHTML = daysLeft>0
? '<span style="color:#2563eb">📅 Delivery deadline: <strong>'+daysLeft+' day'+(daysLeft>1?'s':'')+' left</strong></span>'
: '<span style="color:#dc2626">⚠️ Delivery overdue!</span>';
} else {
tatEl.innerHTML = '';
}
}
}catch(e){}
var statusEl = document.getElementById('inboxChatStatus');
statusEl.textContent = sc.label;
statusEl.style.background = sc.bg;
statusEl.style.color = sc.color;
// Show/hide input
document.getElementById('inboxChatInputArea').style.display = isCompleted?'none':'block';
document.getElementById('inboxChatLocked').style.display = isCompleted?'block':'none';
if(!isCompleted){
var inp = document.getElementById('inboxChatInput');
if(inp) inp.disabled=false;
}
// Render messages
renderInboxMessages(o);
document.getElementById('inboxChatEmpty').style.display='none';
document.getElementById('inboxChatPanel').style.display='flex';
document.getElementById('inboxChatPanel').style.flexDirection='column';
document.getElementById('inboxChatPanel').style.height='100vh';
setTimeout(function(){
var msgs=document.getElementById('inboxChatMessages');
if(msgs) msgs.scrollTop=msgs.scrollHeight;
if(!isCompleted){
var inp=document.getElementById('inboxChatInput');
if(inp) inp.focus();
}
},100);
}
function renderInboxMessages(o){
var container = document.getElementById('inboxChatMessages');
if(!container) return;
var msgs = o.chat||[];
if(msgs.length===0){
container.innerHTML='<div style="text-align:center;color:#94a3b8;font-size:13px;margin-top:40px">No messages yet. Start the conversation!</div>';
return;
}
container.innerHTML = msgs.map(function(m){
var isMe = m.sender==='publisher';
var isFile = m.isFile;
return '<div style="display:flex;flex-direction:'+(isMe?'row-reverse':'row')+';gap:8px;align-items:flex-end">'+
'<div style="width:30px;height:30px;border-radius:50%;background:'+(isMe?'linear-gradient(135deg,#4f7cff,#00d4aa)':'linear-gradient(135deg,#f59e0b,#ef4444)')+';display:flex;align-items:center;justify-content:center;font-size:12px;font-weight:800;color:#fff;flex-shrink:0">'+'💬'+'</div>'+
'<div style="max-width:72%">'+
'<div style="background:'+(isMe?'#4f7cff':'#fff')+';color:'+(isMe?'#fff':'#0f172a')+';border-radius:'+(isMe?'16px 16px 4px 16px':'16px 16px 16px 4px')+';padding:10px 14px;font-size:13.5px;line-height:1.55;border:1px solid '+(isMe?'transparent':'#e2e8f0')+'">'+(isFile?'📎 <a href="'+m.fileUrl+'" style="color:'+(isMe?'#fff':'#4f7cff')+';text-decoration:underline" target="_blank">'+m.text+'</a>':m.text)+'</div>'+
'<div style="font-size:10px;color:#94a3b8;margin-top:3px;text-align:'+(isMe?'right':'left')+'">'+fmtDate(m.timestamp)+'</div>'+
'</div>'+
'</div>';
}).join('');
}
function sendInboxMsg(){
if(!currentInboxOrderId) return;
var o=sampleOrders.find(function(x){return x.id===currentInboxOrderId;});
if(!o||o.status==='completed') return;
var inp=document.getElementById('inboxChatInput');
var text=inp.value.trim();
if(!text) return;
if(!o.chat) o.chat=[];
o.chat.push({sender:'publisher',text:text,timestamp:new Date().toISOString()});
inp.value='';
OrderManager.save(sampleOrders);
try{if(window._uplNotifyBuyerChat)window._uplNotifyBuyerChat(o,text);}catch(e){}
renderInboxMessages(o);
renderInboxList();
var msgs=document.getElementById('inboxChatMessages');
if(msgs) msgs.scrollTop=msgs.scrollHeight;
}
function chatAttachFile(inp){
if(!currentChatOrderId||!inp.files[0]) return;
var o=sampleOrders.find(function(x){return x.id===currentChatOrderId;});
if(!o) return;
var file=inp.files[0];
if(!o.chat) o.chat=[];
o.chat.push({sender:'publisher',text:file.name,isFile:true,fileUrl:'#',timestamp:new Date().toISOString()});
OrderManager.save(sampleOrders);
renderChatMessages(o);
document.getElementById('chatFileName').textContent=file.name;
inp.value='';
}
function attachFile(inp){
if(!currentInboxOrderId||!inp.files[0]) return;
var o=sampleOrders.find(function(x){return x.id===currentInboxOrderId;});
if(!o) return;
var file=inp.files[0];
if(!o.chat) o.chat=[];
o.chat.push({sender:'publisher',text:file.name,isFile:true,fileUrl:'#',timestamp:new Date().toISOString()});
OrderManager.save(sampleOrders);
renderInboxMessages(o);
var msgs=document.getElementById('inboxChatMessages');
if(msgs) msgs.scrollTop=msgs.scrollHeight;
document.getElementById('inboxFileName').textContent=file.name;
inp.value='';
}
function renderInboxList(){
if(!Array.isArray(sampleOrders)) return;
var el = document.getElementById('inboxList');
var countEl = document.getElementById('inboxCount');
if(!el) return;
// Sort by latest message
var withChat = sampleOrders.filter(function(o){ return o.chat && o.chat.length>0; });
withChat.sort(function(a,b){
var ta = a.chat[a.chat.length-1].timestamp;
var tb = b.chat[b.chat.length-1].timestamp;
return new Date(tb)-new Date(ta);
});
if(countEl) countEl.textContent = '('+withChat.length+')';
if(withChat.length===0){
el.innerHTML='<div style="text-align:center;padding:60px 24px;color:#94a3b8"><div style="font-size:48px;margin-bottom:14px">💬</div><div style="font-size:15px;font-weight:600;color:#475569;margin-bottom:6px">No messages yet</div><div style="font-size:13px">Start a conversation from any order</div></div>';
return;
}
var rows = withChat.map(function(o){
var lastMsg = o.chat[o.chat.length-1];
var unread = o.unreadChat;
var isCompleted = o.status==='completed';
var bgColor = unread ? '#f8faff' : '#fff';
var row = document.createElement('div');
row.style.cssText = 'padding:14px 20px;border-bottom:1px solid #f1f5f9;cursor:pointer;display:flex;align-items:center;gap:14px;background:'+bgColor;
row.onmouseover = function(){ this.style.background='#f0f4ff'; };
row.onmouseout = function(){ this.style.background=bgColor; };
row.onclick = (function(id){ return function(){
openInboxChat(id);
// Highlight selected row
document.querySelectorAll('#inboxList > div').forEach(function(r){ r.style.background=''; });
row.style.background='#f0f4ff';
}; })(o.id);
row.innerHTML =
'<div style="position:relative;flex-shrink:0">'+
'<div style="width:44px;height:44px;border-radius:50%;background:linear-gradient(135deg,#e0e7ff,#c7d7ff);display:flex;align-items:center;justify-content:center;font-size:18px">👤</div>'+
'<span style="position:absolute;bottom:1px;right:1px;width:11px;height:11px;border-radius:50%;background:'+(isCompleted?'#94a3b8':'#22c55e')+';border:2px solid #fff"></span>'+
'</div>'+
'<div style="flex:1;min-width:0">'+
'<div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:3px">'+
'<div style="font-size:13.5px;font-weight:'+(unread?'800':'600')+';color:#0f172a">'+o.taskId+'</div>'+
'<div style="font-size:11px;color:#94a3b8;margin-left:8px">'+fmtDateShort(lastMsg.timestamp)+'</div>'+
'</div>'+
'<div style="font-size:12px;color:#64748b;margin-bottom:3px">Buyer</div>'+
'<div style="font-size:12.5px;color:'+(unread?'#0f172a':'#94a3b8')+';white-space:nowrap;overflow:hidden;text-overflow:ellipsis;font-weight:'+(unread?'600':'400')+'">'+
(lastMsg.sender==='client'?'Buyer: ':'')+lastMsg.text+
'</div>'+
'</div>'+
(unread?'<span style="width:9px;height:9px;border-radius:50%;background:#4f7cff;display:inline-block;flex-shrink:0"></span>':'')+
(isCompleted?'<span style="font-size:10px;font-weight:700;background:#f1f5f9;color:#94a3b8;padding:2px 8px;border-radius:100px">Closed</span>':'');
return row;
});
el.innerHTML='';
rows.forEach(function(r){ el.appendChild(r); });
}
function openChatFromInbox(orderId){
openInboxChat(orderId);
}
// Override openChat to block messaging on completed orders
var _origOpenChat = openChat;
function openChat(orderId){
currentChatOrderId = orderId;
var o = sampleOrders.find(function(x){return x.id===orderId;});
if(!o) return;
o.unreadChat = false;
OrderManager.save(sampleOrders);
updateInboxDot();
renderOrders();
var title = document.getElementById('chatOrderTitle');
var idEl = document.getElementById('chatOrderId');
var inp = document.getElementById('chatInput');
var sendBtn = document.querySelector('#chatModal button[onclick="sendChatMsg()"]');
var isCompleted = o.status==='completed';
if(title) title.textContent = 'Buyer';
if(idEl) idEl.textContent = 'Order '+o.taskId;
// Sidebar info
var sidebar = document.getElementById('chatSidebarContent');
if(sidebar){
var sc2 = statusConfig[o.status]||{label:o.status,bg:'#f1f5f9',color:'#64748b'};
sidebar.innerHTML =
'<div style="background:#fff;border:1px solid #e2e8f0;border-radius:10px;padding:14px">'+
'<div style="font-size:10px;font-weight:700;color:#94a3b8;text-transform:uppercase;letter-spacing:.5px;margin-bottom:10px">Order Info</div>'+
'<div style="display:flex;flex-direction:column;gap:8px">'+
'<div><div style="font-size:11px;color:#94a3b8">Order ID</div><div style="font-size:14px;font-weight:800;color:#4f7cff">'+o.taskId+'</div></div>'+
'<div><div style="font-size:11px;color:#94a3b8">Site</div><div style="font-size:13px;font-weight:700;color:#0f172a">'+o.siteUrl+'</div></div>'+
'<div><div style="font-size:11px;color:#94a3b8">Type</div><div style="font-size:13px;color:#475569">'+o.type+'</div></div>'+
'<div><div style="font-size:11px;color:#94a3b8">Anchor</div><div style="font-size:13px;color:#475569">'+o.anchor+'</div></div>'+
'<div><div style="font-size:11px;color:#94a3b8">Price</div><div style="font-family:Manrope,sans-serif;font-size:18px;font-weight:900;color:#0f172a">$'+o.price+'</div></div>'+
'<div><div style="font-size:11px;color:#94a3b8;margin-bottom:4px">Status</div><span style="background:'+sc2.bg+';color:'+sc2.color+';font-size:11px;font-weight:700;padding:4px 12px;border-radius:100px">'+sc2.label+'</span></div>'+
'</div>'+
'</div>'+
'<div style="background:#fff;border:1px solid #e2e8f0;border-radius:10px;padding:14px">'+
'<div style="font-size:10px;font-weight:700;color:#94a3b8;text-transform:uppercase;letter-spacing:.5px;margin-bottom:8px">Requirements</div>'+
'<div style="font-size:12px;color:#475569;line-height:1.6">'+( o.requirements||'None')+'</div>'+
'</div>';
}
// Show/hide input
var inputWrap = document.getElementById('chatInputWrap');
var lockedBar = document.getElementById('chatLockedBar');
if(inputWrap) inputWrap.style.display = isCompleted?'none':'block';
if(lockedBar) lockedBar.style.display = isCompleted?'block':'none';
if(inp){
inp.disabled=isCompleted;
inp.placeholder=isCompleted?'🔒 Chat closed':'Type your message...';
}
renderChatMessages(o);
document.getElementById('chatModal').style.display='flex';
document.body.style.overflow='hidden';
setTimeout(function(){
var msgs=document.getElementById('chatMessages');
if(msgs) msgs.scrollTop=msgs.scrollHeight;
if(inp && !isCompleted) inp.focus();
},100);
}
// Override sendChatMsg to block on completed
var _origSend = typeof sendChatMsg !== 'undefined' ? sendChatMsg : null;
function sendChatMsg(){
if(!currentChatOrderId) return;
var o=sampleOrders.find(function(x){return x.id===currentChatOrderId;});
if(!o) return;
// BLOCK if completed
if(o.status==='completed'){
toast('🔒 Chat is closed for completed orders.','#64748b');
return;
}
var inp=document.getElementById('chatInput');
var text=inp.value.trim();
if(!text) return;
checkChatFilter(text, currentChatOrderId).then(function(result){
if(result.blocked){ showChatError(result.message, result.tip); return; }
if(result.warning){ showChatError(result.message, result.tip); }
if(!o.chat) o.chat=[];
o.chat.push({sender:'publisher',text:text,timestamp:new Date().toISOString(),read:false});
inp.value='';
OrderManager.save(sampleOrders);
renderChatMessages(o);
updateInboxDot();
try{if(window._uplNotifyBuyerChat)window._uplNotifyBuyerChat(o,text);}catch(e){}
var msgs=document.getElementById('chatMessages');
if(msgs) msgs.scrollTop=msgs.scrollHeight;
// Notify buyer (email + WhatsApp)
try {
var uid = localStorage.getItem('uplyncio_currentUid')||'';
var userData = JSON.parse(localStorage.getItem('uplyncio_data_'+uid)||'{}');
var sett = JSON.parse(localStorage.getItem('uplyncio_settings')||'{}');
var publisherName = userData.name || sett.settName || 'Publisher';
if(o.buyerEmail){
fetch('/api/auth', {
method:'POST', headers:{'Content-Type':'application/json'},
body: JSON.stringify({
action:'send_message_notif', to:o.buyerEmail, name:o.buyerName||'Buyer',
from:'Publisher', role:'buyer', orderId:o.id, siteUrl:o.site||o.siteUrl||''
})
}).catch(function(){});
}
} catch(e) {}
});
}
// ── PROFILE MENU ──
var activityOn = true;
function toggleS1Help(){
var body = document.getElementById('s1HelpBody');
var icon = document.getElementById('s1HelpIcon');
if(!body) return;
if(body.style.display==='none'){
body.style.display='block';
if(icon){ icon.textContent='−'; icon.style.transform='rotate(0deg)'; }
} else {
body.style.display='none';
if(icon){ icon.textContent='+'; }
}
}
function toggleProfileMenu(){
var m = document.getElementById('profileMenu');
if(!m) return;
if(m.style.display==='none' || m.style.display===''){
m.style.display='block';
} else {
m.style.display='none';
}
}
function closeProfileMenu(){
var m = document.getElementById('profileMenu');
if(m) m.style.display='none';
}
function toggleActivity(){
activityOn = !activityOn;
var toggle = document.getElementById('activityToggle');
var thumb = document.getElementById('activityThumb');
if(activityOn){
toggle.style.background='#22c55e';
thumb.style.left='21px';
} else {
toggle.style.background='#94a3b8';
thumb.style.left='3px';
}
}
// Close profile menu when clicking outside
document.addEventListener('click', function(e){
var menu = document.getElementById('profileMenu');
var avatar = document.getElementById('profileAvatar');
if(menu && avatar && !menu.contains(e.target) && !avatar.contains(e.target)){
menu.style.display='none';
}
});
// ── BALANCE PAGE ──
var currentTxnFilter = 'all';
async function showBalance(){
var tk=document.getElementById('verifiedTicker'); if(tk) tk.style.display='none';
saveState("balance");
hideAllPages();
var bp=document.getElementById('balancePage');
if(bp) bp.style.display='block';
if(typeof setActiveSidebar==='function')setActiveSidebar('__balance_profile__');
if(typeof closeMobMenu==='function')closeMobMenu();
renderBalancePage();
checkWithdrawWindow();
loadWithdrawalsDb();
if(window.loadPublisherOrdersFromDb){ await loadPublisherOrdersFromDb(); renderBalancePage(); if(typeof updateBalance==='function') updateBalance(); }
}
function renderBalancePage(){
if(!Array.isArray(sampleOrders)) return;
var bal=0, res=0;
sampleOrders.forEach(function(o){
var _amt=parseFloat(o.publisherPrice!=null&&o.publisherPrice!==''?o.publisherPrice:o.price)||0;
if(o.status==='completed') bal+=_amt;
else if(['acceptance','review','progress','approval','improvement','guarantee'].indexOf(o.status)>-1) res+=_amt;
});
bal -= (window._linkDeductedTotal||0); bal -= (window._wdHeldTotal||0);
if(!window._ordersDbLoaded && sampleOrders.length===0 && window._balanceCache){
_paintBalance(window._balanceCache.balance,window._balanceCache.reserved,window._balanceCache.bonus);
}else{
_paintBalance(bal,res,(window._balanceCache&&parseFloat(window._balanceCache.bonus))||0);
_saveBalanceCache(bal,res,(window._balanceCache&&parseFloat(window._balanceCache.bonus))||0);
}
renderTxnList(currentTxnFilter);
}
function renderTxnList(filter){
if(!Array.isArray(sampleOrders)) return;
var txns=[];
var runBal=0;
var sorted=sampleOrders.slice().sort(function(a,b){return new Date(a.createdAt||a.date||0)-new Date(b.createdAt||b.date||0);});
sorted.forEach(function(o){
var amt=parseFloat(o.publisherPrice!=null&&o.publisherPrice!==''?o.publisherPrice:o.price)||0;
var oid=o.taskId||o.order_id||o.id||'';
var site=o.site||o.siteUrl||o.site_url||'';
if(o.status==='completed'){
var cd=o.completedAt||o.completed_at||o.updatedAt||o.updated_at||o.createdAt||o.date;
if(o.statusHistory){var h=o.statusHistory.filter(function(x){return x.status==='completed'})[0];if(h)cd=h.timestamp;}
runBal+=amt;
txns.push({date:cd,type:'earning',desc:'Earning received — order completed'+(site?' on '+site:'')+'. Order ID: '+oid,amount:'+$'+amt.toFixed(2),bal:runBal,delta:amt,orderId:oid});
}else if(['acceptance','review','progress','approval','improvement','guarantee'].indexOf(o.status)>-1){
txns.push({date:o.createdAt||o.date,type:'earning',desc:'Reserved for active order'+(site?' on '+site:'')+' — moves to Main Balance when completed. Order ID: '+oid,amount:'(reserved) $'+amt.toFixed(2),bal:runBal,delta:0,orderId:oid});
}
});
(window._linkCases||[]).filter(function(c){return c.status==='deducted';}).forEach(function(c){
runBal-=(Number(c.amount)||0);
txns.push({date:c.deducted_at||c.created_at,type:'other',desc:'Link removed — amount deducted. Order '+c.order_ref+' ('+(c.site_url||'')+')',amount:'-$'+Number(c.amount||0).toFixed(2),bal:runBal,delta:-(Number(c.amount)||0),orderId:c.order_ref});
});
(window._withdrawals||[]).slice().sort(function(a,b){return new Date(a.created_at)-new Date(b.created_at)}).forEach(function(w){
var amt=Number(w.amount)||0;var st=String(w.status||'Pending');
if(/pend|paid|approved|process/i.test(st))runBal-=amt;
txns.push({date:w.created_at,type:'withdraw',desc:'Withdrawal '+st.toLowerCase()+' via '+(w.method||'—')+' to '+(w.account||w.account_details||'—')+' (net $'+(amt*0.9).toFixed(2)+' after 10% fee)',amount:'-$'+amt.toFixed(2),bal:runBal,delta:(/pend|paid|approved|process/i.test(st)?-amt:0),orderId:'WD-'+String(w.id||'').slice(0,8).toUpperCase()});
});
txns.sort(function(a,b){return new Date(a.date)-new Date(b.date);});var _rb=0;txns.forEach(function(t){_rb+=(t.delta||0);t.bal=Math.round(_rb*100)/100;});
txns.sort(function(a,b){return new Date(b.date)-new Date(a.date);});
try{var _te=0,_tw=0,_tp=0;sampleOrders.forEach(function(o){if(o.status==='completed')_te+=parseFloat(o.publisherPrice!=null&&o.publisherPrice!==''?o.publisherPrice:o.price)||0;});
(window._withdrawals||[]).forEach(function(w){if(/paid/i.test(w.status||''))_tw+=Number(w.amount)||0;else if(/pend|process|approved/i.test(w.status||''))_tp+=Number(w.amount)||0;});
var _sm=document.getElementById('txnSummary');if(_sm)_sm.textContent='Total earned $'+_te.toFixed(2)+' · Withdrawn (paid) $'+_tw.toFixed(2)+(_tp>0?' · Withdrawal pending $'+_tp.toFixed(2):'');}catch(e){}

var filtered=txns.filter(function(t){
if(filter==='earning') return t.type==='earning';
if(filter==='withdraw') return t.type==='withdraw';
if(filter==='other') return t.type==='other';
return true;
});
var el=document.getElementById('txnList');
var empty=document.getElementById('txnEmpty');
if(!el) return;
if(filtered.length===0){
el.innerHTML='';
if(empty) empty.style.display='block';
return;
}
if(empty) empty.style.display='none';
var txnStore = {};
var fragment = document.createDocumentFragment();
filtered.forEach(function(t, idx){
var isNeg = t.amount && t.amount.toString().startsWith('-');
var amtColor = isNeg ? '#ef4444' : '#16a34a';
var txnId = 'txn_'+idx+'_'+Date.now();
txnStore[txnId] = t;
var row = document.createElement('div');
row.style.cssText = 'display:grid;grid-template-columns:120px 1fr 120px 100px 40px;gap:0;padding:13px 20px;border-bottom:1px solid #f1f5f9;align-items:start;cursor:default';
row.onmouseenter = function(){ this.style.background='#f8faff'; };
row.onmouseleave = function(){ this.style.background=''; };
var btn = document.createElement('button');
btn.style.cssText = 'background:none;border:none;color:#94a3b8;cursor:pointer;font-size:18px;font-weight:700;padding:4px 8px;border-radius:6px;transition:all .2s';
btn.textContent = '•••';
btn.onmouseenter = function(){ this.style.background='#f0f4ff'; this.style.color='#4f7cff'; };
btn.onmouseleave = function(){ this.style.background=''; this.style.color='#94a3b8'; };
btn.onclick = (function(txnData){ return function(e){ e.stopPropagation(); openTxnDetail(txnData); }; })(t);
row.innerHTML =
'<div style="font-size:12px;color:#64748b;padding-right:8px">'+fmtDateShort(t.date)+'</div>'+
'<div>'+
'<div style="font-size:13px;color:#0f172a;line-height:1.6">'+t.desc+'</div>'+
(t.orderId ? '<div style="font-size:11px;color:#4f7cff;margin-top:2px;font-weight:700">'+t.orderId+'</div>' : '')+
'</div>'+
'<div style="font-size:14px;font-weight:800;color:'+amtColor+';text-align:right;font-family:Manrope,sans-serif">'+t.amount+'</div>'+
'<div style="font-size:13px;font-weight:700;color:#0f172a;text-align:right">$'+Number(t.bal).toFixed(2)+'</div>';
var btnWrap = document.createElement('div');
btnWrap.style.textAlign = 'center';
btnWrap.appendChild(btn);
row.appendChild(btnWrap);
fragment.appendChild(row);
});
el.innerHTML='';
el.appendChild(fragment);
}
function filterTxn(el, filter){
currentTxnFilter=filter;
document.querySelectorAll('.txn-pill').forEach(function(p){
p.style.border='1px solid var(--br)';
p.style.background='var(--wh)';
p.style.color='var(--t2)';
});
el.style.border='1px solid var(--ac)';
el.style.background='#f0f4ff';
el.style.color='var(--ac)';
renderTxnList(filter);
}
function toggleHowItWorks(){
var body=document.getElementById('howItWorksBody');
var arrow=document.getElementById('howArrow');
if(body.style.display==='none'){
body.style.display='block';
if(arrow) arrow.style.transform='rotate(180deg)';
} else {
body.style.display='none';
if(arrow) arrow.style.transform='rotate(0deg)';
}
}
/* Bilal 19Dec withdraw cycles: request 1-19 -> pay 20-25 (closed 20-25);
   request 26-30 -> pay 5-10 next month (closed 5-10). */
function withdrawWindowFor(now){
now=now||new Date();var day=now.getDate();
var mn=['January','February','March','April','May','June','July','August','September','October','November','December'];
var nm=mn[(now.getMonth()+1)%12];
if(day>=5&&day<=10)return{open:false,pay:'5th–10th '+mn[now.getMonth()],next:'11th '+mn[now.getMonth()],msg:'Withdrawals are being paid now (5th–10th), so a new withdrawal cannot be placed today. Please place your withdrawal on the 11th '+mn[now.getMonth()]+' — payment will be sent between the 20th–25th '+mn[now.getMonth()]+'.'};
if(day>=20&&day<=25)return{open:false,pay:'20th–25th '+mn[now.getMonth()],next:'26th '+mn[now.getMonth()],msg:'Withdrawals are being paid now (20th–25th), so a new withdrawal cannot be placed today. Please place your withdrawal on the 26th '+mn[now.getMonth()]+' — payment will be sent between the 5th–10th '+nm+'.'};
if(day===31)return{open:false,pay:'—',next:'1st '+nm,msg:'A new withdrawal cannot be placed today. Please place your withdrawal on the 1st '+nm+' — payment will be sent between the 20th–25th '+nm+'.'};
if(day>=26)return{open:true,pay:'5th–10th '+nm,msg:'Withdrawal open (26th–30th '+mn[now.getMonth()]+') → payment will be sent to your account between the 5th–10th '+nm+'.'};
return{open:true,pay:'20th–25th '+mn[now.getMonth()],msg:'Withdrawal open (1st–19th '+mn[now.getMonth()]+', closed 5th–10th) → payment will be sent to your account between the 20th–25th '+mn[now.getMonth()]+'.'};
}
function _wdAvailable(){
var bal=0;
if(Array.isArray(sampleOrders))sampleOrders.forEach(function(o){if(o.status==='completed')bal+=parseFloat(o.publisherPrice!=null&&o.publisherPrice!==''?o.publisherPrice:o.price)||0;});
bal-=(window._linkDeductedTotal||0);bal-=(window._wdHeldTotal||0);
bal+=(window._balanceCache&&parseFloat(window._balanceCache.bonus))||0;
return Math.round(bal*100)/100;
}
function _wdSavedAccounts(){
try{var st=JSON.parse(localStorage.getItem('uplyncio_settings')||'{}');
return{paypal:(st.settPaypal||st.paypal_email||'').trim(),binance:(st.settBinance||st.binance_id||st.settUsdt||'').trim()};}catch(e){return{paypal:'',binance:''}}
}
function wdPickMethod(m){var sel=document.getElementById('wdMethod');if(sel){sel.value=m;wdAccountChanged();}}
function wdMax(){var bal=_wdAvailable();var amt=document.getElementById('wdAmount');if(amt){amt.value=bal>0?bal.toFixed(2):'';wdCalc();}}
function wdAccountChanged(){
var m=document.getElementById('wdMethod').value;
var _p=document.getElementById('wdMPaypal'),_b=document.getElementById('wdMBinance');if(_p)_p.classList.toggle('on',m==='paypal');if(_b)_b.classList.toggle('on',m==='binance');var acc=_wdSavedAccounts();
var info=document.getElementById('wdAccountInfo');var addr=document.getElementById('wdAddress');
if(!m){if(info)info.textContent='';return;}
var saved=m==='paypal'?acc.paypal:acc.binance;
if(saved){if(addr)addr.value=saved;if(info)info.innerHTML='● Connected account: <b>'+saved.replace(/</g,'&lt;')+'</b> — payment will be sent here. You can change it below if needed.';}
if(addr)addr.placeholder=m==='paypal'?'your@paypal.com':'Binance USDT (TRC20) wallet address';
else{if(addr)addr.value='';if(info)info.textContent='No '+(m==='paypal'?'PayPal':'Binance')+' account saved yet — enter it below.';}
}
function wdCalc(){
var amt=parseFloat(document.getElementById('wdAmount').value)||0;
var box=document.getElementById('wdCalcBox');if(!box)return;
if(amt<=0){box.innerHTML='<div class="r"><span>Minimum withdrawal</span><b>$60.00</b></div><div class="r"><span>Publisher fee</span><b>10%</b></div>';return;}
box.innerHTML='<div class="r"><span>Withdrawal amount</span><b>$'+amt.toFixed(2)+'</b></div><div class="r"><span>Fee (10%)</span><b>-$'+(amt*0.1).toFixed(2)+'</b></div><div class="r net"><span>You will receive</span><b>$'+(amt*0.9).toFixed(2)+'</b></div>';
}
async function loadWithdrawalsDb(){
try{
var u=JSON.parse(localStorage.getItem('uplyncio_user')||'{}');var em=(u.email||'').toLowerCase();
var tok=localStorage.getItem('uplyncio_access_token')||'';
if(!em||!tok)return;
var r=await fetch('https://ridafwpazwqjhimecyyl.supabase.co/rest/v1/withdrawals?select=*&publisher_email=eq.'+encodeURIComponent(em)+'&order=created_at.desc&limit=200',
{headers:{apikey:'sb_publishable_WU1giuRq6nM-GbGhZZGJxg_dnWSwYS3',Authorization:'Bearer '+tok}});
if(!r.ok)return;
var rows=await r.json();if(!Array.isArray(rows))return;
window._withdrawals=rows;
window._wdHeldTotal=rows.filter(function(w){return /pend|paid|approved|process/i.test(w.status||'')}).reduce(function(t,w){return t+(Number(w.amount)||0)},0);
if(typeof renderBalancePage==='function')renderBalancePage();
if(typeof updateBalance==='function')updateBalance();
}catch(e){}
}
function checkWithdrawWindow(){
var w=withdrawWindowFor(new Date());
var infoEl=document.getElementById('withdrawWindowInfo');
var btnEl=document.getElementById('withdrawBtn');
var wdTextEl=document.getElementById('wdWindowText');
if(infoEl)infoEl.textContent=w.msg;
if(wdTextEl)wdTextEl.textContent=w.msg;
if(btnEl){btnEl.disabled=false;btnEl.style.opacity='1';btnEl.style.cursor='pointer';btnEl.textContent='Withdraw';}
return w;
}
function openWithdrawModal(){
var bal=_wdAvailable();
var wdAv=document.getElementById('wdAvailable');
if(wdAv)wdAv.textContent='$'+bal.toFixed(2);
var amt=document.getElementById('wdAmount');if(amt){amt.value=bal>0?bal.toFixed(2):'';amt.max=bal;}
var err=document.getElementById('wdError');if(err)err.style.display='none';
checkWithdrawWindow();wdCalc();wdAccountChanged();
loadWithdrawalsDb().then(function(){var b2=_wdAvailable();if(wdAv)wdAv.textContent='$'+b2.toFixed(2);if(amt&&(!amt.value||parseFloat(amt.value)>b2))amt.value=b2>0?b2.toFixed(2):'';wdCalc();});
document.getElementById('withdrawModal').style.display='flex';
document.body.style.overflow='hidden';
}
function closeWithdrawModal(){
document.getElementById('withdrawModal').style.display='none';
document.body.style.overflow='';
}
function openTxnDetail(t){
var isNeg = t.amount && t.amount.toString().startsWith('-');
var amtColor = isNeg ? '#ef4444' : '#16a34a';
var titleEl = document.getElementById('tdTitle');
var dateEl = document.getElementById('tdDate');
var amtEl = document.getElementById('tdAmount');
var descEl = document.getElementById('tdDesc');
var balEl = document.getElementById('tdBal');
if(titleEl) titleEl.textContent = t.type==='withdraw' ? 'Withdrawal Transaction' : t.type==='earning' ? 'Earning Received' : 'Transaction Detail';
if(dateEl) dateEl.textContent = fmtDate(t.date);
if(amtEl){ amtEl.textContent = t.amount; amtEl.style.color = amtColor; }
if(descEl) descEl.textContent = t.desc;
if(balEl) balEl.textContent = '$'+Number(t.bal).toFixed(2);
// Populate billing from settings
try{
var s = JSON.parse(localStorage.getItem('uplyncio_settings')||'{}');
var bd = JSON.parse(localStorage.getItem('uplyncio_billing')||'{}');
// Prefer billing details over settings for billing panel
if(bd['billName']) s['settName'] = bd['billName'];
if(bd['billEmail']) s['settEmail'] = bd['billEmail'];
if(bd['billPhone']) s['settPhone'] = bd['billPhone'];
if(bd['billState']) s['settState'] = bd['billState'];
if(bd['billCity']) s['settCity'] = bd['billCity'];
if(bd['billAddr']) s['settAddr'] = bd['billAddr'];
if(bd['billZip']) s['settZip'] = bd['billZip'];
if(bd['billCountry']) s['settCountry'] = bd['billCountry'];
if(bd['billApt']) s['settApt'] = bd['billApt'];
var g = function(id){ return s[id]||'—'; };
var set = function(elId, val){ var el=document.getElementById(elId); if(el) el.textContent=val||'—'; };
set('bdName', g('settName'));
set('bdEmail', g('settEmail'));
set('bdPhone', g('settPhone'));
set('bdState', g('settState'));
set('bdCity', g('settCity'));
set('bdAddr', g('settAddr'));
set('bdZip', g('settZip'));
set('bdCountry', g('settCountry'));
var aptEl = document.getElementById('bdApt');
if(aptEl) aptEl.textContent = s['settApt']||'not provided';
}catch(e){}
document.getElementById('txnDetailModal').style.display='flex';
document.body.style.overflow='hidden';
}
function closeTxnDetail(){
document.getElementById('txnDetailModal').style.display='none';
document.body.style.overflow='';
}
async function submitWithdraw(){
var err=document.getElementById('wdError');
function fail(m){if(err){err.textContent=m;err.style.display='block';}toast(m,'#ef4444');}
if(err)err.style.display='none';
var w=withdrawWindowFor(new Date());
if(!w.open){fail(w.msg);return;}
var method=document.getElementById('wdMethod').value;
var address=document.getElementById('wdAddress').value.trim();
var amt=Math.round((parseFloat(document.getElementById('wdAmount').value)||0)*100)/100;
var bal=_wdAvailable();
if(!method){fail('Please select your PayPal or Binance account.');return;}
if(!address){fail('Please enter your '+(method==='paypal'?'PayPal email':'Binance USDT (TRC20) address')+'.');return;}
if(method==='paypal'&&!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(address)){fail('Please enter a valid PayPal email address.');return;}
if(amt<60){fail('Minimum withdrawal is $60. Please enter $60 or more.');return;}
if(amt>bal){fail('You can withdraw up to your available balance of $'+bal.toFixed(2)+'.');return;}
var btn=document.getElementById('wdSubmitBtn');if(btn){btn.disabled=true;btn.textContent='Submitting…';}
var fee=Math.round(amt*0.1*100)/100,net=Math.round((amt-fee)*100)/100;
var u={},st={};try{u=JSON.parse(localStorage.getItem('uplyncio_user')||'{}');st=JSON.parse(localStorage.getItem('uplyncio_settings')||'{}');}catch(e){}
var em=(u.email||st.settEmail||'').toLowerCase();
var methodLabel=method==='paypal'?'PayPal':'Binance USDT (TRC20)';
var row={publisher_id:u.id||localStorage.getItem('uplyncio_currentUid')||em,publisher_email:em,amount:amt,method:methodLabel,account:address,account_details:address,status:'Pending'};
var saved=null,saveErr='';
try{
var tok=localStorage.getItem('uplyncio_access_token')||'';
var r=await fetch('https://ridafwpazwqjhimecyyl.supabase.co/rest/v1/withdrawals',
{method:'POST',headers:{apikey:'sb_publishable_WU1giuRq6nM-GbGhZZGJxg_dnWSwYS3',Authorization:'Bearer '+(tok||'sb_publishable_WU1giuRq6nM-GbGhZZGJxg_dnWSwYS3'),'Content-Type':'application/json',Prefer:'return=representation'},body:JSON.stringify(row)});
if(r.ok){var rows=await r.json();saved=rows&&rows[0];}
else{saveErr='HTTP '+r.status;
var r2=await fetch('https://ridafwpazwqjhimecyyl.supabase.co/rest/v1/withdrawals',
{method:'POST',headers:{apikey:'sb_publishable_WU1giuRq6nM-GbGhZZGJxg_dnWSwYS3',Authorization:'Bearer '+(tok||'sb_publishable_WU1giuRq6nM-GbGhZZGJxg_dnWSwYS3'),'Content-Type':'application/json',Prefer:'return=representation'},body:JSON.stringify({publisher_email:em,amount:amt,method:methodLabel,account:address,status:'Pending'})});
if(r2.ok){var rows2=await r2.json();saved=rows2&&rows2[0];saveErr='';}else saveErr='HTTP '+r2.status;
}
}catch(e){saveErr=e.message||'network';}
if(btn){btn.disabled=false;btn.textContent='Submit Withdrawal';}
if(!saved){fail('Your withdrawal could not be saved ('+saveErr+'). Please try again — if it continues, contact info@uplyncio.com.');return;}
window._withdrawals=[saved].concat(window._withdrawals||[]);
window._wdHeldTotal=(window._wdHeldTotal||0)+amt;
var inv='WD-'+String(saved.id||Date.now()).slice(0,8).toUpperCase();
try{if(window.UplyncioEmail&&em){var wd={name:u.name||'Publisher',publisher_email:em,invoice_id:inv,date:new Date().toLocaleString('en-GB'),amount:'$'+amt.toFixed(2),fee:'$'+fee.toFixed(2),net_amount:'$'+net.toFixed(2),method:methodLabel,destination:address};
UplyncioEmail.queue('withdraw_requested',em,wd);
UplyncioEmail.queue('admin_withdraw_request',UplyncioEmail.adminEmail,wd);}}catch(e){}
closeWithdrawModal();
var suc=document.getElementById('wdSuccess');
if(suc){suc.innerHTML='✅ <b>Your withdrawal has been submitted successfully.</b> Please check your email — we have sent the details there. Amount $'+amt.toFixed(2)+' via '+methodLabel+', you will receive $'+net.toFixed(2)+' after the 10% fee. Payment will be sent between the '+w.pay+'.';suc.style.display='block';}
toast('✅ Withdrawal submitted successfully! Please check your email.','#16a34a');
renderBalancePage();updateBalance();
}
// ── ACCOUNT SETTINGS ──
var twoFaOn = true;
var settingsData = {};
function showSettings(){
var tk=document.getElementById('verifiedTicker'); if(tk) tk.style.display='none';
var _prev=loadState();saveState("settings",(_prev&&_prev.page==="settings"&&_prev.extra)?_prev.extra:{});
setTimeout(load2FAState, 100);
setTimeout(updatePubVerifStatusCard, 50);
hideAllPages();
var sp=document.getElementById('settingsPage');
if(sp) sp.style.display='block';
document.querySelectorAll('.si').forEach(function(s){s.classList.remove('on');});
// Load saved settings
try{
var saved = localStorage.getItem('uplyncio_settings');
if(saved){
settingsData = JSON.parse(saved);
var fields = ['settName','settPhone','settCountry','settPaypal','settUsdt','settEmail'];
fields.forEach(function(id){
var el = document.getElementById(id);
if(el && settingsData[id]) el.value = settingsData[id];
});
}
}catch(e){}
checkVerification();
loadNotifSettings();
// Load billing details
try{
var billSaved = localStorage.getItem('uplyncio_billing');
if(billSaved){
var bd = JSON.parse(billSaved);
['billName','billPhone','billEmail','billCountry','billState','billCity','billAddr','billZip','billApt'].forEach(function(id){
var el=document.getElementById(id); if(el&&bd[id]) el.value=bd[id];
});
}
}catch(e){}
// Sync profile header
if(settingsData['settName']||settingsData['settEmail']){
var nameVal = settingsData['settName']||'Publisher';
var emailVal = settingsData['settEmail']||'Not set';
var pn=document.getElementById('profileName');
var pe=document.getElementById('profileEmail');
var av=document.getElementById('profileAvatar');
if(pn) pn.textContent=nameVal;
if(pe) pe.textContent=emailVal;
if(av){
var parts=nameVal.trim().split(' ');
var initials=parts.length>=2?parts[0][0]+parts[parts.length-1][0]:nameVal.slice(0,2);
av.textContent=initials.toUpperCase();
}
var evb=document.getElementById('emailVerifiedBadge');
if(evb) evb.style.display=emailVal&&emailVal!=='Not set'?'inline':'none';
}
}
function switchSettTab(el, tab){
document.documentElement.removeAttribute('data-upl-sett-tab');document.documentElement.classList.add('upl-sett-ready');
saveState("settings",{settTab:tab});
// Update tab styles
document.querySelectorAll('#settingsPage .stab').forEach(function(t){
t.style.color='var(--mu)';
t.style.borderBottomColor='transparent';
});
el.style.color='var(--ac)';
el.style.borderBottomColor='var(--ac)';
// Hide all tab contents
['account','contact','billing','notif','activity'].forEach(function(t){
var el2=document.getElementById('stab-'+t+'-content');
if(el2) el2.style.display='none';
});
// Show selected
var active = document.getElementById('stab-'+tab+'-content');
if(active) active.style.display='block';
// Update activity stats if needed
if(tab==='activity') updateActivityStats();
}
function updateActivityStats(){
if(!Array.isArray(sampleOrders)) return;
var total = sampleOrders.length;
var done = sampleOrders.filter(function(o){return o.status==='completed';}).length;
var rate = total>0 ? Math.round((done/total)*100) : 0;
var t=document.getElementById('actTotalOrders');
var d=document.getElementById('actCompleted');
var r=document.getElementById('actCompRate');
if(t) t.textContent=total;
if(d) d.textContent=done;
if(r) r.textContent=total>0?rate+'%':'N/A';
}
function toggleBillingType(type){
var row = document.getElementById('companyNameRow');
if(row) row.style.display = type==='company'?'block':'none';
}
function saveBillingDetails(){
var guarantee = document.getElementById('billGuarantee');
if(!guarantee||!guarantee.checked){
toast('⚠️ Please check the guarantee checkbox to save billing details.','#d97706');
return;
}
var fields = ['billName','billPhone','billEmail','billCountry','billState','billCity','billAddr','billZip','billApt','billCompanyName'];
var data = {};
fields.forEach(function(id){
var el=document.getElementById(id);
if(el) data[id]=el.value;
});
try{ localStorage.setItem('uplyncio_billing', JSON.stringify(data)); }catch(e){}
toast('✅ Billing details saved!','#16a34a');
}
function previewNotification(){
var wa = (document.getElementById('notifWhatsapp')||{value:''}).value.trim();
var em = (document.getElementById('notifEmail')||{value:''}).value.trim();
// WA preview already static — just show number
}
function saveNotifSettings(){
var wa = (document.getElementById('notifWhatsapp')||{value:''}).value.trim();
var em = (document.getElementById('notifEmail')||{value:''}).value.trim();
if(!wa && !em){ toast('⚠️ Please add at least one notification channel (WhatsApp or Email).','#d97706'); return; }
try{
var ns = {whatsapp: wa, email: em};
localStorage.setItem('uplyncio_notif', JSON.stringify(ns));
}catch(e){}
try{
var userData = JSON.parse(localStorage.getItem('uplyncio_user')||'{}');
if(userData.email){
fetch('/api/auth', {
method:'POST', headers:{'Content-Type':'application/json'},
body: JSON.stringify({ action:'update_whatsapp', email: userData.email, whatsapp: wa })
}).catch(function(){});
}
}catch(e){}
toast('✅ Notification settings saved! You will receive alerts on new orders.','#16a34a');
}
// Load notification settings when settings page opens
function loadNotifSettings(){
try{
var ns = JSON.parse(localStorage.getItem('uplyncio_notif')||'{}');
var waEl = document.getElementById('notifWhatsapp');
var emEl = document.getElementById('notifEmail');
if(waEl && ns.whatsapp) waEl.value = ns.whatsapp;
if(emEl && ns.email) emEl.value = ns.email;
}catch(e){}
}
// Simulate sending notification when order accepted
// ── NOTIFICATION SYSTEM ──
var notifTypes = {
new_order: {
wa: function(name, o){ return 'Hi *'+name+'*! 👋\n\nYou have received a *new order* on Uplyncio.\n\n📋 *Order ID:* '+o.taskId+'\n🌐 *Site:* '+o.siteUrl+'\n💰 *Amount:* $'+o.price+'\n📝 *Type:* '+o.type+'\n\nPlease log in to review and accept the order within *3 business days*.\n\n🔗 uplyncio.com/publisher'; },
email_subj: 'New Order Received — #',
email_body: function(name, o){ return 'Hello <strong>'+name+'</strong>,<br><br>Great news! You have received a <strong>new order</strong> on Uplyncio. Please review and accept within <strong>3 business days</strong>.<br><br>📋 Order ID: <strong>'+o.taskId+'</strong><br>🌐 Site: <strong>'+o.siteUrl+'</strong><br>💰 Amount: <strong>$'+o.price+'</strong><br>📝 Type: <strong>'+o.type+'</strong><br><br><a href="https://uplyncio.com/publisher" style="background:#4f7cff;color:#fff;padding:10px 20px;border-radius:8px;text-decoration:none;font-weight:700">View Order →</a>'; },
icon: '📦', color: '#4f7cff', label: 'New Order'
},
order_completed: {
wa: function(name, o){ return 'Hi *'+name+'*! ✅\n\nYour order has been *completed and approved* by the client!\n\n📋 *Order ID:* '+o.taskId+'\n🌐 *Site:* '+o.siteUrl+'\n💰 *Payment:* $'+o.price+' added to your balance\n\nThank you for your great work! 🎉\n\n🔗 uplyncio.com/publisher'; },
email_subj: 'Order Completed & Payment Released — #',
email_body: function(name, o){ return 'Hello <strong>'+name+'</strong>,<br><br>🎉 Your order has been <strong>completed and approved</strong> by the client!<br><br>📋 Order ID: <strong>'+o.taskId+'</strong><br>🌐 Site: <strong>'+o.siteUrl+'</strong><br>💰 <strong>$'+o.price+'</strong> has been added to your main balance<br><br>Keep up the great work! You can request a withdrawal from your Balance page.<br><br><a href="https://uplyncio.com/publisher" style="background:#16a34a;color:#fff;padding:10px 20px;border-radius:8px;text-decoration:none;font-weight:700">View Balance →</a>'; },
icon: '✅', color: '#16a34a', label: 'Order Completed'
},
improvement: {
wa: function(name, o, note){ return 'Hi *'+name+'*! 📝\n\nThe client has requested an *improvement* on your order.\n\n📋 *Order ID:* '+o.taskId+'\n🌐 *Site:* '+o.siteUrl+'\n\n📌 *Client note:* '+(note||'Please check the order for details')+'\n\nPlease log in to review and resubmit.\n\n🔗 uplyncio.com/publisher'; },
email_subj: 'Improvement Requested — #',
email_body: function(name, o, note){ return 'Hello <strong>'+name+'</strong>,<br><br>The client has requested an <strong>improvement</strong> on your submitted order.<br><br>📋 Order ID: <strong>'+o.taskId+'</strong><br>🌐 Site: <strong>'+o.siteUrl+'</strong><br><br>📌 <strong>Client note:</strong><br><div style="background:#fef3c7;border-left:3px solid #f59e0b;padding:10px 14px;border-radius:4px;margin:10px 0">'+(note||'Please check the order for details')+'</div><br><a href="https://uplyncio.com/publisher" style="background:#f59e0b;color:#fff;padding:10px 20px;border-radius:8px;text-decoration:none;font-weight:700">Review & Resubmit →</a>'; },
icon: '📝', color: '#d97706', label: 'Improvement Requested'
},
new_message: {
wa: function(name, o, msg){ return 'Hi *'+name+'*! 💬\n\nYou have a *new message* from a client on Uplyncio.\n\n📋 *Order:* '+o.taskId+'\n🌐 *Site:* '+o.siteUrl+'\n\n💬 *Message:* '+(msg||'Check your inbox for the message')+'\n\nReply in your Uplyncio inbox.\n\n🔗 uplyncio.com/publisher'; },
email_subj: 'New Message from Client — #',
email_body: function(name, o, msg){ return 'Hello <strong>'+name+'</strong>,<br><br>You have received a <strong>new message</strong> from a client on Uplyncio.<br><br>📋 Order: <strong>'+o.taskId+'</strong><br>🌐 Site: <strong>'+o.siteUrl+'</strong><br><br>💬 <strong>Message:</strong><br><div style="background:#f0f4ff;border-left:3px solid #4f7cff;padding:10px 14px;border-radius:4px;margin:10px 0">'+(msg||'Check your inbox')+'</div><br><a href="https://uplyncio.com/publisher" style="background:#4f7cff;color:#fff;padding:10px 20px;border-radius:8px;text-decoration:none;font-weight:700">Reply in Inbox →</a>'; },
icon: '💬', color: '#4f7cff', label: 'New Message'
}
};
function sendNotification(type, order, extra){
try{
var ns = JSON.parse(localStorage.getItem('uplyncio_notif')||'{}');
var sett = JSON.parse(localStorage.getItem('uplyncio_settings')||'{}');
var name = sett['settName']||'Publisher';
var conf = notifTypes[type];
if(!conf || (!ns.whatsapp && !ns.email)) return;
var waText = conf.wa(name, order, extra);
var emailBody = conf.email_body(name, order, extra);
// Show preview popup bottom-left
var popup = document.createElement('div');
popup.setAttribute('style','position:fixed;bottom:24px;left:24px;background:#fff;border:1px solid #e2e8f0;border-radius:14px;overflow:hidden;max-width:340px;z-index:99999;box-shadow:0 12px 40px rgba(0,0,0,.18);animation:slideIn .3s ease');
var closeBtn = '<button onclick="this.parentElement.remove()" style="position:absolute;top:8px;right:10px;background:none;border:none;cursor:pointer;font-size:14px;color:#94a3b8;font-weight:700">✕</button>';
// WA preview
var waHtml = '';
if(ns.whatsapp){
waHtml = '<div style="padding:12px 14px;border-bottom:1px solid #f1f5f9">'+
'<div style="display:flex;align-items:center;gap:8px;margin-bottom:8px">'+
'<div style="width:28px;height:28px;border-radius:50%;background:#25D366;display:flex;align-items:center;justify-content:center;flex-shrink:0">'+
'<svg width="14" height="14" viewBox="0 0 24 24" fill="white"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413z"/></svg>'+
'</div>'+
'<div>'+
'<div style="font-size:12px;font-weight:800;color:#0f172a">Uplyncio</div>'+
'<div style="font-size:10px;color:#94a3b8">WhatsApp Business · +'+ns.whatsapp+'</div>'+
'</div>'+
'</div>'+
'<div style="background:#e7ffd1;border-radius:0 10px 10px 10px;padding:10px 12px;font-size:12px;color:#0f172a;line-height:1.65;white-space:pre-wrap">'+waText.replace(/\*/g,'')+'</div>'+
'<div style="font-size:10px;color:#94a3b8;text-align:right;margin-top:4px">info@uplyncio.com</div>'+
'</div>';
}
// Email preview
var emailHtml = '';
if(ns.email){
emailHtml = '<div style="padding:12px 14px">'+
'<div style="display:flex;align-items:center;gap:8px;margin-bottom:8px">'+
'<div style="width:28px;height:28px;border-radius:50%;background:'+conf.color+';display:flex;align-items:center;justify-content:center;font-size:14px;flex-shrink:0">'+conf.icon+'</div>'+
'<div>'+
'<div style="font-size:12px;font-weight:800;color:#0f172a">Email: '+conf.email_subj+order.taskId+'</div>'+
'<div style="font-size:10px;color:#94a3b8">From: Uplyncio &lt;info@uplyncio.com&gt; → '+ns.email+'</div>'+
'</div>'+
'</div>'+
'<div style="background:#f8faff;border:1px solid #e2e8f0;border-radius:8px;padding:10px 12px;font-size:11.5px;color:#475569;line-height:1.6">'+emailBody+'</div>'+
'</div>';
}
popup.innerHTML =
'<div style="background:'+conf.color+';padding:10px 14px;display:flex;align-items:center;gap:8px">'+
'<span style="font-size:16px">'+conf.icon+'</span>'+
'<div>'+
'<div style="font-size:13px;font-weight:800;color:#fff">'+conf.label+'</div>'+
'<div style="font-size:10px;color:rgba(255,255,255,.75)">Notification sent via Uplyncio</div>'+
'</div>'+
'</div>'+
closeBtn+
waHtml+
emailHtml;
document.body.appendChild(popup);
setTimeout(function(){ if(popup.parentElement) popup.remove(); }, 10000);
}catch(e){ console.error('Notification error:',e); }
}
// Keep old function name for backward compat
function sendOrderNotification(order){
sendNotification('new_order', order);
}
function toggleNotif(toggle){
var thumb = toggle.querySelector('div');
var isOn = toggle.style.background==='rgb(34, 197, 94)'||toggle.style.background==='#22c55e';
if(isOn){
toggle.style.background='#94a3b8';
if(thumb) thumb.style.left='3px';
} else {
toggle.style.background='#22c55e';
if(thumb) thumb.style.left='21px';
}
}
function checkVerification(){
var required = ['settName','settPhone','settCountry'];
var paypal = document.getElementById('settPaypal');
var usdt = document.getElementById('settUsdt');
var hasPayment = (paypal && paypal.value.trim()) || (usdt && usdt.value.trim());
var allFilled = required.every(function(id){
var el = document.getElementById(id);
return el && el.value.trim();
}) && hasPayment;
var vBadge = document.getElementById('verifiedBadge');
var uBadge = document.getElementById('unverifiedBadge');
if(allFilled){
if(vBadge) vBadge.style.display='flex';
if(uBadge) uBadge.style.display='none';
} else {
if(vBadge) vBadge.style.display='none';
if(uBadge) uBadge.style.display='flex';
}
}
function saveSettings(){
var fields = ['settName','settPhone','settCountry','settPaypal','settUsdt','settEmail'];
fields.forEach(function(id){
var el = document.getElementById(id);
if(el) settingsData[id] = el.value;
});
try{ localStorage.setItem('uplyncio_settings', JSON.stringify(settingsData)); }catch(e){}
// Update txn billing details with new info
var nameEl = document.getElementById('settName');
var emailEl = document.getElementById('settEmail');
var phoneEl = document.getElementById('settPhone');
var cntryEl = document.getElementById('settCountry');
// Update billing panel elements if they exist
var names = document.querySelectorAll('#txnDetailModal [data-field]');
names.forEach(function(el){
var f = el.getAttribute('data-field');
var val = settingsData['sett'+f.charAt(0).toUpperCase()+f.slice(1)];
if(val) el.textContent = val;
});
checkVerification();
// Update profile dropdown + avatar
var nameVal = settingsData['settName']||'Publisher';
var emailVal = settingsData['settEmail']||'Not set';
var pn = document.getElementById('profileName');
var pe = document.getElementById('profileEmail');
var av = document.getElementById('profileAvatar');
if(pn) pn.textContent = nameVal;
if(pe) pe.textContent = emailVal;
if(av){
var parts = nameVal.trim().split(' ');
var initials = parts.length>=2 ? parts[0][0]+parts[parts.length-1][0] : nameVal.slice(0,2);
av.textContent = initials.toUpperCase();
}
// Show verified badge on email if filled
var evb = document.getElementById('emailVerifiedBadge');
if(evb) evb.style.display = emailVal&&emailVal!=='Not set' ? 'inline' : 'none';
var status = document.getElementById('settSaveStatus');
if(status){
status.style.display='block';
setTimeout(function(){ status.style.display='none'; }, 3000);
}
toast('✅ Settings saved successfully!','#16a34a');
}
function editField(id){
var el = document.getElementById(id);
if(!el) return;
el.focus();
el.select();
el.style.borderColor = 'var(--ac)';
}
// Two-Factor Authentication: ONE system only — /two-factor-v4.js
// (real Supabase TOTP). The old localStorage system that painted
// Off from ud.twoFaEnabled was removed 18 Dec 2026: it disagreed
// with the real factor on mobile. These stubs only delegate.
function toggleTwoFa(){ if(window.Uplyncio2FA) window.Uplyncio2FA.refreshStatus().then(function(){ if(window.__upl2faToggle) window.__upl2faToggle(); }); }
function open2FASetup(){ toggleTwoFa(); }
function load2FAState(){ if(window.Uplyncio2FA) window.Uplyncio2FA.refreshStatus(); }
function close2FAModal(){ var m=document.getElementById('twoFaModal'); if(m) m.style.display='none'; document.body.style.overflow=''; }
function copy2FASecret(){}
function show2FAStep(){}
function verify2FACode(){}
function linkGoogle(){
openOAuthModal('google');
}
function linkFacebook(){
openOAuthModal('facebook');
}
function openOAuthModal(provider){
var modal = document.getElementById('oauthModal');
var title = document.getElementById('oauthTitle');
var icon = document.getElementById('oauthIcon');
var btn = document.getElementById('oauthContinueBtn');
var desc = document.getElementById('oauthDesc');
var perms = document.getElementById('oauthPerms');
if(provider==='google'){
title.textContent = 'Sign in with Google';
icon.innerHTML = '<svg width="32" height="32" viewBox="0 0 48 48"><path fill="#EA4335" d="M24 9.5c3.54 0 6.71 1.22 9.21 3.6l6.85-6.85C35.9 2.38 30.47 0 24 0 14.62 0 6.51 5.38 2.56 13.22l7.98 6.19C12.43 13.02 17.74 9.5 24 9.5z"/><path fill="#4285F4" d="M46.98 24.55c0-1.57-.15-3.09-.38-4.55H24v9.02h12.94c-.58 2.96-2.26 5.48-4.78 7.18l7.73 6c4.51-4.18 7.09-10.36 7.09-17.65z"/><path fill="#FBBC05" d="M10.53 28.59c-.48-1.45-.76-2.99-.76-4.59s.27-3.14.76-4.59l-7.98-6.19C.92 16.46 0 20.12 0 24c0 3.88.92 7.54 2.56 10.78l7.97-6.19z"/><path fill="#34A853" d="M24 48c6.48 0 11.93-2.13 15.89-5.81l-7.73-6c-2.15 1.45-4.92 2.3-8.16 2.3-6.26 0-11.57-3.52-13.47-8.91l-7.98 6.19C6.51 42.62 14.62 48 24 48z"/><path fill="none" d="M0 0h48v48H0z"/></svg>';
desc.textContent = 'Connect your Google account to Uplyncio Publisher Portal';
perms.innerHTML =
'<div style="font-size:12px;color:#475569;margin-bottom:8px;font-weight:600">Uplyncio will receive:</div>'+
'<div style="display:flex;flex-direction:column;gap:6px">'+
'<div style="display:flex;align-items:center;gap:8px;font-size:13px;color:#334155"><span style="color:#16a34a">✓</span> Your name and profile photo</div>'+
'<div style="display:flex;align-items:center;gap:8px;font-size:13px;color:#334155"><span style="color:#16a34a">✓</span> Your email address</div>'+
'<div style="display:flex;align-items:center;gap:8px;font-size:13px;color:#334155"><span style="color:#16a34a">✓</span> Basic account info</div>'+
'</div>';
btn.style.background = '#4285F4';
btn.innerHTML = '<svg width="18" height="18" viewBox="0 0 48 48" style="flex-shrink:0"><path fill="#fff" d="M24 9.5c3.54 0 6.71 1.22 9.21 3.6l6.85-6.85C35.9 2.38 30.47 0 24 0 14.62 0 6.51 5.38 2.56 13.22l7.98 6.19C12.43 13.02 17.74 9.5 24 9.5z"/><path fill="#fff" d="M46.98 24.55c0-1.57-.15-3.09-.38-4.55H24v9.02h12.94c-.58 2.96-2.26 5.48-4.78 7.18l7.73 6c4.51-4.18 7.09-10.36 7.09-17.65z"/><path fill="#fff" d="M10.53 28.59c-.48-1.45-.76-2.99-.76-4.59s.27-3.14.76-4.59l-7.98-6.19C.92 16.46 0 20.12 0 24c0 3.88.92 7.54 2.56 10.78l7.97-6.19z"/><path fill="#fff" d="M24 48c6.48 0 11.93-2.13 15.89-5.81l-7.73-6c-2.15 1.45-4.92 2.3-8.16 2.3-6.26 0-11.57-3.52-13.47-8.91l-7.98 6.19C6.51 42.62 14.62 48 24 48z"/></svg> Continue with Google';
btn.onclick = function(){ connectOAuth('google'); };
} else {
title.textContent = 'Connect with Facebook';
icon.innerHTML = '<svg width="32" height="32" viewBox="0 0 48 48"><path fill="#1877F2" d="M48 24C48 10.745 37.255 0 24 0S0 10.745 0 24c0 11.979 8.776 21.908 20.25 23.708V30.937h-6.094V24H20.25v-5.27c0-6.01 3.579-9.328 9.053-9.328 2.622 0 5.367.469 5.367.469v5.902h-3.023c-2.979 0-3.906 1.85-3.906 3.75V24h6.656l-1.063 6.938H27.75V47.708C39.224 45.908 48 35.979 48 24z"/><path fill="#fff" d="M33.334 30.938L34.397 24H27.75v-4.477c0-1.9.928-3.75 3.906-3.75h3.023V9.871s-2.745-.469-5.367-.469c-5.474 0-9.053 3.318-9.053 9.328V24h-6.094v6.938H20.25V47.708a24.21 24.21 0 003.75.292 24.21 24.21 0 003.75-.292V30.937h5.584z"/></svg>';
desc.textContent = 'Connect your Facebook account to Uplyncio Publisher Portal';
perms.innerHTML =
'<div style="font-size:12px;color:#475569;margin-bottom:8px;font-weight:600">Uplyncio will receive:</div>'+
'<div style="display:flex;flex-direction:column;gap:6px">'+
'<div style="display:flex;align-items:center;gap:8px;font-size:13px;color:#334155"><span style="color:#16a34a">✓</span> Your name and profile photo</div>'+
'<div style="display:flex;align-items:center;gap:8px;font-size:13px;color:#334155"><span style="color:#16a34a">✓</span> Your email address</div>'+
'<div style="display:flex;align-items:center;gap:8px;font-size:13px;color:#334155"><span style="color:#16a34a">✓</span> Public profile info</div>'+
'</div>';
btn.style.background = '#1877F2';
btn.innerHTML = '<svg width="18" height="18" viewBox="0 0 48 48" style="flex-shrink:0"><path fill="#fff" d="M48 24C48 10.745 37.255 0 24 0S0 10.745 0 24c0 11.979 8.776 21.908 20.25 23.708V30.937h-6.094V24H20.25v-5.27c0-6.01 3.579-9.328 9.053-9.328 2.622 0 5.367.469 5.367.469v5.902h-3.023c-2.979 0-3.906 1.85-3.906 3.75V24h6.656l-1.063 6.938H27.75V47.708C39.224 45.908 48 35.979 48 24z"/></svg> Continue with Facebook';
btn.onclick = function(){ connectOAuth('facebook'); };
}
modal.style.display='flex';
document.body.style.overflow='hidden';
}
function closeOAuthModal(){
document.getElementById('oauthModal').style.display='none';
document.body.style.overflow='';
}
function connectOAuth(provider){
var btn = document.getElementById('oauthContinueBtn');
btn.innerHTML = '⏳ Opening...';
btn.style.opacity = '.8';
btn.disabled = true;
var w = 500, h = 600;
var left = (screen.width/2)-(w/2);
var top = (screen.height/2)-(h/2);
var features = 'width='+w+',height='+h+',top='+top+',left='+left+',toolbar=no,menubar=no,scrollbars=yes,resizable=yes';
var popup;
if(provider==='google'){
// Real Google OAuth URL — replace CLIENT_ID with your Google App Client ID
var CLIENT_ID = 'YOUR_GOOGLE_CLIENT_ID';
var REDIRECT = encodeURIComponent(window.location.href.split('?')[0]);
var scope = encodeURIComponent('openid email profile');
var googleUrl = 'https://accounts.google.com/o/oauth2/v2/auth'
+'?client_id='+CLIENT_ID
+'&redirect_uri='+REDIRECT
+'&response_type=token'
+'&scope='+scope
+'&prompt=select_account';
popup = window.open(googleUrl, 'GoogleLogin', features);
} else {
// Real Facebook OAuth URL — replace APP_ID with your Facebook App ID
var APP_ID = 'YOUR_FACEBOOK_APP_ID';
var REDIRECT2 = encodeURIComponent(window.location.href.split('?')[0]);
var fbUrl = 'https://www.facebook.com/v18.0/dialog/oauth'
+'?client_id='+APP_ID
+'&redirect_uri='+REDIRECT2
+'&scope=email,public_profile'
+'&response_type=token';
popup = window.open(fbUrl, 'FacebookLogin', features);
}
// Poll popup for result
var timer = setInterval(function(){
try{
if(!popup || popup.closed){
clearInterval(timer);
btn.disabled = false;
btn.style.opacity = '1';
if(provider==='google'){
btn.innerHTML = '<svg width="18" height="18" viewBox="0 0 48 48" style="flex-shrink:0"><path fill="#fff" d="M24 9.5c3.54 0 6.71 1.22 9.21 3.6l6.85-6.85C35.9 2.38 30.47 0 24 0 14.62 0 6.51 5.38 2.56 13.22l7.98 6.19C12.43 13.02 17.74 9.5 24 9.5z"/><path fill="#fff" d="M46.98 24.55c0-1.57-.15-3.09-.38-4.55H24v9.02h12.94c-.58 2.96-2.26 5.48-4.78 7.18l7.73 6c4.51-4.18 7.09-10.36 7.09-17.65z"/><path fill="#fff" d="M10.53 28.59c-.48-1.45-.76-2.99-.76-4.59s.27-3.14.76-4.59l-7.98-6.19C.92 16.46 0 20.12 0 24c0 3.88.92 7.54 2.56 10.78l7.97-6.19z"/><path fill="#fff" d="M24 48c6.48 0 11.93-2.13 15.89-5.81l-7.73-6c-2.15 1.45-4.92 2.3-8.16 2.3-6.26 0-11.57-3.52-13.47-8.91l-7.98 6.19C6.51 42.62 14.62 48 24 48z"/></svg> Continue with Google';
} else {
btn.innerHTML = '<svg width="18" height="18" viewBox="0 0 48 48" style="flex-shrink:0"><path fill="#fff" d="M48 24C48 10.745 37.255 0 24 0S0 10.745 0 24c0 11.979 8.776 21.908 20.25 23.708V30.937h-6.094V24H20.25v-5.27c0-6.01 3.579-9.328 9.053-9.328 2.622 0 5.367.469 5.367.469v5.902h-3.023c-2.979 0-3.906 1.85-3.906 3.75V24h6.656l-1.063 6.938H27.75V47.708C39.224 45.908 48 35.979 48 24z"/></svg> Continue with Facebook';
}
return;
}
// Check URL for token/code
var url = popup.location.href;
if(url && (url.includes('access_token') || url.includes('code='))){
clearInterval(timer);
popup.close();
closeOAuthModal();
onOAuthSuccess(provider);
}
// Check for cancellation/error
if(url && url.includes('error=')){
clearInterval(timer);
popup.close();
btn.disabled=false; btn.style.opacity='1';
toast('Connection cancelled.','#64748b');
}
}catch(e){
// Cross-origin — popup is on OAuth page, keep polling
}
}, 500);
}
function onOAuthSuccess(provider){
if(provider==='google'){
var gBtn = document.getElementById('googleBtn');
if(gBtn) gBtn.outerHTML = '<div id="googleBtn" onclick="unlinkGoogle()" style="white-space:nowrap;flex:0 0 auto;display:flex;align-items:center;gap:8px;background:#f0fdf4;border:1px solid #86efac;border-radius:8px;padding:8px 16px;font-size:13px;font-weight:700;color:#15803d;cursor:pointer">Connected ✓</div>';
} else {
var fBtn = document.getElementById('fbBtn');
if(fBtn){ fBtn.textContent='Connected ✓'; fBtn.style.background='#e7f3ff'; fBtn.style.color='#1877F2'; fBtn.style.border='1px solid #bfdbfe'; fBtn.disabled=false; fBtn.style.opacity='1'; fBtn.onclick=function(){unlinkFacebook();}; }
}
toast('✅ '+(provider==='google'?'Google':'Facebook')+' account connected!','#16a34a');
}
function unlinkGoogle(){
if(!confirm('Unlink Google account?')) return;
var gBtn = document.getElementById('googleBtn');
if(gBtn) gBtn.outerHTML = '<button id="googleBtn" onclick="linkGoogle()" style="background:#0f172a;color:#fff;border:none;border-radius:8px;padding:8px 18px;font-size:13px;font-weight:700;cursor:pointer;font-family:inherit;white-space:nowrap;flex:0 0 auto;">Link Account</button>';
toast('Google account unlinked.','#64748b');
}
function unlinkFacebook(){
if(!confirm('Unlink Facebook account?')) return;
var fBtn = document.getElementById('fbBtn');
if(fBtn){ fBtn.textContent='Link Account'; fBtn.style.background='#0f172a'; fBtn.style.color='#fff'; fBtn.style.border='none'; fBtn.onclick=function(){linkFacebook();}; }
toast('Facebook account unlinked.','#64748b');
}
// ── RATING & REVIEWS — LIVE PERFORMANCE ──
var publisherReviews = [];
var removedLinks = 0; // tracks how many links were removed
function showRating(){
var tk=document.getElementById('verifiedTicker'); if(tk) tk.style.display='none';
saveState("rating");
hideAllPages();
var rp=document.getElementById('ratingPage');
if(rp) rp.style.display='block';
document.querySelectorAll('.si').forEach(function(s){s.classList.remove('on');});
renderRatingPage();
if(window.loadPublisherOrdersFromDb) loadPublisherOrdersFromDb().then(function(){
var rp2=document.getElementById('ratingPage');
if(rp2&&rp2.style.display!=='none') renderRatingPage();
});
}
function renderRatingPage(){
// Publisher name
try{
var s=JSON.parse(localStorage.getItem('uplyncio_settings')||'{}');
var ne=document.getElementById('ratingName');
if(ne&&s['settName']) ne.textContent=s['settName'];
}catch(e){}
if(!Array.isArray(sampleOrders)) sampleOrders=[];
/* upl-pub-score-real-20261219: score sirf real orders/reviews se.
   Naya user (0 order, 0 review) = N/A, fake 100% / 5.0 nahi.
   Completion = completed / (completed+rejected): 10 mein 9 complete
   1 reject = 90%. Client stars jitne diye, average utna; review
   count auto. Overall available hisso ka weighted average hai. */
try{ var _sv=localStorage.getItem('uplyncio_reviews'); if(_sv) publisherReviews=JSON.parse(_sv)||[]; }catch(e){}
publisherReviews=(Array.isArray(publisherReviews)?publisherReviews:[]).filter(function(r){
  var st=Number(r&&(r.stars!=null?r.stars:r.rating));
  return st>=1&&st<=5;
});
var realOrders=sampleOrders.filter(function(o){return o&&!o.isLinkPenalty;});
var completed = realOrders.filter(function(o){return o.status==='completed';}).length;
var rejected = realOrders.filter(function(o){return o.status==='rejected';}).length;
var decided = completed+rejected;
var compRate = decided>0 ? Math.min(100,Math.max(0,(completed/decided)*100)) : null;
var removedCount = Math.max(removedLinks||0, realOrders.filter(function(o){return o.linkRemoved;}).length);
var lifeRate = completed>0 ? Math.max(0,100-(removedCount/completed)*100) : null;
var avgRating = null;
if(publisherReviews.length>0){
var sum=publisherReviews.reduce(function(a,r){return a+Number(r.stars!=null?r.stars:r.rating);},0);
avgRating = sum/publisherReviews.length;
}
var _parts=[];
if(compRate!=null) _parts.push([(compRate/100)*2.0,2.0]);
if(lifeRate!=null) _parts.push([(lifeRate/100)*1.5,1.5]);
if(avgRating!=null) _parts.push([(avgRating/5)*1.5,1.5]);
var overallScore = _parts.length ? Math.max(0,Math.min(5,
  _parts.reduce(function(a,x){return a+x[0];},0) /
  _parts.reduce(function(a,x){return a+x[1];},0) * 5)) : null;
// Stars HTML
var fullStars = overallScore==null?0:Math.floor(overallScore);
var hasHalf = overallScore!=null&&(overallScore-fullStars)>=0.5;
var starsHtml = '';
for(var i=0;i<5;i++){
if(i<fullStars) starsHtml+='⭐';
else if(i===fullStars&&hasHalf) starsHtml+='<span style="opacity:.5">⭐</span>';
else starsHtml+='<span style="opacity:.2">⭐</span>';
}
// Update score card
var scoreEl=document.getElementById('ratingScore');
if(scoreEl) scoreEl.textContent=overallScore==null?'N/A':overallScore.toFixed(1);
var starsEl=document.getElementById('ratingStars');
if(starsEl) starsEl.innerHTML=starsHtml;
var cntEl=document.getElementById('ratingCount');
if(cntEl) cntEl.textContent=publisherReviews.length+' review'+(publisherReviews.length!==1?'s':'');
// Bar graphs
var setBar=function(barId,pctId,pct,color){
var b=document.getElementById(barId);
var p=document.getElementById(pctId);
if(b) b.style.width=(pct==null?0:pct)+'%';
if(b) b.style.background=pct!=null&&pct>=80?color:'#ef4444';
if(p) p.textContent=pct==null?'N/A':Math.round(pct)+'%';
};
setBar('barCompletion','barCompPct',compRate,'#4ade80');
setBar('barLifetime','barLifePct',lifeRate,'#60a5fa');
setBar('barRating','barRatingPct',avgRating==null?null:(avgRating/5)*100,'#f59e0b');
// 3 stats
var compColor = compRate==null?'#94a3b8':compRate>=80?'#16a34a':compRate>=60?'#d97706':'#ef4444';
var lifeColor = lifeRate==null?'#94a3b8':lifeRate>=80?'#2563eb':lifeRate>=60?'#d97706':'#ef4444';
var domColor = avgRating==null?'#94a3b8':avgRating>=4?'#d97706':avgRating>=3?'#64748b':'#ef4444';
var ce=document.getElementById('ratingCompletion');
if(ce){ ce.innerHTML=compRate==null?'N/A':Math.floor(compRate)+'<span style="font-size:16px">.'+(compRate%1).toFixed(2).slice(2)+'%</span>'; ce.style.color=compColor; }
var cb=document.getElementById('compBar');
if(cb){ cb.style.width=(compRate||0)+'%'; cb.style.background=compColor; }
var ci=document.getElementById('compInfo');
if(ci) ci.textContent = decided===0?'No orders yet':(completed+' of '+decided+' orders completed'+(rejected>0?' · '+rejected+' rejected':''));
var le=document.getElementById('ratingLifetime');
if(le){ le.innerHTML=lifeRate==null?'N/A':Math.floor(lifeRate)+'<span style="font-size:16px">.'+(lifeRate%1).toFixed(2).slice(2)+'%</span>'; le.style.color=lifeColor; }
var lb=document.getElementById('lifeBar');
if(lb){ lb.style.width=(lifeRate||0)+'%'; lb.style.background=lifeColor; }
var li=document.getElementById('lifeInfo');
if(li) li.textContent = completed===0?'No completed orders yet':(removedCount>0?(removedCount+' link'+(removedCount>1?'s':'')+' removed — balance deducted'):'All links active');
var de=document.getElementById('ratingDomain');
if(de){ de.innerHTML=avgRating==null?'N/A':avgRating.toFixed(1)+'<span style="font-size:16px"> / 5</span>'; de.style.color=domColor; }
var db=document.getElementById('domBar');
if(db){ db.style.width=(avgRating==null?0:(avgRating/5)*100)+'%'; db.style.background=domColor; }
var di=document.getElementById('domInfo');
if(di) di.textContent = publisherReviews.length>0?(publisherReviews.length+' review'+(publisherReviews.length>1?'s':'')):'No ratings yet';
renderReviews();
}
function simulateLinkRemoval(){
if(!Array.isArray(sampleOrders)) return;
var comp = sampleOrders.filter(function(o){return o.status==='completed';});
if(comp.length===0){ toast('No completed orders to simulate link removal.','#64748b'); return; }
var order = comp[Math.floor(Math.random()*comp.length)];
removedLinks++;
// Deduct order amount from balance
order.linkRemoved = true;
var deduction = order.price;
// Add penalty transaction
sampleOrders.push({
id:'penalty_'+Date.now(), taskId:'PENALTY', type:'Penalty',
service:'Link Removal Penalty', siteUrl:order.siteUrl,
price:-deduction, status:'rejected',
createdAt:new Date().toISOString(), updatedAt:new Date().toISOString(),
statusHistory:[{status:'rejected',timestamp:new Date().toISOString(),note:'Link removed from '+order.siteUrl+'. $'+deduction+' deducted from balance.'}],
chat:[], isLinkPenalty:true
});
OrderManager.save(sampleOrders);
renderRatingPage();
updateBalance();
toast('⚠️ Link removed from '+order.siteUrl+'! $'+deduction+' deducted from balance. Link Lifetime rate dropped.','#ef4444');
}
function renderReviews(){
var listEl = document.getElementById('reviewsList');
var emptyEl = document.getElementById('reviewsEmpty');
var header = document.getElementById('reviewsHeader');
if(!listEl) return;
// Sirf asal client reviews (stars ke saath) — fake auto review nahi banta
try{
var saved = localStorage.getItem('uplyncio_reviews');
if(saved) publisherReviews = JSON.parse(saved)||[];
}catch(e){}
publisherReviews=(Array.isArray(publisherReviews)?publisherReviews:[]).filter(function(r){
var st=Number(r&&(r.stars!=null?r.stars:r.rating)); return st>=1&&st<=5;
});
if(header) header.textContent = "Advertisers' reviews ("+publisherReviews.length+")";
if(publisherReviews.length===0){
if(emptyEl) emptyEl.style.display='block';
return;
}
if(emptyEl) emptyEl.style.display='none';
var reviewsHtml = publisherReviews.slice().reverse().map(function(r){
var labelColor = r.label==='Excellent'?'#4f46e5':r.label==='Good'?'#0369a1':'#64748b';
var labelBg = r.label==='Excellent'?'#ede9fe':r.label==='Good'?'#e0f2fe':'#f1f5f9';
var _st=Math.round(Number(r.stars!=null?r.stars:r.rating)); var _stars='⭐'.repeat(_st)+'<span style="opacity:.2">'+'⭐'.repeat(5-_st)+'</span>';
return '<div style="background:var(--wh);border:1px solid var(--br);border-radius:var(--r);padding:18px 20px;margin-bottom:10px">'+
'<div style="display:flex;align-items:center;gap:12px;margin-bottom:10px">'+
'<div style="width:44px;height:44px;border-radius:12px;background:'+labelBg+';display:flex;align-items:center;justify-content:center;font-size:22px;flex-shrink:0">'+r.emoji+'</div>'+
'<div style="flex:1">'+
'<div style="display:flex;align-items:center;gap:8px;margin-bottom:3px">'+
'<span style="background:'+labelBg+';color:'+labelColor+';font-size:12px;font-weight:800;padding:3px 12px;border-radius:100px">'+r.label+'</span>'+
'</div>'+
'<div style="font-size:12px;color:var(--mu)">'+(r.reviewer||'Advertiser')+' · '+fmtDateShort(r.date)+' &nbsp;'+_stars+'</div>'+
'</div>'+
'<div style="text-align:right;font-size:11px;color:var(--mu)">'+(r.taskId?'Order '+r.taskId+'<br>':'')+(r.site||'')+'</div>'+
'</div>'+
'<div style="font-size:13.5px;color:var(--t2);line-height:1.7">'+(r.text||'')+'</div>'+
'</div>';
}).join('');
listEl.innerHTML = (emptyEl ? emptyEl.outerHTML : '') + reviewsHtml;
if(emptyEl) document.getElementById('reviewsEmpty').style.display='none';
}
function toggleRatingAccordion(){
var body = document.getElementById('ratingAccordionBody');
var arrow = document.getElementById('ratingArrow');
if(body.style.display==='none'){
body.style.display='block';
if(arrow) arrow.textContent='－';
} else {
body.style.display='none';
if(arrow) arrow.textContent='＋';
}
}
function openPublisherRules(){
document.getElementById('publisherRulesModal').style.display='flex';
document.body.style.overflow='hidden';
}
function closePublisherRules(){
document.getElementById('publisherRulesModal').style.display='none';
document.body.style.overflow='';
}
// ── REFERRAL PROGRAM ──
function hideAllPages(){
var tk=document.getElementById('verifiedTicker'); if(tk) tk.style.display='none';
// Hide all special pages
['ordersPage','balancePage','settingsPage','ratingPage','referralPage','trendingPage'].forEach(function(id){
var e=document.getElementById(id); if(e) e.style.display='none';
});
// Hide onboarding steps
for(var i=1;i<=5;i++){var el=document.getElementById('s'+i);if(el)el.style.display='none';}
// Hide sites dashboard
var sd=document.getElementById('sitesList'); if(sd) sd.style.display='none';
var se=document.getElementById('emptyState'); if(se) se.style.display='none';
}
function setActiveSidebar(text){
document.querySelectorAll('.si').forEach(function(s){
s.classList.remove('on');
s.style.background='none';
s.style.color='';
s.style.borderLeftColor='transparent';
s.style.fontWeight='500';
if(s.textContent.trim().includes(text)){
s.classList.add('on');
s.style.background='#f0f4ff';
s.style.color='#4f7cff';
s.style.borderLeftColor='#4f7cff';
s.style.fontWeight='600';
}
});
}
function showReferral(){
console.log('[Uplyncio] showReferral called');
var tk=document.getElementById('verifiedTicker'); if(tk) tk.style.display='none';
saveState("referral");
hideAllPages();
var rfp=document.getElementById('referralPage');
if(rfp) rfp.style.display='block';
setActiveSidebar('Referral');
loadReferralPage();
}
function setTrendTab(el, tab){
document.querySelectorAll('#trendingPage .opill').forEach(function(t){
t.style.border='1px solid var(--br)'; t.style.background='var(--wh)'; t.style.color='var(--t2)'; t.style.borderWidth='1px';
});
el.style.border='2px solid var(--ac)'; el.style.background='#f0f4ff'; el.style.color='var(--ac)';
renderTrending(tab);
}
function renderTrending(filter){
var el=document.getElementById('trendingNichesList');
var pb=document.getElementById('priceBenchmarks');
if(el) el.innerHTML='<div style="padding:28px 20px;text-align:center;color:var(--mu);font-size:13px">Checking trending sites…</div>';
fetch(_SB_URL2+'/rest/v1/publisher_sites?select=domain,category,da,price,tat,tat_min,tat_max&status=eq.Live&limit=1000',{headers:{'apikey':_SB_KEY2,'Authorization':'Bearer '+_SB_KEY2}})
.then(function(r){return r.json();})
.then(function(rows){
if(!Array.isArray(rows)) rows=[];
// dedupe by domain, lowest price wins
var byDomain={};
rows.forEach(function(x){var d=String(x.domain||'').toLowerCase().replace(/^www\./,'');if(!d)return;if(!byDomain[d]||Number(x.price||0)<Number(byDomain[d].price||0))byDomain[d]=x;});
var sites=Object.keys(byDomain).map(function(k){return byDomain[k];});
var setT=function(id,v){var e=document.getElementById(id);if(e)e.textContent=v;};
if(!sites.length){
setT('trendStatNiche','—');setT('trendStatPrice','—');setT('trendStatDa','—');setT('trendStatTat','—');
if(el)el.innerHTML='<div style="padding:44px 20px;text-align:center"><div style="font-size:36px;margin-bottom:10px">🔥</div><div style="font-size:15px;font-weight:700;color:var(--tx);margin-bottom:5px">No trending sites yet</div><div style="font-size:13px;color:var(--t2)">Live sites will appear here as publishers list them</div></div>';
if(pb)pb.innerHTML='<div style="padding:20px;font-size:13px;color:var(--mu);text-align:center">No live sites yet</div>';
return;
}
var cats={};
function normCat(v){var c=String(v||'General').split(',')[0].trim().toLowerCase();var map={'technology':'Tech','tech':'Tech','business':'Business','news':'News','sports':'Sports','sport':'Sports','education':'Education','finance':'Finance','marketing':'Marketing','real estate':'Real Estate','travel':'Travel','health':'Health','saas':'SaaS','lifestyle':'Lifestyle','food':'Food','crypto':'Crypto','law':'Law','general':'General'};if(map[c])return map[c];for(var k in map){if(c.indexOf(k)>-1)return map[k];}return 'General';}
  sites.forEach(function(x){var c=normCat(x.category);if(!cats[c])cats[c]={name:c,count:0,price:0,daMin:999,daMax:0};var g=cats[c];g.count++;g.price+=Number(x.price||0);var da=Number(x.da||0);if(da>0){g.daMin=Math.min(g.daMin,da);g.daMax=Math.max(g.daMax,da);}});
var niches=Object.keys(cats).map(function(k){return cats[k];}).sort(function(a,b){return b.count-a.count;});
var avg=sites.reduce(function(t,x){return t+Number(x.price||0);},0)/sites.length;
var das=sites.map(function(x){return Number(x.da||0);}).filter(function(v){return v>0;});
var tats=sites.map(function(x){return Number(x.tat_min||x.tat||x.tat_max||0);}).filter(function(v){return v>0;});
setT('trendStatNiche',niches[0].name);
setT('trendStatNicheSub',sites.length+' live site'+(sites.length===1?'':'s')+' on Uplyncio');
setT('trendStatPrice','$'+Math.round(avg));
setT('trendStatDa',das.length?('DA '+Math.min.apply(null,das)+'–'+Math.max.apply(null,das)):'—');
setT('trendStatTat',tats.length?(Math.min.apply(null,tats)+' Days'):'—');
if(el){
el.innerHTML='<div style="padding:10px 20px;background:#f8faff;border-bottom:1px solid var(--br);display:grid;grid-template-columns:2fr 80px 100px 100px 80px;gap:12px;font-size:11px;font-weight:700;color:var(--mu);text-transform:uppercase;letter-spacing:.4px"><div>Niche</div><div>Live Sites</div><div>Avg Price · DA Range</div><div>Share</div></div>'
+niches.map(function(n){
return '<div style="padding:13px 20px;border-bottom:1px solid #f8faff;display:grid;grid-template-columns:2fr 80px 100px 100px 80px;gap:12px;align-items:center">'
+'<div style="font-size:13.5px;font-weight:700;color:var(--tx)">'+n.name+'</div>'
+'<div style="font-size:13px;font-weight:700;color:var(--tx)">'+n.count+'</div>'
+'<div style="font-size:13px;font-weight:700;color:var(--tx)">$'+Math.round(n.price/n.count)+'</div>'
+'<div style="font-size:13px;color:var(--t2)">'+(n.daMax?('DA '+n.daMin+'–'+n.daMax):'—')+'</div>'
+'<div><div style="height:6px;background:#f1f5f9;border-radius:3px;width:70px"><div style="height:100%;background:#4f7cff;border-radius:3px;width:'+Math.round(n.count/sites.length*100)+'%"></div></div></div>'
+'</div>';}).join('');
}
if(pb){
var bands=[[10,20],[20,30],[30,50],[50,70],[70,90],[90,101]];
var brows=bands.map(function(b){var inBand=sites.filter(function(x){var da=Number(x.da||0);return da>=b[0]&&da<b[1];});if(!inBand.length)return '';var ps=inBand.map(function(x){return Number(x.price||0);});return '<div style="padding:11px 20px;border-bottom:1px solid #f8faff;display:grid;grid-template-columns:90px 110px 1fr;gap:10px;align-items:center;font-size:12.5px"><div style="font-weight:700;color:var(--tx)">DA '+(b[1]>100?'90+':b[0]+'–'+b[1])+'</div><div style="color:var(--t2)">$'+Math.min.apply(null,ps)+'–$'+Math.max.apply(null,ps)+'</div><div style="font-size:11px;color:var(--mu)">'+inBand.length+' live site'+(inBand.length===1?'':'s')+'</div></div>';}).join('');
pb.innerHTML=brows||'<div style="padding:20px;font-size:13px;color:var(--mu);text-align:center">No live sites yet</div>';
}
})
.catch(function(){
if(el)el.innerHTML='<div style="padding:44px 20px;text-align:center"><div style="font-size:36px;margin-bottom:10px">🔥</div><div style="font-size:15px;font-weight:700;color:var(--tx);margin-bottom:5px">No trending sites yet</div><div style="font-size:13px;color:var(--t2)">Please refresh to try again</div></div>';
});
}
setTimeout(function(){ renderTrending('all'); }, 100);
function loadReferralPage(){
/* Unique code account ID se (UplReferral) — pehle naam ke pehle letter se
   banta tha, do accounts ka code aik jaisa ho sakta tha aur /ref/ link 404 tha. */
if(!window.UplReferral){setTimeout(loadReferralPage,600);return;}
var url=UplReferral.myLink();
var el=document.getElementById('refLink');
if(el)el.textContent=url;
window._refUrl=url;
window._refCode=UplReferral.myCode();
UplReferral.paintStats({total:'refTotal',active:'refActive',pending:'refPending',earned:'refEarned'});
}
function copyRefLink(){if(window.UplReferral){UplReferral.copy(document.getElementById('copyRefBtn'));return;}}
function shareRef(platform){if(window.UplReferral)UplReferral.share(platform,'publisher');}
// Initialization handled by DOMContentLoaded above

/* Download all my sites with full data (Bilal, 19 Dec 2026) */
function downloadMySites(btn){
  var msg=document.getElementById('downloadMySitesMsg');
  var uid=''; try{uid=localStorage.getItem('uplyncio_currentUid')||'';}catch(e){}
  if(btn){btn.disabled=true;btn.textContent='⏳ Preparing your file…';}
  if(msg)msg.textContent='Fetching all your sites with full data…';
  var all=[],off=0;
  function page(){
    if(!uid)return Promise.resolve(false);
    return _sbSitesReq('/api/sites?publisher_id='+encodeURIComponent(uid)+'&limit=1000&offset='+off)
      .then(function(r){return r.json();})
      .then(function(res){
        if(!res.success||!Array.isArray(res.sites))return false;
        all=all.concat(res.sites);
        if(res.sites.length>=1000){off+=1000;return page();}
        return true;
      }).catch(function(){return false;});
  }
  page().then(function(ok){
    var rows;
    if(ok&&all.length){
      rows=all.map(function(sb){return {
        domain:_uplDomainKey(sb.url||sb.domain),da:sb.da,dr:sb.dr,traffic:sb.traffic,keywords:sb.organic_keywords,
        country:sb.country,category:sb.category,language:sb.language,gp:sb.price,wp:sb.write_publish_price,
        li:(parseFloat(sb.link_insertion_price)>0?sb.link_insertion_price:''),links:sb.max_links,
        liLinks:(parseFloat(sb.link_insertion_price)>0?(sb.li_links_allowed||1):''),
        linkType:sb.link_type,tat:(sb.tat_min&&sb.tat_max&&sb.tat_min!==sb.tat_max)?(sb.tat_min+'-'+sb.tat_max):(sb.tat_max||sb.tat||''),
        status:sb.status,role:sb.role,req:sb.requirements,sample:sb.sample_url,minWords:sb.min_words,domainAge:sb.domain_age,
        updated:sb.updated_at,created:sb.created_at
      };});
    }else{
      rows=(typeof mySites!=='undefined'&&Array.isArray(mySites)?mySites:[]).map(function(s){return {
        domain:_uplDomainKey(s.url||s.domain),da:s.da,dr:s.dr,traffic:s.traffic,keywords:(s.organicKeywords||s.keywords),
        country:s.country,category:(s.cat||s.category),language:s.lang,gp:(s.guestPostPrice||s.p1),wp:(s.writePublishPrice||s.p2),
        li:(parseFloat(s.liPrice)>0?s.liPrice:''),links:s.maxLinks,liLinks:(parseFloat(s.liPrice)>0?1:''),
        linkType:s.lt,tat:(s.tatLabel||s.tat),status:s.status,role:s.role,req:(s.req||s.requirements),sample:s.samplePost,
        minWords:s.wordCount,domainAge:s.domainAge,updated:s.updatedAt,created:s.createdAt
      };});
    }
    // dedupe by domain, keep first
    var seen={},uniq=[];
    rows.forEach(function(r){if(r.domain&&!seen[r.domain]){seen[r.domain]=1;uniq.push(r);}});
    rows=uniq;
    if(btn){btn.disabled=false;btn.textContent='⬇️ Download My Sites (CSV)';}
    if(!rows.length){if(msg)msg.textContent='No sites found in your account yet.';return;}
    var head=['Website URL','DA (Domain Authority)','DR (Domain Rating)','Monthly Traffic','Ranked Keywords','Top Traffic Country','Category','Language','Guest Post Price ($)','Write & Publish Price ($)','Link Insertion Price ($)','Max Links Per Article','LI Links Allowed','Link Type (DF/NF)','TAT (days)','Status','Owner / Contributor','Guest Post Requirements','Sample Post URL','Min Words','Domain Age','Last Updated','Added On'];
    var esc=function(c){c=(c===null||c===undefined)?'':String(c);return /[",\n\r]/.test(c)?'"'+c.replace(/"/g,'""')+'"':c;};
    var lines=[head.map(esc).join(',')];
    rows.forEach(function(r){
      lines.push([r.domain,r.da,r.dr,r.traffic,r.keywords,r.country,r.category,r.language,r.gp,r.wp,r.li,r.links,r.liLinks,r.linkType,r.tat,r.status,r.role,r.req,r.sample,r.minWords,r.domainAge,r.updated,r.created].map(esc).join(','));
    });
    var csv='\ufeff'+lines.join('\r\n');
    var blob=new Blob([csv],{type:'text/csv;charset=utf-8'});
    var a=document.createElement('a');
    a.href=URL.createObjectURL(blob);
    a.download='uplyncio-my-sites-'+new Date().toISOString().slice(0,10)+'.csv';
    document.body.appendChild(a);a.click();document.body.removeChild(a);
    setTimeout(function(){URL.revokeObjectURL(a.href);},1000);
    if(msg)msg.textContent='✅ Downloaded '+rows.length+' sites with full data.';
  });
}

function downloadTemplate(){
  // Simplified template: no Category / Language / Country columns.
  // Those are auto-detected from the domain on upload (autoDetectInfo),
  // and old files that still include them keep importing as before.
  var rows=[
    ['Website URL','DA (Domain Authority)','DR (Domain Rating)','Monthly Traffic','Ranked Keywords','Link Type (DF/NF)','Guest Post Price ($)','Write & Publish Price ($)','Link Insertion Price ($)','Max Links Per Article','TAT (days)','Sample Post URL','Guest Post Requirements'],
    ['example.com','72','68','48000','5200','Dofollow','120','150','80','2','5','https://example.com/sample-post','No gambling or adult content'],
    ['example.co.uk','61','58','32000','3100','Dofollow','90','120','','1','7','https://example.co.uk/sample-post','Relevant topics only'],
    ['example.de','55','50','18000','2400','Dofollow','70','95','45','2','5','https://example.de/sample-post','German content only']
  ];
  var csv='\ufeff'+rows.map(function(r){return r.map(function(c){return /[",\n]/.test(c)?'"'+c.replace(/"/g,'""')+'"':c;}).join(',');}).join('\r\n');
  var blob=new Blob([csv],{type:'text/csv;charset=utf-8'});
  var a=document.createElement('a');
  a.href=URL.createObjectURL(blob);
  a.download='uplyncio-sites-template.csv';
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  setTimeout(function(){URL.revokeObjectURL(a.href);},1000);
}

// ── RECENT UPLOADS SYSTEM ──
var _showAllUploads = false;

function saveUploadHistory(fname, siteCount, status){
  var uid = localStorage.getItem('uplyncio_currentUid')||'guest';
  var key = 'uplyncio_upload_history_'+uid;
  var history = [];
  try{ history = JSON.parse(localStorage.getItem(key)||'[]'); }catch(e){}
  history.unshift({
    fname: fname,
    siteCount: siteCount,
    status: status||'Added',
    date: new Date().toLocaleDateString('en-US',{month:'2-digit',day:'2-digit',year:'numeric'}),
    ts: Date.now(),
    data: null // don't store full data to save localStorage space
  });
  history = history.slice(0, 20); // keep last 20
  try{ localStorage.setItem(key, JSON.stringify(history)); }catch(e){}
  renderRecentUploads();
}

function updateUploadHistory(status,summary){
  var uid = localStorage.getItem('uplyncio_currentUid')||'guest';
  var key = 'uplyncio_upload_history_'+uid;
  var history=[]; try{history=JSON.parse(localStorage.getItem(key)||'[]');}catch(e){}
  var fname=window._uplCurrentUploadFile||'';
  var idx=history.findIndex(function(x){return (!fname||x.fname===fname)&&(x.status==='Processing'||x.status==='Preview ready');});
  if(idx<0)idx=history.findIndex(function(x){return !fname||x.fname===fname;});
  if(idx>-1){history[idx].status=status;if(summary)history[idx].summary=summary;history[idx].completedAt=Date.now();}
  try{localStorage.setItem(key,JSON.stringify(history));}catch(e){}
  renderRecentUploads();
}
window.updateUploadHistory=updateUploadHistory;
function renderRecentUploads(){
  var list = document.getElementById('recentUploadsList');
  var empty = document.getElementById('recentUploadsEmpty');
  var moreWrap = document.getElementById('showMoreWrap');
  if(!list) return;

  var uid = localStorage.getItem('uplyncio_currentUid')||'guest';
  var key = 'uplyncio_upload_history_'+uid;
  var history = [];
  try{ history = JSON.parse(localStorage.getItem(key)||'[]'); }catch(e){}
  var _staleFixed=false;
  history.forEach(function(item){if(item.status==='Processing'&&item.ts&&Date.now()-item.ts>120000){item.status='Checked';_staleFixed=true;}});
  if(_staleFixed){try{localStorage.setItem(key,JSON.stringify(history));}catch(e){}}

  if(history.length === 0){
    list.innerHTML = '<div id="recentUploadsEmpty" style="padding:24px;text-align:center;font-size:13px;color:#94a3b8">No files uploaded yet</div>';
    if(moreWrap) moreWrap.style.display='none';
    return;
  }

  var show = _showAllUploads ? history : history.slice(0,5);
  list.innerHTML = show.map(function(item, idx){
    var statusColor = item.status==='Processing' ? '#f59e0b' : item.status==='Added' ? '#16a34a' : item.status==='Parsed' ? '#4f7cff' : '#16a34a';
    var statusIcon = item.status==='Processing' ? '<span style="display:inline-block;width:8px;height:8px;border:2px solid #f59e0b;border-top-color:transparent;border-radius:50%;animation:spin .8s linear infinite;margin-right:4px;vertical-align:middle"></span>' : '';
    return '<div style="display:flex;align-items:center;justify-content:space-between;padding:13px 18px;border-bottom:'+(idx<show.length-1?'1px solid #f1f5f9':'none')+';gap:12px;background:#fff">'
      +'<div style="display:flex;align-items:center;gap:10px;min-width:0">'
        +'<div style="width:20px;height:20px;background:#e0e7ff;border-radius:50%;display:flex;align-items:center;justify-content:center;font-size:11px;font-weight:800;color:#4f7cff;flex-shrink:0">+</div>'
        +'<span style="font-size:13px;color:#1a202c;font-weight:500;overflow:hidden;text-overflow:ellipsis;white-space:nowrap">'+item.fname+'</span>'
      +'</div>'
      +'<div style="display:flex;align-items:center;gap:14px;flex-shrink:0">'
        +(item.status==='Preview ready'?'<button type="button" onclick="toggleBulkPreview()" title="Preview dekhein" style="background:#f0fdf4;border:1px solid #bbf7d0;border-radius:999px;padding:5px 12px;font-size:12.5px;font-weight:800;color:#16a34a;cursor:pointer;font-family:inherit">👁 Preview ready</button>':'<span style="font-size:12.5px;font-weight:700;color:'+statusColor+'">'+statusIcon+item.status+'</span>')
        +'<span style="font-size:12px;color:#94a3b8;min-width:72px;text-align:right">'+item.date+'</span>'
        +'<button onclick="deleteUpload('+idx+')" title="Delete" style="background:none;border:none;cursor:pointer;padding:4px;color:#cbd5e1;display:flex;align-items:center;transition:color .2s" onmouseover="this.style.color=\'#ef4444\'" onmouseout="this.style.color=\'#cbd5e1\'">'
          +'<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>'
        +'</button>'
      +'</div>'
    +'</div>';
  }).join('');

  if(moreWrap){
    moreWrap.style.display = history.length > 5 ? 'block' : 'none';
    var arrow = document.getElementById('showMoreArrow');
    var btn = document.getElementById('showMoreUploads');
    if(arrow) arrow.textContent = _showAllUploads ? '▴' : '▾';
    if(btn) btn.innerHTML = (_showAllUploads ? 'Show Less' : 'Show More') + ' <span id="showMoreArrow">'+ (_showAllUploads?'▴':'▾') +'</span>';
  }
}

function toggleMoreUploads(){
  _showAllUploads = !_showAllUploads;
  renderRecentUploads();
}

function deleteUpload(idx){
  var uid = localStorage.getItem('uplyncio_currentUid')||'guest';
  var key = 'uplyncio_upload_history_'+uid;
  var history = [];
  try{ history = JSON.parse(localStorage.getItem(key)||'[]'); }catch(e){}
  if(idx >= 0 && idx < history.length){
    history.splice(idx, 1);
    try{ localStorage.setItem(key, JSON.stringify(history)); }catch(e){}
    renderRecentUploads();
  }
}
function redownloadUpload(idx){
  var uid = localStorage.getItem('uplyncio_currentUid')||'guest';
  var history = [];
  try{ history = JSON.parse(localStorage.getItem('uplyncio_upload_history_'+uid)||'[]'); }catch(e){}
  var item = history[idx];
  if(!item){ toast('File data not available for re-download','#d97706'); return; }
  toast('📋 '+item.fname+' — file data not stored locally. Please re-upload the original file.','#64748b');
}
// ── ORDERS SYSTEM ──
var currentOTab='all';
// ── ORDER MANAGER — Persistent Storage ──
var OrderManager = {
// Generate the one Order ID: UPL-YYYY-NNNNN (same everywhere)
generateTaskId: function(){
// Check existing IDs to avoid duplicates
var existing = [];
try{
var data = localStorage.getItem('uplyncio_orders');
if(data) existing = JSON.parse(data).map(function(o){return o.taskId;});
}catch(e){}
var id;
do {
id = window.UplOrderId ? UplOrderId.localNext() : ('UPL-'+new Date().getFullYear()+'-'+String(10483+Math.floor(Math.random()*80000)).padStart(5,'0'));
} while(existing.indexOf(id)>-1);
return id;
},
// Save all orders to localStorage
save: function(orders){
try{
localStorage.setItem('uplyncio_orders', JSON.stringify(orders));
localStorage.setItem('uplyncio_orders_updated', new Date().toISOString());
}catch(e){ console.error('Save failed:',e); }
},
// Load orders from localStorage
load: function(){
try{
var data = localStorage.getItem('uplyncio_orders');
return data ? JSON.parse(data) : null;
}catch(e){ return null; }
},
// Add new order with auto task ID
create: function(orderData){
var _oid = orderData.tracking_id || orderData.order_id || this.generateTaskId();
var order = Object.assign({}, orderData, {
id: _oid,
taskId: _oid,
order_id: _oid,
tracking_id: _oid,
createdAt: new Date().toISOString(),
updatedAt: new Date().toISOString(),
statusHistory: [{
status: orderData.status||'acceptance',
timestamp: new Date().toISOString(),
note: 'Order received'
}]
});
return order;
},
// Update order status with history
updateStatus: function(orders, orderId, newStatus, note){
var order = orders.find(function(o){return o.id===orderId;});
if(!order) return orders;
var prevStatus = order.status;
order.status = newStatus;
order.updatedAt = new Date().toISOString();
if(!order.statusHistory) order.statusHistory=[];
order.statusHistory.push({
status: newStatus,
timestamp: new Date().toISOString(),
note: note||''
});
this.save(orders);
// Sync status to Supabase
var statusMap = {
'acceptance':'Pending','progress':'In Progress','approval':'Delivered',
'completed':'Completed','cancelled':'Cancelled','rejected':'Rejected','improvement':'In Progress'
};
var supaStatus = statusMap[newStatus] || newStatus;
if(order.supabase_id && window._syncOrderToDb) window._syncOrderToDb(order, supaStatus, note||'');
return orders;
},
// Save article content
saveContent: function(orders, orderId, content, publishedUrl){
var order = orders.find(function(o){return o.id===orderId;});
if(!order) return orders;
order.articleContent = content;
if(publishedUrl) order.publishedUrl = publishedUrl;
order.updatedAt = new Date().toISOString();
this.save(orders);
return orders;
}
};
// Load or init orders — clear old data if IDs have old format
// Load orders from current user's personal storage (not global)
var _uid = localStorage.getItem('uplyncio_currentUid')||'';
var _rawData = null;
if(_uid){
var _userData = JSON.parse(localStorage.getItem('uplyncio_data_'+_uid)||'null');
if(_userData && Array.isArray(_userData.orders) && _userData.orders.length>0){
_rawData = _userData.orders;
} else {
_rawData = []; // New user — empty orders
}
// Reload mySites for this user
if(_userData && Array.isArray(_userData.sites)){
mySites = _userData.sites;
console.log('[Uplyncio] Loaded', mySites.length, 'sites for uid:', _uid);
}
}
if(_rawData && _rawData[0] && _rawData[0].taskId && _rawData[0].taskId.indexOf('UPL-')===0){
localStorage.removeItem('uplyncio_orders');
_rawData = null;
}
// Always ensure sampleOrders is a valid array
var sampleOrders = (Array.isArray(_rawData) && _rawData.length > 0) ? _rawData : null;
if(_rawData !== null && Array.isArray(_rawData)){
sampleOrders = _rawData;
} else {
sampleOrders = [];
}
if(false && !sampleOrders){
sampleOrders = [
OrderManager.create({
type:'Article Posting', service:'Content placement',
siteUrl:'techbullion.com', promotedUrl:'example.com/landing-page',
anchor:'best SEO tools 2026', price:120, status:'acceptance',
notes:'Please publish within 3 days. Article attached.',
contentSize:'500 words', specialTopic:'No',
requirements:'Content provided in a Google Doc. Anchor text and links must be exactly as specified and must be dofollow. Please let me know if there are any problems.',
articleLink:'https://docs.google.com/document/d/1-CPQeHKldpq-_-s5K8YDtyNb49twWzkgWprbpRJ-gl4/edit?usp=sharing',
articleContent:'', publishedUrl:''
}),
OrderManager.create({
type:'Article Posting', service:'Writing & placement',
siteUrl:'finextra.com', promotedUrl:'fintech-startup.com/home',
anchor:'fintech payment solutions', price:200, status:'progress',
notes:'', contentSize:'1000 words', specialTopic:'No',
requirements:'Please write a unique article about fintech payment solutions. Include the anchor text naturally. No promotional tone.',
articleLink:'', articleContent:'', publishedUrl:''
}),
OrderManager.create({
type:'Link Insertion', service:'Link insertion',
siteUrl:'hackernoon.com', promotedUrl:'saas-tool.com/features',
anchor:'productivity software', price:80, status:'completed',
notes:'', contentSize:'N/A', specialTopic:'No',
requirements:'Insert the link into an existing relevant article about productivity or software tools.',
articleLink:'', articleContent:'Link inserted successfully.',
publishedUrl:'https://hackernoon.com/top-productivity-tools'
}),
OrderManager.create({
type:'Article Posting', service:'Writing & placement',
siteUrl:'startupbonsai.com', promotedUrl:'crm-software.io',
anchor:'best CRM tools', price:90, status:'completed',
notes:'', contentSize:'800 words', specialTopic:'No',
requirements:'Write about CRM software benefits for small businesses.',
articleLink:'', articleContent:'Article published.',
publishedUrl:'https://startupbonsai.com/best-crm-tools-2026'
}),
OrderManager.create({
type:'Article Posting', service:'Content placement',
siteUrl:'techbullion.com', promotedUrl:'marketing-tool.com',
anchor:'email marketing platform', price:120, status:'rejected',
notes:'Content did not meet editorial guidelines.',
contentSize:'500 words', specialTopic:'No',
requirements:'Place the provided article on your site.',
articleLink:'', articleContent:'', publishedUrl:''
}),
];
// Fix dates to look realistic
var daysAgo = [1,2,5,10,12];
if(Array.isArray(sampleOrders)){
sampleOrders.forEach(function(o,i){
var d = new Date();
d.setDate(d.getDate()-(daysAgo[i]||1));
o.createdAt = d.toISOString();
o.updatedAt = d.toISOString();
if(o.statusHistory && o.statusHistory[0]) o.statusHistory[0].timestamp = d.toISOString();
});
}
OrderManager.save(sampleOrders);
}
// Format date helper
function fmtDate(iso){
if(!iso) return '';
var d = new Date(iso);
return d.toLocaleDateString('en-GB',{day:'2-digit',month:'short',year:'numeric'})+
' '+d.toLocaleTimeString('en-GB',{hour:'2-digit',minute:'2-digit'});
}
function fmtDateShort(iso){
if(!iso) return '';
try{
var d = new Date(iso);
return d.toLocaleDateString('en-GB',{day:'2-digit',month:'short',year:'numeric'});
}catch(e){return '';}
}
var statusConfig={
acceptance:{label:'Your Acceptance',bg:'#fef3c7',color:'#d97706',icon:'⏳'},
review: {label:'Task Review', bg:'#e0e7ff',color:'#4f7cff',icon:'🔍'},
progress: {label:'In Progress', bg:'#dbeafe',color:'#2563eb',icon:'⚙️'},
approval: {label:'Approval', bg:'#f3e8ff',color:'#9333ea',icon:'✋'},
improvement:{label:'Improvement', bg:'#fef3c7',color:'#d97706',icon:'📝'},
guarantee: {label:'Guarantee', bg:'#e0f2fe',color:'#0369a1',icon:'🛡️'},
completed: {label:'Completed', bg:'#dcfce7',color:'#16a34a',icon:'✅'},
rejected: {label:'Rejected', bg:'#fee2e2',color:'#ef4444',icon:'❌'},
archived: {label:'Archived', bg:'#f1f5f9',color:'#64748b',icon:'📦'},
};
/* upl-publisher-orders-db 2026-12-16: orders + balance direct Supabase se
   (live Hostinger static par /api/orders 404 hai, is liye order DB mein
   hone ke bawajood dashboard mein show nahi hota tha aur Reserved $0 tha).
   Publisher ko sirf apni earnings (publisher_price) dikhti hai. */
window._syncOrderToDb = function(order, supaStatus, note){
  try{
    if(!order || !order.supabase_id) return;
    var token=''; try{ token=localStorage.getItem('uplyncio_access_token')||''; }catch(e){}
    var patch={status:supaStatus, notes:note||order.notes||null, live_url:order.publishedUrl||order.live_url||null};
    if(supaStatus==='In Progress' && order.accepted_at){ patch.accepted_at=order.accepted_at; patch.delivery_deadline=order.deadline||null; patch.deadline=order.deadline||null; }
    if(supaStatus==='Delivered'){ patch.delivered_at=new Date().toISOString(); }
    if(supaStatus==='Completed'){ patch.confirmed_at=new Date().toISOString(); patch.link_guarantee_until=new Date(Date.now()+365*86400000).toISOString(); }
    if(supaStatus==='Rejected'){ patch.rejection_reason=note||order.rejectReason||null; }
    if(order.improvement_count!=null) patch.improvement_count=order.improvement_count;
    fetch(_SB_URL2+'/rest/v1/orders?id=eq.'+encodeURIComponent(order.supabase_id),{
      method:'PATCH',
      headers:{'apikey':_SB_KEY2,'Authorization':'Bearer '+(token||_SB_KEY2),'Content-Type':'application/json','Prefer':'return=minimal'},
      body:JSON.stringify(patch)
    }).catch(function(){});
  }catch(e){}
};
var _ordersDbBusy=false;
window.loadPublisherOrdersFromDb = async function(){
  if(_ordersDbBusy) return false;
  var uid=''; var email='';
  try{ uid=localStorage.getItem('uplyncio_currentUid')||''; }catch(e){}
  try{ email=(JSON.parse(localStorage.getItem('uplyncio_user')||'{}').email||'').toLowerCase(); }catch(e){}
  if(!email){ try{ email=(JSON.parse(localStorage.getItem('uplyncio_settings')||'{}').settEmail||'').toLowerCase(); }catch(e){} }
  /* Team account ka local uid 'uplyncio_team_official' hai jo UUID nahi —
     orders.publisher_id uuid column hai, ghalat uid query mein jaye to poori
     query 400 ho jati thi aur order DB mein hote hue bhi show nahi hota tha.
     Sirf asal UUID bhejo; email se real UUID resolve karke bhi add karo. */
  var _isUuid=/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;
  var ors=[];
  if(_isUuid.test(uid)) ors.push('publisher_id.eq.'+uid);
  if(email) ors.push('publisher_email.eq.'+email);
  if(!ors.length) return false;
  _ordersDbBusy=true;
  if(window._pubRealUuid) ors.unshift('publisher_id.eq.'+window._pubRealUuid);
  else if(email && !_isUuid.test(uid)){
    /* UUID resolve parallel chalao — orders query (email se) is ka wait nahi karegi */
    (async function(){
      try{
        var _tok=''; try{ _tok=localStorage.getItem('uplyncio_access_token')||''; }catch(e){}
        var _ur=await fetch(_SB_URL2+'/rest/v1/users?select=id&email=eq.'+encodeURIComponent(email)+'&limit=1',{headers:{'apikey':_SB_KEY2,'Authorization':'Bearer '+(_tok||_SB_KEY2)}});
        var _ud=await _ur.json().catch(function(){return null;});
        if(Array.isArray(_ud)&&_ud[0]&&_isUuid.test(_ud[0].id)) window._pubRealUuid=_ud[0].id;
      }catch(e){}
    })();
  }
  try{
    var token=''; try{ token=localStorage.getItem('uplyncio_access_token')||''; }catch(e){}
    var r=await fetch(_SB_URL2+'/rest/v1/orders?select=id,tracking_id,order_id,publisher_price,price,site_url,buyer_name,buyer_email,target_url,anchor_text,requirements,notes,service_type,status,created_at,updated_at,accepted_at,delivery_deadline,deadline,acceptance_deadline,live_url,improvement_count,link_guarantee_until,site_da,site_dr,article_content,content,rejection_reason,notes&or='+encodeURIComponent('('+ors.join(',')+')')+'&order=created_at.desc&limit=200',{
      headers:{'apikey':_SB_KEY2,'Authorization':'Bearer '+(token||_SB_KEY2)}
    });
    var rows=await r.json().catch(function(){return null;});
    if(!r.ok || !Array.isArray(rows)) return false;
    var rank={acceptance:0,review:1,progress:2,improvement:2,approval:3,guarantee:4,completed:4,rejected:4};
    var localOrders=Array.isArray(sampleOrders)?sampleOrders:[];
    rows.forEach(function(o){
      var earn=(o.publisher_price!=null?o.publisher_price:o.price)||0;
      var mapped={
        id:o.tracking_id||o.order_id||o.id,
        taskId:o.tracking_id||o.order_id||o.id,
        tracking_id:o.tracking_id||o.order_id||o.id,
        order_id:o.tracking_id||o.order_id||o.id,
        supabase_id:o.id,
        site:o.site_url||'', siteUrl:o.site_url||'',
        buyerName:o.buyer_name||'Buyer', buyerEmail:o.buyer_email||'',
        price:earn, publisherPrice:earn,
        targetUrl:o.target_url||'', anchorText:o.anchor_text||'',
        requirements:o.requirements||'', notes:o.notes||'',
        serviceType:o.service_type||'Guest Post',
        status:mapStatus(o.status),
        date:fmtDate(o.created_at), createdAt:o.created_at||new Date().toISOString(),
        acceptedAt:o.accepted_at||null, accepted_at:o.accepted_at||null,
        deadline:o.delivery_deadline||o.deadline||null,
        acceptance_deadline:o.acceptance_deadline||null, delivery_deadline:o.delivery_deadline||null,
        promotedUrl:o.target_url||'', anchor:o.anchor_text||'',
        publishedUrl:o.live_url||'', live_url:o.live_url||'',
        improvementCount:o.improvement_count||0, improvement_count:o.improvement_count||0, rejectReason:o.rejection_reason||'', rejection_reason:o.rejection_reason||'', updatedAt:o.updated_at||'',
        link_guarantee_until:o.link_guarantee_until||null,
        type:o.service_type||'Guest Post', service:o.service_type||'Guest Post',
        da:o.site_da||0, dr:o.site_dr||0,
        contentSize:'', specialTopic:'No', articleLink:'', articleTitle:'', articleDocName:'',
        articleContent:o.article_content||o.content||'',
        chat:[],
        statusHistory:[{status:mapStatus(o.status),timestamp:o.created_at||new Date().toISOString(),note:'Order received'}]
      };
      var exists=localOrders.find(function(lo){
        return (lo.supabase_id&&lo.supabase_id===o.id)||lo.id===mapped.id||lo.tracking_id===mapped.tracking_id||lo.order_id===mapped.order_id||lo.taskId===mapped.taskId;
      });
      if(!exists){ localOrders.push(mapped); }
      else{
        var keepChat=exists.chat, keepContent=exists.articleContent, keepHist=exists.statusHistory;
        var localStatus=exists.status, localUpdated=exists.updatedAt||'';
        Object.assign(exists,mapped);
        if(keepChat&&keepChat.length) exists.chat=keepChat;
        if(keepContent&&!exists.articleContent) exists.articleContent=keepContent;
        if(keepHist&&keepHist.length>1) exists.statusHistory=keepHist;
        /* Local action DB se aage ho (purana /api sync fail hua tha) to status wapis na ghumao */
        if((rank[localStatus]||0)>(rank[mapped.status]||0) && localUpdated && String(localUpdated)>String(o.updated_at||'')){
          exists.status=localStatus;
        }
      }
    });
    sampleOrders=localOrders;
    window._ordersDbLoaded=true;
    if(window.OrderManager) OrderManager.save(sampleOrders);
    if(typeof updateBalance==='function') updateBalance();
    if(typeof updateOrderCounts==='function') updateOrderCounts();
    var _op=document.getElementById('ordersPage');
    if(_op && _op.style.display!=='none' && typeof renderOrders==='function') renderOrders();
    return true;
  }catch(e){ console.log('Orders DB sync error:',e.message); return false; }
  finally{ _ordersDbBusy=false; }
};
async function showOrders(){
console.log('[Uplyncio] showOrders called');
var tk=document.getElementById('verifiedTicker'); if(tk) tk.style.display='none';
saveState("orders");
hideAllPages();
var op=document.getElementById('ordersPage');
if(op){ op.style.display='block'; }
setActiveSidebar('Orders');
renderOrders();
await loadPublisherOrdersFromDb();
renderOrders();
if(typeof updateBalance==='function') updateBalance();
}
/* Dashboard khulte hi orders + Reserved balance load karo (Orders click ka wait nahi) */
loadPublisherOrdersFromDb().then(function(){ var op=document.getElementById('ordersPage'); if(op&&op.style.display!=='none') renderOrders(); });
setInterval(function(){ if(!document.hidden) loadPublisherOrdersFromDb(); },30000);
function mapStatus(s) {
var map = {'Pending':'acceptance','Accepted':'progress','In Progress':'progress','Delivered':'approval',
'Revision Requested':'improvement','Completed':'completed','Cancelled':'rejected','Rejected':'rejected'};
return map[s] || s || 'acceptance';
}
function showMain(){
mySites = loadSites();
saveState("main",{step:1});
// Show/hide verification nudge
var uid = localStorage.getItem('uplyncio_currentUid')||'';
var nudge = document.getElementById('mainVerifNudge');
if(nudge){
var isVerif2 = isPublisherVerified(uid) || (JSON.parse(localStorage.getItem('uplyncio_user')||'{}').publisher_verified);
nudge.style.display = isVerif2 ? 'none' : 'flex';
}
// Hide all special pages
['ordersPage','balancePage','settingsPage','ratingPage','referralPage','trendingPage'].forEach(function(id){
var e=document.getElementById(id); if(e) e.style.display='none';
});
go(1);
setActiveSidebar('My Platforms');
renderSites();
}
function showTrending(){
console.log('[Uplyncio] showTrending called');
var tk=document.getElementById('verifiedTicker'); if(tk) tk.style.display='none';
saveState("trending");
hideAllPages();
var tp=document.getElementById('trendingPage');
console.log('[Uplyncio] trendingPage element:', tp);
if(tp) tp.style.display='block';
setActiveSidebar('Trending');
renderTrending('all');
}
function setOTab(el,tab){
saveState("orders",{oTab:tab});
document.querySelectorAll('.opill').forEach(function(t){
t.style.border='1px solid var(--br)';
t.style.background='var(--wh)';
t.style.color='var(--t2)';
t.classList.remove('on');
});
el.style.border='2px solid var(--ac)';
el.style.background='#f0f4ff';
el.style.color='var(--ac)';
el.classList.add('on');
currentOTab=tab;renderOrders();
}
function updateOrderCounts(){
if(!Array.isArray(sampleOrders)) return;
var c={all:sampleOrders.length,acceptance:0,progress:0,approval:0,improvement:0,completed:0,rejected:0};
sampleOrders.forEach(function(o){if(c.hasOwnProperty(o.status))c[o.status]++;});
[['oTabAll','all'],['oTabAcc','acceptance'],['oTabProg','progress'],['oTabAppr','approval'],['oTabImp','improvement'],['oTabDone','completed'],['oTabRej','rejected']].forEach(function(x){var e=document.getElementById(x[0]);if(e)e.textContent=c[x[1]];});
}
function _ordEscP(v){return String(v==null?'':v).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;').replace(/'/g,'&#39;');}
function _ordLinkP(v,fs){var u=String(v||'').trim();if(!u||u==='—')return '—';var href=/^https?:\/\//i.test(u)?u:(/^[a-z0-9.-]+\.[a-z]{2,}(\/\S*)?$/i.test(u)?'https://'+u:'');if(!href)return '<span style="color:#2563eb">'+_ordEscP(u)+'</span>';return '<a href="'+_ordEscP(href)+'" target="_blank" rel="noopener" style="color:#2563eb;text-decoration:none;word-break:break-all;font-size:'+(fs||13)+'px">'+_ordEscP(u)+'</a>';}
function clearOrderFilters(){['oFilterTracking','oFilterUrl','oFilterPromoted','oFilterAnchor'].forEach(function(id){var e=document.getElementById(id);if(e)e.value='';});var pill=document.querySelector('.opill[data-tab="all"]');if(pill)setOTab(pill,'all');else{currentOTab='all';renderOrders();}}
function renderOrders(){
if(!Array.isArray(sampleOrders)) sampleOrders=[];
processOrderDeadlines();
updateOrderCounts();
var q1=((document.getElementById('oFilterUrl')||{value:''}).value||'').trim().toLowerCase();
var q2=((document.getElementById('oFilterPromoted')||{value:''}).value||'').trim().toLowerCase();
var q3=((document.getElementById('oFilterAnchor')||{value:''}).value||'').trim().toLowerCase();
var q0=((document.getElementById('oFilterTracking')||{value:''}).value||'').trim().toLowerCase();
var filtered=sampleOrders.slice().sort(function(a,b){return new Date(b.createdAt||b.created_at||b.date||0)-new Date(a.createdAt||a.created_at||a.date||0);}).filter(function(o){
if(q0&&String((o.tracking_id||'')+' '+(o.order_id||'')+' '+(o.id||'')+' '+(o.taskId||'')+' '+(o.siteUrl||o.site_url||o.site||'')+' '+(o.type||'')+' '+(o.service||o.service_type||'')).toLowerCase().indexOf(q0)<0)return false;
if(q1&&String(o.siteUrl||o.site_url||o.site||'').toLowerCase().indexOf(q1)<0)return false;
if(q2&&String(o.promotedUrl||o.targetUrl||o.target_url||o.live_url||o.publishedUrl||'').toLowerCase().indexOf(q2)<0)return false;
if(q3&&String(o.anchor||o.anchorText||o.anchor_text||'').toLowerCase().indexOf(q3)<0)return false;
if(currentOTab!=='all'&&o.status!==currentOTab)return false;
return true;
});
var _rl=document.getElementById('oResultLine');if(_rl)_rl.textContent=sampleOrders.length?('Showing '+filtered.length+' of '+sampleOrders.length+' order'+(sampleOrders.length===1?'':'s')):'';
var el=document.getElementById('ordersList');
if(!el)return;
if(filtered.length===0){
el.innerHTML=sampleOrders.length?'<div style="background:var(--wh);border:1px solid var(--br);border-radius:var(--r);padding:40px 20px;text-align:center"><div style="font-size:40px;margin-bottom:10px">🔍</div><div style="font-size:16px;font-weight:700;color:var(--tx);margin-bottom:6px">No orders match</div><div style="font-size:13px;color:var(--t2);margin-bottom:16px">Try another tab or clear the search filters.</div><button onclick="clearOrderFilters()" style="background:var(--ac);color:#fff;border:none;border-radius:9px;padding:9px 20px;font-size:13px;font-weight:700;cursor:pointer;font-family:inherit">Clear filters</button></div>':'<div style="background:var(--wh);border:1px solid var(--br);border-radius:var(--r);padding:48px 20px;text-align:center"><div style="font-size:44px;margin-bottom:14px">📦</div><div style="font-size:16px;font-weight:700;color:var(--tx);margin-bottom:6px">No orders yet</div><div style="font-size:13px;color:var(--t2)">New orders from buyers will appear here</div></div>';
return;
}
el.innerHTML=filtered.map(function(o){
var sc=statusConfig[o.status]||statusConfig.review;
var actionBtns='';
if(o.status==='acceptance'){
actionBtns='<button class="upl-ord-accept" onclick="acceptOrder(\''+o.id+'\')" style="background:var(--ac);color:#fff;border:none;border-radius:7px;padding:6px 14px;font-size:12px;font-weight:700;cursor:pointer;font-family:inherit;transition:all .2s">✓ Accept</button><button class="upl-ord-reject" onclick="rejectOrder(\''+o.id+'\')" style="background:#fef2f2;border:1px solid #fecaca;color:#ef4444;border-radius:7px;padding:6px 14px;font-size:12px;font-weight:700;cursor:pointer;font-family:inherit;margin-left:6px">✕ Reject</button>';
} else if(o.status==='progress'||o.status==='improvement'){
actionBtns='<button class="upl-ord-submit" onclick="markDone(\''+o.id+'\')" style="background:#16a34a;color:#fff;border:none;border-radius:7px;padding:6px 14px;font-size:12px;font-weight:700;cursor:pointer;font-family:inherit">🔗 Submit Live Link</button>';
}
return '<div class="upl-ord-card" style="background:var(--wh);border:1px solid var(--br);border-radius:var(--r);margin-bottom:12px;overflow:hidden;transition:box-shadow .2s" onmouseover="this.style.boxShadow=\'0 4px 16px rgba(0,0,0,.07)\'" onmouseout="this.style.boxShadow=\'none\'">' +
'<div style="padding:12px 20px;border-bottom:1px solid #f1f5f9;background:#fafbff;display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:8px">'+
'<div style="display:flex;align-items:center;gap:10px">'+
'<span style="font-size:12px;font-weight:500;color:var(--mu)">'+_ordEscP(/link insertion/i.test(String(o.type||o.service||o.service_type||''))?'Link Insertion':'Guest Post')+'</span>'+
(o.buyerVerified ? '<span style="background:#fef9c3;color:#92400e;border:1px solid #fbbf24;border-radius:5px;padding:2px 8px;font-size:10px;font-weight:700;margin-left:6px">👑 Verified Client</span>' : '')+
'</div>'+
'<div style="display:flex;align-items:center;gap:8px">'+
'<span class="upl-ord-status" style="background:'+sc.bg+';color:'+sc.color+';font-size:12px;font-weight:700;padding:5px 14px;border-radius:100px">'+sc.icon+' '+sc.label+'</span>'+
'<button class="upl-ord-chat" onclick="openChat(\''+o.id+'\')" title="Chat'+(o.status==='completed'||o.status==='rejected'?' (closed — read only)':'')+'" style="background:#f0f4ff;border:1px solid #c7d7ff;color:var(--ac);border-radius:7px;width:32px;height:32px;cursor:pointer;font-size:15px;display:flex;align-items:center;justify-content:center;position:relative">💬'+(o.unreadChat?'<span style="position:absolute;top:-6px;right:-6px;min-width:18px;height:18px;padding:0 4px;border-radius:100px;background:#ef4444;color:#fff;border:2px solid #fff;font-size:10px;font-weight:800;display:flex;align-items:center;justify-content:center;box-sizing:border-box">'+(typeof o.unreadChat==='number'?o.unreadChat:'')+'</span>':'')+'</button>'+
'<button class="upl-ord-details-btn" onclick="openOrderDetail(\''+o.id+'\')" title="Details" style="background:#f1f5f9;border:1px solid var(--br);color:var(--t2);border-radius:7px;width:32px;height:32px;cursor:pointer;font-size:15px;display:flex;align-items:center;justify-content:center">•••</button>'+
'</div>'+
'</div>'+
'<div class="upl-ord-grid" style="padding:16px 20px;display:grid;grid-template-columns:1fr 1fr 1fr 1fr auto;gap:18px;align-items:start">'+
'<div>'+
'<div style="font-size:10px;font-weight:700;color:var(--mu);text-transform:uppercase;letter-spacing:.6px;margin-bottom:5px">Order ID</div>'+
 '<div style="font-size:15px;font-weight:800;color:var(--ac)">'+(window.UplOrderId ? UplOrderId.display(o) : (o.tracking_id||o.order_id||o.id||o.taskId||''))+'</div>'+
'<div style="font-size:11px;color:var(--mu);margin-top:3px">'+_ordEscP(o.date||'')+'</div>'+
'</div>'+
'<div>'+
'<div style="font-size:10px;font-weight:700;color:var(--mu);text-transform:uppercase;letter-spacing:.6px;margin-bottom:5px">Your Site</div>'+
'<div style="word-break:break-all">'+_ordLinkP(o.siteUrl||o.site_url||o.site||'—',14)+'</div>'+
'</div>'+
'<div>'+
'<div style="font-size:10px;font-weight:700;color:var(--mu);text-transform:uppercase;letter-spacing:.6px;margin-bottom:5px">Anchor Text</div>'+
'<div style="font-size:13px;color:var(--tx);word-break:break-word">'+_ordEscP(o.anchor||o.anchorText||o.anchor_text||'—')+'</div>'+
'</div>'+
'<div>'+
'<div style="font-size:10px;font-weight:700;color:var(--mu);text-transform:uppercase;letter-spacing:.6px;margin-bottom:5px">Target Link</div>'+
'<div style="line-height:1.4">'+_ordLinkP(o.promotedUrl||o.targetUrl||o.target_url||'—',13)+'</div>'+
'</div>'+
'<div style="text-align:right">'+
'<div style="font-size:10px;font-weight:700;color:var(--mu);text-transform:uppercase;letter-spacing:.6px;margin-bottom:5px">Price</div>'+
'<div style="font-family:Manrope,sans-serif;font-size:24px;font-weight:900;color:var(--tx)">$'+_ordEscP(o.price!=null?o.price:'—')+'</div>'+
'</div>'+
'</div>'+
(function(){var di=orderDeadlineInfo(o);var extra='';
if(o.status==='improvement') extra='<div style="padding:0 20px 10px"><div style="background:#fff7ed;border:1px solid #fed7aa;border-radius:8px;padding:9px 14px;font-size:12.5px;color:#9a3412">📝 Improvement requested ('+(o.improvementCount||o.improvement_count||0)+'/3 used) — fix it and resubmit the live link for approval.</div></div>';
if(o.status==='completed') extra='<div style="padding:0 20px 10px"><div style="background:#f0fdf4;border:1px solid #bbf7d0;border-radius:8px;padding:9px 14px;font-size:12.5px;color:#166534">🛡️ 12-month link guarantee'+(o.link_guarantee_until?(' until '+fmtDateShort(o.link_guarantee_until)):'')+' — if this link is removed within 12 months, you must recover it.</div></div>';
if(!di) return extra;
var bg=di.kind==='reminder'?'#fef2f2':(di.kind==='acceptance'?'#fffbeb':'#eff6ff');
var bd=di.kind==='reminder'?'#fecaca':(di.kind==='acceptance'?'#fde68a':'#bfdbfe');
var tc=di.kind==='reminder'?'#b91c1c':(di.kind==='acceptance'?'#92400e':'#1d4ed8');
return '<div style="padding:0 20px 10px"><div style="background:'+bg+';border:1px solid '+bd+';border-radius:8px;padding:9px 14px;font-size:12.5px;font-weight:700;color:'+tc+'">'+di.text+'</div></div>'+extra;})()+(actionBtns?'<div class="upl-ord-foot">'+actionBtns+'</div>':'')+
(o.notes?'<div style="padding:0 20px 14px"><div style="background:#fef3c7;border:1px solid #fde68a;border-radius:8px;padding:9px 14px;font-size:12.5px;color:#92400e;display:flex;align-items:flex-start;gap:8px"><span>📌</span><span>'+o.notes+'</span></div></div>':'')+
'</div>';
}).join('');
}
async function acceptOrder(id){
  var o = sampleOrders.find(function(x){ return x.id===id; });
  if(!o) return;
  if(Date.now()-_orderStart(o) > 3*_DAY_MS){ processOrderDeadlines(); renderOrders(); toast('❌ Acceptance time over — order auto-rejected after 3 days.','#ef4444'); return; }
  o.acceptedAt=new Date().toISOString(); o.accepted_at=o.acceptedAt;
  o.deadline=new Date(Date.now()+10*_DAY_MS).toISOString();
  sampleOrders = OrderManager.updateStatus(sampleOrders, id, 'progress', 'Order accepted by publisher — 10 days to submit the live link');
  renderOrders(); updateBalance();
  toast('✅ Order accepted! In Progress — you have 10 days to submit the live link.','#16a34a');
}

async function rejectOrder(id){
  if(!confirm('Reject this order? Buyer will be refunded.')) return;
  var o = sampleOrders.find(function(x){ return x.id===id; });
  if(!o) return;
  var reason = prompt('Reason for rejection (required — buyer will see this reason):');
  if(reason===null) return;
  reason=String(reason).trim();
  if(reason.split(/\s+/).filter(Boolean).length<3){ alert('Please write a valid reason (at least 3 words). Buyer will see this reason.'); return; }
  o.rejectReason=reason;
  sampleOrders = OrderManager.updateStatus(sampleOrders, id, 'rejected', reason);
  renderOrders(); updateBalance();
  toast('Order rejected. Buyer has been refunded.','#64748b');
}

function markDone(id){
  // Open the order so the live URL goes through the link check (red error if wrong).
  openOrderDetail(id);
  setTimeout(function(){ var i=document.getElementById('odPublishedUrl'); if(i) i.focus(); }, 150);
}
var currentOrderId = null;
function _odEsc(v){return String(v==null?'':v).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;');}
function _odRejectReason(o){
 var raw=String(o.rejectReason||o.rejection_reason||'').trim();
 if(!raw && o.statusHistory){ for(var i=o.statusHistory.length-1;i>=0;i--){ if(o.statusHistory[i].status==='rejected'&&o.statusHistory[i].note){raw=String(o.statusHistory[i].note).trim();break;} } }
 var created=o.createdAt?new Date(o.createdAt).getTime():0;
 var accepted=(o.acceptedAt||o.accepted_at)?new Date(o.acceptedAt||o.accepted_at).getTime():0;
 var ended=o.updatedAt?new Date(o.updatedAt).getTime():0;
 if(/auto[- ]?reject/i.test(raw)) return {auto:true,text:'Auto-rejected by the system — '+raw.replace(/^auto[- ]?rejected[:\s-]*/i,'')};
 if(raw && !/^publisher rejected( the order)?\.?$/i.test(raw) && !/^order rejected by publisher\.?$/i.test(raw))
   return {auto:false,text:'Rejected by the publisher — '+raw};
 if(accepted && ended && ended-accepted>10*864e5) return {auto:true,text:'Auto-rejected by the system — live link was not submitted within 10 days of accepting.'};
 if(!accepted && created && ended && ended-created>3*864e5) return {auto:true,text:'Auto-rejected by the system — order was not accepted within 3 days.'};
 if(!accepted && created && Date.now()-created>3*864e5 && !raw) return {auto:true,text:'Auto-rejected by the system — order was not accepted within 3 days.'};
 return {auto:false,text:'Rejected by the publisher (no reason was given by the publisher).'};
}
function _odBannerChips(o){
 var b=document.getElementById('odBanner'), chips=document.getElementById('odChips');
 var day=864e5, now=Date.now();
 var created=o.createdAt?new Date(o.createdAt).getTime():0;
 var accepted=(o.acceptedAt||o.accepted_at)?new Date(o.acceptedAt||o.accepted_at).getTime():0;
 function show(bg,bd,col,html){ if(b){b.style.display='block';b.style.background=bg;b.style.border='1px solid '+bd;b.style.color=col;b.innerHTML=html;} }
 if(b){b.style.display='none';b.innerHTML='';}
 if(o.status==='rejected'){ var r=_odRejectReason(o);
   show('#fef2f2','#fecaca','#991b1b','<div style="font-size:11px;text-transform:uppercase;letter-spacing:.6px;margin-bottom:3px">❌ Rejection Reason'+(r.auto?' · Auto-Rejected':' · Publisher')+'</div>'+_odEsc(r.text)+'<div style="font-size:12px;margin-top:4px">Buyer has been refunded. This order is closed.</div>');
 } else if(o.status==='acceptance'){
   var left=created?Math.ceil((created+3*day-now)/day):0;
   show('#fffbeb','#fde68a','#92400e','⏳ <strong>Accept or reject within 3 days</strong>'+(left>0?' — '+left+' day'+(left>1?'s':'')+' left.':' — deadline passed.')+' After accepting, submit the live link within 10 days. Auto-rejection decreases your completion rate.');
 } else if(o.status==='progress'||o.status==='improvement'){
   var dl=o.deadline?new Date(o.deadline).getTime():(accepted?accepted+10*day:0);
   var dlLeft=dl?Math.ceil((dl-now)/day):0;
   show('#eff6ff','#bfdbfe','#1e40af',(o.status==='improvement'?'📝 <strong>Improvement requested</strong> — fix and resubmit the live link.':'⚙️ <strong>In Progress</strong> — publish and submit the live link.')+(dl?' Deadline: <strong>'+fmtDate(new Date(dl).toISOString())+'</strong>'+(dlLeft>0?' ('+dlLeft+' day'+(dlLeft>1?'s':'')+' left)':' (overdue)')+'.':''));
 } else if(o.status==='approval'){
   show('#faf5ff','#e9d5ff','#6b21a8','✋ <strong>Waiting for buyer approval</strong> — live link submitted'+(o.publishedUrl||o.live_url?': <a href="'+_odEsc(o.publishedUrl||o.live_url)+'" target="_blank" rel="noopener" style="color:#2563eb">'+_odEsc(o.publishedUrl||o.live_url)+'</a>':'')+'.');
 } else if(o.status==='completed'||o.status==='guarantee'){
   show('#f0fdf4','#bbf7d0','#166534','✅ <strong>Completed</strong>'+(o.link_guarantee_until?' — link guarantee until <strong>'+fmtDateShort(o.link_guarantee_until)+'</strong> (12 months).':'.')+' Keep the link live during the guarantee period.');
 }
 if(chips){
   var c=[];
   function chip(t){c.push('<span style="background:#f1f5f9;border:1px solid #e2e8f0;border-radius:100px;padding:4px 12px;font-size:12px;color:#334155">'+t+'</span>');}
   chip('📄 '+_odEsc(o.contentSize||'500 words')); if(o.specialTopic&&o.specialTopic!=='No') chip('🎯 Topic: '+_odEsc(o.specialTopic));
   if(o.da||o.dr) chip('DA '+_odEsc(o.da||'—')+' · DR '+_odEsc(o.dr||'—'));
   if(accepted) chip('✓ Accepted '+fmtDateShort(new Date(accepted).toISOString()));
   if(o.deadline && (o.status==='progress'||o.status==='improvement')) chip('📅 Deadline '+fmtDateShort(o.deadline));
   var imp=parseInt(o.improvementCount||o.improvement_count||0);
   if(imp>0) chip('📝 Improvements '+imp+' / 3');
   if(o.link_guarantee_until&&(o.status==='completed'||o.status==='guarantee')) chip('🛡️ Guarantee till '+fmtDateShort(o.link_guarantee_until));
   chips.innerHTML=c.join('');
 }
}

function openOrderDetail(id){
var o = sampleOrders.find(function(x){return x.id===id;});
if(!o) return;
currentOrderId = id;
var sc = statusConfig[o.status]||statusConfig.review;
document.getElementById('odType').textContent = /link insertion/i.test(String(o.serviceType||o.type||o.service||''))?'Link Insertion':'Guest Post';
// Show verified client badge in order detail
var odVB = document.getElementById('odVerifiedBadge');
if(odVB) odVB.style.display = o.buyerVerified ? 'inline' : 'none';
document.getElementById('odService').textContent = (o.taskId||o.id||'')+' · '+fmtDate(o.createdAt); var _pill=document.getElementById('odStatusPill'); if(_pill)_pill.innerHTML='<span style="background:'+sc.bg+';color:'+sc.color+';font-size:12px;padding:4px 12px;border-radius:100px;white-space:nowrap">'+sc.icon+' '+sc.label+'</span>'; _odBannerChips(o);
document.getElementById('odId').textContent = o.taskId;
document.getElementById('odDate').textContent = fmtDate(o.createdAt);
document.getElementById('odSite').innerHTML = (typeof _ordLinkP==='function')?_ordLinkP(o.siteUrl,13):o.siteUrl;
document.getElementById('odPromoted').innerHTML = (typeof _ordLinkP==='function')?_ordLinkP(o.promotedUrl||o.targetUrl||o.target_url,12):(o.promotedUrl||'');
document.getElementById('odAnchor').textContent = o.anchor;
document.getElementById('odPrice').textContent = '$'+o.price;
document.getElementById('odSize').textContent = o.contentSize||'500 words';
document.getElementById('odTopic').textContent = o.specialTopic||'No';
document.getElementById('odStatusLabel').innerHTML = '<span style="background:'+sc.bg+';color:'+sc.color+';font-size:12px;font-weight:700;padding:4px 12px;border-radius:100px">'+sc.icon+' '+sc.label+'</span>';
document.getElementById('odReqs').textContent = o.requirements||'No special requirements.';
// Article link
var lb = document.getElementById('odLinkBox');
var la = document.getElementById('odLink');
var laOpen = document.getElementById('odLinkOpen');
if(o.articleLink){
lb.style.display='flex';
la.href = o.articleLink;
la.textContent = o.articleLink;
if(laOpen){ laOpen.href=o.articleLink; }
} else {
lb.style.display='none';
}
// Published URL section
var pubSec = document.getElementById('odPublishedSection');
var pubInput = document.getElementById('odPublishedUrl');
if(o.status==='completed'||o.status==='approval'||o.status==='guarantee'||o.status==='progress'||o.status==='improvement'){
if(pubSec) pubSec.style.display='block';
if(pubInput){ pubInput.value = o.publishedUrl||o.live_url||''; pubInput.style.borderColor='#e2e8f0'; pubInput.style.boxShadow='none'; }
var _lc=document.getElementById('odLinkCheckMsg'); if(_lc){ _lc.style.display='none'; _lc.innerHTML=''; }
} else {
if(pubSec) pubSec.style.display='none';
}
// Status history
var hist = document.getElementById('odHistory');
if(hist && o.statusHistory && o.statusHistory.length){
var hconf = {
acceptance:{label:'Your Acceptance',color:'#d97706',bg:'#fef3c7'},
review:{label:'Task Review',color:'#4f7cff',bg:'#e0e7ff'},
progress:{label:'In Progress',color:'#2563eb',bg:'#dbeafe'},
approval:{label:'Approval',color:'#9333ea',bg:'#f3e8ff'},
improvement:{label:'Improvement',color:'#d97706',bg:'#fef3c7'},
guarantee:{label:'Guarantee',color:'#0369a1',bg:'#e0f2fe'},
completed:{label:'Completed',color:'#16a34a',bg:'#dcfce7'},
rejected:{label:'Rejected',color:'#ef4444',bg:'#fee2e2'},
};
hist.innerHTML = o.statusHistory.slice().reverse().map(function(h){
var hc = hconf[h.status]||{label:h.status,color:'#64748b',bg:'#f1f5f9'};
return '<div style="display:flex;align-items:flex-start;gap:12px;padding:8px 12px;background:#f8faff;border-radius:8px;border:1px solid #e2e8f0">'+
'<span style="background:'+hc.bg+';color:'+hc.color+';font-size:11px;font-weight:700;padding:3px 10px;border-radius:100px;white-space:nowrap;flex-shrink:0">'+hc.label+'</span>'+
'<div style="flex:1">'+
(h.note?'<div style="font-size:12px;color:#475569">'+_odEsc(h.note)+'</div>':'')+'</div>'+
'<div style="font-size:11px;color:#94a3b8;white-space:nowrap;flex-shrink:0">'+fmtDate(h.timestamp)+'</div>'+
'</div>';
}).join('');
} else if(hist){
hist.innerHTML='<div style="font-size:12px;color:#94a3b8">No history yet.</div>';
}
// Article content
var ab = document.getElementById('odArticleBox');
var _as=document.getElementById('odArticleSection'); if(_as)_as.style.display='block';
var _ro=(o.status==='rejected'||o.status==='completed'||o.status==='guarantee');
ab.contentEditable=_ro?'false':'true';
if(o.articleContent){ ab.innerHTML=o.articleContent; ab.removeAttribute('data-empty'); }
else if(o.articleLink){ ab.innerHTML='<span style="color:#64748b">Client sent the article as a document — open the doc link above to read it.</span>'; ab.setAttribute('data-empty','1'); }
else if(_ro){ ab.innerHTML='<span style="color:#94a3b8">No article was sent with this order.</span>'; ab.setAttribute('data-empty','1'); }
else { ab.innerHTML=''; ab.removeAttribute('data-empty'); }
ab.onfocus=function(){ if(ab.getAttribute('data-empty')&&ab.contentEditable==='true'){ab.innerHTML='';ab.removeAttribute('data-empty');} };
updateWordCount();
// Show/hide action buttons based on status
var actions = document.getElementById('odActions');
var acceptBtn = document.getElementById('odAcceptBtn');
var rejectBtn = document.getElementById('odRejectBtn');
if(o.status==='acceptance'){
actions.style.display='flex';
acceptBtn.style.display='flex';
rejectBtn.style.display='flex';
} else if(o.status==='progress'||o.status==='improvement'){
actions.style.display='flex';
acceptBtn.textContent = o.status==='improvement'?'↻ Resubmit':'✓ Mark as Done';
acceptBtn.style.background = o.status==='improvement'?'#d97706':'#16a34a';
acceptBtn.onclick = o.status==='improvement'?function(){odResubmit();}:function(){odMarkDone();};
rejectBtn.style.display='none';
} else {
actions.style.display='none';
}
var scrollW=window.innerWidth-document.documentElement.clientWidth;
document.body.style.paddingRight=scrollW+'px';
document.body.style.overflow='hidden';
document.documentElement.style.overflow='hidden';
document.getElementById('orderDetailModal').style.display='flex';
}
function closeOrderDetail(){
var m=document.getElementById('orderDetailModal');
m.style.display='none';
document.documentElement.style.overflow='';
document.body.style.overflow='';
document.body.style.paddingRight='';
currentOrderId=null;
}
function saveArticleContent(){
if(!currentOrderId) return;
var _abx=document.getElementById('odArticleBox'); var content=_abx.getAttribute('data-empty')?'':_abx.innerHTML;
sampleOrders = OrderManager.saveContent(sampleOrders, currentOrderId, content);
}
function savePublishedUrl(){
if(!currentOrderId) return;
var url = document.getElementById('odPublishedUrl').value.trim();
sampleOrders = OrderManager.saveContent(sampleOrders, currentOrderId, null, url);
toast('🌐 Published URL saved!','#16a34a');
}
// sendForApproval defined in new JS block above
async function odAccept(){
if(!currentOrderId) return;
saveArticleContent();
var oid=currentOrderId;
closeOrderDetail();
await acceptOrder(oid);
notifyBuyerOrderEvent('publisher_order_accepted',sampleOrders.find(function(x){return x.id===oid;}));
}
function odReject(){
if(!currentOrderId) return;
var _o=sampleOrders.find(function(x){return x.id===currentOrderId;});
var _reason=prompt('Reason for rejection (required — buyer will see this reason):');
if(_reason===null) return;
_reason=String(_reason).trim();
if(_reason.split(/\s+/).filter(Boolean).length<3){ alert('Please write a valid reason (at least 3 words). Buyer will see this reason.'); return; }
if(_o)_o.rejectReason=_reason;
sampleOrders = OrderManager.updateStatus(sampleOrders, currentOrderId, 'rejected', _reason);
closeOrderDetail();
renderOrders();
toast('Order rejected and recorded.','#ef4444');
}
async function odMarkDone(){ await sendForApproval(); }
async function odResubmit(){ await sendForApproval(); }
function odFormat(cmd){
document.getElementById('odArticleBox').focus();
document.execCommand(cmd,false,null);
updateWordCount();
}
function copyArticle(){
var box = document.getElementById('odArticleBox');
var text = box.getAttribute('data-empty')?'':(box.innerText||box.textContent);
navigator.clipboard.writeText(text).then(function(){
toast('📋 Article copied to clipboard!','#16a34a');
});
}
function updateWordCount(){
var box = document.getElementById('odArticleBox');
var text = box.getAttribute('data-empty')?'':(box.innerText||box.textContent||'').trim();
var words = text ? text.split(/\s+/).filter(Boolean).length : 0;
var wc = document.getElementById('odWordCount');
if(wc) wc.textContent = words+' words';
// Auto-save content
if(currentOrderId && text){
clearTimeout(window._autoSaveTimer);
window._autoSaveTimer = setTimeout(function(){
saveArticleContent();
}, 1500);
}
}
document.addEventListener('DOMContentLoaded',function(){
var ab=document.getElementById('odArticleBox');
if(ab) ab.addEventListener('input',updateWordCount);
// Bind profile avatar click
var av = document.getElementById('profileAvatar');
if(av){
av.addEventListener('click', function(e){
e.stopPropagation();
toggleProfileMenu();
});
}
// Close menu on outside click
document.addEventListener('click', function(e){
var menu = document.getElementById('profileMenu');
var av2 = document.getElementById('profileAvatar');
if(menu && av2 && !av2.contains(e.target) && !menu.contains(e.target)){
menu.style.display='none';
}
});
});
function resubmit(id){ markDone(id); }
function toast(msg,bg){
var el=document.createElement('div');
el.setAttribute('style','position:fixed;bottom:24px;right:24px;background:'+bg+';color:#fff;padding:14px 20px;border-radius:10px;font-size:14px;font-weight:700;z-index:9999;box-shadow:0 8px 24px rgba(0,0,0,.2);max-width:320px;line-height:1.5');
el.textContent=msg;
document.body.appendChild(el);
setTimeout(function(){el.remove();},3000);
}

;
/* publisher inline block 554406 */

// ── CHANGE PASSWORD FLOW ──
function openChangePassword(){
if(window.openPasswordSecurity&&window.__uplPasswordSecurity){window.openPasswordSecurity();return;}
if(window.showToast)showToast('Secure verification is loading. Please try again in a moment.');
}
function closeChangePass(){
document.getElementById('changePassModal').style.display='none';
}
function toggleEyeEl(el,id){
var inp=document.getElementById(id);
if(!inp) return;
inp.type = inp.type==='password'?'text':'password';
}
function showPassStrengthEl(pass,barId,txtId){
var bar=document.getElementById(barId);
var txt=document.getElementById(txtId);
if(!bar) return;
if(!pass){ bar.style.width='0%'; if(txt) txt.textContent=''; return; }
var score=0;
if(pass.length>=8) score++;
if(/[A-Z]/.test(pass)) score++;
if(/[a-z]/.test(pass)) score++;
if(/[0-9]/.test(pass)) score++;
if(/[^A-Za-z0-9]/.test(pass)) score++;
var colors=['#ef4444','#f97316','#f59e0b','#84cc16','#00c27a'];
bar.style.width=(score/5*100)+'%';
bar.style.background=colors[score-1]||'#e5e7eb';
if(txt){
var labels=['Too weak','Weak','Fair','Strong','Very strong'];
var err=null;
if(pass.length<10) err='Min 10 characters required';
else if(!/[A-Z]/.test(pass)) err='Add uppercase letter (A-Z)';
else if(!/[a-z]/.test(pass)) err='Add lowercase letter (a-z)';
else if(!/[0-9]/.test(pass)) err='Add a number (0-9)';
else if(!/[^A-Za-z0-9]/.test(pass)) err='Add special character (!@#$%)';
if(err){ txt.textContent=err; txt.style.color='#ef4444'; }
else { txt.textContent=labels[score-1]||''; txt.style.color=colors[score-1]; }
}
}
async function verifyOldPassword(){
/* Strict rule: legacy login-detail change disabled. */
if(window.showToast)showToast('Please use the secure verification in Settings.');return;
var oldPass = document.getElementById('cpOldPass').value;
var errEl = document.getElementById('cpOldErr');
if(!oldPass){ errEl.textContent='Please enter your current password'; return; }
var uid = localStorage.getItem('uplyncio_currentUid')||'';
var user = JSON.parse(localStorage.getItem('uplyncio_data_'+uid)||'{}');
var email = user.email || localStorage.getItem('uplyncio_settings') && JSON.parse(localStorage.getItem('uplyncio_settings')).settEmail || '';
errEl.textContent='Verifying...'; errEl.style.color='#64748b';
try{
var r = await fetch('/api/auth',{method:'POST',headers:{'Content-Type':'application/json'},
body:JSON.stringify({action:'login',email:email,password:oldPass})});
var res = await r.json();
if(res.error){
errEl.textContent='⚠ Incorrect password. Please try again.'; errEl.style.color='#ef4444';
document.getElementById('cpOldPass').style.borderColor='#ef4444';
} else {
errEl.textContent='';
document.getElementById('cpStep1').style.display='none';
document.getElementById('cpStep2').style.display='block';
setTimeout(function(){ document.getElementById('cpNewPass').focus(); },200);
}
} catch(e){
errEl.textContent='Connection error. Try again.'; errEl.style.color='#ef4444';
}
}
async function submitNewPasswordSecure(){
/* Strict rule: legacy login-detail change disabled. */
if(window.showToast)showToast('Please use the secure verification in Settings.');return;
var newPass = document.getElementById('cpNewPass').value;
var confPass = document.getElementById('cpConfPass').value;
var errEl = document.getElementById('cpNewErr');
if(!newPass){ errEl.textContent='Please enter a new password'; return; }
var uid = localStorage.getItem('uplyncio_currentUid')||'';
var user = JSON.parse(localStorage.getItem('uplyncio_data_'+uid)||'{}');
// Validate strength
if(newPass.length<10){ errEl.textContent='Min 10 characters required'; return; }
if(!/[A-Z]/.test(newPass)){ errEl.textContent='Add uppercase letter (A-Z)'; return; }
if(!/[a-z]/.test(newPass)){ errEl.textContent='Add lowercase letter (a-z)'; return; }
if(!/[0-9]/.test(newPass)){ errEl.textContent='Add a number (0-9)'; return; }
if(!/[^A-Za-z0-9]/.test(newPass)){ errEl.textContent='Add special character (!@#$%)'; return; }
if(newPass!==confPass){ errEl.textContent='Passwords do not match'; return; }
errEl.textContent='Updating...'; errEl.style.color='#64748b';
try{
var r = await fetch('/api/auth',{method:'POST',headers:{'Content-Type':'application/json'},
body:JSON.stringify({action:'change_password',userId:uid,newPassword:newPass})});
var res = await r.json();
if(res.success){
closeChangePass();
showToast('✅ Password updated successfully!');
} else {
errEl.textContent=res.error||'Failed to update password'; errEl.style.color='#ef4444';
}
} catch(e){
errEl.textContent='Connection error. Try again.'; errEl.style.color='#ef4444';
}
}
function openForgotFromSettings(){
closeChangePass();
if(window.openPasswordSecurity&&window.__uplPasswordSecurity){window.openPasswordSecurity();return;}
if(window.showToast)showToast('Secure verification is loading. Please try again in a moment.');
}
function closeSettForgot(){
document.getElementById('settForgotModal').style.display='none';
}
var _sfRecoveryToken='';
async function sfSendCode(){
var email=document.getElementById('sfEmail').value.trim().toLowerCase();
var step2Visible=document.getElementById('sfStep2').style.display!=='none';
var st=step2Visible?document.getElementById('sfCodeErr'):document.getElementById('sfStatus');
if(!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)){st.textContent='Please enter a valid email address';st.style.color='#ef4444';return;}
var btn=document.getElementById('sfSendBtn');
if(btn){btn.textContent='Sending...';btn.disabled=true;}
st.textContent='Sending code...';st.style.color='#64748b';
try{
var res=await UplyncioAuth.recover(email);
if(btn){btn.textContent='Send Code + Link →';btn.disabled=false;}
if(!res.success){st.textContent=res.error||'Could not send reset code';st.style.color='#ef4444';return;}
window._sfEmail=email;_sfRecoveryToken='';
document.getElementById('sfCode').value='';
document.getElementById('sfCodeErr').textContent='';
document.getElementById('sfStep1').style.display='none';
document.getElementById('sfStep2').style.display='block';
document.getElementById('sfStep3').style.display='none';
setTimeout(function(){document.getElementById('sfCode').focus();},150);
}catch(e){
if(btn){btn.textContent='Send Code + Link →';btn.disabled=false;}
st.textContent='Connection error. Try again.';st.style.color='#ef4444';
}
}
async function sfVerifyCode(){
var code=document.getElementById('sfCode').value.replace(/[^0-9]/g,'');
var errEl=document.getElementById('sfCodeErr');
if(code.length!==6&&code.length!==8){document.getElementById('sfCode').classList.add('upl-code-bad','upl-shake');setTimeout(function(){document.getElementById('sfCode').classList.remove('upl-shake');},350);errEl.textContent='❌ Please enter the full code from your email.';errEl.style.color='#ef4444';errEl.style.fontWeight='700';return;}
errEl.textContent='Verifying code...';errEl.style.color='#64748b';
try{
var res=await UplyncioAuth.verifyRecovery(window._sfEmail||'',code);
if(res.success){
_sfRecoveryToken=res.access_token;
document.getElementById('sfCode').classList.remove('upl-code-bad');errEl.textContent='';
document.getElementById('sfStep2').style.display='none';
document.getElementById('sfStep3').style.display='block';
setTimeout(function(){document.getElementById('sfNewPass').focus();},200);
}else{document.getElementById('sfCode').classList.add('upl-code-bad','upl-shake');setTimeout(function(){document.getElementById('sfCode').classList.remove('upl-shake');},350);errEl.textContent='❌ Wrong code. Please check the code in your email and try again.';errEl.style.color='#ef4444';errEl.style.fontWeight='700';}
}catch(e){document.getElementById('sfCode').classList.add('upl-code-bad');errEl.textContent='❌ Connection error. Try again.';errEl.style.color='#ef4444';errEl.style.fontWeight='700';}
}
async function sfSubmitNewPass(){
var p1=document.getElementById('sfNewPass').value;
var p2=document.getElementById('sfConfPass').value;
var errEl=document.getElementById('sfPassErr');
if(p1.length<10){errEl.textContent='Min 10 characters';return;}
if(!/[A-Z]/.test(p1)){errEl.textContent='Add uppercase letter (A-Z)';return;}
if(!/[a-z]/.test(p1)){errEl.textContent='Add lowercase letter (a-z)';return;}
if(!/[0-9]/.test(p1)){errEl.textContent='Add a number';return;}
if(!/[^A-Za-z0-9]/.test(p1)){errEl.textContent='Add special character';return;}
if(p1!==p2){errEl.textContent='Passwords do not match';return;}
if(!_sfRecoveryToken){errEl.textContent='Code verification expired. Please request a new code.';document.getElementById('sfStep3').style.display='none';document.getElementById('sfStep1').style.display='block';return;}
errEl.textContent='Updating password...';errEl.style.color='#64748b';
try{
var res=await UplyncioAuth.updatePassword(_sfRecoveryToken,p1);
if(res.success){
_sfRecoveryToken='';
closeSettForgot();
showToast('✅ Password reset successfully!');
}else{errEl.textContent=res.error||'Failed to update password';errEl.style.color='#ef4444';}
}catch(e){errEl.textContent='Connection error. Try again.';errEl.style.color='#ef4444';}
}
// ── CHANGE EMAIL FLOW ──
var _ceOtpCode = '';
function openChangeEmail(){
if(window.__uplPasswordSecurity){/* password-security.js replaces this with the verified flow */}
if(window.showToast)showToast('Secure verification is loading. Please try again in a moment.');
}
function closeChangeEmail(){
document.getElementById('changeEmailModal').style.display='none';
}
async function sendEmailChangeOtp(){
/* Strict rule: legacy login-detail change disabled. */
if(window.showToast)showToast('Please use the secure verification in Settings.');return;
var uid = localStorage.getItem('uplyncio_currentUid')||'';
var userData = JSON.parse(localStorage.getItem('uplyncio_data_'+uid)||'{}');
var sett = JSON.parse(localStorage.getItem('uplyncio_settings')||'{}');
var email = userData.email || sett.settEmail || '';
if(!email){ document.getElementById('ceOtpStatus').textContent='Email not found. Please re-login.'; return; }
var btn = document.getElementById('ceSendBtn');
if(btn){ btn.textContent='Sending...'; btn.disabled=true; }
document.getElementById('ceOtpStatus').textContent='Sending code to '+email+'...';
try{
var r = await fetch('/api/auth',{method:'POST',headers:{'Content-Type':'application/json'},
body:JSON.stringify({action:'forgot_password',email:email})});
if(btn){ btn.textContent='Resend Code'; btn.disabled=false; }
document.getElementById('ceStep1').style.display='none';
document.getElementById('ceStep2').style.display='block';
document.getElementById('ceStepLabel').textContent='Step 2 of 3 — Enter verification code';
setTimeout(function(){ document.getElementById('ceOtpInput').focus(); },200);
} catch(e){
if(btn){ btn.textContent='Send Verification Code →'; btn.disabled=false; }
document.getElementById('ceOtpStatus').textContent='Error sending code. Try again.';
}
}
async function verifyEmailChangeOtp(){
/* Strict rule: legacy login-detail change disabled. */
if(window.showToast)showToast('Please use the secure verification in Settings.');return;
var code = document.getElementById('ceOtpInput').value.trim();
var errEl = document.getElementById('ceOtpErr');
if(code.length!==6&&code.length!==8){ errEl.textContent='Please enter the complete code from your email'; return; }
var uid = localStorage.getItem('uplyncio_currentUid')||'';
var userData = JSON.parse(localStorage.getItem('uplyncio_data_'+uid)||'{}');
var sett = JSON.parse(localStorage.getItem('uplyncio_settings')||'{}');
var email = userData.email || sett.settEmail || '';
errEl.textContent='Verifying...'; errEl.style.color='#64748b';
try{
var r = await fetch('/api/auth',{method:'POST',headers:{'Content-Type':'application/json'},
body:JSON.stringify({action:'verify_reset_code',email:email,code:code})});
var res = await r.json();
if(res.success){
errEl.textContent='';
document.getElementById('ceStep2').style.display='none';
document.getElementById('ceStep3').style.display='block';
document.getElementById('ceStepLabel').textContent='Step 3 of 3 — Enter new email';
setTimeout(function(){ document.getElementById('ceNewEmail').focus(); },200);
} else {
errEl.textContent='⚠ '+(res.error||'Incorrect code. Try again.'); errEl.style.color='#ef4444';
}
} catch(e){
errEl.textContent='Connection error. Try again.'; errEl.style.color='#ef4444';
}
}
async function submitNewEmail(){
/* Strict rule: legacy login-detail change disabled. */
if(window.showToast)showToast('Please use the secure verification in Settings.');return;
var newEmail = document.getElementById('ceNewEmail').value.trim();
var errEl = document.getElementById('ceNewErr');
if(!newEmail||!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(newEmail)){
errEl.textContent='Please enter a valid email address'; return;
}
var uid = localStorage.getItem('uplyncio_currentUid')||'';
errEl.textContent='Updating...'; errEl.style.color='#64748b';
try{
var r = await fetch('/api/auth',{method:'POST',headers:{'Content-Type':'application/json'},
body:JSON.stringify({action:'change_email',userId:uid,newEmail:newEmail})});
var res = await r.json();
if(res.success){
// Update locally
var sett = JSON.parse(localStorage.getItem('uplyncio_settings')||'{}');
sett.settEmail = newEmail;
localStorage.setItem('uplyncio_settings', JSON.stringify(sett));
var emailEl = document.getElementById('settEmail');
if(emailEl) emailEl.value = newEmail;
closeChangeEmail();
showToast('✅ Email updated successfully!');
} else {
errEl.textContent=res.error||'Failed to update email'; errEl.style.color='#ef4444';
}
} catch(e){
errEl.textContent='Connection error. Try again.'; errEl.style.color='#ef4444';
}
}

;
/* publisher inline block 574541 */

// ── CHAT FILTER ──
async function checkChatFilter(text, orderId) {
try {
var uid = localStorage.getItem('uplyncio_currentUid') || '';
var r = await fetch('/api/chat-filter', {
method: 'POST',
headers: { 'Content-Type': 'application/json' },
body: JSON.stringify({ message: text, senderId: uid, orderId: orderId })
});
return await r.json();
} catch(e) {
return { blocked: false };
}
}
function showChatError(msg, tip) {
var errEl = document.getElementById('chatFilterErr');
if (!errEl) {
errEl = document.createElement('div');
errEl.id = 'chatFilterErr';
errEl.style.cssText = 'position:fixed;bottom:120px;left:50%;transform:translateX(-50%);background:#1a0505;border:1.5px solid #ef4444;border-radius:12px;padding:14px 20px;max-width:400px;width:90%;z-index:99999;animation:fadeIn .2s ease';
document.body.appendChild(errEl);
}
errEl.innerHTML = '<div style="font-size:14px;font-weight:700;color:#ef4444;margin-bottom:6px">' + msg + '</div>'
+ (tip ? '<div style="font-size:12px;color:rgba(255,255,255,.6)">' + tip + '</div>' : '');
errEl.style.display = 'block';
clearTimeout(window._chatErrTimer);
window._chatErrTimer = setTimeout(function() {
if(errEl) errEl.style.display = 'none';
}, 4000);
}
// ── NOTIFICATION SYSTEM ──
var _notifs = [];
function getNotifIcon(type) {
const icons = {
'new_order': '🛒', 'order_accepted': '✅', 'order_delivered': '📦',
'order_cancelled': '❌', 'order_completed': '🎉', 'new_message': '💬',
'site_approved': '🌐', 'site_rejected': '⚠️', 'payment': '💰',
'badge': '👑', 'dispute': '⚖️', 'warning': '🚨', 'system': '🔔'
};
return icons[type] || '🔔';
}
function addNotification(type, title, body, link, key) {
if(key && _notifs.some(function(n){ return n.key === key; })) return;
var notif = {
id: 'n_' + Date.now() + '_' + Math.floor(Math.random()*100000),
key: key || null,
type: type,
title: title,
body: body,
link: link || null,
time: new Date().toISOString(),
read: false
};
_notifs.unshift(notif);
if (_notifs.length > 50) _notifs = _notifs.slice(0, 50);
saveNotifs();
renderNotifDot();
renderNotifList();
}
function saveNotifs() {
var uid = localStorage.getItem('uplyncio_currentUid') || '';
localStorage.setItem('uplyncio_notifs_' + uid, JSON.stringify(_notifs));
}
function loadNotifs() {
var uid = localStorage.getItem('uplyncio_currentUid') || '';
try { _notifs = JSON.parse(localStorage.getItem('uplyncio_notifs_' + uid) || '[]'); }
catch(e) { _notifs = []; }
renderNotifDot();
renderNotifList();
}
function renderNotifDot() {
var dot = document.getElementById('notifDot');
var unread = _notifs.filter(function(n){ return !n.read; }).length;
var hc = document.getElementById('notifUnreadCount');
if (hc) { hc.style.display = unread > 0 ? 'inline-block' : 'none'; hc.textContent = unread; }
if (!dot) return;
if (unread > 0) {
dot.style.display = 'block';
dot.textContent = unread;
} else {
dot.style.display = 'none';
}
}
function renderNotifList() {
var list = document.getElementById('notifList');
if (!list) return;
if (_notifs.length === 0) {
list.innerHTML = '<div style="text-align:center;padding:34px 20px"><div style="font-size:30px;margin-bottom:8px">🔔</div><div style="font-size:13px;color:#64748b">No notifications yet</div></div>';
return;
}
list.innerHTML = _notifs.map(function(n) {
var timeAgo = getTimeAgo(n.time);
var title = String(n.title || 'Notification').replace(/^[\u{1F300}-\u{1FAFF}\u2600-\u27BF\uFE0F\s]+/u, '');
var body = String(n.body || '');
var oidM = (title + ' ' + body).match(/UPL-\d{4}-\d+/);
var oid = oidM ? oidM[0] : '';
if (oid) body = body.replace(new RegExp('^Order ' + oid + '[:\\s]*'), '').trim();
var bg = n.read ? '#fff' : '#fffbeb';
return '<div onclick="clickNotif(\'' + n.id + '\')" style="padding:11px 14px;border-bottom:1px solid #f1f5f9;cursor:pointer;background:' + bg + ';display:flex;gap:10px;align-items:flex-start">'
+ '<div style="width:34px;height:34px;border-radius:50%;background:' + (n.read ? '#f1f5f9' : '#fef3c7') + ';display:flex;align-items:center;justify-content:center;font-size:16px;flex-shrink:0">' + getNotifIcon(n.type) + '</div>'
+ '<div style="flex:1;min-width:0">'
+ '<div style="font-size:13px;font-weight:' + (n.read ? '500' : '600') + ';color:#0f172a;line-height:1.35">' + bellEsc(title) + '</div>'
+ (body ? '<div style="font-size:12px;color:#64748b;line-height:1.45;margin-top:1px;display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden">' + bellEsc(body) + '</div>' : '')
+ '<div style="display:flex;align-items:center;gap:7px;margin-top:5px">'
+ (oid ? '<span style="background:#eff6ff;color:#2f5fe8;border-radius:100px;padding:1px 8px;font-size:10.5px;font-weight:600">' + oid + '</span>' : '')
+ '<span style="font-size:11px;color:#94a3b8">' + timeAgo + '</span>'
+ '</div></div>'
+ (!n.read ? '<div style="width:9px;height:9px;border-radius:50%;background:#ef4444;flex-shrink:0;margin-top:5px"></div>' : '')
+ '</div>';
}).join('');
}
function getTimeAgo(iso) {
var diff = (Date.now() - new Date(iso).getTime()) / 1000;
if (diff < 60) return 'Just now';
if (diff < 3600) return Math.floor(diff/60) + 'm ago';
if (diff < 86400) return Math.floor(diff/3600) + 'h ago';
return Math.floor(diff/86400) + 'd ago';
}
function clickNotif(id) {
var n = _notifs.find(function(x){ return x.id === id; });
if (!n) return;
n.read = true;
if(n.key && n.key.indexOf('db:')===0 && typeof bellDbMarkRead==='function') bellDbMarkRead(n.key.slice(3));
saveNotifs();
renderNotifDot();
renderNotifList();
closeNotifPanel();
var _oidM = (String(n.title||'') + ' ' + String(n.body||'')).match(/UPL-\d{4}-\d+/);
if ((n.type === 'new_message' || /message/i.test(String(n.title||''))) && _oidM && (!n.link || n.link === 'orders')) n.link = 'inbox:' + _oidM[0];
if (n.link) {
if (n.link === 'orders') showOrders();
else if (n.link === 'settings') showSettings();
else if (n.link === 'balance') showBalance();
else if (n.link === 'sites') showMain();
else if (n.link === 'inbox') openInbox();
else if (n.link.indexOf('inbox:')===0){ openInbox(); var _oid=n.link.slice(6); setTimeout(function(){ try{ openInboxChat(_oid); }catch(e){} },150); }
}
}
function toggleNotifPanel() {
var panel = document.getElementById('notifPanel');
if (!panel) return;
if (panel.style.display === 'flex') {
closeNotifPanel();
} else {
panel.style.display = 'flex';
panel.style.flexDirection = 'column';
renderNotifList();
if(typeof bellPoll==='function') bellPoll();
}
}
function closeNotifPanel() {
var panel = document.getElementById('notifPanel');
if (panel) panel.style.display = 'none';
}
function markAllNotifsRead() {
_notifs.forEach(function(n){ if(!n.read && n.key && n.key.indexOf('db:')===0 && typeof bellDbMarkRead==='function') bellDbMarkRead(n.key.slice(3)); n.read = true; });
saveNotifs();
renderNotifDot();
renderNotifList();
}
// Close panel when clicking outside
document.addEventListener('click', function(e) {
var panel = document.getElementById('notifPanel');
var btn = document.getElementById('notifBellBtn');
if (panel && panel.style.display === 'flex' && !panel.contains(e.target) && btn && !btn.contains(e.target)) {
closeNotifPanel();
}
});
// Auto-add notifications when key events happen
function notifyNewOrder(orderId, siteUrl, price) {
addNotification('new_order', 'New Order Received!',
'Order ' + orderId + ' for ' + siteUrl + ' — $' + price, 'orders', 'order:' + orderId + ':new');
}
function notifyOrderCancelled(orderId) {
addNotification('order_cancelled', 'Order Cancelled', 
'Order ' + orderId + ' has been cancelled by the buyer.', 'orders');
}
function notifyNewMessage(buyerName, orderId) {
addNotification('new_message', 'New Message from Buyer',
'You have an unread message on order ' + orderId + '. Tap to reply.', 'inbox:' + orderId);
}
function notifyPayment(amount) {
addNotification('payment', 'Payment Received!',
'$' + amount + ' has been added to your wallet balance.', 'balance');
}
function notifySiteApproved(siteUrl) {
addNotification('site_approved', 'Site Approved!',
siteUrl + ' is now live on the marketplace.', 'sites');
}
function notifySiteRejected(siteUrl, reason) {
addNotification('site_rejected', 'Site Needs Review',
siteUrl + ' — ' + (reason || 'Please check requirements.'), 'sites');
}
function notifyBadge(badge) {
addNotification('badge', 'Badge Earned! ' + badge,
'Congratulations! You earned a new achievement.', null);
}
// Load on startup
loadNotifs();


// ── LINK REMOVAL CASES (15 Dec 2026) ──
// Link remove -> bell + email + banner, 3 din restore deadline.
// Restore na ho to amount balance se cut (minus allowed);
// future completed orders pehle minus cover karte hain kyunke
// deduction har balance calculation se minus hoti hai.
window._linkCases = [];
window._linkDeductedTotal = 0;
async function loadLinkRemovalCases(){
  try{
    var idn = bellIdentity();
    var ors = [];
    if(/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(idn.uid||'')) ors.push('publisher_id.eq.'+idn.uid);
    if(idn.email) ors.push('publisher_email.eq.'+idn.email);
    if(!ors.length) return;
    var r = await fetch(_SB_URL2+'/rest/v1/link_removal_cases?select=*&or='+encodeURIComponent('('+ors.join(',')+')')+'&order=created_at.desc&limit=50',{headers:bellHeaders()});
    var rows = await r.json();
    if(!Array.isArray(rows)) return;
    window._linkCases = rows;
    window._linkDeductedTotal = rows.filter(function(c){return c.status==='deducted';})
      .reduce(function(s,c){return s+(Number(c.amount)||0);},0);
    renderLinkRemovalBanner();
    if(typeof updateBalance==='function') updateBalance();
    var bp=document.getElementById('balancePage');
    if(bp && bp.style.display!=='none' && typeof renderBalancePage==='function') renderBalancePage();
  }catch(e){}
}
function renderLinkRemovalBanner(){
  var box=document.getElementById('linkRemovalBanner'); if(!box) return;
  var open=(window._linkCases||[]).filter(function(c){return c.status==='notified'||c.status==='restore_claimed';});
  if(!open.length){ box.style.display='none'; box.innerHTML=''; return; }
  box.style.display='block';
  box.innerHTML=open.map(function(c){
    var dl=new Date(c.deadline_at);
    var left=Math.max(0,Math.ceil((dl-Date.now())/86400000));
    return '<div style="background:#fef2f2;border:1px solid #fecaca;border-radius:14px;padding:16px 20px;margin-bottom:12px">'
      +'<div style="font-size:14px;font-weight:800;color:#b91c1c">⚠️ Link removed — restore within '+left+' day'+(left===1?'':'s')+' or $'+Number(c.amount||0).toFixed(2)+' will be deducted</div>'
      +'<div style="font-size:12.5px;color:#7f1d1d;margin-top:5px;line-height:1.6">Order <strong>'+bellEsc(c.order_ref)+'</strong> on <strong>'+bellEsc(c.site_url||'')+'</strong> — the published link is no longer live. Restore it by <strong>'+dl.toLocaleString('en-GB')+'</strong>. If it is not live by then, <strong>$'+Number(c.amount||0).toFixed(2)+'</strong> will be deducted from your balance. If your balance goes negative, your future earnings will first cover it.</div>'
      +(c.live_url?'<div style="font-size:12px;margin-top:6px">Published URL: <a href="'+bellEsc(c.live_url)+'" target="_blank" rel="noopener" style="color:#b91c1c;font-weight:700">'+bellEsc(c.live_url)+'</a></div>':'')
      +(c.status==='notified'
        ? '<button onclick="claimLinkRestored(\''+c.id+'\',this)" style="margin-top:10px;background:#16a34a;color:#fff;border:none;border-radius:9px;padding:9px 18px;font-size:13px;font-weight:800;cursor:pointer;font-family:inherit">✅ I restored the link</button>'
        : '<div style="margin-top:10px;font-size:12.5px;font-weight:700;color:#92400e">⏳ Restore claimed — admin verification pending. Deduction will not run while verification is pending.</div>')
      +'</div>';
  }).join('');
}
async function claimLinkRestored(id,btn){
  btn.disabled=true; btn.textContent='…';
  try{
    var h=bellHeaders(); h['Prefer']='return=minimal';
    var r=await fetch(_SB_URL2+'/rest/v1/link_removal_cases?id=eq.'+encodeURIComponent(id),
      {method:'PATCH',headers:h,body:JSON.stringify({status:'restore_claimed',updated_at:new Date().toISOString()})});
    if(!r.ok) throw new Error('HTTP '+r.status);
    toast('✅ Restore claim bhej diya — admin verify karega, deduction ruk gayi hai.','#16a34a');
    loadLinkRemovalCases();
  }catch(e){ toast('⚠️ '+e.message,'#ef4444'); btn.disabled=false; btn.textContent='✅ I restored the link'; }
}
setTimeout(loadLinkRemovalCases,1500);
setInterval(loadLinkRemovalCases,120000);

// ── BELL POLLING ENGINE (13 Dec 2026) ──
// Har publisher account: site approve/reject, new order, order update aur
// client message bell par show hota hai. Sources: publisher_sites + orders
// (status change snapshot se) aur notifications table (buyer/admin insert).
var _bellBusy = false, _bellUuid = null;
function bellEsc(s){ return window.escapeHtml ? escapeHtml(String(s==null?'':s)) : String(s==null?'':s); }
function bellIdentity(){
  var uid = localStorage.getItem('uplyncio_currentUid') || '';
  var user = {}; try{ user = JSON.parse(localStorage.getItem('uplyncio_user')||'{}'); }catch(e){}
  return { uid: uid, email: (user.email||'').toLowerCase(), name: user.name||'Publisher' };
}
function bellHeaders(){
  var token=''; try{ token = localStorage.getItem('uplyncio_access_token')||''; }catch(e){}
  return {'apikey':_SB_KEY2,'Authorization':'Bearer '+(token||_SB_KEY2),'Content-Type':'application/json'};
}
function bellIsUuid(v){ return /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(String(v||'')); }
async function bellResolveUuid(idn){
  if(_bellUuid) return _bellUuid;
  if(bellIsUuid(idn.uid)){ _bellUuid = idn.uid; return _bellUuid; }
  if(!idn.email) return null;
  try{
    var r = await fetch(_SB_URL2+'/rest/v1/users?select=id&email=eq.'+encodeURIComponent(idn.email)+'&limit=1',{headers:bellHeaders()});
    var d = await r.json();
    if(Array.isArray(d) && d[0] && bellIsUuid(d[0].id)) _bellUuid = d[0].id;
  }catch(e){}
  return _bellUuid;
}
function bellDbMarkRead(dbId){
  if(!dbId) return;
  var h = bellHeaders(); h['Prefer']='return=minimal';
  fetch(_SB_URL2+'/rest/v1/notifications?id=eq.'+encodeURIComponent(dbId),{method:'PATCH',headers:h,body:JSON.stringify({read:true})}).catch(function(){});
}
function bellSnapKey(idn){ return 'uplyncio_bell_snap_' + (idn.uid || idn.email || 'guest'); }
function bellRecent(iso, days){
  if(!iso) return false;
  var t = Date.parse(iso); if(isNaN(t)) return false;
  return (Date.now()-t) < days*86400000;
}
async function bellPoll(){
  if(_bellBusy) return;
  var idn = bellIdentity();
  if((!idn.uid || idn.uid==='guest') && !idn.email) return;
  _bellBusy = true;
  try{
    var snap = null;
    try{ snap = JSON.parse(localStorage.getItem(bellSnapKey(idn))||'null'); }catch(e){}
    var firstRun = !snap;
    if(firstRun) snap = {sites:{}, orders:{}};
    snap.sites = snap.sites||{}; snap.orders = snap.orders||{};
    var ors = [];
    if(/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(idn.uid||'')) ors.push('publisher_id.eq.'+idn.uid);
    if(idn.email) ors.push('publisher_email.eq.'+idn.email);
    var orParam = encodeURIComponent('('+ors.join(',')+')');
    // 1) Sites: approve / reject
    try{
      var rs = await fetch(_SB_URL2+'/rest/v1/publisher_sites?select=domain,status,review_reason,rejection_reason,reviewed_at,price&or='+orParam+'&order=reviewed_at.desc.nullslast&limit=300',{headers:bellHeaders()});
      var sites = await rs.json();
      if(Array.isArray(sites)){
        sites.forEach(function(s){
          var d = String(s.domain||'').toLowerCase(); if(!d) return;
          var st = String(s.status||'');
          var prev = snap.sites[d];
          var changed = prev !== undefined && prev !== st;
          var recentFirst = firstRun && bellRecent(s.reviewed_at, 7);
          if((changed || recentFirst) && /^live$/i.test(st)){
            addNotification('site_approved','Site Approved! 🎉', d+' is now live on the marketplace. Buyers can place orders.','sites','site:'+d+':Live:'+(s.reviewed_at||''));
          } else if(changed && /^compete$/i.test(st)){
            addNotification('system','⚔️ Your site was competed', d+' — another publisher listed it at a lower price and it is now live under them. Open Compete tab and lower your price to win it back.','sites','site:'+d+':Compete:'+Date.now());
          } else if((changed || recentFirst) && /^rejected$/i.test(st)){
            addNotification('site_rejected','Site Not Approved', d+' — '+((s.review_reason||s.rejection_reason)||'Please check the requirements and resubmit.'),'sites','site:'+d+':Rejected:'+(s.reviewed_at||''));
          }
          snap.sites[d] = st;
        });
      }
    }catch(e){}
    // 2) Orders: new order + status update
    try{
      var ro = await fetch(_SB_URL2+'/rest/v1/orders?select=*&or='+orParam+'&order=created_at.desc&limit=100',{headers:bellHeaders()});
      var orders = await ro.json();
      if(Array.isArray(orders)){
        orders.forEach(function(o){
          var oid = o.tracking_id || o.order_id || o.id; if(!oid) return;
          var st = String(o.status||'');
          var prev = snap.orders[oid];
          var isNew = prev === undefined;
          if(isNew && (!firstRun || bellRecent(o.created_at,7))){
            addNotification('new_order','New Order Received! 🛒','Order '+oid+' for '+(o.site_url||'your site')+(o.publisher_price!=null?' — your earnings $'+o.publisher_price:''),'orders','order:'+oid+':new');
          } else if(!isNew && prev !== st){
            var t = /cancel/i.test(st) ? 'order_cancelled' : /complet/i.test(st) ? 'order_completed' : 'new_message';
            addNotification(t,'Order Update — '+st,'Order '+oid+' for '+(o.site_url||'')+' is now '+st+'.','orders','order:'+oid+':'+st);
          }
          snap.orders[oid] = st;
        });
      }
    }catch(e){}
    // 3) notifications table: buyer/admin ki taraf se bell + client message chat mein
    try{
      var uuid = await bellResolveUuid(idn);
      if(uuid){
        var rn = await fetch(_SB_URL2+'/rest/v1/notifications?select=id,title,message,icon,read,created_at&user_id=eq.'+encodeURIComponent(uuid)+'&order=created_at.desc&limit=50',{headers:bellHeaders()});
        var rows = await rn.json();
        if(Array.isArray(rows)){
          rows.slice().reverse().forEach(function(n){
            var key = 'db:'+n.id;
            if(_notifs.some(function(x){ return x.key===key; })) return;
            var title = String(n.title||'Notification');
            var msg = String(n.message||'');
            var oidM = (title+' '+msg).match(/UPL-\d{4}-\d+/);
            var isMsg = /message|revision/i.test(title);
            var type = /order/i.test(title) ? 'new_order' : isMsg ? 'new_message' : /approved/i.test(title) ? 'site_approved' : /not approved|rejected/i.test(title) ? 'site_rejected' : 'system';
            var link = isMsg && oidM ? 'inbox:'+oidM[0] : type==='new_order' ? 'orders' : (type==='site_approved'||type==='site_rejected') ? 'sites' : null;
            var notif = {id:'n_db_'+n.id, key:key, type:type, title:title, body:msg, link:link, time:n.created_at||new Date().toISOString(), read:!!n.read};
            _notifs.unshift(notif);
            if(isMsg && oidM) bellInjectChat(oidM[0], msg, n.created_at);
          });
          _notifs.sort(function(a,b){ return String(b.time).localeCompare(String(a.time)); });
          if(_notifs.length>50) _notifs = _notifs.slice(0,50);
          saveNotifs(); renderNotifDot(); renderNotifList();
        }
      }
    }catch(e){}
    try{ localStorage.setItem(bellSnapKey(idn), JSON.stringify(snap)); }catch(e){}
  } finally { _bellBusy = false; }
}
function bellInjectChat(orderId, msg, iso){
  try{
    if(!Array.isArray(sampleOrders)) return;
    var text = String(msg||'');
    var parts = text.split(/\n\s*\n/);
    if(parts.length>1) text = parts.slice(1).join('\n\n').trim();
    if(!text) return;
    var o = sampleOrders.find(function(x){ return x.id===orderId || x.taskId===orderId || x.tracking_id===orderId; });
    if(!o){
      o = {id:orderId, taskId:orderId, tracking_id:orderId, siteUrl:'', site:'', type:'Guest Post', status:'acceptance', chat:[], createdAt:iso||new Date().toISOString()};
      sampleOrders.unshift(o);
    }
    if(!o.chat) o.chat = [];
    if(o.chat.some(function(m){ return m.sender==='client' && m.text===text; })) return;
    o.chat.push({sender:'client', text:text, timestamp:iso||new Date().toISOString(), read:false});
    o.unreadChat = true;
    if(window.OrderManager) OrderManager.save(sampleOrders);
    if(typeof updateInboxDot==='function') updateInboxDot();
    if(typeof renderInboxList==='function') renderInboxList();
  }catch(e){}
}
setTimeout(function(){ bellPoll(); }, 2500);
setInterval(function(){ if(!document.hidden) bellPoll(); }, 15000);
document.addEventListener('visibilitychange', function(){ if(!document.hidden) bellPoll(); });

// Demo: add welcome notif if first time
(function(){
var uid = localStorage.getItem('uplyncio_currentUid') || '';
var key = 'uplyncio_notif_welcomed_' + uid;
if (!localStorage.getItem(key) && uid) {
localStorage.setItem(key, '1');
setTimeout(function(){
addNotification('system', 'Welcome to Uplyncio! 👋',
'Your publisher account is set up. Add your first site to start earning.', null);
}, 1000);
}
})();

;
/* publisher inline block 595531 */

// ── MOBILE SIDEBAR ──
function toggleMobMenu(){
var sb = document.querySelector('.sb');
var ov = document.getElementById('mobOverlay');
if(!sb) return;
var isOpen = sb.classList.contains('mob-open');
if(isOpen){ closeMobMenu(); }
else { sb.classList.add('mob-open'); if(ov) ov.classList.add('active'); document.body.style.overflow='hidden'; }
}
function closeMobMenu(){
var sb = document.querySelector('.sb');
var ov = document.getElementById('mobOverlay');
if(sb) sb.classList.remove('mob-open');
if(ov) ov.classList.remove('active');
document.body.style.overflow='';
}
// Close on sidebar link click (mobile)
document.querySelectorAll('.si').forEach(function(el){
el.addEventListener('click', function(){
if(window.innerWidth <= 768) closeMobMenu();
});
});
// Close on resize
window.addEventListener('resize', function(){
if(window.innerWidth > 768) closeMobMenu();
});

;
/* publisher inline block 596425 */
(function(){var done=false;function load(){if(done)return;done=true;var s=document.createElement('script');s.src='/chatbot.js?v=20261220help1';s.defer=true;document.body.appendChild(s);}['pointerdown','keydown','scroll','touchstart'].forEach(function(e){window.addEventListener(e,load,{once:true,passive:true});});if('requestIdleCallback' in window)requestIdleCallback(load,{timeout:8000});else setTimeout(load,8000);})();
;
/* publisher inline block 596865 */

// ── EVENT DELEGATION: handle all site action buttons ──
document.addEventListener('click', function(e){
  var btn = e.target.closest('[data-action]');
  if(!btn) return;
  var action = btn.getAttribute('data-action');
  var sid = btn.getAttribute('data-sid');
  if(!sid) return;
  
  if(action === 'delete'){
    if(!confirm('Remove this site from your listings?')) return;
    window._deleteSiteNow(sid,btn); return;
    // 1. Remove card from DOM instantly
    var row = btn.closest('tr');
    if(row){
      var detRow = row.nextElementSibling;
      if(detRow && detRow.id && detRow.id.startsWith('det-')) detRow.remove();
      row.remove();
    }
    // 2. Remove from array
    var s = mySites.find(function(x){ return String(x.id) === String(sid); });
    if(s){
      var domain = (s.url||'').replace(/https?:\/\//,'').replace(/\/.*/,'').toLowerCase();
      var uid = localStorage.getItem('uplyncio_currentUid')||'';
      if(domain && uid){
        _sbSitesReq('/api/sites?domain='+encodeURIComponent(domain)+'&publisher_id='+encodeURIComponent(uid), {method:'DELETE'}).catch(function(){});
      }
    }
    mySites = mySites.filter(function(x){ return String(x.id) !== String(sid); });
    saveSites();
    // 3. Update counts instantly
    updateTabCounts();
    var countEl = document.getElementById('siteCount');
    if(countEl) countEl.textContent = mySites.length + ' site' + (mySites.length!==1?'s':'');
    // 4. Show empty state if no sites left
    if(mySites.length === 0){
      var emptyEl = document.getElementById('emptyState');
      var listEl = document.getElementById('sitesList');
      if(emptyEl) emptyEl.style.display = 'block';
      if(listEl) listEl.style.display = 'none';
    }
    showToast('🗑️ Site deleted!');
  }
  else if(action === 'deactivate'){
    deactivateSite(sid);
  }
  else if(action === 'edit'){
    editSite(sid);
  }
  else if(action === 'toggle'){
    toggleDetails(sid);
  }
});

;
/* publisher inline block 598825 */

var _selectedSiteIds = [];
function toggleSelectAll(cb){
  if(cb.checked){
    _selectedSiteIds = mySites.map(function(s){ return String(s.id); });
  } else {
    _selectedSiteIds = [];
  }
  updateBulkBar();
  // Highlight rows
  document.querySelectorAll('#sitesTbody > tr').forEach(function(tr){
    if(!tr.id || !tr.id.startsWith('det-')){
      tr.style.background = cb.checked ? '#eff6ff' : '';
    }
  });
}
function updateBulkBar(){
  var info = document.getElementById('selectedInfo');
  var btns = document.getElementById('bulkBtns');
  var count = document.getElementById('selectedCount');
  var total = document.getElementById('totalSiteCount');
  if(total) total.textContent = mySites.length;
  if(_selectedSiteIds.length > 0){
    info.style.display = 'inline';
    btns.style.display = 'flex';
    count.textContent = _selectedSiteIds.length;
  } else {
    info.style.display = 'none';
    btns.style.display = 'none';
  }
}
function getSelectedSiteIds(){
  return _selectedSiteIds;
}
function bulkDelete(){
  var ids = getSelectedSiteIds();
  if(!ids.length){ showToast('⚠ No sites selected'); return; }
  if(!confirm('Delete ' + ids.length + ' selected sites? This cannot be undone.')) return;
  var uid = localStorage.getItem('uplyncio_currentUid')||'';
  ids.forEach(function(sid){
    var s = mySites.find(function(x){ return String(x.id)===String(sid); });
    if(s){
      var domain = (s.url||'').replace(/https?:\/\//,'').replace(/\/.*/,'').toLowerCase();
      if(domain && uid){
        _sbSitesReq('/api/sites?domain='+encodeURIComponent(domain)+'&publisher_id='+encodeURIComponent(uid),{method:'DELETE'}).catch(function(){});
      }
    }
  });
  mySites = mySites.filter(function(x){ return ids.indexOf(String(x.id)) === -1; });
  _selectedSiteIds = [];
  saveSites();
  applyFilters();
  if(document.getElementById('selectAllSites')) document.getElementById('selectAllSites').checked = false;
  updateBulkBar();
  if(mySites.length === 0){
    var e = document.getElementById('emptyState'); if(e) e.style.display='block';
    var l = document.getElementById('sitesList'); if(l) l.style.display='none';
  }
  showToast('🗑️ ' + ids.length + ' sites deleted!');
}
function bulkDeactivate(){
  var ids = getSelectedSiteIds();
  if(!ids.length){ showToast('⚠ No sites selected'); return; }
  if(!confirm('Deactivate ' + ids.length + ' selected sites?')) return;
  var _deactivated=[];
  ids.forEach(function(sid){
    var s = mySites.find(function(x){ return String(x.id)===String(sid); });
    if(s){ s.status = 'Inactive'; _deactivated.push(s); }
  });
  _selectedSiteIds = [];
  saveSites(_deactivated);
  applyFilters();
  if(document.getElementById('selectAllSites')) document.getElementById('selectAllSites').checked = false;
  updateBulkBar();
  showToast('⏸ ' + ids.length + ' sites deactivated');
}

;
/* publisher inline block 601679 */

function showSwitchRolePopup(){
var email = '';
try{ email = JSON.parse(localStorage.getItem('uplyncio_user')||'{}').email || ''; }catch(e){}
var old = document.getElementById('switchRolePopup');
if(old) old.remove();
var el = document.createElement('div');
el.id = 'switchRolePopup';
el.style.cssText = 'position:fixed;inset:0;background:rgba(0,0,0,.7);z-index:999999;display:flex;align-items:center;justify-content:center;backdrop-filter:blur(8px);padding:16px';
el.addEventListener('click', function(e){ if(e.target===el) el.remove(); });
var box = document.createElement('div');
box.style.cssText = 'background:#fff;border-radius:20px;width:440px;max-width:93vw;overflow:hidden;box-shadow:0 30px 80px rgba(0,0,0,.4)';
box.innerHTML = '<div style="background:linear-gradient(135deg,#0f1628,#1a2d5a);padding:22px 26px;display:flex;align-items:center;gap:14px">'
+'<div style="width:44px;height:44px;background:rgba(59,130,246,.2);border-radius:12px;display:flex;align-items:center;justify-content:center;font-size:22px;flex-shrink:0">🔄</div>'
+'<div><div style="font-family:Manrope,sans-serif;font-size:17px;font-weight:800;color:#fff">Switch to Buyer</div>'
+'<div style="font-size:12px;color:rgba(255,255,255,.5);margin-top:2px">Separate accounts required</div></div></div>'
+'<div style="padding:26px 28px">'
+'<div style="background:#fff7ed;border:1px solid #fed7aa;border-radius:12px;padding:16px 18px;margin-bottom:20px">'
+'<div style="font-size:14px;font-weight:700;color:#92400e;margin-bottom:6px">⚠ Same email cannot be used</div>'
+'<div style="font-size:13px;color:#78350f;line-height:1.7">'
+(email ? '<strong>'+email+'</strong> is registered as a <strong>Publisher</strong>.<br>' : '')
+'For security, Buyer and Publisher accounts must use <strong>separate email addresses</strong>.</div></div>'
+'<div style="background:#f0f9ff;border:1px solid #bae6fd;border-radius:12px;padding:16px 18px;margin-bottom:22px">'
+'<div style="font-size:12.5px;font-weight:700;color:#0369a1;margin-bottom:8px">💡 How to create a Buyer account:</div>'
+'<div style="display:flex;flex-direction:column;gap:8px;font-size:13px;color:#0c4a6e">'
+'<div style="display:flex;align-items:flex-start;gap:8px"><span style="color:#0284c7;font-weight:700;flex-shrink:0">1.</span> Open <strong>uplyncio.com</strong> in a new tab</div>'
+'<div style="display:flex;align-items:flex-start;gap:8px"><span style="color:#0284c7;font-weight:700;flex-shrink:0">2.</span> Click <strong>"Get Started"</strong> or <strong>"Browse Sites"</strong></div>'
+'<div style="display:flex;align-items:flex-start;gap:8px"><span style="color:#0284c7;font-weight:700;flex-shrink:0">3.</span> Sign up with a <strong>different email</strong> address</div>'
+'</div></div>'
+'<div style="display:flex;gap:10px">'
+'<button id="switchPopClose" style="flex:1;padding:12px;background:#f1f5f9;border:1px solid #e2e8f0;border-radius:10px;font-size:13.5px;font-weight:700;cursor:pointer;font-family:inherit;color:#475569">Close</button>'
+'<a href="/" target="_blank" style="flex:1;padding:12px;background:linear-gradient(135deg,#10b981,#059669);color:#fff;border:none;border-radius:10px;font-size:13.5px;font-weight:700;cursor:pointer;font-family:inherit;text-decoration:none;display:flex;align-items:center;justify-content:center;gap:6px">🌐 Go to Homepage</a>'
+'</div></div>';
el.appendChild(box);
document.body.appendChild(el);
document.getElementById('switchPopClose').addEventListener('click', function(){ el.remove(); });
}

;
/* publisher inline block 605181 */

function showSiteApproval(domain, da, dr, type){
var old = document.getElementById('siteApprovalPopup'); if(old) old.remove();
var el = document.createElement('div');
el.id = 'siteApprovalPopup';
el.style.cssText = 'position:fixed;inset:0;background:rgba(0,0,0,.6);z-index:999999;display:flex;align-items:center;justify-content:center;backdrop-filter:blur(6px)';
el.addEventListener('click', function(e){ if(e.target===el) el.remove(); });
var box = document.createElement('div');
box.style.cssText = 'background:#fff;border-radius:20px;width:440px;max-width:92vw;overflow:hidden;box-shadow:0 30px 80px rgba(0,0,0,.3)';
box.innerHTML = '<div style="padding:40px 36px;text-align:center">'
+'<div style="width:72px;height:72px;background:#dcfce7;border-radius:50%;display:flex;align-items:center;justify-content:center;font-size:36px;margin:0 auto 16px">✅</div>'
+'<div style="font-family:Manrope,sans-serif;font-size:22px;font-weight:800;color:#0f172a;margin-bottom:6px">Site Approved!</div>'
+'<div style="font-size:14px;color:#64748b;margin-bottom:20px">'+domain+' is now live on the marketplace</div>'
+'<div style="display:flex;justify-content:center;gap:12px;margin-bottom:20px">'
+'<div style="background:#eff6ff;border-radius:10px;padding:12px 20px;text-align:center"><div style="font-size:11px;color:#94a3b8;font-weight:600">DA</div><div style="font-size:20px;font-weight:800;color:#3b82f6;font-family:Manrope,sans-serif">'+da+'</div></div>'
+'<div style="background:#f0fdf4;border-radius:10px;padding:12px 20px;text-align:center"><div style="font-size:11px;color:#94a3b8;font-weight:600">DR</div><div style="font-size:20px;font-weight:800;color:#16a34a;font-family:Manrope,sans-serif">'+dr+'</div></div>'
+'<div style="background:#f0fdf4;border-radius:10px;padding:12px 20px;text-align:center"><div style="font-size:11px;color:#94a3b8;font-weight:600">Status</div><div style="font-size:16px;font-weight:800;color:#16a34a">● Live</div></div>'
+'</div>'
+'<div style="background:#f8faff;border-radius:10px;padding:14px;margin-bottom:20px;font-size:13px;color:#475569;line-height:1.6">'
+'Your site is now visible to all buyers. Set competitive pricing to start receiving orders!</div>'
+'<button id="siteApproveClose" style="padding:12px 32px;background:#16a34a;color:#fff;border:none;border-radius:100px;font-size:14px;font-weight:700;cursor:pointer;font-family:inherit">Got it!</button>'
+'</div>';
el.appendChild(box);
document.body.appendChild(el);
document.getElementById('siteApproveClose').addEventListener('click', function(){ el.remove(); });
}

function showSiteRejection(domain, reason){
var old = document.getElementById('siteRejectPopup'); if(old) old.remove();
var el = document.createElement('div');
el.id = 'siteRejectPopup';
el.style.cssText = 'position:fixed;inset:0;background:rgba(0,0,0,.6);z-index:999999;display:flex;align-items:center;justify-content:center;backdrop-filter:blur(6px)';
el.addEventListener('click', function(e){ if(e.target===el) el.remove(); });
var box = document.createElement('div');
box.style.cssText = 'background:#fff;border-radius:20px;width:440px;max-width:92vw;overflow:hidden;box-shadow:0 30px 80px rgba(0,0,0,.3)';
box.innerHTML = '<div style="padding:40px 36px;text-align:center">'
+'<div style="width:72px;height:72px;background:#fee2e2;border-radius:50%;display:flex;align-items:center;justify-content:center;font-size:36px;margin:0 auto 16px">❌</div>'
+'<div style="font-family:Manrope,sans-serif;font-size:22px;font-weight:800;color:#0f172a;margin-bottom:6px">Site Not Accepted</div>'
+'<div style="font-size:14px;color:#64748b;margin-bottom:20px">'+domain+'</div>'
+'<div style="background:#fef2f2;border:1px solid #fecaca;border-radius:12px;padding:16px 18px;margin-bottom:20px;text-align:left">'
+'<div style="font-size:13px;font-weight:700;color:#991b1b;margin-bottom:6px">❌ Reason for rejection:</div>'
+'<div style="font-size:13px;color:#7f1d1d;line-height:1.6">'+reason+'</div></div>'
+'<div style="background:#f0f9ff;border:1px solid #bae6fd;border-radius:12px;padding:16px 18px;margin-bottom:20px;text-align:left">'
+'<div style="font-size:12.5px;font-weight:700;color:#0369a1;margin-bottom:6px">💡 What you can do:</div>'
+'<div style="font-size:13px;color:#0c4a6e;line-height:1.7">'
+'• Make sure your domain is a real website with original content<br>'
+'• Build DA to at least 5+ using quality backlinks<br>'
+'• Ensure your site has SSL (https) enabled<br>'
+'• Contact info@uplyncio.com if you think this was a mistake</div></div>'
+'<button id="siteRejectClose" style="padding:12px 32px;background:#64748b;color:#fff;border:none;border-radius:100px;font-size:14px;font-weight:700;cursor:pointer;font-family:inherit">Understood</button>'
+'</div>';
el.appendChild(box);
document.body.appendChild(el);
document.getElementById('siteRejectClose').addEventListener('click', function(){ el.remove(); });
}

;
/* publisher inline block 610077 */

// ── FILE UPLOAD: DRAG DROP + CLICK ──
document.addEventListener('DOMContentLoaded', function(){
  var fi = document.getElementById('fileInput');
  var dz = document.getElementById('dropZone');
  if(fi) fi.addEventListener('change', function(){ if(this.files && this.files[0]) stageUploadFile(this.files[0]); });
  if(dz){
    dz.addEventListener('dragover', function(e){ e.preventDefault(); e.stopPropagation(); dz.style.background='#eff6ff'; dz.style.borderColor='#4f7cff'; });
    dz.addEventListener('dragleave', function(e){ e.preventDefault(); dz.style.background='#f8faff'; dz.style.borderColor='#c7d7ff'; });
    dz.addEventListener('drop', function(e){ e.preventDefault(); e.stopPropagation(); dz.style.background='#f8faff'; dz.style.borderColor='#c7d7ff'; if(e.dataTransfer.files && e.dataTransfer.files[0]) stageUploadFile(e.dataTransfer.files[0]); });
  }
});

;
/* publisher inline block 610959 */

function showImportProgress(total, approved, updated, unchanged, held, rejected){
var old=document.getElementById('importProgressModal'); if(old) old.remove();
var el=document.createElement('div');
el.id='importProgressModal';
el.style.cssText='position:fixed;inset:0;background:rgba(0,0,0,.7);z-index:999999;display:flex;align-items:center;justify-content:center;backdrop-filter:blur(8px)';
var box=document.createElement('div');
box.style.cssText='background:#fff;border-radius:20px;width:480px;max-width:92vw;overflow:hidden;box-shadow:0 30px 80px rgba(0,0,0,.3)';
box.innerHTML='<div style="background:linear-gradient(135deg,#1d4ed8,#3b82f6);padding:24px 28px;text-align:center">'
+'<div style="display:flex;align-items:center;justify-content:space-between"><div style="font-size:18px;font-weight:800;color:#fff;font-family:Manrope,sans-serif">🔍 Verifying & Approving Sites</div><button id="ipMinBtn" style="background:rgba(255,255,255,.2);border:none;color:#fff;width:32px;height:32px;border-radius:8px;cursor:pointer;font-size:16px;display:flex;align-items:center;justify-content:center">▬</button></div>'
+'<div style="font-size:13px;color:rgba(255,255,255,.7);margin-top:4px">Please wait while we check each site...</div></div>'
+'<div style="padding:28px">'
+'<div style="margin-bottom:20px">'
+'<div style="display:flex;justify-content:space-between;margin-bottom:6px"><span style="font-size:13px;font-weight:700;color:#374151" id="ipText">Checking sites...</span><span style="font-size:13px;font-weight:700;color:#3b82f6" id="ipPercent">0%</span></div>'
+'<div style="height:8px;background:#e5e7eb;border-radius:4px;overflow:hidden"><div id="ipBar" style="height:100%;width:0%;background:linear-gradient(90deg,#3b82f6,#10b981);border-radius:4px;transition:width .3s"></div></div>'
+'<div style="font-size:12px;color:#94a3b8;margin-top:6px" id="ipDetail">0 / '+total+' sites processed</div>'
+'</div>'
+'<div id="ipStats" style="display:grid;grid-template-columns:1fr 1fr 1fr;gap:10px;margin-bottom:20px">'
+'<div style="background:#f0fdf4;border-radius:10px;padding:12px;text-align:center"><div style="font-size:20px;font-weight:800;color:#16a34a;font-family:Manrope,sans-serif" id="ipApproved">0</div><div style="font-size:11px;color:#64748b">Approved</div></div>'
+'<div style="background:#fff7ed;border-radius:10px;padding:12px;text-align:center"><div style="font-size:20px;font-weight:800;color:#d97706;font-family:Manrope,sans-serif" id="ipHeld">0</div><div style="font-size:11px;color:#64748b">On Hold</div></div>'
+'<div style="background:#fef2f2;border-radius:10px;padding:12px;text-align:center"><div style="font-size:20px;font-weight:800;color:#ef4444;font-family:Manrope,sans-serif" id="ipRejected">0</div><div style="font-size:11px;color:#64748b">Rejected</div></div>'
+'</div>'
+'<div id="ipCurrentSite" style="background:#f8faff;border-radius:10px;padding:10px 14px;font-size:12px;color:#64748b;text-align:center;min-height:20px"></div>'
+'<button id="ipDoneBtn" style="display:none;width:100%;margin-top:16px;padding:14px;background:#16a34a;color:#fff;border:none;border-radius:100px;font-size:15px;font-weight:700;cursor:pointer;font-family:inherit">✅ Done — View Sites</button>'
+'</div>';
el.appendChild(box);
document.body.appendChild(el);

// Gradual animation: process ~1 site per second visually
var processed=0;
var approvedCount=0, heldCount=0, rejectedCount=0;
var liveSites=mySites.filter(function(s){return s.status==='Live';});
var holdSites=mySites.filter(function(s){return s.status==='hold';});
var rejSites=mySites.filter(function(s){return s.status==='rejected';});

var speed=Math.max(600, Math.min(1000, 60000/Math.min(total,80))); // 600-1000ms per site (60-100 per min)
var interval=setInterval(function(){
processed++;
var pct=Math.min(100, Math.round(processed/total*100));
document.getElementById('ipBar').style.width=pct+'%';
document.getElementById('ipPercent').textContent=pct+'%';
document.getElementById('ipDetail').textContent=processed+' / '+total+' sites processed';

// Show current site being checked
var idx=Math.min(processed-1, mySites.length-1);
if(idx>=0 && mySites[idx]){
document.getElementById('ipCurrentSite').innerHTML='🔍 Checking: <strong>'+mySites[idx].url+'</strong> — DA '+mySites[idx].da;
}

// Update counts gradually
if(processed<=approved) approvedCount=processed;
else approvedCount=approved;
heldCount=Math.min(held, Math.max(0,processed-approved));
rejectedCount=Math.min(rejected, Math.max(0,processed-approved-held));
document.getElementById('ipApproved').textContent=approvedCount;
document.getElementById('ipHeld').textContent=heldCount;
document.getElementById('ipRejected').textContent=rejectedCount;
document.getElementById('ipText').textContent=processed>=total?'All sites verified!':'Checking sites...';

if(processed>=total){
clearInterval(interval);
document.getElementById('ipApproved').textContent=approved;
document.getElementById('ipHeld').textContent=held;
document.getElementById('ipRejected').textContent=rejected;
document.getElementById('ipPercent').textContent='100%';
document.getElementById('ipBar').style.width='100%';
document.getElementById('ipBar').style.background='#16a34a';
document.getElementById('ipText').textContent='✅ All '+total+' sites verified!';
document.getElementById('ipCurrentSite').innerHTML='<span style="color:#16a34a;font-weight:700">Verification complete!</span>'
+(updated?' · 💰 '+updated+' prices updated':'')
+(unchanged?' · 🔁 '+unchanged+' unchanged':'');
document.getElementById('ipDoneBtn').style.display='block';
document.getElementById('ipDoneBtn').addEventListener('click',function(){
el.remove();
var mini = document.getElementById('ipMiniBar');
if(mini) mini.remove();
applyFilters();
go(1);
});
}
}, speed);

// Minimize button
document.getElementById('ipMinBtn').addEventListener('click', function(){
el.style.display='none';
// Create mini bar at bottom
var mini = document.createElement('div');
mini.id = 'ipMiniBar';
mini.style.cssText = 'position:fixed;bottom:24px;left:50%;transform:translateX(-50%);background:#fff;border-radius:14px;padding:12px 20px;box-shadow:0 8px 30px rgba(0,0,0,.2);z-index:999998;display:flex;align-items:center;gap:14px;cursor:pointer;border:1px solid #e2e8f0;min-width:320px';
mini.innerHTML = '<div style="width:8px;height:8px;border-radius:50%;background:#3b82f6;animation:pulse 1.5s infinite;flex-shrink:0"></div>'
+'<div style="flex:1"><div style="font-size:13px;font-weight:700;color:#374151" id="miniText">Verifying sites...</div>'
+'<div style="height:4px;background:#e5e7eb;border-radius:2px;margin-top:4px"><div id="miniBar" style="height:100%;background:#3b82f6;border-radius:2px;width:0%;transition:width .3s"></div></div></div>'
+'<div style="font-size:13px;font-weight:800;color:#3b82f6" id="miniPct">0%</div>';
document.body.appendChild(mini);
mini.addEventListener('click', function(){
mini.remove();
el.style.display='flex';
});

// Sync mini bar with main progress
var miniSync = setInterval(function(){
var pctEl = document.getElementById('ipPercent');
var miniPct = document.getElementById('miniPct');
var miniBar = document.getElementById('miniBar');
var miniText = document.getElementById('miniText');
if(!pctEl || !miniPct){ clearInterval(miniSync); return; }
miniPct.textContent = pctEl.textContent;
miniBar.style.width = pctEl.textContent;
var detail = document.getElementById('ipDetail');
if(detail && miniText) miniText.textContent = detail.textContent;
if(pctEl.textContent === '100%'){
clearInterval(miniSync);
if(miniText) miniText.textContent = '✅ All sites verified!';
if(miniBar) miniBar.style.background = '#16a34a';
}
}, 500);
});
}

;
/* publisher inline block 618620 */

function deleteAllSites(){
if(!mySites.length){ showToast('No sites to delete'); return; }
var count = mySites.length;
if(!confirm('⚠️ DELETE ALL '+count+' SITES?\n\nThis will permanently remove every site from your dashboard.\nThis cannot be undone!')) return;
if(!confirm('Are you absolutely sure? Type OK to confirm.')) return;
var uid = localStorage.getItem('uplyncio_currentUid')||'';
// Delete from Supabase
mySites.forEach(function(s){
var domain = (s.url||'').replace(/https?:\/\//,'').replace(/\/.*/,'').toLowerCase();
if(domain && uid){
_sbSitesReq('/api/sites?domain='+encodeURIComponent(domain)+'&publisher_id='+encodeURIComponent(uid),{method:'DELETE'}).catch(function(){});
}
});
mySites = [];
saveSites();
applyFilters();
updateTabCounts();
var countEl = document.getElementById('siteCount');
if(countEl) countEl.textContent = '0 sites';
var totalEl = document.getElementById('totalSiteCount');
if(totalEl) totalEl.textContent = '0';
var emptyEl = document.getElementById('emptyState');
var listEl = document.getElementById('sitesList');
if(emptyEl) emptyEl.style.display = 'block';
if(listEl) listEl.style.display = 'none';
showToast('🗑️ All '+count+' sites deleted!');
}

;
/* publisher inline block upl-mobile-js */

(function(){try{
 var nav=document.querySelector('nav,.nav');if(!nav)return;
 if(nav.querySelector('.mob-ham,.upl-ham'))return;
 if(!nav.querySelector('.nav-links,.nl'))return;
 var b=document.createElement('button');b.className='upl-ham';b.type='button';
 b.setAttribute('aria-label','Menu');b.innerHTML='&#9776;';
 b.addEventListener('click',function(){nav.classList.toggle('upl-open');b.innerHTML=nav.classList.contains('upl-open')?'&#10005;':'&#9776;';});
 nav.appendChild(b);
 nav.querySelectorAll('.nav-links a,.nl a').forEach(function(a){a.addEventListener('click',function(){nav.classList.remove('upl-open');b.innerHTML='&#9776;';});});
}catch(e){}})();

;
/* publisher inline block 620633 */

(function(){
'use strict';
var SB='https://ridafwpazwqjhimecyyl.supabase.co';
var KEY='sb_publishable_WU1giuRq6nM-GbGhZZGJxg_dnWSwYS3';
function norm(v){return String(v||'').trim().toLowerCase().replace(/['"\s]/g,'').replace(/^https?:\/\//,'').replace(/^[^@]*@/,'').split('/')[0].split('?')[0].split('#')[0].split(':')[0].replace(/^www\./,'').replace(/\.+$/,'');}
function uid(){return localStorage.getItem('uplyncio_currentUid')||'';}
function headers(){/* Duplicate/compete check anon key se: login token par database doosre publishers ki sites nahi dikhata, is liye compete 0 aa raha tha (Bilal 22 Dec). Inventory public hai, anon read verified hai. */return {'apikey':KEY,'Authorization':'Bearer '+KEY,'Content-Type':'application/json'};}
function esc(s){return String(s==null?'':s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;');}
function money(n){n=parseFloat(n)||0;return '$'+(Math.round(n*100)/100);}
var _cache={};
function signedEmail(){try{return (JSON.parse(localStorage.getItem('uplyncio_user')||'{}').email||'').toLowerCase();}catch(e){return '';}}
/* Bilal asool 18 Dec 2026: admin/info@ sites FIRST hain — in mein se
   duplicate remove nahi hoga, compete mein admin row kabhi transfer/
   delete nahi hogi. Publisher ki wahi site compete section mein jayegi. */
function isAdminRow(r){
  var team=['uplyncio_team_official','ae12d527-68b2-495a-9d7e-c2b52db58b59'];
  return team.indexOf(String(r.publisher_id||''))>-1||String(r.publisher_email||'').toLowerCase()==='info@uplyncio.com';
}
function iAmAdmin(){
  var team=['uplyncio_team_official','ae12d527-68b2-495a-9d7e-c2b52db58b59'];
  return team.indexOf(String(uid()||''))>-1||signedEmail()==='info@uplyncio.com';
}
function isOwnRow(r,myUid){
  if(myUid&&String(r.publisher_id||'')===String(myUid))return true;
  var team=['uplyncio_team_official','ae12d527-68b2-495a-9d7e-c2b52db58b59'];
  if(team.indexOf(String(r.publisher_id||''))>-1&&team.indexOf(String(myUid||''))>-1)return true;
  var em=signedEmail();
  return !!(em&&String(r.publisher_email||'').toLowerCase()===em);
}
async function fetchExisting(domains){
  var uniq=[...new Set(domains.map(norm).filter(Boolean))], out=[];
  for(var i=0;i<uniq.length;i+=40){
    var chunk=uniq.slice(i,i+40), variants=[];
    chunk.forEach(function(d){variants.push(d,'www.'+d,d+'.','www.'+d+'.','https://'+d,'http://'+d,'https://www.'+d,'http://www.'+d,d+'/','www.'+d+'/');});
    var base=SB+'/rest/v1/publisher_sites?select=id,domain,publisher_id,publisher_email,publisher_name,price,status,site_id_local&domain=in.('+variants.map(function(d){return '"'+d.replace(/"/g,'')+'"';}).join(',')+')';
    for(var off=0;;off+=1000){
      try{var r=await fetch(base+'&limit=1000&offset='+off,{headers:headers()});var d=await r.json();
        if(!Array.isArray(d)||!d.length)break;out=out.concat(d);if(d.length<1000)break;
      }catch(e){break;}
    }
  }
  return out;
}
function lowestOther(rows,domain,myUid){
  var others=rows.filter(function(r){return norm(r.domain)===domain&&!isOwnRow(r,myUid);});
  if(!others.length)return null;
  others.sort(function(a,b){return (parseFloat(a.price)||0)-(parseFloat(b.price)||0);});
  return {price:parseFloat(others[0].price)||0,rows:others};
}
function notifyCompeteLost(row,existing){
  /* Email the previous publisher(s) that a lower price took their listing */
  try{
    if(!window.UplyncioEmail)return;
    var myEmail='';try{myEmail=(JSON.parse(localStorage.getItem('uplyncio_user')||'{}').email||'').toLowerCase();}catch(e){}
    var seen={};
    (existing.rows||[]).forEach(function(old){
      var em=String(old.publisher_email||'').trim();
      if(!em||em.toLowerCase()===myEmail||seen[em.toLowerCase()])return;
      seen[em.toLowerCase()]=1;
      UplyncioEmail.queue('compete_lost',em,{name:old.publisher_name||'Publisher',site_url:norm(row.domain||row.url),your_price:money(old.price),winning_price:money(row.price)});
      /* Bell notification pehle publisher ko: site compete ho gayi,
         wapas jeetne ke liye price kam kare (Bilal 22 Dec) */
      if(/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(String(old.publisher_id||''))){
        var nh=headers();nh['Prefer']='return=minimal';
        fetch(SB+'/rest/v1/notifications',{method:'POST',headers:nh,body:JSON.stringify({user_id:old.publisher_id,title:'⚔️ Your site was competed',message:norm(row.domain||row.url)+' was listed by another publisher at '+money(row.price)+' (your price '+money(old.price)+') and is now live under them. Lower your price below '+money(row.price)+' in the Compete tab to win it back.',icon:'⚔️'})}).catch(function(){});
      }
    });
  }catch(e){}
}
function markCompeteWon(row,existing){
  /* Compete jeet ka nishan winner row par (compete columns SQL ke baad;
     columns na hon to ye PATCH chup-chaap fail — transfer par asar nahi) */
  try{
    var prev=(existing.rows&&existing.rows[0])||{};
    fetch(SB+'/rest/v1/publisher_sites?domain=eq.'+encodeURIComponent(norm(row.domain||row.url))+'&publisher_id=eq.'+encodeURIComponent(row.publisher_id||uid()),
      {method:'PATCH',headers:headers(),body:JSON.stringify({compete_won_at:new Date().toISOString(),compete_prev_publisher:prev.publisher_name||prev.publisher_email||'',compete_prev_price:parseFloat(prev.price)||null})}).catch(function(){});
  }catch(e){}
}
async function demoteCompeted(row,existing){
  /* Compete jeet: winner Live, pehle publisher ki row Compete status mein
     (delete nahi — woh Compete button se price kam karke wapas jeet sakta
     hai). Admin/info@ row kabhi demote nahi hogi. Pehle publisher ko
     email + bell notification jayegi. */
  var others=(existing.rows||[]).filter(function(r){return !isAdminRow(r);});
  for(var i=0;i<others.length;i++){
    try{var h=headers();h['Prefer']='return=minimal';
      await fetch(SB+'/rest/v1/publisher_sites?id=eq.'+encodeURIComponent(others[i].id),
        {method:'PATCH',headers:h,body:JSON.stringify({status:'Pending Review',review_reason:'Compete — competed by another publisher at '+money(row.price)+' — lower your price to win it back',updated_at:new Date().toISOString()})});
    }catch(e){}
  }
  notifyCompeteLost(row,existing);
  markCompeteWon(row,existing);
}
async function transfer(row,existing){
  /* Admin/info@ row kabhi transfer/delete nahi — admin sites first hain */
  if((existing.rows||[]).some(isAdminRow))return false;
  /* 1) Preferred: DB RPC (atomic, security definer) once Bilal runs the SQL */
  try{
    var r=await fetch(SB+'/rest/v1/rpc/claim_publisher_site',{method:'POST',headers:headers(),body:JSON.stringify({p_site:row})});
    if(r.ok){notifyCompeteLost(row,existing);markCompeteWon(row,existing);return true;}
  }catch(e){}
  /* 2) Fallback (verified live 2026-12-12): PATCH lowest existing row to new publisher, delete other duplicate rows */
  var target=existing.rows[0];
  var patch=Object.assign({},row);delete patch.id;patch.updated_at=new Date().toISOString();
  var h=headers();h['Prefer']='return=representation';
  var r2=await fetch(SB+'/rest/v1/publisher_sites?id=eq.'+encodeURIComponent(target.id),{method:'PATCH',headers:h,body:JSON.stringify(patch)});
  if(!r2.ok)return false;
  var d2=await r2.json().catch(function(){return[];});
  if(!Array.isArray(d2)||!d2.length)return false;
  for(var i=1;i<existing.rows.length;i++){
    try{await fetch(SB+'/rest/v1/publisher_sites?id=eq.'+encodeURIComponent(existing.rows[i].id),{method:'DELETE',headers:headers()});}catch(e){}
  }
  notifyCompeteLost(row,existing);
  markCompeteWon(row,existing);
  return true;
}
/* ── Central guard on every site write (single add, bulk, background sync) ── */
var _origReq=window._sbSitesReq;
if(typeof _origReq==='function'){
window._sbSitesReq=async function(path,opts){
  opts=opts||{};var method=(opts.method||'GET').toUpperCase();
  if(method!=='POST')return _origReq(path,opts);
  var body={};try{body=JSON.parse(opts.body||'{}');}catch(e){}
  if(body.action||body.mod)return _origReq(path,opts);
  var rows=Array.isArray(body.sites)?body.sites:(body.domain||body.url?[body]:null);
  if(!rows||!rows.length||typeof rows[0]==='string')return _origReq(path,opts);
  rows.forEach(function(s){s.domain=norm(s.domain||s.url);});
  var _seenRow={},_dedupRows=[];
  rows.forEach(function(s){var k=String(s.publisher_id||uid())+'|'+s.domain;if(_seenRow[k])return;_seenRow[k]=1;_dedupRows.push(s);});
  rows=_dedupRows;
  var myUid=uid();
  /* Cache bypass band: har write se pehle asal database check hoga,
     warna 10 minute ke andar wahi site dobara add ho sakti thi. */
  var existing=rows.length?await fetchExisting(rows.map(function(s){return s.domain;})):[];
  var keep=[],transferred=0,blocked=[],ownDuplicates=[];
  for(var i=0;i<rows.length;i++){
    var s=rows[i],k=s.domain+'|'+s.publisher_id+'|'+s.price;
    var ownRows=existing.filter(function(r){return norm(r.domain)===s.domain&&isOwnRow(r,s.publisher_id||myUid);});
    if(ownRows.length){
      var isEdit=ownRows.some(function(r){return s.site_id_local&&(String(r.site_id_local||'')===String(s.site_id_local)||String(r.id||'')===String(s.site_id_local));});
      if(isEdit){keep.push(s);continue;}
      ownDuplicates.push({domain:s.domain,reason:'This site is already added in your account.'});
      continue;
    }
    var low=lowestOther(existing,s.domain,s.publisher_id||myUid);
    if(!low){_cache[k]=Date.now();keep.push(s);continue;}
    if(String(s.role||'')==='Owner'&&window._uplOwnershipVerified===s.domain){
      /* Verified owner: apni marzi ki price, compete limit nahi.
         Admin/info row phir bhi first rahegi, transfer nahi hogi. */
      if(!iAmAdmin())s.status='Pending Review';
      keep.push(s);continue;
    }
    if(s._competeBulk){
      /* Bulk flow (Bilal 22 Dec): already-added site Compete bucket mein.
         Price existing se kam + criteria pass = Live (jeet), pehle
         publisher Compete status + notification. Price kam nahi =
         Compete status, Compete button se price kam karke jeet sakta hai.
         Admin/info@ row kabhi demote/delete nahi hogi. */
      if(String(s.status||'').toLowerCase()==='live'&&(parseFloat(s.price)||0)<low.price&&!low.rows.some(isAdminRow)){
        await demoteCompeted(s,low);transferred++;
      }else if(String(s.status||'').toLowerCase()==='live'){
        s.status='compete';
      }
      keep.push(s);continue;
    }
    if(String(s.status||'').toLowerCase().indexOf('pending')>-1||String(s.status||'').toLowerCase()==='compete'){
      s.status='compete';keep.push(s);continue;
    }
    if(!iAmAdmin()&&low.rows.some(isAdminRow)){
      /* Official Uplyncio listing pehle rahegi; publisher ki site Compete
         bucket mein jayegi, admin row waisi hi rahegi. */
      s.status='compete';s._competeAdmin=true;keep.push(s);continue;
    }
    if((parseFloat(s.price)||0)<low.price){
      /* Compete jeet: winner Live, pehle publisher Compete + notification */
      s.status='Live';
      await demoteCompeted(s,low);
      transferred++;_cache[k]=Date.now();keep.push(s);continue;
    }
    blocked.push({domain:s.domain,existingPrice:low.price,yourPrice:parseFloat(s.price)||0});
  }
  window._dupBlocked=blocked;
  if(!keep.length){
    return {ok:transferred>0,json:function(){return Promise.resolve({success:transferred>0,count:transferred,transferred:transferred,blocked:blocked,duplicates:ownDuplicates,error:transferred?null:(ownDuplicates.length?'This site is already added in your account.':'Duplicate domain owned by another publisher at a lower or equal price')});}};
  }
  var nb=Object.assign({},body);if(Array.isArray(body.sites))nb.sites=keep;else Object.assign(nb,keep[0]);
  var res=await _origReq(path,Object.assign({},opts,{body:JSON.stringify(nb)}));
  try{var j=await res.json();j.transferred=transferred;j.blocked=blocked;j.duplicates=(j.duplicates||[]).concat(ownDuplicates);return {ok:res.ok,json:function(){return Promise.resolve(j);}};}catch(e){return res;}
};
}
/* ── Modal ── */
function modal(html){
  var old=document.getElementById('uplDupModal');if(old)old.remove();
  var w=document.createElement('div');w.id='uplDupModal';
  w.style.cssText='position:fixed;inset:0;background:rgba(6,18,31,.62);z-index:9999;display:flex;align-items:center;justify-content:center;padding:16px';
  w.innerHTML='<div style="background:#fff;border-radius:16px;max-width:640px;width:100%;max-height:88vh;overflow:auto;padding:24px;font-family:inherit;color:#0f172a;box-shadow:0 24px 60px rgba(0,0,0,.35)">'+html+'</div>';
  w.addEventListener('click',function(e){if(e.target===w)w.remove();});
  document.body.appendChild(w);return w;
}
function closeBtn(){return '<button onclick="document.getElementById(\'uplDupModal\').remove()" style="background:#0f766e;color:#fff;border:none;border-radius:9px;padding:10px 18px;font-weight:700;cursor:pointer;font-family:inherit">Close</button>';}
/* ── Single add: duplicate message + existing price + compete ── */
var _origSubmit=window.submit;
if(typeof _origSubmit==='function'){
window.submit=async function(){
  try{
    if(typeof window._validateSingleSite==='function'&&!window._validateSingleSite())return;
    var urlEl=document.getElementById('urlIn');var domain=norm(urlEl&&urlEl.value);
    var priceInps=document.querySelectorAll('.pi-w input');
    var price=priceInps[0]?parseFloat(priceInps[0].value)||0:0;
    /* Same publisher + same site = exact error. Edit of that same listing is allowed;
       changing an edit to another site already in the account is not. */
    var _editingSite=window._editingId&&Array.isArray(window.mySites)?window.mySites.find(function(x){return String(x.id)===String(window._editingId);}):null;
    var _editingDomain=_editingSite?norm(_editingSite.url||_editingSite.domain):'';
    var _ownLocal=domain&&typeof window._uplOwnDuplicate==='function'?window._uplOwnDuplicate(domain,window._editingId):null;
    if(_ownLocal){
      modal('<h3 style="margin:0 0 10px;font-size:19px;color:#b91c1c">❌ This site is already added in your account.</h3>'
      +'<p style="font-size:14px;color:#475569;line-height:1.6"><strong>'+esc(domain)+'</strong> is already in your account, so it cannot be added again. Edit the existing listing instead.</p>'
      +'<div style="margin-top:14px">'+closeBtn()+'</div>');
      return;
    }
    if(domain){
      var _ownRows=await fetchExisting([domain]);
      var _ownDb=_ownRows.some(function(r){return norm(r.domain)===domain&&isOwnRow(r,uid());});
      if(_ownDb&&!(window._editingId&&domain===_editingDomain)){
        modal('<h3 style="margin:0 0 10px;font-size:19px;color:#b91c1c">❌ This site is already added in your account.</h3>'
        +'<p style="font-size:14px;color:#475569;line-height:1.6"><strong>'+esc(domain)+'</strong> is already in your account, so it cannot be added again. Edit the existing listing instead.</p>'
        +'<div style="margin-top:14px">'+closeBtn()+'</div>');
        return;
      }
    }
    if(window._editingId)return _origSubmit();
    var _r=document.querySelector('input[name="siteRole"]:checked');
    if(_r&&_r.value==='Owner'&&window._uplOwnershipResolved!==domain)return _origSubmit(); /* owner path: ownership step, no compete block */
    if(_r&&_r.value==='Owner'&&window._uplOwnershipSubmitted)return _origSubmit(); /* verified-owner claim submitted: owner priority over contributor */
    if(domain&&price>0){
      var rows=await fetchExisting([domain]);
      var low=lowestOther(rows,domain,uid());
      if(low&&price>=low.price){
        var w=modal('<h3 style="margin:0 0 10px;font-size:19px;color:#b91c1c">❌ This site is already added</h3>'
        +'<p style="font-size:14px;color:#475569;line-height:1.6"><strong>'+esc(domain)+'</strong> is already listed on Uplyncio at <strong>'+money(low.price)+'</strong>. <strong>You cannot add this site at a higher price</strong> ('+money(price)+') because it is already listed at '+money(low.price)+'. Please add it at a <strong>lower compete price</strong> than '+money(low.price)+'.</p>'
        +'<p style="font-size:14px;color:#475569;line-height:1.6">Are you the real owner of this site? Verify ownership (DNS, meta tag, file or domain email) — our system checks the proof itself. A verified owner is approved and can set their own price. If ownership is not verified, add the site as a Contributor at a compete price.</p>'
        +(low.rows.some(isAdminRow)
          ?'<p style="font-size:14px;color:#475569;line-height:1.6">This is an official Uplyncio listing. To compete, offer a <strong>lower price</strong> than '+money(low.price)+' (for example '+money(Math.max(1,low.price-1))+'). Your listing will go to the <strong>Compete section</strong> for review; the official listing stays first.</p>'
          :'<p style="font-size:14px;color:#475569;line-height:1.6">To compete, offer a <strong>lower price</strong> than '+money(low.price)+' (for example '+money(Math.max(1,low.price-1))+'). If your price is lower, the site will be added under your account; otherwise it cannot be added.</p>')
        +'<p style="font-size:14px;color:#475569;line-height:1.6">Example: to compete at <strong>'+money(Math.max(1,Math.floor(low.price-1)))+'</strong> you must reduce your price by <strong>'+money(Math.max(0,price-Math.max(1,Math.floor(low.price-1))))+'</strong> (from '+money(price)+' to '+money(Math.max(1,Math.floor(low.price-1)))+').</p>'
        +'<label style="font-size:13px;font-weight:700">Your competing price ($)</label>'
        +'<input id="uplDupPrice" type="number" min="1" step="1" value="'+Math.max(1,Math.floor(low.price-1))+'" style="width:100%;padding:11px;border:1px solid #cbd5e1;border-radius:9px;margin:6px 0 14px;font-size:15px;box-sizing:border-box">'
        +'<div style="display:flex;gap:10px;flex-wrap:wrap"><button id="uplDupCompete" style="background:#0f766e;color:#fff;border:none;border-radius:9px;padding:10px 18px;font-weight:700;cursor:pointer;font-family:inherit">Compete &amp; Add Site</button><button id="uplDupOwner" style="background:#b45309;color:#fff;border:none;border-radius:9px;padding:10px 18px;font-weight:700;cursor:pointer;font-family:inherit">👑 I am the owner — verify ownership</button>'+closeBtn()+'</div>');
        w.querySelector('#uplDupOwner').onclick=function(){
          w.remove();
          var ro=document.getElementById('role-owner');if(ro){ro.checked=true;if(typeof updateRoleDisplay==='function')updateRoleDisplay();}
          window._uplOwnershipResolved='';window._uplOwnershipSubmitted=false;
          window.submit(); /* ownership proof flow khulega, system khud check karega */
        };
        w.querySelector('#uplDupCompete').onclick=function(){
          var v=parseFloat(document.getElementById('uplDupPrice').value)||0;
          if(!(v>0&&v<low.price)){alert('Your price must be lower than '+money(low.price)+' to compete.');return;}
          if(priceInps[0])priceInps[0].value=v;
          if(typeof toast==='function')toast('⚔️ Competing at '+money(v)+' — you reduced '+money(Math.max(0,price-v))+'. Site will go Live and the previous publisher will be notified.','#0f766e');
          w.remove();window.submit();
        };
        queueEmailSummary('single',{added:[],notAdded:[{domain:domain,reason:'Already added by another publisher',existingPrice:low.price,yourPrice:price}]});
        return;
      }
      if(low&&price<low.price&&typeof toast==='function')toast(low.rows.some(isAdminRow)?('⚔️ Competing at '+money(price)+' vs official '+money(low.price)+' — your listing goes to the Compete section for review.'):('🏆 Competing at '+money(price)+' vs existing '+money(low.price)+' — site will move to your account.'),'#0f766e');
    }
    if(domain)queueEmailSummary('single',{added:[{domain:domain,price:price}],notAdded:[]});
  }catch(e){}
  return _origSubmit();
};
}
/* ── Bulk upload: summary + click-to-check duplicates + compete ── */
var _origImport=window.importSites;
if(typeof _origImport==='function'){
window.importSites=async function(){
  var list=(window.parsedSites||[]).slice();
  if(!list.length)return _origImport();
  var myUid=uid();
  /* Bilal bulk flow 18 Dec 2026: 30 upload, har site 2-3 bar ho to
     duplicate auto remove, unique review mein, already platform wali
     compete section mein, sample reject. Approve sirf admin review mein
     Ahrefs check ke baad — bulk se auto-approve kabhi nahi. */
  var byDomain={},fileDups=0,fileDupDomains=[];
  list.forEach(function(s){var d=norm(s.url);s._domain=d;
    if(byDomain[d]){fileDups++;fileDupDomains.push(d);}
    else byDomain[d]=s;});
  var uniq=Object.values(byDomain);
  var existing=await fetchExisting(uniq.map(function(s){return s._domain;}));
  var compete=[],review=[],ownDupDomains=[],approvedSites=[],pendingSites=[],rejectedSites=[],competeSites=[];
  function metric(v){var n=parseFloat(String(v==null?'':v).replace(/,/g,''));return isNaN(n)?null:n;}
  function criteria(s){
    var vals={keywords:metric(s.organicKeywords!=null?s.organicKeywords:s.keywords),traffic:metric(s.traffic),da:metric(s.da),dr:metric(s.dr)};
    var missing=[];
    if(!vals.keywords)missing.push('ranked keywords');
    if(!vals.traffic)missing.push('monthly traffic');
    if(!vals.da)missing.push('DA');
    if(!vals.dr)missing.push('DR');
    if(missing.length)return {status:'pending',reason:'Tool check pending — missing '+missing.join(', ')+' in sheet'};
    var fails=[];
    if(vals.keywords<20)fails.push('Ranked keywords '+vals.keywords+' (minimum 20)');
    if(vals.traffic<100)fails.push('Monthly traffic '+vals.traffic+' (minimum 100)');
    if(vals.da<10)fails.push('DA '+vals.da+' (minimum 10)');
    if(vals.dr<10)fails.push('DR '+vals.dr+' (minimum 10)');
    if(fails.length)return {status:'rejected',reason:fails.join('; ')};
    return {status:'pass',reason:'Criteria pass — '+vals.keywords+' keywords, '+vals.traffic+' traffic, DA '+vals.da+', DR '+vals.dr};
  }
  uniq.forEach(function(s){
    var ownDb=existing.some(function(r){return norm(r.domain)===s._domain&&isOwnRow(r,myUid);});
    var ownLocal=typeof window._uplOwnDuplicate==='function'&&window._uplOwnDuplicate(s._domain);
    if(ownDb||ownLocal){ownDupDomains.push(s._domain);return;}
    var price=parseFloat(s.p1||s.price)||0;
    var low=lowestOther(existing,s._domain,myUid);
    var crit=criteria(s);
    /* Bilal flow 22 Dec — ek site EK bucket:
       1) Criteria fail (keywords<20 / traffic<100 / DA<10 / DR<10)
          = Rejected, exact reason. Reject sirf isi par hoga.
       2) Already added by another publisher = Compete.
          Price kam + criteria pass = Live (jeet), pehle publisher ko
          notification. Price kam nahi = Compete bucket, wahan Compete
          button/popup se price kam karke jeet sakta hai.
       3) New site = Pending Review. Bilal check karke Live karega —
          bulk se direct Live nahi. Missing metrics bhi Pending. */
    var decision;
    if(crit.status==='rejected'){
      decision=crit;
      if(low)compete.push({site:s,domain:s._domain,existingPrice:low.price,yourPrice:price,admin:low.rows.some(isAdminRow),decision:decision});
    }else if(low){
      s._competeBulk=true;s._competeExistingPrice=low.price;
      var adminExisting=low.rows.some(isAdminRow);
      if(crit.status==='pass'&&price>0&&price<low.price&&!adminExisting){
        decision={status:'Live',reason:'Compete won — your price '+money(price)+' is lower than existing '+money(low.price)+'. Site is Live; previous publisher notified.'};
      }else{
        var need=Math.max(1,Math.floor(low.price-1));
        decision={status:'compete',reason:(crit.status==='pending'?crit.reason+'; ':'')
          +'Compete — already added at '+money(low.price)+', your price '+money(price)+'. '
          +(adminExisting?'Official Uplyncio listing stays first. ':'')
          +'To win, compete at '+money(need)+' or lower — reduce '+money(Math.max(0,price-need))+' using the Compete button.'};
      }
      compete.push({site:s,domain:s._domain,existingPrice:low.price,yourPrice:price,admin:adminExisting,decision:decision});
    }else{
      review.push(s);
      decision={status:'pending',reason:crit.status==='pass'
        ?'New site — Pending Review. '+crit.reason+'. Admin check ke baad Live hogi.'
        :crit.reason};
    }
    s._bulkDecision=decision.status;s.status=decision.status;
    if(decision.status==='rejected')s.rejectReason=decision.reason;
    else if(decision.status==='pending'||decision.status==='compete'){s.reviewReason=decision.reason;s.rejectReason=decision.reason;}
    else s.rejectReason='';
    if(decision.status==='Live')approvedSites.push(s);
    else if(decision.status==='rejected')rejectedSites.push(s);
    else if(decision.status==='compete')competeSites.push(s);
    else pendingSites.push(s);
  });
  var parseDupDomains=(window._uplBulkParseDuplicates||[]).slice();
  var parseSampleDomains=(window._uplBulkParseSamples||[]).slice();
  window._uplBulkParseDuplicates=[];window._uplBulkParseSamples=[];
  var dupRemoved=fileDups+ownDupDomains.length+parseDupDomains.length;
  var total=list.length+parseDupDomains.length+parseSampleDomains.length;
  var keep=review.concat(compete.map(function(c){return c.site;}));
  keep.forEach(function(s){if(!s.role)s.role='Contributor';});
  if(typeof window.updateUploadHistory==='function')window.updateUploadHistory('Processing');
  window.parsedSites=keep;
  _origImport();
  queueEmailSummary('bulk',{added:approvedSites.concat(pendingSites).concat(competeSites).map(function(s){return {domain:s._domain,price:parseFloat(s.p1||s.price)||0,note:(s.status==='Live'?'Compete won / Live':(s.status==='compete'?'Compete — '+(s.reviewReason||'lower price to win'):'Pending Review — '+(s.reviewReason||'tool check pending')))};}),
    notAdded:rejectedSites.map(function(s){return {domain:s._domain,reason:s.rejectReason};})
    .concat(ownDupDomains.concat(fileDupDomains).concat(parseDupDomains).map(function(d){return {domain:d,reason:'Duplicate removed — this site is already added in your account.'};}))
    .concat(parseSampleDomains.map(function(d){return {domain:d,reason:'Sample row skipped — please add your real website domain.'};}))});
  if(typeof window.updateUploadHistory==='function')window.updateUploadHistory('Completed',{total:total,approved:approvedSites.length,pending:pendingSites.length,compete:competeSites.length,rejected:rejectedSites.length,samplesSkipped:parseSampleDomains.length,duplicates:dupRemoved});
  function listBox(title,items,color,bg,border){
    if(!items.length)return '';
    return '<div style="background:'+bg+';border:1px solid '+border+';border-radius:10px;padding:12px;margin-bottom:12px;font-size:14px;color:'+color+'"><strong>'+title+'</strong>'
      +'<div style="margin-top:6px;font-size:13px;line-height:1.6">'+items.map(function(d){return esc(d);}).join(', ')+'</div></div>';
  }
  var w=modal('<h3 style="margin:0 0 12px;font-size:19px">📊 Bulk upload summary</h3>'
  +'<div style="display:grid;grid-template-columns:1fr 1fr;gap:10px;font-size:14px;margin-bottom:14px">'
  +'<div style="background:#eff6ff;border:1px solid #bfdbfe;border-radius:10px;padding:12px"><strong>'+total+'</strong> total in sheet</div>'
  +'<div style="background:#f0fdf4;border:1px solid #bbf7d0;border-radius:10px;padding:12px"><strong>'+approvedSites.length+'</strong> compete won / Live</div>'
  +'<div style="background:#fffbeb;border:1px solid #fde68a;border-radius:10px;padding:12px"><strong>'+pendingSites.length+'</strong> pending review (new sites)</div>'
  +'<div style="background:#fff7ed;border:1px solid #fed7aa;border-radius:10px;padding:12px"><strong>'+competeSites.length+'</strong> compete (already added)</div>'
  +'<div style="background:#fef2f2;border:1px solid #fecaca;border-radius:10px;padding:12px"><strong>'+rejectedSites.length+'</strong> rejected — sirf criteria fail</div>'
  +'<div style="background:#f8fafc;border:1px solid #e2e8f0;border-radius:10px;padding:12px"><strong>'+dupRemoved+'</strong> duplicates removed</div></div>'
   +' <p style="font-size:13px;color:#475569;line-height:1.6">Flow: <strong>already added = Compete</strong> (price kam ho to Live + pehle publisher ko notification, warna Compete button se price kam karo) · <strong>criteria fail = Rejected</strong> (keywords &lt;20, traffic &lt;100, DA/DR &lt;10, exact reason) · <strong>new site = Pending Review</strong> (admin check ke baad Live).</p>'
  +'<p style="font-size:13px;color:#475569;line-height:1.6">Count check: '+approvedSites.length+' Live + '+competeSites.length+' Compete + '+pendingSites.length+' Pending Review + '+rejectedSites.length+' Rejected + '+dupRemoved+' duplicates removed'+(parseSampleDomains.length?' + '+parseSampleDomains.length+' sample rows skipped':'')+' = <strong>'+total+' total</strong>.</p>'
  +listBox('🏆 Compete won / Live ('+approvedSites.length+')',approvedSites.map(function(s){return s._domain+' — '+(s.reviewReason||'Live');}),'#166534','#f0fdf4','#bbf7d0')
  +listBox('⚔️ Compete — already added ('+competeSites.length+')',competeSites.map(function(s){return s._domain+' — '+(s.reviewReason||'lower price to win');}),'#9a3412','#fff7ed','#fed7aa')
  +listBox('⏳ Pending Review — new sites ('+pendingSites.length+')',pendingSites.map(function(s){return s._domain+' — '+(s.reviewReason||'admin review');}),'#92400e','#fffbeb','#fde68a')
  +listBox('❌ Rejected — sirf criteria fail, reason ('+rejectedSites.length+')',rejectedSites.map(function(s){return s._domain+' — '+s.rejectReason;}),'#991b1b','#fef2f2','#fecaca')
  +listBox('❌ Duplicates removed ('+dupRemoved+')',ownDupDomains.concat(fileDupDomains).concat(parseDupDomains),'#991b1b','#fef2f2','#fecaca')
  +listBox('⏭️ Sample rows skipped ('+parseSampleDomains.length+')',parseSampleDomains,'#92400e','#fffbeb','#fde68a')
  +'<div style="margin-top:14px">'+closeBtn()+'</div>');
};
}

/* ── Summary email queue (sending needs phase-2 backend + Resend; queued honestly, never faked) ── */
function queueEmailSummary(kind,summary){
  try{
    var user=JSON.parse(localStorage.getItem('uplyncio_user')||'{}');
    if(!user.email)return;
    var F='Segoe UI,Helvetica,Arial,sans-serif';
    var rows='';
    (summary.added||[]).forEach(function(s){rows+='<tr><td style="padding:13px 16px;border-bottom:1px solid #e2e8f0;color:#0b1b2e;font:800 14px '+F+'">✅ '+esc(s.domain)+'</td><td style="padding:13px 16px;border-bottom:1px solid #e2e8f0;color:#047857;font:700 13px '+F+';text-align:right">'+esc(s.note||'Sent to review')+' at '+money(s.price)+'</td></tr>';});
    (summary.notAdded||[]).forEach(function(s){rows+='<tr><td style="padding:13px 16px;border-bottom:1px solid #e2e8f0;color:#0b1b2e;font:800 14px '+F+'">❌ '+esc(s.domain)+'</td><td style="padding:13px 16px;border-bottom:1px solid #e2e8f0;color:#b91c1c;font:700 13px '+F+';text-align:right">'+esc(s.reason)+(s.existingPrice?' (already added at '+money(s.existingPrice)+', your price '+money(s.yourPrice)+')':'')+'</td></tr>';});
    var body='<p style="color:#334155;font:400 15px/1.65 '+F+';margin:0 0 18px">Hi '+esc(user.name||'Publisher')+', here is the result of your '+(kind==='bulk'?'bulk upload':'site submission')+':</p>'
      +'<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="margin:0 0 18px"><tr>'
      +'<td width="48%" style="background:#ecfdf8;border:1.5px solid #14d8b5;border-radius:14px;padding:16px;text-align:center"><div style="color:#047857;font:900 30px '+F+'">'+(summary.added||[]).length+'</div><div style="color:#334155;font:800 11px '+F+';letter-spacing:1.2px;text-transform:uppercase;margin-top:4px">Approved / pending / compete</div></td>'
      +'<td width="4%"></td>'
      +'<td width="48%" style="background:#fef2f2;border:1.5px solid #fca5a5;border-radius:14px;padding:16px;text-align:center"><div style="color:#b91c1c;font:900 30px '+F+'">'+(summary.notAdded||[]).length+'</div><div style="color:#334155;font:800 11px '+F+';letter-spacing:1.2px;text-transform:uppercase;margin-top:4px">Not added</div></td>'
      +'</tr></table>'
      +(rows?'<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:#f8fbff;border:1px solid #d3dfee;border-radius:14px;margin:0 0 18px">'+rows+'</table>':'')
      +'<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:#fffbeb;border:1.5px solid #fcd34d;border-radius:12px"><tr><td style="padding:14px 16px;color:#92400e;font:400 13.5px/1.65 '+F+'">⚔️ <strong>Duplicate sites can be won</strong> by offering a lower price than the existing publisher — open your dashboard and compete.</td></tr></table>';
    var html=window._uplBrandedEmail('Your sites summary','🌐','Sites summary',body);
    var rec={to_email:user.email,publisher_id:uid(),subject:'Uplyncio — '+(kind==='bulk'?'Bulk upload':'Site submission')+' summary: '+(summary.added||[]).length+' added, '+(summary.notAdded||[]).length+' not added',html:html,summary:summary,status:'pending'};
    try{var q=JSON.parse(localStorage.getItem('uplyncio_email_queue')||'[]');q.push(Object.assign({queuedAt:new Date().toISOString()},rec));localStorage.setItem('uplyncio_email_queue',JSON.stringify(q.slice(-50)));}catch(e){}
    var eh=headers();eh['Prefer']='return=minimal';fetch(SB+'/rest/v1/email_queue',{method:'POST',headers:eh,body:JSON.stringify(rec)}).catch(function(){});
  }catch(e){}
}
window.UplDup={norm:norm,fetchExisting:fetchExisting,lowestOther:lowestOther,isOwnRow:isOwnRow,isAdminRow:isAdminRow};
})();

/* ── Publisher balance DB sync (Bilal 20 Dec 2026) ──
   Reserved = active orders ki publisher earnings, Balance = completed
   orders ki earnings (withdraw/deduction minus). Dono users table mein
   bhi sync hote hain taake admin/record mein bhi sahi rahen. */
(function(){
'use strict';
var _t=null,_last='';
window._uplPubBalanceSync=function(balance,reserved){
  var key=balance.toFixed(2)+'|'+reserved.toFixed(2);
  if(key===_last)return;_last=key;
  clearTimeout(_t);
  _t=setTimeout(function(){
    try{
      var u={};try{u=JSON.parse(localStorage.getItem('uplyncio_user')||'{}')}catch(e){}
      var email=(u.email||'').toLowerCase();if(!email)return;
      var base=(typeof SUPABASE_URL!=='undefined'&&SUPABASE_URL)||window._SB_URL2||'https://ridafwpazwqjhimecyyl.supabase.co';
      var k=(typeof SUPABASE_ANON_KEY!=='undefined'&&SUPABASE_ANON_KEY)||window._SB_KEY2||'';
      if(!k)return;
      var earned=0;
      if(Array.isArray(window.sampleOrders||sampleOrders)){(window.sampleOrders||sampleOrders).forEach(function(o){if(o.status==='completed')earned+=parseFloat(o.publisherPrice!=null&&o.publisherPrice!==''?o.publisherPrice:o.price)||0;});}
      fetch(base+'/rest/v1/users?email=eq.'+encodeURIComponent(email),{
        method:'PATCH',
        headers:{apikey:k,Authorization:'Bearer '+k,'Content-Type':'application/json',Prefer:'return=minimal'},
        body:JSON.stringify({balance:Math.max(0,balance),reserved:Math.max(0,reserved),total_earned:earned})
      }).catch(function(){});
    }catch(e){}
  },800);
};
})();
