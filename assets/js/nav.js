document.addEventListener('DOMContentLoaded',function(){
  var btn=document.querySelector('.nav-toggle');
  var links=document.querySelector('.navlinks');
  if(btn&&links){
    btn.addEventListener('click',function(){links.classList.toggle('open')});
    document.addEventListener('click',function(e){if(!e.target.closest('.nav')){links.classList.remove('open')}});
  }
});
