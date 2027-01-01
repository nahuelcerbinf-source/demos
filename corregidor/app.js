(()=>{
const $=s=>document.querySelector(s),D=document,H=D.documentElement;
const anim=/[?&]animada/.test(location.search);const quieto=!anim&&matchMedia('(prefers-reduced-motion: reduce)').matches;if(quieto)H.classList.add('q');
const cl=(v,a=0,b=1)=>Math.min(b,Math.max(a,v)),tr=(p,a,b)=>cl((p-a)/(b-a)),su=t=>t*t*(3-2*t),mz=(a,b,t)=>a+(b-a)*t;
// ---- llegada: la cámara baja por la plaza hasta la calle y ahí está la entrada del hotel
const sec=$('#llegada'),esc=$('#esc'),cie=$('#cie'),tit=$('#tit'),bie=$('#bie'),lt=$('#let'),pis=$('#pis'),pla=$('#pla'),noc=$('#noc'),des=$('#des'),lle=$('#lle'),ent=$('#ent'),fic=$('#fic'),o1=$('#o1'),o2=$('#o2'),cab=$('#cab');
// píxeles de la foto: 1366 x 1741, horizonte en 708, la foto de adelante arranca en 430
const F={w:1366,h:1741,hz:708,co:430,cx:690};let W,A,g={};
function mide(){W=esc.clientWidth;A=esc.clientHeight;const cel=W<760||W/A<.9,ch=cab.offsetHeight;
  const hy=A*(cel?.5:.63),s=Math.max(W/F.w,hy/F.hz*1.01,(A-hy)/900),x=cl(W/2-F.cx*s,W-F.w*s,0),y0=hy-F.hz*s,y1=ch-F.h*s+2;
  cie.style.width=F.w*s+'px';cie.style.height=760*s+'px';pis.style.width=F.w*s+'px';pla.style.top=F.co*s+'px';pla.style.height=1311*s+'px';
  noc.style.top=F.hz*s*1.25+'px';noc.style.height=(F.h-F.hz*1.25)*s+4+'px';
  // título detrás de los edificios
  tit.classList.toggle('dos',cel);lt.style.fontSize='100px';const ra=lt.offsetWidth/100,bi=cel?25:Math.max(25,A*.046),li=cel?2:1,f=Math.min((W-(cel?36:2*Math.max(40,W*.07)))/ra,(hy-ch-bi*1.7)/(li*.92+.02));
  lt.style.fontSize=f+'px';const bx=(W-lt.offsetWidth)/2,by=hy-f*(li*.92-.06);lt.style.left=bx+'px';lt.style.top=by+'px';bie.style.fontSize=bi+'px';bie.style.left=bx+f*.03+'px';bie.style.top=by-bi*(cel?1:.95)+'px';
  des.style.left=-x+(cel?20:Math.max(40,W*.05))+'px';des.style.top=F.h*s*.655+'px';
  // entrada
  const hh=A-ch;Object.assign(lle.style,{left:-x+'px',top:F.h*s-2+'px',width:W+'px',height:hh+'px'});
  if(cel){lle.style.gridTemplateColumns='100%';lle.style.gridTemplateRows=`${Math.round(hh*.56)}px 1fr`;fic.style.gridRow='2';fic.style.gridColumn='1';ent.style.gridColumn='1';ent.firstElementChild.style.objectPosition='72% 0'}else{lle.style.gridTemplateColumns=lle.style.gridTemplateRows=fic.style.gridRow=fic.style.gridColumn=ent.style.gridColumn=ent.firstElementChild.style.objectPosition=''}
  const ew=ent.clientWidth,eh=ent.clientHeight,k=173*Math.max(ew/1024,eh/723);o1.style.height=k+'px';o2.style.top=k+'px';
  Object.assign(g,{cel,s,x,y0,y1});pinta()}
function pinta(){
  const r=sec.getBoundingClientRect(),p=cl(-r.top/(r.height-A));if(r.bottom<0){cab.classList.add('f');return}
  const e=su(tr(p,.03,.84)),y=mz(g.y0,g.y1,e),dy=y-g.y0,t=`translate3d(${g.x.toFixed(2)}px,${y.toFixed(2)}px,0)`;
  cie.style.transform=pis.style.transform=t;tit.style.transform=`translate3d(0,${(dy*.5).toFixed(2)}px,0)`;
  tit.style.visibility=cie.style.visibility=dy<-A?'hidden':'visible';bie.style.opacity=1-tr(p,.1,.2);
  noc.style.opacity=tr(e,.1,.5);des.style.opacity=quieto?1:Math.min(tr(e,.34,.44),1-tr(e,.66,.74));
  // las luces: primero titila el cartel, después se ilumina la entrada
  const q=tr(p,.74,.88);o1.style.opacity=q<.12?.9:q<.2?.25:q<.28?.8:q<.34?.1:q<.4?.5:0;o2.style.opacity=.9*(1-su(tr(q,.4,1)));
  cab.classList.toggle('f',e>.12)}
let pd0=0;addEventListener('scroll',()=>{if(!pd0){pd0=1;requestAnimationFrame(()=>{pd0=0;pinta()})}},{passive:true});addEventListener('resize',mide);mide();D.fonts&&D.fonts.load('100px Gloock').then(mide,mide);
// ---- la ventana
const ho=$('#hora'),f2=$('#f2'),f3=$('#f3'),hb=[...D.querySelectorAll('.hl button')];let ht=0;
function hora(){const v=+ho.value;f2.style.opacity=su(cl(v/100));f3.style.opacity=su(cl(v/100-1));const k=Math.round(v/100);hb.forEach((b,i)=>b.classList.toggle('si',i===k));ho.setAttribute('aria-valuetext',hb[k].textContent)}
function va(h){cancelAnimationFrame(ht);if(quieto){ho.value=h;hora();return}const a=+ho.value,t0=performance.now(),d=300+Math.abs(h-a)*7;(function c(t){const k=cl((t-t0)/d);ho.value=mz(a,h,su(k));hora();if(k<1)ht=requestAnimationFrame(c)})(t0)}
ho.addEventListener('input',()=>{cancelAnimationFrame(ht);hora()});ho.addEventListener('pointerdown',()=>cancelAnimationFrame(ht));hb.forEach(b=>b.addEventListener('click',()=>va(+b.dataset.h)));hora();
// ---- habitaciones (datos de la web del hotel; precio de su reserva oficial, 1/1/2027)
const PR=90909.09,pe=n=>'$ '+Math.round(n).toLocaleString('es-AR');
const HAB={ma:['Doble matrimonial','En pareja','doble','Habitación con cama grande, acolchado bordó y flores blancas','Cama grande, aire, calefacción, frigobar y caja de seguridad.',PR],
tw:['Doble twin','Somos dos, camas separadas','twin','Habitación con dos camas, escritorio y ventana con cortinas','Dos camas, escritorio, aire, calefacción y frigobar.',PR],
ga:['Room Garden','Quiero tomar aire','jardin','Habitación con puerta de vidrio a un balcón con cantero de ladrillo y plantas','Está en el segundo piso y abre a un balcón terraza con plantas. Con cama grande o dos camas.'],
de:['Departamento','Con la familia, o por varias semanas','depto','Cocina del departamento, con pileta, anafe, microondas y heladera','Uno o dos dormitorios, sala de estar, baño, toilette y cocina propia con microondas y heladera.'],
sui:['Suite','Nos casamos','suite','Dormitorio de la suite, con cama grande y almohadones rojos','Living, dormitorio, baño y vestidor en los pisos 9 y 10, con ventanales a Plaza San Martín.']};
const cf=$('#cf'),cd=$('#cd'),qu=$('#qu');
$('#cl').innerHTML=Object.entries(HAB).map(([k,h],i)=>`<label><input type="radio" name="como" value="${k}"${i?'':' checked'}>${h[1]}</label>`).join('');
function como(k,pri){const h=HAB[k];const im=new Image;im.alt=h[3];if(!pri)im.className='en';im.src=`img/${h[2]}.webp`;if(pri)im.loading='lazy';cf.append(im);while(cf.children.length>2)cf.firstChild.remove();
 cd.innerHTML=`<p><strong>${h[0]}.</strong> ${h[4]}</p><p class="pz">${h[5]?`<b>${pe(h[5])}</b><span>por noche, con desayuno</span>`:'<span>El precio depende de la fecha y te lo da la reserva oficial.</span>'}</p><a class="bt" href="#reservar" data-q="${k}">Reservar esta</a>`}
$('#cl').addEventListener('change',e=>como(e.target.value));como('ma',1);
D.addEventListener('click',e=>{const a=e.target.closest('a[data-q]');if(a){qu.value=a.dataset.q;cuenta()}});
for(const k in HAB)qu.add(new Option(HAB[k][0],k));
// ---- salones a escala (medidas y capacidades del hotel: auditorio, cóctel, banquete)
const SA=[['Jardín','planta baja',15.3,7.6,[80,100,70]],['San Martín','primer piso',14.45,9,[150,200,150]],['Dardo Rocha','primer piso',4.85,9,[35,40,30]]],FO=['en auditorio','de pie, en cóctel','sentados a comer'];
function puntos(w,h,n,f){let o='';
 if(f===0){const aw=w-1.9-.8,ah=h-1;let c=Math.max(2,Math.round(Math.sqrt(n*aw/ah)));let r=Math.ceil(n/c);const px=aw/c,py=(ah-.8)/r;for(let i=0;i<n;i++){const a=i%c,b=Math.floor(i/c);o+=`<circle cx="${(1.9+(a+.5)*px).toFixed(2)}" cy="${(.5+(b+.5)*py+(b>=r/2?.8:0)).toFixed(2)}" r=".15"/>`}o+=`<path class="me" d="M.7 ${h/2-1.1}h.45v2.2h-.45z"/>`}
 if(f===1){let s=7;const R=()=>(s=(s*16807)%2147483647)/2147483647,P=[];let d=Math.sqrt(w*h/n)*.82,t=0;while(P.length<n){const x=.4+R()*(w-.8),y=.4+R()*(h-.8);if(P.every(q=>Math.hypot(q[0]-x,q[1]-y)>d))P.push([x,y]);if(++t>1500){t=0;d*=.93}}o=P.map(q=>`<circle cx="${q[0].toFixed(2)}" cy="${q[1].toFixed(2)}" r=".15"/>`).join('')}
 if(f===2){const m=Math.ceil(n/10);let c=1,r=m;for(let i=1;i<=m;i++){const j=Math.ceil(m/i);if(Math.min(w/i,h/j)>Math.min(w/c,h/r)+.001||(Math.min(w/i,h/j)>Math.min(w/c,h/r)-.001&&i*j<c*r)){c=i;r=j}}const q=Math.min(w/c,h/r),R=Math.min(.78,q/2-.42);for(let i=0;i<m;i++){const b=Math.floor(i/c),en=b===r-1?m-c*(r-1):c,x=(i%c+.5)*w/en,y=(b+.5)*h/r,k=Math.min(10,n-i*10);o+=`<circle class="me" cx="${x.toFixed(2)}" cy="${y.toFixed(2)}" r="${R.toFixed(2)}"/>`;for(let a=0;a<k;a++){const t=a/k*6.283;o+=`<circle cx="${(x+Math.cos(t)*(R+.2)).toFixed(2)}" cy="${(y+Math.sin(t)*(R+.2)).toFixed(2)}" r=".15"/>`}}}
 return o}
function salon(f){$('#pls').innerHTML=SA.map(([n,p,w,h,c])=>`<div><svg viewBox="0 0 ${w} ${h}" role="img" aria-label="Plano del salón ${n} con ${c[f]} personas ${FO[f]}"><rect width="${w}" height="${h}"/>${puntos(w,h,c[f],f)}</svg><b>${n}</b><span><strong>${c[f]} personas</strong> ${FO[f]}</span><span>${String(h).replace('.',',')} x ${String(w).replace('.',',')} m, ${p}</span></div>`).join('');D.querySelectorAll('.fo button').forEach((b,i)=>b.setAttribute('aria-pressed',i===f))}
D.querySelectorAll('.fo button').forEach((b,i)=>b.addEventListener('click',()=>salon(i)));salon(0);
// ---- cerca
$('#reg').innerHTML=[['Glorieta de Plaza San Martín',80,1],['Casa de Gobierno',100],['Legislatura',200],['Pasaje Dardo Rocha',300],['Teatro Argentino',580],['Catedral',1200]].map(([n,m,k])=>`<div class="${k?'g':''}"><p><span>${n}</span><span>${m<1000?m+' m':'1,2 km'}</span></p><i style="--w:${m/12}%"></i></div>`).join('');
// ---- reserva
const de=$('#de'),ha=$('#ha'),cta=$('#cta'),iso=d=>new Date(d-d.getTimezoneOffset()*6e4).toISOString().slice(0,10),mas=(s,n)=>{const d=new Date(s+'T12:00');d.setDate(d.getDate()+n);return iso(d)};
const hoy=iso(new Date());de.min=hoy;let v=new Date();v.setDate(v.getDate()+((5-v.getDay()+7)%7||7));de.value=iso(v);ha.value=mas(de.value,2);ha.min=mas(de.value,1);
const fe=s=>new Date(s+'T12:00').toLocaleDateString('es-AR',{weekday:'long',day:'numeric',month:'long'});
function cuenta(e){if(!de.value||!ha.value){cta.textContent='Elegí las dos fechas para ver la cuenta.';return}
 if(de.value<hoy)de.value=hoy;ha.min=mas(de.value,1);if(ha.value<=de.value)ha.value=mas(de.value,1);
 const n=Math.round((new Date(ha.value+'T12:00')-new Date(de.value+'T12:00'))/864e5);const h=HAB[qu.value];
 const t=`${n} ${n===1?'noche':'noches'} en ${h[0]}, del ${fe(de.value)} al ${fe(ha.value)}.`;
 cta.innerHTML=h[5]?`<b>${pe(n*h[5])}</b>${t} Es el precio que mostraba la reserva el 1 de enero de 2027. No aclara si falta sumar el IVA, el final lo da la reserva oficial.`:`${t} El precio de esta habitación sale en la reserva oficial, según la fecha.`}
[de,ha,qu].forEach(e=>e.addEventListener('change',cuenta));$('#rf').addEventListener('submit',e=>e.preventDefault());cuenta();
// ---- recorrido
const visor=$('#visor'),carga=$('#carga'),pl=$('#plano');let api=null,pedido=0,entro=0,visto=0;
pl.innerHTML=`<g transform="scale(1 -1)"><rect width="6" height="7.4" fill="#fff"/><path d="M0 4.12H1.6V7.4H0Z" fill="#e6e5ee"/><g fill="#dddcea" stroke="#77769a" stroke-width=".035"><rect x="2.88" y="5.26" width="2" height="2.07"/><rect x="2.3" y="6.92" width="0.5" height="0.42"/><rect x="4.96" y="6.92" width="0.5" height="0.42"/><rect x="2.55" y="0.07" width="2.2" height="0.84"/><rect x="2.72" y="3" width="1.4" height="0.46"/><rect x="0.02" y="1.42" width="0.58" height="2.56"/><rect x="0.02" y="6.6" width="1.56" height="0.78"/><rect x="0.02" y="4.47" width="0.52" height="1.4"/><rect x="1.1" y="5.84" width="0.48" height="0.46"/><rect x="4.77" y="2.48" width="0.46" height="0.44"/><rect x="4.77" y="0.98" width="0.46" height="0.44"/><circle cx="5" cy="1.92" r=".46"/><circle cx="5.18" cy=".32" r=".2"/></g><g fill="#fff" stroke="#77769a" stroke-width=".035"><rect x="3.1" y="6.7" width="0.66" height="0.38"/><rect x="4" y="6.7" width="0.66" height="0.38"/></g><path d="M-.12 -.12H6.12V0H-.12Z M-.12 7.4H6.12V7.52H-.12Z M-.12 -.12H0V7.52H-.12Z M6 -.12H6.12V7.52H6Z M1.6 0H1.7V.75H1.6Z M1.6 1.75H1.7V4.4H1.6Z M1.6 5.25H1.7V7.4H1.6Z M0 4.02H1.6V4.12H0Z M2.62 3.5H4.22V3.62H2.62Z M5.1 3.5H6V3.62H5.1Z" fill="#17162a"/><path d="M6.06 .95V2.75M6.06 4.55V6.45" stroke="#7fa6e8" stroke-width=".13"/><path d="M.5 -.06H1.4" stroke="#fff" stroke-width=".13"/>
<g id="yo"><path d="M0 0L1.3 .8A1.5 1.5 0 0 0 1.3 -.8Z" fill="#8d1230" opacity=".35"/><circle r=".2" fill="#8d1230" stroke="#fff" stroke-width=".06"/></g></g>`;
const yo=$('#yo');
function cambio(e){yo.setAttribute('transform',`translate(${e.x.toFixed(2)} ${e.y.toFixed(2)}) rotate(${(e.ya*180/Math.PI).toFixed(1)})`)}
function carga3d(){if(pedido)return;pedido=1;const s=D.createElement('script');s.src='cuarto.js?2';s.onload=async()=>{try{api=await CUARTO.montar(visor,{quieto,cambio,chico:Math.min(innerWidth,innerHeight)<700});window.__api=api;carga.classList.add('ya');setTimeout(()=>carga.hidden=true,900);entra()}catch(x){falla()}};s.onerror=falla;D.body.append(s)}
function falla(){carga.querySelector('p').textContent='Este teléfono no puede abrir el recorrido en 3D. Así se ve la habitación.';pedido=2}
function entra(){if(api&&visto&&!entro){entro=1;api.entrar()}}
new IntersectionObserver((e,o)=>{if(e[0].isIntersecting){carga3d();o.disconnect()}},{rootMargin:'1200px 0px'}).observe(visor);
new IntersectionObserver((e,o)=>{if(e[0].isIntersecting){visto=1;entra();if(entro)o.disconnect()}},{threshold:.55}).observe(visor);
function marca(m){D.querySelectorAll('[data-modo]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.modo===m))}
visor.addEventListener('click',e=>{const b=e.target.closest('button');if(!b||!api)return;entro=1;if(b.dataset.modo){api.modo(b.dataset.modo);marca(b.dataset.modo)}else if(b.dataset.ir){marca('recorrer');api.ir(b.dataset.ir)}});
pl.addEventListener('click',e=>{if(!api)return;const r=pl.getBoundingClientRect();entro=1;marca('recorrer');api.a((e.clientX-r.left)/r.width*6.5-.25,7.65-(e.clientY-r.top)/r.height*7.9)});
})();
