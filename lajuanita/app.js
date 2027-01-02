const $=(s,c=document)=>c.querySelector(s),$$=(s,c=document)=>[...c.querySelectorAll(s)],R=document.documentElement;
const QUI=matchMedia('(prefers-reduced-motion:reduce)').matches&&!/animada/.test(location.search);if(QUI)R.classList.add('q');
const pes=n=>'$'+n.toLocaleString('es-AR'),cap=s=>s?s[0].toUpperCase()+s.slice(1):'',esp=ms=>new Promise(r=>setTimeout(r,QUI?0:ms));
const CAR='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 4h2.4l2.3 11h10.2l2-8H6.3"/><circle cx="9" cy="19" r="1.4"/><circle cx="17" cy="19" r="1.4"/></svg>';
const pro=k=>PRO.find(p=>p.k==k),M=Object.assign({ala:'Media',cm:56},JSON.parse(sessionStorage.getItem('ljm')||'{}')),talle=()=>TALLES.find(t=>M.cm<=t[2])[0];
let OK=!!M.ok;const guM=()=>sessionStorage.setItem('ljm',JSON.stringify(M));
const ALAS={Corta:6,Media:8,Ancha:10};
/* portada */
const im={},src=(c,p)=>`img/${c}-${p}.webp`,ella=$('.ella');
function carga(c,p){const q=c+p;if(!im[q]){const i=new Image;i.src=src(c,p);i.alt='';ella.append(i);im[q]=i.decode().then(()=>i,()=>i)}return im[q]}
let act=-1,quiero=0,ocup=false,vis=null;
function rot(i){const c=COL[i],p=pro(c.k);$('.nom h2').textContent=c.n;$('.nom p').textContent=pes(p.p)+', '+p.t;$$('.sel .puntos button').forEach((b,j)=>b.setAttribute('aria-pressed',j==i));const b=$$('.sel .puntos button')[i],t=b.parentNode;if(t.scrollWidth>t.clientWidth)t.scrollTo({left:b.offsetLeft-t.clientWidth/2+22,behavior:QUI?'auto':'smooth'})}
function tinta(i){const c=COL[i];R.style.setProperty('--b',c.b);R.style.setProperty('--t',c.t)}
async function ver(i){await carga(COL[i].id,'a');return im}
function pone(el,ms){if(el===vis)return Promise.resolve();const v=vis;vis=el;ella.append(el);const o={duration:QUI?1:ms,easing:'ease-out',fill:'forwards'};el.getAnimations().forEach(a=>a.cancel());const a=el.animate([{opacity:0},{opacity:1}],o);return a.finished.then(()=>{el.style.opacity=1;a.cancel();if(v&&v!==vis)v.style.opacity=0},()=>{})}
async function corre(){if(ocup)return;ocup=true;while(act!==quiero){const i=quiero,c=COL[i],pri=act<0;rot(i);const [a,b]=await Promise.all([carga(c.id,'a'),carga(c.id,'b')]);if(quiero!==i)continue;
if(pri){tinta(i);$('.fon').style.background=c.b;await pone(a,500)}else{const o=$('.ola');o.style.background=c.b;tinta(i);const w=o.animate([{clipPath:'circle(0 at 50% 22%)'},{clipPath:'circle(120% at 50% 22%)'}],{duration:QUI?1:620,easing:'cubic-bezier(.45,0,.3,1)',fill:'forwards'});w.finished.then(()=>{$('.fon').style.background=c.b;w.cancel()},()=>{});await pone(b,170);await Promise.all([w.finished,esp(430)]);if(quiero===i)await pone(a,210)}
act=i;[1,2,-1].forEach(d=>{const n=COL[i+d];if(n){carga(n.id,'a');carga(n.id,'b')}})}ocup=false}
const sec=$('#color'),paso=()=>innerHeight*.26;
function lee(){const y=scrollY-sec.offsetTop;const n=Math.max(0,Math.min(COL.length-1,Math.floor(y/paso()+.35)));if(n!==quiero||act<0){quiero=n;rot(n);corre();if(!tocado)prob(n)}}
let tocado=false;addEventListener('scroll',lee,{passive:true});
function irColor(i){scrollTo({top:sec.offsetTop+i*paso()+4,behavior:'instant'});lee()}
$('.sel .puntos').innerHTML=COL.map(c=>`<button style="--c:${c.f}" aria-label="${c.n}" title="${c.n}"></button>`).join('');$$('.sel .puntos button').forEach((b,i)=>b.onclick=()=>irColor(i));
$('#eleg').onclick=()=>ficha(COL[quiero].k);$('#enfoto').onclick=()=>{$('#probar').scrollIntoView()};
/* probar en la foto */
const PRB=COL.filter(c=>!['crudo','arena'].includes(c.id)),som=$('.som'),esc=$('.esc'),S={x:.5,y:.37,w:74,r:0,i:0};
function pinta(){const W=esc.clientWidth,H=esc.clientHeight,w=Math.min(W,H)*S.w/100,h=w*(som.naturalHeight/som.naturalWidth||.4);som.style.width=w+'px';som.style.transform=`translate(${S.x*W-w/2}px,${S.y*H-h}px) rotate(${S.r}deg)`}
function prob(n,c){const id=c||COL[n].id,j=PRB.findIndex(x=>x.id==id);if(j<0)return;S.i=j;som.src=`img/h-${id}.webp`;som.decode().then(pinta,()=>{});$$('.p2 button').forEach((b,k)=>b.setAttribute('aria-pressed',k==j));const p=pro(PRB[j].k);$('#llevar').textContent='Elegir el '+p.n.toLowerCase()+', '+pes(p.p)}
$('.p2').innerHTML=PRB.map(c=>`<button style="--c:${c.f}" aria-label="${c.n}" title="${c.n}"></button>`).join('');$$('.p2 button').forEach((b,i)=>b.onclick=()=>{tocado=true;prob(0,PRB[i].id);const c=PRB[i];const s=$('#probar');s.style.setProperty('--b',c.b);s.style.setProperty('--t',c.t)});
let ag=null;som.onpointerdown=e=>{e.preventDefault();som.setPointerCapture(e.pointerId);ag=[e.clientX,e.clientY,S.x,S.y]};som.onpointermove=e=>{if(!ag)return;S.x=Math.max(.05,Math.min(.95,ag[2]+(e.clientX-ag[0])/esc.clientWidth));S.y=Math.max(.1,Math.min(1,ag[3]+(e.clientY-ag[1])/esc.clientHeight));pinta()};som.onpointerup=som.onpointercancel=()=>ag=null;
$('#tam').oninput=e=>{S.w=+e.target.value;pinta()};$('#inc').oninput=e=>{S.r=+e.target.value;pinta()};
$('#fot').onchange=e=>{const f=e.target.files[0];if(!f)return;const i=$('.foto');i.onload=()=>{i.hidden=false;$('.ova').hidden=true;$('.ova').style.display='none';$('.pis').textContent='';$('#guardar').hidden=false;$('.sub span').textContent='Cambiar la foto';pinta()};i.onerror=()=>{$('.pis').textContent='No pudimos abrir esa foto. Probá con otra.'};i.src=URL.createObjectURL(f)};
$('#guardar').onclick=()=>{const W=esc.clientWidth,H=esc.clientHeight,k=2,c=document.createElement('canvas');c.width=W*k;c.height=H*k;const g=c.getContext('2d'),f=$('.foto'),z=Math.max(W/f.naturalWidth,H/f.naturalHeight)*k;g.drawImage(f,(W*k-f.naturalWidth*z)/2,(H*k-f.naturalHeight*z)*.3,f.naturalWidth*z,f.naturalHeight*z);const w=som.offsetWidth*k,h=w*som.naturalHeight/som.naturalWidth;g.translate(S.x*W*k,S.y*H*k-h/2);g.rotate(S.r*Math.PI/180);g.drawImage(som,-w/2,-h/2,w,h);const a=document.createElement('a');a.download='mi-sombrero.jpg';a.href=c.toDataURL('image/jpeg',.9);a.click()};
$('#llevar').onclick=()=>ficha(PRB[S.i].k);addEventListener('resize',()=>{pinta();lee()});
/* medida */
function dib(){const A=ALAS[M.ala],e=(16.5+2*A)/36.5;$('.va').style.transform=`scale(${e})`;$('.anc').style.width=96*e+'%';$('.anc span').textContent=`unos ${Math.round(M.cm/Math.PI+2*A)} cm`;
$('#exa').textContent=({Corta:'La más fácil de llevar todos los días.',Media:'La del medio: da sombra y no molesta.',Ancha:'La que más sombra da y la que más se nota.'})[M.ala]}
$('#alas').innerHTML=Object.entries(ALAS).map(([n,c])=>`<button data-a="${n}">${n}<small>${c} cm</small></button>`).join('');
$('.reg').innerHTML=Array.from({length:17},(_,i)=>`<span>${50+i}</span>`).join('');
function med(){$$('#alas button').forEach(b=>b.setAttribute('aria-pressed',b.dataset.a==M.ala));$('#tl').textContent=talle();$('#tc').textContent=M.cm+' cm';$('#cm').value=M.cm;$('.reg').style.transform=`translateX(${-(M.cm-50)*74}px)`;dib();guM()}
$('#alas').onclick=e=>{const b=e.target.closest('button');if(b){M.ala=b.dataset.a;M.ok=1;med()}};$('#cm').oninput=e=>{M.cm=+e.target.value;M.ok=1;med()};$('#usar').onclick=()=>{M.ok=1;guM();$('#sombreros').scrollIntoView()};
/* lista */
const CAT=[['c','Clásicos'],['d','Con detalles'],['w','Cowboy'],['f','De fibra y pilusos'],['a','Accesorios']];let cat='c',todo=false;
const nom=p=>p.c=='c'?'Clásico '+p.n.toLowerCase():p.n;
function lista(){const L=PRO.filter(p=>p.c==cat),n=todo?99:(innerWidth>1100||innerWidth<=800?12:12);$('.gri').innerHTML=L.slice(0,n).map(p=>`<article class="it"><button class="im" data-k="${p.k}" aria-label="Ver ${nom(p)}"><img src="img/p${p.k}-${p.f[0]}.webp" loading="lazy" alt="${nom(p)}">${p.f[1]!=null?`<img src="img/p${p.k}-${p.f[1]}.webp" loading="lazy" alt="">`:''}</button><h3>${nom(p)}</h3><p>${cap(p.t)}</p><div class="pie"><b>${pes(p.p)}</b><button class="mas" data-k="${p.k}" aria-label="Sumar ${nom(p)}">${CAR}</button></div></article>`).join('')+(L.length>n?`<button class="bt osc" id="mas">Ver los ${L.length} ${CAT.find(c=>c[0]==cat)[1].toLowerCase()}</button>`:'');$$('.fil button').forEach((b,i)=>b.setAttribute('aria-pressed',CAT[i][0]==cat))}
$('.fil').innerHTML=CAT.map(c=>`<button>${c[1]}</button>`).join('');$$('.fil button').forEach((b,i)=>b.onclick=()=>{cat=CAT[i][0];todo=false;lista()});
$('.gri').onclick=e=>{if(e.target.closest('#mas')){todo=true;return lista()}const b=e.target.closest('[data-k]');if(!b)return;const p=pro(b.dataset.k);if(b.classList.contains('mas')&&!p.a.length&&p.c!='w')sumar(p,'');else ficha(p.k)};
/* ficha */
const F=$('#ficha');function ficha(k){const p=pro(k),fi=p.a.length,st={ala:p.a.includes(M.ala)?M.ala:p.a[p.a.length-1],t:M.ok?talle():''};
$('.ff').innerHTML=p.f.map(j=>`<img src="img/p${k}-${j}.webp" alt="${nom(p)}">`).join('');
const d=()=>{$('.fd').innerHTML=`<h2>${nom(p)}</h2><p class="d">${cap(p.t)}${fi?'. Lana merino, hecho a mano.':''}</p><p class="pr">${pes(p.p)}</p><p>Hasta 12 cuotas con tarjeta</p><div class="mini">${p.f.length>1?p.f.map((j,i)=>`<button aria-label="Foto ${i+1}" aria-pressed="${!i}"><img src="img/p${k}-${j}.webp" alt=""></button>`).join(''):''}</div>${fi?`<h3>Ala</h3><div class="ops aa">${Object.entries(ALAS).map(([n,c])=>`<button data-a="${n}" aria-pressed="${st.ala==n}" ${p.a.includes(n)?'':'disabled'}>${n}<small>${c} cm</small></button>`).join('')}</div><h3>Talle</h3><div class="ops t6">${TALLES.map(t=>`<button data-t="${t[0]}" aria-pressed="${st.t==t[0]}">${t[0]}<small>${t[1]==t[2]?t[1]:t[1]+'-'+(t[2]%100)}</small></button>`).join('')}</div><p class="d">${PARCIAL[k]?'Quedan algunos talles, te confirmamos el tuyo.':'El número es el contorno de tu cabeza, en centímetros.'}</p>`:''}<button class="bt osc" id="sum">${CAR}<span>${fi&&!st.t?'Elegí tu talle':'Sumar a mi compra'}</span></button>${fi?'<p>Viene en su caja sombrerera, sin cargo.</p>':''}`;
$$('.mini button').forEach((b,i)=>b.onclick=()=>{$('.ff').scrollTo({left:i*$('.ff').clientWidth,behavior:'instant'});$$('.mini button').forEach((x,j)=>x.setAttribute('aria-pressed',i==j))});
$$('.aa button').forEach(b=>b.onclick=()=>{st.ala=b.dataset.a;d()});$$('.t6 button').forEach(b=>b.onclick=()=>{st.t=b.dataset.t;d()});
$('#sum').onclick=()=>{if(fi&&!st.t){$('.t6').scrollIntoView({block:'center'});$('.t6').animate([{transform:'translateX(0)'},{transform:'translateX(-6px)'},{transform:'translateX(6px)'},{transform:'none'}],300);return}F.close();sumar(p,fi?`Ala ${st.ala.toLowerCase()}, ${ALAS[st.ala]} cm. Talle ${st.t}`:'')}};d();if(!F.open)F.showModal();F.scrollTop=0;$('.ff').scrollLeft=0}
/* compra */
let B=JSON.parse(sessionStorage.getItem('ljb')||'[]');const gu=()=>{sessionStorage.setItem('ljb',JSON.stringify(B));$('#ab b').textContent=B.length};gu();
let emp=false;async function sumar(p,d){if(emp)return;B.push({k:p.k,d});gu();emp=true;const E=$('#emp'),fi=p.a.length,c=p.co,hay=fi&&!['crudo','arena','vison'].includes(c);if(fi){$('.sb').src=hay&&p.c=='c'?`img/h-${c}.webp`:`img/h-${hay?c:'camel'}.webp`}
if(fi&&(hay)){await $('.sb').decode().catch(()=>{});E.hidden=false;E.offsetWidth;E.classList.add('v');$('.cj').classList.add('an');await esp(2050);E.classList.remove('v');await esp(250);E.hidden=true;$('.cj').classList.remove('an')}emp=false;compra()}
function compra(){const c=$('#car .cuerpo');c.innerHTML='<h2>Tu compra</h2>'+(B.length?B.map((x,i)=>{const p=pro(x.k);return`<div class="li"><img src="img/p${p.k}-${p.f[0]}.webp" alt=""><div><h3>${nom(p)}</h3><p>${x.d||cap(p.t)}</p>${p.a.length?'<p>Con su caja, sin cargo</p>':''}<button data-i="${i}">Sacar</button></div><b>${pes(p.p)}</b></div>`}).join('')+`<div class="tot"><span>Total</span><span>${pes(B.reduce((s,x)=>s+pro(x.k).p,0))}</span></div><p>Hasta 12 cuotas con tarjeta. Envíos a todo el país o retiro por el taller de Recoleta.</p><button class="bt osc" id="ini">Iniciar compra</button><p id="fin" role="status"></p>`:'<p>Todavía no sumaste nada.</p><button class="bt osc" id="vol">Ver sombreros</button>');
$$('[data-i]',c).forEach(b=>b.onclick=()=>{B.splice(+b.dataset.i,1);gu();compra()});const v=$('#vol');if(v)v.onclick=()=>{$('#car').close();$('#sombreros').scrollIntoView()};const n=$('#ini');if(n)n.onclick=()=>{$('#fin').textContent='Esto es una propuesta: en la tienda publicada, acá seguís con tus datos, el envío y el pago.'};if(!$('#car').open)$('#car').showModal()}
$('#ab').onclick=compra;
$$('[data-q]').forEach(b=>b.onclick=()=>{const m=`Hola! Quiero consultar por ${b.dataset.q}.\nMe llamo \nMe queda bien ir `;$('#pre .cuerpo').innerHTML=`<h2>Escribile a Stephanie</h2><p>Este es el mensaje para mandarle por WhatsApp al 11 2347-4362.</p><div class="globo">${m}</div><button class="bt osc" id="cop">Copiar el mensaje</button>`;$('#cop').onclick=async e=>{try{await navigator.clipboard.writeText(m);e.target.textContent='Copiado'}catch{e.target.textContent='Mantené apretado el texto para copiarlo'}};$('#pre').showModal()});
$$('dialog').forEach(d=>{$('.x',d).onclick=()=>d.close();d.onclick=e=>{if(e.target===d)d.close()}});
med();lista();prob(0);lee();
