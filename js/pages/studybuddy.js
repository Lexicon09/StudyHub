/* Studybuddy page */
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
  /* ---- StudyBuddy chat ---- */
  var SUG=[['Explain a topic','Break down a hard idea step by step','Explain this topic to me in simple terms: ','<svg class="ic" viewBox="0 0 24 24" aria-hidden="true"><path d="M9 18h6M10 21h4M12 3a6 6 0 00-4 10.5c.7.7 1 1.5 1 2.5h6c0-1 .3-1.8 1-2.5A6 6 0 0012 3z"/></svg>'],
    ['Quiz me','Practice questions on a course','Quiz me on a course I am studying.','<svg class="ic" viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M8 12l3 3 5-6"/></svg>'],
    ['Plan my exams','Plan the days before your exams','Help me make a study plan for my exams.','<svg class="ic" viewBox="0 0 24 24" aria-hidden="true"><rect x="4" y="5" width="16" height="15" rx="2"/><path d="M4 10h16M9 3v4M15 3v4"/></svg>'],
    ['Solve a past question','Work through it one step at a time','Show me how to solve this past question step by step: ','<svg class="ic" viewBox="0 0 24 24" aria-hidden="true"><rect x="5" y="3" width="14" height="18" rx="2"/><path d="M8 7h8M8 12h1m3 0h1m3 0h0M8 16h1m3 0h1m3 0h0"/></svg>']];
  var BIG='<svg class="ic3d" viewBox="0 0 32 32" aria-hidden="true"><ellipse class="sb-shadow" cx="16" cy="29.2" rx="8" ry="1.6" fill="#000" opacity=".18"/><g class="sb-bob"><path d="M16 7V3.6" stroke="#B93A0A" stroke-width="1.6" stroke-linecap="round"/><circle cx="16" cy="3.2" r="2.2" fill="url(#sbBall)"/><circle cx="16" cy="17.5" r="11.5" fill="url(#sbBody)"/><rect x="7.2" y="12.2" width="17.6" height="10.6" rx="5.3" fill="#2A1209"/><g class="sb-eyes"><ellipse cx="12.4" cy="17" rx="2.1" ry="2.5" fill="#fff"/><ellipse cx="19.6" cy="17" rx="2.1" ry="2.5" fill="#fff"/><circle cx="12.9" cy="16.4" r=".9" fill="#2A1209"/><circle cx="20.1" cy="16.4" r=".9" fill="#2A1209"/></g><path d="M13.4 21c1.5 1.3 3.7 1.3 5.2 0" stroke="#FFB38A" stroke-width="1.3" stroke-linecap="round" fill="none"/><ellipse cx="10.6" cy="9.4" rx="4.2" ry="2.3" fill="#fff" opacity=".4" transform="rotate(-30 10.6 9.4)"/></g><path class="sb-spark" d="M27 6l.9 2.3 2.3.9-2.3.9L27 12.4l-.9-2.3-2.3-.9 2.3-.9z" fill="#FFD24A"/></svg>',chats=[],cur=null,busy=false;
  var reduced=window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches;
  function uid(){return window.crypto&&crypto.randomUUID?crypto.randomUUID():'xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx'.replace(/[xy]/g,function(c){var r=Math.random()*16|0;return(c==='x'?r:(r&3|8)).toString(16)})}
  function save(c){SH.saveChat(c)}
  function el(t,c,x){var e=document.createElement(t);if(c)e.className=c;if(x)e.textContent=x;return e}
  function html(t,c,h){var e=el(t,c);e.innerHTML=h;return e}
  var MINI='<span class="mini"><svg viewBox="0 0 32 32" aria-hidden="true"><use href="#sbSym"/></svg></span>';
  /* Replace this function with a call to YOUR server (for example fetch('/api/chat')).
     Never put an AI provider key in this file: anyone could read it. */
  function askAI(messages){
    var last=messages[messages.length-1],q=(last.text||'').toLowerCase(),r,fs=last.files||[];
    if(fs.length)r='I received '+fs.map(function(a){return a.voice?'your voice note':a.name}).join(', ')+'. This is a sample reply: once StudyBuddy is connected to the AI, it will read your files and listen to your voice notes before answering.';
    else if(/quiz/.test(q))r='Here is a sample question to start:\n\nWhat is the derivative of sin x?\nA) cos x\nB) −cos x\nC) sin x\nD) −sin x\n\nThe answer is A. Once StudyBuddy is connected, it will pick questions from your own courses and check your answers.';
    else if(/plan/.test(q))r='A simple exam plan:\n\n1. List every course and its exam date.\n2. Give the hardest courses the most time.\n3. Study in 25-minute blocks with 5-minute breaks.\n4. Spend the last two days on past questions.\n\nThis is a sample reply. A connected StudyBuddy will build the plan around your timetable.';
    else if(/solve|past question/.test(q))r='To work through a past question:\n\n1. Read it and underline what is being asked.\n2. Write down what you already know.\n3. Choose the formula or method.\n4. Solve one step at a time and check your units.\n\nThis is a sample reply. Paste your question once StudyBuddy is connected and it will solve it with you.';
    else if(/explain/.test(q))r='Tell me the topic and your level, and I will explain it in simple steps with an example.\n\nThis is a sample reply while StudyBuddy is not connected to the AI yet.';
    else r='StudyBuddy is not connected to the AI yet, so I can only give sample replies. Try one of the suggestions to see how it will look.';
    return new Promise(function(ok){setTimeout(function(){ok(r)},800)});
  }
  var chatEl=document.querySelector('.chat'),fineEl=document.querySelector('.fine');
  SH.ready.then(function(d){var sel=$('course');
    d.enrolled.forEach(function(c){var o=el('option','',c);o.value=c;sel.append(o)})});
  function userMsg(x){var d=el('div','ru');if(x.text)d.append(el('span','am',x.text));
    (x.files||[]).forEach(function(a){
      if(a.voice){if(a.url){var au=el('audio','am');au.controls=true;au.src=a.url;d.append(au)}else d.append(el('span','am','🎤 Voice note ('+a.dur+')'))}
      else if(a.img&&a.url){var im=el('img','ai');im.src=a.url;im.alt=a.name;d.append(im)}
      else d.append(html('div','af','<span class="fi"></span>')),d.lastChild.append(el('span','',a.name))});
    return d}
  /* ---- attachments + voice notes ---- */
  var pend=[],MAXF=10*1024*1024,rec=null;
  function fmtT(sec){return Math.floor(sec/60)+':'+String(Math.floor(sec%60)).padStart(2,'0')}
  function drawPend(){var b=$('pend');b.textContent='';b.hidden=!pend.length;
    pend.forEach(function(a,i){var c=el('div','pc'),x=el('button');x.type='button';x.style.display='inline-flex';x.style.alignItems='center';x.style.justifyContent='center';x.innerHTML='<svg class="ic" viewBox="0 0 24 24" aria-hidden="true"><path d="M18 6 6 18"/><path d="m6 6 12 12"/></svg>';x.setAttribute('aria-label','Remove '+a.name);
      if(a.voice){var au=el('audio');au.controls=true;au.src=a.url;c.append(au)}
      else{if(a.img){var im=el('img');im.src=a.url;im.alt='';c.append(im)}else c.append(el('span','fi',(a.name.split('.').pop()||'FILE').slice(0,4).toUpperCase()));c.append(el('span','n',a.name))}
      c.append(x);x.onclick=function(){if(a.url)URL.revokeObjectURL(a.url);pend.splice(i,1);drawPend()};b.append(c)})}
  $('attBtn').onclick=function(){$('file').click()};
  $('file').onchange=function(){var fs=[].slice.call(this.files);this.value='';
    fs.forEach(function(f){if(f.size>MAXF){alert(f.name+' is larger than 10 MB.');return}
      pend.push({name:f.name,size:f.size,img:/^image\//.test(f.type),url:URL.createObjectURL(f),file:f});drawPend()})};
  function recUI(on){$('rec').hidden=!on;$('t').hidden=on;$('micBtn').classList.toggle('on',on);$('micBtn').setAttribute('aria-label',on?'Stop recording':'Record a voice note')}
  function stopTracks(){if(rec&&rec.stream)rec.stream.getTracks().forEach(function(t){t.stop()})}
  $('micBtn').onclick=function(){
    if(rec){$('rstop').click();return}
    if(!navigator.mediaDevices||!window.MediaRecorder){alert('Voice notes are not supported in this browser.');return}
    navigator.mediaDevices.getUserMedia({audio:true}).then(function(stream){
      var mr=new MediaRecorder(stream),chunks=[],t0=Date.now();
      rec={mr:mr,stream:stream,cancel:false,timer:setInterval(function(){$('rt').textContent=fmtT((Date.now()-t0)/1000)},250)};
      mr.ondataavailable=function(e){if(e.data.size)chunks.push(e.data)};
      mr.onstop=function(){clearInterval(rec.timer);var cancel=rec.cancel,dur=fmtT((Date.now()-t0)/1000);stopTracks();rec=null;recUI(false);
        if(cancel||!chunks.length)return;var blob=new Blob(chunks,{type:mr.mimeType||'audio/webm'});
        pend.push({name:'Voice note '+dur,voice:true,dur:dur,size:blob.size,url:URL.createObjectURL(blob),file:blob});drawPend();$('t').focus()};
      $('rt').textContent='0:00';recUI(true);mr.start();
    }).catch(function(){alert('StudyBuddy needs microphone access to record a voice note. Allow it in your browser and try again.')});
  };
  $('rstop').onclick=function(){if(rec&&rec.mr.state!=='inactive')rec.mr.stop()};
  $('rcancel').onclick=function(){if(rec){rec.cancel=true;if(rec.mr.state!=='inactive')rec.mr.stop()}};
  function scroll(){var m=$('msgs');m.scrollTop=m.scrollHeight}
  function bot(text){var b=el('div','bub',text),r=el('div','rb');r.innerHTML=MINI;r.append(b);return r}
  function welcome(){
    var w=el('div','welcome');w.innerHTML=BIG;
    var hr=new Date().getHours(),gr=hr<12?'Good morning':hr<18?'Good afternoon':'Good evening';
    w.append(html('h3','',gr+', <em>what are we studying?</em>'),el('p','','Ask a question, get a quiz or plan your revision.'));
    w.append($('f'));
    var g=el('div','sugg');
    SUG.forEach(function(s){var b=el('button');b.type='button';b.innerHTML=s[3];b.append(document.createTextNode(s[0]));
      b.onclick=function(){if(/: $/.test(s[2])){$('t').value=s[2];$('t').focus();grow()}else send(s[2])};g.append(b)});
    w.append(g);return w;
  }
  function draw(){
    var m=$('msgs'),empty=!cur||!cur.msgs.length;
    chatEl.insertBefore($('f'),fineEl);m.textContent='';
    chatEl.classList.toggle('start',empty);
    if(empty)m.append(welcome());
    else cur.msgs.forEach(function(x){m.append(x.role==='user'?userMsg(x):bot(x.text))});
    if(!cur||!cur.msgs.length)m.scrollTop=0;else scroll();list();
  }
  function list(){
    var h=$('hist');h.textContent='';
    if(!chats.length){h.append(html('div','empty','<span class="tile">'+'<svg class="ic" viewBox="0 0 24 24" aria-hidden="true"><path d="M4 5h16v11H9l-5 4zM8 9h8M8 12h5"/></svg>'+'</span><h3>No chats yet</h3><p>Your conversations will show up here.</p>'));return}
    chats.forEach(function(c){
      var row=el('div','hi'+(c===cur?' on':'')),b=el('button','hi-main'),x=el('button','hi-x');x.style.display='inline-flex';x.style.alignItems='center';x.style.justifyContent='center';x.innerHTML='<svg class="ic" viewBox="0 0 24 24" aria-hidden="true"><path d="M18 6 6 18"/><path d="m6 6 12 12"/></svg>';
      b.type=x.type='button';x.setAttribute('aria-label','Delete chat');
      b.append(el('b','',c.title),el('small','',new Date(c.at).toLocaleDateString([],{day:'numeric',month:'short'})));
      b.onclick=function(e){e.stopPropagation();cur=c;closeHist();draw()};
      x.onclick=function(e){e.stopPropagation();sbConfirm({title:'Delete this chat?',text:'“'+c.title+'” and its messages will be removed from your account.',ok:'Delete chat',danger:true,icon:'trash'}).then(function(y){if(y)SH.deleteChat(c.id).then(function(ok){if(ok){chats.splice(chats.indexOf(c),1);if(cur===c)cur=null;draw()}})})};
      row.append(b,x);h.append(row);
    });
  }
  function typeOut(node,text,done){
    if(reduced){node.textContent=text;done();return}
    var i=0;(function step(){i=Math.min(text.length,i+3);node.textContent=text.slice(0,i);scroll();if(i<text.length)setTimeout(step,16);else done()})();
  }
  function send(text){
    text=(text||'').trim();if((!text&&!pend.length)||busy||rec)return;
    var fl=pend.map(function(a){return{name:a.name,size:a.size,img:a.img,voice:a.voice,dur:a.dur,url:a.url}});pend=[];drawPend();
    if(!cur){cur={id:uid(),title:(text||(fl[0].voice?'Voice note':fl[0].name)).slice(0,40),at:Date.now(),msgs:[]};chats.unshift(cur);
      while(chats.length>30)SH.deleteChat(chats.pop().id)}
    var chat=cur;chat.msgs.push({role:'user',text:text,course:$('course').value,files:fl.length?fl:undefined});save(chat);
    closeHist();draw();busy=true;$('send').disabled=true;
    var wait=html('div','rb',MINI);wait.append(html('div','bub dots','<i></i><i></i><i></i>'));$('msgs').append(wait);scroll();
    function finish(){busy=false;$('send').disabled=false}
    askAI(chat.msgs).then(function(reply){
      chat.msgs.push({role:'bot',text:reply});save(chat);
      if(cur!==chat){finish();list();return}
      wait.remove();var r=bot('');$('msgs').append(r);typeOut(r.querySelector('.bub'),reply,finish);
    }).catch(function(){
      if(cur===chat){wait.remove();$('msgs').append(bot('Something went wrong. Please try again.'))}finish();
    });
  }
  function grow(){var t=$('t');t.style.height='auto';t.style.height=Math.min(t.scrollHeight,120)+'px'}
  $('f').onsubmit=function(e){e.preventDefault();var v=$('t').value;$('t').value='';grow();send(v)};
  $('t').oninput=grow;
  $('t').onkeydown=function(e){if(e.key==='Enter'&&!e.shiftKey&&!e.isComposing){e.preventDefault();$('f').requestSubmit()}};
  function openHist(){
    $('sb').classList.add('showhist');
    if(!(history.state&&history.state.sbHist))history.pushState({sbHist:true},'');
  }
  function closeHist(fromPop){
    $('sb').classList.remove('showhist');
    if(!fromPop&&history.state&&history.state.sbHist)history.back();
  }
  $('new').onclick=function(){cur=null;closeHist();draw();$('t').focus()};
  $('hbtn').onclick=function(){if($('sb').classList.contains('showhist'))closeHist();else openHist()};
  if($('histBack'))$('histBack').onclick=function(){closeHist()};
  window.addEventListener('popstate',function(){if($('sb').classList.contains('showhist'))closeHist(true)});
  SH.ready.then(function(d){chats=JSON.parse(JSON.stringify(d.chats));draw()});
})();
