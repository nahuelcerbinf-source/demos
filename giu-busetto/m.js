(()=>{const $=s=>document.querySelector(s),mov=document.documentElement.classList.contains('mov');
/* de arriba hacia abajo, como se ve la guitarra cuando la mirás de frente: la más fina arriba */
const Q=[['Mi aguda','Mi',329.63],['Si','Si',246.94],['Sol','Sol',196],['Re','Re',146.83],['La','La',110],['Mi grave','Mi',82.41]];
let ac;const buf=[];
function audio(){if(!ac){ac=new(window.AudioContext||window.webkitAudioContext)();for(const[,,f]of Q){const sr=ac.sampleRate,N=Math.round(sr/f-.5),L=Math.floor(sr*2.6),b=ac.createBuffer(1,L,sr),d=b.getChannelData(0);let p=0;for(let i=0;i<=N;i++){p=.45*p+.55*(Math.random()*2-1);d[i]=p}for(let i=N+1;i<L;i++)d[i]=.9965*.5*(d[i-N]+d[i-N-1]);let m=0;for(let i=0;i<L;i++)m=Math.max(m,Math.abs(d[i]));for(let i=0;i<L;i++)d[i]=Math.tanh(d[i]/m*2.2)*.5*Math.min(1,(L-i)/4000);buf.push([b,f*(N+.5)/sr])}}if(ac.state==='suspended')ac.resume()}
const son=[];
function toca(i,x=.4){audio();const[b,r]=buf[i],s=ac.createBufferSource(),g=ac.createGain();s.buffer=b;s.playbackRate.value=r;g.gain.value=.6;s.connect(g).connect(ac.destination);if(son[i]){const o=son[i];o.g.gain.setTargetAtTime(0,ac.currentTime,.02);o.s.stop(ac.currentTime+.15)}son[i]={s,g};s.start();mueve(i,x,1);$('#cu').classList.add('to')}
/* ---------- las cuerdas de la portada ---------- */
const cu=$('#cu'),cv=$('#cv'),c=cv.getContext('2d'),nb=$('.no');let W,H,X0,an=0;const A=Q.map(()=>({a:0,x:.4,t:0}));
nb.innerHTML=Q.map(([n],i)=>`<button type="button" aria-label="Tocar la cuerda ${n}">${n.split(' ')[0]}</button>`).join('');
nb.querySelectorAll('button').forEach((b,i)=>b.onclick=e=>{if(!e.detail||e.pointerType==='')toca(i)});
const yy=i=>5+(H-10)*(i+.5)/6;
function med(){const r=cu.getBoundingClientRect(),k=Math.min(2,devicePixelRatio||1);W=r.width;H=r.height;cv.width=W*k;cv.height=H*k;c.setTransform(k,0,0,k,0,0);X0=nb.offsetWidth;pinta()}
function pinta(){c.clearRect(0,0,W,H);for(let i=0;i<6;i++){const s=A[i],y=yy(i),g=[1.6,2,2.6,3.4,4.2,5][i],d=s.a*Math.sin(s.t);c.lineWidth=g;c.strokeStyle=s.a>.6?'#fff':i<3?'#d9d9d9':'#c9a65a';c.beginPath();c.moveTo(X0,y);for(let x=0;x<=40;x++){const u=x/40;c.lineTo(X0+(W-X0)*u,y+d*Math.sin(Math.PI*u)*(1+.35*Math.sin(3*Math.PI*u+s.x*4))) }c.stroke();
 if(s.a>.6){c.globalAlpha=.25;c.beginPath();c.moveTo(X0,y);for(let x=0;x<=40;x++){const u=x/40;c.lineTo(X0+(W-X0)*u,y-d*Math.sin(Math.PI*u))}c.stroke();c.globalAlpha=1}}}
function anda(){let v=0;A.forEach((s,i)=>{s.t+=1.1+.14*(5-i);s.a*=.955;if(s.a<.15)s.a=0;else v=1});pinta();an=v?requestAnimationFrame(anda):0}
function mueve(i,x,f){A[i].a=Math.max(A[i].a,Math.min(13,H/15)*f);A[i].x=x;if(!mov){const b=nb.children[i];b.classList.add('on');setTimeout(()=>b.classList.remove('on'),500);return}if(!an)an=requestAnimationFrame(anda)}
let ap=0,uy=null;const P=e=>{const r=cu.getBoundingClientRect();return[(e.clientX-r.left)/r.width,e.clientY-r.top]};
const cerca=y=>{let m=0;for(let i=1;i<6;i++)if(Math.abs(yy(i)-y)<Math.abs(yy(m)-y))m=i;return m};
cu.addEventListener('pointerdown',e=>{const[x,y]=P(e);ap=1;uy=y;toca(cerca(y),x);if(e.pointerType!=='touch')cu.setPointerCapture(e.pointerId)});
cu.addEventListener('pointermove',e=>{const[x,y]=P(e);if(uy!==null)for(let i=0;i<6;i++){const c=yy(i);if((uy-c)*(y-c)<0)ap?toca(i,x):e.pointerType==='mouse'&&mueve(i,x,.55)}uy=y});
addEventListener('pointerup',()=>ap=0);addEventListener('pointercancel',()=>ap=0);cu.addEventListener('pointerleave',()=>{if(!ap)uy=null});
addEventListener('resize',med);med();document.fonts.ready.then(med);
if(mov)[5,4,3,2,1,0].forEach((i,k)=>setTimeout(()=>mueve(i,.5,1),700+k*85));
/* ---------- mensaje ---------- */
const O=[['Una campaña de mi marca','me gustaría trabajar con Giu en una campaña','Cómo trabaja y qué necesitan de nuestra parte?'],['Un show o un evento','quiero que Giu toque en un evento','Qué fechas tiene y qué necesita en el escenario?'],['Grabar un tema','me gustaría que Giu grabe guitarras en un tema','Cómo trabaja y en qué tiempos?']];let sel=0;const pr=$('#pr');
$('#op').innerHTML=O.map(([t])=>`<button type="button">${t}</button>`).join('');$('#op').onclick=e=>{const b=e.target.closest('button');if(b){sel=[...$('#op').children].indexOf(b);arma()}};pr.oninput=arma;
function arma(){[...$('#op').children].forEach((b,i)=>b.setAttribute('aria-pressed',i===sel));const n=pr.value.trim();$('#msj').textContent=`Hola, cómo va?${n?` Les escribo de ${n}.`:''} ${n?O[sel][1][0].toUpperCase()+O[sel][1].slice(1):O[sel][1][0].toUpperCase()+O[sel][1].slice(1)}.\n${O[sel][2]}`}arma();
$('#cp').onclick=async e=>{const s=$('#msj').textContent,b=e.target;let k=1;try{await navigator.clipboard.writeText(s)}catch{const t=document.createElement('textarea');t.value=s;document.body.append(t);t.select();k=document.execCommand('copy');t.remove()}b.textContent=k?'Mensaje copiado':'No se pudo copiar';setTimeout(()=>b.textContent='Copiar mensaje',2400)};
})()
