const $=(s,c=document)=>c.querySelector(s),$$=(s,c=document)=>[...c.querySelectorAll(s)],H=document.documentElement,an=H.classList.contains('an');
const CAR='<svg viewBox="0 0 24 24"><path d="M3 4h2.4l2.3 11h10l2-8H6.3"/><circle cx="9" cy="19.5" r="1.4"/><circle cx="16.5" cy="19.5" r="1.4"/></svg>';
const MO={sn:['Recto','saco recto, solapa clásica'],sp:['Recto, en punta','saco recto, solapa en punta'],dp:['Cruzado','saco cruzado'],ss:['Smoking','smoking con solapa de raso']};
const QU={s:['Solo el saco','Saco'],a:['Con pantalón','Ambo'],c:['Y con chaleco','Traje de tres piezas']};
const CO={Bordó:'#6b1d2c',Azul:'#1d3566',Gris:'#8b8d92',Verde:'#24503f',Negro:'#1a1a1d'},BT={Carey:'#3b2415',Negro:'#17171a',Azul:'#1f2f55',Nácar:'#d9d4c8'};
/* medidas: valor inicial = molde dibujado */
const M=[{k:'Pecho',v:102,a:86,b:130,p:'La cinta pasa por debajo de las axilas, sin apretar y con los brazos flojos.'},{k:'Cintura',v:90,a:72,b:126,p:'A la altura del ombligo. Entre la cinta y vos tiene que entrar un dedo.'},{k:'Manga',v:63,a:55,b:71,p:'Del borde del hombro al hueso de la muñeca, con el brazo apenas doblado.'},{k:'Largo',v:76,a:66,b:84,p:'De la base del cuello hasta donde querés que termine el saco.'}];
const med=M.map(m=>m.v),toc=[0,0,0,0];try{JSON.parse(localStorage.giuMed||'[]').forEach((v,i)=>{if(v>=M[i].a&&v<=M[i].b){med[i]=v;toc[i]=1}})}catch(e){}
const talle=()=>[(med[0]-102)/5,(med[1]-90)/5,med[2]-63,med[3]-76],cmt=v=>String(v).replace('.',',');
/* medio ancho que ocupa el saco con esas medidas */
const medio=g=>34+Math.max(-1,g[0]+Math.max(0,Traje.giro(g)*58));
const S={t:2,m:'sn',q:'s',co:'Bordó',bt:'Carey',tocada:0};
const E=()=>({T:TELAS[S.t],m:S.m,in:S.m=='ss'?(S.q=='c'?'a3':'a2'):(S.q=='c'?'a1':'a0'),pa:S.q!='s',p:1,s:S.m=='ss',b:BT[S.bt],c:'#eef0f3',co:CO[S.co],g:talle()});
/* borde dentado de las muestras */
(()=>{const n=9,a=[],z=5;for(let i=0;i<=n*2;i++)a.push(`${i/(n*2)*100}% ${i%2?z:0}%`);for(let i=1;i<=n*2;i++)a.push(`${i%2?100-z:100}% ${i/(n*2)*100}%`);for(let i=1;i<=n*2;i++)a.push(`${100-i/(n*2)*100}% ${i%2?100-z:100}%`);for(let i=1;i<n*2;i++)a.push(`${i%2?z:0}% ${100-i/(n*2)*100}%`);H.style.setProperty('--di',`polygon(${a})`)})();
let R=null;try{R=Traje($('#cv'))}catch(e){console.error(e)}if(!R)H.classList.add('nogl');
let D=1,V,pc=6,cam=null,fila=Promise.resolve(),tr=0;
const marco=e=>{const b=$('#es').getBoundingClientRect(),w=b.width,h=b.height,cel=innerWidth<=820,ar=cel?50:58,ab=cel?8:10;const W=Math.max(72,2*medio(e.g)+4),A=e.pa?182:84+Math.max(0,e.g[3]);pc=Math.min((w-(cel?16:60))/W,(h-ar-ab)/A);const cx=w/2,top=ar+(h-ar-ab-A*pc)/2;return[-cx/pc,-4-top/pc,w/pc,h/pc]};
function mide(){if(!R)return;const b=$('#es').getBoundingClientRect();D=Math.min(devicePixelRatio||1,2);const w=Math.round(b.width*D),h=Math.round(b.height*D);const c=$('#cv');if(c.width!=w||c.height!=h){c.width=w;c.height=h}}
const ss=()=>D>1.4?1:2;
const calma=()=>new Promise(f=>setTimeout(f,60));
async function arma(modo){const e=E();await R.mapas(e);mide();const V0=V,N1=marco(e);V=N1;
if(!modo||!an||!R.listo){R.cuadro(e,V,0,2);R.muestra(0,D);R.listo=1;cam=e;return}
/* cambia el encuadre: la cámara se aleja o se acerca */
if(Math.abs(V0[2]-N1[2])>V0[2]*.2){const t0=performance.now(),d=650;H.classList.add('mv');await new Promise(f=>{const g=()=>{const t=Math.min(1,(performance.now()-t0)/d),k=t<.5?4*t*t*t:1-Math.pow(-2*t+2,3)/2;const v=V0.map((a,i)=>a+(N1[i]-a)*k);V=v;R.cuadro(t<.5&&!e.pa?{...e,pa:1}:e,v,0,1);R.muestra(0,D);t<1?requestAnimationFrame(g):f()};R.mapas({...e,pa:1}).then(g)});V=N1;await calma();H.classList.remove('mv');R.cuadro(e,V,0,2);R.muestra(0,D);cam=e;return}
R.cuadro(e,V,1,1);const t0=performance.now(),d=820;cam=e;await new Promise(f=>{const g=()=>{const t=Math.min(1,(performance.now()-t0)/d);const k=1-Math.pow(1-t,2.2);R.muestra(k,D);t<1?requestAnimationFrame(g):f()};g()});await calma();R.cuadro(e,V,0,2);R.muestra(0,D);}
let pend=0;const cambia=()=>{pinta();if(!R)return;if(pend)return;pend=1;fila=fila.then(()=>{pend=0;return arma(1)}).catch(e=>console.error(e))};
/* controles */
TELAS.forEach((T,i)=>{const b=document.createElement('button');b.setAttribute('aria-label',T.n);b.title=T.n;const c=document.createElement('canvas');b.append(c);b.onclick=()=>{S.t=i;S.tocada=1;cambia();if(innerWidth<=820)b.scrollIntoView({inline:'center',block:'nearest',behavior:an?'smooth':'auto'})};$('#ms').append(b)});
let im=0;const mues=()=>{if(im<TELAS.length){muestra(TELAS[im],$$('#ms canvas')[im],88,82);im++;setTimeout(mues,0)}};
const seg=(el,o,k,f)=>{for(const i in o){const b=document.createElement('button');b.dataset.k=i;b.textContent=o[i][0];b.onclick=()=>{S[k]=i;f&&f(i);cambia()};el.append(b)}};
seg($('#mo'),MO,'m',i=>{if(i=='ss'){if(!S.tocada)S.t=11;S.co='Negro'}});seg($('#qu'),QU,'q');
const pu=(el,o,k)=>{for(const i in o){const b=document.createElement('button');b.dataset.k=i;b.setAttribute('aria-label',i);b.title=i;b.innerHTML=`<i style="--c:${o[i]}"></i>`;b.onclick=()=>{S[k]=i;cambia()};el.append(b)}};pu($('#co'),CO,'co');pu($('#bt'),BT,'bt');
const P0=$('.pa');P0.dataset.t='a';$$('.tb button').forEach(b=>b.onclick=()=>{P0.dataset.t=b.dataset.t;$$('.tb button').forEach(x=>x.setAttribute('aria-selected',x==b))});
function pinta(){const T=TELAS[S.t];$('#tn').textContent=T.n;$('#td').textContent=T.d;$$('#ms button').forEach((b,i)=>b.setAttribute('aria-pressed',i==S.t));for(const[i,k]of[['mo','m'],['qu','q'],['co','co'],['bt','bt']])$$('#'+i+' button').forEach(b=>b.setAttribute('aria-pressed',b.dataset.k==S[k]));$('#cot').textContent=S.m=='ss'?'Moño':'Corbata';$('#su').innerHTML=CAR+(S.q=='s'?'Agregar el saco':S.q=='a'?'Agregar el ambo':'Agregar el traje');$('#sm').innerHTML=$('#su').innerHTML+' con estas medidas';$('#cv').setAttribute('aria-label',`${QU[S.q][1]} en ${T.n}, ${MO[S.m][1]}`)}
/* medidas: la cinta se arrastra y el saco se dibuja de nuevo */
let mi=-1,dn=localStorage.giuDn||'';const PX=18,FV=[-41.5,-4,83,91],ct=$('#ct');
$('#mi').innerHTML='<svg viewBox="-41.5 -4 83 91" aria-hidden="true"></svg>';
M.forEach((m,i)=>{const b=document.createElement('button');b.innerHTML=`${m.k}<b></b>`;b.onclick=()=>cinta(i);$('#mk').append(b)});
/* por dónde pasa la cinta sobre el saco, con las medidas puestas */
const ruta=i=>{const g=talle();if(i<2){const h=i?19.7+g[1]:21.6+g[0],y=i?46:26;return`M${-h} ${y}Q0 ${y+4.5} ${h} ${y}`}
if(i==3)return`M8.4 2Q13 30 11.6 50T12.6 ${77+g[3]}`;const a=Traje.giro(g),c=Math.cos(a),s=Math.sin(a),q=(x,y)=>{x-=21.5;y-=9;return`${(21.5+g[0]+c*x+s*y).toFixed(2)} ${(9-s*x+c*y).toFixed(2)}`},z=g[2];return`M${q(23.6,8.2)}Q${q(28.5,22)} ${q(29.3,35+z*.2)}T${q(32.2,64.5+z)}`};
function trazo(){const s=$('#mi svg');if(!s.firstChild)s.innerHTML='<path stroke="#0005" stroke-width="2.5" transform="translate(.3,.7)"/><path stroke="#f3c531" stroke-width="2.3"/><path stroke="#201e23" stroke-width="1" stroke-dasharray=".16 .84"/><path stroke="#201e23" stroke-width="2.3" stroke-dasharray=".2 4.8"/>';const d=ruta(mi);$$('path',s).forEach(p=>p.setAttribute('d',d))}
function cinta(i){if(mi==i)return;mi=i;const m=M[i],n=m.b-m.a+3,o=m.a-1.5;let h='';for(let c=Math.ceil(m.a/5)*5;c<=m.b;c+=5)h+=`<b style="left:${(c-o)*PX}px">${c}</b>`;$('#ci').style.width=n*PX+'px';$('#ci').style.setProperty('--o',(-(o%5)*PX)+'px');$('#ci').innerHTML=h;ct.setAttribute('aria-label',m.k+' en centímetros');$('#mv').setAttribute('aria-label',m.k+' en centímetros');ct.setAttribute('aria-valuemin',m.a);ct.setAttribute('aria-valuemax',m.b);$('#mp').textContent=m.p;num();trazo();if(an)$('#mi svg').animate([{opacity:0},{opacity:1}],{duration:260})}
const anc=()=>{const t=$('#mv').value;$('#mv').style.width=[...t].reduce((a,c)=>a+(c==','?.24:.42),.08)+'em'};$('#mv').oninput=anc;
function num(x){const v=med[mi];$('#ci').style.transform=`translate3d(${-((x??v)-M[mi].a+1.5)*PX}px,0,0)`;ct.setAttribute('aria-valuenow',v);ct.setAttribute('aria-valuetext',cmt(v)+' centímetros');if(document.activeElement!=$('#mv'))$('#mv').value=cmt(v);anc();$$('#mk button').forEach((b,j)=>{b.setAttribute('aria-pressed',j==mi);b.lastChild.textContent=cmt(med[j])})}
/* dibujo: liviano mientras se mueve, fino al soltar */
let mf='',rq=0,fin=0;const medf=q=>{if(!R||!R.listo||cam&&!cam.T)return;const e={...E(),pa:0},k=[S.t,S.m,e.in,S.co,S.bt,med,q].join();if(mf==k)return;mf=k;const b=$('#mi'),w=Math.round(b.clientWidth*(q?D:1));if(!w)return;let c=$('canvas',b);c=R.foto(e,FV,w,Math.round(w*91/83),q&&D<1.4?2:1,1,c);if(!c.parentNode)b.prepend(c)};
const mueve=()=>{clearTimeout(fin);if(!rq)rq=requestAnimationFrame(()=>{rq=0;trazo();medf(0)});fin=setTimeout(()=>{medf(1);suelta()},180)};
const graba=()=>{try{localStorage.giuMed=JSON.stringify(toc.map((t,i)=>t?med[i]:0))}catch(e){}};addEventListener('pagehide',()=>{if(!mue)graba()});
const suelta=()=>{graba();fila=fila.then(()=>arma(0)).catch(e=>console.error(e))};
function pon(v,x,auto){const m=M[mi];v=Math.max(m.a,Math.min(m.b,v));x=x==null?null:Math.max(m.a-.6,Math.min(m.b+.6,x));const r=Math.round(v*2)/2;if(!auto)toc[mi]=1;const c=r!=med[mi];med[mi]=r;num(x);if(c)mueve()}
let ag=null,ine=0;const para=()=>{cancelAnimationFrame(ine);ine=0;if(mue){mue=0;med[mi]=v0;num();mueve()}};let mue=0,v0=0;
ct.onpointerdown=e=>{para();ct.setPointerCapture(e.pointerId);ag={x:e.clientX,v:med[mi],t:performance.now(),u:0,l:e.clientX};ct.classList.add('on')};
ct.onpointermove=e=>{if(!ag)return;const n=performance.now(),d=Math.max(1,n-ag.t);ag.u=ag.u*.6+(e.clientX-ag.l)/d*.4;ag.t=n;ag.l=e.clientX;const x=ag.v-(e.clientX-ag.x)/PX;pon(x,x)};
ct.onpointerup=ct.onpointercancel=e=>{if(!ag)return;let u=performance.now()-ag.t>60?0:ag.u,x=ag.v-(ag.l-ag.x)/PX,t=performance.now();ag=null;ct.classList.remove('on');const g=()=>{const n=performance.now(),d=Math.min(40,n-t);t=n;u*=Math.pow(.994,d);if(!an||Math.abs(u)<.04){toc[mi]=1;num();return}x-=u*d/PX;if(x<M[mi].a||x>M[mi].b)u=0;pon(x,x);ine=requestAnimationFrame(g)};g()};
ct.onkeydown=e=>{const d={ArrowRight:.5,ArrowUp:.5,ArrowLeft:-.5,ArrowDown:-.5,PageUp:5,PageDown:-5}[e.key];if(d){e.preventDefault();para();pon(med[mi]+d)}};
$$('.mas').forEach(b=>b.onclick=()=>{para();pon(med[mi]+b.dataset.d/2)});
$('#mv').onfocus=e=>{para();e.target.select()};$('#mv').onchange=e=>{const v=parseFloat(e.target.value.replace(',','.'));if(v)pon(v);e.target.value=cmt(med[mi]);anc()};$('#mv').onkeydown=e=>{if(e.key=='Enter')e.target.blur()};
/* la primera vez la cinta se mueve sola, para que se entienda */
const sola=()=>{if(!an||toc.some(x=>x)||ag||mi)return;v0=med[0];mue=1;const t0=performance.now();const g=()=>{if(!mue)return;const t=(performance.now()-t0)/2600;if(t>=1){mue=0;med[0]=v0;num();mueve();return}const x=v0+9*Math.sin(t*Math.PI*2)*(1-t*.35);pon(x,x,1);ine=requestAnimationFrame(g)};g()};
$('#sm').onclick=()=>{para();toc.fill(1);suelta();$('#su').click()};
const DN={v:'Va a tu casa o a tu oficina, sin cargo. Te muestra los muestrarios y te toma las medidas ahí.',i:'Te las toma por videollamada: él te guía y vos ponés la cinta. Después te llega a tu provincia.'};
const ubica=()=>{$$('#dn button').forEach(b=>b.setAttribute('aria-pressed',b.dataset.k==dn));$('#dt').textContent=DN[dn]||'Lo que marcás acá es para ver el saco. El molde se corta con las medidas que te toma el sastre.'};$$('#dn button').forEach(b=>b.onclick=()=>{dn=b.dataset.k;localStorage.giuDn=dn;ubica()});
new IntersectionObserver(([x],o)=>{if(x.isIntersecting)fila.then(()=>medf(1))},{rootMargin:'120px'}).observe($('#medidas'));
new IntersectionObserver(([x],o)=>{if(x.isIntersecting){o.disconnect();setTimeout(()=>fila.then(sola),350)}},{threshold:1}).observe(ct);cinta(0);
/* fotos de telas */
[['scabal',636,1092,'Scabal','Londres y Bruselas'],['loro',636,853,'Loro Piana','Lana, lino y seda'],['reda',616,843,'Reda','Súper 110, 130 y 150'],['valbiella',616,998,'Valbiella','Cashmere, seda y lino'],['piana',616,768,'Loro Piana','Colección Mare']].forEach(f=>$('#fo').insertAdjacentHTML('beforeend',`<figure><img src="img/${f[0]}.webp" width="${f[1]}" height="${f[2]}" loading="lazy" alt="Tela o muestrario de ${f[3]}"><figcaption><b>${f[3]}</b>${f[4]}</figcaption></figure>`));
/* pedido */
let C=[];try{C=JSON.parse(localStorage.giuDemo||'[]')}catch(e){}const X={o:'',f:''};const guarda=()=>{try{localStorage.giuDemo=JSON.stringify(C)}catch(e){}$('#nc').textContent=C.length||''};
const texto=()=>{const m=M.map((a,i)=>toc[i]&&`${a.k.toLowerCase()} ${cmt(med[i])} cm`).filter(Boolean);return`Hola! Quiero encargar:\n${C.map(i=>'- '+i.n+'. '+i.d+'.').join('\n')}\n`+(X.o?`Es para ${X.o}.\n`:'')+(X.f?`Lo necesito para el ${X.f.split('-').reverse().join('/')}.\n`:'')+(dn?(dn=='v'?'Estoy en Capital o Gran Buenos Aires, para la visita.\n':'Estoy en el interior, para la videollamada.\n'):'')+(m.length?`Medidas que marqué: ${m.join(', ')}.\n`:'')+'Me pasás precio y demora?'};
const pr=()=>{const t=$('#pl pre');if(t)t.textContent=texto()};
function carro(){guarda();const p=$('#pl');if(!C.length){p.innerHTML='<p class="vc">Todavía no agregaste nada.</p><button class="bo" id="vo">Elegir una tela</button>';$('#vo').onclick=()=>{$('#dp').close();$('#traje').scrollIntoView()};return}
p.innerHTML=C.map((i,k)=>`<div class="it"><img src="${i.f}" alt=""><p><b>${i.n}</b><span>${i.d}. Precio a confirmar.</span></p><button data-i="${k}">Quitar</button></div>`).join('')+`<div class="c2"><label class="cm">¿Para qué es?<input id="xo" placeholder="Un casamiento" maxlength="60"></label><label class="cm">¿Para cuándo?<input id="xf" type="date"></label></div><pre></pre><button class="bo" id="cy">Copiar el mensaje</button><p class="no">Pegalo en un mensaje a @giuseppe.sastreria en Instagram. En esta muestra no se envía nada.</p>`;$('#xo').value=X.o;$('#xf').value=X.f;$('#xo').oninput=e=>{X.o=e.target.value.trim();pr()};$('#xf').oninput=e=>{X.f=e.target.value;pr()};$$('[data-i]',p).forEach(b=>b.onclick=()=>{C.splice(+b.dataset.i,1);carro()});$('#cy').onclick=async e=>{let ok=1;try{await navigator.clipboard.writeText(texto())}catch(x){ok=0;const r=document.createRange();r.selectNodeContents($('#pl pre'));const s=getSelection();s.removeAllRanges();s.addRange(r)}e.target.textContent=ok?'Mensaje copiado':'Seleccionado, copialo'};pr()}
const abre=()=>{carro();if(!$('#dp').open)$('#dp').showModal()};$('#abre').onclick=abre;$('.ce').onclick=()=>$('#dp').close();$('#dp').onclick=e=>{if(e.target==$('#dp'))$('#dp').close()};
$('#su').onclick=async()=>{const b=$('#su');if(b.dataset.o)return;b.dataset.o=1;const T=TELAS[S.t],e={...E(),pa:0};let f='img/logo.webp';if(R){await fila;const k=Math.max(1,(medio(e.g)+3)/37,(84+Math.max(0,e.g[3]))/86),V=[-37*k,-5,74*k,88*k];const q=Math.min(D,1.5)*.8,g=R.foto(e,V,Math.round(560*q),Math.round(666*q),1,1,$('#ec')),m=document.createElement('canvas');m.width=192;m.height=228;const x=m.getContext('2d');x.imageSmoothingQuality='high';x.drawImage(g,0,0,192,228);f=m.toDataURL('image/webp',.85)}C.push({n:`${QU[S.q][1]} en ${T.n}`,d:`${MO[S.m][1][0].toUpperCase()+MO[S.m][1].slice(1)}, botones ${S.bt=='Carey'?'de carey':S.bt=='Nácar'?'de nácar':S.bt.toLowerCase()+(S.bt=='Azul'?'es':'s')}`,f});guarda();if(an&&R){await calma();$('#em').classList.add('on');await new Promise(r=>setTimeout(r,2650));$('#em').classList.remove('on')}delete b.dataset.o;abre()};
/* arranque */
pinta();ubica();guarda();addEventListener('scroll',()=>$('header').classList.toggle('f',scrollY>40),{passive:true});
let rz;const WW=()=>innerWidth+'x'+Math.round($('#es').clientHeight);let w0=WW();addEventListener('resize',()=>{clearTimeout(rz);rz=setTimeout(()=>{if(WW()==w0)return;w0=WW();fila=fila.then(()=>arma(0)).then(()=>{})},160)});
mues();if(R){fila=arma(0).then(()=>{H.classList.add('ok');setTimeout(()=>['sp','dp','ss','a1','a2','pa'].reduce((p,n)=>p.then(()=>R.mapas({m:n,in:n})),Promise.resolve()),1200)}).catch(e=>{console.error(e);H.classList.add('nogl')})}
