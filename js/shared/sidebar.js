/* Sidebar collapse, theme icon & nav metadata: remembers your choice on every page */
(function(){
  var root=document.documentElement,t=document.getElementById('collapse');
  function set(c){
    root.classList.toggle('collapsed',c);
    t.setAttribute('aria-expanded',!c);
    t.setAttribute('aria-label',c?'Expand sidebar':'Collapse sidebar');t.title=c?'Expand sidebar':'Collapse sidebar';
    [].forEach.call(document.querySelectorAll('#side nav a'),function(a){if(c)a.title=a.textContent.trim();else a.removeAttribute('title')});
    try{localStorage.setItem('sidebar',c?'collapsed':'open')}catch(e){}
  }
  t.onclick=function(e){e.stopPropagation();set(!root.classList.contains('collapsed'))};
  set(root.classList.contains('collapsed'));

  /* Keep theme icon synced: sun in dark mode (switch to light), moon in light mode (switch to dark) */
  var SUN='<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M4.93 19.07l1.41-1.41M17.66 6.34l1.41-1.41"/>';
  var MOON='<path d="M20 14A8 8 0 1110 4a7 7 0 0010 10z"/>';
  var th=document.getElementById('theme');
  function syncThemeIcon(){
    if(!th)return;
    var ic=th.querySelector('svg');
    if(ic)ic.innerHTML=root.dataset.theme==='dark'?SUN:MOON;
  }
  syncThemeIcon();
  if(window.MutationObserver){
    new MutationObserver(syncThemeIcon).observe(root,{attributes:true,attributeFilter:['data-theme']});
  }

  /* Populate sidebar metadata (enrolled courses count & CGPA) */
  function paintMeta(courses,cgpa){
    var cc=document.getElementById('nav-courses-count'),cg=document.getElementById('nav-cgpa');
    if(cc)cc.textContent=courses>0?String(courses):'';
    if(cg)cg.textContent=cgpa!=null?Number(cgpa).toFixed(2):'';
  }
  try{
    var cachedEn=JSON.parse(localStorage.getItem('enrolled')||'[]');
    var cachedCg=localStorage.getItem('cgpa');
    paintMeta(Array.isArray(cachedEn)?cachedEn.length:0,cachedCg!=null&&cachedCg!==''?Number(cachedCg):null);
  }catch(e){}
  if(window.SH&&SH.ready){
    SH.ready.then(function(d){paintMeta(d.enrolled?d.enrolled.length:0,d.cgpa)});
  }

  /* Dismissible Meet StudyBuddy AI promo card (persists for current session only) */
  var buddy=document.getElementById('buddy'),buddyX=document.getElementById('buddy-x');
  if(buddy){
    try{if(sessionStorage.getItem('buddy-dismissed')==='1')buddy.hidden=true}catch(e){}
    if(buddyX)buddyX.addEventListener('click',function(e){
      e.stopPropagation();
      buddy.hidden=true;
      try{sessionStorage.setItem('buddy-dismissed','1')}catch(err){}
    });
  }
})();
