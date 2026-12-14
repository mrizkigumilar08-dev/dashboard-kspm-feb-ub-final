
(function(){
var L=[{"n":"Bank Indonesia","src":"assets/images/image-437.webp"},{"n":"IDX","src":"assets/images/image-438.webp"},{"n":"OJK","src":"assets/images/image-439.webp"},{"n":"Mandiri Sekuritas","src":"assets/images/image-440.webp"},{"n":"Trimegah Securities","src":"assets/images/image-441.webp"},{"n":"OCBC Sekuritas","src":"assets/images/image-442.webp"},{"n":"Stockbit","src":"assets/images/image-443.webp"},{"n":"Tuntun Sekuritas Indonesia","src":"assets/images/image-444.webp"},{"n":"Danareksa","src":"assets/images/image-445.webp"},{"n":"SKHA","src":"assets/images/image-446.webp"},{"n":"Antam","src":"assets/images/image-447.webp"},{"n":"EY","src":"assets/images/image-448.webp"},{"n":"Deloitte","src":"assets/images/image-449.webp"},{"n":"RSM","src":"assets/images/image-450.webp"},{"n":"Perkebunan Nusantara","src":"assets/images/image-451.webp"},{"n":"Grab","src":"assets/images/image-452.webp"},{"n":"Agung Ventures","src":"assets/images/image-453.webp"},{"n":"TikTok","src":"assets/images/image-454.webp"},{"n":"XL","src":"assets/images/image-455.webp"},{"n":"Jasa Marga","src":"assets/images/image-456.webp"},{"n":"Telkom Indonesia","src":"assets/images/image-457.webp"},{"n":"Pupuk Kaltim","src":"assets/images/image-458.webp"},{"n":"BRI Danareksa Sekuritas","src":"assets/images/image-459.webp"}];
var g=document.getElementById('alg');if(!g)return;
var RM=matchMedia('(prefers-reduced-motion:reduce)').matches,imgs=[],page=0,n=0,tm=0,inV=true,rt=0,busy=false,HOLD=4600,FADE=800;
var cache=L.map(function(l){var i=new Image();i.src=l.src;if(i.decode)i.decode().catch(function(){});return i});
function cols(){return innerWidth>1100?5:innerWidth>640?4:3}
function at(p,k){return (p*n+k)%L.length}
function fill(p){for(var k=0;k<n;k++){var i=at(p,k);imgs[k].src=L[i].src;imgs[k].alt=L[i].n}}
function build(){
  var c=cols();n=RM?L.length:Math.min(c*2,L.length);page=0;
  g.style.setProperty('--c',c);g.classList.remove('out');g.innerHTML='';imgs=[];
  for(var k=0;k<n;k++){var d=document.createElement('div');d.className='al';d.setAttribute('role','listitem');var im=document.createElement('img');im.decoding='async';d.appendChild(im);g.appendChild(d);imgs.push(im)}
  fill(0);
}
function cycle(){
  if(RM||busy||document.hidden||!inV||document.body.classList.contains('route-dept'))return;
  busy=true;g.classList.add('out');
  setTimeout(function(){
    page=(page+1)%Math.ceil(L.length/n);fill(page);
    requestAnimationFrame(function(){requestAnimationFrame(function(){g.classList.remove('out');setTimeout(function(){busy=false},FADE)})});
  },FADE);
}
build();
if(!RM){tm=setInterval(cycle,HOLD+FADE*2);
  if('IntersectionObserver' in window)new IntersectionObserver(function(es){inV=es[0].isIntersecting},{threshold:.05}).observe(g)}
addEventListener('resize',function(){clearTimeout(rt);rt=setTimeout(build,250)});
addEventListener('pagehide',function(){clearInterval(tm)});
})();
