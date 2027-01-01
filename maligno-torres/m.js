/* al bajar, los saltos de la portada siguen su camino y el del contacto se te viene encima */
(()=>{if(!document.documentElement.classList.contains('mov'))return;
const h=document.querySelector('.hero'),s=[['.s1',-.05,-.28,-10],['.s2',-.22,-.34,-26],['.s3',-.16,.12,-16]].map(([q,x,y,r])=>[document.querySelector(q),x,y,r]),c=document.querySelector('.con'),m=c.querySelector('img');
let p=0;const f=()=>{p=0;const y=scrollY,H=h.offsetHeight;if(y<H+60)s.forEach(([e,a,b,r])=>{const k=Math.max(0,y/H);e.style.transform=k?`translate(${a*k*innerWidth}px,${b*k*H}px) rotate(${r*k}deg)`:''});
const b=c.getBoundingClientRect();if(b.top<innerHeight&&b.bottom>0){const k=Math.min(1,Math.max(0,(innerHeight-b.top)/Math.min(innerHeight,b.height)));m.style.transform=`scale(${.62+.38*k}) rotate(${(1-k)*-34}deg)`}};
addEventListener('scroll',()=>{p=p||requestAnimationFrame(f)},{passive:true});addEventListener('resize',f);f()})()
