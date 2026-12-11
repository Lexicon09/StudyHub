/* The "Search features" box. Loaded by supabase-config.js. */
(function(){
  var input=document.querySelector('input[placeholder^="Search features"]');
  if(!input)return;
  function press(id){return function(){var b=document.getElementById(id);if(b)b.click()}}
  /* name, other words students might type, where it goes */
  var ITEMS=[
    ['Dashboard','home progress overview','dashboard.html'],
    ['Courses','enroll add course lessons subjects','courses.html'],
    ['Quizzes','cbt test practice questions exam','quizzes.html'],
    ['Library','past questions notes pdf download materials','library.html'],
    ['StudyBuddy','ai chat help ask','studybuddy.html'],
    ['CGPA Calculator','gpa grade result score','cgpa.html'],
    ['Forum','group discussion message community','forum.html'],
    ['Motivation','quotes inspiration','motivation.html'],
    ['Study timer','start studying focus hours session',function(){
      var a=[].filter.call(document.querySelectorAll('main a.btn'),function(x){return /Start studying|Show timer/.test(x.textContent)})[0];
      if(a)a.click();else location.href='dashboard.html';
    }],
    ['Notifications','alerts bell replies',press('bell')],
    ['Settings','profile name level exam date theme dark reset',press('gear')]
  ];
  var label=input.closest('label')||input.parentNode,list=document.createElement('div'),found=[],at=0;
  list.id='sh-results';list.setAttribute('role','listbox');list.hidden=true;
  list.style.cssText='position:fixed;z-index:60;background:var(--well,#fff);color:var(--ink,#14120F);border:1px solid var(--line,#E9E2D6);border-radius:12px;padding:6px;box-shadow:0 12px 32px rgba(0,0,0,.16);max-height:60vh;overflow:auto';
  document.body.appendChild(list);
  input.setAttribute('role','combobox');input.setAttribute('aria-controls',list.id);input.setAttribute('aria-expanded','false');input.setAttribute('autocomplete','off');

  function close(){list.hidden=true;input.setAttribute('aria-expanded','false');input.removeAttribute('aria-activedescendant')}
  function go(item){
    close();input.value='';input.blur();
    var to=item[2];
    if(typeof to==='string')location.href=to;else setTimeout(to);
  }
  function show(){
    var words=input.value.toLowerCase().split(/\s+/).filter(Boolean);
    if(!words.length)return close();
    found=ITEMS.filter(function(i){
      var text=(i[0]+' '+i[1]).toLowerCase();
      return words.every(function(w){return text.indexOf(w)>-1});
    });
    at=0;draw();
    var r=label.getBoundingClientRect();
    list.style.left=r.left+'px';list.style.top=(r.bottom+6)+'px';list.style.width=Math.max(r.width,220)+'px';
    list.hidden=false;input.setAttribute('aria-expanded','true');
  }
  function draw(){
    list.textContent='';
    if(!found.length){
      var none=document.createElement('div');none.textContent='No feature matches that.';
      none.style.cssText='padding:10px 12px;color:var(--muted)';list.append(none);
      return input.removeAttribute('aria-activedescendant');
    }
    found.forEach(function(item,n){
      var b=document.createElement('button');b.type='button';b.id='sh-r'+n;b.textContent=item[0];b.tabIndex=-1;
      b.setAttribute('role','option');b.setAttribute('aria-selected',n===at);
      b.style.cssText='display:block;width:100%;text-align:left;border:0;border-radius:8px;padding:10px 12px;font:inherit;color:inherit;cursor:pointer;background:'+(n===at?'var(--soft,#FFEDE5)':'transparent');
      b.onmousedown=function(e){e.preventDefault()};
      b.onclick=function(e){e.stopPropagation();go(item)};
      list.append(b);
    });
    input.setAttribute('aria-activedescendant','sh-r'+at);
  }
  input.addEventListener('input',show);
  input.addEventListener('focus',show);
  input.addEventListener('blur',close);
  input.addEventListener('keydown',function(e){
    if(e.key==='Escape')return close();
    if(list.hidden||!found.length)return;
    if(e.key==='ArrowDown'||e.key==='ArrowUp'){e.preventDefault();at=(at+(e.key==='ArrowDown'?1:found.length-1))%found.length;draw()}
    if(e.key==='Enter'){e.preventDefault();go(found[at])}
  });
})();