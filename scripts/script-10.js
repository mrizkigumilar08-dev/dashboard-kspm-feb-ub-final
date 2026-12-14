(()=>{'use strict';
const D=document,R=matchMedia('(prefers-reduced-motion:reduce)').matches; /* reduced motion: konten langsung tampil, tanpa animasi */
const live=new Set(),mos=[];
/* preloader: sekali per sesi */
try{if(!R&&!sessionStorage.getItem('pre')){sessionStorage.setItem('pre','1');const p=D.createElement('div');p.id='pre';p.innerHTML='<i></i>';D.body.appendChild(p);const x=()=>{p.classList.add('out');setTimeout(()=>p.remove(),700)};setTimeout(x,1200);addEventListener('load',()=>setTimeout(x,250))}}catch(e){}
/* benang cerita (lebar garis mengikuti variabel --sc dari skrip scroll situs) */
D.body.insertAdjacentHTML('beforeend','<div class="thread" aria-hidden="true"></div>');

/* ===== COUNTER: hitung dari 0 setiap masuk layar, reset ke 0 saat keluar ===== */
const parse=t=>{const m=t.match(/\d[\d.,]*/);if(!m)return null;const s=m[0],th=/^\d{1,3}([.,]\d{3})+$/.test(s);let dec=0,v;
 if(th)v=+s.replace(/[.,]/g,'');else{const d=s.match(/[.,](\d+)$/);dec=d?d[1].length:0;v=+s.replace(',','.')}
 if(!isFinite(v))return null;const sep=(s.match(/[.,]/)||['.'])[0];
 return{v,pre:t.slice(0,m.index),suf:t.slice(m.index+s.length),fmt:x=>dec?x.toFixed(dec).replace('.',sep):Math.round(x).toString().replace(/\B(?=(\d{3})+(?!\d))/g,th?sep:'')}};
const zero=el=>{const P=el._P;if(P)el.textContent=P.pre+P.fmt(0)+P.suf};
const stop=el=>{if(el._raf){cancelAnimationFrame(el._raf);el._raf=0}live.delete(el)};   /* batalkan frame berjalan: tidak menumpuk */
const run=el=>{stop(el);const P=el._P,t0=performance.now(),dur=1600;live.add(el);
 const f=n=>{if(!el.isConnected){stop(el);return}const k=Math.min(1,(n-t0)/dur),e=1-Math.pow(1-k,3); /* easeOutCubic */
  el.textContent=P.pre+P.fmt(P.v*e)+P.suf;if(k<1)el._raf=requestAnimationFrame(f);else{el._raf=0;live.delete(el)}};
 el._raf=requestAnimationFrame(f)};
const cio=new IntersectionObserver(es=>es.forEach(e=>{const el=e.target;
 if(!el.isConnected){stop(el);cio.unobserve(el);return}
 if(e.isIntersecting&&e.intersectionRatio>=.4){if(!el._on){el._on=1;run(el)}}
 else if(!e.isIntersecting){el._on=0;stop(el);zero(el)}}),{threshold:[0,.4]});
const scan=()=>D.querySelectorAll('.fn,.dscore,.dscore2,.mini b,.rn b,.hv').forEach(el=>{if(el._P||el.children.length||!/\d/.test(el.textContent))return;
 const P=parse(el.textContent);if(!P)return;el._P=P;if(R)return;zero(el);cio.observe(el)});

/* ===== TEKS PER KATA: muncul bertahap saat di-scroll ke area teks ===== */
const esc=s=>s.replace(/&/g,'&amp;').replace(/</g,'&lt;');
const wio=new IntersectionObserver(es=>es.forEach(e=>{const el=e.target;
 if(!el.isConnected){wio.unobserve(el);return}
 if(e.isIntersecting&&(e.intersectionRatio>=.25||e.intersectionRect.height>innerHeight*.3))el.classList.add('wv');
 else if(!e.isIntersecting)el.classList.remove('wv')}),{threshold:[0,.25],rootMargin:'0px 0px -10% 0px'});
const words=()=>D.querySelectorAll('.sh h2,.sh p,.band h2,.band p,.dhero h1,.dhero p').forEach(el=>{
 if(el._wd||el.children.length||!el.textContent.trim())return;el._wd=1;if(R)return;
 const t=el.textContent,tk=t.split(/(\s+)/),cnt=tk.filter(w=>w&&!/^\s+$/.test(w)).length,step=Math.min(150,Math.max(60,3000/cnt)); /* 150ms/kata, dipadatkan hanya untuk paragraf panjang */
 let n=0;el.setAttribute('aria-label',t);el.classList.add('wt');
 el.innerHTML=tk.map(w=>!w||/^\s+$/.test(w)?w:'<span class="wd" aria-hidden="true" style="--w:'+Math.round(n++*step)+'ms">'+esc(w)+'</span>').join('');
 wio.observe(el)});

/* konten yang dibuat ulang oleh skrip situs (kartu, halaman departemen) ikut terdaftar */
let q;const init=()=>{clearTimeout(q);q=setTimeout(()=>{scan();words()},80)};
['feat','dcards','dp','side','viz','takeP','deptLead'].forEach(i=>{const e=D.getElementById(i);if(e){const m=new MutationObserver(init);m.observe(e,{childList:true,subtree:true});mos.push(m)}});
scan();words();addEventListener('load',init);

/* ===== tilt 3D + ripple ===== */
if(!R&&matchMedia('(pointer:fine)').matches){let cur;
 D.addEventListener('pointermove',e=>{const c=e.target.closest&&e.target.closest('.ms,.vis,.vc');if(cur&&cur!==c)cur.style.transform='';cur=c;if(!c)return;const r=c.getBoundingClientRect();
  c.style.transform='perspective(1000px) rotateX('+(-((e.clientY-r.top)/r.height-.5)*8).toFixed(2)+'deg) rotateY('+(((e.clientX-r.left)/r.width-.5)*8).toFixed(2)+'deg)'},{passive:true});
 D.documentElement.addEventListener('pointerleave',()=>{if(cur)cur.style.transform='';cur=null})}
D.addEventListener('click',e=>{const b=e.target.closest('.btn');if(!b||R)return;const r=b.getBoundingClientRect(),s=D.createElement('span');s.className='rip';s.style.cssText='left:'+(e.clientX-r.left)+'px;top:'+(e.clientY-r.top)+'px';b.appendChild(s);setTimeout(()=>s.remove(),650)});

/* cleanup saat halaman benar-benar ditutup (bukan saat masuk bfcache) */
addEventListener('pagehide',e=>{if(e.persisted)return;cio.disconnect();wio.disconnect();mos.forEach(m=>m.disconnect());live.forEach(stop)});
})();
