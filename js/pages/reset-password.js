/* Reset Password page */
var $=function(i){return document.getElementById(i)},msg=$('msg');
document.querySelectorAll('.show').forEach(function(b){b.onclick=function(){
  var i=$(b.dataset.for),s=i.type==='password';i.type=s?'text':'password';b.textContent=s?'Hide':'Show';
}});
function flag(v){try{if(v===undefined)return sessionStorage.getItem('sh-recovery');v?sessionStorage.setItem('sh-recovery','1'):sessionStorage.removeItem('sh-recovery')}catch(e){}}
function showAsk(error){
  flag(false);$('set').hidden=true;$('ask').hidden=false;
  $('sub').textContent='Enter your email and we will send you a reset link.';
  msg.textContent=error||'';
}
function showSet(){
  flag(true);$('ask').hidden=true;$('set').hidden=false;
  $('sub').textContent='Choose a new password for your account.';msg.textContent='';
}
function done(title,text){
  $('ask').hidden=$('set').hidden=true;msg.textContent='';
  $('title').textContent=title;$('sub').textContent=text;$('title').focus();
}
function busy(form,label){
  var b=form.querySelector('[type=submit]'),old=b.textContent;b.disabled=true;b.textContent=label;msg.textContent='';
  return function(text){b.disabled=false;b.textContent=old;msg.textContent=text||''};
}
var BAD='That link has expired or was already used. Ask for a new one.';
if(!window.db){showAsk('Could not reach the server. Check your internet and reload.')}
else{
  db.auth.onAuthStateChange(function(event){if(event==='PASSWORD_RECOVERY')showSet()});
  if(/[#&?]error(_code)?=/.test(LINK))showAsk(BAD);
  else{
    var fromEmail=/[#&]type=recovery/.test(LINK);
    if(fromEmail||flag()){
      $('sub').textContent='Checking your link…';
      db.auth.getSession().then(function(r){r.data.session?showSet():showAsk(BAD)}).catch(function(){showAsk(BAD)});
    }else showAsk();
  }
}
$('ask').onsubmit=function(e){
  e.preventDefault();
  if(!window.db){msg.textContent='Could not reach the server. Check your internet and reload.';return}
  if(!$('email').checkValidity()){msg.textContent='Please enter a valid email address.';return}
  if(location.protocol==='file:'){msg.textContent='Password reset only works on a web address (http or https), not a file opened from your computer.';return}
  var end=busy(this,'Sending…');
  db.auth.resetPasswordForEmail($('email').value.trim(),{redirectTo:location.origin+location.pathname}).then(function(r){
    if(r.error)return end(r.error.status===429?'Too many reset emails were requested. Please wait a while and try again.':'Could not send the email: '+r.error.message);
    done('Check your email','If an account exists for that address, we sent it a reset link. Look in your spam folder too.');
  }).catch(function(){end('Something went wrong. Please try again.')});
};
$('set').onsubmit=function(e){
  e.preventDefault();
  var a=$('p1').value;
  if(a.length<8){msg.textContent='Password needs at least 8 characters.';return}
  if(a!==$('p2').value){msg.textContent='Passwords do not match.';return}
  var end=busy(this,'Saving…');
  db.auth.updateUser({password:a}).then(function(r){
    if(r.error)return end(r.error.message);
    flag(false);
    /* sign out so the student logs in with the new password */
    return db.auth.signOut().then(function(){done('Password changed','You can now sign in with your new password.')});
  }).catch(function(){end('Something went wrong. Please try again.')});
};
