(()=>{const $=(s,e=document)=>e.querySelector(s),$$=(s,e=document)=>[...e.querySelectorAll(s)];
const wa=t=>'https://wa.me/5493515897633?text='+encodeURIComponent(t);
$$('[data-wa]').forEach(a=>{a.href=wa(a.dataset.wa);a.target='_blank';a.rel='noopener'});
const quieto=matchMedia('(prefers-reduced-motion:reduce)').matches&&!/animada/.test(location.search);

/* Prismáticos. Los puntos están en píxeles de cuarto.webp (1080 x 1470) */
const P={kempes:[950,905,'El Kempes','El estadio asoma atrás de los árboles, del otro lado de la Circunvalación.'],
parque:[545,965,'El parque del Chateau','Todo ese verde que hay entre la Circunvalación y el estadio.'],
circunvalacion:[850,1085,'La Circunvalación','A 750 m. Pasa adelante, y en el medio quedan el río y los árboles.'],
rio:[890,1215,'El río','Corre al pie de la barranca, tapado por los árboles. Desde el dron se ve.']};
const vt=$('#vt'),im=$('img',vt),cv=$('#pr'),x=cv.getContext('2d'),que=$('#que'),bs=$$('#ch button');
const F={};for(const k in P){const i=new Image;i.onload=()=>{const b=document.createElement('canvas');b.width=42;b.height=25;const c=b.getContext('2d');c.drawImage(i,0,0,42,25);F[k]={i,b};pide()};i.src='img/v-'+k+'.webp'}
let w=0,h=0,d=1,s=1,ox=0,oy=0,q=[620,760],m=P.kempes.slice(0,2),act='',foco=0,mano=false,ve=true,raf=0,t0=0,sig=0,ult='';
const lim=(v,a,b)=>Math.max(a,Math.min(b,v));
function mide(){w=vt.clientWidth;h=vt.clientHeight;d=Math.min(devicePixelRatio||1,2.5);cv.width=w*d;cv.height=h*d;s=Math.max(w/1080,h/1470);const pp=getComputedStyle(im).objectPosition.split(' ').map(parseFloat);ox=(w-1080*s)*pp[0]/100;oy=(h-1470*s)*pp[1]/100;pide()}
const cerca=p=>{let k='',n=1e9;for(const j in P){const e=Math.hypot(P[j][0]-p[0],P[j][1]-p[1]);if(e<n){n=e;k=j}}return[k,n]};
function dice(k){if(k==ult)return;ult=k;que.firstChild.textContent=P[k][2];que.lastChild.textContent=P[k][3];bs.forEach(b=>{const o=b.dataset.v==k;b.setAttribute('aria-pressed',o);if(o&&b.parentNode.scrollWidth>b.parentNode.clientWidth)b.parentNode.scrollTo({left:b.offsetLeft-b.parentNode.offsetLeft-60,behavior:quieto?'auto':'smooth'})})}
function pinta(){const r=Math.min(w*.205,h*.185,165),g=r*.66,X=lim(q[0]*s+ox,r+g+14,w-r-g-14),Y=lim(q[1]*s+oy,r+6,h-r-6),[k,n]=cerca(q);
x.setTransform(d,0,0,d,0,0);x.clearRect(0,0,w,h);const forma=e=>{x.beginPath();x.arc(X-g,Y,r+e,0,7);x.closePath();x.moveTo(X+g+r+e,Y);x.arc(X+g,Y,r+e,0,7)};
x.save();x.shadowColor='#0b1322b0';x.shadowBlur=34*d;x.shadowOffsetY=14*d;x.fillStyle='#111a2b';forma(6);x.fill();x.restore();
x.save();forma(0);x.clip();const z=s*1.9;x.drawImage(im,X-q[0]*z,Y-q[1]*z,1080*z,1470*z);
const obj=lim((135-n)/75,0,1),L=F[k];foco+=(obj-foco)*(quieto?1:.11);if(Math.abs(obj-foco)<.004)foco=obj;
if(L&&foco>0){const H=Math.max(2*r,(2*r+2*g)*.6)*(1.12-.1*foco),W=H/.6,dx=(P[k][0]-q[0])*s*.9,dy=(P[k][1]-q[1])*s*.9;x.globalAlpha=Math.min(1,foco*2);x.drawImage(L.b,X-W/2+dx,Y-H/2+dy,W,H);x.globalAlpha=Math.max(0,foco*2-1);x.drawImage(L.i,X-W/2+dx,Y-H/2+dy,W,H);x.globalAlpha=1}
for(const c of[X-g,X+g]){const v=x.createRadialGradient(c,Y,r*.72,c,Y,r*1.02);v.addColorStop(0,'#0b132200');v.addColorStop(1,'#0b132270');x.fillStyle=v;x.beginPath();x.arc(c,Y,r,c<X?1:-2.14,c<X?5.28:2.14);x.fill()}x.restore();
if(n<135)dice(k);return Math.abs(obj-foco)>.003}
function paso(t){raf=0;const dt=Math.min(50,t-t0||16);t0=t;if(!mano&&!quieto&&ve&&t>sig){const ks=Object.keys(P);if(act!=='')act=ks[(ks.indexOf(act)+1)%ks.length];else act='kempes';m=P[act].slice(0,2);sig=t+4600}
const e=quieto?1:1-Math.pow(mano?.0000008:.02,dt/1000);q=[q[0]+(m[0]-q[0])*e,q[1]+(m[1]-q[1])*e];const mas=pinta();if(ve&&(mas||!mano&&!quieto||Math.hypot(m[0]-q[0],m[1]-q[1])>.4))pide()}
function pide(){if(!raf&&im.complete&&w)raf=requestAnimationFrame(paso)}
function va(e){const b=vt.getBoundingClientRect();let p=[lim((e.clientX-b.left-ox)/s,330,1000),lim((e.clientY-b.top-oy)/s,640,1290)];const[k,n]=cerca(p);if(n<(e.pointerType=='mouse'?60:115))p=P[k].slice(0,2);m=p;mano=true;pide()}
vt.addEventListener('pointerdown',va);vt.addEventListener('pointermove',e=>{if(e.pointerType=='mouse'||e.buttons)va(e)});
bs.forEach(b=>b.onclick=()=>{mano=true;m=P[b.dataset.v].slice(0,2);dice(b.dataset.v);pide()});
if(quieto){q=m.slice();}dice('kempes');im.complete?mide():im.onload=mide;new ResizeObserver(mide).observe(vt);
new IntersectionObserver(e=>{ve=e[0].isIntersecting;if(ve)pide()}).observe(vt);

/* Obra */
const O=[['jul25','Julio de 2025. Empieza el movimiento de suelo sobre la barranca.','Excavadora trabajando en la barranca'],['oct25','Octubre de 2025. Arman los hierros de la primera pantalla, el muro que sostiene el terreno.','Obreros armando hierros junto al muro'],['jun26','Junio de 2026. Desde el dron se ve el pozo del primer bloque, con sus bases marcadas.','Foto de dron del pozo de obra'],['sep26','Septiembre de 2026. El primer bloque ya asoma del pozo.','Foto de dron de la obra con encofrados'],['nov26','Noviembre de 2026. Arman la losa sobre la planta baja del bloque sur.','Foto de dron de la losa en construcción']],oi=$('#oi');
const obra=n=>{const o=O[n];oi.src='img/'+o[0]+'.webp';oi.alt=o[2];$('#ot').textContent=o[1];$$('#fe button').forEach(b=>b.setAttribute('aria-pressed',b.dataset.o==n))};
$$('#fe button').forEach(b=>b.onclick=()=>obra(+b.dataset.o));obra(4);

/* Mensaje */
const E={v:'al río y la barranca',d:'2 dormitorios'};const arma=()=>{$$('fieldset button').forEach(b=>b.setAttribute('aria-pressed',E[b.dataset.k]==b.dataset.t));const t=`Hola, busco un departamento de ${E.d} en Vistas de Villa Belgrano, con el balcón ${E.v}. ¿Qué queda disponible?`;$('#ms').textContent='“'+t+'”';const a=$('#mw');a.href=wa(t);a.target='_blank';a.rel='noopener'};
$$('fieldset button').forEach(b=>b.onclick=()=>{E[b.dataset.k]=b.dataset.t;arma()});arma();
if(!quieto){document.documentElement.classList.add('an');const o=new IntersectionObserver(l=>l.forEach(e=>{if(e.isIntersecting){e.target.classList.add('v');o.unobserve(e.target)}}),{rootMargin:'0px 0px -8%'});$$('.re').forEach(e=>o.observe(e))}
})();
