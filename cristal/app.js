(()=>{
const $=s=>document.querySelector(s),D=document,H=D.documentElement;
const anim=/[?&]animada/.test(location.search);const quieto=!anim&&matchMedia('(prefers-reduced-motion: reduce)').matches;if(quieto)H.classList.add('q');
const cl=(v,a=0,b=1)=>Math.min(b,Math.max(a,v)),tr=(p,a,b)=>cl((p-a)/(b-a)),su=t=>t*t*(3-2*t),mz=(a,b,t)=>a+(b-a)*t;
// ---- llegada: el frente del hotel; al bajar se entra por la columna de vidrio y adentro está la pileta
const sec=$('#llegada'),esc=$('#esc'),tor=$('#torre'),fic=$('#fic'),pil=$('#pil'),foto=$('#foto'),cli=$('#cli'),pt=$('#pt'),vel=$('#vel'),cab=$('#cab');
// columna de vidrio, en la foto de 959 x 1354
const VI=[[417,299],[592,310],[594,921],[375,914]],OX=494,OY=600;let W,A,g={},P=0;
function mide(){W=esc.clientWidth;A=esc.clientHeight;const av=$('.aviso').offsetHeight;esc.style.setProperty('--av',av+'px');const cel=W<=760||W<=A;let s,x,y;
  if(cel){y=46;const te=fic.offsetTop+fic.querySelector('h1').offsetTop;s=Math.min(W/930,(te-6-y)/1066);y=Math.max(y,te-6-1066*s);x=(W-959*s)/2}
  else{y=38;s=(A-av-y)/1068;if(959*s>W*.58)s=W*.58/959;x=Math.min(W-959*s-W*.02,W*.72-959*s/2);if(s*1068+y<A-av)y=A-av-1068*s}
  tor.style.width=959*s+'px';
  // foto de la pileta, 1600 x 684: se acomoda para que se vea bien el techo
  const h=cel?A*.64:A,e=Math.max(h/684,W/1600)*(cel?1.12:1.2),cx=cel?1060:985,fx=cl(W/2-cx*e,W-1600*e,0);
  Object.assign(foto.style,{width:1600*e+'px',height:684*e+'px',left:fx+'px',top:'0px'});
  const k=Math.min(2,devicePixelRatio||1);Object.assign(cli.style,{left:740*e+'px',top:'0px',width:710*e+'px',height:150*e+'px'});cli.width=Math.round(710*e*k);cli.height=Math.round(150*e*k);
  Object.assign(g,{s,x,y,e});pinta();cae(0,1)}
function pinta(){
  const r=sec.getBoundingClientRect(),p=cl(-r.top/(r.height-A));P=p;const t=su(tr(p,.02,.5)),n=Math.max(W/(150*g.s),A/(560*g.s))*1.25,k=Math.exp(Math.log(n)*t);
  cab.classList.toggle('f',r.bottom<A*.6);cab.classList.toggle('no',p>.2&&r.bottom>=A*.6);if(r.bottom<0)return;
  const c0x=g.x+OX*g.s,c0y=g.y+OY*g.s,cx=mz(c0x,W/2,su(tr(t,0,.5))),cy=mz(c0y,A/2,su(tr(t,0,.5))),q=g.s*k,x=cx-OX*q,y=cy-OY*q;
  tor.style.transform=`translate3d(${x.toFixed(1)}px,${y.toFixed(1)}px,0) scale(${k.toFixed(4)})`;tor.style.visibility=p>.52?'hidden':'visible';
  fic.style.opacity=1-tr(p,.03,.12);fic.style.visibility=p>.13?'hidden':'visible';
  const o=su(tr(p,.03,.17));pil.style.visibility=o?'visible':'hidden';pil.style.opacity=o;pil.style.clipPath=p>.5?'none':`polygon(${VI.map(v=>`${(x+v[0]*q).toFixed(1)}px ${(y+v[1]*q).toFixed(1)}px`).join()})`;
  const b=su(tr(p,.46,.57));pt.style.opacity=vel.style.opacity=b;pt.style.visibility=b<.02?'hidden':'visible';if(o&&!vivo)anda()}
// ---- lo que cae sobre el techo de vidrio, recortado vidrio por vidrio
const C=cli.getContext('2d'),ma=new Image,CL={nieve:['Afuera nieva. Vos estás en la pileta.',['#8ea6c8','#c6d4e6']],lluvia:['Llueve en Bariloche. Vos estás en la pileta.',['#5d7189','#93a5b6']],sol:['Salió el sol. Entra por el techo.',['#4ea0ee','#cfe8ff']]};let cm='nieve',vivo=0,ta=0;
const az=(i,k)=>{const v=Math.sin(i*127.1+k*311.7)*43758.5453;return v-Math.floor(v)};
function cae(t,una){const w=cli.width,h=cli.height,u=h/150;if(!w||!ma.complete||!ma.naturalWidth)return;C.globalCompositeOperation='source-over';C.globalAlpha=1;
  const gr=C.createLinearGradient(0,0,0,h);CL[cm][1].forEach((c,i)=>gr.addColorStop(i,c));C.fillStyle=gr;C.fillRect(0,0,w,h);
  if(cm==='nieve'){C.fillStyle='#fff';for(let i=0;i<420;i++){const z=.5+az(i,1),v=(9+15*z)*u,y=(az(i,2)*h*1.2+t*v)%(h*1.2)-h*.1,x=(az(i,3)*w*1.1+Math.sin(t*(.5+az(i,4))+i)*5*u*z-t*3*u)%(w*1.1);C.globalAlpha=.55+.45*az(i,5);C.beginPath();C.arc((x+w*1.1)%(w*1.1),y,(.5+1.15*z*az(i,6)+.35)*u,0,7);C.fill()}}
  else if(cm==='lluvia'){C.strokeStyle='#eaf2fa';C.lineWidth=.7*u;for(let i=0;i<260;i++){const y=(az(i,2)*h*1.3+t*(190+120*az(i,1))*u)%(h*1.3)-h*.15,x=az(i,3)*w*1.1-y*.12,l=(6+9*az(i,4))*u;C.globalAlpha=.35+.5*az(i,5);C.beginPath();C.moveTo(x,y);C.lineTo(x-l*.12,y+l);C.stroke()}C.fillStyle='#f4f9ff';for(let i=0;i<260;i++){C.globalAlpha=.5*(1-((t*.35+az(i,1))%1));C.beginPath();C.arc(az(i,2)*w,az(i,3)*h,(.5+1.2*az(i,4))*u,0,7);C.fill()}}
  else{C.fillStyle='#fff';for(let i=0;i<7;i++){C.globalAlpha=.16;const x=((az(i,1)*w*1.4+t*5*u)%(w*1.4))-w*.2,y=az(i,2)*h*.7;for(let j=0;j<7;j++){C.beginPath();C.ellipse(x+(j-3)*13*u,y+az(i*9+j,3)*9*u,(13+9*az(j,i))*u,(6+5*az(i,j))*u,0,0,7);C.fill()}}const so=C.createRadialGradient(w*.62,h*.02,0,w*.62,h*.02,h*1.1);so.addColorStop(0,'rgba(255,250,225,1)');so.addColorStop(1,'rgba(255,244,205,0)');C.globalAlpha=1;C.fillStyle=so;C.fillRect(0,0,w,h)}
  C.globalAlpha=1;C.globalCompositeOperation='destination-in';C.drawImage(ma,740,0,710,150,0,0,w,h);C.globalCompositeOperation='source-over'}
function anda(){if(quieto){cae(3);return}vivo=1;requestAnimationFrame(function f(t){if(P<.02||sec.getBoundingClientRect().bottom<0||D.hidden){vivo=0;return}if(t-ta>30){ta=t;cae(t/1000)}requestAnimationFrame(f)})}
function clima(c){cm=c;$('#ph').textContent=CL[c][0];esc.dataset.c=c;D.querySelectorAll('[data-c]').forEach(b=>b.tagName==='BUTTON'&&b.setAttribute('aria-pressed',b.dataset.c===c));cae(3)}
ma.onload=()=>cae(3);ma.src='img/vidrios.webp';$('.cl3').addEventListener('click',e=>{const b=e.target.closest('button');if(b)clima(b.dataset.c)});D.addEventListener('visibilitychange',()=>!D.hidden&&pinta());clima('nieve');
let pd=0;addEventListener('scroll',()=>{if(!pd){pd=1;requestAnimationFrame(()=>{pd=0;pinta()})}},{passive:true});addEventListener('resize',mide);mide();D.fonts&&D.fonts.ready.then(mide);
// ---- habitaciones según cuántos son
const HAB={standard:['Standard','Un cuarto tranquilo, para dos',[['Tamaño','18,5 m²'],['Camas','Una matrimonial o dos individuales'],['Ventana','A la terraza interna'],['Tele','LCD de 32 pulgadas']],'Habitación con cama matrimonial, mesa redonda y cuadro',2],
superior:['Superior','Con ventana a la calle Mitre',[['Tamaño','22 m²'],['Camas','Una matrimonial y un sofá cama'],['Ventana','Al frente, sobre Mitre'],['Tele','Smart de 40 pulgadas']],'Habitación con cama grande, sofá cama, mesa redonda y ventana a la calle',3],
suite:['Suite','Para los cuatro, con jacuzzi',[['Tamaño','25 m²'],['Camas','Matrimonial, sofá cama y una rebatible'],['Baño','En suite, con jacuzzi triangular']],'Suite con piso de parqué, cama grande, sofá cama y mesa',4]};
const nu=$('#nu'),hf=$('#hf'),hd=$('#hd'),qu=$('#qu');nu.innerHTML=Object.keys(HAB).map(k=>`<button type="button" data-n="${k}" aria-label="${HAB[k][4]} personas">${HAB[k][4]}</button>`).join('');for(const k in HAB)qu.add(new Option(HAB[k][0],k));
function elige(k,pri){const h=HAB[k];nu.querySelectorAll('button').forEach(b=>b.setAttribute('aria-pressed',b.dataset.n===k));const im=new Image(800,530);im.alt=h[3];if(pri)im.loading='lazy';else im.className='en';im.src=`img/${k}.webp`;hf.append(im);while(hf.children.length>2)hf.firstChild.remove();
  hd.innerHTML=`<h3>${h[0]}</h3><p>${h[1]}</p><dl>${h[2].map(d=>`<div><dt>${d[0]}</dt><dd>${d[1]}</dd></div>`).join('')}</dl><p class="hl"><a class="bt" href="#consultar" data-q="${k}">Consultar por esta</a>${k==='superior'?'<a class="lk" href="#superior">Recorrerla en 3D</a>':''}</p>`}
nu.addEventListener('click',e=>{const b=e.target.closest('button');if(b)elige(b.dataset.n)});elige('standard',1);
// ---- mapa del centro, dibujado sobre las calles reales
$('#mapa').innerHTML=`<path d="M0 0H1180V58Q900 66 760 40T430 70Q300 92 180 66T0 84Z" fill="#3f86d8"/><text class="ag" x="775" y="33">Lago Nahuel Huapi</text><g fill="none" stroke="#fff" stroke-linecap="round"><path stroke-width="20" d="M-10 118Q300 96 480 104T820 88T1190 128"/><g stroke-width="13"><path d="M330 122L1190 226M420 268L1190 362M330 400L1190 470"/><path d="M590 108L556 470M712 118L676 470M832 112L796 470M968 100L930 470M1092 118L1060 470M476 128L442 470"/></g><path stroke="#ffe2a6" stroke-width="19" d="M60 220Q200 215 330 232L1190 342"/></g><path d="M720 130L958 158L948 192L722 164Z" fill="#b9d8ae" stroke="#b9d8ae" stroke-width="10" stroke-linejoin="round"/><path d="M52 150H170V252H52Z" fill="#d8c8b2"/><g fill="#0f1d3d"><circle cx="850" cy="160" r="8"/><circle cx="470" cy="236" r="8"/><circle cx="112" cy="222" r="8"/></g><text class="n" x="864" y="153">Catedral</text><text class="n" x="412" y="212">Rapa Nui</text><text class="n" x="58" y="190">Centro</text><text class="n" x="58" y="212">Cívico</text><text transform="translate(1010 312) rotate(7)">Mitre</text><text transform="translate(1000 197) rotate(7)">V. A. O’Connor</text><text transform="translate(850 428) rotate(5)">Moreno</text><path d="M640 272m0 -34a24 24 0 0 1 24 24c0 16 -24 40 -24 40s-24 -24 -24 -40a24 24 0 0 1 24 -24Z" fill="#9a4712"/><circle cx="640" cy="262" r="8" fill="#fff"/><text class="h" x="610" y="345">Hotel Cristal</text>`;
$('#dl').innerHTML=[['200 m','Rapa Nui'],['300 m','El lago'],['350 m','La Catedral'],['500 m','Centro Cívico']].map(a=>`<li><b>${a[0]}</b>${a[1]}</li>`).join('');
// ---- consulta por mail
const de=$('#de'),sa=$('#sa'),pe=$('#pe'),msj=$('#msj'),wa=$('#wa'),iso=d=>new Date(d-d.getTimezoneOffset()*6e4).toISOString().slice(0,10),mas=(s,n)=>{const d=new Date(s+'T12:00');d.setDate(d.getDate()+n);return iso(d)};
const hoy=iso(new Date());de.min=hoy;{const v=new Date();v.setDate(v.getDate()+((5-v.getDay()+7)%7||7));de.value=iso(v);sa.value=mas(de.value,2);sa.min=mas(de.value,1)}
const fe=s=>new Date(s+'T12:00').toLocaleDateString('es-AR',{weekday:'long',day:'numeric',month:'long'}).replace(',','');
let motivo='';
function texto(){const M='mailto:reservas@hotel-cristal.com.ar';if(!de.value||!sa.value){msj.textContent='Elegí las dos fechas y se arma solo.';wa.href=M;return}
  if(de.value<hoy)de.value=hoy;sa.min=mas(de.value,1);if(sa.value<=de.value)sa.value=mas(de.value,1);
  const n=Math.round((new Date(sa.value+'T12:00')-new Date(de.value+'T12:00'))/864e5),t=`Hola. ¿Tienen lugar del ${fe(de.value)} al ${fe(sa.value)}, ${n} ${n===1?'noche':'noches'}, en ${HAB[qu.value][0]} para ${pe.value} ${pe.value==='1'?'persona':'personas'}? ¿Cuánto sale?${motivo?' También quería saber el precio y los horarios de los masajes.':''}`;
  msj.textContent=t;wa.href=M+'?subject='+encodeURIComponent('Consulta por '+fe(de.value))+'&body='+encodeURIComponent(t)}
[de,sa,qu,pe].forEach(e=>e.addEventListener('change',texto));$('#rf').addEventListener('submit',e=>e.preventDefault());
D.addEventListener('click',e=>{const a=e.target.closest('a[data-q],a[data-m]');if(!a)return;if(a.dataset.q){qu.value=a.dataset.q;pe.value=String(HAB[a.dataset.q][4])}if(a.dataset.m)motivo=a.dataset.m;texto()});texto();
// ---- recorrido
const visor=$('#visor'),carga=$('#carga'),pl=$('#plano');let api=null,pedido=0,entro=0,visto=0;
pl.innerHTML=`<g transform="scale(1 -1)"><path d="M-2.5 -1.7H2.7V-1.35H3.25V.45L2.7 1.35V1.7H-2.5V1.5H-4.1V.42H-2.5Z" fill="#fff" stroke="#0f1d3d" stroke-width=".13" stroke-linejoin="round"/><path d="M3.25 -1.3V.42L2.74 1.3" fill="none" stroke="#6da7ef" stroke-width=".16"/><path d="M-4.1 .52V1.4" stroke="#fff" stroke-width=".16"/><g fill="#efe3d2" stroke="#8a6a4c" stroke-width=".035"><rect x="-1.89" y="-1.62" width="1.68" height="1.94"/><rect x=".42" y="-1.65" width="1.86" height=".8"/><rect x="-2.38" y="-1.68" width=".4" height=".4"/><rect x="-.12" y="-1.68" width=".4" height=".4"/><circle cx="1.98" cy=".28" r=".44"/><circle cx="1.28" cy=".62" r=".26"/><circle cx="2.72" cy=".05" r=".26"/><rect x="-.72" y="1.24" width="1.28" height=".44"/><rect x=".6" y="1.16" width=".64" height=".52"/></g><g fill="#fff" stroke="#8a6a4c" stroke-width=".035"><rect x="-1.78" y="-1.55" width=".68" height=".42"/><rect x="-1" y="-1.55" width=".68" height=".42"/></g>
<g id="yo"><path d="M0 0L1.3 .85A1.6 1.6 0 0 0 1.3 -.85Z" fill="#9a4712" opacity=".35"/><circle r=".2" fill="#9a4712" stroke="#fff" stroke-width=".06"/></g></g>`;
const yo=$('#yo');
function cambio(e){yo.setAttribute('transform',`translate(${e.x.toFixed(2)} ${e.y.toFixed(2)}) rotate(${(e.ya*180/Math.PI).toFixed(1)})`)}
function carga3d(){if(pedido)return;pedido=1;const s=D.createElement('script');s.src='cuarto.js';s.onload=async()=>{try{api=await CUARTO.montar(visor,{quieto,cambio,chico:Math.min(innerWidth,innerHeight)<700});window.__api=api;carga.classList.add('ya');setTimeout(()=>carga.hidden=true,900);entra()}catch(x){falla()}};s.onerror=falla;D.body.append(s)}
function falla(){carga.querySelector('p').textContent='Este teléfono no puede abrir el recorrido en 3D. Así se ve la habitación.';pedido=2}
function entra(){if(api&&visto&&!entro){entro=1;api.entrar()}}
new IntersectionObserver((e,o)=>{if(e[0].isIntersecting){carga3d();o.disconnect()}},{rootMargin:'1200px 0px'}).observe(visor);
new IntersectionObserver((e,o)=>{if(e[0].isIntersecting){visto=1;entra();if(entro)o.disconnect()}},{threshold:.55}).observe(visor);
function marca(m){D.querySelectorAll('[data-modo]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.modo===m))}
visor.addEventListener('click',e=>{const b=e.target.closest('button');if(!b||!api)return;entro=1;if(b.dataset.modo){api.modo(b.dataset.modo);marca(b.dataset.modo)}else if(b.dataset.ir){marca('recorrer');api.ir(b.dataset.ir)}});
pl.addEventListener('click',e=>{if(!api)return;const r=pl.getBoundingClientRect();entro=1;marca('recorrer');api.a((e.clientX-r.left)/r.width*7.9-4.3,1.95-(e.clientY-r.top)/r.height*3.9)});
})();
