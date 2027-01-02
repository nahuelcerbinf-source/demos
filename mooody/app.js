const $=(s,e=document)=>e.querySelector(s),$$=(s,e=document)=>[...e.querySelectorAll(s)];
const ANIM=/[?&]animada/.test(location.search)||!matchMedia('(prefers-reduced-motion:reduce)').matches;if(ANIM)document.documentElement.classList.add('anim');
const pe=n=>'$'+Math.round(n).toLocaleString('es-AR'),rgb=c=>`rgb(${c})`,lum=c=>.3*c[0]+.6*c[1]+.1*c[2];
const CART='<svg viewBox="0 0 24 24"><path d="M3 4h2.4l2.2 11h10.2l2-7.6H6.2"/><circle cx="9.5" cy="19" r="1.4"/><circle cx="16" cy="19" r="1.4"/></svg>';
/* ---------- estado ---------- */
const S={k:'mooody21',el:{},cm:3,mix:0,sel:0,pul:0,sz:[210,140],roll:0,paso:0,otra:''},B=[];
let ant=null,C={},sucio=1,listo=0;const pin=$('.pin'),esc=$('.esc'),cv=$('#al'),liv=$('.liv');
const colDe=(k,i)=>{const e=S.el[k]?.[i];return e!=null?LANAS[e]:D[k].c[i]};S.cc=D[S.k].c.map(c=>[...c]);
const movil=()=>innerWidth<=800;
function mide(){const w=esc.clientWidth,h=esc.clientHeight,s=Math.max(w/600,h/424);C={w,h,s,ox:Math.min(0,Math.max(w-600*s,w/2-323*s)),oy:(h-424*s)*.86,cx:w/2,cy:h/2+(movil()?16:32)};liv.style.cssText=`left:${C.ox}px;top:${C.oy}px;width:${600*s}px;height:${424*s}px`;sucio=1}
/* ---------- dibujo ---------- */
const vert=k=>!!D[k].v&&C.h>C.w*.55&&!movil();
function pinta(){sucio=0;if(!listo)return;ALF.limpia(C.w,C.h,Math.min(devicePixelRatio||1,2));const v=vert(S.k),fw=C.w*(movil()?.82:.84),fh=C.h*(movil()?.72:.74);C.z=ALF.z(C,S.sz,v,fw,fh);
const a={k:S.k,c:S.cc,sz:S.sz,mix:S.mix,v,roll:S.roll,sel:S.pul>0?S.sel:-1,pul:S.pul,fuera:D[S.k].x??-1,alto:ant?1.7:0,mov:S.roll<1||S.mix%1>0};if(ant)ALF.dibuja({...a,...ant,v:vert(ant.k),roll:1,alto:0,sel:-1,simple:1},C);ALF.dibuja(a,C);$('.velo').style.opacity=S.mix*.96}
const T={};function anima(n,ms,f,fin,ease=t=>t<.5?4*t*t*t:1-(-2*t+2)**3/2){const t0=performance.now();T[n]={t0,ms,f,fin,ease};sucio=1}
function cuadro(t){let act=0;for(const n in T){const a=T[n],p=Math.min(1,Math.max(0,(t-a.t0)/a.ms));a.f(a.ease(p));act=1;if(p>=1){delete T[n];a.fin&&a.fin()}}
const m=meta();if(Math.abs(m-S.mix)>.0005){S.mix=ANIM?S.mix+(m-S.mix)*.16:m;if(Math.abs(m-S.mix)<.002)S.mix=m;act=1}if(act||sucio)pinta();requestAnimationFrame(cuadro)}
/* ---------- desplazamiento ---------- */
const rec=()=>{const r=$('#inicio').getBoundingClientRect();return Math.min(1,Math.max(0,-r.top/(r.height-pin.offsetHeight)))};
const sm=(a,b,x)=>{x=Math.min(1,Math.max(0,(x-a)/(b-a)));return x*x*(3-2*x)};let Y=0;
const meta=()=>sm(.14,.36,Y)*(1-sm(.62,.84,Y));
function mira(){Y=rec();const p=Y<.25?0:Y<.73?1:2;if(p!=S.paso||!$('.pa.on')){S.paso=p;$$('.pa').forEach(e=>{const o=+e.dataset.n==p;e.classList.toggle('on',o);e.inert=!o});$$('.pasos button').forEach(b=>+b.dataset.p==p?b.setAttribute('aria-current','step'):b.removeAttribute('aria-current'));pista(p==1?'Tocá la alfombra para elegir una parte':'');}}
const ir=p=>{const e=$('#inicio');scrollTo({top:e.offsetTop+(e.offsetHeight-pin.offsetHeight)*[0,.49,1][p],behavior:ANIM?'smooth':'auto'})};
let pt;function pista(t){const e=$('.pista');clearTimeout(pt);if(t){e.textContent=t;e.classList.add('on');pt=setTimeout(()=>e.classList.remove('on'),3600)}else e.classList.remove('on')}
/* ---------- paso 1: diseño ---------- */
$('.dis').innerHTML=Object.entries(D).map(([k,d])=>`<button data-d="${k}" aria-label="${P[d.i].n}" title="${P[d.i].n}" style="background-image:url(img/p/${d.i}.webp)"></button>`).join('');
let SG=0;const sinGL=()=>{esc.style.background=`#fbd1a7 url(img/p/${D[S.k].i}.webp) center/auto 88% no-repeat`};async function pone(k,quieto){if(SG){S.k=k;S.sel=primero(k);S.cc=D[k].c;partes();precio();marca();sinGL();return}if(k==S.k&&listo&&S.roll>0)return;await ALF.carga(k);const nueva=()=>{S.sel=primero(k);S.cc=D[k].c.map((_,i)=>[...colDe(k,i)])};
if(S.roll>.99&&!quieto)ant={k:S.k,c:S.cc,sz:[...S.sz]};S.k=k;nueva();partes();precio();marca();if(!ANIM||quieto){S.roll=1;ant=null;sucio=1;return}S.roll=0;anima('roll',1500,t=>S.roll=t,()=>{ant=null;sucio=1},t=>1-(1-t)**2.4)}
const primero=k=>D[k].p.findIndex((x,i)=>x&&x!='Fondo'&&i!=D[k].x);
const marca=()=>{$$('.dis button').forEach(b=>b.setAttribute('aria-pressed',b.dataset.d==S.k));cv.setAttribute('aria-label','Alfombra '+P[D[S.k].i].n+', puesta en el living')};
$('.dis').onclick=e=>{const b=e.target.closest('button');if(b)pone(b.dataset.d)};
/* ---------- paso 2: lanas ---------- */
function partes(){$('.par').innerHTML=D[S.k].p.map((x,i)=>x&&i!=D[S.k].x?`<button data-i="${i}" title="${x}" aria-label="${x}" aria-pressed="${i==S.sel}"><i style="background:${rgb(colDe(S.k,i))}"></i><span>${x}</span></button>`:'').join('');const l=S.el[S.k]?.[S.sel];$$('.lan button').forEach((b,i)=>b.setAttribute('aria-pressed',i===l))}
$('.lan').innerHTML=LANAS.map((_,i)=>`<button data-l="${i}" aria-label="Lana ${i+1}" style="background-position:${i%10/9*100}% ${(i/10|0)/5*100}%"><span>${i+1}</span></button>`).join('');
const elige=i=>{S.sel=i;partes();$(`.par [data-i="${i}"]`)?.scrollIntoView({block:'nearest',inline:'center',behavior:ANIM?'smooth':'auto'});anima('pul',900,t=>S.pul=Math.sin(t*Math.PI),()=>S.pul=0,t=>t)};
function tiñe(){const de=S.cc.map(c=>[...c]),a=S.cc.map((_,i)=>colDe(S.k,i));delete T.pul;S.pul=0;anima('col',ANIM?420:1,t=>S.cc=de.map((c,i)=>c.map((v,j)=>v+(a[i][j]-v)*t)));partes();precio()}
$('.par').onclick=e=>{const b=e.target.closest('button');if(b)elige(+b.dataset.i)};
$('.lan').onclick=e=>{const b=e.target.closest('button');if(!b)return;(S.el[S.k]??={})[S.sel]=+b.dataset.l;tiñe();pista(D[S.k].p[S.sel]+': lana '+(+b.dataset.l+1))};
$('#orig').onclick=()=>{delete S.el[S.k];tiñe()};
const PAL=[[24,16,11,30,13,47],[43,47,11,14,19,57],[49,52,57,13,59,11],[33,35,37,27,30,13],[41,46,57,14,16,12],[7,8,10,13,59,15],[43,24,25,30,13,46],[18,21,27,30,57,55],[48,45,46,47,13,25]];let np=-1;
$('#otra').onclick=()=>{np=(np+1)%PAL.length;const k=S.k,id=D[k].c.map((_,i)=>i).filter(i=>i!=D[k].x&&D[k].p[i]).sort((a,b)=>lum(D[k].c[a])-lum(D[k].c[b]));let pal=PAL[np];if(id.length>pal.length)pal=[...new Set(pal.concat(PAL[(np+2)%PAL.length]))];pal=[...pal].sort((a,b)=>lum(LANAS[a])-lum(LANAS[b]));const o={};id.forEach((i,j)=>o[i]=pal[id.length>1?Math.round(j*(pal.length-1)/(id.length-1)):0]);S.el[k]=o;tiñe()};
/* toque sobre la alfombra */
let bx=0,by=0;cv.onpointerdown=e=>{bx=e.clientX;by=e.clientY};cv.onclick=e=>{if(Math.hypot(e.clientX-bx,e.clientY-by)>9||S.roll<1)return;const r=cv.getBoundingClientRect(),i=ALF.toca({k:S.k,sz:S.sz,mix:S.mix,v:vert(S.k),fuera:D[S.k].x??-1},C,e.clientX-r.left,e.clientY-r.top);if(i<0)return;if(S.paso!=1)ir(1);elige(i)};
cv.onpointermove=e=>{if(e.pointerType!='mouse')return;const r=cv.getBoundingClientRect();cv.style.cursor=ALF.toca({k:S.k,sz:S.sz,mix:S.mix,v:vert(S.k),fuera:D[S.k].x??-1},C,e.clientX-r.left,e.clientY-r.top)>=0?'pointer':''};
/* ---------- paso 3: medida ---------- */
const meds=p=>p.m?[MED[4]]:p.g?MED.slice(1):MED;
$('.med').innerHTML=MED.map((m,i)=>`<button data-m="${i}"><span>${m[0]} cm</span><b>${pe(m[1])}</b></button>`).join('')+'<button data-m="o"><span>Otra medida</span><b>A confirmar</b></button>';
function precio(){const g=P[D[S.k].i].g;if(g&&S.cm===0)S.cm=1;$('.med [data-m="0"]').hidden=!!g;$$('.pin .med button').forEach(b=>b.setAttribute('aria-pressed',b.dataset.m==S.cm));$('.om').hidden=S.cm!='o';$('.tot').hidden=S.cm=='o'&&(movil()||innerHeight<640);const m=MED[S.cm],n=Object.keys(S.el[S.k]||{}).length;$('.tot').innerHTML=m?`<b>${pe(m[1])}</b>${pe(m[1]*.9)} con transferencia`:'<b>Precio a confirmar</b>Te lo pasamos al recibir tu pedido'}
const nsz=()=>S.cm=='o'?[S.sz[0],S.sz[1]]:[MED[S.cm][2],MED[S.cm][3]];
$('.pin .med').onclick=e=>{const b=e.target.closest('button');if(!b)return;S.cm=b.dataset.m=='o'?'o':+b.dataset.m;const de=[...S.sz],a=nsz();anima('sz',ANIM?650:1,t=>S.sz=de.map((v,i)=>v+(a[i]-v)*t));precio();if(S.cm=='o')$('#omi').focus({preventScroll:true})};
$('#omi').oninput=e=>{S.otra=e.target.value;const m=S.otra.match(/(\d{2,3})\D+(\d{2,3})/);if(m){const a=[Math.max(m[1],m[2]),Math.min(m[1],m[2])];if(a[0]<=320&&a[1]>=40){S.sz=a;sucio=1}}};
$('#add').onclick=()=>{const d=D[S.k],p=P[d.i],m=MED[S.cm],el=S.el[S.k]||{};if(!m&&!/\d{2}/.test(S.otra)){$('#omi').focus();pista('Escribí ancho y largo');return}
suma({i:p.i,n:p.n,m:m?m[0]+' cm':S.otra.trim()+(/cm/i.test(S.otra)?'':' cm'),p:m?m[1]:0,c:Object.entries(el).map(([i,l])=>`${d.p[i]}: lana ${l+1}`)},listo?foto():'')};
/* foto de la alfombra elegida, de frente */
function foto(){const o={...S,mix:1};const g=[S.mix,S.pul];S.mix=1;S.pul=0;const a=ant;ant=null;pinta();const q=ALF.lado({k:S.k,sz:S.sz,mix:1,v:vert(S.k)},C,[[0,0],[1,1]]),d=cv.width/C.w,x=Math.min(q[0][0],q[1][0]),y=Math.min(q[0][1],q[1][1]),w=Math.abs(q[1][0]-q[0][0]),h=Math.abs(q[1][1]-q[0][1]),c=document.createElement('canvas');c.width=480;c.height=Math.round(480*h/w);c.getContext('2d').drawImage(cv,x*d,y*d,w*d,h*d,0,0,c.width,c.height);[S.mix,S.pul]=g;ant=a;pinta();return c.toDataURL('image/webp',.85)}
$$('[data-ir]').forEach(b=>b.onclick=()=>ir(+b.dataset.ir));$$('.pasos button').forEach(b=>b.onclick=()=>ir(+b.dataset.p));
/* ---------- catálogo ---------- */
const CAT=[['','Todas'],['col','Para cambiarle los colores acá'],['geo','Geométricas'],['ond','Onduladas'],['abs','Abstractas'],['flo','De flores'],['che','Damero'],['ilu','Ilustraciones'],['cir','Redondas'],['cor','Pelo corto'],['alm','Almohadones'],['cua','Cuadros']];let fi='',todo=0;
const fijo={cor:178500,alm:70780.5,cua:134820},stock=p=>p.c=='cor'?p.s:p.c!='alm',desde=p=>p.i==78?64039.5:fijo[p.c]||(p.c=='cir'?MEDC[0][1]:meds(p)[0][1]);
const tarj=(p,art)=>`<button class="it${stock(p)?'':' sin'}" data-i="${p.i}"><span class="f"><img src="img/p/${p.i}.webp" alt="${p.n}" loading="lazy">${p.b&&!art?`<img class="b" src="img/p/${p.i}b.webp" alt="" loading="lazy">`:''}${stock(p)?p.d&&!art?'<em>Cambiale los colores</em>':'':'<em>Sin stock</em>'}</span><strong>${art?p.a:p.n}</strong><span class="p">${art?p.n+', ':''}${(fijo[p.c]||p.m?'':'desde ')+pe(desde(p))}</span></button>`;
function lista(){let l=P.filter(p=>!fi?p.c!='alm'&&p.c!='cua':fi=='col'?p.d:fi=='ped'?!fijo[p.c]:p.c==fi).sort((a,b)=>!!stock(b)-!!stock(a));if(!fi){const o=Object.values(D).map(d=>d.i);const pr=[16,4,43,25,17,61,7,20,41,62,0,9,57,26,54,23];l.sort((a,b)=>(pr.indexOf(a.i)+1||99)-(pr.indexOf(b.i)+1||99))}const n=movil()?10:3*Math.max(3,getComputedStyle($('.gri')).gridTemplateColumns.split(' ').length);$('#mas').hidden=todo||l.length<=n;$('#mas').textContent=`Ver las ${l.length}`;$('.gri').innerHTML=(todo?l:l.slice(0,n)).map(p=>tarj(p)).join('');$$('.fil button').forEach(b=>b.setAttribute('aria-pressed',b.dataset.f==fi))}
$('.fil').innerHTML=CAT.map(c=>`<button data-f="${c[0]}">${c[1]}</button>`).join('');$('.fil').onclick=e=>{const b=e.target.closest('button');if(b){fi=b.dataset.f;todo=fi?1:0;lista()}};$('#mas').onclick=()=>{todo=1;lista()};
$$('[data-fi]').forEach(b=>b.onclick=()=>{fi=b.dataset.fi;todo=1;lista();$('#catalogo').scrollIntoView()});
$('.riel').innerHTML=[61,43,57,46,49,0,60,56,44,19,15].map(i=>tarj(P[i],1)).join('');
document.addEventListener('click',e=>{const b=e.target.closest('.it');if(b)ficha(+b.dataset.i)});
/* ---------- ficha ---------- */
const F=$('#ficha');let fm=0;
function ficha(i){const p=P[i],cor=p.c=='cor',ms=p.c=='cir'?MEDC:fijo[p.c]?null:meds(p);fm=0;
$('.ff').innerHTML=`<img src="img/p/${i}.webp" alt="${p.n}">`+(p.b?`<img src="img/p/${i}b.webp" alt="${p.n}, puesta en un ambiente">`:'');
$('.fd').innerHTML=`<h2>${p.n}</h2>${p.a&&p.a!=p.n?`<p>Con ${p.a}</p>`:''}<p>${cor?'Pelo corto, 190 x 130 cm. Poliéster, lavable y con base antideslizante.':p.c=='alm'?(i==78?'Almohadón tejido a mano, súper peludito. Incluye el relleno.':'Almohadón de 40 x 40 cm, súper peludito. Incluye el relleno.'):p.c=='cua'?'Cuadro con textura, 60 x 45 cm, listo para colgar.':'Hecha a mano a pedido, en lana 100% acrílica con base de arpillera.'}</p>
${p.d?'<button class="ln" id="cc">Cambiarle los colores</button>':''}
${ms?`<div class="med" role="group" aria-label="Medida">${ms.map((m,j)=>`<button data-j="${j}" aria-pressed="${!j}"><span>${m[0]} cm</span><b>${pe(m[1])}</b></button>`).join('')}</div>${p.f?'':'<label class="om">Si querés otros colores, contanos cuáles<input id="ce" maxlength="90" autocomplete="off" placeholder="Por ejemplo, el fondo en lana 44"></label>'}`:`<div class="tot"><b>${pe(desde(p))}</b>${pe(desde(p)*.9)} con transferencia</div>`}
${stock(p)?`<button class="bt" id="sum">${CART}Agregar al pedido</button>`:'<p><b>Sin stock por ahora.</b></p>'}`;
$('#amb').hidden=!p.b;$('#amb').textContent='Verla en un ambiente';$('.fd').scrollTop=0;$('.ff').scrollLeft=0;F.showModal();
$('.fd').onclick=e=>{const b=e.target.closest('button');if(!b)return;if(b.dataset.j){fm=+b.dataset.j;$$('.fd .med button').forEach((x,j)=>x.setAttribute('aria-pressed',j==fm))}if(b.id=='cc'){F.close();ir(1);pone(p.d)}if(b.id=='sum'){const m=ms&&ms[fm],c=$('#ce')?.value.trim();F.close();suma({i,n:p.n,m:m?m[0]+' cm':cor?'190 x 130 cm':p.c=='cua'?'60 x 45 cm':'',p:m?m[1]:desde(p),c:c?[c]:[]},`img/p/${i}.webp`)}}}
if(1){const f=$('.ff'),am=$('#amb'),en=()=>f.scrollLeft>f.clientWidth/2;am.onclick=f.onclick=()=>{if(f.children.length>1)f.scrollTo({left:en()?0:f.clientWidth,behavior:ANIM?'smooth':'auto'})};f.onscroll=()=>am.textContent=en()?'Verla de frente':'Verla en un ambiente'}
/* ---------- pedido ---------- */
const X=$('#car');$$('.x').forEach(b=>b.onclick=()=>b.closest('dialog').close());for(const d of[F,X])d.onclick=e=>{if(e.target==d)d.close()};
function suma(o,im){o.im=im||`img/p/${o.i}.webp`;B.push(o);cuenta();const e=$('#emp');$('.tela').style.backgroundImage=`url("${o.im}")`;if(!ANIM){abre();return}e.hidden=true;void e.offsetWidth;e.hidden=false;setTimeout(()=>{e.hidden=true;abre()},2300)}
const cuenta=()=>{const b=$('.bol b');b.hidden=!B.length;b.textContent=B.length};
function abre(){const t=B.reduce((s,x)=>s+x.p,0),f=B.some(x=>!x.p);$('.cuerpo').innerHTML='<h2>Tu pedido</h2>'+(B.length?B.map((x,j)=>`<div class="li"><img src="${x.im}" alt=""><div><strong>${x.n}</strong><small>${x.m}</small>${x.c.map(c=>`<small>${esca(c)}</small>`).join('')}<div>${x.p?pe(x.p):'Precio a confirmar'}</div><button data-q="${j}">Sacar</button></div></div>`).join('')+`<div class="su g"><span>Total${f?' sin lo que falta confirmar':''}</span><span>${pe(t)}</span></div><div class="su"><span>Con transferencia</span><span>${pe(t*.9)}</span></div><button class="bt" id="ini">Armar mi mensaje</button>`:'<p>Todavía no agregaste nada.</p><button class="bt" id="ve">Ver las alfombras</button>');if(!X.open)X.showModal()}
const esca=s=>s.replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
X.addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;if(b.dataset.q){B.splice(+b.dataset.q,1);cuenta();abre()}if(b.id=='ve'){X.close();$('#catalogo').scrollIntoView()}if(b.id=='ini'){const m='Hola Mooody! Quiero encargar:\n\n'+B.map(x=>`${x.n}${x.m?', '+x.m:''}${x.p?', '+pe(x.p):', precio a confirmar'}${x.c.map(c=>'\n   '+c).join('')}`).join('\n\n')+(B.some(x=>x.c.length)?'\n\nMe confirman si tienen esas lanas y cuánto demora?':'\n\nMe confirman la demora y el envío?');$('.cuerpo').innerHTML=`<h2>Listo para mandar</h2><p>Así nos llega, con cada medida y cada número de lana.</p><div class="globo">${esca(m)}</div><button class="bt" id="cop">Copiar el mensaje</button>`;$('#cop').onclick=async()=>{try{await navigator.clipboard.writeText(m)}catch{const r=document.createRange();r.selectNodeContents($('.globo'));getSelection().removeAllRanges();getSelection().addRange(r)}$('#cop').textContent='Copiado'}}});
$('#ab').onclick=abre;
/* ---------- arranque ---------- */
ALF.libre=async()=>{for(let i=0;i<40&&!S.urg&&(Object.keys(T).length||Math.abs(meta()-S.mix)>.001);i++)await new Promise(r=>setTimeout(r,120))};
lista();partes();precio();marca();mide();mira();addEventListener('scroll',mira,{passive:true});addEventListener('resize',()=>{mide();mira()});
ALF.ini(cv).then(()=>ALF.carga(S.k)).then(()=>{listo=1;S.mix=meta();requestAnimationFrame(cuadro);setTimeout(()=>pone(S.k),ANIM?350:0);(async()=>{await new Promise(r=>setTimeout(r,2600));for(const k in D)await ALF.carga(k)})()}).catch(e=>{console.warn(e);SG=1;listo=0;document.documentElement.classList.add('singl');sinGL()});
