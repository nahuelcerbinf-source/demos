// La foto real de la lámpara, con tu diseño en la cara de madera y la luz regulable.
function Luz(cv){
const gl=cv.getContext('webgl',{alpha:false,antialias:false,preserveDrawingBuffer:false});if(!gl)return null;
const VS='attribute vec2 p;varying vec2 q;void main(){q=vec2(p.x*.5+.5,.5-p.y*.5);gl_Position=vec4(p,0.,1.);}';
const FS=`precision highp float;varying vec2 q;uniform sampler2D E,D;uniform vec2 R,T;uniform vec4 V;uniform mat3 H;uniform vec2 F,B;uniform vec2 L;uniform float i,br;
vec3 lin(vec3 c){return c*c*(c*.305+.682)+c*.0125;}
vec3 srgb(vec3 c){c=clamp(c,0.,1.);return max(1.055*pow(c,vec3(.4167))-.055,0.);}
void main(){vec2 p=V.xy+q*V.zw;
vec2 m=p;if(p.x<0.&&B.x>8.)m.x=B.x-abs(mod(-p.x,2.*B.x)-B.x);if(p.x>T.x&&B.y>8.)m.x=T.x-B.y+abs(mod(p.x-T.x,2.*B.y)-B.y);if(p.y>T.y)m.y=2.*T.y-p.y;m=clamp(m,vec2(1.),T-1.)/T;
vec3 c=lin(texture2D(E,m).rgb);
float d=length((p-L)*vec2(1.,.82))/T.x;
vec3 w=H*vec3(p,1.);vec2 u=w.xy/w.z;vec2 a=(.5-abs(u-.5))*F;float r=.012*F.y;vec2 k=max(r*2.-a,0.);float in_=w.z>0.?clamp((r*2.-length(k))/(V.w/R.y*.9)+.5,0.,1.)*step(0.,min(a.x,a.y)+1.):0.;
if(in_>0.){vec3 f=lin(texture2D(D,clamp(u,.002,.998)).rgb);
float s=mix(1.12,.62,smoothstep(0.,1.,u.y))*mix(1.,.86,abs(u.x-.5)*1.4);
f*=vec3(1.05,.83,.60)*s*.92;
float e=min(a.x,a.y)/F.y;f+=vec3(1.,.72,.42)*(.10*exp(-abs(a.y/F.y*step(u.y,.5)+step(.5,u.y)-.022)*130.)+.02*smoothstep(.5,.0,abs(u.x-.5+(u.y-.3)*.25)*2.2)*(1.-u.y));
f*=mix(.72,1.,smoothstep(0.,.02,e));c=mix(c,f,in_);}
float lu=dot(c,vec3(.3,.6,.1));
float nu=smoothstep(.55,.95,max(c.r,c.g))*smoothstep(.34,.20,length((p-L)/T.x));
float g=i*i*(3.-2.*i)*.35+i*.65;g=pow(g,1.5);
vec3 b=vec3(g,pow(g,1.16),pow(g,1.5));vec3 bn=vec3(pow(g,.38),pow(g,.72),pow(g,1.15))*step(.004,i);
vec3 o=c*mix(b,bn,nu)*1.12;
float caida=mix(1.,0.,smoothstep(.42,1.55,d));o*=caida*caida;
o+=vec3(1.,.50,.16)*g*.055*exp(-d*d*5.);
vec3 noche=(vec3(lu)*.7+c*.3)*vec3(.040,.045,.066)*(1.-nu*.75);noche*=mix(1.,.28,smoothstep(.5,1.5,d));
o+=noche;o+=vec3(.0058,.0036,.0028);
float n=fract(sin(dot(gl_FragCoord.xy,vec2(12.98,78.23)))*43758.5)-.5;
gl_FragColor=vec4(srgb(o*br)+n/255.,1.);}`;
const sh=(t,s)=>{const x=gl.createShader(t);gl.shaderSource(x,s);gl.compileShader(x);return x},P=gl.createProgram();gl.attachShader(P,sh(gl.VERTEX_SHADER,VS));const fs=sh(gl.FRAGMENT_SHADER,FS);gl.attachShader(P,fs);gl.bindAttribLocation(P,0,'p');gl.linkProgram(P);if(!gl.getProgramParameter(P,gl.LINK_STATUS)){console.error(gl.getShaderInfoLog(fs));return null}gl.useProgram(P);
const u={};for(const n of['E','D','R','T','V','H','F','L','B','i','br'])u[n]=gl.getUniformLocation(P,n);
gl.bindBuffer(gl.ARRAY_BUFFER,gl.createBuffer());gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),gl.STATIC_DRAW);gl.enableVertexAttribArray(0);gl.vertexAttribPointer(0,2,gl.FLOAT,false,0,0);
const tx=()=>{const t=gl.createTexture();gl.bindTexture(gl.TEXTURE_2D,t);for(const k of[gl.TEXTURE_WRAP_S,gl.TEXTURE_WRAP_T])gl.texParameteri(gl.TEXTURE_2D,k,gl.CLAMP_TO_EDGE);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.LINEAR);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MAG_FILTER,gl.LINEAR);return t};
const sube=(t,s)=>{gl.bindTexture(gl.TEXTURE_2D,t);gl.texImage2D(gl.TEXTURE_2D,0,gl.RGB,gl.RGB,gl.UNSIGNED_BYTE,s)};
// de un cuadrilátero de la foto al cuadrado 0..1
const homo=q=>{const[x0,y0,x1,y1,x2,y2,x3,y3]=q,dx1=x1-x2,dx2=x3-x2,dx3=x0-x1+x2-x3,dy1=y1-y2,dy2=y3-y2,dy3=y0-y1+y2-y3,de=dx1*dy2-dx2*dy1,g=(dx3*dy2-dx2*dy3)/de,h=(dx1*dy3-dx3*dy1)/de,a=x1-x0+g*x1,b=x3-x0+h*x3,c=x0,d=y1-y0+g*y1,e=y3-y0+h*y3,f=y0;
const A=e-f*h,B=c*h-b,C=b*f-c*e,D=f*g-d,E=a-c*g,F=c*d-a*f,G=d*h-e*g,H=b*g-a*h,I=a*e-b*d,s=(x0+x2)/2*G+(y0+y2)/2*H+I<0?-1:1;return[A,D,G,B,E,H,C,F,I].map(v=>v*s)};
const te={},dis=tx();let es=null;
return{gl,async escena(e){if(!te[e.f]){const i=new Image;i.src='img/'+e.f+'.webp?v=1';await i.decode();const t=tx();sube(t,i);te[e.f]={t,w:i.naturalWidth,h:i.naturalHeight}}return te[e.f]},
pone(e){es={...e,...te[e.f],H:homo(e.q)}},get es(){return es},
diseno(c){sube(dis,c)},
pinta(V,i,br){gl.viewport(0,0,cv.width,cv.height);gl.activeTexture(gl.TEXTURE0);gl.bindTexture(gl.TEXTURE_2D,es.t);gl.uniform1i(u.E,0);gl.activeTexture(gl.TEXTURE1);gl.bindTexture(gl.TEXTURE_2D,dis);gl.uniform1i(u.D,1);gl.activeTexture(gl.TEXTURE0);
gl.uniform2f(u.R,cv.width,cv.height);gl.uniform2f(u.T,es.w,es.h);gl.uniform4f(u.V,...V);gl.uniformMatrix3fv(u.H,false,es.H);gl.uniform2f(u.F,es.a*100,100);gl.uniform2f(u.L,...es.l);gl.uniform2f(u.B,...es.o);gl.uniform1f(u.i,i);gl.uniform1f(u.br,br||1);gl.drawArrays(gl.TRIANGLES,0,3)}}}
