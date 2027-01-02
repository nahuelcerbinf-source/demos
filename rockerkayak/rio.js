/* El río: simulación de ondas + agua vista desde arriba + kayak a escala. WebGL2, sin librerías. */
function Rio(cv,quieto){
const gl=cv.getContext('webgl2',{alpha:false,antialias:false,powerPreference:'high-performance'});
if(!gl||!gl.getExtension('EXT_color_buffer_float')&&!gl.getExtension('EXT_color_buffer_half_float'))return null;
const VS=`#version 300 es
in vec2 a;out vec2 v;void main(){v=a*.5+.5;gl_Position=vec4(a,0,1);}`,H=`#version 300 es
precision highp float;in vec2 v;out vec4 o;`;
const SIM=H+`uniform sampler2D t;uniform vec2 px,fl;uniform vec4 b[10];uniform vec2 sz;
void main(){vec2 u=v-fl*px;vec2 c=texture(t,u).xy;
float m=(texture(t,u+vec2(px.x,0)).x+texture(t,u-vec2(px.x,0)).x+texture(t,u+vec2(0,px.y)).x+texture(t,u-vec2(0,px.y)).x)*.25;
float w=(c.y+(m-c.x)*.15)*.994;float h=(c.x+w)*.992;
for(int i=0;i<10;i++){vec2 d=(v*sz-b[i].xy)/b[i].z;h+=b[i].w*exp(-dot(d,d));}
vec2 e=smoothstep(vec2(0),vec2(.03),v)*smoothstep(vec2(0),vec2(.03),1.-v);o=vec4(vec2(h,w)*mix(.9,1.,e.x*e.y),0,1);}`;
const AGUA=H+`uniform sampler2D s,n,tx,k;uniform vec2 W,of,spx;uniform float T,ta,ka,esc;uniform vec2 kp,kr,kz;
void main(){vec2 p=vec2(v.x,1.-v.y)*W;vec2 q=(p-of)/esc;
float h=texture(s,v).x;vec2 g=vec2(texture(s,v+vec2(spx.x,0)).x-texture(s,v-vec2(spx.x,0)).x,-(texture(s,v+vec2(0,spx.y)).x-texture(s,v-vec2(0,spx.y)).x));
vec3 a=texture(n,q/760.+vec2(T*.011,T*.007)).xyz,b=texture(n,q.yx/430.-vec2(T*.013,-T*.009)).xyz,c=texture(n,q/210.+vec2(-T*.02,T*.016)).xyz;
vec2 w=(a.xy-.5)*1.5+(b.yx-.5)*1.1+(c.xy-.5)*.62+clamp(g*16.,-1.1,1.1);
float al=a.z*.6+b.z*.4;
vec3 hondo=vec3(.012,.155,.19),claro=vec3(.035,.43,.45);
vec3 col=mix(hondo,claro,smoothstep(.25,.82,al+w.y*.16+h*1.3));
float ca=pow(1.-abs(a.x-b.y)*2.2,7.)*.5;col+=vec3(.10,.27,.22)*ca*al;
vec2 tu=vec2(v.x,1.-v.y)+w*.011;float t=texture(tx,tu).r*ta;col=mix(col,vec3(.72,.96,.93),t*(.2+.1*al));
vec3 N=normalize(vec3(-w*1.05,1.));float d=max(dot(N,normalize(vec3(-.42,-.5,.76))),0.);
col+=vec3(.5,.78,.8)*pow(1.-N.z,2.)*.55+vec3(1.,.97,.86)*(pow(d,90.)*.85+pow(d,14.)*.07);
float fo=smoothstep(.035,.2,max(h,0.)*(.1+c.z*1.1+a.z*.5));col=mix(col,vec3(.86,.97,.96),fo*.72);
if(ka>0.){vec2 r=p-kp-vec2(0,10);vec2 l=vec2(r.x*kr.x+r.y*kr.y,-r.x*kr.y+r.y*kr.x);vec2 u=vec2(.5-l.y/kz.y,.5-l.x/kz.x);
vec2 u2=u+vec2(w.x,w.y)*.012;if(all(lessThan(abs(u2-.5),vec2(.62)))){vec2 uc=(u2-.5)*.95+.5;float sh=textureLod(k,uc,4.).a;col*=1.-.55*sh*ka*step(abs(u2.x-.5),.6);}
r=p-kp;l=vec2(r.x*kr.x+r.y*kr.y,-r.x*kr.y+r.y*kr.x);u=vec2(.5-l.y/(kz.y*1.07),.5-l.x/(kz.x*1.012));
if(all(lessThan(abs(u-.5),vec2(.6)))){float e=textureLod(k,u,3.).a;col=mix(col,vec3(.9,.99,.98),smoothstep(.1,.5,e)*smoothstep(.62,.95,texture(n,q/95.+vec2(-T*.05,T*.02)).z*.75+c.z*.3+abs(h)*.9)*.7*ka);}}
o=vec4(col,1);}`;
const KV=`#version 300 es
in vec2 a;out vec2 v;uniform vec2 W,kp,kr,kz;void main(){vec2 l=a*.5*kz;vec2 p=kp+vec2(l.x*kr.x-l.y*kr.y,l.x*kr.y+l.y*kr.x);v=vec2(.5-a.y*.5,.5-a.x*.5);gl_Position=vec4(p.x/W.x*2.-1.,1.-p.y/W.y*2.,0,1);}`;
const KF=H+`uniform sampler2D A,Bx;uniform float sw,ro,ka;
void main(){vec4 x=texture(A,v),y=texture(Bx,v);float e=1.-v.y+sin(v.x*9.)*.02;float m=1.-smoothstep(sw-.03,sw+.03,1.-e);vec4 c=mix(x,y,m);
float br=smoothstep(.05,.0,abs(1.-e-sw))*step(.001,sw)*step(sw,1.02);c.rgb+=br*.35*c.a;
c.rgb*=1.04+ro*(v.x-.5)*1.6;float bo=smoothstep(.5,.34,abs(v.x-.5));c.rgb*=mix(.82,1.,bo);o=c*ka;}`;
const sh=(t,s)=>{const x=gl.createShader(t);gl.shaderSource(x,s);gl.compileShader(x);return x},P=(v,f)=>{const p=gl.createProgram();gl.attachShader(p,sh(35633,v));gl.attachShader(p,sh(35632,f));gl.bindAttribLocation(p,0,'a');gl.linkProgram(p);if(!gl.getProgramParameter(p,35714))console.error(gl.getProgramInfoLog(p),gl.getShaderInfoLog(gl.getAttachedShaders(p)[1]));const u={};for(let i=0,n=gl.getProgramParameter(p,35718);i<n;i++){const a=gl.getActiveUniform(p,i).name;u[a.replace('[0]','')]=gl.getUniformLocation(p,a)}return{p,u}};
const pS=P(VS,SIM),pA=P(VS,AGUA),pK=P(KV,KF);
gl.bindBuffer(34962,gl.createBuffer());gl.bufferData(34962,new Float32Array([-1,-1,1,-1,-1,1,1,1]),35044);gl.enableVertexAttribArray(0);gl.vertexAttribPointer(0,2,5126,false,0,0);
const tex=(mip,rep)=>{const t=gl.createTexture();gl.bindTexture(3553,t);gl.texParameteri(3553,10241,mip?9987:9729);gl.texParameteri(3553,10240,9729);gl.texParameteri(3553,10242,rep?10497:33071);gl.texParameteri(3553,10243,rep?10497:33071);return t};
gl.pixelStorei(37441,true);
const sube=(t,im)=>{gl.bindTexture(3553,t);gl.texImage2D(3553,0,6408,6408,5121,im);gl.generateMipmap(3553)};
const tN=tex(1,1);gl.texImage2D(3553,0,6408,1,1,0,6408,5121,new Uint8Array([128,128,128,128]));gl.generateMipmap(3553);
const tT=tex(0),c2=document.createElement('canvas');c2.width=1024;c2.height=512;const cx=c2.getContext('2d');
const nada=()=>{const t=tex(1);gl.texImage2D(3553,0,6408,1,1,0,6408,5121,new Uint8Array(4));gl.generateMipmap(3553);return t};
let tK=nada(),tB=nada();
let w=1,h=1,d=1,sw=1,shh=1,F=[],cur=0;
const R={k:{x:0,y:0,a:0,L:800,A:200,op:0},flow:[-60,0],ang:0,texto:0,sweep:0,blobs:[],info:{},d:()=>d,
medida(W,Hh,dp){w=W;h=Hh;d=dp;cv.width=Math.round(w*d);cv.height=Math.round(h*d);sw=Math.round(w/5);shh=Math.round(h/5);F.forEach(f=>{gl.deleteTexture(f.t);gl.deleteFramebuffer(f.f)});F=[0,1].map(()=>{const t=tex(0);gl.texImage2D(3553,0,33327,sw,shh,0,33319,5131,null);const f=gl.createFramebuffer();gl.bindFramebuffer(36160,f);gl.framebufferTexture2D(36160,36064,3553,t,0);gl.clearColor(0,0,0,1);gl.clear(16384);return{t,f}});gl.bindFramebuffer(36160,null)},
agua(im){sube(tN,im)},
kayak(im){sube(tK,im);R.sweep=0},
color(im){sube(tB,im);R.sweep=.0001;R.barre=1},
nombre(t,ang,mw,y){cx.setTransform(1,0,0,1,0,0);cx.fillStyle='#000';cx.fillRect(0,0,1024,512);cx.save();cx.scale(1024/w,512/h);cx.translate(w/2,y);cx.rotate(ang);cx.fillStyle='#fff';cx.textAlign='center';cx.textBaseline='middle';let f=300;cx.font='italic 900 '+f+'px Ka';f=Math.min(f*mw/cx.measureText(t).width,h*.62);cx.font='italic 900 '+f+'px Ka';cx.fillText(t,0,0);cx.restore();gl.bindTexture(3553,tT);gl.texImage2D(3553,0,6408,6408,5121,c2)},
gota(x,y,r,f){R.blobs.push([x,y,r,f])}};
const of=[0,0];let T=3;const dt0=1/60;
const unir=(n,t,u)=>{gl.activeTexture(33984+n);gl.bindTexture(3553,t);gl.uniform1i(u,n)};
function sim(){const k=R.k,c=Math.cos(k.a),s=Math.sin(k.a),z=[];if(k.op>.5){const j=Math.sin(T*9)*.5+.5,pt=(u,v,r,f)=>z.push([k.x+u*c-v*s,k.y+u*s+v*c,r,f]);const e=R.fuerza??1;pt(k.L*.485,0,10,.05*e*(.35+j));pt(k.L*.40,k.A*.27,8,.034*e*(1.25-j));pt(k.L*.40,-k.A*.27,8,.034*e*(.25+j));pt(k.L*.04,k.A*.53,9,.016*e*Math.sin(T*7));pt(k.L*.04,-k.A*.53,9,.016*e*Math.sin(T*7+2));pt(-k.L*.5,k.A*.2,12,.03*e*Math.sin(T*5));pt(-k.L*.5,-k.A*.2,12,-.03*e*Math.sin(T*5+.6))}
for(const b of R.blobs.splice(0,10-z.length))z.push(b);const a=new Float32Array(40);for(let i=0;i<10;i++){const b=z[i];if(b){a[i*4]=b[0];a[i*4+1]=h-b[1];a[i*4+2]=b[2];a[i*4+3]=b[3]}else{a[i*4+2]=1;a[i*4]=-999}}
gl.useProgram(pS.p);gl.disable(3042);gl.bindFramebuffer(36160,F[1-cur].f);gl.viewport(0,0,sw,shh);unir(0,F[cur].t,pS.u.t);gl.uniform2f(pS.u.px,1/sw,1/shh);gl.uniform2f(pS.u.fl,R.flow[0]*dt0/5,-R.flow[1]*dt0/5);gl.uniform2f(pS.u.sz,w,h);gl.uniform4fv(pS.u.b,a);gl.drawArrays(5,0,4);cur=1-cur}
R.pinta=dt=>{dt=Math.min(dt,.05);T+=dt;of[0]+=R.flow[0]*dt;of[1]+=R.flow[1]*dt;if(R.barre){R.sweep+=dt*1.7;if(R.sweep>1.06){const t=tK;tK=tB;tB=t;R.sweep=0;R.barre=0}}
const n=Math.min(2,Math.max(1,Math.round(dt/dt0)));for(let i=0;i<n;i++)sim();
gl.bindFramebuffer(36160,null);gl.viewport(0,0,cv.width,cv.height);const k=R.k,c=Math.cos(k.a),s=Math.sin(k.a);
gl.useProgram(pA.p);const u=pA.u;unir(0,F[cur].t,u.s);unir(1,tN,u.n);unir(2,tT,u.tx);unir(3,tK,u.k);gl.uniform2f(u.W,w,h);gl.uniform2f(u.of,of[0],of[1]);gl.uniform2f(u.spx,1/sw,1/shh);gl.uniform1f(u.T,T);gl.uniform1f(u.ta,R.texto);gl.uniform1f(u.ka,k.op);gl.uniform1f(u.esc,w<700?.8:1.1);gl.uniform2f(u.kp,k.x,k.y);gl.uniform2f(u.kr,c,s);gl.uniform2f(u.kz,k.L,k.A);gl.drawArrays(5,0,4);
if(k.op>0&&k.x-k.L<w&&k.x+k.L>0){gl.useProgram(pK.p);gl.enable(3042);gl.blendFunc(1,771);const q=pK.u;unir(0,tK,q.A);unir(1,tB,q.Bx);gl.uniform2f(q.W,w,h);gl.uniform2f(q.kp,k.x,k.y);gl.uniform2f(q.kr,c,s);gl.uniform2f(q.kz,k.L,k.A);gl.uniform1f(q.sw,R.sweep);gl.uniform1f(q.ro,Math.sin(T*1.3)*.16);gl.uniform1f(q.ka,k.op);gl.drawArrays(5,0,4);gl.disable(3042)}};
R.mira=()=>{const a=new Float32Array(sw*shh*4);gl.bindFramebuffer(36160,F[cur].f);const st=gl.checkFramebufferStatus(36160);gl.readPixels(0,0,sw,shh,6408,5126,a);gl.bindFramebuffer(36160,null);let m=0,i2=0;for(let i=0;i<a.length;i+=4)if(Math.abs(a[i])>m){m=Math.abs(a[i]);i2=i/4}return{st,m,x:i2%sw*5,y:h-Math.floor(i2/sw)*5,sw,shh,err:gl.getError(),k:R.k}};
return R}
