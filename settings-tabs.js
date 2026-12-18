/* Uplyncio settings tabs rich content 2026-12-18 */
(function(){
'use strict';
function $(id){return document.getElementById(id)}
function esc(s){return String(s==null?'':s).replace(/[&<>\"']/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]})}
function json(k,d){try{var v=JSON.parse(localStorage.getItem(k)||'null');return v==null?d:v}catch(e){return d}}
function money(n){return '$'+(Number(n)||0).toLocaleString(undefined,{minimumFractionDigits:2,maximumFractionDigits:2})}
function toastMsg(m,ok){if(window.toast)toast(m,ok===false?'#dc2626':'#16a34a');else if(window.showToast)showToast(m)}
var ROLE=/publisher/.test(location.pathname)?'publisher':'buyer';
var SB='https://ridafwpazwqjhimecyyl.supabase.co',KEY='sb_publishable_WU1giuRq6nM-GbGhZZGJxg_dnWSwYS3';
function token(){var t=localStorage.getItem('uplyncio_access_token')||'';if(t)return t;for(var i=0;i<localStorage.length;i++){var k=localStorage.key(i);if(/auth-token$/.test(k)){var v=json(k,{});t=v.access_token||(v.currentSession&&v.currentSession.access_token)||'';if(t)return t}}return ''}
function tokenEmail(){try{var p=(localStorage.getItem('uplyncio_access_token')||'').split('.')[1];if(!p)return '';p=p.replace(/-/g,'+').replace(/_/g,'/');while(p.length%4)p+='=';return String(JSON.parse(decodeURIComponent(escape(atob(p)))).email||'').toLowerCase()}catch(e){return ''}}
function user(){var u=json('uplyncio_user',{})||{};var te=tokenEmail();
 /* Cache doosre account ka ho to us ka data kabhi na dikhao. */
 if(te&&u.email&&String(u.email).toLowerCase()!==te)return{email:te};
 if(te&&!u.email)u.email=te;return u}
function orders(){var te=tokenEmail(),u=json('uplyncio_user',{})||{};
 if(te&&u.email&&String(u.email).toLowerCase()!==te)return[];
 var a=json(ROLE==='buyer'?'uplyncio_buyer_orders':'uplyncio_orders',[]);if(!Array.isArray(a)||!a.length)a=json('uplyncio_orders',[]);return Array.isArray(a)?a:[]}
function when(o){var d=o.created_at||o.date||o.createdAt||o.updated_at||'';if(!d)return '';var dt=new Date(d);return isNaN(dt)?String(d):dt.toLocaleString('en-US',{timeZone:'America/New_York',day:'numeric',month:'short',year:'numeric',hour:'numeric',minute:'2-digit',timeZoneName:'short'})}
var css='.upl-tab-card{background:#fff;border:1px solid #dbe7f2;border-radius:16px;padding:22px;margin-bottom:16px;box-shadow:0 8px 24px rgba(15,35,70,.05)}'
+'.upl-tab-h{font-size:13px;font-weight:900;letter-spacing:.5px;text-transform:uppercase;color:#0f172a;margin-bottom:6px}'
+'.upl-tab-sub{font-size:12.5px;color:#64748b;line-height:1.6;margin-bottom:16px}'
+'.upl-tab-grid{display:grid;grid-template-columns:1fr 1fr;gap:14px}'
+'.upl-tab-grid label{font-size:12px;font-weight:700;color:#334155;display:block;margin-bottom:6px}'
+'.upl-tab-grid input,.upl-tab-grid select{width:100%;box-sizing:border-box;background:#f8faff;border:1px solid #dbe7f2;border-radius:8px;padding:10px 13px;font-size:13.5px;font-family:inherit;outline:none;color:#0f172a}'
+'.upl-tab-btn{margin-top:16px;padding:10px 24px;background:linear-gradient(135deg,#4f7cff,#00b894);color:#fff;border:none;border-radius:9px;font-size:13.5px;font-weight:800;cursor:pointer;font-family:inherit}'
+'.upl-tab-row{display:flex;align-items:center;justify-content:space-between;gap:12px;padding:11px 0;border-bottom:1px solid #eef2f7;font-size:13.5px}'
+'.upl-tab-row:last-child{border-bottom:none}.upl-tab-pill{background:#eef4ff;color:#2563eb;border-radius:100px;padding:3px 10px;font-size:11.5px;font-weight:800;white-space:nowrap}'
+'.upl-tab-empty{color:#64748b;font-size:13.5px;padding:10px 0;line-height:1.6}'
+'@media(max-width:640px){.upl-tab-grid{grid-template-columns:1fr}.upl-tab-card{padding:16px}}';
function card(id,title,sub,body){return '<div class="upl-tab-card" id="'+id+'"><div class="upl-tab-h">'+title+'</div>'+(sub?'<div class="upl-tab-sub">'+sub+'</div>':'')+body+'</div>'}
function row(a,b,pill){return '<div class="upl-tab-row"><div>'+a+'</div>'+(pill?(/Connected/.test(pill)?'<span class="upl-tab-pill" style="background:#dcfce7;color:#15803d">'+esc(pill)+'</span>':'<span class="upl-tab-pill">'+esc(pill)+'</span>'):'<b>'+esc(b)+'</b>')+'</div>'}

/* Saaray countries: United States pehle, baqi alphabetical. Legacy saved values (USA/UK/UAE) map ho jati hain. */
var UPL_COUNTRIES='Afghanistan|Albania|Algeria|American Samoa|Andorra|Angola|Anguilla|Antarctica|Antigua and Barbuda|Argentina|Armenia|Aruba|Australia|Austria|Azerbaijan|Bahamas|Bahrain|Bangladesh|Barbados|Belarus|Belgium|Belize|Benin|Bermuda|Bhutan|Bolivia|Bonaire|Bosnia and Herzegovina|Botswana|Bouvet Island|Brazil|British Indian Ocean Territory|British Virgin Islands|Brunei|Bulgaria|Burkina Faso|Burundi|Cambodia|Cameroon|Canada|Cape Verde|Cayman Islands|Central African Republic|Chad|Chile|China|Christmas Island|Cocos Islands|Colombia|Comoros|Congo|Congo (DRC)|Cook Islands|Costa Rica|Croatia|Cuba|Curaçao|Cyprus|Czech Republic|Côte d’Ivoire|Denmark|Djibouti|Dominica|Dominican Republic|Ecuador|Egypt|El Salvador|Equatorial Guinea|Eritrea|Estonia|Eswatini|Ethiopia|Falkland Islands|Faroe Islands|Fiji|Finland|France|French Guiana|French Polynesia|French Southern Territories|Gabon|Gambia|Georgia|Germany|Ghana|Gibraltar|Greece|Greenland|Grenada|Guadeloupe|Guam|Guatemala|Guernsey|Guinea|Guinea-Bissau|Guyana|Haiti|Heard Island and McDonald Islands|Honduras|Hong Kong|Hungary|Iceland|India|Indonesia|Iran|Iraq|Ireland|Isle of Man|Israel|Italy|Jamaica|Japan|Jersey|Jordan|Kazakhstan|Kenya|Kiribati|Kuwait|Kyrgyzstan|Laos|Latvia|Lebanon|Lesotho|Liberia|Libya|Liechtenstein|Lithuania|Luxembourg|Macao|Madagascar|Malawi|Malaysia|Maldives|Mali|Malta|Marshall Islands|Martinique|Mauritania|Mauritius|Mayotte|Mexico|Micronesia|Moldova|Monaco|Mongolia|Montenegro|Montserrat|Morocco|Mozambique|Myanmar|Namibia|Nauru|Nepal|Netherlands|New Caledonia|New Zealand|Nicaragua|Niger|Nigeria|Niue|Norfolk Island|North Korea|North Macedonia|Northern Mariana Islands|Norway|Oman|Pakistan|Palau|Palestine|Panama|Papua New Guinea|Paraguay|Peru|Philippines|Pitcairn|Poland|Portugal|Puerto Rico|Qatar|Romania|Russia|Rwanda|Réunion|Saint Barthélemy|Saint Helena|Saint Kitts and Nevis|Saint Lucia|Saint Martin|Saint Pierre and Miquelon|Saint Vincent and the Grenadines|Samoa|San Marino|Saudi Arabia|Senegal|Serbia|Seychelles|Sierra Leone|Singapore|Sint Maarten|Slovakia|Slovenia|Solomon Islands|Somalia|South Africa|South Georgia and the South Sandwich Islands|South Korea|South Sudan|Spain|Sri Lanka|Sudan|Suriname|Svalbard & Jan Mayen|Sweden|Switzerland|Syria|São Tomé and Príncipe|Taiwan|Tajikistan|Tanzania|Thailand|Timor-Leste|Togo|Tokelau|Tonga|Trinidad and Tobago|Tunisia|Turkey|Turkmenistan|Turks and Caicos Islands|Tuvalu|U.S. Minor Outlying Islands|U.S. Virgin Islands|Uganda|Ukraine|United Arab Emirates|United Kingdom|United States|Uruguay|Uzbekistan|Vanuatu|Vatican City|Venezuela|Vietnam|Wallis and Futuna|Western Sahara|Yemen|Zambia|Zimbabwe|Åland Islands'.split('|');
var UPL_COUNTRY_ALIAS={'USA':'United States','US':'United States','United States of America':'United States','UK':'United Kingdom','Great Britain':'United Kingdom','UAE':'United Arab Emirates','South Korea':'South Korea','Korea':'South Korea'};
function uplFillCountries(){
 ['settCountry','billCountry'].forEach(function(id){
  var el=$(id);if(!el)return;
  var saved=json('uplyncio_settings',{})[id]||'';
  var cur=el.value||saved||'';
  cur=UPL_COUNTRY_ALIAS[cur]||cur;
  if(el.dataset.uplCountries!=='1'){
   var ph=(el.options[0]&&el.options[0].text)||'Select country...';
   var html='<option value="">'+esc(ph)+'</option><option>United States</option>';
   UPL_COUNTRIES.forEach(function(c){if(c!=='United States')html+='<option>'+esc(c)+'</option>'});
   html+='<option>Other</option>';
   el.innerHTML=html;el.dataset.uplCountries='1';
  }
  if(cur)el.value=cur;
 });
}

function build(){
 uplFillCountries();
 var page=$('settingsPage');if(!page||$('uplTabsCss'))return;
 var st=document.createElement('style');st.id='uplTabsCss';st.textContent=css;document.head.appendChild(st);
 /* Fix nesting: tab contents were inside Account tab, so switching hid everything. */
 ['contact','billing','notif','activity'].forEach(function(t){var c=$('stab-'+t+'-content');if(c&&c.parentElement!==page)page.appendChild(c)});
 /* Footer hamesha settings content ke bilkul end par: tab contents move honay se footer beech mein reh jata tha. */
 var _vf=page.querySelector(':scope > .upl-view-footer');if(_vf)page.appendChild(_vf);
 var u=user(),saved=json('uplyncio_settings',{}),extra=json('uplyncio_settings_extra',{}),os=orders();
 var _te=tokenEmail();
 if(_te&&saved.settEmail&&String(saved.settEmail).toLowerCase()!==_te){saved={settEmail:_te};extra={}}
 /* CONTACT */
 var contact=$('stab-contact-content');
 if(contact&&!$('uplContactExtra')){
  var email=u.email||saved.settEmail||'';
  var html=card('uplContactExtra','👤 Profile & Preferences','These details help our team contact you about orders. Your account email stays verified from sign-in.',
   '<div class="upl-tab-grid">'
   +'<div><label>Job title</label><input id="ctJob" placeholder="e.g. SEO Manager" value="'+esc(extra.ctJob||'')+'"></div>'
   +'<div><label>Preferred contact</label><select id="ctPref"><option>Email</option><option>WhatsApp</option><option>Phone call</option></select></div>'
   +'<div><label>Language</label><select id="ctLang"><option selected>English</option></select></div>'
   +'<div><label>Time zone (USA)</label><select id="ctTz"><option value="America/New_York" selected>America/New_York (Eastern)</option><option value="America/Chicago">America/Chicago (Central)</option><option value="America/Denver">America/Denver (Mountain)</option><option value="America/Phoenix">America/Phoenix (Arizona)</option><option value="America/Los_Angeles">America/Los_Angeles (Pacific)</option><option value="America/Anchorage">America/Anchorage (Alaska)</option><option value="Pacific/Honolulu">Pacific/Honolulu (Hawaii)</option><option>Europe/London</option><option>Asia/Dubai</option><option>Other</option></select></div>'
   +'<div><label>Best time to contact</label><select id="ctTime"><option>Any time</option><option>Morning</option><option>Afternoon</option><option>Evening</option></select></div>'
   +'</div><button type="button" class="upl-tab-btn" id="uplContactSave">Save Contact Preferences</button>');
  contact.insertAdjacentHTML('beforeend',html);
  if(extra.ctPref)$('ctPref').value=extra.ctPref;$('ctLang').value='English';if(extra.ctTz&&/^(America\/|Pacific\/Honolulu)/.test(extra.ctTz))$('ctTz').value=extra.ctTz;else $('ctTz').value='America/New_York';if(extra.ctTime)$('ctTime').value=extra.ctTime;
  $('uplContactSave').onclick=saveExtra;
 }
 /* BILLING */
 var billing=$('stab-billing-content');
 if(billing&&!$('uplBillingExtra')){
  var pp=saved.settPaypal||saved.paypal_email||'',bn=saved.settBinance||saved.binance_id||saved.settUsdt||'';
  var inv=os.slice().reverse().slice(0,8);
  var bhtml=card('uplBillingExtra','💳 Payment Methods & Invoices','Your saved payout/refund methods and recent order invoices. Full history is in Balance.',
   row('<b>PayPal</b><div style="color:#64748b;font-size:12px">'+esc(pp||'Not added yet — add it in Account settings')+'</div>','',pp?'● Connected':'')
   +row('<b>Binance / USDT (TRC20)</b><div style="color:#64748b;font-size:12px;word-break:break-all">'+esc(bn||'Not added yet — add it in Account settings')+'</div>','',bn?'● Connected':'')
   +'<div class="upl-tab-h" style="margin-top:18px">🧾 Recent Invoices</div>'
   +(inv.length?inv.map(function(o){return row('<b>'+esc(o.invoice_id||o.order_id||o.id||o.tracking_id||'Order')+'</b><div style="color:#64748b;font-size:12px">'+esc(o.site||o.siteUrl||o.domain||'')+(when(o)?' · '+esc(when(o)):'')+'</div> · '+money(o.price||o.amount||o.total||o.buyer_price),'',String(o.status||'Pending').replace(/_/g,' '))}).join(''):'<div class="upl-tab-empty">No invoices yet. When you place or complete an order, its invoice will appear here and in your email.</div>'));
  billing.insertAdjacentHTML('beforeend',bhtml);
 }
 /* NOTIFICATIONS: real event toggles already exist; add honest summary + extra real events */
 var notif=$('stab-notif-content');
 if(notif&&!$('uplNotifExtra')){
  var prefs=json('uplyncio_notif',{}).prefs||{};
  var events=ROLE==='buyer'
   ?[['balance','Balance & invoice alerts','Funds added, refunds and invoice emails'],['security','Security alerts','Password, email and sign-in changes — always recommended on']]
   :[['site_review','Site approval / rejection','When admin reviews your listed sites'],['security','Security alerts','Password, email and sign-in changes — always recommended on']];
  var nhtml=card('uplNotifExtra','🔔 More Alerts','Saved with your notification settings above. Email alerts use your notification email; in-app bell alerts always stay on for orders and security.',
   events.map(function(e){var on=prefs[e[0]]!==false;return '<div class="upl-tab-row"><div><b>'+e[1]+'</b><div style="color:#64748b;font-size:12px">'+e[2]+'</div></div><div class="upl-extra-toggle" data-key="'+e[0]+'" data-on="'+(on?'1':'0')+'" style="width:42px;height:24px;border-radius:100px;background:'+(on?'#22c55e':'#94a3b8')+';cursor:pointer;position:relative;flex-shrink:0"><div style="width:18px;height:18px;border-radius:50%;background:#fff;position:absolute;top:3px;left:'+(on?'21px':'3px')+';transition:left .2s;box-shadow:0 1px 4px rgba(0,0,0,.2)"></div></div></div>'}).join('')
   +'<button type="button" class="upl-tab-btn" id="uplNotifSave">Save Alert Preferences</button>');
  notif.insertAdjacentHTML('beforeend',nhtml);
  notif.querySelectorAll('.upl-extra-toggle').forEach(function(t){t.onclick=function(){var on=t.dataset.on!=='1';t.dataset.on=on?'1':'0';t.style.background=on?'#22c55e':'#94a3b8';t.querySelector('div').style.left=on?'21px':'3px'}});
  $('uplNotifSave').onclick=function(){var ns=json('uplyncio_notif',{});ns.prefs=ns.prefs||{};notif.querySelectorAll('.upl-extra-toggle').forEach(function(t){ns.prefs[t.dataset.key]=t.dataset.on==='1'});localStorage.setItem('uplyncio_notif',JSON.stringify(ns));saveMeta({notification_prefs:ns.prefs});toastMsg('✅ Alert preferences saved!')};
 }
 /* ACTIVITY */
 var act=$('stab-activity-content');
 if(act&&!$('uplActivityExtra')){
  var recent=os.slice().reverse().slice(0,8);
  var sites=0;try{var sc=json('uplyncio_sites_cache_v2',null)||json('uplyncio_sites_cache',null);if(Array.isArray(sc))sites=sc.length}catch(e){}
  var ahtml=card('uplActivityExtra','🕘 Recent Activity','Your login history and real orders on Uplyncio.',
   '<div class="upl-tab-h">🔐 Login History</div><div id="uplLoginHist"><div class="upl-tab-empty">Loading your login history…</div></div>'
   +(ROLE==='publisher'&&sites?row('<b>Sites in your dashboard</b>',String(sites)):'')
   +'<div class="upl-tab-h" style="margin-top:18px">📦 Recent Orders</div>'
   +(recent.length?recent.map(function(o){return row('<b>'+esc(o.site||o.siteUrl||o.domain||'Guest post order')+'</b><div style="color:#64748b;font-size:12px">'+esc(o.order_id||o.id||o.tracking_id||'')+(when(o)?' · '+esc(when(o)):'')+'</div> · '+money(o.price||o.amount||o.total||o.buyer_price||o.publisher_price),'',String(o.status||'Pending').replace(/_/g,' '))}).join(''):'<div class="upl-tab-empty">No orders yet. Your order activity will appear here.</div>'));
  act.insertAdjacentHTML('beforeend',ahtml);
  loadLoginHistory();
 }
}

function flagImg(code){code=String(code||'').toLowerCase();if(!/^[a-z]{2}$/.test(code))return '';return '<img src="https://cdn.jsdelivr.net/gh/lipis/flag-icons@7.2.3/flags/4x3/'+code+'.svg" alt="" width="22" height="16" style="border-radius:3px;vertical-align:-3px;margin-right:7px;box-shadow:0 0 0 1px #e2e8f0" onerror="this.style.display=\'none\'">'}
function loginRow(h){
 var code=h.country_code||h.code||'',name=h.country_name||h.name||code,ip=h.ip_address||h.ip||'',dev=h.device||'';
 var whenTxt=when({created_at:h.created_at||h.at});
 return row('<b>'+flagImg(code)+esc(name||'Unknown country')+'</b><div style="color:#64748b;font-size:12px">'+(ip?'IP: '+esc(ip):'IP: —')+(dev?' · '+esc(dev):'')+'</div>','',whenTxt);
}
function loadLoginHistory(){
 var box=$('uplLoginHist');if(!box)return;
 var local=json('uplyncio_login_history',[]);if(!Array.isArray(local))local=[];
 function render(db){
  var seen={},all=[];
  (db||[]).concat(local).forEach(function(h){
   var k=(h.ip_address||h.ip||'')+'|'+String(h.created_at||h.at||'').slice(0,16);
   if(seen[k])return;seen[k]=1;all.push(h);
  });
  all.sort(function(a,b){return new Date(b.created_at||b.at)-new Date(a.created_at||a.at)});
  box.innerHTML=all.length?all.slice(0,10).map(loginRow).join(''):'<div class="upl-tab-empty">No login history yet. Your next login — IP address, country and device — will appear here.</div>';
 }
 render([]);
 var t=token();if(!t)return;
 fetch(SB+'/rest/v1/rpc/my_login_history',{method:'POST',headers:{apikey:KEY,Authorization:'Bearer '+t,'Content-Type':'application/json'},body:JSON.stringify({p_limit:10})})
  .then(function(r){return r.ok?r.json():[]}).then(function(d){render(Array.isArray(d)?d:[])}).catch(function(){});
}
function saveMeta(data){var t=token();if(!t)return;fetch(SB+'/auth/v1/user',{method:'PUT',headers:{apikey:KEY,Authorization:'Bearer '+t,'Content-Type':'application/json'},body:JSON.stringify({data:data})}).catch(function(){})}
function saveExtra(){
 var extra={ctJob:$('ctJob').value.trim(),ctPref:$('ctPref').value,ctLang:$('ctLang').value,ctTz:$('ctTz').value,ctTime:$('ctTime').value};
 localStorage.setItem('uplyncio_settings_extra',JSON.stringify(extra));
 saveMeta({job_title:extra.ctJob,preferred_contact:extra.ctPref,language:extra.ctLang,timezone:extra.ctTz,best_time:extra.ctTime});
 toastMsg('✅ Contact preferences saved!');
}
uplFillCountries();
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',function(){uplFillCountries();build()});else build();
setTimeout(uplFillCountries,800);setTimeout(uplFillCountries,2500);
setTimeout(build,800);setTimeout(build,2500);
})();
