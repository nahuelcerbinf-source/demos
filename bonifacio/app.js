(()=>{
const D=document,$=(s,e=D)=>e.querySelector(s),$$=(s,e=D)=>[...e.querySelectorAll(s)],P=window.PROPS;
const quieto=!/[?&]animada/.test(location.search)&&matchMedia('(prefers-reduced-motion: reduce)').matches;if(quieto)D.documentElement.classList.add('q');
const wa=t=>'https://wa.me/5492215603621?text='+encodeURIComponent(t);
$$('[data-wa]').forEach(a=>{a.href=wa(a.dataset.wa);a.target='_blank';a.rel='noopener'});
const UNO={casa:'una casa',departamento:'un departamento',lote:'un lote',local:'un local u oficina'},NOM={casa:'Casa',departamento:'Departamento',lote:'Lote',local:'Local'};
const nom=p=>p.id===1854?'Oficina':NOM[p.t];
const op=$('#op'),ti=$('#ti'),zo=$('#zo'),pr=$('#pr'),mapa=$('#mapa'),cam=$('#cam'),pins=$('#pins'),hilos=$('#hilos'),tar=$('#tar');
const plata=v=>'US$ '+v+'.000',precio=p=>p.v?plata(p.v):p.a,foto=(p,i=0)=>`img/${p.c||p.id}-${p.f[i]}.webp`;
const datos=p=>[p.do&&(p.do+(p.do>1?' dormitorios':' dormitorio')),p.ba&&(p.ba+(p.ba>1?' baños':' baño')),p.m&&p.m+' m² cubiertos',p.l&&'Terreno '+p.l].filter(Boolean);
const tope=()=>+pr.value>=300?1e9:+pr.value;
const pasa=(p,t=ti.value,z=zo.value)=>(op.value==='V'?p.v&&p.v<=tope():p.a)&&(t==='*'||p.t===t)&&(z==='*'||p.z===z);
// las opciones sin nada publicado no se ofrecen
function opciones(){const t=ti.value||'casa',z=zo.value||'*',L=P.filter(p=>op.value==='V'?p.v:p.a);
 ti.innerHTML='<option value="*">cualquier propiedad</option>'+Object.keys(UNO).filter(k=>L.some(p=>p.t===k)).map(k=>`<option value="${k}">${UNO[k]}</option>`).join('');ti.value=t;if(!ti.value)ti.value='*';
 const Z=['City Bell','Gonnet','Villa Elisa','La Plata'].filter(k=>L.some(p=>p.z===k&&(ti.value==='*'||p.t===ti.value)));zo.innerHTML='<option value="*">cualquier zona</option>'+Z.map(k=>`<option>${k}</option>`).join('');zo.value=z;if(!zo.value)zo.value='*'}
let sel=null,hay=[],T={e:1,x:0,y:0};
function encuadra(l){const W=mapa.clientWidth,H=mapa.clientHeight,mt=H<380?70:110,min=Math.max(W/2732,H/2204);let e,cx,cy;
 if(!l.length){e=min;cx=1366;cy=1000}else{const X=l.map(p=>p.xy[0]),Y=l.map(p=>p.xy[1]),a=Math.min(...X),b=Math.max(...X),c=Math.min(...Y),d=Math.max(...Y);const m=W<600?56:80;e=Math.min((W-m*2)/Math.max(b-a,1),(H-mt-40)/Math.max(d-c,1),l.length>1?.95:1);e=Math.max(e,min);cx=(a+b)/2;cy=(c+d)/2}
 const x=Math.min(0,Math.max(W-2732*e,W/2-cx*e)),y=Math.min(0,Math.max(H-2204*e,(H+mt-40)/2-cy*e));T={e,x,y};cam.style.transform=`translate(${x}px,${y}px) scale(${e})`;$$('#zonas b').forEach((b,i)=>{const q=[[600,330],[1630,700],[2210,1120]][i];b.style.transform=`translate(${q[0]*e+x}px,${q[1]*e+y}px) translate(-50%,-50%)`});ubica()}
function ubica(){const W=mapa.clientWidth,H=mapa.clientHeight,B=$$('.pin',pins).map(b=>{const p=P.find(q=>q.id==b.dataset.id);return{b,x:p.xy[0]*T.e+T.x,y:p.xy[1]*T.e+T.y,w:b.offsetWidth+6,h:b.offsetHeight+5}});
 B.forEach(o=>{o.px=o.x;o.py=o.y-o.h/2-9});
 for(let k=0;k<80;k++){let m=0;for(let i=0;i<B.length;i++)for(let j=i+1;j<B.length;j++){const a=B[i],b=B[j],ox=(a.w+b.w)/2-Math.abs(a.px-b.px),oy=(a.h+b.h)/2-Math.abs(a.py-b.py);if(ox>0&&oy>0){m=1;if(oy<ox){const s=(a.py<=b.py?-1:1)*oy/2;a.py+=s;b.py-=s}else{const s=(a.px<=b.px?-1:1)*ox/2;a.px+=s;b.px-=s}}}
  B.forEach(o=>{o.px=Math.min(W-o.w/2-4,Math.max(o.w/2+4,o.px));o.py=Math.min(H-30-o.h/2,Math.max(o.h/2+6,o.py))});if(!m)break}
 B.forEach(o=>{o.b.style.transform=`translate(${o.px}px,${o.py}px) translate(-50%,-50%)`});
 $$('#zonas b').forEach((b,i)=>{const q=[[600,330],[1630,700],[2210,1120]][i],x=q[0]*T.e+T.x,y=q[1]*T.e+T.y,w=b.offsetWidth/2+6;b.style.opacity=x<w||x>W-w||y<16||y>H-40||B.some(o=>Math.abs(o.px-x)<w+o.w/2&&Math.abs(o.py-y)<14+o.h/2)?0:1});
 hilos.innerHTML=B.map(o=>{const r=1/T.e,X=v=>(v-T.x)/T.e,Y=v=>(v-T.y)/T.e;return`<path d="M${X(o.x)} ${Y(o.y)}L${X(o.px)} ${Y(o.py)}" stroke-width="${1.5*r}"/><circle cx="${X(o.x)}" cy="${Y(o.y)}" r="${4.5*r}" stroke-width="${2*r}"/>`}).join('')}
const carta=p=>`<button type="button" class="ca" data-ver="${p.id}"><img src="${foto(p)}" loading="lazy" alt=""><b>${precio(p)}</b><span>${nom(p)} en ${p.z}</span><small>${p.d}<br>${datos(p).slice(0,3).join(', ')}</small></button>`;
function pinta(){hay=P.filter(p=>pasa(p));const M=hay.filter(p=>p.xy),F=hay.filter(p=>!p.xy);sel=null;tar.hidden=true;
 const c=op.value==='V';$('#gasta').hidden=pr.hidden=!c;$('#has').textContent=+pr.value>=300?', ':' y gastar hasta ';$('#tope').textContent=+pr.value>=300?'sin tope de precio':plata(pr.value);pr.style.setProperty('--p',(pr.value-50)/2.5+'%');
 const conf=M.length<=(innerWidth<760?5:8);pins.innerHTML=M.map(p=>`<button type="button" class="pin${conf?' cf':''}" data-id="${p.id}" aria-label="${nom(p)}, ${p.d}, ${precio(p)}">${conf?`<img src="${foto(p)}" alt="">`:''}${p.v?'US$ '+p.v+' mil':p.a.replace(/(\d)\.(\d)\d0\.000/,(m,a,b)=>a+','+m.slice(2,4).replace(/0$/,'')+' M').replace(/(\d{3})\.000$/,'$1 mil')}</button>`).join('');
 $('#cu').innerHTML=hay.length?`<b>${hay.length}</b> ${hay.length>1?'propiedades':'propiedad'}${F.length?(M.length?`, ${F.length} en La Plata, fuera del mapa`:' en La Plata, fuera del mapa'):''}. <a href="#lista">Ver ${hay.length>1?'las fotos':'la foto'}</a>`:'Con esos datos no hay nada publicado. Subí el precio o cambiá la zona.';
 $('#tl').textContent=hay.length?(c?'En venta':'En alquiler')+(ti.value==='*'?'':', '+{casa:'casas',departamento:'departamentos',lote:'lotes',local:'locales y oficinas'}[ti.value])+(zo.value==='*'?'':' en '+zo.value):'Nada con esos datos';
 $('#grid').innerHTML=hay.map(carta).join('');encuadra(M)}
function elige(id){const p=P.find(q=>q.id==id);sel=p;$$('.pin').forEach(b=>b.classList.toggle('on',b.dataset.id==id));tar.hidden=false;tar.innerHTML=`<button type="button" class="x" aria-label="Cerrar">×</button><img src="${foto(p)}" alt=""><div><b>${precio(p)}</b><p>${nom(p)} en ${p.z}<br>${p.d}</p><button type="button" class="bt" data-ver="${p.id}">Ver la ficha</button></div>`;tar.scrollIntoView({block:'nearest',behavior:quieto?'auto':'smooth'})}
pins.onclick=e=>{const b=e.target.closest('.pin');if(b)elige(b.dataset.id)};
tar.addEventListener('click',e=>{if(e.target.closest('.x')){tar.hidden=true;$$('.pin').forEach(b=>b.classList.remove('on'))}});
op.onchange=()=>{opciones();pinta()};ti.onchange=()=>{opciones();pinta()};zo.onchange=pinta;pr.oninput=pinta;
$('#todas').onclick=()=>{ti.value='*';opciones();zo.value='*';pr.value=300;pinta()};
// ---- ficha
const dl=$('#dl');function ficha(id){const p=P.find(q=>q.id==id);let i=0;const ver=p.v?'comprar':'alquilar';
 dl.innerHTML=`<button type="button" class="x" aria-label="Cerrar">×</button><div class="fo"><img src="${foto(p)}" alt="${nom(p)} en ${p.z}" id="fg">${p.f.length>1?`<div class="mi">${p.f.map((f,k)=>`<button type="button" aria-label="Foto ${k+1}" aria-pressed="${!k}"><img src="${foto(p,k)}" alt=""></button>`).join('')}</div>`:''}</div><div class="fd"><h2 id="dt">${nom(p)} en ${p.z}</h2><p>${p.d}</p><p class="pre">${precio(p)}</p>${p.a2?`<p>${p.a2}</p>`:''}<ul>${datos(p).map(x=>`<li>${x}</li>`).join('')}</ul>${p.n?`<p>${p.n}</p>`:''}<a class="bt" target="_blank" rel="noopener" href="${wa(`Hola, vi ${UNO[p.t]==='un local u oficina'?'el local':UNO[p.t].replace('una','la').replace('un ','el ')} de ${p.d}, ${p.z} (código ${p.id}). ¿Sigue disponible para ${ver}? Me gustaría visitarla.`.replace('visitarla',/casa/.test(p.t)?'visitarla':'visitarlo'))}">Consultar por WhatsApp</a><small>Código ${p.id}</small></div>`;
 $$('.mi button',dl).forEach((b,k,l)=>b.onclick=()=>{$('#fg').src=foto(p,k);l.forEach(x=>x.setAttribute('aria-pressed',x===b))});$('.x',dl).onclick=()=>dl.close();dl.showModal();dl.scrollTop=0}
dl.onclick=e=>{if(e.target===dl)dl.close()};D.addEventListener('click',e=>{const b=e.target.closest('[data-ver]');if(b)ficha(b.dataset.ver)});
// ---- chalet
const c=P[0];$('#chm').innerHTML=c.f.map((f,k)=>`<button type="button" aria-label="Foto ${k+1}" aria-pressed="${!k}"><img src="${foto(c,k)}" loading="lazy" alt=""></button>`).join('');$$('#chm button').forEach((b,k,l)=>b.onclick=()=>{$('#chg').src=foto(c,k);l.forEach(x=>x.setAttribute('aria-pressed',x===b))});
$('#fv').onsubmit=e=>{e.preventDefault();const k=$('#vc').value.trim();open(wa(`Hola, tengo ${$('#vt').value}${k?' en '+k:''} y quiero ${$('#vo').value}. ¿Cómo seguimos?`),'_blank','noopener')};
opciones();pinta();let w=mapa.clientWidth,hh=mapa.clientHeight;new ResizeObserver(()=>{if(mapa.clientWidth!==w||mapa.clientHeight!==hh){w=mapa.clientWidth;hh=mapa.clientHeight;encuadra(hay.filter(p=>p.xy))}}).observe(mapa);D.fonts.ready.then(ubica);
})();
