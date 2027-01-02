'use strict';
// Fuego vivo sobre la foto: las llamas suben, los leños quedan quietos.
window.Fuego=function(cv){
const gl=cv.getContext('webgl',{alpha:true,premultipliedAlpha:true,antialias:false,powerPreference:'low-power'});if(!gl)return null;
const V='attribute vec2 a;varying vec2 u;void main(){u=vec2(a.x*.5+.5,.5-a.y*.5);gl_Position=vec4(a,0.,1.);}';
const F=`precision mediump float;varying vec2 u;uniform sampler2D s;uniform float t,k,r;
float h(vec2 p){p=fract(p*vec2(.1031,.1130));p+=dot(p,p.yx+33.33);return fract((p.x+p.y)*p.x*7.13);}
float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y);}
vec3 C(vec2 p){return texture2D(s,vec2(clamp(p.x,.004,.992)*.5,clamp(p.y,.01,.99))).rgb;}
void main(){vec4 q=texture2D(s,vec2(.504+u.x*.492,u.y));float m=q.r,g=smoothstep(.3,.8,q.g);
float T=mod(t,200.);
float w=n(vec2(u.x*4.*r,u.y*3.+T*1.5))-.5,w2=n(vec2(u.x*10.*r+7.,u.y*7.+T*3.1))-.5;
float d=(w*.085+w2*.035)*(1.25-u.y)/r;
float f0=T*.62+n(u*vec2(3.*r,2.)+3.)*.9,p=fract(f0),p2=fract(f0+.5);
float A=.2;
vec3 a=C(u+m*vec2(d,(p-.5)*A)),b=C(u+m*vec2(d*.8+.01*w2,(p2-.5)*A));
vec3 f=mix(a,b,abs(1.-2.*p));
float fl=1.+(n(vec2(T*7.,2.))-.5)*.22+(n(vec2(T*2.3,9.))-.5)*.16;
float v=max(0.,f.r*.5+f.g*.5-.3);
f*=mix(.16,1.,min(k,1.))*mix(1.,fl,.8);
f+=vec3(1.,.55,.16)*v*max(0.,k-1.)*.9;
f*=mix(vec3(1.,.55,.4),vec3(1.),smoothstep(.1,.7,k));
float e=n(u*vec2(26.*r,22.)+vec2(0.,T*.3));f+=vec3(.5,.11,.02)*smoothstep(.62,1.,u.y)*(1.-m)*pow(e,3.)*.8*fl*min(k+.3,1.)*step(.12,f.r);
gl_FragColor=vec4(f*g,g);}`;
const S=(t,x)=>{const o=gl.createShader(t);gl.shaderSource(o,x);gl.compileShader(o);return o},P=gl.createProgram();
gl.attachShader(P,S(35633,V));gl.attachShader(P,S(35632,F));gl.linkProgram(P);if(!gl.getProgramParameter(P,35714))return null;gl.useProgram(P);
gl.bindBuffer(34962,gl.createBuffer());gl.bufferData(34962,new Float32Array([-1,-1,3,-1,-1,3]),35044);gl.enableVertexAttribArray(0);gl.bindAttribLocation(P,0,'a');const la=gl.getAttribLocation(P,'a');gl.enableVertexAttribArray(la);gl.vertexAttribPointer(la,2,5126,false,0,0);
const U={};for(const x of['t','k','r'])U[x]=gl.getUniformLocation(P,x);
const tx=gl.createTexture();gl.bindTexture(3553,tx);for(const[a,b]of[[10242,33071],[10243,33071],[10241,9729],[10240,9729]])gl.texParameteri(3553,a,b);
let hay=false,asp=1;const C={};
return{carga:k=>C[k]||(C[k]=new Promise((s,n)=>{const i=new Image;i.onload=()=>s(i);i.onerror=n;i.src='v/'+k+'.webp'})),
pone(i){gl.pixelStorei(37441,true);gl.texImage2D(3553,0,6407,6407,5121,i);hay=true;asp=i.width/2/i.height},
mide(w,h){const d=Math.min(devicePixelRatio||1,1.5);cv.width=Math.max(2,Math.round(w*d));cv.height=Math.max(2,Math.round(h*d));gl.viewport(0,0,cv.width,cv.height)},
dibuja(t,k){if(!hay)return;gl.uniform1f(U.t,t);gl.uniform1f(U.k,k);gl.uniform1f(U.r,asp);gl.drawArrays(4,0,3)}}};
