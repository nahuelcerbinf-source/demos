(()=>{if(!document.documentElement.classList.contains('mov'))return;
/* la sombra se corre para el lado contrario de la luz que llevás con el mouse */
const h=document.querySelector('.hero');
if(matchMedia('(hover:hover)').matches){let tx=0,ty=0,x=0,y=0,r=0;const q=()=>{x+=(tx-x)*.09;y+=(ty-y)*.09;h.style.setProperty('--x',x.toFixed(3));h.style.setProperty('--y',y.toFixed(3));r=Math.abs(tx-x)+Math.abs(ty-y)>.003?requestAnimationFrame(q):0};
h.addEventListener('pointermove',e=>{tx=e.clientX/innerWidth*2-1;ty=e.clientY/innerHeight*2-1;r=r||requestAnimationFrame(q)})}
/* la boca de la caverna: un contorno de piedra que se agranda */
const s=document.querySelector('.sal'),d=s.querySelector('.dia'),k=[...Array(96)].map((_,i)=>{const a=i/96*6.2832;return 1+.1*Math.sin(3*a+1)+.06*Math.sin(5*a+2.4)+.035*Math.sin(11*a)+.02*Math.sin(23*a+1)});let p=0;
const f=()=>{p=0;const b=s.getBoundingClientRect(),H=innerHeight;if(b.top>H||b.bottom<0)return;const t=Math.min(1,Math.max(0,(H*.75-b.top)/(b.height-H*.45))),z=.05+1.5*t*t*(1.6-.6*t);
d.classList.toggle('ya',t>.58);d.style.clipPath=t>=.97?'none':`polygon(${k.map((v,i)=>{const a=i/k.length*6.2832;return`${(50+Math.cos(a)*v*z*52).toFixed(1)}% ${(50+Math.sin(a)*v*z*66).toFixed(1)}%`}).join()})`};
addEventListener('scroll',()=>{p=p||requestAnimationFrame(f)},{passive:true});addEventListener('resize',f);f()})()
