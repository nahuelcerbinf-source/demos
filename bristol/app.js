(()=>{
const $=s=>document.querySelector(s),D=document,H=D.documentElement;
const anim=/[?&]animada/.test(location.search);const quieto=!anim&&matchMedia('(prefers-reduced-motion: reduce)').matches;if(quieto)H.classList.add('q');
const cl=(v,a=0,b=1)=>Math.min(b,Math.max(a,v)),tr=(p,a,b)=>cl((p-a)/(b-a)),su=t=>t*t*(3-2*t);
// ---- llegada: el Obelisco de cerca; al bajar, aparece la fachada del hotel y llegás a la puerta
const sec=$('#llegada'),esc=$('#esc'),afu=$('#afu'),pieza=$('#pieza'),ciu=$('#ciu'),cie=$('#cie'),bie=$('#bie'),iz=$('#iz'),der=$('#de2'),fic=$('#fic'),cab=$('#cab');
// medidas en píxeles de las fotos: punta del Obelisco en la de la ciudad; puerta, cartel y cuadra en la de la fachada
const OC=[670,27],FW=1771,FH=2010,PX=725,CAR=1290;let W,A,g={};
function mide(){W=esc.clientWidth;A=esc.clientHeight;const ang=W/A<1.05,mo=pieza.currentSrc.includes('_m'),x0=mo?150:0,fw=mo?1200:FW;
  const s=ang?Math.max(W/780,A/1500):W/FW,X=ang?cl(W/2-(PX-x0)*s,W-fw*s,0):0;
  const fin=A-FH*s,Y=ang?Math.min(fin,fic.offsetTop-12-1885*s):Math.max(fin,cab.offsetHeight+14-CAR*s);
  const k0=Math.max((ang?.56:.74)*A/535,W/1335);
  g={s,X,Y,k0,T0:[W/2,A*(ang?.34:.245)]};
  pieza.style.width=fw*s+'px';pieza.style.height=FH*s+'px';
  cie.style.top=-560+'px';cie.style.width='1366px';ciu.style.width='1366px';
  // las letras, en píxeles de la foto: la I de OBELISCO es el Obelisco
  iz.style.fontSize=der.style.fontSize='100px';const ra=iz.offsetWidth/100,rb=der.offsetWidth/100,mg=(ang?12:40)/k0,cap=.715,f=Math.min((W/k0-58-2*mg)/(ra+rb),(ang?150:128)/cap),pie=ang?OC[1]+16+f*cap:OC[1]+128-f*.02;
  for(const e of[iz,der]){e.style.fontSize=f+'px';e.style.top=pie-f*.86+'px'}
  iz.style.right='auto';iz.style.left=OC[0]-28-iz.offsetWidth+'px';der.style.left=OC[0]+30+'px';
  const f2=Math.max(f*.3,(ang?30:22)/k0);bie.style.fontSize=f2+'px';bie.style.left=OC[0]-28-iz.offsetWidth+f*.04+'px';bie.style.top=pie-f*cap-f2*1.45-(ang?20:0)+'px';if(ang)bie.style.left=OC[0]-(ra-rb)*f/2-bie.offsetWidth/2+'px';
  const dx=(ra-rb)*f/2;g.T0[0]+=dx*k0;g.k0=Math.max(k0,g.T0[0]/664);g.T0[1]=Math.max(g.T0[1],cab.offsetHeight+2+(OC[1]-parseFloat(bie.style.top))*g.k0);pinta()}
function pinta(){
  const r=sec.getBoundingClientRect(),p=cl(-r.top/(r.height-A));
  if(r.bottom<0){cab.classList.add('f');return}
  // el hotel sube por delante del Obelisco, desde el techo hasta la puerta; la ciudad queda atrás y se mueve menos
  const e=su(tr(p,.03,.86)),k=g.k0,dy=-e*A*.22,y=A+(g.Y-A)*e;cab.classList.toggle('f',y<cab.offsetHeight*.9);
  afu.style.transform=`translate3d(${(g.T0[0]-OC[0]*k).toFixed(2)}px,${(g.T0[1]-OC[1]*k+dy).toFixed(2)}px,0) scale(${k.toFixed(5)})`;
  pieza.style.transform=`translate3d(${g.X.toFixed(2)}px,${y.toFixed(2)}px,0)`;
  const a=su(tr(p,.03,.3)),o=1-tr(p,.12,.3);iz.style.transform=`translateX(${-a*260}px)`;der.style.transform=`translateX(${a*260}px)`;bie.style.transform=`translateY(${-a*50}px)`;
  iz.style.opacity=der.style.opacity=o;bie.style.opacity=1-tr(p,.05,.2);
  const f=tr(p,.84,.93);fic.style.opacity=f;fic.style.visibility=f>.02?'visible':'hidden';fic.style.transform=`translateY(${((1-su(f))*26).toFixed(1)}px)`}
pieza.addEventListener('load',()=>mide());let pd=0;addEventListener('scroll',()=>{if(!pd){pd=1;requestAnimationFrame(()=>{pd=0;pinta()})}},{passive:true});addEventListener('resize',mide);mide();D.fonts&&D.fonts.load('800 100px Besley').then(mide,mide);
// ---- habitaciones (fichas de la web del hotel y precios de su reserva oficial, 1/1/2027, esa noche, 2 personas)
const HAB={
 sc:{n:'Superior doble, a la ciudad',b:[2],d:59.92,f:'obelisco_cuarto',alt:'Cama grande con almohadones mostaza y el Obelisco en la ventana del balcón',t:'La cama más grande del hotel. La de la foto tiene balcón y mira al Obelisco.'},
 ec:{n:'Estándar doble, a la ciudad',b:[1.5],d:58.92,f:'ec3',alt:'Cabecera de madera, velador y el Obelisco por la ventana',t:'También da a la ciudad, con una cama de metro y medio.'},
 ts:{n:'Superior con dos camas, a la ciudad',b:[1,1],d:54.93,f:'ts1',alt:'Dos camas con almohadones mostaza y ventana a la ciudad',t:'Dos camas de un metro, para no dormir apretados.'},
 tc:{n:'Estándar con dos camas, a la ciudad',b:[.8,.8],d:53.93,f:'tc1',alt:'Dos camas, mesa con sillas y ventana con cortinas',t:'Dos camas simples y una mesa junto a la ventana.'},
 ei:{n:'Estándar doble, interior',b:[1.5],d:48.94,f:'ei2',alt:'Cama doble, mesa con dos sillas y televisor',t:'La ventana da al interior del edificio. Para el que viene a dormir y salir.'},
 ti:{n:'Estándar con dos camas, interior',b:[.8,.8],d:47.44,f:'ti1',alt:'Dos camas con pie de cama mostaza y veladores',t:'La más barata. La ventana da al interior del edificio.'},
 tr:{n:'Triple, con vista lateral',b:[1.8,.8],d:0,f:'tr1',alt:'Cama doble y cama simple con veladores encendidos',t:'Una doble de 1,80 y una simple, para ir de a tres.'}};
const MU={c1:['sc','ec'],c2:['ts','tc'],i1:['ei'],i2:['ti'],c3:['tr'],i3:['tr']},us=n=>'USD '+n.toLocaleString('es-AR',{minimumFractionDigits:n%1?2:0,maximumFractionDigits:2}),me=n=>n.toLocaleString('es-AR',{minimumFractionDigits:n%1?2:0});
const hp=$('#hp'),pre=$('#pre'),qu=$('#qu'),pe=$('#pe');
function camas(b){let x=2,s='';for(const a of b){const w=a*50;s+=`<rect x="${x}" y="2" width="${w}" height="100" rx="3" fill="#fff"/><path d="M${x} 62h${w}v37a3 3 0 0 1-3 3H${x+3}a3 3 0 0 1-3-3z" fill="#e3a129" stroke="none"/>`;const n=a>1.2?2:1,pw=(w-6*(n+1))/n;for(let i=0;i<n;i++)s+=`<rect x="${x+6+i*(pw+6)}" y="9" width="${pw}" height="19" rx="4" fill="#fbf7ef"/>`;x+=w+14}return`<svg viewBox="0 0 ${x-10} 104" stroke="#10312a" stroke-width="2" aria-hidden="true">${s}</svg>`}
const tcam=b=>b.length>1&&b[0]===b[1]?`Dos camas de ${me(b[0])} × 2 m`:b.map((a,i)=>(i?'y otra de ':'Cama de ')+me(a)+' × 2 m').join(' ');
function ficha(k,mudo){const h=HAB[k];return`<article class="op"><div class="hf"><img class="${mudo?'':'en'}" src="img/${h.f}.webp" alt="${h.alt}"></div><div class="hd"><h3>${h.n}</h3><p>${h.t}</p><div class="cam">${camas(h.b)}<p>${tcam(h.b)}</p></div><div class="hpz">${h.d?`<p><b>${us(h.d)}</b><span>por noche, para dos</span></p>`:'<p><b>A consultar</b><span>no aparecía para dos personas</span></p>'}<a class="bt" href="#reservar" data-q="${k}">Reservar esta</a></div></div></article>`}
function elige(mudo){const v=pre.v.value,c=pre.c.value,l=MU[v+c];let d='';
 if(c==='3')d='<p class="dif">La triple tiene vista lateral. Si son tres, es la única con todas las camas ya armadas.</p>';
 else if(v==='c')d=`<p class="dif">Por ${us(+(HAB[l[0]].d-HAB[l[1]].d).toFixed(2))} más, ${c==='1'?'la cama pasa de 1,50 a 2 metros':'cada cama pasa de 80 centímetros a un metro'}.</p>`;
 else d=`<p class="dif">Por ${us(+(HAB[c==='1'?'ec':'tc'].d-HAB[l[0]].d).toFixed(2))} más, la misma habitación da a la ciudad. <button type="button" id="alac">Verla</button></p>`;
 const F=l.map(k=>ficha(k,mudo));hp.innerHTML=F[0]+d+(F[1]||'')}
pre.addEventListener('change',()=>elige());pre.addEventListener('submit',e=>e.preventDefault());
hp.addEventListener('click',e=>{if(e.target.id==='alac'){pre.v.value='c';elige();pre.querySelector('[value=c]').focus({preventScroll:true});return}const a=e.target.closest('[data-q]');if(a){qu.value=a.dataset.q;if(a.dataset.q==='tr')pe.value='3';else if(pe.value==='3')pe.value='2';cuenta()}});
for(const k in HAB)qu.add(new Option(HAB[k].n,k));elige(1);
// ---- reserva
const de=$('#de'),ha=$('#ha'),cta=$('#cta'),iso=d=>new Date(d-d.getTimezoneOffset()*6e4).toISOString().slice(0,10),mas=(s,n)=>{const d=new Date(s+'T12:00');d.setDate(d.getDate()+n);return iso(d)};
const hoy=iso(new Date());de.min=hoy;let v=new Date();v.setDate(v.getDate()+((5-v.getDay()+7)%7||7));de.value=iso(v);ha.value=mas(de.value,2);ha.min=mas(de.value,1);
const fe=s=>new Date(s+'T12:00').toLocaleDateString('es-AR',{weekday:'long',day:'numeric',month:'long'});
function cuenta(e){if(!de.value||!ha.value){cta.textContent='Elegí las dos fechas para ver la cuenta.';return}
 if(de.value<hoy)de.value=hoy;ha.min=mas(de.value,1);if(ha.value<=de.value)ha.value=mas(de.value,1);
 const n=Math.round((new Date(ha.value+'T12:00')-new Date(de.value+'T12:00'))/864e5);let av='';if(pe.value==='3'&&qu.value!=='tr'){if(e&&e.target===qu)pe.value='2';else{qu.value='tr';av=' Para tres personas va la triple.'}}
 const h=HAB[qu.value],q=`${n} ${n===1?'noche':'noches'} en ${h.n}, del ${fe(de.value)} al ${fe(ha.value)}.`;
 cta.innerHTML=h.d?`<b>Unos ${us(Math.round(n*h.d))}</b>${q} Con el precio del 1 de enero, más la tasa turística. El final lo da la reserva oficial.`:`<b>Precio a consultar</b>${q}${av}`}
[de,ha,pe,qu].forEach(e=>e.addEventListener('change',cuenta));$('#rf').addEventListener('submit',e=>e.preventDefault());cuenta();
// ---- recorrido
const visor=$('#visor'),carga=$('#carga'),pl=$('#plano');let api=null,pedido=0,entro=0,visto=0;
pl.innerHTML=`<g transform="matrix(1 0 0 -1 0 4.3)"><rect x="0" y="0" width="7.2" height="4.3" fill="#fff"/><rect width="2.5" height="2.25" fill="#f0dfc4"/><rect x="7.2" y=".55" width="1" height="2.3" fill="#ecdcc0" stroke="#8d8276" stroke-width=".04"/>
<g fill="#ead9bd" stroke="#8d6a45" stroke-width=".03"><rect x="3.9" y=".1" width="2" height="2.05" rx=".06"/><rect x="3.12" y=".03" width=".6" height=".47"/><rect x="6.12" y=".03" width=".6" height=".47"/><rect x="2.9" y="3.8" width="1.2" height=".48"/><rect x="4.5" y="3.8" width=".45" height=".47"/><rect x=".75" y="3.7" width="1.74" height=".58"/><rect x=".03" y=".03" width="1.7" height=".77" rx=".12"/><rect x=".02" y=".95" width=".48" height="1.2"/><circle cx="2.1" cy=".38" r=".21"/><path d="M6.86 3.89L6.62 4.13H6.28L6.04 3.89V3.55L6.28 3.31H6.62L6.86 3.55Z"/><rect x="-.23" y="-.22" width=".46" height=".44" rx=".05" transform="translate(6.28 3.06) rotate(-10)"/><rect x="5.56" y="3.5" width=".44" height=".46" rx=".05"/></g>
<rect x="3.9" y="1.3" width="2" height=".85" fill="#e3a129"/><path d="M4 .2h.85v.45h-.85zM4.95 .2h.85v.45h-.85z" fill="#fff"/>
<g stroke="#1d2623" stroke-width=".13" fill="none"><path d="M0 2.4V0H7.2V1.05M7.2 2.35V3.02M7.2 3.82V4.3H0V3.45M0 2.3H1.5M2.3 2.3H2.55V0"/></g><path d="M7.2 1.05V2.35M7.2 3.02V3.82" stroke="#6f9bb8" stroke-width=".09"/>
<g id="yo"><path d="M0 0L1.15 .72A1.36 1.36 0 0 0 1.15 -.72Z" fill="#10312a" opacity=".35"/><circle r=".15" fill="#10312a" stroke="#fff" stroke-width=".05"/></g></g>`;
const yo=$('#yo');
function cambio(e){yo.setAttribute('transform',`translate(${e.x.toFixed(2)} ${e.y.toFixed(2)}) rotate(${(e.ya*180/Math.PI).toFixed(1)})`)}
function carga3d(){if(pedido)return;pedido=1;const s=D.createElement('script');s.src='cuarto.js?2';s.onload=async()=>{try{api=await CUARTO.montar(visor,{quieto,cambio,chico:Math.min(innerWidth,innerHeight)<700});window.__api=api;carga.classList.add('ya');setTimeout(()=>carga.hidden=true,900);entra()}catch(x){falla()}};s.onerror=falla;D.body.append(s)}
function falla(){carga.querySelector('p').textContent='Este teléfono no puede abrir el recorrido en 3D. Así se ve la habitación.';pedido=2}
function entra(){if(api&&visto&&!entro){entro=1;api.entrar()}}
new IntersectionObserver((e,o)=>{if(e[0].isIntersecting){carga3d();o.disconnect()}},{rootMargin:'1200px 0px'}).observe(visor);
new IntersectionObserver((e,o)=>{if(e[0].isIntersecting){visto=1;entra();if(entro)o.disconnect()}},{threshold:.55}).observe(visor);
function marca(m){D.querySelectorAll('[data-modo]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.modo===m))}
visor.addEventListener('click',e=>{const b=e.target.closest('button');if(!b||!api)return;entro=1;if(b.dataset.modo){api.modo(b.dataset.modo);marca(b.dataset.modo)}else if(b.dataset.ir){marca('recorrer');api.ir(b.dataset.ir)}});
pl.addEventListener('click',e=>{if(!api)return;const r=pl.getBoundingClientRect();entro=1;marca('recorrer');api.a((e.clientX-r.left)/r.width*8.6-.25,4.3-((e.clientY-r.top)/r.height*4.8-.25))});
// ---- mapa: calles calcadas a escala (1 unidad = 1,97 m)
const mp=$('#mapa'),HO=[505,284],LU=[['Obelisco',537,197],['Plaza de la República y 9 de Julio',548,232],['Güerrín, la pizzería de Corrientes',333,208],['Teatro Gran Rex',665,170],['Teatro Colón',469,52],['Café Tortoni',669,489],['Calle Florida',838,250],['Plaza de Mayo',972,452]].filter((x,i)=>i!==1);
const met=l=>{const d=Math.hypot(l[1]-HO[0],l[2]-HO[1])*1.97;return d<950?Math.round(d/10)*10+' m':(d/1000).toLocaleString('es-AR',{maximumFractionDigits:1})+' km'};
const NS=[[300,0,318,551],[368,0,386,551],[437,0,453,551],[502,0,516,551],[570,0,588,551],[634,0,652,551],[698,0,718,551],[763,0,782,551],[828,0,850,551],[893,0,915,551],[958,0,978,551],[1022,0,1036,551]],EO=[[250,93,1100,20],[250,158,1100,86],[250,222,1100,150],[250,292,1100,225],[250,360,1100,286],[250,428,1100,352],[250,497,870,455],[250,532,960,484]];
let s='<rect x="250" width="850" height="551" fill="#f8f1e4"/><path d="M370 82L430 77L434 138L375 142Z" fill="#cdd6b0"/><path d="M905 440L1030 432L1034 482L912 490Z" fill="#cdd6b0"/>';
const ln=(l,w,c)=>`<path d="M${l[0]} ${l[1]}L${l[2]} ${l[3]}" stroke="${c}" stroke-width="${w}"/>`;
for(const l of NS)s+=ln(l,4,'#d8ccb6');for(const l of EO)s+=ln(l,4,'#d8ccb6');s+=ln([250,222,1100,150],10,'#d8ccb6')+ln([250,532,960,484],9,'#d8ccb6')+ln([548,215,900,430],10,'#d8ccb6');
s+='<path d="M524 0V130L516 200L528 268L543 551" stroke="#c6b898" stroke-width="13" fill="none"/><path d="M550 0L551 130L562 210L554 268L569 551" stroke="#c6b898" stroke-width="13" fill="none"/><ellipse cx="538" cy="205" rx="15" ry="36" fill="#cdd6b0"/>';
const rt=(x,y,t,a)=>`<text class="n" transform="translate(${x} ${y}) rotate(${a})">${t}</text>`;s+=rt(742,172,'Corrientes',-5)+rt(300,283,'Sarmiento',-5)+rt(742,321,'Diagonal Norte',31)+rt(600,523,'Av. de Mayo',-4)+rt(581,405,'9 de Julio',88);
s+='<path id="lin" fill="none" stroke="#a87f1c" stroke-width="4" stroke-dasharray="2 9" stroke-linecap="round"/>';
LU.forEach((l,i)=>s+=`<circle class="pt" data-i="${i}" cx="${l[1]}" cy="${l[2]}" r="8"/>`);
s+=`<g transform="translate(${HO[0]} ${HO[1]})"><path d="M0 0L-13 -19A17 17 0 1 1 13 -19Z" fill="#e3a129" stroke="#10312a" stroke-width="2"/><circle cy="-29" r="6" fill="#10312a"/></g><g id="rot"><rect rx="3" height="34" y="-17" fill="#10312a"/><text y="6" text-anchor="middle"></text></g>`;
mp.innerHTML='<style>text{font:600 18px Hanken,sans-serif;fill:#1d2623}.n{font-size:14px;font-weight:500;fill:#6b6350}.pt{cursor:pointer;fill:#10312a;stroke:#f8f1e4;stroke-width:2}.pt.s{fill:#a87f1c}#rot text{fill:#fff}</style>'+s;
const ul=$('#lug');function sen(i){const l=LU[i];[...ul.children].forEach((e,j)=>e.classList.toggle('si',j===i));mp.querySelectorAll('.pt').forEach((c,j)=>{c.classList.toggle('s',j===i);c.setAttribute('r',j===i?11:8)});
 mp.querySelector('#lin').setAttribute('d',`M${HO}L${l[1]} ${l[2]}`);const t=mp.querySelector('#rot text'),r=mp.querySelector('#rot rect');t.textContent=l[0].split(',')[0];const w=t.getComputedTextLength()+24;r.setAttribute('width',w);r.setAttribute('x',-w/2);mp.querySelector('#rot').setAttribute('transform',`translate(${cl(l[1],258+w/2,1092-w/2)} ${l[2]+(l[2]>HO[1]?34:-34)})`)}
LU.forEach((l,i)=>{const e=D.createElement('li');e.innerHTML=`<button type="button">${l[0]}<span>${met(l)}</span></button>`;e.firstChild.onclick=()=>sen(i);ul.append(e)});
mp.addEventListener('click',e=>{const c=e.target.closest('.pt');if(c)sen(+c.dataset.i)});sen(3);D.fonts&&D.fonts.ready.then(()=>sen(3));
})();
