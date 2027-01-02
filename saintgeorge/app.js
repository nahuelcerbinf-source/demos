(()=>{
const $=s=>document.querySelector(s),D=document,H=D.documentElement,TO=s=>D.querySelectorAll(s);
const anim=/[?&]animada/.test(location.search);const quieto=!anim&&matchMedia('(prefers-reduced-motion: reduce)').matches;if(quieto)H.classList.add('q');
const cl=(v,a=0,b=1)=>Math.min(b,Math.max(a,v)),tr=(p,a,b)=>cl((p-a)/(b-a)),su=t=>t*t*(3-2*t),mz=(a,b,t)=>a+(b-a)*t;
// ---- llegada: entrás en la caída de agua, la bruma tapa todo y al abrirse es la pileta del hotel
const sec=$('#llegada'),esc=$('#esc'),cv=$('#agua'),f0=$('#f0'),f1=$('#f1'),vel=$('#vel'),fic=$('#fic'),fb=$('#fb'),pt=$('#pt'),cab=$('#cab');
let W,A,par,g={},AG=null,ver=true,t0=performance.now();
try{AG=window.AGUA&&AGUA(cv,'',innerWidth<=innerHeight)}catch(e){AG=null}
function mide(){W=esc.clientWidth;A=esc.clientHeight;par=W<=A;const av=$('.aviso').offsetHeight,hc=cab.offsetHeight,ar=av+hc;esc.style.setProperty('--av',av+'px');
  // vista de las cataratas: que entre cielo para el título y la caída grande al medio
  const s=par?Math.max(A/2534,W/1600):Math.max(W/3500,A/2534),vw=W/s,vh=A/s,x=par?cl(1190-vw/2,350,1950-vw):cl(1500-vw/2,0,3500-vw),want=par?0:Math.max(0,Math.min(1960-vh,950-(ar+Math.min(210,A*.33))/s)),y=cl(want,0,2534-vh);
  g.c={x,y,z:1/s};const ci=(950-y)*s-ar;esc.style.setProperty('--ci',Math.max(60,ci)+'px');
  const h1=fic.querySelector('h1');esc.style.setProperty('--h1','100px');const an=h1.scrollWidth,w=(()=>{const r=D.createRange();r.selectNodeContents(h1.lastChild);return r.getBoundingClientRect().width})();esc.style.setProperty('--h1',Math.min(100*(W*(par?.9:.72))/w,(ci-14)/1.42,190).toFixed(1)+'px');
  const q=par?Math.max(A/1335,W/1000):Math.max(W/2000,A/1335),hw=W/q,hh=A/q;const clamp_=Math.min(92,Math.max(38,W*.056))+Math.min(64,Math.max(28,A*.07))+62;g.h={x:par?cl(900-hw/2,380,1380-hw):(2000-hw)/2,y:cl(895-(A-(par?190:clamp_))/q,0,1335-hh),z:1/q};
  if(AG)AG.tam(W,A,Math.min(devicePixelRatio||1,par?1.6:1.5));
  if(par)f0.style.objectPosition=((g.c.x-350)/Math.max(1,1600-vw)*100)+'% 0';else f0.style.objectPosition='50% '+(y/Math.max(1,2534-vh)*100)+'%';f1.style.objectPosition=par?((g.h.x-380)/Math.max(1,1000-hw)*100)+'% 0':'50% '+(g.h.y/Math.max(1,1335-hh)*100)+'%';pinta()}
let P=0;
function pinta(){const r=sec.getBoundingClientRect(),p=P=cl(-r.top/(r.height-A));cab.classList.toggle('no',p>.05&&r.bottom>=A*.6);ver=r.bottom>0;
  const t=1-tr(p,.02,.1);fic.style.opacity=fb.style.opacity=t;fic.style.visibility=fb.style.visibility=t?'visible':'hidden';
  const b=su(tr(p,.78,.87));pt.style.opacity=vel.style.opacity=b;pt.style.visibility=vel.style.visibility=b>.02?'visible':'hidden';
  if(!AG){const k=tr(p,.4,.6);f1.style.visibility=k?'visible':'hidden';f1.style.opacity=k}
  agua()}
function agua(){if(!AG||!AG.listo)return;const p=P,t=quieto?2:(performance.now()-t0)/1000,{c,h}=g;
  // zoom hacia la caída grande y después se baja con el agua
  const k=su(tr(p,.03,.56)),z=c.z*Math.pow(.2*(par?1.5:1),k),e=(c.z-z)/(c.z*(1-.2*(par?1.5:1))),cx=mz(c.x+W*c.z/2,1160,e),cy=mz(c.y+A*c.z/2,mz(1420,1640,tr(p,.3,.56)),e);
  const q=su(tr(p,.52,.84)),zh=h.z*mz(.5,1,q),hx=mz(par?1010:1180,h.x+W*h.z/2,q),hy=mz(par?600:640,h.y+A*h.z/2,q),xx=cl(hx-W*zh/2,par?380:0,(par?1380:2000)-W*zh),yy=cl(hy-A*zh/2,0,1335-A*zh);
  const a=p<.535?su(tr(p,.3,.52)):1-su(tr(p,.55,.76));AG.pinta(t,[cx-W*z/2,cy-A*z/2,z],[xx,yy,zh],p>=.535&&AG.hotel?1:0,a);if(!cv.classList.contains('ya'))cv.classList.add('ya')}
(function lazo(){if(!quieto){requestAnimationFrame(lazo);if(ver&&!D.hidden)agua()}})();
let pd=0;addEventListener('scroll',()=>{if(!pd){pd=1;requestAnimationFrame(()=>{pd=0;pinta()})}},{passive:true});addEventListener('resize',mide);mide();D.fonts&&D.fonts.ready.then(mide);AG&&AG.va.then(pinta).catch(()=>{AG=null;cv.remove();pinta()});
cv.addEventListener('webglcontextlost',()=>{AG=null;cv.remove();pinta()});window.__agua=()=>AG&&{listo:AG.listo,hotel:AG.hotel};
// ---- el viaje, día por día
const DI=n=>{const LL=['Llegás','',[['Desde las 14','Te dan la habitación.'],['Hasta las 21','Pileta y un trago en el quincho.'],['De 19 a 24','Cena en La Cabrera, sin salir del hotel.']]],
 P1=['Las Cataratas','cat',[['6:30','Desayuno.'],['8:00','Abre el parque. Primero el tren a la Garganta del Diablo.'],['Después',n>2?'Circuito Superior, 1.850 metros por arriba de los saltos.':'Circuito Superior y, si te da el cuerpo, el Inferior. Cierran 16:45.'],['A la vuelta','Pileta hasta las 21.']]],
 P2=['Otra vez el parque','cat',[['A mitad de precio','Mostrás la entrada de ayer en la boletería.'],['A la mañana','Circuito Inferior, con escaleras y los saltos de frente.'],['Al atardecer','Hito Tres Fronteras: ves Brasil y Paraguay.']]],
 HO=['Día de hotel','',[['Desde las 9','Pileta, sin reloj.'],['De 11 a 20','Los chicos, en el club Yaguarecitos.'],['A la tarde','Vapor, hidromasaje o un masaje.']]],
 CH=n===1?['Cataratas y te vas','cat',[['6:30','Desayuno.'],['Antes de las 10','Entregás la habitación.'],['Hasta las 16','Se puede entrar al parque. En una tarde llegás a la Garganta y al Superior.']]]:['Te vas','',[['De 6:30 a 10','Desayuno, sin apuro.'],['A las 10','Entregás la habitación.'],['Si te queda lugar','Una última vuelta por el centro, a pie.']]];
 return[LL,...[P1,P2,HO].slice(0,n-1),CH]};
function noches(n,ori){const d=DI(n),o=$('#dias');o.style.setProperty('--nd',d.length);o.innerHTML=d.map(([t,c,l],i)=>`<li class="${c}"><h3><small>Día ${i+1}</small>${t}</h3><dl>${l.map(([a,b])=>`<div><dt>${a}</dt><dd>${b}</dd></div>`).join('')}</dl></li>`).join('');
  TO('[name=n]').forEach(i=>i.checked=+i.value===n);$('#pb').textContent=`Consultar por ${n} ${n===1?'noche':'noches'}`;if(ori){sa.value=mas(de.value,n);texto()}}
// ---- habitaciones
const HA={Standard:[23,'std','Habitación Standard con dos camas, piso de madera y ventana con cortinas'],Master:[28,'master','Habitación Master con cama grande, escritorio y almohadones verdes'],'Suite Junior':[33,'suite','Suite Junior con cama grande, sillón, mesa redonda y pared color teja'],'Ñande Roga':[60,'pieza_ch','Pieza de los chicos con casita del árbol, carpa y mesita']};
function pieza(v,ori){if(HA[v]){const[m,f,a]=HA[v],i=$('#hi');i.src=`img/${f}.webp`;i.alt=a;TO('[name=h]').forEach(x=>x.checked=x.value===v);const u=9.9;$('#hm').innerHTML=Object.entries(HA).reverse().map(([n,[q]])=>`<rect x="1" y="2" width="${q*u}" height="60" fill="${n===v?'#101b45':q<m?'#101b45':'#e3ecef'}" stroke="#fbfdfc" stroke-width="2"/>`).join(''); $('#hc').textContent=`${m} m²${m===23?', la más chica':m===60?', más del doble que una Standard':`, ${m-23} más que una Standard`}`}
  ha.value=HA[v]?v:'';texto()}
// ---- consulta
const de=$('#de'),sa=$('#sa'),pe=$('#pe'),ni=$('#ni'),ha=$('#ha'),si=$('#si'),s2=$('#si2'),msj=$('#msj'),wa=$('#wa'),iso=d=>new Date(d-d.getTimezoneOffset()*6e4).toISOString().slice(0,10),mas=(s,n)=>{const d=new Date(s+'T12:00');d.setDate(d.getDate()+n);return iso(d)};
const hoy=iso(new Date());de.min=hoy;{const v=new Date();v.setDate(v.getDate()+((5-v.getDay()+7)%7||7));de.value=iso(v);sa.value=mas(de.value,3);sa.min=mas(de.value,1)}
const fe=s=>new Date(s+'T12:00').toLocaleDateString('es-AR',{weekday:'long',day:'numeric',month:'long'}).replace(',','');
function texto(){const M='https://wa.me/5493757420633';if(!de.value||!sa.value){msj.textContent='Elegí las dos fechas y se arma solo.';wa.href=M;return}
  if(de.value<hoy)de.value=hoy;sa.min=mas(de.value,1);if(sa.value<=de.value)sa.value=mas(de.value,1);
  const n=Math.round((new Date(sa.value+'T12:00')-new Date(de.value+'T12:00'))/864e5),c=+ni.value,t=`Hola. ¿Tienen lugar del ${fe(de.value)} al ${fe(sa.value)}, ${n} ${n===1?'noche':'noches'}, para ${pe.value} ${pe.value==='1'?'adulto':'adultos'}${c?` y ${c} ${c===1?'chico':'chicos'}`:''}? ${ha.value?`Me interesa la ${ha.value}`:'¿Qué habitación me recomiendan?'}${s2.checked?`${ha.value?', del':' Que sea del'} lado del jardín, lejos de la calle`:''}${ha.value||s2.checked?'.':''} ¿Cuánto sale?`;
  msj.textContent=t;wa.href=M+'?text='+encodeURIComponent(t);return n}
TO('[name=n]').forEach(i=>i.addEventListener('change',()=>noches(+i.value,1)));TO('[name=h]').forEach(i=>i.addEventListener('change',()=>pieza(i.value)));
[de,sa].forEach(e=>e.addEventListener('change',()=>{const n=texto();if(n>=1&&n<=4)noches(n)}));[pe,ni].forEach(e=>e.addEventListener('change',texto));ha.addEventListener('change',()=>pieza(ha.value));
si.addEventListener('change',()=>{s2.checked=si.checked;texto()});s2.addEventListener('change',()=>{si.checked=s2.checked;texto()});
$('#rf').addEventListener('submit',e=>e.preventDefault());$('#nb').addEventListener('click',()=>{if(ni.value==='0')ni.value='2';pieza('Ñande Roga');$('#consultar').scrollIntoView({behavior:quieto?'auto':'smooth'})});
noches(3);pieza('Master');
// ---- recorrido
const visor=$('#visor'),carga=$('#carga'),pl=$('#plano'),bs=$('#su'),lu=$('#lu');let api=null,pedido=0,entro=0,visto=0;
pl.innerHTML=`<g transform="scale(1 -1)"><path d="M-3.18 -2.28H3.68V2.28H-3.18Z" fill="#fff" stroke="#101b45" stroke-width=".15" stroke-linejoin="round"/><path d="M3.68 -.75V1.35" stroke="#7fb0d6" stroke-width=".2"/><path d="M-3.18 -1.55V-.72" stroke="#fff" stroke-width=".18"/>
<rect x="-1.45" y="-2.2" width="4.35" height=".5" fill="#48604a"/><rect x=".05" y=".28" width="1.7" height="1.9" fill="#8fab63" stroke="#8a4a26" stroke-width=".07"/><rect x="1.75" y=".78" width="1.5" height=".52" fill="#d98a52"/><path d="M-2.1 .4L-1.3 1.2L-2.1 2L-2.9 1.2Z" fill="#f0e4cf" stroke="#b08a5a" stroke-width=".05"/><rect x="-1.42" y="-.79" width=".8" height=".58" fill="#f3ead9" stroke="#b08a5a" stroke-width=".05"/>
<g id="yo"><path d="M0 0L1.3 .8A1.5 1.5 0 0 0 1.3 -.8Z" fill="#b23c22" opacity=".3"/><circle r=".19" fill="#b23c22" stroke="#fff" stroke-width=".06"/></g></g>`;
const yo=$('#yo'),pon=(b,t)=>{if(b.textContent!==t)b.textContent=t};
function cambio(e){yo.setAttribute('transform',`translate(${e.x.toFixed(2)} ${e.y.toFixed(2)}) rotate(${(e.ya*180/Math.PI).toFixed(1)})`);pon(bs,e.arriba?'Bajar por el tobogán':'Subir a la casita');pon(lu,e.noche?'Prender la luz':'Apagar la luz')}
function carga3d(){if(pedido)return;pedido=1;const s=D.createElement('script');s.src='cuarto.js?1';s.onload=async()=>{try{api=await CUARTO.montar(visor,{quieto,cambio,chico:Math.min(innerWidth,innerHeight)<700});window.__api=api;carga.classList.add('ya');setTimeout(()=>carga.hidden=true,900);entra()}catch(x){console.error(x);falla()}};s.onerror=falla;D.body.append(s)}
function falla(){carga.querySelector('p').textContent='Este teléfono no puede abrir el recorrido en 3D. Así es la pieza.';pedido=2}
function entra(){if(api&&visto&&!entro){entro=1;api.entrar()}}
new IntersectionObserver((e,o)=>{if(e[0].isIntersecting){carga3d();o.disconnect()}},{rootMargin:'1200px 0px'}).observe(visor);
new IntersectionObserver((e,o)=>{if(e[0].isIntersecting){visto=1;entra();if(entro)o.disconnect()}},{threshold:.55}).observe(visor);
function marca(m){TO('[data-modo]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.modo===m))}
visor.addEventListener('click',e=>{const b=e.target.closest('button');if(!b||!api)return;entro=1;if(b===bs){marca('recorrer');api.estado().arriba?api.bajar():api.subir()}else if(b===lu)api.noche(!api.estado().noche);else if(b.dataset.modo){if(api.estado().arriba)api.bajar(()=>{api.modo(b.dataset.modo);marca(b.dataset.modo)});else{api.modo(b.dataset.modo);marca(api.estado().modo)}}else if(b.dataset.ir){marca('recorrer');api.ir(b.dataset.ir)}});
pl.addEventListener('click',e=>{if(!api)return;const r=pl.getBoundingClientRect();entro=1;marca('recorrer');api.a((e.clientX-r.left)/r.width*7.2-3.35,2.45-(e.clientY-r.top)/r.height*4.9)});
})();
