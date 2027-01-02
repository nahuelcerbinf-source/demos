'use strict';
const $=(s,e=document)=>e.querySelector(s),$$=(s,e=document)=>[...e.querySelectorAll(s)],RA=document.documentElement,AN=RA.classList.contains('an');
const pe=n=>'$'+Math.round(n).toLocaleString('es-AR'),nu=n=>String(n).replace('.',','),Q=k=>ES.find(e=>e.k==k),X=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const IC='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M2 3h3l2.4 11.5h11L21 6.5H6"/><circle cx="9" cy="19" r="1.6"/><circle cx="17" cy="19" r="1.6"/></svg>';
let CC=[];try{CC=JSON.parse(localStorage.getItem('qutral-c'))||[]}catch(e){}CC=CC.filter(x=>x&&(Q(x.k)||CO.some(c=>c[0]==x.k)));
const D={m:120,f:'',e:null,o:'t',s:'t',h:2.8,x:false};
/* ---------- precios ---------- */
// kit: '' sola, t techo, p pared · en: encamisado · ca: caños de más
const cuenta=i=>{const e=Q(i.k);if(!e){const c=CO.find(c=>c[0]==i.k);return{l:c[2],t:c[3]||c[2],c:c[4]}}
 let l=e.p,t=e.p;if(i.kit&&e.ki[i.kit])[l,t]=e.ki[i.kit];const m=(i.en?EN[i.kit]:0)+(i.ca||0)*CA;return{l:l+m,t:t+m,c:e.c}};
const nom=k=>Q(k)?Q(k).n:CO.find(c=>c[0]==k)[1];
/* ---------- portada ---------- */
const he=$('#he'),cv=$('#fc'),FU=window.Fuego(cv),cal=$('#cal');let G=null,K=0,KM=1,T0=0,rafi=0,ve=true,turno=0;
function acomoda(){const e=D.e;if(!e)return;const W=he.clientWidth,mov=W<821,g=e.g;
 let H=he.clientHeight,x,piso,alto;
 if(mov){const r=$('#re').getBoundingClientRect(),h=he.getBoundingClientRect();const top=r.top-h.top,hu=Math.round(Math.min(innerHeight*.385,330));he.style.setProperty('--hu',hu+'px');x=W/2;piso=top+hu-62;alto=hu-66;$('#le').style.cssText=`left:${x}px;top:${piso+8}px`}
 else{x=W*(W<1100?.755:.735);piso=H*.865;alto=H*.72;$('#le').style.cssText=`left:${x}px`}
 const f=alto*Math.pow(e.h/96,.5)/g.h,w=g.w*f,h=g.h*f,an=W-32;const q=mov?Math.min(1,an*.86/w):Math.min(1,(W*.47)/w),F=f*q;
 const L=x-g.cx*F,Y=piso-g.h*F,z=$('#ei').style;z.width=g.w*F+'px';z.height=g.h*F+'px';z.left=L+'px';z.top=Y+'px';
 const[a,b,c,d]=g.v;for(const o of[cv,$('#ch')]){o.style.left=L+a*F+'px';o.style.top=Y+b*F+'px';o.style.width=c*F+'px';o.style.height=d*F+'px'}FU&&FU.mide(c*F,d*F);
 const cb0={a7:89,a13:110,a20:83,a14h:97,p6:91,pa9h:81,pa15h:76,pa15hr:81,pa19h:86}[e.k],cw=e.emp?0:cb0?cb0*1.63*F:15*g.bw/e.a*F*(e.k=='p22'?.93:1),cb=e.k=='p22'?21*F:e.hor&&e.li=='Premium'||e.li=='Premium'&&e.k!='p6'||e.k=='pa9'||e.k=='pa15'||e.k=='pa15r'?8:10*F,n=$('#cñ').style;n.width=cw+'px';n.left=x-cw/2+'px';n.top='0';n.height=Y+cb+'px';n.zIndex=e.k=='p22'?3:1;n.borderRadius=e.k=='p22'?`0 0 50% 50%/0 0 ${cw*.14}px ${cw*.14}px`:0;
 const s=$('.so').style;s.left=L-w*.06+'px';s.width=g.w*F*1.12+'px';s.height=34*Math.max(.7,F*1.6)+'px';s.top=piso-20+'px';
 // salón: horizonte del dibujo en 511/771
 const hz=piso-Math.max(26,H*.085),alt=mov?H:H;let S=Math.max(hz/511,(alt-hz)/258,x/1200,(W-x)/1200,mov?.62:0);if(mov)S=Math.max(.8,Math.min(S,1.2));
 const u=$('#cu').style;u.width=2400*S+'px';u.height=771*S+'px';u.left=x-1200*S+'px';u.top=hz-511*S+'px'}
async function estufa(e){if(!e)return;const cam=!D.e||D.e.k!=e.k;D.e=e;if(!cam)return;const t=++turno;const i=new Image;i.src='e/'+e.k+'.webp';
 let fu=null;try{[,fu]=await Promise.all([i.decode(),FU?FU.carga(e.k):null])}catch(x){}if(t!=turno)return;
 $('#ei').src=i.src;$('#ei').alt='Estufa '+e.n+' prendida';acomoda();if(fu){FU.pone(fu)}K=AN?.05:1;KM=1;const s=$('#es');s.classList.remove('en');void s.offsetWidth;s.classList.add('en');RA.classList.add('ok');AN?anda():quieto()}
function quieto(){if(FU)FU.dibuja(3.2,1);cal.style.opacity=.92}
let ul=0;function paso(ms){rafi=0;if(!ve||document.hidden)return;const t=ms/1000;if(ms-ul>=30){const dt=Math.min(.1,(ms-ul)/1000);ul=ms;
 K+=(KM-K)*Math.min(1,dt*(KM>1?4:1.7));if(KM>1&&K>KM-.05)KM=1;
 if(FU)FU.dibuja(t,K);const fl=.5+.5*Math.sin(t*9.1)*Math.sin(t*5.3+1)+.25*Math.sin(t*23);cal.style.opacity=Math.min(1,K*(.84+.09*fl)).toFixed(3)}
 rafi=requestAnimationFrame(paso)}
const anda=()=>{if(AN&&!rafi)rafi=requestAnimationFrame(paso)};
new IntersectionObserver(x=>{ve=x[0].isIntersecting;ve&&anda()}).observe(he);document.addEventListener('visibilitychange',anda);
$('#le').onclick=()=>{if(!AN){return}KM=1.9;const c=$('#ch');c.innerHTML='';const h=c.clientHeight;for(let i=0;i<16;i++){const s=document.createElement('i');s.style.cssText=`left:${14+Math.random()*72}%;--x:${Math.random()*50-25}px;--y:${-h*(.5+Math.random()*.4)}px;animation-delay:${Math.random()*.7}s`;c.append(s)}anda()};
const sirve=(m,f)=>{const l=ES.filter(e=>!f||e[f]);if(!f)l.splice(0,l.length,...l.filter(e=>!e.emp||m>180));const o=l.filter(e=>e.m2>=m).sort((a,b)=>a.p-b.p);return{o,tope:Math.max(...l.map(e=>e.m2)),l}};
function elige(k){const{o,tope,l}=sirve(D.m,D.f),e=k?Q(k):o[0]||l.filter(e=>e.m2==tope).sort((a,b)=>a.p-b.p)[0];if(!e.ki[D.o])D.o=Object.keys(e.ki).length?'t':'';pinta(e,o,tope);estufa(e);cano()}
function pinta(e,o,tope){const corto=D.m>e.m2,con=e.ki.t,otra=o.filter(x=>x.k!=e.k)[0];
 $('#re').innerHTML=`<h3>${e.n}<small>${corto?`Es la más grande de este tipo y llega a ${e.m2} m².`:`Calienta hasta ${e.m2} m².`} Mide ${nu(e.a)} x ${nu(e.h)} cm.</small></h3>
 <div class="ops">${con?`<button data-o="t" aria-pressed="${D.o=='t'}">Con el caño de techo<b>${pe(con[1])}</b>por transferencia</button>`:''}<button data-o="" aria-pressed="${!D.o}">La estufa sola<b>${pe(e.p)}</b>o ${e.c} cuotas de ${pe(e.p/e.c)}</button></div>
 <div class="fi2"><button class="bt" id="ag">${IC}Agregar ${D.o?'estufa y caño':'la estufa'}</button><button class="ln" data-ver="${e.k}">Ver medidas y fotos</button>${otra?`<button class="ln" data-otra="${otra.k}">Otra opción</button>`:''}</div>`}
function metros(m){D.m=m;$('#mr').value=m;$('#mo').textContent=m+' m²';$('#mr').style.setProperty('--v',(m-30)/2.2+'%')}
$('#mr').oninput=e=>{metros(+e.target.value);clearTimeout(metros.t);const{o,l,tope}=sirve(D.m,D.f),n=o[0]||l.filter(x=>x.m2==tope).sort((a,b)=>a.p-b.p)[0];if(n.k!=(D.e||{}).k)metros.t=setTimeout(()=>elige(),90);else pinta(D.e,o,tope)};
$('#fi').onclick=e=>{const b=e.target.closest('button');if(!b)return;D.f=b.dataset.f;$$('#fi button').forEach(x=>x.setAttribute('aria-pressed',x==b));elige()};
$('#re').onclick=e=>{const o=e.target.closest('[data-o]'),t=e.target.closest('[data-otra]');if(o){D.o=o.dataset.o;const s=sirve(D.m,D.f);pinta(D.e,s.o,s.tope);$(`#re [data-o="${D.o}"]`).focus()}else if(t){const{o:l}=sirve(D.m,D.f),i=l.findIndex(x=>x.k==D.e.k);const n=l[(i+1)%l.length];elige(n.k)}else if(e.target.closest('#ag'))suma({k:D.e.k,kit:D.o,en:0,ca:0})};
/* ---------- caño ---------- */
function largo(){const e=D.e||Q('a13'),h=D.h+.25+1-e.h/100;return D.s=='p'?h+.5:h}
function cano(){const e=D.e||Q('a13'),k=D.s,S=62,py=412,X0=70,X1=400,tx=k=='p'?330:235,hh=D.h*S,ty=py-hh,ew=Math.max(40,e.a/100*S),eh=e.h/100*S,et=py-eh,rem=ty-.25*S-S,cw=11,falta=Math.max(0,Math.ceil(largo()-4-.001)),hay=!!e.ki.t,
 cap=(x,y)=>`<path d="M${x-15} ${y+4}h30l-5-13h-20z M${x-9} ${y-12}h18v4h-18z" fill="#8f979e"/>`,cano=(x,a,b)=>{let s=`<rect x="${x-cw/2}" y="${a}" width="${cw}" height="${b-a}" fill="#17181b"/>`;for(let y=b-S;y>a;y-=S)s+=`<rect x="${x-cw/2-1}" y="${y}" width="${cw+2}" height="2" fill="#7d8289"/>`;return s},
 cota=(x,a,b,t)=>`<path d="M${x-5} ${a}h10M${x-5} ${b}h10M${x} ${a}V${b}" stroke="#414750" stroke-width="1.5"/><text x="${x+9}" y="${(a+b)/2+5}">${t}</text>`;
 const ox=X1+38,cy=ty+52;let c,hx;
 if(k=='t'){c=cano(tx,rem,et+3)+cap(tx,rem);hx=tx}else{const d=ox-tx;c=`<path d="M${tx} ${cy+d*.5}L${ox} ${cy-d*.5+d*.18}" stroke="#17181b" stroke-width="${cw}"/>`+cano(tx,cy+d*.5-4,et+3)+cano(ox,rem,cy-d*.5+d*.18+4)+cap(ox,rem);hx=ox}
 const abre=k=='t'?[tx-13,ty-.25*S]:null;
 $('#ps').innerHTML=`<rect y="${py}" width="560" height="28" fill="#9aa0a6"/><rect x="${X0}" y="${ty}" width="${X1-X0}" height="${hh}" fill="#fff"/><rect x="${X0}" y="${ty}" width="${X1-X0}" height="${hh}" fill="#ff9a4a" opacity=".13"/><path d="M${X0-10} ${ty}V${py}h10V${ty}zM${X1} ${ty}V${py}h10V${ty}z" fill="#565b62"/><rect x="${X0-26}" y="${ty-.25*S}" width="${X1-X0+52}" height="${.25*S}" fill="#565b62"/>
 ${D.x?(k=='t'?`<rect x="${tx-12}" y="${ty-.25*S-20}" width="24" height="${.25*S+40}" rx="2" fill="#c4cbd1" stroke="#7d8289"/>`:`<rect x="${X1-32}" y="${cy-8}" width="70" height="26" rx="3" fill="#c4cbd1" stroke="#7d8289" transform="rotate(-39 ${X1+4} ${cy+5})"/>`):''}
 ${c}${[0,1.3,2.6].map(d=>`<circle class="hu" cx="${hx}" cy="${rem-20}" r="13" fill="#a8b0b7" style="animation-delay:${-d}s;transform-origin:${hx}px ${rem-20}px"/>`).join('')}
 <image href="p/${e.k}-c.webp" x="${tx-ew*(e.g.cx/e.g.bw)}" y="${et}" height="${eh}" width="${ew*e.g.w/e.g.bw}" preserveAspectRatio="none"/>
 ${cota(X0+34,ty,py,nu(D.h.toFixed(1))+' m')}${cota(k=='t'?tx+34:ox+30,rem,ty-.25*S,'1 m')}`;
 $('#ao').textContent=nu(D.h.toFixed(1))+' m';$('#ar').style.setProperty('--v',(D.h-2.2)/2.8*100+'%');
 const L=$('#lc');if(!hay){L.innerHTML=`<p>${e.emp?'La insertable usa caño de 8 pulgadas y los kits de la tienda son de 6. Consultá el recorrido con la fábrica.':`La ${e.n} no tiene combo con kit en la tienda. Podés sumar el kit aparte: ${pe(KI[k][1])}.`}</p><button class="ln" data-ver="${e.k}">Ver la ${e.n}</button>`;return}
 const[l,t]=e.ki[k],en=D.x?EN[k]:0,ex=falta*CA;
 L.innerHTML=`<div><span>${e.n} con ${KI[k][0].toLowerCase()}<br><small>${KI[k][3]}</small></span><b>${pe(t)}</b></div>${falta?`<div><span>${falta} caño${falta>1?'s':''} más de 1 metro</span><b>${pe(ex)}</b></div>`:''}${en?`<div><span>Encamisado para aislar el caño</span><b>${pe(en)}</b></div>`:''}<div class="to"><span>Por transferencia</span><b>${pe(t+en+ex)}</b></div><small>Necesitás unos ${nu(largo().toFixed(1))} m y el kit trae 4. Es una cuenta aproximada, con el caño 1 m por encima del techo: confirmala con quien lo instale.</small><button class="bt" id="ak">${IC}Agregar todo junto</button>`;
 $('#ak').onclick=()=>suma({k:e.k,kit:k,en:D.x?1:0,ca:falta})}
$('#sa').onclick=e=>{const b=e.target.closest('button');if(!b)return;D.s=b.dataset.s;$$('#sa button').forEach(x=>x.setAttribute('aria-pressed',x==b));cano()};$('#ar').oninput=e=>{D.h=+e.target.value;cano()};$('#en').onchange=e=>{D.x=e.target.checked;cano()};
/* ---------- catálogo ---------- */
function lista(l){$('#gr').innerHTML=ES.filter(e=>!l||e.li==l||e[l]).map(e=>`<article class="ta1"><button class="fo" data-ver="${e.k}" aria-label="Ver ${e.n}"><img src="p/${e.k}-0.webp" alt="Estufa ${e.n}" loading="lazy"><img src="p/${e.k}-1.webp" alt="" loading="lazy"></button><h3>${e.n}</h3><p>Hasta ${e.m2} m², leños de ${e.le} cm</p><p class="pr">${pe(e.p)}<small>${e.c} cuotas de ${pe(e.p/e.c)}</small>${e.ki.t?`<small>Con caño de techo, ${pe(e.ki.t[1])} por transferencia</small>`:''}</p><button class="bt" data-ver="${e.k}">Elegir</button></article>`).join('')}
$('#fl').onclick=e=>{const b=e.target.closest('button');if(!b)return;$$('#fl button').forEach(x=>x.setAttribute('aria-pressed',x==b));lista(b.dataset.l)};
$('#gc').innerHTML=CO.map(c=>`<article class="ta1"><button class="fo" data-ver="${c[0]}" aria-label="Ver ${c[1]}"><img src="p/${c[0]}-0.webp" alt="${c[1]}" loading="lazy"><img src="p/${c[0]}-1.webp" alt="" loading="lazy"></button><h3>${c[1]}</h3><p>${c[6]}</p><p class="pr">${pe(c[2])}<small>${c[4]} cuotas de ${pe(c[2]/c[4])}</small>${c[3]?`<small>${pe(c[3])} por transferencia</small>`:''}</p><button class="bt" data-su="${c[0]}">${IC}Agregar</button></article>`).join('');
$('#hl').innerHTML=ES.filter(e=>e.hor).map(e=>{const v=x=>(e.ho.find(y=>new RegExp('^'+x,'i').test(y))||'').split(':')[1]||'';return`<li><button data-ver="${e.k}"><b>${e.n}</b><span>Horno de ${v('Ancho').replace(' cm','').trim()} x ${v('Alto').replace(' cm','').trim()} cm, ${pe(e.p)}</span></button></li>`}).join('');
/* ---------- ficha ---------- */
const df=$('#df'),dc=$('#dc');
function ficha(k){const e=Q(k),c=e?null:CO.find(c=>c[0]==k),n=e?e.f:c[5];
 const op=e&&e.ki.t?`<div class="rd" role="radiogroup" aria-label="Qué llevás">${[['t','Con el caño para salir por el techo','4 caños, sombrero y tapa cielo'],['p','Con el caño para salir por la pared','4 caños, 2 curvas, sombrero y tapa pared'],['','La estufa sola','Si ya tenés el caño puesto']].map(([v,a,b],i)=>`<label><input type="radio" name="kit" value="${v}"${v==(D.e&&D.e.k==k?D.o:'t')?' checked':''}><span>${a}<small>${b}</small></span><b>${pe(v?e.ki[v][1]:e.p)}<small>${v?'por transferencia':`o ${e.c} cuotas`}</small></b></label>`).join('')}</div>`:`<p class="pr"><b style="font-size:26px">${pe(e?e.p:c[2])}</b><br>${e?e.c:c[4]} cuotas de ${pe((e?e.p:c[2])/(e?e.c:c[4]))}${c&&c[3]?`, o ${pe(c[3])} por transferencia`:''}</p>`;
 df.innerHTML=`<div class="dg"><div class="fv"><img id="fg" src="p/${k}-0.webp" alt="${X(nom(k))}"><div class="mi">${Array.from({length:n},(_,i)=>`<button data-i="${i}" aria-pressed="${!i}" aria-label="Foto ${i+1}"><img src="p/${k}-${i}.webp" alt=""></button>`).join('')}</div></div><div class="ft"><div><button class="ce">Cerrar</button><h2>${nom(k)}</h2></div>
 ${e?`<div class="da"><div>Calienta hasta<b>${e.m2} m²</b></div><div>Potencia<b>${e.kc.toLocaleString('es-AR')}</b>kcal/h</div><div>Leños de<b>${e.le} cm</b></div><div>Ancho<b>${nu(e.a)} cm</b></div><div>Alto<b>${nu(e.h)} cm</b></div><div>Fondo<b>${nu(e.pr)} cm</b></div></div>`:`<p>${c[6]}</p>`}${op}
 <button class="bt" id="fa">${IC}Agregar al pedido</button>${e?`<button class="ln" id="fp">Verla prendida</button><details open><summary>Cómo está hecha</summary><ul>${e.des.map(x=>`<li>${x}</li>`).join('')}<li>Vidrio cerámico alemán Schott Robax</li><li>No incluye tejuelas refractarias</li></ul></details>${e.ho.length?`<details><summary>El horno</summary><ul>${e.ho.map(x=>`<li>${x}</li>`).join('')}</ul></details>`:''}<details><summary>Todas las medidas</summary><ul>${e.tec.map(x=>`<li>${x}</li>`).join('')}</ul></details>`:''}</div></div>`;
 df.showModal();df.scrollTop=0;$('.ce',df).onclick=()=>df.close();$('.mi',df).onclick=x=>{const b=x.target.closest('button');if(!b)return;$('#fg').src=`p/${k}-${b.dataset.i}.webp`;$$('.mi button',df).forEach(y=>y.setAttribute('aria-pressed',y==b))};
 $('#fa').onclick=()=>{const r=$('[name=kit]:checked',df);df.close();suma({k,kit:r?r.value:'',en:0,ca:0})};
 if(e)$('#fp').onclick=()=>{df.close();D.f=e.hor?'hor':e.rin?'rin':e.emp?'emp':'';$$('#fi button').forEach(x=>x.setAttribute('aria-pressed',x.dataset.f==D.f));metros(e.m2);elige(k);scrollTo({top:0,behavior:AN?'smooth':'auto'})}}
document.addEventListener('click',e=>{const v=e.target.closest('[data-ver]'),s=e.target.closest('[data-su]'),a=e.target.closest('[data-abre]');if(v)ficha(v.dataset.ver);else if(s)suma({k:s.dataset.su,kit:'',en:0,ca:0});else if(a)pedido()});
/* ---------- pedido ---------- */
function guarda(){try{localStorage.setItem('qutral-c',JSON.stringify(CC))}catch(e){}const n=CC.reduce((a,x)=>a+x.n,0);$('#cn').hidden=!n;$('#cn').textContent=n}
function suma(i){const y=CC.find(x=>['k','kit','en','ca'].every(p=>x[p]==i[p]));y?y.n++:CC.push({...i,n:1});guarda();
 $('#ef').src=`p/${i.k}-0.webp`;$('#et').textContent=i.kit?'Tu estufa y el caño, embalados juntos':Q(i.k)?'Tu estufa, embalada en la fábrica':'Tu pedido, embalado en la fábrica';const m=$('#em');m.hidden=false;const f=()=>{if(m.hidden)return;m.hidden=true;clearTimeout(t);pedido()};const t=setTimeout(f,AN?2350:500);m.onclick=f}
const qlleva=i=>[i.kit?KI[i.kit][0].toLowerCase():'',i.ca?`${i.ca} caño${i.ca>1?'s':''} más`:'',i.en?'encamisado':''].filter(Boolean).join(', ');
function mensaje(){let l=0,t=0;const q=CC.map(i=>{const c=cuenta(i);l+=c.l*i.n;t+=c.t*i.n;const d=qlleva(i);return`- ${i.n>1?i.n+' x ':''}${nom(i.k)}${d?' con '+d:''}`}).join('\n'),a=($('#lo')||{}).value||'',b=($('#no')||{}).value||'';
 return`Hola Qutral! Quiero pedir:\n${q}\n\nTotal por transferencia: ${pe(t)}${l>t?`\n(con tarjeta, ${pe(l)})`:''}\n${a.trim()?`Es para ${a.trim()}. `:''}¿Cuándo llega?${b.trim()?`\n${b.trim()}`:''}`}
function pedido(){const lo=($('#lo')||{}).value||'',no=($('#no')||{}).value||'';if(!CC.length)dc.innerHTML=`<button class="ce">Cerrar</button><h2>Tu pedido</h2><p>Todavía no agregaste nada. Mové los metros de la portada y te mostramos qué estufa te sirve.</p>`;
 else{let l=0,t=0;const q=CC.map((i,n)=>{const c=cuenta(i);l+=c.l*i.n;t+=c.t*i.n;return`<div class="it"><img src="p/${i.k}-0.webp" alt=""><div><b>${nom(i.k)}</b><small>${qlleva(i)?'Con '+qlleva(i):Q(i.k)?'Sin caño':''}</small>${Q(i.k)&&!i.kit&&Q(i.k).ki.t?`<button class="ln" data-kit="${n}">Sumarle el caño de techo</button>`:''}</div><div>${pe(c.t*i.n)}${i.n>1?`<small>${i.n} unidades</small>`:''}<br><button class="ln" data-q="${n}" aria-label="Quitar ${nom(i.k)}">Quitar</button></div></div>`}).join('');
 dc.innerHTML=`<button class="ce">Cerrar</button><h2>Tu pedido</h2>${q}<div class="tot"><p class="gd"><span>Por transferencia</span><span>${pe(t)}</span></p><p><span>Con tarjeta</span><span>${pe(l)}</span></p></div><div class="cf"><label>Tu localidad<input id="lo" autocomplete="address-level2" value="${X(lo)}"></label><label>Tu nombre<input id="no" autocomplete="given-name" value="${X(no)}"></label></div><b>Así le llega a la fábrica</b><div class="ms" id="ms"></div><button class="bt" id="cm">Copiar el mensaje</button>`;
 const r=()=>$('#ms').textContent=mensaje();r();$('#lo').oninput=$('#no').oninput=r;$('#cm').onclick=async e=>{try{await navigator.clipboard.writeText(mensaje());e.target.textContent='Mensaje copiado'}catch(x){getSelection().selectAllChildren($('#ms'));e.target.textContent='Seleccionado, copialo'}}}
 $('.ce',dc).onclick=()=>dc.close();if(!dc.open)dc.showModal()}
dc.onclick=e=>{const q=e.target.closest('[data-q]'),k=e.target.closest('[data-kit]');if(q){const i=CC[+q.dataset.q];--i.n||CC.splice(+q.dataset.q,1)}else if(k)CC[+k.dataset.kit].kit='t';else{if(e.target==dc)dc.close();return}guarda();pedido()};df.onclick=e=>{if(e.target==df)df.close()};
/* ---------- arranque ---------- */
lista('');guarda();metros(120);elige();let ra;addEventListener('resize',()=>{clearTimeout(ra);ra=setTimeout(()=>{acomoda();AN||quieto()},80)});document.fonts.ready.then(()=>{acomoda();AN||quieto()});
