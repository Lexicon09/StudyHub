/* Shared: notifications + settings side panels, exam date, saved name, StudyBuddy card button */
(function(){
  var $=function(i){return document.getElementById(i)},root=document.documentElement;
  function get(k,d){try{var v=localStorage.getItem(k);return v===null?d:v}catch(e){return d}}
  function put(k,v){try{localStorage.setItem(k,v)}catch(e){}}
  var DEFAULT_EXAM='2027-02-22';
  function toast(t){var e=$('toast');e.textContent=t;e.classList.add('on');clearTimeout(toast.t);toast.t=setTimeout(function(){e.classList.remove('on')},2200)}
  /* open / close */
  var openEl=null,opener=null;
  function show(d,btn){hide(true);openEl=d;opener=btn;d.classList.add('on');d.setAttribute('aria-hidden','false');$('scrim').classList.add('on');
    setTimeout(function(){var x=d.querySelector('[data-close]');x&&x.focus()},60)}
  function hide(quiet){if(!openEl)return;openEl.classList.remove('on');openEl.setAttribute('aria-hidden','true');$('scrim').classList.remove('on');
    var o=opener;openEl=opener=null;if(!quiet&&o)o.focus()}
  $('scrim').onclick=function(){hide()};
  [].forEach.call(document.querySelectorAll('[data-close]'),function(b){b.onclick=function(){hide()}});
  document.addEventListener('keydown',function(e){
    if(e.key==='Escape')hide();
    if(e.key==='Tab'&&openEl){var f=[].filter.call(openEl.querySelectorAll('button,input,select,a[href]'),function(x){return !x.disabled});
      if(!f.length)return;var a=f[0],z=f[f.length-1];
      if(e.shiftKey&&document.activeElement===a){e.preventDefault();z.focus()}else if(!e.shiftKey&&document.activeElement===z){e.preventDefault();a.focus()}}
  });
  var bell=document.querySelector('header [aria-label="Notifications"]'),gear=document.querySelector('header [aria-label="Settings"]');
  bell.id='bell';gear.id='gear';bell.setAttribute('aria-haspopup','dialog');gear.setAttribute('aria-haspopup','dialog');
  var dot=document.createElement('span');dot.className='dot';dot.id='bdot';dot.hidden=true;bell.append(dot);
  bell.onclick=function(e){e.stopPropagation();renderN();show($('dNotif'),bell)};
  gear.onclick=function(e){e.stopPropagation();loadS();show($('dSet'),gear)};
  /* notifications */
  var ICON={
    exam:'<path d="M12 7v5l3 2"/><circle cx="12" cy="12" r="9"/>',
    forum:'<path d="M4 5h16v11H9l-5 4z"/>',
    daily:'<path d="M13 2L4 14h7l-1 8 9-12h-7z"/>',
    lib:'<path d="M4 5h4v15H4zM10 5h4v15h-4zM16.5 6l3.5-1 3 14-3.5 1z"/>',
    tip:'<path d="M9 18h6M10 21h4M12 3a6 6 0 00-4 10.5c.7.7 1 1.5 1 2.5h6c0-1 .3-1.8 1-2.5A6 6 0 0012 3z"/>'};
  function examDate(){return get('exam-end',DEFAULT_EXAM)}
  function daysLeft(){var d=new Date(examDate()+(examDate().length<=10?'T09:00:00':''));return Math.max(0,Math.ceil((d-new Date())/864e5))}
  function seed(){
    var n=[{id:'n1',k:'exam',t:'Exams are coming up',x:'__EXAM__',a:'Today'},
      {id:'n2',k:'forum',t:'New reply in MTH 101',x:'Tunde answered your question about limits.',a:'2h ago'},
      {id:'n3',k:'lib',t:'New past questions added',x:'PHY 101 (2023/2024 session) is now in the Library.',a:'Yesterday'},
      {id:'n4',k:'daily',t:'Time for a focus session',x:'A 25-minute session today keeps your streak going.',a:'Yesterday'},
      {id:'n5',k:'tip',t:'Try a quiz with StudyBuddy',x:'Ask StudyBuddy to quiz you on a course you are enrolled in.',a:'2 days ago'},
      {id:'n6',k:'tip',t:'Welcome to StudyHub',x:'Enroll in your courses to see them on your dashboard.',a:'3 days ago'}];
    return n.map(function(i){i.read=false;return i});
  }
  var notifs;try{notifs=JSON.parse(get('notifs','null'))}catch(e){notifs=null}
  if(!Array.isArray(notifs)){notifs=seed();put('notifs',JSON.stringify(notifs))}
  function saveN(){put('notifs',JSON.stringify(notifs))}
  function allowed(n){return get('nt-'+n.k,'1')==='1'||n.k==='tip'}
  function badge(){var c=notifs.filter(function(n){return !n.read&&allowed(n)}).length;dot.hidden=!c;dot.textContent=c>9?'9+':c;bell.setAttribute('aria-label',c?'Notifications, '+c+' unread':'Notifications')}
  function renderN(){
    var l=$('nList');l.textContent='';var list=notifs.filter(allowed);
    $('nRead').style.display=list.length?'':'none';
    if(!list.length){l.innerHTML='<div class="empty"><span class="tile">'+'<svg class="ic" viewBox="0 0 24 24" aria-hidden="true"><path d="M6 16V10a6 6 0 0112 0v6l2 2H4zM10 21h4"/></svg>'+'</span><h3>You are all caught up</h3><p>New notifications will show up here.</p></div>';return}
    list.forEach(function(n){
      var b=document.createElement('button');b.type='button';b.className='nt'+(n.read?'':' unread');
      var x=n.x==='__EXAM__'?(daysLeft()+' days to go until exams start. Make a revision plan with StudyBuddy.'):n.x;
      b.innerHTML='<span class="ti"><svg class="ic" viewBox="0 0 24 24" aria-hidden="true">'+ICON[n.k]+'</svg></span><span><b></b><span></span><small></small></span>';
      var p=b.querySelectorAll('b,span span,small');p[0].textContent=n.t;p[1].textContent=x;p[2].textContent=n.a;
      b.onclick=function(){n.read=true;saveN();badge();renderN()};
      l.append(b);
    });
  }
  $('nRead').onclick=function(){notifs.forEach(function(n){n.read=true});saveN();badge();renderN()};
  badge();
  /* settings */
  function applyName(){var n=get('name','');if(!n)return;var b=document.querySelector('.user summary b'),i=document.querySelector('.user summary i');
    if(b)b.textContent=n;if(i)i.textContent=n.charAt(0).toUpperCase()}
  applyName();
  function setTheme(t){root.dataset.theme=t;put('theme',t);[].forEach.call(document.querySelectorAll('[data-th]'),function(b){b.classList.toggle('on',b.dataset.th===t)})}
  function loadS(){
    $('sName').value=get('name','');$('sLevel').value=get('level','100 Level');$('sExam').value=examDate().slice(0,10);
    setTheme(root.dataset.theme==='dark'?'dark':'light');
    [].forEach.call(document.querySelectorAll('[data-n]'),function(c){c.checked=get('nt-'+c.dataset.n,'1')==='1'});
  }
  $('sName').oninput=function(){put('name',this.value.trim());if(this.value.trim())applyName()};
  $('sName').onchange=function(){if(!this.value.trim()){try{localStorage.removeItem('name')}catch(e){}toast('Name cleared. Reload to see Guest again.')}else toast('Saved')};
  $('sLevel').onchange=function(){put('level',this.value);toast('Saved')};
  $('sExam').onchange=function(){if(!this.value)return;put('exam-end',this.value);window.EXAM_END=this.value+'T09:00:00+01:00';renderN();toast('Exam date updated')};
  [].forEach.call(document.querySelectorAll('[data-th]'),function(b){b.onclick=function(){setTheme(b.dataset.th)}});
  [].forEach.call(document.querySelectorAll('[data-n]'),function(c){c.onchange=function(){put('nt-'+c.dataset.n,c.checked?'1':'0');badge();toast(c.checked?'Turned on':'Turned off')}});
  $('sReset').onclick=function(){
    };
  var th=$('theme');if(th)th.addEventListener('click',function(){setTimeout(function(){[].forEach.call(document.querySelectorAll('[data-th]'),function(b){b.classList.toggle('on',b.dataset.th===root.dataset.theme)})},0)});
  /* account popover */
  var ud=document.querySelector('details.user');
  if(ud){[].forEach.call(ud.querySelectorAll('[data-pop]'),function(b){b.onclick=function(){ud.open=false;(b.dataset.pop==='set'?gear:bell).click()}});
    document.addEventListener('click',function(e){if(ud.open&&!ud.contains(e.target))ud.open=false});
    ud.addEventListener('keydown',function(e){if(e.key==='Escape'&&ud.open){ud.open=false;ud.querySelector('summary').focus();e.stopPropagation()}})}
  /* StudyBuddy card button */
  var bb=document.querySelector('.buddy-body button');
  if(bb)bb.onclick=function(){var t=$('t');if(t&&document.querySelector('.chat')){t.focus();document.querySelector('.chat').scrollIntoView({block:'nearest'})}else location.href='studybuddy.html'};
})();
