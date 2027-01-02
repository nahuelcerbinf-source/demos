// Velo de tul: tela simulada (verlet) sobre las fotos, dibujada en WebGL
const Velo=(()=>{const cv=document.querySelector('#ve'),st=document.querySelector('#st'),NX=46,NY=28,N=NX*NY;let gl,pr,W,H,bp,bu,on=false,est='fuera',raf=0,ult=0,ac=0,T=0,mano=null,fase=0,vis=true;
const X=new Float32Array(N),Y=new Float32Array(N),Z=new Float32Array(N),PX=new Float32Array(N),PY=new Float32Array(N),PZ=new Float32Array(N),DA=new Float32Array(N*5),UV=new Float32Array(N*2);let rx,ry,pinX=new Float32Array(NX),pinZ=new Float32Array(NX),dy=0;
function arma(){gl=cv.getContext('webgl',{premultipliedAlpha:true,antialias:true,alpha:true});if(!gl)return false;const s=(t,c)=>{const o=gl.createShader(t);gl.shaderSource(o,c);gl.compileShader(o);return o};pr=gl.createProgram();
gl.attachShader(pr,s(gl.VERTEX_SHADER,'attribute vec2 p,u;attribute vec3 n;uniform vec2 r;varying vec3 N;varying vec2 U;void main(){N=n;U=u;gl_Position=vec4(p.x/r.x*2.-1.,1.-p.y/r.y*2.,0.,1.);}'));
gl.attachShader(pr,s(gl.FRAGMENT_SHADER,`precision mediump float;varying vec3 N;varying vec2 U;uniform vec2 t;float h(vec2 p){return fract(sin(dot(p,vec2(12.98,78.23)))*437.58);}
void main(){vec3 n=normalize(N);float f=1.-abs(n.z);float a=.44+.42*smoothstep(.12,.95,f);vec2 q=U*t;vec2 e=min(q,t-q);float b=min(e.x,t.y-q.y);a+=.34*(1.-smoothstep(5.,7.,b));
vec2 g=q/30.,c=floor(g);float k=h(c);vec3 col=mix(vec3(.80,.80,.82),vec3(1.),.5+.5*dot(n,normalize(vec3(-.5,-.35,.8))));
if(k>.62){vec2 o=.25+.5*vec2(h(c+3.1),h(c+7.7));vec2 d=(g-c-o)*30.;float r=length(d);float m=1.-smoothstep(2.1,3.1,r);float l=clamp(1.-length(d+vec2(.9,.9))/3.,0.,1.);col=mix(col,mix(vec3(.74,.70,.66),vec3(1.),l),m);a=max(a,m*.97);}
a=min(a,.97);gl_FragColor=vec4(col*a,a);}`));
gl.linkProgram(pr);if(!gl.getProgramParameter(pr,gl.LINK_STATUS))return false;gl.useProgram(pr);bp=gl.createBuffer();bu=gl.createBuffer();for(let j=0,k=0;j<NY;j++)for(let i=0;i<NX;i++){UV[k++]=i/(NX-1);UV[k++]=j/(NY-1)}gl.bindBuffer(gl.ARRAY_BUFFER,bu);gl.bufferData(gl.ARRAY_BUFFER,UV,gl.STATIC_DRAW);const u=gl.getAttribLocation(pr,'u');gl.enableVertexAttribArray(u);gl.vertexAttribPointer(u,2,gl.FLOAT,false,0,0);
const I=new Uint16Array((NX-1)*(NY-1)*6);let k=0;for(let j=0;j<NY-1;j++)for(let i=0;i<NX-1;i++){const a=j*NX+i;I[k++]=a;I[k++]=a+1;I[k++]=a+NX;I[k++]=a+1;I[k++]=a+NX+1;I[k++]=a+NX}gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER,gl.createBuffer());gl.bufferData(gl.ELEMENT_ARRAY_BUFFER,I,gl.STATIC_DRAW);
gl.bindBuffer(gl.ARRAY_BUFFER,bp);gl.bufferData(gl.ARRAY_BUFFER,DA,gl.DYNAMIC_DRAW);const p=gl.getAttribLocation(pr,'p'),n=gl.getAttribLocation(pr,'n');gl.enableVertexAttribArray(p);gl.vertexAttribPointer(p,2,gl.FLOAT,false,20,0);gl.enableVertexAttribArray(n);gl.vertexAttribPointer(n,3,gl.FLOAT,false,20,8);gl.enable(gl.BLEND);gl.blendFunc(gl.ONE,gl.ONE_MINUS_SRC_ALPHA);return on=true}
function mide(){W=st.clientWidth;H=st.clientHeight;const d=Math.min(devicePixelRatio||1,1.5);cv.width=W*d;cv.height=H*d;gl.viewport(0,0,cv.width,cv.height);gl.uniform2f(gl.getUniformLocation(pr,'r'),W,H);rx=1.34*1.05*W/(NX-1);ry=(H*1.01+8)/(NY-1);gl.uniform2f(gl.getUniformLocation(pr,'t'),rx*(NX-1),ry*(NY-1))}
function cuelga(){const s=rx*.62;for(let i=0;i<NX;i++){pinX[i]=-.025*W+i/(NX-1)*1.05*W;pinZ[i]=s*Math.sin(i*1.02+.6*Math.sin(i*.31))+s*.5*Math.sin(i*.43)}for(let j=0;j<NY;j++)for(let i=0;i<NX;i++){const a=j*NX+i;X[a]=PX[a]=pinX[i]+4*Math.sin(j*.2+i*.5);Y[a]=PY[a]=-8+j*ry;Z[a]=PZ[a]=pinZ[i]*(1+.25*Math.sin(j*.13+i*.2))}}
function paso(){T+=1/60;const h=1/3600,sube=est=='sube';if(est=='cae'){fase+=1/33;const n=-(H*1.12)*Math.pow(1-Math.min(1,fase),2.2),d=n-dy;dy=n;for(let a=0;a<N;a++){Y[a]+=d;PY[a]+=d}if(fase>=1)est='colgado'}
if(sube)fase+=1/60;const g=sube?(fase>.34?-5200:-900):1500,v=est=='cae'?1400:sube?1800:260;
for(let a=est=='sube'&&fase>.34?0:NX;a<N;a++){const i=a%NX,j=a/NX|0,w=v*Math.sin(T*1.7+i*.33+j*.16)+v*.5*Math.sin(T*3.1-i*.21+j*.3);const x=X[a],y=Y[a],z=Z[a];X[a]+=(x-PX[a])*.975+w*.22*h;Y[a]+=(y-PY[a])*.985+g*h;Z[a]+=(z-PZ[a])*.97+w*h;PX[a]=x;PY[a]=y;PZ[a]=z}
if(sube&&fase<=.5){const e=Math.min(1,fase/.5),q=e*e*(3-2*e);for(let i=0;i<NX;i++){const a=(NY-1)*NX+i,c=1-Math.abs(i/(NX-1)-.5)*1.1;Y[a]=PY[a]=H*(1-1.5*q*c);Z[a]+=4*c}}
if(mano)for(const[a,ox,oy]of mano.l){X[a]=PX[a]=mano.x+ox;Y[a]=PY[a]=mano.y+oy;Z[a]+=1.5}
const pin=!(sube&&fase>.34);for(let r=0;r<6;r++){for(let a=0;a<N;a++){if((a+1)%NX)une(a,a+1,rx,pin);if(a+NX<N)une(a,a+NX,ry,pin)}if(pin)for(let i=0;i<NX;i++){X[i]=pinX[i];Y[i]=-8+(est=='cae'?dy:0);Z[i]=pinZ[i]}}
if(sube&&fase>.5){let m=-1e9;for(let a=0;a<N;a+=3)m=Math.max(m,Y[a]);if(m<-4||fase>1.6){est='fuera';fin&&fin();fin=null}}}
let fin=null;function une(a,b,l,pin){const x=X[b]-X[a],y=Y[b]-Y[a],z=Z[b]-Z[a],d=Math.sqrt(x*x+y*y+z*z)||1,k=(d-l)/d*.5;const fa=pin&&a<NX,fb=pin&&b<NX,m=fa||fb?2:1;if(!fa){X[a]+=x*k*m;Y[a]+=y*k*m;Z[a]+=z*k*m}if(!fb){X[b]-=x*k*m;Y[b]-=y*k*m;Z[b]-=z*k*m}}
function dibuja(){for(let j=0,k=0;j<NY;j++)for(let i=0;i<NX;i++){const a=j*NX+i,l=i?a-1:a,r=i<NX-1?a+1:a,u=j?a-NX:a,d=j<NY-1?a+NX:a,ax=X[r]-X[l],ay=Y[r]-Y[l],az=Z[r]-Z[l],bx=X[d]-X[u],by=Y[d]-Y[u],bz=Z[d]-Z[u],nx=ay*bz-az*by,ny=az*bx-ax*bz,nz=ax*by-ay*bx,q=Math.sqrt(nx*nx+ny*ny+nz*nz)||1;DA[k++]=X[a];DA[k++]=Y[a];DA[k++]=nx/q;DA[k++]=ny/q;DA[k++]=nz/q}
gl.clearColor(0,0,0,0);gl.clear(gl.COLOR_BUFFER_BIT);if(est!='fuera'){gl.bindBuffer(gl.ARRAY_BUFFER,bp);gl.bufferSubData(gl.ARRAY_BUFFER,0,DA);gl.drawElements(gl.TRIANGLES,(NX-1)*(NY-1)*6,gl.UNSIGNED_SHORT,0)}}
function cuadro(t){raf=0;ac+=Math.min(50,t-ult);ult=t;let n=0;while(ac>=16.6&&n<3){paso();ac-=16.6;n++}if(n)dibuja();if(est!='fuera'&&vis)raf=requestAnimationFrame(cuadro)}
const anda=()=>{if(!raf&&vis&&est!='fuera'){ult=performance.now();ac=0;raf=requestAnimationFrame(cuadro)}};
return{get on(){return on},get est(){return est},inicia(){if(!arma())return false;mide();cuelga();est='colgado';dibuja();anda();new IntersectionObserver(e=>{vis=e[0].isIntersecting;anda()}).observe(st);return true},
rehace(){if(!on)return;mide();if(est=='colgado')cuelga();dibuja()},
sube(){return new Promise(r=>{if(!on||est=='fuera')return r();mano=null;est='sube';fase=0;fin=r;anda()})},
cae(){return new Promise(r=>{if(!on)return r();cuelga();dy=-H*1.12;for(let a=0;a<N;a++){Y[a]+=dy;PY[a]+=dy}fase=0;est='cae';anda();const e=()=>est=='cae'?setTimeout(e,30):r();setTimeout(e,500)})},
agarra(x,y){if(est!='colgado')return;const l=[];for(let a=NX*3;a<N;a++){const ox=X[a]-x,oy=Y[a]-y;if(ox*ox+oy*oy<2600)l.push([a,ox,oy])}mano={l,x,y,x0:x,y0:y}},
mueve(x,y){if(mano){mano.x=x;mano.y=y}},suelta(){const m=mano;mano=null;return m&&{dx:m.x-m.x0,dy:m.y-m.y0}},
sopla(x,y,f){if(est!='colgado'||mano)return;for(let a=NX;a<N;a++){const ox=X[a]-x,oy=Y[a]-y,d=ox*ox+oy*oy;if(d<9000)PZ[a]+=f*(1-d/9000)}}}})();
