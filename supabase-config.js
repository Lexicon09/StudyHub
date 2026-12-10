/* Connects StudyHub to your Supabase project.
   The publishable key is meant to be public. NEVER put a secret key (sb_secret_...) in any of these files. */
(function(){
  var URL='https://dndkvclsvkdegmnhholt.supabase.co';
  var KEY='sb_publishable_lpDTU3SNAU008kkma8mXzg_z4yX5gEe';
  /* db stays empty if the Supabase library could not load (for example, no internet) */
  if(window.supabase)window.db=window.supabase.createClient(URL,KEY);
})();

/* Notifications: loads after the page has set up its bell */
document.addEventListener('DOMContentLoaded',function(){
  if(!document.getElementById('nList'))return;
  var s=document.createElement('script');s.src='studyhub-notify.js';document.body.appendChild(s);
});