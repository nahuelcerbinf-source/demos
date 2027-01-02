/* Alfombra en WebGL2: un plano de lana que se enrolla y se mueve con la cámara real de la foto del living */
const ALF=(()=>{let gl,pr,ps,vb,n=220,tex={},pelo,U={},V={},cv;
const F0=1100,PX=300,PY=212,HM=[[1.820046,.523915,82],[-.084564,.21455,287],[.000764,-.001481,1]];
const nrm=v=>{const l=Math.hypot(...v);return v.map(x=>x/l)},crz=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]];
const col=j=>{const a=[HM[0][j],HM[1][j],HM[2][j]];return[(a[0]-PX*a[2])/F0,(a[1]-PY*a[2])/F0,a[2]]};
let c1=col(0),c2=col(1),c3=col(2);const es=2/(Math.hypot(...c1)+Math.hypot(...c2));c1=c1.map(x=>x*es);c2=c2.map(x=>x*es);c3=c3.map(x=>x*es);
const piso={m:[c1,c2,crz(nrm(c1),nrm(c2))],t:[0,1,2].map(i=>c1[i]*105+c2[i]*70+c3[i])};
const VS=`#version 300 es
in vec2 a;uniform vec2 sz;uniform float p,h,th,alto;uniform mat3 R;uniform vec3 t;uniform vec4 cam;uniform vec2 wh;out vec2 uv;out float lu;out float ro_;
void main(){float x=a.x*sz.x,s=x-p;vec3 q;lu=1.;ro_=0.;if(s<=0.)q=vec3(x,a.y*sz.y,h);else{float rem=sz.x-p,r0=3.,ro=sqrt(r0*r0+rem*th/3.14159),r=sqrt(max(ro*ro-s*th/3.14159,r0*r0)),an=6.28318/th*(ro-r),d=r-h;q=vec3(p+d*sin(an),a.y*sz.y,ro-d*cos(an));lu=cos(an);ro_=1.;}
q.z+=alto;vec3 w=R*vec3(q.x-sz.x*.5,q.y-sz.y*.5,-q.z)+t;float X=cam.x*w.x+cam.y*w.z,Y=cam.x*w.y+cam.z*w.z;gl_Position=vec4(2.*X/wh.x-w.z,w.z-2.*Y/wh.y,1.0526*w.z-102.6,w.z);uv=a;}`;
const FS=`#version 300 es
precision highp float;in vec2 uv;in float lu,ro_;out vec4 o;uniform sampler2D A,B,C,G;uniform vec3 k[9];uniform vec2 sz;uniform float h,frente,sel,pul;uniform int nc,fuera;
void pes(vec2 u,out float w[9]){vec3 a=texture(A,u).rgb,b=nc>3?texture(B,u).rgb:vec3(0),c=nc>6?texture(C,u).rgb:vec3(0);w[0]=a.r;w[1]=a.g;w[2]=a.b;w[3]=b.r;w[4]=b.g;w[5]=b.b;w[6]=c.r;w[7]=c.g;w[8]=c.b;}
float mx(vec2 u){float w[9];pes(u,w);float m=0.;for(int i=0;i<9;i++)m=max(m,w[i]);return m;}
void main(){float H=h/1.5;vec2 cm=uv*sz;vec2 q=abs(cm-sz*.5)-sz*.5+2.2;float bd=length(max(q,0.))+min(max(q.x,q.y),0.)-2.2;float g=texture(G,cm/34.).r,g2=texture(G,cm.yx/15.).r;
if(bd>-.12-g2*(ro_>.5?0.:1.1)*H)discard;float w[9];pes(uv,w);float s=0.;vec3 c=vec3(0);float m=0.;for(int i=0;i<9;i++){if(i==fuera){if(w[i]>.5-g2*.2*H)discard;continue;}s+=w[i];vec3 kk=k[i];if(float(i)==sel)kk=mix(kk,mix(vec3(1),kk*.55,step(.55,dot(kk,vec3(.3,.6,.1)))),pul*.45);c+=kk*w[i];m=max(m,w[i]);}c/=max(s,.001);
if(!gl_FrontFacing){vec2 f=fract(cm*1.1);float tr=.86+.14*step(.5,fract(floor(cm.x*1.1)*.5+floor(cm.y*1.1)*.5))-.1*(step(.82,f.x)+step(.82,f.y));o=vec4(vec3(.80,.68,.50)*tr*(.62+.38*abs(lu)),1);return;}
float oscu=dot(c,vec3(.3,.6,.1));c+=(1.-smoothstep(0.,.16,oscu))*.022;
c*=mix(.56,1.4,g)+(g2-.5)*.3;
vec2 e=vec2(.9,.9)/sz;float re=mx(uv+e)-mx(uv-e);c*=1.+re*.2;c*=mix(.74,1.,smoothstep(.42,.98,m));
c*=mix(.52,1.,H);c*=1.-.16*smoothstep(-3.,0.,bd);
float luz=mix(mix(.9,1.1,uv.x*.75+.25*(1.-uv.y)),1.02,frente);c*=luz*(ro_>.5?.55+.45*max(lu,0.):1.);o=vec4(c,1);}`;
const SV=`#version 300 es
in vec2 a;uniform vec2 sz;uniform mat3 R;uniform vec3 t;uniform vec4 cam;uniform vec2 wh;uniform float p;out vec2 c;void main(){float m=26.;c=a*(vec2(p,sz.y)+2.*m)-m;vec3 w=R*vec3(c-sz*.5,0.)+t;float X=cam.x*w.x+cam.y*w.z,Y=cam.x*w.y+cam.z*w.z;gl_Position=vec4(2.*X/wh.x-w.z,w.z-2.*Y/wh.y,1.0526*w.z-102.6,w.z);}`;
const SF=`#version 300 es
precision highp float;in vec2 c;out vec4 o;uniform vec2 sz;uniform float p,rad,fu;void main(){vec2 S=vec2(p,sz.y)*.5;float r=min(rad,min(S.x,S.y));vec2 q=abs(c-S-vec2(-2.5,2.))-S+r;float d=length(max(q,0.))+min(max(q.x,q.y),0.)-r;float a=smoothstep(11.,-7.,d)*fu;o=vec4(vec3(.17,.09,.03)*a,a);}`;
const prog=(v,f)=>{const p=gl.createProgram();for(const[t,s]of[[gl.VERTEX_SHADER,v],[gl.FRAGMENT_SHADER,f]]){const x=gl.createShader(t);gl.shaderSource(x,s);gl.compileShader(x);if(!gl.getShaderParameter(x,gl.COMPILE_STATUS))throw Error(gl.getShaderInfoLog(x));gl.attachShader(p,x)}gl.bindAttribLocation(p,0,'a');gl.linkProgram(p);return p};
const un=(p,l)=>Object.fromEntries(l.map(x=>[x,gl.getUniformLocation(p,x)]));
const sube=(src,rep)=>{const t=gl.createTexture();gl.bindTexture(gl.TEXTURE_2D,t);gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,src);gl.generateMipmap(gl.TEXTURE_2D);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.LINEAR_MIPMAP_LINEAR);const w=rep?gl.REPEAT:gl.CLAMP_TO_EDGE;gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_S,w);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_T,w);if(an)gl.texParameterf(gl.TEXTURE_2D,an.TEXTURE_MAX_ANISOTROPY_EXT,8);return t};let an;
const img=u=>new Promise((r,e)=>{const i=new Image;i.onload=()=>r(i);i.onerror=e;i.src=u});
/* mezcla de poses con cuaterniones */
const mq=m=>{const[a,b,c]=m.map(nrm),t=a[0]+b[1]+c[2];let q;if(t>0){const s=Math.sqrt(t+1)*2;q=[s/4,(b[2]-c[1])/s,(c[0]-a[2])/s,(a[1]-b[0])/s]}else if(a[0]>b[1]&&a[0]>c[2]){const s=Math.sqrt(1+a[0]-b[1]-c[2])*2;q=[(b[2]-c[1])/s,s/4,(b[0]+a[1])/s,(c[0]+a[2])/s]}else if(b[1]>c[2]){const s=Math.sqrt(1+b[1]-a[0]-c[2])*2;q=[(c[0]-a[2])/s,(b[0]+a[1])/s,s/4,(c[1]+b[2])/s]}else{const s=Math.sqrt(1+c[2]-a[0]-b[1])*2;q=[(a[1]-b[0])/s,(c[0]+a[2])/s,(c[1]+b[2])/s,s/4]}return q};
const qm=([w,x,y,z])=>[[1-2*(y*y+z*z),2*(x*y+z*w),2*(x*z-y*w)],[2*(x*y-z*w),1-2*(x*x+z*z),2*(y*z+x*w)],[2*(x*z+y*w),2*(y*z-x*w),1-2*(x*x+y*y)]];
const sl=(a,b,t)=>{let d=a.reduce((s,x,i)=>s+x*b[i],0);if(d<0){b=b.map(x=>-x);d=-d}const o=Math.acos(Math.min(1,d)),s=Math.sin(o)||1;return o<.001?b:a.map((x,i)=>(x*Math.sin((1-t)*o)+b[i]*Math.sin(t*o))/s)};
const pose=(mix,v,c)=>{const fr=v?[[0,1,0],[-1,0,0],[0,0,1]]:[[1,0,0],[0,1,0],[0,0,1]],z=c.z,ft=[((c.cx-c.ox)/c.s-PX)*z/F0,((c.cy-c.oy)/c.s-PY)*z/F0,z];if(mix<=0)return piso;if(mix>=1)return{m:fr,t:ft};const q=sl(mq(piso.m),mq(fr),mix),k=Math.sin(mix*Math.PI)*-38;return{m:qm(q),t:piso.t.map((x,i)=>x+(ft[i]-x)*mix+(i==1?k:0))}};
return{async ini(c){cv=c;gl=c.getContext('webgl2',{antialias:true,premultipliedAlpha:true,preserveDrawingBuffer:true});if(!gl)throw Error('sin webgl');an=gl.getExtension('EXT_texture_filter_anisotropic');pr=prog(VS,FS);ps=prog(SV,SF);U=un(pr,['sz','p','h','th','alto','R','t','cam','wh','A','B','C','G','k','frente','sel','pul','nc','fuera']);V=un(ps,['sz','p','R','t','cam','wh','rad','fu']);
const d=[];for(let i=0;i<=n;i++)d.push(i/n,0,i/n,1);vb=gl.createBuffer();gl.bindBuffer(gl.ARRAY_BUFFER,vb);gl.bufferData(gl.ARRAY_BUFFER,new Float32Array(d),gl.STATIC_DRAW);gl.enableVertexAttribArray(0);gl.vertexAttribPointer(0,2,gl.FLOAT,false,0,0);pelo=sube(await img('img/pelo.webp?v=1'),1)},
async carga(k){if(tex[k])return tex[k];const i=await img(`img/d/${k}.webp?v=1`),r=Math.round(i.height/683),t=[],px=[];for(let j=0;j<r;j++){const c=document.createElement('canvas');c.width=1024;c.height=683;const x=c.getContext('2d',{willReadFrequently:true});x.drawImage(i,0,-683*j);t.push(sube(c));const m=document.createElement('canvas');m.width=256;m.height=171;const y=m.getContext('2d',{willReadFrequently:true});y.drawImage(c,0,0,256,171);px.push(y.getImageData(0,0,256,171).data)}return tex[k]={t,px,n:r*3}},
lista:k=>!!tex[k],
limpia(w,h,d){if(cv.width!=Math.round(w*d)||cv.height!=Math.round(h*d)){cv.width=Math.round(w*d);cv.height=Math.round(h*d)}gl.viewport(0,0,cv.width,cv.height);gl.clearColor(0,0,0,0);gl.enable(gl.DEPTH_TEST);gl.enable(gl.BLEND);gl.blendFunc(gl.ONE,gl.ONE_MINUS_SRC_ALPHA);gl.depthMask(true);gl.clear(gl.COLOR_BUFFER_BIT|gl.DEPTH_BUFFER_BIT)},
dibuja(o,c){const T=tex[o.k];if(!T)return;const po=pose(o.mix,o.v,c),R=new Float32Array(po.m.flat()),cam=[c.s*F0,c.s*PX+c.ox,c.s*PY+c.oy,0],L=o.sz[0],pp=o.roll*L,th=3;
if(pp>1){gl.useProgram(ps);gl.depthMask(false);gl.uniform2f(V.sz,...o.sz);gl.uniform1f(V.p,pp);gl.uniformMatrix3fv(V.R,false,R);gl.uniform3f(V.t,...po.t);gl.uniform4f(V.cam,...cam);gl.uniform2f(V.wh,c.w,c.h);gl.uniform1f(V.rad,o.fuera>=0?o.sz[1]/2:3);gl.uniform1f(V.fu,(.5-.18*o.mix)*(o.alto?.3:1));gl.disable(gl.DEPTH_TEST);const q=[0,0,0,1,1,0,1,1];/* usa los extremos de la malla */gl.drawArrays(gl.TRIANGLE_STRIP,0,2*(n+1));gl.enable(gl.DEPTH_TEST);gl.depthMask(true)}
gl.useProgram(pr);gl.uniform2f(U.sz,...o.sz);gl.uniform1f(U.p,pp);gl.uniform1f(U.th,th);gl.uniform1f(U.alto,o.alto||0);gl.uniformMatrix3fv(U.R,false,R);gl.uniform3f(U.t,...po.t);gl.uniform4f(U.cam,...cam);gl.uniform2f(U.wh,c.w,c.h);['A','B','C'].forEach((x,i)=>{gl.activeTexture(gl.TEXTURE0+i);gl.bindTexture(gl.TEXTURE_2D,T.t[i]||T.t[0]);gl.uniform1i(U[x],i)});gl.activeTexture(gl.TEXTURE3);gl.bindTexture(gl.TEXTURE_2D,pelo);gl.uniform1i(U.G,3);const k=new Float32Array(27);o.c.forEach((x,i)=>k.set(x.map(v=>v/255),i*3));gl.uniform3fv(U.k,k);gl.uniform1f(U.frente,o.mix);gl.uniform1f(U.sel,o.sel);gl.uniform1f(U.pul,o.pul||0);gl.uniform1i(U.nc,T.n);gl.uniform1i(U.fuera,o.fuera);
for(const h of[.02,.35,.6,.8,1]){gl.uniform1f(U.h,h*1.5);gl.drawArrays(gl.TRIANGLE_STRIP,0,2*(n+1))}},
/* de un toque en pantalla a la parte de la alfombra */
toca(o,c,x,y){const T=tex[o.k];if(!T)return-1;const po=pose(o.mix,o.v,c),u=[((x-c.ox)/c.s-PX)/F0,((y-c.oy)/c.s-PY)/F0,1],[a,b]=po.m,N=crz(a,b),d=N.reduce((s,v,i)=>s+v*po.t[i],0)/N.reduce((s,v,i)=>s+v*u[i],0),q=u.map((v,i)=>v*d-po.t[i]),la=a.reduce((s,v)=>s+v*v,0),lb=b.reduce((s,v)=>s+v*v,0),X=q.reduce((s,v,i)=>s+v*a[i],0)/la/o.sz[0]+.5,Y=q.reduce((s,v,i)=>s+v*b[i],0)/lb/o.sz[1]+.5;if(X<0||X>1||Y<0||Y>1)return-1;const i=4*(Math.min(170,Y*171|0)*256+Math.min(255,X*256|0));let m=0,r=-1;T.px.forEach((p,j)=>{for(let e=0;e<3;e++)if(p[i+e]>m){m=p[i+e];r=j*3+e}});return r==o.fuera?-1:r},
lado(o,c,esq){const po=pose(o.mix,o.v,c);return esq.map(([x,y])=>{const w=po.t.map((t,i)=>t+po.m[0][i]*(x-.5)*o.sz[0]+po.m[1][i]*(y-.5)*o.sz[1]);return[c.s*(F0*w[0]/w[2]+PX)+c.ox,c.s*(F0*w[1]/w[2]+PY)+c.oy]})},
z:(c,sz,v,w,h)=>F0*c.s*Math.max((v?sz[1]:sz[0])/w,(v?sz[0]:sz[1])/h)}})();
