// Coloca un diseño sobre la foto de la pared, en perspectiva y con la luz de la foto
const Pared=(()=>{
const cv=document.getElementById('cv'),g=cv.getContext('webgl',{preserveDrawingBuffer:true,premultipliedAlpha:false});
const S={q:[[0,0],[1,0],[1,1],[0,1]],W:1,H:1,key:0,pared:[.8,.8,.8],asp:2,ok:!!g};
const mk=document.createElement('canvas'),mx=mk.getContext('2d');
if(!g){S.dib=S.foto=S.papel=S.pinta=S.mide=()=>{};return S}
const VS='attribute vec2 p;varying vec2 u;void main(){u=p*.5+.5;u.y=1.-u.y;gl_Position=vec4(p,0,1);}';
const FS=`precision highp float;varying vec2 u;uniform sampler2D F,P,M,A;uniform mat3 H;uniform vec3 w;uniform float key,cp,ca;
void main(){vec3 f=texture2D(F,u).rgb;vec3 h=H*vec3(u,1.);vec2 q=h.xy/h.z;vec4 m=texture2D(M,u);
float in_=step(0.,q.x)*step(q.x,1.)*step(0.,q.y)*step(q.y,1.)*step(0.,h.z);
vec2 t=q;if(cp>ca)t.y=.5+(q.y-.5)*ca/cp;else t.x=.5+(q.x-.5)*cp/ca;
vec3 L=vec3(.3,.59,.11);float lf=max(dot(f,L),.02),lw=max(dot(w,L),.05),r=lf/lw;
float k=key>0.?smoothstep(.3,.7,texture2D(A,u).r):1.;
k=mix(k,1.,smoothstep(.55,.95,m.r));k*=smoothstep(.05,.45,m.r);
vec3 c=texture2D(P,t).rgb*clamp(mix(1.,r,.85),.25,1.18);
gl_FragColor=vec4(mix(f,c,in_*k),1.);}`;
const pr=g.createProgram();for(const[t,s]of[[g.VERTEX_SHADER,VS],[g.FRAGMENT_SHADER,FS]]){const o=g.createShader(t);g.shaderSource(o,s);g.compileShader(o);if(!g.getShaderParameter(o,g.COMPILE_STATUS))console.error(g.getShaderInfoLog(o));g.attachShader(pr,o)}g.linkProgram(pr);g.useProgram(pr);
const b=g.createBuffer();g.bindBuffer(g.ARRAY_BUFFER,b);g.bufferData(g.ARRAY_BUFFER,new Float32Array([-1,-1,1,-1,-1,1,1,1]),g.STATIC_DRAW);const a=g.getAttribLocation(pr,'p');g.enableVertexAttribArray(a);g.vertexAttribPointer(a,2,g.FLOAT,false,0,0);
const U=n=>g.getUniformLocation(pr,n),T=['F','P','M','A'].map((n,i)=>{const t=g.createTexture();g.activeTexture(g.TEXTURE0+i);g.bindTexture(g.TEXTURE_2D,t);for(const[k,v]of[[g.TEXTURE_WRAP_S,g.CLAMP_TO_EDGE],[g.TEXTURE_WRAP_T,g.CLAMP_TO_EDGE],[g.TEXTURE_MIN_FILTER,g.LINEAR],[g.TEXTURE_MAG_FILTER,g.LINEAR]])g.texParameteri(g.TEXTURE_2D,k,v);g.uniform1i(U(n),i);return t});
const sube=(i,im)=>{g.activeTexture(g.TEXTURE0+i);g.texImage2D(g.TEXTURE_2D,0,g.RGBA,g.RGBA,g.UNSIGNED_BYTE,im)};
// homografía: de la foto al cuadrado unidad
function hom(q){const[[x0,y0],[x1,y1],[x2,y2],[x3,y3]]=q,sx=x0-x1+x2-x3,sy=y0-y1+y2-y3,dx1=x1-x2,dx2=x3-x2,dy1=y1-y2,dy2=y3-y2,z=dx1*dy2-dx2*dy1||1e-6,G=(sx*dy2-dx2*sy)/z,h=(dx1*sy-sx*dy1)/z;
 const m=[x1-x0+G*x1,x3-x0+h*x3,x0,y1-y0+G*y1,y3-y0+h*y3,y0,G,h,1],[a,b,c,d,e,f,i,j,k]=m,A=e*k-f*j,B=f*i-d*k,C=d*j-e*i,D=a*A+b*B+c*C||1e-9;
 return[A/D,B/D,C/D,(c*j-b*k)/D,(a*k-c*i)/D,(b*i-a*j)/D,(b*f-c*e)/D,(c*d-a*f)/D,(a*e-b*d)/D]}
let pend=0;
S.ya=()=>{pend=0;g.viewport(0,0,cv.width,cv.height);g.uniformMatrix3fv(U('H'),false,hom(S.q));g.uniform3fv(U('w'),S.pared);g.uniform1f(U('key'),S.key);
 const q=S.q.map(([x,y])=>[x*S.W,y*S.H]),l=(i,j)=>Math.hypot(q[i][0]-q[j][0],q[i][1]-q[j][1]);g.uniform1f(U('cp'),(l(0,1)+l(3,2))/Math.max(1,l(0,3)+l(1,2)));g.uniform1f(U('ca'),S.asp);g.drawArrays(g.TRIANGLE_STRIP,0,4)};
// separa la pared de los muebles: crece desde arriba de la pared y frena en los bordes
const ak=document.createElement('canvas'),ax=ak.getContext('2d');
S.separa=()=>{if(!S.key)return;const w=S.aw,h=S.ah,n=w*h,I=S.ai,G=S.gr,v=new Uint8Array(n),st=[],[A,B,C,D]=S.q,[wr,wg,wb]=S.pared.map(c=>c*255),lw=wr*.3+wg*.59+wb*.11,tg=8+30*S.key,tc=.16+.75*S.key;
 const ap=i=>{const r=I[i*4],g=I[i*4+1],b=I[i*4+2],l=Math.max(4,r*.3+g*.59+b*.11);return G[i]<tg&&Math.hypot(r/l-wr/lw,g/l-wg/lw,b/l-wb/lw)<tc&&Math.abs(Math.log(l/lw))<.5+1.3*S.key};
 for(let a=1;a<24;a++)for(let c=1;c<9;c++){const s=a/24,t=c/18,x=(A[0]*(1-s)+B[0]*s)*(1-t)+(D[0]*(1-s)+C[0]*s)*t,y=(A[1]*(1-s)+B[1]*s)*(1-t)+(D[1]*(1-s)+C[1]*s)*t,i=Math.min(h-1,y*h|0)*w+Math.min(w-1,x*w|0);if(!v[i]&&ap(i)){v[i]=1;st.push(i)}}
 while(st.length){const i=st.pop(),x=i%w;for(const j of[x?i-1:-1,x<w-1?i+1:-1,i-w,i+w])if(j>=0&&j<n&&!v[j]&&ap(j)){v[j]=1;st.push(j)}}
 // recupera el ancho del borde y tapa agujeros sueltos
 let o=v;for(let k=0;k<2;k++){const e=o.slice();for(let i=w;i<n-w;i++)if(!o[i]&&(o[i-1]||o[i+1]||o[i-w]||o[i+w]))e[i]=1;o=e}
 const vis=new Uint8Array(n);for(let i=0;i<n;i++)if(!o[i]&&!vis[i]){const g=[i];vis[i]=1;for(let q=0;q<g.length;q++){const j=g[q],x=j%w;for(const m of[x?j-1:-1,x<w-1?j+1:-1,j-w,j+w])if(m>=0&&m<n&&!o[m]&&!vis[m]){vis[m]=1;g.push(m)}}if(g.length<n*.0012)for(const j of g)o[j]=1}
 const d=ax.createImageData(w,h);for(let i=0;i<n;i++){d.data[i*4]=o[i]*255;d.data[i*4+3]=255}ax.putImageData(d,0,0);sube(3,ak)};
S.dib=()=>{if(!pend)pend=requestAnimationFrame(S.ya)};
// color de la pared: la mediana de los puntos de adentro
S.mide=()=>{if(S.fija){S.pared=S.fija;return}const n=[],[A,B,C,D]=S.q;for(let i=1;i<16;i++)for(let j=1;j<11;j++){const s=i/16,t=j/14,x=(A[0]*(1-s)+B[0]*s)*(1-t)+(D[0]*(1-s)+C[0]*s)*t,y=(A[1]*(1-s)+B[1]*s)*(1-t)+(D[1]*(1-s)+C[1]*s)*t,k=(Math.min(S.mh-1,Math.max(0,y*S.mh|0))*S.mw+Math.min(S.mw-1,Math.max(0,x*S.mw|0)))*4;n.push([S.mi[k],S.mi[k+1],S.mi[k+2]])}
 n.sort((a,b)=>a[0]+a[1]+a[2]-b[0]-b[1]-b[2]);const m=n.slice(n.length*.45|0,n.length*.75|0);S.pared=[0,1,2].map(i=>m.reduce((s,v)=>s+v[i],0)/m.length/255)};
S.foto=(im,mas)=>{const w0=im.naturalWidth||im.width,h0=im.naturalHeight||im.height,k=Math.min(1,1400/Math.max(w0,h0));S.W=cv.width=Math.round(w0*k);S.H=cv.height=Math.round(h0*k);
 const c=document.createElement('canvas');c.width=S.W;c.height=S.H;const x=c.getContext('2d');x.drawImage(im,0,0,S.W,S.H);sube(0,c);S.mw=160;S.mh=Math.round(160*S.H/S.W);const c2=document.createElement('canvas');c2.width=S.mw;c2.height=S.mh;const x2=c2.getContext('2d');x2.drawImage(c,0,0,S.mw,S.mh);S.mi=x2.getImageData(0,0,S.mw,S.mh).data;
 const z=Math.min(1,420/Math.max(S.W,S.H)),aw=S.aw=ak.width=Math.round(S.W*z),ah=S.ah=ak.height=Math.round(S.H*z);ax.drawImage(c,0,0,aw,ah);const I=ax.getImageData(0,0,aw,ah).data,B=new Uint8ClampedArray(I.length);for(let y=0;y<ah;y++)for(let x=0;x<aw;x++)for(let q=0;q<3;q++){let t=0,m=0;for(let j=-1;j<2;j++)for(let i=-1;i<2;i++){const X=x+i,Y=y+j;if(X>=0&&Y>=0&&X<aw&&Y<ah){t+=I[(Y*aw+X)*4+q];m++}}B[(y*aw+x)*4+q]=t/m}S.ai=B;
 const G=S.gr=new Float32Array(aw*ah).fill(0);for(let y=1;y<ah-1;y++)for(let x=1;x<aw-1;x++){let t=0;for(let q=0;q<3;q++){const i=(y*aw+x)*4+q;t=Math.max(t,Math.hypot(B[i+4]-B[i-4],B[i+aw*4]-B[i-aw*4]))}G[y*aw+x]=t}
 mk.width=Math.round(S.W/2);mk.height=Math.round(S.H/2);S.limpia(mas)};
S.limpia=mas=>{mx.globalCompositeOperation='source-over';mx.fillStyle='#808080';mx.fillRect(0,0,mk.width,mk.height);if(mas){const c=document.createElement('canvas');c.width=mk.width;c.height=mk.height;const x=c.getContext('2d');x.drawImage(mas,0,0,c.width,c.height);const d=x.getImageData(0,0,c.width,c.height);for(let i=0;i<d.data.length;i+=4){const v=128*(1-d.data[i]/255);d.data[i]=d.data[i+1]=d.data[i+2]=v}mx.putImageData(d,0,0)}sube(2,mk)};
S.papel=im=>{S.asp=(im.naturalWidth||im.width)/(im.naturalHeight||im.height);sube(1,im);S.dib()};
S.pinta=(x0,y0,x1,y1,poner)=>{mx.strokeStyle=poner?'#fff':'#000';mx.lineCap='round';mx.lineWidth=mk.width*.045;mx.shadowBlur=0;mx.beginPath();mx.moveTo(x0*mk.width,y0*mk.height);mx.lineTo(x1*mk.width+.01,y1*mk.height);mx.stroke();sube(2,mk);S.dib()};
return S})();
