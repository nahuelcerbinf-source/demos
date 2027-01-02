(()=>{
const $=s=>document.querySelector(s),D=document,H=D.documentElement,TO=s=>D.querySelectorAll(s);
const anim=/[?&]animada/.test(location.search);const quieto=!anim&&matchMedia('(prefers-reduced-motion: reduce)').matches;if(quieto)H.classList.add('q');
const cl=(v,a=0,b=1)=>Math.min(b,Math.max(a,v)),tr=(p,a,b)=>cl((p-a)/(b-a)),su=t=>t*t*(3-2*t),mz=(a,b,t)=>a+(b-a)*t;
// ---- llegada: el hielo se parte, cae al agua y por el hueco se entra al hotel. El título va escrito en el hielo.
const sec=$('#llegada'),esc=$('#esc'),cv=$('#hielo'),f0=$('#f0'),f1=$('#f1'),vel=$('#vel'),fic=$('#fic'),fb=$('#fb'),pt=$('#pt'),cab=$('#cab');
let W,A,par,g={},GL=null,ver=true,t0=performance.now();const ch=innerWidth<=innerHeight;f0.src=ch?'img/glaciar_m.webp':'img/glaciar.webp';
try{GL=window.GLACIAR&&GLACIAR(cv,'',ch)}catch(e){console.error(e);GL=null}
const foto=(i,x,y,z,ox,oy,w)=>{i.style.width=w/z+'px';i.style.transform=`translate(${(ox-x)/z}px,${(oy-y)/z}px)`};
function mide(){W=esc.clientWidth;A=esc.clientHeight;par=W<=A;const av=$('.aviso').offsetHeight,hc=cab.offsetHeight,ar=av+hc;esc.style.setProperty('--av',av+'px');
  // glaciar: la pared entera a la vista y el agua abajo
  const vw=par?Math.min(1050,Math.max(740,W*1.5)):2400,z=vw/W,x=par?cl(1975-vw/2,1250,2400-vw):0;let y=1138-A*.87*z;y=Math.min(y,1600-A*z);g.c={x,y,z};foto(f0,x,y,z,ch?1250:0,-400,ch?1150:2400);
  // título sobre el hielo
  const rx=par?x+vw*.04:890,rw=par?vw*.92:1480,ry=par?612:600,rh=500;const pw=rw/z,ph=rh/z;fic.style.cssText=`left:${(rx-x)/z}px;top:${(ry-y)/z}px;width:${pw}px;height:${ph}px`;
  fic.style.setProperty('--h1','100px');const r=D.createRange();r.selectNodeContents(fic.lastChild);const an=r.getBoundingClientRect().width,h=Math.min(100*pw*.94/an,ph/1.5);fic.style.setProperty('--h1',h.toFixed(1)+'px');if(par)fb.style.left=fb.style.right='0';else{fb.style.left='auto';fb.style.right=(W-(rx-x)/z-pw/2-an*h/200).toFixed(0)+'px'}
  const k=Math.min(devicePixelRatio||1,par?2:1.5),sz=Math.min(1,2048/(pw*k));letra(pw,ph,h,k*sz,[rx,ry,rw,rh]);
  // hotel
  const pa=par?pt.offsetHeight:0,q=par?Math.max(W/1000,(A-pa)/1280):Math.max(W/1920,A/1280),hw=W/q,hh=A/q;g.h={x:par?cl(952-hw/2,0,1920-hw):(1920-hw)/2,y:par?0:cl(24,0,1280-hh),z:1/q};
  foto(f1,g.h.x,g.h.y,g.h.z,0,-300,1920);const q0=Math.max(1540/z/1920*1.05,q*.8),hx=par?W/2:(1640-x)/z;g.h0={x:952-hx/q0,y:30-((par?560:500)-y)/z/q0,z:1/q0};
  g.f={z:Math.min((par?1000:1080)/W,532/A),x:1850,y:856};
  if(GL)GL.tam(W,A,Math.min(devicePixelRatio||1,par?1.6:1.5));pinta()}
function letra(w,h,s,k,r){if(!GL)return;const c=D.createElement('canvas');c.width=Math.round(w*k);c.height=Math.round(h*k);const q=c.getContext('2d');q.scale(k,k);q.textAlign='center';q.textBaseline='alphabetic';q.fillStyle='#062a52';const f=getComputedStyle(fic).fontFamily,alto=s*1.44,y0=(h-alto)/2;
  q.font=`500 ${s*.3}px ${f}`;q.fillText('Bienvenidos al',w/2,y0+s*.29);q.font=`700 ${s}px ${f}`;q.fillText('glaciar',w/2,y0+s*1.16);GL.letra(c,r);g.y0=y0}
let P=0,Pm=null;
function pinta(){const r=sec.getBoundingClientRect(),p=P=cl(-r.top/(r.height-A));cab.classList.toggle('no',p>.05&&r.bottom>=A*.6);ver=r.bottom>0;
  const t=1-tr(p,.02,.1);fb.style.opacity=t;fb.style.visibility=t?'visible':'hidden';
  const b=su(tr(p,.83,.92));pt.style.opacity=b;vel.style.opacity=par?0:b;pt.style.visibility=vel.style.visibility=b>.02?'visible':'hidden';if(par)pt.style.transform=`translateY(${(1-b)*40}px)`;
  if(!GL||!GL.listo){const k=tr(p,.3,.6);f1.style.visibility=k?'visible':'hidden';f1.style.opacity=k;fic.style.opacity=t;fic.style.visibility=t?'visible':'hidden'}
  if(quieto||Pm===null)Pm=p;hielo()}
function hielo(){if(!GL||!GL.listo)return;const p=Pm,t=quieto?2:(performance.now()-t0)/1000,{c,h,h0,f}=g,T=GL.FIN*tr(p,.06,.66),K=su(tr(p,.012,.1));
  const k=su(tr(p,.44,.84)),z=c.z*Math.pow(f.z/c.z,k),e=(c.z-z)/(c.z-f.z),cx=mz(c.x+W*c.z/2,f.x,e),cy=mz(c.y+A*c.z/2,f.y,e);
  const n=su(tr(p,.4,.86)),q=mz(h0.z,h.z,n);
  GL.pinta(t,T,K,[cx-W*z/2,cy-A*z/2,z],[mz(h0.x,h.x,n),mz(h0.y,h.y,n),q],p>=.845);if(!cv.classList.contains('ya')){cv.classList.add('ya');fic.classList.add('en')}}
(function lazo(){if(!quieto){requestAnimationFrame(lazo);if(ver&&!D.hidden&&Pm!==null){const d=P-Pm;Pm=Math.abs(d)<.0004?P:Pm+d*.16;hielo()}}})();
let pd=0;addEventListener('scroll',()=>{if(!pd){pd=1;requestAnimationFrame(()=>{pd=0;pinta()})}},{passive:true});addEventListener('resize',mide);mide();D.fonts&&D.fonts.load('700 90px Hep','glaciar').then(mide,mide);
const sinGL=()=>{GL=null;cv.remove();fic.classList.remove('en');pinta()};if(GL){GL.cambio=pinta;GL.va.then(mide).catch(e=>{console.error(e);sinGL()})}
cv.addEventListener('webglcontextlost',sinGL);window.__hielo=()=>GL&&{listo:GL.listo,hotel:GL.hotel,P,Pm};
// ---- en qué mes venís
const ME=['Enero','Febrero','Marzo','Abril','Mayo','Junio','Julio','Agosto','Septiembre','Octubre','Noviembre','Diciembre'],MX=[19.1,19.2,16.6,12.9,8.7,5.5,5.2,6.9,11.1,13.5,15.8,17.9],MN=[7.2,6.8,4.7,1.1,-1.7,-3.7,-4.4,-2.8,-.8,1.3,4,6.2],NI=[0,0,0,.4,1.8,5.6,5.9,4.4,1.3,.9,.2,.1];
// salida y puesta del sol el día 15, en El Calafate (50,34 S, 72,27 O, UTC-3)
const sol=m=>{const n=[15,46,74,105,135,166,196,227,258,288,319,349][m],b=2*Math.PI*(n-81)/364,et=9.87*Math.sin(2*b)-7.53*Math.cos(b)-1.5*Math.sin(b),d=-23.44*Math.cos(2*Math.PI*(n+10)/365)*Math.PI/180,f=-50.34*Math.PI/180,w=Math.acos((Math.sin(-.833*Math.PI/180)-Math.sin(f)*Math.sin(d))/(Math.cos(f)*Math.cos(d)))*12/Math.PI,c=12+(72.27-45)*4/60-et/60;return[c-w,c+w]};
const ho=h=>{const t=Math.round(h*12)*5;return`${Math.floor(t/60)}:${String(t%60).padStart(2,'0')}`},gr=v=>{const r=Math.round(v);return r<0?`${-r} bajo cero`:`${r}`};let mesA=new Date().getMonth();
$('#ms').innerHTML=ME.map((m,i)=>`<label><input type="radio" name="m" value="${i}"><span>${m.slice(0,3)}<i>${m.slice(3)}</i></span></label>`).join('');
function mes(m,ori){mesA=m;TO('[name=m]').forEach(i=>i.checked=+i.value===m);const[a,b]=sol(m),inv=m>3&&m<8,pa=inv?[9,16]:[8,18],X=h=>h/24*1000,lu=b-a;
  $('#tg').textContent=`${Math.round(MX[m])}°`;$('#tt').textContent=`de máxima en ${ME[m].toLowerCase()}. A la noche, ${gr(MN[m])}${Math.round(MN[m])<0?'':'\u00a0°C'}.${NI[m]>=1?` Nieva unos ${Math.round(NI[m])} días en el mes.`:''}`;
  $('#va').textContent=inv?'Camiseta térmica, campera de abrigo, gorro, guantes y calzado que no se moje. Si hay escarcha, la pasarela patina.':m<2||m>10?'Remera, polar y una campera que corte el viento: en verano es cuando más sopla. Anteojos y protector, que el hielo refleja.':'Polar, campera impermeable y gorro. En un mismo día podés tener sol, viento y agua.';
  const s=$('#dia');s.setAttribute('aria-label',`Un día de ${ME[m].toLowerCase()}: sale el sol a las ${ho(a)} y se pone a las ${ho(b)}. El parque abre de ${pa[0]} a ${pa[1]}.`);
  const pts=[];for(let i=0;i<=60;i++){const h=a+lu*i/60;pts.push(`${X(h).toFixed(1)} ${(150-122*Math.sin(Math.PI*i/60)*(.28+.72*(lu-7)/10)).toFixed(1)}`)}
  s.innerHTML=`<rect width="1000" height="150" fill="#123a63"/><rect x="${X(a)}" width="${X(lu)}" height="150" fill="#cfe5f3"/><path d="M${pts.join('L')}Z" fill="#f3b23f"/><rect y="150" width="1000" height="2" fill="#0c2f4f"/><rect x="${X(pa[0])}" y="164" width="${X(pa[1]-pa[0])}" height="26" fill="#b0501a"/>${[0,6,12,18,24].map(h=>`<path d="M${Math.min(999,Math.max(1,X(h)))} 152v10" stroke="#0c2f4f" stroke-width="2"/>`).join('')}`;
  $('#dl').innerHTML=`<p><b>${ho(lu).replace(':',' h ')} min de luz</b>Amanece ${ho(a)} y oscurece ${ho(b)}.</p><p class="pq"><b>El parque abre de ${pa[0]} a ${pa[1]}</b>Podés quedarte hasta las ${pa[1]+2}.</p><p><b>Salí del hotel a las ${pa[0]-1}:30</b>Son 80 km y llegás de los primeros.</p>`;
  if(ori){const h=new Date(),y=h.getFullYear()+(m<h.getMonth()||(m===h.getMonth()&&h.getDate()>12)?1:0);de.value=`${y}-${String(m+1).padStart(2,'0')}-12`;sa.value=mas(de.value,3);texto()}}
// ---- habitaciones según cuántos son
const HA={2:[['Suite',58,'suite','Dormitorio, living con sillón cama y, en las del último piso, techo de pino.','Suite con techo de pino, pared verde, cama grande y butacas junto a la ventana'],['Doble Superior',30,'sup','Cama grande o dos individuales, con mesa para desayunar.','Habitación doble con techo de madera y acolchado con guardas'],['Doble Estándar',27,'std','La más chica, y entran la cama, el escritorio y dos sillas.','Habitación doble con cortinas y acolchado con guardas tehuelches']],3:[['Triple Superior',35,'tri','Una cama doble y una individual, debajo de las claraboyas.','Habitación triple con techo de pino y dos claraboyas'],['Triple Estándar',32,'std3','Tres camas individuales, una al lado de la otra.','Habitación con tres camas individuales']],4:[['Cuádruple',46,'cua','Una cama extra grande y dos individuales. Los cuatro en la misma habitación, con un solo baño.','Habitación amplia de techo inclinado con varias camas y claraboyas']]};
function somos(n,ori){TO('[name=c]').forEach(i=>i.checked=+i.value===n);const o=$('#hg');o.className='hg n'+HA[n].length;o.innerHTML=HA[n].map(([t,m,f,d,a])=>`<article><img src="img/${f}.webp" width="682" height="454" loading="lazy" alt="${a}"><div><h3>${t}<small>${m} m²</small></h3><p>${d}</p><button type="button" class="lk" data-h="${t}">Consultar por esta</button></div></article>`).join('');
  ha.innerHTML=HA[n].map(([t])=>`<option>${t}</option>`).join('')+'<option value="">La que me recomienden</option>';if(ori){pe.value=n}texto()}
// ---- consulta
const de=$('#de'),sa=$('#sa'),pe=$('#pe'),ha=$('#ha'),vi=$('#vi'),msj=$('#msj'),ma=$('#ma'),co=$('#co'),iso=d=>new Date(d-d.getTimezoneOffset()*6e4).toISOString().slice(0,10),mas=(s,n)=>{const d=new Date(s+'T12:00');d.setDate(d.getDate()+n);return iso(d)};
const hoy=iso(new Date());de.min=hoy;de.value=mas(hoy,14);sa.value=mas(de.value,3);
const fe=s=>new Date(s+'T12:00').toLocaleDateString('es-AR',{weekday:'long',day:'numeric',month:'long'}).replace(',','');
function texto(){const M='mailto:reservas@kostenaike.com.ar';if(!de.value||!sa.value){msj.textContent='Elegí las dos fechas y se arma solo.';ma.href=M;return}
  if(de.value<hoy)de.value=hoy;sa.min=mas(de.value,1);if(sa.value<=de.value)sa.value=mas(de.value,1);
  const n=Math.round((new Date(sa.value+'T12:00')-new Date(de.value+'T12:00'))/864e5),t=`Hola. ¿Tienen lugar del ${fe(de.value)} al ${fe(sa.value)}, ${n} ${n===1?'noche':'noches'}, para ${pe.value} ${pe.value==='1'?'persona':'personas'}? ${ha.value?`Me interesa la habitación ${ha.value}`.replace('habitación Suite','Suite')+'.':'¿Qué habitación me recomiendan?'}${vi.checked?' También necesito vianda para la excursión.':''} ¿Cuánto sale?`;
  msj.textContent=t;ma.href=M+'?subject='+encodeURIComponent(`Consulta del ${fe(de.value)} al ${fe(sa.value)}`)+'&body='+encodeURIComponent(t);co.textContent='Copiar el mensaje';return n}
TO('[name=m]').forEach(i=>i.addEventListener('change',()=>mes(+i.value,1)));TO('[name=c]').forEach(i=>i.addEventListener('change',()=>somos(+i.value,1)));
$('#hg').addEventListener('click',e=>{const b=e.target.closest('[data-h]');if(!b)return;ha.value=b.dataset.h;texto();$('#consultar').scrollIntoView({behavior:quieto?'auto':'smooth'})});
pe.addEventListener('change',()=>{const n=Math.max(2,+pe.value),v=ha.value;if(!HA[n].some(h=>h[0]===v)||+TO('[name=c]:checked')[0].value!==n){somos(n);if([...ha.options].some(o=>o.value===v))ha.value=v}texto()});
[de,sa].forEach(e=>e.addEventListener('change',()=>{texto();if(de.value)mes(+de.value.slice(5,7)-1)}));[ha,vi].forEach(e=>e.addEventListener('change',texto));$('#rf').addEventListener('submit',e=>e.preventDefault());
co.addEventListener('click',async()=>{try{await navigator.clipboard.writeText(msj.textContent);co.textContent='Copiado'}catch(e){const r=D.createRange();r.selectNodeContents(msj);getSelection().removeAllRanges();getSelection().addRange(r);co.textContent='Mensaje marcado, copialo'}});
somos(2);mes(+de.value.slice(5,7)-1);
// ---- guardas
const GU=window.GUARDAS||[];$('#gs').innerHTML=GU.map((q,i)=>`<label><input type="radio" name="g" value="${i}"${i?'':' checked'}><span><i></i><b>${q.n}</b><small>${q.d}</small></span></label>`).join('');TO('#gs i').forEach((e,i)=>e.style.backgroundImage=`url(${GU[i].c.toDataURL()})`);
let guA=0;$('#gs').addEventListener('change',e=>{guA=+e.target.value;if(api){api.guarda(guA);entro=1}});
// ---- recorrido
const visor=$('#visor'),carga=$('#carga'),pl=$('#plano');let api=null,pedido=0,entro=0,visto=0;
pl.innerHTML=`<g transform="scale(1 -1)"><path d="M-3.78 -2.58H3.78V2.58H-3.78Z" fill="#fff" stroke="#0c2f4f" stroke-width=".15" stroke-linejoin="round"/><path d="M3.78 -1.35V.75" stroke="#7fb5da" stroke-width=".2"/><path d="M2 -2.58H2.9" stroke="#fff" stroke-width=".18"/>
<rect x="-3.65" y="-1.3" width="2.15" height="1.9" fill="#d8c29a" stroke="#8d5424" stroke-width=".06"/><rect x="-1.38" y="-.91" width=".4" height="1.12" fill="#b23a2b"/><rect x="-1.15" y="-2.48" width="1.9" height=".54" fill="#b6773f"/><rect x="1" y="1.52" width="1.95" height=".82" fill="#b23a2b" stroke="#8d5424" stroke-width=".07"/><rect x="1.43" y=".5" width="1.04" height=".56" fill="#b6773f"/><circle cx="2.95" cy="-1.42" r=".36" fill="#d8c29a" stroke="#8d5424" stroke-width=".05"/><circle cx="2.95" cy=".42" r=".36" fill="#d8c29a" stroke="#8d5424" stroke-width=".05"/><circle cx="3.08" cy="-.5" r=".3" fill="#5f3517"/>
<rect x="-1.34" y=".76" width=".83" height=".96" fill="#cfe5f3" opacity=".9" stroke="#7fb5da" stroke-width=".04" stroke-dasharray=".12 .08"/><rect x=".52" y=".76" width=".83" height=".96" fill="#cfe5f3" opacity=".9" stroke="#7fb5da" stroke-width=".04" stroke-dasharray=".12 .08"/>
<g id="yo"><path d="M0 0L1.4 .85A1.6 1.6 0 0 0 1.4 -.85Z" fill="#0c5c96" opacity=".3"/><circle r=".2" fill="#0c5c96" stroke="#fff" stroke-width=".06"/></g></g>`;
const yo=$('#yo');
function cambio(e){yo.setAttribute('transform',`translate(${e.x.toFixed(2)} ${e.y.toFixed(2)}) rotate(${(e.ya*180/Math.PI).toFixed(1)})`)}
function carga3d(){if(pedido)return;pedido=1;const s=D.createElement('script');s.src='cuarto.js?1';s.onload=async()=>{try{api=await CUARTO.montar(visor,{quieto,cambio,guardas:GU.map(q=>q.c),chico:Math.min(innerWidth,innerHeight)<700});window.__api=api;api.guarda(guA);carga.classList.add('ya');setTimeout(()=>carga.hidden=true,900);entra()}catch(x){console.error(x);falla()}};s.onerror=falla;D.body.append(s)}
function falla(){carga.querySelector('p').textContent='Este teléfono no puede abrir el recorrido en 3D. Así es la suite.';pedido=2}
function entra(){if(api&&visto&&!entro){entro=1;api.entrar()}}
new IntersectionObserver((e,o)=>{if(e[0].isIntersecting){carga3d();o.disconnect()}},{rootMargin:'1200px 0px'}).observe(visor);
new IntersectionObserver((e,o)=>{if(e[0].isIntersecting){visto=1;entra();if(entro)o.disconnect()}},{threshold:.55}).observe(visor);
function marca(m){TO('[data-modo]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.modo===m))}
visor.addEventListener('click',e=>{const b=e.target.closest('button');if(!b||!api)return;entro=1;if(b.dataset.modo){api.modo(b.dataset.modo);marca(b.dataset.modo)}else if(b.dataset.ir){marca('recorrer');api.ir(b.dataset.ir)}});
pl.addEventListener('click',e=>{if(!api)return;const r=pl.getBoundingClientRect();entro=1;marca('recorrer');api.a((e.clientX-r.left)/r.width*8.1-4.05,2.85-(e.clientY-r.top)/r.height*5.7)});
})();
