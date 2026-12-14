
(function(){
  var g=document.querySelector('.gal');if(!g)return;
  var wrap=g.parentNode,orig=[].slice.call(g.children),t=0;
  if(matchMedia('(prefers-reduced-motion:reduce)').matches){wrap.classList.add('scroll');return}
  function build(){
    [].slice.call(g.querySelectorAll('[data-clone]')).forEach(function(n){n.remove()});
    var gap=parseFloat(getComputedStyle(g).columnGap)||24,sw=0;
    orig.forEach(function(f){sw+=f.offsetWidth+gap});if(!sw)return;
    var sets=Math.ceil(innerWidth/sw)+1;
    for(var i=0;i<sets;i++)orig.forEach(function(f){var c=f.cloneNode(true);c.setAttribute('data-clone','');c.setAttribute('aria-hidden','true');var b=c.querySelector('button');if(b)b.tabIndex=-1;g.appendChild(c)});
    g.style.setProperty('--sw',sw+'px');g.style.setProperty('--gt',(sw/45).toFixed(1)+'s');
  }
  build();
  addEventListener('resize',function(){clearTimeout(t);t=setTimeout(build,250)});
})();
