(()=>{const $=s=>document.querySelector(s),mov=document.documentElement.classList.contains('mov'),lim=(v,a=0,b=1)=>Math.min(b,Math.max(a,v)),sua=x=>x*x*(3-2*x);
/* telón de terciopelo: dibuja(0) cerrado, dibuja(1) abierto */
function telon(c){const g=c.getContext('webgl',{alpha:true,premultipliedAlpha:true,antialias:false});if(!g)return null;
const V='attribute vec2 p;void main(){gl_Position=vec4(p,0.,1.);}',F=`precision highp float;uniform vec2 r;uniform float o,n;
float h(vec2 p){return fract(sin(dot(p,vec2(12.98,78.23)))*43758.5);}
void main(){vec2 q=gl_FragCoord.xy/r;float s=q.x<.5?1.:-1.;float a=(q.x<.5?q.x:1.-q.x)*2.;
float k=clamp(o*1.45-.45*pow(1.-q.y,1.6),0.,1.);k=k*k*(3.-2.*k);
float e=1.012-1.1*k+.012*sin(q.y*7.+o*9.)*step(.001,o);if(a>e){gl_FragColor=vec4(0.);return;}
float u=a/e;float w=u+.006*sin(q.y*5.+u*17.+o*6.)+.01*sin(u*9.);
float f=w*n*6.2832+.7*sin(w*11.);float c=.5+.5*cos(f);float sl=-sin(f)*s;
float l=.13+.62*pow(c,1.5)+.2*max(sl,0.)*c;l+=.28*pow(max(0.,cos(f-.7*s)),9.);
l*=.5+.5*smoothstep(1.08,.25,q.y)+.25*smoothstep(.45,0.,q.y);l*=1.-.35*k;
vec3 col=mix(vec3(.085,.006,.016),vec3(.66,.045,.085),l);col+=vec3(.3,.07,.05)*pow(l,4.);
float px=r.y;float y=gl_FragCoord.y/px+.006*c;
float hilo=.55+.45*sin(w*n*6.2832*13.);vec3 oro=vec3(.93,.69,.33)*(.3+.85*l);
if(y<.052)col=oro*(.45+.6*hilo)*(.55+y*9.);else if(y<.066)col=oro*1.25;else if(y>.076&&y<.081)col=oro;
if(u>1.-.016/e)col=mix(col,oro,.9);
col+=(h(gl_FragCoord.xy)-.5)*.022;col*=1.-.55*smoothstep(.05,0.,abs(a-1.))*step(o,.02);
gl_FragColor=vec4(col,1.);}`;
const pr=g.createProgram();for(const[t,s]of[[g.VERTEX_SHADER,V],[g.FRAGMENT_SHADER,F]]){const q=g.createShader(t);g.shaderSource(q,s);g.compileShader(q);if(!g.getShaderParameter(q,g.COMPILE_STATUS)){console.error(g.getShaderInfoLog(q));return null}g.attachShader(pr,q)}
g.linkProgram(pr);g.useProgram(pr);g.bindBuffer(g.ARRAY_BUFFER,g.createBuffer());g.bufferData(g.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),g.STATIC_DRAW);g.enableVertexAttribArray(0);g.bindAttribLocation(pr,0,'p');g.linkProgram(pr);g.useProgram(pr);g.vertexAttribPointer(0,2,g.FLOAT,false,0,0);
const U=x=>g.getUniformLocation(pr,x),ur=U('r'),uo=U('o'),un=U('n');let W=0;
return o=>{const d=Math.min(1.5,devicePixelRatio||1),w=Math.round(c.clientWidth*d),h=Math.round(c.clientHeight*d);if(!w)return;if(c.width!==w||c.height!==h){c.width=w;c.height=h;g.viewport(0,0,w,h)}
g.uniform2f(ur,w,h);g.uniform1f(uo,o);g.uniform1f(un,Math.max(4,Math.round(c.clientWidth/2/62)));g.clearColor(0,0,0,0);g.clear(g.COLOR_BUFFER_BIT);g.drawArrays(g.TRIANGLES,0,3)}}
/* portada: el telón se abre solo una vez */
const t1=$('#t1');if(mov){const d=telon(t1);if(!d)t1.classList.add('ya');else{d(0);t1.classList.add('on');const im=$('.esc img'),va=()=>{let a=0;const f=n=>{a||(a=n);const x=lim((n-a-650)/3000);d(x<.5?2*x*x:1-Math.pow(-2*x+2,2)/2);x<1?requestAnimationFrame(f):t1.classList.add('ya')};requestAnimationFrame(f)};(im.decode?im.decode():Promise.resolve()).catch(()=>{}).then(va)}}
/* final: se cierra al bajar. papeles: el seguidor de luz descubre el próximo */
const d2=telon($('#t2')),fin=$('.fin'),pap=$('.pap'),ar=[...document.querySelectorAll('.pap article')];if(!d2)$('#t2').style.background='#5a0a14';
if(mov){let p=0;const f=()=>{p=0;const H=innerHeight;let b=pap.getBoundingClientRect();if(b.bottom>0&&b.top<H){const v=lim(-b.top/(b.height-H))*(ar.length-.35);ar.forEach((a,i)=>i&&a.style.setProperty('--c',Math.pow(lim((v-i+.45)/.62),1.7).toFixed(4)))}
b=fin.getBoundingClientRect();if(b.top<H&&b.bottom>-10){const v=lim(-b.top/(b.height-H)),x=lim((v-.08)/.6);d2&&d2(1-x);const t=sua(lim((v-.66)/.2));fin.style.setProperty('--f',t.toFixed(3));fin.style.setProperty('--fv',t>.02?'visible':'hidden')}};
addEventListener('scroll',()=>{p||(p=requestAnimationFrame(f))},{passive:true});addEventListener('resize',f);f()}else if(d2){const f=()=>d2(0);addEventListener('resize',f);f();new IntersectionObserver(f).observe(fin)}
/* la barra de arriba toma el color de lo que tiene debajo */
const top=$('.top'),cla=document.querySelectorAll('.fun,.pun,.lib'),he=$('.hero'),ba=()=>{const y=29;top.classList.toggle('ini',he.getBoundingClientRect().bottom>90);top.classList.toggle('cl',[...cla].some(e=>{const b=e.getBoundingClientRect();return b.top<=y&&b.bottom>y}))};addEventListener('scroll',ba,{passive:true});addEventListener('resize',ba);ba();
/* español e inglés */
const L=[...document.querySelectorAll('[data-en]')].map(e=>[e,e.textContent,e.dataset.en]),bi=$('#idioma'),T=['Marianela Núñez, primera bailarina del Royal Ballet','Marianela Núñez, Principal dancer with The Royal Ballet'];
const pone=en=>{L.forEach(([e,a,b])=>e.textContent=en?b:a);document.documentElement.lang=en?'en':'es-AR';document.title=T[+en];bi.textContent=en?'Español':'English';bi.lang=en?'es':'en'};
let en=/[?&]en\b/.test(location.search);if(en)pone(true);bi.onclick=()=>{en=!en;pone(en)}})()
