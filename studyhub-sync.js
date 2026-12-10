/* For pages that need a logged-in student. Loads their courses, groups and progress from Supabase. */
(function(){
  var root=document.documentElement,style=document.createElement('style');
  style.textContent='.sh-wait main{visibility:hidden}';
  document.head.appendChild(style);root.classList.add('sh-wait');

  function cache(k,v){try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}}
  function problem(text,stay){
    root.classList.remove('sh-wait');
    var p=document.createElement('p');p.setAttribute('role','alert');p.textContent=text;
    p.style.cssText='position:fixed;left:16px;right:16px;bottom:16px;z-index:999;background:#B3261E;color:#fff;padding:12px 16px;border-radius:12px;text-align:center;font-size:14px';
    document.body.appendChild(p);if(!stay)setTimeout(function(){p.remove()},8000);
  }
  var parsed=new Promise(function(ok){
    if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',ok);else ok();
  });
  function check(r){if(r.error)throw r.error;return r.data}

  var data={enrolled:[],groups:[],progress:{},cp:{}};
  /* keep a copy in the browser so the Quizzes and StudyBuddy pages still see your courses */
  function remember(){cache('enrolled',data.enrolled);cache('progress',data.progress);cache('cp',data.cp)}

  function load(){
    if(!window.db)return Promise.reject(new Error('offline'));
    return db.auth.getSession().then(function(r){
      if(!r.data.session){location.replace('login.html');return new Promise(function(){})}
      return Promise.all([
        db.from('enrollments').select('course_code').order('created_at'),
        db.from('group_members').select('course_code').order('created_at'),
        db.from('course_progress').select('course_code,done,total')
      ]).then(function(res){
        data.enrolled=check(res[0]).map(function(x){return x.course_code});
        data.groups=check(res[1]).map(function(x){return x.course_code});
        check(res[2]).forEach(function(x){
          data.progress[x.course_code]=x.done;
          data.cp[x.course_code]={done:Object.keys(x.done).length,total:x.total};
        });
        remember();
      });
    });
  }

  /* Every change goes to Supabase first. Resolves true if it was saved. */
  var queue=Promise.resolve();
  function save(request,after){
    queue=queue.then(function(){return request()}).then(function(r){check(r);if(after){after();remember()}return true})
      .catch(function(){problem('Could not save. Check your internet and try again.');return false});
    return queue;
  }
  function add(list,code){if(list.indexOf(code)<0)list.push(code)}
  function drop(list,code){var i=list.indexOf(code);if(i>-1)list.splice(i,1)}
  function insert(table,code){return db.from(table).upsert({course_code:code},{onConflict:'user_id,course_code',ignoreDuplicates:true})}
  function remove(table,code){return db.from(table).delete().eq('course_code',code)}

  window.SH={
    /* if loading fails, the page still shows (with no saved courses) and says why */
    ready:Promise.all([load().then(function(){return null},function(err){return err}),parsed]).then(function(res){
      var err=res[0];root.classList.remove('sh-wait');
      if(err){
        var missing=err.code==='PGRST205'||err.code==='42P01';
        problem(missing?'Database tables are missing. Run supabase-setup-2.sql in Supabase, then reload.':'Could not load your saved courses: '+(err.message||'unknown error'),true);
      }
      return data;
    }),
    enroll:function(c){return save(function(){return insert('enrollments',c)},function(){add(data.enrolled,c)})},
    unenroll:function(c){return save(function(){return remove('enrollments',c)},function(){drop(data.enrolled,c);drop(data.groups,c)})},
    join:function(c){return save(function(){return insert('group_members',c)},function(){add(data.groups,c)})},
    leave:function(c){return save(function(){return remove('group_members',c)},function(){drop(data.groups,c)})},
    saveProgress:function(c,done,total){
      var copy=JSON.parse(JSON.stringify(done));
      return save(function(){return db.from('course_progress').upsert({course_code:c,done:copy,total:total},{onConflict:'user_id,course_code'})},
        function(){data.progress[c]=copy;data.cp[c]={done:Object.keys(copy).length,total:total}});
    }
  };
})();

/* Log out buttons: really sign out of Supabase */
document.addEventListener('click',function(e){
  var link=e.target.closest&&e.target.closest('a[href="login.html"]');
  if(!link)return;
  e.preventDefault();e.stopPropagation();
  var ask=window.sbConfirm?sbConfirm({title:'Log out?',text:'You will need to log in again to see your account.',ok:'Log out',icon:'out'}):Promise.resolve(confirm('Log out?'));
  ask.then(function(yes){
    if(!yes)return;
    if(!window.db){alert('Could not log out. Check your internet and reload.');return}
    db.auth.signOut().then(function(r){
      if(r.error){alert('Could not log out: '+r.error.message);return}
      try{['name','level','enrolled','progress','cp','cl'].forEach(function(k){localStorage.removeItem(k)})}catch(x){}
      location.href='login.html';
    });
  });
},true);

/* Settings: save name and level to the student's profile */
document.addEventListener('change',function(e){
  var column={sName:'full_name',sLevel:'level'}[e.target.id],value=e.target.value.trim();
  if(!column||!value||!window.db)return;
  db.auth.getSession().then(function(r){
    if(!r.data.session)return;
    var change={};change[column]=value;
    db.from('profiles').update(change).eq('id',r.data.session.user.id).then(function(res){
      if(res.error)alert('Could not save to your account: '+res.error.message);
    });
  });
});
