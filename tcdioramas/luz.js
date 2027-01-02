'use strict';
// Una sola foto real del diorama, con su fuego y su luz por separado. f: foco, c: color de la luz, r: recorte útil [x0,y0,x1,y1] en la foto de 960 x 720
const ESC={'16-0':{r:[118,170,862,596]},'15-0':{r:[240,142,862,636]},'14-0':{r:[142,66,896,640]},'12-1':{r:[176,164,918,600]},'18-3':{r:[192,106,786,652],az:1}};
function Luz(cv,hueco,VS){
 const gl=cv.getContext('webgl2',{alpha:false,antialias:false,powerPreference:'high-performance'});if(!gl)return null;
 const sh=(t,s)=>{const o=gl.createShader(t);gl.shaderSource(o,s);gl.compileShader(o);if(!gl.getShaderParameter(o,gl.COMPILE_STATUS))throw Error(gl.getShaderInfoLog(o));return o};
 const pr=gl.createProgram();gl.attachShader(pr,sh(gl.VERTEX_SHADER,`#version 300 es
out vec2 v;void main(){vec2 p=vec2(gl_VertexID&1,gl_VertexID>>1)*2.;v=vec2(p.x,1.-p.y);gl_Position=vec4(p*2.-1.,0,1);}`));
 gl.attachShader(pr,sh(gl.FRAGMENT_SHADER,`#version 300 es
precision highp float;in vec2 v;out vec4 o;uniform sampler2D A,E,L,N;uniform vec2 S;uniform vec4 R;uniform vec3 C;uniform float t,on,dia,ve,az,fl;
void main(){vec2 p=v*S,u=(p-R.xy)/R.zw;vec2 q=clamp(u,0.,1.);
 vec3 amb=mix(vec3(.19,.22,.29),vec3(.66,.66,.65),dia);
 vec3 a=texture(A,q).rgb;vec4 l=texture(L,q);
 float n1=texture(N,u*vec2(5.,6.7)+vec2(-t*.55,t*.38)).r,n2=texture(N,u*vec2(9.,12.)+vec2(-t*.9,t*.7)).r;
 vec2 w=vec2(n1-.5,n2-.5)*mix(.021,.008,az);
 vec3 e=texture(E,clamp(q+w,0.,1.)).rgb*(mix(.55,.85,az)+mix(.95,.3,az)*n1);
 float L1=l.r*l.r*2.6;
 vec3 c=a*(amb+(C*L1*mix(1.9,2.1,az)*fl+vec3(.95)*l.g*az*.72)*on)+e*on*fl*1.25;
 // los bordes de la foto se pierden en la pieza
 vec2 b=min(u,1.-u)*R.zw/R.w;float m=smoothstep(-.02,.24,b.x)*smoothstep(-.02,.16,b.y);
 vec2 d=(u-vec2(.55,.5))*vec2(R.z/R.w,1.);vec3 pared=amb*mix(.10,.2,dia)*(1.-.35*smoothstep(0.,1.6,length(d)))+C*on*fl*.05*exp(-dot(d,d)*1.1);
 c=mix(pared,c,m);c=c/(1.+.12*c);c+=(fract(sin(dot(p,vec2(12.99,78.23)))*43758.5)-.5)/190.;o=vec4(mix(pared*.8,c,ve),1);}`));
 gl.linkProgram(pr);if(!gl.getProgramParameter(pr,gl.LINK_STATUS))throw Error(gl.getProgramInfoLog(pr));gl.useProgram(pr);gl.bindVertexArray(gl.createVertexArray());
 const U={};for(const n of['A','E','L','N','S','R','C','t','on','dia','ve','az','fl'])U[n]=gl.getUniformLocation(pr,n);['A','E','L','N'].forEach((n,i)=>gl.uniform1i(U[n],i));
 // ruido suave que se repite
 const M=64,nd=new Uint8Array(M*M),gr=(g,x,y)=>{const a=g.length,i=Math.floor(x),j=Math.floor(y),s=f=>f*f*(3-2*f),fx=s(x-i),fy=s(y-j),G=(m,n)=>g[(n%a+a)%a][(m%a+a)%a];return(G(i,j)*(1-fx)+G(i+1,j)*fx)*(1-fy)+(G(i,j+1)*(1-fx)+G(i+1,j+1)*fx)*fy},gs=[8,16].map(a=>Array.from({length:a},()=>Array.from({length:a},Math.random)));for(let y=0;y<M;y++)for(let x=0;x<M;x++)nd[y*M+x]=255*(gr(gs[0],x/8,y/8)*.65+gr(gs[1],x/4,y/4)*.35);
 gl.activeTexture(gl.TEXTURE3);gl.bindTexture(gl.TEXTURE_2D,gl.createTexture());gl.pixelStorei(gl.UNPACK_ALIGNMENT,1);gl.texImage2D(gl.TEXTURE_2D,0,gl.R8,M,M,0,gl.RED,gl.UNSIGNED_BYTE,nd);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.LINEAR);
 const T={},tex=(k,s)=>{const i=new Image;i.src=`img/h${k}-${s}.webp`;return i.decode().then(()=>{const x=gl.createTexture();gl.activeTexture(gl.TEXTURE4);gl.bindTexture(gl.TEXTURE_2D,x);gl.texImage2D(gl.TEXTURE_2D,0,gl.RGB,gl.RGB,gl.UNSIGNED_BYTE,i);for(const[a,b]of[[gl.TEXTURE_MIN_FILTER,gl.LINEAR],[gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE],[gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE]])gl.texParameteri(gl.TEXTURE_2D,a,b);return x})};
 const carga=k=>T[k]||(T[k]=Promise.all(['a','e','l'].map(s=>tex(k,s))));
 let W=0,H=0,D=1,k=null,pz=null,quiere=null,on=0,onM=0,dia=1,ve=0,raf=0,t0=0,tt=0,vivo=true,mueve=true;
 const mide=()=>{const r=cv.getBoundingClientRect(),h=hueco.getBoundingClientRect();D=Math.min(devicePixelRatio||1,1.5,Math.sqrt(1.7e6/Math.max(1,r.width*r.height)));W=r.width;H=r.height;const w=Math.round(W*D),y=Math.round(H*D);if(cv.width!=w||cv.height!=y){cv.width=w;cv.height=y}pz={x:h.left-r.left,y:h.top-r.top,w:h.width,h:h.height};va()};
 function rect(){const q=ESC[k].r,s=Math.min(pz.w/(q[2]-q[0]),pz.h/(q[3]-q[1]));return[pz.x+pz.w/2-(q[0]+q[2])/2*s,pz.y+pz.h/2-(q[1]+q[3])/2*s,960*s,720*s]}
 function pinta(ts){raf=0;const dt=Math.min(.05,(ts-t0)/1000||.016);t0=ts;tt+=dt;const ac=(v,m,r)=>mueve?v+(m-v)*Math.min(1,dt*r):m;
  if(quiere&&quiere.k!=k){ve=ac(ve,0,11);if(ve<.03||!k){k=quiere.k;quiere.t.forEach((x,i)=>{gl.activeTexture(gl.TEXTURE0+i);gl.bindTexture(gl.TEXTURE_2D,x)});ve=mueve?0:1}}else ve=ac(ve,1,5);
  on=ac(on,onM,onM>on?9:13);dia=ac(dia,1-onM,onM?7:5);
  if(k&&pz){const z=ESC[k].az||0,f=!mueve?1:z?.9+.1*Math.sin(tt*2.1)*Math.sin(tt*.7):.86+.1*Math.sin(tt*13.1)*Math.sin(tt*5.3)+.09*Math.sin(tt*23.7+Math.sin(tt*3.1)*2)+(Math.sin(tt*1.9)>.93?.22:0);
   gl.viewport(0,0,cv.width,cv.height);gl.uniform2f(U.S,W,H);gl.uniform4f(U.R,...rect());gl.uniform3f(U.C,...(z?[.16,.42,1]:[1,.42,.12]));gl.uniform1f(U.t,mueve?tt:3);gl.uniform1f(U.on,on);gl.uniform1f(U.dia,dia);gl.uniform1f(U.ve,ve);gl.uniform1f(U.az,z);gl.uniform1f(U.fl,f);gl.drawArrays(gl.TRIANGLES,0,3)}
  const quieto=Math.abs(on-onM)<.004&&ve>.995&&Math.abs(dia-1+onM)<.004&&(!quiere||quiere.k==k);if(vivo&&!document.hidden&&(!quieto||(onM&&mueve)))va()}
 const va=()=>{if(!raf)raf=requestAnimationFrame(pinta)};document.addEventListener('visibilitychange',va);new ResizeObserver(mide).observe(cv);
 cv.addEventListener('webglcontextlost',e=>e.preventDefault());
 return{mide,mueve:b=>{mueve=b},ve:b=>{vivo=b;if(b)va()},tecla:b=>{onM=b?1:0;va()},elige:async n=>{const x=await carga(n);quiere={k:n,t:x};va()},previa:()=>VS.forEach(carga)}}
