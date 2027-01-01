(()=>{
const $=s=>document.querySelector(s),D=document,H=D.documentElement;
const anim=/[?&]animada/.test(location.search);const quieto=!anim&&matchMedia('(prefers-reduced-motion: reduce)').matches;if(quieto)H.classList.add('q');
const cl=(v,a=0,b=1)=>Math.min(b,Math.max(a,v)),tr=(p,a,b)=>cl((p-a)/(b-a)),su=t=>t*t*(3-2*t),mz=(a,b,t)=>a+(b-a)*t;
// ---- llegada: desde el balcón se ve San Francisco; los postigos se cierran, la vista se aleja y ese balcón es el de la torre del hotel
const sec=$('#llegada'),esc=$('#esc'),tor=$('#tor'),fre=$('#fre'),h0=$('#h0'),h1=$('#h1'),mur=$('#mur'),bar=$('#bar'),zoc=$('#zoc'),vel=$('#vel'),fic=$('#fic'),fb=$('#fb'),pt=$('#pt'),cab=$('#cab');
// medidas del dibujo en metros: hueco de 1,72 x 1,35, baranda a 0,62. En la foto del frente ese hueco mide 85,5 px y el piso del balcón está en (1039,333)
const K=85.5/1.72,PX=1039.5,PY=333;let W,A,g={};
function mide(){W=esc.clientWidth;A=esc.clientHeight;const av=$('.aviso').offsetHeight,hc=cab.offsetHeight,V=A-av,par=W<=A;esc.style.setProperty('--av',av+'px');
  const U0=Math.max(W/1.72*1.03,(.85*V-hc)/.73),y0=.85*V+.62*U0,s1=Math.max(W/1920,A/1024),tx=cl(W/2-PX*s1,W-1920*s1,0),ty=(A-1024*s1)*.02;
  const iw=par?1100:2200,ih=par?2255:1265;let w,h,x,y;
  if(par){const t=$('#fic h1').getBoundingClientRect().bottom-esc.getBoundingClientRect().top;h=Math.max(W*ih/iw,A*1.06,(A-t)/.697);w=h*iw/ih;y=cl(t+14-.3*h,A-h,0);x=(W-w)*.5}
  else{h=Math.max(W*1.15*ih/iw,(A-hc-14)/.83);w=h*iw/ih;y=cl(hc+18-.172*h,A-h,0);x=cl(W*.67-.588*w,W-w,0)}
  tor.style.transform=`translate3d(${x.toFixed(1)}px,${y.toFixed(1)}px,0) scale(${(w/iw).toFixed(4)})`;tor.style.width=iw+'px';tor.style.height=ih+'px';
  Object.assign(g,{U0,y0,U1:s1*K,x1:tx+PX*s1,y1:ty+PY*s1});pinta();
  if(scrollY<A*.1){const b=h0.getBoundingClientRect().right+26;esc.style.setProperty('--iz',(b>60&&!par?Math.round(b):0)+'px')}}
const hoja=(e,s,k,cx,cy,a)=>{e.style.transform=`translate3d(${cx.toFixed(1)}px,${cy.toFixed(1)}px,0) scale(${k.toFixed(4)}) perspective(4600px) translate(${s<0?-774:0}px,-607.5px) ${s<0?`rotateY(${a.toFixed(2)}deg)`:`translate(774px,0) rotateY(${(-a).toFixed(2)}deg) translate(-774px,0)`}`;e.style.filter=a>1?`brightness(${(1-.3*a/88).toFixed(3)})`:'none'};
function pinta(){
  const r=sec.getBoundingClientRect(),p=cl(-r.top/(r.height-A));cab.classList.toggle('no',p>.05&&r.bottom>=A*.6);if(r.bottom<0)return;
  const c=su(tr(p,.05,.27)),z=su(tr(p,.05,.72)),{U0,y0,U1,x1,y1}=g,U=U0*Math.pow(U1/U0,z),e=(U0-U)/(U0-U1),cx=mz(W/2,x1,e),yb=mz(y0,y1,e),s=U/K;
  const m=su(tr(Math.log(s),Math.log(2.4),Math.log(5.6))),ce=c>=1;
  hoja(h0,-1,U/900,cx,yb-.675*U,88*(1-c));hoja(h1,1,U/900,cx,yb-.675*U,88*(1-c));
  mur.style.transform=`translate3d(${(cx-2.18*U).toFixed(1)}px,${(yb-2.45*U).toFixed(1)}px,0) scale(${(U/500).toFixed(4)})`;zoc.style.transform=`translate3d(0,${(yb-.012*U).toFixed(1)}px,0)`;bar.style.transform=`translate3d(${(cx-2.18*U).toFixed(1)}px,${(yb-.68*U).toFixed(1)}px,0) scale(${(U/500).toFixed(4)})`;
  for(const x of[h0,h1,mur,bar,zoc]){x.style.opacity=m.toFixed(3);x.style.visibility=m>0?'visible':'hidden'}
  const an=2.3*tr(Math.log(s),Math.log(1.3),Math.log(5));fre.style.visibility=ce?'visible':'hidden';fre.style.transform=`translate3d(${cx.toFixed(1)}px,${yb.toFixed(1)}px,0) rotate(${an.toFixed(3)}deg) scale(${s.toFixed(4)}) translate(${-PX}px,${-PY}px)`;tor.style.visibility=ce?'hidden':'visible';
  const t=1-tr(p,.03,.1);fic.style.opacity=fb.style.opacity=t;fic.style.visibility=fb.style.visibility=t?'visible':'hidden';
  const b=su(tr(p,.72,.8));pt.style.opacity=vel.style.opacity=b;pt.style.visibility=vel.style.visibility=b>.02?'visible':'hidden'}
let pd=0;addEventListener('scroll',()=>{if(!pd){pd=1;requestAnimationFrame(()=>{pd=0;pinta()})}},{passive:true});addEventListener('resize',mide);mide();D.fonts&&D.fonts.ready.then(mide);
// ---- mapa: calles y manzanas tomadas del plano de la ciudad
{const ca=[[492,246,892,272],[492,129,892,158],[696,84,676,346],[576,84,552,346],[826,84,800,346],[492,389,892,414]],co=[];
const X=(a,b)=>{const[x1,y1,x2,y2]=a,[x3,y3,x4,y4]=b,d=(x1-x2)*(y3-y4)-(y1-y2)*(x3-x4),p=x1*y2-y1*x2,q=x3*y4-y3*x4;return[(p*(x3-x4)-(x1-x2)*q)/d,(p*(y3-y4)-(y1-y2)*q)/d]};
const h=[ca[1],ca[0]],v=[ca[3],ca[2],ca[4]],in_=(P,n)=>{const c=P.reduce((a,p)=>[a[0]+p[0]/4,a[1]+p[1]/4],[0,0]);return P.map(p=>p.map((k,i)=>(k+(c[i]-k)*n).toFixed(1)).join()).join(' ')};
const pz=[X(h[0],v[0]),X(h[0],v[1]),X(h[1],v[1]),X(h[1],v[0])];
const pun=(x,y,t,an='start',dx=9,dy=4)=>`<circle cx="${x}" cy="${y}" r="4.5" fill="#17483a"/><text x="${x+dx}" y="${y+dy}" text-anchor="${an}">${t}</text>`;
$('#mapa').innerHTML=`<rect x="492" y="84" width="400" height="262" fill="#eceae2"/>${ca.map(([a,b,c,d])=>`<path d="M${a} ${b}L${c} ${d}" stroke="#faf8f4" stroke-width="13"/>`).join('')}<polygon points="${in_(pz,.13)}" fill="#a9c79f"/><text x="626" y="196" text-anchor="middle">Plaza</text><text x="626" y="210" text-anchor="middle">9 de Julio</text>
<path d="M694 272L788 278L784 316L690 311Z" fill="#8f1420"/><text class="ho" x="700" y="300" style="fill:#fff">Hotel Salta</text>
${pun(600,264,'Cabildo','middle',0,18)}${pun(822,287,'San Francisco','end',66,20)}${pun(626,120,'Catedral','middle',0,-10)}${pun(546,172,'MAAM','end',-9,4)}
<text class="ca2" x="728" y="258" transform="rotate(3.7 728 258)">Caseros</text><text class="ca2" x="742" y="142" transform="rotate(4 742 142)">España</text><text class="ca2" transform="translate(679 338) rotate(-86)">Buenos Aires</text>`}
// ---- horarios, con la hora de Salta
const HO=[['Desayuno',[[6,10.5]]],['Pileta',[[9,20]]],['Gimnasio',[[7,21]]],['Spa',[[9,21]]],['Confitería',[[9,23.5]]],['Restaurante',[[11.5,15],[19,23.5]]]],tb=$('#tb'),hh=h=>Math.floor(h)+(h%1?':30':''),ART={Desayuno:'el desayuno',Pileta:'la pileta',Gimnasio:'el gimnasio',Spa:'el spa',Confitería:'la confitería',Restaurante:'el restaurante'};
function reloj(f=new Date()){const q=Object.fromEntries(new Intl.DateTimeFormat('en-GB',{timeZone:'America/Argentina/Salta',weekday:'short',hour:'2-digit',minute:'2-digit',hourCycle:'h23'}).formatToParts(f).map(x=>[x.type,x.value])),h=+q.hour+q.minute/60,fin=/Sat|Sun/.test(q.weekday),ab=[];
  tb.innerHTML=HO.map(([n,t])=>{const re=n==='Spa'&&fin,i=re?-1:t.findIndex(([a,b])=>h>=a&&h<b),pr=t.find(([a])=>a>h),on=i>=0;if(on)ab.push(ART[n]);const ho=t.map(([a,b])=>`${hh(a)} a ${hh(b)}`).join(' y ');
    return`<div class="fi${on?' ab':''}"><b>${n}</b><div class="ba" aria-hidden="true">${t.map(([a,b],k)=>`<i class="${k===i?'on':''}" style="left:${(a-6)/18*100}%;width:${(b-a)/18*100}%"></i>`).join('')}${h>=6?`<u style="left:${(h-6)/18*100}%"></u>`:''}</div><span>${re?'Hoy, con reserva':on?`Hasta las ${hh(t[i][1])}`:ho}</span></div>`}).join('');
  $('#rl').textContent=`Son las ${+q.hour}:${q.minute} en Salta`;$('#ah').textContent=ab.length?`Ahora ${ab.length===1?'está abierto':'están abiertos'} ${ab.length>1?ab.slice(0,-1).join(', ')+' y '+ab[ab.length-1]:ab[0]}`:'El desayuno empieza a las 6';if(ab.length===1&&/^la /.test(ab[0]))$('#ah').textContent=`Ahora está abierta ${ab[0]}`}
reloj();setInterval(reloj,30000);window.__reloj=reloj;
// ---- consulta
const de=$('#de'),sa=$('#sa'),pe=$('#pe'),ca=$('#ca'),la=$('#la'),le=$('#le'),msj=$('#msj'),wa=$('#wa'),iso=d=>new Date(d-d.getTimezoneOffset()*6e4).toISOString().slice(0,10),mas=(s,n)=>{const d=new Date(s+'T12:00');d.setDate(d.getDate()+n);return iso(d)};
const hoy=iso(new Date());de.min=hoy;{const v=new Date();v.setDate(v.getDate()+((5-v.getDay()+7)%7||7));de.value=iso(v);sa.value=mas(de.value,2);sa.min=mas(de.value,1)}
const fe=s=>new Date(s+'T12:00').toLocaleDateString('es-AR',{weekday:'long',day:'numeric',month:'long'}).replace(',',''),LA={plaza:'a la plaza',jardin:'al jardín'};
function texto(){const M='https://wa.me/5493874123536';if(!de.value||!sa.value){msj.textContent='Elegí las dos fechas y se arma solo.';wa.href=M;return}
  if(de.value<hoy)de.value=hoy;sa.min=mas(de.value,1);if(sa.value<=de.value)sa.value=mas(de.value,1);
  const n=Math.round((new Date(sa.value+'T12:00')-new Date(de.value+'T12:00'))/864e5),t=`Hola. ¿Tienen lugar del ${fe(de.value)} al ${fe(sa.value)}, ${n} ${n===1?'noche':'noches'}, para ${pe.value} ${pe.value==='1'?'persona':'personas'}, ${ca.value}${la.value?` y con ventana ${LA[la.value]}`:''}? ¿Cuánto sale?`;
  msj.textContent=t;wa.href=M+'?text='+encodeURIComponent(t)}
function lado(v){la.value=v;D.querySelectorAll('[name=lado]').forEach(i=>i.checked=i.value===v);le.innerHTML=v?`Listo, tu consulta pide una habitación con ventana ${LA[v]}. <a href="#consultar" class="bt">Elegir las fechas</a>`:'Tocá un lado y va en tu consulta.';texto()}
D.querySelectorAll('[name=lado]').forEach(i=>i.addEventListener('change',()=>lado(i.value)));la.addEventListener('change',()=>lado(la.value));
[de,sa,pe,ca].forEach(e=>e.addEventListener('change',texto));$('#rf').addEventListener('submit',e=>e.preventDefault());lado('');
// ---- recorrido
const visor=$('#visor'),carga=$('#carga'),pl=$('#plano'),po=$('#po');let api=null,pedido=0,entro=0,visto=0;
pl.innerHTML=`<g transform="scale(1 -1)"><path d="M-2.5 -2H2.3V2H-2.5Z" fill="#fff" stroke="#16261f" stroke-width=".13" stroke-linejoin="round"/><path d="M2.3 -.58V.78" stroke="#7fb0d6" stroke-width=".2"/><path d="M-2.5 .72V1.52M.6 2H1.32" stroke="#fff" stroke-width=".16"/><g fill="#f0e2cf" stroke="#7a5a44" stroke-width=".04"><rect x="-1.25" y="-1.88" width="1.6" height="2.02"/><rect x="-1.84" y="-1.87" width=".44" height=".41"/><rect x=".5" y="-1.87" width=".44" height=".41"/><rect x="-1.25" y="1.4" width="1.1" height=".47"/><rect x="1.36" y="1.08" width=".5" height=".5" transform="rotate(-38 1.61 1.33)"/></g><rect x="-1.25" y="-.98" width="1.6" height="1.12" fill="#a82a2a"/>
<g id="yo"><path d="M0 0L1.1 .7A1.3 1.3 0 0 0 1.1 -.7Z" fill="#17483a" opacity=".3"/><circle r=".15" fill="#17483a" stroke="#fff" stroke-width=".05"/></g></g>`;
const yo=$('#yo');
function cambio(e){yo.setAttribute('transform',`translate(${e.x.toFixed(2)} ${e.y.toFixed(2)}) rotate(${(e.ya*180/Math.PI).toFixed(1)})`);const t=e.abierto?'Cerrar los postigos':'Abrir los postigos';if(po.textContent!==t)po.textContent=t}
function carga3d(){if(pedido)return;pedido=1;const s=D.createElement('script');s.src='cuarto.js?2';s.onload=async()=>{try{api=await CUARTO.montar(visor,{quieto,cambio,chico:Math.min(innerWidth,innerHeight)<700});window.__api=api;carga.classList.add('ya');setTimeout(()=>carga.hidden=true,900);entra()}catch(x){falla()}};s.onerror=falla;D.body.append(s)}
function falla(){carga.querySelector('p').textContent='Este teléfono no puede abrir el recorrido en 3D. Así se ve la habitación.';pedido=2}
function entra(){if(api&&visto&&!entro){entro=1;api.entrar()}}
new IntersectionObserver((e,o)=>{if(e[0].isIntersecting){carga3d();o.disconnect()}},{rootMargin:'1200px 0px'}).observe(visor);
new IntersectionObserver((e,o)=>{if(e[0].isIntersecting){visto=1;entra();if(entro)o.disconnect()}},{threshold:.55}).observe(visor);
function marca(m){D.querySelectorAll('[data-modo]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.modo===m))}
visor.addEventListener('click',e=>{const b=e.target.closest('button');if(!b||!api)return;entro=1;if(b===po){marca('recorrer');api.postigos(!api.estado().abierto)}else if(b.dataset.modo){api.modo(b.dataset.modo);marca(b.dataset.modo)}else if(b.dataset.ir){marca('recorrer');api.ir(b.dataset.ir)}});
pl.addEventListener('click',e=>{if(!api)return;const r=pl.getBoundingClientRect();entro=1;marca('recorrer');api.a((e.clientX-r.left)/r.width*5.3-2.75,2.25-(e.clientY-r.top)/r.height*4.5)});
})();
