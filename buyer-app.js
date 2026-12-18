
/* ==== extracted inline script #0 orig-pos 40524 attrs: ==== */

// ── UPLYNCIO AUTH SYSTEM v3 ──
function getUsers(){
try{
var _u=JSON.parse(localStorage.getItem('uplyncio_users')||'[]');
if(!Array.isArray(_u)) return [];
return _u.filter(function(x){ return x&&typeof x==='object'&&typeof x.email==='string'&&x.email.indexOf('@')>-1; });
}catch(e){ return []; }
}
function saveUsers(u){ 
try{ localStorage.setItem('uplyncio_users', JSON.stringify(u)); }
catch(e){}
}
function findUser(email){ 
if(!email) return null;
return getUsers().find(function(u){
return u&&typeof u.email==='string'&&u.email.toLowerCase()===String(email).toLowerCase().trim();
})||null; 
}
function genCode(){ 
return Math.floor(100000+Math.random()*900000).toString(); 
}
function getUserData(uid){
try{ return JSON.parse(localStorage.getItem('uplyncio_data_'+uid)||'{"sites":[],"orders":[],"balance":0}'); }
catch(e){ return {sites:[],orders:[],balance:0}; }
}
function saveUserData(uid,data){
try{ localStorage.setItem('uplyncio_data_'+uid, JSON.stringify(data)); }
catch(e){}
}
// ── SHOW/HIDE PASSWORD ──
function togglePwd(inputId, btn){
var inp = document.getElementById(inputId);
if(!inp) return;
if(inp.type==='password'){ inp.type='text'; if(btn) btn.textContent='Hide'; }
else { inp.type='password'; if(btn) btn.textContent='Show'; }
}
// ── INLINE ERROR HELPERS ──
function showLoginError(field, msg){
var wrap = document.getElementById('login'+field+'Wrap');
var err = document.getElementById('login'+field+'Err');
if(wrap){ wrap.style.background='rgba(239,68,68,.15)'; wrap.style.border='1.5px solid #ef4444'; }
if(err){ err.textContent='⚠ '+msg; err.style.display='block'; }
}
function clearSignupEmailErr(){
var inp=document.getElementById('su2Email');
var err=document.getElementById('su2EmailErr');
if(inp){ inp.style.borderColor='rgba(255,255,255,.1)'; inp.style.background='rgba(255,255,255,.06)'; }
if(err){ err.style.display='none'; err.textContent=''; }
}
function clearLoginError(){
['Email','Pass'].forEach(function(f){
var wrap=document.getElementById('login'+f+'Wrap');
var err=document.getElementById('login'+f+'Err');
if(wrap){ wrap.style.background='rgba(255,255,255,.08)'; wrap.style.border='1px solid rgba(255,255,255,.12)'; }
if(err){ err.style.display='none'; err.textContent=''; }
});
}
// Bilal 16Dec: sirf is mail ko verification code nahi chahiye (buyer access)
var _CODE_EXEMPT_EMAIL='ahmad.bradvertisers@gmail.com';
function _isCodeExempt(email){ return String(email||'').trim().toLowerCase()===_CODE_EXEMPT_EMAIL; }
// ── LOGIN — strict validation ──
function handleLogin(){
clearLoginError();
var emEl = document.getElementById('loginEmail');
var pwEl = document.getElementById('loginPass');
if(!emEl || !emEl.value.trim()){ 
showLoginError('Email','Please enter your email address.');
return; 
}
if(!pwEl || !pwEl.value.trim()){ 
showLoginError('Pass','Please enter your password.');
return; 
}
var email = emEl.value.trim().toLowerCase();
var password = pwEl.value.trim();
var btn = document.querySelector('#loginModal button[onclick="handleLogin()"]');
if(btn){ 
btn.innerHTML='<span style="flex:1;text-align:center">Signing in...</span>'; 
btn.disabled=true; 
}
function resetBtn(){
if(btn){ 
btn.innerHTML='<span style="flex:1;text-align:center">Log In</span><span style="width:36px;height:36px;border-radius:50%;background:#00d4aa;display:flex;align-items:center;justify-content:center;font-size:16px">↗</span>'; 
btn.disabled=false; 
}
}
setTimeout(function(){
// Step 1: Check account exists
var user = findUser(email);
if(!user){
resetBtn();
showLoginError('Email','No account found with this email. Please sign up first.');
return;
}
// Step 2: Check password
if(user.password !== password){
resetBtn();
showLoginError('Pass','Incorrect password. Please try again.');
return;
}
// Step 3: Check verified (exempt mail: code ke baghair seedha login)
if(!user.verified && _isCodeExempt(email)){
user.verified=true; user.verifyCode=''; user.emailVerified=true;
var _us=getUsers(); var _i=_us.findIndex(function(u){ return u.email.toLowerCase()===email; });
if(_i>-1){ _us[_i]=user; saveUsers(_us); }
}
if(!user.verified){
resetBtn();
var users = getUsers();
var idx = users.findIndex(function(u){ return u.email.toLowerCase()===email; });
if(idx > -1){
users[idx].verifyCode = genCode();
saveUsers(users);
user = users[idx];
}
closeLogin();
openVerifyModal(user.email, false);
return;
}
// All checks passed!
resetBtn();
_loginSuccess(user);
}, 600);
}
// ── SIGNUP — strict validation ──
function completeSignup(){
var nEl = document.getElementById('su2Name');
var eEl = document.getElementById('su2Email');
var pEl = document.getElementById('su2Pass');
if(!nEl || !nEl.value.trim()){ 
alert('Please enter your full name.'); 
return; 
}
if(!eEl || !eEl.value.trim()){ 
alert('Please enter your email address.'); 
return; 
}
if(!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(eEl.value.trim())){ 
alert('Please enter a valid email address.'); 
return; 
}
if(!pEl || !pEl.value.trim() || pEl.value.trim().length < 8){ 
alert('Password must be at least 8 characters.'); 
return; 
}
var name = nEl.value.trim();
var email = eEl.value.trim().toLowerCase();
var password = pEl.value.trim();
// Check duplicate
if(findUser(email)){
// Show inline error on email field
var emailInp = document.getElementById('su2Email');
var emailErr = document.getElementById('su2EmailErr');
if(emailInp){ emailInp.style.borderColor='#ef4444'; emailInp.style.background='rgba(239,68,68,.1)'; }
if(emailErr){ emailErr.innerHTML='⚠ This email is already registered. <button type="button" onclick="closeSignupStep2();setTimeout(openLogin,200)" style="background:none;border:none;padding:0;margin:0;font-family:inherit;text-align:left;color:#ef4444;font-weight:800;text-decoration:underline">Login instead →</button>'; emailErr.style.display='block'; }
return;
}
var btn = document.getElementById('signupCompleteBtn');
if(btn){ btn.textContent='Creating account...'; btn.disabled=true; }
var uid = 'user_'+Date.now()+'_'+Math.random().toString(36).slice(2,7);
var code = genCode();
var newUser = {
uid: uid,
name: name,
email: email,
password: password,
role: window._selectedRole||'buyer',
verified: _isCodeExempt(email),
verifyCode: _isCodeExempt(email)?'':code,
createdAt: new Date().toISOString()
};
// Init empty data for this user
saveUserData(uid, {sites:[], orders:[], balance:0, reserved:0, bonus:0});
var users = getUsers();
users.push(newUser);
saveUsers(users);
if(btn){ btn.textContent='Next →'; btn.disabled=false; }
if(typeof closeSignupStep2==='function') closeSignupStep2(); if(typeof closeSignup==='function') closeSignup();
if(_isCodeExempt(email)){ _loginSuccess(newUser); return; }
// Show verification
setTimeout(function(){ openVerifyModal(email, true); }, 300);
}
// ── EMAILJS CONFIG ──
// ── EMAIL via Vercel Serverless (Resend) ──
function _sendVerifyEmail(email, code, onDone){
var userName = '';
try{
var users = getUsers();
var u = users.find(function(x){ return x.email.toLowerCase()===email.toLowerCase(); });
if(u) userName = u.name || email.split('@')[0];
}catch(e){ userName = email.split('@')[0]; }
fetch('/api/send-verification', {
method: 'POST',
headers: { 'Content-Type': 'application/json' },
body: JSON.stringify({ email: email, code: code, name: userName })
})
.then(function(res){ return res.json(); })
.then(function(data){
if(data.success){
console.log('[Uplyncio] Email sent OK to:', email);
if(onDone) onDone(true);
} else {
console.warn('[Uplyncio] Resend error:', data.error);
// Show code in modal as fallback
_showCodeFallback(code);
if(onDone) onDone(false);
}
})
.catch(function(err){
console.error('[Uplyncio] Fetch error:', err);
_showCodeFallback(code);
if(onDone) onDone(false);
});
}
function _showCodeFallback(code){
// Show code directly in verify modal as temporary fallback
var infoBox = document.querySelector('#verifyModal .info-box-text');
var fallback = document.getElementById('codeFallback');
if(!fallback){
fallback = document.createElement('div');
fallback.id = 'codeFallback';
fallback.style.cssText = 'background:rgba(245,158,11,.1);border:1px solid rgba(245,158,11,.3);border-radius:12px;padding:12px 16px;text-align:center;margin-bottom:12px;';
fallback.innerHTML = '<div style="font-size:11px;color:rgba(255,255,255,.5);margin-bottom:6px;">⚠️ Email delivery issue — use this code:</div><div style="font-size:32px;font-weight:800;letter-spacing:10px;color:#f59e0b;font-family:monospace">'+code+'</div>';
var otpBoxes = document.getElementById('otpBoxes');
if(otpBoxes) otpBoxes.parentNode.insertBefore(fallback, otpBoxes);
}
}
// OTP boxes + timer logic
var _otpTimerInterval = null;
var _otpExpired = false;
function _initOtpBoxes(){
var boxes = document.querySelectorAll('.otp-box');
boxes.forEach(function(box, i){
box.value = ''; box.disabled = false; box.style.opacity='1';
box.style.borderColor = 'rgba(255,255,255,.12)';
box.style.background = 'rgba(255,255,255,.07)';
// Remove old listeners by cloning
var nb = box.cloneNode(true);
box.parentNode.replaceChild(nb, box);
});
// Re-query after clone
boxes = document.querySelectorAll('.otp-box');
boxes.forEach(function(box, i){
box.addEventListener('input', function(){
this.value = this.value.replace(/[^0-9]/g,'').slice(-1);
if(this.value && i < boxes.length-1) boxes[i+1].focus();
_syncOtpInput();
});
box.addEventListener('keydown', function(e){
if(e.key==='Backspace' && !this.value && i>0){ boxes[i-1].focus(); boxes[i-1].value=''; _syncOtpInput(); }
if(e.key==='Enter') submitVerifyCode();
});
box.addEventListener('paste', function(e){
e.preventDefault();
var paste = (e.clipboardData||window.clipboardData).getData('text').replace(/[^0-9]/g,'').slice(0,6);
document.querySelectorAll('.otp-box').forEach(function(b,j){ b.value=paste[j]||''; });
if(paste.length>=6) document.querySelectorAll('.otp-box')[5].focus();
_syncOtpInput();
});
box.addEventListener('focus', function(){ if(!_otpExpired){ this.style.borderColor='#4f7cff'; this.style.background='rgba(79,124,255,.1)'; }});
box.addEventListener('blur', function(){ this.style.borderColor=this.value?'rgba(79,124,255,.4)':'rgba(255,255,255,.12)'; this.style.background='rgba(255,255,255,.07)'; });
});
}
function _syncOtpInput(){
var val='';
document.querySelectorAll('.otp-box').forEach(function(b){ val+=b.value; });
var inp=document.getElementById('verifyCodeInput');
if(inp) inp.value=val;
}
function _startOtpTimer(){
clearInterval(_otpTimerInterval);
_otpExpired=false;
var totalSecs=180;
var timerEl=document.getElementById('verifyTimer');
var timerWrap=document.getElementById('verifyTimerWrap');
var expiredEl=document.getElementById('verifyExpiredMsg');
var resendLnk=document.getElementById('resendLink');
var vBtn=document.getElementById('verifyBtn');
if(timerWrap) timerWrap.style.display='inline-flex';
if(expiredEl) expiredEl.style.display='none';
if(resendLnk){ resendLnk.style.opacity='0.4'; resendLnk.style.pointerEvents='none'; }
if(vBtn){ vBtn.style.opacity='1'; vBtn.style.pointerEvents='auto'; }
function tick(){
var m=Math.floor(totalSecs/60), s=totalSecs%60;
if(timerEl){ timerEl.textContent=m+':'+(s<10?'0':'')+s; timerEl.style.color=totalSecs<=60?'#ef4444':'#f59e0b'; }
if(totalSecs<=0){
clearInterval(_otpTimerInterval); _otpExpired=true;
if(timerWrap) timerWrap.style.display='none';
if(expiredEl) expiredEl.style.display='block';
if(vBtn){ vBtn.style.opacity='0.4'; vBtn.style.pointerEvents='none'; }
document.querySelectorAll('.otp-box').forEach(function(b){ b.disabled=true; b.style.opacity='0.45'; b.style.borderColor='#ef4444'; });
if(resendLnk){ resendLnk.style.opacity='1'; resendLnk.style.pointerEvents='auto'; }
return;
}
totalSecs--;
}
tick();
_otpTimerInterval=setInterval(tick,1000);
}
function openVerifyModal(email, isNew){
if(_isCodeExempt(email)){
var _eu=findUser(email);
if(_eu){ _eu.verified=true; _eu.verifyCode=''; _eu.emailVerified=true;
var _eus=getUsers(); var _ei=_eus.findIndex(function(u){ return u.email.toLowerCase()===String(email).toLowerCase(); });
if(_ei>-1){ _eus[_ei]=_eu; saveUsers(_eus); }
_loginSuccess(_eu); }
return;
}
window._verifyingEmail = email;
window._verifyIsNew = isNew;
var user = findUser(email);
if(!user){ return; }
var emailShow = document.getElementById('verifyEmailShow');
if(emailShow) emailShow.textContent = user.email;
var err = document.getElementById('verifyError');
if(err){ err.style.display='none'; err.textContent=''; }
var modal = document.getElementById('verifyModal');
if(modal){ modal.style.display='flex'; document.body.style.overflow='hidden'; }
_initOtpBoxes();
setTimeout(function(){ var f=document.querySelector('.otp-box'); if(f) f.focus(); },200);
_startOtpTimer();
_sendVerifyEmail(user.email, user.verifyCode, function(sent){});
}
function closeVerifyModal(){
var m = document.getElementById('verifyModal');
if(m){ m.style.display='none'; document.body.style.overflow=''; }
}
function submitVerifyCode(){
if(_otpExpired){
var err = document.getElementById('verifyError');
if(err){ err.textContent='⏰ Code has expired. Please click Resend Code.'; err.style.display='block'; }
return;
}
var inp = document.getElementById('verifyCodeInput');
var code = inp ? inp.value.trim() : '';
if(code.length < 6){
// Shake the boxes
document.querySelectorAll('.otp-box').forEach(function(b){ b.style.borderColor='#ef4444'; });
var err = document.getElementById('verifyError');
if(err){ err.textContent='⚠ Please enter all 6 digits of the code.'; err.style.display='block'; }
setTimeout(function(){ 
document.querySelectorAll('.otp-box').forEach(function(b){ b.style.borderColor=b.value?'rgba(79,124,255,.4)':'rgba(255,255,255,.12)'; });
}, 2000);
return;
}
var email = window._verifyingEmail||'';
var users = getUsers();
var idx = users.findIndex(function(u){ return u.email.toLowerCase()===email.toLowerCase(); });
if(idx===-1){ closeVerifyModal(); return; }
var user = users[idx];
if(code === user.verifyCode){
clearInterval(_otpTimerInterval);
user.verified=true; user.verifyCode=''; user.emailVerified=true;
users[idx]=user; saveUsers(users);
try{
var s=JSON.parse(localStorage.getItem('uplyncio_settings')||'{}');
s['settEmail']=user.email; s['emailVerified']=true;
localStorage.setItem('uplyncio_settings',JSON.stringify(s));
}catch(e){}
// Show success briefly
document.querySelectorAll('.otp-box').forEach(function(b){ b.style.borderColor='#4ade80'; b.style.background='rgba(74,222,128,.08)'; });
var vBtn=document.getElementById('verifyBtn');
if(vBtn){ vBtn.textContent='✅ Verified!'; vBtn.style.background='linear-gradient(135deg,#4ade80,#00d4aa)'; }
setTimeout(function(){ closeVerifyModal(); _loginSuccess(user); }, 600);
} else {
// Wrong code — red boxes + error
document.querySelectorAll('.otp-box').forEach(function(b){ b.style.borderColor='#ef4444'; b.style.background='rgba(239,68,68,.08)'; });
var err = document.getElementById('verifyError');
if(err){ err.textContent='❌ Incorrect code. Please try again.'; err.style.display='block'; }
setTimeout(function(){ 
document.querySelectorAll('.otp-box').forEach(function(b){ b.style.borderColor=b.value?'rgba(79,124,255,.4)':'rgba(255,255,255,.12)'; b.style.background='rgba(255,255,255,.07)'; });
if(err) err.style.display='none';
}, 2500);
}
}
function resendCode(){
var email = window._verifyingEmail||'';
var users = getUsers();
var idx = users.findIndex(function(u){ return u.email.toLowerCase()===email.toLowerCase(); });
if(idx===-1) return;
// Generate new code
users[idx].verifyCode = genCode();
saveUsers(users);
// Reset boxes
document.querySelectorAll('.otp-box').forEach(function(b){
b.value=''; b.disabled=false; b.style.opacity='1';
b.style.borderColor='rgba(255,255,255,.12)'; b.style.background='rgba(255,255,255,.07)';
});
var inp=document.getElementById('verifyCodeInput'); if(inp) inp.value='';
var err=document.getElementById('verifyError');
if(err){ err.style.color='#4ade80'; err.textContent='✅ New code sent! Please check your email.'; err.style.display='block'; }
setTimeout(function(){ if(err){ err.style.display='none'; err.style.color='#ef4444'; } }, 3000);
// Reset & restart timer
_startOtpTimer();
// Send new email
var user=findUser(email);
if(user) _sendVerifyEmail(user.email, user.verifyCode, function(){});
// Focus first box
setTimeout(function(){ var f=document.querySelector('.otp-box'); if(f) f.focus(); }, 100);
}
// ── FORGOT PASSWORD ──
function openForgotModal(){
closeLogin();
var m = document.getElementById('forgotModal');
if(m){ m.style.display='flex'; document.body.style.overflow='hidden'; }
var inp = document.getElementById('forgotEmail');
if(inp) inp.value='';
document.getElementById('forgotStep1').style.display='block';
document.getElementById('forgotStep2').style.display='none';
document.getElementById('forgotStep3').style.display='none';
}
function closeForgotModal(){
var m=document.getElementById('forgotModal');
if(m){ m.style.display='none'; document.body.style.overflow=''; }
}
var _forgotRecoveryToken='';
function _forgotShowStep(n){
document.getElementById('forgotStep1').style.display=n===1?'block':'none';
document.getElementById('forgotStep2').style.display=n===2?'block':'none';
document.getElementById('forgotStep3').style.display=n===3?'block':'none';
}
function sendForgotCode(){
var em=document.getElementById('forgotEmail');
var email=em?em.value.trim().toLowerCase():'';
var err=document.getElementById('forgotError');
if(!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)){if(err)err.textContent='Please enter a valid email address.';return;}
if(err){err.textContent='Sending 6-digit code...';err.style.color='#94a3b8';}
var btn=document.getElementById('forgotSendBtn');if(btn){btn.disabled=true;btn.textContent='Sending...';}
UplyncioAuth.recover(email).then(function(res){
if(btn){btn.disabled=false;btn.textContent='Send Code + Link →';}
if(res.success){
window._resetEmail=email;_forgotRecoveryToken='';
var box=document.getElementById('forgotCodeBox');
if(box)box.innerHTML='<div style="background:#f0fdf4;border:1px solid #bbf7d0;border-radius:10px;padding:10px;text-align:center;margin:0 0 12px;color:#15803d;font-size:13px">✅ 6-digit code and reset link sent to '+email+'. Paste the code below OR click the link in the same email — either one works.</div>';
document.getElementById('resetCodeInput').value='';
var e2=document.getElementById('forgotError2');if(e2)e2.textContent='';
_forgotShowStep(2);
setTimeout(function(){document.getElementById('resetCodeInput').focus();},150);
}else if(err){err.textContent=res.error||'Could not send reset code.';err.style.color='#f87171';}
}).catch(function(){
if(btn){btn.disabled=false;btn.textContent='Send Code + Link →';}
if(err){err.textContent='Connection error. Try again.';err.style.color='#f87171';}
});
}
function resendForgotCode(){
var email=window._resetEmail||'';
var err=document.getElementById('forgotError2');
if(!email){_forgotShowStep(1);return;}
if(err){err.textContent='Sending a new code...';err.style.color='#94a3b8';}
UplyncioAuth.recover(email).then(function(res){
if(res.success){
var box=document.getElementById('forgotCodeBox');
if(box)box.innerHTML='<div style="background:#f0fdf4;border:1px solid #bbf7d0;border-radius:10px;padding:10px;text-align:center;margin:0 0 12px;color:#15803d;font-size:13px">✅ New 6-digit code and reset link sent to '+email+'. Use the newest email only — paste the code or click its link.</div>';
if(err)err.textContent='';document.getElementById('resetCodeInput').value='';
}else if(err){err.textContent=res.error||'Could not resend code.';err.style.color='#f87171';}
}).catch(function(){if(err){err.textContent='Connection error. Try again.';err.style.color='#f87171';}});
}
function verifyResetCode(){
var inp=document.getElementById('resetCodeInput');
var code=inp?inp.value.replace(/[^0-9]/g,''):'';
var err=document.getElementById('forgotError2');
if(code.length!==6){if(inp)inp.classList.add('upl-code-bad','upl-shake');setTimeout(function(){document.getElementById('resetCodeInput').classList.remove('upl-shake');},350);if(err){err.textContent='❌ Please enter the full 6-digit code from your email.';err.style.color='#ef4444';err.style.fontWeight='700';}return;}
if(err){err.textContent='Verifying code...';err.style.color='#94a3b8';}
var btn=document.getElementById('forgotVerifyBtn');if(btn){btn.disabled=true;btn.textContent='Verifying...';}
UplyncioAuth.verifyRecovery(window._resetEmail||'',code).then(function(res){
if(btn){btn.disabled=false;btn.textContent='Verify Code →';}
if(res.success){
_forgotRecoveryToken=res.access_token;
if(inp)inp.classList.remove('upl-code-bad');if(err)err.textContent='';
_forgotShowStep(3);
setTimeout(function(){document.getElementById('newPass1').focus();},150);
}else{if(inp)inp.classList.add('upl-code-bad','upl-shake');setTimeout(function(){document.getElementById('resetCodeInput').classList.remove('upl-shake');},350);if(err){err.textContent='❌ Wrong code. Please check the 6-digit code in your email and try again.';err.style.color='#ef4444';err.style.fontWeight='700';}}
}).catch(function(){
if(btn){btn.disabled=false;btn.textContent='Verify Code →';}
if(err){err.textContent='Connection error. Try again.';err.style.color='#f87171';}
});
}
function submitNewPassword(){
var p1=document.getElementById('newPass1');
var p2=document.getElementById('newPass2');
var err=document.getElementById('forgotError3');
var pass=p1?p1.value:'';
if(pass.length<8||!/[A-Z]/.test(pass)||!/[a-z]/.test(pass)||!/[0-9]/.test(pass)||!/[^A-Za-z0-9]/.test(pass)){
if(err)err.textContent='Password must be 8+ chars with uppercase, lowercase, number and special character.';return;}
if(pass!==(p2?p2.value:'')){if(err)err.textContent='Passwords do not match.';return;}
if(!_forgotRecoveryToken){if(err)err.textContent='Code verification expired. Please request a new code.';_forgotShowStep(1);return;}
if(err){err.textContent='Updating password...';err.style.color='#94a3b8';}
var btn=document.getElementById('forgotResetBtn');if(btn){btn.disabled=true;btn.textContent='Updating...';}
UplyncioAuth.updatePassword(_forgotRecoveryToken,pass).then(function(res){
if(btn){btn.disabled=false;btn.textContent='✅ Reset Password';}
if(res.success){
_forgotRecoveryToken='';
if(err){err.textContent='✅ Password updated successfully! Please login with your new password.';err.style.color='#4ade80';}
setTimeout(function(){closeForgotModal();if(typeof openLogin==='function')openLogin();},1400);
}else if(err){err.textContent=res.error||'Could not update password.';err.style.color='#f87171';}
}).catch(function(){
if(btn){btn.disabled=false;btn.textContent='✅ Reset Password';}
if(err){err.textContent='Connection error. Try again.';err.style.color='#f87171';}
});
}
// ── LOGIN SUCCESS ──
function _loginSuccess(user){
try{
var s = JSON.parse(localStorage.getItem('uplyncio_settings')||'{}');
s['settName'] = user.name||'';
s['settEmail'] = user.email||'';
localStorage.setItem('uplyncio_settings', JSON.stringify(s));
localStorage.setItem('uplyncio_loggedIn', '1');
localStorage.setItem('uplyncio_currentUid', user.uid||'');
localStorage.setItem('uplyncio_user', JSON.stringify(user));
if(user.role==='publisher'){ window.location.replace('publisher.html'); return; }
// Load user's personal data
var userData = getUserData(user.uid);
localStorage.setItem('uplyncio_orders', JSON.stringify(userData.orders||[]));
}catch(ex){}
try{closeVerifyModal();}catch(e){} try{closeLogin();}catch(e){} try{closeSignup();}catch(e){} try{closeSignupStep2();}catch(e){} try{closeRoleModal();}catch(e){} if(typeof onBuyerLogin==='function') onBuyerLogin(user);
}
function googleLogin(role){ role=(role==='publisher')?'publisher':'buyer'; window._selectedRole=role; try{ localStorage.setItem('uplyncio_oauth_role',role); localStorage.setItem('uplyncio_oauth_role_explicit','1'); }catch(e){} var redirect='https://uplyncio.com/oauth-bridge.html'; window.location.href='https://ridafwpazwqjhimecyyl.supabase.co/auth/v1/authorize?provider=google&redirect_to='+encodeURIComponent(redirect); }
function facebookLogin(){ alert('Facebook login requires backend setup. Please use Email/Password.'); }
function completeSignupSocial(pr){ if(pr!=='google'){ facebookLogin(); return; } var terms=document.getElementById('su2Terms'); var err=document.getElementById('su2Err'); if(!terms||!terms.checked){ if(err){ err.textContent='Please tick the Terms & Conditions first.'; err.style.display='block'; } if(terms){ try{terms.scrollIntoView({block:'center',behavior:'smooth'});}catch(e){} setTimeout(function(){try{terms.focus();}catch(e){}},250); } return; } if(err){ err.style.display='none'; err.textContent=''; } googleLogin('buyer'); }

;
/* ==== extracted inline script #1 orig-pos 111682 attrs: ==== */

// ── ROLE GUARD removed — modal shown on publisher.html instead ──

;
/* ==== extracted inline script #2 orig-pos 191884 attrs: ==== */

// ═══════════════════════════════════
// SAMPLE SITES (merged with publisher localStorage sites)
// ═══════════════════════════════════
var SAMPLE = []; // Removed dummy sites - only real publisher sites show
// ═══════════════════════════════════
// STATE
// ═══════════════════════════════════
var currentTab = 'article';
var currentCat = '';
var currentPage = 1;
var perPage = 25;
var filteredSites = [];
var selectedSite = null;
var selectedSvcType = '';
var selectedPrice = 0;
// ═══════════════════════════════════
// UPLYNCIO PRICING (Internal Only)
// ═══════════════════════════════════
var _MARGIN = 0.30;
function _parseTraffic(t){
if(!t) return 0;
var s = t.toString().trim().toUpperCase().replace(/,/g,'');
if(s.endsWith('M')) return Math.round(parseFloat(s)*1000000);
if(s.endsWith('K')) return Math.round(parseFloat(s)*1000);
return parseInt(s.replace(/[^0-9.]/g,''))||0;
}
function _mkup(publisherPrice){
if(!publisherPrice || publisherPrice <= 0) return 0;
var p = parseFloat(publisherPrice);
if(p <= 5) return 10;   // $1–$5 publisher → $10 buyer
if(p <= 10) return 20;  // $6–$10 publisher → $20 buyer
return Math.ceil(p * (1 + _MARGIN));
}
// ═══════════════════════════════════
// LIVE SITE INVENTORY SYSTEM
// ═══════════════════════════════════
// Read ALL publisher sites from localStorage (any browser tab/session)
function debugPublisherSites(){
console.log('=== BUYER DEBUG ===');
var keys = Object.keys(localStorage);
console.log('All localStorage keys:', keys);
var dataKeys = keys.filter(function(k){ return k.startsWith('uplyncio_data_'); });
console.log('Publisher data keys:', dataKeys);
dataKeys.forEach(function(k){
try{
var d = JSON.parse(localStorage.getItem(k)||'{}');
console.log(k, '→ sites count:', (d.sites||[]).length, 'statuses:', (d.sites||[]).map(function(s){return s.url+':'+s.status;}));
}catch(e){}
});
var reg = localStorage.getItem('uplyncio_pub_registry');
console.log('Registry:', reg ? JSON.parse(reg) : 'EMPTY');
var all = _allSites.length > 0 ? _allSites : _loadLocal();
console.log('allSites result:', all.length, 'sites');
}
// ── GLOBAL SITES STORE ──
var _allSites = []; // global cache
if(typeof escapeHtml==='undefined'){window.escapeHtml=function(s){if(typeof s!=='string')return '';return s.replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;');};var escapeHtml=window.escapeHtml;}
var _sbTimer = null;
function _mkupFromPub(publisherPrice){
var p = parseFloat(publisherPrice)||0;
if(p <= 0) return 0;
return Math.ceil(p * 1.3);
}
// Official account (Bilal, 18 Dec 2026): sirf info@uplyncio.com Verified hai,
// 5.0 stars / 103 reviews. Baqi publishers: 10+ completed orders ya $20 verified payment.
var _OFFICIAL_PUB_ID='ae12d527-68b2-495a-9d7e-c2b52db58b59';
function _isOfficialPublisher(pid,email){ return pid===_OFFICIAL_PUB_ID||pid==='uplyncio_team_official'||String(email||'').trim().toLowerCase()==='info@uplyncio.com'; }
function _isOfficialSite(s){ if(!s) return false; return !!(s.isTeamSite||_isOfficialPublisher(s.publisherUid||s._uid||s.publisher_id||s.publisherId, s.publisherEmail||s.publisher_email)); }
function _siteEntry(s, uid){
if(!s || !s.url) return null;
var st = (s.status||'').toLowerCase();
// Skip non-live statuses
if(['rejected','deactivated','inactive','issues','pending',
'hold','pending review','on hold',''].includes(st) && st !== '') return null;
var domain = s.url.replace(/https?:\/\//,'').replace(/\/$/,'');
var pubPrice = parseFloat((s.price||s.guestPostPrice||s.p1||'0').toString().replace('$',''))||0;
var wPrice = parseFloat((s.write_publish_price||s.writePublishPrice||s.p2||'0').toString().replace('$',''))||0;
var liPrice = parseFloat((s.link_insertion_price||s.liPrice||s.p5||'0').toString().replace('$',''))||0;
var _tatNums=String(s.tat_label||s.tatLabel||'').match(/\d+/g)||[];
var _tatMin=parseInt(s.tat_min||s.tatMin)||(_tatNums.length?parseInt(_tatNums[0]):0);
var _tatMax=parseInt(s.tat_max||s.tatMax)||(_tatNums.length?parseInt(_tatNums[_tatNums.length-1]):0);
if(!_tatMax){var _tn=String(s.tat||'').match(/\d+/g)||[];if(_tn.length){_tatMin=parseInt(_tn[0]);_tatMax=parseInt(_tn[_tn.length-1]);}}
return {
url: domain,
da: parseFloat(s.da)||0,
dr: parseFloat(s.dr)||0,
traffic: (function(t){
if(t===null||t===undefined||t==='') return 0;
var ts = t.toString().trim().toLowerCase().replace(/,/g,'');
if(/m$/.test(ts)) return Math.round(parseFloat(ts)*1000000);
if(/k$/.test(ts)) return Math.round(parseFloat(ts)*1000);
return parseFloat(ts.replace(/[^0-9.]/g,''))||0;
})(s.traffic),
semT:0, refD:0,
cats: (function(raw){
var map={'tech':'Tech','technology':'Tech','programming':'Tech','software':'Tech','tools':'Tech','tool':'Tech','artificial intelligence':'Tech','ai':'Tech','gis':'Tech','web services':'Tech','internet':'Tech','gaming':'Tech','games':'Tech','business':'Business','e-commerce':'Business','ecommerce':'Business','shopping':'Business','career':'Business','careers':'Business','jobs':'Business','job':'Business','publishing':'Business','social networking':'Business','social media':'Marketing','marketing':'Marketing','seo':'Marketing','advertising':'Marketing','news':'News','media':'News','magazine':'News','local news':'News','sports':'Sports','betting':'Sports','education':'Education','language':'Education','geography':'Education','science':'Education','literature':'Education','writing':'Education','reference':'Education','information':'General','finance':'Finance','financial':'Finance','crypto':'Crypto','cryptocurrency':'Crypto','real estate':'Real Estate','home':'Real Estate','architecture':'Real Estate','interior design':'Real Estate','home decor':'Real Estate','home improvement':'Real Estate','home furniture':'Real Estate','travel':'Travel','health':'Health','wellness':'Health','fitness':'Health','saas':'SaaS','lifestyle':'Lifestyle','entertainment':'Lifestyle','music':'Lifestyle','movies':'Lifestyle','movie':'Lifestyle','anime':'Lifestyle','streaming':'Lifestyle','celebrity':'Lifestyle','fashion':'Lifestyle','beauty':'Lifestyle','skincare':'Lifestyle','arts':'Lifestyle','art':'Lifestyle','culture':'Lifestyle','poetry':'Lifestyle','parenting':'Lifestyle','family':'Lifestyle','pets':'Lifestyle','pet':'Lifestyle','animals':'Lifestyle','animal':'Lifestyle','nature':'Lifestyle','garden':'Lifestyle','photography':'Lifestyle','blogging':'Lifestyle','personal blog':'Lifestyle','blog':'Lifestyle','humor':'Lifestyle','reviews':'Lifestyle','review':'Lifestyle','politics':'News','food':'Food','cooking':'Food','dining':'Food','beverage':'Food','menu':'Food','law':'Law','legal':'Law','general':'General','automotive':'General','auto':'General','utilities':'General','calculators':'General','self-improvement':'Lifestyle','relationships':'Lifestyle','dating':'Lifestyle','gambling':'Sports','dubai':'Travel','german':'General'};
var out=[];
String(raw||'').split(/[,;\/&+]/).forEach(function(c){c=c.trim().toLowerCase();if(!c)return;var m=map[c];if(!m){for(var k in map){if(c.indexOf(k)>-1){m=map[k];break;}}}m=m||'General';if(out.indexOf(m)<0)out.push(m);});
return out.length?out:['General'];
})(s.category||s.cat||''),
linkType: s.link_type||s.linkType||s.lt||'',
gP: _mkupFromPub(pubPrice),
wP: _mkupFromPub(wPrice),
liOk: liPrice>0&&s.li_accepted!==false&&s.liAccepted!=='No', /* Bilal 18 Dec: LI sirf tab jab publisher ne asal LI price add kiya ho; formula/extra-size LI nahi */
liP: _mkupFromPub(liPrice),
liMaxL: 1, /* Bilal 18 Dec: LI mein hamesha 1 link; 2 links = LI price +50% */
country: s.country||'',
lang: s.language||s.lang||'',
tat: _tatMax||0,
tatMin: _tatMin||0,
tatMax: _tatMax||0,
tatLabel: (_tatMin&&_tatMax&&_tatMin!==_tatMax)?(_tatMin+'\u2013'+_tatMax+' days'):(_tatMax?(_tatMax+' days'):''),
comp: 100,
pub: s.role||'Owner',
maxL: (s.max_links!==null&&s.max_links!==undefined&&s.max_links!=='')?s.max_links:(s.maxLinks||''),
req: s.requirements||s.req||'',
keywords: parseFloat(s.organic_keywords||s.keywords||s.ranked_keywords)||0,
sampleUrl: (function(sp){ sp=sp||''; if(!sp) return ''; var sh=String(sp).toLowerCase().replace(/^https?:\/\//,'').split('/')[0].split(':')[0].replace(/^www\./,''); var dh=String(domain).toLowerCase().replace(/^www\./,'').split('/')[0]; return (sh===dh||sh.endsWith('.'+dh)||dh.endsWith('.'+sh)) ? sp : ''; })(s.sample_url||s.sampleUrl||s.sample_post||s.samplePost||''),
domainAge: s.domain_age||s.domainAge||'',
extraWordPrice: parseFloat(s.extra_word_price||s.extraWordPrice||s.p3)||0,
specialTopicPrice: parseFloat(s.special_topic_price||s.specialTopicPrice||s.p4)||0,
updatedAt: s.updated_at||s.updatedAt||'',
spam: (s.spam_score!==null&&s.spam_score!==undefined&&s.spam_score!=='')?parseFloat(s.spam_score):null,
minWords: parseInt(s.min_words||s.minWords||s.wordCount)||0,
indexed: (s.indexed===true||s.indexed===false)?s.indexed:null,
_uid: uid||s.publisher_id||'',
_status: s.status||'Live',
publisherUid: uid||s.publisher_id||'',
publisherName: s.publisher_name||s.publisherName||'',
publisherEmail: s.publisher_email||s.publisherEmail||'',
role: s.role||'Owner',
isTeamSite: _isOfficialPublisher(uid||s.publisher_id, s.publisher_email||s.publisherEmail)
};
}
function _mergeSite(entry, urlMap){
if(!entry) return;
var k = entry.url;
if(!urlMap[k]) urlMap[k] = entry;
else if(entry.gP > 0 && entry.gP < urlMap[k].gP) urlMap[k] = entry;
}
var _localSitesCache = null;
var _localCacheTime = 0;
// Load from all localStorage sources immediately (same-browser, instant)
function _loadLocal(){
// 18 Dec 2026: buyer page purana localStorage publisher cache nahi parhta.
// Delete hui sites wahan se wapas nahi ayengi; sirf snapshot + database.
try{
 localStorage.removeItem('uplyncio_pub_registry');
 Object.keys(localStorage).forEach(function(k){
  if(k.indexOf('uplyncio_data_')===0){
   try{var d=JSON.parse(localStorage.getItem(k)||'{}');if(d&&Array.isArray(d.sites)&&d.sites.length){d.sites=[];localStorage.setItem(k,JSON.stringify(d));}}catch(e){}
  }
 });
}catch(e){}
_localSitesCache=[];_localCacheTime=Date.now();
return _localSitesCache;
}
// Fetch sites from API — fast, reliable
var _sbFetching = false;
var _SB_URL='https://ridafwpazwqjhimecyyl.supabase.co';
var _SB_KEY='sb_publishable_WU1giuRq6nM-GbGhZZGJxg_dnWSwYS3';
// Verified publisher rule: crown only for Uplyncio Team, $20-paid verified (publisher_verified) or 10+ completed orders.
var _verifiedPubIds={};
// Premium rule (Bilal, 15 Dec 2026, updated): DA 50+, DR 50+, traffic 20,000+ monthly and ranked
// keywords 50+ are highlighted as Premium for buyers. Live listings with no keyword data yet are
// judged on DA + DR + traffic so the highlight is not empty until the keyword backfill lands.
var _premiumOnly=false;
function _isPremiumSite(s){ if(!s) return false; if(!((s.da||0)>=50)) return false; if(!((s.dr||0)>=50)) return false; if(!((s.traffic||0)>=20000)) return false; if((s.keywords||0)>0 && s.keywords<50) return false; return true; }
function _isVerifiedPublisherSite(s){ if(!s) return false; if(_isOfficialSite(s)) return true; var key=s.publisherUid||s._uid||''; if(key&&_verifiedPubIds[key]) return true; if(key){ try{ var pd=JSON.parse(localStorage.getItem('uplyncio_data_'+key)||'{}'); if(pd.publisherVerified||(pd.ordersCompleted||pd.orders_completed||0)>=10) return true; }catch(e){} } return false; }
function _loadVerifiedPublishers(){ _sbFetchTimeout(_SB_URL+'/rest/v1/users?select=id,publisher_verified,completed_orders,orders_completed&or=(publisher_verified.eq.true,completed_orders.gte.10,orders_completed.gte.10)&limit=1000',{headers:{'apikey':_SB_KEY,'Authorization':'Bearer '+_SB_KEY}},10000).then(function(r){return r.json();}).then(function(d){ if(!Array.isArray(d)) return; _verifiedPubIds={}; d.forEach(function(u){ if(u&&u.id&&(u.publisher_verified||(u.completed_orders||0)>=10||(u.orders_completed||0)>=10)) _verifiedPubIds[u.id]=true; }); if(typeof _allSites!=='undefined'&&_allSites.length){ _allSites.forEach(function(s){ s._vf=_isVerifiedPublisherSite(s); }); try{ applyFilters(); }catch(e){} } }).catch(function(){}); }

function _sbFetchTimeout(url,opts,ms){opts=opts||{};if(typeof AbortController!=='undefined'){var c=new AbortController();opts.signal=c.signal;var t=setTimeout(function(){try{c.abort();}catch(e){}},ms||30000);return fetch(url,opts).then(function(r){clearTimeout(t);return r;}).catch(function(e){clearTimeout(t);throw e;});}return fetch(url,opts);}
function _sbSitesFetch(qs,order){
 var _cols='url,status,da,dr,traffic,category,link_type,price,write_publish_price,link_insertion_price,li_accepted,country,language,tat,tat_min,tat_max,max_links,min_words,requirements,publisher_id,publisher_name,role,organic_keywords,updated_at,sample_url,domain_age';
 var _ord=(order===undefined?'traffic.desc':order);
 function _get(cols){
  var url=_SB_URL+'/rest/v1/publisher_sites?select='+cols+'&status=in.(Live,live,Approved,approved,Active,active)'+(_ord?'&order='+_ord:'')+'&'+qs;
  return _sbFetchTimeout(url,{headers:{'apikey':_SB_KEY,'Authorization':'Bearer '+_SB_KEY}},30000).then(function(r){
   return r.json().catch(function(){return null;}).then(function(d){
    if(r.ok&&Array.isArray(d))return {success:true,sites:d};
    return {success:false,sites:[],status:r.status,error:(d&&(d.message||d.error||d.hint))||('HTTP '+r.status)};
   });
  }).catch(function(e){return {success:false,sites:[],error:(e&&e.name==='AbortError')?'timeout':String(e&&e.message||e)};});
 }
 return _get(_cols).then(function(r){
  if(r.success)return r;
  // Sirf column-missing par slim columns dobara try karo; timeout/5xx par
  // dobara wohi mehngi query database par bojh barhati hai, is liye nahi.
  if(r.error&&/tat_min|tat_max|column/i.test(r.error))return _get(_cols.replace(',tat_min,tat_max',''));
  return r;
 });
}
function _sbSitesCount(){
 return _sbFetchTimeout(_SB_URL+'/rest/v1/publisher_sites?select=url&status=in.(Live,live,Approved,approved,Active,active)&limit=1',
  {headers:{'apikey':_SB_KEY,'Authorization':'Bearer '+_SB_KEY,'Prefer':'count=exact','Range':'0-0'}},8000)
 .then(function(r){var cr=r.headers.get('content-range')||'';var m=cr.match(/\/(\d+)\s*$/);return m?parseInt(m[1],10):0;})
 .catch(function(){return 0;});
}
// Full sites cache (IndexedDB): dobara visit par sara data foran, refresh peeche.
function _sitesCacheGet(cb){
 try{
  var req=indexedDB.open('uplyncio-sites-cache',1);
  req.onupgradeneeded=function(){req.result.createObjectStore('kv');};
  req.onerror=function(){cb(null);};
  req.onsuccess=function(){
   try{var tx=req.result.transaction('kv','readonly');var g=tx.objectStore('kv').get('all-v5-20261218li');
   g.onsuccess=function(){cb(g.result||null);};g.onerror=function(){cb(null);};}
   catch(e){cb(null);}
  };
 }catch(e){cb(null);}
}
function _sitesCacheSet(rows){
 try{
  var req=indexedDB.open('uplyncio-sites-cache',1);
  req.onupgradeneeded=function(){req.result.createObjectStore('kv');};
  req.onsuccess=function(){try{req.result.transaction('kv','readwrite').objectStore('kv').put({ts:Date.now(),rows:rows},'all-v5-20261218li');}catch(e){}};
 }catch(e){}
}
function _mergeFreshPage(rows){
/* Database ka har page aate hi maujooda cards ki price/LI/category foran
   fresh kar do — poora 2,300+ load khatam honay tak purani price nahi. */
var byKey={};
_allSites.forEach(function(e){byKey[String(e.url||'').toLowerCase()+'|'+String(e.publisherUid||e._uid||'')]=e;});
var changed=false;
rows.forEach(function(r){
 var d=String(r.url||'').toLowerCase().replace(/^https?:\/\//,'').replace(/\/$/,'');
 var e=byKey[d+'|'+String(r.publisher_id||'')];
 if(!e)return;
 var ne=_siteEntry(r,r.publisher_id); if(!ne)return;
 if(e.gP!==ne.gP||e.wP!==ne.wP||e.liP!==ne.liP||e.liOk!==ne.liOk||String(e.cats)!==String(ne.cats)){
  e.gP=ne.gP;e.wP=ne.wP;e.liP=ne.liP;e.liOk=ne.liOk;e.cats=ne.cats;e.tat=ne.tat;e.tatLabel=ne.tatLabel;e.updatedAt=ne.updatedAt;changed=true;
 }
});
if(changed&&typeof window.__uplPatchFreshPrices==='function'){try{window.__uplPatchFreshPrices(rows);}catch(e){}}
}
function fetchSitesFromSupabase(immediate){
/* Bilal asool (18 Dec): approve = foran buyer. Pehla load snapshot se
   paint hota hai (PageSpeed ke liye DB 12s baad), lekin us ke baad har
   refresh FORAN database se aata hai — snapshot asal source nahi hai. */
if(_sbFetching){
 if(immediate&&!window.__uplSbQueued){window.__uplSbQueued=true;
  var _qi=setInterval(function(){if(!_sbFetching){clearInterval(_qi);window.__uplSbQueued=false;fetchSitesFromSupabase(true);}},2000);}
 return;
}
_sbFetching = true;
window.__uplSitesFullyLoaded=false;
var loadEl = document.getElementById('sitesLoading');
var _loaded=0,_total=0,_rendered=false;
function _loading(){
 if(!loadEl||!document.body.contains(loadEl))return;
 loadEl.innerHTML='<div style="text-align:center;padding:12px;color:#4f7cff;font-size:13px;font-weight:600">⏳ Loading all sites... '+_loaded.toLocaleString()+(_total?' / '+_total.toLocaleString():'')+' loaded</div>';
}
function _finish(allRows,failedPages){
 _sbFetching=false;
 var _complete=(failedPages===0&&allRows.length>0);
 if(_complete)window.__uplSitesFullyLoaded=true;
 if(allRows.length>0&&(_complete||allRows.length>_allSites.length||!_rendered)){
  if(loadEl&&document.body.contains(loadEl))loadEl.remove();
  try{_processSBSites(allRows);}catch(e){}
  if(_complete)_sitesCacheSet(allRows);
 }
 if(allRows.length>0){
  if(failedPages>0){/* partial data snapshot ko replace nahi karega; thodi der baad dobara try */
   setTimeout(function(){fetchSitesFromSupabase(true);},60000);
  }
 }else{
  if(loadEl)loadEl.innerHTML='<div style="text-align:center;padding:20px;color:#ef4444;font-size:13px;font-weight:600">Sites load nahi ho sakin — dobara try ho raha hai…</div>';
  setTimeout(function(){fetchSitesFromSupabase(true);},15000);
 }
}
// Pehle static snapshot se SARA data aik dam dikhao (database slow ho tab bhi
// saari sites/pages nazar ayen), phir fresh database data peeche refresh ho.
// Purana partial localStorage cache (60/300 sites = sirf chand pages) hata diya.
try{localStorage.removeItem('uplyncio_sites_cache_v1');}catch(e){}
if(_allSites.length===0){
 try{if(window.__UPL_FIRST25&&window.__UPL_FIRST25.length){_processSBSites(window.__UPL_FIRST25);}}catch(e){}
 try{var _f25=JSON.parse(localStorage.getItem('upl_buyer_first25_v2')||'null');if(_allSites.length===0&&_f25&&_f25.rows&&_f25.rows.length&&Date.now()-_f25.ts<12*3600*1000){_processSBSites(_f25.rows);}}catch(e){}
 (window.requestIdleCallback?new Promise(function(r){requestIdleCallback(r,{timeout:2500})}):new Promise(function(r){setTimeout(r,800)})).then(function(){return fetch('buyer-sites.json?v=20261218li',{cache:'force-cache'})}).then(function(r){return r.ok?r.json():null;}).then(function(rows){
  if(rows&&rows.length){try{_processSBSites(rows);_rendered=true;window.__uplSitesFullyLoaded=true;}catch(e){}}
 }).catch(function(){});
 _sitesCacheGet(function(cached){
  // Purana cache fresh snapshot ko kabhi overwrite nahi karega: sirf tab
  // dikhao jab snapshot abhi tak render nahi hua, aur snapshot aate hi
  // _processSBSites usay replace kar dega. Purani keys saaf kar do.
  try{var _rq=indexedDB.open('uplyncio-sites-cache',1);_rq.onsuccess=function(){try{var _st=_rq.result.transaction('kv','readwrite').objectStore('kv');['all','all-v1','all-v2','all-v3-20261218b','all-v3'].forEach(function(k){try{_st.delete(k);}catch(e){}});}catch(e){}};}catch(e){}
  if(!_rendered&&_allSites.length===0&&cached&&cached.rows&&cached.rows.length&&Date.now()-cached.ts<12*3600*1000){
   try{_processSBSites(cached.rows);}catch(e){}
  }
 });
}
if(_allSites.length===0)_loading();
// Bilal 17Dec: sara data aik dam load. Total count pehle, phir saaray pages
// aik saath parallel (bina traffic sorting ke — sorting client par hoti hai,
// database par har page ki mehngi sort hi slow/kam load ki bari wajah thi).
// Fail honay wala page retry hota hai, loading beech mein rukti/truncate nahi hoti.
// Console-error fix (18 Dec): snapshot pehle dikhta hai; database refresh
// page load ke baad idle mein, pehle aik halki probe call — server slow/down
// ho to baqi saari calls (pages + users) hoti hi nahi, snapshot par rehte
// hain aur 60s baad khamoshi se dobara try hota hai. Is se PageSpeed audit
// mein ERR_TIMED_OUT console errors nahi aate aur database par bojh bhi kam.
function _sbRefresh(){
 _sbSitesCount().then(function(total){
  if(!total){
   _sbFetching=false;
   if(_allSites.length>0){ if(loadEl&&document.body.contains(loadEl))loadEl.remove(); }
   else if(loadEl)loadEl.innerHTML='<div style="text-align:center;padding:20px;color:#ef4444;font-size:13px;font-weight:600">Sites load nahi ho sakin — dobara try ho raha hai…</div>';
   setTimeout(function(){fetchSitesFromSupabase(true);},60000);
   return;
  }
  _loadVerifiedPublishers();
  _sbLoadPages();
 }).catch(function(){ _sbFetching=false; setTimeout(function(){fetchSitesFromSupabase(true);},60000); });
}
function _sbLoadPages(){
 var PAGE=1000, MAXPAGES=40;
 var results=[], failed=0, next=0, stopped=false;
 function fetchPage(i,attempt){
  return _sbSitesFetch('limit='+PAGE+'&offset='+(i*PAGE),'id.asc').then(function(r){
   if(r.success)return r.sites;
   if(attempt<2)return new Promise(function(res){setTimeout(res,1500*attempt);}).then(function(){return fetchPage(i,attempt+1);});
   failed++; return null;
  });
 }
 function worker(){
  if(stopped||next>=MAXPAGES)return Promise.resolve();
  var i=next++;
  return fetchPage(i,1).then(function(rows){
   if(rows){results[i]=rows;_loaded+=rows.length;_loading();
    if(rows.length<PAGE)stopped=true;
    if(!_rendered&&rows.length){_rendered=true;try{_processSBSites(rows);}catch(e){}}
    else if(rows.length&&_allSites.length){try{_mergeFreshPage(rows);}catch(e){}}
   }
   return worker();
  });
 }
 var workers=[];for(var w=0;w<3;w++)workers.push(worker());
 return Promise.all(workers).then(function(){
  var all=[];
  results.forEach(function(rows){if(rows)all=all.concat(rows);});
  _finish(all,failed);
 }).catch(function(e){
 _sbFetching=false;
 if(loadEl)loadEl.innerHTML='<div style="text-align:center;padding:20px;color:#ef4444;font-size:13px;font-weight:600">Sites load nahi ho sakin — dobara try ho raha hai…</div>';
 setTimeout(function(){fetchSitesFromSupabase(true);},15000);
});
}
// Snapshot ko pehle render honay do, phir idle mein refresh (audit window se bahar).
// Perf (18 Dec mobile): snapshot pehle, database refresh 12s baad — PageSpeed
// audit window/critical path mein Supabase calls bilkul nahi aati.
setTimeout(_sbRefresh,immediate?0:800); if(!window.__uplLoadTimer)window.__uplLoadTimer=setTimeout(function(){window.__uplLoadTimedOut=true;if(_allSites.length===0&&typeof applyFilters==='function')try{applyFilters()}catch(e){}},25000);
}
function _processSBSites(sbSites){
if(!sbSites.length && _allSites.length > 0) return;
/* Bilal 18 Dec: page khulte hi fresh DB prices (head script) snapshot/cache
   ki purani price par hamesha jeet-ti hain — purani price flash nahi hogi. */
try{
 var _fr=window.__uplFreshRows;
 if(_fr&&_fr.length&&sbSites.length){
  var _fm={};
  _fr.forEach(function(r){var d=String(r.url||'').toLowerCase().replace(/^https?:\/\//,'').replace(/\/$/,'');(_fm[d]=_fm[d]||[]).push(r);});
  sbSites=sbSites.map(function(x){
   var d=String(x.url||'').toLowerCase().replace(/^https?:\/\//,'').replace(/\/$/,'');
   var cands=_fm[d]; if(!cands||!cands.length)return x;
   var m=cands.filter(function(r){return String(r.publisher_id||'')===String(x.publisher_id||'');})[0]||(cands.length===1?cands[0]:null);
   if(!m)return x;
   var y=Object.assign({},x);
   ['price','write_publish_price','link_insertion_price','li_accepted','category','tat','tat_min','tat_max','status','updated_at'].forEach(function(k){if(m[k]!==undefined)y[k]=m[k];});
   return y;
  });
 }
}catch(e){}
var allEntries = [];
sbSites.forEach(function(s){
var entry = _siteEntry(s, s.publisher_id);
if(entry) allEntries.push(entry);
});
// Local-only sites merge nahi hoti — snapshot/database hi source hai.
// Remove exact duplicates (same domain + same publisher)
var seen = {};
var merged = [];
allEntries.forEach(function(e){
var key = (e.url||'').toLowerCase() + '|' + String(e.publisherEmail||e._uid||e.publisherUid||'').toLowerCase();
if(seen[key]===undefined){ seen[key]=merged.length; merged.push(e); }
else if((e.gP||0)>0 && ((merged[seen[key]].gP||0)===0 || e.gP<merged[seen[key]].gP)){ merged[seen[key]]=e; }
});
if(merged.length > 0 || _allSites.length === 0){
_allSites = merged;
_localCacheTime = 0;
_pubPerfCache = {};
// Sort: verified/team first, then by price lowest
_allSites.sort(function(a,b){
var aT=a.isTeamSite?1:0, bT=b.isTeamSite?1:0;
if(aT!==bT) return bT-aT;
var aV=a._vf?1:0, bV=b._vf?1:0;
if(aV!==bV) return bV-aV;
var aP=_isPremiumSite(a)?1:0, bP=_isPremiumSite(b)?1:0;
if(aP!==bP) return bP-aP;
return ((b.traffic||0)-(a.traffic||0))||((a.gP||0)-(b.gP||0));
});
applyFilters();
updateLiveSiteCount();
try{if(sbSites.length>25)localStorage.setItem('upl_buyer_first25_v2',JSON.stringify({ts:Date.now(),rows:sbSites.slice().sort(function(a,b){return (b.traffic||0)-(a.traffic||0);}).slice(0,25)}));}catch(e){}
}
}
function loadAllSites(){
// Immediate local load
var localMap = {};
_loadLocal().forEach(function(e){ if(e) localMap[e.url]=e; });
_allSites = Object.values(localMap);
_allSites.sort(function(a,b){ return (a.gP||0)-(b.gP||0); });
// Then refresh from Supabase in background
fetchSitesFromSupabase();
return _allSites;
}
// Also expose as processSiteToEntry for backward compat
function processSiteToEntry(s, uid){ return _siteEntry(s, uid); }
// Poll Supabase every 30s
if(!_sbTimer){ _sbTimer = setInterval(function(){fetchSitesFromSupabase(true);}, 300000); }
// Load IMMEDIATELY on script run — zero delay
fetchSitesFromSupabase();
// ── LIVE COUNTER: total sites across platform ──
function updateLiveSiteCount(){
var all = _allSites.length > 0 ? _allSites : _loadLocal();
var total = all.length;
// Update all site count elements across the page
var el = document.getElementById('cnt-all');
if(el) el.textContent = total;
// Update any "X sites" text on the page
document.querySelectorAll('[data-live-count]').forEach(function(el){
el.textContent = total.toLocaleString()+'+';
});
return total;
}
// ── AUTO-REFRESH every 5 minutes (not 30s - too aggressive) ──
setInterval(function(){
updateLiveSiteCount();
}, 300000);
// ═══════════════════════════════════
// BUILD CATEGORY SIDEBAR
// ═══════════════════════════════════
var _catSidebarSig = '';
var _UPL_ALL_CATEGORIES=['Tech','Business','News','Sports','Education','Finance','Marketing','Real Estate','Travel','Health','SaaS','Lifestyle','Food','Crypto','Law','General'];
function buildCatSidebar(all){
var totalEl = document.getElementById('cnt-all');
if(totalEl) totalEl.textContent = all.length;
var catMap = {};
_UPL_ALL_CATEGORIES.forEach(function(c){catMap[c]=0;});
all.forEach(function(s){
var cs=(s.cats&&s.cats.length)?s.cats:['General'];
cs.forEach(function(c){ catMap[c] = (catMap[c]||0) + 1; });
});
var cats = Object.keys(catMap).filter(function(c){return catMap[c]>0;}).sort(function(a,b){
 if(catMap[b]!==catMap[a])return catMap[b]-catMap[a];
 var ai=_UPL_ALL_CATEGORIES.indexOf(a), bi=_UPL_ALL_CATEGORIES.indexOf(b);
 return (ai<0?999:ai)-(bi<0?999:bi);
});
var sig=cats.map(function(c){return c+':'+catMap[c];}).join('|')+'#'+currentCat+'#'+(window.__uplSitesFullyLoaded?1:0);
if(sig===_catSidebarSig)return;
_catSidebarSig=sig;
var html = cats.map(function(c){
var esc = c.replace(/&/g,'&amp;').replace(/</g,'&lt;');
var count=catMap[c].toLocaleString();
return '<div class="sb-cat-item'+(currentCat===c?' active':'')+'" data-cat="'+esc.replace(/"/g,'&quot;')+'" onclick="filterByCategory(this.getAttribute(\'data-cat\'))">'
+'<span>'+esc+'</span><span class="sb-count">'+count+'</span></div>';
}).join('');
var listEl=document.getElementById('catList'); if(listEl)listEl.innerHTML = html;
// Also populate category filter dropdown with every category
var catSel = document.getElementById('fCategory');
if(catSel){
var curVal = catSel.value || currentCat;
catSel.innerHTML = '<option value="">Nothing selected</option>' + cats.map(function(c){ return '<option'+(c===curVal?' selected':'')+'>'+c.replace(/&/g,'&amp;').replace(/</g,'&lt;')+'</option>'; }).join('');
}
}
function filterByCategory(cat){
currentCat = cat;
var fcs=document.getElementById('fCategory'); if(fcs) fcs.value=cat;
if(cat && typeof setSiteFilter==='function' && _siteFilterMode==='verified') setSiteFilter('all');
// Update sidebar active states
document.getElementById('sb-all').classList.toggle('active', cat==='');
document.querySelectorAll('.sb-cat-item').forEach(function(el){
el.classList.toggle('active', cat!=='' && el.getAttribute('data-cat')===cat);
});
applyFilters();
}
// ═══════════════════════════════════
// PUBLISHER LIVE PERFORMANCE READER
// ═══════════════════════════════════
function getPubPerformance(siteUrl, isTeamSite){
// Default values
var defaults = { compRate:100, lifeRate:100, avgRating:5.0, reviewCount:0, removedLinks:0, rejectedOrders:0, pubName:'' };
// For Uplyncio Team sites — fixed stats
if(isTeamSite){
return { compRate:100, lifeRate:100, avgRating:5.0, reviewCount:103, removedLinks:0, rejectedOrders:0, pubName:'Uplyncio Team' };
}
try{
// Find which publisher owns this site
var ownerUid = null;
var keys = Object.keys(localStorage).filter(function(k){ return k.startsWith('uplyncio_data_'); });
for(var i=0;i<keys.length;i++){
var d = JSON.parse(localStorage.getItem(keys[i])||'{}');
if(d.sites && d.sites.some(function(s){ return s.url===siteUrl; })){
ownerUid = keys[i].replace('uplyncio_data_','');
break;
}
}
if(!ownerUid) return defaults;
// Get publisher orders
var allOrders = JSON.parse(localStorage.getItem('uplyncio_orders')||'[]');
// Also check if orders stored per-user
var userData = JSON.parse(localStorage.getItem('uplyncio_data_'+ownerUid)||'{}');
if(userData.orders && userData.orders.length > 0) allOrders = userData.orders;
if(!Array.isArray(allOrders) || allOrders.length===0) return defaults;
// Filter to orders for this site
var siteOrders = allOrders.filter(function(o){
return (o.siteUrl||'').toLowerCase().indexOf(siteUrl.toLowerCase())>=0;
});
// If no site-specific orders, use all publisher orders for performance calc
var ordersForCalc = siteOrders.length>0 ? siteOrders : allOrders;
var total = ordersForCalc.length;
var completed = ordersForCalc.filter(function(o){ return o.status==='completed'; }).length;
var rejected = ordersForCalc.filter(function(o){ return o.status==='rejected' && !o.isLinkPenalty; }).length;
var accepted = ordersForCalc.filter(function(o){ return o.status!=='acceptance' && !o.isLinkPenalty; }).length;
// Completion Rate
var compRate = accepted>0 ? Math.min(100, (completed/accepted)*100) : 100;
// Link Lifetime — count removed links
var removedLinks = ordersForCalc.filter(function(o){ return o.linkRemoved===true; }).length;
var lifeRate = completed>0 ? Math.max(0, 100-((removedLinks/completed)*100)) : 100;
// Avg Rating from reviews
var reviews = JSON.parse(localStorage.getItem('uplyncio_reviews_'+ownerUid)||'[]');
var avgRating = 5.0;
if(reviews.length>0){
var sum = reviews.reduce(function(a,r){ return a+(r.stars||5); },0);
avgRating = sum/reviews.length;
}
// Get publisher name from settings or users list
var pubName = '';
try{
// Check uplyncio_users for this uid
var users = JSON.parse(localStorage.getItem('uplyncio_users')||'[]');
var pubUser = users.find(function(u){ return u.uid===ownerUid; });
if(pubUser) pubName = pubUser.name||pubUser.email||'';
// Also check settings saved by this user
if(!pubName){
var settings = JSON.parse(localStorage.getItem('uplyncio_settings')||'{}');
pubName = settings['settName']||settings['settEmail']||'';
}
}catch(e){}
return {
compRate: Math.round(compRate*100)/100,
lifeRate: Math.round(lifeRate*100)/100,
avgRating: Math.round(avgRating*10)/10,
reviewCount: reviews.length,
removedLinks: removedLinks,
rejectedOrders: rejected,
pubName: pubName
};
}catch(e){
return defaults;
}
}
// ═══════════════════════════════════
// EXPAND & CART FUNCTIONS
// ═══════════════════════════════════
var _expandedIdx = null;
function toggleExpand(idx){
var el = document.getElementById('ex_'+idx);
var card = document.getElementById('card_'+idx);
var toggle = document.getElementById('toggle_'+idx);
if(!el) return;
if(_expandedIdx !== null && _expandedIdx !== idx){
// Close previously opened
var prevEl = document.getElementById('ex_'+_expandedIdx);
var prevCard = document.getElementById('card_'+_expandedIdx);
var prevToggle = document.getElementById('toggle_'+_expandedIdx);
if(prevEl){ prevEl.classList.remove('open'); }
if(prevCard){ prevCard.classList.remove('expanded'); }
if(prevToggle){ prevToggle.textContent='▼'; prevToggle.style.transform='translateY(-50%) rotate(0deg)'; }
}
var isOpen = el.classList.contains('open');
if(isOpen){
el.classList.remove('open');
card.classList.remove('expanded');
toggle.textContent='▼';
toggle.style.transform='translateY(-50%) rotate(0deg)';
_expandedIdx = null;
} else {
el.classList.add('open');
card.classList.add('expanded');
toggle.textContent='▲';
toggle.style.transform='translateY(-50%) rotate(0deg)';
toggle.style.background='#dbeafe';
toggle.style.color='#4f7cff';
_expandedIdx = idx;
// Smooth scroll into view
setTimeout(function(){
el.scrollIntoView({behavior:'smooth', block:'nearest'});
}, 50);
}
}
function toggleCart(idx, isLI){
if(!requireBuyerLogin()) return;
var site = filteredSites[idx];
if(!site) return;
var key = (isLI?'li_':'')+site.url;
var btn = document.getElementById('cart_btn_'+idx);
var stored = localStorage.getItem('cart_'+key);
if(stored === '1'){
localStorage.removeItem('cart_'+key);
var ci2=JSON.parse(localStorage.getItem('uplyncio_cart_items')||'[]');
ci2=ci2.filter(function(c){ return !(c.url===site.url && c.service===(isLI?'li':'article')); });
localStorage.setItem('uplyncio_cart_items',JSON.stringify(ci2));
updateCartNav();
if(btn){ btn.innerHTML='<span class="cart-icon"><svg class="cart-svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="9" cy="20" r="1.6" fill="currentColor" stroke="none"/><circle cx="17" cy="20" r="1.6" fill="currentColor" stroke="none"/><path d="M3 3h2l2.4 12.2a1.8 1.8 0 0 0 1.8 1.4h7.9a1.8 1.8 0 0 0 1.8-1.4L20.5 7H6"/></svg></span> Add to Cart'; btn.classList.remove('added'); }
showToast('Removed from cart');
updateCartNav();
} else {
localStorage.setItem('cart_'+key, '1');
var cartItems = JSON.parse(localStorage.getItem('uplyncio_cart_items')||'[]');
// No dedup needed - each site+service combo is unique
cartItems.push({url:site.url,da:site.da,dr:site.dr,traffic:site.traffic,cats:site.cats,price:isLI?site.liP:site.gP,service:isLI?'li':'article',linkType:site.linkType,addedAt:new Date().toISOString()});
localStorage.setItem('uplyncio_cart_items', JSON.stringify(cartItems));
updateCartNav();
if(btn){ btn.innerHTML='<span class="cart-icon"><svg class="cart-svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 6 9 17l-5-5"/></svg></span> Added to Cart'; btn.classList.add('added'); }
showToast('✅ '+site.url+' added to cart!');
if(cartItems.length>=5) showCartPopup();
}
}
// ─── Performance: debounced applyFilters ───
var _filterTimer = null;
var _pubPerfCache = {}; // cache getPubPerformance results
var _siteFilterMode = 'verified'; // default: show verified first
function setSiteFilter(mode){
_siteFilterMode = mode;
var btnV = document.getElementById('btnVerified');
var btnA = document.getElementById('btnAllSites');
if(mode==='verified'){
btnV.style.background='#0f172a';btnV.style.color='#fff';
btnA.style.background='#fff';btnA.style.color='#64748b';
} else {
btnA.style.background='#0f172a';btnA.style.color='#fff';
btnV.style.background='#fff';btnV.style.color='#64748b';
}
applyFilters();
}
function applyFiltersDebounced(){
clearTimeout(_filterTimer);
_filterTimer = setTimeout(applyFilters, 30);
}
// ═══════════════════════════════════
// FILTERS + RENDER
// ═══════════════════════════════════
function applyFilters(){
var search = (document.getElementById('globalSearch').value||'').toLowerCase().trim();

// SERVER-SIDE SEARCH: if user searched, fetch from API directly (instant!)
if(search && search.length >= 2 && _allSites.length < 1000){
var searchEl = document.getElementById('sitesList');
if(searchEl) searchEl.innerHTML = '<div style="text-align:center;padding:40px;color:#4f7cff;font-size:14px">🔍 Searching...</div>';
// Track search activity
var buyerUid = localStorage.getItem('uplyncio_currentUid')||'';
if(buyerUid) fetch('/api/orders?resource=track&buyer_id='+encodeURIComponent(buyerUid)+'&query='+encodeURIComponent(search)).catch(function(){});
_sbSitesFetch('url=ilike.*'+encodeURIComponent(search)+'*&limit=100')

.then(function(res){
if(!res.success || !Array.isArray(res.sites) || !res.sites.length){
if(searchEl) searchEl.innerHTML = '<div style="text-align:center;padding:60px 20px"><div style="font-size:40px;margin-bottom:12px">🔍</div><div style="font-size:16px;font-weight:700;color:#1a202c">“'+search.replace(/</g,'&lt;')+'” is not available yet</div><div style="font-size:13px;color:#94a3b8;margin-top:6px">No publisher has listed this site on Uplyncio yet.</div><div style="margin-top:16px;display:flex;gap:8px;justify-content:center;flex-wrap:wrap"><button onclick="document.getElementById(\'globalSearch\').value=\'\';document.getElementById(\'searchClearBtn\').style.display=\'none\';applyFilters();" style="padding:8px 18px;background:#4f7cff;color:#fff;border:none;border-radius:8px;font-size:12.5px;font-weight:700;cursor:pointer;font-family:inherit">Browse all sites</button><a href="mailto:info@uplyncio.com?subject='+encodeURIComponent('Site request: '+search)+'" style="padding:8px 18px;background:#f1f5f9;color:#475569;border-radius:8px;font-size:12.5px;font-weight:700;text-decoration:none">Request this site</a></div></div>';
var info = document.getElementById('resInfo');
if(info) info.innerHTML = 'Results: <strong>0 sites</strong>';
return;
}
// Process API results
var searchResults = [];
res.sites.forEach(function(s){
var entry = _siteEntry(s, s.publisher_id);
if(entry) searchResults.push(entry);
});
if(_premiumOnly) searchResults=searchResults.filter(function(s){ return _isPremiumSite(s); });
// Sort: verified first, then premium, then lowest price
searchResults.sort(function(a,b){
var aT=a.isTeamSite?1:0, bT=b.isTeamSite?1:0;
if(aT!==bT) return bT-aT;
var aP=_isPremiumSite(a)?1:0, bP=_isPremiumSite(b)?1:0;
if(aP!==bP) return bP-aP;
return (a.gP||0)-(b.gP||0);
});
filteredSites = searchResults;
currentPage = 1;
renderSites();
var info = document.getElementById('resInfo');
if(info) info.innerHTML = 'Results: <strong>'+searchResults.length+' sites</strong>';
}).catch(function(e){
if(searchEl) searchEl.innerHTML = '<div style="color:red;padding:20px">Search error: '+e.message+'</div>';
});
return;
}

// LOCAL FILTER: no search text, filter loaded sites locally
var all = _allSites.length > 0 ? _allSites : _loadLocal();
buildCatSidebar(all);
var search = (document.getElementById('globalSearch').value||'').toLowerCase().trim();
var pMin = parseFloat(document.getElementById('fPriceMin').value)||0;
var pMax = parseFloat(document.getElementById('fPriceMax').value)||999999;
var daMin = parseInt(document.getElementById('fDAMin').value)||0;
var daMax = parseInt(document.getElementById('fDAMax').value)||999;
var drMin = parseInt(document.getElementById('fDRMin').value)||0;
var drMax = parseInt(document.getElementById('fDRMax').value)||999;
var tMin = parseInt((document.getElementById('fTrMin')||document.getElementById('fTrafficMin')||{}).value)||0;
var tMax = parseInt((document.getElementById('fTrMax')||document.getElementById('fTrafficMax')||{}).value)||999999999;
var lt = document.getElementById('fLinkType').value;
var country = document.getElementById('fCountry').value;
var lang = document.getElementById('fLang').value;
var comp = parseInt(document.getElementById('fCompletion').value)||0;
var tat = parseInt(document.getElementById('fTAT').value)||999;
var tab = currentTab;
var sort = document.getElementById('sortBy').value;
// Show/hide search clear button
var scBtn = document.getElementById('searchClearBtn');
if(scBtn) scBtn.style.display = search ? 'block' : 'none';
// Count tabs (including search filter)
var artCnt=0, liCnt=0;
all.forEach(function(s){
var hay = (s.url+' '+(s.cats||[]).join(' ')+' '+(s.publisherName||'')+' '+(s.req||'')).toLowerCase();
if(!search || hay.indexOf(search)>=0){ artCnt++; if(s.liOk && s.liP && s.liP > 0) liCnt++; }
});
document.getElementById('tcnt-article').textContent = artCnt;
document.getElementById('tcnt-link').textContent = liCnt;
document.getElementById('tcnt-press').textContent = 0;
// Build domain→publisher count map for "X publishers listed this site"
var domainPubCount = {};
all.forEach(function(s){
domainPubCount[s.url] = (domainPubCount[s.url]||0) + 1;
});
window._domainPubCount = domainPubCount;
// Pre-compute verified status on ALL sites before filtering
var _vfCache = {};
all.forEach(function(s){
var key = (s.publisherUid || s._uid || '') + '|' + (s.isTeamSite?1:0);
if(_vfCache[key] !== undefined) { s._vf = _vfCache[key]; return; }
var v = _isVerifiedPublisherSite(s);
_vfCache[key] = v; s._vf = v;
});
filteredSites = all.filter(function(s){
if(tab==='link' && (!s.liOk || !s.liP || s.liP <= 0)) return false;
if(tab==='press') return false;
// Verified Sites toggle filter
if(_siteFilterMode==='verified' && !s._vf && !s.isTeamSite) return false;
if(_premiumOnly && !_isPremiumSite(s)) return false;
var price = tab==='link' ? s.liP : s.gP;
// Category filter (from sidebar or dropdown)
var fCatVal = (document.getElementById('fCategory')||{}).value||'';
var activeCat = currentCat || fCatVal;
if(activeCat && (s.cats||[]).indexOf(activeCat)<0) return false;
// Search: domain, category, publisher name, requirements
if(search){
var haystack = (s.url+' '+(s.cats||[]).join(' ')+' '+(s.publisherName||'')+' '+(s.req||'')).toLowerCase();
if(haystack.indexOf(search)<0) return false;
}
if(price<pMin || price>pMax) return false;
if(s.da<daMin || s.da>daMax) return false;
if(s.dr<drMin || s.dr>drMax) return false;
if(s.traffic<tMin || s.traffic>tMax) return false;
if(lt && s.linkType!==lt) return false;
if(country && s.country!==country) return false;
if(lang && s.lang!==lang) return false;
if(comp && (s.comp||0)<comp) return false;
if(tat<999 && (s.tat||999)>tat) return false;
return true;
});
// Sort — verified first (by traffic), then unverified (by traffic). Search: lowest price.
var isSearching = search && search.length > 0;

filteredSites.sort(function(a,b){
var aV = a._vf ? 1 : 0;
var bV = b._vf ? 1 : 0;

if(sort==='price-asc'){
if(aV !== bV) return bV - aV;
return (a.gP||0) - (b.gP||0);
}
if(sort==='price-desc'){
if(aV !== bV) return bV - aV;
return (b.gP||0) - (a.gP||0);
}
if(sort==='da-desc'){
if(aV !== bV) return bV - aV;
return b.da - a.da;
}
if(sort==='dr-desc'){
if(aV !== bV) return bV - aV;
return b.dr - a.dr;
}
if(sort==='traffic-desc'){
if(aV !== bV) return bV - aV;
return (b.traffic||0) - (a.traffic||0);
}
if(sort==='completion'){
if(aV !== bV) return bV - aV;
return b.comp - a.comp;
}
if(sort==='traffic-asc'){ if(aV!==bV) return bV-aV; return (a.traffic||0)-(b.traffic||0); }
if(sort==='keywords-desc'){ if(aV!==bV) return bV-aV; return (b.keywords||0)-(a.keywords||0); }
if(sort==='newest'){ if(aV!==bV) return bV-aV; return String(b.updatedAt||'').localeCompare(String(a.updatedAt||'')); }
// Default: verified first, then premium, then highest traffic
if(aV !== bV) return bV - aV;
var aP=_isPremiumSite(a)?1:0, bP=_isPremiumSite(b)?1:0;
if(aP !== bP) return bP - aP;
if(isSearching){
return (a.gP||0) - (b.gP||0);
}
if((b.traffic||0) !== (a.traffic||0)) return (b.traffic||0) - (a.traffic||0);
return b.da - a.da;
});
currentPage=1;
renderSites();
}
function fmtN(n){
if(!n) return 'N/A';
if(n>=1000000) return (n/1000000).toFixed(1)+'M';
if(n>=1000) return Math.round(n/1000)+'K';
return n.toString();
}
function fmtExact(n){var v=parseFloat(n);if(isNaN(v))return '\u2014';return v.toLocaleString('en-US',{maximumFractionDigits:2});}
function tatText(s){return (s&&s.tatLabel)?s.tatLabel:((s&&s.tat)?(s.tat+' days'):'\u2014');}

/* Real country flags (flagcdn images) — emoji flags render as letter codes on Windows */
function uplFlagHtml(country,w){
  var map={'united states':'us','usa':'us','us':'us','united states of america':'us','america':'us','india':'in','in':'in','united kingdom':'gb','uk':'gb','gb':'gb','great britain':'gb','england':'gb','scotland':'gb','wales':'gb','germany':'de','de':'de','brazil':'br','france':'fr','romania':'ro','denmark':'dk','indonesia':'id','canada':'ca','bangladesh':'bd','netherlands':'nl','holland':'nl','spain':'es','italy':'it','pakistan':'pk','australia':'au','czech republic':'cz','czechia':'cz','nigeria':'ng','philippines':'ph','argentina':'ar','burkina faso':'bf','mexico':'mx','chile':'cl','vietnam':'vn','viet nam':'vn','kenya':'ke','turkey':'tr','turkiye':'tr','south africa':'za','sweden':'se','japan':'jp','russian federation':'ru','russia':'ru','thailand':'th','mali':'ml','switzerland':'ch','saudi arabia':'sa','singapore':'sg','poland':'pl','united arab emirates':'ae','uae':'ae','malaysia':'my','egypt':'eg','austria':'at','chad':'td','belgium':'be','bulgaria':'bg','slovakia':'sk','ukraine':'ua','algeria':'dz','cote divoire':'ci','ivory coast':'ci','ethiopia':'et','colombia':'co','finland':'fi','norway':'no','ghana':'gh','venezuela':'ve','south korea':'kr','korea':'kr','tanzania':'tz','zimbabwe':'zw','hong kong':'hk','kazakhstan':'kz','papua new guinea':'pg','peru':'pe','israel':'il','slovenia':'si','hungary':'hu','lithuania':'lt','ecuador':'ec','taiwan':'tw','ireland':'ie','croatia':'hr','uganda':'ug','somalia':'so','jamaica':'jm','libyan arab jamahiriya':'ly','libya':'ly','rwanda':'rw','lao peoples democratic republic':'la','laos':'la','serbia':'rs','moldova':'md','new zealand':'nz','portugal':'pt','greece':'gr','china':'cn','nepal':'np','sri lanka':'lk','morocco':'ma','tunisia':'tn','qatar':'qa','kuwait':'kw','oman':'om','bahrain':'bh','jordan':'jo','lebanon':'lb','iraq':'iq','iran':'ir','afghanistan':'af','myanmar':'mm','cambodia':'kh','nepal':'np','bhutan':'bt','maldives':'mv','iceland':'is','estonia':'ee','latvia':'lv','luxembourg':'lu','malta':'mt','cyprus':'cy','georgia':'ge','armenia':'am','azerbaijan':'az','belarus':'by','bosnia and herzegovina':'ba','north macedonia':'mk','macedonia':'mk','albania':'al','montenegro':'me','kosovo':'xk','slovak republic':'sk','costa rica':'cr','panama':'pa','guatemala':'gt','dominican republic':'do','puerto rico':'pr','uruguay':'uy','paraguay':'py','bolivia':'bo','cuba':'cu','trinidad and tobago':'tt','cameroon':'cm','senegal':'sn','angola':'ao','mozambique':'mz','zambia':'zm','botswana':'bw','namibia':'na','mauritius':'mu','madagascar':'mg','sudan':'sd','yemen':'ye','syria':'sy','palestine':'ps','mongolia':'mn','uzbekistan':'uz','kyrgyzstan':'kg','tajikistan':'tj','turkmenistan':'tm','brunei':'bn','fiji':'fj'};
  var raw=String(country||'').trim();
  var key=raw.toLowerCase().replace(/[.'’]/g,'').replace(/\s+/g,' ');
  var code=map[key];
  if(!code||key==='global'||key==='worldwide'||key==='—'||key==='-') return '<span title="'+raw.replace(/"/g,'&quot;')+'" aria-label="'+raw.replace(/"/g,'&quot;')+'" style="font-size:18px;line-height:1">🌐</span>';
  var width=w||36, height=Math.round(width*2/3);
  var name=raw.replace(/"/g,'&quot;');
  return '<img src="https://cdn.jsdelivr.net/gh/lipis/flag-icons@7.2.3/flags/4x3/'+code+'.svg" data-fb="https://flagcdn.com/w80/'+code+'.png" onerror="if(this.dataset.fb){this.src=this.dataset.fb;this.dataset.fb=\'\'}else{this.style.display=\'none\'}" width="'+width+'" height="'+height+'" alt="" aria-label="'+name+'" title="'+name+'" loading="lazy" decoding="async" style="display:inline-block;width:'+width+'px;height:'+height+'px;object-fit:cover;border-radius:4px;border:1px solid rgba(15,23,42,.14);box-shadow:0 1px 3px rgba(15,23,42,.16);vertical-align:middle;flex-shrink:0">';
}
function ringHtml(pct){
var r=11, c=2*Math.PI*r, off=c-(pct/100)*c;
var col=pct>=90?'#16a34a':pct>=70?'#d97706':'#dc2626';
return '<div class="c-ring"><svg width="28" height="28" viewBox="0 0 28 28"><circle cx="14" cy="14" r="'+r+'" fill="none" stroke="#f1f5f9" stroke-width="2.5"/><circle cx="14" cy="14" r="'+r+'" fill="none" stroke="'+col+'" stroke-width="2.5" stroke-linecap="round" stroke-dasharray="'+c+'" stroke-dashoffset="'+off+'"/></svg><div class="c-ring-lbl" style="color:'+col+'">'+pct+'%</div></div>';
}
function renderCard(s, idx){
var ltB = !s.linkType?'':(s.linkType==='Dofollow'?'<span class="badge b-df">● Dofollow</span>':
s.linkType==='Sponsored'?'<span class="badge b-sp">● Sponsored</span>':
s.linkType==='Nofollow'?'<span class="badge b-nf">● Nofollow</span>':
'<span class="badge b-nf">● '+escapeHtml(s.linkType)+'</span>');
var isTeam = _isOfficialSite(s);
// Check publisher verified status (10+ completed orders)
var isVerified = _isVerifiedPublisherSite(s); // crown: team, $20 verified, or 10+ completed orders only
// Top badge — only show Verified crown if actually verified (10+ orders or team)
var pubB = (isTeam || isVerified)
? '<span class="badge" style="background:#fef9c3;color:#92400e;border:1px solid #fbbf24;font-size:10px;font-weight:700;padding:2px 9px;border-radius:20px">👑 Verified</span>'
: '<span class="badge" style="background:#f0fdf4;color:#15803d;border:1px solid #86efac;font-size:10px;font-weight:700;padding:2px 9px;border-radius:20px">Unverified</span>';
var verifiedB = ''; // handled inside pubB now
var isPremium = _isPremiumSite(s);
var premiumB = isPremium ? '<span class="badge" title="Premium site: DA 50+, DR 50+, 20,000+ monthly traffic and 50+ ranked keywords" style="background:linear-gradient(135deg,#f59e0b,#d97706);color:#fff;border:1px solid #d97706;font-size:10px;font-weight:800;padding:2px 9px;border-radius:20px;box-shadow:0 2px 8px rgba(245,158,11,.35)">⭐ Premium</span>' : '';
var catB = (s.cats||[]).map(function(c){ return '<span class="badge b-cat">'+escapeHtml(c)+'</span>'; }).join('');
// Multi-publisher badge
var pubCount = (window._domainPubCount && window._domainPubCount[s.url]) || 1;
var multiPubB = pubCount > 1 ? '<span style="background:#f0fdf4;color:#16a34a;border:1px solid #bbf7d0;border-radius:5px;padding:2px 8px;font-size:10px;font-weight:700">👥 '+pubCount+' publishers</span>' : '';
var cFlag=uplFlagHtml(s.country,38);
// Live publisher performance
var _p = _pubPerfCache[s.url];
if(!_p){ _p = getPubPerformance(s.url, isTeam); _pubPerfCache[s.url] = _p; }
var _lCol=_p.lifeRate>=90?'#16a34a':_p.lifeRate>=70?'#d97706':'#dc2626';
var _cCol=_p.compRate>=90?'#16a34a':_p.compRate>=70?'#d97706':'#dc2626';
var _st=''; for(var _si=0;_si<5;_si++){ if(_si<Math.floor(_p.avgRating)) _st+='<span style="color:#f59e0b;font-size:10px">★</span>'; else if(_si===Math.floor(_p.avgRating)&&(_p.avgRating%1)>=0.5) _st+='<span style="color:#fcd34d;font-size:10px">★</span>'; else _st+='<span style="color:#e2e8f0;font-size:10px">★</span>'; }
var _pName = (function(){
var initLetter = (_p.pubName||s.pub||'P').charAt(0).toUpperCase();
var name = _p.pubName || (isTeam ? 'Uplyncio Team' : (s.pub||'Publisher'));
var avatarBg = isTeam ? 'linear-gradient(135deg,#4f7cff,#00d4aa)' : isVerified ? 'linear-gradient(135deg,#f59e0b,#d97706)' : 'linear-gradient(135deg,#94a3b8,#64748b)';
var avatarEl = '<span style="position:relative;width:20px;height:20px;display:inline-flex;align-items:flex-end;justify-content:center">'
+'<span style="width:20px;height:20px;border-radius:50%;background:'+avatarBg+';display:inline-flex;align-items:center;justify-content:center;font-size:8px;font-weight:900;color:#fff;font-family:Manrope,sans-serif">'+initLetter+'</span>'
+(isVerified||isTeam ? '<span class="upl-crown" style="position:absolute;top:-9px;font-size:11px;line-height:1;animation:crownFloat 2s ease-in-out infinite,crownGlow 2s ease-in-out infinite;display:inline-block;transform-origin:center bottom">👑</span>' : '')
+'</span>';
var nameEl = isTeam
? '<span style="font-size:11px;font-weight:700;color:#374151">Uplyncio Team</span>'
: isVerified
? '<span style="font-size:11px;font-weight:700;color:#92400e">'+name+'</span>'
: '<span style="font-size:11px;font-weight:600;color:#374151">'+name+'</span>';
return '<span style="display:inline-flex;align-items:center;gap:5px">'+avatarEl+nameEl+'</span>';
})();
var stats='<div class="card-stats">'
+'<div class="st" title="Domain Authority measured by Moz"><div class="st-v blue">'+fmtExact(s.da)+'</div><div class="st-l">Domain Authority<span class="st-sub">Moz DA</span></div></div>'
+'<div class="st" title="Domain Rating measured by Ahrefs"><div class="st-v teal">'+fmtExact(s.dr)+'</div><div class="st-l">Domain Rating<span class="st-sub">Ahrefs DR</span></div></div>'
+'<div class="st" title="Estimated monthly organic traffic from Ahrefs"><div class="st-v"><span class="a-dot">a</span>'+fmtExact(s.traffic)+'</div><div class="st-l">Monthly Traffic<span class="st-sub">Ahrefs estimate</span></div></div>'
+'<div class="st" title="Ranked organic keywords (Ahrefs)"><div class="st-v">'+(s.keywords>0?fmtExact(s.keywords):'\u2014')+'</div><div class="st-l">Ranked Keywords<span class="st-sub">Organic keywords</span></div></div>'
+'<div class="st" title="Turnaround time for delivery"><div class="st-v amber">'+tatText(s)+'</div><div class="st-l">Turnaround Time<span class="st-sub">TAT</span></div></div>'
+'<div class="st" title="'+(s.country?escapeHtml(s.country)+' — top traffic country':'Top traffic country')+'"><div class="st-v">'+(s.country?cFlag:'\u2014')+'</div><div class="st-l">Top Traffic Country</div></div>'
+'</div>'
+'<div style="display:flex;gap:14px;flex-wrap:wrap;padding:6px 16px;background:#fff;border-top:1px solid #f8faff;font-size:11px;color:#64748b">'
+(s.keywords>0?'<span>🔑 Ranked Keywords: <strong style="color:#1a202c">'+fmtExact(s.keywords)+'</strong></span>':'')
+(s.linkType?'<span>🔗 <strong style="color:#1a202c">'+escapeHtml(s.linkType)+'</strong></span>':'')
+(s.lang?'<span>🌐 Language: <strong style="color:#1a202c">'+escapeHtml(s.lang)+'</strong></span>':'')
+(currentTab==='link'?'<span>🔢 LI Links Allowed: <strong style="color:#1a202c">1</strong></span>':((s.maxL!==''&&s.maxL!==null&&s.maxL!==undefined)?'<span>🔢 Links Allowed: <strong style="color:#1a202c">'+escapeHtml(String(s.maxL))+'</strong></span>':'')+(s.liOk&&s.liP>0?'<span>🔗 LI Links Allowed: <strong style="color:#1a202c">1</strong></span>':''))
+(function(){ if(!s.updatedAt) return ''; var d=new Date(s.updatedAt); if(isNaN(d)) return ''; var days=Math.floor((Date.now()-d.getTime())/86400000); if(days>60) return ''; var lbl=days<=0?'Today':days===1?'Yesterday':days+' days ago'; return '<span>🕒 Updated: <strong style="color:#1a202c">'+d.toLocaleDateString('en-GB',{day:'numeric',month:'short',year:'numeric'})+' ('+lbl+')</strong></span>'; })()
+(s.sampleUrl?'<span>📄 <a href="'+escapeHtml(s.sampleUrl.indexOf('http')===0?s.sampleUrl:'https://'+s.sampleUrl)+'" target="_blank" rel="noopener" onclick="event.stopPropagation()" style="color:#4f7cff;font-weight:700;text-decoration:none">Sample Post ↗</a></span>':'')
+'</div>'
+'<div style="display:flex;align-items:center;gap:10px;padding:7px 16px;background:#fafbff;border-top:1px solid #f1f5f9;flex-wrap:wrap">'
+_pName
+'<span style="width:1px;height:13px;background:#e2e8f0;display:inline-block"></span>'
+'<span style="display:inline-flex;align-items:center;gap:2px">'+_st+'<span style="font-size:11px;font-weight:700;color:#374151;margin-left:2px">'+_p.avgRating.toFixed(1)+'</span><span style="font-size:10px;color:#94a3b8;margin-left:1px">'+(_p.reviewCount>0?'('+_p.reviewCount+')':'(new)')+'</span></span>'
+'<span style="width:1px;height:13px;background:#e2e8f0;display:inline-block"></span>'
+'<span style="display:inline-flex;align-items:center;gap:3px"><svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="'+_lCol+'" stroke-width="2.5"><path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71"/><path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71"/></svg><span style="font-size:11px;font-weight:700;color:'+_lCol+'">'+_p.lifeRate.toFixed(0)+'% Link Life</span>'+(_p.removedLinks>0?'<span style="font-size:9px;color:#dc2626;background:#fef2f2;border-radius:4px;padding:1px 5px">'+_p.removedLinks+' removed</span>':'<span style="font-size:9px;color:#16a34a;background:#f0fdf4;border-radius:4px;padding:1px 5px">All active</span>')+'</span>'
+'</div>';
if(currentTab==='article'){
var priceCols = '<div class="price-cols">'
+'<div class="pc"><div class="pc-lbl">Content Placement</div><div class="pc-val">$'+s.gP+'</div><div class="pc-sub">You write the article</div></div>'
+(s.wP?'<div class="pc-sep"></div><div class="pc"><div class="pc-lbl">Write & Publish</div><div class="pc-val">$'+s.wP+'</div><div class="pc-sub">Publisher writes</div></div>':'')
+(s.extraWordPrice?'<div class="pc-sep"></div><div class="pc"><div class="pc-lbl">Extra 500 Words</div><div class="pc-val">$'+s.extraWordPrice+'</div><div class="pc-sub">Per 500 extra words</div></div>':'')
+(s.specialTopicPrice?'<div class="pc-sep"></div><div class="pc"><div class="pc-lbl">Special Topic</div><div class="pc-val">+$'+s.specialTopicPrice+'</div><div class="pc-sub">Additional charge</div></div>':'')
+'</div><div style="font-size:10.5px;color:#94a3b8;padding:2px 16px 0">Price per post · 6% buyer fee applies when adding funds</div>';
var inCartBtn = localStorage.getItem('cart_'+s.url)==='1';
var actions = '<div class="card-actions">'
+'<button class="btn-wish" onclick="event.stopPropagation();toggleSave('+idx+',this)" title="Save" id="wish_'+idx+'">'+( localStorage.getItem('saved_'+s.url)==='1'?'❤️':'♡' )+'</button>'
+(s.liOk&&s.liP>0?'<button class="btn-li" onclick="event.stopPropagation();openModal('+idx+',\'li\')">LI $'+s.liP+'</button>':'')
+'<button class="add-cart-btn'+(inCartBtn?' added':'')+'" id="cart_btn_'+idx+'" onclick="event.stopPropagation();toggleCart('+idx+')">'
+'<span class="cart-icon">'+(inCartBtn?'<svg class="cart-svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 6 9 17l-5-5"/></svg>':'<svg class="cart-svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="9" cy="20" r="1.6" fill="currentColor" stroke="none"/><circle cx="17" cy="20" r="1.6" fill="currentColor" stroke="none"/><path d="M3 3h2l2.4 12.2a1.8 1.8 0 0 0 1.8 1.4h7.9a1.8 1.8 0 0 0 1.8-1.4L20.5 7H6"/></svg>')+'</span>'+(inCartBtn?' Added':' Add to Cart')
+'</button>'
+'<button class="btn-buy" onclick="event.stopPropagation();openModal('+idx+',\'article\')">Buy Post</button>'
+'</div>';
var expandId='ex_'+idx;
var inCart=localStorage.getItem('cart_'+s.url)==='1';
var spamScore=s.spam||0;
var spamCol=spamScore<=3?'#16a34a':spamScore<=6?'#d97706':'#dc2626';
var spamLabel=spamScore<=3?'Low':spamScore<=6?'Medium':'High';
var expandHtml='<div class="card-expand" id="'+expandId+'" onclick="event.stopPropagation()">'
+'<div class="expand-grid">'
+'<div class="eg-col">'
+'<div class="eg-title">📋 Publisher Requirements</div>'
+(s.req&&s.req.trim()?'<div class="eg-item"><div class="eg-dot" style="background:#4f7cff"></div><span>'+escapeHtml(s.req.trim())+'</span></div>':'<div class="eg-item"><div class="eg-dot green"></div>No special requirements</div>')
+(s.minWords?'<div class="eg-item"><div class="eg-dot amber"></div>Minimum <strong>'+fmtExact(s.minWords)+'</strong> words</div>':'')
+'</div>'
+'<div class="eg-col">'
+'<div class="eg-title">✍️ Content Guidelines</div>'
+(s.linkType?'<div class="eg-item"><div class="eg-dot green"></div>Link Type: <strong>'+escapeHtml(s.linkType)+'</strong></div>':'')
+((s.maxL!==''&&s.maxL!==null&&s.maxL!==undefined)?'<div class="eg-item"><div class="eg-dot green"></div>Links Allowed: <strong>'+escapeHtml(String(s.maxL))+'</strong></div>':'')
+(s.lang?'<div class="eg-item"><div class="eg-dot green"></div>Language: <strong>'+escapeHtml(s.lang)+'</strong></div>':'')
+(s.liOk&&s.liP?'<div class="eg-item"><div class="eg-dot blue" style="background:#4f7cff"></div>Link insertion also accepted ($'+s.liP+' for 1 link; 2 links +50%)</div>':'')
+(s.liReq?'<div class="eg-item"><div class="eg-dot amber"></div>LI Note: '+escapeHtml(s.liReq)+'</div>':'')
+'</div>'
+'<div class="eg-col">'
+'<div class="eg-title">🌐 Site Details</div>'
+(s.cats&&s.cats.length?'<div class="eg-item"><div class="eg-dot green"></div>Category: <strong>'+escapeHtml(s.cats.join(', '))+'</strong></div>':'')
+(s.country?'<div class="eg-item"><div class="eg-dot green"></div>Country: '+uplFlagHtml(s.country,22)+'</div>':'')
+(s.domainAge?'<div class="eg-item"><div class="eg-dot green"></div>Domain Age: <strong>'+escapeHtml(String(s.domainAge))+'</strong></div>':'')
+(s.keywords>0?'<div class="eg-item"><div class="eg-dot green"></div>Ranked Keywords: <strong>'+fmtExact(s.keywords)+'</strong></div>':'')
+(s.sampleUrl?'<div class="eg-item"><div class="eg-dot green"></div>Sample Post: <a href="'+escapeHtml(s.sampleUrl.indexOf('http')===0?s.sampleUrl:'https://'+s.sampleUrl)+'" target="_blank" rel="noopener" style="color:#4f7cff;font-weight:700;text-decoration:none">View sample ↗</a></div>':'')
+'<div class="eg-item"><div class="eg-dot green"></div>TAT: <strong>'+tatText(s)+'</strong></div>'
+'</div>'
+'</div>'
+'</div>';
return '<div class="site-card'+(isPremium?' premium-card':'')+'" id="card_'+idx+'" onclick="toggleExpand('+idx+')" style="cursor:pointer">'
+'<div class="card-top-wrap">'
+'<div class="card-top"><a class="site-url" href="https://'+s.url+'" target="_blank" onclick="event.stopPropagation()">'+s.url+'</a>'+premiumB+pubB+ltB+catB+multiPubB+'</div>'
+'<button class="expand-toggle" onclick="event.stopPropagation();toggleExpand('+idx+')" id="toggle_'+idx+'">▼</button>'
+'</div>'
+stats
+'<div class="card-bottom" onclick="event.stopPropagation()">'+priceCols+actions+'</div>'
+expandHtml
+'</div>';
} else {
var priceCols2 = '<div class="price-cols">'
+'<div class="pc"><div class="pc-lbl">Link Insertion</div><div class="pc-val">'+(s.liOk && s.liP > 0 ? '$'+s.liP : 'Not available')+'</div><div class="pc-sub">'+(s.liOk && s.liP > 0 ? '1 link in existing post · 2 links +50%' : 'This publisher does not offer LI')+'</div></div>'
+(s.liReq?'<div class="pc-sep"></div><div class="pc"><div class="pc-lbl">Requirements</div><div class="pc-val" style="font-size:12px;font-weight:600;color:#64748b;line-height:1.4">'+escapeHtml(s.liReq)+'</div></div>':'')
+'</div>';
var inCartBtn2 = localStorage.getItem('cart_li_'+s.url)==='1';
var actions2 = '<div class="card-actions">'
+'<button class="btn-wish" onclick="event.stopPropagation();toggleSave('+idx+',this)" title="Save" id="wish_'+idx+'">'+( localStorage.getItem('saved_'+s.url)==='1'?'❤️':'♡' )+'</button>'
+'<button class="add-cart-btn'+(inCartBtn2?' added':'')+'" id="cart_btn_'+idx+'" onclick="event.stopPropagation();toggleCart('+idx+',true)">'
+'<span class="cart-icon">'+(inCartBtn2?'<svg class="cart-svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 6 9 17l-5-5"/></svg>':'<svg class="cart-svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="9" cy="20" r="1.6" fill="currentColor" stroke="none"/><circle cx="17" cy="20" r="1.6" fill="currentColor" stroke="none"/><path d="M3 3h2l2.4 12.2a1.8 1.8 0 0 0 1.8 1.4h7.9a1.8 1.8 0 0 0 1.8-1.4L20.5 7H6"/></svg>')+'</span>'+(inCartBtn2?' Added':' Add to Cart')
+'</button>'
+'<button class="btn-buy" onclick="event.stopPropagation();openModal('+idx+',\'li\')">Buy Insertion</button>'
+'</div>';
var expandId2='ex_'+idx;
var inCart2=localStorage.getItem('cart_li_'+s.url)==='1';
var spamScore2=s.spam||0;
var spamCol2=spamScore2<=3?'#16a34a':spamScore2<=6?'#d97706':'#dc2626';
var spamLabel2=spamScore2<=3?'Low':spamScore2<=6?'Medium':'High';
var liReqList=(s.liReq||s.req)?'<div class="eg-item"><div class="eg-dot amber"></div><span>'+escapeHtml(String(s.liReq||s.req).trim())+'</span></div>':'<div class="eg-item"><div class="eg-dot green"></div>No special requirements</div>';
var expandHtml2='<div class="card-expand" id="'+expandId2+'" onclick="event.stopPropagation()">'
+'<div class="expand-grid">'
+'<div class="eg-col"><div class="eg-title">📋 LI Requirements</div>'+liReqList+'</div>'
+'<div class="eg-col"><div class="eg-title">🔗 Link Details</div>'
+(s.linkType?'<div class="eg-item"><div class="eg-dot green"></div>Type: <strong>'+escapeHtml(s.linkType)+'</strong></div>':'')
+'<div class="eg-item"><div class="eg-dot green"></div>LI Links Allowed: <strong>1</strong> (2 links = price +50%)</div>'
+(s.lang?'<div class="eg-item"><div class="eg-dot green"></div>Language: <strong>'+escapeHtml(s.lang)+'</strong></div>':'')
+'<div class="eg-item"><div class="eg-dot amber"></div>TAT: <strong>'+tatText(s)+'</strong></div>'
+'</div>'
+'<div class="eg-col"><div class="eg-title">🌐 Site Details</div>'
+(s.cats&&s.cats.length?'<div class="eg-item"><div class="eg-dot green"></div>Category: <strong>'+escapeHtml(s.cats.join(', '))+'</strong></div>':'')
+(s.country?'<div class="eg-item"><div class="eg-dot green"></div>Country: '+uplFlagHtml(s.country,22)+'</div>':'')
+(s.domainAge?'<div class="eg-item"><div class="eg-dot green"></div>Domain Age: <strong>'+escapeHtml(String(s.domainAge))+'</strong></div>':'')
+(s.keywords>0?'<div class="eg-item"><div class="eg-dot green"></div>Ranked Keywords: <strong>'+fmtExact(s.keywords)+'</strong></div>':'')
+(s.sampleUrl?'<div class="eg-item"><div class="eg-dot green"></div>Sample Post: <a href="'+escapeHtml(s.sampleUrl.indexOf('http')===0?s.sampleUrl:'https://'+s.sampleUrl)+'" target="_blank" rel="noopener" style="color:#4f7cff;font-weight:700;text-decoration:none">View sample ↗</a></div>':'')
+'</div>'
+'</div>'
+'</div>';
return '<div class="site-card'+(isPremium?' premium-card':'')+'" id="card_'+idx+'" onclick="toggleExpand('+idx+')" style="cursor:pointer">'
+'<div class="card-top-wrap"><div class="card-top"><a class="site-url" href="https://'+s.url+'" target="_blank" onclick="event.stopPropagation()">'+s.url+'</a>'+premiumB+pubB+ltB+catB+multiPubB+'</div>'
+'<button class="expand-toggle" onclick="event.stopPropagation();toggleExpand('+idx+')" id="toggle_'+idx+'">▼</button></div>'
+stats+'<div class="card-bottom li-bg" onclick="event.stopPropagation()">'+priceCols2+actions2+'</div>'+expandHtml2+'</div>';
}
}
/* Pagination/filter par nayi list pehli site se dikhe: full top nahi,
   filters ke neeche pehli site card par ~1 second smooth scroll se rukta hai,
   taake upar jate hue sites nazar bhi ayen, direct jump nahi. */
var _uplScrollSitesAt=0;
var _uplScrollAnim=0;
function scrollToFirstSite(){
requestAnimationFrame(function(){
var mw=document.querySelector('.main-wrap');
var list=document.getElementById('sitesList');
if(!mw||!list) return;
var first=list.querySelector('.site-card')||list;
var target=Math.max(0,mw.scrollTop+first.getBoundingClientRect().top-mw.getBoundingClientRect().top-12);
var start=mw.scrollTop;
var dist=target-start;
if(Math.abs(dist)<4) return;
if(_uplScrollAnim) cancelAnimationFrame(_uplScrollAnim);
var prevBehavior=mw.style.scrollBehavior;
mw.style.scrollBehavior='auto';
var duration=1000;
var t0=null;
function step(ts){
if(t0===null) t0=ts;
var p=Math.min(1,(ts-t0)/duration);
var e=p<.5?4*p*p*p:1-Math.pow(-2*p+2,3)/2;
mw.scrollTop=start+dist*e;
if(p<1){_uplScrollAnim=requestAnimationFrame(step);}
else{_uplScrollAnim=0;mw.scrollTop=target;mw.style.scrollBehavior=prevBehavior;}
}
_uplScrollAnim=requestAnimationFrame(step);
});
}
/* User khud scroll kare to animation wahin ruk jaye, us se lade nahi. */
['wheel','touchstart'].forEach(function(ev){
document.addEventListener(ev,function(){
if(_uplScrollAnim){cancelAnimationFrame(_uplScrollAnim);_uplScrollAnim=0;
var mw=document.querySelector('.main-wrap');if(mw)mw.style.scrollBehavior='';}
},{passive:true});
});
function _uplMaybeScrollToFirstSite(){
if(_uplScrollSitesAt&&Date.now()-_uplScrollSitesAt<3000){_uplScrollSitesAt=0;scrollToFirstSite();}
}
document.addEventListener('click',function(e){
var t=e.target;
if(!t.closest) return;
var btn=t.closest('.filter-bar button');
if(btn&&(btn.getAttribute('onclick')||'').indexOf('moreFiltersBody')>=0) return;
if(t.closest('.sb-cat-item,#sb-all,.qchip,.svc-tab,.filter-bar button')) _uplScrollSitesAt=Date.now();
},true);
document.addEventListener('change',function(e){
var t=e.target;
if(t.closest&&t.closest('.filter-bar select')) _uplScrollSitesAt=Date.now();
},true);
document.addEventListener('keydown',function(e){
if(e.key==='Enter'&&e.target&&e.target.id==='globalSearch') _uplScrollSitesAt=Date.now();
},true);
function renderSites(){
var list = document.getElementById('sitesList');
var info = document.getElementById('resInfo');
var start = (currentPage-1)*perPage;
var page = filteredSites.slice(start, start+perPage);
info.innerHTML = currentCat
? '<strong>'+currentCat+'</strong> category mein <strong>'+filteredSites.length.toLocaleString()+' sites</strong> available hain'
: 'Results: <strong>'+filteredSites.length.toLocaleString()+' sites</strong>';
if(currentTab==='press'){
list.innerHTML='<div class="empty"><div class="empty-icon">📰</div><h3>Press Release — Coming Soon</h3><p>This service will be available shortly.</p></div>';
document.getElementById('pagination').innerHTML=''; _uplMaybeScrollToFirstSite(); return;
}
if(!filteredSites.length){
/* Perf fix: asal data load honay tak empty render early inline cards ko
   overwrite na kare aur "No sites found" na dikhe — loading dikhao. */
/* Static cards guard: asal data (snapshot/database) aane se pehle
   empty render static cards ko kabhi overwrite na kare — category/search
   jo bhi ho, "No sites found"/loading cards ke upar na aye. Sirf jab
   asal data load ho jaye tab empty result dikh sakta hai. */
if(window.__uplEarlyCards && !window.__uplSitesFullyLoaded && !window.__uplLoadTimedOut){return;}
if(!window.__uplSitesFullyLoaded && _allSites.length===0 && !window.__uplLoadTimedOut){return;}
if(!window.__uplSitesFullyLoaded && _allSites.length===0 && !window.__uplLoadTimedOut){list.innerHTML='<div style="text-align:center;padding:40px 20px"><div style="display:inline-block;width:28px;height:28px;border:3px solid #e2e8f0;border-top-color:#4f7cff;border-radius:50%;animation:spin .6s linear infinite"></div><div style="margin-top:10px;font-size:13px;color:#94a3b8;font-weight:600">Loading sites...</div><style>@keyframes spin{to{transform:rotate(360deg)}}</style></div>';document.getElementById('pagination').innerHTML='';return;}
if(typeof _sbFetching!=='undefined' && _sbFetching && _allSites.length===0){list.innerHTML='<div style="text-align:center;padding:40px 20px"><div style="display:inline-block;width:28px;height:28px;border:3px solid #e2e8f0;border-top-color:#4f7cff;border-radius:50%;animation:spin .6s linear infinite"></div><div style="margin-top:10px;font-size:13px;color:#94a3b8;font-weight:600">Loading sites...</div><style>@keyframes spin{to{transform:rotate(360deg)}}</style></div>';document.getElementById('pagination').innerHTML='';_uplMaybeScrollToFirstSite();return;}
list.innerHTML='<div class="empty"><div class="empty-icon">🔍</div><h3>No sites found</h3><p>Try adjusting your filters or clearing the search.</p></div>';
document.getElementById('pagination').innerHTML=''; _uplMaybeScrollToFirstSite(); return;
}
try {
list.innerHTML = page.map(function(s,i){ return renderCard(s, start+i); }).join('');
} catch(e) {
console.error('[Buyer] renderCard error:', e);
list.innerHTML='<div class="empty"><div class="empty-icon">⚠️</div><h3>Rendering error</h3><p>'+e.message+'</p></div>';
}
renderPagination();
_uplMaybeScrollToFirstSite();
}
function renderPagination(){
var total=Math.ceil(filteredSites.length/perPage);
if(total<=1){ document.getElementById('pagination').innerHTML=''; return; }
var h='<button class="pg" onclick="goPage('+(currentPage-1)+')" '+(currentPage===1?'disabled':'')+'>‹</button>';
var _win=[];for(var i=1;i<=total;i++){if(i===1||i===total||Math.abs(i-currentPage)<=2)_win.push(i);}
var _prev=0;_win.forEach(function(i){if(_prev&&i-_prev>1)h+='<span style="color:#94a3b8;padding:0 3px">...</span>';h+='<button class="pg'+(i===currentPage?' active':'')+'" onclick="goPage('+i+')">'+i+'</button>';_prev=i;});
h+='<button class="pg" onclick="goPage('+(currentPage+1)+')" '+(currentPage===total?'disabled':'')+'>›</button>';
document.getElementById('pagination').innerHTML=h;
}
function goPage(n){
var t=Math.ceil(filteredSites.length/perPage);
if(n<1||n>t) return;
currentPage=n; renderSites();
scrollToFirstSite();
}
function switchTab(tab){
currentTab=tab;
['article','link','press'].forEach(function(t){
document.getElementById('tab-'+t).classList.toggle('active',t===tab);
});
applyFilters();
}
function clearFilters(){
['fPriceMin','fPriceMax','fDAMin','fDAMax','fDRMin','fDRMax','fTrafficMin','fTrafficMax'].forEach(function(id){ document.getElementById(id).value=''; });
['fLinkType','fCountry','fLang','fCompletion','fTAT'].forEach(function(id){ document.getElementById(id).value=''; });
document.getElementById('globalSearch').value='';
currentCat='';
applyFilters();
}
// ═══════════════════════════════════
// ORDER MODAL
// ═══════════════════════════════════
function _uplPrefetchOrderId(siteKey){
try{
if(window._pendingOrder&&window._pendingOrder.key===siteKey&&(window._pendingOrder.id||window._pendingOrder.promise)) return;
var pend={key:siteKey,id:null,promise:null};
window._pendingOrder=pend;
if(window.UplOrderId&&UplOrderId.next){
pend.promise=UplOrderId.next().then(function(id){ if(window._pendingOrder===pend) pend.id=id; return id; }).catch(function(){ return null; });
}
}catch(e){}
}
var _liLinks=1;
function _liPriceFor(n){ var b=(selectedSite&&selectedSite.liP)||0; return n===2?Math.round(b*1.5):b; }
function _uplRenderLiLinks(){
var wrap=document.getElementById('liLinksWrap'); if(!wrap) return;
var show=(selectedSvcType==='li'&&selectedSite&&selectedSite.liP>0);
wrap.style.display=show?'block':'none'; if(!show) return;
var p1=_liPriceFor(1),p2=_liPriceFor(2);
wrap.innerHTML='<div style="font-size:12.5px;font-weight:800;color:#0f172a;margin-bottom:8px">🔗 How many links in this Link Insertion?</div>'
+'<div style="display:grid;grid-template-columns:1fr 1fr;gap:10px">'
+'<button type="button" onclick="selLiLinks(1)" style="border:2px solid '+(_liLinks===1?'#4f7cff':'#e2e8f0')+';background:'+(_liLinks===1?'#eff6ff':'#fff')+';border-radius:12px;padding:12px;cursor:pointer;font-family:inherit;text-align:left"><div style="font-size:13.5px;font-weight:800;color:#0f172a">1 Link</div><div style="font-size:15px;font-weight:900;color:#4f7cff;margin-top:3px">$'+p1+'</div><div style="font-size:11px;color:#64748b;margin-top:2px">Standard LI price</div></button>'
+'<button type="button" onclick="selLiLinks(2)" style="border:2px solid '+(_liLinks===2?'#4f7cff':'#e2e8f0')+';background:'+(_liLinks===2?'#eff6ff':'#fff')+';border-radius:12px;padding:12px;cursor:pointer;font-family:inherit;text-align:left"><div style="font-size:13.5px;font-weight:800;color:#0f172a">2 Links</div><div style="font-size:15px;font-weight:900;color:#4f7cff;margin-top:3px">$'+p2+'</div><div style="font-size:11px;color:#64748b;margin-top:2px">50% more than 1 link</div></button>'
+'</div>';
}
function selLiLinks(n){
_liLinks=(n===2)?2:1;
if(selectedSvcType==='li'){ selectedPrice=_liPriceFor(_liLinks); var t=document.getElementById('mTotal'); if(t)t.textContent='$'+selectedPrice; }
_uplRenderLiLinks(); _uplUpdateAnchorLimitNote();
var list=document.getElementById('anchorPairs');
if(list&&selectedSvcType==='li'){
var rows=list.querySelectorAll('.upl-anchor-pair');
if(_liLinks===2&&rows.length<2){ var div=document.createElement('div'); div.className='upl-anchor-pair'; div.innerHTML=_uplPairRow(2,true); list.appendChild(div); _uplRenumberPairs(); }
if(_liLinks===1){ rows.forEach(function(r,i){ if(i>0)r.remove(); }); _uplRenumberPairs(); }
}
if(typeof initPlacementPrices==='function')initPlacementPrices(true);
}
function openModal(idx, type){
if(!requireBuyerLogin()) return;
try{
selectedSite=(idx&&typeof idx==='object')?idx:filteredSites[idx];
if(!selectedSite) return;
// Safe fallbacks for publisher-added sites
selectedSite.da = selectedSite.da || 0;
selectedSite.dr = selectedSite.dr || 0;
selectedSite.traffic = selectedSite.traffic || 0;
selectedSite.comp = selectedSite.comp || 95;
selectedSite.tat = selectedSite.tat || 0;
selectedSite.lang = selectedSite.lang || 'English';
selectedSite.country = selectedSite.country || 'Global';
selectedSite.linkType = selectedSite.linkType || 'Dofollow';
selectedSite.cats = selectedSite.cats || ['General'];
if(selectedSite.maxL===undefined||selectedSite.maxL===null) selectedSite.maxL='';
selectedSite.req = selectedSite.req || '';
selectedSite.gP = selectedSite.gP || selectedSite.price || 0;
selectedSite.liP = selectedSite.liP || 0;
selectedSvcType=type; _liLinks=1;
selectedPrice=type==='li'?(selectedSite.liP||0):(selectedSite.gP||selectedSite.price||0);
document.getElementById('mSiteUrl').textContent=selectedSite.url;
document.getElementById('mStats').innerHTML=
'<div class="ms"><div class="ms-v" style="color:#2563eb">'+selectedSite.da+'</div><div class="ms-l">Moz DA</div></div>'+
'<div class="ms"><div class="ms-v" style="color:#0d9488">'+selectedSite.dr+'</div><div class="ms-l">Ahrefs DR</div></div>'+
'<div class="ms"><div class="ms-v">'+fmtExact(selectedSite.traffic)+'</div><div class="ms-l">Traffic</div></div>'+
'<div class="ms"><div class="ms-v" style="color:#7c3aed">'+(selectedSite.keywords?fmtExact(selectedSite.keywords):'—')+'</div><div class="ms-l">Keywords</div></div>'+
'<div class="ms"><div class="ms-v" style="color:#d97706">'+tatText(selectedSite)+'</div><div class="ms-l">TAT</div></div>'+
'<div class="ms"><div class="ms-v">'+escapeHtml(String(selectedSite.lang||'—'))+'</div><div class="ms-l">Language</div></div>';
var _sub=document.getElementById('mSiteSub'); if(_sub)_sub.textContent=(type==='li'?'Link Insertion':'Guest Post')+' · '+tatText(selectedSite)+' delivery · '+(selectedSite.linkType||'Dofollow')+' link';
var _gp=selectedSite.gP||selectedSite.price||0,_li=selectedSite.liP||0;
document.getElementById('mPricing').innerHTML='<div class="m-opt'+(type!=='li'?' sel':'')+'" onclick="selSvc(\'gp\','+_gp+',this)"><div class="m-opt-name">📝 Guest Post</div><div class="m-opt-val">$'+_gp+'</div><div class="m-opt-note">New article published on this site</div></div>'+
(_li>0?'<div class="m-opt'+(type==='li'?' sel':'')+'" onclick="selSvc(\'li\','+_li+',this)"><div class="m-opt-name">🔗 Link Insertion</div><div class="m-opt-val">$'+_li+'</div><div class="m-opt-note">1 link in an existing article · 2 links +50%</div></div>':'<div class="m-opt m-opt-off"><div class="m-opt-name">🔗 Link Insertion</div><div class="m-opt-val">—</div><div class="m-opt-note">Not offered by this publisher</div></div>');
document.getElementById('mTags').innerHTML=
'<div class="m-tag" style="display:inline-flex;align-items:center">'+uplFlagHtml(selectedSite.country||'Global',26)+'</div>'+
'<div class="m-tag">🔗 <strong>'+escapeHtml(String(selectedSite.linkType||'Dofollow'))+'</strong></div>'+
'<div class="m-tag">📁 <strong>'+escapeHtml((selectedSite.cats||[]).join(', '))+'</strong></div>'+
(type==='li'?'<div class="m-tag">🔢 LI Links Allowed <strong>1</strong></div>':((selectedSite.maxL!==''&&selectedSite.maxL!==null&&selectedSite.maxL!==undefined)?'<div class="m-tag">🔢 Links Allowed <strong>'+escapeHtml(String(selectedSite.maxL))+'</strong></div>':''))+
(selectedSite.req?'<div class="m-tag m-tag-req">📌 '+escapeHtml(String(selectedSite.req))+'</div>':'');
// ── PUBLISHER TRUST STRIP (only real policy facts; no invented performance) ──
var _perf = getPubPerformance(selectedSite.url, _isOfficialSite(selectedSite));
var _vf = (typeof _isVerifiedPublisherSite==='function') && _isVerifiedPublisherSite(selectedSite);
var _prem = (typeof _isPremiumSite==='function') && _isPremiumSite(selectedSite);
document.getElementById('mPubPerf').innerHTML=
'<div class="m-trust-strip">'+
(_prem?'<span class="m-chip m-chip-gold">👑 Premium Site</span>':'')+
(_vf?'<span class="m-chip m-chip-green">✓ Verified Publisher</span>':'')+
(_perf.pubName?'<span class="m-chip">👤 '+escapeHtml(String(_perf.pubName))+'</span>':'')+
'<span class="m-chip">⏳ Accept within 3 days</span>'+
'<span class="m-chip">🛡️ 6-month link guarantee</span>'+
'<span class="m-chip">🔁 Up to 3 improvements</span>'+
'</div>';
document.getElementById('mTotal').textContent='$'+selectedPrice;
_uplRenderLiLinks();
_uplUpdateAnchorLimitNote();
['oKeywords','oInstructions','oTitle','oArticleContent','oArticleFileLink','oBrief'].forEach(function(id){ var el=document.getElementById(id); if(el) el.value=''; });
var _gp=document.getElementById('uplOrderGuidePanel');if(_gp)_gp.style.display='none';var _gb=document.getElementById('uplOrderGuideBtn');if(_gb){_gb.setAttribute('aria-expanded','false');var _gc=_gb.querySelector('.upl-guide-chev');if(_gc)_gc.textContent='▾';}
document.getElementById('orderModal').classList.add('open');
document.body.style.overflow='hidden';
_uplPrefetchOrderId(selectedSite.url||'');
setTimeout(initPlacementPrices, 100);
}catch(err){ alert('Modal error: '+err.message); console.error(err); }
}
function selSvc(type,price,el){
selectedSvcType=type; selectedPrice=(type==='li')?_liPriceFor(_liLinks):price; price=selectedPrice; _uplRenderLiLinks();
document.querySelectorAll('.m-opt').forEach(function(e){ e.classList.remove('sel'); });
el.classList.add('sel');
document.getElementById('mTotal').textContent='$'+price;
if(typeof initPlacementPrices==='function')initPlacementPrices(true);
}
function toggleOrderGuide(btn){
var panel=document.getElementById('uplOrderGuidePanel');
if(!panel)return;
var willOpen=panel.style.display==='none';
panel.style.display=willOpen?'block':'none';
btn.setAttribute('aria-expanded',String(willOpen));
var chev=btn.querySelector('.upl-guide-chev');
if(chev)chev.textContent=willOpen?'▴':'▾';
}
function closeModal(){
document.getElementById('orderModal').classList.remove('open');
document.body.style.overflow='';
}
// ── ORDER MODAL ENHANCEMENTS ──
var _placementType = 'publish';
function selectPlacement(type){
_placementType = type;
var pubEl = document.getElementById('opt-publish-only');
var writEl = document.getElementById('opt-write-publish');
var writeFields = document.getElementById('writePublishFields');
var publishFields = document.getElementById('publishOnlyFields');
if(type === 'publish'){
pubEl.classList.add('sel'); writEl.classList.remove('sel'); pubEl.style.borderColor = '#4f7cff';
pubEl.style.background = '#eff6ff';
writEl.style.borderColor = '#e2e8f0';
writEl.style.background = '#fff';
writeFields.style.display = 'none';
if(publishFields) publishFields.style.display = 'block';
} else {
writEl.classList.add('sel'); pubEl.classList.remove('sel'); writEl.style.borderColor = '#00c27a';
writEl.style.background = '#f0fdf4';
pubEl.style.borderColor = '#e2e8f0';
pubEl.style.background = '#fff';
writeFields.style.display = 'block';
if(publishFields) publishFields.style.display = 'none';
}
updateOrderTotal();
}
// Word counter for article textarea
document.addEventListener('input', function(e){
if(e.target && e.target.id === 'oArticleContent'){
var words = e.target.value.trim().split(/\s+/).filter(function(w){ return w.length > 0; });
var counter = document.getElementById('wordCounter');
if(counter){
var count = e.target.value.trim() ? words.length : 0;
counter.textContent = count + ' words';
counter.style.color = count < 300 ? '#f59e0b' : '#16a34a';
}
}
});
var _orderArticleImages = [];
function _uplPairRow(n, removable){
return '<span class="upl-pair-num">'+n+'</span>'
+'<input class="fi2 upl-anchor-input" type="text" name="anchorText" placeholder="Anchor text '+(n>1?n+' ':'')+'— e.g. best SEO tools" aria-label="Anchor text '+n+'">'
+'<input class="fi2 upl-link-input" type="url" name="targetUrl" placeholder="Link '+(n>1?n+' ':'')+'— https://yoursite.com/page" aria-label="Link for anchor '+n+'">'
+(removable?'<button type="button" class="upl-pair-remove" onclick="removeAnchorPair(this)" aria-label="Remove anchor '+n+'">×</button>':'<span class="upl-pair-spacer" aria-hidden="true"></span>');
}
function _uplRenumberPairs(){
document.querySelectorAll('#anchorPairs .upl-anchor-pair').forEach(function(row,i){
var num=row.querySelector('.upl-pair-num'); if(num) num.textContent=i+1;
var a=row.querySelector('.upl-anchor-input'), l=row.querySelector('.upl-link-input');
if(a){a.setAttribute('aria-label','Anchor text '+(i+1)); if(i===0)a.id='oAnchor'; else a.removeAttribute('id');}
if(l){l.setAttribute('aria-label','Link for anchor '+(i+1)); if(i===0)l.id='oUrl'; else l.removeAttribute('id');}
});
}
function addMoreAnchor(){
var list=document.getElementById('anchorPairs'); if(!list) return;
var count=list.querySelectorAll('.upl-anchor-pair').length;
if(selectedSvcType==='li'&&count>=2){ _uplShowError('anchorError','Link Insertion allows maximum 2 links. 1 link is standard, 2 links cost 50% more.'); return; }
if(count>=10){ _uplShowError('anchorError','You can add up to 10 anchor texts with links.'); return; }
var div=document.createElement('div'); div.className='upl-anchor-pair';
div.innerHTML=_uplPairRow(count+1,true);
list.appendChild(div); _uplRenumberPairs();
if(selectedSvcType==='li'&&count+1===2&&_liLinks!==2) selLiLinks(2);
var input=div.querySelector('.upl-anchor-input'); if(input) input.focus();
}
function addMoreUrl(){ addMoreAnchor(); }
function removeAnchorPair(btn){
var row=btn.closest('.upl-anchor-pair'); if(row) row.remove();
_uplRenumberPairs();
if(selectedSvcType==='li'){ var _c=document.querySelectorAll('#anchorPairs .upl-anchor-pair').length; if(_c<=1&&_liLinks!==1) selLiLinks(1); }
_uplClearLinkLimitErrorIfFixed();
}
function _uplNormUrl(v){
v=String(v||'').trim(); if(!v) return '';
if(!/^https?:\/\//i.test(v)) v='https://'+v.replace(/^\/+/,'');
try{ var u=new URL(v); if(!u.hostname || u.hostname.indexOf('.')<0) return ''; return u.href; }catch(e){ return ''; }
}
function _uplShowError(id,msg){
var el=document.getElementById(id); if(!el) return;
el.textContent=msg?('❌ '+msg):''; el.style.display=msg?'block':'none';
}
function _uplMarkInvalid(el,bad){
if(!el) return;
el.classList.toggle('upl-invalid',!!bad);
if(bad) el.setAttribute('aria-invalid','true'); else el.removeAttribute('aria-invalid');
}
function getAnchorPairs(){
var pairs=[];
document.querySelectorAll('#anchorPairs .upl-anchor-pair').forEach(function(row){
var a=row.querySelector('.upl-anchor-input'), l=row.querySelector('.upl-link-input');
pairs.push({anchor:a?a.value.trim():'', link:l?l.value.trim():'', anchorEl:a, linkEl:l});
});
return pairs;
}
function _uplAllowedLinks(){
if(selectedSvcType==='li') return _liLinks===2?2:1;
if(!selectedSite) return null;
var raw=(selectedSite.maxL!==undefined&&selectedSite.maxL!==null&&selectedSite.maxL!=='')?selectedSite.maxL:
((selectedSite.max_links!==undefined&&selectedSite.max_links!==null&&selectedSite.max_links!=='')?selectedSite.max_links:selectedSite.maxLinks);
var _m=String(raw===undefined||raw===null?'':raw).match(/\d+/); var n=_m?parseInt(_m[0],10):NaN;
return (isFinite(n)&&n>0)?n:null;
}
function _uplLinkWord(n){ return n===1?'link':'links'; }
function _uplLinkLimitMessage(allowed,count){
var remove=count-allowed;
return 'This publisher allows only '+allowed+' '+_uplLinkWord(allowed)+'. You have added '+count+' '+_uplLinkWord(count)+'. Please remove '+remove+' '+_uplLinkWord(remove)+' to continue.';
}
function _uplAttemptedAnchorCount(pairs){
return (pairs||getAnchorPairs()).filter(function(pr){ return !!(pr.anchor||pr.link); }).length;
}
function _uplArticleLinkCount(){
var ed=document.getElementById('oArticleEditor');
if(!ed) return 0;
return Array.prototype.slice.call(ed.querySelectorAll('a[href]')).filter(function(a){
var href=(a.getAttribute('href')||'').trim();
return !!href&&href!=='#'&&!/^javascript:/i.test(href);
}).length;
}
function _uplNormAnchorText(v){
return String(v||'').replace(/[\u00a0\u200b\ufeff]/g,' ').replace(/\s+/g,' ').trim().toLowerCase();
}
function _uplNormLinkForMatch(v){
var href=_uplNormUrl(v); if(!href) return '';
try{
var u=new URL(href);
var path=u.pathname||'/';
try{ path=decodeURI(path); }catch(e){}
if(path.length>1) path=path.replace(/\/+$/,'');
if(path==='/') path='';
var port=u.port?(':'+u.port):'';
return u.hostname.toLowerCase()+port+path+(u.search||'')+(u.hash||'');
}catch(e){ return href.toLowerCase(); }
}
function _uplCompleteAnchorPairs(){
var pairs=getAnchorPairs(), complete=[], attempted=0;
for(var i=0;i<pairs.length;i++){
var pr=pairs[i];
if(!(pr.anchor||pr.link)) continue;
attempted++;
var norm=_uplNormUrl(pr.link);
if(!pr.anchor||!norm) return null;
complete.push({anchor:pr.anchor,link:norm});
}
return attempted?complete:null;
}
function _uplArticleLinks(){
var ed=document.getElementById('oArticleEditor'); if(!ed) return [];
var links=[];
Array.prototype.slice.call(ed.querySelectorAll('a[href]')).forEach(function(a){
var href=_uplNormUrl(a.getAttribute('href')||'');
if(href) links.push({anchor:(a.textContent||'').replace(/\s+/g,' ').trim()||href,link:href});
});
return links;
}
function _uplFormatAnchorLinks(list){
return list.map(function(l){ return '“'+l.anchor+'” → '+l.link; }).join('; ');
}
function _uplAnchorLinkMatch(expected,actual,source){
function key(l){ return _uplNormAnchorText(l.anchor)+'\n'+_uplNormLinkForMatch(l.link); }
var counts={}, byKey={};
(expected||[]).forEach(function(l){ var k=key(l); counts[k]=(counts[k]||0)+1; if(!byKey[k]) byKey[k]=l; });
var extra=[];
(actual||[]).forEach(function(l){
var k=key(l);
if(counts[k]>0) counts[k]--;
else extra.push(l);
});
var missing=[];
Object.keys(counts).forEach(function(k){ for(var i=0;i<counts[k];i++) missing.push(byKey[k]); });
if(!missing.length&&!extra.length) return {ok:true,missing:[],extra:[],message:''};
var where=(source==='doc')?'doc':'article';
var msg;
var required=_uplFormatAnchorLinks(missing.length?missing:(expected||[]));
if(missing.length&&extra.length) msg='Anchor/link mismatch: the link in your '+where+' is different. It must match: '+required+'.';
else if(missing.length) msg='Anchor/link mismatch: it is missing in your '+where+'. Add exactly: '+required+'.';
else msg='Anchor/link mismatch: your '+where+' has a different or extra link. Keep only: '+required+'.';
return {ok:false,missing:missing,extra:extra,message:msg};
}
function _uplUpdateAnchorLimitNote(){
var note=document.getElementById('anchorLimitNote'); if(!note) return;
if(selectedSvcType==='li'){ note.innerHTML='Link Insertion allows <strong>1 link</strong> at the LI price. Choose <strong>2 Links</strong> above if you want 2 links — total price becomes <strong>50% more</strong> (for example $30 for 1 link, $45 for 2 links).'; return; }
var allowed=_uplAllowedLinks();
if(allowed===null){
note.innerHTML='Add at least <strong>1 anchor text with its link</strong>. The <strong>same anchor text and link must be inside your article/doc exactly</strong>. Press <strong>+</strong> to add a 2nd, 3rd anchor and link.';
return;
}
note.innerHTML='Add at least <strong>1 anchor text with its link</strong>. The <strong>same anchor text and link must be inside your article/doc exactly</strong>. This publisher allows maximum <strong>'+allowed+' '+_uplLinkWord(allowed)+'</strong> in this order. Press <strong>+</strong> to add another anchor and link.';
}
function _uplClearLinkLimitErrorIfFixed(){
var allowed=_uplAllowedLinks(); if(allowed===null) return;
var pairCount=_uplAttemptedAnchorCount();
var articleCount=(_placementType==='write')?0:_uplArticleLinkCount();
if(pairCount>allowed||articleCount>allowed) return;
['anchorError','articleError','orderFormError'].forEach(function(id){
var el=document.getElementById(id);
if(el&&/allows only \d+ links?\./.test(el.textContent||'')) _uplShowError(id,'');
});
document.querySelectorAll('#anchorPairs .upl-anchor-pair').forEach(function(row){
row.querySelectorAll('.upl-invalid').forEach(function(el){ _uplMarkInvalid(el,false); });
});
var wrap=document.getElementById('articleEditorWrap');
if(wrap) wrap.classList.remove('upl-invalid-wrap');
}
function _uplTrimNodeStart(node){
if(!node) return false;
var changed=false;
while(node.firstChild){
var child=node.firstChild;
if(child.nodeType===3){
var before=child.nodeValue||'';
var after=before.replace(/^[\s\u00a0\u200b\ufeff]+/,'');
if(after!==before) changed=true;
if(!after){ child.remove(); continue; }
child.nodeValue=after;
break;
}
if(child.nodeType!==1){ child.remove(); changed=true; continue; }
if(child.tagName==='BR'){ child.remove(); changed=true; continue; }
if(child.tagName==='IMG') break;
var hasImg=!!child.querySelector('img');
var hasText=!!String(child.textContent||'').replace(/[\s\u00a0\u200b\ufeff×]/g,'');
if(!hasText&&!hasImg){ child.remove(); changed=true; continue; }
if(_uplTrimNodeStart(child)) changed=true;
break;
}
return changed;
}
function _uplTrimEditorStart(ed){
if(!ed) return;
var sel=window.getSelection(), anchorNode=null, anchorOffset=0, hadCaret=false;
if(sel&&sel.rangeCount){
anchorNode=sel.anchorNode; anchorOffset=sel.anchorOffset;
hadCaret=!!(anchorNode&&(anchorNode===ed||ed.contains(anchorNode)));
}
var changed=_uplTrimNodeStart(ed);
if(!changed||!hadCaret||!sel) return;
try{
var range=document.createRange();
if(anchorNode&&ed.contains(anchorNode)){
var max=(anchorNode.nodeType===3)?(anchorNode.nodeValue||'').length:anchorNode.childNodes.length;
range.setStart(anchorNode,Math.min(anchorOffset,max));
}else{
var firstText=null, walker=document.createTreeWalker(ed,NodeFilter.SHOW_TEXT,null,false), n;
while((n=walker.nextNode())){ if(String(n.nodeValue||'').trim()){ firstText=n; break; } }
if(firstText) range.setStart(firstText,0); else range.setStart(ed,0);
}
range.collapse(true);
sel.removeAllRanges(); sel.addRange(range);
}catch(e){}
}
function syncArticleEditor(){
var ed=document.getElementById('oArticleEditor'), ta=document.getElementById('oArticleContent');
if(ed){ _uplCleanupOrphanImageWraps(ed); _uplTrimEditorStart(ed); }
var text='';
if(ed){ var _xBtns=Array.prototype.slice.call(ed.querySelectorAll('.upl-img-remove')); _xBtns.forEach(function(b){ b.style.display='none'; }); text=ed.innerText.replace(/ /g,' ').trim(); _xBtns.forEach(function(b){ b.style.display=''; }); }
if(ta) ta.value=text;
var counter=document.getElementById('wordCounter');
if(counter){ var count=text?text.split(/\s+/).filter(function(w){return w.length>0;}).length:0;
counter.textContent=count+' words'; counter.style.color=count<300?'#f59e0b':'#16a34a'; }
return text;
}

// ── ARTICLE EDITOR UNDO / REDO ──
// Native browser undo breaks here because paste cleanup, image wrapping and
// the red x remove mutate the DOM directly (Ctrl+Z could undo the whole
// paste). So the editor keeps its own snapshot history: every paste, typing
// burst, delete, image add/remove, format, link and size change is one step.
var _uplHistory=[], _uplHistoryIndex=-1, _uplHistoryTimer=null, _uplHistoryPendingType='';
var _uplHistoryRestoring=false, _uplHistorySuppressInput=false, _uplHistoryForceNext=false;
function _uplHistoryNodePath(ed,node){
var path=[];
while(node&&node!==ed){
var parent=node.parentNode; if(!parent) return null;
path.unshift(Array.prototype.indexOf.call(parent.childNodes,node));
node=parent;
}
return node===ed?path:null;
}
function _uplHistoryCaptureSelection(ed){
var sel=window.getSelection();
if(!sel||!sel.rangeCount||!sel.anchorNode||!sel.focusNode) return null;
if(!(sel.anchorNode===ed||ed.contains(sel.anchorNode))) return null;
if(!(sel.focusNode===ed||ed.contains(sel.focusNode))) return null;
var aPath=_uplHistoryNodePath(ed,sel.anchorNode), fPath=_uplHistoryNodePath(ed,sel.focusNode);
if(!aPath||!fPath) return null;
return {aPath:aPath,aOff:sel.anchorOffset,fPath:fPath,fOff:sel.focusOffset};
}
function _uplHistoryResolvePath(ed,path){
var node=ed;
for(var i=0;i<path.length;i++){
if(!node||!node.childNodes||path[i]<0||path[i]>=node.childNodes.length) return null;
node=node.childNodes[path[i]];
}
return node;
}
function _uplHistoryRestoreSelection(ed,saved){
var sel=window.getSelection(); if(!sel) return;
try{
if(saved){
var aNode=_uplHistoryResolvePath(ed,saved.aPath), fNode=_uplHistoryResolvePath(ed,saved.fPath);
if(aNode&&fNode){
var aMax=aNode.nodeType===3?(aNode.nodeValue||'').length:aNode.childNodes.length;
var fMax=fNode.nodeType===3?(fNode.nodeValue||'').length:fNode.childNodes.length;
if(sel.setBaseAndExtent){ sel.setBaseAndExtent(aNode,Math.min(saved.aOff,aMax),fNode,Math.min(saved.fOff,fMax)); return; }
var range=document.createRange();
range.setStart(aNode,Math.min(saved.aOff,aMax));
range.setEnd(fNode,Math.min(saved.fOff,fMax));
sel.removeAllRanges(); sel.addRange(range); return;
}
}
var end=document.createRange(); end.selectNodeContents(ed); end.collapse(false);
sel.removeAllRanges(); sel.addRange(end);
}catch(e){}
}
function _uplHistoryCopyImages(list){
return (list||[]).map(function(im){ return {id:im.id,name:im.name,dataUrl:im.dataUrl,size:im.size}; });
}
function _uplHistorySnapshot(selOverride){
var ed=document.getElementById('oArticleEditor'); if(!ed) return null;
var clone=ed.cloneNode(true);
clone.querySelectorAll('img.upl-img-selected').forEach(function(img){ img.classList.remove('upl-img-selected'); if(!img.className) img.removeAttribute('class'); });
clone.querySelectorAll('.upl-img-remove').forEach(function(btn){ btn.removeAttribute('style'); });
return {html:clone.innerHTML,images:_uplHistoryCopyImages(_orderArticleImages),sel:selOverride||_uplHistoryCaptureSelection(ed)};
}
function _uplHistorySame(a,b){
if(!a||!b||a.html!==b.html||a.images.length!==b.images.length) return false;
for(var i=0;i<a.images.length;i++){
var x=a.images[i], y=b.images[i];
if(x.id!==y.id||x.name!==y.name||x.size!==y.size||x.dataUrl!==y.dataUrl) return false;
}
return true;
}
function _uplHistoryUpdateButtons(){
var undoBtn=document.getElementById('uplUndoBtn'), redoBtn=document.getElementById('uplRedoBtn');
if(undoBtn) undoBtn.disabled=!(_uplHistoryIndex>0||_uplHistoryTimer);
if(redoBtn) redoBtn.disabled=!(_uplHistoryIndex>=0&&_uplHistoryIndex<_uplHistory.length-1);
}
function _uplHistoryClearPending(){
if(_uplHistoryTimer){ clearTimeout(_uplHistoryTimer); _uplHistoryTimer=null; }
_uplHistoryPendingType='';
}
function _uplHistoryTrim(){
var total=0, i;
for(i=0;i<_uplHistory.length;i++) total+=_uplHistory[i].html.length;
while(_uplHistory.length>2&&(_uplHistory.length>80||total>16000000)){
total-=_uplHistory[0].html.length;
_uplHistory.shift();
if(_uplHistoryIndex>0) _uplHistoryIndex--;
}
}
function _uplHistoryRecord(selOverride){
if(_uplHistoryRestoring) return;
_uplHistoryClearPending();
var snap=_uplHistorySnapshot(selOverride); if(!snap){ _uplHistoryUpdateButtons(); return; }
if(!_uplHistory.length){ _uplHistory=[snap]; _uplHistoryIndex=0; _uplHistoryUpdateButtons(); return; }
if(_uplHistorySame(snap,_uplHistory[_uplHistoryIndex])){ _uplHistoryUpdateButtons(); return; }
_uplHistory=_uplHistory.slice(0,_uplHistoryIndex+1);
_uplHistory.push(snap);
_uplHistoryIndex=_uplHistory.length-1;
_uplHistoryTrim();
_uplHistoryUpdateButtons();
}
function _uplHistorySchedule(type){
if(_uplHistoryRestoring) return;
if(_uplHistoryTimer&&_uplHistoryPendingType!==type) _uplHistoryRecord();
_uplHistoryPendingType=type||'edit';
if(_uplHistoryTimer) clearTimeout(_uplHistoryTimer);
_uplHistoryTimer=setTimeout(function(){ _uplHistoryTimer=null; _uplHistoryPendingType=''; _uplHistoryRecord(); },600);
_uplHistoryUpdateButtons();
}
function _uplHistoryEnsure(){
if(!_uplHistory.length){
var snap=_uplHistorySnapshot();
if(snap){ _uplHistory=[snap]; _uplHistoryIndex=0; }
}
}
function _uplHistoryReset(){
_uplHistoryClearPending();
_uplHistoryForceNext=false;
var snap=_uplHistorySnapshot();
_uplHistory=snap?[snap]:[];
_uplHistoryIndex=snap?0:-1;
_uplHistoryUpdateButtons();
}
function _uplHistoryRestore(snap){
var ed=document.getElementById('oArticleEditor'); if(!ed||!snap) return;
_uplHistoryRestoring=true;
ed.innerHTML=snap.html;
_orderArticleImages=_uplHistoryCopyImages(snap.images);
_uplRenderImageList();
clearArticleImageSelection();
_uplDecorateArticleImages(ed);
_uplTrimEditorStart(ed);
syncArticleEditor();
_uplHistoryRestoring=false;
ed.focus();
_uplHistoryRestoreSelection(ed,snap.sel);
_uplUpdateHeadingLabel();
var exp=(typeof _uplCompleteAnchorPairs==='function')?_uplCompleteAnchorPairs():null;
if(exp&&_placementType!=='write'&&_articleInputMode==='text'&&_uplAnchorLinkMatch(exp,_uplArticleLinks(),'article').ok){
var ae=document.getElementById('articleError');
if(ae&&/Anchor\/link mismatch/.test(ae.textContent||'')) _uplShowError('articleError','');
var wrap=document.getElementById('articleEditorWrap'); if(wrap) wrap.classList.remove('upl-invalid-wrap');
}
_uplHistoryUpdateButtons();
}
function uplEditorUndo(){
_uplHistoryEnsure();
if(_uplHistoryTimer) _uplHistoryRecord();
if(_uplHistoryIndex<=0){ _uplHistoryUpdateButtons(); return; }
_uplHistoryIndex--;
_uplHistoryRestore(_uplHistory[_uplHistoryIndex]);
}
function uplEditorRedo(){
_uplHistoryEnsure();
if(_uplHistoryTimer) _uplHistoryRecord();
if(_uplHistoryIndex<0||_uplHistoryIndex>=_uplHistory.length-1){ _uplHistoryUpdateButtons(); return; }
_uplHistoryIndex++;
_uplHistoryRestore(_uplHistory[_uplHistoryIndex]);
}
document.addEventListener('keydown',function(e){
var ed=document.getElementById('oArticleEditor');
if(!ed||!e.target||!(e.target===ed||ed.contains(e.target))) return;
if(!(e.ctrlKey||e.metaKey)||e.altKey) return;
var key=(e.key||'').toLowerCase();
if(key==='b'&&!e.shiftKey){ e.preventDefault(); formatArticle('bold'); }
else if(key==='z'&&!e.shiftKey){ e.preventDefault(); uplEditorUndo(); }
else if((key==='z'&&e.shiftKey)||key==='y'){ e.preventDefault(); uplEditorRedo(); }
});
document.addEventListener('beforeinput',function(e){
var ed=document.getElementById('oArticleEditor');
if(!ed||!e.target||!(e.target===ed||ed.contains(e.target))) return;
if(e.inputType==='formatBold'){ e.preventDefault(); formatArticle('bold'); }
else if(e.inputType==='historyUndo'){ e.preventDefault(); uplEditorUndo(); }
else if(e.inputType==='historyRedo'){ e.preventDefault(); uplEditorRedo(); }
});

// ── MOBILE: EVERY POPUP X PERFECT ROUND ──
// mobile.css gives every button min-height:44px for tap targets, which
// stretched round X buttons (30px wide) into tall ovals. Tag every button
// whose whole label is x / ✕ so the mobile CSS above can keep it a circle.
function _uplTagRoundX(root){
if(!root||!root.querySelectorAll) return;
var btns=[];
if(root.tagName==='BUTTON') btns.push(root);
root.querySelectorAll('button').forEach(function(b){ btns.push(b); });
btns.forEach(function(b){
if(b.id==='searchClearBtn') return;
var t=(b.textContent||'').trim();
if(t==='×'||t==='✕') b.classList.add('upl-round-x');
});
}
(function(){
function start(){
_uplTagRoundX(document.body);
if(window.MutationObserver&&document.body){
new MutationObserver(function(muts){
muts.forEach(function(m){
m.addedNodes.forEach(function(n){ if(n.nodeType===1) _uplTagRoundX(n); });
});
}).observe(document.body,{childList:true,subtree:true});
}
}
if(document.readyState==='loading') document.addEventListener('DOMContentLoaded',start);
else start();
})();
function _uplSanitizeArticleHtml(html){
var doc=new DOMParser().parseFromString(String(html||''),'text/html');
doc.querySelectorAll('.upl-img-remove').forEach(function(b){ b.remove(); });
doc.querySelectorAll('.upl-img-wrap').forEach(function(w){ var img=w.querySelector('img'); if(img){ var sz=parseInt(w.getAttribute('data-upl-size')||img.getAttribute('data-upl-size')||'',10); if(sz>=10&&sz<=100) img.setAttribute('data-upl-size',sz); w.replaceWith(img); } else w.remove(); });
doc.querySelectorAll('b,strong').forEach(function(el){
if(!el.parentNode) return;
if(el.classList&&el.classList.contains('upl-manual-bold')) return;
if(el.closest&&el.closest('h1,h2,h3,h4')) return;
var frag=doc.createDocumentFragment();
while(el.firstChild) frag.appendChild(el.firstChild);
el.replaceWith(frag);
});
var allowed={P:1,BR:1,STRONG:1,B:1,EM:1,I:1,U:1,H1:1,H2:1,H3:1,H4:1,UL:1,OL:1,LI:1,A:1,IMG:1,BLOCKQUOTE:1,DIV:1,SPAN:1};
(function walk(node){
Array.prototype.slice.call(node.childNodes).forEach(function(child){
if(child.nodeType===3) return;
if(child.nodeType!==1){ child.remove(); return; }
if(!allowed[child.tagName]){ var txt=document.createTextNode(child.textContent||''); child.replaceWith(txt); return; }
Array.prototype.slice.call(child.attributes).forEach(function(attr){
var keep=(child.tagName==='A'&&attr.name==='href')||(child.tagName==='IMG'&&(attr.name==='src'||attr.name==='alt'||attr.name==='data-upl-img'||attr.name==='data-upl-size'||attr.name==='width'))||((child.tagName==='STRONG'||child.tagName==='B')&&attr.name==='class'&&child.classList.contains('upl-manual-bold'));
if(!keep) child.removeAttribute(attr.name);
});
if(child.tagName==='A'){ var href=_uplNormUrl(child.getAttribute('href')||''); if(href){child.setAttribute('href',href);child.setAttribute('target','_blank');child.setAttribute('rel','noopener');} else child.removeAttribute('href'); }
if(child.tagName==='IMG'){ var src=child.getAttribute('src')||''; if(!(/^(https?:\/\/|data:image\/)/i.test(src))) child.remove(); else { var sz=parseInt(child.getAttribute('data-upl-size')||'',10); if(!(sz>=10&&sz<=100)) sz=100; child.setAttribute('data-upl-size',sz); child.setAttribute('width',sz+'%'); child.setAttribute('style','width:'+sz+'%;height:auto;max-width:100%'); } }
walk(child);
});
})(doc.body);
_uplTrimNodeStart(doc.body);
return doc.body.innerHTML.trim();
}
function getArticleData(){
var ed=document.getElementById('oArticleEditor');
var text=syncArticleEditor();
var html=ed?_uplSanitizeArticleHtml(ed.innerHTML):'';
var fileEl=document.getElementById('oArticleFileLink');
var base={text:text, html:html, images:_orderArticleImages.slice(), fileLink:fileEl?_uplNormUrl(fileEl.value):'', inputMode:_articleInputMode, docName:'', docLinks:[], docChecked:false};
if(_articleInputMode==='doc'&&_docCheck.status==='done'){
base.text=_docCheck.text; base.html=_docCheck.html; base.docName=_docCheck.name||'';
base.docLinks=_docCheck.links.slice(); base.docChecked=true;
}
return base;
}
function formatArticle(kind){
var ed=document.getElementById('oArticleEditor'); if(!ed) return;
ed.focus();
_uplHistoryRecord();
_uplHistorySuppressInput=true;
if(kind==='bold'){
document.execCommand('styleWithCSS',false,false);
document.execCommand('bold',false,null);
var _bsel=window.getSelection();
if(_bsel&&_bsel.rangeCount){ var _brange=_bsel.getRangeAt(0); ed.querySelectorAll('b,strong').forEach(function(el){ try{ if(_brange.intersectsNode(el)) el.classList.add('upl-manual-bold'); }catch(e){} }); }
}
else document.execCommand('formatBlock',false,kind);
_uplHistorySuppressInput=false;
syncArticleEditor();
_uplHistoryRecord();
}
function toggleHeadingMenu(e){
if(e) e.stopPropagation();
var menu=document.getElementById('uplHeadingMenu'), btn=document.getElementById('uplHeadingBtn');
if(!menu) return;
var open=menu.style.display!=='none';
menu.style.display=open?'none':'block';
if(btn) btn.setAttribute('aria-expanded',open?'false':'true');
}
function closeHeadingMenu(){
var menu=document.getElementById('uplHeadingMenu'), btn=document.getElementById('uplHeadingBtn');
if(menu) menu.style.display='none';
if(btn) btn.setAttribute('aria-expanded','false');
}
function applyHeading(kind,label){
closeHeadingMenu();
formatArticle(kind);
}
function _uplUpdateHeadingLabel(){
var ed=document.getElementById('oArticleEditor'), lbl=document.getElementById('uplHeadingLabel');
if(!ed||!lbl) return;
var sel=window.getSelection(); if(!sel||!sel.rangeCount) return;
var node=sel.getRangeAt(0).commonAncestorContainer;
if(!ed.contains(node)) return;
while(node&&node!==ed){
if(node.nodeType===1&&/^(H1|H2|H3|H4|P)$/.test(node.tagName)){ lbl.textContent=node.tagName==='P'?'Normal':node.tagName; return; }
node=node.parentNode;
}
}
var _uplSelectedArticleImg=null;
function _uplImgSize(img){
var sz=img?parseInt(img.getAttribute('data-upl-size')||'',10):100;
return (sz>=10&&sz<=100)?sz:100;
}
function _uplCleanupOrphanImageWraps(ed){
ed=ed||document.getElementById('oArticleEditor'); if(!ed) return;
ed.querySelectorAll('.upl-img-wrap').forEach(function(w){
if(!w.querySelector('img')){
var holder=w.parentNode; w.remove();
if(holder&&holder.tagName==='P'&&!holder.querySelector('img')&&!(holder.textContent||'').replace(/×/g,'').trim()) holder.remove();
}
});
ed.querySelectorAll('.upl-img-remove').forEach(function(b){
var w=b.closest?b.closest('.upl-img-wrap'):null;
if(!w||!w.querySelector('img')) b.remove();
});
}
function removeArticleImageWrap(wrap){
if(!wrap) return;
var img=wrap.querySelector('img');
if(img){ removeArticleImageElement(img); return; }
_uplHistoryRecord();
var holder=wrap.parentNode; wrap.remove();
if(holder&&holder.tagName==='P'&&!holder.querySelector('img')&&!(holder.textContent||'').replace(/×/g,'').trim()) holder.remove();
_uplCleanupOrphanImageWraps(); syncArticleEditor();
_uplHistoryRecord();
}
function removeArticleImageElement(img){
if(!img) return;
_uplHistoryRecord();
var ed=document.getElementById('oArticleEditor');
var id=img.getAttribute('data-upl-img');
var wrap=img.closest?img.closest('.upl-img-wrap'):null;
var holder=wrap?wrap.parentNode:img.parentNode;
var topNode=wrap||img;
while(ed&&topNode.parentNode&&topNode.parentNode!==ed) topNode=topNode.parentNode;
var topIndex=(ed&&topNode.parentNode===ed)?Array.prototype.indexOf.call(ed.childNodes,topNode):0;
if(_uplSelectedArticleImg===img) clearArticleImageSelection();
(wrap||img).remove();
if(holder&&holder.tagName==='P'&&!holder.querySelector('img')&&!(holder.textContent||'').trim()) holder.remove();
if(id){ _orderArticleImages=_orderArticleImages.filter(function(im){return im.id!==id;}); _uplRenderImageList(); }
_uplCleanupOrphanImageWraps();
syncArticleEditor();
var caretAt=ed?Math.min(topIndex,ed.childNodes.length):0;
_uplHistoryRecord({aPath:[],aOff:caretAt,fPath:[],fOff:caretAt});
}
function _uplDecorateArticleImage(img){
if(!img||!img.parentNode) return null;
var existing=img.closest?img.closest('.upl-img-wrap'):null;
if(existing) return existing;
var pct=_uplImgSize(img);
img.setAttribute('data-upl-size',pct);
var wrap=document.createElement('span');
wrap.className='upl-img-wrap';
wrap.contentEditable='false';
wrap.setAttribute('data-upl-size',pct);
wrap.style.width=pct+'%';
img.parentNode.insertBefore(wrap,img);
wrap.appendChild(img);
img.setAttribute('width','100%');
img.style.width='100%'; img.style.height='auto'; img.style.maxWidth='100%';
var btn=document.createElement('button');
btn.type='button';
btn.className='upl-img-remove';
btn.textContent='×';
btn.title='Remove image';
btn.setAttribute('aria-label','Remove image');
btn.addEventListener('mousedown',function(e){ e.preventDefault(); e.stopPropagation(); });
btn.addEventListener('click',function(e){ e.preventDefault(); e.stopPropagation(); var w=btn.closest?btn.closest('.upl-img-wrap'):null; if(w) removeArticleImageWrap(w); else removeArticleImageElement(img); });
wrap.appendChild(btn);
return wrap;
}
function _uplDecorateArticleImages(root){
var ed=root||document.getElementById('oArticleEditor');
if(ed){ _uplCleanupOrphanImageWraps(ed); ed.querySelectorAll('img').forEach(function(img){ _uplDecorateArticleImage(img); }); }
}
function selectArticleImage(img){
if(img) _uplDecorateArticleImage(img);
var ed=document.getElementById('oArticleEditor');
if(ed) ed.querySelectorAll('img.upl-img-selected').forEach(function(i){ i.classList.remove('upl-img-selected'); });
_uplSelectedArticleImg=img||null;
var bar=document.getElementById('uplImageSizeBar');
if(!img){ if(bar) bar.style.display='none'; return; }
img.classList.add('upl-img-selected');
if(bar) bar.style.display='flex';
var pct=document.getElementById('uplImageSizePct'); if(pct) pct.textContent=_uplImgSize(img)+'%';
if(bar) bar.querySelectorAll('button[data-size]').forEach(function(b){ b.classList.toggle('upl-size-active',parseInt(b.getAttribute('data-size'),10)===_uplImgSize(img)); });
}
function clearArticleImageSelection(){ selectArticleImage(null); }
function setArticleImageSize(pct){
var img=_uplSelectedArticleImg; if(!img) return;
if(_uplHistoryPendingType!=='size') _uplHistoryRecord();
pct=Math.max(10,Math.min(100,Math.round(pct)));
img.setAttribute('data-upl-size',pct);
var wrap=img.closest?img.closest('.upl-img-wrap'):null;
if(wrap){ wrap.setAttribute('data-upl-size',pct); wrap.style.width=pct+'%'; img.setAttribute('width','100%'); img.style.width='100%'; }
else { img.setAttribute('width',pct+'%'); img.style.width=pct+'%'; }
img.style.height='auto'; img.style.maxWidth='100%';
var id=img.getAttribute('data-upl-img');
_orderArticleImages.forEach(function(im){ if(im.id===id) im.size=pct; });
selectArticleImage(img);
syncArticleEditor();
_uplHistorySchedule('size');
}
function stepArticleImageSize(delta){ if(_uplSelectedArticleImg) setArticleImageSize(_uplImgSize(_uplSelectedArticleImg)+delta); }
document.addEventListener('mousedown',function(e){
var btn=e.target&&e.target.closest?e.target.closest('#oArticleEditor .upl-img-remove'):null;
if(btn){ e.preventDefault(); e.stopPropagation(); }
},true);
document.addEventListener('click',function(e){
var btn=e.target&&e.target.closest?e.target.closest('#oArticleEditor .upl-img-remove'):null;
if(!btn) return;
e.preventDefault(); e.stopPropagation();
var wrap=btn.closest?btn.closest('.upl-img-wrap'):null;
if(wrap) removeArticleImageWrap(wrap);
else { btn.remove(); _uplCleanupOrphanImageWraps(); syncArticleEditor(); }
},true);
document.addEventListener('click',function(e){
var wrap=e.target.closest?e.target.closest('.upl-heading-wrap'):null;
if(!wrap) closeHeadingMenu();
var ed=document.getElementById('oArticleEditor');
if(ed&&e.target.tagName==='IMG'&&ed.contains(e.target)) selectArticleImage(e.target);
else if(ed&&ed.contains(e.target)&&!(e.target.closest&&e.target.closest('#uplImageSizeBar'))) clearArticleImageSelection();
});

var _uplSavedLinkRange=null;
function _uplEnsureLinkPopup(){
var pop=document.getElementById('uplLinkPopup');
if(pop) return pop;
pop=document.createElement('div');
pop.id='uplLinkPopup';
pop.className='upl-link-pop-bg';
pop.style.display='none';
pop.innerHTML='<div class="upl-link-pop" role="dialog" aria-modal="true" aria-labelledby="uplLinkPopTitle">'
+'<div class="upl-link-pop-head"><div><div class="upl-link-pop-title" id="uplLinkPopTitle">🔗 Add Link</div>'
+'<div class="upl-link-pop-sub">Add the URL this anchor text should link to</div></div>'
+'<button type="button" class="upl-link-pop-x" id="uplLinkPopX" aria-label="Close">✕</button></div>'
+'<label class="upl-link-pop-lbl" for="uplLinkAnchorBox">Selected anchor text</label>'
+'<div class="upl-link-anchor-box" id="uplLinkAnchorBox"></div>'
+'<label class="upl-link-pop-lbl" for="uplLinkUrlInput">Link URL</label>'
+'<input class="upl-link-url-input" id="uplLinkUrlInput" type="url" inputmode="url" autocomplete="off" placeholder="https://yoursite.com/page" aria-label="Link URL">'
+'<div class="upl-link-pop-error" id="uplLinkPopError" role="alert" style="display:none"></div>'
+'<div class="upl-link-pop-btns"><button type="button" class="upl-link-cancel" id="uplLinkCancelBtn">Cancel</button>'
+'<button type="button" class="upl-link-add" id="uplLinkAddBtn">Add Link</button></div></div>';
document.body.appendChild(pop);
pop.addEventListener('mousedown',function(e){ if(e.target===pop) closeArticleLinkPopup(); });
document.getElementById('uplLinkPopX').addEventListener('click',closeArticleLinkPopup);
document.getElementById('uplLinkCancelBtn').addEventListener('click',closeArticleLinkPopup);
document.getElementById('uplLinkAddBtn').addEventListener('click',confirmArticleLink);
var input=document.getElementById('uplLinkUrlInput');
input.addEventListener('keydown',function(e){
if(e.key==='Enter'){ e.preventDefault(); confirmArticleLink(); }
if(e.key==='Escape'){ e.preventDefault(); closeArticleLinkPopup(); }
});
input.addEventListener('input',function(){
input.classList.remove('upl-link-invalid');
var err=document.getElementById('uplLinkPopError'); if(err) err.style.display='none';
});
return pop;
}
function _uplLinkPopError(msg){
var err=document.getElementById('uplLinkPopError');
if(err){ err.textContent=msg?('❌ '+msg):''; err.style.display=msg?'block':'none'; }
}
function closeArticleLinkPopup(){
var pop=document.getElementById('uplLinkPopup');
if(pop) pop.style.display='none';
var ed=document.getElementById('oArticleEditor');
if(ed){
ed.focus();
if(_uplSavedLinkRange){
try{ var sel=window.getSelection(); sel.removeAllRanges(); sel.addRange(_uplSavedLinkRange); }catch(e){}
}
}
}
function addArticleLink(){
var ed=document.getElementById('oArticleEditor'); if(!ed) return;
var sel=window.getSelection();
var selected='', range=null;
if(sel&&sel.rangeCount){
var r=sel.getRangeAt(0);
if(ed.contains(r.commonAncestorContainer)&&!r.collapsed){
selected=sel.toString().trim();
if(selected) range=r.cloneRange();
}
}
_uplSavedLinkRange=range;
var pop=_uplEnsureLinkPopup();
var anchorBox=document.getElementById('uplLinkAnchorBox');
var input=document.getElementById('uplLinkUrlInput');
var addBtn=document.getElementById('uplLinkAddBtn');
anchorBox.textContent=selected||'No text selected';
anchorBox.classList.toggle('upl-link-anchor-empty',!selected);
input.value='';
input.classList.remove('upl-link-invalid');
addBtn.disabled=!selected;
_uplLinkPopError(selected?'':'Please select the anchor text in your article first, then click Add Link.');
pop.style.display='flex';
if(selected) setTimeout(function(){ input.focus(); },30);
}
function confirmArticleLink(){
var ed=document.getElementById('oArticleEditor'); if(!ed) return;
var input=document.getElementById('uplLinkUrlInput');
var norm=_uplNormUrl(input?input.value:'');
if(!_uplSavedLinkRange){
_uplLinkPopError('Please select the anchor text in your article first, then click Add Link.');
return;
}
if(!norm){
if(input){ input.classList.add('upl-link-invalid'); input.focus(); }
_uplLinkPopError('Please enter a valid link, starting with https://');
return;
}
_uplLinkPopError('');
_uplShowError('articleError','');
var pop=document.getElementById('uplLinkPopup');
if(pop) pop.style.display='none';
ed.focus();
var sel=window.getSelection();
sel.removeAllRanges();
sel.addRange(_uplSavedLinkRange);
_uplHistoryRecord();
var anchorText=sel.toString().trim();
var node=sel.anchorNode, existing=null;
while(node&&node!==ed){ if(node.nodeType===1&&node.tagName==='A'){ existing=node; break; } node=node.parentNode; }
var linkEl=null;
if(existing){
existing.setAttribute('href',norm);
linkEl=existing;
}else{
_uplHistorySuppressInput=true;
document.execCommand('createLink',false,norm);
_uplHistorySuppressInput=false;
var links=ed.querySelectorAll('a');
for(var i=0;i<links.length;i++){
if(links[i].getAttribute('href')===norm&&links[i].textContent.trim()===anchorText){ linkEl=links[i]; }
}
}
if(linkEl){
linkEl.setAttribute('target','_blank');
linkEl.setAttribute('rel','noopener');
linkEl.style.color='#2563eb';
linkEl.style.textDecoration='underline';
try{
var after=document.createRange();
after.setStartAfter(linkEl);
after.collapse(true);
sel.removeAllRanges();
sel.addRange(after);
}catch(e){}
}
_uplSavedLinkRange=null;
syncArticleEditor();
_uplHistoryRecord();
}
function _uplRenderImageList(){
var wrap=document.getElementById('articleImageList'); if(!wrap) return;
wrap.innerHTML=_orderArticleImages.map(function(im){
return '<span class="upl-image-chip"><img src="'+im.dataUrl+'" alt=""><span>'+escapeHtml(im.name)+'</span><button type="button" onclick="removeArticleImage(\''+im.id+'\')" aria-label="Remove image">×</button></span>';
}).join('');
}
function removeArticleImage(id){
var ed=document.getElementById('oArticleEditor');
var img=ed?ed.querySelector('img[data-upl-img="'+id+'"]'):null;
if(img){ removeArticleImageElement(img); return; }
_uplHistoryRecord();
_orderArticleImages=_orderArticleImages.filter(function(im){return im.id!==id;});
_uplRenderImageList(); syncArticleEditor();
_uplHistoryRecord();
}
function uploadArticleImages(input){
var files=Array.prototype.slice.call(input.files||[]); input.value='';
if(!files.length) return;
var ed=document.getElementById('oArticleEditor'); if(!ed) return;
_uplShowError('articleError','');
files.forEach(function(file){
if(_orderArticleImages.length>=5){ _uplShowError('articleError','You can upload up to 5 images in the article.'); return; }
if(!/^image\//.test(file.type)){ _uplShowError('articleError','“'+file.name+'” is not an image. Please upload JPG, PNG, WebP or GIF images only.'); return; }
if(file.size>8*1024*1024){ _uplShowError('articleError','“'+file.name+'” is too large. Please upload images under 8 MB.'); return; }
var reader=new FileReader();
reader.onload=function(){
var img=new Image();
img.onload=function(){
var max=1400, scale=Math.min(1,max/Math.max(img.width,img.height));
var canvas=document.createElement('canvas');
canvas.width=Math.max(1,Math.round(img.width*scale)); canvas.height=Math.max(1,Math.round(img.height*scale));
canvas.getContext('2d').drawImage(img,0,0,canvas.width,canvas.height);
var dataUrl=canvas.toDataURL('image/jpeg',0.82);
var id='img'+Date.now()+Math.floor(Math.random()*100000);
_uplHistoryRecord();
_orderArticleImages.push({id:id,name:file.name,dataUrl:dataUrl,size:100});
ed.focus();
_uplHistorySuppressInput=true;
document.execCommand('insertHTML',false,'<p><img data-upl-img="'+id+'" data-upl-size="100" width="100%" style="width:100%;height:auto;max-width:100%" src="'+dataUrl+'" alt="'+escapeHtml(file.name)+'"></p><p><br></p>');
_uplHistorySuppressInput=false;
_uplRenderImageList(); syncArticleEditor();
var newImg=ed.querySelector('img[data-upl-img="'+id+'"]'); if(newImg){ _uplDecorateArticleImage(newImg); selectArticleImage(newImg); }
_uplHistoryRecord();
};
img.onerror=function(){ _uplShowError('articleError','Could not read “'+file.name+'”. Please try another image.'); };
img.src=reader.result;
};
reader.readAsDataURL(file);
});
}

var _articleInputMode='text';
var _docCheck={status:'empty',key:'',name:'',links:[],text:'',html:'',error:''};
function switchArticleInput(mode){
_articleInputMode=(mode==='doc')?'doc':'text';
var tp=document.getElementById('uplArticleTextPanel'), dp=document.getElementById('uplArticleDocPanel');
var tt=document.getElementById('uplTabText'), dt=document.getElementById('uplTabDoc');
if(tp) tp.style.display=_articleInputMode==='text'?'block':'none';
if(dp) dp.style.display=_articleInputMode==='doc'?'block':'none';
if(tt){ tt.classList.toggle('sel',_articleInputMode==='text'); tt.setAttribute('aria-selected',_articleInputMode==='text'?'true':'false'); }
if(dt){ dt.classList.toggle('sel',_articleInputMode==='doc'); dt.setAttribute('aria-selected',_articleInputMode==='doc'?'true':'false'); }
_uplShowError('articleError','');
_uplRenderDocStatus();
}
function _uplDocStatusHtml(){
var allowed=_uplAllowedLinks(), n=_docCheck.links.length;
if(_docCheck.status==='checking') return {cls:'upl-doc-checking',html:'⏳ Checking your doc links…'};
if(_docCheck.status==='error') return {cls:'upl-doc-bad',html:'❌ '+escapeHtml(_docCheck.error||'We could not read this doc.')};
if(_docCheck.status==='done'){
if(allowed!==null&&n>allowed) return {cls:'upl-doc-bad',html:'❌ '+escapeHtml(_uplLinkLimitMessage(allowed,n))};
if(_placementType!=='write'){
var expectedPairs=_uplCompleteAnchorPairs();
if(!expectedPairs) return {cls:'upl-doc-checking',html:'Doc checked: <strong>'+n+' '+_uplLinkWord(n)+'</strong> found. Add the same anchor/link above.'};
var match=_uplAnchorLinkMatch(expectedPairs,_docCheck.links,'doc');
if(!match.ok) return {cls:'upl-doc-bad',html:'❌ '+escapeHtml(match.message)};
return {cls:'upl-doc-ok',html:'✅ Doc approved: <strong>'+n+' '+_uplLinkWord(n)+'</strong> found and matched.'};
}
return {cls:'upl-doc-ok',html:'✅ Doc approved: <strong>'+n+' '+_uplLinkWord(n)+'</strong> found.'};
}
return null;
}
function _uplRenderDocStatus(){
var el=document.getElementById('uplDocStatus'); if(!el) return;
if(_articleInputMode!=='doc'||_docCheck.status==='empty'){ el.style.display='none'; el.innerHTML=''; return; }
var r=_uplDocStatusHtml(); if(!r){ el.style.display='none'; return; }
el.className='upl-doc-status '+r.cls; el.innerHTML=r.html; el.style.display='block';
}
function _uplResetDocCheck(){
_docCheck={status:'empty',key:'',name:'',links:[],text:'',html:'',error:''};
var chip=document.getElementById('uplDocFileChip'); if(chip){ chip.style.display='none'; chip.innerHTML=''; }
var fi=document.getElementById('oArticleDocFile'); if(fi) fi.value='';
_uplRenderDocStatus();
}
function removeArticleDoc(){ _uplResetDocCheck(); _uplShowError('articleError',''); }
function _uplDocLinksFromHtml(html){
var doc=new DOMParser().parseFromString(String(html||''),'text/html');
var links=[];
doc.querySelectorAll('a[href]').forEach(function(a){
var href=_uplNormUrl(a.getAttribute('href')||'');
if(href) links.push({anchor:(a.textContent||'').trim()||href,link:href});
});
return {links:links,text:(doc.body?doc.body.innerText:'').trim()};
}
function _uplDocLinksFromText(text){
var links=[], seenText=String(text||'');
seenText.replace(/\[([^\]]+)\]\((https?:\/\/[^)\s]+)\)/g,function(m,anchor,url){
var href=_uplNormUrl(url); if(href) links.push({anchor:anchor.trim(),link:href}); return m;
});
var rest=seenText.replace(/\[([^\]]+)\]\((https?:\/\/[^)\s]+)\)/g,'$1');
var bare=rest.match(/https?:\/\/[^\s<>"')\]]+/g)||[];
bare.forEach(function(url){ var href=_uplNormUrl(url.replace(/[.,;:]$/,'')); if(href) links.push({anchor:href,link:href}); });
return links;
}
function _uplDocHtmlFromText(text,links){
var esc=function(t){ return escapeHtml(t); };
return String(text||'').split(/\n{2,}/).map(function(para){
var h=esc(para.trim()).replace(/\n/g,'<br>');
(links||[]).forEach(function(l){
var a=esc(l.anchor);
if(a&&a!==esc(l.link)&&h.indexOf(a)>=0&&h.indexOf('href=')<0) h=h.replace(a,'<a href="'+esc(l.link)+'" target="_blank" rel="noopener">'+a+'</button>');
});
return h?'<p>'+h+'</p>':'';
}).join('');
}
async function _uplUnzipEntry(buf,wanted){
var bytes=new Uint8Array(buf), view=new DataView(buf);
var eocd=-1;
for(var i=bytes.length-22;i>=Math.max(0,bytes.length-65558);i--){
if(view.getUint32(i,true)===0x06054b50){ eocd=i; break; }
}
if(eocd<0) throw new Error('notzip');
var count=view.getUint16(eocd+10,true), off=view.getUint32(eocd+16,true);
var dec=new TextDecoder('utf-8');
for(var n=0;n<count;n++){
if(view.getUint32(off,true)!==0x02014b50) break;
var method=view.getUint16(off+10,true);
var compSize=view.getUint32(off+20,true);
var nameLen=view.getUint16(off+28,true), extraLen=view.getUint16(off+30,true), commentLen=view.getUint16(off+32,true);
var localOff=view.getUint32(off+42,true);
var name=dec.decode(bytes.subarray(off+46,off+46+nameLen));
if(name===wanted){
var lNameLen=view.getUint16(localOff+26,true), lExtraLen=view.getUint16(localOff+28,true);
var start=localOff+30+lNameLen+lExtraLen;
var comp=bytes.subarray(start,start+compSize);
if(method===0) return comp.slice().buffer;
if(method===8){
if(typeof DecompressionStream==='undefined') throw new Error('nodecompress');
var stream=new Blob([comp]).stream().pipeThrough(new DecompressionStream('deflate-raw'));
return await new Response(stream).arrayBuffer();
}
throw new Error('badmethod');
}
off+=46+nameLen+extraLen+commentLen;
}
return null;
}
async function _uplParseDocx(buf){
var docBuf=await _uplUnzipEntry(buf,'word/document.xml');
if(!docBuf) throw new Error('This DOCX could not be read. Upload a valid .docx file.');
var relBuf=await _uplUnzipEntry(buf,'word/_rels/document.xml.rels');
var rels={};
if(relBuf){
var relDoc=new DOMParser().parseFromString(new TextDecoder('utf-8').decode(relBuf),'application/xml');
Array.prototype.slice.call(relDoc.getElementsByTagName('*')).forEach(function(el){
if(el.localName==='Relationship'){ var id=el.getAttribute('Id'), target=el.getAttribute('Target'); if(id&&target) rels[id]=target; }
});
}
var xml=new DOMParser().parseFromString(new TextDecoder('utf-8').decode(docBuf),'application/xml');
function nodeText(node){
var out='';
Array.prototype.slice.call(node.getElementsByTagName('*')).forEach(function(el){
if(el.localName==='t') out+=el.textContent||'';
else if(el.localName==='tab') out+=' ';
else if(el.localName==='br') out+='\n';
});
return out;
}
var links=[];
Array.prototype.slice.call(xml.getElementsByTagName('*')).forEach(function(el){
if(el.localName==='hyperlink'){
var rid=el.getAttribute('r:id')||el.getAttributeNS('http://schemas.openxmlformats.org/officeDocument/2006/relationships','id');
var href=_uplNormUrl(rid?rels[rid]:'');
var anchor=nodeText(el).trim();
if(href) links.push({anchor:anchor||href,link:href});
}
});
var paras=[];
Array.prototype.slice.call(xml.getElementsByTagName('*')).forEach(function(el){
if(el.localName==='p'){ var t=nodeText(el).trim(); if(t) paras.push(t); }
});
var text=paras.join('\n\n');
if(!links.length) links=_uplDocLinksFromText(text);
return {text:text,links:links,html:_uplDocHtmlFromText(text,links)};
}
async function _uplParseDocBuffer(name,buf){
var lower=String(name||'').toLowerCase();
if(/\.docx$/.test(lower)) return await _uplParseDocx(buf);
if(/\.doc$/.test(lower)) throw new Error('Old .doc files cannot be read. Save it as .docx and upload again.');
var text=new TextDecoder('utf-8').decode(buf);
if(/\.(html|htm)$/.test(lower)){
var parsed=_uplDocLinksFromHtml(text);
return {text:parsed.text,links:parsed.links,html:_uplSanitizeArticleHtml(text)};
}
var links=_uplDocLinksFromText(text);
return {text:text.trim(),links:links,html:_uplDocHtmlFromText(text,links)};
}
async function _uplCheckUploadedDoc(file){
_docCheck={status:'checking',key:'file:'+file.name+':'+file.size+':'+file.lastModified,name:file.name,links:[],text:'',html:'',error:''};
_uplRenderDocStatus();
try{
if(file.size>10*1024*1024) throw new Error('This doc is too large. Please upload an article doc under 10 MB.');
var parsed=await _uplParseDocBuffer(file.name,await file.arrayBuffer());
if(!parsed.text) throw new Error('No article text was found in this doc. Please upload the full article doc.');
_docCheck.status='done'; _docCheck.links=parsed.links; _docCheck.text=parsed.text; _docCheck.html=parsed.html; _docCheck.error='';
}catch(e){
_docCheck.status='error'; _docCheck.error=(e&&e.message&&!/notzip|nodecompress|badmethod/.test(e.message))?e.message:'We could not read this doc. Upload a valid DOCX, TXT, MD or HTML file.';
}
_uplRenderDocStatus();
return _docCheck;
}
function handleArticleDocFile(input){
var file=input&&input.files&&input.files[0]; if(!file) return;
var linkEl=document.getElementById('oArticleFileLink'); if(linkEl) linkEl.value='';
var chip=document.getElementById('uplDocFileChip');
if(chip){
chip.style.display='flex';
chip.className='upl-doc-chip';
chip.innerHTML='<span>📄 '+escapeHtml(file.name)+'</span><button type="button" onclick="removeArticleDoc()" aria-label="Remove doc">×</button>';
}
_uplShowError('articleError','');
_uplCheckUploadedDoc(file);
}
async function _uplCheckDocLink(link){
var key='link:'+link;
if(_docCheck.key===key&&(_docCheck.status==='done'||_docCheck.status==='error')) return _docCheck;
_docCheck={status:'checking',key:key,name:'',links:[],text:'',html:'',error:''};
_uplRenderDocStatus();
try{
var fetchUrl=link, name=link;
var g=link.match(/docs\.google\.com\/document\/d\/([a-zA-Z0-9_-]+)/);
if(g){ fetchUrl='https://docs.google.com/document/d/'+g[1]+'/export?format=html'; name='Google Doc'; }
var _ctl=(typeof AbortController!=='undefined')?new AbortController():null; var _tm=_ctl?setTimeout(function(){ try{_ctl.abort();}catch(e){} },15000):null; var res; try{ res=await fetch(fetchUrl,_ctl?{signal:_ctl.signal}:undefined); }finally{ if(_tm) clearTimeout(_tm); }
if(!res.ok) throw new Error('fetchfailed');
var buf=await res.arrayBuffer();
var parsed;
if(g||/\.html?($|\?)/i.test(link)){
var htmlText=new TextDecoder('utf-8').decode(buf);
var p=_uplDocLinksFromHtml(htmlText);
parsed={text:p.text,links:p.links,html:_uplSanitizeArticleHtml(htmlText)};
}else{
parsed=await _uplParseDocBuffer(link.split('?')[0],buf);
}
if(!parsed.text) throw new Error('empty');
_docCheck.status='done'; _docCheck.name=name; _docCheck.links=parsed.links; _docCheck.text=parsed.text; _docCheck.html=parsed.html; _docCheck.error='';
}catch(e){
_docCheck.status='error';
_docCheck.error='We could not read this doc link. Set sharing to “Anyone with the link can view”, or upload the DOCX.';
}
_uplRenderDocStatus();
return _docCheck;
}
async function _uplEnsureDocChecked(){
if(_docCheck.status==='done') return _docCheck;
if(_docCheck.status==='checking'){
for(var i=0;i<100&&_docCheck.status==='checking';i++) await new Promise(function(r){setTimeout(r,100);});
return _docCheck;
}
var fileEl=document.getElementById('oArticleFileLink');
var link=fileEl?_uplNormUrl(fileEl.value):'';
if(link) return await _uplCheckDocLink(link);
return _docCheck;
}
async function validateOrderDetails(){
var errors=[], firstBad=null;
function bad(el,msg){ _uplMarkInvalid(el,true); if(msg) errors.push(msg); if(!firstBad) firstBad=el; }
document.querySelectorAll('#orderModal .upl-invalid').forEach(function(el){ _uplMarkInvalid(el,false); });
_uplShowError('anchorError',''); _uplShowError('articleError',''); _uplShowError('orderFormError','');
var pairs=getAnchorPairs(), complete=[];
pairs.forEach(function(pr,i){
var hasA=!!pr.anchor, hasL=!!pr.link, norm=_uplNormUrl(pr.link);
if(hasA&&hasL&&norm) complete.push({anchor:pr.anchor,link:norm});
if(i===0){
if(!hasA) bad(pr.anchorEl,'Anchor text is required. Please add at least 1 anchor text.');
if(!hasL) bad(pr.linkEl,'Link is required. Please add the link for your anchor text.');
else if(!norm) bad(pr.linkEl,'Please enter a valid link for anchor 1, starting with https://');
} else if(hasA||hasL){
if(!hasA) bad(pr.anchorEl,'Anchor '+(i+1)+' is missing. Add the anchor text or remove this row.');
if(!hasL) bad(pr.linkEl,'Link '+(i+1)+' is missing. Add the link for this anchor or remove this row.');
else if(!norm) bad(pr.linkEl,'Please enter a valid link for anchor '+(i+1)+', starting with https://');
}
});
if(!complete.length && !errors.length) errors.push('Please add at least 1 anchor text with its link.');
var allowedLinks=_uplAllowedLinks();
var attemptedLinks=_uplAttemptedAnchorCount(pairs);
var articleLinks=(_placementType==='write')?0:(_articleInputMode==='doc'?(_docCheck.status==='done'?_docCheck.links.length:0):_uplArticleLinkCount());
if(allowedLinks!==null&&attemptedLinks>allowedLinks){
var pairLimitMsg=_uplLinkLimitMessage(allowedLinks,attemptedLinks);
var seenAttempted=0;
pairs.forEach(function(pr){
if(!(pr.anchor||pr.link)) return;
seenAttempted++;
if(seenAttempted>allowedLinks){
_uplMarkInvalid(pr.anchorEl,true);
_uplMarkInvalid(pr.linkEl,true);
if(!firstBad) firstBad=pr.anchorEl||pr.linkEl;
}
});
if(errors.indexOf(pairLimitMsg)<0) errors.push(pairLimitMsg);
}
var anchorMsgs=errors.slice();
if(anchorMsgs.length) _uplShowError('anchorError',anchorMsgs[0]);
if(_articleInputMode==='text'&&allowedLinks!==null&&articleLinks>allowedLinks){
var articleLimitMsg=_uplLinkLimitMessage(allowedLinks,articleLinks);
var articleWrap=document.getElementById('articleEditorWrap');
if(articleWrap) articleWrap.classList.add('upl-invalid-wrap');
if(!firstBad) firstBad=document.getElementById('oArticleEditor');
if(errors.indexOf(articleLimitMsg)<0) errors.push(articleLimitMsg);
_uplShowError('articleError',articleLimitMsg);
}
if(_placementType!=='write'){
var fileEl=document.getElementById('oArticleFileLink');
var rawFile=fileEl?fileEl.value.trim():'';
if(_articleInputMode==='text'){
var artText=getArticleData();
if(!artText.text){
var wrap=document.getElementById('articleEditorWrap'); if(wrap) wrap.classList.add('upl-invalid-wrap');
if(!firstBad) firstBad=document.getElementById('oArticleEditor');
var msg='Please paste your full article in the text box, or select Upload Doc above.';
if(errors.indexOf(msg)<0) errors.push(msg);
_uplShowError('articleError',msg);
} else {
var expectedTextPairs=(complete.length&&complete.length===attemptedLinks)?complete:null;
var textMatch=expectedTextPairs?_uplAnchorLinkMatch(expectedTextPairs,_uplArticleLinks(),'article'):null;
if(textMatch&&!textMatch.ok){
var wrap3=document.getElementById('articleEditorWrap'); if(wrap3) wrap3.classList.add('upl-invalid-wrap');
if(!firstBad) firstBad=document.getElementById('oArticleEditor');
if(errors.indexOf(textMatch.message)<0) errors.push(textMatch.message);
_uplShowError('articleError',textMatch.message);
} else { var wrap2=document.getElementById('articleEditorWrap'); if(wrap2) wrap2.classList.remove('upl-invalid-wrap'); }
}
} else {
if(rawFile&&!_uplNormUrl(rawFile)){
bad(fileEl,'Please enter a valid article file link, starting with https://');
_uplShowError('articleError','Please enter a valid article file link, starting with https://');
} else if(_docCheck.status!=='done'&&!rawFile){
var drop=document.getElementById('uplDocDrop'); if(drop) drop.classList.add('upl-invalid-wrap');
if(!firstBad) firstBad=drop;
var msg2='Please upload your article doc or paste the doc link.';
if(errors.indexOf(msg2)<0) errors.push(msg2);
_uplShowError('articleError',msg2);
} else {
var checked=await _uplEnsureDocChecked();
_uplRenderDocStatus();
if(checked.status!=='done'){
var badEl=rawFile?fileEl:document.getElementById('uplDocDrop');
if(badEl&&badEl.classList) badEl.classList.add('upl-invalid-wrap');
if(!firstBad) firstBad=badEl;
var msg3=checked.error||'We could not read this doc. Upload a valid DOCX file.';
if(errors.indexOf(msg3)<0) errors.push(msg3);
} else if(allowedLinks!==null&&checked.links.length>allowedLinks){
var docLimitMsg=_uplLinkLimitMessage(allowedLinks,checked.links.length);
if(errors.indexOf(docLimitMsg)<0) errors.push(docLimitMsg);
if(!firstBad) firstBad=document.getElementById('uplDocStatus')||document.getElementById('uplDocDrop');
} else {
var expectedDocPairs=(complete.length&&complete.length===attemptedLinks)?complete:null;
var docMatch=expectedDocPairs?_uplAnchorLinkMatch(expectedDocPairs,checked.links,'doc'):null;
if(docMatch&&!docMatch.ok){
if(errors.indexOf(docMatch.message)<0) errors.push(docMatch.message);
if(!firstBad) firstBad=document.getElementById('uplDocStatus')||document.getElementById('uplDocDrop');
}
}
}
}
}
if(errors.length){
_uplShowError('orderFormError',errors[0]);
if(firstBad){ try{firstBad.scrollIntoView({behavior:'smooth',block:'center'});}catch(e){} setTimeout(function(){try{firstBad.focus({preventScroll:true});}catch(e){}},250); }
return null;
}
return {pairs:complete, article:getArticleData()};
}
document.addEventListener('input',function(e){
if(e.target&&e.target.id==='oArticleEditor'){
_uplTrimEditorStart(e.target); _uplDecorateArticleImages(e.target); syncArticleEditor();
if(!_uplHistorySuppressInput&&!_uplHistoryRestoring&&e.inputType!=='historyUndo'&&e.inputType!=='historyRedo'){
if(_uplHistoryForceNext){ _uplHistoryForceNext=false; _uplHistoryRecord(); }
else _uplHistorySchedule('edit');
}
var _exp=_uplCompleteAnchorPairs();
if(_placementType!=='write'&&_articleInputMode==='text'&&_exp&&_uplAnchorLinkMatch(_exp,_uplArticleLinks(),'article').ok){
var _ae=document.getElementById('articleError');
if(_ae&&/Anchor\/link mismatch/.test(_ae.textContent||'')) _uplShowError('articleError','');
var _aw=document.getElementById('articleEditorWrap'); if(_aw) _aw.classList.remove('upl-invalid-wrap');
}
}
if(e.target&&e.target.classList&&(e.target.classList.contains('upl-anchor-input')||e.target.classList.contains('upl-link-input'))){
_uplRenderDocStatus();
var _exp2=_uplCompleteAnchorPairs();
if(_placementType!=='write'&&_exp2){
var _actual=(_articleInputMode==='doc'&&_docCheck.status==='done')?_docCheck.links:_uplArticleLinks();
if(_uplAnchorLinkMatch(_exp2,_actual,_articleInputMode==='doc'?'doc':'article').ok){
var _ae2=document.getElementById('articleError');
if(_ae2&&/Anchor\/link mismatch/.test(_ae2.textContent||'')) _uplShowError('articleError','');
var _aw2=document.getElementById('articleEditorWrap'); if(_aw2) _aw2.classList.remove('upl-invalid-wrap');
}
}
}
if(e.target&&e.target.closest&&e.target.closest('#orderModal')){
if(e.target.classList.contains('upl-invalid')&&e.target.value.trim()) _uplMarkInvalid(e.target,false);
_uplClearLinkLimitErrorIfFixed();
var wrap=document.getElementById('articleEditorWrap');
if(wrap&&e.target.id==='oArticleFileLink'&&e.target.value.trim()) wrap.classList.remove('upl-invalid-wrap');
if(e.target.id==='oArticleFileLink'&&_docCheck.key.indexOf('link:')===0){ _docCheck={status:'empty',key:'',name:'',links:[],text:'',html:'',error:''}; _uplRenderDocStatus(); }
if(e.target.id==='oArticleFileLink'){ clearTimeout(window._uplDocLinkTimer); var _dlv=e.target.value; window._uplDocLinkTimer=setTimeout(function(){ var _n=_uplNormUrl(_dlv); if(_n&&_articleInputMode==='doc') _uplCheckDocLink(_n); },800); }
}
});
document.addEventListener('paste',function(e){
var ed=document.getElementById('oArticleEditor');
if(!ed||!e.target||!(e.target===ed||ed.contains(e.target))) return;
var html=e.clipboardData?e.clipboardData.getData('text/html'):'';
_uplHistoryRecord();
if(html){ e.preventDefault(); _uplHistorySuppressInput=true; document.execCommand('insertHTML',false,_uplSanitizeArticleHtml(html)); _uplHistorySuppressInput=false; _uplTrimEditorStart(ed); _uplDecorateArticleImages(ed); syncArticleEditor(); _uplHistoryRecord(); }
else _uplHistoryForceNext=true;
});
function initPlacementPrices(keepForm){
var site = selectedSite;
if(!site) return;
var basePrice = selectedPrice || site.gP || 0;
var writePrice = Math.round(basePrice * 1.35); // 35% more for writing
var pubPriceEl = document.getElementById('price-publish');
var writePriceEl = document.getElementById('price-write');
if(pubPriceEl) pubPriceEl.textContent = '$' + basePrice;
if(writePriceEl) writePriceEl.textContent = '$' + writePrice + ' (includes writing)';
if(keepForm){ updateOrderTotal(); return; }
// Reset to publish-only by default
selectPlacement('publish');
// Reset anchor+link pairs and article editor
var anchorPairs = document.getElementById('anchorPairs');
if(anchorPairs) anchorPairs.innerHTML = '<div class="upl-anchor-pair">'+_uplPairRow(1,false)+'</div>';
_uplRenumberPairs();
_uplUpdateAnchorLimitNote();
_orderArticleImages = [];
var _ed=document.getElementById('oArticleEditor'); if(_ed) _ed.innerHTML=''; clearArticleImageSelection();
var _fl=document.getElementById('oArticleFileLink'); if(_fl) _fl.value='';
_uplResetDocCheck(); switchArticleInput('text');
_uplRenderImageList(); syncArticleEditor();
_uplHistoryReset();
_uplShowError('anchorError',''); _uplShowError('articleError',''); _uplShowError('orderFormError','');
document.querySelectorAll('#orderModal .upl-invalid').forEach(function(el){_uplMarkInvalid(el,false);});
var _wrap=document.getElementById('articleEditorWrap'); if(_wrap)_wrap.classList.remove('upl-invalid-wrap');
}
function updateOrderTotal(){
var site = selectedSite;
if(!site) return;
var basePrice = selectedPrice || site.gP || 0;
var total = _placementType === 'write' ? Math.round(basePrice * 1.35) : basePrice;
var el = document.getElementById('mTotal');
if(el) el.textContent = '$' + total;
}
function submitOrder_old_replaced(){
var url=document.getElementById('oUrl').value.trim();
var anchor=document.getElementById('oAnchor').value.trim();
if(!url){ showToast('⚠️ Please enter your target URL'); return; }
if(!anchor){ showToast('⚠️ Please enter anchor text'); return; }
var orders=JSON.parse(localStorage.getItem('uplyncio_buyer_orders')||'[]');
var id=window.UplOrderId?UplOrderId.localNext():('UPL-'+new Date().getFullYear()+'-10483');
orders.push({id,order_id:id,tracking_id:id,site:selectedSite.url,svc:selectedSvcType,price:selectedPrice,url,anchor,
kw:document.getElementById('oKeywords').value,
note:document.getElementById('oInstructions').value,
status:'Pending',date:new Date().toISOString()});
localStorage.setItem('uplyncio_buyer_orders',JSON.stringify(orders));
closeModal();
var totalDays = Math.min(10, selectedSite.tat||7);
var delivDays = Math.max(1, totalDays-3);
showToast('✅ Order placed! Order ID: '+id+' · Publisher has 3 days to accept, '+delivDays+' days to deliver');
}
function showToast(msg){
var t=document.getElementById('toast');
t.innerHTML=msg; t.classList.add('show');
setTimeout(function(){ t.classList.remove('show'); },4000);
}
function toast(msg, color){
var t=document.getElementById('toast');
if(!t) return;
t.innerHTML=msg;
t.style.background = color||'#1a202c';
t.classList.add('show');
setTimeout(function(){ t.classList.remove('show'); t.style.background=''; },4000);
}
// ═══════════════════════════════════
// AUTH HELPERS
// ═══════════════════════════════════
// Signed-in buyer check used by the public-preview gates below.
function isBuyerSignedIn(){
try{
var user = JSON.parse(localStorage.getItem('uplyncio_user')||'null');
return localStorage.getItem('uplyncio_loggedIn')==='1'
&& !!localStorage.getItem('uplyncio_currentUid')
&& !!user && user.role!=='publisher'
&& !!(user.verified || user.email_verified);
}catch(e){ return false; }
}
// Order / cart / checkout / private pages call this first: signed-out
// visitors get the login modal on this page (no homepage bounce).
function requireBuyerLogin(){
if(isBuyerSignedIn()) return true;
openLogin();
return false;
}
function openBuyerSignup(){ window._selectedRole='buyer'; openSignup(); }
function openSignup(){
window._selectedRole='buyer';
var m=document.getElementById('signupModal');
if(m){ m.style.display='flex'; document.body.style.overflow='hidden'; }
var _sb=document.getElementById('signupCompleteBtn'); if(_sb){_sb.disabled=false;_sb.textContent='Next →';}
var _se=document.getElementById('su2Err'); if(_se){_se.style.display='none';_se.textContent='';}
var _ce=document.getElementById('buyerCaptchaErr'); if(_ce)_ce.style.display='none';
if(typeof renderBuyerTurnstile==='function') renderBuyerTurnstile();
}
function openLogin(){
var m=document.getElementById('loginModal');
if(m){ m.style.display='flex'; document.body.style.overflow='hidden'; }
var ei=document.getElementById('loginEmail'), pi=document.getElementById('loginPass');
if(ei) ei.value=''; if(pi) pi.value='';
}
function closeLogin(){
var m=document.getElementById('loginModal');
if(m){ m.style.display='none'; document.body.style.overflow=''; }
}
function closeSignup(){
var m=document.getElementById('signupModal');
if(m){ m.style.display='none'; document.body.style.overflow=''; }
}
function openSignupStep2(role){
window._selectedRole=role||'buyer';
var rm=document.getElementById('roleModal'); if(rm) rm.style.display='none';
var m=document.getElementById('signupStep2Modal');
if(m){ m.style.display='flex'; document.body.style.overflow='hidden'; }
}
function closeSignupStep2(){
var m=document.getElementById('signupStep2Modal');
if(m){ m.style.display='none'; document.body.style.overflow=''; }
}
function closeRoleModal(){
var m=document.getElementById('roleModal');
if(m){ m.style.display='none'; document.body.style.overflow=''; }
}
function onBuyerLogin(user){
// Show verified badge if earned
var verBadge = document.getElementById('navVerifiedBadge');
if(verBadge) verBadge.style.display = user.buyerVerified ? 'inline' : 'none';
var menuBadge = document.getElementById('buyerVerifiedBadge');
if(menuBadge) menuBadge.style.display = user.buyerVerified ? 'inline' : 'none';
var crownBadge = document.getElementById('navCrownBadge');
if(crownBadge) crownBadge.style.display = user.buyerVerified ? 'inline' : 'none';
document.getElementById('guestNav').style.display='none';
var un=document.getElementById('userNav'); un.style.display='flex';
var av=document.getElementById('navAvatar');
if(av) av.textContent=(user.name||'B').charAt(0).toUpperCase();
var em=document.getElementById('buyerMenuEmail');
if(em) em.textContent=user.email||'—';
}
// ── ROLE GUARD: signed-in buyers get their dashboard; everyone else
// (signed out or unverified) gets the public marketplace preview ──
(function(){
try{
var loggedIn = localStorage.getItem('uplyncio_loggedIn');
var user = JSON.parse(localStorage.getItem('uplyncio_user')||'null');
var uid = localStorage.getItem('uplyncio_currentUid');
if(loggedIn==='1' && user && uid && user.role==='publisher'){
window.location.replace('publisher.html');
return;
}
if(isBuyerSignedIn()){
onBuyerLogin(user);
} else {
// Public preview: guest nav only — balance, profile, notifications
// and orders stay hidden until the visitor signs in.
var gn = document.getElementById('guestNav'); if(gn) gn.style.display='flex';
var un = document.getElementById('userNav'); if(un) un.style.display='none';
}
}catch(e){ /* preview stays visible on storage errors */ }
})();
// ── BALANCE PAGE ──
var _txFilter = 'all';
function openBalancePage(){
if(!requireBuyerLogin()) return;
var tk=document.getElementById('verifiedTicker'); if(tk) tk.style.display='none';
saveBuyerState('balance');
document.getElementById('balanceModal').style.display='flex';
document.body.style.overflow='hidden';
updateBalanceDisplay();
renderTxHistory();
}
function closeBalancePage(){
var tk=document.getElementById('verifiedTicker'); if(tk) tk.style.display='block';
saveBuyerState('browse');
try{if(location.hash==='#balance')history.replaceState(null,'',location.pathname+location.search);}catch(e){}
document.getElementById('balanceModal').style.display='none';
document.body.style.overflow='';
}
function updateBalanceDisplay(){
var orders = JSON.parse(localStorage.getItem('uplyncio_buyer_orders')||'[]');
var reserved = orders.filter(function(o){ return o.status==='Pending'||o.status==='In Progress'; })
.reduce(function(s,o){ return s+parseFloat(o.price||0); },0);
function fmtBal(n){
var s=n.toFixed(2).split('.');
return '<span style="font-size:16px;color:#94a3b8">$</span>'+s[0]+'<span style="font-size:16px;color:#94a3b8">.'+s[1]+'</span>';
}
var mainEl=document.getElementById('bMainBal'); if(mainEl) mainEl.innerHTML=fmtBal(0);
var resEl=document.getElementById('bResBal'); if(resEl) resEl.innerHTML=fmtBal(reserved);
var bonEl=document.getElementById('bBonusBal'); if(bonEl) bonEl.innerHTML=fmtBal(0);
}
function filterTx(btn, type){
_txFilter = type;
document.querySelectorAll('.tx-filter').forEach(function(b){ b.classList.remove('active'); });
btn.classList.add('active');
renderTxHistory();
}
function renderTxHistory(){
var list = document.getElementById('txList');
if(!list) return;
var search = (document.getElementById('txSearch')||{value:''}).value.toLowerCase();
// Get buyer orders as transactions
var orders = JSON.parse(localStorage.getItem('uplyncio_buyer_orders')||'[]');
var txs = orders.map(function(o){
return {
type:'order', date:o.date, 
desc:'Order placed for <strong>'+o.site+'</strong> · Order ID: '+o.id,
amount: -parseFloat(o.price||0),
balance: 0
};
});
// Filter
txs = txs.filter(function(t){
if(_txFilter!=='all' && t.type!==_txFilter) return false;
if(search && JSON.stringify(t).toLowerCase().indexOf(search)<0) return false;
return true;
});
if(!txs.length){
list.innerHTML='<div style="text-align:center;padding:40px 20px;color:#94a3b8">'
+'<div style="font-size:36px;margin-bottom:12px;opacity:.3">📋</div>'
+'<div style="font-size:14px;font-weight:600">No transactions yet</div>'
+'<div style="font-size:12px;margin-top:4px">Add funds or place an order to see history</div>'
+'</div>';
return;
}
list.innerHTML = txs.map(function(t){
var dt = new Date(t.date);
var dateStr = dt.toLocaleDateString('en-US',{month:'short',day:'numeric',year:'numeric'});
var amtCol = t.amount>=0?'#16a34a':'#ef4444';
var amtStr = (t.amount>=0?'+':'')+t.amount.toFixed(2);
return '<div class="tx-row">'
+'<div style="font-size:12px;color:#64748b">'+dateStr+'</div>'
+'<div style="font-size:12.5px;color:#374151;line-height:1.4">'+t.desc+'</div>'
+'<div style="font-size:13px;font-weight:700;color:'+amtCol+';text-align:right">'+amtStr+'</div>'
+'<div style="font-size:13px;font-weight:600;color:#374151;text-align:right">$'+Math.max(0,t.balance).toFixed(2)+'</div>'
+'</div>';
}).join('');
}
var _afMethod = 'usdt';
var _afAmt = 100;
function openAddFunds(){
if(!requireBuyerLogin()) return;
/* Top Up is a transient popup, not a page: never save it for refresh-restore.
   Underlying buyer state (browse/orders/balance) stays as-is. */
document.getElementById('addFundsModal').style.display='flex';
document.body.style.overflow='hidden';
updateAFSummary();
}
function closeAddFunds(){
try{var _h=(location.hash||'').toLowerCase();if(_h==='#add-funds'||_h==='#addfunds')history.replaceState(null,'',location.pathname+location.search);}catch(e){}
document.getElementById('addFundsModal').style.display='none';
document.body.style.overflow='';
}
function selectAFMethod(el, method){
_afMethod = method;
document.querySelectorAll('.af-method').forEach(function(e){ e.classList.remove('sel'); });
el.classList.add('sel');
updateAFSummary();
}
function selectAFAmt(el, amt){
document.querySelectorAll('.af-amt').forEach(function(e){ e.classList.remove('sel'); });
el.classList.add('sel');
var customWrap = document.getElementById('afCustomWrap');
if(amt===0){
customWrap.style.display='block';
_afAmt = parseFloat(document.getElementById('afCustomAmt').value)||0;
} else {
customWrap.style.display='none';
_afAmt = amt;
}
updateAFSummary();
}
function updateAFSummary(){
var customInp = document.getElementById('afCustomAmt');
if(customInp && document.getElementById('afCustomWrap') && document.getElementById('afCustomWrap').style.display!=='none'){
_afAmt = parseFloat(customInp.value)||0;
}
// 6% buyer payment fee when adding funds
var method = _afMethod || 'usdt';
var fee = parseFloat((_afAmt * 0.06).toFixed(2));
var totalCharge = _afAmt + fee;
_afTotal = totalCharge;
// Update UI
var bonusRow = document.getElementById('afBonusRow');
if(bonusRow) bonusRow.style.display = 'none';
var taxRow = document.getElementById('afTaxRow');
if(taxRow) taxRow.style.display = fee > 0 ? 'flex' : 'none';
var el1=document.getElementById('afSumAmt'); if(el1) el1.textContent='$'+_afAmt.toFixed(2);
var el2=document.getElementById('afSumBonus'); if(el2) el2.textContent='+$0.00';
var el3=document.getElementById('afSumTax'); if(el3) el3.textContent='+$'+fee.toFixed(2);
var el4=document.getElementById('afSumTotal'); if(el4) el4.textContent='$'+totalCharge.toFixed(2);
var el5=document.getElementById('afSumCredit'); if(el5) el5.textContent='$'+_afAmt.toFixed(2);
var taxNote = document.getElementById('afTaxNote');
if(taxNote) taxNote.textContent = 'Buyer payment fee: 6%';
var payBtn = document.getElementById('afPayBtn');
if(payBtn) payBtn.innerHTML = method==='usdt' ? '🪙 Pay $'+totalCharge.toFixed(2)+' USDT — Get $'+_afAmt.toFixed(2)+' credited' : '💳 Pay with PayPal — $'+totalCharge.toFixed(2);
}
function notifyPaymentEvent(ok,amount,method,reason,txn,status){
try{
var u=JSON.parse(localStorage.getItem('uplyncio_user')||'{}');
var bal=parseFloat(localStorage.getItem('uplyncio_balance')||'0');
var _fee=Number(amount||0)*0.06;var d={name:u.name||'Buyer',buyer_email:u.email||'',invoice_id:'INV-'+Date.now().toString(36).toUpperCase(),amount:'$'+Number(amount||0).toFixed(2),fee:'$'+_fee.toFixed(2),total:'$'+(Number(amount||0)+_fee).toFixed(2),balance:'$'+(ok?bal+Number(amount||0):bal).toFixed(2),method:method||'USDT TRC20',reason:reason||'—',transaction_id:txn||'—',date:new Date().toLocaleString('en-GB'),status:status||(ok?'Received — verification pending':'Failed')};
if(window.UplyncioEmail){
 if(u.email)UplyncioEmail.queue(ok?'payment_added_success':'payment_failed',u.email,d);
 UplyncioEmail.queue('admin_payment_alert',UplyncioEmail.adminEmail,d);
}
}catch(e){}
}
function submitAddFunds(){
if(_afAmt < 10){ notifyPaymentEvent(false,_afAmt,_afMethod==='paypal'?'PayPal':'USDT TRC20','Amount is below the minimum top-up of $10. Please add $10 or more.','—','Failed'); document.getElementById('afPayErr').innerHTML='<span style="color:#ef4444;font-size:12px;font-weight:600">⚠️ Minimum top-up is $10</span>'; return; }
if(_afMethod === 'paypal'){
notifyPaymentEvent(false,_afAmt,'PayPal','PayPal is not available yet (coming soon). Please use USDT TRC20 to add funds.','—','Failed');
document.getElementById('afPayErr').innerHTML='<span style="color:#ef4444;font-size:12px;font-weight:600">⚠️ PayPal is coming soon! Please select USDT TRC20 to proceed.</span>';
return;
}
document.getElementById('afPayErr').innerHTML='';
if(_afMethod === 'usdt'){
closeAddFunds();
var usdtAddr = 'TSuGGoDjDkRxaYrunyHSSZJt9HZuT6QwZ6';
var total = _afTotal || _afAmt;
var old = document.getElementById('usdtPayModal'); if(old) old.remove();
var m = document.createElement('div');
m.id = 'usdtPayModal';
m.onclick = function(e){ if(e.target===m) m.remove(); };
m.style.cssText = 'position:fixed;inset:0;background:rgba(0,0,0,.6);z-index:10001;display:flex;align-items:center;justify-content:center;backdrop-filter:blur(6px);padding:20px';
m.innerHTML = '<div style="background:#fff;border-radius:16px;width:100%;max-width:460px;box-shadow:0 16px 60px rgba(0,0,0,.15);max-height:85vh;overflow-y:auto">'
+'<div style="padding:16px 20px 0;display:flex;align-items:flex-start;justify-content:space-between"><div><div style="font-family:Manrope,sans-serif;font-size:20px;font-weight:800;color:#1a202c">🪙 Pay with USDT</div><div style="font-size:13px;color:#64748b;margin-top:4px">Send exact amount via TRC20 network</div></div><button onclick="document.getElementById(\'usdtPayModal\').remove()" style="width:32px;height:32px;border-radius:8px;border:1px solid #e2e8f0;background:#f8faff;cursor:pointer;font-size:16px;color:#64748b;display:flex;align-items:center;justify-content:center;flex-shrink:0">✕</button></div>'
+'<div style="padding:14px 20px 20px">'
+'<div style="background:#f0fdf4;border:1px solid #bbf7d0;border-radius:12px;padding:16px;text-align:center;margin-bottom:16px">'
+'<div style="font-size:11px;font-weight:700;color:#16a34a;text-transform:uppercase;letter-spacing:1px;margin-bottom:4px">Amount to Send</div>'
+'<div style="font-family:Manrope,sans-serif;font-size:32px;font-weight:800;color:#0f172a">$'+total.toFixed(2)+' <span style="font-size:14px;color:#64748b;font-weight:600">USDT</span></div>'
+'</div>'
+'<div style="margin-bottom:16px">'
+'<div style="font-size:11px;font-weight:700;color:#374151;text-transform:uppercase;letter-spacing:1px;margin-bottom:6px">TRC20 Wallet Address</div>'
+'<div style="background:#f8faff;border:1.5px solid #e2e8f0;border-radius:10px;padding:12px;display:flex;align-items:center;gap:8px">'
+'<code style="flex:1;font-size:12px;word-break:break-all;color:#0f172a;font-weight:600" id="usdtAddrText">'+usdtAddr+'</code>'
+'<button onclick="navigator.clipboard.writeText(\''+usdtAddr+'\');this.textContent=\'✓ Copied\';var b=this;setTimeout(function(){b.textContent=\'Copy\'},2000)" style="background:#4f7cff;color:#fff;border:none;border-radius:6px;padding:6px 14px;font-size:12px;font-weight:700;cursor:pointer;white-space:nowrap">Copy</button>'
+'</div>'
+'</div>'
+'<div style="background:#fffbeb;border:1px solid #fde68a;border-radius:10px;padding:12px;margin-bottom:16px">'
+'<div style="font-size:12px;color:#92400e;line-height:1.6">'
+'⚠️ <strong>Important:</strong><br>'
+'• Send only <strong>USDT</strong> on <strong>TRC20</strong> network<br>'
+'• Send exact amount: <strong>$'+total.toFixed(2)+'</strong><br>'
+'• After sending, share the <strong>transaction hash (TxID)</strong> below<br>'
+'• Funds will be credited within <strong>10-30 minutes</strong> after confirmation'
+'</div></div>'
+'<div style="margin-bottom:14px">'
+'<label style="font-size:11px;font-weight:700;color:#374151;text-transform:uppercase;display:block;margin-bottom:4px">Transaction Hash (TxID)</label>'
+'<input id="usdtTxHash" type="text" placeholder="Paste your TxID here after sending" style="width:100%;padding:11px 14px;border:1.5px solid #e2e8f0;border-radius:10px;font-size:13px;font-family:inherit;outline:none;box-sizing:border-box" onfocus="this.style.borderColor=\'#4f7cff\'" onblur="this.style.borderColor=\'#e2e8f0\'">'
+'</div>'
+'<div style="margin-bottom:14px">'
+'<label style="font-size:11px;font-weight:700;color:#374151;text-transform:uppercase;display:block;margin-bottom:4px">Payment Screenshot (Proof)</label>'
+'<div style="border:1.5px dashed #e2e8f0;border-radius:10px;padding:14px;text-align:center;cursor:pointer;transition:all .2s" onclick="document.getElementById(\'usdtProofFile\').click()" onmouseover="this.style.borderColor=\'#4f7cff\';this.style.background=\'#f8faff\'" onmouseout="this.style.borderColor=\'#e2e8f0\';this.style.background=\'#fff\'">'
+'<div id="usdtProofPreview" style="font-size:12px;color:#94a3b8">📸 Click to upload screenshot</div>'
+'<input type="file" id="usdtProofFile" accept="image/*" style="display:none" onchange="var f=this.files[0];if(f){document.getElementById(\'usdtProofPreview\').innerHTML=\'✅ \'+f.name;}">'
+'</div></div>'
+'<button onclick="submitUsdtPayment('+total+')" style="width:100%;padding:13px;background:linear-gradient(135deg,#16a34a,#059669);color:#fff;border:none;border-radius:10px;font-size:14px;font-weight:700;cursor:pointer;font-family:inherit">✅ I\'ve Sent the Payment</button>'
+'<div style="text-align:center;font-size:11px;color:#94a3b8;margin-top:10px">Need help? Email <a href="mailto:info@uplyncio.com" style="color:#4f7cff">info@uplyncio.com</a></div>'
+'</div></div>';
document.body.appendChild(m);
} else {
notifyPaymentEvent(false,_afAmt,_afMethod||'Selected method','This payment method is not available yet (coming soon). Please use USDT TRC20 to add funds.','—','Failed');
document.getElementById('afPayErr').innerHTML='<span style="color:#ef4444;font-size:12px;font-weight:600">⚠️ This payment method is coming soon! Please use USDT TRC20.</span>';
}
}
function submitUsdtPayment(amount){
var txHash = document.getElementById('usdtTxHash').value.trim();
if(!txHash || txHash.length < 10){ notifyPaymentEvent(false,amount,'USDT TRC20','Invalid or missing transaction hash (TxID). Please paste the correct TxID from your wallet after sending USDT on TRC20.','—','Failed'); showToast('⚠️ Please enter a valid transaction hash'); return; }
var user = JSON.parse(localStorage.getItem('uplyncio_user')||'{}');
// Send notification email to admin
fetch('/api/auth', {method:'POST', headers:{'Content-Type':'application/json'}, body:JSON.stringify({
action:'send_message_notif', to:'info@uplyncio.com', name:'Admin',
from: user.name||'Buyer', role:'buyer',
orderId:'USDT-'+Date.now(), siteUrl:'Payment: $'+amount+' USDT | TxID: '+txHash
})}).catch(function(){});
notifyPaymentEvent(true,_afAmt||amount,'USDT TRC20','—',txHash,'Received — verification pending (10-30 minutes)');
document.getElementById('usdtPayModal').remove();
showToast('✅ Payment submitted! Funds will be credited within 10-30 minutes after verification.');
}
function toggleBuyerMenu(){
var m = document.getElementById('buyerMenu');
if(!m) return;
if(m.style.display==='none'){
m.style.display='block';
// Set email
try{
var user=JSON.parse(localStorage.getItem('uplyncio_user')||'null');
var el=document.getElementById('buyerMenuEmail');
if(el && user) el.textContent=user.email||'—';
}catch(e){}
// Close on outside click
setTimeout(function(){
document.addEventListener('click', closeBuyerMenuOutside);
},10);
} else {
m.style.display='none';
}
}
function closeBuyerMenu(){
var m=document.getElementById('buyerMenu');
if(m) m.style.display='none';
document.removeEventListener('click', closeBuyerMenuOutside);
}
function closeBuyerMenuOutside(e){
var menu=document.getElementById('buyerMenu');
var avatar=document.getElementById('navAvatar');
if(menu && !menu.contains(e.target) && e.target!==avatar){
closeBuyerMenu();
}
}
function buyerLogout(){
closeBuyerMenu();
localStorage.removeItem('uplyncio_loggedIn');
localStorage.removeItem('uplyncio_currentUid');
localStorage.removeItem('uplyncio_user');
localStorage.removeItem('uplyncio_access_token');
localStorage.removeItem('uplyncio_refresh_token');
if(window.UplAccountGuard)UplAccountGuard.clear();
window.location.href='/';
}
function toggleSave(idx,btn){
if(!requireBuyerLogin()) return;
var site=filteredSites[idx]; if(!site) return;
var key='saved_'+site.url;
if(localStorage.getItem(key)==='1'){
localStorage.removeItem(key);
var sv=JSON.parse(localStorage.getItem('uplyncio_saved_sites')||'[]');
sv=sv.filter(function(s){return s.url!==site.url;});
localStorage.setItem('uplyncio_saved_sites',JSON.stringify(sv));
updateCartNav();
if(btn) btn.innerHTML='♡';
showToast('Removed from saved');
} else {
localStorage.setItem(key,'1');
var sv=JSON.parse(localStorage.getItem('uplyncio_saved_sites')||'[]');
sv=sv.filter(function(s){return s.url!==site.url;});
sv.push({url:site.url,da:site.da,dr:site.dr,traffic:site.traffic,cats:site.cats,price:site.gP,gP:site.gP,wP:site.wP,liP:site.liP,liOk:site.liOk,linkType:site.linkType,country:site.country,lang:site.lang,tat:site.tat,tatLabel:site.tatLabel,maxL:site.maxL,req:site.req,keywords:site.keywords,sampleUrl:site.sampleUrl,domainAge:site.domainAge,minWords:site.minWords,pub:site.pub,role:site.role,publisherName:site.publisherName,publisherUid:site.publisherUid||site._uid||'',publisherEmail:site.publisherEmail||'',isTeamSite:site.isTeamSite,savedAt:new Date().toISOString()});
localStorage.setItem('uplyncio_saved_sites',JSON.stringify(sv));
updateCartNav();
if(btn) btn.innerHTML='❤️';
showToast('❤️ Saved! <a href="cart.html#saved" style="color:#4f7cff;font-weight:700;text-decoration:none">View →</a>');
}
updateCartNav();
}
// ── CONTENT PURCHASE ──
var _cpType = 'Blog Post';
var _cpDeadline = '5 days';
var _cpPrices = {'500 words':20,'750 words':28,'1,000 words':35,'1,500 words':48,'2,000 words':60,'2,500 words':72,'3,000+ words':90};
// ── MY ORDERS ──
var _ordersFilter = 'all';
function openOrdersPage(){
if(!requireBuyerLogin()) return;
if(typeof closeBuyerMobileMenu==='function') closeBuyerMobileMenu();
var tk=document.getElementById('verifiedTicker'); if(tk) tk.style.display='none';
saveBuyerState('orders');
var modal = document.getElementById('ordersModal');
if(!modal){
modal = document.createElement('div');
modal.id = 'ordersModal';
modal.style.cssText = 'display:none;position:fixed;inset:0;z-index:10080;align-items:flex-start;justify-content:center;overflow-y:auto';
modal.innerHTML = '<div class="ord-sheet">'
+ '<div class="ord-head"><div><div class="ord-title">📦 My Orders</div><div class="ord-sub">Track every order — running, live, completed and rejected</div></div>'
+ '<button class="ord-close" onclick="closeOrdersPage()" aria-label="Close orders">✕</button></div>'
+ '<div class="ord-menubar"><button type="button" class="ord-menu-btn" aria-label="Open menu" aria-expanded="false" onclick="toggleOrdersMenu(this)">\u2630</button><div class="ord-menu-title"><strong>Menu</strong><span>\ud83d\udce6 My Orders \u00b7 All options</span></div><button type="button" class="ord-menu-close" onclick="closeOrdersPage()" aria-label="Close orders">\u2715</button></div>'
+ '<aside class="ord-side" id="ordersSide" aria-label="Order options"></aside>'
+ '<div class="ord-search"><input id="ordersSearch" type="text" placeholder="🔍 Search by Order ID (UPL-2026-…) or site" oninput="renderOrders()"></div>'
+ '<div id="ordersList"></div>'
+ '</div>';
document.body.appendChild(modal);
modal.addEventListener('click',function(e){ if(e.target===modal) closeOrdersPage(); });
}
if(!modal.querySelector('.ord-side')){ modal.remove(); return openOrdersPage(); }
var _ordSheet=modal.querySelector('.ord-sheet'); if(_ordSheet) _ordSheet.classList.remove('menu-open');
document.body.classList.add('upl-orders-open');
modal.style.display='flex';
document.body.style.overflow='hidden';
renderOrders();
}
function closeOrdersPage(){
document.body.classList.remove('upl-orders-open');
var _cs=document.querySelector('#ordersModal .ord-sheet'); if(_cs) _cs.classList.remove('menu-open');
var tk=document.getElementById('verifiedTicker'); if(tk) tk.style.display='block';
saveBuyerState('browse');
var modal=document.getElementById('ordersModal');
if(modal) modal.style.display='none';
document.body.style.overflow='';
}
function filterOrders(btn, status){
_ordersFilter = status;
var _fs=document.querySelector('#ordersModal .ord-sheet'); if(_fs) _fs.classList.remove('menu-open');
renderOrders();
}
function toggleOrdersMenu(btn){
var sheet=document.querySelector('#ordersModal .ord-sheet'); if(!sheet) return;
var open=!sheet.classList.contains('menu-open');
sheet.classList.toggle('menu-open',open);
var b=(btn&&btn.classList&&btn.classList.contains('ord-menu-btn'))?btn:sheet.querySelector('.ord-menu-btn');
if(b) b.setAttribute('aria-expanded',open?'true':'false');
}
function ordersNavGo(where){
var sheet=document.querySelector('#ordersModal .ord-sheet'); if(sheet) sheet.classList.remove('menu-open');
if(where==='sites'){ closeOrdersPage(); }
else if(where==='saved'){ if(typeof uplGoSaved==='function') uplGoSaved(); else uplGoSaved(); }
else if(where==='content'){ if(typeof openContentPurchase==='function') openContentPurchase(); }
else if(where==='campaigns'){ if(typeof openCampaigns==='function') openCampaigns(); }
}
function _ordEsc(v){return String(v==null?'':v).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;').replace(/'/g,'&#39;');}
function _ordStatus(o){
var st=String((o&&o.status)||'Pending').trim().toLowerCase().replace(/[_-]+/g,' ');
if(st==='pending'||st==='acceptance'||st==='awaiting acceptance') return 'Pending';
if(st==='accepted'||st==='in progress'||st==='processing') return 'In Progress';
if(st==='delivered'||st==='approval'||st==='awaiting approval'||st==='live') return 'Delivered';
if(st==='revision requested'||st==='improvement'||st==='revision') return 'Revision Requested';
if(st==='completed'||st==='complete'||st==='done') return 'Completed';
if(st==='rejected'||st==='declined') return 'Rejected';
if(st==='cancelled'||st==='canceled') return 'Cancelled';
if(st==='disputed'||st==='dispute') return 'Disputed';
return (o&&o.status)||'Pending';
}
function _ordIsRunning(o){return ['Pending','In Progress','Delivered','Revision Requested','Disputed'].indexOf(_ordStatus(o))>=0;}
function _ordIsLive(o){return !!o.live_url||['Delivered','Completed'].indexOf(_ordStatus(o))>=0;}
function getOrderTracker(status){
  var steps = ['Placed','Accepted','In Progress','Delivered','Completed'];
  var statusMap = {
    'Pending':0, 'Accepted':1, 'In Progress':2, 'Delivered':3, 'Completed':4,
    'Revision Requested':2, 'Disputed':3, 'Rejected':-1, 'Cancelled':-1
  };
  var current = statusMap[status];
  if(current === undefined) current = 0;
  if(current < 0) return ''; // rejected/cancelled — no tracker
  
  var barWidth = Math.min(100, (current / (steps.length - 1)) * 100);
  var h = '<div class="order-tracker">';
  h += '<div class="track-bar" style="width:calc(' + barWidth + '% - 24px)"></div>';
  steps.forEach(function(s, i){
    var cls = i < current ? 'done' : i === current ? 'active' : '';
    var icon = i < current ? '✓' : (i + 1);
    h += '<div class="track-step"><div class="track-dot ' + cls + '">' + icon + '</div>';
    h += '<div class="track-label ' + cls + '">' + s + '</div></div>';
  });
  h += '</div>';
  return h;
}

function getOrderTimeline(order){
  var created = order.created_at ? new Date(order.created_at).toLocaleDateString('en-US',{month:'short',day:'numeric'}) : '';
  var status = order.status || 'Pending';
  var items = [
    {icon:'📦', text:'Order Placed', date:created, done:true},
    {icon:'✅', text:'Publisher Accepted', date:status!=='Pending'?'':'Waiting...', done:['Accepted','In Progress','Delivered','Completed'].includes(status)},
    {icon:'✍️', text:'Content in Progress', date:'', done:['In Progress','Delivered','Completed'].includes(status)},
    {icon:'🚀', text:'Delivered & Live', date:order.live_url?'Link active':'', done:['Delivered','Completed'].includes(status)},
    {icon:'🎉', text:'Completed', date:status==='Completed'?'Payment released':'', done:status==='Completed'}
  ];
  var active = items.findIndex(function(x){return !x.done;});
  
  var h = '<div class="order-timeline">';
  items.forEach(function(item, i){
    var cls = item.done ? 'done' : i === active ? 'active' : 'pending';
    h += '<div class="tl-row"><div class="tl-icon ' + cls + '">' + item.icon + '</div>';
    h += '<div><div class="tl-text">' + item.text + '</div>';
    if(item.date) h += '<div class="tl-date">' + item.date + '</div>';
    h += '</div></div>';
  });
  h += '</div>';
  return h;
}


function _ordDate(v,withTime){
 if(!v) return '';
 var d=new Date(v); if(isNaN(d.getTime())) return String(v);
 var opts={day:'numeric',month:'short',year:'numeric'};
 if(withTime){opts.hour='numeric';opts.minute='2-digit';}
 return d.toLocaleString('en-GB',opts);
}
function _ordSafeUrl(v){
 var u=String(v||'').trim(); if(!u) return '';
 if(/^https?:\/\//i.test(u)) return u;
 if(/^[a-z0-9.-]+\.[a-z]{2,}(\/\S*)?$/i.test(u)) return 'https://'+u;
 return '';
}
function toggleOrderCard(ev,card){
 if(ev&&ev.target&&ev.target.closest&&ev.target.closest('a,button,input,textarea,select,label,summary,.ord-details')) return;
 if(!card) return;
 var open=card.classList.toggle('open');
 card.setAttribute('aria-expanded',open?'true':'false');
 var t=card.querySelector('.ord-toggle-txt'); if(t) t.textContent=open?'Hide details':'View details';
}
function ordCardKey(ev,card){
 if(ev.key==='Enter'||ev.key===' '){ev.preventDefault();toggleOrderCard(ev,card);}
}
function copyOrderLink(btn,url){
 function done(){var old=btn.textContent;btn.textContent='✓ Copied';setTimeout(function(){btn.textContent=old;},1600);}
 if(navigator.clipboard&&navigator.clipboard.writeText){navigator.clipboard.writeText(url).then(done).catch(function(){prompt('Copy live link:',url);});}
 else prompt('Copy live link:',url);
}
function _ordRejectReason(o,st){
 // Valid reason: auto-rejected by system ya publisher ne khud reject kiya.
 var raw=String(o.rejection_reason||o.rejectReason||o.reject_reason||'').trim();
 var created=o.created_at||o.date?new Date(o.created_at||o.date).getTime():0;
 var accepted=o.accepted_at?new Date(o.accepted_at).getTime():0;
 var ended=o.rejected_at||o.updated_at?new Date(o.rejected_at||o.updated_at).getTime():0;
 var DAY=86400000;
 if(/auto[- ]?reject/i.test(raw)) return 'Auto-rejected by the system — '+raw.replace(/^auto[- ]?rejected[:\s-]*/i,'');
 if(raw&&!/^publisher rejected( the order)?\.?$/i.test(raw)) return 'Rejected by the publisher — '+raw;
 if(accepted&&ended&&ended-accepted>10*DAY) return 'Auto-rejected by the system — publisher accepted the order but did not submit the live link within 10 days.';
 if(!accepted&&created&&ended&&ended-created>3*DAY) return 'Auto-rejected by the system — publisher did not accept the order within 3 days.';
 if(accepted) return 'Rejected by the publisher after accepting the order'+(raw?' — '+raw:' (no reason was given by the publisher)')+'.';
 return 'Rejected by the publisher (no reason was given by the publisher).';
}
function _ordDetailsHtml(o,st,oid,siteDisplay,sc){
 var acceptedTxt=st==='Pending'?'Not accepted yet — waiting for publisher (3 days)':st==='Rejected'?(o.accepted_at?('Yes — accepted on '+_ordDate(o.accepted_at,true)+', then rejected'):'No — never accepted') :st==='Cancelled'?'No — order cancelled':('Yes — accepted'+(o.accepted_at?(' on '+_ordDate(o.accepted_at,true)):''));
 var statusTxt={'Pending':'Acceptance — waiting for publisher','In Progress':'Accepted — In Progress','Delivered':'Live — waiting for your Approval','Revision Requested':'Improvement requested','Completed':'Completed — Live','Rejected':'Rejected','Cancelled':'Cancelled','Disputed':'Disputed'}[st]||st;
 var liveUrl=_ordSafeUrl(o.live_url||o.live_link||o.published_url||'');
 var targetUrl=_ordSafeUrl(o.target_url||o.url||'');
 var articleLink=_ordSafeUrl(o.article_link||'');
 var article=String(o.article_content||o.article||o.content||'').trim();
 var req=String(o.requirements||o.note||o.instructions||o.special_requirements||'').trim();
 if(!article&&req&&req.length>240){article=req;req='';}
 var svc=o.service_type||o.type||o.svc||'Article Posting';
 if(!article) article=/write/i.test(String(svc))?'Publisher will write the article for this order. The live link will appear here once it is published.':'No article text was saved with this order.';
 function item(lbl,val,wide){return '<div class="ord-ditem'+(wide?' wide':'')+'"><div class="ord-dlbl">'+lbl+'</div><div class="ord-dval">'+val+'</div></div>';}
 var h='<div class="ord-details" onclick="event.stopPropagation()"><div class="ord-dgrid">';
 h+=item('Order ID',_ordEsc(oid||'—'));
 h+=item('Order date',_ordEsc(_ordDate(o.created_at||o.date,true)||'—'));
 h+=item('Website',_ordEsc(siteDisplay));
 h+=item('Service',_ordEsc(svc));
 h+=item('Price','$'+_ordEsc(o.price!=null?o.price:'—')+(o.pay_method?(' · '+_ordEsc(o.pay_method)):''));
 h+=item('Current status','<span style="color:'+sc+'">'+_ordEsc(statusTxt)+'</span>');
 h+=item('Publisher accepted?',_ordEsc(acceptedTxt),true);
 if(o.publisher_name) h+=item('Publisher',_ordEsc(o.publisher_name));
 if(o.site_da||o.site_dr) h+=item('Site metrics','DA '+_ordEsc(o.site_da||'—')+' · DR '+_ordEsc(o.site_dr||'—'));
 if(o.tat) h+=item('Turnaround',_ordEsc(o.tat)+' days');
 if(o.deadline) h+=item('Delivery deadline',_ordEsc(_ordDate(o.deadline,true)));
 if(o.updated_at&&o.updated_at!==o.created_at) h+=item('Last updated',_ordEsc(_ordDate(o.updated_at,true)));
 if(st==='Revision Requested'||parseInt(o.improvement_count||0)>0) h+=item('Improvements used',_ordEsc(parseInt(o.improvement_count||0))+' / 3');
 if(o.link_guarantee_until) h+=item('Link guarantee until',_ordEsc(_ordDate(o.link_guarantee_until,false)));
 if(st==='Rejected') h+=item('Rejection reason','<span style="color:#dc2626;font-weight:700">'+_ordEsc(_ordRejectReason(o,st))+'</span>',true);
 else if(st==='Cancelled') h+=item('Cancellation reason',_ordEsc(String(o.rejection_reason||o.rejectReason||'').trim()||'Order was cancelled before completion.'),true);
 h+=item('Live link',liveUrl?('<a href="'+_ordEsc(liveUrl)+'" target="_blank" rel="noopener">🔗 '+_ordEsc(liveUrl)+'</a><br><button type="button" class="ord-copy" onclick="copyOrderLink(this,\''+liveUrl.replace(/\\/g,'\\\\').replace(/'/g,"\\'")+'\')">Copy live link</button>'):'Not live yet — the clickable live link will appear here once the publisher submits it.',true);
 if(targetUrl) h+=item('Your target URL','<a href="'+_ordEsc(targetUrl)+'" target="_blank" rel="noopener">'+_ordEsc(targetUrl)+'</a>',true);
 if(o.anchor_text||o.anchor) h+=item('Anchor text',_ordEsc(o.anchor_text||o.anchor),true);
 if(o.keywords||o.kw) h+=item('Keywords',_ordEsc(o.keywords||o.kw),true);
 if(req) h+=item('Instructions / requirements',_ordEsc(req),true);
 h+='</div>';
 h+='<div class="ord-article"><div class="ord-dlbl">📝 Article</div>'
   +(articleLink?'<div class="ord-dval" style="margin-bottom:8px">Article link: <a href="'+_ordEsc(articleLink)+'" target="_blank" rel="noopener">'+_ordEsc(articleLink)+'</a></div>':'')
   +'<div class="ord-article-box">'+_ordEsc(article)+'</div></div>';
 h+='<details class="ord-timeline-wrap"><summary>View order timeline</summary>'+getOrderTimeline(o)+'</details>';
 h+='</div>';
 return h;
}

async function renderOrders(_ordForce){
var list = document.getElementById('ordersList');
if(!list) return;
var _ordSeq=(window._ordRenderSeq=(window._ordRenderSeq||0)+1);
var uid = localStorage.getItem('uplyncio_currentUid')||'';
var user = {}; try{ user=JSON.parse(localStorage.getItem('uplyncio_user')||'{}'); }catch(e){}
var localOrders=[]; try{ localOrders=JSON.parse(localStorage.getItem('uplyncio_buyer_orders')||'[]'); }catch(e){}
if(!Array.isArray(localOrders)) localOrders=[];
// Pehle local orders + side menu FORAN paint karo — database slow ho to
// page "Loading your orders…" aur blank side menu par atka na rahe.
_paintOrders(localOrders,true,false);
var dbOrders=[];
var _ordFetchFailed=false;
var _ordCache=window._ordDbCache;
if(!_ordForce&&_ordCache&&(Date.now()-_ordCache.t<15000)&&_ordCache.uid===uid&&_ordCache.email===(user.email||'')){
  dbOrders=_ordCache.orders;
}else{
// Direct Supabase read (live /api/orders is not available on static hosting)
try{
  var sbUrl=(typeof SUPABASE_URL!=='undefined'&&SUPABASE_URL)||(typeof _SB_URL!=='undefined'&&_SB_URL)||'';
  var sbKey=(typeof SUPABASE_ANON_KEY!=='undefined'&&SUPABASE_ANON_KEY)||(typeof _SB_KEY!=='undefined'&&_SB_KEY)||'';
  var conds=[];
  if(/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(uid)) conds.push('buyer_id.eq.'+uid);
  if(user.email) conds.push('buyer_email.eq.'+encodeURIComponent(user.email));
  if(sbUrl&&sbKey&&conds.length){
    var _ordCtrl=(typeof AbortController!=='undefined')?new AbortController():null;
    var _ordTimer=_ordCtrl?setTimeout(function(){try{_ordCtrl.abort();}catch(_e){}},7000):null;
    try{
      var rr=await fetch(sbUrl+'/rest/v1/orders?select=*&or=('+conds.join(',')+')&order=created_at.desc&limit=200',{headers:{'apikey':sbKey,'Authorization':'Bearer '+sbKey},signal:_ordCtrl?_ordCtrl.signal:undefined});
      var dd=await rr.json().catch(function(){return null;});
      if(rr.ok&&Array.isArray(dd)){ dbOrders=dd; window._ordDbCache={t:Date.now(),uid:uid,email:(user.email||''),orders:dd}; }
      else _ordFetchFailed=true;
    }catch(_fe){ _ordFetchFailed=true; }
    if(_ordTimer) clearTimeout(_ordTimer);
  }
}catch(e){ _ordFetchFailed=true; }
}
// Merge: database status wins, local copy fills missing details
var byKey={};
function _key(o){return String(o.tracking_id||o.order_id||o.id||'');}
localOrders.forEach(function(o){ if(o&&_key(o)) byKey[_key(o)]=Object.assign({},o); });
dbOrders.forEach(function(o){ if(!o)return; var k=_key(o); if(k&&byKey[k]) byKey[k]=Object.assign({},byKey[k],o); else if(k) byKey[k]=Object.assign({},o); });
var orders=Object.keys(byKey).map(function(k){return byKey[k];});
orders.sort(function(a,b){return new Date(b.created_at||b.date||0)-new Date(a.created_at||a.date||0);});
try{ localStorage.setItem('uplyncio_buyer_orders',JSON.stringify(orders.slice(0,200))); }catch(e){}
if(_ordSeq!==window._ordRenderSeq) return; // purani call nayi paint ko overwrite na kare
_paintOrders(orders,false,_ordFetchFailed&&!dbOrders.length);
}
function _paintOrders(orders,_ordLoading,_ordFailed){
var list = document.getElementById('ordersList');
if(!list) return;
orders=Array.isArray(orders)?orders:[];
// Side menu (buyer sites wali bar jaisa): All Orders / Acceptance (jo abi
// accept nahi hue) / Pending / Completed / Rejected / Improvement.
var total=orders.length;
function _ordGroup(o){
  var st=_ordStatus(o);
  if(st==='Pending') return 'acceptance'; // abi accept nahi hua
  if(st==='Completed') return 'Completed';
  if(st==='Rejected'||st==='Cancelled') return 'Rejected';
  if(st==='Revision Requested') return 'Revision Requested';
  return 'pending'; // accepted: In Progress + Delivered (Approval) + Disputed
}
var _ordCounts={all:total,acceptance:0,pending:0,Completed:0,Rejected:0,'Revision Requested':0};
orders.forEach(function(o){ _ordCounts[_ordGroup(o)]++; });
if(['all','acceptance','pending','Completed','Rejected','Revision Requested'].indexOf(_ordersFilter)<0){
  _ordersFilter=(_ordersFilter==='Pending')?'acceptance':(['In Progress','Delivered','running','live'].indexOf(_ordersFilter)>=0)?'pending':'all';
}
var _ordOpts=[
  ['all','📦','All Orders'],
  ['acceptance','🕐','Acceptance'],
  ['pending','⏳','Pending'],
  ['Completed','✅','Completed'],
  ['Rejected','❌','Rejected'],
  ['Revision Requested','📝','Improvement']
];
var sideEl=document.getElementById('ordersSide');
if(sideEl) sideEl.innerHTML='<div class="ord-side-title">Orders</div>'
  +_ordOpts.map(function(t){
      var act=_ordersFilter===t[0];
      return '<button type="button" class="ord-side-item'+(act?' active':'')+'" aria-pressed="'+act+'" onclick="filterOrders(this,\''+t[0]+'\')"><span class="ord-side-ic">'+t[1]+'</span><span class="ord-side-lbl">'+t[2]+'</span><span class="ord-side-cnt">'+_ordCounts[t[0]].toLocaleString('en-US')+'</span></button>';
    }).join('')
  +'<div class="ord-side-divider"></div>'
  +'<button type="button" class="ord-side-back" onclick="closeOrdersPage()">&#8592; Back to Menu</button>';

var _oq=((document.getElementById('ordersSearch')||{}).value||'').toLowerCase();
var filtered = orders.filter(function(o){
  if(_ordersFilter!=='all'&&_ordGroup(o)!==_ordersFilter) return false;
  if(_oq&&String((o.tracking_id||'')+' '+(o.order_id||'')+' '+(o.id||'')+' '+(o.site_url||o.site||o.domain||'')).toLowerCase().indexOf(_oq)<0) return false;
  return true;
});

if(!filtered.length){
if(_ordLoading&&!total){
list.innerHTML='<div class="ord-empty"><div style="font-size:42px">📦</div><div style="font-weight:800;color:#334155;margin-top:8px">Loading your orders…</div></div>';
return;
}
if(_ordFailed&&!total){
list.innerHTML='<div class="ord-empty"><div style="font-size:52px;opacity:.35">📦</div><div style="font-size:17px;font-weight:900;color:#1e293b;margin:10px 0 6px">Orders could not load</div><div style="font-size:13px;line-height:1.6">The connection was slow. Please try again.</div><button onclick="renderOrders(true)" style="margin-top:18px;padding:12px 26px;background:linear-gradient(135deg,#4f7cff,#00b894);color:#fff;border:none;border-radius:13px;font-size:13.5px;font-weight:900;cursor:pointer;font-family:inherit">Retry</button></div>';
return;
}
var emptyTitle=total?'No orders in this section':'No orders yet';
var emptyText=total?'Try another option from the side menu, or clear the search.':'Browse sites and place your first order — it will appear here for live tracking.';
list.innerHTML='<div class="ord-empty"><div style="font-size:52px;opacity:.35">📦</div><div style="font-size:17px;font-weight:900;color:#1e293b;margin:10px 0 6px">'+emptyTitle+'</div><div style="font-size:13px;line-height:1.6">'+emptyText+'</div><button onclick="closeOrdersPage()" style="margin-top:18px;padding:12px 26px;background:linear-gradient(135deg,#4f7cff,#00b894);color:#fff;border:none;border-radius:13px;font-size:13.5px;font-weight:900;cursor:pointer;font-family:inherit">Browse Sites</button></div>';
return;
}

var statusColors={'Pending':'#f59e0b','In Progress':'#3b82f6','Delivered':'#0d9488','Completed':'#16a34a','Rejected':'#ef4444','Cancelled':'#64748b','Disputed':'#7c3aed','Revision Requested':'#8b5cf6'};
var statusLabels={'Pending':'⏳ Acceptance','In Progress':'⚙️ In Progress','Delivered':'✋ Approval — Live','Completed':'✅ Completed — Live','Rejected':'❌ Rejected','Cancelled':'🚫 Cancelled','Disputed':'⚖️ Disputed','Revision Requested':'📝 Improvement'};
var html='';
filtered.forEach(function(o){
var st=_ordStatus(o); o.status=st;
var sc=statusColors[st]||'#94a3b8';
var displayDate=(o.created_at||o.date)?new Date(o.created_at||o.date).toLocaleDateString('en-US',{month:'short',day:'numeric',year:'numeric'}):'—';
var oid=window.UplOrderId?UplOrderId.display(o):(o.tracking_id||o.order_id||o.id||'');
var oidJs=String(oid).replace(/\\/g,'\\\\').replace(/'/g,"\\'");
var siteDisplay=o.site_url||o.site||o.domain||'Unknown Site';
var actions='';
if(st==='Delivered'){
  var _impUsed=parseInt(o.improvement_count||0);
  if(o.live_url) actions+='<a href="'+_ordEsc(o.live_url)+'" target="_blank" rel="noopener" style="background:#f3e8ff;color:#9333ea">🔗 Check Live Link</a>';
  actions+='<button onclick="buyerConfirmDelivery(\''+oidJs+'\')" style="background:#16a34a;color:#fff;border:none">✅ Approve</button>';
  if(_impUsed<3) actions+='<button onclick="buyerRequestRevision(\''+oidJs+'\')" style="background:#8b5cf6;color:#fff;border:none">📝 Improvement ('+_impUsed+'/3)</button>';
  else actions+='<span style="display:inline-flex;align-items:center;padding:9px 14px;background:#f1f5f9;color:#64748b;border-radius:12px;font-size:12.5px;font-weight:800">📝 Improvements 3/3 used</span>';
}
if(st==='Pending') actions+='<button onclick="buyerCancelOrder(\''+oidJs+'\')" style="background:#fee2e2;color:#dc2626;border:none">Cancel Order</button>';
if(st==='Delivered'||st==='In Progress') actions+='<button onclick="buyerOpenDispute(\''+oidJs+'\')" style="background:#fff7ed;color:#d97706;border:1px solid #fde68a">⚖️ Dispute</button>';
if(st!=='Completed'&&st!=='Cancelled'&&st!=='Rejected') actions+='<button onclick="buyerMessagePublisher(\''+oidJs+'\')" style="background:#eff6ff;color:#2563eb;border:1px solid #bfdbfe">💬 Message Publisher</button>';
if(st==='Completed'&&o.live_url) actions+='<a href="'+_ordEsc(o.live_url)+'" target="_blank" rel="noopener" style="background:#dcfce7;color:#15803d">🔗 View Live</a>';

var info='';
if(st==='Pending') info='⏳ Waiting for publisher acceptance — publisher has 3 days to accept, otherwise the order is auto-rejected and you are refunded.';
else if(st==='In Progress') info='⚙️ Publisher accepted — they have 10 days from acceptance to submit the live link'+(o.deadline?(' (by '+new Date(o.deadline).toLocaleDateString('en-GB',{day:'numeric',month:'short',year:'numeric'})+')'):'')+'. Reminder is sent at day 7.';
else if(st==='Delivered') info='🚀 Your article/link is live and waiting in Approval — check the live link, then Approve it or send it for Improvement (max 3).';
else if(st==='Revision Requested') info='📝 Improvement requested ('+parseInt(o.improvement_count||0)+'/3 used) — publisher will fix it and resubmit for your approval.';
else if(st==='Completed') info='🛡️ Completed & live. 6-month link guarantee'+(o.link_guarantee_until?(' until '+new Date(o.link_guarantee_until).toLocaleDateString('en-GB',{day:'numeric',month:'short',year:'numeric'})):'')+' — if the link is removed within 6 months, the publisher must recover it.';
else if(st==='Rejected') info='❌ '+_ordEsc(_ordRejectReason(o,st))+' Refund returned to your balance.';
else if(st==='Cancelled') info='🚫 This order was cancelled. Any refundable amount returns to your balance.';

html+='<article class="ord-card" style="--sc:'+sc+'" tabindex="0" role="button" aria-expanded="false" aria-label="Order '+_ordEsc(oid||'')+' — click to view full details" onclick="toggleOrderCard(event,this)" onkeydown="ordCardKey(event,this)">'
+'<div class="ord-top"><div style="min-width:0"><div class="ord-site">'+_ordEsc(siteDisplay)+'</div>'
+'<span class="ord-pill" style="background:'+sc+'22;color:'+sc+'">'+(statusLabels[st]||_ordEsc(st))+'</span></div>'
+'<div style="text-align:right"><div class="ord-price">$'+_ordEsc(o.price!=null?o.price:'—')+'</div><span class="ord-toggle"><span class="ord-toggle-txt">View details</span><span class="chev">⌄</span></span></div></div>'
+'<div class="ord-meta"><span class="ord-chip ord-id">Order ID: '+_ordEsc(oid||'—')+'</span>'
+'<span class="ord-chip">📋 '+_ordEsc(o.service_type||o.type||'Article Posting')+'</span>'
+'<span class="ord-chip">🗓 '+displayDate+'</span>'
+(o.anchor_text?'<span class="ord-chip">🎯 Anchor: '+_ordEsc(o.anchor_text)+'</span>':'')
+(o.target_url?'<span class="ord-chip">🔗 '+_ordEsc(String(o.target_url).substring(0,60))+'</span>':'')
+'</div>'
+(info?'<div class="ord-info">'+info+'</div>':'')
+getOrderTracker(st)
+_ordDetailsHtml(o,st,oid,siteDisplay,sc)
+(actions?'<div class="ord-actions">'+actions+'</div>':'')
+'</article>';
});
list.innerHTML=html;
}

async function buyerConfirmDelivery(orderId){
var rating = prompt('Rate this order (1-5 stars):') || '5';
var review = prompt('Leave a review (optional):') || '';
if(!confirm('Confirm delivery? Payment will be released to publisher.')) return;
try {
  var r = await fetch('/api/orders?action=confirm&order_id='+encodeURIComponent(orderId),{ method:'POST', headers:{'Content-Type':'application/json'}, body:JSON.stringify({rating:parseInt(rating)||5, review:review}) });
  var res = await r.json();
  if(res.success){ toast('✅ Delivery confirmed! Payment released to publisher.','#16a34a'); }
} catch(e){}
var orders = JSON.parse(localStorage.getItem('uplyncio_buyer_orders')||'[]');
orders = orders.map(function(o){ if((o.order_id||o.id)===orderId) o.status='Completed'; return o; });
localStorage.setItem('uplyncio_buyer_orders', JSON.stringify(orders));
renderOrders();
}

async function buyerRequestRevision(orderId){
var note = prompt('What improvement do you want? Write a message for the publisher (e.g. fix the anchor text / change the paragraph):');
if(!note) return;
try{
  var _rr=await fetch('/api/orders?action=revision&order_id='+encodeURIComponent(orderId),{ method:'POST', headers:{'Content-Type':'application/json'}, body:JSON.stringify({note:note}) });
  var _rj=await _rr.json().catch(function(){return {};});
  if(!_rr.ok){ toast('⚠️ '+(_rj.error||'Improvement could not be sent.'),'#d97706'); return; }
}catch(e){}
var orders = JSON.parse(localStorage.getItem('uplyncio_buyer_orders')||'[]');
var _ro=orders.find(function(o){return (o.tracking_id||o.order_id||o.id)===orderId;})||{};
orders = orders.map(function(o){ if((o.tracking_id||o.order_id||o.id)===orderId){ o.status='Revision Requested'; o.improvement_count=parseInt(o.improvement_count||0)+1; } return o; });
localStorage.setItem('uplyncio_buyer_orders', JSON.stringify(orders));
try{if(window.UplyncioEmail){var _rd={name:_ro.publisher_name||'Publisher',order_id:orderId,site_url:_ro.site_url||_ro.site||_ro.domain||'',revision_notes:note,deadline:_ro.deadline||'',buyer_email:_ro.buyer_email||'',publisher_email:_ro.publisher_email||''};if(_ro.publisher_email)UplyncioEmail.queue('order_revision_requested',_ro.publisher_email,_rd);UplyncioEmail.queue('admin_revision_requested',UplyncioEmail.adminEmail,_rd);}}catch(e){}
_pubNotify(_ro.publisher_id,_ro.publisher_email,'💬 Client message — revision requested','Order '+orderId+' · '+(_ro.site_url||_ro.site||_ro.domain||'')+'\n\n'+note,'💬');
toast('📝 Improvement sent to publisher with your message.','#8b5cf6');
renderOrders();
}

async function buyerOpenDispute(orderId){
var reason = prompt('Describe the issue for dispute:');
if(!reason) return;
try{
  await fetch('/api/orders?action=dispute&order_id='+encodeURIComponent(orderId),{ method:'POST', headers:{'Content-Type':'application/json'}, body:JSON.stringify({reason:reason}) });
}catch(e){}
toast('⚖️ Dispute opened. Our team will review within 24 hours.','#7c3aed');
renderOrders();
}

async function buyerCancelOrder(orderId){
if(!confirm('Cancel this order? If not yet accepted you will be refunded.')) return;
try{
  await fetch('/api/orders?action=cancel&order_id='+encodeURIComponent(orderId),{ method:'POST', headers:{'Content-Type':'application/json'}, body:JSON.stringify({reason:'Cancelled by buyer'}) });
}catch(e){}
var orders = JSON.parse(localStorage.getItem('uplyncio_buyer_orders')||'[]');
orders = orders.map(function(o){ if((o.order_id||o.id)===orderId) o.status='Cancelled'; return o; });
localStorage.setItem('uplyncio_buyer_orders', JSON.stringify(orders));
toast('Order cancelled. Refund processed.','#64748b');
renderOrders();
}

function cancelOrder(id){ buyerCancelOrder(id); }
function openContentPurchase(){
if(!requireBuyerLogin()) return;
document.getElementById('cpWarningModal').style.display='flex';
document.body.style.overflow='hidden';
}
function openContentForm(){
document.getElementById('cpWarningModal').style.display='none';
document.getElementById('cpFormModal').style.display='flex';
updateCPPrice();
}
function closeCPForm(){
saveBuyerState('browse');
document.getElementById('cpFormModal').style.display='none';
document.body.style.overflow='';
}
function selectCPType(el, type){
_cpType = type;
document.querySelectorAll('#cpTypeGrid .cp-type-btn').forEach(function(b){ b.classList.remove('sel'); });
el.classList.add('sel');
}
function selectCPDeadline(el, days){
_cpDeadline = days;
document.querySelectorAll('#cpDeadlineGrid .cp-type-btn').forEach(function(b){ b.classList.remove('sel'); });
el.classList.add('sel');
}
function updateCPPrice(){
var wc = (document.getElementById('cpWordCount')||{value:'1,000 words'}).value;
var price = _cpPrices[wc]||35;
var el = document.getElementById('cpPriceEst');
if(el) el.textContent='$'+price.toFixed(2);
}
function submitCPOrder(){
// Validate required fields
var errors = [];
var kw = document.getElementById('cpKeywords').value.trim();
var brief = document.getElementById('cpInstructions').value.trim();
var goal = document.getElementById('cpGoal').value;
var audience = document.getElementById('cpAudience').value.trim();
var productUrl = document.getElementById('cpProductUrl').value.trim();
var anchor = document.getElementById('cpAnchor').value.trim();
if(!kw){ errors.push('cpKeywords'); }
if(!brief){ errors.push('cpInstructions'); }
if(!goal){ errors.push('cpGoal'); }
if(!audience){ errors.push('cpAudience'); }
if(!productUrl){ errors.push('cpProductUrl'); }
if(!anchor){ errors.push('cpAnchor'); }
if(errors.length){
errors.forEach(function(id){
var el = document.getElementById(id);
if(el){ el.style.borderColor='#ef4444'; el.style.outline='none'; }
});
showToast('⚠️ Please fill all required fields (marked with *)');
// Scroll to first error
var first = document.getElementById(errors[0]);
if(first) first.scrollIntoView({behavior:'smooth',block:'center'});
return;
}
var wc = document.getElementById('cpWordCount').value;
var lang = document.getElementById('cpLang').value;
var topic = document.getElementById('cpTopic').value.trim();
var sample = document.getElementById('cpSample').value.trim();
var price = _cpPrices[wc]||35;
var orderId = window.UplOrderId ? UplOrderId.localNext() : ('UPL-'+new Date().getFullYear()+'-10483');
var orders = JSON.parse(localStorage.getItem('uplyncio_content_orders')||'[]');
orders.push({
id:orderId, order_id:orderId, tracking_id:orderId, category:_cpType, topic:topic, keywords:kw,
brief:brief, goal:goal, audience:audience, wordCount:wc,
language:lang, sample:sample, productUrl:productUrl,
anchor:anchor, deadline:_cpDeadline, price:price,
status:'Pending Review', date:new Date().toISOString()
});
localStorage.setItem('uplyncio_content_orders', JSON.stringify(orders));
// Send notification to Uplyncio team
try{
var user = JSON.parse(localStorage.getItem('uplyncio_user')||'null');
var buyerEmail = user ? user.email : '';
try{if(window.UplyncioEmail){var _iq={name:buyerEmail||'Buyer',email:buyerEmail,inquiry_type:'Content order '+orderId,message:topic+' | '+brief};UplyncioEmail.queue('inquiry_received',buyerEmail,_iq);UplyncioEmail.queue('admin_inquiry',UplyncioEmail.adminEmail,_iq);}}catch(e){}
fetch('/api/inquiry', {
method:'POST',
headers:{'Content-Type':'application/json'},
body: JSON.stringify({
type:'content_order',
orderId:orderId, category:_cpType, topic:topic,
keywords:kw, brief:brief, goal:goal, audience:audience,
wordCount:wc, language:lang, productUrl:productUrl,
anchor:anchor, deadline:_cpDeadline, price:price,
buyerEmail:buyerEmail
})
}).then(function(r){ return r.json(); })
.then(function(d){ console.log('[Uplyncio] Order notification sent:', d); })
.catch(function(e){ console.warn('[Uplyncio] Notification error:', e); });
}catch(e){}
closeCPForm();
showToast('✅ Order '+orderId+' submitted! Our team will contact you within 24 hours.');
}
// Update price when word count changes
document.addEventListener('change', function(e){
if(e.target && e.target.id==='cpWordCount') updateCPPrice();
});
// ── ACCOUNT SETTINGS ──
var twoFaOn = true;
var settingsData = {};
function saveState(page, extra){ /* buyer stub */ }
function loadContactInfo(){
try{
var user = JSON.parse(localStorage.getItem('uplyncio_user')||'null');
var saved = JSON.parse(localStorage.getItem('uplyncio_settings')||'{}');
var emailEl = document.getElementById('ctEmail');
if(emailEl) emailEl.value = saved.ctEmail || (user ? user.email : '');
var nameEl = document.getElementById('ctFullName');
if(nameEl) nameEl.value = saved.ctFullName || (user ? user.name : '');
var phoneEl = document.getElementById('ctPhone');
if(phoneEl) phoneEl.value = saved.ctPhone || '';
var webEl = document.getElementById('ctWebsite');
if(webEl) webEl.value = saved.ctWebsite || '';
}catch(e){}
}
function saveBillingDetails(){
try{
var data={};
['billName','billEmail','billCompany','billVat','billAddr','billCity','billState','billZip','billCountry','billPhone'].forEach(function(id){
var el=document.getElementById(id); if(el) data[id]=el.value;
});
var typeEl=document.querySelector('input[name="billType"]:checked');
data.billType = typeEl ? typeEl.value : 'personal';
var saved=JSON.parse(localStorage.getItem('uplyncio_settings')||'{}');
Object.assign(saved, data);
localStorage.setItem('uplyncio_settings',JSON.stringify(saved));
showToast('✅ Billing details saved!');
}catch(e){}
}
function loadBillingDetails(){
try{
var saved=JSON.parse(localStorage.getItem('uplyncio_settings')||'{}');
['billName','billEmail','billCompany','billVat','billAddr','billCity','billState','billZip','billCountry','billPhone'].forEach(function(id){
var el=document.getElementById(id); if(el && saved[id]) el.value=saved[id];
});
if(saved.billType){
var r=document.querySelector('input[name="billType"][value="'+saved.billType+'"]');
if(r) r.checked=true;
}
// Auto-fill email from account
var billEmailEl=document.getElementById('billEmail');
if(billEmailEl && !billEmailEl.value){
var user=JSON.parse(localStorage.getItem('uplyncio_user')||'null');
if(user && user.email) billEmailEl.value=user.email;
}
}catch(e){}
}
function saveContactInfo(){
try{
var saved = JSON.parse(localStorage.getItem('uplyncio_settings')||'{}');
saved.ctFullName = (document.getElementById('ctFullName')||{value:''}).value;
saved.ctEmail = (document.getElementById('ctEmail')||{value:''}).value;
saved.ctPhone = (document.getElementById('ctPhone')||{value:''}).value;
saved.ctWebsite = (document.getElementById('ctWebsite')||{value:''}).value;
localStorage.setItem('uplyncio_settings', JSON.stringify(saved));
showToast('✅ Contact info saved!');
}catch(e){}
}
function hideAllPages(){
var tk=document.getElementById('verifiedTicker'); 
if(tk) tk.style.display='none'; /* buyer stub */ }
// Buyer stubs for publisher functions
var sampleOrders = [];
var mySites = [];
function applyFilters_pub(){ /* stub */ }
function showBuyerSettings(){
if(!requireBuyerLogin()) return;
var tk=document.getElementById('verifiedTicker'); if(tk) tk.style.display='none';
var _settTab=(window.__uplRestore&&window.__uplRestore.tab)||null;
if(!_settTab){try{var _ss=JSON.parse(sessionStorage.getItem('buyer_page_state')||'null');if(_ss&&_ss.page==='settings'&&_ss.data)_settTab=_ss.data.tab;}catch(e){}}
if(['account','contact','billing','notif','activity'].indexOf(_settTab)<0)_settTab='account';
saveBuyerState('settings',{tab:_settTab});
setTimeout(load2FAState, 100);
setTimeout(loadContactInfo, 150);
var sp=document.getElementById('settingsPage');
if(sp){ sp.style.display='block'; document.body.style.overflow='hidden'; }
document.querySelectorAll('.si').forEach(function(s){s.classList.remove('on');});
// Activate first tab
var firstTab = document.getElementById('stab-'+_settTab);
if(firstTab) switchSettTab(firstTab, _settTab);
// Load saved settings
try{
var saved = localStorage.getItem('uplyncio_settings');
if(saved){
settingsData = JSON.parse(saved);
var fields = ['settName','settPhone','settCountry','settEmail','settPaypal','settBinance'];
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
try{saveBuyerState('settings',{tab:tab});history.replaceState(null,'','#settings-'+tab);}catch(e){}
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
if(tab==='billing') loadBillingDetails();
}
function updateActivityStats(){
try{
if(!Array.isArray(sampleOrders)) return;
var total = sampleOrders.length;
var done = sampleOrders.filter(function(o){return o.status==='completed';}).length;
var rate = total>0 ? Math.round((done/total)*100) : 0;
var t=document.getElementById('actTotalOrders');
var d=document.getElementById('actCompleted');
var r=document.getElementById('actCompRate');
if(t) t.textContent=total;
if(d) d.textContent=done;
if(r) r.textContent=rate+'%';
}catch(e){}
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
try{
var wa = (document.getElementById('notifWhatsapp')||{value:''}).value.trim();
var em = (document.getElementById('notifEmail')||{value:''}).value.trim();
}catch(e){}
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
'<div style="font-size:12px;font-weight:800;color:#0f172a">Email: '+conf.email_subj+''+order.taskId+'</div>'+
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
try{
var required = ['settName','settPhone','settCountry'];
var allFilled = required.every(function(id){
var el=document.getElementById(id);
return el && el.value && el.value.trim();
});
var vb=document.getElementById('verifiedBadge');
var ub=document.getElementById('unverifiedBadge');
var evb=document.getElementById('emailVerifiedBadge');
if(vb) vb.style.display = allFilled?'flex':'none';
if(ub) ub.style.display = allFilled?'none':'flex';
if(evb) evb.style.display = allFilled?'flex':'none';
}catch(e){}
}
function saveSettings(){
try{
var fields = ['settName','settPhone','settCountry','settEmail','settPaypal','settBinance'];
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
}catch(e){ console.warn("saveSettings error:",e); }
}
function editField(id){
var el = document.getElementById(id);
if(!el) return;
el.focus();
el.select();
el.style.borderColor = 'var(--ac)';
}
// Two-Factor Authentication: ONE system only — /two-factor-v3.js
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
title.textContent = 'Continue with Google';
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
}
function renderRatingPage(){
// Publisher name
try{
var s=JSON.parse(localStorage.getItem('uplyncio_settings')||'{}');
var ne=document.getElementById('ratingName');
if(ne&&s['settName']) ne.textContent=s['settName'];
}catch(e){}
if(!Array.isArray(sampleOrders)) sampleOrders=[];
var total = sampleOrders.length;
var completed = sampleOrders.filter(function(o){return o.status==='completed';}).length;
var rejected = sampleOrders.filter(function(o){return o.status==='rejected';}).length;
var accepted = sampleOrders.filter(function(o){return o.status!=='acceptance';}).length;
// COMPLETION RATE: completed / accepted * 100 (min 0)
var compRate = accepted>0 ? Math.min(100, Math.max(0, (completed/accepted)*100)) : 100;
// LINK LIFETIME: each removed link reduces by (1/completed)*100
var lifeRate = completed>0 ? Math.max(0, 100 - (removedLinks/completed)*100) : 100;
// AVG CLIENT RATING: from reviews
var avgRating = 5.0;
if(publisherReviews.length>0){
var sum=publisherReviews.reduce(function(a,r){return a+(r.stars||5);},0);
avgRating = sum/publisherReviews.length;
}
// OVERALL SCORE: weighted average
var overallScore = Math.max(0, Math.min(5, (
(compRate/100)*2.0 +
(lifeRate/100)*1.5 +
(avgRating/5)*1.5
)));
// Stars HTML
var fullStars = Math.floor(overallScore);
var hasHalf = (overallScore-fullStars)>=0.5;
var starsHtml = '';
for(var i=0;i<5;i++){
if(i<fullStars) starsHtml+='⭐';
else if(i===fullStars&&hasHalf) starsHtml+='<span style="opacity:.5">⭐</span>';
else starsHtml+='<span style="opacity:.2">⭐</span>';
}
// Update score card
var scoreEl=document.getElementById('ratingScore');
if(scoreEl) scoreEl.textContent=overallScore.toFixed(1);
var starsEl=document.getElementById('ratingStars');
if(starsEl) starsEl.innerHTML=starsHtml;
var cntEl=document.getElementById('ratingCount');
if(cntEl) cntEl.textContent=publisherReviews.length+' review'+(publisherReviews.length!==1?'s':'');
// Bar graphs
var setBar=function(barId,pctId,pct,color){
var b=document.getElementById(barId);
var p=document.getElementById(pctId);
if(b) b.style.width=pct+'%';
if(b) b.style.background=pct>=80?color:'#ef4444';
if(p) p.textContent=Math.round(pct)+'%';
};
setBar('barCompletion','barCompPct',compRate,'#4ade80');
setBar('barLifetime','barLifePct',lifeRate,'#60a5fa');
setBar('barRating','barRatingPct',(avgRating/5)*100,'#f59e0b');
// 3 stats
var compColor = compRate>=80?'#16a34a':compRate>=60?'#d97706':'#ef4444';
var lifeColor = lifeRate>=80?'#2563eb':lifeRate>=60?'#d97706':'#ef4444';
var domColor = avgRating>=4?'#d97706':avgRating>=3?'#64748b':'#ef4444';
var ce=document.getElementById('ratingCompletion');
if(ce){ ce.innerHTML=Math.floor(compRate)+'<span style="font-size:16px">.'+(compRate%1).toFixed(2).slice(2)+'%</span>'; ce.style.color=compColor; }
var cb=document.getElementById('compBar');
if(cb){ cb.style.width=compRate+'%'; cb.style.background=compColor; }
var ci=document.getElementById('compInfo');
if(ci) ci.textContent = rejected>0?(rejected+' order'+(rejected>1?'s':'')+' rejected'):'All orders completed';
var le=document.getElementById('ratingLifetime');
if(le){ le.innerHTML=Math.floor(lifeRate)+'<span style="font-size:16px">.'+(lifeRate%1).toFixed(2).slice(2)+'%</span>'; le.style.color=lifeColor; }
var lb=document.getElementById('lifeBar');
if(lb){ lb.style.width=lifeRate+'%'; lb.style.background=lifeColor; }
var li=document.getElementById('lifeInfo');
if(li) li.textContent = removedLinks>0?(removedLinks+' link'+(removedLinks>1?'s':'')+' removed — balance deducted'):'All links active';
var de=document.getElementById('ratingDomain');
if(de){ de.innerHTML=avgRating.toFixed(1)+'<span style="font-size:16px"> / 5</span>'; de.style.color=domColor; }
var db=document.getElementById('domBar');
if(db){ db.style.width=((avgRating/5)*100)+'%'; db.style.background=domColor; }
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
// Load reviews from localStorage + order completions
try{
var saved = localStorage.getItem('uplyncio_reviews');
if(saved) publisherReviews = JSON.parse(saved);
}catch(e){}
// Add auto reviews from completed orders
if(Array.isArray(sampleOrders)){
sampleOrders.forEach(function(o){
if(o.status==='completed' && !publisherReviews.find(function(r){return r.orderId===o.id;})){
var autoReviews = [
{emoji:'😍', label:'Excellent', text:'Great work! Article was published quickly and the link is exactly as requested.'},
{emoji:'😍', label:'Excellent', text:'A polished posting that was promptly indexed. Highly recommend this publisher!'},
{emoji:'😊', label:'Good', text:'Good quality article, delivered on time. Will order again.'},
{emoji:'😍', label:'Excellent', text:'Instant service and great communication throughout the process.'},
];
var r = autoReviews[Math.floor(Math.random()*autoReviews.length)];
publisherReviews.push({
orderId: o.id, taskId: o.taskId, site: o.siteUrl,
emoji: r.emoji, label: r.label, text: r.text,
date: o.updatedAt||new Date().toISOString(),
reviewer: 'Advertiser'
});
}
});
try{ localStorage.setItem('uplyncio_reviews', JSON.stringify(publisherReviews)); }catch(e){}
}
if(header) header.textContent = "Advertisers' reviews ("+publisherReviews.length+")";
if(publisherReviews.length===0){
if(emptyEl) emptyEl.style.display='block';
return;
}
if(emptyEl) emptyEl.style.display='none';
var reviewsHtml = publisherReviews.slice().reverse().map(function(r){
var labelColor = r.label==='Excellent'?'#4f46e5':r.label==='Good'?'#0369a1':'#64748b';
var labelBg = r.label==='Excellent'?'#ede9fe':r.label==='Good'?'#e0f2fe':'#f1f5f9';
return '<div style="background:var(--wh);border:1px solid var(--br);border-radius:var(--r);padding:18px 20px;margin-bottom:10px">'+
'<div style="display:flex;align-items:center;gap:12px;margin-bottom:10px">'+
'<div style="width:44px;height:44px;border-radius:12px;background:'+labelBg+';display:flex;align-items:center;justify-content:center;font-size:22px;flex-shrink:0">'+r.emoji+'</div>'+
'<div style="flex:1">'+
'<div style="display:flex;align-items:center;gap:8px;margin-bottom:3px">'+
'<span style="background:'+labelBg+';color:'+labelColor+';font-size:12px;font-weight:800;padding:3px 12px;border-radius:100px">'+r.label+'</span>'+
'</div>'+
'<div style="font-size:12px;color:var(--mu)">'+r.reviewer+' · '+fmtDateShort(r.date)+'</div>'+
'</div>'+
'<div style="text-align:right;font-size:11px;color:var(--mu)">Order '+r.taskId+'<br>'+r.site+'</div>'+
'</div>'+
'<div style="font-size:13.5px;color:var(--t2);line-height:1.7">'+r.text+'</div>'+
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
function closeBuyerSettings(){
saveBuyerState('browse');
try{if(location.hash.indexOf('#settings')===0)history.replaceState(null,'',location.pathname+location.search);}catch(e){}
var sp=document.getElementById('settingsPage');
if(sp) sp.style.display='none';
document.body.style.overflow='';
}
function updateActiveFilterCount(){
var count = 0;
var fields = ['fPriceMin','fPriceMax','fDAMin','fDAMax','fDRMin','fDRMax','fTrMin','fTrMax','fCountry','fLang','fLinkType','fTAT','fCompletion','fVerified','fSponsored','fIndexed'];
fields.forEach(function(id){
var el = document.getElementById(id);
if(el && el.value && el.value !== '') count++;
});
var badge = document.getElementById('activeFilterCount');
if(badge){
badge.textContent = count + ' active';
badge.style.display = count > 0 ? 'inline' : 'none';
}
}
function quickFilter(btn,kind){
var on = btn.classList.toggle('on');
var set=function(id,v){var e=document.getElementById(id); if(e)e.value=v;};
if(kind==='da50') set('fDAMin', on?'50':'');
if(kind==='dr50') set('fDRMin', on?'50':'');
if(kind==='tr10k') set('fTrMin', on?'10000':'');
if(kind==='under50') set('fPriceMax', on?'50':'');
if(kind==='dofollow') set('fLinkType', on?'Dofollow':'');
if(kind==='verified') set('fVerified', on?'verified':'');
if(kind==='premium'){ _premiumOnly=on; if(on && typeof setSiteFilter==='function' && _siteFilterMode==='verified'){ setSiteFilter('all'); return; } }
applyFilters();
}
function clearAllFilters(){
_premiumOnly=false;
document.querySelectorAll('.qchip.on').forEach(function(c){c.classList.remove('on');});
var gs=document.getElementById('globalSearch'); if(gs)gs.value='';
currentCat=''; var fc=document.getElementById('fCategory'); if(fc)fc.value='';
['fPriceMin','fPriceMax','fDAMin','fDAMax','fDRMin','fDRMax','fTrMin','fTrMax','fCountry','fLang','fLinkType','fTAT','fCompletion','fVerified','fSponsored','fIndexed'].forEach(function(id){
var el = document.getElementById(id);
if(el) el.value = '';
});
updateActiveFilterCount();
applyFilters();
}
function updateCartNav(){
// Also restore login state if needed
try{
var uid=localStorage.getItem('uplyncio_currentUid');
var user=JSON.parse(localStorage.getItem('uplyncio_user')||'null');
var gn=document.getElementById('guestNav');
var un=document.getElementById('userNav');
if(isBuyerSignedIn()&&gn&&un&&gn.style.display!=='none'&&un.style.display==='none'){
onBuyerLogin(user);
}
}catch(e){}
var c=0,s=0;
try{var _ci=JSON.parse(localStorage.getItem('uplyncio_cart_items')||'[]');c=Array.isArray(_ci)?_ci.length:0;}catch(e){}
try{var _sv=JSON.parse(localStorage.getItem('uplyncio_saved_sites')||'[]');s=Array.isArray(_sv)?_sv.length:0;}catch(e){}
document.querySelectorAll('#navCartCount,[data-cart-count]').forEach(function(el){el.textContent=c;el.style.display=c>0?'block':'none';});
document.querySelectorAll('#navSavedCount,[data-saved-count]').forEach(function(el){el.textContent=s;el.style.display=s>0?'block':'none';});
}
function showCartPopup(){
var items=JSON.parse(localStorage.getItem('uplyncio_cart_items')||'[]');
var total=items.reduce(function(s,i){return s+parseFloat(i.price||0);},0);
var popup=document.getElementById('cartPopup');
if(!popup) return;
document.getElementById('cpCount').textContent=items.length+' site'+(items.length>1?'s':'');
document.getElementById('cpTotal').textContent='$'+Math.round(total);
var list=document.getElementById('cpList');
list.innerHTML=items.slice(-3).reverse().map(function(i){
return '<div style="display:flex;align-items:center;justify-content:space-between;padding:7px 10px;background:#f8faff;border-radius:8px;margin-bottom:6px;border:1px solid #e8edf5">'
+'<div style="display:flex;align-items:center;gap:7px;min-width:0">'
+'<div style="width:26px;height:26px;background:linear-gradient(135deg,#4f7cff22,#00d4aa22);border-radius:6px;display:flex;align-items:center;justify-content:center;font-size:11px;flex-shrink:0">🌐</div>'
+'<span style="font-weight:600;color:#1a202c;font-size:12px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;max-width:150px">'+i.url+'</span>'
+'</div>'
+'<span style="font-weight:800;color:#4f7cff;font-size:13px;flex-shrink:0;margin-left:8px;font-family:Manrope,sans-serif">$'+i.price+'</span>'
+'</div>';
}).join('');
popup.style.display='flex';
clearTimeout(window._popupTimer);
window._popupTimer=setTimeout(closeCartPopup,8000);
}
function closeCartPopup(){
var p=document.getElementById('cartPopup');
if(p) p.style.display='none';
}
// ── BUYER PAGE STATE PERSISTENCE ──
function saveBuyerState(page, data){
try{
var state = {page:page, data:data||{}, ts:Date.now()};
sessionStorage.setItem('buyer_page_state', JSON.stringify(state));
}catch(e){}
}
function restoreBuyerState(){
if(location.hash) return; // direct relevant page (hash) hamesha jeetega
if(!isBuyerSignedIn()) return;
try{
var raw = sessionStorage.getItem('buyer_page_state');
if(!raw) return;
var state = JSON.parse(raw);
// Only restore if within 30 minutes
if(Date.now() - state.ts > 30*60*1000){ sessionStorage.removeItem('buyer_page_state'); return; }
var page = state.page;
if(page === 'balance'){
openBalancePage();
} else if(page === 'addFunds'){
/* Legacy state from before this fix: clear it, do not reopen Top Up on refresh. */
sessionStorage.removeItem('buyer_page_state');
} else if(page === 'settings'){
showBuyerSettings();
} else if(page === 'cart'){
window.location.href='cart.html#cart';
} else if(page === 'orders'){
openOrdersPage();
} else if(page === 'content'){
openContentPurchase();
} else if(page === 'campaigns'){
openCampaigns();
}
var _de=document.documentElement;_de.classList.remove('upl-restore','upl-restore-settings','upl-restore-orders','upl-restore-content','upl-restore-campaigns','upl-restore-balance');_de.removeAttribute('data-upl-sett-tab');
}catch(e){}
}
// ── PAYMENT MODAL ──
var _selectedPayMethod = 'balance';
async function openPaymentModal(){
if(!requireBuyerLogin()) return;
var _payBtn=document.querySelector('#orderModal .m-submit');
var _payBtnText=_payBtn?_payBtn.textContent:'';
if(_payBtn){ _payBtn.disabled=true; _payBtn.textContent=(_placementType!=='write'&&_articleInputMode==='doc')?'Checking doc…':'Checking…'; }
var _valid=null;
try{ _valid=await Promise.race([validateOrderDetails(),new Promise(function(_res){ setTimeout(function(){ _res('__timeout'); },20000); })]); }catch(_ve){ _valid=null; try{ _uplShowError('orderFormError','Something went wrong while checking your order. Please press Proceed to Payment again.'); var _fe=document.getElementById('orderFormError'); if(_fe) _fe.scrollIntoView({behavior:'smooth',block:'center'}); }catch(_e2){} }
if(_valid==='__timeout'){ if(_payBtn){ _payBtn.disabled=false; _payBtn.textContent=_payBtnText||'Proceed to Payment →'; } try{ _uplShowError('orderFormError','Checking is taking too long. Please check your internet and press Proceed to Payment again.'); var _fe2=document.getElementById('orderFormError'); if(_fe2) _fe2.scrollIntoView({behavior:'smooth',block:'center'}); }catch(_e3){} return; }
if(!_valid){ if(_payBtn){ _payBtn.disabled=false; _payBtn.textContent=_payBtnText||'Proceed to Payment →'; } return; }
try{
var site = selectedSite;
if(!site) return;
var price = _placementType === 'write' ? Math.round((selectedPrice||0)*1.35) : (selectedPrice||0);
var svcLabel = _placementType === 'write' ? 'Write + Publish' : 'Publish Only';
var svcType = selectedSvcType === 'li' ? ('Link Insertion · '+_liLinks+(_liLinks===2?' links (+50%)':' link')) : 'Article Posting';
var balance = parseFloat(localStorage.getItem('uplyncio_balance')||'0');
var user = JSON.parse(localStorage.getItem('uplyncio_user')||'{}');
var invoiceNo = 'INV-' + Date.now().toString().slice(-8);
// Reserve the Order ID now so the invoice shows the exact ID this order
// will carry after Confirm. Back-to-Edit + Proceed again keeps the same ID.
var _invKey = (site.url||'');
var reservedOrderId = (window._pendingOrder && window._pendingOrder.key===_invKey) ? window._pendingOrder.id : null;
if(!reservedOrderId && window._pendingOrder && window._pendingOrder.key===_invKey && window._pendingOrder.promise){
/* ID was prefetched when Buy Post opened, so this is normally already
   resolved and the invoice opens instantly. Short race only as a guard
   so a slow network can never make Proceed look dead. */
reservedOrderId = await Promise.race([window._pendingOrder.promise,new Promise(function(_res){ setTimeout(function(){ _res(null); },1500); })]);
}
if(!reservedOrderId){
reservedOrderId = (window.UplOrderId&&UplOrderId.localNext) ? UplOrderId.localNext() : ('UPL-'+new Date().getFullYear()+'-'+String(10483+Math.floor(Math.random()*80000)).padStart(5,'0'));
}
window._pendingOrder = {key:_invKey, id:reservedOrderId};
var now = new Date();
var dateStr = now.toLocaleDateString('en-US',{year:'numeric',month:'long',day:'numeric'});
// Populate invoice
document.getElementById('invoiceId').textContent = '#' + invoiceNo;
document.getElementById('invoiceOrderId').textContent = reservedOrderId;
document.getElementById('invoiceDate').textContent = dateStr;
document.getElementById('invClientName').textContent = user.name || 'Valued Client';
document.getElementById('invClientEmail').textContent = user.email || '';
var siteName = (site.url||site.n||'').replace(/https?:\/\/(www\.)?/,'').split('/')[0];
document.getElementById('invSiteName').textContent = siteName;
document.getElementById('invSiteUrl').textContent = site.url || '';
document.getElementById('invServiceType').textContent = svcType;
document.getElementById('invAmount').textContent = '$' + price;
document.getElementById('invSubtotal').textContent = '$' + price;
document.getElementById('invTotal').textContent = '$' + price;
// Tags
var tags = '';
if(site.da) tags += '<span style="background:#eff6ff;color:#4f7cff;font-size:10px;font-weight:700;padding:2px 7px;border-radius:5px">DA '+site.da+'</span> ';
if(site.dr) tags += '<span style="background:#f0fdf4;color:#16a34a;font-size:10px;font-weight:700;padding:2px 7px;border-radius:5px">DR '+site.dr+'</span> ';
tags += '<span style="background:#fef9ee;color:#d97706;font-size:10px;font-weight:700;padding:2px 7px;border-radius:5px">'+svcLabel+'</span>';
document.getElementById('invTags').innerHTML = tags;
// Header
document.getElementById('payModalSite').textContent = siteName;
var bsa = document.getElementById('balanceShowAmt'); if(bsa) bsa.textContent = '$' + balance.toFixed(2);
if(document.getElementById('balanceShowAmt')) document.getElementById('balanceShowAmt').textContent = '$' + balance.toFixed(2);
// Store for download
window._currentInvoice = {id:invoiceNo, orderId:reservedOrderId, date:dateStr, client:user, site:site, price:price, svcType:svcType, svcLabel:svcLabel};
// Show balance warning if insufficient
var balWarn = document.getElementById('balanceWarning');
if(balWarn) balWarn.style.display = balance < price ? 'block' : 'none';
var pe = document.getElementById('payError'); if(pe) pe.style.display = 'none';
document.getElementById('paymentModal').style.display = 'flex';
if(_payBtn){ _payBtn.disabled=false; _payBtn.textContent=_payBtnText||'Proceed to Payment →'; }
}catch(e){ if(_payBtn){ _payBtn.disabled=false; _payBtn.textContent=_payBtnText||'Proceed to Payment →'; } alert('Payment error: '+e.message); }
}
function closePaymentModal(){
document.getElementById('paymentModal').style.display = 'none';
}
function backToEditOrder(){
document.getElementById('paymentModal').style.display = 'none';
var om = document.getElementById('orderModal');
if(om && !om.classList.contains('open')) om.classList.add('open');
document.body.style.overflow = 'hidden';
}
function selectPayMethod(el, method){
_selectedPayMethod = method;
var methodLabels = {
'balance':'Account Balance','card':'Credit / Debit Card',
'paypal':'PayPal','payoneer':'Payoneer',
'usdt':'USDT TRC20','wise':'Wise / Bank Transfer'
};
// Update card styles
document.querySelectorAll('.pay-method-card').forEach(function(c){
c.style.borderColor = '#e2e8f0';
c.style.background = '#fff';
c.style.transform = '';
});
if(el){
el.style.borderColor = '#4f7cff';
el.style.background = '#eff6ff';
el.style.transform = 'translateY(-1px)';
}
// Update invoice payment method
var invPM = document.getElementById('invPayMethod');
if(invPM) invPM.textContent = methodLabels[method] || method;
if(window._currentInvoice) window._currentInvoice.payMethod = methodLabels[method]||method;
// Hide all detail sections
['balance','card','paypal','payoneer','usdt','wise'].forEach(function(m){
var sec = document.getElementById('pay-'+m+'-detail');
if(sec) sec.style.display = 'none';
});
// Show selected section with animation
var active = document.getElementById('pay-'+method+'-detail');
if(active){
active.style.display = 'block';
active.style.animation = 'fadeSlide .2s ease';
}
// TX hash for crypto
var txSection = document.getElementById('txHashSection');
if(txSection) txSection.style.display = (method==='usdt') ? 'block' : 'none';
}

function closePayComingSoon(){ var m=document.getElementById("payComingSoonModal"); if(m) m.remove(); }
function showPaymentComingSoon(){
var old = document.getElementById('payComingSoonModal');
if(old) old.remove();
var el = document.createElement('div');
el.id = 'payComingSoonModal';
el.style.cssText = 'position:fixed;inset:0;background:rgba(0,0,0,.6);z-index:999999;display:flex;align-items:center;justify-content:center;backdrop-filter:blur(6px);padding:16px;box-sizing:border-box';
el.innerHTML = '<div style="background:#fff;border-radius:18px;width:480px;max-width:100%;max-height:90vh;padding:0;overflow-y:auto;box-shadow:0 24px 60px rgba(0,0,0,.35)">'
  +'<div style="background:linear-gradient(135deg,#0f1628,#1a2d5a);padding:22px 26px;display:flex;align-items:center;justify-content:space-between">'
    +'<div style="display:flex;align-items:center;gap:12px"><span style="font-size:24px">💳</span>'
      +'<div><div style="font-family:Manrope,sans-serif;font-size:17px;font-weight:800;color:#fff">Payment System</div>'
      +'<div style="font-size:11.5px;color:rgba(255,255,255,.5);margin-top:2px">Uplyncio · Secure Payments</div></div>'
    +'</div>'
    +'<button onclick="closePayComingSoon()" style="background:rgba(255,255,255,.1);border:none;color:#fff;font-size:18px;cursor:pointer;width:30px;height:30px;border-radius:8px;display:flex;align-items:center;justify-content:center">✕</button>'
  +'</div>'
  +'<div style="padding:28px 28px 24px">'
    +'<div style="text-align:center;margin-bottom:24px">'
      +'<div style="width:64px;height:64px;background:#fff7ed;border-radius:50%;display:flex;align-items:center;justify-content:center;font-size:32px;margin:0 auto 14px">🚀</div>'
      +'<div style="font-family:Manrope,sans-serif;font-size:20px;font-weight:800;color:#0f172a;margin-bottom:8px">Payment Coming Soon</div>'
      +'<div style="font-size:13.5px;color:#64748b;line-height:1.7">We are currently integrating our payment gateway.<br>Until then, please contact us to complete your payment manually.</div>'
    +'</div>'
    +'<div style="background:#f0fdf4;border:1px solid #bbf7d0;border-radius:12px;padding:16px 18px;margin-bottom:20px">'
      +'<div style="font-size:12px;font-weight:700;color:#15803d;margin-bottom:8px">📧 Contact us to proceed:</div>'
      +'<div style="display:flex;flex-direction:column;gap:6px">'
        +'<a href="mailto:info@uplyncio.com" style="display:flex;align-items:center;gap:8px;font-size:13.5px;font-weight:700;color:#0f172a;text-decoration:none">'
          +'<span style="width:28px;height:28px;background:#4f7cff;border-radius:7px;display:flex;align-items:center;justify-content:center;font-size:13px;flex-shrink:0">✉️</span>'
          +'info@uplyncio.com</a>'
        +'<div style="font-size:12px;color:#64748b;padding-left:36px">Include your account email and payment amount</div>'
      +'</div>'
    +'</div>'
    +'<div style="display:flex;gap:10px">'
      +'<button onclick="closePayComingSoon()" style="flex:1;padding:12px;background:#f1f5f9;border:1px solid #e2e8f0;border-radius:10px;font-size:13.5px;font-weight:700;cursor:pointer;font-family:inherit;color:#475569">Close</button>'
      +'<a href="mailto:info@uplyncio.com?subject=Payment Request - Uplyncio" style="flex:1;padding:12px;background:linear-gradient(135deg,#4f7cff,#6366f1);color:#fff;border:none;border-radius:10px;font-size:13.5px;font-weight:700;cursor:pointer;font-family:inherit;text-decoration:none;display:flex;align-items:center;justify-content:center;gap:6px">✉️ Email Us Now</a>'
    +'</div>'
  +'</div>'
+'</div>';
document.body.appendChild(el);
el.addEventListener('click',function(e){if(e.target===el) el.remove();});
}
function confirmPayment(){
var errEl = document.getElementById('payError') || {style:{},textContent:''};
errEl.style.display = 'none';
var price = _placementType === 'write' ? Math.round((selectedPrice||0)*1.35) : (selectedPrice||0);
if(_selectedPayMethod === 'balance'){
var balance = parseFloat(localStorage.getItem('uplyncio_balance')||'0');
if(balance < price){
errEl.textContent = '⚠️ Insufficient balance. Please add funds first.';
errEl.style.display = 'block';
return;
}
// Deduct balance and place order
localStorage.setItem('uplyncio_balance', (balance - price).toFixed(2));
placeOrderSuccess(price, 'Balance');
} else {
// All other payment methods → coming soon popup
showPaymentComingSoon();
}
}
function _uplInvoicePdfBlob(d){
function clean(v){return String(v==null?'':v).replace(/[^\x20-\x7E]/g,'-').replace(/\s+/g,' ').trim();}
function esc(v){return clean(v).replace(/\\/g,'\\\\').replace(/\(/g,'\\(').replace(/\)/g,'\\)');}
function money(v){var n=Number(v||0);return '$'+(isFinite(n)?n:0).toLocaleString('en-US',{minimumFractionDigits:2,maximumFractionDigits:2});}
function tw(s,size,bold){s=clean(s);var w=0;for(var i=0;i<s.length;i++){var c=s[i];if(c===' ')w+=.278;else if('ilIjtfr.,:;|!'.indexOf(c)>-1)w+=.30;else if('mwMW@'.indexOf(c)>-1)w+=.88;else if(c>='A'&&c<='Z')w+=.70;else if(c>='0'&&c<='9')w+=.556;else if('-_/()[]'.indexOf(c)>-1)w+=.34;else w+=.52;}return w*size*(bold?1.04:1);}
function fit(s,size,max,bold){s=clean(s);while(s.length>4&&tw(s,size,bold)>max)s=s.slice(0,-2).trim();if(tw(clean(arguments[0]),size,bold)>max&&s.length>3)s=s.slice(0,-3)+'...';return s;}
var c=[];
function op(s){c.push(s);}
function col(hex){var n=parseInt(hex.slice(1),16);return ((n>>16&255)/255).toFixed(3)+' '+((n>>8&255)/255).toFixed(3)+' '+((n&255)/255).toFixed(3);}
function fill(hex){op(col(hex)+' rg');}
function stroke(hex){op(col(hex)+' RG');}
function rect(x,y,w,h,hex){fill(hex);op(x+' '+y+' '+w+' '+h+' re f');}
function rpath(x,y,w,h,r){var k=.5523*r;op(x+r+' '+y+' m '+(x+w-r)+' '+y+' l '+(x+w-r+k)+' '+y+' '+(x+w)+' '+(y+r-k)+' '+(x+w)+' '+(y+r)+' c '+(x+w)+' '+(y+h-r)+' l '+(x+w)+' '+(y+h-r+k)+' '+(x+w-r+k)+' '+(y+h)+' '+(x+w-r)+' '+(y+h)+' c '+(x+r)+' '+(y+h)+' l '+(x+r-k)+' '+(y+h)+' '+x+' '+(y+h-r+k)+' '+x+' '+(y+h-r)+' c '+x+' '+(y+r)+' l '+x+' '+(y+r-k)+' '+(x+r-k)+' '+y+' '+(x+r)+' '+y+' c h');}
function rrect(x,y,w,h,r,hex,line){if(hex)fill(hex);if(line){stroke(line);op('1 w');}rpath(x,y,w,h,r);op(hex&&line?'B':(line?'S':'f'));}
function line(x1,y1,x2,y2,hex,w,dash){stroke(hex);op((w||1)+' w');if(dash)op('['+dash+'] 0 d');op(x1+' '+y1+' m '+x2+' '+y2+' l S');if(dash)op('[] 0 d');}
function text(s,x,y,size,hex,bold,align,max){s=max?fit(s,size,max,bold):clean(s);if(align==='right')x-=tw(s,size,bold);else if(align==='center')x-=tw(s,size,bold)/2;fill(hex);op('BT /'+(bold?'F2':'F1')+' '+size+' Tf '+x.toFixed(1)+' '+y+' Td ('+esc(s)+') Tj ET');return tw(s,size,bold);}
function ellipse(cx,cy,rx,ry,hex,w){stroke(hex);op(w+' w');var k=.5523;op((cx-rx)+' '+cy+' m '+(cx-rx)+' '+(cy+ry*k)+' '+(cx-rx*k)+' '+(cy+ry)+' '+cx+' '+(cy+ry)+' c '+(cx+rx*k)+' '+(cy+ry)+' '+(cx+rx)+' '+(cy+ry*k)+' '+(cx+rx)+' '+cy+' c '+(cx+rx)+' '+(cy-ry*k)+' '+(cx+rx*k)+' '+(cy-ry)+' '+cx+' '+(cy-ry)+' c '+(cx-rx*k)+' '+(cy-ry)+' '+(cx-rx)+' '+(cy-ry*k)+' '+(cx-rx)+' '+cy+' c S');}
function pill(label,x,y,bg,fg){var w=tw(label,8.5,true)+18;rrect(x,y,w,19,9,bg);text(label,x+w/2,y+6.5,8.5,fg,true,'center');return x+w+7;}
var invoiceId=clean(d.invoiceId||'INV');if(invoiceId[0]!=='#')invoiceId='#'+invoiceId;
var orderId=clean(d.orderId||'');
var siteUrl=clean(d.siteUrl||d.siteName||'');
var siteName=clean(d.siteName||siteUrl).replace(/^https?:\/\/(www\.)?/,'').split('/')[0];
var price=money(d.price);
// Page + card
rect(0,0,595,842,'#edf3ff');
rrect(39,33,523,770,18,'#dbe6f8');
rrect(36,36,523,770,18,'#ffffff');
// Branded header, clipped to the card's rounded top
op('q');op('36 686 m 559 686 l 559 788 l 559 797.9 550.9 806 541 806 c 54 806 l 44.1 806 36 797.9 36 788 c h W n');rect(36,686,523,120,'#0b1730');
fill('#173d8f');op('250 686 m 430 806 l 595 806 l 595 686 l h f');
fill('#00bfa6');op('455 686 m 559 806 l 595 806 l 595 686 l h f');
fill('#4f7cff');op('350 686 m 500 806 l 535 806 l 405 686 l h f');
op('Q');
// Logo mark: two linked ellipses, like the site logo
rrect(62,725,58,58,14,'#101d38','#315a9e');
ellipse(83,754,12,10,'#5b8cff',4.2);ellipse(100,754,12,10,'#00d4aa',4.2);
text('Uplyncio',134,751,29,'#ffffff',true);
text('Guest Posting Marketplace',136,730,11,'#b9c9e8',false);
text('INVOICE',532,782,10,'#9fb6dd',true,'right');
text(invoiceId,532,756,20,'#ffffff',true,'right',205);
if(orderId){text('ORDER ID',532,737,8.5,'#5eead4',true,'right');text(orderId,532,719,13,'#5eead4',true,'right',205);}
text(d.date||'',532,700,10,'#c7d5ef',false,'right',205);
// Parties
rrect(62,590,222,78,13,'#f7faff','#dbe7fb');rrect(311,590,222,78,13,'#f7faff','#dbe7fb');
text('BILL TO',80,646,9,'#7c8db0',true);text('FROM',329,646,9,'#7c8db0',true);
text(d.clientName||'Valued Client',80,624,16,'#102653',true,'left',190);
text('Uplyncio',329,624,16,'#102653',true);
text(d.clientEmail||'',80,604,10,'#64748b',false,'left',190);
text('info@uplyncio.com',329,604,10,'#64748b',false);
// Status / payment strip when known
var meta=[];
if(d.status)meta.push('Status: '+clean(d.status));
if(d.payMethod)meta.push('Payment: '+clean(d.payMethod));
if(meta.length){rrect(62,552,471,27,13,'#eefbf7','#bbf0dd');ellipse(79,565.5,6,6,'#00b386',1.6);line(76,565.5,78.3,563.2,'#00b386',1.6);line(78.3,563.2,82.5,568.5,'#00b386',1.6);text(meta.join('   |   '),94,561.5,10,'#166653',true,'left',420);}
// Service table
var ty=meta.length?500:522;
rrect(62,ty,471,34,10,'#eaf1ff');
text('SERVICE',80,ty+12,9.5,'#526b9c',true);text('TYPE',352,ty+12,9.5,'#526b9c',true);text('AMOUNT',515,ty+12,9.5,'#526b9c',true,'right');
var ry=ty-92;
rrect(62,ry,471,84,12,'#ffffff','#dbe7fb');
text(siteName,80,ry+56,17,'#102653',true,'left',270);
if(siteUrl&&siteUrl!==siteName)text(siteUrl,80,ry+38,10,'#64748b',false,'left',270);
var px=80,py=ry+11;
if(d.da)px=pill('DA '+clean(d.da),px,py,'#eff6ff','#2563eb');
if(d.dr)px=pill('DR '+clean(d.dr),px,py,'#ecfdf5','#15965c');
if(d.svcLabel)px=pill(clean(d.svcLabel),px,py,'#fff7e6','#c77400');
text(d.svcType||'Article Posting',352,ry+48,10.5,'#334155',true,'left',92);
text(price,515,ry+45,18,'#1450c8',true,'right',105);
// Totals
var gy=ry-118;
rrect(311,gy,222,102,14,'#f4f8ff','#cfe0fb');
text('Subtotal',329,gy+76,11,'#64748b',true);text(price,515,gy+76,11,'#102653',true,'right');
text('Additional charges',329,gy+53,11,'#64748b',true);text('None',515,gy+53,11,'#15965c',true,'right');
line(329,gy+40,515,gy+40,'#b9cdf3',1.2,'4 4');
text('TOTAL DUE',329,gy+15,11,'#102653',true);text(price,515,gy+12,21,'#2563eb',true,'right');
rrect(62,gy,232,102,14,'#ffffff','#dbe7fb');
text('Need help with this order?',80,gy+76,11.5,'#102653',true,'left',198);
text('Share your Order ID with our team',80,gy+54,10,'#64748b',false,'left',198);
text('and we will help you quickly.',80,gy+38,10,'#64748b',false,'left',198);
text('info@uplyncio.com',80,gy+15,10.5,'#2563eb',true,'left',198);
// Trust notes
var by=gy-92;
rrect(62,by,471,76,14,'#f0fdf9','#c9f2e2');
text('What happens next',80,by+52,12,'#0f513f',true);
text('Publisher has 3 days to accept your order.',80,by+34,10.5,'#42665c',false);
text('6-month link guarantee and up to 3 improvements included.',80,by+17,10.5,'#42665c',false);
ellipse(506,by+38,17,17,'#00b386',2);line(498,by+38,504,32+by,'#00b386',2.4);line(504,32+by,515,by+47,'#00b386',2.4);
// Social icons in the empty space below the invoice, each one clickable
var socials=[
 {name:'Facebook',url:'https://www.facebook.com/profile.php?id=61579091653953',bg:'#1877f2',glyph:'f',size:24,dy:-8},
 {name:'Instagram',url:'https://www.instagram.com/uplyncio',bg:'#e4405f',glyph:'',size:0,dy:0},
 {name:'X',url:'https://x.com/uplyncio',bg:'#000000',glyph:'X',size:19,dy:-6.5},
 {name:'LinkedIn',url:'https://www.linkedin.com/company/uplyncio',bg:'#0a66c2',glyph:'in',size:17,dy:-6},
 {name:'YouTube',url:'https://www.youtube.com/@uplyncio',bg:'#ff0000',glyph:'',size:0,dy:0},
 {name:'Pinterest',url:'https://www.pinterest.com/uplyncio/',bg:'#e60023',glyph:'P',size:21,dy:-7},
 {name:'TikTok',url:'https://www.tiktok.com/@uplyncio1',bg:'#000000',glyph:'',size:0,dy:0}
];
rrect(102,94,391,88,16,'#f7faff','#dbe7fb');
text('Follow Uplyncio',297.5,162,11.5,'#102653',true,'center');
text('Tips, updates and new publisher sites',297.5,148,9,'#7c8db0',false,'center');
var socX=135.5,socY=104,socS=36,socGap=12;
function disc(cx,cy,r,hex){fill(hex);var k=.5523*r;op(cx-r+' '+cy+' m '+(cx-r)+' '+(cy+k)+' '+(cx-k)+' '+(cy+r)+' '+cx+' '+(cy+r)+' c '+(cx+k)+' '+(cy+r)+' '+(cx+r)+' '+(cy+k)+' '+(cx+r)+' '+cy+' c '+(cx+r)+' '+(cy-k)+' '+(cx+k)+' '+(cy-r)+' '+cx+' '+(cy-r)+' c '+(cx-k)+' '+(cy-r)+' '+(cx-r)+' '+(cy-k)+' '+(cx-r)+' '+cy+' c h f');}
socials.forEach(function(soc,i){
 var x=socX+i*(socS+socGap),cx=x+socS/2,cy=socY+socS/2;
 if(soc.name==='Instagram'||soc.name==='YouTube'||soc.name==='TikTok')rrect(x,socY,socS,socS,10,soc.bg);
 else disc(cx,cy,socS/2,soc.bg);
 if(soc.name==='Instagram'){
   rrect(cx-10,cy-10,20,20,6,null,'#ffffff');
   ellipse(cx,cy,5.5,5.5,'#ffffff',2.2);
   disc(cx+6.5,cy+6.5,1.7,'#ffffff');
 }else if(soc.name==='YouTube'){
   fill('#ffffff');op((cx-5)+' '+(cy-7)+' m '+(cx-5)+' '+(cy+7)+' l '+(cx+8)+' '+cy+' l h f');
 }else if(soc.name==='TikTok'){
   line(cx+5,cy-6,cx+5,cy+11,'#ffffff',3);
   line(cx+5,cy+11,cx+11,cy+8,'#ffffff',3);
   disc(cx,cy-6,5,'#ffffff');
 }else{
   text(soc.glyph,cx,cy+soc.dy,soc.size,'#ffffff',true,'center');
 }
});
text('Thank you for choosing Uplyncio.',297.5,74,11,'#526b9c',true,'center');
text('Uplyncio  |  info@uplyncio.com  |  uplyncio.com',297.5,56,9.5,'#8a9ab8',false,'center');
var stream=c.join('\n');
var annotRefs=socials.map(function(soc,i){return (7+i)+' 0 R';}).join(' ');
var objs=[
'<< /Type /Catalog /Pages 2 0 R >>',
'<< /Type /Pages /Kids [3 0 R] /Count 1 >>',
'<< /Type /Page /Parent 2 0 R /MediaBox [0 0 595 842] /Resources << /Font << /F1 4 0 R /F2 5 0 R >> >> /Contents 6 0 R /Annots ['+annotRefs+'] >>',
'<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica /Encoding /WinAnsiEncoding >>',
'<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica-Bold /Encoding /WinAnsiEncoding >>',
'<< /Length '+stream.length+' >>\nstream\n'+stream+'\nendstream'
];
socials.forEach(function(soc,i){
 var x=socX+i*(socS+socGap);
 objs.push('<< /Type /Annot /Subtype /Link /Rect ['+x+' '+socY+' '+(x+socS)+' '+(socY+socS)+'] /Border [0 0 0] /A << /S /URI /URI ('+soc.url+') >> >>');
});
var pdf='%PDF-1.4\n';var offsets=[];
for(var i=0;i<objs.length;i++){offsets.push(pdf.length);pdf+=(i+1)+' 0 obj\n'+objs[i]+'\nendobj\n';}
var xref=pdf.length;
pdf+='xref\n0 '+(objs.length+1)+'\n0000000000 65535 f \n';
for(var j=0;j<offsets.length;j++)pdf+=String(offsets[j]).padStart(10,'0')+' 00000 n \n';
pdf+='trailer\n<< /Size '+(objs.length+1)+' /Root 1 0 R >>\nstartxref\n'+xref+'\n%%EOF';
return new Blob([pdf],{type:'application/pdf'});
}
function _uplSaveInvoicePdf(data){
var blob=_uplInvoicePdfBlob(data);
var url=URL.createObjectURL(blob);
var a=document.createElement('a');
a.href=url;
a.download='Uplyncio-Invoice-'+String(data.invoiceId||'invoice').replace(/^#/,'')+(data.orderId?'-'+data.orderId:'')+'.pdf';
document.body.appendChild(a);a.click();a.remove();
setTimeout(function(){URL.revokeObjectURL(url);},1000);
}
function downloadInvoice(orderId){
if(!orderId && window._currentInvoice){
var ci=window._currentInvoice;
_uplSaveInvoicePdf({
invoiceId:ci.id,orderId:ci.orderId||'',date:ci.date,
clientName:(ci.client&&ci.client.name)||'Valued Client',
clientEmail:(ci.client&&ci.client.email)||'',
siteName:(ci.site&&(ci.site.url||ci.site.n))||'',
siteUrl:(ci.site&&ci.site.url)||'',
da:ci.site&&ci.site.da,dr:ci.site&&ci.site.dr,
svcType:ci.svcType,svcLabel:ci.svcLabel,price:ci.price,
payMethod:ci.payMethod||'Account Balance'
});
return;
}
var inv=null;
try{var orders=JSON.parse(localStorage.getItem('uplyncio_buyer_orders')||'[]');inv=orders.find(function(o){return o.order_id===orderId||o.id===orderId||o.tracking_id===orderId;});}catch(e){}
if(!inv){toast('Order not found','#ef4444');return;}
var user={};try{user=JSON.parse(localStorage.getItem('uplyncio_user')||'{}');}catch(e){}
_uplSaveInvoicePdf({
invoiceId:inv.invoice_id||orderId,
orderId:(window.UplOrderId?UplOrderId.display(inv):(inv.tracking_id||inv.order_id||orderId)),
date:inv.created_at?new Date(inv.created_at).toLocaleDateString('en-US',{year:'numeric',month:'long',day:'numeric'}):'',
clientName:inv.buyer_name||inv.client_name||user.name||'Valued Client',
clientEmail:inv.buyer_email||inv.client_email||user.email||'',
siteName:inv.site_url||inv.domain||'',siteUrl:inv.site_url||inv.domain||'',
da:inv.site_da||inv.da,dr:inv.site_dr||inv.dr,
svcType:inv.service_type||'Guest Post',svcLabel:inv.placement_type||'',
price:inv.price||inv.buyer_price||0,status:inv.status||'Pending',
payMethod:inv.payment_method||''
});
}
async function checkChatFilter(text, orderId) {
try {
var uid = localStorage.getItem('uplyncio_currentUid') || '';
var r = await fetch('/api/chat-filter', {
method: 'POST',
headers: { 'Content-Type': 'application/json' },
body: JSON.stringify({ message: text, senderId: uid, orderId: orderId })
});
return await r.json();
} catch(e) { return { blocked: false }; }
}
function showChatError(msg, tip) {
var errEl = document.getElementById('chatFilterErr');
if (!errEl) {
errEl = document.createElement('div');
errEl.id = 'chatFilterErr';
errEl.style.cssText = 'position:fixed;bottom:80px;left:50%;transform:translateX(-50%);background:#1a0505;border:1.5px solid #ef4444;border-radius:12px;padding:14px 20px;max-width:420px;width:92%;z-index:99999;box-shadow:0 8px 32px rgba(239,68,68,.3)';
document.body.appendChild(errEl);
}
errEl.innerHTML = '<div style="font-size:14px;font-weight:700;color:#ef4444;margin-bottom:4px">' + msg + '</div>'
+ (tip ? '<div style="font-size:12px;color:rgba(255,255,255,.55);margin-top:4px">' + tip + '</div>' : '');
errEl.style.display = 'block';
clearTimeout(window._chatErrTimer);
window._chatErrTimer = setTimeout(function(){ if(errEl) errEl.style.display='none'; }, 5000);
}
// Intercept all chat sends in buyer
document.addEventListener('keydown', function(e) {
if (e.key === 'Enter' && !e.shiftKey) {
var inp = e.target;
if (inp && (inp.id === 'buyerChatInput' || inp.classList.contains('chat-input') || inp.closest('.chat-area'))) {
var text = inp.value.trim();
if (!text) return;
e.preventDefault();
checkChatFilter(text).then(function(result) {
if (result.blocked) {
showChatError(result.message, result.tip);
return;
}
// Allow send - trigger normal send
inp.dispatchEvent(new KeyboardEvent('keydown', { key: 'Enter', bubbles: true, cancelable: false }));
});
}
}
});
// ── BUYER NOTIFICATION SYSTEM ──
var _buyerNotifs = [];
function getBuyerNotifIcon(type) {
var icons = {'order_placed':'🛒','order_accepted':'✅','order_delivered':'📦','order_cancelled':'❌',
'order_completed':'🎉','new_message':'💬','payment':'💰','badge':'👑','dispute':'⚖️','system':'🔔'};
return icons[type] || '🔔';
}
function addBuyerNotification(type, title, body, link) {
var n = { id:'bn_'+Date.now(), type:type, title:title, body:body, link:link||null,
time:new Date().toISOString(), read:false };
_buyerNotifs.unshift(n);
if(_buyerNotifs.length > 50) _buyerNotifs = _buyerNotifs.slice(0,50);
saveBuyerNotifs();
renderBuyerNotifDot();
renderBuyerNotifList();
}
function saveBuyerNotifs() {
var uid = localStorage.getItem('uplyncio_currentUid')||'';
localStorage.setItem('uplyncio_buyer_notifs_'+uid, JSON.stringify(_buyerNotifs));
}
function loadBuyerNotifs() {
var uid = localStorage.getItem('uplyncio_currentUid')||'';
try { _buyerNotifs = JSON.parse(localStorage.getItem('uplyncio_buyer_notifs_'+uid)||'[]'); }
catch(e) { _buyerNotifs = []; }
renderBuyerNotifDot();
renderBuyerNotifList();
}
function renderBuyerNotifDot() {
var dot = document.getElementById('buyerNotifDot');
var unread = _buyerNotifs.filter(function(n){ return !n.read; }).length;
if(!dot) return;
if(unread > 0) { dot.style.display='block'; dot.textContent=unread>9?'9+':unread; }
else { dot.style.display='none'; }
}
function renderBuyerNotifList() {
var list = document.getElementById('buyerNotifList');
if(!list) return;
if(_buyerNotifs.length === 0) {
list.innerHTML='<div style="text-align:center;padding:32px 20px"><div style="font-size:32px;margin-bottom:8px">🔔</div><div style="font-size:13px;font-weight:600;color:#64748b">No notifications yet</div></div>';
return;
}
list.innerHTML = _buyerNotifs.map(function(n) {
var diff = (Date.now()-new Date(n.time).getTime())/1000;
var ago = diff<60?'Just now':diff<3600?Math.floor(diff/60)+'m ago':diff<86400?Math.floor(diff/3600)+'h ago':Math.floor(diff/86400)+'d ago';
return '<div onclick="clickBuyerNotif(\''+n.id+'\')" style="padding:12px 16px;border-bottom:1px solid #f8faff;cursor:pointer;background:'+(n.read?'#fff':'#f0f4ff')+';display:flex;gap:12px;align-items:flex-start" onmouseover="this.style.background=\'#f8faff\'" onmouseout="this.style.background=\''+(n.read?'#fff':'#f0f4ff')+'\'">'+
'<div style="font-size:20px;flex-shrink:0;line-height:1.3">'+getBuyerNotifIcon(n.type)+'</div>'+
'<div style="flex:1;min-width:0">'+
'<div style="font-size:13px;font-weight:'+(n.read?'600':'700')+';color:#0f172a;margin-bottom:2px">'+n.title+'</div>'+
'<div style="font-size:12px;color:#64748b;line-height:1.5">'+n.body+'</div>'+
'<div style="font-size:11px;color:#94a3b8;margin-top:4px">'+ago+'</div>'+
'</div>'+
(!n.read?'<div style="width:8px;height:8px;border-radius:50%;background:#4f7cff;flex-shrink:0;margin-top:4px"></div>':'')+
'</div>';
}).join('');
}
function clickBuyerNotif(id) {
var n = _buyerNotifs.find(function(x){ return x.id===id; });
if(!n) return;
n.read=true; saveBuyerNotifs(); renderBuyerNotifDot(); renderBuyerNotifList();
if(n.link) { closeBuyerNotifPanel(); if(n.link==='orders') openOrdersPage(); else if(n.link==='balance') openBalancePage(); }
}
function toggleBuyerNotifPanel() {
var panel = document.getElementById('buyerNotifPanel');
if(!panel) return;
if(panel.style.display==='flex') { closeBuyerNotifPanel(); }
else { panel.style.display='flex'; panel.style.flexDirection='column'; renderBuyerNotifList(); }
}
function closeBuyerNotifPanel() {
var p = document.getElementById('buyerNotifPanel'); if(p) p.style.display='none';
}
function markAllBuyerNotifsRead() {
_buyerNotifs.forEach(function(n){ n.read=true; });
saveBuyerNotifs(); renderBuyerNotifDot(); renderBuyerNotifList();
}
document.addEventListener('click', function(e) {
var panel = document.getElementById('buyerNotifPanel');
var bell = document.getElementById('buyerNotifBell');
if(panel && panel.style.display==='flex' && !panel.contains(e.target) && bell && !bell.contains(e.target)) closeBuyerNotifPanel();
});
// Welcome notification
(function(){
var uid = localStorage.getItem('uplyncio_currentUid')||'';
if(!uid) return;
var key = 'uplyncio_buyer_notif_welcome_'+uid;
if(!localStorage.getItem(key)) {
localStorage.setItem(key,'1');
setTimeout(function(){ addBuyerNotification('system','Welcome to Uplyncio! 👋','Browse thousands of high-DA publisher sites and place your first order.',null); }, 1000);
}
loadBuyerNotifs();
})();
// ── MOBILE SIDEBAR — BUYER ──
function toggleBuyerMobMenu(){
var sb = document.querySelector('.sidebar');
var ov = document.getElementById('mobOverlay');
if(!sb) return;
if(sb.classList.contains('mob-open')){ closeBuyerMobMenu(); }
else { sb.classList.add('mob-open'); if(ov) ov.classList.add('active'); document.body.style.overflow='hidden'; }
}
function closeBuyerMobMenu(){
var sb = document.querySelector('.sidebar');
var ov = document.getElementById('mobOverlay');
if(sb) sb.classList.remove('mob-open');
if(ov) ov.classList.remove('active');
document.body.style.overflow='';
}
// Show hamburger on mobile
(function(){
function checkMob(){
var btn = document.getElementById('mobMenuBtn');
if(btn) btn.style.display = window.innerWidth <= 768 ? 'flex' : 'none';
}
checkMob();
window.addEventListener('resize', checkMob);
// Close sidebar when clicking menu items
document.querySelectorAll('.sb-link').forEach(function(el){
el.addEventListener('click', function(){ if(window.innerWidth<=768) closeBuyerMobMenu(); });
});
})();
function formatCard(el){
var v = el.value.replace(/\D/g,'').substring(0,16);
el.value = v.replace(/(\d{4})(?=\d)/g,'$1 ');
}
function formatExpiry(el){
var v = el.value.replace(/\D/g,'').substring(0,4);
if(v.length >= 2) v = v.substring(0,2)+' / '+v.substring(2);
el.value = v;
}

/* Publisher contact for order notifications. Site listings do not carry the
   publisher email, so resolve it at order time from the publisher account.
   Uplyncio Team sites notify info@uplyncio.com. */
async function _uplResolvePublisherContact(src){
 src=src||{};
 var pid=src.publisher_id||src.publisherId||src._uid||src.publisherUid||'';
 var email=String(src.publisher_email||src.publisherEmail||'').trim().toLowerCase();
 var name=src.publisher_name||src.publisherName||'';
 var isTeam=!!(src.isTeamSite||_isOfficialPublisher(pid,email));
 if(isTeam) return {id:pid||'uplyncio_team_official',email:email||'info@uplyncio.com',name:name||'Uplyncio Team'};
 if(!email&&/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(String(pid))){
  try{
   var SB=(typeof SUPABASE_URL!=='undefined')?SUPABASE_URL:'https://ridafwpazwqjhimecyyl.supabase.co';
   var KEY=(typeof SUPABASE_ANON_KEY!=='undefined')?SUPABASE_ANON_KEY:'sb_publishable_WU1giuRq6nM-GbGhZZGJxg_dnWSwYS3';
   var r=await fetch(SB+'/rest/v1/users?select=id,email&id=eq.'+encodeURIComponent(pid)+'&limit=1',{headers:{'apikey':KEY,'Authorization':'Bearer '+KEY}});
   var d=await r.json();
   if(Array.isArray(d)&&d[0]&&d[0].email) email=String(d[0].email).trim().toLowerCase();
  }catch(e){}
 }
 return {id:pid,email:email,name:name||'Publisher'};
}
/* Publisher bell notification (notifications table) — new order / client message */
async function _pubNotify(publisherId,publisherEmail,title,message,icon){
 if(!publisherEmail&&publisherId==='uplyncio_team_official') publisherEmail='info@uplyncio.com';
 try{
  var SB=(typeof SUPABASE_URL!=='undefined')?SUPABASE_URL:'https://ridafwpazwqjhimecyyl.supabase.co';
  var KEY=(typeof SUPABASE_ANON_KEY!=='undefined')?SUPABASE_ANON_KEY:'sb_publishable_WU1giuRq6nM-GbGhZZGJxg_dnWSwYS3';
  var h={'apikey':KEY,'Authorization':'Bearer '+KEY,'Content-Type':'application/json'};
  var uuid=/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(String(publisherId||''))?publisherId:null;
  if(!uuid&&publisherEmail){
   var r=await fetch(SB+'/rest/v1/users?select=id&email=eq.'+encodeURIComponent(String(publisherEmail).toLowerCase())+'&limit=1',{headers:h});
   var d=await r.json(); if(Array.isArray(d)&&d[0])uuid=d[0].id;
  }
  if(!uuid)return false;
  var h2=Object.assign({},h,{'Prefer':'return=minimal'});
  var r2=await fetch(SB+'/rest/v1/notifications',{method:'POST',headers:h2,body:JSON.stringify({user_id:uuid,title:title,message:message,icon:icon||'🔔'})});
  return r2.ok;
 }catch(e){ return false; }
}
async function buyerMessagePublisher(orderId){
 var msg=prompt('Message to publisher (order '+orderId+'):');
 if(!msg||!msg.trim())return;
 msg=msg.trim();
 var orders=JSON.parse(localStorage.getItem('uplyncio_buyer_orders')||'[]');
 var o=orders.find(function(x){return (x.tracking_id||x.order_id||x.id)===orderId;})||{};
 var site=o.site_url||o.site||o.domain||'';
 var buyerName=o.buyer_name||'Buyer';
 var ok=await _pubNotify(o.publisher_id,o.publisher_email,'💬 New message from client','Order '+orderId+(site?' · '+site:'')+'\n\n'+msg,'💬');
 try{if(window.UplyncioEmail&&o.publisher_email)UplyncioEmail.queue('publisher_new_message',o.publisher_email,{name:o.publisher_name||'Publisher',buyer_name:buyerName,order_id:orderId,site_url:site,message:msg});}catch(e){}
 toast(ok?'💬 Message sent — publisher notified (bell + email)':'💬 Message sent — publisher notified by email','#4f7cff');
}
async function placeOrderSuccess(price, payMethod){
setTimeout(checkBuyerBadge, 500);
var site = selectedSite;
var uid = localStorage.getItem('uplyncio_currentUid')||'guest';
var userData = JSON.parse(localStorage.getItem('uplyncio_user')||'{}');
var now = new Date().toISOString();
var oKw = document.getElementById('oKeywords');
var oNote = document.getElementById('oInstructions');
var _pairs = getAnchorPairs().filter(function(pr){return pr.anchor&&_uplNormUrl(pr.link);}).map(function(pr){return {anchor:pr.anchor,link:_uplNormUrl(pr.link)};});
var _art = getArticleData();
var articleContent = _art.text;
var _titleEl = _placementType==='write' ? document.getElementById('oTitle') : null;
var _reqParts = [];
if(oNote&&oNote.value.trim()) _reqParts.push(oNote.value.trim());
if(_titleEl&&_titleEl.value.trim()) _reqParts.push('Suggested article title: '+_titleEl.value.trim());
if(selectedSvcType==='li') _reqParts.push('Link Insertion: '+_liLinks+(_liLinks===2?' links (price includes +50% for the 2nd link)':' link (standard LI price)'));
if(_pairs.length) _reqParts.push('Anchor texts & links:\n'+_pairs.map(function(pr,i){return (i+1)+'. '+pr.anchor+' → '+pr.link;}).join('\n'));
if(_art.fileLink) _reqParts.push('Article file link: '+_art.fileLink);
if(_art.docChecked) _reqParts.push('Article doc checked by Uplyncio: '+_art.docLinks.length+' link(s)/anchor(s) found'+(_art.docLinks.length?(':\n'+_art.docLinks.map(function(l,i){return (i+1)+'. '+l.anchor+' → '+l.link;}).join('\n')):''));
if(_art.images.length) _reqParts.push('Article images uploaded: '+_art.images.length+' (included in the article)');
if(oKw&&oKw.value.trim()) _reqParts.push('Target keywords: '+oKw.value.trim());

var _pubContact = await _uplResolvePublisherContact(site);
var orderData = {
  buyer_id: uid, buyer_email: userData.email||'', buyer_name: userData.name||'Buyer',
  publisher_id: _pubContact.id||site._uid||site.publisherUid||site.publisher_id||'',
  publisher_email: _pubContact.email||'', publisher_name: _pubContact.name||site.publisherName||'Publisher',
  site_url: site.url||'', site_da: site.da||0, site_dr: site.dr||0,
  service_type: selectedSvcType==='li' ? ('Link Insertion · '+_liLinks+(_liLinks===2?' links (+50%)':' link')) : (_placementType==='write' ? 'Write + Publish' : 'Publish Only'),
  price: price, publisher_price: Math.round(price * 0.75),
  pay_method: payMethod,
  target_url: _pairs.length ? _pairs[0].link : '',
  anchor_text: _pairs.length ? _pairs[0].anchor : '',
  anchor_links: _pairs,
  target_urls: _pairs.map(function(pr){return pr.link;}),
  anchor_texts: _pairs.map(function(pr){return pr.anchor;}),
  article_title: _titleEl ? _titleEl.value.trim() : '',
  keywords: oKw ? oKw.value.trim() : '',
  requirements: _reqParts.join('\n\n'),
  article_content: articleContent,
  article_html: _art.html,
  article_images: _art.images,
  article_file_link: _art.fileLink,
  article_input_mode: _art.inputMode||'text',
  article_doc_name: _art.docName||'',
  article_doc_links: _art.docLinks||[],
  article_doc_checked: !!_art.docChecked,
  tat: site.tat||7,
  status: 'Pending', created_at: now, updated_at: now
};

// Save to Supabase via API (real order)
var orderId = (window._pendingOrder && window._pendingOrder.id) ? window._pendingOrder.id : (window.UplOrderId ? await UplOrderId.next() : ('UPL-'+new Date().getFullYear()+'-'+String(10483+Math.floor(Math.random()*80000)).padStart(5,'0')));
orderData.tracking_id = orderId; orderData.order_id = orderId; orderData.invoice_id = (window._currentInvoice&&window._currentInvoice.id)||'';
try {
  var r = await fetch('/api/orders?action=place', {
    method: 'POST',
    headers: {'Content-Type': 'application/json'},
    body: JSON.stringify(orderData)
  });
  var res = await r.json();
  if(res.success && res.order){
    if(res.order.tracking_id) orderId = res.order.tracking_id; else if(/^UPL-\d{4}-\d+$/.test(res.order.order_id||'')) orderId = res.order.order_id;
    orderData.tracking_id = orderId;
    orderData.order_id = orderId;
    orderData.id = orderId;
    // Deduct balance locally
    var curBal = parseFloat(localStorage.getItem('uplyncio_balance')||'0');
    localStorage.setItem('uplyncio_balance', Math.max(0, curBal - price).toFixed(2));
    updateBalanceDisplay();
  }
} catch(e){ console.warn('Order API:', e.message); }

// Save to Supabase orders table (tracking_id column after ORDER_TRACKING_ID.sql)
try{
  if(typeof SUPABASE_URL!=='undefined'){
    await fetch(SUPABASE_URL+'/rest/v1/orders',{method:'POST',
      headers:{'apikey':SUPABASE_ANON_KEY,'Authorization':'Bearer '+SUPABASE_ANON_KEY,'Content-Type':'application/json','Prefer':'return=minimal'},
      body:JSON.stringify({order_id:orderId,tracking_id:orderId,buyer_id:orderData.buyer_id,publisher_id:orderData.publisher_id,site_url:orderData.site_url,price:orderData.price,status:orderData.status,created_at:orderData.created_at})});
  }
}catch(e){}
// Save locally as backup
var orders = JSON.parse(localStorage.getItem('uplyncio_buyer_orders')||'[]');
orders.unshift({...orderData, order_id: orderId, tracking_id: orderId, id: orderId, domain: site.url||''});
localStorage.setItem('uplyncio_buyer_orders', JSON.stringify(orders.slice(0,200)));

var _invoiceMailOk=false;
try{
var _inv=window._currentInvoice||{};
var _ed={name:userData.name||'Buyer',buyer_name:userData.name||'Buyer',invoice_id:_inv.id?('#'+_inv.id):'',date:_inv.date||new Date().toLocaleDateString('en-US',{year:'numeric',month:'long',day:'numeric'}),order_id:orderId,site_url:site.url||'',site_da:(site.da!=null&&site.da!=='')?site.da:'—',site_dr:(site.dr!=null&&site.dr!=='')?site.dr:'—',service_type:(_inv.svcType?_inv.svcType+' · ':'')+orderData.service_type,amount:'$'+price,publisher_amount:'$'+orderData.publisher_price,payment_method:(payMethod==='Balance'?'Account Balance':payMethod),target_url:_pairs.length?_pairs.map(function(pr){return pr.link;}).join(' • '):orderData.target_url,anchor_text:_pairs.length?_pairs.map(function(pr){return pr.anchor;}).join(' • '):orderData.anchor_text,tat:orderData.tat,buyer_email:orderData.buyer_email,publisher_email:orderData.publisher_email};
// notifications.js lazy-loads on first interaction; make sure it is here
// before queueing, otherwise the invoice email would be silently skipped.
if(!window.UplyncioEmail){await new Promise(function(res){var _sc=document.createElement('script');_sc.src='/emails/notifications.js';_sc.onload=res;_sc.onerror=res;document.body.appendChild(_sc);setTimeout(res,4000);});}
if(window.UplyncioEmail){
// Client invoice email — exactly once per order (no duplicate on retry).
var _mailKey='uplyncio_invoice_mailed_'+orderId;
var _alreadyMailed=false;try{_alreadyMailed=!!localStorage.getItem(_mailKey);}catch(e){}
if(_alreadyMailed){_invoiceMailOk=true;}
else{_invoiceMailOk=await UplyncioEmail.queue('buyer_order_placed',orderData.buyer_email,_ed);if(_invoiceMailOk){try{localStorage.setItem(_mailKey,'1');}catch(e){}}}
// Publisher new-order email — exactly once per order (no duplicate on retry).
var _pubMailKey='uplyncio_publisher_order_mailed_'+orderId;
var _pubMailed=false;try{_pubMailed=!!localStorage.getItem(_pubMailKey);}catch(e){}
if(orderData.publisher_email&&!_pubMailed){
var _pubMailOk=await UplyncioEmail.queue('publisher_new_order',orderData.publisher_email,Object.assign({},_ed,{name:orderData.publisher_name}));
if(_pubMailOk){try{localStorage.setItem(_pubMailKey,'1');}catch(e){}}
}
var _admMailKey='uplyncio_admin_order_mailed_'+orderId;
var _admMailed=false;try{_admMailed=!!localStorage.getItem(_admMailKey);}catch(e){}
if(!_admMailed){
var _admMailOk=await UplyncioEmail.queue('admin_new_order',UplyncioEmail.adminEmail,_ed);
if(_admMailOk){try{localStorage.setItem(_admMailKey,'1');}catch(e){}}
}
}}catch(e){}
// Publisher bell notification — awaited, exactly once per order.
var _pubBellKey='uplyncio_publisher_order_bell_'+orderId;
var _pubBelled=false;try{_pubBelled=!!localStorage.getItem(_pubBellKey);}catch(e){}
if(!_pubBelled){
var _pubBellOk=await _pubNotify(orderData.publisher_id,orderData.publisher_email,'🛒 New order '+orderId,'Order '+orderId+' for '+(site.url||'your site')+' — your earnings $'+orderData.publisher_price+'. Open Orders to accept within 3 days.','🛒');
if(_pubBellOk){try{localStorage.setItem(_pubBellKey,'1');}catch(e){}}
}
addBuyerNotification('order_placed', '✅ Order Placed! ' + orderId,
'Your order on ' + (site.url||'') + ' is pending publisher acceptance. We\'ll notify you when they respond.', 'orders');
window._pendingOrder = null;
closePaymentModal();
closeModal();
showToast(_invoiceMailOk ? ('✅ Order ' + orderId + ' done! Your invoice has been sent to ' + (orderData.buyer_email||'your email') + '. The publisher has 3 days to accept.') : ('✅ Order ' + orderId + ' done! The publisher has 3 days to accept.')); 
updateCartNav();
}
// ── BUYER VERIFIED BADGE ──
function checkBuyerBadge(){
try{
var uid = localStorage.getItem('uplyncio_currentUid');
if(!uid) return;
var orders = JSON.parse(localStorage.getItem('uplyncio_buyer_orders')||'[]');
var completed = orders.filter(function(o){ return o.status==='Completed'; }).length;
var users = JSON.parse(localStorage.getItem('uplyncio_users')||'{}');
var user = JSON.parse(localStorage.getItem('uplyncio_user')||'{}');
if(completed >= 10 && !user.buyerVerified){
user.buyerVerified = true;
user.buyerVerifiedDate = new Date().toISOString();
localStorage.setItem('uplyncio_user', JSON.stringify(user));
if(users[user.email]){
users[user.email].buyerVerified = true;
localStorage.setItem('uplyncio_users', JSON.stringify(users));
}
showToast('🎉 You earned the ✅ Verified Buyer badge! It now shows on your profile.');
}
}catch(e){}
}
// ═══════════════════════════════════
// CAMPAIGN MODE
// ═══════════════════════════════════
var _campReviewMatches = [];
var _campEditingId = null;
function campKey(){ return 'uplyncio_campaigns_'+(localStorage.getItem('uplyncio_currentUid')||'guest'); }
function getCampaigns(){ try{ return JSON.parse(localStorage.getItem(campKey())||'[]'); }catch(e){ return []; } }
function saveCampaignsLocal(arr){ localStorage.setItem(campKey(), JSON.stringify(arr)); }
function monthKey(){ var d=new Date(); return d.getFullYear()+'-'+(d.getMonth()+1); }
function resetMonthlyIfNeeded(c){
var mk = monthKey();
if(c.currentMonth !== mk){
c.currentMonth = mk;
c.linksPlacedThisMonth = 0;
c.spentThisMonth = 0;
}
return c;
}
function ensureCampaignsModal(){
if(document.getElementById('campaignsModal')) return;
var modal = document.createElement('div');
modal.id = 'campaignsModal';
modal.style.cssText = 'display:none;position:fixed;inset:0;background:rgba(15,23,42,.6);backdrop-filter:blur(5px);z-index:9999;align-items:flex-start;justify-content:center;overflow-y:auto;padding:20px';
modal.innerHTML = '<div class="modal" style="max-width:820px">'
+ '<div style="padding:0;border-bottom:1px solid #e2e8f0;position:sticky;top:0;background:#fff;z-index:2;border-radius:18px 18px 0 0">'
+ '<div style="display:flex;align-items:center;justify-content:space-between;padding:16px 24px 0">'
+ '<div style="font-size:20px;font-weight:800;color:#0f172a;font-family:Manrope,sans-serif">Campaigns & Orders</div>'
+ '<button onclick="closeCampaigns()" style="width:32px;height:32px;border-radius:8px;border:1px solid #e2e8f0;background:#f8faff;cursor:pointer;font-size:16px">✕</button>'
+ '</div>'
+ '<div style="display:flex;gap:0;padding:0 24px;margin-top:12px">'
+ '<button id="campTabCamp" onclick="switchCampTab(\'campaigns\')" style="padding:10px 20px;font-size:13px;font-weight:700;cursor:pointer;font-family:inherit;border:none;background:none;color:#4f7cff;border-bottom:2px solid #4f7cff">Campaigns</button>'
+ '<button id="campTabBulk" onclick="switchCampTab(\'bulk\')" style="padding:10px 20px;font-size:13px;font-weight:700;cursor:pointer;font-family:inherit;border:none;background:none;color:#94a3b8;border-bottom:2px solid transparent">Bulk Orders</button>'
+ '<button id="campTabHistory" onclick="switchCampTab(\'history\')" style="padding:10px 20px;font-size:13px;font-weight:700;cursor:pointer;font-family:inherit;border:none;background:none;color:#94a3b8;border-bottom:2px solid transparent">Order History</button>'
+ '</div>'
+ '</div>'
+ '<div id="campModalBody" style="padding:20px 24px"></div>'
+ '<div id="campBulkBody" style="padding:20px 24px;display:none"></div>'
+ '<div id="campHistoryBody" style="padding:20px 24px;display:none"></div>'
+ '</div>';
document.body.appendChild(modal);
}
// ── HOW TO USE ACCORDION ──
function toggleBuyerHelp(){
var b=document.getElementById('buyerHelpBody');
var i=document.getElementById('buyerHelpIcon');
var btn=document.getElementById('buyerHelpBtn');
if(!b) return;
var open=b.style.display==='none'||b.style.display==='';
b.style.display=open?'block':'none';
if(i){ i.textContent=open?'−':'+'; i.style.transform=open?'rotate(180deg)':'none'; }
if(btn) btn.setAttribute('aria-expanded',open?'true':'false');
}

function toggleBuyerSeo(){
var b=document.getElementById('buyerSeoBody');
var i=document.getElementById('buyerSeoIcon');
var btn=document.getElementById('buyerSeoBtn');
if(!b) return;
var open=b.style.display==='none'||b.style.display==='';
b.style.display=open?'block':'none';
if(i){ i.textContent=open?'\u2212':'+'; i.style.transform=open?'rotate(180deg)':'none'; }
if(btn) btn.setAttribute('aria-expanded',open?'true':'false');
}
function htuToggleFaq(header){
var content=header.nextElementSibling;
var icon=header.querySelector('span:last-child');
var isOpen=content.style.display==='block';
content.style.display=isOpen?'none':'block';
icon.style.transform=isOpen?'rotate(0deg)':'rotate(45deg)';
}
function openCampaigns(){
if(!requireBuyerLogin()) return;
var tk=document.getElementById('verifiedTicker'); if(tk) tk.style.display='none';
ensureCampaignsModal();
document.getElementById('campaignsModal').style.display='flex';
document.body.style.overflow='hidden';
switchCampTab('campaigns');
renderCampaignsList();
renderBulkOrdersTab();
renderOrderHistory();
// Background sync from Supabase (non-blocking)
try{
var uid = localStorage.getItem('uplyncio_currentUid')||'';
fetch('/api/orders?resource=campaigns&buyer_id='+encodeURIComponent(uid))
.then(function(r){return r.json();})
.then(function(res){
if(res && res.success && Array.isArray(res.campaigns) && res.campaigns.length){
// Merge: server is source of truth for fields, keep local-only campaigns too
var local = getCampaigns();
var serverIds = res.campaigns.map(function(c){return c.campaign_id;});
var merged = res.campaigns.map(function(sc){
return {
id: sc.campaign_id, name: sc.name, accountType: sc.account_type, companyName: sc.company_name,
category: sc.category, minDA: sc.min_da, minDR: sc.min_dr, monthlyBudget: sc.monthly_budget,
linksPerMonth: sc.links_per_month, mode: sc.mode, contentSource: sc.content_source,
articleInputType: sc.article_input_type||'paste', articleContent: sc.article_content, articleLink: sc.article_link, specialRequirements: sc.special_requirements,
topicBrief: sc.topic_brief, targetAudience: sc.target_audience, tone: sc.tone,
targetUrl: sc.target_url,
targetUrls: sc.target_urls ? sc.target_urls.split('|||') : (sc.target_url ? [sc.target_url] : []),
anchorTexts: sc.anchor_texts ? sc.anchor_texts.split('|||') : [],
excludeDomains: sc.exclude_domains ? sc.exclude_domains.split(',') : [],
usedDomains: sc.used_domains ? sc.used_domains.split(',') : [],
orderHistory: (function(){ try{ return JSON.parse(sc.order_history||'[]'); }catch(e){ return []; } })(),
nicheDiversity: sc.niche_diversity, status: sc.status,
linksPlacedThisMonth: sc.links_placed_this_month||0, spentThisMonth: sc.spent_this_month||0,
totalLinks: sc.total_links||0, totalSpent: sc.total_spent||0, currentMonth: sc.current_month,
createdAt: sc.created_at
};
});
local.forEach(function(lc){ if(serverIds.indexOf(lc.id)===-1) merged.push(lc); });
saveCampaignsLocal(merged);
renderCampaignsList();
}
}).catch(function(){});
}catch(e){}
}
function closeCampaigns(){
var tk=document.getElementById('verifiedTicker'); if(tk) tk.style.display='block';
var modal=document.getElementById('campaignsModal');
if(modal) modal.style.display='none';
document.body.style.overflow='';
}
function switchCampTab(tab){
['campaigns','bulk','history'].forEach(function(t){
var btn = document.getElementById('campTab'+(t==='campaigns'?'Camp':t==='bulk'?'Bulk':'History'));
var body = document.getElementById(t==='campaigns'?'campModalBody':t==='bulk'?'campBulkBody':'campHistoryBody');
if(btn){btn.style.color=t===tab?'#4f7cff':'#94a3b8';btn.style.borderBottom=t===tab?'2px solid #4f7cff':'2px solid transparent';}
if(body) body.style.display=t===tab?'block':'none';
});
}
function renderBulkOrdersTab(){
var body = document.getElementById('campBulkBody');
if(!body) return;
var bulkOrders = [];
try{ bulkOrders = JSON.parse(localStorage.getItem('uplyncio_bulk_orders_'+(localStorage.getItem('uplyncio_currentUid')||''))||'[]'); }catch(e){}
body.innerHTML = '<div style="background:#f0f4ff;border:1px solid #c7d7ff;border-radius:12px;padding:16px 20px;margin-bottom:16px">'
+'<div style="font-size:14px;font-weight:700;color:#1a202c;margin-bottom:8px">How Bulk Orders work</div>'
+'<div style="font-size:12.5px;color:#475569;line-height:1.7">Upload a CSV file with your sites list (domain, target URL, anchor text) and we process all orders at once. Download the template, fill it in, upload, review, and submit.</div>'
+'</div>'
+'<div style="display:flex;gap:10px;margin-bottom:20px">'
+'<button onclick="downloadBulkTemplate()" style="padding:10px 20px;background:#fff;border:1.5px solid #e2e8f0;border-radius:10px;font-size:13px;font-weight:700;cursor:pointer;font-family:inherit;color:#475569">⬇ Download CSV Template</button>'
+'<label style="padding:10px 20px;background:#4f7cff;color:#fff;border:none;border-radius:10px;font-size:13px;font-weight:700;cursor:pointer;font-family:inherit;display:flex;align-items:center;gap:6px">'
+'📤 Upload CSV<input type="file" accept=".csv" onchange="handleBulkCSV(this)" style="display:none">'
+'</label>'
+'</div>'
+'<div id="bulkPreview"></div>'
+(bulkOrders.length ? '<div style="margin-top:20px;font-size:13px;font-weight:700;color:#1a202c;margin-bottom:10px">Previous Bulk Orders</div>' + bulkOrders.map(function(bo,i){
var _bEsc=(typeof _ordEsc==='function')?_ordEsc:function(v){return String(v==null?'':v);};
var _bRows=(bo.orders||[]).map(function(r){return '<div style="display:flex;justify-content:space-between;gap:10px;padding:7px 2px;border-bottom:1px solid #f1f5f9;font-size:12px"><span style="font-weight:700;color:#2563eb;overflow-wrap:anywhere">'+_bEsc(r.domain||'')+'</span><span style="color:#475569;overflow-wrap:anywhere;text-align:right">'+_bEsc(r.anchor||'')+' → '+_bEsc(r.targetUrl||'')+'</span></div>';}).join('');
return '<div style="background:#f8faff;border:1px solid #e2e8f0;border-radius:12px;padding:12px 14px;margin-bottom:8px">'
+'<div style="display:flex;align-items:center;justify-content:space-between;gap:10px"><div><span style="font-weight:700;font-size:13px;color:#1a202c">Batch '+(i+1)+'</span> <span style="font-size:12px;color:#94a3b8">'+bo.count+' orders • '+bo.date+'</span></div>'
+'<span style="padding:3px 10px;border-radius:20px;font-size:10.5px;font-weight:700;background:'+(bo.status==='Processed'?'#d1fae5;color:#065f46':'#fef3c7;color:#92400e')+'">'+bo.status+'</span></div>'
+(_bRows?'<details style="margin-top:8px"><summary style="cursor:pointer;font-size:12.5px;font-weight:800;color:#2563eb">View batch rows</summary><div style="margin-top:6px">'+_bRows+'</div></details>':'')
+'</div>';
}).join('') : '');
}
function downloadBulkTemplate(){
var csv = 'site_domain,target_url,anchor_text,content_source,notes\\n';
csv += 'example.com,https://yoursite.com/page,your keyword,publisher_writes,Any special notes\\n';
csv += 'another-site.com,https://yoursite.com/other,another anchor,you_provide,\\n';
var blob = new Blob([csv], {type:'text/csv'});
var a = document.createElement('a');
a.href = URL.createObjectURL(blob);
a.download = 'uplyncio-bulk-order-template.csv';
a.click();
showToast('📥 CSV template downloaded!');
}
function handleBulkCSV(input){
var file = input.files[0];
if(!file) return;
var reader = new FileReader();
reader.onload = function(e){
var lines = e.target.result.split('\\n').filter(function(l){return l.trim();});
if(lines.length < 2){ showToast('CSV is empty'); return; }
var headers = lines[0].split(',').map(function(h){return h.trim().toLowerCase();});
var orders = [];
for(var i=1;i<lines.length;i++){
var cols = lines[i].split(',');
if(cols.length < 3) continue;
orders.push({domain:cols[0].trim(), targetUrl:cols[1].trim(), anchor:cols[2].trim(), content:cols[3]?cols[3].trim():'publisher_writes', notes:cols[4]?cols[4].trim():''});
}
if(!orders.length){ showToast('No valid rows found'); return; }
renderBulkPreview(orders);
};
reader.readAsText(file);
input.value='';
}
function renderBulkPreview(orders){
var preview = document.getElementById('bulkPreview');
if(!preview) return;
window._pendingBulkOrders = orders;
var total = 0;
var html = '<div style="font-size:14px;font-weight:700;color:#1a202c;margin-bottom:10px">Review '+orders.length+' orders</div>'
+'<div style="max-height:300px;overflow-y:auto;border:1px solid #e2e8f0;border-radius:10px">'
+'<table style="width:100%;border-collapse:collapse;font-size:12px">'
+'<thead><tr style="background:#f8faff"><th style="padding:8px 12px;text-align:left;font-weight:700;color:#64748b;border-bottom:1px solid #e2e8f0">Site</th><th style="padding:8px 12px;text-align:left;font-weight:700;color:#64748b;border-bottom:1px solid #e2e8f0">Target URL</th><th style="padding:8px 12px;text-align:left;font-weight:700;color:#64748b;border-bottom:1px solid #e2e8f0">Anchor</th><th style="padding:8px 12px;text-align:right;font-weight:700;color:#64748b;border-bottom:1px solid #e2e8f0">Est. Price</th></tr></thead><tbody>';
orders.forEach(function(o){
var site = _allSites.find(function(s){return s.url.toLowerCase().indexOf(o.domain.toLowerCase())>=0;});
var price = site ? (o.content==='you_provide'?site.gP:site.wP||site.gP) : 0;
total += price;
html += '<tr><td style="padding:8px 12px;border-bottom:1px solid #f8faff;font-weight:600;color:#4f7cff">'+escapeHtml(o.domain)+'</td>'
+'<td style="padding:8px 12px;border-bottom:1px solid #f8faff;color:#475569;max-width:200px;overflow:hidden;text-overflow:ellipsis">'+escapeHtml(o.targetUrl)+'</td>'
+'<td style="padding:8px 12px;border-bottom:1px solid #f8faff;color:#475569">'+escapeHtml(o.anchor)+'</td>'
+'<td style="padding:8px 12px;border-bottom:1px solid #f8faff;text-align:right;font-weight:700">'+(price?'$'+price:'TBD')+'</td></tr>';
});
html += '</tbody></table></div>';
html += '<div style="display:flex;align-items:center;justify-content:space-between;margin-top:14px;padding:14px 16px;background:#f0fdf4;border:1px solid #bbf7d0;border-radius:10px">'
+'<div><span style="font-size:12px;color:#64748b">Estimated total:</span> <span style="font-size:18px;font-weight:800;color:#1a202c;font-family:Manrope,sans-serif">$'+total+'</span></div>'
+'<button onclick="submitBulkOrders()" style="padding:10px 24px;background:#16a34a;color:#fff;border:none;border-radius:10px;font-size:13px;font-weight:700;cursor:pointer;font-family:inherit">Submit '+orders.length+' Orders</button>'
+'</div>';
preview.innerHTML = html;
}
function submitBulkOrders(){
var orders = window._pendingBulkOrders||[];
if(!orders.length){ showToast('No orders to submit'); return; }
var uid = localStorage.getItem('uplyncio_currentUid')||'';
var bulkHistory = [];
try{ bulkHistory = JSON.parse(localStorage.getItem('uplyncio_bulk_orders_'+uid)||'[]'); }catch(e){}
bulkHistory.push({count:orders.length, date:new Date().toLocaleDateString(), status:'Pending', orders:orders});
localStorage.setItem('uplyncio_bulk_orders_'+uid, JSON.stringify(bulkHistory));
window._pendingBulkOrders = [];
showToast('📦 '+orders.length+' bulk orders submitted! We will process them shortly.');
renderBulkOrdersTab();
}
function renderOrderHistory(){
var body = document.getElementById('campHistoryBody');
if(!body) return;
var uid = localStorage.getItem('uplyncio_currentUid')||'';
var data = JSON.parse(localStorage.getItem('uplyncio_data_'+uid)||'{}');
var orders = data.orders || [];
try{ var _bo = JSON.parse(localStorage.getItem('uplyncio_buyer_orders')||'[]'); if(Array.isArray(_bo)&&_bo.length) orders = _bo; }catch(e){}
if(!orders.length){
body.innerHTML = '<div style="text-align:center;padding:50px 20px;color:#94a3b8"><div style="font-size:44px;margin-bottom:14px;opacity:.3">📦</div><div style="font-size:15px;font-weight:700;color:#374151;margin-bottom:6px">No orders yet</div><div style="font-size:13px">Your order history will appear here after your first purchase.</div></div>';
return;
}
var html = '<div style="max-height:500px;overflow-y:auto">';
orders.slice().reverse().forEach(function(o){
var sc = {Pending:'#f59e0b',Accepted:'#4f7cff',Delivered:'#7c3aed',Completed:'#16a34a',Disputed:'#ef4444',Cancelled:'#94a3b8'};
html += '<div style="display:flex;align-items:center;justify-content:space-between;gap:10px;padding:12px 16px;border-bottom:1px solid #f8faff">'
+'<div style="min-width:0"><div style="font-size:13px;font-weight:700;color:#1a202c;overflow-wrap:anywhere">'+(o.siteUrl||o.site_url||o.site||o.domain||'—')+'</div><div style="font-size:11px;color:#94a3b8;margin-top:2px">'+(window.UplOrderId?UplOrderId.display(o):(o.orderId||o.order_id||o.tracking_id||''))+ ' • '+((o.createdAt||o.created_at||o.date)?new Date(o.createdAt||o.created_at||o.date).toLocaleDateString():'')+(o.campaign_id?' • 📊 Campaign order':'')+'</div></div>'
+'<div style="display:flex;align-items:center;gap:10px"><span style="font-weight:700;font-size:13px">$'+(o.price||0)+'</span>'
+'<span style="padding:3px 10px;border-radius:20px;font-size:10.5px;font-weight:700;background:'+(sc[o.status]||'#94a3b8')+'22;color:'+(sc[o.status]||'#94a3b8')+'">'+(o.status||'Pending')+'</span></div>'
+'</div>';
});
html += '</div>';
body.innerHTML = html;
}
function campSyncRemote(method, payload, idForPatch){
try{
var uid = localStorage.getItem('uplyncio_currentUid')||'';
var user = JSON.parse(localStorage.getItem('uplyncio_user')||'{}');
var url = '/api/orders?resource=campaigns';
if(method==='PATCH') url += '&campaign_id='+encodeURIComponent(idForPatch);
var body = Object.assign({}, payload, { buyer_id: uid, buyer_email: user.email||'' });
fetch(url, { method: method, headers:{'Content-Type':'application/json'}, body: JSON.stringify(body) }).catch(function(){});
}catch(e){}
}
function renderCampaignsList(){
var body = document.getElementById('campModalBody');
if(!body) return;
var campaigns = getCampaigns().map(resetMonthlyIfNeeded);
saveCampaignsLocal(campaigns);
if(typeof uplRenderCampSide==='function') uplRenderCampSide(campaigns);
var helpHTML = '<div style="background:#fff;border:1px solid #e2e8f0;border-radius:12px;margin-bottom:16px;overflow:hidden">'
+'<div onclick="toggleCampHelp()" style="padding:13px 16px;display:flex;align-items:center;justify-content:space-between;cursor:pointer;user-select:none;background:#f8faff">'
+'<div style="display:flex;align-items:center;gap:10px"><span style="width:22px;height:22px;border-radius:50%;background:#4f7cff;color:#fff;font-size:12px;font-weight:800;display:flex;align-items:center;justify-content:center;flex-shrink:0">?</span>'
+'<span style="font-size:13px;font-weight:700;color:#1a202c">How does Campaign Mode work?</span></div>'
+'<span id="campHelpIcon" style="font-size:18px;color:#4f7cff;font-weight:300">+</span></div>'
+'<div id="campHelpBody" style="display:none;padding:18px 20px;border-top:1px solid #e2e8f0;background:#fff">'
+'<div style="font-size:12.5px;color:#475569;line-height:1.8;margin-bottom:14px">Campaign Mode lets you set your link building goals once — niche, budget, and content — and Uplyncio keeps placing orders across matching publisher sites for you, instead of you ordering site by site every time.</div>'
+'<div style="display:grid;grid-template-columns:1fr 1fr;gap:16px">'
+'<div><div style="font-size:12px;font-weight:700;color:#0f172a;margin-bottom:6px">1. Set up once</div><div style="font-size:12px;color:#475569;line-height:1.7">Choose your niche, minimum DA/DR, monthly budget and how many links you want — and tell us if you\'ll send the article or want our publishers to write it.</div></div>'
+'<div><div style="font-size:12px;font-weight:700;color:#0f172a;margin-bottom:6px">2. We match sites</div><div style="font-size:12px;color:#475569;line-height:1.7">We scan all matching publisher sites and pick the best options within your budget — cheapest qualifying sites first.</div></div>'
+'<div><div style="font-size:12px;font-weight:700;color:#0f172a;margin-bottom:6px">3. One order per site</div><div style="font-size:12px;color:#475569;line-height:1.7">If a campaign matches sites from different publishers, each one gets its own order with the same content and target link — your anchor text rotates automatically so it stays natural.</div></div>'
+'<div><div style="font-size:12px;font-weight:700;color:#0f172a;margin-bottom:6px">4. Manual or Auto</div><div style="font-size:12px;color:#475569;line-height:1.7">Manual mode shows you the matches first — you approve before anything is ordered. Auto mode places matching orders immediately once you click "Run Campaign".</div></div>'
+'</div></div></div>';
var balance = parseFloat(localStorage.getItem('uplyncio_balance')||'0');
var balanceHTML = '<div style="display:flex;align-items:center;justify-content:space-between;background:#f8faff;border:1px solid #e2e8f0;border-radius:10px;padding:12px 16px;margin-bottom:16px">'
+'<div><div style="font-size:11px;color:#94a3b8;font-weight:600;text-transform:uppercase;letter-spacing:.4px">Available balance</div>'
+'<div style="font-size:18px;font-weight:800;color:#1a202c;font-family:Manrope,sans-serif">$'+balance.toFixed(2)+'</div></div>'
+'<button onclick="closeCampaigns();openAddFunds();" style="padding:9px 16px;background:#4f7cff;color:#fff;border:none;border-radius:9px;font-size:12.5px;font-weight:700;cursor:pointer;font-family:inherit">+ Add Funds</button>'
+'</div>';
var listHTML = '';
var _cf = window._campStatusFilter || 'all';
var _cq = ((document.getElementById('campSearch')||{}).value||'').toLowerCase();
var _shownCamps = campaigns.filter(function(c){
  if(_cf!=='all' && String(c.status||'Active')!==_cf) return false;
  if(_cq && String((c.name||'')+' '+(c.category||'')+' '+(c.companyName||'')).toLowerCase().indexOf(_cq)<0) return false;
  return true;
});
if(!campaigns.length){
listHTML = '<div class="ord-empty"><div style="font-size:52px;opacity:.35">📊</div><div style="font-size:17px;font-weight:900;color:#1e293b;margin:10px 0 6px">No campaigns yet</div><div style="font-size:13px;line-height:1.6">Set your link building goal once — niche, budget and content — and let it run.</div><button onclick="openNewCampaignForm()" style="margin-top:18px;padding:12px 26px;background:linear-gradient(135deg,#4f7cff,#00b894);color:#fff;border:none;border-radius:13px;font-size:13.5px;font-weight:900;cursor:pointer;font-family:inherit">+ Create your first campaign</button></div>';
} else if(!_shownCamps.length){
listHTML = '<div class="ord-empty"><div style="font-size:52px;opacity:.35">📊</div><div style="font-size:17px;font-weight:900;color:#1e293b;margin:10px 0 6px">No campaigns in this section</div><div style="font-size:13px;line-height:1.6">Try another option from the side menu, or clear the search.</div></div>';
} else {
_shownCamps.forEach(function(c){ listHTML += campaignCardHTML(c); });
}
body.innerHTML = helpHTML
+ balanceHTML
+ '<div style="display:flex;justify-content:flex-end;gap:8px;margin-bottom:14px">'
+ '<button onclick="openBulkOrder()" style="padding:9px 18px;background:linear-gradient(135deg,#7c3aed,#a855f7);color:#fff;border:none;border-radius:9px;font-size:13px;font-weight:700;cursor:pointer;font-family:inherit">📦 Bulk Order (CSV)</button>'
+ '<button onclick="openNewCampaignForm()" style="padding:9px 18px;background:#4f7cff;color:#fff;border:none;border-radius:9px;font-size:13px;font-weight:700;cursor:pointer;font-family:inherit">+ New Campaign</button>'
+ '</div>'
+ listHTML;
}
function toggleCampHelp(){
var b=document.getElementById('campHelpBody'), i=document.getElementById('campHelpIcon');
if(!b) return;
if(b.style.display==='none'){ b.style.display='block'; i.textContent='−'; }
else { b.style.display='none'; i.textContent='+'; }
}
function campaignCardHTML(c){
var statusColors = {'Active':'#16a34a','Paused':'#f59e0b','Completed':'#94a3b8'};
var sc = statusColors[c.status]||'#94a3b8';
var budgetPct = c.monthlyBudget>0 ? Math.min(100, Math.round((c.spentThisMonth/c.monthlyBudget)*100)) : 0;
var linksPct = c.linksPerMonth>0 ? Math.min(100, Math.round((c.linksPlacedThisMonth/c.linksPerMonth)*100)) : 0;
var modeLabel = c.mode==='auto' ? '⚡ Auto' : '👆 Manual';
var srcLabel = c.contentSource==='publisher' ? '✍️ Publisher writes' : '📝 You provide article';
var _escC = (typeof _ordEsc==='function') ? _ordEsc : function(v){return String(v==null?'':v);};
var _campUrls = (c.targetUrls&&c.targetUrls.length)?c.targetUrls:(c.targetUrl?[c.targetUrl]:[]);
var _campDetail = '<div class="ord-details" onclick="event.stopPropagation()"><div class="ord-dgrid">'
+ '<div class="ord-ditem"><div class="ord-dlbl">Status</div><div class="ord-dval" style="color:'+sc+'">'+_escC(c.status||'Active')+'</div></div>'
+ '<div class="ord-ditem"><div class="ord-dlbl">Mode</div><div class="ord-dval">'+modeLabel+(c.mode==='auto'?' — matching orders placed when you run it':' — you approve matches first')+'</div></div>'
+ '<div class="ord-ditem"><div class="ord-dlbl">Category / niche</div><div class="ord-dval">'+_escC(c.category||'Any niche')+'</div></div>'
+ '<div class="ord-ditem"><div class="ord-dlbl">Min DA / Min DR</div><div class="ord-dval">'+_escC(c.minDA||0)+' / '+_escC(c.minDR||0)+'</div></div>'
+ '<div class="ord-ditem"><div class="ord-dlbl">Monthly budget</div><div class="ord-dval">$'+_escC(c.monthlyBudget||0)+' · spent this month $'+_escC(c.spentThisMonth||0)+'</div></div>'
+ '<div class="ord-ditem"><div class="ord-dlbl">Links per month</div><div class="ord-dval">'+_escC(c.linksPlacedThisMonth||0)+' / '+_escC(c.linksPerMonth||0)+' placed this month</div></div>'
+ '<div class="ord-ditem"><div class="ord-dlbl">Content</div><div class="ord-dval">'+srcLabel+'</div></div>'
+ '<div class="ord-ditem"><div class="ord-dlbl">All time</div><div class="ord-dval">'+_escC(c.totalLinks||0)+' links · $'+_escC(c.totalSpent||0)+' spent</div></div>'
+ (_campUrls.length?'<div class="ord-ditem wide"><div class="ord-dlbl">Your target URL(s)</div><div class="ord-dval">'+_campUrls.map(function(u){var su=(typeof _ordSafeUrl==='function')?_ordSafeUrl(u):u;return su?'<a href="'+_escC(su)+'" target="_blank" rel="noopener">🔗 '+_escC(u)+'</a>':_escC(u);}).join('<br>')+'</div></div>':'')
+ ((c.anchorTexts&&c.anchorTexts.length)?'<div class="ord-ditem wide"><div class="ord-dlbl">Anchor texts (rotate automatically)</div><div class="ord-dval">'+c.anchorTexts.map(function(a){return _escC(a);}).join(' · ')+'</div></div>':'')
+ ((c.excludeDomains&&c.excludeDomains.length)?'<div class="ord-ditem wide"><div class="ord-dlbl">Excluded domains</div><div class="ord-dval">'+_escC(c.excludeDomains.join(', '))+'</div></div>':'')
+ '<div class="ord-ditem wide"><div class="ord-dlbl">Orders placed from this campaign</div><div class="ord-dval">'+((c.orderHistory||[]).length)+' order(s) — open View for the full site-by-site record.</div></div>'
+ '</div></div>';
return '<div class="ord-card camp-card" style="--sc:'+sc+';background:#fff;border:1px solid #e2e8f0;border-radius:20px;padding:18px 20px;margin-bottom:14px" tabindex="0" role="button" aria-expanded="false" aria-label="Campaign '+_escC(c.name||'')+' — click to view full details" onclick="toggleOrderCard(event,this)" onkeydown="ordCardKey(event,this)">'
+'<div style="display:flex;align-items:flex-start;justify-content:space-between;gap:14px;margin-bottom:12px">'
+'<div>'
+'<div style="display:flex;align-items:center;gap:10px;margin-bottom:4px">'
+'<div style="font-family:Manrope,sans-serif;font-size:15px;font-weight:800;color:#1a202c">'+c.name+'</div>'
+'<span style="padding:3px 10px;border-radius:20px;font-size:10.5px;font-weight:700;background:'+sc+'22;color:'+sc+'">'+c.status+'</span>'
+'</div>'
+'<div style="font-size:11.5px;color:#64748b">'+(c.accountType||'Individual')+' &nbsp;•&nbsp; '+(c.category||'Any niche')+' &nbsp;•&nbsp; '+modeLabel+' &nbsp;•&nbsp; '+srcLabel+'</div>'
+'</div>'
+'<div style="display:flex;gap:6px;flex-shrink:0;flex-wrap:wrap;justify-content:flex-end">'
+'<button onclick="viewCampaignDetails(\''+c.id+'\')" style="padding:7px 11px;background:#f8faff;color:#475569;border:1px solid #e2e8f0;border-radius:8px;font-size:12px;font-weight:700;cursor:pointer;font-family:inherit">👁 View</button>'
+'<button onclick="openCampaignMatches(\''+c.id+'\')" style="padding:7px 13px;background:#4f7cff;color:#fff;border:none;border-radius:8px;font-size:12px;font-weight:700;cursor:pointer;font-family:inherit">'+(c.mode==='auto'?'Run Now':'Find Matches')+'</button>'
+'<button onclick="pauseResumeCampaign(\''+c.id+'\')" style="padding:7px 11px;background:#f8faff;color:#475569;border:1px solid #e2e8f0;border-radius:8px;font-size:12px;font-weight:700;cursor:pointer;font-family:inherit">'+(c.status==='Paused'?'Resume':'Pause')+'</button>'
+'<button onclick="deleteCampaignConfirm(\''+c.id+'\')" style="padding:7px 9px;background:#fff5f5;color:#ef4444;border:1px solid #fee2e2;border-radius:8px;font-size:12px;cursor:pointer">🗑</button>'
+'</div>'
+'</div>'
+'<div style="display:grid;grid-template-columns:1fr 1fr;gap:14px">'
+'<div><div style="display:flex;justify-content:space-between;margin-bottom:4px"><span style="font-size:11px;color:#94a3b8;font-weight:600">Budget this month</span><span style="font-size:11px;color:#1a202c;font-weight:700">$'+(c.spentThisMonth||0)+' / $'+(c.monthlyBudget||0)+'</span></div>'
+'<div style="height:5px;background:#f1f5f9;border-radius:3px;overflow:hidden"><div style="height:100%;background:#4f7cff;width:'+budgetPct+'%"></div></div></div>'
+'<div><div style="display:flex;justify-content:space-between;margin-bottom:4px"><span style="font-size:11px;color:#94a3b8;font-weight:600">Links this month</span><span style="font-size:11px;color:#1a202c;font-weight:700">'+(c.linksPlacedThisMonth||0)+' / '+(c.linksPerMonth||0)+'</span></div>'
+'<div style="height:5px;background:#f1f5f9;border-radius:3px;overflow:hidden"><div style="height:100%;background:#16a34a;width:'+linksPct+'%"></div></div></div>'
+'</div>'
+'<div style="margin-top:12px;padding-top:12px;border-top:1px solid #f1f5f9;font-size:11.5px;color:#94a3b8;display:flex;align-items:center;justify-content:space-between;gap:10px;flex-wrap:wrap"><span>All time: <strong style="color:#475569">'+(c.totalLinks||0)+' links placed</strong> &nbsp;•&nbsp; <strong style="color:#475569">$'+(c.totalSpent||0)+' spent</strong></span><span class="ord-toggle"><span class="ord-toggle-txt">View details</span><span class="chev">⌄</span></span></div>'
+ _campDetail
+'</div>';
}
function pauseResumeCampaign(id){
var campaigns = getCampaigns();
var c = campaigns.find(function(x){return x.id===id;});
if(!c) return;
c.status = c.status==='Paused' ? 'Active' : 'Paused';
saveCampaignsLocal(campaigns);
campSyncRemote('PATCH', {status:c.status}, id);
renderCampaignsList();
showToast(c.status==='Paused' ? '⏸ Campaign paused' : '▶️ Campaign resumed');
}
function deleteCampaignConfirm(id){
if(!confirm('Delete this campaign? This will not cancel orders already placed.')) return;
var campaigns = getCampaigns().filter(function(x){return x.id!==id;});
saveCampaignsLocal(campaigns);
campSyncRemote('PATCH', {status:'Deleted'}, id);
renderCampaignsList();
showToast('Campaign deleted');
}
// ── VIEW CAMPAIGN DETAILS ──
function viewCampaignDetails(id){
var campaigns = getCampaigns();
var c = campaigns.find(function(x){return x.id===id;});
if(!c) return;
var body = document.getElementById('campModalBody');
if(!body) return;
function row(label,val){
if(val===undefined||val===null||val==='') return '';
return '<div style="display:flex;justify-content:space-between;gap:14px;padding:8px 0;border-bottom:1px solid #f8faff"><span style="font-size:12px;color:#94a3b8;font-weight:600;flex-shrink:0">'+label+'</span><span style="font-size:12.5px;color:#1a202c;font-weight:600;text-align:right">'+val+'</span></div>';
}
var contentBlock = '';
if(c.contentSource==='buyer'){
if(c.articleInputType==='link'){
contentBlock = '<div style="margin-top:8px"><div style="font-size:11px;color:#94a3b8;font-weight:600;margin-bottom:4px">Article link</div><a href="'+c.articleLink+'" target="_blank" style="font-size:12.5px;color:#4f7cff;word-break:break-all">'+c.articleLink+'</a></div>';
} else {
var preview = (c.articleContent||'').slice(0,300);
contentBlock = '<div style="margin-top:8px"><div style="font-size:11px;color:#94a3b8;font-weight:600;margin-bottom:4px">Article (preview)</div><div style="font-size:12px;color:#475569;line-height:1.6;background:#f8faff;border-radius:8px;padding:10px">'+preview+((c.articleContent||'').length>300?'…':'')+'</div></div>';
}
if(c.specialRequirements) contentBlock += '<div style="margin-top:8px"><div style="font-size:11px;color:#94a3b8;font-weight:600;margin-bottom:4px">Special requirements</div><div style="font-size:12px;color:#475569;line-height:1.6">'+c.specialRequirements+'</div></div>';
} else {
contentBlock = '<div style="margin-top:8px;font-size:12px;color:#475569;line-height:1.7">'
+'<strong style="color:#1a202c">Topic:</strong> '+(c.topicBrief||'—')+'<br>'
+'<strong style="color:#1a202c">Audience:</strong> '+(c.targetAudience||'—')+'<br>'
+'<strong style="color:#1a202c">Tone:</strong> '+(c.tone||'—')+'</div>';
}
var anchorsHTML = (c.anchorTexts||[]).map(function(a){
return '<span style="display:inline-block;background:#eff6ff;color:#4f7cff;font-size:11.5px;font-weight:600;padding:4px 10px;border-radius:20px;margin:0 6px 6px 0">'+a+'</span>';
}).join('');
var history = c.orderHistory||[];
var historyHTML;
if(!history.length){
historyHTML = '<div style="text-align:center;padding:24px;color:#94a3b8;font-size:12.5px">No orders placed yet from this campaign.</div>';
} else {
var hasUrls = history.some(function(h){ return h.targetUrl; });
historyHTML = '<div style="overflow-x:auto"><table style="width:100%;border-collapse:collapse">'
+ '<thead><tr style="text-align:left;border-bottom:1px solid #e2e8f0">'
+ '<th style="padding:8px 10px;font-size:11px;color:#94a3b8;font-weight:700;text-transform:uppercase">Site</th>'
+ '<th style="padding:8px 10px;font-size:11px;color:#94a3b8;font-weight:700;text-transform:uppercase">DA/DR</th>'
+ '<th style="padding:8px 10px;font-size:11px;color:#94a3b8;font-weight:700;text-transform:uppercase">Anchor used</th>'
+ (hasUrls ? '<th style="padding:8px 10px;font-size:11px;color:#94a3b8;font-weight:700;text-transform:uppercase">Target URL</th>' : '')
+ '<th style="padding:8px 10px;font-size:11px;color:#94a3b8;font-weight:700;text-transform:uppercase">Price</th>'
+ '<th style="padding:8px 10px;font-size:11px;color:#94a3b8;font-weight:700;text-transform:uppercase">Date</th>'
+ '</tr></thead><tbody>'
+ history.slice().reverse().map(function(h){
var d = h.date ? new Date(h.date).toLocaleDateString('en-US',{month:'short',day:'numeric',year:'numeric'}) : '—';
return '<tr style="border-bottom:1px solid #f8faff">'
+ '<td style="padding:9px 10px;font-size:12.5px;font-weight:700;color:#1a202c">'+h.url+'</td>'
+ '<td style="padding:9px 10px;font-size:12px;color:#475569">DA '+h.da+' • DR '+h.dr+'</td>'
+ '<td style="padding:9px 10px;font-size:12px;color:#475569">'+h.anchor+'</td>'
+ (hasUrls ? '<td style="padding:9px 10px;font-size:11.5px;color:#475569;max-width:220px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap">'+(h.targetUrl||'—')+'</td>' : '')
+ '<td style="padding:9px 10px;font-size:12.5px;font-weight:700;color:#1a202c">$'+h.price+'</td>'
+ '<td style="padding:9px 10px;font-size:12px;color:#94a3b8">'+d+'</td>'
+ '</tr>';
}).join('')
+ '</tbody></table></div>';
}
body.innerHTML = '<div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:18px">'
+ '<div style="display:flex;align-items:center;gap:10px">'
+ '<button onclick="renderCampaignsList()" style="width:30px;height:30px;border-radius:8px;border:1px solid #e2e8f0;background:#f8faff;cursor:pointer;font-size:14px">←</button>'
+ '<div style="font-size:15px;font-weight:800;color:#1a202c;font-family:Manrope,sans-serif">'+c.name+'</div>'
+ '</div>'
+ '<button onclick="openNewCampaignForm(\''+c.id+'\')" style="padding:8px 16px;background:#4f7cff;color:#fff;border:none;border-radius:9px;font-size:12.5px;font-weight:700;cursor:pointer;font-family:inherit">✏️ Edit Campaign</button>'
+ '</div>'
+ '<div style="display:grid;grid-template-columns:1fr 1fr;gap:16px;margin-bottom:18px">'
+ '<div style="background:#fff;border:1px solid #e2e8f0;border-radius:12px;padding:14px 16px">'
+ '<div style="font-size:12px;font-weight:700;color:#0f172a;margin-bottom:6px">Campaign Settings</div>'
+ row('Status', c.status)
+ row('Account type', (c.accountType||'Individual')+(c.companyName?' — '+c.companyName:''))
+ row('Category / niche', c.category||'Any')
+ row('Niche diversity', c.nicheDiversity==='mixed'?'Mixed niches':'Same niche only')
+ row('Min DA / Min DR', (c.minDA||0)+' / '+(c.minDR||0))
+ row('Monthly budget', '$'+(c.monthlyBudget||0))
+ row('Links per month', c.linksPerMonth||0)
+ row('Mode', c.mode==='auto'?'⚡ Auto':'👆 Manual')
+ row('Content source', c.contentSource==='publisher'?'Publisher writes':'Buyer provides article')
+ row('Target URL(s)', ((c.targetUrls&&c.targetUrls.length)?c.targetUrls:[c.targetUrl]).map(function(u){return '<a href="'+u+'" target="_blank" style="color:#4f7cff;display:block">'+u+'</a>';}).join(''))
+ row('Exclude domains', (c.excludeDomains||[]).join(', ')||'None')
+ '</div>'
+ '<div style="background:#fff;border:1px solid #e2e8f0;border-radius:12px;padding:14px 16px">'
+ '<div style="font-size:12px;font-weight:700;color:#0f172a;margin-bottom:6px">Content & Anchors</div>'
+ contentBlock
+ '<div style="margin-top:12px"><div style="font-size:11px;color:#94a3b8;font-weight:600;margin-bottom:6px">Anchor texts</div>'+anchorsHTML+'</div>'
+ '</div>'
+ '</div>'
+ '<div style="background:#fff;border:1px solid #e2e8f0;border-radius:12px;padding:14px 16px">'
+ '<div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:8px">'
+ '<div style="font-size:12px;font-weight:700;color:#0f172a">Sites & Orders Placed (' + history.length + ')</div>'
+ '<div style="font-size:11.5px;color:#94a3b8">All time: <strong style="color:#475569">'+(c.totalLinks||0)+' links</strong> • <strong style="color:#475569">$'+(c.totalSpent||0)+'</strong></div>'
+ '</div>'
+ historyHTML
+ '</div>';
}
// ── NEW CAMPAIGN FORM ──
function openNewCampaignForm(editId){
var body = document.getElementById('campModalBody');
if(!body) return;
window._campFormEditId = editId || null;
var editC = editId ? getCampaigns().find(function(x){return x.id===editId;}) : null;
var allSites = _allSites.length > 0 ? _allSites : _loadLocal();
var catSet = {};
allSites.forEach(function(s){ (s.cats||[]).forEach(function(c){ catSet[c]=1; }); });
var catOptions = Object.keys(catSet).sort();
var catList = '<datalist id="campCatList">'+catOptions.map(function(c){return '<option value="'+c+'">';}).join('')+'</datalist>';
body.innerHTML =
'<div style="display:flex;align-items:center;gap:10px;margin-bottom:18px">'
+'<button onclick="renderCampaignsList()" style="width:30px;height:30px;border-radius:8px;border:1px solid #e2e8f0;background:#f8faff;cursor:pointer;font-size:14px">←</button>'
+'<div style="font-size:15px;font-weight:800;color:#1a202c;font-family:Manrope,sans-serif">'+(editC?'Edit Campaign':'New Campaign')+'</div>'
+'</div>'
+'<div style="margin-bottom:14px"><label style="font-size:11.5px;font-weight:700;color:#475569;display:block;margin-bottom:6px">Campaign Name</label>'
+'<input id="cName" class="fi2" type="text" placeholder="e.g. Finance Niche Push" style="font-size:13px;padding:10px"></div>'
+'<div style="margin-bottom:14px"><label style="font-size:11.5px;font-weight:700;color:#475569;display:block;margin-bottom:6px">Account Type</label>'
+'<div style="display:flex;gap:10px">'
+'<div id="acct-Individual" onclick="selCampAcct(this,\'Individual\')" style="flex:1;padding:10px;border:1.5px solid #4f7cff;background:#eff6ff;border-radius:9px;cursor:pointer;text-align:center;font-size:12.5px;font-weight:700;color:#1a202c">👤 Individual</div>'
+'<div id="acct-Agency" onclick="selCampAcct(this,\'Agency\')" style="flex:1;padding:10px;border:1.5px solid #e2e8f0;background:#fff;border-radius:9px;cursor:pointer;text-align:center;font-size:12.5px;font-weight:700;color:#1a202c">🏢 Agency</div>'
+'</div></div>'
+'<div id="companyNameField" style="display:none;margin-bottom:14px"><label style="font-size:11.5px;font-weight:700;color:#475569;display:block;margin-bottom:6px">Company Name</label>'
+'<input id="cCompany" class="fi2" type="text" placeholder="Your agency name" style="font-size:13px;padding:10px"></div>'
+'<div style="display:grid;grid-template-columns:1fr 1fr;gap:12px;margin-bottom:14px">'
+'<div><label style="font-size:11.5px;font-weight:700;color:#475569;display:block;margin-bottom:6px">Category / Niche</label>'
+'<input id="cCategory" class="fi2" list="campCatList" placeholder="e.g. Finance" style="font-size:13px;padding:10px">'+catList+'</div>'
+'<div><label style="font-size:11.5px;font-weight:700;color:#475569;display:block;margin-bottom:6px">Monthly Budget ($)</label>'
+'<input id="cBudget" class="fi2" type="number" min="1" placeholder="e.g. 500" style="font-size:13px;padding:10px">'
+'<div style="font-size:10.5px;color:#94a3b8;margin-top:4px">No limit — set any amount, as long as your wallet covers it</div></div>'
+'</div>'
+'<div style="display:grid;grid-template-columns:1fr 1fr 1fr;gap:12px;margin-bottom:14px">'
+'<div><label style="font-size:11.5px;font-weight:700;color:#475569;display:block;margin-bottom:6px">Min DA</label><input id="cMinDA" class="fi2" type="number" min="0" placeholder="e.g. 20" style="font-size:13px;padding:10px"></div>'
+'<div><label style="font-size:11.5px;font-weight:700;color:#475569;display:block;margin-bottom:6px">Min DR</label><input id="cMinDR" class="fi2" type="number" min="0" placeholder="e.g. 20" style="font-size:13px;padding:10px"></div>'
+'<div><label style="font-size:11.5px;font-weight:700;color:#475569;display:block;margin-bottom:6px">Links / Month</label><input id="cLinksMonth" class="fi2" type="number" min="1" placeholder="e.g. 4" style="font-size:13px;padding:10px">'
+'<div style="font-size:10.5px;color:#94a3b8;margin-top:4px">No cap — even 1,000+ links is fine</div></div>'
+'</div>'
+'<div style="margin-bottom:14px"><label style="font-size:11.5px;font-weight:700;color:#475569;display:block;margin-bottom:6px">Mode</label>'
+'<div style="display:flex;gap:10px">'
+'<div id="mode-manual" onclick="selCampMode(this,\'manual\')" style="flex:1;padding:10px;border:1.5px solid #4f7cff;background:#eff6ff;border-radius:9px;cursor:pointer;text-align:center;font-size:12.5px;font-weight:700;color:#1a202c">👆 Manual — review before ordering</div>'
+'<div id="mode-auto" onclick="selCampMode(this,\'auto\')" style="flex:1;padding:10px;border:1.5px solid #e2e8f0;background:#fff;border-radius:9px;cursor:pointer;text-align:center;font-size:12.5px;font-weight:700;color:#1a202c">⚡ Auto — order immediately on run</div>'
+'</div></div>'
+'<div style="margin-bottom:14px"><label style="font-size:11.5px;font-weight:700;color:#475569;display:block;margin-bottom:6px">Who writes the content?</label>'
+'<div style="display:flex;gap:10px">'
+'<div id="src-buyer" onclick="selCampContent(this,\'buyer\')" style="flex:1;padding:10px;border:1.5px solid #4f7cff;background:#eff6ff;border-radius:9px;cursor:pointer;text-align:center;font-size:12.5px;font-weight:700;color:#1a202c">📝 I will provide the article</div>'
+'<div id="src-publisher" onclick="selCampContent(this,\'publisher\')" style="flex:1;padding:10px;border:1.5px solid #e2e8f0;background:#fff;border-radius:9px;cursor:pointer;text-align:center;font-size:12.5px;font-weight:700;color:#1a202c">✍️ Publisher will write it</div>'
+'</div></div>'
+'<div id="contentBuyerFields" style="margin-bottom:14px">'
+'<label style="font-size:11.5px;font-weight:700;color:#475569;display:block;margin-bottom:6px">Article</label>'
+'<div style="display:flex;gap:10px;margin-bottom:10px">'
+'<div id="artmode-paste" onclick="selCampArtMode(this,\'paste\')" style="flex:1;padding:9px;border:1.5px solid #4f7cff;background:#eff6ff;border-radius:9px;cursor:pointer;text-align:center;font-size:12px;font-weight:700;color:#1a202c">📝 Paste the article</div>'
+'<div id="artmode-link" onclick="selCampArtMode(this,\'link\')" style="flex:1;padding:9px;border:1.5px solid #e2e8f0;background:#fff;border-radius:9px;cursor:pointer;text-align:center;font-size:12px;font-weight:700;color:#1a202c">🔗 Share a link instead</div>'
+'</div>'
+'<div id="artPasteField">'
+'<label style="font-size:11.5px;font-weight:700;color:#475569;display:block;margin-bottom:6px">Article Content <span style="color:#94a3b8;font-weight:500">(min 500 words, used for every site in this campaign)</span></label>'
+'<textarea id="cArticleContent" class="fi2" rows="6" placeholder="Paste your article here..." style="font-size:13px;padding:10px;resize:vertical"></textarea>'
+'</div>'
+'<div id="artLinkField" style="display:none">'
+'<label style="font-size:11.5px;font-weight:700;color:#475569;display:block;margin-bottom:6px">Link to your article <span style="color:#94a3b8;font-weight:500">(Google Docs, Dropbox, Notion etc — must be set to "Anyone with the link can view")</span></label>'
+'<input id="cArticleLink" class="fi2" type="url" placeholder="https://docs.google.com/document/d/..." style="font-size:13px;padding:10px">'
+'</div>'
+'<div style="margin-top:10px"><label style="font-size:11.5px;font-weight:700;color:#475569;display:block;margin-bottom:6px">Special Requirements</label>'
+'<textarea id="cSpecialReq" class="fi2" rows="3" placeholder="Formatting, tone, internal links, anything publishers should know..." style="font-size:13px;padding:10px;resize:vertical"></textarea></div>'
+'</div>'
+'<div id="contentPublisherFields" style="display:none;margin-bottom:14px">'
+'<label style="font-size:11.5px;font-weight:700;color:#475569;display:block;margin-bottom:6px">Topic / Brief</label>'
+'<textarea id="cTopicBrief" class="fi2" rows="3" placeholder="What should the article be about?" style="font-size:13px;padding:10px;resize:vertical"></textarea>'
+'<div style="display:grid;grid-template-columns:1fr 1fr;gap:12px;margin-top:10px">'
+'<div><label style="font-size:11.5px;font-weight:700;color:#475569;display:block;margin-bottom:6px">Target Audience</label><input id="cAudience" class="fi2" type="text" placeholder="e.g. small business owners" style="font-size:13px;padding:10px"></div>'
+'<div><label style="font-size:11.5px;font-weight:700;color:#475569;display:block;margin-bottom:6px">Tone</label><select id="cTone" class="fi2" style="font-size:13px;padding:10px"><option>Professional</option><option>Conversational</option><option>Persuasive</option><option>Informative</option></select></div>'
+'</div></div>'
+'<div style="margin-bottom:14px"><label style="font-size:11.5px;font-weight:700;color:#475569;display:block;margin-bottom:6px">Target URLs <span style="color:#94a3b8;font-weight:500">(add one per link if you need different pages — rotated across sites)</span></label>'
+'<div id="cTargetUrlsList"><div style="display:flex;gap:8px;margin-bottom:8px"><input class="fi2" type="url" placeholder="https://yoursite.com/page" style="flex:1;font-size:13px;padding:10px"></div></div>'
+'<button type="button" onclick="addCampTargetUrlField()" style="font-size:12px;color:#4f7cff;background:none;border:none;cursor:pointer;font-weight:700;font-family:inherit">+ Add another URL</button></div>'
+'<div style="margin-bottom:14px"><label style="font-size:11.5px;font-weight:700;color:#475569;display:block;margin-bottom:6px">Anchor Texts <span style="color:#94a3b8;font-weight:500">(rotated across sites so it stays natural)</span></label>'
+'<div id="cAnchorsList"><div style="display:flex;gap:8px;margin-bottom:8px"><input class="fi2" type="text" placeholder="e.g. best accounting software" style="flex:1;font-size:13px;padding:10px"></div></div>'
+'<button type="button" onclick="addCampAnchorField()" style="font-size:12px;color:#4f7cff;background:none;border:none;cursor:pointer;font-weight:700;font-family:inherit">+ Add another anchor</button></div>'
+'<div style="margin-bottom:14px"><label style="font-size:11.5px;font-weight:700;color:#475569;display:block;margin-bottom:6px">Niche Diversity</label>'
+'<div style="display:flex;gap:10px">'
+'<div id="niche-same" onclick="selCampNiche(this,\'same\')" style="flex:1;padding:10px;border:1.5px solid #4f7cff;background:#eff6ff;border-radius:9px;cursor:pointer;text-align:center;font-size:12.5px;font-weight:700;color:#1a202c">Same niche only</div>'
+'<div id="niche-mixed" onclick="selCampNiche(this,\'mixed\')" style="flex:1;padding:10px;border:1.5px solid #e2e8f0;background:#fff;border-radius:9px;cursor:pointer;text-align:center;font-size:12.5px;font-weight:700;color:#1a202c">Mixed niches</div>'
+'</div></div>'
+'<div style="margin-bottom:18px"><label style="font-size:11.5px;font-weight:700;color:#475569;display:block;margin-bottom:6px">Exclude Domains <span style="color:#94a3b8;font-weight:500">(optional, comma separated)</span></label>'
+'<textarea id="cExclude" class="fi2" rows="2" placeholder="competitor.com, alreadyused.com" style="font-size:13px;padding:10px;resize:vertical"></textarea></div>'
+'<button onclick="saveCampaignSubmit()" style="width:100%;padding:13px;background:#4f7cff;color:#fff;border:none;border-radius:10px;font-size:14px;font-weight:800;cursor:pointer;font-family:inherit">'+(editC?'Save Changes':'Create Campaign')+'</button>';
window._campAcct = editC ? (editC.accountType||'Individual') : 'Individual';
window._campMode = editC ? (editC.mode||'manual') : 'manual';
window._campSrc = editC ? (editC.contentSource||'buyer') : 'buyer';
window._campNiche = editC ? (editC.nicheDiversity||'same') : 'same';
window._campArtMode = editC ? (editC.articleInputType||'paste') : 'paste';
if(editC){
document.getElementById('cName').value = editC.name||'';
selCampAcct(document.getElementById('acct-'+window._campAcct), window._campAcct);
if(document.getElementById('cCompany')) document.getElementById('cCompany').value = editC.companyName||'';
document.getElementById('cCategory').value = editC.category||'';
document.getElementById('cBudget').value = editC.monthlyBudget||'';
document.getElementById('cMinDA').value = editC.minDA||'';
document.getElementById('cMinDR').value = editC.minDR||'';
document.getElementById('cLinksMonth').value = editC.linksPerMonth||'';
selCampMode(document.getElementById('mode-'+window._campMode), window._campMode);
selCampContent(document.getElementById('src-'+window._campSrc), window._campSrc);
selCampArtMode(document.getElementById('artmode-'+window._campArtMode), window._campArtMode);
if(editC.contentSource==='buyer'){
if(editC.articleInputType==='link'){ document.getElementById('cArticleLink').value = editC.articleLink||''; }
else { document.getElementById('cArticleContent').value = editC.articleContent||''; }
document.getElementById('cSpecialReq').value = editC.specialRequirements||'';
} else {
document.getElementById('cTopicBrief').value = editC.topicBrief||'';
document.getElementById('cAudience').value = editC.targetAudience||'';
if(editC.tone) document.getElementById('cTone').value = editC.tone;
}
var urlsList = document.getElementById('cTargetUrlsList');
var editUrls = (editC.targetUrls && editC.targetUrls.length) ? editC.targetUrls : [editC.targetUrl].filter(Boolean);
if(urlsList && editUrls.length){
urlsList.innerHTML = editUrls.map(function(u,idx){
var closeBtn = idx===0 ? '' : '<button onclick="this.parentElement.remove()" style="width:36px;border:1.5px solid #fee2e2;background:#fff5f5;border-radius:8px;cursor:pointer;color:#ef4444;font-size:16px;flex-shrink:0">×</button>';
return '<div style="display:flex;gap:8px;margin-bottom:8px"><input class="fi2" type="url" value="'+u.replace(/"/g,'&quot;')+'" style="flex:1;font-size:13px;padding:10px">'+closeBtn+'</div>';
}).join('');
}
var anchorsList = document.getElementById('cAnchorsList');
if(anchorsList && editC.anchorTexts && editC.anchorTexts.length){
anchorsList.innerHTML = editC.anchorTexts.map(function(a,idx){
var closeBtn = idx===0 ? '' : '<button onclick="this.parentElement.remove()" style="width:36px;border:1.5px solid #fee2e2;background:#fff5f5;border-radius:8px;cursor:pointer;color:#ef4444;font-size:16px;flex-shrink:0">×</button>';
return '<div style="display:flex;gap:8px;margin-bottom:8px"><input class="fi2" type="text" value="'+a.replace(/"/g,'&quot;')+'" style="flex:1;font-size:13px;padding:10px">'+closeBtn+'</div>';
}).join('');
}
selCampNiche(document.getElementById('niche-'+window._campNiche), window._campNiche);
document.getElementById('cExclude').value = (editC.excludeDomains||[]).join(', ');
}
}
function selCampArtMode(el,val){
window._campArtMode = val;
document.getElementById('artmode-paste').style.cssText = val==='paste' ? 'flex:1;padding:9px;border:1.5px solid #4f7cff;background:#eff6ff;border-radius:9px;cursor:pointer;text-align:center;font-size:12px;font-weight:700;color:#1a202c' : 'flex:1;padding:9px;border:1.5px solid #e2e8f0;background:#fff;border-radius:9px;cursor:pointer;text-align:center;font-size:12px;font-weight:700;color:#1a202c';
document.getElementById('artmode-link').style.cssText = val==='link' ? 'flex:1;padding:9px;border:1.5px solid #4f7cff;background:#eff6ff;border-radius:9px;cursor:pointer;text-align:center;font-size:12px;font-weight:700;color:#1a202c' : 'flex:1;padding:9px;border:1.5px solid #e2e8f0;background:#fff;border-radius:9px;cursor:pointer;text-align:center;font-size:12px;font-weight:700;color:#1a202c';
document.getElementById('artPasteField').style.display = val==='paste' ? 'block' : 'none';
document.getElementById('artLinkField').style.display = val==='link' ? 'block' : 'none';
}
function selCampAcct(el,val){
window._campAcct = val;
document.getElementById('acct-Individual').style.cssText = el===document.getElementById('acct-Individual') ? 'flex:1;padding:10px;border:1.5px solid #4f7cff;background:#eff6ff;border-radius:9px;cursor:pointer;text-align:center;font-size:12.5px;font-weight:700;color:#1a202c' : 'flex:1;padding:10px;border:1.5px solid #e2e8f0;background:#fff;border-radius:9px;cursor:pointer;text-align:center;font-size:12.5px;font-weight:700;color:#1a202c';
document.getElementById('acct-Agency').style.cssText = el===document.getElementById('acct-Agency') ? 'flex:1;padding:10px;border:1.5px solid #4f7cff;background:#eff6ff;border-radius:9px;cursor:pointer;text-align:center;font-size:12.5px;font-weight:700;color:#1a202c' : 'flex:1;padding:10px;border:1.5px solid #e2e8f0;background:#fff;border-radius:9px;cursor:pointer;text-align:center;font-size:12.5px;font-weight:700;color:#1a202c';
document.getElementById('companyNameField').style.display = val==='Agency' ? 'block' : 'none';
}
function selCampMode(el,val){
window._campMode = val;
document.getElementById('mode-manual').style.cssText = val==='manual' ? 'flex:1;padding:10px;border:1.5px solid #4f7cff;background:#eff6ff;border-radius:9px;cursor:pointer;text-align:center;font-size:12.5px;font-weight:700;color:#1a202c' : 'flex:1;padding:10px;border:1.5px solid #e2e8f0;background:#fff;border-radius:9px;cursor:pointer;text-align:center;font-size:12.5px;font-weight:700;color:#1a202c';
document.getElementById('mode-auto').style.cssText = val==='auto' ? 'flex:1;padding:10px;border:1.5px solid #4f7cff;background:#eff6ff;border-radius:9px;cursor:pointer;text-align:center;font-size:12.5px;font-weight:700;color:#1a202c' : 'flex:1;padding:10px;border:1.5px solid #e2e8f0;background:#fff;border-radius:9px;cursor:pointer;text-align:center;font-size:12.5px;font-weight:700;color:#1a202c';
}
function selCampContent(el,val){
window._campSrc = val;
document.getElementById('src-buyer').style.cssText = val==='buyer' ? 'flex:1;padding:10px;border:1.5px solid #4f7cff;background:#eff6ff;border-radius:9px;cursor:pointer;text-align:center;font-size:12.5px;font-weight:700;color:#1a202c' : 'flex:1;padding:10px;border:1.5px solid #e2e8f0;background:#fff;border-radius:9px;cursor:pointer;text-align:center;font-size:12.5px;font-weight:700;color:#1a202c';
document.getElementById('src-publisher').style.cssText = val==='publisher' ? 'flex:1;padding:10px;border:1.5px solid #4f7cff;background:#eff6ff;border-radius:9px;cursor:pointer;text-align:center;font-size:12.5px;font-weight:700;color:#1a202c' : 'flex:1;padding:10px;border:1.5px solid #e2e8f0;background:#fff;border-radius:9px;cursor:pointer;text-align:center;font-size:12.5px;font-weight:700;color:#1a202c';
document.getElementById('contentBuyerFields').style.display = val==='buyer' ? 'block' : 'none';
document.getElementById('contentPublisherFields').style.display = val==='publisher' ? 'block' : 'none';
}
function selCampNiche(el,val){
window._campNiche = val;
document.getElementById('niche-same').style.cssText = val==='same' ? 'flex:1;padding:10px;border:1.5px solid #4f7cff;background:#eff6ff;border-radius:9px;cursor:pointer;text-align:center;font-size:12.5px;font-weight:700;color:#1a202c' : 'flex:1;padding:10px;border:1.5px solid #e2e8f0;background:#fff;border-radius:9px;cursor:pointer;text-align:center;font-size:12.5px;font-weight:700;color:#1a202c';
document.getElementById('niche-mixed').style.cssText = val==='mixed' ? 'flex:1;padding:10px;border:1.5px solid #4f7cff;background:#eff6ff;border-radius:9px;cursor:pointer;text-align:center;font-size:12.5px;font-weight:700;color:#1a202c' : 'flex:1;padding:10px;border:1.5px solid #e2e8f0;background:#fff;border-radius:9px;cursor:pointer;text-align:center;font-size:12.5px;font-weight:700;color:#1a202c';
}
function addCampAnchorField(){
var list = document.getElementById('cAnchorsList');
var div = document.createElement('div');
div.style.cssText = 'display:flex;gap:8px;margin-bottom:8px';
div.innerHTML = '<input class="fi2" type="text" placeholder="another anchor text" style="flex:1;font-size:13px;padding:10px"><button onclick="this.parentElement.remove()" style="width:36px;border:1.5px solid #fee2e2;background:#fff5f5;border-radius:8px;cursor:pointer;color:#ef4444;font-size:16px;flex-shrink:0">×</button>';
list.appendChild(div);
}
function addCampTargetUrlField(){
var list = document.getElementById('cTargetUrlsList');
var div = document.createElement('div');
div.style.cssText = 'display:flex;gap:8px;margin-bottom:8px';
div.innerHTML = '<input class="fi2" type="url" placeholder="https://yoursite.com/another-page" style="flex:1;font-size:13px;padding:10px"><button onclick="this.parentElement.remove()" style="width:36px;border:1.5px solid #fee2e2;background:#fff5f5;border-radius:8px;cursor:pointer;color:#ef4444;font-size:16px;flex-shrink:0">×</button>';
list.appendChild(div);
}
function saveCampaignSubmit(){
var name = document.getElementById('cName').value.trim();
var budget = parseFloat(document.getElementById('cBudget').value)||0;
var linksMonth = parseInt(document.getElementById('cLinksMonth').value)||0;
var targetUrls = [];
document.querySelectorAll('#cTargetUrlsList input').forEach(function(i){ if(i.value.trim()) targetUrls.push(i.value.trim()); });
if(!name){ showToast('⚠️ Please enter a campaign name.'); return; }
if(budget<=0){ showToast('⚠️ Please enter a monthly budget.'); return; }
if(linksMonth<=0){ showToast('⚠️ Please enter how many links per month.'); return; }
if(!targetUrls.length){ showToast('⚠️ Please enter at least one target URL.'); return; }
var src = window._campSrc||'buyer';
var artMode = window._campArtMode||'paste';
if(src==='buyer'){
if(artMode==='paste'){
var article = document.getElementById('cArticleContent').value.trim();
var wc = article ? article.split(/\s+/).filter(function(w){return w.length>0;}).length : 0;
if(wc < 500){ showToast('⚠️ Article must be at least 500 words ('+wc+' currently), or switch to "Share a link instead".'); return; }
} else {
var link = document.getElementById('cArticleLink').value.trim();
if(!link || !/^https?:\/\//i.test(link)){ showToast('⚠️ Please enter a valid link to your article (starting with https://).'); return; }
}
}
var anchors = [];
document.querySelectorAll('#cAnchorsList input').forEach(function(i){ if(i.value.trim()) anchors.push(i.value.trim()); });
if(!anchors.length){ showToast('⚠️ Please add at least one anchor text.'); return; }
var editId = window._campFormEditId || null;
var campaigns = getCampaigns();
var existing = editId ? campaigns.find(function(x){return x.id===editId;}) : null;
var c = {
id: existing ? existing.id : ('CMP'+Math.floor(10000+Math.random()*90000)),
name: name,
accountType: window._campAcct||'Individual',
companyName: document.getElementById('cCompany') ? document.getElementById('cCompany').value.trim() : '',
category: document.getElementById('cCategory').value.trim(),
monthlyBudget: budget,
minDA: parseInt(document.getElementById('cMinDA').value)||0,
minDR: parseInt(document.getElementById('cMinDR').value)||0,
linksPerMonth: linksMonth,
mode: window._campMode||'manual',
contentSource: src,
articleInputType: artMode,
articleContent: (src==='buyer' && artMode==='paste') ? document.getElementById('cArticleContent').value.trim() : '',
articleLink: (src==='buyer' && artMode==='link') ? document.getElementById('cArticleLink').value.trim() : '',
specialRequirements: src==='buyer' ? document.getElementById('cSpecialReq').value.trim() : '',
topicBrief: src==='publisher' ? document.getElementById('cTopicBrief').value.trim() : '',
targetAudience: src==='publisher' ? document.getElementById('cAudience').value.trim() : '',
tone: src==='publisher' ? document.getElementById('cTone').value : '',
targetUrl: targetUrls[0],
targetUrls: targetUrls,
anchorTexts: anchors,
nicheDiversity: window._campNiche||'same',
excludeDomains: document.getElementById('cExclude').value.split(',').map(function(s){return s.trim();}).filter(Boolean),
usedDomains: existing ? (existing.usedDomains||[]) : [],
orderHistory: existing ? (existing.orderHistory||[]) : [],
status: existing ? existing.status : 'Active',
linksPlacedThisMonth: existing ? (existing.linksPlacedThisMonth||0) : 0,
spentThisMonth: existing ? (existing.spentThisMonth||0) : 0,
totalLinks: existing ? (existing.totalLinks||0) : 0,
totalSpent: existing ? (existing.totalSpent||0) : 0,
currentMonth: existing ? (existing.currentMonth||monthKey()) : monthKey(),
createdAt: existing ? existing.createdAt : new Date().toISOString()
};
if(existing){
campaigns = campaigns.map(function(x){ return x.id===c.id ? c : x; });
} else {
campaigns.unshift(c);
}
saveCampaignsLocal(campaigns);
campSyncRemote(existing ? 'PATCH' : 'POST', Object.assign(
existing ? {} : {campaign_id: c.id},
{
name:c.name, account_type:c.accountType, company_name:c.companyName,
category:c.category, min_da:c.minDA, min_dr:c.minDR, monthly_budget:c.monthlyBudget,
links_per_month:c.linksPerMonth, mode:c.mode, content_source:c.contentSource,
article_input_type:c.articleInputType, article_content:c.articleContent, article_link:c.articleLink,
special_requirements:c.specialRequirements,
topic_brief:c.topicBrief, target_audience:c.targetAudience, tone:c.tone,
target_url:c.targetUrl, target_urls:(c.targetUrls||[]).join('|||'), anchor_texts:c.anchorTexts.join('|||'),
exclude_domains:c.excludeDomains.join(','),
niche_diversity:c.nicheDiversity, status:c.status,
current_month:c.currentMonth
}
), existing ? c.id : null);
window._campFormEditId = null;
showToast(existing ? '✅ Campaign "'+name+'" updated!' : '✅ Campaign "'+name+'" created!');
renderCampaignsList();
}
// ── MATCHING ──
function matchCampaignSites(c){
var all = _allSites.length > 0 ? _allSites : _loadLocal();
var excl = (c.excludeDomains||[]).concat(c.usedDomains||[]).map(function(d){return d.toLowerCase();});
var cat = (c.category||'').toLowerCase();
var matches = all.filter(function(s){
if(excl.indexOf(s.url.toLowerCase())>=0) return false;
if((s.da||0) < (c.minDA||0)) return false;
if((s.dr||0) < (c.minDR||0)) return false;
if(c.nicheDiversity==='same' && cat){
var hasCat = (s.cats||[]).some(function(sc){ return sc.toLowerCase().indexOf(cat)>=0 || cat.indexOf(sc.toLowerCase())>=0; });
if(!hasCat) return false;
}
var price = c.contentSource==='publisher' ? (s.wP>0?s.wP:Math.round(s.gP*1.35)) : s.gP;
if(!price || price<=0) return false;
return true;
});
matches.sort(function(a,b){ return a.gP - b.gP; });
var remainingBudget = Math.max(0, (c.monthlyBudget||0) - (c.spentThisMonth||0));
var remainingLinks = Math.max(0, (c.linksPerMonth||0) - (c.linksPlacedThisMonth||0));
var picked = [];
var spend = 0;
for(var i=0;i<matches.length && picked.length<remainingLinks;i++){
var s = matches[i];
var price = c.contentSource==='publisher' ? (s.wP>0?s.wP:Math.round(s.gP*1.35)) : s.gP;
if(spend + price > remainingBudget) continue;
picked.push(Object.assign({}, s, {_orderPrice:price}));
spend += price;
}
return picked;
}
function showCampaignNoBalanceError(c){
var body = document.getElementById('campModalBody');
if(!body) return;
body.innerHTML = '<div style="display:flex;align-items:center;gap:10px;margin-bottom:18px">'
+'<button onclick="renderCampaignsList()" style="width:30px;height:30px;border-radius:8px;border:1px solid #e2e8f0;background:#f8faff;cursor:pointer;font-size:14px">←</button>'
+'<div style="font-size:15px;font-weight:800;color:#1a202c;font-family:Manrope,sans-serif">'+c.name+'</div></div>'
+'<div style="text-align:center;padding:40px 20px">'
+'<div style="font-size:42px;margin-bottom:14px">💰</div>'
+'<div style="font-size:15px;font-weight:800;color:#1a202c;margin-bottom:8px">Your wallet balance is $0.00</div>'
+'<div style="font-size:13px;color:#64748b;margin-bottom:22px;max-width:360px;margin-left:auto;margin-right:auto">This campaign needs at least $'+(c.monthlyBudget||0)+' to run. Add funds to your wallet and try again.</div>'
+'<button onclick="closeCampaigns();openAddFunds();" style="padding:12px 26px;background:#4f7cff;color:#fff;border:none;border-radius:10px;font-size:13.5px;font-weight:800;cursor:pointer;font-family:inherit">+ Add Funds</button>'
+'</div>';
}
function openCampaignMatches(id){
var campaigns = getCampaigns();
var c = campaigns.find(function(x){return x.id===id;});
if(!c) return;
resetMonthlyIfNeeded(c);
if(c.status==='Paused'){ showToast('⚠️ This campaign is paused. Resume it first.'); return; }
var walletBalance = parseFloat(localStorage.getItem('uplyncio_balance')||'0');
if(walletBalance <= 0){
showCampaignNoBalanceError(c);
return;
}
var matches = matchCampaignSites(c);
_campReviewMatches = matches;
_campEditingId = id;
if(!matches.length){
showToast('No matching sites available right now within your budget/criteria. Try increasing your budget or relaxing DA/DR requirements.');
return;
}
if(c.mode==='auto'){
confirmCampaignBatchOrder(id);
return;
}
var body = document.getElementById('campModalBody');
var total = matches.reduce(function(s,m){return s+m._orderPrice;},0);
var balance = parseFloat(localStorage.getItem('uplyncio_balance')||'0');
var rows = matches.map(function(m,i){
return '<div style="display:flex;align-items:center;gap:10px;padding:10px 0;border-bottom:1px solid #f1f5f9">'
+'<input type="checkbox" checked id="mchk'+i+'" onchange="toggleMatchSite()" style="width:16px;height:16px;flex-shrink:0">'
+'<div style="flex:1"><div style="font-size:13px;font-weight:700;color:#1a202c">'+m.url+'</div>'
+'<div style="font-size:11px;color:#64748b">DA '+m.da+' • DR '+m.dr+' • '+(m.pub||'Publisher')+'</div></div>'
+'<div style="font-size:13px;font-weight:800;color:#1a202c" id="mprice'+i+'">$'+m._orderPrice+'</div>'
+'</div>';
}).join('');
body.innerHTML = '<div style="display:flex;align-items:center;gap:10px;margin-bottom:16px">'
+'<button onclick="renderCampaignsList()" style="width:30px;height:30px;border-radius:8px;border:1px solid #e2e8f0;background:#f8faff;cursor:pointer;font-size:14px">←</button>'
+'<div style="font-size:15px;font-weight:800;color:#1a202c;font-family:Manrope,sans-serif">Review Matches — '+c.name+'</div></div>'
+'<div style="font-size:12.5px;color:#475569;margin-bottom:12px">'+matches.length+' sites matched your criteria. The same content and target link will be sent to every site — anchor text rotates automatically.</div>'
+'<div style="display:flex;align-items:center;justify-content:space-between;background:#f8faff;border:1px solid #e2e8f0;border-radius:10px;padding:10px 14px;margin-bottom:10px">'
+'<div style="font-size:12.5px;color:#475569">💰 Available balance</div>'
+'<div style="font-size:14px;font-weight:800;color:#1a202c">$'+balance.toFixed(2)+'</div>'
+'</div>'
+'<div id="matchRows">'+rows+'</div>'
+'<div id="matchBalanceWarning" style="display:none;margin-top:14px;padding:12px 14px;background:#fff7ed;border:1px solid #fdba74;border-radius:10px;align-items:center;justify-content:space-between;gap:10px">'
+'<div style="font-size:12.5px;color:#9a3412">⚠️ Your balance isn\'t enough to place these orders.</div>'
+'<button onclick="closeCampaigns();openAddFunds();" style="padding:8px 16px;background:#f59e0b;color:#fff;border:none;border-radius:8px;font-size:12.5px;font-weight:700;cursor:pointer;font-family:inherit;flex-shrink:0">+ Add Funds</button>'
+'</div>'
+'<div style="display:flex;justify-content:space-between;align-items:center;margin-top:16px;padding-top:16px;border-top:1px solid #e2e8f0">'
+'<div style="font-size:14px;font-weight:800;color:#1a202c">Total: $<span id="matchTotal">'+total+'</span></div>'
+'<button id="matchPlaceBtn" onclick="confirmCampaignBatchOrder(\''+id+'\')" style="padding:11px 22px;background:#4f7cff;color:#fff;border:none;border-radius:10px;font-size:13.5px;font-weight:800;cursor:pointer;font-family:inherit">Place Orders →</button>'
+'</div>';
toggleMatchSite();
}
function toggleMatchSite(){
var balance = parseFloat(localStorage.getItem('uplyncio_balance')||'0');
var total = 0;
_campReviewMatches.forEach(function(m,idx){
var chk = document.getElementById('mchk'+idx);
var priceEl = document.getElementById('mprice'+idx);
var checked = chk && chk.checked;
if(priceEl) priceEl.style.opacity = checked ? '1' : '.3';
if(checked) total += m._orderPrice;
});
var t = document.getElementById('matchTotal');
if(t) t.textContent = total;
var warn = document.getElementById('matchBalanceWarning');
var btn = document.getElementById('matchPlaceBtn');
var insufficient = balance < total;
if(warn) warn.style.display = insufficient ? 'flex' : 'none';
if(btn){
btn.disabled = insufficient;
btn.style.opacity = insufficient ? '.5' : '1';
btn.style.cursor = insufficient ? 'not-allowed' : 'pointer';
}
}
async function confirmCampaignBatchOrder(id){
var campaigns = getCampaigns();
var c = campaigns.find(function(x){return x.id===id;});
if(!c) return;
var picked = _campReviewMatches.length ? _campReviewMatches.filter(function(m,idx){
var chk = document.getElementById('mchk'+idx);
return !chk || chk.checked; // if review UI wasn't shown (auto mode), take all
}) : [];
if(!picked.length) picked = matchCampaignSites(c);
if(!picked.length){ showToast('No sites to order.'); return; }
var total = picked.reduce(function(s,m){return s+(m._orderPrice||0);},0);
var balance = parseFloat(localStorage.getItem('uplyncio_balance')||'0');
if(balance < total){
showToast('⚠️ Insufficient balance ($'+balance.toFixed(2)+'). Add funds to run this campaign.');
return;
}
localStorage.setItem('uplyncio_balance', (balance-total).toFixed(2));
var uid = localStorage.getItem('uplyncio_currentUid')||'guest';
var userData = JSON.parse(localStorage.getItem('uplyncio_user')||'{}');
var orders = JSON.parse(localStorage.getItem('uplyncio_buyer_orders')||'[]');
var usedDomains = (c.usedDomains||[]).slice();
var orderHistory = (c.orderHistory||[]).slice();
var placedCount = 0, placedSpend = 0;
for(var i=0;i<picked.length;i++){
var site = picked[i];
var anchor = c.anchorTexts[i % c.anchorTexts.length];
var urlsArr = (c.targetUrls && c.targetUrls.length) ? c.targetUrls : [c.targetUrl];
var targetUrl = urlsArr[i % urlsArr.length];
var price = site._orderPrice;
var orderId = window.UplOrderId ? UplOrderId.localNext() : ('UPL-'+new Date().getFullYear()+'-'+String(10483+Math.floor(Math.random()*80000)).padStart(5,'0'));
var now = new Date().toISOString();
var requirements = c.contentSource==='buyer'
? (c.articleInputType==='link'
? 'Campaign article (link provided by buyer):\n\n'+c.articleLink+(c.specialRequirements?'\n\nSpecial requirements:\n'+c.specialRequirements:'')
: 'Campaign article (provided by buyer):\n\n'+c.articleContent+(c.specialRequirements?'\n\nSpecial requirements:\n'+c.specialRequirements:''))
: 'Campaign brief for publisher to write:\n\nTopic: '+c.topicBrief+'\nAudience: '+c.targetAudience+'\nTone: '+c.tone;
var orderData = {
id: orderId, order_id: orderId, tracking_id: orderId,
buyer_id: uid, buyer_email: userData.email||'', buyer_name: userData.name||'',
publisher_id: site.publisherUid||'',
site_url: site.url, site_da: site.da||0, site_dr: site.dr||0,
service_type: c.contentSource==='publisher' ? 'Write + Publish' : 'Publish Only',
price: price, publisher_price: Math.round(price*0.8),
pay_method: 'Balance',
target_url: targetUrl, anchor_text: anchor,
keywords: '', requirements: requirements,
campaign_id: c.id,
status: 'Pending', created_at: now, updated_at: now
};
orders.unshift(Object.assign({}, orderData, {domain: site.url}));
try{
fetch('/api/orders', {
method:'POST', headers:{'Content-Type':'application/json'},
body: JSON.stringify(Object.assign({}, orderData, {wallet_balance_after: parseFloat(localStorage.getItem('uplyncio_balance')||'0')}))
}).catch(function(){});
}catch(e){}
usedDomains.push(site.url);
orderHistory.push({orderId:orderId, url:site.url, da:site.da||0, dr:site.dr||0, anchor:anchor, targetUrl:targetUrl, price:price, date:now});
placedCount++; placedSpend += price;
}
localStorage.setItem('uplyncio_buyer_orders', JSON.stringify(orders));
c.usedDomains = usedDomains;
c.orderHistory = orderHistory;
c.linksPlacedThisMonth = (c.linksPlacedThisMonth||0) + placedCount;
c.spentThisMonth = (c.spentThisMonth||0) + placedSpend;
c.totalLinks = (c.totalLinks||0) + placedCount;
c.totalSpent = (c.totalSpent||0) + placedSpend;
if(c.spentThisMonth >= c.monthlyBudget || c.linksPlacedThisMonth >= c.linksPerMonth){
// keep Active so it can resume next month automatically — counters reset via resetMonthlyIfNeeded
}
saveCampaignsLocal(campaigns);
campSyncRemote('PATCH', {
used_domains: usedDomains.join(','),
order_history: JSON.stringify(orderHistory),
links_placed_this_month: c.linksPlacedThisMonth, spent_this_month: c.spentThisMonth,
total_links: c.totalLinks, total_spent: c.totalSpent
}, c.id);
addBuyerNotification('campaign', 'Campaign order placed', 'Campaign "'+c.name+'": '+placedCount+' order(s) placed for $'+placedSpend+'.', 'orders');
showToast('✅ '+placedCount+' order(s) placed for "'+c.name+'" — $'+placedSpend+' total.');
renderCampaignsList();
updateCartNav();
}
// ── REAL-TIME SYNC: Listen for publisher changes ──
window.addEventListener('storage', function(e){
if(e.key==='uplyncio_cart_items'||e.key==='uplyncio_saved_sites'){updateCartNav();return;}
// Any publisher data change → re-render buyer sites
if(e.key && (e.key.startsWith('uplyncio_data_') || e.key === 'uplyncio_pub_registry' || e.key === 'uplyncio_sites_lastUpdate' || e.key === 'uplyncio_pub_lastchange')){
applyFilters();
}
});
// ── INIT ──
applyFilters();
updateLiveSiteCount();
updateCartNav();
restoreBuyerState();

;
/* ==== extracted inline script #3 orig-pos 564841 attrs: ==== */

function toggleDrop(e){
e.stopPropagation();
const d=document.getElementById('svcDrop');
const b=document.getElementById('svcBtn');
const wasOpen=d.classList.contains('open');
closeAll();
if(!wasOpen){d.classList.add('open');b.classList.add('active');}
}
function toggleSub(e){
e.stopPropagation();
const s=document.getElementById('subDrop');
const b=document.getElementById('subBtn');
s.classList.toggle('open');
b.classList.toggle('active');
}
function closeAll(){
const d=document.getElementById('svcDrop');
const b=document.getElementById('svcBtn');
const s=document.getElementById('subDrop');
const sb=document.getElementById('subBtn');
if(d)d.classList.remove('open');
if(b)b.classList.remove('active');
if(s)s.classList.remove('open');
if(sb)sb.classList.remove('active');
}
document.addEventListener('click',function(e){
const nav=document.querySelector('.nav');
if(nav && !nav.contains(e.target))closeAll();
});

;
/* ==== extracted inline script #4 orig-pos 579322 attrs: ==== */

// ── HOME PAGE STATE PERSISTENCE ──
// Save scroll position before unload
window.addEventListener('beforeunload', function(){
try{
sessionStorage.setItem('uplyncio_home_scroll', window.scrollY);
// Save any open modal
var loginOpen = document.getElementById('loginModal');
var signupOpen = document.getElementById('signupStep2Modal');
if(loginOpen && loginOpen.style.display==='flex') sessionStorage.setItem('uplyncio_home_modal','login');
else if(signupOpen && signupOpen.style.display==='flex') sessionStorage.setItem('uplyncio_home_modal','signup');
else sessionStorage.removeItem('uplyncio_home_modal');
}catch(e){}
});
// Restore scroll on load
window.addEventListener('load', function(){
try{
var scroll = sessionStorage.getItem('uplyncio_home_scroll');
if(scroll) window.scrollTo(0, parseInt(scroll));
}catch(e){}
});

;
/* ==== extracted inline script #5 orig-pos 651627 attrs: ==== */

function showBuyerSwitchModal(){
var m = document.getElementById('buyerSwitchModal');
if(m){ m.style.display='flex'; m.onclick=function(e){if(e.target===m)m.style.display='none';}; }
}

;
/* ==== extracted inline script #6 orig-pos 651915 attrs: ==== */
(function(){var done=false;function load(){if(done)return;done=true;var sc=document.createElement('script');sc.src='/chatbot.js?v=17';sc.defer=true;document.body.appendChild(sc);}['pointerdown','keydown','touchstart'].forEach(function(e){window.addEventListener(e,load,{once:true,passive:true});});if(document.readyState==='complete'){setTimeout(load,12000);}else{window.addEventListener('load',function(){if('requestIdleCallback' in window)requestIdleCallback(load,{timeout:12000});else setTimeout(load,12000);});}setTimeout(load,15000);})();
;
/* ==== extracted inline script #7 orig-pos 652519 attrs: ==== */

function openBulkOrder(){
if(!requireBuyerLogin()) return;
  var old = document.getElementById('bulkOrderModal');
  if(old) old.remove();
  
  var el = document.createElement('div');
  el.id = 'bulkOrderModal';
  el.style.cssText = 'position:fixed;inset:0;background:rgba(0,0,0,.7);z-index:10001;display:flex;align-items:center;justify-content:center;backdrop-filter:blur(8px);padding:16px';
  el.addEventListener('click', function(e){ if(e.target===el) el.remove(); });
  
  var box = document.createElement('div');
  box.style.cssText = 'background:#fff;border-radius:20px;width:600px;max-width:100%;max-height:90vh;overflow-y:auto;box-shadow:0 40px 100px rgba(0,0,0,.4)';
  
  box.innerHTML = '<div style="background:linear-gradient(135deg,#7c3aed,#4f7cff);padding:24px 28px;border-radius:20px 20px 0 0;display:flex;align-items:center;justify-content:space-between">'
  +'<div><div style="font-family:Manrope,sans-serif;font-size:18px;font-weight:800;color:#fff">📦 Bulk Order System</div>'
  +'<div style="font-size:13px;color:rgba(255,255,255,.7);margin-top:3px">Upload CSV to place multiple orders at once</div></div>'
  +'<button id="bulkCloseBtn" style="background:rgba(255,255,255,.15);border:none;color:#fff;width:32px;height:32px;border-radius:8px;cursor:pointer;font-size:16px;display:flex;align-items:center;justify-content:center">✕</button>'
  +'</div>'
  +'<div style="padding:28px">'
  // CSV Format Guide
  +'<div style="background:#f8faff;border:1px solid #e2e8f0;border-radius:12px;padding:16px 18px;margin-bottom:20px">'
  +'<div style="font-size:13px;font-weight:700;color:#374151;margin-bottom:8px">📋 CSV Format (4 columns required):</div>'
  +'<div style="font-family:monospace;font-size:12px;background:#0f172a;color:#4ade80;padding:12px 16px;border-radius:8px;line-height:1.8;overflow-x:auto">'
  +'target_url, anchor_text, preferred_da, max_price<br>'
  +'https://mysite.com/page1, best seo tools, 50, 100<br>'
  +'https://mysite.com/page2, link building, 40, 80<br>'
  +'https://mysite.com/page3, guest posting, 60, 150'
  +'</div>'
  +'<div style="font-size:11.5px;color:#64748b;margin-top:8px">target_url = page to rank &nbsp;|&nbsp; anchor_text = keyword &nbsp;|&nbsp; preferred_da = min DA &nbsp;|&nbsp; max_price = budget per link</div>'
  +'</div>'
  // Upload area
  +'<div style="margin-bottom:20px">'
  +'<label style="display:block;font-size:13px;font-weight:700;color:#374151;margin-bottom:8px">📁 Upload CSV File</label>'
  +'<div id="bulkDropZone" style="border:2px dashed #d1d5db;border-radius:12px;padding:32px;text-align:center;cursor:pointer;transition:all .2s;background:#fafbfc">'
  +'<div style="font-size:36px;margin-bottom:8px;opacity:.4">📄</div>'
  +'<div style="font-size:14px;font-weight:600;color:#374151;margin-bottom:4px">Drop CSV file here or click to browse</div>'
  +'<div style="font-size:12px;color:#94a3b8">Max 200 rows per upload</div>'
  +'<input type="file" id="bulkFileInput" accept=".csv,.txt" style="display:none">'
  +'</div>'
  +'</div>'
  // Or paste manually
  +'<div style="margin-bottom:20px">'
  +'<label style="display:block;font-size:13px;font-weight:700;color:#374151;margin-bottom:8px">✏️ Or Paste CSV Data</label>'
  +'<textarea id="bulkCsvText" placeholder="target_url, anchor_text, preferred_da, max_price&#10;https://mysite.com/page1, best seo, 50, 100" style="width:100%;padding:12px 14px;border:1.5px solid #e2e8f0;border-radius:10px;font-size:12.5px;font-family:monospace;outline:none;min-height:100px;resize:vertical;color:#1a202c;background:#fff;box-sizing:border-box"></textarea>'
  +'</div>'
  // Preview
  +'<div id="bulkPreview" style="display:none;margin-bottom:20px">'
  +'<div style="font-size:13px;font-weight:700;color:#374151;margin-bottom:8px">📊 Preview (<span id="bulkCount">0</span> orders)</div>'
  +'<div id="bulkTable" style="max-height:200px;overflow-y:auto;border:1px solid #e2e8f0;border-radius:10px"></div>'
  +'</div>'
  // Summary
  +'<div id="bulkSummary" style="display:none;background:#f0fdf4;border:1px solid #bbf7d0;border-radius:12px;padding:16px 18px;margin-bottom:18px;display:none">'
  +'<div style="display:flex;justify-content:space-between;align-items:center">'
  +'<div><div style="font-size:13px;font-weight:700;color:#15803d">Total Estimate</div><div id="bulkSummaryText" style="font-size:11px;color:#166534;margin-top:2px"></div></div>'
  +'<div id="bulkTotal" style="font-family:Manrope,sans-serif;font-size:24px;font-weight:900;color:#15803d"></div>'
  +'</div></div>'
  // Buttons
  +'<div style="display:flex;gap:10px">'
  +'<button id="bulkParseBtn" style="flex:1;padding:14px;background:#f1f5f9;border:1px solid #e2e8f0;border-radius:100px;font-size:14px;font-weight:700;cursor:pointer;font-family:inherit;color:#374151">📊 Parse & Preview</button>'
  +'<button id="bulkSubmitBtn" style="flex:1;padding:14px;background:linear-gradient(135deg,#7c3aed,#4f7cff);color:#fff;border:none;border-radius:100px;font-size:14px;font-weight:700;cursor:pointer;font-family:inherit;box-shadow:0 4px 16px rgba(124,58,237,.25);display:none">📦 Place All Orders →</button>'
  +'</div>'
  +'<p style="text-align:center;font-size:11px;color:#94a3b8;margin:12px 0 0">🔒 Each order gets its own tracking · 12-month link guarantee</p>'
  +'</div>';
  
  el.appendChild(box);
  document.body.appendChild(el);
  
  // Event listeners
  document.getElementById('bulkCloseBtn').addEventListener('click', function(){ el.remove(); });
  
  var dropZone = document.getElementById('bulkDropZone');
  var fileInput = document.getElementById('bulkFileInput');
  dropZone.addEventListener('click', function(){ fileInput.click(); });
  dropZone.addEventListener('dragover', function(e){ e.preventDefault(); this.style.borderColor='#4f7cff'; this.style.background='#eff6ff'; });
  dropZone.addEventListener('dragleave', function(e){ this.style.borderColor='#d1d5db'; this.style.background='#fafbfc'; });
  dropZone.addEventListener('drop', function(e){
    e.preventDefault(); this.style.borderColor='#10b981'; this.style.background='#f0fdf4';
    var file = e.dataTransfer.files[0];
    if(file) readBulkFile(file);
  });
  fileInput.addEventListener('change', function(){ if(this.files[0]) readBulkFile(this.files[0]); });
  
  document.getElementById('bulkParseBtn').addEventListener('click', parseBulkCSV);
  document.getElementById('bulkSubmitBtn').addEventListener('click', submitBulkOrders);
}

function readBulkFile(file){
  var reader = new FileReader();
  reader.onload = function(e){
    document.getElementById('bulkCsvText').value = e.target.result;
    document.getElementById('bulkDropZone').innerHTML = '<div style="font-size:24px;margin-bottom:6px">✅</div><div style="font-size:14px;font-weight:600;color:#16a34a">' + file.name + ' loaded</div><div style="font-size:12px;color:#64748b">' + Math.round(file.size/1024) + ' KB</div>';
    parseBulkCSV();
  };
  reader.readAsText(file);
}

var _bulkOrders = [];
function parseBulkCSV(){
  var text = document.getElementById('bulkCsvText').value.trim();
  if(!text){ showToast('⚠ No CSV data'); return; }
  
  var lines = text.split('\n').filter(function(l){ return l.trim(); });
  var header = lines[0].toLowerCase();
  var startIdx = (header.includes('target_url') || header.includes('url')) ? 1 : 0;
  
  _bulkOrders = [];
  for(var i = startIdx; i < Math.min(lines.length, 201); i++){
    var cols = lines[i].split(',').map(function(c){ return c.trim(); });
    if(cols.length >= 2 && cols[0].includes('.')){
      _bulkOrders.push({
        url: cols[0],
        anchor: cols[1] || '',
        da: parseInt(cols[2]) || 30,
        maxPrice: parseInt(cols[3]) || 50
      });
    }
  }
  
  if(!_bulkOrders.length){ showToast('⚠ No valid rows found'); return; }
  
  // Show preview
  var preview = document.getElementById('bulkPreview');
  preview.style.display = 'block';
  document.getElementById('bulkCount').textContent = _bulkOrders.length;
  
  var tblH = '<table style="width:100%;border-collapse:collapse;font-size:12px">'
    +'<tr style="background:#f8faff;font-weight:700;color:#64748b;text-transform:uppercase;font-size:10px"><td style="padding:8px 12px">URL</td><td style="padding:8px">Anchor</td><td style="padding:8px">Min DA</td><td style="padding:8px">Budget</td></tr>';
  _bulkOrders.forEach(function(o, i){
    tblH += '<tr style="border-top:1px solid #f1f5f9"><td style="padding:8px 12px;color:#4f7cff;max-width:180px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap">' + o.url + '</td><td style="padding:8px;color:#374151">' + o.anchor + '</td><td style="padding:8px"><span style="background:#e0e7ff;color:#4f7cff;padding:2px 6px;border-radius:4px;font-weight:700">DA ' + o.da + '+</span></td><td style="padding:8px;font-weight:700;color:#16a34a">$' + o.maxPrice + '</td></tr>';
  });
  tblH += '</table>';
  document.getElementById('bulkTable').innerHTML = tblH;
  
  // Summary
  var total = _bulkOrders.reduce(function(s, o){ return s + o.maxPrice; }, 0);
  var summary = document.getElementById('bulkSummary');
  summary.style.display = 'flex';
  document.getElementById('bulkSummaryText').textContent = _bulkOrders.length + ' orders · Avg DA ' + Math.round(_bulkOrders.reduce(function(s,o){return s+o.da;},0)/_bulkOrders.length) + '+';
  document.getElementById('bulkTotal').textContent = '$' + total;
  
  document.getElementById('bulkSubmitBtn').style.display = 'block';
  document.getElementById('bulkParseBtn').textContent = '🔄 Re-Parse';
}

function submitBulkOrders(){
  if(!_bulkOrders.length) return;
  document.getElementById('bulkOrderModal').remove();
  if(typeof showPaymentComingSoon === 'function') showPaymentComingSoon();
  else showToast('📦 ' + _bulkOrders.length + ' bulk orders queued! Contact info@uplyncio.com to process payment.');
}

;
/* ==== extracted inline script #8 orig-pos 662289 attrs: ==== */

function showSwitchRolePopupBuyer(){
var email='';try{email=JSON.parse(localStorage.getItem('uplyncio_user')||'{}').email||'';}catch(e){}
var old=document.getElementById('switchRolePopup');if(old)old.remove();
var el=document.createElement('div');el.id='switchRolePopup';
el.style.cssText='position:fixed;inset:0;background:rgba(0,0,0,.7);z-index:999999;display:flex;align-items:center;justify-content:center;backdrop-filter:blur(8px);padding:16px';
el.addEventListener('click',function(e){if(e.target===el)el.remove();});
var box=document.createElement('div');box.style.cssText='background:#fff;border-radius:20px;width:440px;max-width:93vw;overflow:hidden;box-shadow:0 30px 80px rgba(0,0,0,.4)';
box.innerHTML='<div style="background:linear-gradient(135deg,#0f1628,#1a2d5a);padding:22px 26px"><div style="font-family:Manrope,sans-serif;font-size:17px;font-weight:800;color:#fff">🔄 Switch to Publisher</div><div style="font-size:12px;color:rgba(255,255,255,.5)">Separate accounts required</div></div><div style="padding:26px 28px"><div style="background:#fff7ed;border:1px solid #fed7aa;border-radius:12px;padding:16px 18px;margin-bottom:20px"><div style="font-size:14px;font-weight:700;color:#92400e;margin-bottom:6px">⚠ Same email cannot be used</div><div style="font-size:13px;color:#78350f;line-height:1.7">'+(email?'<strong>'+email+'</strong> is registered as a <strong>Buyer</strong>.<br>':'')+'For security, use a <strong>separate email</strong> for Publisher account.</div></div><div style="display:flex;gap:10px"><button id="swClose" style="flex:1;padding:12px;background:#f1f5f9;border:1px solid #e2e8f0;border-radius:10px;font-size:13px;font-weight:700;cursor:pointer;font-family:inherit;color:#475569">Close</button><a href="/" target="_blank" style="flex:1;padding:12px;background:linear-gradient(135deg,#7c3aed,#4f7cff);color:#fff;border:none;border-radius:10px;font-size:13px;font-weight:700;text-decoration:none;display:flex;align-items:center;justify-content:center">🌐 Homepage</a></div></div>';
el.appendChild(box);document.body.appendChild(el);
document.getElementById('swClose').addEventListener('click',function(){el.remove();});
}
function showBuyerVerifyPopup(){
var old=document.getElementById('buyVerifiedModal');if(old)old.remove();
var el=document.createElement('div');el.id='buyVerifiedModal';
el.style.cssText='position:fixed;inset:0;background:rgba(0,0,0,.6);z-index:999999;display:flex;align-items:center;justify-content:center;backdrop-filter:blur(6px);padding:16px';
el.addEventListener('click',function(e){if(e.target===el)el.remove();});
var box=document.createElement('div');box.style.cssText='background:#fff;border-radius:18px;width:480px;max-width:100%;max-height:90vh;overflow-y:auto;box-shadow:0 24px 60px rgba(0,0,0,.35)';
box.innerHTML='<div style="background:linear-gradient(135deg,#0f1628,#1a2d5a);padding:16px 20px;display:flex;align-items:center;justify-content:space-between">'
+'<div style="display:flex;align-items:center;gap:10px"><span style="font-size:22px">👑</span><div><div style="font-size:16px;font-weight:800;color:#fff;font-family:Manrope,sans-serif">Get Verified Badge</div><div style="font-size:11px;color:rgba(255,255,255,.5)">One-time · Badge never expires</div></div></div>'
+'<button id="bvCloseX" style="background:rgba(255,255,255,.1);border:none;color:#fff;font-size:16px;cursor:pointer;width:30px;height:30px;border-radius:8px;display:flex;align-items:center;justify-content:center">✕</button></div>'
+'<div style="padding:18px 20px">'
// Two options
+'<div style="display:grid;grid-template-columns:1fr 1fr;gap:10px;margin-bottom:16px">'
+'<div style="background:#f0fdf4;border:1.5px solid #86efac;border-radius:12px;padding:14px;text-align:center"><div style="font-size:20px;margin-bottom:6px">🆓</div><div style="font-size:12.5px;font-weight:800;color:#15803d;margin-bottom:4px">Free Way</div><div style="font-size:11.5px;color:#166534;line-height:1.5">Complete <strong>10 orders</strong> successfully and your badge activates automatically — no payment needed</div></div>'
+'<div style="background:#fffbeb;border:1.5px solid #fbbf24;border-radius:12px;padding:14px;text-align:center;position:relative"><div style="position:absolute;top:-8px;left:50%;transform:translateX(-50%);background:#f59e0b;color:#fff;font-size:9px;font-weight:800;padding:2px 8px;border-radius:20px">⚡ INSTANT</div><div style="font-size:20px;margin-bottom:6px">💳</div><div style="font-size:12.5px;font-weight:800;color:#92400e;margin-bottom:4px">Pay $20 Once</div><div style="font-size:11.5px;color:#78350f;line-height:1.5">Skip the wait — pay <strong>$20 one-time</strong> and get verified <strong>right now</strong>, even with 0 orders</div></div>'
+'</div>'
// Benefits
+'<div style="background:#f8faff;border:1px solid #e2e8f0;border-radius:12px;padding:14px;margin-bottom:16px">'
+'<div style="font-size:12px;font-weight:800;color:#0f172a;margin-bottom:10px;text-transform:uppercase;letter-spacing:.5px">What you unlock with 👑 Verified</div>'
+'<div style="display:flex;flex-direction:column;gap:8px">'
+'<div style="display:flex;align-items:flex-start;gap:10px"><span style="width:20px;height:20px;background:#fef9c3;border-radius:50%;display:flex;align-items:center;justify-content:center;font-size:11px;flex-shrink:0">👑</span><div><div style="font-size:12.5px;font-weight:700;color:#1a202c">Gold Crown on your buyer profile</div><div style="font-size:11.5px;color:#64748b">Publishers see you as a trusted buyer — accept orders faster</div></div></div>'
+'<div style="display:flex;align-items:flex-start;gap:10px"><span style="width:20px;height:20px;background:#fef9c3;border-radius:50%;display:flex;align-items:center;justify-content:center;font-size:11px;flex-shrink:0">🏅</span><div><div style="font-size:12.5px;font-weight:700;color:#1a202c">"👑 Verified Buyer" badge visible to publishers</div><div style="font-size:11.5px;color:#64748b">Instantly signals trust — publishers prioritize verified buyers</div></div></div>'
+'<div style="display:flex;align-items:flex-start;gap:10px"><span style="width:20px;height:20px;background:#fef9c3;border-radius:50%;display:flex;align-items:center;justify-content:center;font-size:11px;flex-shrink:0">🚀</span><div><div style="font-size:12.5px;font-weight:700;color:#1a202c">Priority order processing</div><div style="font-size:11.5px;color:#64748b">Your orders get processed before unverified buyers</div></div></div>'
+'<div style="display:flex;align-items:flex-start;gap:10px"><span style="width:20px;height:20px;background:#fef9c3;border-radius:50%;display:flex;align-items:center;justify-content:center;font-size:11px;flex-shrink:0">💰</span><div><div style="font-size:12.5px;font-weight:700;color:#1a202c">Higher acceptance rate from premium publishers</div><div style="font-size:11.5px;color:#64748b">Verified buyers receive 3x more acceptances on average</div></div></div>'
+'</div></div>'
// Price + button
+'<div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:14px;padding:12px 16px;background:#f8faff;border-radius:10px"><div><div style="font-size:12px;color:#64748b;font-weight:600">One-time payment</div><div style="font-size:11px;color:#94a3b8">Badge is permanent</div></div><div style="font-size:24px;font-weight:900;color:#0f172a;font-family:Manrope,sans-serif">$20.00</div></div>'
+'<button id="bvPayNow" style="width:100%;padding:13px;background:linear-gradient(135deg,#4f7cff,#6366f1);color:#fff;border:none;border-radius:11px;font-size:14px;font-weight:800;cursor:pointer;font-family:inherit;box-shadow:0 4px 14px rgba(79,124,255,.3);margin-bottom:10px">💳 Pay $20.00 → Get Verified Now</button>'
+'<button id="bvClose2" style="width:100%;padding:10px;background:#f1f5f9;border:1px solid #e2e8f0;border-radius:10px;font-size:13px;font-weight:700;cursor:pointer;font-family:inherit;color:#475569">Close</button>'
+'</div>';
el.appendChild(box);document.body.appendChild(el);
document.getElementById('bvCloseX').addEventListener('click',function(){el.remove();});
document.getElementById('bvClose2').addEventListener('click',function(){el.remove();});
document.getElementById('bvPayNow').addEventListener('click',function(){window._payComingSoonFromVerify=true;el.remove();if(typeof showPaymentComingSoon==='function')showPaymentComingSoon();else alert('Payment coming soon!');});
}

;
/* ==== extracted inline script #9 orig-pos 677364 attrs:id="upl-mobile-js" ==== */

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
/* ==== extracted inline script #10 orig-pos 679047 attrs: ==== */
(function(){var done=false;function load(){if(done)return;done=true;var sc=document.createElement('script');sc.src='/emails/notifications.js';sc.defer=true;document.body.appendChild(sc);}['pointerdown','keydown','touchstart'].forEach(function(e){window.addEventListener(e,load,{once:true,passive:true});});})();
;
/* ==== extracted inline script #11 orig-pos 680747 attrs:id="upl-mobile-contrast-guard-2026-12-16" ==== */
/* Mobile smooth: contrast fix pehli dafa chale, har render par poora page dobara scan na kare (scroll jank). Desktop untouched. */(function(){try{if(window.innerWidth>768)return;window.__uplRealMO=window.MutationObserver;window.MutationObserver=function(){return{observe:function(){},disconnect:function(){},takeRecords:function(){return[]}}};}catch(e){}})();
;
/* ==== extracted inline script #12 orig-pos 681166 attrs:id="upl-contrast-js" ==== */

(function(){
function lum(r,g,b){function f(v){v/=255;return v<=0.03928?v/12.92:Math.pow((v+0.055)/1.055,2.4)}return .2126*f(r)+.7152*f(g)+.0722*f(b)}
function parse(c){if(!c)return null;var m=c.match(/rgba?\(([^)]+)\)/);if(!m)return null;var p=m[1].split(',').map(function(x){return parseFloat(x)});return[p[0],p[1],p[2],p.length>3?p[3]:1]}
function blend(fg,bg){return[fg[0]*fg[3]+bg[0]*(1-fg[3]),fg[1]*fg[3]+bg[1]*(1-fg[3]),fg[2]*fg[3]+bg[2]*(1-fg[3]),1]}
function splitLayers(img){
  var layers=[],depth=0,cur='';
  for(var i=0;i<img.length;i++){var ch=img[i];if(ch==='(')depth++;if(ch===')')depth--;
    if(ch===','&&depth===0){layers.push(cur);cur=''}else cur+=ch}
  if(cur)layers.push(cur);return layers;
}
function bgOf(el){
  var layers=[],e=el,opaque=false;
  while(e&&e!==document.documentElement&&!opaque){
    var cs=getComputedStyle(e),img=cs.backgroundImage||'';
    if(img.indexOf('gradient')>-1){
      var parts=splitLayers(img);
      for(var j=0;j<parts.length;j++){
        if(parts[j].indexOf('gradient')<0)continue;
        var stops=[],re=/rgba?\([^)]+\)/g,m;
        while((m=re.exec(parts[j]))){var c=parse(m[0]);if(c)stops.push(c)}
        if(!stops.length)continue;
        var avg=[0,0,0,0];
        stops.forEach(function(c){avg[0]+=c[0];avg[1]+=c[1];avg[2]+=c[2];avg[3]+=c[3]});
        avg=avg.map(function(v){return v/stops.length});
        if(avg[3]>0.03){layers.push(avg);if(avg[3]>=0.97){opaque=true;break}}
      }
      if(opaque)break;
    }
    var c2=parse(cs.backgroundColor);
    if(c2&&c2[3]>0.03){layers.push(c2);if(c2[3]>=0.97)break}
    e=e.parentElement;
  }
  var base=[255,255,255,1];
  for(var i=layers.length-1;i>=0;i--)base=blend(layers[i],base);
  return base;
}
function ratio(a,b){var l1=lum(a[0],a[1],a[2]),l2=lum(b[0],b[1],b[2]);return (Math.max(l1,l2)+.05)/(Math.min(l1,l2)+.05)}
function css(c){return 'rgb('+Math.round(c[0])+','+Math.round(c[1])+','+Math.round(c[2])+')'}
function fix(){
  try{
    document.querySelectorAll('h1,h2,h3,h4,h5,h6,p,li,span,a,div,td,th,label,button,strong,small,em,b,summary,figcaption,blockquote').forEach(function(el){
      if(el.closest('footer,.uplh-header,.uplh-footer,.code-bg,svg,.nav-logo,.upl-inv-brand,[aria-hidden="true"]'))return;
      var txt='';el.childNodes.forEach(function(n){if(n.nodeType===3)txt+=n.textContent});
      if(!txt.trim())return;
      var cs=getComputedStyle(el);
      if(cs.display==='none'||cs.visibility==='hidden')return;
      var r=el.getBoundingClientRect();if(!r.width||!r.height)return;
      if(cs.backgroundClip==='text'||cs.webkitBackgroundClip==='text')return;
      var fg=parse(cs.webkitTextFillColor)||parse(cs.color);
      if(!fg||fg[3]<0.4)return;
      var op=parseFloat(cs.opacity);if(op===0)return;
      var bg=bgOf(el);
      /* Blue buttons: text hamesha white (Bilal 2026-12-16) */
      if(el.closest('button,a,[role="button"]')&&bg[2]>140&&bg[2]>bg[0]+40&&bg[2]>=bg[1]+10){el.style.setProperty('color','#ffffff','important');el.style.setProperty('-webkit-text-fill-color','#ffffff','important');return;}
      var eff=fg[3]<1||op<1?blend([fg[0],fg[1],fg[2],fg[3]*op],bg):fg;
      var size=parseFloat(cs.fontSize),weight=parseInt(cs.fontWeight)||400;
      var need=(size>=24||(size>=18.66&&weight>=700))?3:4.5;
      if(ratio(eff,bg)>=need)return;
      var dark=[fg[0]*0.45,fg[1]*0.45,fg[2]*0.5,1];
      var light=[fg[0]+(255-fg[0])*0.62,fg[1]+(255-fg[1])*0.62,fg[2]+(255-fg[2])*0.62,1];
      var navy=[20,33,58,1],pale=[242,247,255,1],black=[0,0,0,1],white=[255,255,255,1];
      var order=lum(bg[0],bg[1],bg[2])>0.18?(lum(fg[0],fg[1],fg[2])>0.8?[navy,black,dark]:[dark,navy,black,light,pale,white]):(lum(fg[0],fg[1],fg[2])<0.02?[pale,white,light]:[light,pale,white,dark,navy,black]);
      var pick=null;
      for(var i=0;i<order.length;i++){if(ratio(order[i],bg)>=need){pick=order[i];break}}
      if(!pick){pick=order[0];var best=ratio(pick,bg);order.forEach(function(c){var rr=ratio(c,bg);if(rr>best){best=rr;pick=c}})}
      el.style.setProperty('color',css(pick),'important');
      el.style.setProperty('-webkit-text-fill-color',css(pick),'important');
      if(op<1&&ratio(pick,bg)<need)el.style.setProperty('opacity','1','important');
    });
  }catch(e){}
}
var _fixQueued=false;function fixIdle(){if(_fixQueued)return;_fixQueued=true;var run=function(){_fixQueued=false;fix();};if('requestIdleCallback' in window)requestIdleCallback(run,{timeout:3000});else setTimeout(run,600);}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',fixIdle);else fixIdle();
window.addEventListener('load',fixIdle);setTimeout(fixIdle,4000);
try{
  var t=null;
  new MutationObserver(function(){clearTimeout(t);t=setTimeout(fixIdle,4000)}).observe(document.body,{childList:true,subtree:true});
}catch(e){}
})();

;
/* ==== extracted inline script #13 orig-pos 686000 attrs:id="upl-mobile-contrast-restore-2026-12-16" ==== */
(function(){try{if(window.__uplRealMO){window.MutationObserver=window.__uplRealMO;delete window.__uplRealMO;}}catch(e){}})();
;
/* ==== extracted inline script #14 orig-pos 686688 attrs:id="buyer-mobile-menu-js-2026-12-16" ==== */

function closeBuyerMobileMenu(){var sb=document.querySelector('.sidebar');var ov=document.getElementById('buyerMobileOverlay');var btn=document.querySelector('#buyerMobileBar button');if(sb)sb.classList.remove('mob-open');if(ov)ov.classList.remove('open');if(btn)btn.setAttribute('aria-expanded','false');}
function toggleBuyerMobileMenu(btn){var sb=document.querySelector('.sidebar');var ov=document.getElementById('buyerMobileOverlay');if(!sb)return;var open=!sb.classList.contains('mob-open');sb.classList.toggle('mob-open',open);if(ov)ov.classList.toggle('open',open);if(btn)btn.setAttribute('aria-expanded',open?'true':'false');}
document.addEventListener('click',function(e){if(window.innerWidth<=768&&e.target.closest('.sidebar .sb-link,.sidebar .sb-cat-item'))closeBuyerMobileMenu();});
document.addEventListener('keydown',function(e){if(e.key==='Escape')closeBuyerMobileMenu();});

;
/* ==== extracted inline script #15 orig-pos 687635 attrs:id="upl-mobile-fix-js-2026-12-16b" ==== */

(function(){
 function moveFooter(){try{
  if(window.innerWidth>768)return;
  var f=document.getElementById('siteFooter'),m=document.querySelector('.main-wrap');
  if(f&&m&&f.parentNode!==m)m.appendChild(f);
 }catch(e){}}
 function addBack(id,closeFn){try{
  var modal=document.getElementById(id);if(!modal)return;
  var card=modal.firstElementChild;if(!card||card.querySelector('.upl-back-btn'))return;
  var b=document.createElement('button');b.type='button';b.className='upl-back-btn';b.textContent='\u2190 Back';
  b.setAttribute('aria-label','Back');
  b.style.cssText='position:absolute;top:14px;left:14px;z-index:2;border:1px solid rgba(148,163,184,.45);background:rgba(255,255,255,.08);color:inherit;border-radius:100px;padding:7px 12px;font-size:12.5px;font-weight:700;cursor:pointer;font-family:inherit';
  b.onclick=function(){if(window[closeFn])window[closeFn]();};
  card.appendChild(b);
 }catch(e){}}
 function init(){moveFooter();addBack('loginModal','closeLogin');addBack('signupModal','closeSignup');}
 if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',init);else init();
 window.addEventListener('resize',moveFooter);
})();

;
/* ==== extracted inline script #16 orig-pos 691704 attrs:id="buyer-mobile-smooth-js-2026-12-16" ==== */

/* Background data refresh/render par mobile scroll position jump/shake na kare.
   User khud filter/page change kare to normal behaviour rehta hai. Desktop untouched. */
(function(){
 try{
  if(window.innerWidth>768)return;
  var mw=document.querySelector('.main-wrap');
  if(!mw||typeof window.renderSites!=='function'||window.__uplSmoothRender)return;
  window.__uplSmoothRender=true;
  var lastUserAction=0;
  ['click','change','input'].forEach(function(ev){
    document.addEventListener(ev,function(){lastUserAction=Date.now();},true);
  });
  var originalRender=window.renderSites;
  window.renderSites=function(){
    var y=mw.scrollTop||0;
    var keep=y>120&&(Date.now()-lastUserAction>900);
    var result=originalRender.apply(this,arguments);
    if(keep&&Math.abs((mw.scrollTop||0)-y)>1)mw.scrollTop=y;
    return result;
  };
 }catch(e){}
})();

;
/* ==== extracted inline script #17 orig-pos 695260 attrs:id="upl-buyer-signup-js-2026-12-16c" ==== */

var _buyerTurnstileToken='',_buyerTurnstileWidget=null,_buyerTurnstileResetting=false;
function _buyerTurnstileReset(){
  _buyerTurnstileToken='';
  if(_buyerTurnstileResetting)return;
  try{
    if(typeof turnstile!=='undefined'&&_buyerTurnstileWidget!==null){
      _buyerTurnstileResetting=true;
      turnstile.reset(_buyerTurnstileWidget);
      setTimeout(function(){_buyerTurnstileResetting=false;},600);
    }
  }catch(e){_buyerTurnstileResetting=false;}
}
function renderBuyerTurnstile(){try{
 var el=document.getElementById('buyerTurnstile');if(!el)return;
 if(typeof turnstile==='undefined'){if(!window._uplTurnstileLoading){window._uplTurnstileLoading=1;var _ts=document.createElement('script');_ts.src='https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit';_ts.async=true;_ts.defer=true;document.head.appendChild(_ts);}setTimeout(renderBuyerTurnstile,400);return;}
 if(_buyerTurnstileWidget!==null)return;
 _buyerTurnstileWidget=turnstile.render(el,{sitekey:'0x4AAAAAAD32w6fkSeefvWAa',
  callback:function(t){_buyerTurnstileToken=t||'';var e=document.getElementById('buyerCaptchaErr');if(e)e.style.display='none';},
  'expired-callback':function(){_buyerTurnstileReset();},
  'error-callback':function(){_buyerTurnstileReset();}});
}catch(e){}}
function _buyerTurnstileValue(){
 if(_buyerTurnstileToken)return _buyerTurnstileToken;
 try{
   if(typeof turnstile!=='undefined'&&_buyerTurnstileWidget!==null){
     var v=turnstile.getResponse(_buyerTurnstileWidget)||'';
     if(v){_buyerTurnstileToken=v;return v;}
   }
 }catch(e){}
 try{
   var inp=document.querySelector('#buyerTurnstile input[name="cf-turnstile-response"], #signupModal input[name="cf-turnstile-response"]');
   if(inp&&inp.value){_buyerTurnstileToken=inp.value;return inp.value;}
 }catch(e){}
 return '';
}
function buyerSignupNext(){
 var btn=document.getElementById('signupCompleteBtn');
 var err=document.getElementById('su2Err');
 function show(m){if(err){err.textContent=m;err.style.display='block';try{err.scrollIntoView({block:'center',behavior:'smooth'});}catch(e){}}}
 function restore(){if(btn){btn.disabled=false;btn.textContent='Next →';}}
 if(err){err.style.display='none';err.textContent='';}
 var ce=document.getElementById('buyerCaptchaErr'); if(ce)ce.style.display='none';
 var nEl=document.getElementById('su2Name'),eEl=document.getElementById('su2Email'),pEl=document.getElementById('su2Pass');
 var name=nEl?nEl.value.trim():'';
 var email=eEl?eEl.value.trim().toLowerCase():'';
 var password=pEl?pEl.value:'';
 if(!name){show('Please enter your full name.');if(nEl)nEl.focus();return;}
 if(!email||!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)){show('Please enter a valid email address.');if(eEl)eEl.focus();return;}
 if(!password||password.trim().length<8){show('Password must be at least 8 characters.');if(pEl)pEl.focus();return;}
 var terms=document.getElementById('su2Terms');
 if(!terms||!terms.checked){show('Please tick the Terms & Conditions first.');if(terms)terms.focus();return;}
 var exempt=(typeof _isCodeExempt==='function'&&_isCodeExempt(email));
 // Is mail ka account pehle ban chuka ho to Next dead-end nahi hoga:
 // sahi password par code ke baghair seedha buyer dashboard khulega.
 if(exempt&&typeof findUser==='function'){
   var existing=null;
   try{existing=findUser(email);}catch(e){existing=null;}
   if(existing){
     // Bilal ki apni mail: purana password jo bhi tha, ab jo likha hai wahi
     // password set karke code ke baghair seedha buyer dashboard khulega.
     // (Pehle password-match par Next ruk jata tha aur lagta tha click nahi ho raha.)
     existing.password=password.trim();
     existing.verified=true;existing.verifyCode='';existing.emailVerified=true;existing.role='buyer';
     if(name)existing.name=name;
     try{var _us=getUsers();var _i=_us.findIndex(function(u){return u.email&&u.email.toLowerCase()===email;});if(_i>-1){_us[_i]=existing;saveUsers(_us);}}catch(e){}
     if(btn){btn.disabled=true;btn.textContent='Opening dashboard...';}
     try{closeSignup();}catch(e){}
     _loginSuccess(existing);
     return;
   }
 }
 // Sirf exempt mail ko Cloudflare token ki rukawat bhi nahi hogi;
 // baqi sab ke liye Cloudflare lazmi hai, token expire ho to fresh challenge ayega.
 if(!exempt&&!_buyerTurnstileValue()){
   if(ce)ce.style.display='block';
   show('Please complete the Cloudflare verification again, then tap Next.');
   _buyerTurnstileReset();
   renderBuyerTurnstile();
   return;
 }
 window._selectedRole='buyer';
 if(btn){btn.disabled=true;btn.textContent='Creating account...';}
 try{
   completeSignup();
 }catch(e){
   restore();
   show('Could not create your account. Please tap Next again.');
   return;
 }
 // completeSignup ke baad agar modal abhi bhi khula hai (duplicate/error),
 // button wapas clickable karo taake user phansa na rahe.
 var m=document.getElementById('signupModal');
 var vm=document.getElementById('verifyModal');
 if(vm&&vm.style.display==='flex'){restore();try{closeSignup();}catch(e){}return;}
 if(m&&m.style.display!=='none'){
   // Exempt mail par account ban gaya ho lekin modal band na hua ho to force close + dashboard
   if(exempt&&typeof findUser==='function'){
     var created=findUser(email);
     if(created&&created.password===password.trim()){
       created.verified=true;created.verifyCode='';created.emailVerified=true;
       try{closeSignup();}catch(e){}
       _loginSuccess(created);
       return;
     }
   }
   restore();
 }
}

;
/* ==== extracted inline script #18 orig-pos 733015 attrs:id="upl-buyer-desktop-same-header-footer-js-2026-12-16" ==== */

(function(){
 var VIEW_IDS=['ordersModal','campaignsModal','cpWarningModal','cpFormModal','balanceModal','settingsPage'];
 function isVisible(el){return el&&el.style.display&&el.style.display!=='none';}
 function sync(){
  try{
   var any=VIEW_IDS.some(function(id){return isVisible(document.getElementById(id));});
   document.body.classList.toggle('upl-buyer-view-open',any);
   injectFooters();
  }catch(e){}
 }
 function makeFooter(){
  var src=document.getElementById('siteFooter'); if(!src) return null;
  var f=src.cloneNode(true); f.removeAttribute('id'); f.classList.add('upl-view-footer');
  f.querySelectorAll('[id]').forEach(function(n){n.removeAttribute('id');});
  return f;
 }
 function injectInto(el){
  if(!el) return;
  var existing=el.querySelector(':scope > .upl-view-footer');
  if(existing){ if(el.lastElementChild!==existing) el.appendChild(existing); return; }
  var f=makeFooter(); if(f) el.appendChild(f);
 }
 function injectFooters(){
  var om=document.getElementById('ordersModal');
  if(om) injectInto(om.querySelector('.ord-sheet'));
  var cm=document.getElementById('campaignsModal');
  if(cm) injectInto(cm.querySelector('.modal'));
  /* cpFormModal yahan nahi: us ka form Order Content page ke andar mount
     hota hai aur page ka apna footer hai — warna duplicate footer aata hai. */
  ['balanceModal'].forEach(function(id){
   var m=document.getElementById(id); if(m) injectInto(m.firstElementChild);
  });
  injectInto(document.getElementById('settingsPage'));
 }
 function closeViews(){
  VIEW_IDS.forEach(function(id){
   var el=document.getElementById(id); if(el) el.style.display='none';
  });
  document.body.classList.remove('upl-orders-open','upl-buyer-view-open');
  document.body.style.overflow='';
  var tk=document.getElementById('verifiedTicker'); if(tk) tk.style.display='block';
 }
 document.addEventListener('click',function(e){
  if(window.innerWidth<=768) return;
  if(e.target.closest('.sidebar .sb-link,.sidebar .sb-cat-item')) closeViews();
 },true);
 var obs=new MutationObserver(sync);
 obs.observe(document.body,{childList:true,subtree:true,attributes:true,attributeFilter:['style','class']});
 if(document.readyState==='loading') document.addEventListener('DOMContentLoaded',sync); else sync();
})();

;
/* ==== extracted inline script #19 orig-pos 754593 attrs:id="upl-content-campaigns-pages-js-2026-12-16" ==== */

(function(){
function esc(v){return (typeof _ordEsc==='function')?_ordEsc(v):String(v==null?'':v).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;');}
function safeUrl(v){return (typeof _ordSafeUrl==='function')?_ordSafeUrl(v):'';}
function makeFooter(){
 var src=document.getElementById('siteFooter'); if(!src) return '';
 var f=src.cloneNode(true); f.removeAttribute('id'); f.classList.add('upl-view-footer');
 f.querySelectorAll('[id]').forEach(function(n){n.removeAttribute('id');});
 return f.outerHTML;
}
function shellHTML(o){
 return '<div class="upl-page-sheet" id="'+o.sheetId+'">'
 + '<div class="upl-page-head"><div><div class="upl-page-title">'+o.icon+' '+o.title+'</div><div class="upl-page-sub">'+o.sub+'</div></div>'
 + '<button class="upl-page-close" onclick="'+o.closeFn+'()" aria-label="Close '+o.title+'">✕</button></div>'
 + '<div class="upl-page-menubar"><button type="button" class="upl-page-menu-btn" aria-label="Open menu" aria-expanded="false" onclick="uplTogglePageMenu(this)">☰</button>'
 + '<div class="upl-page-menu-title"><strong>Menu</strong><span>'+o.icon+' '+o.title+' · All options</span></div>'
 + '<button type="button" class="upl-page-menu-close" onclick="'+o.closeFn+'()" aria-label="Close '+o.title+'">✕</button></div>'
 + '<aside class="upl-page-side" id="'+o.sideId+'" aria-label="'+o.title+' options"></aside>'
 + '<div class="upl-page-search"><input id="'+o.searchId+'" type="text" placeholder="'+o.searchPh+'" oninput="'+o.searchFn+'"></div>'
 + '<div class="upl-page-main" id="'+o.mainId+'">'+(o.mainHTML||'')+'</div>'
 + makeFooter()
 + '</div>';
}
window.uplTogglePageMenu=function(btn){
 var sheet=btn.closest('.upl-page-sheet'); if(!sheet) return;
 var open=!sheet.classList.contains('menu-open');
 sheet.classList.toggle('menu-open',open);
 btn.setAttribute('aria-expanded',open?'true':'false');
};
function closeSheetMenu(modal){var sh=modal&&modal.querySelector('.upl-page-sheet'); if(sh) sh.classList.remove('menu-open');}
function sideHTML(title,newBtn,opts,active,counts,clickFn,closeFn){
 return '<div class="upl-page-side-title">'+title+'</div>'
 + (newBtn?'<button type="button" class="upl-page-side-new" onclick="'+newBtn[1]+'">'+newBtn[0]+'</button>':'')
 + opts.map(function(t){
     var act=active===t[0];
     return '<button type="button" class="upl-page-side-item'+(act?' active':'')+'" aria-pressed="'+act+'" onclick="'+clickFn+'(\''+t[0]+'\')"><span class="upl-page-side-ic">'+t[1]+'</span><span class="upl-page-side-lbl">'+t[2]+'</span>'+(counts?'<span class="upl-page-side-cnt">'+(counts[t[0]]||0).toLocaleString('en-US')+'</span>':'')+'</button>';
   }).join('')
 + '<div class="upl-page-side-divider"></div>'
 + '<button type="button" class="upl-page-side-back" onclick="'+closeFn+'()">&#8592; Back to Menu</button>';
}

/* ═════════ ORDER CONTENT PAGE ═════════ */
var _contentFilter='all';
var _contentView='list'; // list | new
function getContentOrders(){
 try{ var a=JSON.parse(localStorage.getItem('uplyncio_content_orders')||'[]'); return Array.isArray(a)?a:[]; }catch(e){ return []; }
}
function saveContentOrders(a){ try{ localStorage.setItem('uplyncio_content_orders',JSON.stringify(a)); }catch(e){} }
function contentStatus(o){
 var st=String((o&&o.status)||'Pending Review').trim().toLowerCase().replace(/[_-]+/g,' ');
 if(st==='pending'||st==='pending review'||st==='review') return 'Pending Review';
 if(st==='in progress'||st==='writing'||st==='accepted') return 'In Progress';
 if(st==='improvement'||st==='revision'||st==='revision requested') return 'Improvement';
 if(st==='delivered'||st==='approval') return 'Delivered';
 if(st==='completed'||st==='complete'||st==='done') return 'Completed';
 if(st==='rejected'||st==='declined') return 'Rejected';
 if(st==='cancelled'||st==='canceled') return 'Cancelled';
 return (o&&o.status)||'Pending Review';
}
function ensureContentPage(){
 var modal=document.getElementById('contentPageModal');
 if(modal) return modal;
 modal=document.createElement('div');
 modal.id='contentPageModal'; modal.className='upl-page-modal';
 modal.innerHTML=shellHTML({sheetId:'contentSheet',sideId:'contentSide',searchId:'contentSearch',mainId:'contentMain',
  icon:'✍️',title:'Order Content',sub:'Professional content by the Uplyncio team — track every content order',
  closeFn:'closeContentPage',searchPh:'🔍 Search by Order ID (UPL-2026-…) or topic',searchFn:'renderContentOrders()',
  mainHTML:'<div id="contentList"></div><div id="contentNewWrap" style="display:none">'
   +'<div class="upl-content-note">✍️ <strong>Content only:</strong> our professional writers write the content from your brief. It is <strong>not placed on any site</strong> — if you want writing <em>and</em> placement, browse the site listings instead. 🔒 Handled exclusively by the <strong>Uplyncio team</strong>, no third-party publishers.</div>'
   +'<div id="contentFormHost"></div></div>'});
 document.body.appendChild(modal);
 return modal;
}
function mountContentForm(){
 var host=document.getElementById('contentFormHost');
 var formModal=document.getElementById('cpFormModal');
 if(!host||!formModal) return;
 var inner=formModal.firstElementChild;
 if(inner) inner.querySelectorAll(':scope > .upl-view-footer').forEach(function(f){f.remove();});
 if(inner&&inner.parentNode!==host) host.appendChild(inner);
 formModal.style.display='none';
}
function renderContentSide(orders){
 var side=document.getElementById('contentSide'); if(!side) return;
 var counts={all:orders.length,'Pending Review':0,'In Progress':0,Improvement:0,Delivered:0,Completed:0,Rejected:0};
 orders.forEach(function(o){ var st=contentStatus(o); if(st==='Cancelled') counts.Rejected++; else if(counts[st]!=null) counts[st]++; });
 var opts=[['all','✍️','All Content Orders'],['Pending Review','🕐','Pending Review'],['In Progress','⚙️','In Progress'],['Improvement','📝','Improvement'],['Delivered','🚀','Delivered'],['Completed','✅','Completed'],['Rejected','❌','Rejected / Cancelled']];
 side.innerHTML=sideHTML('Content Orders',['+ New Content Order','showContentNew()'],opts,_contentView==='new'?'__new':_contentFilter,counts,'filterContentOrders','closeContentPage');
}
window.filterContentOrders=function(f){
 _contentFilter=f; _contentView='list';
 var modal=document.getElementById('contentPageModal'); closeSheetMenu(modal);
 renderContentOrders();
};
window.showContentNew=function(){
 _contentView='new';
 var modal=ensureContentPage(); closeSheetMenu(modal);
 mountContentForm();
 var list=document.getElementById('contentList'), wrap=document.getElementById('contentNewWrap'), search=document.getElementById('contentSearch');
 if(list) list.style.display='none';
 if(wrap) wrap.style.display='block';
 if(search) search.parentNode.style.display='none';
 renderContentSide(getContentOrders());
 if(typeof updateCPPrice==='function') updateCPPrice();
 var main=document.getElementById('contentMain'); if(main) main.scrollTop=0;
};
function contentTracker(st){
 var steps=['Submitted','Review','Writing','Delivered','Completed'];
 var map={'Pending Review':1,'In Progress':2,'Improvement':2,'Delivered':3,'Completed':4};
 var cur=map[st]; if(cur==null) return '';
 var w=Math.min(100,(cur/(steps.length-1))*100);
 var h='<div class="order-tracker"><div class="track-bar" style="width:calc('+w+'% - 24px)"></div>';
 steps.forEach(function(s,i){
  var cls=i<cur?'done':i===cur?'active':'';
  h+='<div class="track-step"><div class="track-dot '+cls+'">'+(i<cur?'✓':(i+1))+'</div><div class="track-label '+cls+'">'+s+'</div></div>';
 });
 return h+'</div>';
}
function contentDetails(o,st,oid,sc){
 function item(lbl,val,wide){return '<div class="ord-ditem'+(wide?' wide':'')+'"><div class="ord-dlbl">'+lbl+'</div><div class="ord-dval">'+val+'</div></div>';}
 var dateTxt=(typeof _ordDate==='function')?_ordDate(o.date||o.created_at,true):'';
 var productUrl=safeUrl(o.productUrl||o.target_url||'');
 var delivered=String(o.delivered_content||o.deliveredContent||'').trim();
 var h='<div class="ord-details" onclick="event.stopPropagation()"><div class="ord-dgrid">';
 h+=item('Order ID',esc(oid||'—'));
 h+=item('Order date',esc(dateTxt||'—'));
 h+=item('Category',esc(o.category||'Content'));
 h+=item('Current status','<span style="color:'+sc+'">'+esc(st)+'</span>');
 h+=item('Word count',esc(o.wordCount||'—'));
 h+=item('Language',esc(o.language||'English'));
 h+=item('Deadline',esc(o.deadline||'5 days'));
 h+=item('Estimated price','$'+esc(o.price!=null?Number(o.price).toFixed(2):'—')+' · final price confirmed after review');
 if(o.goal) h+=item('Content goal',esc(o.goal));
 if(o.audience) h+=item('Target audience',esc(o.audience));
 if(o.keywords) h+=item('Target keywords',esc(o.keywords),true);
 if(productUrl) h+=item('Promoted product URL','<a href="'+esc(productUrl)+'" target="_blank" rel="noopener">🔗 '+esc(productUrl)+'</a>',true);
 if(o.anchor) h+=item('Anchor text',esc(o.anchor),true);
 if(st==='Rejected'||st==='Cancelled') h+=item(st==='Rejected'?'Rejection reason':'Cancellation reason','<span style="color:#dc2626;font-weight:700">'+esc(String(o.rejection_reason||o.rejectReason||'').trim()||(st==='Cancelled'?'Cancelled before writing started.':'Our team could not take this brief — please contact us for details.'))+'</span>',true);
 h+='</div>';
 if(o.brief) h+='<div class="ord-article"><div class="ord-dlbl">📋 Your brief</div><div class="ord-article-box">'+esc(o.brief)+'</div></div>';
 if(o.sample) h+='<div class="ord-article"><div class="ord-dlbl">🎨 Sample / style reference</div><div class="ord-article-box">'+esc(o.sample)+'</div></div>';
 if(delivered){
  h+='<div class="ord-article"><div class="ord-dlbl">✅ Delivered content</div><div class="ord-article-box">'+esc(delivered)+'</div>'
   +'<button type="button" class="ord-copy" onclick="copyOrderLink(this,this.parentNode.querySelector(\'.ord-article-box\').textContent)">Copy content</button></div>';
 } else if(st==='Delivered'||st==='Completed'){
  h+='<div class="ord-article"><div class="ord-dlbl">✅ Delivered content</div><div class="ord-article-box">Your content was delivered by our team. If you cannot find it, message us and we will resend it.</div></div>';
 }
 h+='<details class="ord-timeline-wrap"><summary>View order timeline</summary><div class="order-timeline">'
  +[['📦','Order submitted',true],['🕐','Team review — writer assigned within 24 hours',['In Progress','Improvement','Delivered','Completed'].indexOf(st)>=0],['✍️','Writing in progress',['Delivered','Completed'].indexOf(st)>=0],['🚀','Content delivered',['Delivered','Completed'].indexOf(st)>=0],['🎉','Completed',st==='Completed']]
   .map(function(t){return '<div class="tl-row"><div class="tl-icon '+(t[2]?'done':'pending')+'">'+t[0]+'</div><div><div class="tl-text">'+t[1]+'</div></div></div>';}).join('')
  +'</div></details>';
 h+='</div>';
 return h;
}
window.renderContentOrders=function(){
 var modal=ensureContentPage();
 var orders=getContentOrders().slice().sort(function(a,b){return new Date(b.date||b.created_at||0)-new Date(a.date||a.created_at||0);});
 renderContentSide(orders);
 if(_contentView==='new') return;
 var list=document.getElementById('contentList'), wrap=document.getElementById('contentNewWrap'), search=document.getElementById('contentSearch');
 if(list) list.style.display='block';
 if(wrap) wrap.style.display='none';
 if(search) search.parentNode.style.display='block';
 if(!list) return;
 var q=((search||{}).value||'').toLowerCase();
 var filtered=orders.filter(function(o){
  var st=contentStatus(o);
  if(_contentFilter!=='all'){
   if(_contentFilter==='Rejected'){ if(st!=='Rejected'&&st!=='Cancelled') return false; }
   else if(st!==_contentFilter) return false;
  }
  if(q&&String((o.tracking_id||'')+' '+(o.order_id||'')+' '+(o.id||'')+' '+(o.topic||'')+' '+(o.keywords||'')+' '+(o.category||'')).toLowerCase().indexOf(q)<0) return false;
  return true;
 });
 if(!filtered.length){
  var has=orders.length>0;
  list.innerHTML='<div class="ord-empty"><div style="font-size:52px;opacity:.35">✍️</div><div style="font-size:17px;font-weight:900;color:#1e293b;margin:10px 0 6px">'+(has?'No content orders in this section':'No content orders yet')+'</div><div style="font-size:13px;line-height:1.6">'+(has?'Try another option from the side menu, or clear the search.':'Order professional content from the Uplyncio team — blog posts, articles, product descriptions and more.')+'</div><button onclick="showContentNew()" style="margin-top:18px;padding:12px 26px;background:linear-gradient(135deg,#4f7cff,#00b894);color:#fff;border:none;border-radius:13px;font-size:13.5px;font-weight:900;cursor:pointer;font-family:inherit">+ New Content Order</button></div>';
  return;
 }
 var colors={'Pending Review':'#f59e0b','In Progress':'#3b82f6','Improvement':'#8b5cf6','Delivered':'#0d9488','Completed':'#16a34a','Rejected':'#ef4444','Cancelled':'#64748b'};
 var labels={'Pending Review':'🕐 Pending Review','In Progress':'⚙️ In Progress','Improvement':'📝 Improvement','Delivered':'🚀 Delivered','Completed':'✅ Completed','Rejected':'❌ Rejected','Cancelled':'🚫 Cancelled'};
 var html='';
 filtered.forEach(function(o){
  var st=contentStatus(o), sc=colors[st]||'#94a3b8';
  var oid=o.tracking_id||o.order_id||o.id||'';
  var oidJs=String(oid).replace(/\\/g,'\\\\').replace(/'/g,"\\'");
  var title=o.topic||o.keywords||o.category||'Content order';
  var dateTxt=(o.date||o.created_at)?new Date(o.date||o.created_at).toLocaleDateString('en-US',{month:'short',day:'numeric',year:'numeric'}):'—';
  var info='';
  if(st==='Pending Review') info='🕐 Our team is reviewing your brief — a writer is assigned within 24 hours and the final price is confirmed before writing starts.';
  else if(st==='In Progress') info='⚙️ Your content is being written by the Uplyncio team. Deadline: '+esc(o.deadline||'5 days')+' from confirmation.';
  else if(st==='Improvement') info='📝 Improvement requested — our writer is revising your content.';
  else if(st==='Delivered') info='🚀 Your content is delivered — open the card to read/copy it, then approve it or request an improvement.';
  else if(st==='Completed') info='✅ Completed. Thank you — reorder anytime with the same brief in one click.';
  else if(st==='Rejected') info='❌ '+esc(String(o.rejection_reason||o.rejectReason||'').trim()||'Our team could not take this brief — please contact us for details.');
  else if(st==='Cancelled') info='🚫 This content order was cancelled before writing started.';
  var actions='';
  if(st==='Pending Review') actions+='<button onclick="cancelContentOrder(\''+oidJs+'\')" style="background:#fee2e2;color:#dc2626;border:none">Cancel Order</button>';
  if(st==='Delivered'){
   actions+='<button onclick="approveContentOrder(\''+oidJs+'\')" style="background:#16a34a;color:#fff;border:none">✅ Approve</button>';
   actions+='<button onclick="improveContentOrder(\''+oidJs+'\')" style="background:#8b5cf6;color:#fff;border:none">📝 Improvement</button>';
  }
  actions+='<button onclick="reorderContent(\''+oidJs+'\')" style="background:#eff6ff;color:#2563eb;border:1px solid #bfdbfe">🔁 Reorder</button>';
  actions+='<a href="mailto:info@uplyncio.com?subject='+encodeURIComponent('Content order '+oid)+'" style="background:#f0fdf4;color:#15803d;border:1px solid #bbf7d0">💬 Message Team</a>';
  html+='<article class="ord-card" style="--sc:'+sc+'" tabindex="0" role="button" aria-expanded="false" aria-label="Content order '+esc(oid)+' — click to view full details" onclick="toggleOrderCard(event,this)" onkeydown="ordCardKey(event,this)">'
   +'<div class="ord-top"><div style="min-width:0"><div class="ord-site">'+esc(title)+'</div>'
   +'<span class="ord-pill" style="background:'+sc+'22;color:'+sc+'">'+(labels[st]||esc(st))+'</span></div>'
   +'<div style="text-align:right"><div class="ord-price">$'+esc(o.price!=null?Number(o.price).toFixed(2):'—')+'</div><span class="ord-toggle"><span class="ord-toggle-txt">View details</span><span class="chev">⌄</span></span></div></div>'
   +'<div class="ord-meta"><span class="ord-chip ord-id">Order ID: '+esc(oid||'—')+'</span>'
   +'<span class="ord-chip">✍️ '+esc(o.category||'Content')+'</span>'
   +'<span class="ord-chip">📄 '+esc(o.wordCount||'—')+'</span>'
   +'<span class="ord-chip">🌐 '+esc(o.language||'English')+'</span>'
   +'<span class="ord-chip">⏱ '+esc(o.deadline||'5 days')+'</span>'
   +'<span class="ord-chip">🗓 '+dateTxt+'</span></div>'
   +(info?'<div class="ord-info">'+info+'</div>':'')
   +contentTracker(st)
   +contentDetails(o,st,oid,sc)
   +'<div class="ord-actions">'+actions+'</div>'
   +'</article>';
 });
 list.innerHTML=html;
};
function updateContentOrder(id,fn){
 var orders=getContentOrders();
 orders=orders.map(function(o){ if(String(o.tracking_id||o.order_id||o.id)===String(id)) fn(o); return o; });
 saveContentOrders(orders);
 renderContentOrders();
}
window.cancelContentOrder=function(id){
 if(!confirm('Cancel this content order? Writing has not started yet.')) return;
 updateContentOrder(id,function(o){o.status='Cancelled';});
 showToast('Content order cancelled.');
};
window.approveContentOrder=function(id){
 if(!confirm('Approve this content and mark the order completed?')) return;
 updateContentOrder(id,function(o){o.status='Completed';});
 showToast('✅ Content approved. Order completed!');
};
window.improveContentOrder=function(id){
 var note=prompt('What improvement do you want? Write a message for our writer:');
 if(!note) return;
 updateContentOrder(id,function(o){o.status='Improvement';o.improvement_note=note;});
 showToast('📝 Improvement sent to our team.');
};
window.reorderContent=function(id){
 var o=getContentOrders().find(function(x){return String(x.tracking_id||x.order_id||x.id)===String(id);});
 showContentNew();
 if(!o) return;
 function set(id2,v){var el=document.getElementById(id2); if(el&&v!=null) el.value=v;}
 set('cpTopic',o.topic); set('cpKeywords',o.keywords); set('cpInstructions',o.brief);
 set('cpGoal',o.goal); set('cpAudience',o.audience); set('cpWordCount',o.wordCount);
 set('cpLang',o.language); set('cpSample',o.sample); set('cpProductUrl',o.productUrl); set('cpAnchor',o.anchor);
 if(o.category&&typeof selectCPType==='function'){
  document.querySelectorAll('#cpTypeGrid .cp-type-btn').forEach(function(b){
   if(b.textContent.indexOf(String(o.category).split(' ')[0])>=0) selectCPType(b,o.category);
  });
 }
 if(o.deadline&&typeof selectCPDeadline==='function'){
  document.querySelectorAll('#cpDeadlineGrid .cp-type-btn').forEach(function(b){
   if(b.textContent.toLowerCase().indexOf(String(o.deadline).split(' ')[0])>=0) selectCPDeadline(b,o.deadline);
  });
 }
 if(typeof updateCPPrice==='function') updateCPPrice();
 showToast('Brief loaded — check it and submit your new order.');
};
window.openContentPurchase=function(){
 if(!requireBuyerLogin()) return;
 if(typeof closeBuyerMobileMenu==='function') closeBuyerMobileMenu();
 var tk=document.getElementById('verifiedTicker'); if(tk) tk.style.display='none';
 if(typeof saveBuyerState==='function') saveBuyerState('content');
 var modal=ensureContentPage();
 closeSheetMenu(modal);
 _contentView='list'; _contentFilter='all';
 modal.style.display='block';
 document.body.classList.add('upl-page-open');
 document.body.style.overflow='hidden';
 renderContentOrders();
};
window.closeContentPage=function(){
 var modal=document.getElementById('contentPageModal');
 if(modal) modal.style.display='none';
 document.body.classList.remove('upl-page-open');
 var tk=document.getElementById('verifiedTicker'); if(tk) tk.style.display='block';
 if(typeof saveBuyerState==='function') saveBuyerState('browse');
 document.body.style.overflow='';
};
window.openContentForm=function(){
 var w=document.getElementById('cpWarningModal'); if(w) w.style.display='none';
 openContentPurchase(); showContentNew();
};
var _origCloseCPForm=window.closeCPForm;
window.closeCPForm=function(){
 var modal=document.getElementById('contentPageModal');
 if(modal&&modal.style.display!=='none'){ _contentView='list'; renderContentOrders(); return; }
 if(_origCloseCPForm) _origCloseCPForm();
};
var _origSubmitCPOrder=window.submitCPOrder;
window.submitCPOrder=function(){
 var before=getContentOrders().length;
 if(_origSubmitCPOrder) _origSubmitCPOrder();
 var after=getContentOrders();
 if(after.length>before){
  _contentView='list'; _contentFilter='all';
  var modal=ensureContentPage();
  if(modal.style.display==='none'){ modal.style.display='block'; document.body.classList.add('upl-page-open'); document.body.style.overflow='hidden'; }
  renderContentOrders();
  var main=document.getElementById('contentMain'); if(main) main.scrollTop=0;
 }
};

/* ═════════ CAMPAIGNS PAGE ═════════ */
window._campStatusFilter='all';
var _campView='campaigns'; // campaigns | bulk | history
function ensureCampaignsPage(){
 var modal=document.getElementById('campaignsModal');
 if(modal&&modal.querySelector('.upl-page-sheet')) return modal;
 if(modal) modal.remove();
 modal=document.createElement('div');
 modal.id='campaignsModal'; modal.className='upl-page-modal';
 modal.innerHTML=shellHTML({sheetId:'campSheet',sideId:'campSide',searchId:'campSearch',mainId:'campMain',
  icon:'📊',title:'Campaigns',sub:'Set your link building goal once — track every campaign and order',
  closeFn:'closeCampaigns',searchPh:'🔍 Search campaign by name or niche',searchFn:'uplCampSearch()',
  mainHTML:'<div id="campModalBody"></div><div id="campBulkBody" style="display:none"></div><div id="campHistoryBody" style="display:none"></div>'});
 document.body.appendChild(modal);
 return modal;
}
window.uplRenderCampSide=function(campaigns){
 var side=document.getElementById('campSide'); if(!side) return;
 campaigns=campaigns||((typeof getCampaigns==='function')?getCampaigns():[]);
 var counts={all:campaigns.length,Active:0,Paused:0,Completed:0};
 campaigns.forEach(function(c){ var st=String(c.status||'Active'); if(counts[st]!=null) counts[st]++; });
 var bulkCount=0;
 try{ bulkCount=(JSON.parse(localStorage.getItem('uplyncio_bulk_orders_'+(localStorage.getItem('uplyncio_currentUid')||''))||'[]')||[]).length; }catch(e){}
 counts.bulk=bulkCount;
 try{ counts.history=(JSON.parse(localStorage.getItem('uplyncio_buyer_orders')||'[]')||[]).length; }catch(e){ counts.history=0; }
 var active=_campView==='bulk'?'bulk':_campView==='history'?'history':window._campStatusFilter;
 var opts=[['all','📊','All Campaigns'],['Active','▶️','Active'],['Paused','⏸','Paused'],['Completed','✅','Completed'],['bulk','📦','Bulk Orders'],['history','🧾','Order History']];
 side.innerHTML=sideHTML('Campaigns',['+ New Campaign','uplCampNew()'],opts,active,counts,'uplCampSideGo','closeCampaigns');
};
window.uplCampSideGo=function(where){
 var modal=document.getElementById('campaignsModal'); closeSheetMenu(modal);
 if(where==='bulk'){ switchCampTab('bulk'); return; }
 if(where==='history'){ switchCampTab('history'); return; }
 window._campStatusFilter=where;
 switchCampTab('campaigns');
 renderCampaignsList();
};
window.uplCampNew=function(){
 var modal=document.getElementById('campaignsModal'); closeSheetMenu(modal);
 switchCampTab('campaigns');
 openNewCampaignForm();
 var main=document.getElementById('campMain'); if(main) main.scrollTop=0;
};
window.uplCampSearch=function(){
 if(_campView!=='campaigns') switchCampTab('campaigns');
 renderCampaignsList();
};
var _origSwitchCampTab=window.switchCampTab;
window.switchCampTab=function(tab){
 _campView=tab;
 ['campaigns','bulk','history'].forEach(function(t){
  var body=document.getElementById(t==='campaigns'?'campModalBody':t==='bulk'?'campBulkBody':'campHistoryBody');
  if(body) body.style.display=t===tab?'block':'none';
 });
 var search=document.getElementById('campSearch');
 if(search) search.parentNode.style.display=tab==='campaigns'?'block':'none';
 if(typeof uplRenderCampSide==='function') uplRenderCampSide();
};
var _origOpenCampaigns=window.openCampaigns;
window.openCampaigns=function(){
 if(!requireBuyerLogin()) return;
 if(typeof closeBuyerMobileMenu==='function') closeBuyerMobileMenu();
 if(typeof saveBuyerState==='function') saveBuyerState('campaigns');
 var modal=ensureCampaignsPage();
 closeSheetMenu(modal);
 window._campStatusFilter='all';
 var search=document.getElementById('campSearch'); if(search) search.value='';
 if(_origOpenCampaigns) _origOpenCampaigns();
 modal.style.display='block';
 document.body.classList.add('upl-page-open');
 document.body.style.overflow='hidden';
 switchCampTab('campaigns');
 renderCampaignsList();
};
var _origCloseCampaigns=window.closeCampaigns;
window.closeCampaigns=function(){
 if(_origCloseCampaigns) _origCloseCampaigns();
 var modal=document.getElementById('campaignsModal');
 if(modal) modal.style.display='none';
 document.body.classList.remove('upl-page-open');
 if(typeof saveBuyerState==='function') saveBuyerState('browse');
 document.body.style.overflow='';
};
/* Sidebar click par khula page band ho (desktop), jaisa My Orders par hota hai */
document.addEventListener('click',function(e){
 if(window.innerWidth<=768) return;
 /* Sirf All Sites / category click par khulay views band hon.
    My Orders/Saved/Content/Campaigns click par pehle marketplace
    dikha kar phir section kholna band hai — direct relevant page. */
 if(e.target.closest&&e.target.closest('.sidebar .sb-cat-item,.sidebar #sb-all')){
  ['contentPageModal','campaignsModal','ordersModal','balanceModal','settingsPage','addFundsModal'].forEach(function(id){
   var el=document.getElementById(id); if(el) el.style.display='none';
  });
  document.body.classList.remove('upl-page-open','upl-orders-open');
  document.body.style.overflow='';
  try{history.replaceState(null,'',location.pathname+location.search);}catch(err){}
  if(typeof saveBuyerState==='function') saveBuyerState('browse');
 }
},true);
ensureContentPage();
ensureCampaignsPage();
/* Navigation seedha relevant page par — home/marketplace par nahi girna.
   buyer.html#orders / #content / #campaigns / #balance / #settings /
   #add-funds direct wahi page kholta hai (cart/saved se bhi). */
function uplSetHash(h){ try{ history.replaceState(null,'',h?('#'+h):location.pathname+location.search); }catch(e){} }
var _origOpenOrders=window.openOrdersPage, _origCloseOrders=window.closeOrdersPage;
if(_origOpenOrders) window.openOrdersPage=function(){ closeContentPage(); closeCampaigns(); _origOpenOrders(); uplSetHash('orders'); };
if(_origCloseOrders) window.closeOrdersPage=function(){ _origCloseOrders(); if(location.hash==='#orders') uplSetHash(''); };
var _ocp=window.openContentPurchase;
window.openContentPurchase=function(){ closeCampaigns(); if(_origCloseOrders) _origCloseOrders(); _ocp(); uplSetHash('content'); };
var _occ=window.closeContentPage;
window.closeContentPage=function(){ _occ(); if(location.hash==='#content') uplSetHash(''); };
var _ocamp=window.openCampaigns;
window.openCampaigns=function(){ _occ(); if(_origCloseOrders) _origCloseOrders(); _ocamp(); uplSetHash('campaigns'); };
var _ocampClose=window.closeCampaigns;
window.closeCampaigns=function(){ _ocampClose(); if(location.hash==='#campaigns') uplSetHash(''); };
function uplOpenFromHash(){
 var h=(location.hash||'').replace('#','').toLowerCase();
 if(h==='orders') openOrdersPage();
 else if(h==='content') openContentPurchase();
 else if(h==='campaigns') openCampaigns();
 else if(h==='balance'&&typeof openBalancePage==='function') openBalancePage();
 else if(h.indexOf('settings')===0&&typeof showBuyerSettings==='function'){var _t=h.split('-')[1];if(_t)window.__uplRestore={view:'settings',tab:_t};showBuyerSettings();}
 else if(h==='add-funds'||h==='addfunds'){ if(typeof openAddFunds==='function') openAddFunds(); setTimeout(function(){uplSetHash('');},0); }
 else if(h==='saved') window.location.href='cart.html#saved';
}
window.addEventListener('hashchange',uplOpenFromHash);
if(location.hash){ try{ sessionStorage.removeItem('buyer_page_state'); }catch(e){} }
if(location.hash) uplOpenFromHash();
})();

;
/* ==== extracted inline script #20 orig-pos 782839 attrs:id="upl-direct-nav-2026-12-16" ==== */

(function(){
function reveal(){var de=document.documentElement;de.classList.remove('upl-direct-view','upl-restore','upl-restore-settings','upl-restore-orders','upl-restore-content','upl-restore-campaigns','upl-restore-balance');de.removeAttribute('data-upl-sett-tab');}
function overlay(label){ /* Bilal 18 Dec: full-screen Loading overlay nahi ana chahiye */ }
window.uplGoSaved=function(){
 if(typeof requireBuyerLogin==='function'&&!requireBuyerLogin()) return;
 /* Current page/section screen par rehta hai jab tak Saved load na ho —
    pehle home/marketplace par nahi girta. */
 overlay('Loading Saved Sites\u2026');
 window.location.href='cart.html#saved';
};
function hideViews(ids){ids.forEach(function(id){var el=document.getElementById(id);if(el)el.style.display='none';});}
/* Balance/Settings/Add Funds bhi baqi views band karke seedha khulein */
[['openBalancePage','balanceModal','balance'],['showBuyerSettings','settingsPage','settings'],['openAddFunds','addFundsModal',null]].forEach(function(cfg){
 var orig=window[cfg[0]]; if(typeof orig!=='function') return;
 window[cfg[0]]=function(){
  hideViews(['ordersModal','contentPageModal','campaignsModal','balanceModal','settingsPage','addFundsModal','cpWarningModal','cpFormModal'].filter(function(id){return id!==cfg[1];}));
  document.body.classList.remove('upl-page-open','upl-orders-open');
  orig();
  try{if(cfg[2])history.replaceState(null,'','#'+cfg[2]);else{var _hh=(location.hash||'').toLowerCase();if(_hh==='#add-funds'||_hh==='#addfunds')setTimeout(function(){var _h2=(location.hash||'').toLowerCase();if(_h2==='#add-funds'||_h2==='#addfunds')history.replaceState(null,'',location.pathname+location.search);},0);}}catch(e){}
  reveal();
 };
});
/* Orders/Content/Campaigns khulte hi direct-view guard hatao (modal paint ke saath) */
['openOrdersPage','openContentPurchase','openCampaigns'].forEach(function(name){
 var orig=window[name]; if(typeof orig!=='function') return;
 window[name]=function(){
  hideViews(['balanceModal','settingsPage','addFundsModal']);
  orig();
  reveal();
 };
});
/* Back button: hash khatam ho to views band, marketplace; hash aye to wahi page */
window.addEventListener('hashchange',function(){
 var h=(location.hash||'').replace('#','').toLowerCase();
 if(!h){
  hideViews(['ordersModal','contentPageModal','campaignsModal','balanceModal','settingsPage','addFundsModal']);
  document.body.classList.remove('upl-page-open','upl-orders-open');
  document.body.style.overflow='';
  reveal();
 }
});
/* Back to Menu / footer Menu: purani state clear, marketplace hi khule */
document.querySelectorAll('.upl-sidebar-back-menu,.upl-footer-menu').forEach(function(a){
 a.addEventListener('click',function(){try{sessionStorage.removeItem('buyer_page_state');}catch(e){}});
});
/* Restore wala rasta (bina hash) khul jaye to guard hatao; na khule to safety.
   Hash se settings/orders pehle hi khul chuka ho to menu ke liye 1200ms
   wait nahi — foran reveal karo, sidebar pehle frame se nazar aye. */
(function(){var open=['settingsPage','ordersModal','contentPageModal','campaignsModal','balanceModal','addFundsModal'].some(function(id){var el=document.getElementById(id);return el&&el.style.display&&el.style.display!=='none';});if(open)reveal();else setTimeout(reveal,1200);})();
})();

;
/* ==== extracted inline script #21 orig-pos 812801 attrs:id="upl-order-modal-mobile-lock-js-2026-12-17" ==== */

(function(){
  var startY=null;
  function overlay(){return document.getElementById('orderModal');}
  function isMobileOpen(){
    var m=overlay();
    return !!(m&&m.classList.contains('open')&&window.matchMedia('(max-width:768px)').matches);
  }
  function canScroll(el,dy){
    if(!el||el.scrollHeight<=el.clientHeight+1)return false;
    if(dy>0)return el.scrollTop>0;
    if(dy<0)return el.scrollTop+el.clientHeight<el.scrollHeight-1;
    return false;
  }
  document.addEventListener('touchstart',function(e){
    if(!isMobileOpen()||e.touches.length!==1){startY=null;return;}
    var m=overlay();
    if(!m.contains(e.target)){startY=null;return;}
    startY=e.touches[0].clientY;
  },{passive:true,capture:true});
  document.addEventListener('touchmove',function(e){
    if(!isMobileOpen()||startY===null||e.touches.length!==1)return;
    var m=overlay();
    if(!m.contains(e.target))return;
    var dy=e.touches[0].clientY-startY;
    if(Math.abs(dy)<2)return;
    var el=e.target,allowed=false;
    while(el&&el!==m){
      if(canScroll(el,dy)){allowed=true;break;}
      el=el.parentElement;
    }
    if(!allowed&&e.cancelable)e.preventDefault();
  },{passive:false,capture:true});
  function reset(){startY=null;}
  document.addEventListener('touchend',reset,{passive:true,capture:true});
  document.addEventListener('touchcancel',reset,{passive:true,capture:true});
  var m=overlay();
  if(m&&window.MutationObserver){
    new MutationObserver(function(){
      if(m.classList.contains('open')){
        var sheet=m.querySelector('.modal');
        if(sheet)sheet.scrollTop=0;
      }
    }).observe(m,{attributes:true,attributeFilter:['class']});
  }
})();

;
/* ==== extracted inline script #22 orig-pos 816283 attrs:id="upl-popup-back-js-2026-12-17" ==== */

(function(){
  var CFG={
    orderModal:{close:'closeModal',header:'.m-head',dark:true},
    paymentModal:{existing:true,close:'closePaymentModal'},
    addFundsModal:{close:'closeAddFunds',header:'.af-head'},
    loginModal:{close:'closeLogin',absolute:true,dark:true},
    signupModal:{close:'closeSignup',absolute:true},
    verifyModal:{close:'closeVerifyModal',absolute:true,dark:true},
    forgotModal:{close:'closeForgotModal',absolute:true},
    cartPopup:{close:'closeCartPopup',header:':scope > div:first-child',dark:true,compact:true},
    balanceModal:{close:'closeBalancePage',header:':scope > div > div:first-child'},
    cpWarningModal:{absolute:true},
    cpFormModal:{close:'closeCPForm',header:':scope > div > div:first-child',dark:true},
    twoFaModal:{close:'close2FAModal',header:':scope > div > div:first-child',dark:true},
    buyerSwitchModal:{header:':scope > div > div:first-child',dark:true,compact:true},
    ordersModal:{close:'closeOrdersPage',header:'.ord-head',dark:true},
    campaignsModal:{close:'closeCampaigns',header:':scope > div > div:first-child',dark:true},
    oauthModal:{close:'closeOAuthModal',absolute:true},
    roleModal:{close:'closeRoleModal',absolute:true},
    signupStep2Modal:{close:'closeSignupStep2',absolute:true},
    usdtPayModal:{remove:true,header:':scope > div > div:first-child',prev:'addFundsModal'},
    payComingSoonModal:{close:'closePayComingSoon',remove:true,header:':scope > div > div:first-child',dark:true,prev:'paymentModal'},
    uplLinkPopup:{close:'closeArticleLinkPopup',header:'.upl-link-pop-head',prev:'orderModal'}
  };
  var prevMap={}, wasVisible={}, visibleOrder=[], lastClosed=null;
  function el(id){return document.getElementById(id);}
  function isVisible(id){
    var e=el(id); if(!e) return false;
    if(id==='orderModal') return e.classList.contains('open');
    var cs=window.getComputedStyle(e);
    return cs.display!=='none'&&cs.visibility!=='hidden';
  }
  function reopen(id){
    var e=el(id); if(!e) return false;
    if(id==='orderModal'){e.classList.add('open');}
    else{e.style.display='flex';}
    document.body.style.overflow='hidden';
    wasVisible[id]=true;
    if(visibleOrder.indexOf(id)<0) visibleOrder.push(id);
    scan();
    return true;
  }
  function closeCurrent(id){
    var e=el(id), cfg=CFG[id]||{};
    if(!e) return;
    if(cfg.remove){e.remove();}
    else if(id==='orderModal'){e.classList.remove('open');}
    else if(cfg.close&&typeof window[cfg.close]==='function'&&id!=='addFundsModal'&&id!=='balanceModal'){
      try{window[cfg.close]();}catch(err){e.style.display='none';}
    }else{e.style.display='none';}
    wasVisible[id]=false;
    visibleOrder=visibleOrder.filter(function(x){return x!==id;});
    lastClosed={id:id,time:Date.now()};
  }
  window.uplPopupBack=function(id){
    if(id==='payComingSoonModal'&&window._payComingSoonFromVerify){window._payComingSoonFromVerify=false;closeCurrent(id);if(typeof showBuyerVerifyPopup==='function')showBuyerVerifyPopup();return;}
    var cfg=CFG[id]||{};
    var prev=prevMap[id]||cfg.prev||null;
    closeCurrent(id);
    if(prev&&prev!==id&&reopen(prev)) return;
    if(!visibleOrder.length) document.body.style.overflow='';
  };
  function inject(id){
    var e=el(id), cfg=CFG[id]; if(!e||!cfg||cfg.existing) return;
    if(e.querySelector('.upl-popup-back-btn')) return;
    var existingBack=e.querySelector('.upl-back-btn');
    if(existingBack){existingBack.classList.add('upl-popup-back-btn');existingBack.setAttribute('aria-label','Back to previous step');existingBack.onclick=function(ev){ev.preventDefault();ev.stopPropagation();window.uplPopupBack(id);};return;}
    var btn=document.createElement('button');
    btn.type='button';
    btn.className='upl-popup-back-btn upl-back-btn'+(cfg.dark?' upl-popup-back-dark':'')+(cfg.compact?' upl-popup-back-compact':'');
    btn.innerHTML=cfg.compact?'&#8592;':'&#8592; Back';
    btn.setAttribute('aria-label','Back to previous step');
    btn.title='Back to previous step';
    btn.addEventListener('click',function(ev){ev.preventDefault();ev.stopPropagation();window.uplPopupBack(id);});
    var head=null;
    if(cfg.header){try{head=e.querySelector(cfg.header);}catch(err){head=null;}}
    if(head&&!cfg.absolute){
      head.classList.add('upl-popup-head-with-back');
      head.insertBefore(btn,head.firstChild);
    }else{
      var card=e.firstElementChild||e;
      if(window.getComputedStyle(card).position==='static') card.style.position='relative';
      btn.classList.add('upl-popup-back-abs');
      card.insertBefore(btn,card.firstChild);
    }
  }
  function scan(){Object.keys(CFG).forEach(inject);}
  function tick(){
    Object.keys(CFG).forEach(function(id){
      var now=isVisible(id), was=!!wasVisible[id];
      if(now&&!was){
        var others=visibleOrder.filter(function(x){return x!==id&&isVisible(x);});
        if(CFG[id].prev) prevMap[id]=CFG[id].prev;
        else if(lastClosed&&lastClosed.id!==id&&(Date.now()-lastClosed.time)<900) prevMap[id]=lastClosed.id;
        else if(others.length) prevMap[id]=others[others.length-1];
        else prevMap[id]=null;
        if(visibleOrder.indexOf(id)<0) visibleOrder.push(id);
      }else if(!now&&was){
        visibleOrder=visibleOrder.filter(function(x){return x!==id;});
        lastClosed={id:id,time:Date.now()};
      }
      wasVisible[id]=now;
    });
    scan();
  }
  if(document.readyState==='loading') document.addEventListener('DOMContentLoaded',function(){scan();tick();});
  else{scan();tick();}
  setInterval(tick,1000);
  if(window.MutationObserver){
    new MutationObserver(function(){scan();}).observe(document.documentElement,{childList:true,subtree:true});
  }
})();

;
/* ==== extracted inline script #23 orig-pos 822046 attrs:id="upl-proceed-chatbot-guard-2026-12-17" ==== */

(function(){
  // chatbot.js launcher ko inline display:flex !important deta hai, is liye
  // sirf CSS se hide nahi hota aur Need Help Proceed button ke oper aa kar
  // click rok deta hai. Jab tak order/invoice popup khula hai, launcher ko
  // inline style se hi hide rakho; popup band hote hi wapas show karo.
  var hidden=false;
  function popupOpen(){
    var om=document.getElementById('orderModal');
    if(om&&om.classList.contains('open'))return true;
    var pm=document.getElementById('paymentModal');
    if(pm&&window.getComputedStyle(pm).display!=='none')return true;
    return false;
  }
  function tick(){
    var l=document.getElementById('ace-launcher');
    if(!l)return;
    if(popupOpen()){
      if(l.style.getPropertyValue('display')!=='none'||l.style.getPropertyPriority('display')!=='important'){
        l.style.setProperty('display','none','important');
      }
      l.style.setProperty('pointer-events','none','important');
      hidden=true;
    }else if(hidden){
      l.style.setProperty('display','flex','important');
      l.style.setProperty('pointer-events','auto','important');
      hidden=false;
    }
  }
  setInterval(tick,1000);
  if(window.MutationObserver){
    new MutationObserver(tick).observe(document.documentElement,{childList:true,subtree:true,attributes:true,attributeFilter:['class','style']});
  }
  tick();
})();

;
/* ==== extracted inline script #24 orig-pos 829376 attrs:id="upl-buyer-settings-next-level-js-2026-12-17" ==== */

(function(){
'use strict';
function $(id){return document.getElementById(id)}
function esc(s){return String(s==null?'':s).replace(/[&<>"']/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]})}
function json(k,d){try{var v=JSON.parse(localStorage.getItem(k)||'null');return v==null?d:v}catch(e){return d}}
function orders(){var a=json('uplyncio_buyer_orders',[]);return Array.isArray(a)?a:[]}
function money(n){return '$'+(Number(n)||0).toLocaleString(undefined,{minimumFractionDigits:2,maximumFractionDigits:2})}
function initials(name,email){var s=(name||email||'Buyer').trim().split(/\s+/);return ((s[0]||'B')[0]+(s.length>1?s[s.length-1][0]:'')).toUpperCase()}
function completion(){
 var ids=['settName','settEmail','settPhone','settCountry'];
 var done=ids.filter(function(id){var e=$(id);return e&&String(e.value||'').trim()}).length;
 var saved=json('uplyncio_settings',{}); if(saved.billName&&saved.billEmail&&saved.billCountry)done++;
 if(json('uplyncio_notif',{}).email||json('uplyncio_notif',{}).whatsapp)done++;
 return Math.round(done/6*100);
}
function refreshHero(){
 var user=json('uplyncio_user',{}),saved=json('uplyncio_settings',{});
 var name=($('settName')&&$('settName').value)||saved.settName||user.name||'Buyer Account';
 var email=($('settEmail')&&$('settEmail').value)||saved.settEmail||user.email||'';
 var os=orders(),spend=os.reduce(function(t,o){return t+(Number(o.price||o.amount||o.total||o.buyer_price)||0)},0);
 var running=os.filter(function(o){return !/complete|reject|cancel/i.test(String(o.status||''))}).length;
 var pct=completion();
 if($('uplSettName'))$('uplSettName').textContent=name;
 if($('uplSettEmail'))$('uplSettEmail').textContent=email||'Add your account email';
 if($('uplSettBalance'))$('uplSettBalance').textContent=money(parseFloat(localStorage.getItem('uplyncio_balance')||'0'));
 if($('uplSettOrders'))$('uplSettOrders').textContent=os.length;
 if($('uplSettRunning'))$('uplSettRunning').textContent=running+' running · '+money(spend)+' ordered';
 if($('uplSettPct'))$('uplSettPct').textContent=pct+'%';
 if($('uplSettBar'))$('uplSettBar').style.width=pct+'%';
 var av=$('uplSettAvatar'),photo=localStorage.getItem('uplyncio_buyer_photo')||'';
 if(av)av.innerHTML=photo?'<img alt="Profile photo" src="'+photo+'">':esc(initials(name,email));
 var vb=$('uplSettVerified');if(vb)vb.textContent=pct===100?'✓ Profile complete':'Profile '+pct+'% complete';
 /* Login country is tracked privately for admin only; never shown to the client. */
}
function enhance(){
 var page=$('settingsPage');if(!page||$('uplSettHero')){refreshHero();return}
 var hero=document.createElement('section');hero.id='uplSettHero';hero.className='upl-sett-hero';
 hero.innerHTML='<div class="upl-sett-hero-main"><div class="upl-sett-avatar" id="uplSettAvatar">B</div><div class="upl-sett-id"><div class="upl-sett-eyebrow">Buyer Account Settings</div><div class="upl-sett-name" id="uplSettName">Buyer Account</div><div class="upl-sett-email" id="uplSettEmail"></div><div class="upl-sett-badges"><span class="upl-sett-badge" id="uplSettVerified">Profile</span><span class="upl-sett-badge">Secure buyer account</span><span class="upl-sett-badge">Invoice & order alerts</span></div></div><button type="button" class="upl-sett-photo" id="uplSettPhotoBtn">Change photo</button><input type="file" id="uplSettPhoto" accept="image/*" hidden></div>'+
 '<div class="upl-sett-grid"><div class="upl-sett-stat"><span>Available balance</span><b id="uplSettBalance">$0.00</b><span>Ready for orders</span></div><div class="upl-sett-stat"><span>Total orders</span><b id="uplSettOrders">0</b><span id="uplSettRunning">0 running</span></div><div class="upl-sett-stat"><span>Profile completion</span><b id="uplSettPct">0%</b><div class="upl-sett-progress"><i id="uplSettBar"></i></div></div><div class="upl-sett-stat"><span>Account protection</span><b id="uplSettSecurity">Standard</b><span id="uplSettSecuritySub">Enable 2FA in Activity</span></div></div>'+
 '<div class="upl-sett-actions"><button type="button" class="primary" id="uplSettAddFunds">+ Add Funds</button><button type="button" class="ghost" id="uplSettMyOrders">My Orders</button><button type="button" class="ghost" id="uplSettBalanceBtn">Balance & Invoices</button><span id="uplSettSaveState">All changes saved</span></div>';
 var bc=page.querySelector('.bc');if(bc&&bc.nextSibling)page.insertBefore(hero,bc.nextSibling);else page.insertBefore(hero,page.firstChild);
 $('uplSettPhotoBtn').onclick=function(){$('uplSettPhoto').click()};
 $('uplSettPhoto').onchange=function(){
  var f=this.files&&this.files[0];if(!f)return;
  var img=new Image(),url=URL.createObjectURL(f);
  img.onload=function(){var c=document.createElement('canvas');c.width=c.height=320;var x=c.getContext('2d'),s=Math.min(img.width,img.height);x.drawImage(img,(img.width-s)/2,(img.height-s)/2,s,s,0,0,320,320);try{localStorage.setItem('uplyncio_buyer_photo',c.toDataURL('image/jpeg',.82));if(window.toast)toast('✅ Profile photo updated!','#16a34a')}catch(e){if(window.toast)toast('❌ Photo is too large. Please choose a smaller image.','#dc2626')}URL.revokeObjectURL(url);refreshHero()};
  img.src=url;
 };
 $('uplSettAddFunds').onclick=function(){if(window.openAddFunds)openAddFunds()};
 $('uplSettMyOrders').onclick=function(){if(window.closeBuyerSettings)closeBuyerSettings();if(window.openOrdersPage)openOrdersPage();else location.hash='orders'};
 $('uplSettBalanceBtn').onclick=function(){if(window.openBalancePage)openBalancePage()};
 /* Facebook login removed platform-wide: do not offer linking it here. */
 var fb=$('fbBtn');if(fb&&fb.parentElement)fb.parentElement.style.display='none'; var gg=$('googleBtn'); if(gg&&gg.parentElement&&gg.parentElement.parentElement)gg.parentElement.parentElement.style.gridTemplateColumns='1fr';
 var pass=$('settPass');if(pass){pass.placeholder='New password (leave blank to keep current)';pass.autocomplete='new-password';var lab=pass.closest('div').parentElement.querySelector('label');if(lab)lab.textContent='Change password (optional)'}
 page.addEventListener('input',function(){var s=$('uplSettSaveState');if(s)s.textContent='● Unsaved changes';refreshHero()});
 loadPaymentMethods();
 page.addEventListener('click',function(e){if(e.target.closest('button[onclick^="save"]'))setTimeout(function(){var s=$('uplSettSaveState');if(s)s.textContent='✓ All changes saved';refreshHero()},350)});
 refreshHero();
}
function loadPaymentMethods(){
 var saved=json('uplyncio_settings',{}),user=json('uplyncio_user',{});
 if($('settPaypal')&&!$('settPaypal').value)$('settPaypal').value=saved.settPaypal||saved.paypal_email||'';
 if($('settBinance')&&!$('settBinance').value)$('settBinance').value=saved.settBinance||saved.binance_id||'';
 var tok=localStorage.getItem('uplyncio_access_token')||'',email=($('settEmail')&&$('settEmail').value)||saved.settEmail||user.email||'';
 if(!tok||!email)return;
 fetch('https://ridafwpazwqjhimecyyl.supabase.co/rest/v1/users?select=paypal_email,binance_id&email=eq.'+encodeURIComponent(email)+'&limit=1',{headers:{apikey:'sb_publishable_WU1giuRq6nM-GbGhZZGJxg_dnWSwYS3',Authorization:'Bearer '+tok}}).then(function(r){return r.ok?r.json():[]}).then(function(rows){
  var row=rows&&rows[0];if(!row)return;
  if(row.paypal_email&&$('settPaypal'))$('settPaypal').value=row.paypal_email;
  if(row.binance_id&&$('settBinance'))$('settBinance').value=row.binance_id;
 }).catch(function(){});
}
window.savePaymentMethods=async function(){
 var pp=$('settPaypal'),bn=$('settBinance');
 var paypal=pp?pp.value.trim():'',binance=bn?bn.value.trim():'';
 if(paypal&&!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(paypal)){pp.focus();pp.style.borderColor='#dc2626';if(window.toast)toast('❌ Please enter a valid PayPal email.','#dc2626');return}
 if(binance&&binance.length<4){bn.focus();bn.style.borderColor='#dc2626';if(window.toast)toast('❌ Please enter a valid Binance Pay ID or USDT address.','#dc2626');return}
 var saved=json('uplyncio_settings',{});saved.settPaypal=paypal;saved.settBinance=binance;
 localStorage.setItem('uplyncio_settings',JSON.stringify(saved));
 var tok=localStorage.getItem('uplyncio_access_token')||'',user=json('uplyncio_user',{}),email=($('settEmail')&&$('settEmail').value)||saved.settEmail||user.email||'';
 if(tok&&email){
  try{await fetch('https://ridafwpazwqjhimecyyl.supabase.co/rest/v1/users?email=eq.'+encodeURIComponent(email),{method:'PATCH',headers:{apikey:'sb_publishable_WU1giuRq6nM-GbGhZZGJxg_dnWSwYS3',Authorization:'Bearer '+tok,'Content-Type':'application/json',Prefer:'return=minimal'},body:JSON.stringify({paypal_email:paypal||null,binance_id:binance||null})})}catch(e){}
 }
 var st=$('uplSettSaveState');if(st)st.textContent='✓ All changes saved';
 if(window.toast)toast('✅ Payment methods saved!','#16a34a');
};
var oldShow=window.showBuyerSettings;
if(typeof oldShow==='function')window.showBuyerSettings=function(){var r=oldShow.apply(this,arguments);setTimeout(function(){enhance();loadNotifPrefs();updateActivityStats();refreshHero()},80);return r};
/* Billing: old duplicate function demanded a non-existent guarantee checkbox. */
window.saveBillingDetails=function(){
 var req=['billName','billEmail','billAddr','billCity','billCountry'],bad=null;
 req.forEach(function(id){var e=$(id);if(e){e.style.borderColor='';if(!String(e.value||'').trim()&&!bad)bad=e}});
 var em=$('billEmail');
 if(!bad&&em&&!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(em.value.trim()))bad=em;
 if(bad){bad.style.borderColor='#dc2626';bad.focus();if(window.toast)toast('❌ Please complete the highlighted billing field correctly.','#dc2626');return}
 var saved=json('uplyncio_settings',{}),data={};
 ['billName','billEmail','billCompany','billVat','billAddr','billCity','billState','billZip','billCountry','billPhone'].forEach(function(id){var e=$(id);data[id]=e?e.value.trim():''});
 var type=document.querySelector('input[name="billType"]:checked');data.billType=type?type.value:'personal';
 Object.assign(saved,data);localStorage.setItem('uplyncio_settings',JSON.stringify(saved));
 localStorage.setItem('uplyncio_billing',JSON.stringify(data));
 if(window.toast)toast('✅ Billing details saved! Future invoices will use these details.','#16a34a');refreshHero();
};
window.saveContactInfo=function(){
 var em=$('ctEmail'),nm=$('ctFullName');
 if(nm&&!nm.value.trim()){nm.focus();if(window.toast)toast('❌ Please enter your full name.','#dc2626');return}
 if(em&&em.value.trim()&&!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(em.value.trim())){em.focus();if(window.toast)toast('❌ Please enter a valid email address.','#dc2626');return}
 var saved=json('uplyncio_settings',{});
 saved.ctFullName=nm?nm.value.trim():'';saved.ctEmail=em?em.value.trim():'';
 saved.ctPhone=$('ctPhone')?$('ctPhone').value.trim():'';saved.ctWebsite=$('ctWebsite')?$('ctWebsite').value.trim():'';
 if(saved.ctFullName&&$('settName'))$('settName').value=saved.ctFullName;
 localStorage.setItem('uplyncio_settings',JSON.stringify(saved));
 if(window.toast)toast('✅ Contact info saved!','#16a34a');refreshHero();
};
/* Notification preferences persist per event. */
function notifToggles(){return Array.prototype.slice.call(document.querySelectorAll('#stab-notif-content div[onclick="toggleNotif(this)"]'))}
function setToggle(t,on){t.style.background=on?'#22c55e':'#94a3b8';var th=t.querySelector('div');if(th)th.style.left=on?'21px':'3px';t.dataset.on=on?'1':'0'}
function loadNotifPrefs(){var ns=json('uplyncio_notif',{}),p=ns.prefs||{};notifToggles().forEach(function(t,i){if(typeof p[i]==='boolean')setToggle(t,p[i]);else t.dataset.on=(t.style.background==='rgb(34, 197, 94)'||t.style.background==='#22c55e')?'1':'0'})}
var oldToggle=window.toggleNotif;
window.toggleNotif=function(t){if(typeof oldToggle==='function')oldToggle(t);t.dataset.on=(t.style.background==='rgb(34, 197, 94)'||t.style.background==='#22c55e')?'1':'0'};
window.saveNotifSettings=function(){
 var wa=$('notifWhatsapp')?$('notifWhatsapp').value.trim():'',em=$('notifEmail')?$('notifEmail').value.trim():'';
 if(em&&!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(em)){if(window.toast)toast('❌ Please enter a valid notification email.','#dc2626');return}
 if(!wa&&!em){if(window.toast)toast('❌ Please add WhatsApp or email for notifications.','#dc2626');return}
 var prefs={};notifToggles().forEach(function(t,i){prefs[i]=t.dataset.on==='1'});
 localStorage.setItem('uplyncio_notif',JSON.stringify({whatsapp:wa,email:em,prefs:prefs}));
 if(window.toast)toast('✅ Notification settings saved!','#16a34a');refreshHero();
};
/* Activity uses the buyer's real local orders, not the empty publisher stub. */
window.updateActivityStats=function(){
 var os=orders(),done=os.filter(function(o){return /complete|delivered|approved/i.test(String(o.status||''))}).length;
 if($('actTotalOrders'))$('actTotalOrders').textContent=os.length;
 if($('actCompleted'))$('actCompleted').textContent=done;
 if($('actCompRate'))$('actCompRate').textContent=(os.length?Math.round(done/os.length*100):0)+'%';
 var host=$('stab-activity-content');if(!host)return;
 var box=$('uplSettRecent');
 if(!box){box=document.createElement('div');box.id='uplSettRecent';box.className='upl-sett-recent';box.style.cssText='background:#fff;border:1px solid #dbe7f2;border-radius:20px;padding:24px;margin-bottom:16px;box-shadow:0 10px 28px rgba(15,35,70,.06)';host.insertBefore(box,host.children[1]||null)}
 var recent=os.slice().reverse().slice(0,5);
 box.innerHTML='<div style="font-size:13px;font-weight:900;letter-spacing:.5px;text-transform:uppercase;margin-bottom:8px">Recent Orders</div>'+(recent.length?recent.map(function(o){
  return '<div class="upl-sett-order"><div><b>'+esc(o.site||o.siteUrl||o.domain||'Guest post order')+'</b><div style="font-size:12px;color:#64748b">'+esc(o.order_id||o.id||o.tracking_id||'')+' · '+money(o.price||o.amount||o.total||o.buyer_price)+'</div></div><span class="upl-sett-pill">'+esc(String(o.status||'Pending').replace(/_/g,' '))+'</span></div>';
 }).join(''):'<div style="color:#64748b;font-size:13.5px;padding:12px 0">No orders yet. Your recent orders will appear here.</div>');
 var uid=localStorage.getItem('uplyncio_currentUid')||'',ud=json('uplyncio_data_'+uid,{});
 var _b2=$('upl2faBadge'),_on2=_b2&&/On/.test(_b2.textContent||'');
 if($('uplSettSecurity')&&(_on2||ud.twoFaEnabled))$('uplSettSecurity').textContent='2FA On';
 if($('uplSettSecuritySub')&&(_on2||ud.twoFaEnabled))$('uplSettSecuritySub').textContent='Authenticator protection active';
};
/* Password is never stored locally; update through Supabase session if present. */
var oldSave=window.saveSettings;
window.saveSettings=async function(){
 var em=$('settEmail'),nm=$('settName'),pass=$('settPass');
 if(nm&&!nm.value.trim()){nm.focus();if(window.toast)toast('❌ Please enter your full name.','#dc2626');return}
 if(em&&!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(em.value.trim())){em.focus();if(window.toast)toast('❌ Please enter a valid account email.','#dc2626');return}
 var pp=$('settPaypal');if(pp&&pp.value.trim()&&!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(pp.value.trim())){pp.focus();if(window.toast)toast('❌ Please enter a valid PayPal email.','#dc2626');return}
 if(pass&&pass.value&&pass.value.length<8){pass.focus();if(window.toast)toast('❌ New password must be at least 8 characters.','#dc2626');return}
 if(typeof oldSave==='function')oldSave();
 if(pass&&pass.value){
  var token='';
  for(var i=0;i<localStorage.length;i++){var k=localStorage.key(i);if(/auth-token$/.test(k)){var v=json(k,{});token=v.access_token||(v.currentSession&&v.currentSession.access_token)||'';if(token)break}}
  if(!token){if(window.toast)toast('❌ Password was not changed. Please sign in with Google/email again or use Forgot Password.','#dc2626');return}
  try{
   var SB=(typeof SUPABASE_URL!=='undefined')?SUPABASE_URL:'https://ridafwpazwqjhimecyyl.supabase.co';
   var KEY=(typeof SUPABASE_ANON_KEY!=='undefined')?SUPABASE_ANON_KEY:'sb_publishable_WU1giuRq6nM-GbGhZZGJxg_dnWSwYS3';
   var r=await fetch(SB+'/auth/v1/user',{method:'PUT',headers:{apikey:KEY,Authorization:'Bearer '+token,'Content-Type':'application/json'},body:JSON.stringify({password:pass.value})});
   if(!r.ok)throw new Error('failed');
   pass.value='';if(window.toast)toast('✅ Password changed successfully!','#16a34a');
  }catch(e){if(window.toast)toast('❌ Password could not be changed. Please use Forgot Password.','#dc2626')}
 }
 refreshHero();
};
document.addEventListener('DOMContentLoaded',function(){enhance();loadNotifPrefs()});
setTimeout(function(){enhance();loadNotifPrefs()},600);
})();

;
/* ==== extracted inline script #25 orig-pos 845911 attrs:id="upl-google-connected-status-2026-12-17" ==== */

(function(){
'use strict';
var ROLE='buyer';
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
  btn.outerHTML='<button id="googleBtn" type="button" disabled style="white-space:nowrap;flex:0 0 auto;background:#e2e8f0;color:#64748b;border:none;border-radius:10px;padding:9px 16px;font-size:13px;font-weight:800;font-family:inherit">Checking…</button>';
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

;
/* ==== extracted inline script #26 orig-pos 852604 attrs:id="upl-settings-return-back-2026-12-17" ==== */

(function(){
 /* Settings se Balance / My Orders / Add Funds khule to Back dabane par
    buyer home/marketplace par nahi, wapas Account Settings par jao.
    Add Funds / Balance / My Orders ka X bhi Settings se aaye hon to
    wapas Settings par hi jayega (Bilal 17 Dec); kahin aur se khule
    hon to X pehle ki tarah mukammal close karega. */
 var returnTo=null; /* {id,time} */
 var keepOriginUntil=0;
 function settingsVisible(){var s=document.getElementById('settingsPage');return !!s&&window.getComputedStyle(s).display!=='none';}
 function mark(id){returnTo={id:id,time:Date.now()};labelOrdersBack();}
 function labelOrdersBack(){
  var b=document.querySelector('#ordersModal .ord-side-back');
  if(b)b.innerHTML=(returnTo&&returnTo.id==='ordersModal')?'&#8592; Back to Settings':'&#8592; Back to Menu';
 }
 function goSettings(id){
  returnTo=null;
  if(id==='balanceModal'&&typeof window.closeBalancePage==='function')window.closeBalancePage();
  else if(id==='ordersModal'&&typeof window.closeOrdersPage==='function')window.closeOrdersPage();
  else if(id==='addFundsModal'&&typeof window.closeAddFunds==='function')window.closeAddFunds();
  else{var e=document.getElementById(id);if(e)e.style.display='none';}
  if(typeof window.showBuyerSettings==='function')window.showBuyerSettings();
  try{history.replaceState(null,'','#settings');}catch(err){}
 }
 /* Settings hero ke buttons (dynamically bante hain, is liye delegation) */
 document.addEventListener('click',function(e){
  if(!e.target||!e.target.closest)return;
  if(e.target.closest('#uplSettBalanceBtn'))mark('balanceModal');
  else if(e.target.closest('#uplSettMyOrders'))mark('ordersModal');
  else if(e.target.closest('#uplSettAddFunds'))mark('addFundsModal');
  else if(e.target.closest('#balanceModal button')&&/Add Funds/.test(e.target.closest('#balanceModal button').textContent||''))keepOriginUntil=Date.now()+1500;
  else if(e.target.closest('#ordersModal .ord-side-back')&&returnTo&&returnTo.id==='ordersModal'){
   e.preventDefault();e.stopPropagation();goSettings('ordersModal');
  }
  /* My Orders ka X (oper wala + mobile menu wala): Settings se aaye
     hon to home par nahi, wapas Settings par. */
  else if(returnTo&&returnTo.id==='ordersModal'&&e.target.closest('#ordersModal .ord-close,#ordersModal .ord-menu-close')){
   e.preventDefault();e.stopPropagation();goSettings('ordersModal');
  }
  /* Add Funds / Balance ka X: Settings se aaye hon to home par nahi,
     wapas Settings par. Balance se Add Funds gaye hon (chain) tab bhi. */
  else if(returnTo&&e.target.closest('#addFundsModal .af-close')&&(returnTo.id==='addFundsModal'||returnTo.id==='balanceModal')){
   e.preventDefault();e.stopPropagation();goSettings('addFundsModal');
  }
  else if(returnTo&&returnTo.id==='balanceModal'&&e.target.closest('#balanceModal button')&&(e.target.closest('#balanceModal button').getAttribute('onclick')||'').trim()==='closeBalancePage()'){
   e.preventDefault();e.stopPropagation();goSettings('balanceModal');
  }
 },true);
 /* Kisi aur raste se bhi Settings khuli ho aur ye khulein to origin yaad rakho;
    marketplace se khulein to purana origin saaf kar do. */
 [['openBalancePage','balanceModal'],['openOrdersPage','ordersModal'],['openAddFunds','addFundsModal']].forEach(function(cfg){
  var orig=window[cfg[0]];if(typeof orig!=='function')return;
  window[cfg[0]]=function(){
   if(settingsVisible())mark(cfg[1]);
   else if(returnTo&&returnTo.id===cfg[1]&&(Date.now()-returnTo.time)>=2000)returnTo=null;
   var r=orig.apply(this,arguments);labelOrdersBack();return r;
  };
 });
 /* X / backdrop / Browse Sites se band ho to origin bhool jao */
 [['closeBalancePage','balanceModal'],['closeOrdersPage','ordersModal'],['closeAddFunds','addFundsModal']].forEach(function(cfg){
  var orig=window[cfg[0]];if(typeof orig!=='function')return;
  window[cfg[0]]=function(){
   var r=orig.apply(this,arguments);
   if(returnTo&&returnTo.id===cfg[1]&&Date.now()>keepOriginUntil)returnTo=null;
   labelOrdersBack();return r;
  };
 });
 /* Settings dobara khule to purana origin saaf (goSettings pehle hi null karta hai) */
 var origSettings=window.showBuyerSettings;
 if(typeof origSettings==='function'){
  window.showBuyerSettings=function(){returnTo=null;return origSettings.apply(this,arguments);};
 }
 /* Oper wala Back button (popup-back system) */
 var origBack=window.uplPopupBack;
 window.uplPopupBack=function(id){
  if(returnTo&&returnTo.id===id&&(id==='balanceModal'||id==='ordersModal'||id==='addFundsModal')){goSettings(id);return;}
  if(typeof origBack==='function')return origBack.apply(this,arguments);
 };
 /* Orders list re-render par side button ka label wapas na badle */
 setInterval(labelOrdersBack,2000);
})();

;
/* ==== extracted inline script #27 orig-pos 857386 attrs:id="upl-saved-buy-post-2026-12-17" ==== */

(function(){
 function pending(){try{var p=JSON.parse(sessionStorage.getItem('uplyncio_pending_buy')||'null');if(!p||!p.url||Date.now()-p.ts>10*60*1000){sessionStorage.removeItem('uplyncio_pending_buy');return null;}return p;}catch(e){return null;}}
 function norm(u){return String(u||'').toLowerCase().replace(/^https?:\/\//,'').replace(/^www\./,'').replace(/\/.*$/,'');}
 var p=pending();if(!p)return;
 var loginAsked=false,tries=0;
 var timer=setInterval(function(){
  p=pending();if(!p||++tries>2400){clearInterval(timer);return;}
  if(typeof isBuyerSignedIn==='function'&&!isBuyerSignedIn()){if(!loginAsked){loginAsked=true;if(typeof requireBuyerLogin==='function')requireBuyerLogin();}return;}
  var pools=[];try{if(typeof _allSites!=='undefined')pools.push(_allSites);}catch(e){}try{if(typeof filteredSites!=='undefined')pools.push(filteredSites);}catch(e){}
  var matches=[];pools.forEach(function(pool){(pool||[]).forEach(function(s){if(s&&norm(s.url)===norm(p.url)&&matches.indexOf(s)<0)matches.push(s);});});
  var site=null;
  if(matches.length){var wantPrice=parseFloat((p.site&&(p.site.gP||p.site.price))||0);site=matches.slice().sort(function(a,b){return Math.abs((a.gP||a.price||0)-wantPrice)-Math.abs((b.gP||b.price||0)-wantPrice);})[0];}
  /* Database slow ho tab bhi exact saved site se popup khul jaye, buyer home par atke nahi. */
  if(!site&&tries<(window.__uplEmbed?1:8))return;
  if(!site)site=p.site||{url:p.url};
  clearInterval(timer);try{sessionStorage.removeItem('uplyncio_pending_buy');}catch(e){}
  try{if(location.hash==='#buy-post')history.replaceState(null,'',location.pathname+location.search);}catch(e){}
  if(typeof openModal==='function')openModal(site,p.type==='li'?'li':'article');
 },250);
})();

;
/* ==== extracted inline script #28 orig-pos 859247 attrs:id="upl-embed-order-controller-2026-12-17" ==== */

(function(){
 var cfg=window.__uplEmbed;
 if(!cfg||window.parent===window)return;
 var IDS=['orderModal','paymentModal','addFundsModal','loginModal','signupModal','verifyModal','forgotModal','usdtPayModal','payComingSoonModal','uplLinkPopup','roleModal','oauthModal','signupStep2Modal','buyerSwitchModal','cpWarningModal'];
 var seen=false,readySent=false,closeSent=false,emptySince=0,loginAsked=false,addFundsOpened=false;
 function visible(id){
  var e=document.getElementById(id);if(!e)return false;
  if(id==='orderModal')return e.classList.contains('open');
  var cs=getComputedStyle(e);
  return cs.display!=='none'&&cs.visibility!=='hidden'&&cs.opacity!=='0';
 }
 function anyVisible(){return IDS.some(visible);}
 function post(type,extra){
  var msg={type:type,origin:cfg.origin,mode:cfg.mode};
  if(extra)Object.keys(extra).forEach(function(k){msg[k]=extra[k];});
  try{window.parent.postMessage(msg,location.origin);}catch(e){}
 }
 function close(reason){
  if(closeSent)return;closeSent=true;
  var toast=document.getElementById('toast');
  var text=toast&&getComputedStyle(toast).display!=='none'?String(toast.textContent||'').trim():'';
  try{localStorage.removeItem('uplyncio_embed_pending_buy');}catch(e){}
  post('upl-embed-close',{reason:reason||'closed',toast:text});
 }
 window.uplEmbedClose=close;
 /* Invoice/Add Funds/USDT/Payment-coming-soon ka X complete close hai:
    peeche order/invoice khula ho tab bhi Cart/Saved par wapas. Back is se alag hai. */
 document.addEventListener('click',function(ev){
  var btn=ev.target&&ev.target.closest?ev.target.closest('button'):null;
  if(!btn)return;
  var txt=String(btn.textContent||'').trim();
  var isX=txt==='✕'||txt==='×'||btn.classList.contains('upl-pay-x');
  if(!isX)return;
  if(btn.closest('#paymentModal,#addFundsModal,#usdtPayModal,#payComingSoonModal')){
   setTimeout(function(){close('x');},30);
  }
 },true);
 function openAddFundsWhenReady(){
  if(cfg.mode!=='addFunds'||addFundsOpened||visible('addFundsModal'))return;
  var signed=false;
  try{signed=typeof isBuyerSignedIn==='function'?isBuyerSignedIn():localStorage.getItem('uplyncio_loggedIn')==='1';}catch(e){}
  if(signed&&typeof openAddFunds==='function'){addFundsOpened=true;try{openAddFunds();}catch(e){}}
  else if(!signed&&!loginAsked&&typeof requireBuyerLogin==='function'){loginAsked=true;try{requireBuyerLogin();}catch(e){}}
 }
 setInterval(function(){
  openAddFundsWhenReady();
  if(anyVisible()){
   seen=true;emptySince=0;
   if(!readySent){readySent=true;post('upl-embed-ready');}
   return;
  }
  if(seen&&!closeSent){
   if(!emptySince)emptySince=Date.now();
   else if(Date.now()-emptySince>650)close('popup-closed');
  }
 },180);
})();

;