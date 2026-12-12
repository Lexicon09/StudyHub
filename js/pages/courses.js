/* Courses page */
(function(){
  var $=function(i){return document.getElementById(i)},root=document.documentElement;
  try{if(localStorage.getItem('theme')==='dark')root.dataset.theme='dark'}catch(e){}
  $('theme').onclick=function(){
    var t=root.dataset.theme==='dark'?'light':'dark';root.dataset.theme=t;
    try{localStorage.setItem('theme',t)}catch(e){}
  };
  function menu(o){document.body.classList.toggle('open',o);$('menu').setAttribute('aria-expanded',o)}
  $('menu').onclick=function(e){e.stopPropagation();menu(true)};
  document.addEventListener('click',function(e){if(!$('side').contains(e.target))menu(false)});
  document.addEventListener('keydown',function(e){if(e.key==='Escape')menu(false)});
  $('buddy-x').onclick=function(e){e.stopPropagation();$('buddy').hidden=true};

  /* ---- Courses: replace this sample list with your real data ---- */
  var C=[],COLORS={};
  var ICO={book:'<svg class="ic" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 6c-2-1.5-5-2-8-1v14c3-1 6-.5 8 1 2-1.5 5-2 8-1V5c-3-1-6-.5-8 1zm0 0v14"/></svg>',search:'<svg class="ic" viewBox="0 0 24 24" aria-hidden="true"><circle cx="11" cy="11" r="7"/><path d="M20 20l-4-4"/></svg>'};
  /* lessons available per course: update when you add a course to course.html */
  var LESSONS={};
  var enrolled=[],cp={},view='all',page=1,PER=8;
  function pct(c){var p=cp[c];return p&&p.total?Math.round(p.done/p.total*100):0}
  function draw(){
    var q=$('q').value.trim().toLowerCase(),sort=$('sort').value,status=$('status').value,lvl=$('lvl').value;

    var items=C.filter(function(c){
      var mine=enrolled.indexOf(c.code)>-1;
      if(view==='mine'&&!mine)return false;
      /* enrolled courses are in progress until every lesson is marked complete */
      if(status==='progress'&&(!mine||pct(c.code)===100))return false;
      if(status==='done'&&!(mine&&pct(c.code)===100))return false;
      if(lvl&&c.level!=lvl)return false;
      return (c.code+' '+c.dept+' '+c.school).toLowerCase().indexOf(q)>-1;
    }).sort(function(a,b){
      if(sort==='level')return a.level-b.level||a.code.localeCompare(b.code);
      return (sort==='za'?-1:1)*a.code.localeCompare(b.code);
    });
    var pages=Math.max(1,Math.ceil(items.length/PER));page=Math.min(page,pages);
    var from=(page-1)*PER,shown=items.slice(from,from+PER);
    $('c-mine').textContent=enrolled.length;$('c-all').textContent=C.length;
    $('list').innerHTML=shown.length?'<div class="cards">'+shown.map(function(c){
      var on=enrolled.indexOf(c.code)>-1,col=COLORS[c.code.slice(0,3)];
      var thumb=window.SH_COURSE_THUMB?window.SH_COURSE_THUMB(c.code):'';
      var coverHtml=thumb?'<img class="cover-img" src="'+thumb+'" alt="" width="480" height="360" loading="lazy">':c.code.slice(0,3);
      return '<article class="panel"><div class="cover" style="background:linear-gradient(135deg,'+col+',#16120E)">'+coverHtml+'<span>'+c.level+'L</span><span>3 Units</span></div><div class="well info"><small>'+(LESSONS[c.code]?LESSONS[c.code]+' lessons':'Lessons coming soon')+'</small><h3>'+c.code+'</h3><small>'+c.school+'</small><small>'+c.dept+'</small>'+(on?'<div class="pbar" aria-label="'+pct(c.code)+'% complete"><i style="width:'+pct(c.code)+'%"></i></div><small>'+pct(c.code)+'% complete</small><div class="act"><a class="go" href="course.html?c='+encodeURIComponent(c.code)+'">'+(pct(c.code)===100?'Review course':pct(c.code)?'Continue':'View course')+'</a><button type="button" class="un" data-code="'+c.code+'" aria-label="Unenroll from '+c.code+'">Unenroll</button></div>':'<div class="act"><button type="button" class="enr" data-code="'+c.code+'">Enroll now</button><a class="det" href="course.html?c='+encodeURIComponent(c.code)+'">Details</a></div>')+'</div></article>';
    }).join('')+'</div>'
    :'<div class="nothing empty"><span class="tile">'+(view==='mine'&&!enrolled.length?ICO.book:ICO.search)+'</span>'+
      (view==='mine'&&!enrolled.length?'<h3>No courses yet</h3><p>Browse the course catalogue to get started.</p><button type="button" class="btn" id="browse">Browse courses →</button>':'<h3>No matching courses</h3><p>Try another search or filter.</p>')+'</div>';
    var nums='';for(var i=1;i<=pages;i++)nums+='<button type="button" data-p="'+i+'"'+(i===page?' aria-current="page"':'')+'>'+i+'</button>';
    $('pager').innerHTML=pages>1?'<span>Showing '+(from+1)+' to '+(from+shown.length)+' of '+items.length+' results</span><div><button type="button" data-p="'+(page-1)+'"'+(page===1?' disabled':'')+'>‹ Prev</button>'+nums+'<button type="button" data-p="'+(page+1)+'"'+(page===pages?' disabled':'')+'>Next ›</button></div>':'';
  }
  function press(box,v){[].forEach.call(box.children,function(b){b.setAttribute('aria-pressed',b.dataset.v===v)})}
  function show(v){view=v;page=1;press($('tabs'),v);draw()}
  $('tabs').onclick=function(e){var b=e.target.closest('button');if(b)show(b.dataset.v)};
  $('q').oninput=$('sort').onchange=$('status').onchange=$('lvl').onchange=function(){page=1;draw()};
  $('pager').onclick=function(e){var b=e.target.closest('button');if(b){page=+b.dataset.p;draw();$('tabs').scrollIntoView()}};
  $('list').onclick=function(e){
    var b=e.target.closest('button');if(!b)return;
    if(b.id==='browse')return show('all');
    var code=b.dataset.code;if(!code)return;
    if(b.classList.contains('un'))sbConfirm({title:'Unenroll from '+code+'?',text:'The course will leave My courses and you will leave its course group. Your progress is kept if you enroll again.',ok:'Unenroll',danger:true,icon:'out'}).then(function(y){if(y)SH.unenroll(code).then(draw)});
    else sbConfirm({title:'Enroll in '+code+'?',text:'The course will be added to My courses and you can start learning right away.',ok:'Enroll',icon:'book'}).then(function(y){if(y)SH.enroll(code).then(draw)});
  };
  SH.ready.then(function(d){enrolled=d.enrolled;cp=d.cp;COLORS=d.colors;
    C=d.catalog.map(function(c){return{code:c.code,school:c.school,dept:c.dept,level:c.level,topics:c.topics}});
    d.catalog.forEach(function(c){if(c.lessons)LESSONS[c.code]=c.lessons});draw()});
})();
