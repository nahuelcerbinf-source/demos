(()=>{
const $=s=>document.querySelector(s),D=document,H=D.documentElement;
const anim=/[?&]animada/.test(location.search);const quieto=!anim&&matchMedia('(prefers-reduced-motion: reduce)').matches;if(quieto)H.classList.add('q');
const cl=(v,a=0,b=1)=>Math.min(b,Math.max(a,v)),tr=(p,a,b)=>cl((p-a)/(b-a)),su=t=>t*t*(3-2*t),mz=(a,b,t)=>a+(b-a)*t;
// ---- llegada: el frente; al bajar la vista sube al techo, se abre la terraza y se entra por la ventana ovalada a la pileta
const sec=$('#llegada'),esc=$('#esc'),mar=$('#mar'),fre=$('#fre'),fic=$('#fic'),ter=$('#ter'),tf=$('#tf'),pil=$('#pil'),pf=$('#pf'),pt=$('#pt'),t2=$('#t2'),cab=$('#cab');
// frente: 1340 x 1920; terraza: 1200 x 799, ventana ovalada en (217,272); pileta: 1072 x 712
const VX=217,VY=272,VA=50,VB=226;let W,A,g={};
function mide(){W=esc.clientWidth;A=esc.clientHeight;const av=$('.aviso').offsetHeight;esc.style.setProperty('--av',av+'px');const cel=W<=760||W<=A,hc=cab.offsetHeight;
  const m=cel?[hc,0,fic.offsetHeight,0]:[hc,0,0,W*.45],pw=W-m[3],ph=A-m[0]-m[2],s0=Math.max(pw/905,ph/1840),s1=Math.max(W/1340,s0);
  // la esquina de abajo a la derecha de la foto va con la del marco
  const vis=cel?0:av;const a0={s:s0,x:W-1340*s0,y:A-m[2]-vis-1418*s0},a1={s:s1,x:(W-1340*s1)*.5,y:A*.62-70*s1};
  const e=Math.max(W/1200,A/799),tx=cl(W*(cel?.5:.16)-VX*e,W-1200*e,0),ty=(A-799*e)*.35;tf.style.width=1200*e+'px';tf.style.height=799*e+'px';
  const k=Math.max(W/1072,A/712),px=(W-1072*k)*.5,py=(A-712*k)*.35;pf.style.width=1072*k+'px';pf.style.height=712*k+'px';pf.style.transform=`translate3d(${px}px,${py}px,0)`;
  Object.assign(g,{m,a0,a1,e,tx,ty});pinta()}
function pinta(){
  const r=sec.getBoundingClientRect(),p=cl(-r.top/(r.height-A));cab.classList.toggle('no',p>.07&&r.bottom>=A*.6);if(r.bottom<0)return;
  const t=su(tr(p,.02,.27)),c=su(tr(p,.05,.19)),c0=su(tr(p,.03,.1)),{m,a0,a1}=g;
  mar.style.clipPath=`inset(${m.map((v,i)=>(v*(1-(i?c:c0))).toFixed(1)+'px').join(' ')})`;const s=mz(a0.s,a1.s,t);fre.style.transform=`translate3d(${mz(a0.x,a1.x,t).toFixed(1)}px,${mz(a0.y,a1.y,t).toFixed(1)}px,0) scale(${s.toFixed(4)})`;
  fic.style.opacity=1-tr(p,.04,.1);fic.style.visibility=p>.1?'hidden':'visible';
  const o=tr(p,.27,.43),O=o*o*(3-2*o);ter.style.visibility=o&&p<.83?'visible':'hidden';mar.style.visibility=p>.44?'hidden':'visible';
  const R=Math.hypot(W/2,A*.72)*1.02;ter.style.clipPath=o>=1?'none':`ellipse(${(R*O*mz(.42,1,O)).toFixed(1)}px ${(R*O).toFixed(1)}px at 50% ${mz(30,28,O)}%)`;
  t2.style.opacity=tr(p,.4,.45)*(1-tr(p,.55,.59));t2.style.visibility=p>.59||p<.4?'hidden':'visible';ter.querySelector('.vel').style.opacity=1-tr(p,.55,.6);
  // entrar por la ventana
  const z=su(tr(p,.56,.8)),n=Math.hypot(W/2/(VA*g.e),A/2/(VB*g.e))*1.06,k=Math.exp(Math.log(n)*z),q=g.e*k,cx=mz(g.tx+VX*g.e,W/2,su(tr(z,0,.45))),cy=mz(g.ty+VY*g.e,A/2,su(tr(z,0,.45)));
  tf.style.transform=`translate3d(${(cx-VX*q).toFixed(1)}px,${(cy-VY*q).toFixed(1)}px,0) scale(${k.toFixed(4)})`;
  const h=su(tr(p,.56,.66));pil.style.visibility=h?'visible':'hidden';pil.style.opacity=h;pil.style.clipPath=z>=1?'none':`ellipse(${(VA*q).toFixed(1)}px ${(VB*q).toFixed(1)}px at ${cx.toFixed(1)}px ${cy.toFixed(1)}px)`;
  const b=su(tr(p,.79,.86));pt.style.opacity=pil.querySelector('.vel').style.opacity=b;pt.style.visibility=b<.02?'hidden':'visible'}
let pd=0;addEventListener('scroll',()=>{if(!pd){pd=1;requestAnimationFrame(()=>{pd=0;pinta()})}},{passive:true});addEventListener('resize',mide);mide();D.fonts&&D.fonts.ready.then(mide);
// ---- habitaciones
const HAB={classic:['Classic','27 m²','Cama grande, escritorio junto a la ventana y placard francés.','la Classic','Habitación Classic con cama grande, escritorio y cortinas claras'],
luxury:['Luxury','32 m²','Cinco metros más que la Classic, con un sillón para leer al lado de la ventana.','la Luxury','Habitación Luxury con sillón rayado, apoyapiés y cama con respaldo tapizado'],
junior:['Junior Suite','38 m²','Seis metros más que la Luxury.','la Junior Suite','Habitación con cama grande, sillón y placard de estilo francés'],
suite:['Suite Sainte Jeanne','42 m²','La más grande. Tiene diván, sillón, escritorio y los cuadros del hotel.','la Suite Sainte Jeanne','Suite con lámparas de porcelana, diván rayado y araña']};
const hf=$('#hf'),hl=$('#hl'),qu=$('#qu');for(const k in HAB)qu.add(new Option(HAB[k][0],k));
hl.innerHTML=Object.entries(HAB).map(([k,h])=>`<div class="hr"><h3><button type="button" data-h="${k}" aria-expanded="false" aria-controls="h_${k}"><span>${h[0]}</span><b>${h[1]}</b></button></h3><div class="hd" id="h_${k}" hidden><p>${h[2]}</p><p class="ac"><a class="bt" href="#consultar" data-q="${k}">Consultar por esta</a>${k==='suite'?'<a class="lk" href="#suite">Recorrerla en 3D</a>':''}</p></div></div>`).join('');
function elige(k,pri){hl.querySelectorAll('[data-h]').forEach(b=>{const s=b.dataset.h===k;b.setAttribute('aria-expanded',s);$('#h_'+b.dataset.h).hidden=!s});const im=new Image(1200,800);im.alt=HAB[k][4];if(pri)im.loading='lazy';else im.className='en';im.src=`img/${k}.webp`;hf.querySelector('figcaption')?.remove();hf.append(im);while(hf.querySelectorAll('img').length>2)hf.querySelector('img').remove();if(k==='junior')hf.insertAdjacentHTML('beforeend','<figcaption>Foto para reemplazar por una propia de la Junior Suite</figcaption>')}
hl.addEventListener('click',e=>{const b=e.target.closest('[data-h]');if(b)elige(b.dataset.h)});elige('classic',1);
// ---- caja de macarons: cada sabor es una foto de la caja llena y se muestra solo el casillero elegido
const SAB={coco:'Coco',capuccino:'Capuccino',nutella:'Nutella',pistacho:'Pistacho',chocolate:'Chocolate'},caja=$('#caja'),sab=$('#sab'),mq=$('#mq'),mf=$('#mf');let cj=Array(6).fill(null),cerrada=0,cargo=0;
const XS=[10.77,36.92,63.08,89.23],YS=[20.84,47.67,73.03],CE=i=>{const c=i%3,f=i>2?1:0;return[XS[c],YS[f],XS[c+1],YS[f+1]]};
caja.innerHTML='<img src="img/c_vacia.webp" width="1200" height="936" alt="Caja de macarons de la pastelería, vista de arriba" loading="lazy">'+cj.map((_,i)=>`<div class="cel" data-i="${i}"></div>`).join('')+'<img class="tapa" src="img/c_cerrada.webp" width="1200" height="936" alt="" loading="lazy">'+cj.map((_,i)=>{const[a,b,c,d]=CE(i);return`<button type="button" data-s="${i}" style="left:${a}%;top:${b}%;width:${c-a}%;height:${d-b}%" hidden></button>`}).join('');
sab.innerHTML=Object.entries(SAB).map(([k,n])=>`<button type="button" data-k="${k}"><i></i>${n}<span></span></button>`).join('');
function lista(){const c={};cj.forEach(k=>k&&(c[k]=(c[k]||0)+1));const p=Object.entries(c).map(([k,n])=>`${n} de ${SAB[k].toLowerCase()}`);return p.length>1?p.slice(0,-1).join(', ')+' y '+p[p.length-1]:p.join('')}
function caj(nue){const n=cj.filter(Boolean).length;
  cj.forEach((k,i)=>{const e=caja.querySelector(`[data-i="${i}"]`),b=caja.querySelector(`[data-s="${i}"]`),[x,y,x2,y2]=CE(i);e.className='cel'+(nue===i?' cae':'');e.style.backgroundImage=k?`url(img/c_${k}.webp)`:'none';e.style.clipPath=`inset(${y}% ${100-x2}% ${100-y2}% ${x}%)`;b.hidden=!k||!!cerrada;if(k)b.setAttribute('aria-label','Sacar el de '+SAB[k].toLowerCase())});
  caja.classList.toggle('ce',!!cerrada);sab.querySelectorAll('button').forEach(b=>{b.disabled=n>5;const q=cj.filter(k=>k===b.dataset.k).length;b.querySelector('span').textContent=q||''});
  mq.textContent=cerrada?'Va en tu mensaje al hotel.':n===0?'Tocá un sabor para ponerlo en la caja.':n<6?(6-n===1?'Falta 1.':`Faltan ${6-n}.`)+' Si querés sacar uno, tocalo.':'La caja está completa.';
  mf.innerHTML=cerrada?'<a class="bt" href="#consultar">Elegir las fechas</a><button type="button" class="lk" data-c="abrir">Abrir la caja</button>':n===6?'<button type="button" class="bt" data-c="cerrar">Cerrar la caja</button>':'';texto()}
sab.addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;const i=cj.indexOf(null);if(i<0)return;cj[i]=b.dataset.k;caj(i)});
caja.addEventListener('click',e=>{const b=e.target.closest('[data-s]');if(b){cj[b.dataset.s]=null;caj()}});
mf.addEventListener('click',e=>{const c=e.target.dataset.c;if(c==='cerrar')cerrada=1;else if(c==='abrir')cerrada=0;if(c)caj()});
new IntersectionObserver((e,o)=>{if(e[0].isIntersecting){o.disconnect();for(const k in SAB){const u=`img/c_${k}.webp`;(new Image).src=u;const i=sab.querySelector(`[data-k=${k}] i`);i.style.cssText=`background-image:url(${u});background-size:240px 187.2px;background-position:-90px -40px`}}},{rootMargin:'900px'}).observe(caja);
// ---- consulta por mail
const de=$('#de'),sa=$('#sa'),pe=$('#pe'),msj=$('#msj'),wa=$('#wa'),iso=d=>new Date(d-d.getTimezoneOffset()*6e4).toISOString().slice(0,10),mas=(s,n)=>{const d=new Date(s+'T12:00');d.setDate(d.getDate()+n);return iso(d)};
const hoy=iso(new Date());de.min=hoy;{const v=new Date();v.setDate(v.getDate()+((5-v.getDay()+7)%7||7));de.value=iso(v);sa.value=mas(de.value,2);sa.min=mas(de.value,1)}
const fe=s=>new Date(s+'T12:00').toLocaleDateString('es-AR',{weekday:'long',day:'numeric',month:'long'}).replace(',','');
function texto(){const M='https://wa.me/5491144098528';if(!de.value||!sa.value){msj.textContent='Elegí las dos fechas y se arma solo.';wa.href=M;return}
  if(de.value<hoy)de.value=hoy;sa.min=mas(de.value,1);if(sa.value<=de.value)sa.value=mas(de.value,1);
  const n=Math.round((new Date(sa.value+'T12:00')-new Date(de.value+'T12:00'))/864e5),t=`Hola. ¿Tienen lugar del ${fe(de.value)} al ${fe(sa.value)}, ${n} ${n===1?'noche':'noches'}, en ${HAB[qu.value][3]} para ${pe.value} ${pe.value==='1'?'persona':'personas'}? ¿Cuánto sale?${cerrada?` Nos gustaría que nos espere una caja de macarons: ${lista()}.`:''}`;
  msj.textContent=t;wa.href=M+'?text='+encodeURIComponent(t)}
[de,sa,qu,pe].forEach(e=>e.addEventListener('change',texto));$('#rf').addEventListener('submit',e=>e.preventDefault());
D.addEventListener('click',e=>{const a=e.target.closest('a[data-q]');if(a){qu.value=a.dataset.q;texto()}});caj();
// ---- recorrido
const visor=$('#visor'),carga=$('#carga'),pl=$('#plano');let api=null,pedido=0,entro=0,visto=0;
pl.innerHTML=`<g transform="scale(1 -1)"><path d="M-3.2 -2.1H2.8V2.1H2.5V3.3H1.1V2.1H-3.2V1.7H-4.7V.7H-3.2Z" fill="#fff" stroke="#2a2320" stroke-width=".14" stroke-linejoin="round"/><path d="M2.8 -.85V.85" stroke="#8fb6cf" stroke-width=".18"/><path d="M-4.7 .8V1.6" stroke="#fff" stroke-width=".18"/><g fill="#f0e2cf" stroke="#8a7460" stroke-width=".04"><rect x="-.1" y="-2.06" width="1.9" height="2.06"/><rect x="-.68" y="-2.06" width=".5" height=".42"/><rect x="1.95" y="-2.06" width=".48" height=".42"/><rect x="-2.75" y="-2.04" width="1.77" height=".76"/><rect x="-2.55" y="1.42" width="1.35" height=".62"/><circle cx="-1.86" cy="1.14" r=".24"/><circle cx="2.02" cy="1.52" r=".38"/><circle cx="1.78" cy=".93" r=".24"/><rect x="1.16" y="2.66" width="1.28" height=".58"/></g><g fill="#fff" stroke="#8a7460" stroke-width=".04"><rect x="0" y="-1.98" width=".8" height=".42"/><rect x=".9" y="-1.98" width=".8" height=".42"/></g><rect x="-.1" y="-.5" width="1.9" height=".44" fill="#3d4960"/>
<g id="yo"><path d="M0 0L1.4 .9A1.7 1.7 0 0 0 1.4 -.9Z" fill="#bf2723" opacity=".32"/><circle r=".22" fill="#bf2723" stroke="#fff" stroke-width=".07"/></g></g>`;
const yo=$('#yo');
function cambio(e){yo.setAttribute('transform',`translate(${e.x.toFixed(2)} ${e.y.toFixed(2)}) rotate(${(e.ya*180/Math.PI).toFixed(1)})`)}
function carga3d(){if(pedido)return;pedido=1;const s=D.createElement('script');s.src='cuarto.js';s.onload=async()=>{try{api=await CUARTO.montar(visor,{quieto,cambio,chico:Math.min(innerWidth,innerHeight)<700});window.__api=api;carga.classList.add('ya');setTimeout(()=>carga.hidden=true,900);entra()}catch(x){falla()}};s.onerror=falla;D.body.append(s)}
function falla(){carga.querySelector('p').textContent='Este teléfono no puede abrir el recorrido en 3D. Así se ve la habitación.';pedido=2}
function entra(){if(api&&visto&&!entro){entro=1;api.entrar()}}
new IntersectionObserver((e,o)=>{if(e[0].isIntersecting){carga3d();o.disconnect()}},{rootMargin:'1200px 0px'}).observe(visor);
new IntersectionObserver((e,o)=>{if(e[0].isIntersecting){visto=1;entra();if(entro)o.disconnect()}},{threshold:.55}).observe(visor);
function marca(m){D.querySelectorAll('[data-modo]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.modo===m))}
visor.addEventListener('click',e=>{const b=e.target.closest('button');if(!b||!api)return;entro=1;if(b.dataset.modo){api.modo(b.dataset.modo);marca(b.dataset.modo)}else if(b.dataset.ir){marca('recorrer');api.ir(b.dataset.ir)}});
pl.addEventListener('click',e=>{if(!api)return;const r=pl.getBoundingClientRect();entro=1;marca('recorrer');api.a((e.clientX-r.left)/r.width*8.7-5,3.55-(e.clientY-r.top)/r.height*5.9)});
})();
