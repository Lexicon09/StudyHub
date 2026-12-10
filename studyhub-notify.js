/* Real notifications for the bell. Loaded by supabase-config.js. */
(function(){
  var list=document.getElementById('nList'),bell=document.getElementById('bell'),
      dot=document.getElementById('bdot'),all=document.getElementById('nRead');
  if(!list||!bell||!dot||!all||!window.db)return;
  var rows=[],state='loading',open=bell.onclick;
  var ICON={forum:'<path d="M4 5h16v11H9l-5 4z"/>',lib:'<path d="M4 5h4v15H4zM10 5h4v15h-4zM16.5 6l3.5-1 3 14-3.5 1z"/>'};
  function on(k){try{return localStorage.getItem('nt-'+k)!=='0'}catch(e){return true}}
  function shown(){return rows.filter(function(n){return on(n.kind)})}
  function ago(iso){
    var m=Math.floor((Date.now()-Date.parse(iso))/60000);
    if(m<1)return 'Just now';if(m<60)return m+'m ago';if(m<1440)return Math.floor(m/60)+'h ago';
    return new Date(iso).toLocaleDateString([],{day:'numeric',month:'short'});
  }
  function badge(){
    var c=shown().filter(function(n){return !n.read}).length;
    dot.hidden=!c;dot.textContent=c>9?'9+':c;bell.setAttribute('aria-label',c?'Notifications, '+c+' unread':'Notifications');
  }
  function empty(title,text){
    list.innerHTML='<div class="empty"><h3></h3><p></p></div>';
    list.querySelector('h3').textContent=title;list.querySelector('p').textContent=text;
  }
  function render(){
    var items=shown();list.textContent='';
    all.style.display=items.some(function(n){return !n.read})?'':'none';
    if(state==='loading')return empty('Loading…','');
    if(state==='error')return empty('Could not load notifications','Check your internet and reload.');
    if(!items.length)return empty('You are all caught up','New notifications will show up here.');
    items.forEach(function(n){
      var b=document.createElement('button');b.type='button';b.className='nt'+(n.read?'':' unread');
      b.innerHTML='<span class="ti"><svg class="ic" viewBox="0 0 24 24" aria-hidden="true">'+ICON[n.kind]+'</svg></span><span><b></b><span></span><small></small></span>';
      var p=b.querySelectorAll('b,span span,small');p[0].textContent=n.title;p[1].textContent=n.body;p[2].textContent=ago(n.created_at);
      b.onclick=function(){mark([n]).then(function(){location.href=n.link})};
      list.append(b);
    });
  }
  function mark(items){
    var ids=items.filter(function(n){return !n.read}).map(function(n){n.read=true;return n.id});
    badge();render();
    if(!ids.length)return Promise.resolve();
    return db.from('notifications').update({read:true}).in('id',ids).then(function(){},function(){});
  }
  function load(){
    return db.auth.getSession().then(function(s){
      if(!s.data.session)return;
      return db.from('notifications').select('id,kind,title,body,link,read,created_at').order('id',{ascending:false}).limit(30).then(function(r){
        if(r.error)throw r.error;
        rows=r.data;state='ok';
      });
    }).catch(function(){if(state==='loading')state='error'}).then(function(){badge();if(list.closest('.on'))render()});
  }
  /* keep the page's own open/close behaviour, then show the real list */
  bell.onclick=function(e){open.call(this,e);render();load()};
  all.onclick=function(){mark(shown())};
  [].forEach.call(document.querySelectorAll('[data-n]'),function(c){c.addEventListener('change',function(){setTimeout(badge)})});
  try{localStorage.removeItem('notifs')}catch(e){}
  badge();load();
  setInterval(function(){if(!document.hidden)load()},60000);
})();