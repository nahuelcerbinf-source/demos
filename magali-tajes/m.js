// Humo de las dos bengalas, detrás de ella, y el nombre que se derrite al bajar.
(()=>{
  const R=document.documentElement;if(!R.classList.contains('mov'))return;
  const H=document.querySelector('.hero'),T=H.querySelector('h1'),c=H.querySelector('canvas'),x=c.getContext('2d');
  let t=0;const d=()=>{t=0;const k=Math.min(1,Math.max(0,scrollY/(H.offsetHeight*.75)));T.style.setProperty('--y',Math.round(1979+71*k))};
  addEventListener('scroll',()=>{t||(t=requestAnimationFrame(d))},{passive:true});d();
  // puntas de las bengalas, en proporción a la foto
  const F=[{x:.213,y:.472,c:'#ff5f83',vx:-.012,vy:-.05,n:26},{x:.94,y:.738,c:'#12b2e4',vx:.02,vy:-.06,n:24}];
  const im=[0,1,2].map(i=>{const m=new Image;m.src='img/h'+i+'.webp';return m});
  Promise.all(im.map(m=>m.decode())).then(()=>{
    const ti=F.map(f=>im.map(m=>{const k=document.createElement('canvas');k.width=k.height=256;const q=k.getContext('2d');q.drawImage(m,0,0);q.globalCompositeOperation='source-in';q.fillStyle=f.c;q.fillRect(0,0,256,256);return k}));
    c.width=960;c.height=540;const P=[];
    F.forEach((f,i)=>{for(let j=0;j<f.n;j++)P.push({f,s:ti[i][j%3],e:j/f.n,v:.075+Math.random()*.02,a:Math.random()*6,g:(Math.random()-.5)*.5,d:(Math.random()-.5)})});
    let u=0,on=1,id;const go=n=>{id=requestAnimationFrame(go);if(n-u<30)return;const dt=Math.min(.06,(n-u)/1e3);u=n;x.clearRect(0,0,960,540);
      for(const p of P){p.e+=dt*p.v*1.25;if(p.e>1){p.e-=1;p.d=Math.random()-.5}const e=p.e,l=e*9,z=14+300*Math.pow(e,.8);
        const X=(p.f.x+p.f.vx*l+p.d*.12*e+Math.sin(l*.8+p.a)*.008*e)*960,Y=(p.f.y+p.f.vy*l)*540;
        x.globalAlpha=Math.min(1,e*14)*Math.pow(1-e,1.3)*.75;x.save();x.translate(X,Y);x.rotate(p.a+p.g*l);x.drawImage(p.s,-z/2,-z/2,z,z);x.restore()}};
    new IntersectionObserver(([v])=>{cancelAnimationFrame(id);if(v.isIntersecting)id=requestAnimationFrame(go)}).observe(H);
  }).catch(()=>{});
})();
