/* Dibuja el cartel con tubos y calcula la luz que tira sobre la pared y la mesa */
window.Neon=function(cv){const gl=cv.getContext('webgl2',{antialias:false,alpha:false,preserveDrawingBuffer:true,powerPreference:'high-performance'});if(!gl)throw Error('sin webgl');
const VS=`#version 300 es
in vec2 p;out vec2 u;void main(){u=p*.5+.5;gl_Position=vec4(p,0,1);}`,H=`#version 300 es
precision highp float;in vec2 u;out vec4 o;`;
const prog=f=>{const P=gl.createProgram();for(const[t,s]of[[gl.VERTEX_SHADER,VS],[gl.FRAGMENT_SHADER,H+f]]){const h=gl.createShader(t);gl.shaderSource(h,s);gl.compileShader(h);if(!gl.getShaderParameter(h,gl.COMPILE_STATUS))throw Error(gl.getShaderInfoLog(h));gl.attachShader(P,h)}gl.bindAttribLocation(P,0,'p');gl.linkProgram(P);const U={};for(let i=0;i<gl.getProgramParameter(P,gl.ACTIVE_UNIFORMS);i++){const n=gl.getActiveUniform(P,i).name;U[n]=gl.getUniformLocation(P,n)}return{P,U}};
const baja=prog(`uniform sampler2D t;uniform vec2 d;void main(){vec4 s=vec4(0);for(int i=-1;i<=1;i+=2)for(int j=-1;j<=1;j+=2)s+=texture(t,u+vec2(i,j)*d);o=s*.25;}`),
bor=prog(`uniform sampler2D t;uniform vec2 d;void main(){vec4 s=texture(t,u)*.227;float w[4]=float[](.1946,.1216,.054,.0162);for(int i=1;i<5;i++)s+=(texture(t,u+d*float(i)*1.4)+texture(t,u-d*float(i)*1.4))*w[i-1];o=s;}`),
fin=prog(`uniform sampler2D tubo,cuerpo,b0,b1,b2,b3,pared,mesa;uniform vec2 R;uniform vec4 cov;uniform float I,amb,mesaY,prop,lisa;
vec3 L(vec3 c){return pow(max(c,vec3(0)),vec3(1.9));}vec3 dec(vec4 t){return L(t.rgb/max(t.a,.0001))*t.a;}
vec3 wide(vec2 p){return dec(texture(b3,p));}
void main(){vec2 q=vec2(u.x,1.-u.y);vec3 c;vec4 T=texture(tubo,u);vec3 l2=dec(texture(b2,u))*I,l3=wide(u)*I,l1=dec(texture(b1,u))*I,l0=dec(texture(b0,u))*I;
 float enM=step(mesaY,q.y)*(1.-prop);
 vec3 A=texture(pared,q*cov.xy+cov.zw).rgb;
 if(lisa>.5){float g=.16+.02*fract(sin(dot(floor(q*R/2.),vec2(12.9,78.2)))*43758.5);A=vec3(g);}
 A=pow(A,vec3(2.2));float lu=dot(A,vec3(.3,.6,.1));
 vec3 al=mix(vec3(lu),A,prop>.5?.85:.72);
 vec3 luz=l2*1.5+l3*6.5;
 vec3 tinte=prop>.5?vec3(1):vec3(.75,.85,1.05);
 c=A*amb*tinte+al*luz*(prop>.5?1.6:1.75)+l1*.05+l2*.03;
 if(enM>.5){float y=(q.y-mesaY)/(1.-mesaY);vec2 m=vec2((q.x-.5)*(1.-.22*y)*min(1.,R.x/1100.)+.5,y);vec3 W=pow(texture(mesa,m).rgb,vec3(2.2));float wl=dot(W,vec3(.3,.6,.1));
  float ry=1.-mesaY+(q.y-mesaY)*1.15;vec3 rf=dec(texture(b2,vec2(u.x,ry)))*I,rw=wide(vec2(u.x,min(.9,1.-mesaY+.1+y*.12)))*I;
  c=W*amb*1.1+mix(vec3(wl),W,.35)*(rw*9.*(1.-.45*y)+rf*2.)+rf*.10*(1.-y*.6);
  c*=smoothstep(0.,.07,y)*.6+.4;}
 else if(prop<.5)c*=mix(.5,1.,smoothstep(0.,.05,mesaY-q.y));
 vec4 C=texture(cuerpo,u);c=mix(c,C.rgb/max(C.a,.001)*(amb*.9+.02)+C.rgb*(l1+l2)*1.3,C.a);
 /* tubo: borde saturado, centro casi blanco */
 float m=T.a;vec3 k=L(T.rgb/max(m,.001));float cen=smoothstep(.72,1.02,texture(b0,u).a);
 vec3 ap=k*.16*(.3+amb)+vec3(.10)*(.25+amb*1.6);vec3 pr=mix(k*1.15,mix(k,vec3(1),.5)*1.9,cen);
 c=mix(c,mix(ap,pr,clamp(I*clamp(dot(l0,vec3(1.5))*3.,0.,1.),0.,1.)),m);
 c+=l0*.35*(1.-m)+l1*.42+l2*.20;
 c=1.-exp(-c*1.45);c=pow(c,vec3(1./2.2));float v=length((u-.5)*vec2(1.1,.9));c*=1.-prop*.0-(1.-prop)*.42*smoothstep(.35,.85,v);
 o=vec4(c,1);}`);
const vb=gl.createBuffer();gl.bindBuffer(gl.ARRAY_BUFFER,vb);gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),gl.STATIC_DRAW);gl.enableVertexAttribArray(0);gl.vertexAttribPointer(0,2,gl.FLOAT,false,0,0);
const tex=()=>{const t=gl.createTexture();gl.bindTexture(gl.TEXTURE_2D,t);for(const[a,b]of[[gl.TEXTURE_MIN_FILTER,gl.LINEAR],[gl.TEXTURE_MAG_FILTER,gl.LINEAR],[gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE],[gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE]])gl.texParameteri(gl.TEXTURE_2D,a,b);return t};
const sube=(t,s,f)=>{gl.bindTexture(gl.TEXTURE_2D,t);gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL,f?1:0);gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL,f?1:0);gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,s)};
const hf=!!gl.getExtension('EXT_color_buffer_float')||!!gl.getExtension('EXT_color_buffer_half_float');
const tT=tex(),tC=tex(),tP=tex(),tM=tex(),blanco=new ImageData(1,1);[tT,tC,tP,tM].forEach(t=>sube(t,blanco));
let N=[],W=0,Hh=0;const c2=document.createElement('canvas'),g=c2.getContext('2d'),c3=document.createElement('canvas'),k=c3.getContext('2d');
const fbo=(w,h)=>{const t=tex();gl.texImage2D(gl.TEXTURE_2D,0,hf?gl.RGBA16F:gl.RGBA8,w,h,0,gl.RGBA,hf?gl.HALF_FLOAT:gl.UNSIGNED_BYTE,null);const f=gl.createFramebuffer();gl.bindFramebuffer(gl.FRAMEBUFFER,f);gl.framebufferTexture2D(gl.FRAMEBUFFER,gl.COLOR_ATTACHMENT0,gl.TEXTURE_2D,t,0);return{t,f,w,h}};
const pas=(pr,dst,un)=>{gl.useProgram(pr.P);gl.bindFramebuffer(gl.FRAMEBUFFER,dst?dst.f:null);gl.viewport(0,0,dst?dst.w:W,dst?dst.h:Hh);let i=0;for(const n in un){const v=un[n],l=pr.U[n];if(v instanceof WebGLTexture){gl.activeTexture(gl.TEXTURE0+i);gl.bindTexture(gl.TEXTURE_2D,v);gl.uniform1i(l,i++)}else if(v.length)gl['uniform'+v.length+'f'](l,...v);else gl.uniform1f(l,v)}gl.drawArrays(gl.TRIANGLES,0,3)};
const S={I:1,amb:.03,mesaY:.84,prop:0,lisa:0,asp:16/9};let dirty=1;
const api={g,k,S,tam(w,h){if(w==W&&h==Hh)return;W=cv.width=c2.width=c3.width=w;Hh=cv.height=c2.height=c3.height=h;N.forEach(a=>a.forEach(f=>{gl.deleteTexture(f.t);gl.deleteFramebuffer(f.f)}));N=[2,6,18,52].map((d,i)=>{d*=Math.max(.6,Math.min(w,1500)/1400);const a=Math.max(8,Math.round(w/d)),b=Math.max(8,Math.round(h/d));return[fbo(a,b),fbo(a,b)]});dirty=1},
 get w(){return W},get h(){return Hh},pared(s,w,h){sube(tP,s);S.asp=w/h},mesa(s){sube(tM,s)},
 /* fn dibuja los tubos en g y lo que no da luz en k */
 cartel(fn){g.clearRect(0,0,W,Hh);k.clearRect(0,0,W,Hh);fn(g,k);sube(tT,c2,1);sube(tC,c3,1);dirty=1},
 pinta(){if(!N.length)return;if(dirty){let s=tT,sw=W,sh=Hh;for(const[a,b]of N){pas(baja,a,{t:s,d:[.5/sw*Math.max(1,sw/a.w/2),.5/sh*Math.max(1,sh/a.h/2)]});pas(bor,b,{t:a.t,d:[1/a.w,0]});pas(bor,a,{t:b.t,d:[0,1/a.h]});s=a.t;sw=a.w;sh=a.h}dirty=0}
  const ar=W/Hh*(1/(S.prop?1:S.mesaY*1)),cw=S.asp>ar?ar/S.asp:1,ch=S.asp>ar?1:S.asp/ar,z=S.prop?1:Math.max(.42,Math.min(1,W/1500)),f=S.prop?1:1/S.mesaY;
  pas(fin,null,{tubo:tT,cuerpo:tC,b0:N[0][0].t,b1:N[1][0].t,b2:N[2][0].t,b3:N[3][0].t,pared:tP,mesa:tM,R:[W,Hh],cov:[cw*z,ch*z*f,(1-cw*z)/2,(1-ch*z)/2],I:S.I,amb:S.amb,mesaY:S.mesaY,prop:S.prop,lisa:S.lisa})}};
return api};
