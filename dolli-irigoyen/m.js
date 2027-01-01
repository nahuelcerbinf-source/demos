// El humo sale de las brasas y pasa por delante del nombre.
(()=>{
  if(!document.documentElement.classList.contains('mov'))return;
  const c=document.querySelector('.esc canvas'),x=c.getContext('2d'),W=480,H=430;c.width=W;c.height=H;
  const s=document.createElement('canvas');s.width=s.height=128;const q=s.getContext('2d'),g=q.createRadialGradient(64,64,0,64,64,64);
  g.addColorStop(0,'rgba(240,240,238,.5)');g.addColorStop(.5,'rgba(240,240,238,.17)');g.addColorStop(1,'rgba(240,240,238,0)');q.fillStyle=g;q.fillRect(0,0,128,128);
  const N=64,P=Array.from({length:N},(_,i)=>({a:i/N,r:Math.random(),k:Math.random()*6.28}));let on=true,l=0;
  new IntersectionObserver(e=>{on=e[0].isIntersecting;if(on)requestAnimationFrame(f)}).observe(c);
  function f(t){if(!on)return;requestAnimationFrame(f);if(t-l<32)return;const d=Math.min(60,t-l);l=t;x.clearRect(0,0,W,H);
    for(const p of P){p.a+=d/13000;if(p.a>1){p.a-=1;p.r=Math.random()}
      const a=p.a,y=H*(.84-.72*a),X=W*(.09+.07*p.r+.3*a*a)+Math.sin(a*7+p.k*.35+t/4200)*W*.03*(.3+a),z=14+95*a;
      x.globalAlpha=Math.min(1,a*7)*(1-a)*.62;x.drawImage(s,X-z/2,y-z/2,z,z)}}
})();
