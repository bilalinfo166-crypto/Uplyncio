/* publisher inline block upl-chat-unread-closed-js-20261219b */
(function(){
var CLOSED=['completed','rejected','archived','cancelled','canceled'];
function isClosed(o){return o&&CLOSED.indexOf(String(o.status||'').toLowerCase())>=0;}
function findOrder(id){try{return (window.sampleOrders||[]).find(function(x){return x.id===id;});}catch(e){return null;}}
function sampleRead(){try{return JSON.parse(localStorage.getItem('upl_sample_chat_read')||'[]');}catch(e){return[];}}
function markSampleRead(id){var r=sampleRead();if(r.indexOf(id)<0){r.push(id);try{localStorage.setItem('upl_sample_chat_read',JSON.stringify(r));}catch(e){}}}
function applyColors(){
 var el=document.getElementById('inboxList');if(!el)return;
 var srows=el.querySelectorAll('.upl-sample-row');
 if(srows.length){
  var read=sampleRead(),ids=['sample-guest-post','sample-link-insertion'];
  srows.forEach(function(row,i){
   var isRead=read.indexOf(ids[i])>=0;
   row.classList.toggle('upl-read',isRead);
   row.style.background=isRead?'#fff':'#fffbeb';
  });
  return;
 }
 var orders=[];
 try{orders=(window.sampleOrders||[]).filter(function(o){return o&&o.chat&&o.chat.length>0;});}catch(e){}
 orders.sort(function(a,b){return new Date(b.chat[b.chat.length-1].timestamp)-new Date(a.chat[a.chat.length-1].timestamp);});
 var rows=el.children;
 for(var i=0;i<orders.length&&i<rows.length;i++)(function(o,row){
  var unread=!!o.unreadChat;
  row.style.background=unread?'#fffbeb':'#fff';
  row.onmouseover=function(){this.style.background=unread?'#fef3c7':'#f8faff';};
  row.onmouseout=function(){this.style.background=unread?'#fffbeb':'#fff';};
  row.onclick=function(){window.openInboxChat(o.id);};
 })(orders[i],rows[i]);
}
window.uplApplyChatRowColors=applyColors;
var _render=window.renderInboxList;
if(typeof _render==='function'){window.renderInboxList=function(){_render();applyColors();};}
function closedText(o){return '🔒 This chat is closed — this order is '+o.status+'. You can read the messages, but you cannot send new ones.';}
var _open=window.openInboxChat;
if(typeof _open==='function'){window.openInboxChat=function(id){
 _open(id);
 var o=findOrder(id),locked=document.getElementById('inboxChatLocked');
 if(o&&locked){
  if(isClosed(o)){
   var area=document.getElementById('inboxChatInputArea');if(area)area.style.display='none';
   locked.classList.add('upl-chat-closed');locked.style.display='block';locked.textContent=closedText(o);
  }else locked.classList.remove('upl-chat-closed');
 }
 applyColors();
};}
var _openChat=window.openChat;
if(typeof _openChat==='function'){window.openChat=function(id){
 _openChat(id);
 var o=findOrder(id),bar=document.getElementById('chatLockedBar');
 if(o&&bar){
  if(isClosed(o)){
   var wrap=document.getElementById('chatInputWrap');if(wrap)wrap.style.display='none';
   bar.classList.add('upl-chat-closed');bar.style.display='block';bar.textContent=closedText(o);
  }else bar.classList.remove('upl-chat-closed');
 }
 applyColors();
};}
var _sample=window.openSampleInboxChat;
if(typeof _sample==='function'){window.openSampleInboxChat=function(id){
 markSampleRead(id);
 _sample(id);
 var locked=document.getElementById('inboxChatLocked');
 if(locked)locked.classList.remove('upl-chat-closed');
 if(typeof window.renderInboxList==='function')window.renderInboxList();
 applyColors();
};}
/* Inbox khula ho aur naya msg aye to row foran yellow ho jaye */
setInterval(function(){
 var m=document.getElementById('inboxModal');
 if(m&&m.style.display==='flex')applyColors();
},2000);
})();

;
/* publisher inline block upl-trending-live-20261219 */

(function(){
var showAll=false,lastNiches=[],lastTotal=0;
function esc(v){return String(v==null?'':v).replace(/[&<>"']/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c];});}
function paintNiches(){
 var el=document.getElementById('trendingNichesList');if(!el)return;
 var list=showAll?lastNiches:lastNiches.slice(0,8);
 var cols=['linear-gradient(90deg,#4f7cff,#7c3aed)','linear-gradient(90deg,#00b894,#00d4aa)','linear-gradient(90deg,#f59e0b,#f97316)','linear-gradient(90deg,#ec4899,#f43f5e)','linear-gradient(90deg,#06b6d4,#3b82f6)','linear-gradient(90deg,#8b5cf6,#ec4899)','linear-gradient(90deg,#22c55e,#84cc16)','linear-gradient(90deg,#f43f5e,#f59e0b)'];
 var max=lastNiches.length?lastNiches[0].count:1;
 var html=list.map(function(n,i){
  var share=Math.round(n.count/lastTotal*1000)/10;
  var w=Math.max(7,Math.round(n.count/max*100));
  var meta='Avg $'+Math.round(n.price/n.count)+(n.daMax?' · DA '+n.daMin+'–'+n.daMax:'');
  return '<div class="upl-trend-row"><div class="upl-tr-rank" style="background:'+cols[i%8]+'">'+(i+1)+'</div>'
  +'<div><div class="upl-tr-name">'+esc(n.name)+'</div><div class="upl-tr-meta">'+meta+'</div></div>'
  +'<div class="upl-tr-barwrap"><div class="upl-tr-bar" style="width:'+w+'%;background:'+cols[i%8]+'">'+share+'%</div></div>'
  +'<div class="upl-tr-count">'+n.count.toLocaleString()+'<small>live sites</small></div>'
  +'</div>';}).join('');
 if(lastNiches.length>8)html+='<button class="upl-trend-more" onclick="window.uplTrendToggle()">'+(showAll?'Show less ↑':'Show all '+lastNiches.length+' niches ↓')+'</button>';
 el.innerHTML=html;
}
window.uplTrendToggle=function(){showAll=!showAll;paintNiches();};
function fetchAll(){
 var rows=[],offset=0;
 function page(){
  return fetch(_SB_URL2+'/rest/v1/publisher_sites?select=domain,category,da,price,tat,tat_min,tat_max&status=eq.Live&order=domain.asc&limit=1000&offset='+offset,{headers:{'apikey':_SB_KEY2,'Authorization':'Bearer '+_SB_KEY2}})
  .then(function(r){return r.json();}).then(function(batch){
   if(!Array.isArray(batch))batch=[];
   rows=rows.concat(batch);
   if(batch.length===1000){offset+=1000;return page();}
   return rows;
  });
 }
 return page();
}
window.renderTrending=function(){
 var el=document.getElementById('trendingNichesList');
 var pb=document.getElementById('priceBenchmarks');
 if(el)el.innerHTML='<div style="padding:22px 16px;text-align:center;color:var(--mu);font-size:13px">Checking live sites…</div>';
 fetchAll().then(function(rows){
  var byDomain={};
  rows.forEach(function(x){var d=String(x.domain||'').toLowerCase().replace(/^www\./,'');if(!d)return;if(!byDomain[d]||Number(x.price||0)<Number(byDomain[d].price||0))byDomain[d]=x;});
  var sites=Object.keys(byDomain).map(function(k){return byDomain[k];});
  var setT=function(id,v){var e=document.getElementById(id);if(e)e.textContent=v;};
  if(!sites.length){
   setT('trendStatNiche','—');setT('trendStatPrice','—');setT('trendStatDa','—');setT('trendStatTat','—');
   if(el)el.innerHTML='<div style="padding:32px 16px;text-align:center"><div style="font-size:15px;font-weight:700;color:var(--tx)">No live sites yet</div><div style="font-size:13px;color:var(--t2)">Live sites will appear here as publishers list them</div></div>';
   if(pb)pb.innerHTML='<div style="padding:16px;font-size:13px;color:var(--mu);text-align:center">No live sites yet</div>';
   return;
  }
  var cats={};
  function normCat(v){var c=String(v||'General').split(',')[0].trim().toLowerCase();var map={'technology':'Tech','tech':'Tech','business':'Business','news':'News','sports':'Sports','sport':'Sports','education':'Education','finance':'Finance','marketing':'Marketing','real estate':'Real Estate','travel':'Travel','health':'Health','saas':'SaaS','lifestyle':'Lifestyle','food':'Food','crypto':'Crypto','law':'Law','general':'General'};if(map[c])return map[c];for(var k in map){if(c.indexOf(k)>-1)return map[k];}return 'General';}
  sites.forEach(function(x){var c=normCat(x.category);if(!cats[c])cats[c]={name:c,count:0,price:0,daMin:999,daMax:0};var g=cats[c];g.count++;g.price+=Number(x.price||0);var da=Number(x.da||0);if(da>0){g.daMin=Math.min(g.daMin,da);g.daMax=Math.max(g.daMax,da);}});
  lastNiches=Object.keys(cats).map(function(k){return cats[k];}).sort(function(a,b){return b.count-a.count;});
  lastTotal=sites.length;showAll=false;
  var avg=sites.reduce(function(t,x){return t+Number(x.price||0);},0)/sites.length;
  var das=sites.map(function(x){return Number(x.da||0);}).filter(function(v){return v>0;});
  var tats=sites.map(function(x){return Number(x.tat_min||x.tat||x.tat_max||0);}).filter(function(v){return v>0;});
  setT('trendStatNiche',lastNiches[0].name);
  setT('trendStatNicheSub',lastNiches[0].count+' live sites in this niche');
  setT('trendStatPrice','$'+Math.round(avg));
  setT('trendStatDa',das.length?('DA '+Math.min.apply(null,das)+'–'+Math.max.apply(null,das)):'—');
  setT('trendStatTat',tats.length?(Math.min.apply(null,tats)+' Days'):'—');
  paintNiches();
  if(pb){
   var bands=[[10,20],[20,30],[30,50],[50,70],[70,90],[90,101]];
   var bcols=['linear-gradient(180deg,#38bdf8,#4f7cff)','linear-gradient(180deg,#00d4aa,#00b894)','linear-gradient(180deg,#a3e635,#22c55e)','linear-gradient(180deg,#fbbf24,#f59e0b)','linear-gradient(180deg,#fb923c,#f97316)','linear-gradient(180deg,#f472b6,#8b5cf6)'];
   var bdata=bands.map(function(b){var inBand=sites.filter(function(x){var da=Number(x.da||0);return da>=b[0]&&da<b[1];});if(!inBand.length)return null;var ps=inBand.map(function(x){return Number(x.price||0);});return{lab:'DA '+(b[1]>100?'90+':b[0]+'–'+b[1]),avg:Math.round(ps.reduce(function(t,v){return t+v;},0)/ps.length),n:inBand.length};}).filter(Boolean);
   if(bdata.length){var mx=Math.max.apply(null,bdata.map(function(d){return d.avg;}));
    pb.innerHTML='<div class="upl-da-chart">'+bdata.map(function(d,i){var h=Math.max(10,Math.round(d.avg/mx*104));return '<div class="upl-da-col"><div class="upl-da-val">$'+d.avg+'</div><div class="upl-da-bar" style="height:'+h+'px;background:'+bcols[i%6]+'"></div><div class="upl-da-lab">'+d.lab+'</div><div class="upl-da-sub">'+d.n+' sites</div></div>';}).join('')+'</div><div style="padding:4px 16px 12px;font-size:11px;color:var(--mu);text-align:center">Average live price by Domain Authority</div>';
   }else pb.innerHTML='<div style="padding:16px;font-size:13px;color:var(--mu);text-align:center">No live sites yet</div>';
  }
 }).catch(function(){
  if(el)el.innerHTML='<div style="padding:32px 16px;text-align:center"><div style="font-size:15px;font-weight:700;color:var(--tx)">Could not load live sites</div><div style="font-size:13px;color:var(--t2)">Please refresh to try again</div></div>';
 });
};
})();

;
/* publisher inline block upl-chat-badge-js-20261219c */
(function(){
/* Exact unread MESSAGES count: 10 unread = 10, read honay par utnay hi kam.
   Sample chats bhi count hoti hain jab tak read na hon. Live poll + storage. */
var SAMPLE_INCOMING={'sample-guest-post':2,'sample-link-insertion':2};
function readMap(){try{return JSON.parse(localStorage.getItem('upl_pub_chat_read')||'{}');}catch(e){return{};}}
function sampleRead(){try{return JSON.parse(localStorage.getItem('upl_sample_chat_read')||'[]');}catch(e){return[];}}
function orders(){try{return Array.isArray(window.sampleOrders)?window.sampleOrders:[];}catch(e){return[];}}
function hasRealChat(){return orders().some(function(o){return o&&o.chat&&o.chat.length>0;});}
function orderUnread(o,rm){
 if(!o||!o.chat||!o.chat.length)return 0;
 var key=o.id, seen=rm[key];
 var incoming=o.chat.filter(function(m){return m&&m.sender!=='publisher';});
 if(seen!=null){
  return incoming.filter(function(m){return new Date(m.timestamp).getTime()>seen;}).length;
 }
 if(!o.unreadChat)return 0;
 var flagged=incoming.filter(function(m){return m.read===false;}).length;
 if(flagged)return flagged;
 /* legacy: publisher ke akhri msg ke baad walay buyer msgs */
 var n=0;
 for(var i=o.chat.length-1;i>=0;i--){if(o.chat[i].sender==='publisher')break;if(o.chat[i].sender!=='publisher')n++;}
 return Math.max(n,1);
}
function totalUnread(){
 var rm=readMap(), total=0;
 orders().forEach(function(o){total+=orderUnread(o,rm);});
 if(!hasRealChat()){
  var sr=sampleRead();
  Object.keys(SAMPLE_INCOMING).forEach(function(id){if(sr.indexOf(id)<0)total+=SAMPLE_INCOMING[id];});
 }
 return total;
}
function markRead(id){
 if(!id)return;
 var rm=readMap();rm[id]=Date.now();
 try{localStorage.setItem('upl_pub_chat_read',JSON.stringify(rm));}catch(e){}
}
function render(){
 /* Jo chat is waqt khuli hai us ke msgs read samjho */
 try{
  var modal=document.getElementById('inboxModal');
  if(modal&&modal.style.display==='flex'&&window.currentInboxOrderId)markRead(window.currentInboxOrderId);
  var cm=document.getElementById('chatModal');
  if(cm&&cm.style.display==='flex'&&window.currentChatOrderId)markRead(window.currentChatOrderId);
 }catch(e){}
 var n=totalUnread();
 var dot=document.getElementById('inboxDot');
 if(dot){
  dot.textContent=n>0?String(n):'';
  dot.style.display=n>0?'block':'none';
  dot.setAttribute('aria-label',n+' unread messages');
 }
 return n;
}
window.uplChatUnreadCount=totalUnread;
window.uplUpdateChatBadge=render;
/* Purana updateInboxDot 9+ cap aur conversation count tha — exact wala lagao */
window.updateInboxDot=function(){render();try{if(typeof renderNotifDot==='function')renderNotifDot();}catch(e){}};
['openInboxChat','openChat'].forEach(function(fn){
 var orig=window[fn];if(typeof orig!=='function')return;
 window[fn]=function(id){markRead(id);orig(id);markRead(id);render();};
});
var _sample=window.openSampleInboxChat;
if(typeof _sample==='function'){window.openSampleInboxChat=function(id){_sample(id);render();};}
var _inbox=window.openInbox;
if(typeof _inbox==='function'){window.openInbox=function(){_inbox();render();};}
window.addEventListener('storage',render);
document.addEventListener('visibilitychange',function(){if(!document.hidden)render();});
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',render);else render();
setInterval(render,1500);
})();

;
/* publisher inline block upl-pub-orders-footer-js-20261219 */
(function(){function setH(){var tb=document.querySelector('.tb');if(tb)document.documentElement.style.setProperty('--upl-tb-h',tb.offsetHeight+'px');}window.addEventListener('resize',setH);window.addEventListener('orientationchange',setH);if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',setH);else setH();setTimeout(setH,300);})();
;
/* publisher inline block upl-orders-mobile-card-js-20261219 */
(function(){
var _origRender=window.renderOrders,_origOpen=window.openOrderDetail,_origClose=window.closeOrderDetail;
if(typeof _origRender!=='function'||typeof _origOpen!=='function')return;
var _modal=document.getElementById('orderDetailModal');
var _inner=_modal?_modal.firstElementChild:null;
var _inlineId=null;
function _restore(){if(_modal&&_inner&&_inner.parentNode!==_modal)_modal.appendChild(_inner);document.querySelectorAll('.upl-ord-card.upl-ord-open').forEach(function(c){c.classList.remove('upl-ord-open');});_inlineId=null;}
function _decorate(){document.querySelectorAll('#ordersList .upl-ord-card').forEach(function(card){
 var head=card.firstElementChild; if(head){head.classList.add('upl-ord-head');var svc=head.children[0],acts=head.children[1];if(svc)svc.classList.add('upl-ord-service');if(acts){acts.classList.add('upl-ord-actions');acts.querySelectorAll('button').forEach(function(b){var oc=b.getAttribute('onclick')||'';if(oc.indexOf('acceptOrder')>-1)b.classList.add('upl-ord-accept');else if(oc.indexOf('rejectOrder')>-1)b.classList.add('upl-ord-reject');else if(oc.indexOf('openChat')>-1)b.classList.add('upl-ord-chat');else if(oc.indexOf('markDone')>-1)b.classList.add('upl-ord-submit');});acts.querySelectorAll(':scope > span').forEach(function(sp){sp.classList.add('upl-ord-status');});}}
 var grid=card.querySelector(':scope > .upl-ord-grid'); if(grid){var n=grid.nextElementSibling;while(n){if(!n.classList.contains('upl-ord-inline'))n.classList.add('upl-ord-extra');n=n.nextElementSibling;}}
 var btn=null;card.querySelectorAll('button').forEach(function(b){if((b.getAttribute('onclick')||'').indexOf('openOrderDetail')>-1)btn=b;});
 if(!btn)return;var m=(btn.getAttribute('onclick')||'').match(/openOrderDetail\('([^']+)'\)/);if(!m)return;
 card.setAttribute('data-oid',m[1]);btn.classList.add('upl-ord-details-btn');btn.setAttribute('onclick',"openOrderDetail('"+m[1]+"',this)");btn.setAttribute('aria-expanded','false');
 if(!card.querySelector(':scope > .upl-ord-inline')){var slot=document.createElement('div');slot.className='upl-ord-inline';card.appendChild(slot);}
});}
function _attach(id){var card=document.querySelector('#ordersList .upl-ord-card[data-oid="'+id+'"]');if(!card||!_inner)return false;var slot=card.querySelector(':scope > .upl-ord-inline');if(!slot)return false;slot.appendChild(_inner);card.classList.add('upl-ord-open');_inlineId=id;var db=card.querySelector('.upl-ord-details-btn');if(db)db.setAttribute('aria-expanded','true');if(_modal)_modal.style.display='none';document.body.style.overflow='';document.body.style.paddingRight='';document.documentElement.style.overflow='';return true;}
/* Bilal 19Dec: dropdown auto band na ho — 30s live refresh/render par khula dropdown waisa hi khula rahe, sirf user Details/X dabaye to band ho. Article/input state bhi preserve. */
window.renderOrders=function(){var keep=(window.innerWidth<=820)?_inlineId:null;var sy=window.scrollY;_restore();var r=_origRender.apply(this,arguments);_decorate();if(keep){if(_attach(keep)){window.scrollTo(0,sy);}else{_origClose.apply(this,arguments);}}return r;};
window.closeOrderDetail=function(){_restore();return _origClose.apply(this,arguments);};
window.openOrderDetail=function(id,btn){
 var mobile=window.innerWidth<=820;
 if(mobile&&btn&&_inlineId===id){window.closeOrderDetail();return;}
 _restore();
 var r=_origOpen.apply(this,arguments);
 if(!mobile||!_modal||!_inner)return r;
 var card=btn?btn.closest('.upl-ord-card'):document.querySelector('#ordersList .upl-ord-card[data-oid="'+id+'"]');
 if(!card)return r;
 _attach(id);
 return r;
};
window.addEventListener('resize',function(){if(window.innerWidth>820&&_inlineId&&_modal&&_inner){_restore();_modal.style.display='flex';document.body.style.overflow='hidden';}});
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',_decorate);else _decorate();
})();

;
/* publisher inline block upl-order-chat-mobile-full-js-20261219e */
(function(){
/* Mobile: sidebar ki lambi Order Info/Requirements ki jagah upar compact info,
   chat full screen, header mein back button. */
function esc(t){return String(t==null?'':t).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;');}
function addBack(){
 var modal=document.getElementById('chatModal');if(!modal||document.getElementById('chatBackBtn'))return;
 var head=modal.children[1]&&modal.children[1].firstElementChild;if(!head)return;
 var b=document.createElement('button');b.id='chatBackBtn';b.type='button';
 b.setAttribute('aria-label','Back to orders');b.textContent='←';
 b.onclick=function(){if(typeof closeChat==='function')closeChat();};
 head.insertBefore(b,head.firstChild);
}
function compact(id){
 if(window.innerWidth>820)return;
 var o=null;try{o=sampleOrders.find(function(x){return x.id===id;});}catch(e){}
 var sb=document.getElementById('chatSidebarContent');if(!o||!sb)return;
 var sc=(typeof statusConfig!=='undefined'&&statusConfig[o.status])||{label:o.status||'',bg:'#f1f5f9',color:'#64748b'};
 sb.innerHTML='<div class="upl-oc-info">'
  +'<div class="upl-oc-row"><b>'+esc(o.taskId||o.id)+'</b>'
  +'<span class="upl-oc-site">'+esc(o.siteUrl||o.site||'')+'</span>'
  +'<span>'+esc(o.type||'')+'</span>'
  +'<span style="background:'+sc.bg+';color:'+sc.color+';font-size:10.5px;font-weight:700;padding:2px 9px;border-radius:100px">'+esc(sc.label)+'</span>'
  +'<span class="upl-oc-price">$'+esc(o.price)+'</span></div>'
  +(o.anchor?'<div class="upl-oc-anchor">Anchor: '+esc(o.anchor)+'</div>':'')
  +(o.requirements?'<details class="upl-oc-req"><summary>Requirements ▸</summary><div>'+esc(o.requirements)+'</div></details>':'')
  +'</div>';
}
var _open=window.openChat;
if(typeof _open==='function'){window.openChat=function(id){_open(id);addBack();compact(id);};}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',addBack);else addBack();
})();

;
/* publisher inline block upl-order-chat-badge-js-20261219f */
(function(){
/* Har order chat icon = usi order ke exact unread msgs (1,2,3,4...),
   header chat = sab orders ka total. Chat read karte hi dono se khatam. */
function readMap(){try{return JSON.parse(localStorage.getItem('upl_pub_chat_read')||'{}');}catch(e){return{};}}
function orders(){try{return Array.isArray(window.sampleOrders)?window.sampleOrders:[];}catch(e){return[];}}
function orderUnread(o,rm){
 if(!o||!o.chat||!o.chat.length)return 0;
 var seen=rm[o.id];
 var incoming=o.chat.filter(function(m){return m&&m.sender!=='publisher';});
 if(seen!=null)return incoming.filter(function(m){return new Date(m.timestamp).getTime()>seen;}).length;
 if(!o.unreadChat)return 0;
 var flagged=incoming.filter(function(m){return m.read===false;}).length;
 if(flagged)return flagged;
 var n=0;
 for(var i=o.chat.length-1;i>=0;i--){if(o.chat[i].sender==='publisher')break;if(o.chat[i].sender!=='publisher')n++;}
 return Math.max(n,1);
}
function openId(){
 try{
  var cm=document.getElementById('chatModal');
  if(cm&&cm.style.display==='flex'&&window.currentChatOrderId)return window.currentChatOrderId;
  var im=document.getElementById('inboxModal');
  if(im&&im.style.display==='flex'&&window.currentInboxOrderId)return window.currentInboxOrderId;
 }catch(e){}
 return null;
}
function setBadge(btn,n){
 if(!btn)return;
 btn.style.position='relative';
 btn.style.overflow='visible';
 var b=btn.querySelector(':scope > .upl-order-chat-badge');
 if(n>0){
  if(!b){b=document.createElement('span');b.className='upl-order-chat-badge';btn.appendChild(b);}
  if(b.textContent!==String(n))b.textContent=String(n);
  b.style.display='block';
  btn.setAttribute('aria-label','Chat, '+n+' unread message'+(n===1?'':'s'));
 }else if(b){b.remove();}
}
function render(){
 var rm=readMap(),open=openId(),counts={};
 orders().forEach(function(o){counts[o.id]=(o.id===open)?0:orderUnread(o,rm);});
 document.querySelectorAll('button[onclick*="openChat("]').forEach(function(btn){
  var m=(btn.getAttribute('onclick')||'').match(/openChat\(['"]([^'"]+)['"]\)/);
  if(!m)return;
  /* purana khaali badge span hatao, exact number wala lagao */
  btn.querySelectorAll(':scope > span:not(.upl-order-chat-badge)').forEach(function(s){s.remove();});
  setBadge(btn,counts[m[1]]||0);
 });
 /* Inbox rows par bhi usi order ka exact count */
 document.querySelectorAll('[onclick*="openInboxChat("],[onclick*="openChatFromInbox("]').forEach(function(row){
  var m=(row.getAttribute('onclick')||'').match(/open(?:InboxChat|ChatFromInbox)\(['"]([^'"]+)['"]\)/);
  if(!m||row.tagName==='BUTTON')return;
  row.style.position='relative';
  setBadge(row,counts[m[1]]||0);
 });
 try{if(typeof window.uplUpdateChatBadge==='function')window.uplUpdateChatBadge();}catch(e){}
 return counts;
}
window.uplOrderChatUnreadCounts=render;
document.addEventListener('click',function(e){
 var btn=e.target&&e.target.closest?e.target.closest('button[onclick*="openChat("]'):null;
 if(btn){var b=btn.querySelector('.upl-order-chat-badge');if(b)b.remove();}
 setTimeout(render,80);setTimeout(render,400);
},true);
window.addEventListener('storage',render);
document.addEventListener('visibilitychange',function(){if(!document.hidden)render();});
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',render);else render();
setInterval(render,1000);
})();

;
/* publisher inline block upl-orders-pagination-js-20261219f */
(function(){
var PER=10,page=1,lastSig='';
function cards(){return Array.prototype.slice.call(document.querySelectorAll('#ordersList .upl-ord-card'));}
function controls(){
 var list=document.getElementById('ordersList');if(!list)return null;
 var c=document.getElementById('uplOrdPagination');
 if(!c){c=document.createElement('div');c.id='uplOrdPagination';c.className='upl-ord-pagination';list.parentNode.insertBefore(c,list.nextSibling);}
 return c;
}
function pageNums(totalPages){
 var nums=[],i;
 if(totalPages<=7){for(i=1;i<=totalPages;i++)nums.push(i);return nums;}
 var keep={};[1,2,page-1,page,page+1,totalPages-1,totalPages].forEach(function(n){if(n>=1&&n<=totalPages)keep[n]=1;});
 var prev=0;
 Object.keys(keep).map(Number).sort(function(a,b){return a-b;}).forEach(function(n){
  if(prev&&n-prev>1)nums.push('…');
  nums.push(n);prev=n;
 });
 return nums;
}
function apply(scroll){
 var list=document.getElementById('ordersList');if(!list)return;
 var all=cards(),total=all.length,totalPages=Math.max(1,Math.ceil(total/PER));
 if(page>totalPages)page=totalPages;
 if(page<1)page=1;
 all.forEach(function(card,i){
  var show=i>=(page-1)*PER&&i<page*PER;
  card.style.display=show?'':'none';
 });
 var c=controls();if(!c)return;
 var sig=total+'/'+page+'/'+totalPages;
 if(sig!==lastSig){
  lastSig=sig;
  if(totalPages<=1){c.innerHTML=total?'<span class="upl-pg-info">Page 1 of 1 ('+total+' order'+(total===1?'':'s')+')</span>':'';c.style.display=total?'flex':'none';}
  else{
   c.style.display='flex';
   var html='<button type="button" data-pg="prev" '+(page<=1?'disabled':'')+'>‹ Prev</button>';
   pageNums(totalPages).forEach(function(n){
    html+=n==='…'?'<span class="upl-pg-dots">…</span>'
      :'<button type="button" data-pg="'+n+'" class="'+(n===page?'upl-pg-on':'')+'" aria-current="'+(n===page?'page':'false')+'">'+n+'</button>';
   });
   html+='<button type="button" data-pg="next" '+(page>=totalPages?'disabled':'')+'>Next ›</button>';
   html+='<span class="upl-pg-info">Page '+page+' of '+totalPages+' ('+total+' orders)</span>';
   c.innerHTML=html;
   c.querySelectorAll('button[data-pg]').forEach(function(b){
    b.onclick=function(){
     var v=b.getAttribute('data-pg');
     page=v==='prev'?page-1:v==='next'?page+1:parseInt(v,10);
     lastSig='';apply(true);
    };
   });
  }
  /* Showing line sahi range ke saath */
  var from=total?(page-1)*PER+1:0,to=Math.min(total,page*PER);
  var rl=document.getElementById('oResultLine');
  if(rl&&total)rl.textContent='Showing '+from+'–'+to+' of '+total+' orders';
  var first=list.firstElementChild;
  if(first&&/^Showing /.test(first.textContent||'')&&total)first.textContent='Showing '+from+'–'+to+' of '+total+' orders';
 }
 if(scroll){
  var target=document.getElementById('ordersPage')||list;
  try{target.scrollIntoView({behavior:'smooth',block:'start'});}catch(e){target.scrollIntoView();}
 }
 return {page:page,totalPages:totalPages,total:total,perPage:PER};
}
window.uplOrdersPagination=apply;
window.uplOrdersGoPage=function(n){page=n;lastSig='';return apply(true);};
/* Search/tab badle to page 1 se shuru */
document.addEventListener('input',function(e){
 if(e.target&&e.target.closest&&e.target.closest('#oFilterTracking,#oFilterUrl,#oFilterPromoted,#oFilterAnchor')){page=1;lastSig='';setTimeout(function(){apply(false);},60);}
},true);
document.addEventListener('click',function(e){
 var b=e.target&&e.target.closest?e.target.closest('[onclick*="setOTab("],[onclick*="filterOrders("]'):null;
 if(b){page=1;lastSig='';setTimeout(function(){apply(false);},80);}
},true);
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',function(){apply(false);});else apply(false);
setInterval(function(){apply(false);},900);
})();

;
/* publisher inline block upl-chat-real-sync-20261219g */

(function(){
/* Bilal 19Dec: chat mein SIRF asal client/publisher message.
   Auto/simulate reply band. Purane auto messages saaf.
   Dono sides database notifications se live sync (5 second). */
var SB='https://ridafwpazwqjhimecyyl.supabase.co';
var KEY='sb_publishable_WU1giuRq6nM-GbGhZZGJxg_dnWSwYS3';
var AUTO=['Thanks for the update! I will review it.','Looks good, checking the article now.',
'Please make sure the anchor text is exactly as specified.','Great work! Will confirm shortly.',
'Can you share the published URL as well?','Thanks!','Got it, reviewing now.',
'Please check the published URL.','Will confirm shortly.','Looks good!',
'Thanks for the update!','Looks good, reviewing now.',
'Please make sure anchor text is exactly as specified.','Can you share the published URL?'];
function purgeAuto(){
 try{
  if(!Array.isArray(window.sampleOrders))return;
  var changed=false;
  sampleOrders.forEach(function(o){
   if(!o||!Array.isArray(o.chat))return;
   var before=o.chat.length;
   o.chat=o.chat.filter(function(m){return !(m&&m.sender==='client'&&AUTO.indexOf(String(m.text||'').trim())>-1);});
   if(o.chat.length!==before)changed=true;
  });
  if(changed&&window.OrderManager)OrderManager.save(sampleOrders);
 }catch(e){}
}
function headers(){var t='';try{t=localStorage.getItem('uplyncio_access_token')||'';}catch(e){}
 return {'apikey':KEY,'Authorization':'Bearer '+(t||KEY),'Content-Type':'application/json'};}
function isUuid(v){return /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(String(v||''));}
var KNOWN={'sample-buyer@uplyncio.com':'a6fcc9ed-fe1d-44dc-a23c-93185341a99e',
'info@uplyncio.com':'ae12d527-68b2-495a-9d7e-c2b52db58b59'};
function resolveUuid(email){
 email=String(email||'').toLowerCase();
 if(KNOWN[email])return Promise.resolve(KNOWN[email]);
 if(!email)return Promise.resolve(null);
 return fetch(SB+'/rest/v1/users?select=id&email=eq.'+encodeURIComponent(email)+'&limit=1',{headers:headers()})
  .then(function(r){return r.json();})
  .then(function(d){return (Array.isArray(d)&&d[0]&&isUuid(d[0].id))?d[0].id:null;})
  .catch(function(){return null;});
}
window._uplNotifyBuyerChat=function(o,text){
 try{
  var oid=o.taskId||o.tracking_id||o.order_id||o.id;
  var direct=isUuid(o.buyer_id)?o.buyer_id:(isUuid(o.buyerId)?o.buyerId:null);
  var get=direct?Promise.resolve(direct):resolveUuid(o.buyerEmail||o.buyer_email);
  return get.then(function(uuid){
   if(!uuid)return false;
   var h=headers();h['Prefer']='return=minimal';
   return fetch(SB+'/rest/v1/notifications',{method:'POST',headers:h,
    body:JSON.stringify({user_id:uuid,title:'💬 New message from publisher',
     message:'Order '+oid+'\n\n'+text,icon:'💬'})}).then(function(r){return r.ok;});
  }).catch(function(){return false;});
 }catch(e){return Promise.resolve(false);}
};
function myUuid(){
 var email='';try{email=(JSON.parse(localStorage.getItem('uplyncio_user')||'{}').email||'').toLowerCase();}catch(e){}
 if(KNOWN[email])return Promise.resolve(KNOWN[email]);
 var uid='';try{uid=localStorage.getItem('uplyncio_currentUid')||'';}catch(e){}
 if(isUuid(uid))return Promise.resolve(uid);
 return resolveUuid(email);
}
var seenKey='upl_pub_chat_notif_seen';
function seen(){try{return JSON.parse(localStorage.getItem(seenKey)||'[]');}catch(e){return[];}}
var busy=false;
function poll(){
 if(busy||document.hidden)return;busy=true;
 myUuid().then(function(uuid){
  if(!uuid){busy=false;return;}
  return fetch(SB+'/rest/v1/notifications?select=id,title,message,created_at&user_id=eq.'+encodeURIComponent(uuid)+'&order=created_at.desc&limit=50',{headers:headers()})
   .then(function(r){return r.json();})
   .then(function(rows){
    if(!Array.isArray(rows))return;
    var s=seen(),changed=false;
    rows.slice().reverse().forEach(function(n){
     if(s.indexOf(n.id)>-1)return;
     s.push(n.id);
     if(!/message from client|client message/i.test(String(n.title||'')))return;
     var msg=String(n.message||'');
     var m=msg.match(/UPL-\d{4}-\d+/);if(!m)return;
     var parts=msg.split(/\n\s*\n/);
     var text=(parts.length>1?parts.slice(1):parts).join('\n\n').trim();
     if(!text||AUTO.indexOf(text)>-1)return;
     if(!Array.isArray(window.sampleOrders))return;
     var o=sampleOrders.find(function(x){return x.id===m[0]||x.taskId===m[0]||x.tracking_id===m[0];});
     if(!o)return;
     if(!o.chat)o.chat=[];
     if(o.chat.some(function(x){return x.sender==='client'&&String(x.text||'').trim()===text;}))return;
     o.chat.push({sender:'client',text:text,timestamp:n.created_at||new Date().toISOString(),read:false,nid:n.id});
     o.unreadChat=true;changed=true;
    });
    try{localStorage.setItem(seenKey,JSON.stringify(s.slice(-300)));}catch(e){}
    if(changed){
     if(window.OrderManager)OrderManager.save(sampleOrders);
     if(typeof updateInboxDot==='function')updateInboxDot();
     if(typeof renderInboxList==='function')renderInboxList();
     if(window.currentChatOrderId&&typeof renderChatMessages==='function'){
      var cur=sampleOrders.find(function(x){return x.id===currentChatOrderId;});
      if(cur)renderChatMessages(cur);
     }
    }
   });
 }).catch(function(){}).then(function(){busy=false;});
}
purgeAuto();
setTimeout(purgeAuto,1500);setTimeout(purgeAuto,4000);
setTimeout(poll,1200);
setInterval(poll,5000);
document.addEventListener('visibilitychange',function(){if(!document.hidden)poll();});
})();
