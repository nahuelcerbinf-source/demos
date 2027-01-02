'use strict';
// piedras recortadas de las fotos, sobre la laja, con un sol que se mueve
function Luz(cv,host,nombres){
 const gl=cv.getContext('webgl2',{alpha:false,antialias:false,powerPreference:'low-power'});if(!gl)return null;
 const VS=`#version 300 es
in vec2 p;uniform vec4 uR;uniform vec2 uA,uV;out vec2 q,w;void main(){q=p;vec2 a=p*uR.zw;w=uR.xy+vec2(a.x*uA.x-a.y*uA.y,a.x*uA.y+a.y*uA.x);vec2 c=w/uV*2.-1.;gl_Position=vec4(c.x,-c.y,0.,1.);}`;
 const FS=`#version 300 es
precision highp float;in vec2 q,w;out vec4 o;uniform int uM;uniform sampler2D uC,uN,uS,uL;uniform vec3 uO,uK;uniform vec2 uA,uT;uniform vec4 uP;
// uP: translucidez, brillo del color, levante, calor
void main(){vec3 l=normalize(vec3(uO.xy-w,uO.z));
 if(uM==0){vec2 u=w/620.;vec3 c=texture(uL,u).rgb;float h=texture(uL,u+l.xy*.0022).g-c.g;float d=length(uO.xy-w)/uO.z;float s=1./(1.+d*d*.16);c*=.86+.27*s;c-=h*.42*min(d,1.5);c*=mix(vec3(.965,.985,1.02),vec3(1.035,1.01,.955),s);o=vec4(c,1.);return;}
 vec2 t=(q*.5+.5+uT)*vec2(.2,.25);
 if(uM==1){vec2 s=texture(uS,t).rg;float k=mix(s.r,s.g,uP.z);float z=smoothstep(.35,.95,s.g+dot(q,-vec2(l.x*uA.x+l.y*uA.y,l.y*uA.x-l.x*uA.y))*.34)*uP.x;o=vec4(uK*k*(.16+.62*z)*uP.x,k*(.60-.20*uP.x));return;}
 vec4 c=texture(uC,t);if(c.a<.01)discard;vec3 m=texture(uN,t).xyz*2.-1.;vec2 b=m.xy;vec3 n=vec3(b.x*uA.x-b.y*uA.y,b.x*uA.y+b.y*uA.x,0.);n.z=sqrt(max(0.,1.-dot(n.xy,n.xy)));
 float d=max(dot(n,l),0.);vec3 H=normalize(l+vec3(0.,0.,1.));float e=max(dot(n,H),0.);vec3 k=c.rgb;
 if(uP.y>0.){float g=dot(k,vec3(.3,.59,.11));float a=dot(q,normalize(vec2(.55,.83)))-dot(l.xy,vec2(.75,.66))*.85;float f=.16+.95*exp(-a*a*3.2);k=mix(vec3(g*.40)+k*.18,k*1.22+vec3(0.,.05,.10)*g,f);}
 float r=max(dot(n.xy,-l.xy),0.);vec3 f=k*(.56+.62*d)+k*k*2.1*r*uP.x+uK*r*r*.30*uP.x;
 f+=vec3(1.,.985,.94)*(pow(e,420.)*1.15+pow(e,46.)*.13)+vec3(.80,.88,.95)*pow(1.-n.z,3.)*.22;
 o=vec4(f*c.a,c.a);}`;
 const sh=(t,s)=>{const x=gl.createShader(t);gl.shaderSource(x,s);gl.compileShader(x);if(!gl.getShaderParameter(x,gl.COMPILE_STATUS))throw Error(gl.getShaderInfoLog(x));return x},pr=gl.createProgram();gl.attachShader(pr,sh(gl.VERTEX_SHADER,VS));gl.attachShader(pr,sh(gl.FRAGMENT_SHADER,FS));gl.linkProgram(pr);gl.useProgram(pr);
 const U={};for(const n of['uR','uA','uV','uM','uC','uN','uS','uL','uO','uK','uT','uP'])U[n]=gl.getUniformLocation(pr,n);
 gl.bindBuffer(gl.ARRAY_BUFFER,gl.createBuffer());gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([-1,-1,1,-1,-1,1,1,1]),gl.STATIC_DRAW);const a=gl.getAttribLocation(pr,'p');gl.enableVertexAttribArray(a);gl.vertexAttribPointer(a,2,gl.FLOAT,false,0,0);gl.enable(gl.BLEND);gl.blendFunc(gl.ONE,gl.ONE_MINUS_SRC_ALPHA);
 const tx=(u,src,rep,mip)=>new Promise((ok,no)=>{const i=new Image;i.onload=()=>{gl.activeTexture(gl.TEXTURE0+u);gl.bindTexture(gl.TEXTURE_2D,gl.createTexture());gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,i);const w=rep?gl.REPEAT:gl.CLAMP_TO_EDGE;gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_S,w);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_T,w);if(mip)gl.generateMipmap(gl.TEXTURE_2D);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,mip?gl.LINEAR_MIPMAP_LINEAR:gl.LINEAR);ok()};i.onerror=no;i.src=src});
 const TR={labradorita:.25,amatista:.75,rosa:.8,luna:.7,granate:.8,lapis:.05,onix:0,calcedonia:.85,turmalinado:.7,citrino:.9,larimar:.35,malaquita:.05,tigre:.25,rodocrosita:.15,ahumado:.8,venus:.85,prehnita:.9,obsidiana:.1},
 KA={amatista:[120,55,215],citrino:[245,170,40],granate:[200,25,45],calcedonia:[120,215,210],rosa:[245,185,190],prehnita:[190,225,150],ahumado:[165,115,70],luna:[170,200,245],venus:[235,215,160],turmalinado:[215,210,200],larimar:[90,175,205],labradorita:[70,140,190]};
 const P=nombres.map((k,i)=>({k,n:PIED[k].n,c:(KA[k]||PIED[k].c).map(v=>v/255),tr:TR[k]||0,fl:k=='labradorita'||k=='luna'?1:0,x:0,y:0,s:80,a:0,e:0,o:0,t:1,i}));
 let W=0,H=0,R=1,sx=0,sy=0,ox=0,oy=0,raf=0,vis=true,sol=0,aut=false,ini=0,sel=-1,listo=false,frames=0;
 const va=()=>{if(!raf&&listo&&vis)raf=requestAnimationFrame(pinta)},G=(x,y,w,h,c,s)=>{gl.uniform4f(U.uR,x,y,w,h);gl.uniform2f(U.uA,c,s);gl.drawArrays(gl.TRIANGLE_STRIP,0,4)};
 function pinta(t){raf=0;frames++;let mueve=false;if(aut){const u=t/1000*.32;ox=W*(.56+.36*Math.cos(u));oy=H*(.34+.30*Math.sin(u*1.31));mueve=true}
  sx+=(ox-sx)*.11;sy+=(oy-sy)*.11;if(Math.abs(ox-sx)+Math.abs(oy-sy)>.4)mueve=true;
  gl.viewport(0,0,cv.width,cv.height);gl.uniform2f(U.uV,W,H);gl.uniform3f(U.uO,sx,sy,api.alto);gl.uniform1i(U.uM,0);G(W/2,H/2,W/2,H/2,1,0);
  for(const p of P){const d=p.i==sel?1:p.h?.45:0;p.e+=(d-p.e)*.16;if(Math.abs(d-p.e)>.003)mueve=true;else p.e=d;let u=1;if(ini){u=Math.min(1,Math.max(0,(t-ini-p.i%6*55-p.f*120)/1150));if(u<1)mueve=true}const q=1-Math.pow(1-u,3.2);p.px=p.x+(1-q)*(W*.75+p.s*2);p.py=p.y+(1-q)*26;p.pa=p.a+(1-q)*(5+p.i%4);p.ps=p.s*(1+.11*p.e)}
  const or=sel<0?P:[...P.filter(p=>p.i!=sel),P[sel]];
  for(const pas of[1,2])for(const p of or){if(pas==1&&p.i==sel)continue;dib(p,pas)}if(sel>=0){dib(P[sel],1);dib(P[sel],2)}
  if(mueve)va()}
 function dib(p,pas){const lx=sx-p.px,ly=sy-p.py,z=api.alto,L=Math.hypot(lx,ly,z),h=p.ps*(.085+.07*p.e);gl.uniform1i(U.uM,pas);gl.uniform2f(U.uT,p.n%5,Math.floor(p.n/5));gl.uniform3f(U.uK,...p.c);gl.uniform4f(U.uP,p.tr,p.fl,Math.min(1,.28+p.e*.7),0);const c=Math.cos(p.pa),s=Math.sin(p.pa);
  if(pas==1){const k=Math.min(1.5,Math.hypot(lx,ly)/z)*h*1.5,m=Math.hypot(lx,ly)||1;G(p.px-lx/m*k,p.py-ly/m*k+h*.18,p.ps/1.2,p.ps/1.2,c,s)}else G(p.px,p.py,p.ps/2,p.ps/2,c,s)}
 const api={P,alto:240,get frames(){return frames},talla(){W=host.clientWidth;H=host.clientHeight;R=Math.min(devicePixelRatio||1,W<700?2:1.25);cv.width=W*R;cv.height=H*R;api.alto=Math.max(150,Math.min(W,H)*.46);if(!sx){ox=sx=W*.62;oy=sy=H*.12}va()},
  sol(x,y){aut=false;ox=x;oy=y;va()},auto(v){aut=v;va()},elige(i){sel=i;va()},roza(i,v){P[i].h=v;va()},entra(){ini=performance.now();va()},ve(v){vis=v;va()},va};
 api.ok=Promise.all([tx(0,'img/piedras.webp?v=1',0,1),tx(1,'img/relieve.webp?v=1',0,1),tx(2,'img/sombra.webp?v=1',0,0),tx(3,'img/laja.webp?v=1',1,0)]).then(()=>{['uC','uN','uS','uL'].forEach((n,i)=>gl.uniform1i(U[n],i));listo=true});
 return api}
