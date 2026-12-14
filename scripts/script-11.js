
(function(){
  var st=document.querySelector('.stage .stage-bg'); if(!st) return;
  var imgs=[].slice.call(document.querySelectorAll('#galeri figure')).filter(function(f){
    var c=f.querySelector('.cap'); return c && !/keseruan permainan/i.test(c.textContent);
  }).map(function(f){ var im=f.querySelector('img'); return im && im.getAttribute('src'); }).filter(Boolean).filter(function(s,i,a){return a.indexOf(s)===i;});
  if(!imgs.length) return;
  var wrap=document.createElement('div'); wrap.className='hslides'; wrap.setAttribute('aria-hidden','true');
  var els=imgs.map(function(src){ var el=document.createElement('i'); el.style.backgroundImage='url("'+src+'")'; wrap.appendChild(el); return el; });
  st.insertBefore(wrap, st.firstChild);
  var k=0, reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
  els[0].classList.add('on');
  if(els.length<2 || reduce) return;
  // decode all photos up front so the first crossfade does not stutter
  var pre=imgs.map(function(src){ var im=new Image(); im.src=src; return im.decode ? im.decode().catch(function(){}) : Promise.resolve(); });
  Promise.all(pre).then(function(){
    setInterval(function(){
      els[k].classList.remove('on');
      k=(k+1)%els.length;
      els[k].classList.add('on');
    }, 8000);
  });
})();
