/* Cada tela se teje: un color por hilo de urdimbre y de trama, y un ligamento que dice cuál pasa por arriba. 1 punto = 1 cruce de hilos (0,6 mm). */
const TELAS=[
{k:'noche',n:'Azul noche',d:'Liso. El que sirve para todo.',l:'sarga',u:()=>'#1d2740',t:()=>'#182036'},
{k:'pied',n:'Azul ojo de perdiz',d:'De lejos es liso. De cerca brilla.',l:'perdiz',u:i=>i%4<2?'#2f6fc0':'#163a78',t:i=>i%4<2?'#2f6fc0':'#163a78'},
{k:'gales',n:'Príncipe de Gales',d:'Gris con cuadro grande y fino.',l:'sarga',u:i=>{i%=128;return i<64?(i%8<4?'#e4e2dc':'#34353a'):i==72||i==119?'#4a6fa5':(i%4<2?'#e4e2dc':'#4b4c52')},t:i=>{i%=128;return i<64?(i%8<4?'#e4e2dc':'#34353a'):i==72||i==119?'#4a6fa5':(i%4<2?'#e4e2dc':'#4b4c52')}},
{k:'raya',n:'Raya tiza',d:'Azul oscuro, raya clara cada 2 cm.',l:'sarga',u:i=>{const r=i%32;return r==15||r==16?'#dfe3ea':r==14||r==17?'#6a7590':'#1e2a48'},t:()=>'#19233d'},
{k:'espiga',n:'Espiga marrón',d:'El dibujo del pescado, para el frío.',l:'espiga',u:()=>'#a37b52',t:()=>'#4f3524'},
{k:'damero',n:'Damero',d:'Crudo y negro. Saco sport con jean.',l:'sarga',u:i=>i%24<12?'#ddd3bd':'#1d1c20',t:i=>i%24<12?'#ddd3bd':'#1d1c20'},
{k:'celeste',n:'Lana, lino y seda',d:'Azul claro, liviano, para el verano.',l:'plana',b:.34,u:()=>'#4f86c6',t:()=>'#86b0dc'},
{k:'crudo',n:'Lino crudo',d:'Fresco. Para casarse de día.',l:'plana',b:.2,u:()=>'#e8dfcb',t:()=>'#d8ccb1'},
{k:'piedra',n:'Gris piedra',d:'Gris medio, apenas jaspeado.',l:'sarga',m:.3,u:()=>'#8d8f92',t:()=>'#75777b'},
{k:'camel',n:'Camel',d:'Paño suave, tono miel.',l:'sarga',m:.1,u:()=>'#b98a55',t:()=>'#a87a47'},
{k:'verde',n:'Verde inglés',d:'Oscuro. Distinto sin gritar.',l:'sarga',m:.16,u:()=>'#1f3d33',t:()=>'#183028'},
{k:'negro',n:'Negro',d:'El de smoking y de gala.',l:'plana',u:()=>'#17181b',t:()=>'#121316'}];
const N=512,hx=c=>[1,3,5].map(i=>parseInt(c.substr(i,2),16));
function azar(s){return()=>{s|=0;s=s+0x6D2B79F5|0;let t=Math.imul(s^s>>>15,1|s);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}}
const sube={sarga:(i,j)=>((i+j)&3)<2,plana:(i,j)=>(i+j)&1,perdiz:(i,j)=>((i+j)&3)<2,espiga:(i,j)=>(((i&31)<16?i+j:31-(i&31)+j)&3)<2};
function teje(T){if(T.px)return T;const r=azar(T.n.length*97+T.k.charCodeAt(0)),d=new Uint8Array(N*N*4),U=[],V=[],f=sube[T.l];
const g=new Float32Array(N*2);for(let i=0;i<N*2;i++)g[i]=1+(r()-.5)*.1;
/* botones de hilo: tramos más gruesos, típicos del lino */
const sl=new Float32Array(N*N);if(T.b)for(let q=0;q<900;q++){const h=r()<.5,x=r()*N|0,y=r()*N|0,L=12+r()*60|0;for(let k=0;k<L;k++){const a=T.b*Math.sin(k/L*3.14);if(h)sl[y*N+(x+k)%N]+=a;else sl[((y+k)%N)*N+x]+=a*.8}}
for(let i=0;i<N;i++){U[i]=hx(T.u(i));V[i]=hx(T.t(i))}
for(let j=0;j<N;j++)for(let i=0;i<N;i++){const a=f(i,j),c=a?U[i]:V[j],q=(a?g[i]:g[N+j])*(1+(r()-.5)*(.1+(T.m||0))+sl[j*N+i]),o=(j*N+i)*4;d[o]=Math.min(255,c[0]*q);d[o+1]=Math.min(255,c[1]*q);d[o+2]=Math.min(255,c[2]*q);d[o+3]=a?255:0}
T.px=d;return T}
/* muestra recortada con tijera dentada */
function muestra(T,cv,w,h){teje(T);cv.width=w;cv.height=h;const x=cv.getContext('2d'),m=x.createImageData(w,h);for(let j=0;j<h;j++)for(let i=0;i<w;i++){const o=(j%N*N+i%N)*4,p=(j*w+i)*4;m.data[p]=T.px[o];m.data[p+1]=T.px[o+1];m.data[p+2]=T.px[o+2];m.data[p+3]=255}x.putImageData(m,0,0);const g=x.createLinearGradient(0,0,w,h);g.addColorStop(0,'#ffffff30');g.addColorStop(.5,'#ffffff00');g.addColorStop(1,'#00000038');x.fillStyle=g;x.fillRect(0,0,w,h)}
