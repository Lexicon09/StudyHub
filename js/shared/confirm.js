/* Shared: confirmation dialog. sbConfirm({title,text,ok,cancel,danger,icon}) returns a Promise that resolves true or false. */
(function(){
  var ICONS={warn:'<path d="M12 4l9 16H3zM12 10v4M12 17v.5"/>',out:'<path d="M15 4h4v16h-4M10 8l-4 4 4 4M6 12h10"/>',trash:'<path d="M4 7h16M9 7V4h6v3M6 7l1 13h10l1-13"/>',join:'<circle cx="10" cy="8" r="4"/><path d="M3 20a7 7 0 0114 0M19 8v6M16 11h6"/>',book:'<path d="M12 6c-2-1.5-5-2-8-1v14c3-1 6-.5 8 1 2-1.5 5-2 8-1V5c-3-1-6-.5-8 1zm0 0v14"/>'};
  var box,res,last;
  function make(){box=document.createElement('div');box.className='cf';box.hidden=true;
    box.innerHTML='<div class="cf-box" role="alertdialog" aria-modal="true" aria-labelledby="cfT" aria-describedby="cfP"><div class="cf-ic"></div><h3 id="cfT"></h3><p id="cfP"></p><div class="cf-row"><button type="button" class="cf-no"></button><button type="button" class="cf-ok"></button></div></div>';
    document.body.append(box);
    box.querySelector('.cf-no').onclick=function(){done(false)};box.querySelector('.cf-ok').onclick=function(){done(true)};
    box.addEventListener('mousedown',function(e){if(e.target===box)done(false)});
    box.addEventListener('keydown',function(e){
      if(e.key==='Escape'){e.preventDefault();e.stopPropagation();done(false)}
      if(e.key==='Tab'){var b=[box.querySelector('.cf-no'),box.querySelector('.cf-ok')],i=b.indexOf(document.activeElement);e.preventDefault();b[(i+(e.shiftKey?-1:1)+2)%2].focus()}},true)}
  function done(v){if(!res)return;var r=res;res=null;box.hidden=true;if(last&&last.focus&&document.contains(last))last.focus();r(v)}
  window.sbConfirm=function(o){
    if(!box)make();if(res)done(false);last=document.activeElement;
    box.classList.toggle('danger',!!o.danger);
    box.querySelector('.cf-ic').innerHTML='<svg class="ic" viewBox="0 0 24 24" aria-hidden="true">'+(ICONS[o.icon]||ICONS.warn)+'</svg>';
    box.querySelector('h3').textContent=o.title;box.querySelector('p').textContent=o.text||'';
    box.querySelector('.cf-no').textContent=o.cancel||'Cancel';box.querySelector('.cf-ok').textContent=o.ok||'Confirm';
    box.hidden=false;box.querySelector('.cf-no').focus();
    return new Promise(function(ok){res=ok})};
  /* log out */
  var lo=document.querySelector('.dr-foot a[href="login.html"]');
  if(lo)lo.addEventListener('click',function(e){e.preventDefault();sbConfirm({title:'Log out?',text:'You will need to log in again to see your account. Your progress on this device is kept.',ok:'Log out',icon:'out'}).then(function(y){if(y)location.href='login.html'})});
  /* reset data */
  var rs=document.getElementById('sReset');
  if(rs)rs.onclick=function(){sbConfirm({title:'Reset all your data?',text:'This clears your enrolled courses, progress, chats, goals, CGPA and settings on this device. It cannot be undone.',ok:'Reset data',danger:true,icon:'trash'}).then(function(y){if(y){try{localStorage.clear()}catch(e){}location.reload()}})};
})();
