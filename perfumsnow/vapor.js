/* Ambiente de cada perfume: telas de color y humo que se mueven despacio. Al cambiar, sale una rociada del frasco y trae el color nuevo. Sin librerías. */
window.Vapor=function(cv,quieto){const g=cv.getContext('webgl',{antialias:false,alpha:false,powerPreference:'low-power'});if(!g)return null;
const F=`precision highp float;uniform vec2 R,O;uniform float T,P,L;uniform vec3 A[4],B[4];
float h(vec2 p){p=fract(p*vec2(123.34,345.45));p+=dot(p,p+34.345);return fract(p.x*p.y);}
float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+1.),f.x),f.y);}
float fb(vec2 p){float a=.55,s=.02;for(int i=0;i<3;i++){s+=a*n(p);p=mat2(1.6,1.2,-1.2,1.6)*p;a*=.5;}return s;}
float pol(vec2 p,float s){p*=s;p.y-=T*.05*s*.3;vec2 i=floor(p),f=fract(p)-.5;float a=h(i+s);vec2 o=(vec2(h(i+3.1),h(i+7.7))-.5)*.6;float r=.03+.1*h(i+1.9);return step(.72,a)*smoothstep(r,r*.45,length(f-o))*(.35+.65*sin(T*.6+a*40.)*sin(T*.6+a*40.));}
void main(){vec2 u=gl_FragCoord.xy/R,p=(gl_FragCoord.xy-O*R)/R.y;float t=T*.055;
vec2 q=vec2(fb(p*1.15+vec2(t,1.7)),fb(p*1.15+vec2(4.3,-t)));vec2 r=vec2(fb(p*1.1+q*2.3+vec2(1.2,t*1.3)),fb(p*1.1+q*2.3+vec2(8.1,2.8-t)));
float f=fb(p*1.2+r*2.1),e=pow(.5+.5*sin(f*9.+r.x*7.+q.y*3.),3.)*smoothstep(.25,.85,r.y);
float d=length(p*vec2(.95,1.)),hz=-L*1.0; 
vec3 c[2];
for(int k=0;k<2;k++){vec3 a0=k==0?A[0]:B[0],a1=k==0?A[1]:B[1],a2=k==0?A[2]:B[2],a3=k==0?A[3]:B[3];
vec3 x=mix(a0,a1,smoothstep(.2,.75,f+q.x*.25));x=mix(x,a2,smoothstep(.45,.95,r.x+f*.35)*.8);x+=mix(a2,a3,.35)*e*.34;
x+=a2*exp(-d*d*4.2)*.5+a3*exp(-d*d*9.)*.24;
float s=smoothstep(hz+.012,hz-.012,p.y);x=mix(x,(a0*.35+a2*exp(-pow(p.x*1.7,2.))*.5*exp((p.y-hz)*5.)+a3*.05*n(vec2(p.x*40.,p.y*190.))),s*.9);
x*=1.-.9*smoothstep(.16,.86,length((u-vec2(.52,.55))*vec2(1.,.9)));if(k==0)c[0]=x;else c[1]=x;}
float po=pol(p,5.)*.35+pol(p+3.3,11.)*.5;po*=smoothstep(hz,hz+.25,p.y);float w=length(p-vec2(0.,L))+(fb(p*3.+t*9.)-.5)*.55,z=P*2.5-.28,m=smoothstep(z+.05,z-.16,w);
float ni=exp(-pow((w-z)*4.6,2.))*sin(P*3.14159)*(.45+.9*fb(p*5.-vec2(0,T*.9)));
vec3 x=mix(c[0]+A[3]*po*.3,c[1]+B[3]*po*.3,P<=0.?0.:m)+mix(vec3(.9),B[3],.55)*ni*.75;x+=(h(gl_FragCoord.xy+T)-.5)*.018;gl_FragColor=vec4(x,1);}`;
const sh=(t,s)=>{const o=g.createShader(t);g.shaderSource(o,s);g.compileShader(o);if(!g.getShaderParameter(o,g.COMPILE_STATUS))throw Error(g.getShaderInfoLog(o));return o},pr=g.createProgram();g.attachShader(pr,sh(g.VERTEX_SHADER,'attribute vec2 a;void main(){gl_Position=vec4(a,0,1);}'));g.attachShader(pr,sh(g.FRAGMENT_SHADER,F));g.linkProgram(pr);g.useProgram(pr);
g.bindBuffer(g.ARRAY_BUFFER,g.createBuffer());g.bufferData(g.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),g.STATIC_DRAW);g.enableVertexAttribArray(0);g.bindAttribLocation(pr,0,'a');g.vertexAttribPointer(g.getAttribLocation(pr,'a'),2,g.FLOAT,false,0,0);
const U=k=>g.getUniformLocation(pr,k),u={R:U('R'),O:U('O'),T:U('T'),P:U('P'),L:U('L'),A:U('A'),B:U('B')};let a,b,p0=0,on=true,rf=0,ul=0,t=8,esc=1,len=[];const S={ox:.5,oy:.5,top:.3};
const hex=l=>new Float32Array(l.flatMap(h=>[1,3,5].map(i=>Math.pow(parseInt(h.slice(i,i+2),16)/255,1.15))));
function tam(){const W=cv.clientWidth,H=cv.clientHeight,k=Math.min(1,440/Math.max(W,H))*esc;cv.width=Math.max(2,W*k);cv.height=Math.max(2,H*k);g.viewport(0,0,cv.width,cv.height)}
function pinta(){if(!a)return;g.uniform2f(u.R,cv.width,cv.height);g.uniform2f(u.O,S.ox,S.oy);g.uniform1f(u.T,t);g.uniform1f(u.P,p0);g.uniform1f(u.L,S.top);g.uniform3fv(u.A,a);g.uniform3fv(u.B,b);g.drawArrays(g.TRIANGLES,0,3)}
function cuadro(now){rf=0;const d=now-ul;if(d>30){if(ul&&d<1000){t+=d/1000;if(p0>0){p0+=d/1500;if(p0>=1){a=b;p0=0}}len.push(d);if(len.length>12){const m=len.sort((x,y)=>x-y)[6];if(m>70&&esc>.45){esc*=.7;tam()}len=[]}}ul=now;pinta()}if(on&&!quieto)rf=requestAnimationFrame(cuadro)}
const sigue=()=>{if(!rf&&on&&!quieto){ul=0;rf=requestAnimationFrame(cuadro)}};
return{S,tam(){tam();pinta()},va(l,ya){const c=hex(l);if(!a||ya||quieto){a=b=c;p0=0;pinta()}else{if(p0>.35)a=b;b=c;p0=.001}sigue()},activo(v){on=v;v?sigue():(cancelAnimationFrame(rf),rf=0)}}};
