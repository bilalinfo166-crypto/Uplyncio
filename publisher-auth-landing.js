/* Uplyncio publisher direct landing — Bilal, 21 Dec 2026.
   publisher.html par signed-out visitor homepage par redirect nahi hota;
   yahin Create Publisher Account popup khulta hai. New user signup kare,
   existing user isi popup se Sign In kare. Signed-in publisher ko ye
   script kuch nahi karti — dashboard waisa hi khulta hai. */
(function(){
'use strict';
var root=document.documentElement;
if(!root.classList.contains('upl-publisher-auth'))return;

var TURNSTILE_KEY='0x4AAAAAAD32w6fkSeefvWAa';
var turnstileToken='';
var turnstileWidget=null;
var turnstileReady=false;
var turnstileFailed=false;
var busy=false;
var verifyEmail='';
var resetEmail='';
var resetToken='';

function $(id){return document.getElementById(id);}
function show(id,on){var el=$(id);if(el)el.style.display=on?'block':'none';}
function setText(id,text){var el=$(id);if(el)el.textContent=text||'';}
function setError(id,text,ok){
  var el=$(id);if(!el)return;
  el.textContent=text||'';
  el.style.color=ok?'#16a34a':'#ef4444';
  el.style.display=text?'block':'none';
}
function fieldError(input,message){
  if(!input)return;
  var wrap=input.closest('.upl-pub-field');
  var err=wrap?wrap.querySelector('.upl-pub-field-error'):null;
  input.classList.toggle('upl-pub-invalid',!!message);
  input.setAttribute('aria-invalid',message?'true':'false');
  if(err){err.textContent=message||'';err.style.display=message?'block':'none';}
}
function clearField(input){fieldError(input,'');}
function required(input,label){
  var value=(input&&input.value||'').trim();
  if(!value){fieldError(input,'Please fill '+label+'.');return '';}
  clearField(input);return value;
}
function validEmail(input){
  var value=required(input,'your email address');
  if(!value)return '';
  if(!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)){
    fieldError(input,'Please enter a valid email address.');return '';
  }
  clearField(input);return value.toLowerCase();
}
function focusFirstInvalid(form){
  var first=form?form.querySelector('.upl-pub-invalid'):null;
  if(first){first.scrollIntoView({block:'center',behavior:'smooth'});setTimeout(function(){first.focus();},120);}
  return !!first;
}
function passwordError(pass){
  if(!pass||pass.length<10)return 'Password must be at least 10 characters long.';
  if(!/[A-Z]/.test(pass))return 'Add at least one uppercase letter (A-Z).';
  if(!/[a-z]/.test(pass))return 'Add at least one lowercase letter (a-z).';
  if(!/[0-9]/.test(pass))return 'Add at least one number (0-9).';
  if(!/[^A-Za-z0-9]/.test(pass))return 'Add at least one special character (!@#$%^&*).';
  return '';
}
function setBusy(on,label){
  busy=!!on;
  document.querySelectorAll('#publisherAuthLanding button').forEach(function(btn){
    if(btn.id==='uplPubLandClose')return;
    btn.disabled=busy;
    btn.classList.toggle('upl-pub-busy',busy);
  });
  if(label)setText('uplPubLandStatus',label);
  else if(!on)setText('uplPubLandStatus','');
}
function waitForAuth(){
  return new Promise(function(resolve,reject){
    var tries=0;
    (function check(){
      if(window.UplyncioAuth)return resolve(window.UplyncioAuth);
      if(++tries>100)return reject(new Error('Sign-in service could not load. Please refresh and try again.'));
      setTimeout(check,100);
    })();
  });
}
function switchMode(mode){
  var signup=mode==='signup';
  show('uplPubSignupForm',signup);
  show('uplPubLoginForm',mode==='login');
  show('uplPubVerifyForm',mode==='verify');
  if(mode==='verify'&&typeof startResendCountdown==='function')startResendCountdown(60);
  show('uplPubResetForm',mode==='reset');
  setText('uplPubLandTitle',
    signup?'Create Publisher Account':
    mode==='login'?'Welcome Back':
    mode==='verify'?'Verify Your Email':'Reset Password');
  setText('uplPubLandSubtitle',
    signup?'List your website and start earning':
    mode==='login'?'Sign in to your publisher dashboard':
    mode==='verify'?'Enter the code sent to your email':'Get a secure code by email');
  ['uplPubSignupError','uplPubLoginError','uplPubVerifyError','uplPubResetError'].forEach(function(id){setError(id,'');});
  setText('uplPubLandStatus','');
  // Move the single Cloudflare widget into the active form.
  var captchaBox=document.querySelector('#publisherAuthLanding .upl-pub-captcha');
  var captchaErr=$('uplPubCaptchaError');
  var slot=signup?null:mode==='login'?$('uplPubLoginCaptchaSlot'):mode==='reset'?$('uplPubResetCaptchaSlot'):null;
  if(captchaBox){
    if(slot){slot.appendChild(captchaBox);if(captchaErr)slot.appendChild(captchaErr);}
    else if(signup){var sf=$('uplPubSignupForm');var termsLabel=sf.querySelector('.upl-pub-terms');sf.insertBefore(captchaBox,termsLabel);if(captchaErr)sf.insertBefore(captchaErr,termsLabel);}
  }
  if(signup||mode==='login'||mode==='reset'){
    turnstileToken='';turnstileFailed=false;
    if(window.turnstile&&turnstileWidget!==null){try{window.turnstile.reset(turnstileWidget);}catch(e){}}
    renderTurnstile();
  }
  var first=document.querySelector('#publisherAuthLanding .upl-pub-form[style*="block"] input, #uplPubSignupForm input');
  if(first&&window.innerWidth>760)setTimeout(function(){first.focus();},80);
}
function renderTurnstile(){
  var box=$('uplPubTurnstile');
  if(!box||turnstileWidget!==null)return;
  if(typeof window.turnstile==='undefined'){
    if(!window._uplPubTurnstileLoading){
      window._uplPubTurnstileLoading=true;
      var script=document.createElement('script');
      script.src='https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit';
      script.async=true;
      script.onerror=function(){turnstileFailed=true;setError('uplPubCaptchaError','Cloudflare check could not load. Please check your connection and try again.');};
      document.head.appendChild(script);
    }
    setTimeout(renderTurnstile,300);
    return;
  }
  try{
    turnstileWidget=window.turnstile.render(box,{
      sitekey:TURNSTILE_KEY,
      theme:'light',
      size:'flexible',
      callback:function(token){
        turnstileToken=token||'';
        turnstileReady=true;
        setError('uplPubCaptchaError','');
      },
      'expired-callback':function(){turnstileToken='';},
      'error-callback':function(){
        turnstileToken='';
        turnstileFailed=true;
        setError('uplPubCaptchaError','Cloudflare check could not load. Please try again.');
      }
    });
    turnstileReady=true;
  }catch(e){
    turnstileFailed=true;
    setError('uplPubCaptchaError','Cloudflare check could not load. Please try again.');
  }
}
function captchaOk(){
  if(turnstileToken)return true;
  if(window.turnstile&&turnstileWidget!==null){
    try{
      var response=window.turnstile.getResponse(turnstileWidget);
      if(response){turnstileToken=response;return true;}
    }catch(e){}
  }
  setError('uplPubCaptchaError',turnstileFailed?'Cloudflare check could not load. Please check your connection and try again.':turnstileReady?'Please complete the Cloudflare verification first.':'Cloudflare check is loading. Please wait a moment and try again.');
  renderTurnstile();
  var box=$('uplPubTurnstile');
  if(box)box.scrollIntoView({block:'center',behavior:'smooth'});
  return false;
}
function savePublisher(user,fallbackName){
  var email=String((user&&user.email)||'').toLowerCase();
  var isTeam=email==='info@uplyncio.com';
  var safe={
    id:user.id,uid:user.id,email:email,
    name:(user&&user.name)||fallbackName||email.split('@')[0],
    role:'publisher',verified:true,email_verified:true,
    publisher_verified:isTeam||!!(user&&user.publisher_verified),
    account_status:(user&&user.account_status)||'active'
  };
  try{if(window.UplyncioRole)window.UplyncioRole.save('publisher',{id:safe.id,email:safe.email,name:safe.name});}catch(e){}
  if(window.UplyncioAuth&&window.UplyncioAuth.saveSession)window.UplyncioAuth.saveSession(safe);
  else{
    localStorage.setItem('uplyncio_user',JSON.stringify(safe));
    localStorage.setItem('uplyncio_loggedIn','1');
    localStorage.setItem('uplyncio_currentUid',safe.id);
  }
  return safe;
}
function openDashboard(){
  setText('uplPubLandStatus','Opening your publisher dashboard...');
  window.location.replace('/publisher.html');
}
function handleSignedInUser(user,fallbackName){
  if(!user||!user.id)throw new Error('Sign-in could not be completed. Please try again.');
  if(user.role==='buyer'){
    if(window.UplyncioAuth&&window.UplyncioAuth.saveSession)window.UplyncioAuth.saveSession(user);
    setText('uplPubLandStatus','This is a buyer account. Opening your buyer dashboard...');
    window.location.replace('/buyer.html');
    return;
  }
  savePublisher(user,fallbackName);
  openDashboard();
}
async function signup(event){
  event.preventDefault();
  if(busy)return;
  var form=$('uplPubSignupForm');
  var name=required($('uplPubName'),'your full name');
  var email=validEmail($('uplPubEmail'));
  var passInput=$('uplPubPass');
  var pass=passInput.value||'';
  var passErr=passwordError(pass);
  fieldError(passInput,passErr);
  var terms=$('uplPubTerms');
  var termsErr=$('uplPubTermsError');
  if(termsErr){termsErr.textContent=terms.checked?'':'Please tick the box to agree to the Terms & Conditions before signing up.';termsErr.style.display=terms.checked?'none':'block';}
  terms.classList.toggle('upl-pub-invalid',!terms.checked);
  if(focusFirstInvalid(form)||!terms.checked){
    if(!terms.checked&&!form.querySelector('input.upl-pub-invalid:not(#uplPubTerms)'))terms.focus();
    return;
  }
  if(!captchaOk())return;
  setBusy(true,'Creating your publisher account...');
  setError('uplPubSignupError','');
  try{
    var auth=await waitForAuth();
    var result=await auth.signup(email,pass,name,'publisher');
    if(!result||!result.success){
      var message=(result&&result.error)||'Failed to create account. Please try again.';
      if(/already registered|already exists/i.test(message)){
        switchMode('login');
        $('uplPubLoginEmail').value=email;
        setError('uplPubLoginError','This email already has an account. Please sign in.');
        return;
      }
      setError('uplPubSignupError',message);
      return;
    }
    if(result.needsEmailConfirm){
      verifyEmail=email;
      setText('uplPubVerifyEmail',email);
      switchMode('verify');
      setError('uplPubVerifyError','Account created. Enter the verification code from your email, or use the confirmation link in that email.',true);
      return;
    }
    handleSignedInUser(result.user,name);
  }catch(e){
    setError('uplPubSignupError',e&&e.message?e.message:'Network error. Please check your connection and try again.');
  }finally{setBusy(false);}
}
async function login(event){
  event.preventDefault();
  if(busy)return;
  var form=$('uplPubLoginForm');
  var email=validEmail($('uplPubLoginEmail'));
  var passInput=$('uplPubLoginPass');
  var pass=passInput.value||'';
  fieldError(passInput,pass?'':'Please fill your password.');
  if(focusFirstInvalid(form))return;
  if(!captchaOk())return;
  setBusy(true,'Signing in...');
  setError('uplPubLoginError','');
  try{
    var auth=await waitForAuth();
    var result=await auth.login(email,pass);
    if(!result||!result.success){
      if(result&&(result.needsVerify||result.needsEmailConfirm)){
        verifyEmail=result.email||email;
        setText('uplPubVerifyEmail',verifyEmail);
        switchMode('verify');
        setError('uplPubVerifyError','Please verify your email with the code we sent you.',true);
        return;
      }
      setError('uplPubLoginError',(result&&result.error)||'Invalid email or password.');
      return;
    }
    if(result.user&&result.user.email_verified===false&&!result.user.verified){
      verifyEmail=result.user.email||email;
      setText('uplPubVerifyEmail',verifyEmail);
      switchMode('verify');
      setError('uplPubVerifyError','Please verify your email with the code we sent you.',true);
      return;
    }
    handleSignedInUser(result.user);
  }catch(e){
    setError('uplPubLoginError',e&&e.message?e.message:'Unable to connect. Please try again.');
  }finally{setBusy(false);}
}
async function verify(event){
  event.preventDefault();
  if(busy)return;
  var codeInput=$('uplPubVerifyCode');
  var code=(codeInput.value||'').replace(/\D/g,'');
  codeInput.value=code;
  fieldError(codeInput,(code.length===6||code.length===8)?'':'Please enter the complete 6-digit code from your email.');
  if(focusFirstInvalid($('uplPubVerifyForm')))return;
  setBusy(true,'Verifying your email...');
  setError('uplPubVerifyError','');
  try{
    var auth=await waitForAuth();
    var result=await auth.verify(verifyEmail,code);
    if(!result||!result.success){
      setError('uplPubVerifyError',(result&&result.error)||'Invalid code. Please try again.');
      return;
    }
    handleSignedInUser(result.user);
  }catch(e){
    setError('uplPubVerifyError',e&&e.message?e.message:'Unable to verify. Please try again.');
  }finally{setBusy(false);}
}
var resendTimer=null;
function startResendCountdown(secs){
  var btn=$('uplPubResendCode'); if(!btn)return;
  secs=(typeof secs==='number'&&secs>0)?secs:60;
  if(resendTimer)clearInterval(resendTimer);
  function paint(){
    if(secs>0){btn.disabled=true;btn.textContent='Resend in '+secs+'s';}
    else{btn.disabled=false;btn.textContent='Resend Code';}
  }
  paint();
  resendTimer=setInterval(function(){secs--;if(secs<=0){clearInterval(resendTimer);secs=0;}paint();},1000);
}
async function resendCode(){
  if(busy||!verifyEmail)return;
  var btn=$('uplPubResendCode');
  if(btn&&btn.disabled)return;
  setBusy(true,'Sending a new code...');
  try{
    var auth=await waitForAuth();
    var result=await auth.resend(verifyEmail);
    if(result&&result.success){
      var ci=$('uplPubVerifyCode'); if(ci){ci.value='';ci.focus();}
      setError('uplPubVerifyError','A new code has been sent to '+verifyEmail+'. Enter the newest code — the old code no longer works.',true);
    }else{
      setError('uplPubVerifyError',(result&&result.error)||'Could not resend the code.');
    }
    startResendCountdown((result&&result.waitSeconds)||60);
  }catch(e){
    setError('uplPubVerifyError',e&&e.message?e.message:'Could not resend the code.');
    startResendCountdown(60);
  }finally{setBusy(false);var b=$('uplPubResendCode');if(b&&resendTimer)b.disabled=true;}
}
async function reset(event){
  event.preventDefault();
  if(busy)return;
  var form=$('uplPubResetForm');
  if(!resetToken){
    var email=validEmail($('uplPubResetEmail'));
    var rTerms=$('uplPubResetTerms');
    if(rTerms&&!rTerms.checked){setError('uplPubResetError','Please tick the Terms & Conditions first.');rTerms.focus();return;}
    if(focusFirstInvalid(form))return;
    if(!captchaOk())return;
    setBusy(true,'Sending your reset code...');
    setError('uplPubResetError','');
    try{
      var auth=await waitForAuth();
      var result=await auth.recover(email);
      if(!result||!result.success){
        setError('uplPubResetError',(result&&result.error)||'Could not send the reset code.');
        return;
      }
      resetEmail=email;
      show('uplPubResetStep2',true);
      setText('uplPubResetSubmit','Set New Password');
      setError('uplPubResetError','Reset code sent to '+email+'. Enter it below with your new password.',true);
      $('uplPubResetCode').focus();
    }catch(e){
      setError('uplPubResetError',e&&e.message?e.message:'Could not send the reset code.');
    }finally{setBusy(false);}
    return;
  }
  setError('uplPubResetError','Please finish setting your new password.');
}
async function finishReset(){
  if(busy)return;
  var codeInput=$('uplPubResetCode');
  var code=(codeInput.value||'').replace(/\D/g,'');
  codeInput.value=code;
  fieldError(codeInput,(code.length===6||code.length===8)?'':'Please enter the complete 6-digit code from your email.');
  var passInput=$('uplPubResetPass');
  var passErr=passwordError(passInput.value||'');
  fieldError(passInput,passErr);
  if(focusFirstInvalid($('uplPubResetForm')))return;
  setBusy(true,'Setting your new password...');
  setError('uplPubResetError','');
  try{
    var auth=await waitForAuth();
    var verified=await auth.verifyRecovery(resetEmail,code);
    if(!verified||!verified.success){
      setError('uplPubResetError',(verified&&verified.error)||'Invalid or expired code.');
      return;
    }
    resetToken=verified.access_token;
    var updated=await auth.updatePassword(resetToken,passInput.value);
    if(!updated||!updated.success){
      setError('uplPubResetError',(updated&&updated.error)||'Could not update your password.');
      return;
    }
    switchMode('login');
    $('uplPubLoginEmail').value=resetEmail;
    setError('uplPubLoginError','Password updated. Please sign in with your new password.',true);
  }catch(e){
    setError('uplPubResetError',e&&e.message?e.message:'Could not reset your password.');
  }finally{setBusy(false);}
}
function google(mode){
  if(busy)return;
  if(mode==='signup'){
    var terms=$('uplPubTerms');
    var termsErr=$('uplPubTermsError');
    if(!terms.checked){
      if(termsErr){termsErr.textContent='Please tick the box to agree to the Terms & Conditions before signing up.';termsErr.style.display='block';}
      terms.classList.add('upl-pub-invalid');
      terms.focus();
      return;
    }
  }
  if(!captchaOk())return;
  try{
    localStorage.setItem('uplyncio_oauth_role','publisher');
    localStorage.setItem('uplyncio_oauth_role_explicit','1');
  }catch(e){}
  setBusy(true,'Opening Google sign-in...');
  window.location.href='https://ridafwpazwqjhimecyyl.supabase.co/auth/v1/authorize?provider=google&redirect_to='+
    encodeURIComponent('https://uplyncio.com/oauth-bridge.html');
}
function togglePassword(button){
  var input=$(button.getAttribute('data-target'));
  if(!input)return;
  var showPass=input.type==='password';
  input.type=showPass?'text':'password';
  button.textContent=showPass?'Hide':'Show';
  input.focus();
}
function init(){
  var landing=$('publisherAuthLanding');
  if(!landing)return;
  document.body.style.overflow='hidden';
  $('uplPubSignupForm').addEventListener('submit',signup);
  $('uplPubLoginForm').addEventListener('submit',login);
  $('uplPubVerifyForm').addEventListener('submit',verify);
  $('uplPubResetForm').addEventListener('submit',function(event){
    if(resetEmail&&$('uplPubResetStep2').style.display!=='none'&&$('uplPubResetCode').value)finishReset();
    else reset(event);
  });
  document.querySelectorAll('[data-upl-pub-mode]').forEach(function(el){
    el.addEventListener('click',function(event){
      event.preventDefault();
      switchMode(el.getAttribute('data-upl-pub-mode'));
    });
  });
  document.querySelectorAll('[data-upl-pub-google]').forEach(function(el){
    el.addEventListener('click',function(){google(el.getAttribute('data-upl-pub-google'));});
  });
  document.querySelectorAll('[data-target]').forEach(function(el){
    el.addEventListener('click',function(){togglePassword(el);});
  });
  $('uplPubResendCode').addEventListener('click',resendCode);
  $('uplPubLandClose').addEventListener('click',function(){
    window.location.href='/become-publisher.html';
  });
  landing.querySelectorAll('input').forEach(function(input){
    input.addEventListener('input',function(){
      if(input.type!=='checkbox')clearField(input);
      if(input.id==='uplPubTerms'){
        input.classList.remove('upl-pub-invalid');
        var err=$('uplPubTermsError');if(err)err.style.display='none';
      }
    });
  });
  var params=new URLSearchParams(window.location.search);
  switchMode(params.get('auth')==='login'?'login':'signup');
}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',init);
else init();
})();
