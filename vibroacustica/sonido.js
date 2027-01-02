// Todo el sonido se calcula acá: no hay grabaciones.
let AC,SAL,REV;const RT=22050,BF={};
function audio(){if(!AC){const A=window.AudioContext||window.webkitAudioContext;if(!A)return;AC=new A;const c=AC.createDynamicsCompressor();c.threshold.value=-12;c.ratio.value=5;SAL=AC.createGain();SAL.gain.value=.85;SAL.connect(c);c.connect(AC.destination);REV=AC.createConvolver();const Q=AC.sampleRate,n=Q*2.6|0,b=AC.createBuffer(2,n,Q);for(let k=0;k<2;k++){const d=b.getChannelData(k);let l=0;for(let i=0;i<n;i++){l+=(Math.random()*2-1-l)*.3;d[i]=l*Math.exp(-i/Q/.62)*(i<60?i/60:1)}}REV.buffer=b;const g=AC.createGain();g.gain.value=.5;REV.connect(g);g.connect(SAL)}if(AC.state!='running')AC.resume();return AC}
const frec=n=>{const m=/([A-G])(#?)(\d)/.exec(n);return 440*2**(({C:-9,D:-7,E:-5,F:-4,G:-2,A:0,B:2}[m[1]]+(m[2]?1:0))/12+(+m[3]-4))};
// una onda que se apaga: se suma muestra a muestra, sin llamar a seno
function onda(o,f,a,T,ta=0,fa=0){if(f>RT*.46||f<20)return;const w=6.2831853*f/RT,N=o.length;for(const[q,s]of ta?[[T,1],[ta,-1]]:[[T,1]]){const r=Math.exp(-1/(q*RT)),c=2*r*Math.cos(w),d=r*r;let y1=a*s*Math.sin(fa-w)/r,y2=a*s*Math.sin(fa-2*w)/d;const M=Math.min(N,q*RT*7|0);for(let i=0;i<M;i++){const y=c*y1-d*y2;o[i]+=y;y2=y1;y1=y}}}
function cierra1(o,at=30){let m=0;const n=o.length,c=RT*.35|0;for(let i=0;i<n;i++){if(i<at)o[i]*=i/at;if(i>n-c)o[i]*=(n-i)/c;m=Math.max(m,Math.abs(o[i]))}for(let i=0;i<n;i++)o[i]/=m||1;const b=AC.createBuffer(1,n,RT);b.copyToChannel(o,0);return b}
const azar=s=>()=>(s=s*16807%2147483647)/2147483647;
const HZC=(d,l)=>500*(14/d)**2*(l=='t'?.84:1);
const SON={
k:n=>{const f=frec(n),o=new Float32Array(RT*4.2|0),T=1.25*(440/f)**.35;onda(o,f,1,T);onda(o,f*1.0017,.45,T*1.15);onda(o,f*2.756,.3,T*.34);onda(o,f*5.404,.1,T*.13);onda(o,f*8.93,.05,.03);return cierra1(o,8)},
s:n=>{const f=frec(n),o=new Float32Array(RT*4|0);onda(o,f,1,1.1);onda(o,f*1.0011,.5,1.3);onda(o,f*2.756,.55,.5);onda(o,f*5.404,.2,.16);return cierra1(o,6)},
c:(d,l)=>{const f=HZC(d,l),T=1.1+d*.085,t=l=='t',o=new Float32Array(RT*Math.min(10,T*3.4)|0),b=t?1.5:.95;
[[1,1,1],[2.76,(t?.85:.62)*Math.min(1,(d/20)**1.6),.62],[5.2,t?.55:.32,.36],[8.25,t?.28:.14,.2],[11.8,t?.13:.06,.1]].forEach(([r,a,q],i)=>{const bt=b*(1+i*.55);onda(o,f*r,a,T*q*(t?1.15:1),i?0:.006);onda(o,f*r+bt,a*(i?.55:.42),T*q,i?0:.006,1)});return cierra1(o,20)},
g:(d,l,z)=>{const c=l=='c',T=c?4.4:2.9,o=new Float32Array(RT*(c?11:8)|0),f=1500/d*(c?.82:1),r=azar(d*97+(c?7:3)),n=72,br=(c?.86:1.05)*(z?1:.42)*(22/d)**.2;
for(let i=0;i<n;i++){const k=i/n,q=(1+k*(c?34:58)*k+k*4.5)*(1+.03*(r()-.5)),a=(i<3?[.5,.5,.45][i]*(c?1.2:.55):1)*Math.exp(-k*k*3.1/br/br)*(.45+r()*.8)*(1+k*(z?1.6:.2));onda(o,f*q,a,T*(1-.72*k)*(.7+r()*.5),i<3?.012:(c?.11:.05)+k*(c?.3:.16)*(z?1:.5),r()*6)}return cierra1(o,40)},
m:()=>{const o=new Float32Array(RT*1.5|0),r=azar(77);for(let j=0;j<95;j++){const t=r()**1.3*1.1*RT|0,f=900+r()*3000,a=(.25+r()*.75)*Math.exp(-t/RT/.6),L=RT*(.008+r()*.02)|0,w=6.28*f/RT;for(let i=0;i<L*4&&t+i<o.length;i++)o[t+i]+=a*Math.sin(w*i)*Math.exp(-i/L)*(.55+.45*r())}return cierra1(o,4)}};
const VO={k:.34,s:.3,c:.72,g:.85,m:.4},RV={k:.5,s:.5,c:.3,g:.12,m:.35};
function buf(t,...a){const k=t+a;return BF[k]||(BF[k]=SON[t](...a))}
function suena(t,a=[],v=1,en=0){if(!audio())return;const s=AC.createBufferSource(),g=AC.createGain(),r=AC.createGain();s.buffer=buf(t,...a);g.gain.value=VO[t]*v;r.gain.value=RV[t];s.connect(g);g.connect(SAL);g.connect(r);r.connect(REV);s.start(AC.currentTime+en);suena.n=(suena.n||0)+1;suena.u=t+a;return{para(t=.5){g.gain.setTargetAtTime(0,AC.currentTime,t/3)}}}
// frotar el borde: crece mientras se mantiene y queda sonando al soltar
function canta(d,l){if(!audio())return{para(){}};const f=HZC(d,l),t=AC.currentTime,G=AC.createGain(),r=AC.createGain(),O=[];G.gain.setValueAtTime(0,t);G.gain.setTargetAtTime(.5,t+.1,1.1);r.gain.value=.4;G.connect(SAL);G.connect(r);r.connect(REV);for(const[q,a]of[[f,.55],[f+1.1,.4],[f*2.76,l=='t'?.42:.3],[f*2.76+1.9,.2],[f*5.2,.07]]){const o=AC.createOscillator(),g=AC.createGain();o.frequency.value=q;g.gain.value=a;o.connect(g);g.connect(G);o.start();O.push(o)}suena.n=(suena.n||0)+1;return{para(){const n=AC.currentTime;G.gain.cancelScheduledValues(n);G.gain.setTargetAtTime(0,n,1.1);O.forEach(o=>o.stop(n+6))}}}
