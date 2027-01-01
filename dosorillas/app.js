(()=>{const $=(s,e=document)=>e.querySelector(s),$$=(s,e=document)=>[...e.querySelectorAll(s)],P=window.PRODS,esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const anima=/[?&]animada/.test(location.search)||!matchMedia('(prefers-reduced-motion:reduce)').matches;document.documentElement.classList.toggle('quieto',!anima);
const ICO=$('#ab .ico').outerHTML;const mem={get(k,d){try{return JSON.parse(localStorage.getItem('do_'+k))??d}catch(e){return d}},set(k,v){try{localStorage.setItem('do_'+k,JSON.stringify(v))}catch(e){}}};
$('#est').innerHTML=[0,1,2,3,4].map(i=>`<path transform="translate(${i*20} 0)" d="M10 1.500l2.600 5.500 6 .8-4.400 4.200 1.100 6L10 15.100 4.700 18l1.100-6L1.400 7.800l6-.8z"/>`).join('');
/* ---------- armador ---------- */
const INI={d:120,base:'ruedas',parrilla:1,plancha:0,brasero:1,olla:0,asador:'levadizo',tabla:1,leniero:0};
let sel={...INI,...mem.get('sel',{})},paso=-1,F=null,prendido=true,tocado=false;
const NOM={parrilla:'Parrilla',plancha:'Plancha',brasero:'Brasero',olla:'Gancho con olla',tabla:'Tabla de apoyo',leniero:'Leñero'};
const ETA={base:1,parrilla:2,plancha:2,brasero:2,olla:2,asador:3,tabla:4,leniero:4};
const op=(g,v,t,s='')=>`<button class="op" data-g="${g}" data-v="${v}" aria-pressed="false"><b>${t}</b>${s?`<span>${s}</span>`:''}</button>`;
const sig=t=>`<button class="bt sig" data-sig>${t}</button>`;
$('#pas').innerHTML=[
`<h1>No hay dos iguales. Armá el tuyo.</h1><p>Elegís la medida y las piezas, lo ves prendido y pedís el presupuesto sin cargo.</p><div class="bts">${sig('Empezar a armarlo')}<a class="bt b2" href="#hechos">Ver los que ya hicimos</a></div><p class="ay">Arrastrá el fogonero para girarlo.</p>`,
`<h2>¿De cuánto lo querés?</h2><div class="ops tres">${op('d',80,'80 cm')+op('d',110,'110 cm')+op('d',120,'120 cm')}</div><p>Es el diámetro del fogonero. Si necesitás otra medida la escribís al final.</p>${sig('Seguir')}`,
`<h2>¿Lo vas a mover?</h2><div class="ops">${op('base','ruedas','Con ruedas','De hierro, tipo carro')+op('base','patas','Con patas','Se desmontan para guardarlo')}</div>${sig('Seguir')}`,
`<h2>¿Qué vas a cocinar?</h2><div class="ops">${op('parrilla','',NOM.parrilla,'Para todo')+op('plancha','',NOM.plancha,'Verduras, provoleta, huevos')+op('brasero','',NOM.brasero,'Brasas siempre a mano')+op('olla','',NOM.olla,'Guisos y locros')}</div>${sig('Seguir')}`,
`<h2>¿Y el asador?</h2><div class="ops tres">${op('asador','','Sin asador')+op('asador','fijo','Fijo','Tipo librito')+op('asador','levadizo','Con volante','Sube y baja')}</div><label class="alt" id="alt"><span>Girá el volante</span><input type="range" min="0" max="100" value="35" aria-label="Altura del asador"></label>${sig('Seguir')}`,
`<h2>¿Le sumamos algo?</h2><div class="ops">${op('tabla','',NOM.tabla,'Para cortar y servir')+op('leniero','',NOM.leniero,'La leña, abajo y a mano')}</div>${sig('Verlo prendido')}`,
`<h2>Este es el tuyo</h2><ul class="res" id="res"></ul><p class="pr">Presupuesto sin cargo</p><div class="bts"><button class="bt" id="sum">${ICO}Sumar a mi pedido</button><button class="bt b2" id="otra">Cambiar algo</button></div>`
].map((h,i)=>`<div class="pa" data-i="${i}"><div class="ca">${h}</div></div>`).join('');
const PA=$$('.pa');
const lista=s=>[`${s.d} cm de diámetro`,s.base=='ruedas'?'Ruedas de hierro':'Patas desmontables',...['parrilla','plancha','brasero','olla'].filter(k=>s[k]).map(k=>NOM[k]),s.asador?(s.asador=='fijo'?'Asador fijo':'Asador levadizo con volante'):'',...['tabla','leniero'].filter(k=>s[k]).map(k=>NOM[k])].filter(Boolean);
function verSel(){$$('.op').forEach(b=>{const g=b.dataset.g,v=b.dataset.v;b.setAttribute('aria-pressed',g in NOM?!!sel[g]:String(sel[g]||'')==v)});$('#res').innerHTML=lista(sel).map(t=>`<li>${t}</li>`).join('');$('#alt').classList.toggle('no',sel.asador!='levadizo');mem.set('sel',sel)}
/* en cada paso se ve solo lo elegido hasta ahí; al principio y al final, entero */
function mostrado(){const o={...sel,fuego:1};if(paso>0&&paso<6)for(const k in ETA)if(ETA[k]>paso-1)o[k]=k=='base'||k=='asador'?'':0;if(paso==1)o.fuego=0;return o}
const CAM=[{az:.5,el:.3,d:1,y:0},{az:.25,el:.62,d:1.02,y:0},{az:.72,el:.16,d:1,y:0},{az:.15,el:.58,d:.94,y:0},{az:.62,el:.2,d:.98,y:0},{az:.3,el:.34,d:.98,y:0},{az:.5,el:.26,d:.98,y:0}];
function pinta(inst){if(!F)return;F.pon(mostrado(),inst);F.cam(CAM[Math.max(0,paso)]);const q=prendido&&(paso<=0||paso==6);F.prender(q);$('#fu').classList.toggle('no',!(paso<=0||paso==6));$('#fu').setAttribute('aria-pressed',prendido);$('#fu span').textContent=prendido?'Apagar':'Prender';$('#med').classList.toggle('si',paso==1)}
function irPaso(i,inst){if(i==paso)return;paso=i;PA.forEach((e,j)=>e.classList.toggle('on',j==i));pinta(inst)}
const cel=()=>innerWidth<900;
function tam(){const e=$('.esc'),w=e.clientWidth,h=e.clientHeight;if(!F)return;F.tam(w,h);F.area(cel()?[.04,.06,.96,.97]:w>1500?[.42,.08,.96,.96]:[.44,.07,.98,.96])}
let pend=0;function mira(){pend=0;const s=$('#arma').getBoundingClientRect(),h=innerHeight,lim=cel()?h*.86:h*.62;let i=0;PA.forEach((e,j)=>{if(e.getBoundingClientRect().top<lim)i=j});irPaso(i);F&&F.ver(s.bottom>0&&s.top<h)}
addEventListener('scroll',()=>{if(!pend)pend=requestAnimationFrame(mira)},{passive:true});addEventListener('resize',()=>{tam();mira()});
const baja=i=>{const e=PA[Math.min(6,i)],c=$('.ca',e).getBoundingClientRect(),h=innerHeight;const y=cel()?e.getBoundingClientRect().top-$('.esc').offsetHeight-$('header').offsetHeight:c.top-(h+$('header').offsetHeight-c.height)/2;desliza(scrollY+y+1)};
/* desplazamiento propio: el del navegador traba el 3D al arrancar */
let dz=0;const desliza=y=>{const a=scrollY,t0=performance.now(),T=Math.min(1100,420+Math.abs(y-a)*.45),k=++dz;if(!anima)return scrollTo({top:y,behavior:'instant'});const f=t=>{if(k!=dz)return;const p=Math.min(1,Math.max(0,(t-t0)/T)),e=p<.5?4*p**3:1-(2-2*p)**3/2;scrollTo({top:a+(y-a)*e,behavior:'instant'});p<1&&requestAnimationFrame(f)};requestAnimationFrame(f)};['wheel','touchstart','keydown'].forEach(e=>addEventListener(e,()=>dz++,{passive:true}));
$('#pas').addEventListener('click',e=>{const s=e.target.closest('[data-sig]');if(s)return baja(+s.closest('.pa').dataset.i+1);const b=e.target.closest('.op');if(!b)return;const g=b.dataset.g,v=b.dataset.v;tocado=true;if(g in NOM)sel[g]=sel[g]?0:1;else sel[g]=g=='d'?+v:v;const i=+b.closest('.pa').dataset.i;if(i!=paso)irPaso(i);verSel();pinta()});
$('#otra').onclick=()=>baja(1);$('#fu').onclick=()=>{prendido=!prendido;pinta()};
const ra=$('#alt input');ra.oninput=()=>F&&F.subeA(ra.value/100);
function linea(){const s=$('#med');if(paso!=1||!F)return;const [a,b,d]=F.medidas(),p=$('path',s),y=18;p.setAttribute('d',`M${a[0]} ${a[1]-y}V${a[1]-4}M${b[0]} ${b[1]-y}V${b[1]-4}M${a[0]} ${a[1]-y}L${b[0]} ${b[1]-y}`);const x=(a[0]+b[0])/2,z=(a[1]+b[1])/2-y,t=$('text',s),r=$('rect',s);t.textContent=sel.d+' cm';t.setAttribute('x',x);t.setAttribute('y',z+7);r.setAttribute('x',x-42);r.setAttribute('y',z-15);r.setAttribute('width',84);r.setAttribute('height',30)}
/* girar el fogonero o el volante con el dedo */
function dedos(){const c=$('#cv');let m=null,x=0,a=0;const cerca=e=>{const v=F.volante();if(!v||!(paso<=0||paso>=4))return 0;const r=c.getBoundingClientRect();return Math.hypot(e.clientX-r.left-v[0],e.clientY-r.top-v[1])<Math.max(38,v[2]*1.35)?v:0},ang=e=>{const v=F.volante(),r=c.getBoundingClientRect();return Math.atan2(e.clientY-r.top-v[1],e.clientX-r.left-v[0])};
 c.addEventListener('touchstart',e=>{if(cerca(e.touches[0]))e.preventDefault()},{passive:false});
 c.addEventListener('pointerdown',e=>{m=cerca(e)?'v':'g';x=e.clientX;if(m=='v')a=ang(e);F.arrastra=true;c.setPointerCapture(e.pointerId)});
 c.addEventListener('pointermove',e=>{if(!m){c.style.cursor=cerca(e)?'pointer':'grab';return}if(m=='g'){F.gira((e.clientX-x)*.007);x=e.clientX}else{const b=ang(e);let d=b-a;if(d>Math.PI)d-=2*Math.PI;if(d<-Math.PI)d+=2*Math.PI;a=b;ra.value=F.sube(d/(Math.PI*3.2))*100}});
 const f=()=>{m=null;if(F)F.arrastra=false};c.addEventListener('pointerup',f);c.addEventListener('pointercancel',f);
 c.addEventListener('wheel',()=>{},{passive:true})}
function sin3d(){$('#cv').hidden=true;$('.fijo').hidden=false;$('#fu').hidden=true;$('#arma').classList.add('sin')}
function carga(){let ok=false;try{const k=document.createElement('canvas');ok=!!(k.getContext('webgl2'))}catch(e){}if(!ok)return sin3d();const s=document.createElement('script');s.src='fuego.js?v=3';s.onerror=sin3d;s.onload=()=>{try{F=window.crearFogonero($('#cv'),'3d/',()=>{$('#arma').classList.add('ya')});window.__F=F;F.quieto(!anima);F.cada=linea;tam();dedos();const p=paso;paso=-1;irPaso(Math.max(0,p),!anima);F.salta();mira()}catch(e){console.error(e);sin3d()}};document.body.append(s)}
/* ---------- catálogo ---------- */
const CAT=[['','Todos'],['fogoneros','Fogoneros'],['parrillas','Parrillas y barras'],['fuego','Para el fuego']];let fil='';
$('#fil').innerHTML=CAT.map(([k,t])=>`<button data-f="${k}" aria-pressed="${!k}">${t}</button>`).join('');
const img=(p,l=1)=>`<img src="img/${p.id}.webp" alt="${esc(p.n)}"${l?' loading="lazy"':''}>`;
let todos=false;function grilla(){const L=P.filter(p=>!fil||p.c==fil),n=fil||todos?99:12;$('#gri').innerHTML=L.slice(0,n).map(p=>`<article><button class="fo" data-ver="${p.id}" aria-label="Ver ${esc(p.n)}">${img(p)}</button><h3>${esc(p.n)}</h3><p>${esc(p.k)}</p><button class="bt b3" data-add="${p.id}">${ICO}Sumar</button></article>`).join('')+(L.length>n?`<button class="bt b2 mas" id="mas">Ver los ${L.length}</button>`:'')}
$('#fil').onclick=e=>{const b=e.target.closest('button');if(!b)return;fil=b.dataset.f;$$('#fil button').forEach(x=>x.setAttribute('aria-pressed',x==b));grilla()};grilla();
function ficha(id){const p=P.find(x=>x.id==id),d=$('#fic');d.innerHTML=`<button class="x" data-x aria-label="Cerrar">×</button><div class="fi"><div class="fg">${img(p,0)}</div><div class="ft"><h2 id="ft">${esc(p.n)}</h2><p class="kk">${esc(p.k)}</p><p>${esc(p.d)}</p><ul>${p.l.map(t=>`<li>${esc(t)}</li>`).join('')}</ul><p class="pr">Presupuesto sin cargo</p><button class="bt" data-add="${p.id}">${ICO}Sumar a mi pedido</button>${p.p?`<button class="bt b2" data-par="${p.id}">Armar uno parecido</button>`:''}</div></div>`;d.showModal()}
/* ---------- pedido ---------- */
let car=mem.get('car',[]);const quien={nom:'',loc:'',ent:'taller',idea:'',...mem.get('quien',{})};
const nom=i=>i.a?'Mi fogonero':(P.find(p=>p.id==i.id)||{}).n;car=car.filter(i=>i.a||P.some(p=>p.id==i.id));
function texto(){return`Hola, quiero pedir un presupuesto.\n${quien.nom?`Soy ${quien.nom}${quien.loc?', de '+quien.loc:''}.\n`:quien.loc?`Soy de ${quien.loc}.\n`:''}\n`+car.map(i=>(i.c>1?i.c+' x ':'')+(i.a?'Fogonero armado en la tienda:\n'+lista(i.a).map(t=>'  '+t).join('\n'):nom(i))).join('\n')+`\n\n${quien.ent=='taller'?'Lo paso a buscar por el taller.':'Quiero consultar por el envío.'}${quien.idea?'\nMi idea: '+quien.idea:''}`}
function carro(){const n=car.reduce((a,i)=>a+i.c,0),b=$('#n');b.hidden=!n;b.textContent=n;mem.set('car',car);
 $('#li').innerHTML=car.length?car.map((i,k)=>`<div class="it">${i.a?`<img src="${i.f||'img/poster.webp'}" alt="">`:`<img src="img/${i.id}.webp" alt="">`}<div><h3>${nom(i)}</h3><p>${i.a?lista(i.a).join(', '):esc(P.find(p=>p.id==i.id).k)}</p><div class="ca2"><button data-m="${k}" aria-label="Uno menos">−</button><span>${i.c}</span><button data-s="${k}" aria-label="Uno más">+</button><button class="q" data-q="${k}">Quitar</button></div></div></div>`).join(''):`<div class="va"><p>Todavía no sumaste nada.</p><button class="bt" data-x data-arm>Armar el mío</button></div>`;
 const f=$('#fo');f.hidden=!car.length;if(!f.firstChild)f.innerHTML=`<label>Tu nombre<input name="nom" autocomplete="name"></label><label>Tu localidad<input name="loc" autocomplete="address-level2"></label><fieldset><legend>Entrega</legend><label><input type="radio" name="ent" value="taller">Lo paso a buscar por el taller</label><label><input type="radio" name="ent" value="envio">Quiero consultar por el envío</label></fieldset><label>¿Otra medida o una idea?<textarea name="idea" rows="2" maxlength="400"></textarea></label><button class="bt" type="submit">Pedir el presupuesto</button><div id="ms" hidden></div>`;
 if(!f.dataset.ok){for(const k of['nom','loc','idea'])f[k].value=quien[k];f.ent.value=quien.ent;f.dataset.ok=1}ms()}
function ms(){const m=$('#ms');if(m&&!m.hidden)$('pre',m).textContent=texto()}
$('#fo').addEventListener('input',()=>{const f=$('#fo');for(const k of['nom','loc','idea'])quien[k]=f[k].value.trim();quien.ent=f.ent.value;mem.set('quien',quien);ms()});
$('#fo').addEventListener('submit',e=>{e.preventDefault();const m=$('#ms');m.hidden=false;m.innerHTML='<h3>Así le llega al taller por WhatsApp</h3><pre></pre><p>Esto es una muestra, no se envió nada.</p>';ms();m.scrollIntoView({block:'nearest',behavior:anima?'smooth':'auto'})});
/* al sumar: la foto queda en una chapa con el logo, atornillada, y se va al pedido */
function chapa(src,des){if(!anima||!des)return;const r=des.getBoundingClientRect(),a=$('#ab').getBoundingClientRect(),e=document.createElement('div');e.className='chapa';const w=Math.min(190,r.width||190);e.style.width=w+'px';const x=Math.max(8,Math.min(innerWidth-w-8,r.left+r.width/2-w/2)),y=Math.max(70,Math.min(innerHeight-w*1.3-10,r.top+r.height/2-w*.65));e.style.left=x+'px';e.style.top=y+'px';e.innerHTML=`<i></i><i></i><i></i><i></i><img src="${src}" alt=""><span><img src="img/logo.webp" alt="">Dos Orillas</span>`;(des.closest('dialog')||document.body).append(e);
 e.animate([{transform:'scale(1.35) rotate(-4deg)',opacity:0},{transform:'scale(1) rotate(0)',opacity:1,offset:.16,easing:'cubic-bezier(.3,1.6,.5,1)'},{transform:'scale(.98)',offset:.2},{transform:'none',offset:.62},{transform:`translate(${a.left+a.width/2-x-w/2}px,${a.top+a.height/2-y-w*.6}px) scale(.08) rotate(12deg)`,opacity:.9}],{duration:1250,easing:'ease-in-out'}).finished.catch(()=>{}).then(()=>{e.remove();$('#ab').classList.add('gol');setTimeout(()=>$('#ab').classList.remove('gol'),400)})}
let avt;const aviso=t=>{const a=$('#av');a.textContent=t;a.hidden=false;clearTimeout(avt);avt=setTimeout(()=>a.hidden=true,2600)};
function sumar(it,src,des){const k=car.find(i=>it.a?i.a&&JSON.stringify(i.a)==JSON.stringify(it.a):i.id==it.id);k?k.c++:car.push({...it,c:1});carro();chapa(src,des);aviso('Listo, está en tu pedido.')}
function foto(){/* captura del que armó */try{const c=$('#cv');if(!F)return'img/poster.webp';F.ya();const o=document.createElement('canvas');o.width=o.height=260;const s=F.caja();o.getContext('2d').drawImage(c,s[0],s[1],s[2],s[2],0,0,260,260);return o.toDataURL('image/jpeg',.8)}catch(e){return'img/poster.webp'}}
$('#sum').onclick=e=>{const f=foto();sumar({a:{...sel},f},f,$('#sum'))};
document.addEventListener('click',e=>{const t=e.target.closest('[data-ver],[data-add],[data-par],[data-x],[data-m],[data-s],[data-q]');if(!t){if(e.target.tagName=='DIALOG')e.target.close();return}const d=t.dataset;
 if(d.x!=null){t.closest('dialog').close();if(d.arm!=null)baja(1)}else if(d.ver)ficha(d.ver);else if(d.add)sumar({id:d.add},`img/${d.add}.webp`,t.closest('article')?$('.fo',t.closest('article')):$('.fg',t.closest('dialog'))||t);
 else if(d.par){const p=P.find(x=>x.id==d.par);sel={d:120,base:'patas',parrilla:0,plancha:0,brasero:0,olla:0,asador:'',tabla:0,leniero:0,...p.p};verSel();$('#fic').close();pinta();baja(6);aviso('Cargamos las piezas de '+p.n+'. Cambiá lo que quieras.')}
 else if(d.s)car[d.s].c++,carro();else if(d.m){if(--car[d.m].c<1)car.splice(d.m,1);carro()}else if(d.q)car.splice(d.q,1),carro()});
$('#ab').onclick=()=>{$('#car').showModal()};
verSel();carro();mira();carga();
if(anima&&'IntersectionObserver'in window){const o=new IntersectionObserver(x=>x.forEach(i=>{if(i.isIntersecting){i.target.classList.add('ve');o.unobserve(i.target)}}),{rootMargin:'0px 0px -8% 0px'});$$('#hechos .cab,#lev .dos>*,#como li,#taller .dos>*').forEach(e=>{e.classList.add('en');o.observe(e)})}
})();
