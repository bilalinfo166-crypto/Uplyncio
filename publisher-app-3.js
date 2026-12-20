/* publisher inline block upl-pub-failsafe-20261219 */
(function(){function show(){try{var mc=document.getElementById('mainContainer');if(mc)mc.style.opacity='1';var any=false;['s1','s2','s3','s4','s5','ordersPage','balancePage','settingsPage','ratingPage','referralPage','trendingPage'].forEach(function(id){var e=document.getElementById(id);if(e&&e.style.display!=='none'&&getComputedStyle(e).display!=='none')any=true;});if(!any){var s1=document.getElementById('s1');if(s1)s1.style.display='block';if(typeof renderSites==='function')try{renderSites();}catch(e){}}}catch(e){}}window.addEventListener('load',function(){setTimeout(show,600);});setTimeout(show,2500);})();
;
/* publisher inline block upl-pub-pagination-scroll-20261219 */

(function(){
var anim=null;
function cancel(){if(anim)cancelAnimationFrame(anim);anim=null;}
['wheel','touchstart','keydown'].forEach(function(ev){window.addEventListener(ev,cancel,{passive:true});});
window.goSitePage=function(p){
 var totalPages=Math.max(1,Math.ceil(_currentList.length/_SITES_PER_PAGE));
 if(p<1||p>totalPages)return;
 _sitePage=p;
 renderSites(_currentList);
 requestAnimationFrame(function(){
  var first=document.querySelector('#sitesTbody tr');
  if(!first)return;
  var header=document.querySelector('.tb');
  var off=(header?header.getBoundingClientRect().height:0)+8;
  var startY=window.scrollY||window.pageYOffset;
  var targetY=Math.max(0,first.getBoundingClientRect().top+startY-off);
  var dist=targetY-startY,dur=1000,t0=null;
  cancel();
  function step(t){
   if(!t0)t0=t;
   var k=Math.min(1,(t-t0)/dur);
   var e=k<.5?2*k*k:1-Math.pow(-2*k+2,2)/2;
   window.scrollTo(0,startY+dist*e);
   if(k<1)anim=requestAnimationFrame(step);else anim=null;
  }
  anim=requestAnimationFrame(step);
 });
};
})();

;
/* publisher inline block upl-pub-inbox-mobile-js-20261219 */
(function(){
function modal(){return document.getElementById('inboxModal');}
window.backToInboxList=function(){var m=modal();if(m)m.classList.remove('chat-open');};
var _open=window.openInbox;
if(typeof _open==='function'){window.openInbox=function(){var m=modal();if(m)m.classList.remove('chat-open');_open();};}
var _chat=window.openInboxChat;
if(typeof _chat==='function'){window.openInboxChat=function(id){_chat(id);var m=modal();if(m)m.classList.add('chat-open');};}
function addBack(){var panel=document.getElementById('inboxChatPanel');if(!panel||document.getElementById('inboxBackBtn'))return;var head=panel.firstElementChild;if(!head)return;var wrap=head.firstElementChild;if(!wrap)return;var b=document.createElement('button');b.id='inboxBackBtn';b.type='button';b.setAttribute('aria-label','Back to inbox');b.textContent='\u2190';b.onclick=function(){window.backToInboxList();};wrap.insertBefore(b,wrap.firstChild);}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',addBack);else addBack();
})();
;
/* publisher inline block upl-pub-sample-chat-20261219 */
(function(){
/* Bilal 19Dec: khali inbox mein sample/demo conversation, saaf SAMPLE label.
   Asal conversation mojood ho to sample nahi dikhta. Koi asal user ko message nahi jata. */
var SAMPLES=[
{id:'sample-guest-post',title:'Sample — Guest Post',sub:'your-site.com · Guest Post',preview:'Sure, I will share the live URL here as soon as it is published.',msgs:[
 {me:false,text:'Hi! I just placed a guest post order. Please confirm you received the article and the anchor text.'},
 {me:true,text:'Hi, received — thank you. I will review it today and publish within the turnaround time.'},
 {me:false,text:'Great. Please keep the link dofollow and let me know once it is live.'},
 {me:true,text:'Sure, I will share the live URL here as soon as it is published.'}]},
{id:'sample-link-insertion',title:'Sample — Link Insertion',sub:'your-site.com · Link Insertion',preview:'Perfect, thank you. The link looks good.',msgs:[
 {me:false,text:'Hi, please insert my link in the existing article I selected.'},
 {me:true,text:'Done — your link is live in the article now. Please check it.'},
 {me:false,text:'Perfect, thank you. The link looks good.'}]}
];
function hasRealChat(){try{return Array.isArray(window.sampleOrders)&&sampleOrders.some(function(o){return o&&o.chat&&o.chat.length>0;});}catch(e){return false;}}
function esc(t){return String(t).replace(/&/g,'&amp;').replace(/</g,'&lt;');}
window.openSampleInboxChat=function(id){
 var s=SAMPLES.filter(function(x){return x.id===id;})[0]||SAMPLES[0];
 try{window.currentInboxOrderId=null;}catch(e){}
 document.getElementById('inboxChatTitle').innerHTML='Buyer <span class="upl-sample-badge">SAMPLE</span>';
 document.getElementById('inboxChatSubtitle').textContent='Sample conversation · Demo only — no real buyer is connected';
 var st=document.getElementById('inboxChatStatus');st.textContent='SAMPLE';st.style.background='#fef3c7';st.style.color='#92400e';
 var tat=document.getElementById('orderTatDeadline');if(tat)tat.innerHTML='';
 var html='<div style="text-align:center"><span class="upl-sample-badge">SAMPLE CONVERSATION</span><div style="font-size:12px;color:#92400e;margin-top:8px;line-height:1.5">This is a demo to show how order chat works.<br>No real buyer is connected and no message can be sent here.</div></div>';
 html+=s.msgs.map(function(m){
  return '<div style="display:flex;flex-direction:'+(m.me?'row-reverse':'row')+';gap:8px;align-items:flex-end">'
  +'<div style="width:30px;height:30px;border-radius:50%;background:'+(m.me?'linear-gradient(135deg,#4f7cff,#00d4aa)':'linear-gradient(135deg,#f59e0b,#ef4444)')+';display:flex;align-items:center;justify-content:center;font-size:12px;font-weight:800;color:#fff;flex-shrink:0">'+'💬'+'</div>'
  +'<div style="max-width:72%"><div style="background:'+(m.me?'#4f7cff':'#fff')+';color:'+(m.me?'#fff':'#0f172a')+';border-radius:'+(m.me?'16px 16px 4px 16px':'16px 16px 16px 4px')+';padding:10px 14px;font-size:13.5px;line-height:1.55;border:1px solid '+(m.me?'transparent':'#e2e8f0')+'">'+esc(m.text)+'</div>'
  +'<div style="font-size:10px;color:#94a3b8;margin-top:3px;text-align:'+(m.me?'right':'left')+'">Sample message</div></div></div>';
 }).join('');
 var box=document.getElementById('inboxChatMessages');box.innerHTML=html;
 document.getElementById('inboxChatInputArea').style.display='none';
 var locked=document.getElementById('inboxChatLocked');locked.style.display='block';
 locked.innerHTML='<span class="upl-sample-badge">SAMPLE</span> <span style="margin-left:6px">Demo conversation — replies are disabled here. Real order chats will appear in this inbox.</span>';
 document.getElementById('inboxChatEmpty').style.display='none';
 var panel=document.getElementById('inboxChatPanel');panel.style.display='flex';panel.style.flexDirection='column';panel.style.height='100vh';
 var modal=document.getElementById('inboxModal');if(modal)modal.classList.add('chat-open');
 setTimeout(function(){box.scrollTop=box.scrollHeight;},60);
};
var _render=window.renderInboxList;
if(typeof _render==='function'){
 window.renderInboxList=function(){
  _render();
  if(hasRealChat())return;
  var q='';var inp=document.getElementById('inboxSearch');if(inp)q=(inp.value||'').trim().toLowerCase();
  if(q&&'sample buyer guest post link insertion demo'.indexOf(q)<0)return;
  var el=document.getElementById('inboxList');if(!el)return;
  var count=document.getElementById('inboxCount');if(count)count.textContent='(Sample)';
  el.innerHTML=SAMPLES.map(function(s){
   return '<div class="upl-sample-row" onclick="openSampleInboxChat(\''+s.id+'\')">'
   +'<div style="position:relative;flex-shrink:0"><div style="width:44px;height:44px;border-radius:50%;background:linear-gradient(135deg,#fef3c7,#fde68a);display:flex;align-items:center;justify-content:center;font-size:15px;font-weight:800;color:#92400e">💬</div></div>'
   +'<div style="flex:1;min-width:0"><div style="display:flex;align-items:center;justify-content:space-between;gap:8px;margin-bottom:3px">'
   +'<div style="font-size:13.5px;font-weight:700;color:#0f172a;white-space:nowrap;overflow:hidden;text-overflow:ellipsis">'+esc(s.title)+'</div>'
   +'<span class="upl-sample-badge">SAMPLE</span></div>'
   +'<div style="font-size:12px;color:#64748b;margin-bottom:3px">'+esc(s.sub)+'</div>'
   +'<div style="font-size:12.5px;color:#94a3b8;white-space:nowrap;overflow:hidden;text-overflow:ellipsis">'+esc(s.preview)+'</div></div></div>';
  }).join('')
  +'<div style="text-align:center;padding:18px 24px;color:#94a3b8;font-size:12.5px;line-height:1.6">These are sample conversations.<br>Real buyer messages will appear here when you receive an order.</div>';
 };
}
/* Asal chat khule to sample wali locked note wapas asal halat par */
var _openChat=window.openInboxChat;
if(typeof _openChat==='function'){
 window.openInboxChat=function(id){
  var locked=document.getElementById('inboxChatLocked');
  if(locked)locked.textContent='Chat closed — this order has been completed';
  _openChat(id);
 };
}
})();

;
/* publisher inline block upl-chat-guard-20261219 */

/* Uplyncio Order Chat Guard — Bilal 19Dec2026
   Har message send se pehle check: email/phone/WhatsApp/obfuscated contact,
   sheet/payment/invoice/social/short links aur direct-contact koshish block.
   Live article URL aur order ki normal baat allowed hai. */
window.UplChatGuard=(function(){
function norm(t){
 var s=' '+String(t||'').toLowerCase()+' ';
 s=s.replace(/[\u200b-\u200d\ufeff]/g,'');
 s=s.replace(/upl-\d{4}-\d+/g,' orderid ');
 s=s.replace(/\[\s*at\s*\]|\(\s*at\s*\)|\{\s*at\s*\}/g,' @ ');
 s=s.replace(/\[\s*dot\s*\]|\(\s*dot\s*\)|\{\s*dot\s*\}/g,' . ');
 s=s.replace(/\s+at\s+/g,' @ ');
 s=s.replace(/\s+dot\s+/g,' . ');
 s=s.replace(/\s*@\s*/g,'@').replace(/\s*\.\s*/g,'.');
 return s;
}
function check(text){
 var raw=String(text||''), s=norm(raw);
 var rules=[
  [/[a-z0-9._%+-]+@[a-z0-9.-]+\.[a-z]{2,}/,'email address'],
  [/\b[a-z0-9._%+-]+@[a-z0-9-]+\s+(com|net|org|io|co|pk|info|biz)\b/,'email address'],
  [/\b(gmail|yahoo|hotmail|outlook|icloud|protonmail|live)\s*\.?\s*(com|net|org)\b/,'email address'],
  [/\b(whatsapp|whats app|wa\.me|telegram|t\.me|skype|signal app|viber|imo|wechat)\b/,'messaging app contact'],
  [/\b(call me|text me|phone number|mobile number|my number is|contact me|dm me|message me on|reach me at|talk outside|outside uplyncio|direct contact|personal contact)\b/,'direct contact'],
  [/\b(instagram|facebook|linkedin|twitter|snapchat|tiktok)\b.*\b(@|handle|profile|dm|message|contact)\b/,'social media contact'],
  [/(docs\.google\.|drive\.google\.|sheets\.google\.|google\.com\/spreadsheets|dropbox\.com|wetransfer\.|mediafire\.|mega\.nz)/,'file or sheet link'],
  [/(paypal\.me|paypal\.com|payoneer|wise\.com|transferwise|binance|coinbase|skrill|neteller|perfectmoney|payeer)/,'direct payment'],
  [/\b(pay me directly|direct payment|pay outside|bank transfer|iban|account number|sort code|routing number|wallet address|send (the )?payment to|my paypal|send (me )?(an )?invoice|my invoice|invoice link)\b/,'direct payment'],
  [/(bit\.ly|tinyurl\.|t\.co\/|goo\.gl|rb\.gy|shorturl|cutt\.ly|is\.gd)/,'shortened link'],
  [/\b0x[a-f0-9]{20,}\b/,'crypto wallet'],
  [/\b(bc1|1|3)[a-z0-9]{25,}\b/,'crypto wallet']
 ];
 for(var i=0;i<rules.length;i++){ if(rules[i][0].test(s)) return {blocked:true,reason:rules[i][1]}; }
 /* Phone: UPL order id pehle hata diya; 9+ digits wali sequence */
 var digitRuns=raw.replace(/UPL-\d{4}-\d+/gi,' ').match(/\+?\d[\d\s().-]{7,}\d/g)||[];
 for(var j=0;j<digitRuns.length;j++){
   var digits=digitRuns[j].replace(/\D/g,'');
   if(digits.length>=9 && digits.length<=15) return {blocked:true,reason:'phone number'};
 }
 /* Spelled-out contact: "zero three zero ..." type */
 if(/\b(zero|one|two|three|four|five|six|seven|eight|nine)(\s+(zero|one|two|three|four|five|six|seven|eight|nine)){6,}\b/.test(s))
   return {blocked:true,reason:'phone number'};
 return {blocked:false};
}
function recordViolation(role,orderId,reason){
 var key='upl_chat_violations',list=[];
 try{list=JSON.parse(localStorage.getItem(key)||'[]');}catch(e){}
 list.push({role:role,order_id:orderId||'',reason:reason,at:new Date().toISOString()});
 try{
  localStorage.setItem(key,JSON.stringify(list.slice(-50)));
  localStorage.setItem('uplyncio_restricted','1');
  localStorage.setItem('upl_chat_blocked_reason',reason);
 }catch(e){}
 try{
  if(typeof addNotification==='function')
    addNotification('chat_violation','⚠️ Chat rule violation flagged for admin',
      'Order '+(orderId||'')+': a message with '+reason+' was blocked. Account flagged for admin review.','chat-violation:'+(orderId||''));
 }catch(e){}
 return list.length;
}
function warning(reason){
 return '🚫 Message blocked: sharing '+reason+' is not allowed on Uplyncio. '+
  'Keep all communication and payment inside this order chat. '+
  'This attempt has been flagged for admin review and your account may be blocked.';
}
return {check:check,recordViolation:recordViolation,warning:warning};
})();


;
/* publisher inline block upl-order-chat-strong-20261219 */
(function(){
/* Bilal 19Dec: strong order chat — Order ID har chat mein, complete/reject par
   chat foran close (parh sakte, send nahi), contact/payment share block. */
var CLOSED=['completed','rejected','archived','cancelled','canceled'];
function isClosed(o){return o&&CLOSED.indexOf(String(o.status||'').toLowerCase())>=0;}
function orderLabel(o){return (o&&(o.taskId||o.order_id||o.tracking_id||o.id))||'';}
function warnEl(){
 var w=document.getElementById('uplChatGuardWarn');
 if(!w){w=document.createElement('div');w.id='uplChatGuardWarn';
  var area=document.getElementById('inboxChatInputArea');
  if(area&&area.parentNode)area.parentNode.insertBefore(w,area);}
 return w;
}
function showWarn(msg){var w=warnEl();if(w){w.textContent=msg;w.style.display='block';
 setTimeout(function(){w.style.display='none';},9000);}}
window.uplChatShowWarn=showWarn;
/* Purana server filter fail-open tha — ab local strong guard */
window.checkChatFilter=function(text,orderId){
 var r=window.UplChatGuard?UplChatGuard.check(text):{blocked:false};
 if(r.blocked){
  if(window.UplChatGuard)UplChatGuard.recordViolation('publisher',orderId,r.reason);
  return Promise.resolve({blocked:true,message:UplChatGuard.warning(r.reason),
   tip:'Keep all communication and payment inside Uplyncio.'});
 }
 return Promise.resolve({blocked:false});
};
/* Inbox send par pehle filter tha hi nahi — ab lazmi */
var _sendInbox=window.sendInboxMsg;
if(typeof _sendInbox==='function'){
 window.sendInboxMsg=function(){
  var o=null;try{o=sampleOrders.find(function(x){return x.id===currentInboxOrderId;});}catch(e){}
  if(isClosed(o)){showWarn('🔒 This chat is closed because the order is '+o.status+'. You can read the messages, but you cannot send new ones.');return;}
  var inp=document.getElementById('inboxChatInput');
  var text=inp?inp.value.trim():'';
  if(text&&window.UplChatGuard){
   var r=UplChatGuard.check(text);
   if(r.blocked){UplChatGuard.recordViolation('publisher',orderLabel(o),r.reason);
    showWarn(UplChatGuard.warning(r.reason));return;}
  }
  _sendInbox();
 };
}
/* Order wali chat (chatModal) send bhi closed statuses par band */
var _sendChat=window.sendChatMsg;
if(typeof _sendChat==='function'){
 window.sendChatMsg=function(){
  var o=null;try{o=sampleOrders.find(function(x){return x.id===currentChatOrderId;});}catch(e){}
  if(isClosed(o)){try{toast('🔒 Chat is closed — this order is '+o.status+'.','#64748b');}catch(e){}return;}
  _sendChat();
 };
}
/* Attach file: closed chat band + filename mein contact block */
['attachFile','chatAttachFile'].forEach(function(fn){
 var orig=window[fn];
 if(typeof orig!=='function')return;
 window[fn]=function(inp){
  var id=(fn==='attachFile')?(window.currentInboxOrderId):(window.currentChatOrderId);
  var o=null;try{o=sampleOrders.find(function(x){return x.id===id;});}catch(e){}
  if(isClosed(o)){showWarn('🔒 This chat is closed. Files cannot be sent.');if(inp)inp.value='';return;}
  if(inp&&inp.files&&inp.files[0]&&window.UplChatGuard){
   var r=UplChatGuard.check(inp.files[0].name);
   if(r.blocked){UplChatGuard.recordViolation('publisher',orderLabel(o),r.reason);
    showWarn(UplChatGuard.warning(r.reason));inp.value='';return;}
  }
  orig(inp);
 };
});
/* Chat khulte hi Order ID saaf + closed ho to input band, locked note sahi */
var _openChat=window.openInboxChat;
if(typeof _openChat==='function'){
 window.openInboxChat=function(id){
  _openChat(id);
  var o=null;try{o=sampleOrders.find(function(x){return x.id===id;});}catch(e){}
  if(!o)return;
  var sub=document.getElementById('inboxChatSubtitle');
  if(sub)sub.innerHTML='<span class="upl-order-id-chip">Order '+orderLabel(o)+'</span> Buyer';
  if(isClosed(o)){
   var area=document.getElementById('inboxChatInputArea');if(area)area.style.display='none';
   var locked=document.getElementById('inboxChatLocked');
   if(locked){locked.style.display='block';
    locked.textContent='🔒 Chat closed — this order is '+o.status+'. You can read the messages, but you cannot send new ones.';}
   var st=document.getElementById('inboxChatStatus');
   if(st)st.textContent='Closed · '+(o.status||'');
  }
 };
}
/* Sample chat: Order ID dikhao, duplicate SAMPLE badge hatao, avatar gol */
var _openSample=window.openSampleInboxChat;
if(typeof _openSample==='function'){
 window.openSampleInboxChat=function(id){
  _openSample(id);
  var sub=document.getElementById('inboxChatSubtitle');
  if(sub)sub.innerHTML='<span class="upl-order-id-chip">Order UPL-SAMPLE-001</span> Sample conversation · Demo only';
  var st=document.getElementById('inboxChatStatus');if(st)st.style.display='none';
 };
 var _openReal=window.openInboxChat;
 window.openInboxChat=function(id){
  var st=document.getElementById('inboxChatStatus');if(st)st.style.display='';
  _openReal(id);
 };
}
})();

;
/* publisher inline block upl-chat-anon-20261219 */
(function(){
/* Bilal 19Dec: chat mein real name/email/initials nahi — sirf Order ID + role. */
function anon(){
 var t=document.getElementById('inboxChatTitle');
 if(t&&t.textContent&&t.textContent.indexOf('SAMPLE')<0)t.textContent='Buyer';
 var ct=document.getElementById('chatOrderTitle');if(ct)ct.textContent='Buyer';
 document.querySelectorAll('#inboxChatPanel>div:first-child>div:first-child>div:nth-child(2),#chatModal>div:nth-child(2)>div:first-child>div:first-child').forEach(function(a){a.textContent='💬';});
}
['openInboxChat','openChat','openSampleInboxChat'].forEach(function(fn){
 var orig=window[fn];if(typeof orig!=='function')return;
 window[fn]=function(id){orig(id);anon();};
});
})();
