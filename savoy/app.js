(()=>{
const $=s=>document.querySelector(s),D=document,H=D.documentElement;
const anim=/[?&]animada/.test(location.search);const quieto=!anim&&matchMedia('(prefers-reduced-motion: reduce)').matches;if(quieto)H.classList.add('q');
const cl=(v,a=0,b=1)=>Math.min(b,Math.max(a,v)),tr=(p,a,b)=>cl((p-a)/(b-a)),su=t=>t*t*(3-2*t),mz=(a,b,t)=>a+(b-a)*t;
// ---- llegada: de la cúpula del Congreso a la del Savoy, y de ahí a la puerta
const sec=$('#llegada'),esc=$('#esc'),con=$('#con'),sav=$('#sav'),bie=$('#bie'),iz=$('#iz'),der=$('#de2'),fic=$('#fic'),cab=$('#cab');
// píxeles de las fotos: aguja del Congreso (eje y base de las letras), cúpula y cartel del Savoy
const CX=416,CB=604,SW=1400,SH=1834,SX=619,SP=26,KX=1204,KY=1628;let W,A,g={};
function mide(){W=esc.clientWidth;A=esc.clientHeight;const ang=W/A<1.05,ch=cab.offsetHeight;
  const k=ang?Math.max(W*.66/640,.4):Math.max(A*.00078,.34),cb=A*(ang?.47:.55);
  iz.style.fontSize=der.style.fontSize='100px';const ra=iz.offsetWidth/100,rb=der.offsetWidth/100,hu=60*k+(ang?7:14),f=Math.min((W/2-(ang?12:cab.querySelector('.logo').offsetLeft)-hu)/Math.max(ra,rb),(cb-ch-(ang?60:58))/.74);
  for(const e of[iz,der]){e.style.fontSize=f+'px';e.style.top=cb-f*.86+'px'}
  iz.style.left=W/2-hu-iz.offsetWidth+'px';der.style.left=W/2+hu+'px';
  const f2=Math.max(f*.27,ang?27:30);bie.style.fontSize=f2+'px';bie.style.top=cb-f*.74-f2*(ang?1.5:1.12)+'px';bie.style.left=(ang?W/2-hu-Math.max(iz.offsetWidth,0):W/2-hu-iz.offsetWidth+f*.05)+'px';
  const s=ang?Math.max(W*1.95/SW,A*.9/SH,(A*.62)/SH):Math.max(W/SW,.62);
  g={k,cb,s,ang,Y1:ch+16-SP*s,X1:ang?W/2-SX*s:Math.min(0,(W-SW*s)/2),X2:cl(W*(ang?.5:.72)-KX*s,W-SW*s,0),Y2:ang?fic.offsetTop-34-(KY+95)*s:A-SH*s};
  con.style.width=860*k+'px';con.style.height=1857*k+'px';sav.style.width=SW*s+'px';sav.style.height=SH*s+'px';pinta()}
function pinta(){
  const r=sec.getBoundingClientRect(),p=cl(-r.top/(r.height-A));if(r.bottom<0){cab.classList.add('f');return}
  const e1=su(tr(p,.03,.42)),e2=su(tr(p,.44,.86)),y=mz(mz(A+10,g.Y1,e1),g.Y2,e2),x=mz(g.X1,g.X2,e2);
  cab.classList.toggle('f',e2>.06&&y<10);
  sav.style.transform=`translate3d(${x.toFixed(2)}px,${y.toFixed(2)}px,0)`;
  // el Congreso se aleja hacia la izquierda mientras sube el hotel
  const z=mz(1,g.ang?.5:.52,e1),cx=mz(W/2,W*(g.ang?.17:.15),e1),cy=g.ang?mz(g.cb,A*.36,e1)-e2*A*.9:mz(g.cb,A+14-(1857-CB)*g.k*.52,e1)-e2*A*.12;
  con.style.transform=`translate3d(${(cx-CX*g.k*z).toFixed(2)}px,${(cy-CB*g.k*z).toFixed(2)}px,0) scale(${z.toFixed(4)})`;
  const a=su(tr(p,.02,.26));iz.style.transform=`translateX(${-a*W*.3}px)`;der.style.transform=`translateX(${a*W*.3}px)`;iz.style.opacity=der.style.opacity=1-tr(p,.08,.24);bie.style.opacity=1-tr(p,.03,.14);
  const f=tr(p,.85,.93);fic.style.opacity=f;fic.style.visibility=f>.02?'visible':'hidden';fic.style.transform=`translateY(${((1-su(f))*26).toFixed(1)}px)`}
let pd=0;addEventListener('scroll',()=>{if(!pd){pd=1;requestAnimationFrame(()=>{pd=0;pinta()})}},{passive:true});addEventListener('resize',mide);mide();D.fonts&&D.fonts.load('100px Federo').then(mide,mide);
// ---- habitaciones (precios «desde» de la web del hotel, 1/1/2027; metros de Expedia)
const HAB={
 clg:{n:'Clásica',m:25,d:129.6,f:'clasica',alt:'Cama grande con pie de cama naranja, cabecera alta y cortinas plateadas',t:'Cama grande, piso de madera, escritorio y Smart TV.'},
 deg:{n:'Deluxe',m:30,d:133.2,f:'deluxe',alt:'Cama grande, banqueta al pie y placard de madera oscura',t:'Cinco metros más que la Clásica por USD 3,60.'},
 exg:{n:'Executive',m:35,d:136.8,f:'ejec',alt:'Cama king con banqueta, cabecera tapizada y ventana con cortinas',t:'Cama king. Son diez metros más que la Clásica por USD 7,20 la noche.'},
 co:{n:'Corner Suite',m:54,d:324,f:'corner',alt:'Suite de paredes curvas con molduras, cama y escritorio frente a las ventanas',t:'La de la esquina redonda. Cama king, sillones y molduras en el techo.'},
 clt:{n:'Clásica con dos camas',m:25,d:129.6,f:'clasicat',alt:'Dos camas con almohadones a rayas y veladores de pared',t:'Dos camas, piso de madera, escritorio y Smart TV.'},
 det:{n:'Deluxe con dos camas',m:30,d:133.2,f:'deluxet',alt:'Dos camas, escritorio de vidrio y dos ventanas altas',t:'Cinco metros más que la Clásica por USD 3,60.'},
 ext:{n:'Executive con dos camas',m:35,d:136.8,f:'eject',alt:'Dos camas con banquetas, escritorio y ventanal',t:'Son diez metros más que la Clásica por USD 7,20 la noche.'},
 tri:{n:'Junior Suite Triple',m:34,d:165.6,f:'triple',alt:'Cama grande con bandeja de desayuno y una cama simple junto a la ventana',t:'Una cama grande y una simple, para ir de a tres.'},
 cua:{n:'Junior Suite Cuádruple',m:30,d:180,f:'cuad',alt:'Habitación larga con una cama grande y dos simples al fondo',t:'Una cama grande y dos simples, para ir de a cuatro.'}};
const GR={g:['clg','deg','exg','co'],t:['clt','det','ext'],3:['tri'],4:['cua']},us=n=>'USD '+n.toLocaleString('es-AR',{minimumFractionDigits:n%1?2:0,maximumFractionDigits:2});
const pre=$('#pre'),hf=$('#hf'),op=$('#op'),hd=$('#hd'),med=$('#med'),qu=$('#qu');let sel='clg';
function dibuja(){const l=pre.c.value==='g'?GR.g:pre.c.value==='t'?GR.t:['clg',sel];let s='';const L=[...new Set(l)].sort((a,b)=>HAB[b].m-HAB[a].m);
 L.forEach(k=>{const m=HAB[k].m,v=Math.sqrt(m),on=k===sel,y=7.4-v;s+=`<rect x="0" y="${y.toFixed(2)}" width="${(v*1.02).toFixed(2)}" height="${v.toFixed(2)}" fill="${on?'#9c2233':'#fff'}" fill-opacity="${on?1:.75}" stroke="${on?'#9c2233':'#6c788c'}" stroke-width=".035"/>`});
 const m=HAB[sel].m,v=Math.sqrt(m);s+=`<g fill="#fff" stroke="none"><rect x=".25" y="${(7.4-2.25).toFixed(2)}" width="2" height="2" opacity=".28"/><text x="1.25" y="6.3" font-size=".42" text-anchor="middle">cama</text><text x="${(v*.5+ (v>5?.9:.3)).toFixed(2)}" y="${(7.4-v*.62).toFixed(2)}" font-size="1.15" text-anchor="middle" style="font-family:Federo">${m} m²</text></g>`;med.innerHTML=s;med.setAttribute('viewBox',`-.05 ${pre.c.value==='g'?-.05:1.35} 7.6 ${pre.c.value==='g'?7.5:6.1}`)}
function ver(k,mudo){sel=k;const h=HAB[k];hf.innerHTML=`<img class="${mudo?'':'en'}" src="img/${h.f}.webp" alt="${h.alt}">`;
 op.innerHTML=GR[pre.c.value].map(q=>`<button type="button" data-k="${q}" aria-pressed="${q===k}">${HAB[q].n}<span>${HAB[q].m} m²</span></button>`).join('');
 hd.innerHTML=`<p>${h.t}</p><div class="pz"><p><b>${us(h.d)}</b><span>desde, por noche</span></p><a class="bt" href="#reservar" data-q="${k}">Reservar esta</a></div>`;dibuja()}
pre.addEventListener('change',()=>ver(GR[pre.c.value][0]));pre.addEventListener('submit',e=>e.preventDefault());
op.addEventListener('click',e=>{const b=e.target.closest('[data-k]');if(b){ver(b.dataset.k);op.querySelector(`[data-k=${b.dataset.k}]`).focus({preventScroll:true})}});
D.addEventListener('click',e=>{const a=e.target.closest('a[data-q]');if(a){qu.value=a.dataset.q;cuenta()}});
for(const k in HAB)qu.add(new Option(HAB[k].n,k));ver('clg',1);
// ---- reserva
const de=$('#de'),ha=$('#ha'),cta=$('#cta'),iso=d=>new Date(d-d.getTimezoneOffset()*6e4).toISOString().slice(0,10),mas=(s,n)=>{const d=new Date(s+'T12:00');d.setDate(d.getDate()+n);return iso(d)};
const hoy=iso(new Date());de.min=hoy;let v=new Date();v.setDate(v.getDate()+((5-v.getDay()+7)%7||7));de.value=iso(v);ha.value=mas(de.value,2);ha.min=mas(de.value,1);
const fe=s=>new Date(s+'T12:00').toLocaleDateString('es-AR',{weekday:'long',day:'numeric',month:'long'});
function cuenta(e){if(!de.value||!ha.value){cta.textContent='Elegí las dos fechas para ver la cuenta.';return}
 if(de.value<hoy)de.value=hoy;ha.min=mas(de.value,1);if(ha.value<=de.value)ha.value=mas(de.value,1);
 const n=Math.round((new Date(ha.value+'T12:00')-new Date(de.value+'T12:00'))/864e5);const h=HAB[qu.value];
 cta.innerHTML=`<b>Desde ${us(Math.round(n*h.d))}</b>${n} ${n===1?'noche':'noches'} en ${h.n}, del ${fe(de.value)} al ${fe(ha.value)}. Calculado con el precio «desde» del 1 de enero. El final lo da la reserva oficial.`}
[de,ha,qu].forEach(e=>e.addEventListener('change',cuenta));$('#rf').addEventListener('submit',e=>e.preventDefault());cuenta();
// ---- recorrido
const visor=$('#visor'),carga=$('#carga'),pl=$('#plano');let api=null,pedido=0,entro=0,visto=0;
pl.innerHTML=`<g transform="scale(1 -1)"><circle r="4.22" fill="#fff" stroke="#172033" stroke-width=".16"/>${[-40,0,40].map(a=>{const p=d=>`${(4.22*Math.cos((a+d)*Math.PI/180)).toFixed(2)} ${(4.22*Math.sin((a+d)*Math.PI/180)).toFixed(2)}`;return`<path d="M${p(-8.6)}A4.22 4.22 0 0 1 ${p(8.6)}" stroke="#7fa6dc" stroke-width=".17" fill="none"/>`}).join('')}<path d="M-4.2 .44A4.22 4.22 0 0 1 -4.17 -.66" stroke="#fff" stroke-width=".2" fill="none"/>
<g fill="#dfe3e8" stroke="#68748a" stroke-width=".035"><path d="M1.55 -1.75H3.35V1.55H1.55Z" fill="#eceff2" stroke="none"/><rect x="-1" y="1.4" width="2" height="2.2"/><rect x="-.95" y=".7" width="1.9" height=".52"/><rect x="-2.02" y="2.98" width=".78" height=".46"/><rect x="1.24" y="2.98" width=".78" height=".46"/><rect x="2.25" y="-1.25" width=".6" height="2.5"/><rect x="2.9" y="-.25" width=".62" height=".62"/><rect x="-.93" y="-3.64" width="1.86" height=".7"/><circle cy="-2.05" r=".52"/><rect x="-.32" y="-.32" width=".64" height=".64" transform="translate(-1.75 -2.35) rotate(38)"/><rect x="-.32" y="-.32" width=".64" height=".64" transform="translate(1.7 -2.45) rotate(52)"/><rect x="-.6" y="-.22" width="1.2" height=".44" transform="translate(-3.3 1.9) rotate(60)"/></g><path d="M-.9 3h.8v.5h-.8zM.1 3h.8v.5h-.8z" fill="#fff" stroke="#68748a" stroke-width=".035"/>
<g id="yo"><path d="M0 0L1.3 .8A1.5 1.5 0 0 0 1.3 -.8Z" fill="#9c2233" opacity=".35"/><circle r=".19" fill="#9c2233" stroke="#fff" stroke-width=".06"/></g></g>`;
const yo=$('#yo');
function cambio(e){yo.setAttribute('transform',`translate(${e.x.toFixed(2)} ${e.y.toFixed(2)}) rotate(${(e.ya*180/Math.PI).toFixed(1)})`)}
function carga3d(){if(pedido)return;pedido=1;const s=D.createElement('script');s.src='cuarto.js?2';s.onload=async()=>{try{api=await CUARTO.montar(visor,{quieto,cambio,chico:Math.min(innerWidth,innerHeight)<700});window.__api=api;carga.classList.add('ya');setTimeout(()=>carga.hidden=true,900);entra()}catch(x){falla()}};s.onerror=falla;D.body.append(s)}
function falla(){carga.querySelector('p').textContent='Este teléfono no puede abrir el recorrido en 3D. Así se ve la habitación.';pedido=2}
function entra(){if(api&&visto&&!entro){entro=1;api.entrar()}}
new IntersectionObserver((e,o)=>{if(e[0].isIntersecting){carga3d();o.disconnect()}},{rootMargin:'1200px 0px'}).observe(visor);
new IntersectionObserver((e,o)=>{if(e[0].isIntersecting){visto=1;entra();if(entro)o.disconnect()}},{threshold:.55}).observe(visor);
function marca(m){D.querySelectorAll('[data-modo]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.modo===m))}
visor.addEventListener('click',e=>{const b=e.target.closest('button');if(!b||!api)return;entro=1;if(b.dataset.modo){api.modo(b.dataset.modo);marca(b.dataset.modo)}else if(b.dataset.ir){marca('recorrer');api.ir(b.dataset.ir)}});
pl.addEventListener('click',e=>{if(!api)return;const r=pl.getBoundingClientRect();entro=1;marca('recorrer');api.a((e.clientX-r.left)/r.width*9.2-4.6,4.6-(e.clientY-r.top)/r.height*9.2)});
})();
