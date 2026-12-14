
(function(){
  if(matchMedia('(prefers-reduced-motion:reduce)').matches)return;
  var bg=document.querySelector('.bgfx');if(!bg)return;
  var cv=document.createElement('canvas');cv.id='stars';bg.insertBefore(cv,bg.firstChild);
  var cx=cv.getContext('2d'),W,H,dp=Math.min(devicePixelRatio||1,1.5),L=[],raf=0,tm=0,t0=0;
  function size(){W=innerWidth;H=innerHeight;cv.width=W*dp;cv.height=H*dp;cx.setTransform(dp,0,0,dp,0,0)}
  size();addEventListener('resize',size);
  function spawn(){
    tm=0;
    if(!document.hidden&&L.length<2){
      var a=(22+Math.random()*20)*Math.PI/180,v=520+Math.random()*340,d=320+Math.random()*320;
      L.push({x:W*(.3+Math.random()*.75),y:-10+Math.random()*H*.45,vx:-Math.cos(a)*v,vy:Math.sin(a)*v,t:0,life:d/v,len:120+Math.random()*90,c:Math.random()<.55?'205,225,255':'255,200,150'});
      if(!raf){t0=performance.now();raf=requestAnimationFrame(tick)}
    }
    plan();
  }
  function plan(){if(!tm&&!document.hidden)tm=setTimeout(spawn,2800+Math.random()*7200)}
  function tick(n){
    var dt=Math.min(.05,(n-t0)/1000);t0=n;cx.clearRect(0,0,W,H);
    for(var i=L.length-1;i>=0;i--){
      var s=L[i];s.t+=dt;var p=s.t/s.life;if(p>=1){L.splice(i,1);continue}
      s.x+=s.vx*dt;s.y+=s.vy*dt;
      var m=Math.hypot(s.vx,s.vy),tx=s.x-s.vx/m*s.len,ty=s.y-s.vy/m*s.len,al=Math.sin(Math.PI*p)*.9,g=cx.createLinearGradient(s.x,s.y,tx,ty);
      g.addColorStop(0,'rgba('+s.c+','+al+')');g.addColorStop(1,'rgba('+s.c+',0)');
      cx.strokeStyle=g;cx.lineWidth=1.6;cx.lineCap='round';cx.beginPath();cx.moveTo(s.x,s.y);cx.lineTo(tx,ty);cx.stroke();
      cx.fillStyle='rgba(255,255,255,'+al+')';cx.beginPath();cx.arc(s.x,s.y,1.7,0,6.283);cx.fill();
    }
    raf=L.length?requestAnimationFrame(tick):0;if(!raf)cx.clearRect(0,0,W,H);
  }
  document.addEventListener('visibilitychange',function(){if(document.hidden){clearTimeout(tm);tm=0;L.length=0}else plan()});
  addEventListener('pagehide',function(){clearTimeout(tm);cancelAnimationFrame(raf)});
  tm=setTimeout(spawn,1500);
})();
