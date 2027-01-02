const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)],an=document.documentElement.classList.contains('an'),pe=n=>'$'+n.toLocaleString('es-AR'),nu=n=>String(n).replace('.',',');
const CA='<svg viewBox="0 0 24 24"><path d="M3 4h2.4l2.3 11h10l2-8H6.3"/><circle cx="9" cy="19.5" r="1.4"/><circle cx="16.5" cy="19.5" r="1.4"/></svg>';
const IM={},img=u=>IM[u]||(IM[u]=new Promise((s,n)=>{const i=new Image;i.onload=()=>(i.decode?i.decode():Promise.resolve()).then(()=>s(i),()=>s(i));i.onerror=n;i.src=u}));
const S={n:1,kg:80,u:'pescar',k:'wave',c:'amarillo',lista:[],toco:0,b:0};let P=[];try{P=JSON.parse(localStorage.rockerDemo||'[]')}catch(e){}
const est=$('.es'),cv=$('#cv'),R=Rio(cv,!an);if(!R)document.documentElement.classList.add('nogl');
const foto=(k,c)=>`k/${k}-${c}.webp`,stock=(k,c)=>M[k].s.split(' ').includes(c),colores=k=>(M[k].cs||(k=='stingray'?M[k].s:'amarillo naranja rojo limon manzana celeste azul')).split(' ');
/* --- lugar del kayak en el río --- */
let G={W:1,H:1,x:0,y:0,a:0,m:200};
function mide(){listo=1;const W=est.clientWidth,H=est.clientHeight,mo=W<=860,q=e=>{const r=e.getBoundingClientRect(),b=est.getBoundingClientRect();return[r.top-b.top,r.bottom-b.top]};
est.style.setProperty('--ph',$('#p1').offsetHeight+'px');est.style.setProperty('--ph2',$('#p2').offsetHeight+'px');
const ar=mo?q($('.t1'))[1]+4:Math.max(q($('.t1'))[1],q($('.fi'))[1])-6,ab=mo?q($('.fi'))[0]-6:q($('#p1'))[0]-38,al=ab-ar,an0=W-(mo?24:80);
let m=0,a=0;for(let t=0;t<=(mo?.62:.1);t+=.02){const c=Math.cos(t),s=Math.sin(t),z=Math.min(an0/(4.25*c+.9*s),(al-(mo?0:4))/(4.25*s+.92*c));if(z>m+.5){m=z;a=-t}}
m=Math.min(m,W*.8/4.2+(mo?99:0),mo?999:238);G={W,H,x:W/2,y:(ar+ab)/2,a,m,mo,al};if(R){R.medida(W,H,dpr);R.nombre(M[S.k].n.toUpperCase(),G.a,W*(mo?.98:.86),G.y)}cota()}
let inte=0;try{const g=document.createElement('canvas').getContext('webgl'),x=g&&g.getExtension('WEBGL_debug_renderer_info');inte=/intel|swift/i.test(x?g.getParameter(x.UNMASKED_RENDERER_WEBGL):'')}catch(e){}
let dpr=Math.min(devicePixelRatio||1,inte?1:1.6);
function cota(){const k=M[S.k],L=k.l*G.m,A=k.a*G.m,c=Math.cos(G.a),s=Math.sin(G.a),o=A/2+(G.mo?8:12),x=G.x-L/2*c-o*s,y=G.y-L/2*s+o*c,e=$('#cota');e.style.width=L+'px';e.style.transform=`translate(${x}px,${y}px) rotate(${G.a}rad)`;e.children[1].textContent=nu(k.l.toFixed(2))+' m'}
/* --- elegir --- */
function filtra(){return Object.keys(M).filter(k=>{const m=M[k];return m.u.includes(S.u)&&m.g>=S.n&&m.c>=S.kg}).sort((a,b)=>M[a].$-M[b].$)}
function elige(k,c,sin){const m=M[k],cam=k!=S.k;S.k=k;if(!c)c=stock(k,S.c)?S.c:m.s.split(' ')[0];const cc=c!=S.c;S.c=c;
$('#dt').innerHTML=`<li><b>${nu(m.a.toFixed(2))} m</b>de ancho</li><li><b>${m.p} kg</b>pesa vacío</li><li><b>${m.c} kg</b>lleva, más equipo</li>`;
$('#co').innerHTML=colores(k).map(x=>`<button data-k="${x}" class="${stock(k,x)?'':'no'}" aria-pressed="${x==c}" aria-label="${C[x][0]}${stock(k,x)?'':', sin stock'}" title="${C[x][0]}"><i style="--c:${C[x][1]}"></i></button>`).join('');
$('#cn').textContent=(k=='stingray'&&c=='manzana'?'Verde':C[c][0])+(stock(k,c)?'':', sin stock');
$('#no').textContent=m.n;$('#qq').textContent=S.aviso||m.q;const i=S.lista.indexOf(k),n=S.lista.length;$('#cu').textContent=pe(m.$);$('#an').hidden=$('#si').hidden=n<2;const b=$('#su');b.disabled=!stock(k,c);b.innerHTML=b.disabled?'Elegí otro color':CA+'Agregar';
if(R&&(cam||cc||sin)){const pido=S.pido=(S.pido||0)+1;img(foto(k,c)).then(im=>{if(pido!=S.pido)return;if(cam&&an&&!sin)cambia(im,k);else if(cam||sin||!an){R.kayak(im);pone(k);R.nombre(m.n.toUpperCase(),G.a,G.W*(G.mo?.98:.86),G.y)}else R.color(im);pinta1()})}else if(!R)$('#plano').src=foto(k,c);
mide1();colores(k).forEach(x=>setTimeout(()=>img(foto(k,x)),900))}
function mide1(){requestAnimationFrame(()=>{mide();pone(S.k);pinta1()})}
function pone(k){if(!R)return;const m=M[k],r=m.a/m.l;R.k.L=m.l*G.m;R.k.A=R.k.L*([.256,.267,.267,.225,.227,.226,.228,.26][Object.keys(M).indexOf(k)]||r);R.kk=k}
let viaje=null;function cambia(im,k){viaje={t:0,im,k,sal:1}}
function busca(pri){S.aviso='';if(S.u=='parado'){S.n=1;if(S.kg>120)S.aviso='La tabla lleva a una persona de hasta 120 kilos. Con más peso, mirá los kayaks.'}S.lista=filtra();if(!S.lista.length)S.lista=[S.u=="parado"?"stingray":"warriorfishing"];
$$('#sp button').forEach(b=>{b.setAttribute('aria-pressed',b.dataset.k==S.n);b.disabled=S.u=='parado'&&b.dataset.k>1});$$('#pa button').forEach(b=>b.setAttribute('aria-pressed',b.dataset.k==S.u));$('#kg').value=S.kg;$('#kg').style.setProperty('--v',(S.kg-40)/2.4+'%');$('#ok').textContent=S.kg+' kg';
if(pri||!S.lista.includes(S.k))elige(S.lista[0]);else elige(S.k,S.c)}
$('#sp').onclick=e=>{const b=e.target.closest('button');if(!b)return;S.n=+b.dataset.k;if(!S.toco)S.kg=[0,80,150,220][S.n];busca(1)};
$('#pa').onclick=e=>{const b=e.target.closest('button');if(!b)return;S.u=b.dataset.k;busca(1)};
$('#kg').oninput=e=>{S.toco=1;S.kg=+e.target.value;busca()};
$('#co').onclick=e=>{const b=e.target.closest('button');if(b){const k=b.dataset.k;elige(S.k,k);$(`#co [data-k=${k}]`).focus({preventScroll:true})}};
const mueve=d=>{const n=S.lista.length;elige(S.lista[(S.lista.indexOf(S.k)+d+n)%n])};$('#an').onclick=()=>mueve(-1);$('#si').onclick=()=>mueve(1);
/* --- dibujo --- */
let vis=1,ult=0,s=0,px=0,py=0,ty=0,ry=0,lento=0,desde=0;
function paso(t){const dt=Math.min(.1,(t-ult)/1000||.016);if(ult&&an){if(dt>.045)lento++;else lento=Math.max(0,lento-.25);if(lento>24&&dpr>.72){dpr=Math.max(.7,dpr*.8);lento=0;mide()}}ult=t;cuadro(dt)}
let listo=0;function cuadro(dt){if(!R||!listo)return;T0+=dt;const r=$('.rio').getBoundingClientRect(),q=est.clientHeight,ob=Math.max(0,Math.min(1,(-r.top+24)/q));s=an?s+(ob-s)*Math.min(1,dt*9):ob;const b=s>.42?1:0;if(b!=S.b){S.b=b;est.classList.toggle('b',!!b)}
const e=Math.max(0,Math.min(1,(s-.45)/.45)),kk=1-Math.pow(1-e,3);$('#ki').style.setProperty('--k',kk);
const k=R.k,c=Math.cos(G.a),n=Math.sin(G.a);ry+=((ty-G.y)*.06*(px?1:0)-ry)*Math.min(1,dt*2);let ad=0;R.texto=Math.max(0,1-s*3.4);
if(viaje){viaje.t+=dt;if(viaje.sal){const u=viaje.t/.42;ad=u*u*G.W*.95;R.texto*=Math.max(0,1-u*1.5);if(u>=1){R.kayak(viaje.im);pone(viaje.k);R.nombre(M[viaje.k].n.toUpperCase(),G.a,G.W*(G.mo?.98:.86),G.y);viaje.sal=0;viaje.t=0;ad=-G.W}}else{const u=Math.min(1,viaje.t/.95),z=1-Math.pow(1-u,3.2);ad=-(1-z)*G.W*.95;R.texto*=u*u;if(u>=1)viaje=null}}
const sx=s*s*G.W*3.2;k.a=G.a+Math.sin(T0*.7)*.012+ry*.0016;k.x=G.x+(ad+sx)*c;k.y=G.y+(ad+sx)*n+Math.sin(T0*.9)*2.5+ry;k.op=sx>G.W*1.2?0:1;
const v=G.mo?85:130;const f1=[-v*c,-v*n],gi=Math.min(1,s*1.5);R.flow=[f1[0]*(1-gi),f1[1]*(1-gi)+gi*-55];R.fuerza=viaje?3.4:2.1;
if(s>.6&&$('#ki').classList.contains('kf')){const g=$('.kg').getBoundingClientRect(),o=est.getBoundingClientRect(),j=Math.sin(T0*5)*.03;for(const[x,y]of[[.07,.79],[.92,.83],[.24,.46],[.79,.44]])R.gota(g.left-o.left+g.width*x,g.top-o.top+g.height*y,13,.02+j)}
R.pinta(dt)}
let T0=0,pq=0;const pinta1=()=>{if(an||!R||pq)return;pq=1;requestAnimationFrame(()=>{pq=0;viaje=null;for(let i=0;i<8;i++)cuadro(.016)})};
let raf=0;const bucle=t=>{raf=0;if(!vis)return;paso(t);raf=requestAnimationFrame(bucle)};const anda=()=>{if(an&&R&&vis&&!raf){ult=0;raf=requestAnimationFrame(bucle)}};
new IntersectionObserver(e=>{vis=e[0].isIntersecting&&!document.hidden;anda()}).observe(est);document.addEventListener('visibilitychange',()=>{vis=!document.hidden&&est.getBoundingClientRect().bottom>0;anda()});
addEventListener('scroll',()=>{$('header').classList.toggle('f',scrollY>innerHeight*1.9);if(!an)pinta1()},{passive:true});
let rt;addEventListener('resize',()=>{clearTimeout(rt);rt=setTimeout(()=>{if(est.clientWidth!=G.W||Math.abs(est.clientHeight-G.H)>2){mide();pone(S.k);pinta1()}guarda()},120)});
const toca=(e,f)=>{const r=est.getBoundingClientRect();px=e.clientX-r.left;py=ty=e.clientY-r.top;R&&R.gota(px,py,f>.3?17:11,f)};
est.addEventListener('pointermove',e=>{if(an)toca(e,.11)},{passive:true});est.addEventListener('pointerdown',e=>{if(an)toca(e,.75)},{passive:true});est.addEventListener('pointerleave',()=>px=0);
/* --- flotadores --- */
const K={f:1,e:0},kpr=()=>K.f&&K.e?410000:K.f?330000:K.e?290000:0,kno=()=>K.f&&K.e?'Kit flotadores con soporte para motor':K.f?'Kit flotadores':'Kit soporte para motor';
function kit(){$('#ki').classList.toggle('kf',!!K.f);$('#ki').classList.toggle('ke',!!K.e);$('#kf').setAttribute('aria-pressed',!!K.f);$('#ke').setAttribute('aria-pressed',!!K.e);$('#ket').textContent=K.f?'El motor va aparte':'Con su barra, sin motor';const p=kpr();$('#kt').textContent=p?pe(p):'';$('#kn').textContent=p?(K.f&&K.e?'Los dos juntos':''):'Prendé algo para verlo puesto';$('#ks').disabled=!p;$('#ks').innerHTML=CA+'Agregar kit';pinta1()}
$('#kf').onclick=()=>{K.f=+!K.f;kit()};$('#ke').onclick=()=>{K.e=+!K.e;kit()};
/* --- medidas --- */
const GM=[['one','celeste'],['stingray','rojo'],['wave','limon'],['twin','naranja'],['mirage','azul'],['warriorfishing','amarillo']];let lar=350;
$('#gk').innerHTML=GM.map(([k,c])=>`<button data-k="${k}" aria-label="Ver ${M[k].n}"><img src="${foto(k,c)}" alt="${M[k].n}, ${nu(M[k].l)} metros" loading="lazy"></button>`).join('');
$('#ga').insertAdjacentHTML('afterend','<div class="gn">'+GM.map(([k])=>`<div><b>${M[k].n.replace(' Fishing','<span class="w"> Fishing</span>')}</b>${nu(M[k].l.toFixed(2))} m<br>${M[k].p} kg</div>`).join('')+'</div>');
function guarda(){const g=$('#ga'),H=g.clientHeight,e=H/460;$$('#gk button').forEach(b=>{const m=M[b.dataset.k];b.firstChild.style.height=m.l*100*e+'px';b.classList.toggle('no',m.l*100>lar)});$('#li').style.top=H-lar*e+'px';$('#li span').textContent=nu((lar/100).toFixed(2))+' m';$('#li').setAttribute('aria-valuenow',lar);const n=GM.filter(([k])=>M[k].l*100<=lar).length;$('#gr').textContent=n==GM.length?'Te entran todos. Tocá uno para verlo en el agua.':n?`Te entran ${n} de ${GM.length}. Tocá uno para verlo en el agua.`:'Parado no entra ninguno. El más corto mide 2,90 m.'}
const li=$('#li'),mvl=e=>{const r=$('#ga').getBoundingClientRect();lar=Math.max(250,Math.min(450,Math.round((r.bottom-5-e.clientY)/($('#ga').clientHeight/460)/5)*5));guarda()};li.onpointerdown=e=>{li.setPointerCapture(e.pointerId);li.onpointermove=mvl;e.preventDefault()};li.onpointerup=li.onpointercancel=()=>li.onpointermove=null;li.onkeydown=e=>{const d={ArrowUp:5,ArrowDown:-5,ArrowRight:5,ArrowLeft:-5}[e.key];if(d){e.preventDefault();lar=Math.max(250,Math.min(450,lar+d));guarda()}};
function ver(k){const m=M[k];S.toco=1;S.u=m.u[0];S.n=m.g>1?2:1;S.kg=Math.min(m.c,m.g>1?150:80);S.lista=filtra();S.k0=S.k;if(!S.lista.includes(k))S.lista.push(k);const o=S.k;S.k=o;busca1(k);scrollTo({top:0})}
function busca1(k){const o=S.k;S.k=k;const t=elige;S.k=o;S.aviso='';$$('#sp button').forEach(b=>{b.setAttribute('aria-pressed',b.dataset.k==S.n);b.disabled=S.u=='parado'&&b.dataset.k>1});$$('#pa button').forEach(b=>b.setAttribute('aria-pressed',b.dataset.k==S.u));$('#kg').value=S.kg;$('#kg').style.setProperty('--v',(S.kg-40)/2.4+'%');$('#ok').textContent=S.kg+' kg';t(k)}
$('#gk').onclick=e=>{const b=e.target.closest('button');if(b)ver(b.dataset.k)};
/* --- equipo --- */
let xg='chaleco';const E=X.map(()=>[0,0]);const liso=i=>!/anorak|boya|carrito|cuna|valija|sobre|mochila/.test(X[i][3][0][0]);
function equipo(){$('#xg').innerHTML=Object.entries(XG).map(([k,n])=>`<button data-k="${k}" aria-pressed="${k==xg}">${n}</button>`).join('');$('#xl').innerHTML=X.map((x,i)=>x[0]!=xg?'':tarjeta(x,i)).join('')}
function tarjeta(x,i){const[g,n,p,c,t,d]=x,e=E[i],v=c[e[0]];return`<article data-i="${i}"><div class="im${liso(i)?'':' f'}"><img src="img/x-${v[0]}.webp" alt="${n}${v[1]?', '+v[1]:''}"${n=='Bolso estanco'?` style="transform:scale(${[.72,.86,1][e[1]]})"`:''}></div><h3>${n}</h3><p>${d=='valija'?'La medida justa para tu '+M[S.k].n:d}</p>${c.length>1?`<div class="va" data-v="0">${c.map((q,j)=>`<button data-j="${j}" aria-pressed="${j==e[0]}">${q[1]}</button>`).join('')}</div>`:''}${t?`<div class="va" data-v="1">${t.map((q,j)=>`<button data-j="${j}" aria-pressed="${j==e[1]}">${q}</button>`).join('')}</div>`:''}<p class="pr">${pe(p)}</p><button class="bo" data-a>${CA}Agregar</button></article>`}
$('#xg').onclick=e=>{const b=e.target.closest('button');if(b){xg=b.dataset.k;equipo()}};
$('#xl').onclick=e=>{const a=e.target.closest('article'),b=e.target.closest('button');if(!a||!b)return;const i=+a.dataset.i,x=X[i];if('a'in b.dataset){const v=x[3][E[i][0]];suma({t:'x',n:x[1],d:[v[1],x[4]&&x[4][E[i][1]],x[5]=='valija'&&'Para '+M[S.k].n].filter(Boolean).join(', '),p:x[2],f:`img/x-${v[0]}.webp`});abre()}else{const q=+b.parentNode.dataset.v;E[i][q]=+b.dataset.j;const o=document.createElement('div');o.innerHTML=tarjeta(x,i);a.replaceWith(o.firstChild)}};
/* --- en el agua --- */
$('#fo').innerHTML=F.map(([f,t,k])=>`<figure><img src="img/p-${f}.webp" width="448" height="606" alt="${t}" loading="lazy"><figcaption><span>${t}</span><button data-k="${k}">Ver ${M[k].n}</button></figcaption></figure>`).join('');$('#fo').onclick=e=>{const b=e.target.closest('button');if(b)ver(b.dataset.k)};
/* --- pedido --- */
const dp=$('#dp');function suma(o){const q=P.find(x=>x.n==o.n&&x.d==o.d);q?q.q++:P.push({...o,q:1});guar()}function guar(){try{localStorage.rockerDemo=JSON.stringify(P)}catch(e){}const n=P.reduce((a,x)=>a+x.q,0);$('#nc').textContent=n||'';ped()}
function ped(){const el=$('#pl');if(!P.length){el.innerHTML='<p>Todavía no agregaste nada. Empezá por el kayak: decí quiénes suben y cuánto pesan.</p>';return}const t=P.reduce((a,x)=>a+x.p*x.q,0);
el.innerHTML=P.map((x,i)=>`<div class="it"><div class="mi ${x.t}"><img src="${x.f}" alt=""></div><div><b>${x.n}</b><small>${x.d}</small></div><div><span>${x.q>1?x.q+' x ':''}${pe(x.p)}</span><button data-i="${i}">Sacar</button></div></div>`).join('')+`<div class="to"><span>Total</span><span>${pe(t)}</span></div><p>Sin el envío. Hasta 12 cuotas sin interés.</p><label for="lo">¿A qué localidad va?</label><input id="lo" autocomplete="address-level2" placeholder="Tu localidad"><button class="bo" id="am">Armar mi mensaje</button><div id="ms" aria-live="polite"></div>`;
$('#am').onclick=()=>{const l=$('#lo').value.trim();$('#ms').innerHTML='<div class="msg"></div><p style="margin-top:10px">En la tienda real, este mensaje sale directo al WhatsApp de Rocker.</p>';$('.msg').textContent='Hola Rocker, quiero hacer este pedido:\n\n'+P.map(x=>`${x.q>1?x.q+' x ':''}${x.n}${x.d?' ('+x.d+')':''}, ${pe(x.p*x.q)}`).join('\n')+`\n\nTotal ${pe(t)}, sin el envío.`+(l?`\nEs para ${l}.`:'');$('.msg').scrollIntoView({block:'nearest'})}}
$('#pl').addEventListener('click',e=>{const b=e.target.closest('[data-i]');if(b){const x=P[b.dataset.i];x.q>1?x.q--:P.splice(b.dataset.i,1);guar()}});
const abre=()=>{ped();dp.open||dp.showModal();dp.scrollTop=0};$('#abre').onclick=abre;$('.ce').onclick=()=>dp.close();dp.onclick=e=>{if(e.target==dp)dp.close()};
/* --- embalaje: film negro con la marca y cintas --- */
async function emb(f,r){const em=$('#em'),ek=$('.ek');if(!an)return;const[i,l]=await Promise.all([img(f),img('img/logo.webp')]);ek.style.aspectRatio=1/r;ek.querySelector('img').src=f;const c=document.createElement('canvas');c.width=1000;c.height=Math.round(1000*r);const x=c.getContext('2d');x.translate(c.width/2,c.height/2);x.rotate(Math.PI/2);x.drawImage(i,-c.height/2,-c.width/2,c.height,c.width);x.setTransform(1,0,0,1,0,0);x.globalCompositeOperation='source-atop';x.fillStyle='#15191a';x.fillRect(0,0,1000,c.height);for(let a=-300;a<1100;a+=46){const g=x.createLinearGradient(a,0,a+46,16);g.addColorStop(0,'#ffffff00');g.addColorStop(.5,'#ffffff22');g.addColorStop(.62,'#ffffff05');g.addColorStop(1,'#00000030');x.save();x.transform(1,0,.35,1,0,0);x.fillStyle=g;x.fillRect(a,0,46,c.height);x.restore()}const g=x.createLinearGradient(0,0,0,c.height);g.addColorStop(.1,'#ffffff30');g.addColorStop(.35,'#ffffff08');g.addColorStop(1,'#00000066');x.fillStyle=g;x.fillRect(0,0,1000,c.height);x.globalAlpha=.94;const w=200,h=w*78/447;for(const q of[373,631])x.drawImage(l,q-w/2,c.height/2-h/2,w,h);
const fi=$('.fi1');fi.replaceChildren(c);em.className='';void em.offsetWidth;em.classList.add('v');await new Promise(r=>setTimeout(r,2250));em.classList.add('s');await new Promise(r=>setTimeout(r,480));em.className=''}
$('#su').onclick=async()=>{const m=M[S.k],f=foto(S.k,S.c),o={t:'k',n:'Kayak '+m.n,d:$('#cn').textContent+'. Con '+m.inc,p:m.$,f};if(S.k=='stingray')o.n='Tabla Stingray';const b=$('#su');if(b.dataset.o)return;b.dataset.o=1;suma(o);await emb(f,R?R.k.A/R.k.L:.25).catch(()=>{});delete b.dataset.o;abre()};
$('#ks').onclick=()=>{suma({t:'x',n:kno(),d:'Va en todos los modelos. Color a confirmar',p:kpr(),f:K.f?'img/flot-d.webp':'img/espejo.webp'});abre()};
/* --- inicio --- */
kit();equipo();guarda();guar();
(async()=>{S.lista=filtra();S.k='wave';await document.fonts.load('italic 900 40px Ka').catch(()=>{});$$('#sp button').forEach(b=>b.setAttribute('aria-pressed',b.dataset.k==S.n));busca();mide();if(R){const[a,k]=await Promise.all([img('img/agua.webp'),img(foto(S.k,S.c))]);R.agua(a);pone(S.k);if(an)viaje={t:0,im:k,k:S.k,sal:0};R.kayak(k);R.nombre(M[S.k].n.toUpperCase(),G.a,G.W*(G.mo?.98:.86),G.y)}document.documentElement.classList.add('ok3');pinta1();anda()})();
