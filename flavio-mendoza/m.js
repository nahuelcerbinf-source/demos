(()=>{if(!document.documentElement.classList.contains('mov'))return;
/* la cámara arranca en la acróbata y baja hasta que aparece él */
const s=document.querySelector('.cam'),p=s.querySelector('.pan'),i=p.querySelector('img');let r=0;
const f=()=>{r=0;const b=s.getBoundingClientRect(),H=innerHeight,W=p.clientWidth;if(b.top>H||b.bottom<0)return;
const t=Math.min(1,Math.max(0,-b.top/(b.height-H)*1.12)),e=t*t*(3-2*t),z=2.1-1.1*e;
/* punto de la foto que queda en el centro: de la cara de ella al cuadro entero */
const k=Math.max(W/3200,H/2133),ox=(W-3200*k)*(W<761?.52:.51),oy=(H-2133*k)*.5,px=ox+3200*k*.478,py=oy+2133*k*.25,cx=px+(W/2-px)*e,cy=py+(H/2-py)*e;
const X=Math.min(0,Math.max(W-W*z,W/2-cx*z)),Y=Math.min(0,Math.max(H-H*z,H/2-cy*z));
i.style.transform=`translate(${X.toFixed(1)}px,${Y.toFixed(1)}px) scale(${z.toFixed(4)})`;p.classList.toggle('b',t>.62)};
addEventListener('scroll',()=>{r=r||requestAnimationFrame(f)},{passive:true});addEventListener('resize',f);f()})()
