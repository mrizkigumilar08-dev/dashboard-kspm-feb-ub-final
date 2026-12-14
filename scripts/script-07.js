
(function(){
  var lb=document.createElement('div');lb.className='lb';lb.setAttribute('role','dialog');lb.setAttribute('aria-modal','true');lb.setAttribute('aria-label','Foto diperbesar');
  lb.innerHTML='<div><img alt=""><p></p></div><button type="button" aria-label="Tutup foto">&times;</button>';document.body.appendChild(lb);
  var im=lb.querySelector('img'),cp=lb.querySelector('p'),cl=lb.querySelector('button'),last=null;
  function open(b){last=b;var i=b.querySelector('img');im.src=i.src;im.alt=i.alt;cp.textContent=b.querySelector('.cap').textContent;lb.classList.add('open');cl.focus()}
  function close(){lb.classList.remove('open');if(last)last.focus()}
  document.addEventListener('click',function(e){var b=e.target.closest&&e.target.closest('[data-lb]');if(b)open(b);else if(lb.classList.contains('open')&&(e.target===lb||e.target.closest('.lb button')))close()});
  addEventListener('keydown',function(e){if(e.key==='Escape'&&lb.classList.contains('open'))close()});
  if(matchMedia('(prefers-reduced-motion:reduce)').matches)return;
  var f=[].slice.call(document.querySelectorAll('.gal figure')),tk=0;
  function upd(){tk=0;f.forEach(function(g){var r=g.getBoundingClientRect();if(r.bottom<0||r.top>innerHeight)return;var p=(r.top+r.height/2-innerHeight/2)/innerHeight;g.querySelector('img').style.setProperty('--gy',(p*-22).toFixed(1)+'px')})}
  addEventListener('scroll',function(){if(!tk)tk=requestAnimationFrame(upd)},{passive:true});upd();
})();
