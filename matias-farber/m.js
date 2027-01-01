const $=i=>document.getElementById(i),mov=document.documentElement.classList.contains('mov');
/* lupa: la misma mesa repetida en positivo, recortada en un círculo */
const tab=$('tab'),pos=document.createElement('div'),den=document.createElement('div');pos.className='capa pos';den.innerHTML=$('neg').innerHTML;pos.append(den);tab.insertBefore(pos,$('lupa'));
let x=0,y=0,tx=0,ty=0,W=0,H=0,libre=mov,ver=true,k=0,t0=0,raf=0;
const hojas=()=>[...$('neg').children].filter(h=>h.offsetWidth).map(h=>[h.offsetLeft+h.offsetWidth*.5,h.offsetTop+h.offsetHeight*.36]).filter(p=>p[1]<H-40);
const pon=()=>{tab.style.setProperty('--lx',x+'px');tab.style.setProperty('--ly',y+'px')};
const medir=()=>{W=tab.clientWidth;H=tab.clientHeight;const p=hojas()[0];x=tx=p[0];y=ty=p[1];pon()};
const paso=t=>{raf=0;if(libre&&t-t0>2400){t0=t;const h=hojas();k=(k+1)%h.length;[tx,ty]=h[k]}
  const v=libre?.045:.3;x+=(tx-x)*v;y+=(ty-y)*v;pon();if(ver&&(libre||Math.abs(tx-x)+Math.abs(ty-y)>.3))raf=requestAnimationFrame(paso)};
const anda=()=>{if(!raf&&ver)raf=requestAnimationFrame(paso)};
const ir=e=>{const r=tab.getBoundingClientRect();libre=false;tx=Math.max(0,Math.min(W,e.clientX-r.left));ty=Math.max(0,Math.min(H,e.clientY-r.top));if(!mov){x=tx;y=ty;pon()}else anda()};
tab.addEventListener('pointermove',e=>{if(e.pointerType==='mouse'||e.target.id==='lupa')ir(e)});tab.addEventListener('click',ir);
$('lupa').addEventListener('pointerdown',e=>{e.target.setPointerCapture(e.pointerId);ir(e)});
new IntersectionObserver(e=>{ver=e[0].isIntersecting;if(libre)anda()}).observe(tab);
let aw=0;addEventListener('resize',()=>{if(innerWidth!==aw){aw=innerWidth;medir()}});aw=innerWidth;medir();document.fonts.ready.then(()=>{if(libre)anda()});
/* sesión */
const uso=$('uso'),pel=$('pel'),on=g=>g.querySelector('[aria-pressed=true]');
const pinta=()=>{const u=on(uso),p=on(pel);$('ux').textContent=u.dataset.x;$('px').textContent=p.dataset.x;$('act').style.setProperty('--w',p.dataset.w);$('act').style.setProperty('--h',p.dataset.h);
  const n=u.textContent.toLowerCase();$('msj').textContent='Hola Matías! Quiero hacer '+(n==='book'?'un book':n==='retrato de artista'?'un retrato de artista':n)+' en '+p.textContent+'. Qué fechas tenés y cuánto sale?'};
for(const g of[uso,pel])g.addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;on(g).setAttribute('aria-pressed','false');b.setAttribute('aria-pressed','true');$('aviso').textContent='';pinta()});
$('ir').onclick=()=>{const a=$('aviso');(navigator.clipboard?navigator.clipboard.writeText($('msj').textContent):Promise.reject()).then(()=>a.textContent='Mensaje copiado, pegalo en el chat.',()=>a.textContent='Copiá el mensaje de arriba y pegalo en el chat.')};pinta();
