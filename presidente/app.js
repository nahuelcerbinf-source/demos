(()=>{
const $=s=>document.querySelector(s),D=document,H=D.documentElement;
const anim=/[?&]animada/.test(location.search);const quieto=!anim&&matchMedia('(prefers-reduced-motion: reduce)').matches;if(quieto)H.classList.add('q');
const cl=(v,a=0,b=1)=>Math.min(b,Math.max(a,v)),tr=(p,a,b)=>cl((p-a)/(b-a)),su=t=>t*t*(3-2*t),mz=(a,b,t)=>a+(b-a)*t;
// ---- llegada: del Colón a la torre, la torre se baja piso por piso y el toldo abre la puerta
const sec=$('#llegada'),esc=$('#esc'),col=$('#col'),tor=$('#tor'),ent=$('#ent'),bie=$('#bie'),lt=$('#let'),asc=$('#asc'),num=$('#num'),fic=$('#fic'),cab=$('#cab');
// píxeles de las fotos: eje y punta del techo del Colón, punta de la torre, P del toldo en las dos fotos
const C={x:978,y:190},T={w:1366,h:2166,y:355,px:410,py:1305,p:216},E={w:860,h:577,px:465,py:290,p:57};let W,A,g={};
function mide(){W=esc.clientWidth;A=esc.clientHeight;const ang=W/A<1.45,cel=W<700,ch=cab.offsetHeight;
  const pk=A*(cel?.4:.42),c=Math.max(W/(cel?900:1880),(A-pk)/880,ang&&!cel?W/1300:0),top=pk-C.y*c,base=top+(cel?232:268)*c;
  lt.style.fontSize='100px';const ra=lt.offsetWidth/100,bi=cel?26:Math.max(28,A*.05),f=Math.min((W-(cel?36:2*Math.max(40,W*.1)))/ra,(base-ch-bi*1.35)/.76);
  lt.style.fontSize=f+'px';lt.style.left=(W-lt.offsetWidth)/2+'px';lt.style.top=base-f*.845+'px';
  bie.style.fontSize=bi+'px';bie.style.left=(W-lt.offsetWidth)/2+f*.05+'px';bie.style.top=base-f*.76-bi*1.25+'px';
  const s=cel?Math.max(.62*W/390,A/1482):W/T.w;
  // entrada: a la derecha con la ficha al costado, o arriba con la ficha abajo
  let es,bx,by;if(ang){const hh=(A-ch)*(cel?.56:.6);es=Math.max(W/E.w,hh/E.h);fic.style.cssText=`top:${ch+hh}px;width:100%`;bx=cl(W/2-(cel?490:480)*es,W-E.w*es,0);by=ch+(hh-E.h*es)*.45;g.fx=0;g.fy=A-ch-hh}
  else{es=(A-ch)/E.h;const x0=Math.max(W*.4,W-E.w*es);fic.style.cssText=`top:${ch}px;width:${x0+4}px`;bx=cl((W+x0)/2-480*es,W-E.w*es,x0);by=ch;g.fx=-x0-2;g.fy=0}
  Object.assign(g,{cel,c,top,s,es,bx,by,Y1:ch+(cel?40:22)-T.y*s,X1:cel?W/2-810*s:0,X2:cel?cl(W*.5-T.px*s,W-T.w*s,0):0,Y2:A*(cel?.66:.5)-T.py*s});
  col.style.width=1920*c+'px';col.style.height=1078*c+'px';tor.style.width=T.w*s+'px';tor.style.height=T.h*s+'px';ent.style.width=E.w*es+'px';ent.style.height=E.h*es+'px';pinta()}
function pinta(){
  const r=sec.getBoundingClientRect(),p=cl(-r.top/(r.height-A));if(r.bottom<0){cab.classList.add('f');return}
  const e1=su(tr(p,.03,.3)),e2=su(tr(p,.32,.66)),e3=su(tr(p,.68,.87)),e4=su(tr(p,.84,.95));
  // Colón: queda fijo y se apaga mientras la torre sube por delante
  col.style.transform=`translate3d(${(W/2-C.x*g.c).toFixed(2)}px,${(g.top+e1*A*.12).toFixed(2)}px,0)`;col.style.opacity=(1-.85*tr(e1,.35,.95)).toFixed(3);lt.style.opacity=(1-tr(e1,.22,.6)).toFixed(3);bie.style.opacity=1-tr(p,.03,.12);lt.style.transform=`translateY(${(e1*A*.12).toFixed(1)}px)`;
  col.style.visibility=lt.style.visibility=e2>.5?'hidden':'visible';
  const x=mz(g.X1,g.X2,e2),y=mz(mz(A+10-T.y*g.s*.6,g.Y1,e1),g.Y2,e2);
  tor.style.transform=`translate3d(${x.toFixed(2)}px,${y.toFixed(2)}px,0)`;tor.style.visibility=e3>.3?'hidden':'visible';
  // la P del toldo es la misma en las dos fotos: de ahí se retrocede a la vereda, sin que se vean los bordes
  const z=Math.exp(mz(Math.log(Math.min(3.8,T.p*g.s/(E.p*g.es))),0,e3)),w=E.w*g.es*z,h=E.h*g.es*z;
  let ex=mz(x+T.px*g.s,g.bx+E.px*g.es,e3)-E.px*g.es*z,ey=mz(y+T.py*g.s,g.by+E.py*g.es,e3)-E.py*g.es*z;
  ex=Math.max(ex,W-w);if(g.fy)ex=Math.min(ex,0);ey=Math.min(ey,mz(0,g.by,e3));
  const o=tr(e3,.01,.2);ent.style.visibility=o>0?'visible':'hidden';ent.style.opacity=o;ent.style.transform=`translate3d(${ex.toFixed(2)}px,${ey.toFixed(2)}px,0) scale(${z.toFixed(4)})`;
  const n=Math.round(mz(18,2,e2));num.textContent=n<3?'PB':n;asc.style.opacity=Math.min(tr(p,.24,.3),1-tr(p,.68,.72));
  cab.classList.toggle('f',e2>.04);
  // la ficha entra pegada al borde de la foto
  const q=g.fy?Math.max((A-ey-h)/g.fy,e4):Math.max(ex/-g.fx,e4),v=o<1?0:cl(q);
  fic.style.visibility=v>0?'visible':'hidden';fic.style.transform=`translate3d(${(g.fx*(1-v)).toFixed(1)}px,${(g.fy*(1-v)).toFixed(1)}px,0)`}
let pd0=0;addEventListener('scroll',()=>{if(!pd0){pd0=1;requestAnimationFrame(()=>{pd0=0;pinta()})}},{passive:true});addEventListener('resize',mide);mide();D.fonts&&D.fonts.load('100px Chonburi').then(mide,mide);
// ---- pisos (Standard del 3 al 12, Superior del 13 al 18; precios de la reserva del hotel, 1/1/2027)
const HAB={st:{n:'Standard',d:99},su:{n:'Superior',d:110},sui:{n:'Suite Superior',d:130},d3:{n:'Departamento para tres',d:168},d4:{n:'Departamento para cuatro',d:168}},us=n=>'USD '+n.toLocaleString('es-AR');
const edi=$('#edi'),pf=$('#pf'),pd=$('#pd'),qu=$('#qu');let ant=0;
edi.innerHTML=[...Array(16)].map((_,i)=>18-i).map(n=>`<label><input type="radio" name="piso" value="${n}" aria-label="Piso ${n}, ${n>12?'Superior':'Standard'}"${n===15?' checked':''}><i></i><span>${n}</span><i></i></label>`).join('');
function piso(n){const k=n>12?'su':'st',ka=ant>12?'su':'st',h=HAB[k];if(!ant||k!==ka)pf.innerHTML=k==='su'?`<img class="${ant?'en':''}" src="img/superior.webp" alt="Habitación Superior con ventana ancha: se ve el Obelisco y el centro">`:`<img class="en ba" src="img/standard.webp" alt="Habitación Standard con cama grande, cabecera de madera y flores en la ventana">`;ant=n;
 pd.innerHTML=`<div><h3>Piso ${n}, habitación ${h.n}</h3><p>${k==='su'?'Por USD 11 más dormís del piso 13 para arriba. En esta foto del hotel se ve el Obelisco por la ventana.':'Cama grande o dos camas, entre el piso 3 y el 12. Del 13 para arriba son USD 11 más.'}</p></div><div class="pz"><p><b>${us(h.d)}</b><span>por noche, para dos</span></p><a class="bt" href="#reservar" data-q="${k}">Reservar esta</a></div>`}
edi.addEventListener('change',e=>piso(+e.target.value));piso(15);
D.addEventListener('click',e=>{const a=e.target.closest('a[data-q]');if(a){qu.value=a.dataset.q;cuenta()}});
for(const k in HAB)qu.add(new Option(HAB[k].n,k));
// ---- salones (datos del hotel)
const SA=[['Canciller',298,250],['Edecán',185,110],['Gobernador',147,90],['Embajador',64,40],['Verde',29,20],['Gris',29,20]],gen=$('#gen'),sls=$('#sls');
sls.innerHTML=SA.map(s=>`<li><b>${s[0]}</b><i style="--w:${Math.max(4,s[1]/2.98)}%"></i><span>${s[1]} m², hasta ${s[2]}</span></li>`).join('');
function gente(){const n=+gen.value;$('#go').textContent=n;const l=SA.filter(s=>s[2]>=n),m=l[l.length-1],ms=l.filter(s=>s[2]===m[2]);[...sls.children].forEach((e,i)=>{e.className=SA[i][2]<n?'no':SA[i][2]===m[2]?'si':''});$('#sr').textContent=ms.length>1?`Para ${n} alcanza con el salón ${ms.map(s=>s[0]).join(' o el ')}.`:`Para ${n}, el que mejor queda es el salón ${m[0]}.`}
gen.addEventListener('input',gente);gente();
// ---- reserva
const de=$('#de'),ha=$('#ha'),cta=$('#cta'),iso=d=>new Date(d-d.getTimezoneOffset()*6e4).toISOString().slice(0,10),mas=(s,n)=>{const d=new Date(s+'T12:00');d.setDate(d.getDate()+n);return iso(d)};
const hoy=iso(new Date());de.min=hoy;let v=new Date();v.setDate(v.getDate()+((5-v.getDay()+7)%7||7));de.value=iso(v);ha.value=mas(de.value,2);ha.min=mas(de.value,1);
const fe=s=>new Date(s+'T12:00').toLocaleDateString('es-AR',{weekday:'long',day:'numeric',month:'long'});
function cuenta(e){if(!de.value||!ha.value){cta.textContent='Elegí las dos fechas para ver la cuenta.';return}
 if(de.value<hoy)de.value=hoy;ha.min=mas(de.value,1);if(ha.value<=de.value)ha.value=mas(de.value,1);
 const n=Math.round((new Date(ha.value+'T12:00')-new Date(de.value+'T12:00'))/864e5);const h=HAB[qu.value];
 const t=n*h.d;cta.innerHTML=`<b>${us(t)}</b>${n} ${n===1?'noche':'noches'} en ${h.n}, del ${fe(de.value)} al ${fe(ha.value)}. Si vivís en Argentina se suma el IVA y queda en unos ${us(Math.round(t*1.21))}. Con los precios del 1 de enero, el final lo da la reserva oficial.`}
[de,ha,qu].forEach(e=>e.addEventListener('change',cuenta));$('#rf').addEventListener('submit',e=>e.preventDefault());cuenta();
// ---- recorrido
const visor=$('#visor'),carga=$('#carga'),pl=$('#plano');let api=null,pedido=0,entro=0,visto=0;
pl.innerHTML=`<g transform="scale(1 -1)"><rect width="6.3" height="7.2" fill="#fff"/><path d="M0 1.65H1.65V3.55H0ZM0 3.65H1.65V5.55H0Z" fill="#f2e9dc"/><g fill="#ecdedb" stroke="#8a7073" stroke-width=".035"><rect x="3.1" y="1.46" width="0.95" height="2.04"/><rect x="4.8" y="1.46" width="0.95" height="2.04"/><rect x="3.6" y="3.7" width="1.65" height="2.04"/><rect x="4.15" y="3.09" width="0.54" height="0.40"/><rect x="2.99" y="3.71" width="0.50" height="0.40"/><rect x="5.35" y="3.71" width="0.50" height="0.40"/><rect x="2.15" y="0.02" width="1.10" height="0.50"/><rect x="2.15" y="6.68" width="1.30" height="0.50"/><rect x="5.94" y="0.02" width="0.36" height="3.51"/><rect x="5.94" y="3.67" width="0.36" height="3.51"/><rect x="0.9" y="5.68" width="0.85" height="1.50"/><rect x="0.02" y="1.67" width="0.76" height="1.86"/><rect x="0.02" y="3.67" width="0.76" height="1.86"/><rect x="0.95" y="3.03" width="0.69" height="0.50"/><rect x="0.95" y="3.67" width="0.69" height="0.50"/><rect x="0.98" y="1.67" width="0.36" height="0.63"/><rect x="0.98" y="4.9" width="0.36" height="0.63"/><rect x="2.72" y="0.5" width="0.46" height="0.44"/><rect x="2.87" y="6.26" width="0.46" height="0.44"/></g><g fill="#fff" stroke="#8a7073" stroke-width=".035"><rect x="3.25" y="2.9" width="0.65" height="0.45"/><rect x="4.95" y="2.9" width="0.65" height="0.45"/><rect x="3.7" y="3.8" width="0.67" height="0.40"/><rect x="4.48" y="3.8" width="0.67" height="0.40"/></g><path d="M-0.12 -0.12H0V0.3H-0.12Z M-0.12 1.2H0V7.32H-0.12Z M-0.12 -0.12H6.42V0H-0.12Z M-0.12 7.2H6.42V7.32H-0.12Z M6.3 -0.12H6.42V7.32H6.3Z M0 3.55H1.95V3.65H0Z M2.8 3.55H6.3V3.65H2.8Z M0 1.55H1.75V1.65H0Z M0 5.55H1.75V5.65H0Z M1.65 1.55H1.75V2.15H1.65Z M1.65 2.9H1.75V4.3H1.65Z M1.65 5.05H1.75V5.65H1.65Z" fill="#1d1416"/><path d="M6.36 .25V3.3M6.36 3.9V6.95" stroke="#8fb4d6" stroke-width=".13"/>
<g id="yo"><path d="M0 0L1.3 .8A1.5 1.5 0 0 0 1.3 -.8Z" fill="#73132a" opacity=".35"/><circle r=".2" fill="#73132a" stroke="#fff" stroke-width=".06"/></g></g>`;
const yo=$('#yo');
function cambio(e){yo.setAttribute('transform',`translate(${e.x.toFixed(2)} ${e.y.toFixed(2)}) rotate(${(e.ya*180/Math.PI).toFixed(1)})`)}
function carga3d(){if(pedido)return;pedido=1;const s=D.createElement('script');s.src='cuarto.js?2';s.onload=async()=>{try{api=await CUARTO.montar(visor,{quieto,cambio,chico:Math.min(innerWidth,innerHeight)<700});window.__api=api;carga.classList.add('ya');setTimeout(()=>carga.hidden=true,900);entra()}catch(x){falla()}};s.onerror=falla;D.body.append(s)}
function falla(){carga.querySelector('p').textContent='Este teléfono no puede abrir el recorrido en 3D. Así se ve la habitación.';pedido=2}
function entra(){if(api&&visto&&!entro){entro=1;api.entrar()}}
new IntersectionObserver((e,o)=>{if(e[0].isIntersecting){carga3d();o.disconnect()}},{rootMargin:'1200px 0px'}).observe(visor);
new IntersectionObserver((e,o)=>{if(e[0].isIntersecting){visto=1;entra();if(entro)o.disconnect()}},{threshold:.55}).observe(visor);
function marca(m){D.querySelectorAll('[data-modo]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.modo===m))}
visor.addEventListener('click',e=>{const b=e.target.closest('button');if(!b||!api)return;entro=1;if(b.dataset.modo){api.modo(b.dataset.modo);marca(b.dataset.modo)}else if(b.dataset.ir){marca('recorrer');api.ir(b.dataset.ir)}});
pl.addEventListener('click',e=>{if(!api)return;const r=pl.getBoundingClientRect();entro=1;marca('recorrer');api.a((e.clientX-r.left)/r.width*6.8-.25,7.45-(e.clientY-r.top)/r.height*7.7)});
})();
