(()=>{const $=s=>document.querySelector(s),mov=document.documentElement.classList.contains('mov');
/* aurora: tres cortinas de luz dibujadas en la placa de video, hechas para esta página */
const c=$('#au'),g=c.getContext('webgl',{antialias:false,alpha:false});
if(g){const F=`precision highp float;uniform vec2 r;uniform float t;
float h(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y);}
float q(vec2 p){return n(p)*.6+n(p*2.1+7.)*.28+n(p*4.3+3.)*.12;}
void main(){vec2 u=gl_FragCoord.xy/r;float a=r.x/r.y;vec2 p=vec2(u.x*a,u.y);
vec3 k=mix(vec3(.035,.13,.19),vec3(.012,.03,.085),smoothstep(0.,.75,u.y));
vec2 s=p*95.;float e=h(floor(s));if(e>.985){vec2 o=vec2(h(floor(s)+3.),h(floor(s)+9.))*.6+.2;k+=smoothstep(.13,0.,length(fract(s)-o))*(.45+.55*sin(t*1.3+e*900.))*vec3(.8,.9,1.);}
for(int i=0;i<3;i++){float f=float(i);
float w=q(vec2(p.x*(.85+f*.3)+f*5.1-t*.035,t*.05+f*3.));
float x=p.x+(w-.5)*.55;
float b=.3+f*.14+(w-.5)*.75+.16*sin(p.x*1.5+f*2.+t*.07)+u.x*.1;
float d=u.y-b;
float y=.45+.55*n(vec2(x*16.+f*20.,t*.35))*(.55+.9*n(vec2(x*52.,t*.7+f)));
float l=.2+.34*q(vec2(x*2.3+f*9.,t*.11));
float m=smoothstep(-.035,.02,d)*exp(-max(d,0.)/l*1.9)*y;
m*=smoothstep(.16,.62,q(vec2(p.x*.9-t*.06+f*11.,f*4.+t*.04)));
vec3 v=mix(vec3(.16,1.,.52),vec3(.05,.72,.66),smoothstep(0.,.25,d));v=mix(v,vec3(.5,.2,.78),smoothstep(.16,.5,d));
k+=v*m*(1.5-f*.28);
k+=vec3(.05,.42,.27)*exp(-abs(d)*5.)*.12;}
k=1.-exp(-k*1.35);gl_FragColor=vec4(k,1.);}`;
const S=(y,x)=>{const s=g.createShader(y);g.shaderSource(s,x);g.compileShader(s);return s},P=g.createProgram();g.attachShader(P,S(g.VERTEX_SHADER,'attribute vec2 a;void main(){gl_Position=vec4(a,0,1);}'));g.attachShader(P,S(g.FRAGMENT_SHADER,F));g.linkProgram(P);
if(g.getProgramParameter(P,g.LINK_STATUS)){g.useProgram(P);g.bindBuffer(g.ARRAY_BUFFER,g.createBuffer());g.bufferData(g.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),g.STATIC_DRAW);g.enableVertexAttribArray(0);g.bindAttribLocation(P,0,'a');g.vertexAttribPointer(g.getAttribLocation(P,'a'),2,g.FLOAT,false,0,0);
const ur=g.getUniformLocation(P,'r'),ut=g.getUniformLocation(P,'t');let T=14,z=0,ve=true,an=false;
const pinta=()=>{g.viewport(0,0,c.width,c.height);g.uniform2f(ur,c.width,c.height);g.uniform1f(ut,T);g.drawArrays(g.TRIANGLES,0,3)},
mide=()=>{const b=c.getBoundingClientRect(),k=Math.min(1,1150/b.width);c.width=b.width*k;c.height=b.height*k;pinta()},
d=x=>{if(!ve){an=false;return}if(x-z>32){T+=Math.min(.1,(x-z)/1000)*1.7;z=x;pinta()}requestAnimationFrame(d)};
mide();addEventListener('resize',mide);if(mov)new IntersectionObserver(e=>{ve=e[0].isIntersecting;if(ve&&!an){an=true;requestAnimationFrame(d)}}).observe(c)}}
/* eclipse: la luna tapa al sol mientras bajás */
const o=$('#co').getContext('2d'),R=600;let s=7;const al=()=>(s=(s*16807)%2147483647)/2147483647;o.translate(R,R);
let gr=o.createRadialGradient(0,0,250,0,0,520);gr.addColorStop(0,'#fff');gr.addColorStop(.08,'#dfeaffcc');gr.addColorStop(.3,'#9fc0ff44');gr.addColorStop(1,'#9fc0ff00');o.fillStyle=gr;o.beginPath();o.arc(0,0,520,0,7);o.fill();
for(let i=0;i<420;i++){const a=al()*6.283,l=250+(70+al()*250)*(.45+.55*Math.abs(Math.cos(a-.35))),w=.006+al()*.03;const q=o.createRadialGradient(0,0,245,0,0,l);q.addColorStop(0,'#ffffff3d');q.addColorStop(1,'#cfe0ff00');o.fillStyle=q;o.beginPath();o.moveTo(Math.cos(a-w)*245,Math.sin(a-w)*245);o.lineTo(Math.cos(a+w*.3)*l,Math.sin(a+w*.3)*l);o.lineTo(Math.cos(a+w)*245,Math.sin(a+w)*245);o.fill()}
if(mov){const e=$('.ecl');let p=0;const f=()=>{p=0;const b=e.getBoundingClientRect(),v=Math.min(1,Math.max(0,-(b.top-50)/(b.height-innerHeight+50)/.72));e.style.setProperty('--e',v.toFixed(4));e.style.setProperty('--t',Math.max(0,(v-.86)/.14).toFixed(3))};addEventListener('scroll',()=>{p||(p=requestAnimationFrame(f))},{passive:true});f()}
/* contacto */
async function copia(s){try{await navigator.clipboard.writeText(s);return true}catch{const t=document.createElement('textarea');t.value=s;t.style.position='fixed';document.body.append(t);t.select();const k=document.execCommand('copy');t.remove();return k}}
document.querySelectorAll('[data-m]').forEach(b=>b.onclick=()=>{copia(b.dataset.m).then(k=>$('#av').textContent=k?'Mensaje copiado. Pegalo en el chat de @climabianco y completá lo que está entre paréntesis, si hay algo.':'No se pudo copiar. Escribile directo a @climabianco.');window.open('https://www.instagram.com/climabianco/','_blank','noopener')})})()
