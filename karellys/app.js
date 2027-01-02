'use strict';
const $=(s,e=document)=>e.querySelector(s),$$=(s,e=document)=>[...e.querySelectorAll(s)],RA=document.documentElement,AN=RA.classList.contains('an');
const plata=n=>'$'+n.toLocaleString('es-AR'),CAR='<svg viewBox="0 0 24 24"><path d="M3 4h2.4l2.3 11h10l2-8H6.3"/><circle cx="9" cy="19.5" r="1.4"/><circle cx="16.5" cy="19.5" r="1.4"/></svg>',esc=s=>s.replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const QT=Object.fromEntries(TO.map(t=>[t[0],t])),QM=Object.fromEntries(ME.map(t=>[t[0],t])),QR=Object.fromEntries([...RE,CB].map(t=>[t[0],t]));
const lee=(k,d)=>{try{return JSON.parse(localStorage.getItem(k))||d}catch(e){return d}},guarda=(k,v)=>{try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}};
let C=lee('karellys-c',[]).filter(x=>x&&(x.t=='mia'&&FO[x.d.f]&&CO[x.d.c]&&LE[x.d.l]||x.t=='foto'&&QT[x.i]||x.t=='mesa'&&QM[x.i]||x.t=='re'&&QR[x.i])),dia=lee('karellys-d','');

// --- portada
let D={f:'corazon',c:'rosa',l:'bordo',fr:'',a:['monios']},T=null,listo=false;
const est=()=>({...FO[D.f][2],crema:CO[D.c][1],metal:D.c=='plata'?1:0,cinta:LE[D.l][1],letra:LE[D.l][1],frase:D.fr||'Feliz cumple',deco:Object.fromEntries(Object.keys(AD).map(k=>[k,D.a.includes(k)?1:0]))});
$('#mia').innerHTML=CAR+'Pedir esta torta';
$('#fo').innerHTML=Object.entries(FO).map(([k,[n,s]])=>`<button data-k="${k}">${n}${s=='a medida'?'':`<small>${s}</small>`}</button>`).join('');
$('#co').innerHTML=Object.entries(CO).map(([k,[n,c]])=>`<button data-k="${k}" style="--c:${c}" aria-label="${n}" title="${n}"></button>`).join('');
$('#le').innerHTML=Object.entries(LE).map(([k,[n,c]])=>`<button data-k="${k}" style="--c:${c}" aria-label="Letras y moños ${n.toLowerCase()}" title="${n}"></button>`).join('');
$('#ad').innerHTML=Object.entries(AD).map(([k,n])=>`<button data-k="${k}">${n}</button>`).join('');
function pinta(){const p=(s,f)=>$$(s+' button').forEach(b=>b.setAttribute('aria-pressed',f(b.dataset.k)));p('#fo',k=>k==D.f);p('#co',k=>k==D.c);p('#le',k=>k==D.l);p('#ad',k=>D.a.includes(k));$('#nco').textContent=CO[D.c][0].toLowerCase();$('.he').style.setProperty('--f',CO[D.c][2]);if($('#fra').value!=D.fr)$('#fra').value=D.fr}
function aplica(v){pinta();T&&T.poner(est(),AN?v||0:0)}
$('#fo').onclick=e=>{const b=e.target.closest('button');if(b&&D.f!=b.dataset.k){D.f=b.dataset.k;aplica(1.9);T&&T.frente()}};
$('#co').onclick=e=>{const b=e.target.closest('button');if(b){D.c=b.dataset.k;if(D.l==D.c||D.c=='bordo'&&D.l=='bordo'||D.c=='marfil'&&D.l=='blanco'||D.c=='rojo'&&D.l=='bordo')D.l=D.c=='marfil'||D.c=='rosa'?'bordo':'blanco';aplica()}};
$('#le').onclick=e=>{const b=e.target.closest('button');if(b){D.l=b.dataset.k;aplica();T&&T.frente()}};
$('#ad').onclick=e=>{const b=e.target.closest('button');if(b){const k=b.dataset.k;D.a=D.a.includes(k)?D.a.filter(x=>x!=k):[...D.a,k];aplica()}};
$('#fra').oninput=e=>{D.fr=e.target.value.replace(/\s+/g,' ').trimStart();T&&T.poner({frase:D.fr||'Feliz cumple'});T&&T.frente()};$('#fra').onkeydown=e=>{if(e.key=='Enter')e.target.blur()};
$('#otra').onclick=()=>{if(T){AN?T.decorar(1.25):T.final();if(innerWidth<821)$('.lz').scrollIntoView({block:'center'})}};
const tab=n=>{$$('#tabs button').forEach(b=>b.setAttribute('aria-selected',b.dataset.t==n));$$('fieldset').forEach(f=>f.classList.toggle('y',f.dataset.f==n))};$('#tabs').onclick=e=>{const b=e.target.closest('button');b&&tab(b.dataset.t)};tab(0);
const ce=()=>innerWidth<821;
function marco(w,h){return ce()?{x:w*.5,y:h*(D.f=='pisos'?.6:.5),d:Math.min(w*1.12,h*(D.f=='pisos'?.98:1.16))}:{x:w*.715,y:h*(D.f=='pisos'?.59:.48),d:Math.min(w*.56,h*(D.f=='pisos'?.93:1.12))}}
async function tresD(){try{await Promise.all([document.fonts.load('700 100px Caveat','Feliz cumple'),new Promise((s,n)=>{const j=document.createElement('script');j.src='t/torta.js?v=3';j.onload=s;j.onerror=n;document.head.append(j)})]);
  T=crearTorta($('#cv'),{logo:'img/logo-t.webp',marco,dpr:ce()?2:1.5});T.poner(est(),0);T.medir();let w=innerWidth;new ResizeObserver(()=>{T.medir()}).observe($('.lz'));
  T.calentar();await new Promise(r=>setTimeout(r,60));if(AN&&scrollY<innerHeight*.6)T.decorar(1);else T.final();RA.classList.add('g3');
  new IntersectionObserver(e=>e[0].isIntersecting?T.seguir():T.parar()).observe($('.lz'))}catch(e){T=null;RA.classList.add('sin3');console.warn('sin 3D')}
  listo=true;RA.classList.add('ok')}
const nomMia=d=>`Torta ${FO[d.f][0].toLowerCase()} ${d.c=='plata'?'plateada':'color '+CO[d.c][0].toLowerCase()}`,detMia=d=>[FO[d.f][1]=='a medida'?'tamaño a definir':FO[d.f][1],d.fr&&`dice “${d.fr}”`,(d.fr||d.a.includes('monios'))&&`${[d.fr&&'letras',d.a.includes('monios')&&'moños'].filter(Boolean).join(' y ')} en ${LE[d.l][0].toLowerCase()}`,d.a.filter(k=>k!='monios').map(k=>AD[k].toLowerCase()).join(' y ')].filter(Boolean).join(', ');
$('#mia').onclick=()=>{let f='img/torta.webp';if(T){const g=!D.fr;if(g)T.poner({frase:''});f=T.foto(420);if(g)T.poner({frase:'Feliz cumple'})}suma({t:'mia',d:JSON.parse(JSON.stringify(D)),f},f,'Tu torta, lista para pedir')};

// --- tortas del taller
let gt='v';
$('#gt').innerHTML=Object.entries(GT).map(([k,n])=>`<button data-k="${k}">${n}<small>${TO.filter(t=>t[3]==k).length}</small></button>`).join('');
function grilla(){const L=TO.filter(t=>t[3]==gt);$$('#gt button').forEach(b=>b.setAttribute('aria-pressed',b.dataset.k==gt));
 $('#gr').innerHTML=L.map(([i,n,d])=>`<article><button class="ft" data-ver="${i}" aria-label="Ver ${n}"><img src="p/${i}.webp" alt="${n}: ${d}" loading="lazy" width="580" height="716"></button><h3>${n}</h3><p>${d}</p><button class="ln" data-ver="${i}">Quiero una así</button></article>`).join('')}
$('#gt').onclick=e=>{const b=e.target.closest('button');if(b){gt=b.dataset.k;grilla()}};
document.addEventListener('click',e=>{const b=e.target.closest('[data-ver]');if(b)ficha(b.dataset.ver);const m=e.target.closest('[data-me]');if(m)suma({t:'mesa',i:m.dataset.me},`p/${m.dataset.me}.webp`,QM[m.dataset.me][1]+', en tu pedido');const r=e.target.closest('[data-re]');if(r)recetario(r.dataset.re)});
let F=null;
function ficha(i,x){const[,n,d,,s,p]=QT[i];F={i,s:x?x.s:s[0],x};$('#fc').innerHTML=`<div class="f2"><img src="p/${i}.webp" alt="${n}"><div><div class="dh"><h2>${n}</h2><button class="ce" data-x>Cerrar</button></div><p>${d}.</p><div><p style="font-weight:600;margin-bottom:6px">Tamaño</p><div class="op" id="ta">${s.map(k=>`<button data-s="${k}" aria-pressed="${k==F.s}">${k}</button>`).join('')}</div></div><label>¿Qué le cambiarías?<textarea id="ca" maxlength="200" placeholder="El color, la frase, las flores"></textarea></label><p class="nt"><b>Precio a confirmar:</b> depende del diseño y de la fecha.</p><button class="bt" id="qa">${CAR}${x?'Guardar los cambios':'Agregar al pedido'}</button>${p?'<button class="ln" id="pr3">Diseñar una parecida en 3D</button>':''}</div></div>`;if(x)$('#ca').value=x.c||'';const g=$('#fi');g.open||g.showModal();g.scrollTop=0}
$('#fi').onclick=e=>{if(e.target.id=='fi')return $('#fi').close();const b=e.target.closest('button');if(!b)return;if('x' in b.dataset)return $('#fi').close();
 if(b.dataset.s){F.s=b.dataset.s;$$('#ta button').forEach(k=>k.setAttribute('aria-pressed',k==b))}
 if(b.id=='qa'){const c=$('#ca').value.trim();$('#fi').close();if(F.x){F.x.s=F.s;F.x.c=c;pone();pedido()}else suma({t:'foto',i:F.i,s:F.s,c},`p/${F.i}.webp`,QT[F.i][1]+', en tu pedido')}
 if(b.id=='pr3'){const[f,c,l,fr,a]=QT[F.i][5];D={f,c,l,fr,a:[...a]};$('#fi').close();scrollTo({top:0});aplica();T&&(AN?T.decorar(1.25):T.final())}};

$('#me').innerHTML=ME.map(([i,n,d])=>`<article><img src="p/${i}.webp" alt="${n}" loading="lazy"><div><h3>${n}</h3><p>${d}</p><button class="bt" data-me="${i}" aria-label="Agregar ${n}">${CAR}Agregar</button></div></article>`).join('');
$('#rg').innerHTML=RE.map(([i,n,d,p,a])=>`<article><div class="tpa"><img src="p/${i}.webp" alt="${n}" loading="lazy"></div><h3>${n}</h3><p>${d}</p><p class="x">${plata(p)}<s>${plata(a)}</s></p><button class="bt sec" data-re="${i}" aria-label="Agregar ${n}">${CAR}Agregar</button></article>`).join('');
$('#cbl').innerHTML=['e1','e2','e3','e5','curso'].map(i=>`<li><span>${QR[i][1]}</span><span>${plata(QR[i][3])}</span></li>`).join('');$('.ct .bt').innerHTML=CAR+'Agregar el combo';
new IntersectionObserver((e,o)=>{if(e[0].isIntersecting){$('#ab').classList.add('y');o.disconnect()}},{threshold:.35}).observe($('#ab'));
function recetario(i){if(C.some(x=>x.t=='re'&&x.i==i))return aviso('Ya está en tu pedido');const en=['e1','e2','e3','e5','curso'];if(i=='combo')C=C.filter(x=>!(x.t=='re'&&en.includes(x.i)));else if(en.includes(i)&&C.some(x=>x.i=='combo'))return aviso('Ya viene en el combo de tu pedido');C.push({t:'re',i});pone();aviso(QR[i][1]+', en tu pedido')}
let ta=0;function aviso(t){const o=$('#to');o.textContent=t;o.classList.add('y');clearTimeout(ta);ta=setTimeout(()=>o.classList.remove('y'),2400)}

// --- fecha
const hoy=()=>{const d=new Date;return new Date(d.getFullYear(),d.getMonth(),d.getDate())},iso=d=>`${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,'0')}-${String(d.getDate()).padStart(2,'0')}`,fec=s=>{const[a,m,d]=s.split('-').map(Number);return new Date(a,m-1,d)};
if(dia&&fec(dia)<hoy())dia='';
function fecha(v){dia=v&&fec(v)>=hoy()?v:'';guarda('karellys-d',dia);$('#dia').value=dia;const n=dia?Math.round((fec(dia)-hoy())/864e5):-1;$('#fal').textContent=!dia?'Poné la fecha y queda anotada en tu pedido.':n==0?'Es para hoy: preguntá primero si llegan.':n<4?`${n==1?'Falta 1 día':`Faltan ${n} días`}: es de último momento, preguntá primero si llegan.`:`Faltan ${n} días. Ya quedó anotada en tu pedido.`}
$('#dia').min=iso(hoy());$('#dia').onchange=e=>fecha(e.target.value);

// --- pedido
const pone=()=>{guarda('karellys-c',C);$('#nc').textContent=C.length||''};
const nom=x=>x.t=='mia'?nomMia(x.d):x.t=='foto'?QT[x.i][1]:x.t=='mesa'?QM[x.i][1]:QR[x.i][1],det=x=>x.t=='mia'?detMia(x.d):x.t=='foto'?[x.s=='A medida'?'tamaño a medida':x.s,x.c&&esc(x.c)].filter(Boolean).join('. '):x.t=='mesa'?'cantidad a definir':'digital';
function suma(x,f,m){C.push(x);pone();if(!AN)return pedido();const e=$('#em'),i=$('#ef');i.src=f;i.className=x.t=='mia'?'tr':'';$('#em p').textContent=m;e.hidden=false;const fin=()=>{if(e.hidden)return;clearTimeout(r);e.hidden=true;pedido()},r=setTimeout(fin,3600);e.onclick=fin}
let quien='',como='retiro',zona='';
function mensaje(){const a=C.filter(x=>x.t!='re'),r=C.filter(x=>x.t=='re'),tr=r.reduce((s,x)=>s+QR[x.i][3],0),L=["Hola Karelly's! Quiero pedir:"];const pl=s=>s.replace(/&quot;/g,'"').replace(/&lt;/g,'<').replace(/&gt;/g,'>').replace(/&amp;/g,'&');
 a.forEach(x=>L.push(`- ${nom(x)}${x.t=='foto'?' (la de la foto)':''}: ${pl(det(x))}`));r.forEach(x=>L.push(`- ${nom(x)}: ${plata(QR[x.i][3])}`));
 if(a.length){L.push('',dia?`Es para el ${fec(dia).toLocaleDateString('es-AR',{weekday:'long',day:'numeric',month:'long'})}.`:'La fecha te la paso por acá.');L.push(como=='retiro'?'La retiro por 49 y 26.':`Envío a ${zona||'mi casa'}.`)}
 if(r.length)L.push('',`${a.length?'Recetarios':'Total'}: ${plata(tr)}`);if(a.length)L.push(r.length?'¿Cuánto sale lo demás?':'¿Cuánto sale?');if(quien)L.push(quien);return L.join('\n')}
function pedido(){const g=$('#dp');if(!C.length){$('#dc').innerHTML='<div class="dh"><h2>Tu pedido</h2><button class="ce" data-x>Cerrar</button></div><p>Todavía no agregaste nada. Podés diseñar tu torta o elegir una de las fotos.</p><button class="bt" data-x style="justify-self:start">Ver las tortas</button>';g.open||g.showModal();return}
 const a=C.some(x=>x.t!='re'),tr=C.filter(x=>x.t=='re').reduce((s,x)=>s+QR[x.i][3],0);
 $('#dc').innerHTML=`<div class="dh"><h2>Tu pedido</h2><button class="ce" data-x>Cerrar</button></div><div>${C.map((x,n)=>`<div class="li ${x.t}"${x.t=='mia'?` style="--b:${CO[x.d.c][2]}"`:''}><img src="${x.t=='mia'?x.f:`p/${x.i=='combo'?'e1':x.i}.webp`}" alt=""><div><b>${nom(x)}</b><p>${det(x)}</p>${x.t=='foto'?`<button class="ln" data-ed="${n}">Cambiar</button>`:''}</div><div><b>${x.t=='re'?plata(QR[x.i][3]):'A confirmar'}</b><button class="ln" data-q="${n}" aria-label="Quitar ${nom(x)}">Quitar</button></div></div>`).join('')}</div>
 <p class="tot"><span>Total</span><b>${tr?plata(tr)+(a?' más lo que falta confirmar':''):'A confirmar'}</b></p>
 ${a?`<div class="c2c"><label>¿Para qué día?<input type="date" id="d2" min="${iso(hoy())}" value="${dia}"></label><label>Tu nombre<input id="qn" autocomplete="given-name" maxlength="40"></label></div><div class="op" id="cm"><button data-c="retiro">La retiro por 49 y 26</button><button data-c="envio">Que me la manden</button></div><input id="zo" placeholder="Barrio o calle, para calcular el envío" aria-label="Barrio o calle" maxlength="70">`:'<label style="font-weight:600;display:grid;gap:5px">Tu nombre<input id="qn" autocomplete="given-name" maxlength="40"></label>'}
 <p style="font-weight:600">Así le llega a Karen</p><div id="ms"></div><button class="bt" id="cp">Copiar el mensaje</button><p class="nt">Se manda por WhatsApp al 221 538 6442.${a?' Tu torta se confirma cuando Karen te pasa el precio.':''}</p>`;
 $('#qn').value=quien;ve();g.open||g.showModal()}
function ve(){$('#ms').textContent=mensaje();if($('#zo')){$('#zo').hidden=como!='envio';$('#zo').value!=zona&&($('#zo').value=zona);$$('#cm button').forEach(b=>b.setAttribute('aria-pressed',b.dataset.c==como))}}
$('#dp').oninput=e=>{const t=e.target;if(t.id=='qn')quien=t.value.trim();if(t.id=='zo')zona=t.value.trim();if(t.id=='d2')fecha(t.value);ve()};
$('#dp').onclick=async e=>{if(e.target.id=='dp')return $('#dp').close();const b=e.target.closest('button');if(!b)return;if('x' in b.dataset)$('#dp').close();else if(b.dataset.q){C.splice(+b.dataset.q,1);pone();pedido()}else if(b.dataset.ed){const x=C[+b.dataset.ed];$('#dp').close();ficha(x.i,x)}else if(b.dataset.c){como=b.dataset.c;ve()}else if(b.id=='cp'){try{await navigator.clipboard.writeText(mensaje());b.textContent='Mensaje copiado'}catch(_){const r=document.createRange();r.selectNodeContents($('#ms'));getSelection().removeAllRanges();getSelection().addRange(r);b.textContent='Mensaje seleccionado, copialo'}}};
$('#abre').onclick=pedido;
pinta();grilla();fecha(dia);pone();tresD();
