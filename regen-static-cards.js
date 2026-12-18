/* Snapshot regenerate ke baad static first-25 cards fresh karne ke liye:
   node regen-static-cards.js
   buyer-sites.json parhta hai, traffic se top 25 leta hai, buyer.html mein
   __UPL_FIRST25 data + UPL_STATIC_CARDS block + resInfo count badal deta hai.
   Phir buyer.html commit/push karo. */
const fs=require('fs');
let snap=JSON.parse(fs.readFileSync('buyer-sites.json','utf8'));
let rows=Array.isArray(snap)?snap:(snap.sites||snap.rows||[]);
rows=rows.filter(s=>!s.status||s.status==='Live').sort((a,b)=>(b.traffic||0)-(a.traffic||0));
let first25=rows.slice(0,25);
global.window={__UPL_FIRST25:first25};
let cards=(function(){
 try{
  
  var FC={'united states':'us','india':'in','turkey':'tr','japan':'jp','germany':'de','france':'fr','spain':'es','brazil':'br','canada':'ca','chile':'cl','nigeria':'ng','russian federation':'ru','south korea':'kr','thailand':'th','venezuela':'ve','vietnam':'vn','united kingdom':'gb','pakistan':'pk','bangladesh':'bd','indonesia':'id','philippines':'ph','australia':'au'};
  var CM={'technology':'Tech','tech':'Tech','news & media':'News','news':'News','social media':'Marketing','blogging / lifestyle':'Lifestyle','business':'Business','education':'Education','sports':'Sports','general':'General'};
  function esc(s){return String(s==null?'':s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;');}
  function num(n){return Number(n||0).toLocaleString('en-US');}
  function mk(p){p=parseFloat(p)||0;return p>0?Math.ceil(p*1.3):0;}
  function flag(c){var code=FC[String(c||'').trim().toLowerCase()];
   if(!code)return '<span title="'+esc(c)+'" style="font-size:18px;line-height:1">🌐</span>';
   return '<img src="https://cdn.jsdelivr.net/gh/lipis/flag-icons@7.2.3/flags/4x3/'+code+'.svg" data-fb="https://flagcdn.com/w80/'+code+'.png" onerror="if(this.dataset.fb){this.src=this.dataset.fb;this.dataset.fb=\'\'}else{this.style.display=\'none\'}" width="38" height="25" alt="" title="'+esc(c)+'" loading="lazy" decoding="async" style="display:inline-block;width:38px;height:25px;object-fit:cover;border-radius:4px;border:1px solid rgba(15,23,42,.14);box-shadow:0 1px 3px rgba(15,23,42,.16);vertical-align:middle;flex-shrink:0">';}
  var h=window.__UPL_FIRST25.map(function(s,i){
   var prem=(s.da>=50&&s.dr>=50&&s.traffic>=20000&&(!s.organic_keywords||s.organic_keywords>=50));
   var cat=CM[String(s.category||'').trim().toLowerCase()]||'General';
   var tat=(s.tat_min&&s.tat_max&&s.tat_min!==s.tat_max)?(s.tat_min+'\u2013'+s.tat_max+' days'):((s.tat_max||s.tat)?((s.tat_max||s.tat)+' days'):'\u2014');
   var isTeam=(s.publisher_id==='ae12d527-68b2-495a-9d7e-c2b52db58b59'||s.publisher_id==='uplyncio_team_official'||String(s.publisher_email||'').toLowerCase()==='info@uplyncio.com');
   var upd=''; if(s.updated_at){var _d=new Date(s.updated_at); if(!isNaN(_d)){var _days=Math.floor((Date.now()-_d.getTime())/86400000); if(_days<=60){var _lbl=_days<=0?'Today':_days===1?'Yesterday':_days+' days ago'; upd='<span>🕒 Updated: <strong style="color:#1a202c">'+_d.toLocaleDateString('en-GB',{day:'numeric',month:'short',year:'numeric'})+' ('+_lbl+')</strong></span>';}}}
   var sample=''; if(s.sample_url){var _sh=String(s.sample_url).toLowerCase().replace(/^https?:\/\//,'').split('/')[0].replace(/^www\./,''); var _dh=String(s.url).toLowerCase().replace(/^www\./,''); if(_sh===_dh||_sh.endsWith('.'+_dh)||_dh.endsWith('.'+_sh)) sample='<span>📄 <a href="'+esc(String(s.sample_url).indexOf('http')===0?s.sample_url:'https://'+s.sample_url)+'" target="_blank" rel="noopener" onclick="event.stopPropagation()" style="color:#4f7cff;font-weight:700;text-decoration:none">Sample Post ↗</a></span>';}
   var details='<div style="display:flex;gap:14px;flex-wrap:wrap;padding:6px 16px;background:#fff;border-top:1px solid #f8faff;font-size:11px;color:#64748b">'
   +(s.organic_keywords>0?'<span>🔑 Ranked Keywords: <strong style="color:#1a202c">'+num(s.organic_keywords)+'</strong></span>':'')
   +(s.link_type?'<span>🔗 <strong style="color:#1a202c">'+esc(s.link_type)+'</strong></span>':'')
   +(s.language?'<span>🌐 Language: <strong style="color:#1a202c">'+esc(s.language)+'</strong></span>':'')
   +((s.max_links!==''&&s.max_links!==null&&s.max_links!==undefined)?'<span>🔢 Links Allowed: <strong style="color:#1a202c">'+esc(String(s.max_links))+'</strong></span>':'')
   +((s.li_accepted!==false&&mk(s.link_insertion_price))?'<span>🔗 LI Links Allowed: <strong style="color:#1a202c">1</strong></span>':'')
   +upd+sample+'</div>';
   var pubName=isTeam?'Uplyncio Team':(s.role||'Owner');
   var pubLine='<div style="display:flex;align-items:center;gap:10px;padding:7px 16px;background:#fafbff;border-top:1px solid #f1f5f9;flex-wrap:wrap">'
   +'<span style="display:inline-flex;align-items:center;gap:5px"><span style="position:relative;width:20px;height:20px;display:inline-flex;align-items:flex-end;justify-content:center"><span style="width:20px;height:20px;border-radius:50%;background:'+(isTeam?'linear-gradient(135deg,#4f7cff,#00d4aa)':'linear-gradient(135deg,#94a3b8,#64748b)')+';display:inline-flex;align-items:center;justify-content:center;font-size:8px;font-weight:900;color:#fff">'+esc(isTeam?'U':pubName.charAt(0).toUpperCase())+'</span>'+(isTeam?'<span style="position:absolute;top:-9px;font-size:11px;line-height:1">👑</span>':'')+'</span><span style="font-size:11px;font-weight:700;color:#374151">'+esc(pubName)+'</span></span>'
   +'<span style="width:1px;height:13px;background:#e2e8f0;display:inline-block"></span>'
   +'<span style="display:inline-flex;align-items:center;gap:2px"><span style="color:#f59e0b;font-size:10px">★★★★★</span><span style="font-size:11px;font-weight:700;color:#374151;margin-left:2px">5.0</span><span style="font-size:10px;color:#94a3b8;margin-left:1px">'+(isTeam?'(103)':'(new)')+'</span></span>'
   +'<span style="width:1px;height:13px;background:#e2e8f0;display:inline-block"></span>'
   +'<span style="display:inline-flex;align-items:center;gap:3px"><svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="#16a34a" stroke-width="2.5"><path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71"/><path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71"/></svg><span style="font-size:11px;font-weight:700;color:#16a34a">100% Link Life</span><span style="font-size:9px;color:#16a34a;background:#f0fdf4;border-radius:4px;padding:1px 5px">All active</span></span></div>';
   return '<div class="site-card'+(prem?' premium-card':'')+'" id="card_'+i+'" onclick="toggleExpand('+i+')" style="cursor:pointer">'
   +'<div class="card-top-wrap"><div class="card-top"><a class="site-url" href="https://'+esc(s.url)+'" target="_blank" onclick="event.stopPropagation()">'+esc(s.url)+'</a>'
   +(prem?'<span class="badge" style="background:linear-gradient(135deg,#f59e0b,#d97706);color:#fff;border:1px solid #d97706;font-size:10px;font-weight:800;padding:2px 9px;border-radius:20px;box-shadow:0 2px 8px rgba(245,158,11,.35)">⭐ Premium</span>':'')
   +((s.publisher_id==='ae12d527-68b2-495a-9d7e-c2b52db58b59'||s.publisher_id==='uplyncio_team_official'||String(s.publisher_email||'').toLowerCase()==='info@uplyncio.com')
     ?'<span class="badge" style="background:#fef9c3;color:#92400e;border:1px solid #fbbf24;font-size:10px;font-weight:700;padding:2px 9px;border-radius:20px">👑 Verified</span>'
     :'<span class="badge" style="background:#f0fdf4;color:#15803d;border:1px solid #86efac;font-size:10px;font-weight:700;padding:2px 9px;border-radius:20px">Unverified</span>')
   +(s.link_type?'<span class="badge b-df">● '+esc(s.link_type)+'</span>':'')
   +'<span class="badge b-cat">'+esc(cat)+'</span></div>'
   +'<button class="expand-toggle" onclick="event.stopPropagation();toggleExpand('+i+')" id="toggle_'+i+'">▼</button></div>'
   +'<div class="card-stats">'
   +'<div class="st"><div class="st-v blue">'+esc(s.da)+'</div><div class="st-l">Domain Authority<span class="st-sub">Moz DA</span></div></div>'
   +'<div class="st"><div class="st-v teal">'+esc(s.dr)+'</div><div class="st-l">Domain Rating<span class="st-sub">Ahrefs DR</span></div></div>'
   +'<div class="st"><div class="st-v"><span class="a-dot">a</span>'+num(s.traffic)+'</div><div class="st-l">Monthly Traffic<span class="st-sub">Ahrefs estimate</span></div></div>'
   +'<div class="st"><div class="st-v">'+num(s.organic_keywords)+'</div><div class="st-l">Ranked Keywords<span class="st-sub">Organic keywords</span></div></div>'
   +'<div class="st"><div class="st-v amber">'+tat+'</div><div class="st-l">Turnaround Time<span class="st-sub">TAT</span></div></div>'
   +'<div class="st"><div class="st-v">'+flag(s.country)+'</div><div class="st-l">Top Traffic Country</div></div></div>'
   +details+pubLine
   +'<div class="card-bottom" onclick="event.stopPropagation()"><div class="price-cols">'
   +'<div class="pc"><div class="pc-lbl">Content Placement</div><div class="pc-val">$'+mk(s.price)+'</div><div class="pc-sub">You write the article</div></div><div class="pc-sep"></div>'
   +'<div class="pc"><div class="pc-lbl">Write &amp; Publish</div><div class="pc-val">$'+mk(s.write_publish_price)+'</div><div class="pc-sub">Publisher writes</div></div></div>'
   +'<div style="font-size:10.5px;color:#94a3b8;padding:2px 16px 0">Price per post · 6% buyer fee applies when adding funds</div>'
   +'<div class="card-actions"><button class="btn-wish" onclick="event.stopPropagation();toggleSave('+i+',this)" title="Save" id="wish_'+i+'">♡</button>'
   +((s.li_accepted!==false&&mk(s.link_insertion_price))?'<button class="btn-li" onclick="event.stopPropagation();openModal('+i+',\'li\')">LI $'+mk(s.link_insertion_price)+'</button>':'')
   +'<button class="add-cart-btn" id="cart_btn_'+i+'" onclick="event.stopPropagation();toggleCart('+i+')">Add to Cart</button>'
   +'<button class="btn-buy" onclick="event.stopPropagation();openModal('+i+',\'article\')">Buy Post</button></div></div></div>';
  }).join('');
  return h;
 }catch(e){console.error(e);return '';}
})();
let html=fs.readFileSync('buyer.html','utf8');
html=html.replace(/window\.__UPL_FIRST25=\[.*?\];/s,'window.__UPL_FIRST25='+JSON.stringify(first25)+';');
html=html.replace(/<!--UPL_STATIC_CARDS_START.*?-->\n[\s\S]*?\n<!--UPL_STATIC_CARDS_END-->/,
 '<!--UPL_STATIC_CARDS_START (snapshot regenerate par ye block fresh first25 se badlo; node regen-static-cards.js)-->\n'+cards+'\n<!--UPL_STATIC_CARDS_END-->');
html=html.replace(/Results: <strong>[\d,]+ sites<\/strong>/,'Results: <strong>'+rows.length.toLocaleString('en-US')+' sites</strong>');
fs.writeFileSync('buyer.html',html);
console.log('static cards fresh:',first25.length,'kul sites:',rows.length);
