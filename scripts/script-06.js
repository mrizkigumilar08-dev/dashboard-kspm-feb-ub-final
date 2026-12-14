
(function(){
  var b=document.getElementById('mbtn'),n=document.getElementById('nl');
  if(b&&n){
    function set(o){n.classList.toggle('open',o);b.setAttribute('aria-expanded',o);b.setAttribute('aria-label',o?'Tutup menu':'Buka menu')}
    b.addEventListener('click',function(){set(!n.classList.contains('open'))});
    n.addEventListener('click',function(e){if(e.target.closest('a'))set(false)});
    addEventListener('keydown',function(e){if(e.key==='Escape')set(false)});
    addEventListener('resize',function(){if(innerWidth>760)set(false)});
  }
  var sv=document.querySelector('.scene svg'),mq=matchMedia('(max-width:1100px)');
  function par(){if(sv)sv.setAttribute('preserveAspectRatio',mq.matches?'xMidYMax meet':'xMidYMax slice')}
  par();if(mq.addEventListener)mq.addEventListener('change',par);else mq.addListener(par);
})();
