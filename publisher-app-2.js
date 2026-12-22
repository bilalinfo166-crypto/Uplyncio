/* publisher inline block 645567 */

/* upl-compete-tab 2026-12-13: Compete tab = meri woh sites jin ke domain par
   doosre publisher(s) ka bhi row hai (duplicate domain), ya jo compete jeet
   kar aayi hain (compete_won_at marker, SQL ke baad). Baaki sites is tab
   mein nahi aati. Approved compete site Live tab mein, rejected Rejected
   tab mein wajah ke saath — status waisa hi rehta hai, ye sirf filter hai. */
(function(){
'use strict';
var SB='https://ridafwpazwqjhimecyyl.supabase.co';
var KEY='sb_publishable_WU1giuRq6nM-GbGhZZGJxg_dnWSwYS3';
function norm(v){return String(v||'').trim().toLowerCase().replace(/['"\s]/g,'').replace(/^https?:\/\//,'').replace(/^[^@]*@/,'').split('/')[0].split('?')[0].split('#')[0].split(':')[0].replace(/^www\./,'').replace(/\.+$/,'');}
function headers(){return {'apikey':KEY,'Authorization':'Bearer '+KEY};}
var _sig='',_busy=false,_last=0,_timer=null;
function sigOf(domains){var h=domains.length;for(var i=0;i<domains.length;i++){var d=domains[i];for(var j=0;j<d.length;j++)h=(h*31+d.charCodeAt(j))>>>0;}return h+'_'+domains.length;}
async function refresh(force){
  if(_busy||!Array.isArray(window.mySites)||!window.mySites.length)return;
  var domains=[...new Set(window.mySites.map(function(s){return norm(s.url);}).filter(Boolean))];
  if(!domains.length)return;
  var sig=sigOf(domains);
  if(!force&&sig===_sig&&Date.now()-_last<300000)return;
  _busy=true;
  try{
    var myUid='';try{myUid=localStorage.getItem('uplyncio_currentUid')||'';}catch(e){}
    var myEmail='';try{myEmail=(JSON.parse(localStorage.getItem('uplyncio_user')||'{}').email||'').toLowerCase();}catch(e){}
    var others={};
    for(var i=0;i<domains.length;i+=80){
      var chunk=domains.slice(i,i+80),variants=[];
      chunk.forEach(function(d){variants.push(d);variants.push('www.'+d);});
      var url=SB+'/rest/v1/publisher_sites?select=domain,publisher_id,publisher_email,publisher_name,price,status&domain=in.('+variants.map(function(d){return '"'+d.replace(/"/g,'')+'"';}).join(',')+')&limit=1000';
      var r=await fetch(url,{headers:headers()});
      var rows=await r.json().catch(function(){return[];});
      if(!Array.isArray(rows))continue;
      rows.forEach(function(row){
        if(myUid&&String(row.publisher_id)===String(myUid))return;
        if(myEmail&&String(row.publisher_email||'').toLowerCase()===myEmail)return;
        var d=norm(row.domain);
        (others[d]=others[d]||[]).push(row);
      });
    }
    window.mySites.forEach(function(s){
      var list=others[norm(s.url)]||[];
      /* ek hi doosra publisher kai rows rakhe to ek dafa ginna */
      var seen={},uniq=[];
      list.forEach(function(row){var k=String(row.publisher_id||row.publisher_email||'');if(seen[k])return;seen[k]=1;uniq.push(row);});
      var myPrice=parseFloat(String(s.p1||s.price||'0').replace('$',''))||0;
      var lowest=uniq.length?Math.min.apply(null,uniq.map(function(r){return parseFloat(r.price)||0;})):0;
      s._compete=uniq.length>0||!!s.competeWonAt;
      s._competeOthers=uniq;
      s._competeLowest=lowest;
      /* jeet sirf strictly kam price par — barabar price par existing publisher jeetta hai */
      s._competeWinning=uniq.length?myPrice<lowest:true;
      s._competeTie=uniq.length?myPrice===lowest:false;
    });
    _sig=sig;_last=Date.now();
    if(typeof window.updateTabCounts==='function')window.updateTabCounts();
    if(typeof window.applyFilters==='function')window.applyFilters();
  }catch(e){/* compete check fail ho to baaki dashboard chalta rahe */}
  _busy=false;
}
function schedule(force){clearTimeout(_timer);_timer=setTimeout(function(){refresh(force);},700);}
/* sites load/merge ke baad khud refresh: applyFilters wrap karo */
if(typeof window.applyFilters==='function'&&!window._uplCompeteWrapped){
  window._uplCompeteWrapped=true;
  var _origApply=window.applyFilters;
  window.applyFilters=function(){var r=_origApply.apply(this,arguments);schedule(false);return r;};
}
if(typeof window.filterTab==='function'){
  var _origFilter=window.filterTab;
  window.filterTab=function(el,tab){var r=_origFilter.apply(this,arguments);if(tab==='compete')schedule(true);return r;};
}
setTimeout(function(){refresh(false);},2000);
setTimeout(function(){refresh(false);},6000);
window.UplCompeteTab={refresh:refresh};
})();

;
/* publisher inline block 649784 */

/* upl-publisher-dropdown 2026-12-13: sara data dropdown mein, foran
   deactivate/activate/delete (DB confirm ke baad), compete opportunities
   kam price mein — click par current price + max compete price + edit. */
(function(){
'use strict';
var SB='https://ridafwpazwqjhimecyyl.supabase.co';
var KEY='sb_publishable_WU1giuRq6nM-GbGhZZGJxg_dnWSwYS3';
function norm(v){return String(v||'').trim().toLowerCase().replace(/['"\s]/g,'').replace(/^https?:\/\//,'').replace(/^[^@]*@/,'').split('/')[0].split('?')[0].split('#')[0].split(':')[0].replace(/^www\./,'').replace(/\.+$/,'');}
function esc(s){return String(s==null?'':s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;');}
function headers(){return {'apikey':KEY,'Authorization':'Bearer '+KEY,'Content-Type':'application/json'};}
function uid(){try{return localStorage.getItem('uplyncio_currentUid')||'';}catch(e){return '';}}
function fmtNum(n){if(n===null||n===undefined||n==='')return '—';var v=parseFloat(String(n).replace(/,/g,''));if(isNaN(v))return '—';return v.toLocaleString('en-US',{maximumFractionDigits:2});}
function fmtDate(iso){if(!iso)return '—';var d=new Date(iso);if(isNaN(d))return '—';return d.toLocaleDateString('en-GB',{day:'numeric',month:'short',year:'numeric'});}
function ageTxt(m){m=parseInt(m)||0;if(!m)return '—';if(m<12)return m+' months';var y=Math.floor(m/12),r=m%12;return y+' yr'+(r?' '+r+' mo':'');}

window._siteOrderStats=function(s){
  var d=norm(s.url),done=0,total=0,earn=0;
  (window.sampleOrders||[]).forEach(function(o){
    if(norm(o.siteUrl||o.site)!==d)return;
    if(o.status==='rejected'||o.status==='archived')return;
    total++;
    if(o.status==='completed'){done++;earn+=parseFloat(o.publisherPrice||o.price)||0;}
  });
  return {done:done,total:total,earn:earn};
};
window._siteExtraHtml=function(s){
  var o=window._siteOrderStats(s);
  var comp='—';
  if(s._competeOthers&&s._competeOthers.length)comp='⚔️ '+s._competeOthers.length+' competing · lowest $'+s._competeLowest+' · '+(s._competeWinning?'🏆 winning':(s._competeTie?'same price — lower price to win':'lower price to win'));
  else if(s.competeWonAt)comp='🏆 Won by compete'+(s.competePrevPrice?' (was $'+s.competePrevPrice+')':'');
  var sample=s.samplePost?'<a href="'+esc(s.samplePost)+'" target="_blank" rel="noopener" style="color:#4f7cff;font-weight:700;text-decoration:none">View sample ↗</a>':'—';
  var cells=[
    ['Ahrefs Traffic',fmtNum(s.traffic)],['Ranked Keywords',fmtNum(s.organicKeywords||s.keywords)],
    ['Domain Age',ageTxt(s.domainAge)],['Orders Completed',o.done+' / '+o.total],
    ['Earnings (this site)','$'+o.earn.toFixed(0)],['Last Updated',fmtDate(s.updatedAt)],
    ['Sample Post',sample],['Compete Status',comp]
  ];
  var req=(s.requirements||s.req||'').trim();
  return "<div class='upl-det-extra' style='display:grid;grid-template-columns:repeat(4,1fr);gap:0;background:#fff;border:1px solid #e2e8f0;border-radius:12px;overflow:hidden;margin-bottom:18px;box-shadow:0 1px 6px rgba(0,0,0,.06)'>"+
    cells.map(function(c,i){
      return "<div style='padding:14px 20px;"+(i%4!==3?'border-right:1px solid #e2e8f0;':'')+(i<4?'border-bottom:1px solid #e2e8f0;':'')+"'><div style='font-size:10px;font-weight:700;color:#94a3b8;text-transform:uppercase;letter-spacing:.8px;margin-bottom:6px'>"+c[0]+"</div><div style='font-size:14px;font-weight:800;color:#0f172a'>"+c[1]+"</div></div>";
    }).join('')+"</div>"+
    (req?"<div class='upl-det-req' style='background:#fff;border:1px solid #e2e8f0;border-radius:12px;padding:14px 20px;margin-bottom:18px'><div style='font-size:10px;font-weight:700;color:#94a3b8;text-transform:uppercase;letter-spacing:.8px;margin-bottom:6px'>Requirements</div><div style='font-size:13px;color:#0f172a;line-height:1.6;white-space:pre-wrap'>"+esc(req)+"</div></div>":"");
};

window._patchSiteStatus=async function(s,dbStatus){
  var d=norm(s.url);if(!d||!uid())return true; /* local-only */
  try{
    var h=headers();h['Prefer']='return=representation';
    var r=await fetch(SB+'/rest/v1/publisher_sites?domain=eq.'+encodeURIComponent(d)+'&publisher_id=eq.'+encodeURIComponent(uid()),
      {method:'PATCH',headers:h,body:JSON.stringify({status:dbStatus})});
    if(!r.ok)return false;
    var rows=await r.json().catch(function(){return[];});
    return Array.isArray(rows)&&rows.length>0;
  }catch(e){return false;}
};

window._deleteSiteNow=async function(sid,btn){
  var s=(window.mySites||[]).find(function(x){return String(x.id)===String(sid);});
  if(!s)return;
  if(btn){btn.disabled=true;btn.textContent='Deleting…';}
  var d=norm(s.url),ok=true;
  if(d&&uid()&&s._fromSB!==false){
    try{
      var res=await window._sbSitesReq('/api/sites?domain='+encodeURIComponent(d)+'&publisher_id='+encodeURIComponent(uid()),{method:'DELETE'});
      var j=await res.json().catch(function(){return{};});
      ok=!!(j&&j.success);
    }catch(e){ok=false;}
  }
  if(!ok){
    if(btn){btn.disabled=false;btn.textContent='🗑 Delete Site';}
    if(typeof showToast==='function')showToast('⚠️ Delete failed — site not removed, please try again');
    return;
  }
  window.mySites=window.mySites.filter(function(x){return String(x.id)!==String(sid);});
  if(typeof saveSites==='function')saveSites();
  if(typeof applyFilters==='function')applyFilters();
  if(typeof showToast==='function')showToast('🗑️ Site deleted!');
};

/* ── Compete opportunities: doosre publishers ki Live sites ── */
var _opp=null,_oppBusy=false,_oppAt=0;
async function loadOpp(){
  if(_oppBusy||(_opp&&Date.now()-_oppAt<300000))return _opp;
  _oppBusy=true;
  try{
    var url=SB+'/rest/v1/publisher_sites?select=domain,url,publisher_id,publisher_email,da,dr,traffic,category,country,language,price,write_publish_price,link_type,tat,organic_keywords,domain_age,sample_url,li_links_allowed,status&status=in.(Live,live,Approved,approved,Active,active)&order=traffic.desc&limit=400';
    var r=await fetch(url,{headers:headers()});
    var rows=await r.json().catch(function(){return[];});
    if(!Array.isArray(rows))rows=[];
    var myUid=uid(),myEmail='';
    try{myEmail=(JSON.parse(localStorage.getItem('uplyncio_user')||'{}').email||'').toLowerCase();}catch(e){}
    var mine={};(window.mySites||[]).forEach(function(s){mine[norm(s.url)]=1;});
    var by={};
    rows.forEach(function(row){
      var d=norm(row.domain||row.url);if(!d||mine[d])return;
      if(myUid&&String(row.publisher_id)===String(myUid))return;
      if(myEmail&&String(row.publisher_email||'').toLowerCase()===myEmail)return;
      var price=parseFloat(row.price)||0;if(price<=1)return; /* $1 ya kam par compete nahi ho sakta */
      if(!by[d]||price<by[d].price)by[d]={domain:d,price:price,row:row};
    });
    _opp=Object.values(by).sort(function(a,b){return (parseFloat(b.row.traffic)||0)-(parseFloat(a.row.traffic)||0);});
    _oppAt=Date.now();
  }catch(e){_opp=_opp||[];}
  _oppBusy=false;
  return _opp;
}

/* ── Compete button popup (Bilal 22 Dec) ──
   Har compete site par Compete option: click par popup mein existing
   price, tumhari price, compete price (default existing-1) aur kitna
   kam karna hai (maslan $65 -> $39 = $26 kam). Submit par price update,
   site Live, pehle publisher Compete status + email/bell notification.
   Official admin listing demote nahi hogi — wahan site Compete rahegi. */
window._openCompetePopup=async function(sid){
  var s=(window.mySites||[]).find(function(x){return String(x.id)===String(sid);});
  if(!s)return;
  var domain=norm(s.url);
  var myPrice=parseFloat(String(s.p1||s.price||'0').replace('$',''))||0;
  var existing=s._competeLowest||0, others=s._competeOthers||[];
  if(window.UplDup&&window.UplDup.fetchExisting){
    try{
      var rows=await window.UplDup.fetchExisting([domain]);
      var low=window.UplDup.lowestOther(rows,domain,uid());
      if(low){existing=low.price;others=low.rows;}
    }catch(e){}
  }
  if(!existing){alert('Compete price check nahi ho saka — page refresh karke dobara try karein.');return;}
  var need=Math.max(1,Math.floor(existing-1));
  var adminExisting=others.some(function(r){return window.UplDup&&window.UplDup.isAdminRow(r);});
  var old=document.getElementById('uplCompeteModal');if(old)old.remove();
  var w=document.createElement('div');w.id='uplCompeteModal';
  w.style.cssText='position:fixed;inset:0;background:rgba(6,18,31,.62);z-index:9999;display:flex;align-items:center;justify-content:center;padding:14px;box-sizing:border-box';
  w.innerHTML='<div style="background:#fff;border-radius:16px;max-width:520px;width:100%;box-sizing:border-box;max-height:88vh;overflow:auto;overflow-x:hidden;padding:20px;font-family:inherit;color:#0f172a;box-shadow:0 24px 60px rgba(0,0,0,.35);word-wrap:break-word;overflow-wrap:anywhere">'
    +'<h3 style="margin:0 0 10px;font-size:19px">⚔️ Compete — '+esc(domain)+'</h3>'
    +'<p style="font-size:14px;color:#475569;line-height:1.65">This site is already listed at <strong>$'+existing+'</strong>. Your price is <strong>$'+myPrice+'</strong>. '
    +'To compete, set your price to <strong>$'+need+'</strong> or lower — you must reduce <strong id="uplCompReduce">$'+Math.max(0,myPrice-need)+'</strong>.</p>'
    +(adminExisting?'<p style="font-size:13px;color:#92400e;line-height:1.6">This is an official Uplyncio listing and stays first; your listing will stay in the Compete section.</p>'
      :'<p style="font-size:13px;color:#475569;line-height:1.6">On compete, your site goes <strong>Live</strong> and the previous publisher gets a notification so they can compete back.</p>')
    +'<label style="font-size:13px;font-weight:700">Your compete price ($)</label>'
    +'<input id="uplCompPrice" type="number" min="1" step="1" value="'+need+'" style="width:100%;padding:11px;border:1px solid #cbd5e1;border-radius:9px;margin:6px 0 14px;font-size:15px;box-sizing:border-box">'
    +'<div style="display:flex;gap:10px;flex-wrap:wrap"><button id="uplCompGo" style="background:#ea580c;color:#fff;border:none;border-radius:9px;padding:10px 18px;font-weight:700;cursor:pointer;font-family:inherit">⚔️ Compete</button>'
    +'<button id="uplCompClose" style="background:#f1f5f9;color:#334155;border:1px solid #e2e8f0;border-radius:9px;padding:10px 18px;font-weight:700;cursor:pointer;font-family:inherit">Close</button></div></div>';
  w.addEventListener('click',function(e){if(e.target===w)w.remove();});
  document.body.appendChild(w);
  var inp=w.querySelector('#uplCompPrice');
  inp.addEventListener('input',function(){
    var v=parseFloat(inp.value)||0;
    w.querySelector('#uplCompReduce').textContent='$'+Math.max(0,myPrice-v);
  });
  w.querySelector('#uplCompClose').onclick=function(){w.remove();};
  w.querySelector('#uplCompGo').onclick=async function(){
    var v=parseFloat(inp.value)||0;
    if(!(v>0&&v<existing)){alert('Your compete price must be lower than $'+existing+' (for example $'+need+').');return;}
    var btn=this;btn.disabled=true;btn.textContent='Competing…';
    s.p1=String(v);s.price='$'+v;s.guestPostPrice=String(v);
    if(adminExisting){
      s.status='compete';
      s.reviewReason='Compete — official listing at $'+existing+'; your price $'+v+'.';
    }else{
      s.status='Live';s.reviewReason='';s.rejectReason='';
      /* Pehle publisher: Compete status + email/bell notification */
      for(var i=0;i<others.length;i++){
        var o=others[i];
        try{var h=headers();h['Prefer']='return=minimal';
          await fetch(SB+'/rest/v1/publisher_sites?id=eq.'+encodeURIComponent(o.id),
            {method:'PATCH',headers:h,body:JSON.stringify({status:'Pending Review',review_reason:'Compete — competed by another publisher at $'+v+' — lower your price to win it back',updated_at:new Date().toISOString()})});
        }catch(e){}
        try{
          if(window.UplyncioEmail&&o.publisher_email){
            UplyncioEmail.queue('compete_lost',o.publisher_email,{name:o.publisher_name||'Publisher',site_url:domain,your_price:'$'+o.price,winning_price:'$'+v});
          }
          if(/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(String(o.publisher_id||''))){
            var nh=headers();nh['Prefer']='return=minimal';
            fetch(SB+'/rest/v1/notifications',{method:'POST',headers:nh,body:JSON.stringify({user_id:o.publisher_id,title:'⚔️ Your site was competed',message:domain+' was listed by another publisher at $'+v+' (your price $'+o.price+') and is now live under them. Lower your price below $'+v+' in the Compete tab to win it back.',icon:'⚔️'})}).catch(function(){});
          }
        }catch(e){}
      }
    }
    if(typeof saveSites==='function')saveSites([s]);
    w.remove();
    if(typeof showToast==='function')showToast(adminExisting?('⚔️ Compete price $'+v+' set — official listing stays first.'):('🏆 You won '+domain+' at $'+v+' — site is Live, previous publisher notified.'),'#0f766e');
    if(typeof applyFilters==='function')applyFilters();
    setTimeout(function(){if(window.UplCompeteTab)window.UplCompeteTab.refresh(true);},800);
  };
};

window._renderCompeteOpp=function(){
  var el=document.getElementById('competeOpp');if(!el)return;
  if(typeof currentTab==='undefined'||currentTab!=='compete'){el.style.display='none';return;}
  el.style.display='block';
  el.innerHTML='<div style="font-size:15px;font-weight:800;color:#9a3412;margin-bottom:4px">⚔️ Sites you can compete for</div>'
    +'<div style="font-size:12.5px;color:#7c2d12;margin-bottom:12px">These sites are listed by other publishers. Click a site to see its current price — list it at a lower price to win it. Your competing price can be edited before you submit.</div>'
    +'<input id="oppSearch" type="text" placeholder="Search a site to compete for…" oninput="window._oppFilter(this.value)" style="width:100%;max-width:420px;padding:9px 12px;border:1.5px solid #fed7aa;border-radius:9px;font-size:13px;font-family:inherit;outline:none;box-sizing:border-box;margin-bottom:12px" name="uplyncio-compete-search" autocomplete="off" autocorrect="off" autocapitalize="off" spellcheck="false" data-lpignore="true" data-1p-ignore readonly onfocus="this.removeAttribute(\'readonly\')">'
    +'<div id="oppList"><div style="font-size:13px;color:#9a3412">Checking compete opportunities…</div></div>';
  loadOpp().then(function(){window._oppFilter('');});
};
window._oppFilter=function(q){
  var el=document.getElementById('oppList');if(!el||!_opp)return;
  q=String(q||'').toLowerCase();
  var list=_opp.filter(function(o){return !q||o.domain.indexOf(q)>=0;}).slice(0,30);
  if(!list.length){el.innerHTML='<div style="font-size:13px;color:#9a3412">No compete sites found'+(q?' for “'+esc(q)+'”':'')+'.</div>';return;}
  el.innerHTML=list.map(function(o,i){
    var r=o.row,max=Math.max(1,Math.floor(o.price-1));
    return '<div style="background:#fff;border:1px solid #fed7aa;border-radius:10px;margin-bottom:8px;overflow:hidden">'
    +'<div onclick="window._oppToggle('+i+')" style="display:flex;align-items:center;gap:12px;padding:11px 14px;cursor:pointer;flex-wrap:wrap">'
    +'<span style="font-weight:700;font-size:13px;flex:1;min-width:160px">'+esc(o.domain)+'</span>'
    +'<span style="background:#e0e7ff;color:#4f7cff;font-size:11px;font-weight:700;padding:3px 8px;border-radius:5px">DA '+(r.da||0)+'</span>'
    +'<span style="background:#ccfbf1;color:#0d9488;font-size:11px;font-weight:700;padding:3px 8px;border-radius:5px">DR '+(r.dr||0)+'</span>'
    +'<span style="font-size:12px;color:#64748b">Traffic '+fmtNum(r.traffic)+'</span>'
    +'<span style="font-size:12px;color:#64748b">'+esc(r.category||'General')+'</span>'
    +'<span style="font-weight:800;font-size:14px">Listed at $'+o.price+'</span>'
    +'<span style="color:#ea580c;font-weight:800">▾</span></div>'
    +'<div id="oppDet'+i+'" style="display:none;padding:14px;border-top:1px solid #ffedd5;background:#fffbf5">'
    +'<div style="font-size:13px;color:#7c2d12;line-height:1.65;margin-bottom:12px">This site is currently listed at <strong>$'+o.price+'</strong>. '
    +'You can list it at <strong>maximum $'+max+'</strong> — your price must be lower than $'+o.price+' to win. '
    +'Ranked keywords: <strong>'+fmtNum(r.organic_keywords)+'</strong> · Domain age: <strong>'+ageTxt(r.domain_age)+'</strong> · '+(r.link_type||'Dofollow')+' · TAT '+((r.tat_min&&r.tat_max&&r.tat_min!==r.tat_max)?(r.tat_min+'–'+r.tat_max+' days'):((r.tat_max||r.tat)?((r.tat_max||r.tat)+' days'):'—'))+'.</div>'
    +'<div style="display:flex;gap:10px;flex-wrap:wrap;align-items:end">'
    +'<label style="font-size:12px;font-weight:700;color:#7c2d12">Your compete price ($)<br><input id="oppPrice'+i+'" type="number" min="1" max="'+max+'" step="1" value="'+max+'" style="width:140px;padding:9px;border:1.5px solid #fed7aa;border-radius:8px;font-size:14px;margin-top:4px"></label>'
    +'<label style="font-size:12px;font-weight:700;color:#7c2d12">Write &amp; publish ($)<br><input id="oppWrite'+i+'" type="number" min="0" step="1" value="'+(parseFloat(r.write_publish_price)||max+15)+'" style="width:140px;padding:9px;border:1.5px solid #fed7aa;border-radius:8px;font-size:14px;margin-top:4px"></label>'
    +'<button onclick="window._oppSubmit('+i+',this)" style="background:#ea580c;color:#fff;border:none;border-radius:8px;padding:10px 18px;font-size:13px;font-weight:700;cursor:pointer;font-family:inherit">⚔️ Compete &amp; Add Site</button>'
    +'</div></div></div>';
  }).join('');
  el._list=list;
};
window._oppToggle=function(i){
  var d=document.getElementById('oppDet'+i);
  if(d)d.style.display=d.style.display==='none'?'block':'none';
};
window._oppSubmit=async function(i,btn){
  var el=document.getElementById('oppList');var o=el&&el._list?el._list[i]:null;if(!o)return;
  var price=parseFloat((document.getElementById('oppPrice'+i)||{}).value)||0;
  var write=parseFloat((document.getElementById('oppWrite'+i)||{}).value)||0;
  if(!(price>0&&price<o.price)){alert('Your price must be lower than $'+o.price+' to compete for '+o.domain);return;}
  if(typeof window._uplOwnDuplicate==='function'&&window._uplOwnDuplicate(o.domain)){alert('This site is already added in your account.');return;}
  if(window.UplDup&&window.UplDup.fetchExisting){
    var _exO=await window.UplDup.fetchExisting([o.domain]);
    if(_exO.some(function(r){return window.UplDup.norm(r.domain)===o.domain&&window.UplDup.isOwnRow(r,uid());})){alert('This site is already added in your account.');return;}
  }
  if(btn){btn.disabled=true;btn.textContent='Competing…';}
  var user={};try{user=JSON.parse(localStorage.getItem('uplyncio_user')||'{}');}catch(e){}
  var r=o.row;
  var row={publisher_id:uid(),publisher_name:user.name||'',publisher_email:user.email||'',
    url:o.domain,domain:o.domain,da:parseInt(r.da)||0,dr:parseInt(r.dr)||0,traffic:parseInt(r.traffic)||0,
    category:r.category||'General',country:r.country||'USA',language:r.language||'English',
    price:price,write_publish_price:write,link_type:r.link_type||'Dofollow',tat:parseInt(r.tat)||5,
    organic_keywords:parseInt(r.organic_keywords)||null,domain_age:parseInt(r.domain_age)||null,
    sample_url:r.sample_url||'',status:'Live',role:'Contributor',site_id_local:String(Date.now())};
  try{
    var res=await window._sbSitesReq('/api/sites?upsert=1',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(row)});
    var j=await res.json().catch(function(){return{};});
    if(j&&(j.transferred>0||j.success)){
      _opp=null;_oppAt=0;
      if(typeof showToast==='function')showToast('🏆 You won '+o.domain+' at $'+price+' — now listed under your account');
      if(typeof loadSitesFromSupabase==='function')loadSitesFromSupabase();
      setTimeout(function(){window._renderCompeteOpp();},600);
    }else{
      if(btn){btn.disabled=false;btn.textContent='⚔️ Compete & Add Site';}
      alert('Could not compete for '+o.domain+' — it may have just been taken at a lower price. Refresh and try a lower price.');
    }
  }catch(e){
    if(btn){btn.disabled=false;btn.textContent='⚔️ Compete & Add Site';}
    alert('Could not compete right now — please try again.');
  }
};
})();

;
/* publisher inline block 663815 */

/* Stop browser autofill putting saved email/name into publisher search boxes on refresh */
(function(){
  var ids=['siteSearch','inboxSearch','oppSearch','oFilterTracking','oFilterUrl','oFilterPromoted','oFilterAnchor'];
  function clearSearch(){
    ids.forEach(function(id){
      var el=document.getElementById(id);
      if(el && document.activeElement!==el){ el.value=''; }
    });
  }
  document.addEventListener('DOMContentLoaded',function(){ clearSearch(); setTimeout(clearSearch,300); setTimeout(clearSearch,1000); });
  window.addEventListener('pageshow',function(){ clearSearch(); setTimeout(clearSearch,300); });
})();

;
/* publisher inline block upl-google-connected-status-2026-12-17 */

(function(){
'use strict';
var ROLE='publisher';
var SB='https://ridafwpazwqjhimecyyl.supabase.co';
var KEY='sb_publishable_WU1giuRq6nM-GbGhZZGJxg_dnWSwYS3';
function $(id){return document.getElementById(id)}
function esc(x){return String(x==null?'':x).replace(/[&<>"']/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]})}
function json(k){try{return JSON.parse(localStorage.getItem(k)||'null')}catch(e){return null}}
function token(){try{return localStorage.getItem('uplyncio_access_token')||''}catch(e){return ''}}
function localUser(){
 var u=json('uplyncio_user')||{};
 try{var uid=localStorage.getItem('uplyncio_currentUid')||u.uid||u.id;var d=uid?json('uplyncio_data_'+uid):null;if(d&&d.email)u=Object.assign({},d,u)}catch(e){}
 return u||{};
}
function localState(){
 var u=localUser();
 var email=String(u.email||'').trim();
 var gmail=/@(gmail|googlemail)\.com$/i.test(email);
 var google=!!(u.google===true||u.provider==='google'||u.auth_provider==='google'||u.login_provider==='google');
 return {connected:google||gmail,email:email,identityId:'',identities:0,source:google?'google-login':(gmail?'gmail':'')};
}
var state=Object.assign({checked:false},localState());
function render(){
 var btn=$('googleBtn');if(!btn)return;
 var card=btn.parentElement;
 var sub=$('uplGoogleStatusText');
 if(card&&!sub){
  sub=document.createElement('div');sub.id='uplGoogleStatusText';
  var left=card.querySelector('div');
  if(left){left.style.flexWrap='nowrap';left.style.minWidth='0';left.style.flex='1 1 auto';var wrap=document.createElement('div');wrap.style.cssText='display:flex;flex-direction:column;gap:2px';
   var label=left.querySelector('span:last-child');if(label)wrap.appendChild(label);wrap.appendChild(sub);left.appendChild(wrap);}
 }
 if(!state.checked&&!state.connected){
  if(card){card.style.background='#f8faff';card.style.border='1px solid var(--br)';card.style.boxShadow='none'}
  btn.outerHTML='<button id="googleBtn" type="button" disabled style="white-space:nowrap;flex:0 0 auto;background:#e2e8f0;color:#64748b;border:none;border-radius:10px;padding:9px 16px;font-size:13px;font-weight:800;font-family:inherit">Connect Google</button>';
  sub=$('uplGoogleStatusText');if(sub)sub.innerHTML='<span style="color:#64748b;font-weight:700;font-size:12px">Checking Google connection…</span>';
  return;
 }
 if(state.connected){
  if(card){card.style.gap='10px';card.style.padding='14px';var _l=card.querySelector('div');if(_l){_l.style.minWidth='0';_l.style.flex='1 1 auto'}card.style.background='linear-gradient(90deg,#f0fdf4,#dcfce7)';card.style.border='1.5px solid #22c55e';card.style.boxShadow='0 8px 22px rgba(34,197,94,.16)';card.style.borderRadius='14px'}
  btn.outerHTML='<button id="googleBtn" type="button" onclick="unlinkGoogle()" title="Google account connected" style="white-space:nowrap;flex:0 0 auto;background:#16a34a;color:#fff;border:none;border-radius:10px;padding:10px 14px;font-size:13px;font-weight:900;cursor:pointer;font-family:inherit;box-shadow:0 6px 16px rgba(22,163,74,.28)">✓ Connected</button>';
  sub=$('uplGoogleStatusText');if(sub)sub.innerHTML='<span style="color:#15803d;font-weight:900;font-size:12.5px">● Google connected</span>'+(state.email?'<span style="color:#166534;font-size:12px;overflow-wrap:anywhere"> · '+esc(state.email)+'</span>':'');
 }else{
  if(card){card.style.background='#f8faff';card.style.border='1px solid var(--br)';card.style.boxShadow='none'}
  btn.outerHTML='<button id="googleBtn" type="button" onclick="linkGoogle()" style="white-space:nowrap;flex:0 0 auto;background:#0f172a;color:#fff;border:none;border-radius:10px;padding:9px 16px;font-size:13px;font-weight:800;cursor:pointer;font-family:inherit">Connect Google</button>';
  sub=$('uplGoogleStatusText');if(sub)sub.innerHTML='<span style="color:#d97706;font-weight:800;font-size:12.5px">● Not connected</span><span style="color:#64748b;font-size:12px"> · Connect for one-tap Google sign-in</span>';
 }
 /* No Google badge in the settings hero; status stays in Link Accounts only. */
 var badge=$('uplGoogleHeroBadge');if(badge)badge.remove();
}
async function check(){
 var loc=localState();
 if(loc.connected){state=Object.assign({},state,loc,{checked:state.checked});render()}
 else render();
 var tok=token();
 if(!tok){state=Object.assign({checked:true},loc);render();return}
 try{
  var r=await fetch(SB+'/auth/v1/user',{headers:{apikey:KEY,Authorization:'Bearer '+tok}});
  if(!r.ok)throw new Error('session');
  var u=await r.json();
  var ids=Array.isArray(u.identities)?u.identities:[];
  var g=ids.filter(function(i){return i.provider==='google'})[0];
  var providers=(u.app_metadata&&u.app_metadata.providers)||[];
  var real=!!g||providers.indexOf('google')>=0||(u.app_metadata&&u.app_metadata.provider==='google');
  var email=(g&&g.identity_data&&g.identity_data.email)||u.email||loc.email||'';
  var gmail=/@(gmail|googlemail)\.com$/i.test(email);
  state={checked:true,connected:real||loc.connected||gmail,email:email,identityId:g?g.id:'',identities:ids.length,source:real?'identity':loc.source};
 }catch(e){
  state=Object.assign({checked:true},loc);
 }
 try{localStorage.setItem('uplyncio_google_state',JSON.stringify({checked:true,connected:!!state.connected,email:state.email||'',ts:Date.now()}))}catch(e){}
 render();
}
window.linkGoogle=function(){
 try{localStorage.setItem('uplyncio_oauth_role',ROLE);localStorage.setItem('uplyncio_oauth_role_explicit','1');localStorage.setItem('uplyncio_open_settings_after_oauth','1')}catch(e){}
 location.href=SB+'/auth/v1/authorize?provider=google&redirect_to='+encodeURIComponent('https://uplyncio.com/oauth-bridge.html');
};
window.unlinkGoogle=async function(){
 if(!state.connected)return;
 if(!state.identityId){if(window.toast)toast('✅ Google account connected'+(state.email?' · '+state.email:''),'#16a34a');return}
 if(state.identities<=1){if(window.toast)toast('Google is your only sign-in method, so it cannot be disconnected. Add a password first.','#d97706');return}
 if(!confirm('Disconnect Google account? You will no longer sign in with Google.'))return;
 try{
  var r=await fetch(SB+'/auth/v1/user/identities/'+encodeURIComponent(state.identityId),{method:'DELETE',headers:{apikey:KEY,Authorization:'Bearer '+token()}});
  if(!r.ok)throw new Error('failed');
  try{var u=json('uplyncio_user')||{};u.google=false;localStorage.setItem('uplyncio_user',JSON.stringify(u))}catch(e){}
  if(window.toast)toast('Google account disconnected.','#64748b');
  state={checked:true,connected:false,email:state.email,identityId:'',identities:0,source:''};try{localStorage.setItem('uplyncio_google_state',JSON.stringify({checked:true,connected:!!state.connected,email:state.email||'',ts:Date.now()}))}catch(e){}check();
 }catch(e){if(window.toast)toast('Could not disconnect Google. Please try again.','#dc2626')}
};
['showBuyerSettings','showSettings'].forEach(function(name){
 var old=window[name];
 if(typeof old==='function'&&!old._uplGoogleStatus){
  var wrapped=function(){var r=old.apply(this,arguments);setTimeout(check,150);return r};
  wrapped._uplGoogleStatus=true;window[name]=wrapped;
 }
});
render();
document.addEventListener('DOMContentLoaded',function(){setTimeout(check,500)});
setTimeout(check,700);
})();
