'use strict';
const $=(s,e=document)=>e.querySelector(s),$$=(s,e=document)=>[...e.querySelectorAll(s)],RA=document.documentElement,AN=RA.classList.contains('an');
const CAR='<svg viewBox="0 0 24 24"><path d="M3 4h2.4l2.3 11h10l2-8H6.3"/><circle cx="9" cy="19.5" r="1.4"/><circle cx="16.5" cy="19.5" r="1.4"/></svg>',esc=s=>s.replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const QM=Object.fromEntries(MO.map(m=>[m[0],m]));
const lee=(k,d)=>{try{return JSON.parse(localStorage.getItem(k))||d}catch(e){return d}},guarda=(k,v)=>{try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}};
let C=lee('changas-c',[]).filter(x=>x&&QM[x.m]&&MA[x.ma]&&PA[x.p]),L=lee('changas-l',null),LU={t:'grande',l:5,a:4};
if(L&&ME[L.t]&&L.l>0&&L.a>0)LU={...L};else L=null;

// --- portada: la mesa que se arma y se juega
let D={m:'industrial',ma:'petiribi',p:'verde',n:''},IMG=null,T=null,tiro=0;
const ce=()=>innerWidth<821,hierro=()=>D.ma=='blanco'?'#f0eeea':D.ma=='gris'&&D.m=='enx'?'#a9a59d':'#17181a';
$('#mia').innerHTML=CAR+'Pedir precio de esta mesa';
$('#md').innerHTML=MO.filter(m=>m[5]).map(m=>`<button data-k="${m[0]}">${m[1]}</button>`).join('');
$('#ma').innerHTML=Object.entries(MA).map(([k,m])=>`<button data-k="${k}" class="${m[1][1]?'ve':''}" style="--c:${m[2]}" aria-label="Madera ${m[0].toLowerCase()}" title="${m[0]}"></button>`).join('');
const pans=Object.entries(PA).map(([k,[n,c]])=>`<button data-k="${k}" style="--c:${c}" aria-label="Paño ${n.toLowerCase()}" title="${n}"></button>`).join('');$('#pn').innerHTML=pans;
function pinta(){const p=(s,v)=>$$(s+' button').forEach(b=>b.setAttribute('aria-pressed',b.dataset.k==v));p('#md',D.m);p('#ma',D.ma);p('#pn',D.p);$('#nma').textContent=MA[D.ma][0].toLowerCase();$('#npa').textContent=PA[D.p][0].toLowerCase();RA.style.setProperty('--pano',PA[D.p][1]);if($('#fra').value!=D.n)$('#fra').value=D.n;$('#sub').textContent=IMG?'Sacar la imagen':'Subir una imagen'}
function aplica(){pinta();plano();T&&T.poner({modelo:D.m,madera:MA[D.ma][1],hierro:hierro(),pano:PA[D.p][1],nombre:D.n,imagen:IMG})}
const pulsa=(s,f)=>$(s).addEventListener('click',e=>{const b=e.target.closest('button');if(b)f(b.dataset.k,b)});
pulsa('#md',k=>{D.m=k;aplica()});pulsa('#ma',k=>{D.ma=k;aplica()});pulsa('#pn',k=>{D.p=k;verPano();aplica()});
const verPano=()=>{if(T&&T.modo!='pool')modo('pool')};
$('#fra').oninput=e=>{D.n=e.target.value.replace(/\s+/g,' ').trimStart();verPano();T&&T.poner({nombre:D.n})};$('#fra').onkeydown=e=>{if(e.key=='Enter')e.target.blur()};
$('#sub').onclick=()=>{if(IMG){IMG=null;$('#arc').value='';aplica()}else $('#arc').click()};
$('#arc').onchange=e=>{const f=e.target.files[0];if(!f)return;const u=URL.createObjectURL(f),i=new Image();i.onload=()=>{const k=Math.min(1,900/Math.max(i.width,i.height)),c=document.createElement('canvas');c.width=Math.max(1,i.width*k);c.height=Math.max(1,i.height*k);c.getContext('2d').drawImage(i,0,0,c.width,c.height);URL.revokeObjectURL(u);IMG=c;verPano();aplica()};i.onerror=()=>{URL.revokeObjectURL(u);aviso('Esa imagen no se pudo abrir. Probá con una foto o un PNG.')};i.src=u};
const tab=n=>{$$('#tabs button').forEach(b=>b.setAttribute('aria-selected',b.dataset.t==n));$$('fieldset').forEach(f=>f.classList.toggle('y',f.dataset.f==n))};$('#tabs').onclick=e=>{const b=e.target.closest('button');b&&tab(b.dataset.t)};tab(0);
let met=0;
function guia(){const g=$('#gi'),m=T?T.modo:'pool';g.innerHTML=m=='comedor'?'Con las tapas puestas, la mesa del asado.':m=='ping'?'Las mismas tapas, dadas vuelta.':!tiro?'Agarrá el taco, llevalo para atrás y soltá.':met==15?'Limpiaste la mesa. <button id="ar">Armar de nuevo</button>':met?`Metiste ${met}. <button id="ar">Armar de nuevo</button>`:'Arrastrá la mesa para girarla. <button id="ar">Armar de nuevo</button>'}
function modo(m){if(!T)return;T.modoA(m,AN);$$('#mo button').forEach(b=>b.setAttribute('aria-pressed',b.dataset.m==m));if(m=='pool')met=0;guia()}
$('#mo').onclick=e=>{const b=e.target.closest('button');b&&modo(b.dataset.m)};$('#gi').onclick=e=>{if(e.target.id=='ar'&&T){T.armar();met=0;guia()}};
function marco(w,h){return ce()?{x:w/2,y:h*.46,w:w*.95,h:h*.9,el:.92,giro:-1.34}:{x:w*.715-6,y:h*.46,w:w*.55,h:h*.84,el:.64,giro:-.45}}
async function tresD(){try{await Promise.all([document.fonts.load('400 100px Bebas','CHANGA'),new Promise((s,n)=>{const j=document.createElement('script');j.src='t/mesa.js?v=1';j.onload=s;j.onerror=n;document.head.append(j)})]);
  T=crearMesa($('#cv'),{veta:'img/veta.webp',logo:'img/logo.svg',letra:'Bebas',vertical:ce,dpr:()=>ce()?2:1.5,marco,metida:n=>{met=n;guia()},tiro:()=>{tiro=1;met=T.F.metidas.length;guia()},quieto:()=>guia()});
  T.poner({modelo:D.m,madera:MA[D.ma][1],hierro:hierro(),pano:PA[D.p][1],nombre:D.n,imagen:IMG});T.medir();new ResizeObserver(()=>T.medir()).observe($('.lz'));await new Promise(r=>setTimeout(r,120));T.calentar();T.pedir();await new Promise(r=>setTimeout(r,80));RA.classList.add('g3');
  if(AN&&scrollY<innerHeight*.6)setTimeout(()=>{if(!tiro&&T.modo=='pool')T.romper()},900);
  new IntersectionObserver(e=>e[0].isIntersecting?T.seguir():T.parar()).observe($('.lz'))}catch(e){T=null;RA.classList.add('sin3');console.warn('sin 3D',e)}
  guia();RA.classList.add('ok')}
$('#mia').onclick=()=>{let f='img/mesa.webp';if(T){if(T.modo!='pool')modo('pool');f=T.foto(440)}suma({...D,im:IMG?1:0,f,d3:1},f,'Tu mesa, embalada y lista para salir')};
const arriba=n=>{tab(n);scrollTo({top:0});};

// --- modelos
$('#gr').innerHTML=MO.map(m=>`<article><button class="ft" data-ver="${m[0]}" aria-label="Ver ${m[1]}"><img src="p/${m[3][0]}.webp" alt="Mesa de pool modelo ${m[1]}" loading="lazy" width="820" height="1020"></button><h3>${m[1]}</h3><p>${m[2]}</p><button class="ln" data-ver="${m[0]}">Ver y pedir precio</button></article>`).join('');
let F=null;
function ficha(k,x){const m=QM[k];F={m:k,ma:x?x.ma:'petiribi',p:x?x.p:D.p,x};$('#fc').innerHTML=`<div class="f2"><div class="fg"><img id="fg" src="p/${m[3][0]}.webp" alt="Modelo ${m[1]}">${m[3].length>1?`<div class="mi">${m[3].map((i,n)=>`<button data-i="${i}" aria-label="Foto ${n+1}" aria-pressed="${!n}"><img src="p/${i}.webp" alt=""></button>`).join('')}</div>`:''}</div><div class="fd"><div class="dh"><h2>${m[1]}</h2><button class="ce" data-x>Cerrar</button></div><p>${m[4]}</p><div><p class="le">Terminación</p><div class="op" id="fma">${Object.entries(MA).map(([q,v])=>`<button data-ma="${q}" aria-pressed="${q==F.ma}">${v[0]}</button>`).join('')}</div></div><div><p class="le">Paño <span id="fpn">${PA[F.p][0].toLowerCase()}</span></p><div class="sw" id="fpa">${pans}</div></div><label>¿Algo más?<textarea id="ca" maxlength="200" placeholder="La medida del lugar, un escudo en el paño, bancos"></textarea></label><p class="nt"><b>Precio a confirmar:</b> cambia según la medida, la madera y el paño.</p><button class="bt" id="qa">${CAR}${x?'Guardar los cambios':'Agregar al pedido'}</button>${m[5]&&!x?'<button class="ln" id="pr3">Armarla en 3D y jugarla</button>':''}</div></div>`;if(x)$('#ca').value=x.c||'';mar();const g=$('#fi');g.open||g.showModal();g.scrollTop=0}
const mar=()=>{$$('#fpa button').forEach(b=>b.setAttribute('aria-pressed',b.dataset.k==F.p));$('#fpn').textContent=PA[F.p][0].toLowerCase();$$('#fma button').forEach(b=>b.setAttribute('aria-pressed',b.dataset.ma==F.ma))};
$('#fi').onclick=e=>{if(e.target.id=='fi')return $('#fi').close();const b=e.target.closest('button');if(!b)return;if('x' in b.dataset)return $('#fi').close();
 if(b.dataset.ma){F.ma=b.dataset.ma;mar()}if(b.dataset.k){F.p=b.dataset.k;mar()}if(b.dataset.i){$('#fg').src=`p/${b.dataset.i}.webp`;$$('.mi button').forEach(q=>q.setAttribute('aria-pressed',q==b))}
 if(b.id=='qa'){const c=$('#ca').value.trim();$('#fi').close();if(F.x){Object.assign(F.x,{ma:F.ma,p:F.p,c});pone();pedido()}else{const f=`p/${QM[F.m][3][0]}.webp`;suma({m:F.m,ma:F.ma,p:F.p,n:'',c,f},f,'La '+QM[F.m][1]+', embalada y lista para salir')}}
 if(b.id=='pr3'){D.m=F.m;D.ma=F.ma;D.p=F.p;$('#fi').close();verPano();aplica();scrollTo({top:0})}};
document.addEventListener('click',e=>{const b=e.target.closest('[data-ver]');if(b)ficha(b.dataset.ver)});
$('#ap').onclick=()=>{verPano();arriba(3);if(!ce())setTimeout(()=>$('#fra').focus({preventScroll:true}),AN?700:0)};$('#pf').onclick=()=>arriba(0);

// --- plano del lugar: la mesa a escala y lo que queda libre
const mts=n=>n.toFixed(2).replace('.',',')+' m',m1=n=>n.toFixed(1).replace('.',',')+' m',TACO=1.45,CORTO=1.05,SILLA=.75;
$('#tm').innerHTML=Object.entries(ME).map(([k,v])=>`<button data-k="${k}">Mesa de ${v[0]}</button>`).join('');
function plano(){const[,ml,ma]=ME[LU.t],l=Math.max(LU.l,LU.a),a=Math.min(LU.l,LU.a),dl=(l-ml)/2,da=(a-ma)/2,m=Math.min(dl,da);$('#rl').value=LU.l;$('#ra').value=LU.a;$('#ol').textContent=m1(LU.l);$('#oa').textContent=m1(LU.a);$$('#tm button').forEach(b=>b.setAttribute('aria-pressed',b.dataset.k==LU.t));
 const nota=m>=TACO-.001?['Entra y jugás cómodo','Un taco común mide cerca de 1,45 m y te sobra lugar de los cuatro lados.']:m>=CORTO-.001?['Entra, con un taco corto a mano',`${dl>=TACO-.001||da>=TACO-.001?'De un par de lados':'Alrededor de la mesa'} el taco común queda justo. Con uno corto, de 1,05 m, se juega igual.`]:m>=SILLA?['Como comedor entra, para jugar queda justo','Hay lugar para las sillas, pero no para llevar el taco atrás. '+(LU.t=='grande'?'Probá con la de 190 x 110.':'Conviene un lugar más grande.')]:['Ahí no entra bien',LU.t=='grande'?'Probá con la de 190 x 110 o con otro ambiente.':'Hace falta un lugar más grande.'];
 $('#res').innerHTML=`<b>${nota[0]}</b>${nota[1]}`;
 const W=8.5,k=100,cx=l/2*k,cy=a/2*k,g=14,es=d=>d>=TACO-.001?'':d>=CORTO-.001?' ju':' no',r=TACO*k,tw=ml*k,th=ma*k,x=cx-tw/2,y=cy-th/2,fs=Math.max(l,a*1.25)*k*.042;
 $('#pl').setAttribute('viewBox',`${-g} ${-g} ${l*k+2*g} ${a*k+2*g}`);
 const co=(x1,y1,x2,y2,d,tx,ty)=>`<g class="co${es(d)}"><path d="M${x1} ${y1}L${x2} ${y2}"/><text x="${tx}" y="${ty}" font-size="${fs}">${d>0?mts(d):'No entra'}</text></g>`;
 $('#pl').innerHTML=`<rect class="sa" x="0" y="0" width="${l*k}" height="${a*k}"/><svg x="0" y="0" width="${l*k}" height="${a*k}" viewBox="0 0 ${l*k} ${a*k}"><rect class="ta" x="${x-r}" y="${y-r}" width="${tw+2*r}" height="${th+2*r}" rx="${r}"/></svg><g><rect class="md" x="${x}" y="${y}" width="${tw}" height="${th}" rx="5" style="fill:${MA[D.ma][2]}"/><rect x="${x+13}" y="${y+13}" width="${tw-26}" height="${th-26}" style="fill:var(--pano)"/>${[[0,0],[.5,0],[1,0],[0,1],[.5,1],[1,1]].map(q=>`<circle cx="${x+13+q[0]*(tw-26)}" cy="${y+13+q[1]*(th-26)}" r="6.5"/>`).join('')}</g>${co(cx,0,cx,y,da,cx+fs*.5,Math.max(y/2+fs*.35,fs))}${co(cx,y+th,cx,a*k,da,cx+fs*.5,Math.min(a*k-(a*k-y-th)/2+fs*.35,a*k-fs*.3))}${dl*k>fs*4.3?co(0,cy,x,cy,dl,x/2-fs*1.6,cy-fs*.5)+co(x+tw,cy,l*k,cy,dl,l*k-x/2-fs*1.6,cy-fs*.5):''}`}
pulsa('#tm',k=>{LU.t=k;plano()});$('#rl').oninput=e=>{LU.l=+e.target.value;plano()};$('#ra').oninput=e=>{LU.a=+e.target.value;plano()};
$('#gu').onclick=()=>{L={...LU};guarda('changas-l',L);C.length?pedido():aviso('Medidas guardadas. Van con tu pedido.')};
let ta=0;function aviso(t){const o=$('#to');o.textContent=t;o.classList.add('y');clearTimeout(ta);ta=setTimeout(()=>o.classList.remove('y'),2600)}

// --- pedido
const pone=()=>{if(C.length>8)C=C.slice(-8);guarda('changas-c',C);$('#nc').textContent=C.length||''};
const nom=x=>'Mesa '+QM[x.m][1],det=x=>[`madera ${MA[x.ma][0].toLowerCase()}`,`paño ${PA[x.p][0].toLowerCase()}`,x.n&&`dice “${x.n}”`,x.im&&'con mi imagen estampada',x.c].filter(Boolean).join(', ');
function suma(x,f,m){C.push(x);pone();if(!AN)return pedido();const e=$('#em'),i=$('#ef');i.src=f;i.className=x.d3?'tr':'';$('#em p').textContent=m;e.hidden=false;const fin=()=>{if(e.hidden)return;clearTimeout(r);e.hidden=true;pedido()},r=setTimeout(fin,3500);e.onclick=fin}
let quien='',ciu='',dev='si',med=L?L.t:'no';
function mensaje(){const M=["Hola Changa's Pool! Quiero pedir precio:"];C.forEach(x=>M.push(`- ${nom(x)}: ${det(x)}`));M.push('',med=='no'?'La medida no la tengo clara, asesorame.':med=='otra'?'La quiero a medida, te paso el tamaño.':`Medida: ${ME[med][0]} cm.`,dev=='si'?'Con devolución de bolas.':'Con bolsas en las troneras.');if(L)M.push(`Mi lugar mide ${m1(L.l)} x ${m1(L.a)}.`);M.push(ciu?`Es para ${ciu}. ¿Cuánto sale con el envío?`:'¿Cuánto sale y cuánto es el envío?');if(C.some(x=>x.im))M.push('Ahora te mando la imagen para el paño.');if(quien)M.push(quien);return M.join('\n')}
function pedido(){const g=$('#dp');if(!C.length){$('#dc').innerHTML='<div class="dh"><h2>Tu pedido</h2><button class="ce" data-x>Cerrar</button></div><p>Todavía no agregaste ninguna mesa. Armá la tuya o elegí un modelo de las fotos.</p><button class="bt" data-x style="justify-self:start">Ver las mesas</button>';g.open||g.showModal();return}
 $('#dc').innerHTML=`<div class="dh"><h2>Tu pedido</h2><button class="ce" data-x>Cerrar</button></div><div>${C.map((x,n)=>`<div class="li${x.d3?' d3':''}"><img src="${esc(x.f||'img/mesa.webp')}" alt=""><div><b>${nom(x)}</b><p>${esc(det(x))}</p>${x.d3?'':`<button class="ln" data-ed="${n}">Cambiar</button>`}</div><div><b>A confirmar</b><button class="ln" data-q="${n}" aria-label="Quitar ${nom(x)}">Quitar</button></div></div>`).join('')}</div>
 <div><p class="le">Medida, en centímetros</p><div class="op" id="cm">${[...Object.entries(ME).map(([k,v])=>[k,v[0]]),['otra','A medida'],['no','No sé']].map(([k,n])=>`<button data-med="${k}">${n}</button>`).join('')}</div></div>
 <div><p class="le">Las bolas que entran</p><div class="op" id="cd"><button data-dev="si">Vuelven a un extremo</button><button data-dev="no">Quedan en la bolsa</button></div></div>
 <div class="c2c"><label>Tu localidad<input id="ci" autocomplete="address-level2" maxlength="50"></label><label>Tu nombre<input id="qn" autocomplete="given-name" maxlength="40"></label></div>
 <p class="le" style="margin:0">Así le llega a la fábrica</p><div id="ms"></div><button class="bt" id="cp">Copiar el mensaje</button><p class="nt">Se manda por WhatsApp al 11 2743-4314. La mesa se confirma cuando te pasan el precio.</p>`;
 $('#qn').value=quien;$('#ci').value=ciu;ve();g.open||g.showModal()}
function ve(){$('#ms').textContent=mensaje();$$('#cm button').forEach(b=>b.setAttribute('aria-pressed',b.dataset.med==med));$$('#cd button').forEach(b=>b.setAttribute('aria-pressed',b.dataset.dev==dev))}
$('#dp').oninput=e=>{const t=e.target;if(t.id=='qn')quien=t.value.trim();if(t.id=='ci')ciu=t.value.trim();ve()};
$('#dp').onclick=async e=>{if(e.target.id=='dp')return $('#dp').close();const b=e.target.closest('button');if(!b)return;const d=b.dataset;if('x' in d)$('#dp').close();else if(d.q){C.splice(+d.q,1);pone();pedido()}else if(d.ed){const x=C[+d.ed];$('#dp').close();ficha(x.m,x)}else if(d.med){med=d.med;ve()}else if(d.dev){dev=d.dev;ve()}else if(b.id=='cp'){try{await navigator.clipboard.writeText(mensaje());b.textContent='Mensaje copiado'}catch(_){const r=document.createRange();r.selectNodeContents($('#ms'));getSelection().removeAllRanges();getSelection().addRange(r);b.textContent='Mensaje seleccionado, copialo'}}};
$('#abre').onclick=pedido;
pinta();plano();pone();$$('#mo button').forEach(b=>b.setAttribute('aria-pressed',b.dataset.m=='pool'));tresD();
