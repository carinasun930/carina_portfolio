// Dark mode: follows the system setting until the visitor picks one with the toggle.
(function(){
  var root=document.documentElement,mq=matchMedia('(prefers-color-scheme: dark)');
  function saved(){try{return localStorage.getItem('theme')}catch(e){return null}}
  function apply(t){root.dataset.theme=t;var b=document.querySelectorAll('.theme-toggle');for(var i=0;i<b.length;i++){b[i].setAttribute('aria-pressed',t==='dark');b[i].setAttribute('aria-label',t==='dark'?'Switch to light mode':'Switch to dark mode')}}
  apply(saved()||(mq.matches?'dark':'light'));
  mq.addEventListener&&mq.addEventListener('change',function(e){if(!saved())apply(e.matches?'dark':'light')});
  document.addEventListener('DOMContentLoaded',function(){
    apply(root.dataset.theme);
    document.querySelectorAll('.theme-toggle').forEach(function(b){b.addEventListener('click',function(){var t=root.dataset.theme==='dark'?'light':'dark';try{localStorage.setItem('theme',t)}catch(e){}apply(t)})});
  });
})();
