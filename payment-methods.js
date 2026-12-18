/* Uplyncio payment methods: aik bar add, har jagah Connected. 2026-12-18 */
(function(){
'use strict';
var SB='https://ridafwpazwqjhimecyyl.supabase.co',KEY='sb_publishable_WU1giuRq6nM-GbGhZZGJxg_dnWSwYS3';
function $(id){return document.getElementById(id)}
function esc(s){return String(s==null?'':s).replace(/[&<>"]/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]})}
function json(k,d){try{var v=JSON.parse(localStorage.getItem(k)||'null');return v==null?d:v}catch(e){return d}}
function token(){var t=localStorage.getItem('uplyncio_access_token')||'';if(t)return t;for(var i=0;i<localStorage.length;i++){var k=localStorage.key(i);if(/auth-token$/.test(k)){var v=json(k,{});t=v.access_token||(v.currentSession&&v.currentSession.access_token)||'';if(t)return t}}return ''}
function tokenEmail(){try{var p=(token()||'').split('.')[1];if(!p)return '';p=p.replace(/-/g,'+').replace(/_/g,'/');while(p.length%4)p+='=';return String(JSON.parse(decodeURIComponent(escape(atob(p)))).email||'').toLowerCase()}catch(e){return ''}}
function email(){var te=tokenEmail();if(te)return te;
 var u=json('uplyncio_user',{}),s=json('uplyncio_settings',{});return (($('settEmail')&&$('settEmail').value)||s.settEmail||u.email||'').trim()}
function read(){var s=json('uplyncio_settings',{}),te=tokenEmail();
 /* Doosre account ke saved payment methods kabhi na dikhao. */
 if(te&&s.settEmail&&String(s.settEmail).toLowerCase()!==te)return{paypal:'',binance:''};
 return{paypal:(s.settPaypal||s.paypal_email||'').trim(),binance:(s.settBinance||s.binance_id||s.settUsdt||'').trim()}}
function store(p,b,skipDb){
 var s=json('uplyncio_settings',{});
 s.settPaypal=p;s.paypal_email=p;s.settBinance=b;s.binance_id=b;s.settUsdt=b;
 localStorage.setItem('uplyncio_settings',JSON.stringify(s));
 render();
 if(!skipDb)saveDb(p,b);
}
function saveDb(p,b){
 var t=token(),em=email();if(!t||!em)return Promise.resolve(false);
 return fetch(SB+'/rest/v1/users?email=eq.'+encodeURIComponent(em),{method:'PATCH',headers:{apikey:KEY,Authorization:'Bearer '+t,'Content-Type':'application/json',Prefer:'return=minimal'},body:JSON.stringify({paypal_email:p||null,binance_id:b||null})}).then(function(r){return r.ok}).catch(function(){return false});
}
var fetched=false;
function fetchDb(){
 if(fetched)return;var t=token(),em=email();if(!t||!em)return;fetched=true;
 fetch(SB+'/rest/v1/users?select=paypal_email,binance_id&email=eq.'+encodeURIComponent(em)+'&limit=1',{headers:{apikey:KEY,Authorization:'Bearer '+t}})
 .then(function(r){return r.ok?r.json():[]}).then(function(rows){
  var row=rows&&rows[0];if(!row)return;
  var cur=read();
  var p=(row.paypal_email||cur.paypal||'').trim(),b=(row.binance_id||cur.binance||'').trim();
  /* DB khaali ho lekin local mein ho to DB mein bhi save kar do (doosre device ke liye) */
  store(p,b,!!(row.paypal_email||row.binance_id));
 }).catch(function(){fetched=false});
}
function badge(on){return '<span style="background:'+(on?'#dcfce7':'#f1f5f9')+';color:'+(on?'#15803d':'#64748b')+';border-radius:100px;padding:3px 10px;font-size:11.5px;font-weight:800;white-space:nowrap">'+(on?'● Connected':'Not added')+'</span>'}
function methodRow(name,val){
 return '<div style="display:flex;align-items:center;justify-content:space-between;gap:12px;padding:11px 0;border-bottom:1px solid #eef2f7;font-size:13.5px"><div><b>'+name+'</b><div style="color:#64748b;font-size:12px;word-break:break-all">'+esc(val||'Not added yet — add it in Account settings')+'</div></div>'+badge(!!val)+'</div>';
}
function render(){
 var m=read();
 /* Account settings inputs + Connected badge labels ke saath */
 [['settPaypal',m.paypal,'uplPaypalBadge'],['settBinance',m.binance,'uplBinanceBadge'],['settUsdt',m.binance,'uplUsdtBadge']].forEach(function(x){
  var el=$(x[0]);if(!el)return;
  if(document.activeElement!==el&&el.value!==x[1])el.value=x[1];
  var b=$(x[2]);
  if(!b){
   b=document.createElement('span');b.id=x[2];b.style.cssText='margin-left:8px;vertical-align:middle';
   var lab=el.closest('div');var wrap=lab&&lab.parentElement;
   var label=wrap&&wrap.querySelector('label');
   if(label)label.appendChild(b);else if(el.parentElement)el.parentElement.appendChild(b);
  }
  b.innerHTML=x[1]?badge(true):'';
 });
 /* Billing details card (settings-tabs) live update */
 var bc=$('uplBillingExtra');
 if(bc){
  /* Tagged rows hi update karo; tag na ho to pehli do rows (PayPal/Binance) tag kar ke badlo.
     Pehle replacement par class nahi thi, is liye agli render Available balance row ko
     PayPal bana deti thi aur PayPal do dafa dikhta tha. */
  var tagged=bc.querySelectorAll('[data-upl-pay-row]');
  var rows=tagged.length?tagged:bc.querySelectorAll('.upl-tab-row');
  if(rows[0])rows[0].outerHTML=methodRow('PayPal',m.paypal).replace('<div style=','<div class="upl-tab-row" data-upl-pay-row="paypal" style=');
  if(rows[1])rows[1].outerHTML=methodRow('Binance / USDT (TRC20)',m.binance).replace('<div style=','<div class="upl-tab-row" data-upl-pay-row="binance" style=');
  /* koi purani duplicate tagged row reh gayi ho to hata do, har method aik hi dafa */
  ['paypal','binance'].forEach(function(k){
   var all=bc.querySelectorAll('[data-upl-pay-row="'+k+'"]');
   for(var i=1;i<all.length;i++)all[i].remove();
  });
 }
 /* Balance modal (buyer) connected card */
 var bm=$('balanceModal');
 if(bm&&!$('uplBalancePay')){
  var card=document.createElement('div');card.id='uplBalancePay';
  card.style.cssText='background:#fff;border-radius:14px;padding:18px 20px;margin-bottom:20px;border:1px solid #e2e8f0';
  var body=bm.querySelector('div[style*="padding:24px"]')||bm.firstElementChild;
  if(body)body.insertBefore(card,body.children[1]||null);
 }
 var bp=$('uplBalancePay');
 if(bp)bp.innerHTML='<div style="font-size:13px;font-weight:800;text-transform:uppercase;letter-spacing:.5px;color:#0f172a;margin-bottom:6px">💳 Payment Methods</div>'+methodRow('PayPal',m.paypal)+methodRow('Binance / USDT (TRC20)',m.binance);
 /* Publisher balance page connected line */
 var wb=$('withdrawBtn');
 if(wb&&!$('uplPubPay')){
  var line=document.createElement('div');line.id='uplPubPay';
  line.style.cssText='background:#fff;border:1px solid #e2e8f0;border-radius:14px;padding:14px 18px;margin:14px 0';
  var host=wb.closest('div');if(host&&host.parentElement)host.parentElement.insertBefore(line,host.nextSibling);
 }
 var pp=$('uplPubPay');
 if(pp)pp.innerHTML='<div style="font-size:13px;font-weight:800;text-transform:uppercase;letter-spacing:.5px;margin-bottom:4px">💳 Payout Methods</div>'+methodRow('PayPal',m.paypal)+methodRow('Binance / USDT (TRC20)',m.binance);
 /* Add Funds popup connected line */
 var af=$('addFundsModal');
 if(af&&!$('uplAfPay')){
  var d=document.createElement('div');d.id='uplAfPay';
  d.style.cssText='margin:0 20px 12px;font-size:12.5px;color:#475569;background:#f8faff;border:1px solid #e2e8f0;border-radius:10px;padding:10px 12px;line-height:1.7';
  var bodyEl=af.querySelector('.af-body');
  if(bodyEl)bodyEl.parentElement.insertBefore(d,bodyEl);
 }
 var ap=$('uplAfPay');
 if(ap)ap.innerHTML='<b>Saved payment methods:</b> PayPal '+(m.paypal?badge(true)+' '+esc(m.paypal):badge(false))+'<br>Binance / USDT '+(m.binance?badge(true)+' '+esc(m.binance):badge(false));
 /* Withdraw popup: connected + auto-fill address method ke hisaab se */
 var wm=$('withdrawModal');
 if(wm){
  if(!$('uplWdPay')){
   var wd=document.createElement('div');wd.id='uplWdPay';
   wd.style.cssText='margin:10px 0;font-size:12.5px;color:#475569;background:#f8faff;border:1px solid #e2e8f0;border-radius:10px;padding:10px 12px;line-height:1.7';
   var addr=$('wdAddress');
   if(addr&&addr.parentElement)addr.parentElement.insertBefore(wd,addr);
   var sel=$('wdMethod');
   if(sel)sel.addEventListener('change',function(){fillWithdraw(true)});
  }
  var wp=$('uplWdPay');
  if(wp)wp.innerHTML='<b>Saved payout methods:</b> PayPal '+(m.paypal?badge(true)+' '+esc(m.paypal):badge(false))+'<br>USDT '+(m.binance?badge(true)+' '+esc(m.binance):badge(false));
  fillWithdraw(false);
 }
}
function fillWithdraw(force){
 var sel=$('wdMethod'),addr=$('wdAddress');if(!sel||!addr)return;
 var m=read(),val=sel.value==='usdt'?m.binance:m.paypal;
 if(val&&(force||!addr.value.trim()||addr.dataset.uplAuto==='1')){addr.value=val;addr.dataset.uplAuto='1'}
}
/* Save hooks: buyer savePaymentMethods + publisher saveSettings ke baad sync */
function hook(){
 if(window.savePaymentMethods&&!window.savePaymentMethods._uplHook){
  var orig=window.savePaymentMethods;
  window.savePaymentMethods=async function(){var r=await orig.apply(this,arguments);var m=read();store(m.paypal,m.binance);return r};
  window.savePaymentMethods._uplHook=true;
 }
 if(window.saveSettings&&!window.saveSettings._uplHook){
  var origS=window.saveSettings;
  window.saveSettings=function(){var r=origS.apply(this,arguments);var m=read();store(m.paypal,m.binance);return r};
  window.saveSettings._uplHook=true;
 }
}
window.UplyncioPaymentMethods={read:read,store:store,render:render,fetchDb:fetchDb};
function init(){hook();render();fetchDb()}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',init);else init();
setTimeout(init,800);setTimeout(init,2500);
/* local change / modal open par halka refresh, DB bar bar nahi */
var last='';
setInterval(function(){var m=read();var vis=['balanceModal','addFundsModal','withdrawModal','settingsPage'].map(function(id){var e=$(id);return e&&e.style.display!=='none'&&e.offsetParent!==null?'1':'0'}).join('');var k=m.paypal+'|'+m.binance+'|'+vis+'|'+(!!$('uplBillingExtra'));hook();if(k!==last){last=k;render()}},1200);
window.addEventListener('storage',function(e){if(e.key==='uplyncio_settings')render()});
})();
