/* ---- 3D Rotating Card Stage ---- */
(function(){
  var stage=document.getElementById('stage'),ring=document.getElementById('ring');
  if(!stage||!ring)return;
  var base=[].slice.call(ring.querySelectorAll('.card'));
  var SLOTS=16, STEP=360/SLOTS;
  var RATE=9.4;
  var DIR=-1;
  for(var k=base.length;k<SLOTS;k++){var c=base[k%base.length].cloneNode(true);c.setAttribute('aria-hidden','true');ring.appendChild(c)}
  var cards=[].slice.call(ring.querySelectorAll('.card'));
  var still=window.matchMedia&&window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var angle=-2*STEP, last=null, paused=false, R=700, cs=.85, sc=1;
  function size(){
    var w=stage.clientWidth;
    cs=Math.max(.62,Math.min(1,w/1771));
    sc=Math.max(.62,Math.min(1,w/1440));
    R=805*cs;
    stage.style.perspective=(R*3.44)+'px';
    ring.style.transform='translateZ('+(-R)+'px)';
  }
  function place(){
    for(var i=0;i<SLOTS;i++){
      var th=((i*STEP+angle)%360+540)%360-180;
      var a=Math.abs(th);
      cards[i].style.transform='rotateY('+th+'deg) translateZ('+R+'px) scale('+sc+')';
      cards[i].style.opacity=a<62?1:Math.max(0,1-(a-62)/30);
      cards[i].style.pointerEvents=a<70?'auto':'none';
    }
  }
  function tick(ts){
    if(last===null)last=ts;
    var dt=Math.min(.05,(ts-last)/1000);last=ts;
    if(!paused&&!still)angle+=DIR*RATE*dt;
    place();
    requestAnimationFrame(tick);
  }
  stage.addEventListener('mouseenter',function(){paused=true});
  stage.addEventListener('mouseleave',function(){paused=false});
  window.addEventListener('resize',function(){size();place()});
  size();place();
  requestAnimationFrame(tick);
})();

/* ---- Level tabs: the bookshelf ---- */
(function(){
  var L=[
   ["100 level","MTH 101:Elementary Mathematics","PHY 102:General Physics","CHM 101:General Chemistry","GST 101:Use of English","BIO 101:General Biology"],
   ["200 level","MTH 201:Mathematical Methods","PHY 203:Waves and Optics","EEE 201:Circuit Theory","CSC 201:Programming","MEE 203:Engineering Drawing"],
   ["300 level","MEE 301:Thermodynamics","EEE 311:Electronics","CSC 305:Data Structures","CVE 303:Structures","MTH 301:Numerical Analysis"],
   ["400 level","SIWES:Industrial Training","MEE 401:Machine Design","EEE 405:Control Systems","CSC 403:Software Engineering","CVE 401:Soil Mechanics"],
   ["Final year","PROJECT:Final Year Project","MEE 501:Heat Transfer","EEE 503:Power Systems","CVE 505:Water Resources","CSC 501:Artificial Intelligence"]
  ];
  var C=["#8E2F1C","#1F3F7A","#1F5445","#C4581D","#3B2A4F"],H=[262,288,246,274,256],W=[62,74,56,68,60];
  var tabs=document.querySelectorAll('#tabs .tab'),pin=document.getElementById('panelIn');
  if(!tabs.length||!pin)return;
  function draw(i){
    var books=L[i].slice(1).map(function(s){return s.split(':')});
    pin.innerHTML='<div class="case">'+books.map(function(b,n){return '<button class="bk" style="--c:'+C[n]+';--h:'+H[n]+'px;--w:'+W[n]+'px" aria-label="'+b[0]+', '+b[1]+'"><b>'+b[0]+'</b><span>'+b[1]+'</span></button>'}).join('')+'</div><div class="open" aria-live="polite"></div>';
    var btns=pin.querySelectorAll('.bk'),open=pin.querySelector('.open');
    function pick(n){
      btns.forEach(function(x,k){x.setAttribute('aria-pressed',k===n)});open.innerHTML='<div class="page"><small>'+L[i][0]+'</small><h3>'+books[n][0]+'</h3><p>'+books[n][1]+'</p></div><div class="page"><ul><li>Past questions</li><li>Lecture notes and handouts</li><li>Timed CBT practice</li></ul><a class="btn btn-orange" href="signup.html">Get this course</a></div>';open.classList.remove('flip');void open.offsetWidth;open.classList.add('flip');}btns.forEach(function(x,n){x.addEventListener('click',function(){pick(n)})});pick(0);
  }
  tabs.forEach(function(b){b.addEventListener('click',function(){
    tabs.forEach(function(x){x.setAttribute('aria-selected','false')});b.setAttribute('aria-selected','true');draw(+b.dataset.i);
  })});draw(0);
})();

/* ---- Accordions ---- */
document.querySelectorAll('.acc-head').forEach(function(h){
  h.addEventListener('click',function(){
    var a=h.parentElement,o=a.classList.toggle('open');
    document.querySelectorAll('.acc').forEach(function(x){
      if(x!==a){x.classList.remove('open');var bh=x.querySelector('.acc-head');bh.setAttribute('aria-expanded','false');}
    });
    h.setAttribute('aria-expanded',o);
  });
});

/* ---- Hamburger menu ---- */
(function(){
  var burger=document.querySelector('.burger');
  var nav=document.getElementById('navLinks');
  var navIn=document.querySelector('.nav-in');
  if(!burger||!nav)return;
  function setOpen(open){
    nav.classList.toggle('show',open);
    burger.setAttribute('aria-expanded',String(open));
    nav.setAttribute('aria-expanded',String(open));
    burger.setAttribute('aria-label',open?'Close menu':'Open menu');
  }
  burger.addEventListener('click',function(e){
    e.stopPropagation();
    setOpen(!nav.classList.contains('show'));
  });
  nav.querySelectorAll('a').forEach(function(a){
    a.addEventListener('click',function(){setOpen(false)});
  });
  document.addEventListener('click',function(e){
    if(nav.classList.contains('show')&&navIn&&!navIn.contains(e.target))setOpen(false);
  });
  document.addEventListener('keydown',function(e){
    if(e.key==='Escape'&&nav.classList.contains('show')){setOpen(false);burger.focus()}
  });
})();

/* ---- Card animations: "What you get" and "How it works" ---- */
(function(){
  if(!('IntersectionObserver' in window)||matchMedia('(prefers-reduced-motion: reduce)').matches)return;
  var LOOP=7000;
  function build(card,demo){
    var timers=[],undo=[];
    var t={at:function(ms,fn){t.list.push([ms,fn])},list:[],show:function(el,ms){if(!el)return;el.classList.add('st');undo.push(function(){el.classList.remove('on')});t.at(ms,function(){el.classList.add('on')})},cls:function(el,name,ms){undo.push(function(){el.classList.remove(name)});t.at(ms,function(){el.classList.add(name)})},tap:function(el,ms){t.cls(el,'press',ms);t.at(ms+180,function(){el.classList.remove('press')})},reset:function(fn){undo.push(fn);fn()}};
    demo(card,t);
    function play(){undo.forEach(function(f){f()});timers=t.list.map(function(x){return setTimeout(x[1],x[0])});timers.push(setTimeout(play,LOOP));}
    return {start:play,stop:function(){timers.forEach(clearTimeout);timers=[]}};
  }
  function cursor(box,t,from,to,ms){var c=document.createElement('span');c.className='cur';c.innerHTML='<svg viewBox="0 0 24 24" fill="#14120F" stroke="#fff" stroke-width="1.6"><path d="M5 3l15 9-7 1.5L9.500 20z"/></svg>';box.appendChild(c);function put(p){c.style.left=p[0]+'px';c.style.top=p[1]+'px'}t.reset(function(){c.style.opacity=0;c.classList.remove('tap');put(from)});t.at(ms,function(){c.style.opacity=1;put(to)});t.at(ms+800,function(){c.classList.add('tap')});t.at(ms+1000,function(){c.classList.remove('tap')});t.at(ms+1900,function(){c.style.opacity=0});}
  function all(el,q){return [].slice.call(el.querySelectorAll(q))}
  function each(list,t,start,gap){list.forEach(function(el,i){t.show(el,start+i*gap)})}
  var feats=[
    function(c,t){var vz=c.querySelector('.fz-vz'),time=c.querySelector('.fz-m b.fz-a'),opts=all(c,'.fz-opt'),ok=opts[1];each(opts,t,300,150);t.reset(function(){ok.classList.remove('ok');ok.textContent='B';time.textContent='14:59'});for(var i=1;i<7;i++)(function(n){t.at(n*1000,function(){time.textContent='14:'+(59-n)})})(i);cursor(vz,t,[300,190],[276,124],1500);t.at(2400,function(){ok.classList.add('ok');ok.textContent='B Correct'});},
    function(c,t){var bubbles=all(c,'.fz-m .fz-a > i.fz-a');t.show(c.querySelector('.fz-live'),300);t.show(bubbles[0],900);t.show(bubbles[1],1900);t.show(c.querySelector('.fz-dots'),2800);},
    function(c,t){var rows=all(c,'.fz-m > div.fz-a'),bell=c.querySelector('svg.fz-vz > svg, .fz-vz > svg');t.show(rows[1],400);t.show(rows[2],1400);t.show(c.querySelector('.fz-cal'),2100);t.show(bell,2500);t.cls(bell,'ring-bell',2900);},
    function(c,t){all(c,'.fz-vz .fz-m').forEach(function(m,i){t.show(m,300+i*350);var bar=document.createElement('span');bar.className='dl-bar';bar.innerHTML='<i></i>';m.appendChild(bar);var label=m.querySelector('.fz-dl').lastChild;t.reset(function(){label.textContent='Download'});t.at(1500+i*700,function(){label.textContent='Downloading…'});t.cls(bar.firstChild,'on',1500+i*700);t.at(3200+i*700,function(){label.innerHTML='Downloaded <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" style="vertical-align:-2px" aria-hidden="true"><path d="M20 6 9 17l-5-5"/></svg>'});});},
    function(c,t){var vz=c.querySelector('.fz-vz'),btn=c.querySelector('.tutor-btn');each([c.querySelector('.tutor-tags'),c.querySelector('.tutor-rate'),c.querySelector('.tutor-on'),btn],t,400,350);cursor(vz,t,[420,200],[286,148],2100);t.tap(btn,2900);t.reset(function(){btn.textContent='Book 1-on-1'});t.at(3100,function(){btn.innerHTML='Booked <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" style="vertical-align:-2px" aria-hidden="true"><path d="M20 6 9 17l-5-5"/></svg>'});}
  ];
  var flows=[
    function(c,t){var field=c.querySelector('.field'),full=field.textContent,q='MTH 201';t.reset(function(){field.textContent=full});q.split('').forEach(function(_,i){t.at(500+i*180,function(){field.textContent=q.slice(0,i+1)})});each(all(c,'.row'),t,2000,350);t.tap(c.querySelector('.mini-btn'),4000);},
    function(c,t){each(all(c,'.bubble'),t,500,1100)},
    function(c,t){var num=c.querySelector('.big-num'),bar=c.querySelector('.bar i'),done=all(c,'.step.done');t.reset(function(){num.textContent='0%';bar.style.width='0%';done.forEach(function(d){d.classList.remove('done')})});for(var i=1;i<=36;i++)(function(v){t.at(400+v*55,function(){num.textContent=v*2+'%';bar.style.width=v*2+'%'})})(i);done.forEach(function(d,i){t.at(1200+i*900,function(){d.classList.add('done')})});t.show(c.querySelector('.row'),2800);t.tap(c.querySelector('.mini-btn'),4200);}
  ];
  var runs=new Map();
  var io=new IntersectionObserver(function(entries){entries.forEach(function(e){var r=runs.get(e.target);if(e.isIntersecting&&!r.live){r.live=true;e.target.classList.add('in');r.start()}else if(!e.isIntersecting&&r.live){r.live=false;r.stop()}})},{threshold:.25});
  function wire(list,demos){list.forEach(function(el,i){el.classList.add('rv');el.style.transitionDelay=(i%3)*.15+'s';el.addEventListener('transitionend',function(){el.style.transitionDelay='0s'});runs.set(el,build(el,demos[i]));io.observe(el);})}
  wire(all(document,'#products .feat'),feats);
  wire(all(document,'#how .flow-step'),flows);
})();

/* ---- Faculty -> Department -> Level cascade ---- */
(function(){
  var DATA={
    "Faculty of Engineering":{
      "Electrical/Electronic Engineering":["100 Level","200 Level","300 Level","400 Level","500 Level"],
      "Mechanical Engineering":["100 Level","200 Level","300 Level","400 Level","500 Level"],
      "Civil Engineering":["100 Level","200 Level","300 Level","400 Level","500 Level"],
      "Computer Engineering":["100 Level","200 Level","300 Level","400 Level","500 Level"]
    },
    "Faculty of Science":{
      "Computer Science":["100 Level","200 Level","300 Level","400 Level"],
      "Physics":["100 Level","200 Level","300 Level","400 Level"],
      "Mathematics":["100 Level","200 Level","300 Level","400 Level"],
      "Chemistry":["100 Level","200 Level","300 Level","400 Level"]
    },
    "Faculty of Agriculture":{
      "Agricultural Economics":["100 Level","200 Level","300 Level","400 Level","500 Level"],
      "Crop Science":["100 Level","200 Level","300 Level","400 Level","500 Level"],
      "Animal Science":["100 Level","200 Level","300 Level","400 Level","500 Level"]
    },
    "Faculty of Management Sciences":{
      "Accounting":["100 Level","200 Level","300 Level","400 Level"],
      "Business Administration":["100 Level","200 Level","300 Level","400 Level"],
      "Economics":["100 Level","200 Level","300 Level","400 Level"]
    }
  };
  var facEl=document.getElementById('faculty');
  var depEl=document.getElementById('department');
  var lvlEl=document.getElementById('level');
  var descEl=document.getElementById('sel-desc');
  var detailEl=document.getElementById('sel-detail');
  var goEl=document.getElementById('go-btn');
  if(!facEl||!depEl||!lvlEl||!descEl||!detailEl||!goEl)return;
  function resetDep(){depEl.innerHTML='<option>Select Department</option>';depEl.disabled=true;depEl.selectedIndex=0;}
  function resetLvl(){lvlEl.innerHTML='<option>Select Level</option>';lvlEl.disabled=true;lvlEl.selectedIndex=0;}
  function clearSel(){descEl.textContent='--';detailEl.textContent='';goEl.disabled=true;}
  Object.keys(DATA).forEach(function(f){var o=document.createElement('option');o.value=f;o.textContent=f;facEl.appendChild(o);});
  facEl.addEventListener('change',function(){
    resetLvl();clearSel();
    var f=this.value;
    if(f&&f!=='Select Faculty'){
      depEl.disabled=false;
      Object.keys(DATA[f]).forEach(function(d){var o=document.createElement('option');o.value=d;o.textContent=d;depEl.appendChild(o);});
    }else{
      resetDep();
    }
  });
  depEl.addEventListener('change',function(){
    clearSel();
    var f=facEl.value,d=this.value;
    if(d&&d!=='Select Department'){
      lvlEl.disabled=false;
      DATA[f][d].forEach(function(l){var o=document.createElement('option');o.value=l;o.textContent=l;lvlEl.appendChild(o);});
    }else{
      resetLvl();
    }
  });
  lvlEl.addEventListener('change',function(){
    var f=facEl.value,d=depEl.value,l=this.value;
    if(f&&d&&l&&f!=='Select Faculty'&&d!=='Select Department'&&l!=='Select Level'){
      descEl.textContent=f+' > '+d+' > '+l;
      detailEl.textContent='';
      goEl.disabled=false;
    }else{
      descEl.textContent='--';detailEl.textContent='';goEl.disabled=true;
    }
  });
  goEl.addEventListener('click',function(){
    if(!goEl.disabled){
      location.href='#levels';
    }
  });
})();
