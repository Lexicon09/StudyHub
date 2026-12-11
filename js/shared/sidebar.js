/* Sidebar collapse: remembers your choice on every page */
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
})();
