'use strict';
const $=(s,e=document)=>e.querySelector(s),$$=(s,e=document)=>[...e.querySelectorAll(s)],RA=document.documentElement,AN=RA.classList.contains('an');
const M=k=>MO.find(m=>m.k==k),A=k=>AC.find(a=>a[0]==k)||OT.find(a=>a[0]==k),X=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const IC='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M2 3h3l2.4 11.5h11L21 6.5H6"/><circle cx="9" cy="19" r="1.6"/><circle cx="17" cy="19" r="1.6"/></svg>';
const peso=m=>m.kt||m.kg+' kg';
let CC=[];try{CC=JSON.parse(localStorage.getItem('alucamp-c'))||[]}catch(e){}CC=CC.filter(x=>x&&(M(x.k)||A(x.k)));
/* ---------- portada ---------- */
const he=$('#he'),es=$('#esc'),S=Escena(es);let noche=null,an=0;
function acomoda(){const W=he.clientWidth;if(W<821){const h=he.getBoundingClientRect().top,t=$('.tx').getBoundingClientRect().bottom-h,u=W*.975/1150,H=Math.round(t+u*690+34);es.style.height=H+'px';he.style.setProperty('--hu',Math.round(u*690+46)+'px');S.mide(u,W*.987-1245*u,H-22,W,H)}
 else{const H=he.clientHeight;es.style.height='100%';const a=$('.iz').getBoundingClientRect().right+14,z=W*.978-a,u=Math.min(z/1142,H*.86/676);S.mide(u,a+(z-1142*u)/2-106*u,H-Math.max(30,H*.065),W,H)}}
const abre=t=>{S.E.t=t;S.E.n=noche==null?S.ss((t-.35)/.6)*(S.E.k=='cu'?0:1):noche;S.pone();$('#ar').value=Math.round(t*100);$('#ar').style.setProperty('--v',t*100+'%');const d=S.E.n>.5;$('#dn').textContent=d?'Ver de día':'Ver de noche'};
function anima(de,a,ms,f,fin){cancelAnimationFrame(an);if(!AN){f(a);fin&&fin();return}const t0=performance.now();(function p(t){const k=Math.min(1,(t-t0)/ms);f(de+(a-de)*k);k<1?an=requestAnimationFrame(p):fin&&fin()})(t0)}
function tipo(k,sin){S.tipo(k);$$('#qe button').forEach(b=>b.setAttribute('aria-pressed',b.dataset.k==k));const m=M(k);$('#al').textContent=k=='cu'?'Abrí el costado':'Abrilo vos';$('#qt').innerHTML=`<b>${peso(m)}</b> ${m.r}`;$('#ag').innerHTML=IC+'Pedir presupuesto';if(!sin){noche=null;anima(0,1,k=='cu'?900:2600,abre)}}
$('#qe').onclick=e=>{const b=e.target.closest('button');b&&tipo(b.dataset.k)};
$('#ar').oninput=e=>{cancelAnimationFrame(an);S.mueve(0);abre(e.target.value/100)};
$('#dn').onclick=()=>{const a=S.E.n>.5?0:1,d=S.E.n;cancelAnimationFrame(an);S.mueve(0);anima(d,a,700,v=>{noche=v;abre(S.E.t)})};
$('#ag').onclick=()=>suma(S.E.k);$('#vf').onclick=()=>ficha(S.E.k);
S.listo().then(()=>{tipo('cc',1);acomoda();RA.classList.add('ok');if(!AN){abre(1);return}abre(0);const de=-1500;
 // llega manejando, frena y abre
 anima(0,1,2500,k=>{const s=1-Math.pow(1-k,2.6);S.mueve(de*(1-s))},()=>{S.mueve(0);setTimeout(()=>S.E.t==0&&anima(0,1,3600,abre),350)})});
/* ---------- modelos ---------- */
const boton=(k,t='Pedir presupuesto')=>`<button class="bt" data-su="${k}">${IC}${t}</button>`;
function lista(l){$('#gr').innerHTML=MO.filter(m=>!l||m.l.includes(l)).map(m=>`<article><button class="fo1" data-ver="${m.k}" aria-label="Ver ${m.n}"><img src="p/${m.k}${m.h||0}.webp" alt="${m.n}" loading="lazy"><span><img src="img/pl-${m.k=='cc'?'cc0':m.k}.webp" alt="" loading="lazy"></span></button><div><h3>${m.n}</h3><p class="kg">${peso(m)}<small>${m.u}</small></p><p>${m.r}</p><div class="fi2">${boton(m.k)}<button class="ln" data-ver="${m.k}">Ver más</button></div></div></article>`).join('')}
$('#fl').onclick=e=>{const b=e.target.closest('button');if(!b)return;$$('#fl button').forEach(x=>x.setAttribute('aria-pressed',x==b));lista(b.dataset.l)};
/* ---------- peso ---------- */
function carga(){const c=+$('#pr').value,g=+$('#gr2').value;$('#po').textContent=c.toLocaleString('es-AR')+' kg';$('#go').textContent=g==1?'1 persona':g+' personas';$('#pr').style.setProperty('--v',(c-400)/9+'%');$('#gr2').style.setProperty('--v',(g-1)*25+'%');
 $('#pb').innerHTML=[['ct',60,'Carpa de techo XL'],['ca',150],['cc',200],['ai',350]].map(([k,p,n])=>{const q=c-g*75-p,W=Math.max(c,g*75+p);return`<button class="bp${q<0?' mal':''}" data-ver="${k}"><b>${n||M(k).n}</b><span class="br"><i class="i1" style="width:${g*75/W*100}%"></i><i class="i2" style="width:${p/W*100}%"></i><i class="i3" style="width:${Math.max(0,q)/W*100}%"></i></span><em>${q<0?`Te pasás por ${-q} kg`:`Te quedan ${q.toLocaleString('es-AR')} kg`}</em></button>`}).join('')+'<p class="le"><i class="i1"></i>Personas, 75 kg cada una <i class="i2"></i>El equipo <i class="i3"></i>Libre</p>'}
$('#pr').oninput=$('#gr2').oninput=carga;
/* ---------- accesorios ---------- */
const tiene=k=>CC.some(x=>x.k==k);
function acc(){$('#gx').innerHTML=AC.map(a=>`<article><img src="p/x-${a[0]}.webp" alt="${a[1]}" loading="lazy"><h3>${a[1]}</h3><p>${a[2]}</p><button class="b2" data-ac="${a[0]}" aria-pressed="${tiene(a[0])}">${tiene(a[0])?'Agregado':IC+'Agregar'}</button></article>`).join('');$('#ot').innerHTML=OT.map(a=>`<button data-ac="${a[0]}" aria-pressed="${tiene(a[0])}">${a[1]}</button>`).join('')}
$('#accesorios').onclick=e=>{const b=e.target.closest('[data-ac]');if(!b)return;const k=b.dataset.ac;tiene(k)?CC=CC.filter(x=>x.k!=k):CC.push({k});guarda();acc();const n=$(`#accesorios [data-ac="${k}"]`);n.focus({preventScroll:true})};
$('#aike [data-su]').innerHTML=IC+'Pedir presupuesto';
/* ---------- ficha ---------- */
const df=$('#df'),dc=$('#dc');
function ficha(k){const m=M(k);df.innerHTML=`<div class="dg"><div class="fv"><img id="fg" src="p/${k}0.webp" alt="${m.n}"><div class="mi">${Array.from({length:m.f},(_,i)=>`<button data-i="${i}" aria-pressed="${!i}" aria-label="Foto ${i+1}"><img src="p/${k}${i}.webp" alt=""></button>`).join('')}</div></div><div class="ft"><div><button class="ce">Cerrar</button><h2>${m.n}</h2></div><p>${m.r}</p><div class="da"><div>Pesa<b>${m.kg?m.kt||m.kg+' kg':'Según la pickup'}</b></div><div>Va en<b>${m.u.replace('Para ','')}</b></div></div>${m.t?`<div class="rd" role="radiogroup" aria-label="Medida">${m.t.map((t,i)=>`<label><input type="radio" name="t" value="${t[0]}"${i?'':' checked'}><span>${t[0]}<small>${t[1]}</small></span></label>`).join('')}</div>`:''}<button class="bt" id="fa">${IC}Pedir presupuesto</button><ul>${m.d.map(x=>`<li>${x}</li>`).join('')}</ul><p class="ch2">El precio depende del modelo, tu vehículo y lo que le sumes. Lo pasa el taller.</p></div></div>`;
 df.showModal();df.scrollTop=0;$('.ce',df).onclick=()=>df.close();$('.mi',df).onclick=e=>{const b=e.target.closest('button');if(!b)return;$('#fg').src=`p/${k}${b.dataset.i}.webp`;$$('.mi button',df).forEach(y=>y.setAttribute('aria-pressed',y==b))};
 $('#fa').onclick=()=>{const t=$('[name=t]:checked',df);df.close();suma(k,t&&t.value)}}
df.onclick=e=>{if(e.target==df)df.close()};
document.addEventListener('click',e=>{const v=e.target.closest('[data-ver]'),s=e.target.closest('[data-su]'),a=e.target.closest('[data-abre]');if(v)ficha(v.dataset.ver);else if(s)suma(s.dataset.su);else if(a)pedido()});
/* ---------- presupuesto ---------- */
function guarda(){try{localStorage.setItem('alucamp-c',JSON.stringify(CC))}catch(e){}$('#cn').hidden=!CC.length;$('#cn').textContent=CC.length}
let S2=null,tf=0;
function suma(k,t){const m=M(k);if(m.t&&!t)t=m.t[0][0];const y=CC.find(x=>x.k==k);y?t&&(y.t=t):CC.unshift(t?{k,t}:{k});guarda();
 const em=$('#em'),cam=['cc','ca','cu'].includes(k);em.hidden=false;em.className=cam?'cam':'';
 const fin=()=>{if(em.hidden)return;em.hidden=true;clearTimeout(tf);cancelAnimationFrame(an2);pedido()};em.onclick=fin;
 if(cam){$('#et').textContent=`${m.n}, ${k=='cu'?'cerrada':'cerrado'} y a la ruta`;if(!S2)S2=Escena($('#e1'));S2.tipo(k);const W=innerWidth,H=Math.min(innerHeight*.62,W*.8),u=Math.min(W*.8/1140,H*.8/676);$('#e1').style.height=H+'px';S2.mide(u,W/2-690*u,H-H*.08,W,H,1);S2.E.n=0;S2.E.t=1;S2.mueve(0);S2.pone();
  if(!AN){S2.E.t=0;S2.pone();tf=setTimeout(fin,500);return}const t0=performance.now();(function p(n){const d=n-t0;S2.E.t=1-S2.co(d/1300);S2.pone();if(d>1500){const s=(d-1500)/1000;S2.mueve(1500*s*s*.9)}d<2750?an2=requestAnimationFrame(p):fin()})(t0)}
 else{$('#ef').src=`p/${k}0.webp`;$('#et').textContent=`${m.n}${t?' '+t:''}, en tu presupuesto`;tf=setTimeout(fin,AN?1900:500)}}
let an2=0;
const nom=x=>M(x.k)?M(x.k).n+(x.t?' '+x.t:''):A(x.k)[1];
const V={};
function mensaje(){const g=V;return`Hola Alu-Camp! Quiero un presupuesto:\n${CC.map(x=>'- '+nom(x)).join('\n')}\n\n${g.ve?`Es para ${g.ve.trim()}.\n`:''}${g.en=='e'?`Necesito que me lo manden${g.lo?' a '+g.lo.trim():''}.`:`Lo instalo en el taller de Chascomús${g.lo?', soy de '+g.lo.trim():''}.`}\n¿Cuánto sale y cuánto demora?${g.no?'\n'+g.no.trim():''}`}
function pedido(){if(!CC.length)dc.innerHTML=`<button class="ce">Cerrar</button><h2>Tu presupuesto</h2><p>Todavía no elegiste nada. Empezá por lo que le querés poner a tu vehículo.</p><button class="bt" id="im">Ver los modelos</button>`;
 else dc.innerHTML=`<button class="ce">Cerrar</button><h2>Tu presupuesto</h2>${CC.map((x,n)=>{const m=M(x.k),f=m?`p/${x.k}0.webp`:AC.some(a=>a[0]==x.k)?`p/x-${x.k}.webp`:'';return`<div class="it">${f?`<img src="${f}" alt="">`:'<i></i>'}<div><b>${nom(x)}</b><small>${m?m.t?m.t.find(t=>t[0]==x.t)[1]:peso(m):'Accesorio'}</small></div><button class="ln" data-q="${n}" aria-label="Quitar ${nom(x)}">Quitar</button></div>`}).join('')}
 <div class="cf"><label class="an3">Tu vehículo: marca, modelo y año<input id="ve" value="${X(V.ve||'')}"></label><fieldset class="an3"><legend>¿Cómo lo recibís?</legend><div class="ch" id="en"><button data-e="i" aria-pressed="${V.en!='e'}">Me lo instalan en Chascomús</button><button data-e="e" aria-pressed="${V.en=='e'}">Que me lo manden</button></div></fieldset><label>Tu localidad<input id="lo" autocomplete="address-level2" value="${X(V.lo||'')}"></label><label>Tu nombre<input id="no" autocomplete="given-name" value="${X(V.no||'')}"></label></div><b>Así le llega al taller</b><div class="ms" id="ms"></div><button class="bt" id="cm">Copiar el mensaje</button>`;
 if(CC.length){const r=()=>$('#ms').textContent=mensaje();r();for(const i of['ve','lo','no'])$('#'+i).oninput=e=>{V[i]=e.target.value;r()};$('#en').onclick=e=>{const b=e.target.closest('button');if(!b)return;V.en=b.dataset.e;$$('#en button').forEach(x=>x.setAttribute('aria-pressed',x==b));r()};
  $('#cm').onclick=async e=>{try{await navigator.clipboard.writeText(mensaje());e.target.textContent='Mensaje copiado'}catch(x){getSelection().selectAllChildren($('#ms'));e.target.textContent='Seleccionado, copialo'}}}
 else $('#im').onclick=()=>{dc.close();$('#modelos').scrollIntoView()};
 $('.ce',dc).onclick=()=>dc.close();if(!dc.open){dc.showModal();dc.scrollTop=0}}
dc.onclick=e=>{const q=e.target.closest('[data-q]');if(q){CC.splice(+q.dataset.q,1);guarda();acc();pedido()}else if(e.target==dc)dc.close()};
/* ---------- arranque ---------- */
lista('');carga();acc();guarda();let ra;addEventListener('resize',()=>{clearTimeout(ra);ra=setTimeout(acomoda,80)});document.fonts.ready.then(acomoda);
