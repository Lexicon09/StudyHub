/* Signup page */
var $=function(i){return document.getElementById(i)};
document.querySelectorAll('.show').forEach(function(b){b.onclick=function(){
  var i=$(b.dataset.for),s=i.type==='password';i.type=s?'text':'password';b.textContent=s?'Hide':'Show';
}});
/* Shown after Supabase accepts the sign-up */
function sendEmail(email,name){
  return fetch('/api/email/send',{
    method:'POST',
    headers:{'Content-Type':'application/json'},
    body:JSON.stringify({type:'verify',email:email,name:name,redirectOrigin:location.origin})
  }).then(function(res){return res.json().catch(function(){return {}}).then(function(d){return{ok:res.ok&&d.ok,data:d}})});
}
function startCooldown(btn,secs){
  var left=secs||60;
  btn.disabled=true;
  function tick(){
    if(left<=0){btn.disabled=false;btn.textContent='Resend verification email';return}
    btn.textContent='Resend in '+left+'s';left--;setTimeout(tick,1000);
  }
  tick();
}
function done(title,text,href,label,email,name){var m=document.querySelector('main');
  [].slice.call(m.children,1).forEach(function(e){e.remove()});
  m.insertAdjacentHTML('beforeend','<h1 tabindex="-1"></h1><p class="sub"></p><a class="btn"></a>'+(email?'<button class="btn alt-btn" type="button" id="resend" style="margin-top:10px">Resend verification email</button><p id="rmsg" role="status" style="text-align:center;font-size:13px;margin-top:10px;color:#6B655C"></p>':''));
  var h=m.querySelector('h1'),l=m.querySelector('a.btn');
  h.textContent=title;m.querySelector('.sub').textContent=text;l.href=href;l.textContent=label;h.focus();
  var rb=$('resend'),rm=$('rmsg');
  if(rb&&email){
    startCooldown(rb,60);
    rb.onclick=function(){
      rb.disabled=true;rb.textContent='Sending…';rm.textContent='';rm.style.color='#6B655C';
      sendEmail(email,name).then(function(r){
        if(!r.ok){
          rm.style.color='#B3261E';
          rm.textContent=(r.data&&r.data.error)||'Could not resend email.';
          startCooldown(rb,(r.data&&r.data.retryAfter)||15);
          return;
        }
        rm.textContent='Verification email resent to '+email+'.';
        startCooldown(rb,(r.data&&r.data.cooldown)||60);
      }).catch(function(){rb.disabled=false;rb.textContent='Resend verification email';rm.style.color='#B3261E';rm.textContent='Could not reach the server.'});
    };
  }
}
/* Create the account. The extra details go into the profiles table (see supabase-setup.sql). */
function createAccount(){
  var m=$('msg'),b=$('next');
  if(!window.db){m.textContent='Could not reach the server. Check your internet and reload.';return}
  var name=$('name').value.trim(),email=$('email').value.trim(),level=$('level').value;
  b.disabled=true;b.textContent='Creating account…';m.textContent='';
  function fail(t){b.disabled=false;b.textContent='Create account';m.textContent=t}
  db.auth.signUp({email:email,password:$('p1').value,
    options:{data:{full_name:name,faculty:$('faculty').value,department:$('department').value,level:level}}
  }).then(function(r){
    if(r.error)return fail(r.error.message);
    /* Send branded welcome & verification email via Resend backend */
    return sendEmail(email,name).catch(function(){return{ok:false}}).then(function(){
      if(!r.data.session)return done('Check your email','Check your inbox — we sent a verification link to '+email+'. Open it, then log in.','login.html','Go to log in',email,name);
      try{localStorage.setItem('name',name.slice(0,30));localStorage.setItem('level',level)}catch(e){}
      window.location.replace('dashboard.html');
    });
  }).catch(function(){fail('Something went wrong. Please try again.')});
}
$('google').onclick=function(){$('msg').textContent='Google sign-up is not set up yet. Please use your email.'};
var step=1;
function go(n){step=n;[1,2].forEach(function(k){$('s'+k).hidden=$('s'+k).disabled=k!==n});
  $('chip').textContent='Step '+n+' of 2 · '+(n===1?'Account details':'Your studies');
  $('next').textContent=n===1?'Continue':'Create account';$('msg').textContent=''}
function match(){$('p2').setCustomValidity($('p1').value===$('p2').value?'':'Passwords do not match')}
$('p1').oninput=$('p2').oninput=match;
/* Re-check on click (autofill may skip input events) and say what is blocking Continue. */
$('next').onclick=function(){
  match();$('msg').textContent='';
  var bad=[].filter.call($('s'+step).querySelectorAll('input,select'),function(i){return !i.checkValidity()})[0];
  if(bad){var name=bad.closest('label').firstChild.textContent;
    $('msg').textContent=bad.id==='p2'&&bad.value?'Passwords do not match.':bad.id==='p1'&&bad.value?'Password needs at least 8 characters.':'Please check: '+name+'.';}
};
$('back').onclick=function(e){e.preventDefault();go(1)};
$('form').onsubmit=function(e){e.preventDefault();step===1?go(2):createAccount()};
/* Step 2: Faculty > Department > Level */
var DATA={
  "Agriculture and Agricultural Technology": [
    "Agricultural Extension & Communication Technology",
    "Agricultural & Resource Economics",
    "Animal Production & Health",
    "Crop, Soil & Pest Management",
    "Ecotourism & Wildlife Management",
    "Fisheries & Aquaculture Technology",
    "Food Science & Technology",
    "Forestry & Wood Technology"
  ],
  "College of Health Sciences": [
    "Biomedical Technology",
    "Human Anatomy",
    "Medicine and Surgery",
    "Nursing Science",
    "Physiology"
  ],
  "Computing": [
    "Computer Science",
    "Cyber Security",
    "Information Systems",
    "Information Technology",
    "Software Engineering"
  ],
  "Earth and Mineral Sciences": [
    "Applied Geology",
    "Applied Geophysics",
    "Marine Science & Technology",
    "Meteorology & Climate Science",
    "Remote Sensing & Geoinformatics"
  ],
  "Electrical and Systems Engineering": [
    "Computer Engineering",
    "Electrical & Electronics Engineering",
    "Information & Communication Engineering"
  ],
  "Environmental Technology": [
    "Architecture",
    "Building Technology",
    "Estate Management",
    "Industrial Design",
    "Quantity Surveying",
    "Surveying & Geoinformatics",
    "Urban & Regional Planning"
  ],
  "Infrastructure, Minerals and Manufacturing Engineering": [
    "Agricultural Engineering",
    "Biomedical Engineering",
    "Civil Engineering",
    "Industrial & Production Engineering",
    "Mechanical Engineering",
    "Mechatronics Engineering",
    "Metallurgical & Materials Engineering",
    "Mining Engineering"
  ],
  "Life Sciences": [
    "Biochemistry",
    "Biology",
    "Biotechnology",
    "Microbiology"
  ],
  "Logistics and Innovation Technology": [
    "Business Information Technology",
    "Entrepreneurship Management Technology",
    "Financial Technology",
    "Logistics & Transport Technology",
    "Procurement Management Technology",
    "Project Management Technology",
    "Security & Investment Management Technology"
  ],
  "Physical Sciences": [
    "Chemistry",
    "Industrial Chemistry",
    "Industrial Mathematics",
    "Mathematics",
    "Physics",
    "Statistics"
  ]
};
function fill(el,label,items){el.length=0;el.add(new Option(label,''));
  items.forEach(function(x){el.add(new Option(x,x))});el.disabled=!items.length}
fill($('faculty'),'Select your faculty',Object.keys(DATA));
$('faculty').onchange=function(){
  fill($('department'),'Select your department',DATA[this.value]||[]);
  fill($('level'),'Select your level',[]);$('msg').textContent=''};
$('department').onchange=function(){
  var top=this.value==='Medicine and Surgery'?6:5,levels=[];
  if(this.value)for(var i=1;i<=top;i++)levels.push(i*100+' Level');
  fill($('level'),'Select your level',levels);$('msg').textContent=''};
