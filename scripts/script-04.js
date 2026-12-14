
(function(){
  var root=document.documentElement,RM=matchMedia('(prefers-reduced-motion:reduce)').matches,tk=0;
  function sc(){tk=0;var m=document.body.scrollHeight-innerHeight;root.style.setProperty('--sc',m>0?(scrollY/m).toFixed(3):0)}
  if(!RM){addEventListener('scroll',function(){if(!tk)tk=requestAnimationFrame(sc)},{passive:true});sc()}
  if(!matchMedia('(pointer:fine)').matches)return;
  var ring=document.createElement('div'),dot=document.createElement('div');
  ring.className='kc';dot.className='kd';ring.setAttribute('aria-hidden','true');dot.setAttribute('aria-hidden','true');
  document.body.append(ring,dot);
  var x=0,y=0,rx=0,ry=0,raf=0,on=false,fx=null,HOV='button,a[href],summary,[data-i],[data-go],.mv,.dc,.seg button,.lnk',GL='.card,.dc,.acc',TL='.fcard,.dc';
  function loop(){rx+=(x-rx)*(RM?1:.2);ry+=(y-ry)*(RM?1:.2);ring.style.transform='translate3d('+rx+'px,'+ry+'px,0)';dot.style.transform='translate3d('+x+'px,'+y+'px,0)';raf=(Math.abs(x-rx)>.1||Math.abs(y-ry)>.1)?requestAnimationFrame(loop):0}
  function reset(el){if(!el)return;el.classList.remove('fxon');['--rx','--ry','--nx','--ny'].forEach(function(p){el.style.removeProperty(p)})}
  function show(v){on=v;root.classList.toggle('kc-active',v);ring.classList.toggle('on',v);dot.classList.toggle('on',v);if(!v){ring.classList.remove('hov','card');reset(fx);fx=null}}
  document.addEventListener('pointermove',function(e){
    if(e.pointerType!=='mouse')return;
    if(!on){rx=x=e.clientX;ry=y=e.clientY;show(true)}
    x=e.clientX;y=e.clientY;var t=e.target;
    if(t&&t.closest){
      ring.classList.toggle('hov',!!t.closest(HOV));
      var g=t.closest(GL);
      if(g!==fx){reset(fx);fx=g;ring.classList.toggle('card',!!g)}
      if(g){var r=g.getBoundingClientRect(),mx=e.clientX-r.left,my=e.clientY-r.top,nx=mx/r.width-.5,ny=my/r.height-.5;
        g.style.setProperty('--mx',mx+'px');g.style.setProperty('--my',my+'px');g.classList.add('fxon');
        if(!RM&&g.matches(TL)){g.style.setProperty('--rx',(-ny*6).toFixed(2)+'deg');g.style.setProperty('--ry',(nx*7).toFixed(2)+'deg');g.style.setProperty('--nx',nx.toFixed(3));g.style.setProperty('--ny',ny.toFixed(3))}}
    }
    if(!raf)raf=requestAnimationFrame(loop);
  },{passive:true});
  root.addEventListener('mouseleave',function(){show(false)});
  addEventListener('blur',function(){show(false)});
  addEventListener('keydown',function(){show(false)},true);
  document.addEventListener('pointerdown',function(e){if(e.pointerType!=='mouse')return;ring.classList.remove('pulse');void ring.offsetWidth;ring.classList.add('pulse');setTimeout(function(){ring.classList.remove('pulse')},520)},{passive:true});
  document.addEventListener('click',function(e){var a=e.target.closest&&e.target.closest('a[href="#peta"]');if(!a)return;setTimeout(function(){var m=document.getElementById('svg');if(m){m.setAttribute('tabindex','0');try{m.focus({preventScroll:true})}catch(_){}}},500)});
})();
