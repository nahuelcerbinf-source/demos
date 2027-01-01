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
/* ---------- afinador ---------- */
const est=$('#est'),mic=$('#mic'),ojo=$('#ojo'),bl=$('#bl'),le=$('#le'),ya=$('#ya');let st=null,an2,src,raf=0,ult=[],call=0,bien=0;const ok=new Set;
const lista=a=>ya.innerHTML=[5,4,3,2,1,0].map(i=>`<li class="${ok.has(i)?'ok':i===a?'ah':''}">${Q[i][1]}${ok.has(i)?'<span class="so"> ✓</span>':''}</li>`).join('');lista(-1);
function nota(d,sr){let r=0;const n=d.length/2;for(let i=0;i<n;i++)r+=d[i]*d[i];if(Math.sqrt(r/n)<.006)return 0;
 const a=Math.floor(sr/420),b=Math.min(n-2,Math.ceil(sr/62)),s=new Float32Array(b+2);let e1=r,e2=0;for(let i=a;i<a+n;i++)e2+=d[i]*d[i];let mx=0;
 for(let l=a;l<=b;l++){let q=0;for(let i=0;i<n;i++)q+=d[i]*d[i+l];s[l]=2*q/(e1+e2);e2+=d[l+n]*d[l+n]-d[l]*d[l];if(s[l]>mx)mx=s[l]}
 if(mx<.8)return 0;for(let l=a+1;l<b;l++)if(s[l]>mx*.92&&s[l]>=s[l-1]&&s[l]>=s[l+1]){const p=s[l-1],o=s[l],t=s[l+1],k=(p-t)/(2*(p-2*o+t)||1);return sr/(l+k)}return 0}
function pone(x,t,s,si){ojo.style.transform=`translateX(${x}px)`;le.textContent=t;if(est.textContent!==s)est.textContent=s;bl.classList.toggle('si',!!si)}
let qt=0;function oye(t){raf=requestAnimationFrame(oye);if(t-qt<70)return;qt=t;const d=new Float32Array(an2.fftSize);an2.getFloatTimeDomainData(d);const f=nota(d,ac.sampleRate);
 if(!f){if(++call>28){ult=[];bien=0;pone(0,'','Te escucho. Tocá una cuerda sola.');lista(-1)}return}call=0;ult.push(f);if(ult.length>5)ult.shift();const m=[...ult].sort((a,b)=>a-b)[ult.length>>1];
 let i=0,cz=1e9;Q.forEach(([,,q],k)=>{const z=1200*Math.log2(m/q);if(Math.abs(z)<Math.abs(cz)){cz=z;i=k}});if(Math.abs(cz)>260)return;
 const n=Q[i][0],x=Math.max(-1,Math.min(1,cz/60))*130;
 if(Math.abs(cz)<=6){if(++bien>=4&&!ok.has(i))ok.add(i);pone(0,Q[i][1],ok.size===6?'Las seis están afinadas. A tocar.':`${n}: afinada. Pasá a la próxima.`,1)}else{bien=0;if(Math.abs(cz)>14)ok.delete(i);pone(x,Q[i][1],cz<0?`${n}: está baja. Ajustá un poco la clavija.`:`${n}: está alta. Aflojá un poco la clavija.`)}lista(i)}
function corta(){cancelAnimationFrame(raf);if(src)src.disconnect();if(st)st.getTracks().forEach(t=>t.stop());st=null;mic.textContent='Usar el micrófono';pone(0,'','Prendé el micrófono para empezar.')}
mic.onclick=async()=>{if(st){corta();return}audio();try{if(!navigator.mediaDevices)throw 0;st=await navigator.mediaDevices.getUserMedia({audio:{echoCancellation:false,noiseSuppression:false,autoGainControl:false}})}catch{st=null;pone(0,'','Sin micrófono también se puede: tocá las cuerdas de arriba y buscá el mismo sonido en la tuya.');return}
 src=ac.createMediaStreamSource(st);an2=ac.createAnalyser();an2.fftSize=4096;src.connect(an2);ult=[];call=99;mic.textContent='Apagar el micrófono';raf=requestAnimationFrame(oye)};
document.addEventListener('visibilitychange',()=>{if(document.hidden&&st)corta()});
/* ---------- mensaje ---------- */
const O=[['Una campaña de mi marca','me gustaría trabajar con Giu en una campaña','Cómo trabaja y qué necesitan de nuestra parte?'],['Un show o un evento','quiero que Giu toque en un evento','Qué fechas tiene y qué necesita en el escenario?'],['Grabar un tema','me gustaría que Giu grabe guitarras en un tema','Cómo trabaja y en qué tiempos?']];let sel=0;const pr=$('#pr');
$('#op').innerHTML=O.map(([t])=>`<button type="button">${t}</button>`).join('');$('#op').onclick=e=>{const b=e.target.closest('button');if(b){sel=[...$('#op').children].indexOf(b);arma()}};pr.oninput=arma;
function arma(){[...$('#op').children].forEach((b,i)=>b.setAttribute('aria-pressed',i===sel));const n=pr.value.trim();$('#msj').textContent=`Hola, cómo va?${n?` Les escribo de ${n}.`:''} ${n?O[sel][1][0].toUpperCase()+O[sel][1].slice(1):O[sel][1][0].toUpperCase()+O[sel][1].slice(1)}.\n${O[sel][2]}`}arma();
$('#cp').onclick=async e=>{const s=$('#msj').textContent,b=e.target;let k=1;try{await navigator.clipboard.writeText(s)}catch{const t=document.createElement('textarea');t.value=s;document.body.append(t);t.select();k=document.execCommand('copy');t.remove()}b.textContent=k?'Mensaje copiado':'No se pudo copiar';setTimeout(()=>b.textContent='Copiar mensaje',2400)};
})()
