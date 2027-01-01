(()=>{
const $=s=>document.querySelector(s),D=document,H=D.documentElement;
const anim=/[?&]animada/.test(location.search);const quieto=!anim&&matchMedia('(prefers-reduced-motion: reduce)').matches;if(quieto)H.classList.add('q');
const cl=(v,a=0,b=1)=>Math.min(b,Math.max(a,v)),tr=(p,a,b)=>cl((p-a)/(b-a)),su=t=>t*t*(3-2*t),mz=(a,b,t)=>a+(b-a)*t;
// ---- llegada: anochece en la estación, se apaga todo y el hotel se prende balcón por balcón
const sec=$('#llegada'),esc=$('#esc'),cie=$('#cie'),som=$('#som'),tit=$('#tit'),bie=$('#bie'),la=$('#la'),pt=$('#pl'),est=$('#est'),es2=$('#es2'),neg=$('#neg'),cam=$('#cam'),e1=$('#e1'),e2=$('#e2'),hot=$('#hot'),h2=$('#h2'),h3=$('#h3'),fic=$('#fic'),cab=$('#cab');
// foto de la estación en unidades de 1366 x 820: cúpula centrada en 650, de 512 a 792, punta en 62
const F={w:1366,h:820,cx:650,a:512,b:792,top:60};let W,A,g={};
const pone=(e,x,y,f)=>{e.style.left=x+'px';e.style.top=y+'px';if(f)e.style.fontSize=f+'px'};
function mide(){W=esc.clientWidth;A=esc.clientHeight;const cel=W<760||W/A<.95,ch=cab.offsetHeight;let s,cx,y0;
  la.style.fontSize=pt.style.fontSize='100px';const wl=la.offsetWidth/100,wp=pt.offsetWidth/100;
  if(cel){s=Math.max(W*.74/(F.b-F.a),A*.53/(F.h*.86-F.top));s=Math.min(s,W*.98/(F.b-F.a));cx=W/2;const f=Math.min((W-40)/(wl+wp+.2),A*.17),ta=ch+Math.max(16,A*.03),bi=Math.max(23,f*.25);
    pone(bie,(W-f*(wl+wp+.2))/2+2,ta,bi);const x0=(W-f*(wl+wp+.2))/2,ty=ta+bi*1.35;pone(la,x0,ty,f);pone(pt,x0+f*(wl+.2),ty,f);y0=ty+f*.95-F.top*s;y0=Math.max(y0,A-F.h*.9*s)}
  else{s=Math.max(W/F.w*1.1,A/640);const du=(F.b-F.a)*s,gp=Math.max(26,W*.028),f=Math.min((W-2*Math.max(40,W*.05)-du-2*gp)/(wl+wp),A*.46);
    // el conjunto "La" + cúpula + "Plata" va centrado
    const tot=f*(wl+wp)+du+2*gp,x0=(W-tot)/2;let c=x0+f*wl+gp+du/2;const mn=W-(F.w-F.cx)*s,mx=F.cx*s;c=cl(c,mn,mx);cx=c;y0=ch+Math.max(8,A*.03)-F.top*s;
    const ty=y0+215*s-f*.5,bi=Math.max(24,f*.17);pone(la,c-du/2-gp-f*wl,ty,f);pone(pt,c+du/2+gp,ty,f);pone(bie,c-du/2-gp-f*wl+3,ty-bi*1.25,bi)}
  const x=cx-F.cx*s;est.style.width=F.w*s+'px';cie.style.height=Math.max(A*1.02,y0+700*s)+'px';
  // hotel: la foto entera a lo alto, fachada de 190 a 720 sobre 1024
  let hh,hw,hx,hy;if(cel){hw=W*1.02/(530/1024);hh=hw*1048/1536;const lim=(A-ch)*.66;if(hh>lim){hh=lim;hw=hh*1536/1048}hx=W/2-hw*.445;hy=ch+Math.max(0,(A-ch)*.66-hh)*.5-hh*.03}
  else{hh=(A-ch)*1.04;hw=hh*1536/1048;hx=Math.min(W-hw*.96,Math.max(W*.36-hw*.14,(W-hw)*.72));hy=A-hh+hh*.02}
  Object.assign(hot.style,{width:hw+'px',left:hx+'px',top:hy+'px'});
  Object.assign(g,{cel,s,x,y0});pinta()}
function pinta(){
  const r=sec.getBoundingClientRect(),p=cl(-r.top/(r.height-A));cab.classList.toggle('f',p>=1||r.bottom<A+2);if(r.bottom<0)return;
  const n=su(tr(p,.03,.24)),z=su(tr(p,.04,.44)),k=1+z*.1;
  est.style.transform=`translate3d(${(g.x-(k-1)*F.cx*g.s).toFixed(1)}px,${(g.y0-(k-1)*300*g.s-z*A*.03).toFixed(1)}px,0) scale(${k.toFixed(4)})`;
  es2.style.opacity=n;som.style.opacity=n*.82;tit.style.opacity=1-tr(p,.21,.3);tit.style.transform=`translate3d(0,${(-z*A*.012).toFixed(1)}px,0)`;
  neg.style.opacity=su(tr(p,.34,.45));e1.style.visibility=p>.455?'hidden':'visible';
  cam.style.opacity=Math.min(tr(p,.42,.47),1-tr(p,.53,.57));
  e2.style.opacity=su(tr(p,.55,.63));e2.style.visibility=p<.55?'hidden':'visible';
  // las ventanas se prenden de arriba hacia abajo y al final los reflectores
  const v=tr(p,.62,.78)*100;h2.style.opacity=v>0?1:0;h2.style.clipPath=`inset(0 0 ${(100-v).toFixed(1)}% 0)`;const m=`linear-gradient(#000 ${(v*1.2-20).toFixed(1)}%,transparent ${(v*1.2).toFixed(1)}%)`;h2.style.webkitMaskImage=h2.style.maskImage=v>=100?'none':m;
  h3.style.opacity=su(tr(p,.79,.9));const c=su(tr(p,.84,.93));fic.style.opacity=c;fic.style.visibility=c<.02?'hidden':'visible';fic.style.transform=quieto?'':`translate3d(0,${((1-c)*26).toFixed(1)}px,0)`}
let pd=0;addEventListener('scroll',()=>{if(!pd){pd=1;requestAnimationFrame(()=>{pd=0;pinta()})}},{passive:true});addEventListener('resize',mide);mide();D.fonts&&D.fonts.load('100px Oran').then(mide,mide);
// ---- balcones
const VE={"twin":[[[480,135.5],[501,132.5],[501,188.5],[480,191.5]],[[526,128.5],[558,129.5],[558,184.5],[526,183.5]],[[578,137.5],[593,142.5],[593,195.5],[578,190.5]]],"suite":[[[480,251.0],[501,249.0],[501,300.0],[480,302.0]],[[527,245.5],[555,246.5],[555,299.5],[527,298.5]],[[580,253.0],[596,257.0],[596,306.0],[580,302.0]]],"matri":[[[405,168.0],[427,164.0],[427,201.0],[405,205.0]]],"queen":[[[407,273.5],[427,270.5],[427,313.5],[407,316.5]]],"single":[[[308,180.0],[328,176.0],[328,219.0],[308,223.0]]],"cuad":[[[307,284.5],[327,281.5],[327,331.5],[307,334.5]]],"triple":[[[301,381.0],[327,381.0],[327,443.0],[301,443.0]]],"junior":[[[478,60.0],[532,48.0],[532,60.0],[478,72.0]]]};
const HAB={suite:['Suite','Para quedarse un rato largo',['Dormitorio redondo y living aparte','Tres balcones a la esquina','Baño con hidromasaje'],'Dormitorio redondo de la suite, con tres balcones y cortinas bordó'],
twin:['Doble Twin','Dos camas en la esquina',['Dos camas separadas','Ventanas en la curva del edificio'],'Habitación redonda con dos camas, tres ventanas y cenefas amarillas'],
matri:['Doble Matrimonial','Para venir de a dos',['Cama matrimonial','Ventana alta y escritorio'],'Habitación con cama matrimonial, ventana alta y piso de madera'],
single:['Single Standard','Para el que viene solo',['Cama individual','Ventana alta, escritorio y silla'],'Habitación individual con puerta balcón y muebles de madera'],
queen:['Single Queen','Venís solo, con cama grande',['Cama queen para una persona','Escritorio con espejo'],'Habitación con cama queen, almohadones rojos y escritorio'],
cuad:['Cuádruple','Para la familia',['Cama matrimonial y dos individuales','Dos ambientes y baño con hidromasaje'],'Habitación con dos camas, techo alto y ventana con cortinas'],
triple:['Triple','Para venir de a tres',['Cama matrimonial y una individual','Ventana en arco'],'Habitación triple, con ventana en arco y camas separadas'],
junior:['Suite Junior','Arriba de todo',['Cama matrimonial','Ventanas en semicírculo','Baño con hidromasaje'],'Habitación amplia con ventanas en semicírculo y piso de madera']};
const fa=$('#fa'),hf=$('#hf'),hd=$('#hd'),qu=$('#qu'),pts=q=>q.map(p=>p.join()).join(' '),ca=q=>{const x=q.map(p=>p[0]),y=q.map(p=>p[1]);return[Math.min(...x),Math.min(...y),Math.max(...x),Math.max(...y)]};
fa.innerHTML=`<svg viewBox="190 20 530 620" role="group" aria-label="Fachada del hotel de noche. Tocá un balcón para ver la habitación."><defs><filter id="bl" x="-60%" y="-60%" width="220%" height="220%"><feGaussianBlur stdDeviation="5"/></filter><linearGradient id="bg" x1="0" x2="0" y1="0" y2="1"><stop offset=".8" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#000"/></linearGradient><linearGradient id="bh"><stop offset="0" stop-color="#000"/><stop offset=".09" stop-color="#000" stop-opacity="0"/><stop offset=".87" stop-color="#000" stop-opacity="0"/><stop offset=".99" stop-color="#000"/></linearGradient>${Object.keys(VE).map(k=>`<mask id="m_${k}" maskUnits="userSpaceOnUse" x="190" y="20" width="530" height="620"><g fill="#fff">${VE[k].map(q=>{const c=ca(q);return`<polygon points="${pts(q)}"/><rect x="${c[0]-9}" y="${c[1]-6}" width="${c[2]-c[0]+18}" height="${c[3]-c[1]+26}" filter="url(#bl)"/>`}).join('')}</g></mask>`).join('')}</defs><image href="img/f_ap.webp" x="190" y="20" width="530" height="620"/>${Object.keys(VE).map(k=>`<image class="lz" data-l="${k}" href="img/f_ca.webp" x="190" y="20" width="530" height="620" mask="url(#m_${k})"/>`).join('')}<rect x="190" y="20" width="530" height="621" fill="url(#bg)"/><rect x="189" y="20" width="532" height="621" fill="url(#bh)"/>${Object.keys(HAB).map(k=>{const b=VE[k].map(ca),x0=Math.min(...b.map(c=>c[0])),x1=Math.max(...b.map(c=>c[2])),y0=Math.min(...b.map(c=>c[1])),y1=Math.max(...b.map(c=>c[3])),e=Math.max(8,(52-(x1-x0))/2),f=Math.max(8,(60-(y1-y0))/2);return`<g data-h="${k}">${VE[k].map(q=>`<polygon class="z" points="${pts(q)}"/>`).join('')}<rect class="t" x="${x0-e}" y="${y0-f}" width="${x1-x0+2*e}" height="${y1-y0+2*f+8}"><title>${HAB[k][0]}</title></rect></g>`}).join('')}</svg>`;
$('#li').innerHTML=Object.keys(HAB).map((k,i)=>`<label><input type="radio" name="hab" value="${k}"${i?'':' checked'}>${HAB[k][0]}</label>`).join('');
function elige(k,pri){const h=HAB[k];fa.querySelectorAll('.lz').forEach(e=>e.classList.toggle('si',e.dataset.l===k));fa.querySelectorAll('[data-h]').forEach(e=>e.classList.toggle('si',e.dataset.h===k));
  const r=D.querySelector(`#li input[value=${k}]`);r.checked=true;if(!pri){const l=r.parentNode,c=$('#li');if(c.scrollWidth>c.clientWidth)c.scrollTo({left:l.offsetLeft-c.clientWidth/2+l.offsetWidth/2,behavior:quieto?'auto':'smooth'})}
  const im=new Image;im.alt=h[3];im.src=`img/${k}.webp`;if(pri)im.loading='lazy';else im.className='en';hf.append(im);while(hf.children.length>2)hf.firstChild.remove();
  hd.innerHTML=`<h3>${h[1]}</h3><p>${h[0]}</p><ul>${h[2].map(t=>`<li>${t}</li>`).join('')}<li>Aire, wifi, tele y ventana doble, como todas</li></ul><a class="bt cl" href="#consultar" data-q="${k}">Consultar por esta</a>`}
fa.addEventListener('click',e=>{const a=e.target.closest('[data-h]');if(a)elige(a.dataset.h)});$('#li').addEventListener('change',e=>elige(e.target.value));elige('suite',1);
for(const k in HAB)qu.add(new Option(HAB[k][0],k));
// ---- qué hay cerca (distancias publicadas por el hotel)
const MO={'Por salud':[[['IOP',50],['Instituto Médico Platense',650],['Hospital Sudamericano',650],['Ipensa',1600]],'Si acompañás a alguien internado o venís por un estudio, podés quedarte varios días o usar la habitación solo de día para descansar.','Hola, vengo a La Plata por un tema de salud.'],
'A hacer trámites':[[['Registro de la Propiedad',350],['Senado de la Provincia',1000],['IOMA',1100]],'Desayunás desde las 7 y a primera hora estás haciendo la fila. Si terminás temprano, la estación queda a tres cuadras.','Hola, vengo a La Plata a hacer trámites.'],
'De paso':[[['Estación de trenes',300],['Terminal de ómnibus',650]],'Bajás del tren o del micro y llegás caminando con la valija. También hay habitación por unas horas, de día.','Hola, estoy de paso por La Plata.'],
'A salir':[[['Bares y restaurantes de diagonal 74',600],['Estación de trenes',300]],'Salís a comer a pie y a la vuelta tenés el bar del hotel en planta baja.','Hola, vamos a pasar unos días en La Plata.']};
const mo=$('#mo'),c2=$('#ca2'),t2=$('#ct2');let motivo='';
mo.innerHTML=Object.keys(MO).map((k,i)=>`<button type="button" aria-pressed="${!i}">${k}</button>`).join('');
function cerca(k){const m=MO[k];mo.querySelectorAll('button').forEach(b=>b.setAttribute('aria-pressed',b.textContent===k));c2.innerHTML=m[0].map(q=>`<li><b>${Math.max(1,Math.round(q[1]/80))} <small>min</small></b><span>${q[0]}</span><em>${q[1]>=1000?(q[1]/1000).toLocaleString('es-AR')+' km':q[1]+' m'}</em></li>`).join('');t2.innerHTML=`<p>${m[1]}</p><a class="bt" href="#consultar" data-m="${k}">Consultar</a>`}
mo.addEventListener('click',e=>{const b=e.target.closest('button');if(b)cerca(b.textContent)});cerca('Por salud');
// ---- consulta por WhatsApp
const de=$('#de'),sa=$('#sa'),pe=$('#pe'),msj=$('#msj'),wa=$('#wa'),iso=d=>new Date(d-d.getTimezoneOffset()*6e4).toISOString().slice(0,10),mas=(s,n)=>{const d=new Date(s+'T12:00');d.setDate(d.getDate()+n);return iso(d)};
const hoy=iso(new Date());de.min=hoy;{const v=new Date();v.setDate(v.getDate()+((5-v.getDay()+7)%7||7));de.value=iso(v);sa.value=mas(de.value,2);sa.min=mas(de.value,1)}
const fe=s=>new Date(s+'T12:00').toLocaleDateString('es-AR',{weekday:'long',day:'numeric',month:'long'}).replace(',','');
function texto(){if(!de.value||!sa.value){msj.textContent='Elegí las dos fechas y se arma solo.';wa.href='https://wa.me/5492215616425';return}
  if(de.value<hoy)de.value=hoy;sa.min=mas(de.value,1);if(sa.value<=de.value)sa.value=mas(de.value,1);
  const n=Math.round((new Date(sa.value+'T12:00')-new Date(de.value+'T12:00'))/864e5),t=`${motivo||'Hola.'} ¿Tienen lugar del ${fe(de.value)} al ${fe(sa.value)}, ${n} ${n===1?'noche':'noches'}, en ${HAB[qu.value][0]} para ${pe.value} ${pe.value==='1'?'persona':'personas'}? ¿Cuánto sale?`;
  msj.textContent=t;wa.href='https://wa.me/5492215616425?text='+encodeURIComponent(t)}
[de,sa,qu,pe].forEach(e=>e.addEventListener('change',texto));$('#rf').addEventListener('submit',e=>e.preventDefault());
D.addEventListener('click',e=>{const a=e.target.closest('a[data-q],a[data-m]');if(!a)return;if(a.dataset.q){qu.value=a.dataset.q;const c={single:'1',queen:'1',triple:'3',cuad:'4'}[a.dataset.q];pe.value=c||'2'}if(a.dataset.m)motivo=MO[a.dataset.m][2];texto()});texto();
// ---- recorrido
const visor=$('#visor'),carga=$('#carga'),pl=$('#plano');let api=null,pedido=0,entro=0,visto=0;
pl.innerHTML=`<g transform="scale(1 -1)"><g fill="#fff"><circle r="2.75"/><path d="M-7.3 -2.3H-4V1.75H-7.3ZM-4.1 -.62H-2.5V.62H-4.1Z"/></g><g fill="#e9dfd2" stroke="#8d7c70" stroke-width=".04"><rect x="-.94" y="-2.24" width="1.88" height="2"/><rect x="-1.5" y="-2.05" width=".44" height=".36"/><rect x="1.06" y="-2.05" width=".44" height=".36"/><rect x="-.5" y="-.27" width="1" height=".54" transform="translate(-1.86 1.4) rotate(53)"/><rect x="-.5" y="-.27" width="1" height=".54" transform="translate(.72 2.22) rotate(-18)"/><rect x="-.55" y="-.2" width="1.1" height=".4" transform="translate(-.76 2.33) rotate(18)"/><circle cx="2.1" cy=".89" r=".3"/><rect x="-6.85" y="-1.85" width="2.3" height="2.4" fill="#ead6d4"/><rect x="-7.14" y="-.77" width=".72" height="1.24"/><rect x="-.42" y="-.36" width=".84" height=".72" transform="translate(-6.72 -1.66) rotate(128)"/><rect x="-6.05" y="-1" width=".85" height=".48"/><rect x="-4.5" y="-2.2" width=".49" height="1.58"/></g><g fill="#fff" stroke="#8d7c70" stroke-width=".04"><rect x="-.75" y="-2.1" width=".66" height=".42"/><rect x=".09" y="-2.1" width=".66" height=".42"/></g><g fill="none" stroke="#211a1a" stroke-width=".15"><path d="M-2.72 .7A2.82 2.82 0 1 0 -2.72 -.7"/><path d="M-3.95 .68V1.83H-7.38V-2.38H-3.95V-.68M-3.95 .68H-2.7M-3.95 -.68H-2.7"/></g><g stroke="#8fb6d8" stroke-width=".17"><path d="M-6.27 -2.38H-5.23"/>${[-34,4,42].map(a=>{const r=x=>(a+x)*Math.PI/180,q=x=>`${(2.82*Math.cos(r(x))).toFixed(2)} ${(2.82*Math.sin(r(x))).toFixed(2)}`;return`<path d="M${q(-10)}L${q(10)}"/>`}).join('')}</g><path d="M-5.39 1.83H-4.51" stroke="#fff" stroke-width=".17"/>
<g id="yo"><path d="M0 0L1.5 .95A1.8 1.8 0 0 0 1.5 -.95Z" fill="#7a1522" opacity=".35"/><circle r=".24" fill="#7a1522" stroke="#fff" stroke-width=".07"/></g></g>`;
const yo=$('#yo');
function cambio(e){yo.setAttribute('transform',`translate(${e.x.toFixed(2)} ${e.y.toFixed(2)}) rotate(${(e.ya*180/Math.PI).toFixed(1)})`)}
function carga3d(){if(pedido)return;pedido=1;const s=D.createElement('script');s.src='cuarto.js';s.onload=async()=>{try{api=await CUARTO.montar(visor,{quieto,cambio,chico:Math.min(innerWidth,innerHeight)<700});window.__api=api;carga.classList.add('ya');setTimeout(()=>carga.hidden=true,900);entra()}catch(x){falla()}};s.onerror=falla;D.body.append(s)}
function falla(){carga.querySelector('p').textContent='Este teléfono no puede abrir el recorrido en 3D. Así se ve la habitación.';pedido=2}
function entra(){if(api&&visto&&!entro){entro=1;api.entrar()}}
new IntersectionObserver((e,o)=>{if(e[0].isIntersecting){carga3d();o.disconnect()}},{rootMargin:'1200px 0px'}).observe(visor);
new IntersectionObserver((e,o)=>{if(e[0].isIntersecting){visto=1;entra();if(entro)o.disconnect()}},{threshold:.55}).observe(visor);
function marca(m){D.querySelectorAll('[data-modo]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.modo===m))}
visor.addEventListener('click',e=>{const b=e.target.closest('button');if(!b||!api)return;entro=1;if(b.dataset.modo){api.modo(b.dataset.modo);marca(b.dataset.modo)}else if(b.dataset.ir){marca('recorrer');api.ir(b.dataset.ir)}});
pl.addEventListener('click',e=>{if(!api)return;const r=pl.getBoundingClientRect();entro=1;marca('recorrer');api.a((e.clientX-r.left)/r.width*10.85-7.75,3.1-(e.clientY-r.top)/r.height*6.2)});
})();
