/* Library page */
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

  /* ---- Sample resources: replace with your own. Add url:'files/name.pdf' to make Download give the real file ---- */
  var R=[];
  var tab='';
  var DL='<svg class="ic" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 4v11M7 11l5 5 5-5M5 20h14"/></svg>';
  function fname(r,ext){return (r.code+' '+r.type).replace(/[^A-Za-z0-9]+/g,'-')+'.'+ext}
  function draw(){
    var q=$('q').value.trim().toLowerCase(),l=$('lvl').value;
    var rows=R.filter(function(r){return(!tab||r.type===tab)&&(!l||r.code.split(' ')[1][0]===l)&&(r.code+' '+r.title).toLowerCase().indexOf(q)>-1});
    $('list').innerHTML=rows.map(function(r){var i=R.indexOf(r);
      return '<div class="item"><span class="pdf">PDF</span><div><b>'+r.code+' · '+r.type+'</b><small>'+r.title+(r.path?'':' · Sample file')+'</small></div><button type="button" class="ghost dl" data-i="'+i+'" aria-label="Download '+r.code+' '+r.type+'">'+DL+'Download</button></div>'}).join('')
      ||'<div class="empty"><span class="tile"><svg class="ic" viewBox="0 0 24 24" aria-hidden="true"><circle cx="11" cy="11" r="7"/><path d="M20 20l-4-4"/></svg></span><h3>No matching resources</h3><p>Try another search, tab or level.</p></div>';
  }
  $('tabs').onclick=function(e){var b=e.target.closest('button');if(!b)return;tab=b.dataset.v;[].forEach.call(this.children,function(x){x.setAttribute('aria-pressed',x===b)});draw()};
  /* Download: uses the real file when r.url is set, otherwise a small sample file so the button works while testing */
  $('list').onclick=function(e){var b=e.target.closest('button.dl');if(!b)return;var r=R[+b.dataset.i],a=document.createElement('a'),u;
    if(r.path){var ext=(r.path.split('.').pop()||'pdf').toLowerCase();
      db.storage.from('library').createSignedUrl(r.path,120,{download:fname(r,ext)}).then(function(x){
        if(x.error||!x.data){alert('Could not download this file. Check your internet and try again.');return}
        location.assign(x.data.signedUrl)});}
    else{u=URL.createObjectURL(new Blob([r.code+' - '+r.title+'\n'+r.type+'\n\nThis is a sample file. Add the real document to the Library to replace it.\n'],{type:'text/plain'}));a.href=u;a.download=fname(r,'txt')}
    if(u){document.body.append(a);a.click();a.remove();setTimeout(function(){URL.revokeObjectURL(u)},1000)}
    b.classList.add('done');b.lastChild.textContent='Downloaded';setTimeout(function(){b.classList.remove('done');b.lastChild.textContent='Download'},1800)};
  $('q').oninput=$('lvl').onchange=draw;draw();
  SH.ready.then(function(){
    if(!window.db)return;
    db.from('library_resources').select('course_code,title,type,file_path').order('course_code').then(function(r){
      if(r.error){alert('Could not load the Library. Check your internet and reload.');return}
      R=r.data.map(function(x){return{code:x.course_code,title:x.title,type:x.type,path:x.file_path}});draw()});
  });
})();
