const $=i=>document.getElementById(i),mov=document.documentElement.classList.contains('mov'),cl=v=>Math.max(0,Math.min(1,v)),sm=(a,b,v)=>{v=cl((v-a)/(b-a));return v*v*(3-2*v)};
const sec=$('inicio'),fj=$('fijo'),cv=$('c'),LARGO=15;let P=null,s=7;const az=()=>(s=(s*16807)%2147483647)/2147483647;
// gramíneas: cada una es una cinta que se dobla con el viento; la punta es la pluma
const armar=()=>{const g=cv.getContext('webgl2',{alpha:true,premultipliedAlpha:true,antialias:true});if(!g)return null;
const vs=`#version 300 es
in vec2 q;in vec4 a;in vec3 b;uniform vec4 u;uniform vec3 m;uniform vec2 h;out vec2 p;out vec3 v;
void main(){float ho=step(b.z,.01);float t=q.y,z=a.y-u.x;float d=-z;float al=a.z;
float w=sin(u.y*1.1+a.x*.8+a.y*.55)*.5+sin(u.y*2.3+a.x*1.9+b.x*6.)*.22+.35;
float ab=smoothstep(4.6,1.1,d)*smoothstep(2.2,.1,abs(a.x))*(.25+.75*h.y);
float x=a.x+(a.w*(1.+ho*.9)+w*.3)*t*t*al*.55+sign(a.x)*ab*(1.25*t+.5);
float y=al*(t-(.16+ho*.2)*t*t*t*(1.+w*.7));
float pl=smoothstep(.5,.6,t)*(1.-ho);
float an=mix(mix(.0045+.002*(1.-t),.013*(1.-t*t*.96)+.001,ho),.062*b.z*pow(clamp((t-.48)/.52,0.,1.),.6)+.003,pl);
float D=max(d,.05);vec2 c=vec2(x,y-1.34)/D*h.x;c.x/=u.z;c.y+=u.w;
float e=c.x-m.x;c.x+=e*exp(-e*e*9.)*m.z*t*t*1.5*smoothstep(-1.,.2,c.y-m.y+.9);
c.x+=q.x*an/D*h.x/u.z;
p=vec2(q.x,t);v=vec3(b.x,mix(b.y*.9,2.,ho),smoothstep(.5,1.7,d)*smoothstep(13.,8.,d));
gl_Position=d<.2?vec4(2.,2.,2.,1.):vec4(c,0.,1.);}`;
const fs=`#version 300 es
precision highp float;in vec2 p;in vec3 v;out vec4 o;
float r(vec2 x){return fract(sin(dot(x,vec2(12.9,78.2)))*43758.5);}
void main(){float t=p.y,k=abs(p.x),ho=step(1.5,v.y),pl=smoothstep(.5,.6,t)*(1.-ho);
vec3 ta=mix(vec3(.3,.31,.14),vec3(.7,.62,.34),t*1.3);ta=mix(ta,mix(mix(vec3(.13,.19,.07),vec3(.5,.56,.24),t),vec3(.74,.63,.33),step(.62,v.x)*.75*t),ho)*(.88+.16*p.x);
float q=clamp((t-.5)/.5,0.,1.),hb=0.,h=0.;
for(int i=0;i<2;i++){float n=i==0?7.:12.,s=p.x*n*(1.-.25*q)+v.x*57.+float(i)*3.7+sin(q*7.+v.x*20.)*.25,e=r(vec2(floor(s),v.x*91.+float(i))),w=abs(fract(s)-.5)*2.;
float m=smoothstep(1.,.15,w)*smoothstep(.42+.6*e,.3+.5*e,q*(.82+.3*k))*(.62+.38*smoothstep(.2,.7,fract(q*26.+e*9.-w*.6)));if(m>hb){hb=m;h=e;}}
hb*=smoothstep(1.02,.7,k);
vec3 pc=mix(vec3(.66,.47,.26),vec3(1.,.94,.79),clamp(q*.75+h*.4,0.,1.));pc=mix(pc,vec3(.78,.53,.5),step(.8,v.y)*(1.-ho)*.35);
float al=mix(smoothstep(1.,.5,k),hb*.95,pl)*v.z*smoothstep(0.,.07,t);vec3 c=mix(ta,pc*(.86+.2*p.x),pl);o=vec4(c*al,al);}`;
const pr=g.createProgram();for(const[t,x]of[[g.VERTEX_SHADER,vs],[g.FRAGMENT_SHADER,fs]]){const h=g.createShader(t);g.shaderSource(h,x);g.compileShader(h);if(!g.getShaderParameter(h,g.COMPILE_STATUS)){console.error(g.getShaderInfoLog(h));return null}g.attachShader(pr,h)}
g.linkProgram(pr);g.useProgram(pr);
const mo=innerWidth<820,N=mo?4200:9000,S=14,q=[];for(let i=0;i<=S;i++)q.push(-1,i/S,1,i/S);
const L=[];for(let i=0;i<N;i++){const z=-.9-az()*(LARGO+2.5),c=az();let x=(az()-.5)*2;x=Math.sign(x)*(Math.abs(x)**.9)*(innerWidth<820?3.4:7);const pu=az()<.34,al=(pu?1.2+az()*.75:.45+az()*.75)*(mo?1.16:1)+Math.min(.35,Math.abs(x)*.08);L.push([x,z,al,(az()-.5)*1.3,az(),c,pu?.7+az()*.7:0])}
L.sort((a,b)=>a[1]-b[1]);
const bu=(n,d,k,st)=>{g.bindBuffer(g.ARRAY_BUFFER,g.createBuffer());g.bufferData(g.ARRAY_BUFFER,new Float32Array(d),g.STATIC_DRAW);let o=0;for(const[a,c]of n){const l=g.getAttribLocation(pr,a);g.enableVertexAttribArray(l);g.vertexAttribPointer(l,c,g.FLOAT,false,st*4,o*4);g.vertexAttribDivisor(l,k);o+=c}};
bu([['q',2]],q,0,2);bu([['a',4],['b',3]],L.flat(),1,7);
g.enable(g.BLEND);g.blendFunc(g.ONE,g.ONE_MINUS_SRC_ALPHA);const U=n=>g.getUniformLocation(pr,n),u=U('u'),m=U('m'),h=U('h');
return{med(){const e=Math.min(devicePixelRatio||1,1.5);cv.width=fj.clientWidth*e;cv.height=fj.clientHeight*e;g.viewport(0,0,cv.width,cv.height)},
pinta(z,t,M,ab){g.clearColor(0,0,0,0);g.clear(g.COLOR_BUFFER_BIT);g.uniform4f(u,z,t,cv.width/cv.height,-.2);g.uniform3f(m,...M);g.uniform2f(h,1.5,ab);g.drawArraysInstanced(g.TRIANGLE_STRIP,0,(S+1)*2,N)}}};
try{P=armar()}catch(e){console.error(e)}
let f=0,ff=0,M=[0,0,0],mt=0,on=0,ult=0;
const meta=()=>f=mov?cl(scrollY/(sec.offsetHeight-innerHeight)):0;
const cua=t=>{on=0;const d=Math.min(.05,(t-ult)/1000||0);ult=t;ff+=(f-ff)*Math.min(1,d*9);if(Math.abs(f-ff)<.0004)ff=f;M[2]+=(mt-M[2])*Math.min(1,d*5);mt*=.97;
 const c=sm(0,.86,ff)*.35+cl(ff/.86)*.65;$('bru').style.opacity=1-sm(.06,.6,ff)*1;$('fo').style.transform=`scale(${1+.16*ff})`;
 if(P)P.pinta(-c*(LARGO+2.8),t/1000,M,sm(0,.2,ff));
 if(mov&&scrollY<sec.offsetHeight&&!document.hidden){on=1;requestAnimationFrame(cua)}};
const va=()=>{if(!on){on=1;ult=performance.now();requestAnimationFrame(cua)}};
fj.addEventListener('pointermove',e=>{const r=fj.getBoundingClientRect();M[0]=(e.clientX-r.left)/r.width*2-1;M[1]=1-(e.clientY-r.top)/r.height*2;mt=1},{passive:true});
// el jardín crece sobre la obra
const ds=$('ds'),lag=$('lag'),ho=[];for(let i=0;i<46;i++)ho.push([az()*.5+.25,az()*15+5,(az()-.5)*5]);
const crece=g=>{const b=112-g*138,p=['100% 120%','0% 120%'];ho.forEach((h,i)=>{const w=100/ho.length,x=i*w,y=b-h[1]*(.4+.6*Math.sin(Math.PI*Math.min(1,g*1.4+.1)));p.push(`${x.toFixed(2)}% ${b.toFixed(2)}%`,`${(x+w*h[0]*.8).toFixed(2)}% ${(b-(b-y)*.55).toFixed(2)}%`,`${(x+w*h[0]+h[2]).toFixed(2)}% ${y.toFixed(2)}%`,`${(x+w*(h[0]+.35)).toFixed(2)}% ${(b-(b-y)*.5).toFixed(2)}%`)});p.push(`100% ${b.toFixed(2)}%`);ds.style.clipPath=`polygon(${p.join()})`;$('est').classList.toggle('ya',g>.42)};
const ks=[...document.querySelectorAll('.k')];
const baja=()=>{meta();if(mov){va();const g=cl((scrollY-lag.offsetTop)/(lag.offsetHeight-innerHeight));if(scrollY>lag.offsetTop-innerHeight&&scrollY<lag.offsetTop+lag.offsetHeight)crece(sm(.08,.86,g)*.4+cl((g-.08)/.78)*.6);ks.forEach(k=>{const r=k.getBoundingClientRect();if(r.top<innerHeight*1.1&&r.bottom>0)k.style.setProperty('--t',(1-sm(0,.7,1-r.top/innerHeight)).toFixed(3))})}
 $('tapa').classList.toggle('no',f>.1);$('fra').classList.toggle('on',f>.84);$('b').classList.toggle('on',f>.22||scrollY>sec.offsetHeight-70)};
addEventListener('scroll',baja,{passive:true});document.addEventListener('visibilitychange',()=>document.hidden||va());
new ResizeObserver(()=>{P&&P.med();baja();va()}).observe(fj);
const val=['el jardín de mi casa','La obra todavía no terminó'],msj=()=>{const t=`Hola Ceci! Quiero hacer ${val[0]}. ${val[1]}. Te puedo mandar unas fotos para ver por dónde empezar?`;$('msj').textContent=t;$('ir').href='https://wa.me/5491170742451?text='+encodeURIComponent(t)};
document.querySelectorAll('.bs button').forEach(b=>b.onclick=()=>{const q=b.parentNode;[...q.children].forEach(y=>y.setAttribute('aria-pressed',y==b));val[q.dataset.g]=b.dataset.v;msj()});msj();
