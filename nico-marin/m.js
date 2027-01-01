const $=i=>document.getElementById(i),mov=document.documentElement.classList.contains('mov');
/* inmersión: el agua sube con el scroll y la barra cuenta los metros */
const ini=$('inicio'),esc=ini.firstElementChild,mar=$('mar'),no=$('noche'),sube=document.querySelector('.sube'),barra=$('barra'),m=$('m');let pe=0;
const mide=()=>{pe=0;const H=innerHeight,y=scrollY,s=mov?Math.min(1,y/(ini.offsetHeight-H||1)):0;esc.style.setProperty('--s',s);barra.classList.toggle('fo',mov?s>.72:y>H*.45);
 const a=mar.offsetTop-H,b=no.offsetTop,c=sube.offsetTop,d=c+sube.offsetHeight*.7,p=y<b?(y-a)/(b-a):y<c?1:1-(y-c)/(d-c);m.textContent=Math.round(30*Math.max(0,Math.min(1,p)))};
addEventListener('scroll',()=>{if(!pe)pe=requestAnimationFrame(mide)},{passive:true});addEventListener('resize',mide);mide();
/* linterna */
const mu=e=>{const r=no.getBoundingClientRect();no.style.setProperty('--x',e.clientX-r.left+'px');no.style.setProperty('--y',e.clientY-r.top+'px')};
no.addEventListener('pointermove',mu);no.addEventListener('pointerdown',e=>{if(!e.target.closest('button'))mu(e)});
$('pr').onclick=e=>{const o=no.classList.toggle('on');e.target.setAttribute('aria-pressed',o);e.target.textContent=o?'Volver a la linterna':'Prender todo'};
/* obra en la pared y mensaje */
const th=$('th'),ma=$('ma'),ops=$('ops'),cua=$('cua');let k='tortuga',mc='madera',mot='o';
const pr=(c,f)=>[...c.children].forEach(b=>b.setAttribute('aria-pressed',f(b)));
const nombre=()=>th.querySelector(`[data-k=${k}]`).getAttribute('aria-label');
const pinta=()=>{pr(th,b=>b.dataset.k===k);pr(ma,b=>b.dataset.m===mc);pr(ops,b=>b.dataset.t===mot);$('ci').src=`img/${k}.webp`;$('ci').alt=nombre()+' en la pared';cua.dataset.m=mc;
 $('msj').textContent='Hola Nico! '+(mot==='o'?`Quiero la foto "${nombre()}" para mi casa, ${mc==='sin'?'sin marco':'con marco '+(mc==='negro'?'negro':'de madera')}. Qué tamaños tenés y cuánto sale?`:mot)};
th.onclick=e=>{const b=e.target.closest('button');if(b){k=b.dataset.k;mot='o';pinta()}};ma.onclick=e=>{const b=e.target.closest('button');if(b){mc=b.dataset.m;mot='o';pinta()}};ops.onclick=e=>{const b=e.target.closest('button');if(b){mot=b.dataset.t;pinta()}};
document.addEventListener('click',e=>{const a=e.target.closest('[data-o]');if(a){k=a.dataset.o;mot='o';pinta()}});$('ped').onclick=()=>{mot='o';pinta()};pinta();
$('ig').onclick=async()=>{let ok=1;try{await navigator.clipboard.writeText($('msj').textContent)}catch(e){ok=0}$('ay').textContent=ok?'Mensaje copiado. Pegalo en el chat de @nicomarinb.':'No se pudo copiar solo. Mantené apretado el mensaje de arriba para copiarlo.';open('https://ig.me/m/nicomarinb','_blank','noopener')};
