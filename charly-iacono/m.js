(()=>{const $=s=>document.querySelector(s),mov=document.documentElement.classList.contains('mov');
/* ---------- jueguitos ---------- */
const H=$('.hero'),yo=$('.yo'),P=$('#pel'),cu=$('#cuenta');
document.querySelectorAll('.nom>span').forEach(s=>s.innerHTML=[...s.textContent].map(c=>`<i>${c}</i>`).join(''));
const le=[...document.querySelectorAll('.nom i')].map(e=>({e,y:0,v:0,r:0,w:0}));
let W,A,r,pie,b={x:0,y:0,vx:0,vy:0,a:0,w:0},est='pie',n=0,rec=0,raf=0,ul=0,prox=0,vis=true;
function medir(){const h=H.getBoundingClientRect(),y=yo.getBoundingClientRect(),k=y.width/1452;W=h.width;A=innerWidth<=900?y.bottom-h.top:h.height;r=91*k;P.style.width=r*2.07+'px';pie={x:y.left-h.left+629*k,y:y.top-h.top+(87-150)*k};
 for(const l of le){const q=l.e.getBoundingClientRect();l.q={x0:q.left-h.left,x1:q.right-h.left,y0:q.top-h.top+q.height*.15-l.y,y1:q.bottom-h.top-q.height*.12-l.y}}
 if(est==='pie'&&!b.vy){b.x=pie.x;b.y=pie.y}pinta()}
const pinta=()=>{P.style.transform=`translate(${b.x-r*1.035}px,${b.y-r*1.035}px) rotate(${b.a}rad)`};
const dice=t=>cu.innerHTML=t,jue=k=>k===1?'1 jueguito':k+' jueguitos';
function toque(px){if(!pie||est==='vuelve')return;const g=A*2.3;if(est==='pie'){est='juego';n=0}n++;const d=px==null?(W*.5-b.x)/W*.9+(Math.random()-.5)*.3:Math.max(-1,Math.min(1,(b.x-px)/r));b.vy=-Math.sqrt(2*g*A*.44);b.vx=d*W*(W<700?.42:.26);b.w=b.vx/r*.8+(Math.random()-.5)*3;dice(`<b>${n}</b> ${n===1?'jueguito':'jueguitos'}`);anda()}
function choca(s){for(const l of le){const q=l.q;if(b.x>q.x0-r*.45&&b.x<q.x1+r*.45&&b.y>q.y0-r*.6&&b.y<q.y1+r*.6&&!l.to){l.to=1;l.v+=Math.max(-900,Math.min(900,b.vy*.55));l.w+=(b.x>(q.x0+q.x1)/2?1:-1)*4}else if(l.to&&!(b.x>q.x0-r&&b.x<q.x1+r&&b.y>q.y0-r&&b.y<q.y1+r))l.to=0}}
function paso(t){const e=Math.min(.033,(t-ul)/1000||.016);ul=t;const g=A*2.3;let v=est!=='pie'||b.vy!==0;
 if(est==='juego'||est==='cae'){b.vy+=g*e;b.x+=b.vx*e;b.y+=b.vy*e;b.a+=b.w*e;if(b.x<r){b.x=r;b.vx=Math.abs(b.vx)*.8}if(b.x>W-r){b.x=W-r;b.vx=-Math.abs(b.vx)*.8}if(b.y<r&&b.vy<0){b.y=r;b.vy*=-.3}if(mov)choca();
  if(b.y>A-r){if(est==='juego'){rec=Math.max(rec,n);est='cae';dice(`Hiciste ${jue(n)}. ${n<rec?'Tu récord es '+rec+'. ':''}Tocá la pelota y probá otra vez.`);b.vy*=-.5;b.y=A-r;cae=t}else{b.y=A-r;b.vy*=-.5}}
  if(est==='cae'&&t-cae>1100){est='vuelve';b.x=pie.x;b.y=-r*2;b.vx=0;b.vy=0;b.w=3}}
 else if(est==='vuelve'||b.vy!==0){b.vy+=g*e;b.y+=b.vy*e;b.a+=b.w*e;if(mov)choca();if(b.y>=pie.y&&b.vy>0){b.y=pie.y;if(est==='vuelve'&&b.vy>A*.5)b.vy*=-.3;else{b.vy=0;est='pie';prox=t+2600}}}
 else if(mov&&vis&&t>prox){b.vy=-Math.sqrt(2*g*Math.min(A*.24,pie.y+r));b.w=(Math.random()-.5)*9;v=true}
 if(mov)for(const l of le){if(l.y||l.v||l.r||l.w){l.v+=(-l.y*260-l.v*9)*e;l.y+=l.v*e;l.w+=(-l.r*220-l.w*8)*e;l.r+=l.w*e;if(Math.abs(l.y)+Math.abs(l.v)*.05+Math.abs(l.r)*50<.2)l.y=l.v=l.r=l.w=0;l.e.style.transform=l.y||l.r?`translateY(${l.y.toFixed(1)}px) rotate(${l.r.toFixed(3)}rad)`:'';if(l.y||l.r)v=true}}
 pinta();raf=v||(mov&&vis)?requestAnimationFrame(paso):0}
let cae=0;const anda=()=>{if(!raf){ul=performance.now();raf=requestAnimationFrame(paso)}};
H.addEventListener('pointerdown',e=>{if(e.target.closest('a,button'))return;const h=H.getBoundingClientRect(),x=e.clientX-h.left,y=e.clientY-h.top;if(Math.hypot(x-b.x,y-b.y)<r*1.5+18)toque(x)});
H.addEventListener('pointermove',e=>{const h=H.getBoundingClientRect();H.style.cursor=Math.hypot(e.clientX-h.left-b.x,e.clientY-h.top-b.y)<r*1.5+18?'pointer':''});
$('#jugar').onclick=()=>toque(null);
const ini=()=>{medir();prox=performance.now()+1200;if(mov)anda()};
Promise.all([document.fonts.load('100px T'),yo.decode().catch(()=>0)]).then(ini,ini);addEventListener('resize',medir);
new IntersectionObserver(([x])=>{vis=x.isIntersecting;if(vis&&mov&&pie)anda()}).observe(H);
/* ---------- la foto que se da vuelta ---------- */
if(mov){const f=$('.m-foto'),i=$('#giro');let q=0;const g=()=>{q=0;const y=f.getBoundingClientRect(),k=Math.max(0,Math.min(1,(innerHeight-y.top-y.height*.25)/(innerHeight*.62))),s=k*k*(3-2*k);f.style.transform=`rotate(${(1-s)*-180}deg)`};addEventListener('scroll',()=>{if(!q)q=requestAnimationFrame(g)},{passive:true});g()}
/* ---------- pedile fecha ---------- */
const D={op:[['Entretiempo de un partido','el entretiempo de un partido'],['Evento de empresa','un evento de empresa'],['Cumpleaños o fiesta','una fiesta'],['Club o escuela','un evento en un club o una escuela'],['Otra cosa','un evento']],ge:[['Hasta 100','hasta 100 personas'],['100 a 500','entre 100 y 500 personas'],['Más de 500','más de 500 personas']],te:[['Techado','bajo techo'],['Al aire libre','al aire libre']]},S={op:0,ge:-1,te:-1};
for(const k in D){const c=$('#'+k);c.innerHTML=D[k].map(([t],i)=>`<button type="button" data-i="${i}">${t}</button>`).join('');c.onclick=e=>{const x=e.target.closest('button');if(!x)return;const i=+x.dataset.i;S[k]=S[k]===i&&k!=='op'?-1:i;arma()}}
const dia=$('#dia'),lug=$('#lug');const hoy=new Date();dia.min=new Date(hoy-hoy.getTimezoneOffset()*6e4).toISOString().slice(0,10);dia.oninput=lug.oninput=()=>arma();$('#fo').onsubmit=e=>e.preventDefault();
function arma(){for(const k in D)document.querySelectorAll(`#${k} button`).forEach((x,i)=>x.setAttribute('aria-pressed',i===S[k]));const f=dia.value?new Date(dia.value+'T12:00'):null,t=f&&!isNaN(f)?' para el '+f.toLocaleDateString('es-AR',{weekday:'long',day:'numeric',month:'long',year:'numeric'}).replace(',',''):'',l=lug.value.trim();
 const u=[S.ge<0?'':'Calculamos '+D.ge[S.ge][1],S.te<0?'':(S.ge<0?'Es ':'')+D.te[S.te][1]].filter(Boolean).join(', ');
 $('#msj').textContent=`Hola, cómo va? Estoy organizando ${D.op[S.op][1]}${l?' en '+l:''} y quiero llevar el show de Charly Iacono${t}.\n${u?u+'.\n':''}Está disponible? Cuánto dura el show y qué necesita el lugar?`}
arma();$('#cp').onclick=async e=>{const s=$('#msj').textContent;let ok=1;try{await navigator.clipboard.writeText(s)}catch{const t=document.createElement('textarea');t.value=s;document.body.append(t);t.select();ok=document.execCommand('copy');t.remove()}const b=e.target;b.textContent=ok?'Copiado':'No se pudo copiar';setTimeout(()=>b.textContent='Copiar mensaje',2400)};
if(location.hostname==='127.0.0.1')window.__b=()=>({...b,est,n,r,A})})()
