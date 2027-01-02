/* Traje: mapas de relieve dibujados por molde (16 puntos por cm) + tela tejida. */
Traje.giro=g=>Math.max(-.05,Math.min(.15,(g[1]-g[0])*.016));
function Traje(cv){const gl=cv.getContext('webgl2',{alpha:true,antialias:false,premultipliedAlpha:true});if(!gl)return null;
const VS=`#version 300 es
in vec2 p;out vec2 q;void main(){q=p*.5+.5;gl_Position=vec4(p,0,1);}`;
const FS=`#version 300 es
precision highp float;precision highp int;in vec2 q;out vec4 o;
uniform sampler2D Jn,Ji,In,Ii,Kn,Ki,Pn,Pi,Gn,Gi,T,S;uniform vec4 G;uniform float gi,ga;uniform vec4 V;/* cm: x0,y0,ancho,alto */uniform vec2 R;uniform vec3 cb,cc,cm,cf,cp;uniform float pa,pz,sat,Z;uniform int ss;
const vec4 BJ=vec4(-37.,-4.,74.,86.),BP=vec4(-25.,58.,50.,120.);
vec2 rot(vec2 v,float a){float c=cos(a),s=sin(a);return vec2(c*v.x+s*v.y,-s*v.x+c*v.y);}
vec2 hilo(int id,vec2 p,vec2 g,bool pant){vec2 u=p;if(pant){float s=sign(p.x);float c=9.4+(p.y-80.)*.018;float t=p.x*s-c;u=vec2(t*(1.+.004*t*t),p.y);}
else if(id==2||id==3){float s=id==2?-1.:1.;float y=p.y-20.;float t=p.x*s-(23.6+y*.052+.0008*y*y);u=vec2(t*(1.+.012*t*t),p.y+t*.06);}
else if(id==4||id==5){float s=id==4?-1.:1.;u=rot(p,-.27*s)+vec2(3.,1.);}
else if(id==6||id==7){float s=id==6?-1.:1.;u=rot(p,-.62*s)+vec2(1.,5.);}
else u=vec2(p.x*(1.+.00042*p.x*p.x),p.y);return u+g*.22;}
vec3 tela(vec2 u,out float rel,out vec2 gt){vec2 t=u/.06;rel=1.;gt=vec2(0);float f=V.z/R.x/.06;float m=ss==1?1.15:.6;vec2 dx=vec2(f*m,0.),dy=vec2(0.,f*m);
if(f<.45){vec2 c=floor(t),w=fract(t)-.5;vec4 a=texelFetch(T,ivec2(mod(c,512.)),0);float k=1.-smoothstep(.2,.45,f);float x=a.a>.5?w.x:w.y,l=a.a>.5?w.y:w.x;rel=mix(1.,(.42+.75*sqrt(max(0.,1.-3.6*x*x)))*(1.06-.5*l*l)*(.95+.07*sin((l*1.2+x)*26.)),k);gt=(a.a>.5?vec2(x,l*.3):vec2(l*.3,x))*k;return a.rgb;}
return textureGrad(T,t/512.,dx/512.,dy/512.).rgb;}
/* talle: G = pecho, cintura, manga y largo, en cm de más o de menos sobre el molde base */
float tira(float y,float a,float b,float d){return y<a?y:y<b+d?a+(y-a)*(b-a)/(b-a+d):y-d;}
float ancho(float y){return mix(mix(G.x,G.y,smoothstep(27.,45.,y)),G.x*.35+G.y*.65,smoothstep(47.,68.,y));}
vec2 molde(vec2 p){float y=tira(tira(p.y,49.,54.5,G.w*.35),62.5,75.,G.w*.65);float d=ancho(y),x=abs(p.x),a=mix(9.,ga,smoothstep(7.,24.,y));x=x<a?x:x<19.5+d?a+(x-a)*(19.5-a)/(19.5-a+d):x-d;return vec2(sign(p.x)*x,y);}
vec2 brazo(vec2 p){float s=p.x<0.?-1.:1.;vec2 v=p-vec2(s*(21.5+G.x),9.);return rot(v,-s*gi)+vec2(s*21.5,9.);}
struct C{vec3 c;float a;float ao;};
vec2 B(vec2 p,vec4 b){return (p-b.xy)/b.zw;}
C capa(sampler2D n,sampler2D i,vec2 p,vec2 pf,vec4 b,int q){vec2 t=B(p,b);C r;r.ao=1.;r.a=0.;r.c=vec3(0);if(t.x<0.||t.y<0.||t.x>1.||t.y>1.)return r;
vec3 m=texture(n,t).rgb;vec4 d=textureLod(i,t,0.);r.ao=m.b*2.;r.a=Z>3.?texture(i,t).g:d.g;int id=int(d.r*255./16.+.5);if(id==0){r.a=0.;return r;}
vec2 g=m.rg*2.-1.;float bri=.03,po=24.,spec=.0;vec3 c;float rel=1.;vec2 gt=vec2(0);bool cloth=id<=8||id==13;
if(cloth){c=tela(hilo(id,pf,g,q==3),rel,gt);spec=.05;po=6.;if(sat>.5&&(id==4||id==5||id==8)){c=vec3(.052,.053,.06);spec=.55;po=9.;rel=1.;gt=vec2(0);}}
else if(id==9)c=cf;else if(id==10){c=cb;spec=.5;po=30.;}else if(id==15){c=vec3(.06);spec=.6;po=30.;}else if(id==11){c=cc;spec=.02;}
else if(id==12){vec2 u=rot(p,.75);c=cm*(.9+.2*step(.5,fract(u.x*5.)));spec=.28;po=10.;}
else{c=cp;}
c=pow(c,vec3(1.6));g=clamp(g+gt*.35,-.97,.97);vec3 N=vec3(-g,sqrt(max(.02,1.-dot(g,g))));N=normalize(N);
vec3 L=normalize(vec3(-.5,-.62,.72)),L2=normalize(vec3(.85,.05,.45));float df=max(0.,(dot(N,L)+.25)/1.25),d2=max(0.,dot(N,L2));vec3 hh=normalize(L+vec3(0,0,1));
float e=pow(1.-N.z,3.);r.c=c*(df*1.28+d2*.24+.13)*rel+spec*pow(max(0.,dot(N,hh)),po)*(.3+.7*c/max(.15,max(c.r,max(c.g,c.b))))*rel+(cloth?c*.35+.012:vec3(0))*e;
r.c*=min(1.,r.ao);return r;}
vec4 todo(vec2 p){vec4 k=vec4(0);C a;
if(pa>.5){vec2 pp=vec2(p.x/(1.+max(ancho(77.),-2.)/24.),p.y);a=capa(Pn,Pi,pp,p,BP,3);k=vec4(a.c*a.a,a.a);}
/* sombra del saco sobre el pantalón */
vec2 pj=molde(p),pm=brazo(p);C j=capa(Jn,Ji,pj,p,BJ,1);a=capa(In,Ii,p,p,BJ,0);
k.rgb*=1.;k=mix(k,vec4(a.c,1),a.a);if(abs(p.x)>17.){a=capa(Gn,Gi,vec2(pm.x,tira(pm.y,31.,55.,G.z)),pm,BJ,1);k=mix(k,vec4(a.c,1),a.a);}if(j.a<1.){k.rgb*=mix(1.,j.ao,step(.01,k.a));}
if(pa>.5)k.rgb*=1.-.55*exp(-max(0.,p.y-76.-G.w)/2.2)*(1.-j.a)*step(70.,p.y);
k=vec4(mix(k.rgb,j.c,j.a),max(k.a,j.a));
if(pz>.5){C z=capa(Kn,Ki,pj,p,BJ,2);if(z.a<1.&&z.ao<1.)k.rgb*=z.ao;k=mix(k,vec4(z.c,1),z.a);}
return k;}
void main(){vec4 s=vec4(0);for(int i=0;i<ss;i++)for(int j=0;j<ss;j++){vec2 f=(vec2(i,j)+.5)/float(ss)-.5;vec2 p=V.xy+(vec2(q.x,1.-q.y)+f/R)*V.zw;vec4 k=todo(p);s+=vec4(pow(clamp(k.rgb,0.,1.),vec3(.625))*k.a,k.a);}o=s/float(ss*ss);}`;
/* mezcla: la tela nueva baja con borde dentado; lupa encima */
const FM=`#version 300 es
precision highp float;in vec2 q;out vec4 o;uniform sampler2D A,B;uniform float t,lt;uniform vec2 R,w;void main(){vec2 p=vec2(q.x,1.-q.y)*R;float d=7.*w.x;float z=abs(fract(p.x/d)-.5)*d;float y=mix(-d,R.y+d*1.5,t)+6.*w.x*sin(p.x/R.x*5.+t*4.)*(1.-t);float e=p.y+z-y;vec4 a=texture(A,q),b=texture(B,q);o=mix(b,a,clamp(e+.5,0.,1.));if(t<1.&&t>0.){o.rgb*=1.-.35*exp(-max(e,0.)/(6.*w.x))*step(0.,e);o.rgb+=.35*o.a*exp(-abs(e+1.)/1.2);}}`;
const sh=(t,s)=>{const x=gl.createShader(t);gl.shaderSource(x,s);gl.compileShader(x);return x};
const pr=f=>{const p=gl.createProgram();gl.attachShader(p,sh(gl.VERTEX_SHADER,VS));gl.attachShader(p,sh(gl.FRAGMENT_SHADER,f));gl.bindAttribLocation(p,0,'p');gl.linkProgram(p);return p};
const P=pr(FS),M=pr(FM);const u={},um={};const U=(p,m)=>{if(!gl.getProgramParameter(p,gl.LINK_STATUS))throw Error(gl.getProgramInfoLog(p)+gl.getShaderInfoLog(gl.getAttachedShaders(p)[1]));const n=gl.getProgramParameter(p,gl.ACTIVE_UNIFORMS);for(let i=0;i<n;i++){const a=gl.getActiveUniform(p,i).name;m[a]=gl.getUniformLocation(p,a)}};
const b=gl.createBuffer();gl.bindBuffer(gl.ARRAY_BUFFER,b);gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),gl.STATIC_DRAW);gl.enableVertexAttribArray(0);gl.vertexAttribPointer(0,2,gl.FLOAT,false,0,0);
const tx={},te={};const mk=(im,near)=>{const t=gl.createTexture();gl.bindTexture(gl.TEXTURE_2D,t);gl.pixelStorei(gl.UNPACK_COLORSPACE_CONVERSION_WEBGL,gl.NONE);gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA8,gl.RGBA,gl.UNSIGNED_BYTE,im);for(const k of[gl.TEXTURE_WRAP_S,gl.TEXTURE_WRAP_T])gl.texParameteri(gl.TEXTURE_2D,k,gl.CLAMP_TO_EDGE);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,near?gl.NEAREST:gl.LINEAR);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MAG_FILTER,near?gl.NEAREST:gl.LINEAR);return t};
const carga=n=>tx[n]||(tx[n]=Promise.all(['n','i'].map(async s=>{const i=new Image;i.src=`t/${n}-${s}.webp?v=2`;await i.decode();return mk(i,s=='i')})).then(a=>tx[n].r=a));
const an=gl.getExtension('EXT_texture_filter_anisotropic');
const tela=T=>{if(te[T.k])return te[T.k];teje(T);const t=gl.createTexture();gl.bindTexture(gl.TEXTURE_2D,t);gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA8,N,N,0,gl.RGBA,gl.UNSIGNED_BYTE,T.px);gl.generateMipmap(gl.TEXTURE_2D);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.LINEAR_MIPMAP_LINEAR);if(an)gl.texParameteri(gl.TEXTURE_2D,an.TEXTURE_MAX_ANISOTROPY_EXT,4);return te[T.k]=t};
const fb=[0,1].map(()=>({t:gl.createTexture(),f:gl.createFramebuffer(),w:0,h:0}));
const talla=(F,w,h)=>{if(F.w==w&&F.h==h)return;F.w=w;F.h=h;gl.bindTexture(gl.TEXTURE_2D,F.t);gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA8,w,h,0,gl.RGBA,gl.UNSIGNED_BYTE,null);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.LINEAR);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MAG_FILTER,gl.LINEAR);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE);gl.bindFramebuffer(gl.FRAMEBUFFER,F.f);gl.framebufferTexture2D(gl.FRAMEBUFFER,gl.COLOR_ATTACHMENT0,gl.TEXTURE_2D,F.t,0)};
const rgb=c=>hx(c).map(v=>v/255);
const o={gl,W:0,H:0,listo:0,
async mapas(e){const ne=[e.m,e.in,'panuelo','mg'];if(e.pa)ne.push('pa');await Promise.all(ne.map(carga))},
pinta(e,V,w,h,F,ss,Z){gl.bindFramebuffer(gl.FRAMEBUFFER,F);gl.useProgram(P);const TT=tela(e.T);const a=(k,i,t)=>{gl.activeTexture(gl.TEXTURE0+i);gl.bindTexture(gl.TEXTURE_2D,t);gl.uniform1i(u[k],i)};const J=tx[e.m].r,I=tx[e.in].r,K=tx.panuelo.r,Q=(e.pa&&tx.pa?tx.pa.r:0)||J;a('Jn',0,J[0]);a('Ji',1,J[1]);a('In',2,I[0]);a('Ii',3,I[1]);a('Kn',4,K[0]);a('Ki',5,K[1]);a('Pn',6,Q[0]);a('Pi',7,Q[1]);a('T',8,TT);const g=e.g||[0,0,0,0],A=tx.mg.r;a('Gn',9,A[0]);a('Gi',10,A[1]);gl.uniform4f(u.G,...g);gl.uniform1f(u.gi,Traje.giro(g));gl.uniform1f(u.ga,e.m=='dp'?8:2.5);
gl.uniform4f(u.V,...V);gl.uniform2f(u.R,w,h);gl.uniform3f(u.cb,...rgb(e.b));gl.uniform3f(u.cc,...rgb(e.c));gl.uniform3f(u.cm,...rgb(e.co));gl.uniform3f(u.cf,...rgb('#6d1f2b'));gl.uniform3f(u.cp,...rgb('#f1ece0'));gl.uniform1f(u.pa,e.pa?1:0);gl.uniform1f(u.pz,e.p?1:0);gl.uniform1f(u.sat,e.s?1:0);gl.uniform1f(u.Z,Z||1);gl.uniform1i(u.ss,ss);gl.drawArrays(gl.TRIANGLES,0,3)},
cuadro(e,V,i,ss){talla(fb[i],cv.width,cv.height);gl.disable(gl.SCISSOR_TEST);gl.viewport(0,0,cv.width,cv.height);o.pinta(e,V,cv.width,cv.height,fb[i].f,ss)},
muestra(t,dpr){gl.bindFramebuffer(gl.FRAMEBUFFER,null);gl.viewport(0,0,cv.width,cv.height);gl.useProgram(M);gl.activeTexture(gl.TEXTURE0);gl.bindTexture(gl.TEXTURE_2D,fb[0].t);gl.uniform1i(um.A,0);gl.activeTexture(gl.TEXTURE1);gl.bindTexture(gl.TEXTURE_2D,fb[1].t);gl.uniform1i(um.B,1);gl.uniform1f(um.t,t);gl.uniform2f(um.R,cv.width,cv.height);gl.uniform2f(um.w,dpr,0);gl.drawArrays(gl.TRIANGLES,0,3)},
/* imagen suelta (carrito, medidas, lupa) */
foto(e,V,w,h,ss,Z,c){const F=o.F||(o.F={t:gl.createTexture(),f:gl.createFramebuffer(),w:0,h:0});talla(F,w,h);gl.viewport(0,0,w,h);o.pinta(e,V,w,h,F.f,ss,Z);const d=new Uint8ClampedArray(w*h*4);gl.readPixels(0,0,w,h,gl.RGBA,gl.UNSIGNED_BYTE,d);c=c||document.createElement('canvas');if(c.width!=w||c.height!=h){c.width=w;c.height=h}const m=new ImageData(w,h),r=w*4;for(let y=0;y<h;y++)m.data.set(d.subarray((h-1-y)*r,(h-y)*r),y*r);if(Z>1)for(let k=3;k<m.data.length;k+=4)m.data[k]=m.data[k];else for(let k=0;k<m.data.length;k+=4){const a=m.data[k+3];if(a&&a<255){const f=255/a;m.data[k]*=f;m.data[k+1]*=f;m.data[k+2]*=f}}c.getContext('2d').putImageData(m,0,0);return c}};
U(P,u);U(M,um);return o}
