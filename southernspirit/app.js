// horarios de la temporada 2026 y precios 2027, los que publica Southern Spirit
const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)],pe=n=>'$'+n.toLocaleString('es-AR'),N={a:2,m:0};let M='sep';
const B={jun:['Junio',0,'10:00, 12:30 y 15:00'],jul:['Julio','12:30','10:00 y 15:00'],ago:['Agosto','12:30','10:00 y 15:00'],sep:['Septiembre','12:00 y 14:30','9:30 y 17:00'],oct:['Octubre','12:00 y 14:30','9:30 y 17:00'],nov:['Noviembre',0,'9:30, 12:00, 14:30 y 17:00'],dic:['Diciembre',0,'9:30, 12:00, 14:30 y 17:00']};
$('.ms').innerHTML=Object.entries(B).map(([k,v])=>`<button type="button" data-m="${k}">${v[0]}</button>`).join('');
function calc(){const[mo,y,i]=B[M],al=!/jun|jul|ago/.test(M),{a,m}=N,q=a+(a>1?' mayores':' mayor')+(m?` y ${m}`+(m>1?' menores':' menor'):'');
$$('.ms button').forEach(b=>b.setAttribute('aria-pressed',b.dataset.m==M));$$('.ge div').forEach(d=>{const k=d.dataset.k;d.querySelector('output').textContent=N[k];d.querySelector('button').disabled=N[k]==(k=='a'?1:0)});
const f=(h,p,n,x)=>{const t=a*p+m*p/2;return`<b>${pe(t)}</b><p>${q}. Cada mayor, ${pe(p)}${m?', y cada menor, '+pe(p/2):''}.</p><p><strong>Sale a las ${h}.</strong>${x}</p><a class="bt" target="_blank" rel="noopener" href="https://wa.me/5492804572551?text=${encodeURIComponent(`Hola, quería consultar lugar en ${mo.toLowerCase()} para el ${n}. Somos ${q}.`)}">Consultar lugar</a>`};
$('.ys .pr').innerHTML=y?f(y,al?292500:225000,'Yellow Submarine',''):`<p class="nn">En ${mo.toLowerCase()} no sale.</p><p>Navega del 1 de julio al 31 de octubre.</p>`;
$('.im .pr').innerHTML=f(i,al?195000:150000,'Islas Malvinas',M=='jun'?' Empieza el 15 de junio.':M=='dic'?' Hasta el 15 de diciembre.':'')}
$('.ms').onclick=e=>{const b=e.target.closest('button');if(b){M=b.dataset.m;calc()}};$$('.ge div').forEach(d=>d.querySelectorAll('button').forEach((b,i)=>b.onclick=()=>{const k=d.dataset.k;N[k]=Math.max(k=='a'?1:0,Math.min(20,N[k]+(i?1:-1)));calc()}));calc();

// el agua sube hasta taparte y se aclara: quedaste abajo
if(document.documentElement.classList.contains('mov')){
const vi=$('.vi'),pa=$('.pa'),E=$$('.es'),cv=$('#ag'),gl=cv.getContext('webgl',{alpha:true,premultipliedAlpha:true,antialias:false});let pr,U={},ok=0;
const C=[[.01,.27,.30],[.10,.58,.60]],X=$$('.e1 img,.e2 img');
if(gl){const sh=(t,s)=>{const o=gl.createShader(t);gl.shaderSource(o,s);gl.compileShader(o);if(!gl.getShaderParameter(o,gl.COMPILE_STATUS))console.error(gl.getShaderInfoLog(o));return o};pr=gl.createProgram();
gl.attachShader(pr,sh(gl.VERTEX_SHADER,'attribute vec2 p;void main(){gl_Position=vec4(p,0.,1.);}'));
gl.attachShader(pr,sh(gl.FRAGMENT_SHADER,`precision highp float;uniform vec2 R;uniform float T,L,G,O;uniform vec3 A,B;
float h(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y);}
float fb(vec2 p){return n(p)*.55+n(p*2.1+7.)*.28+n(p*4.3+3.)*.17;}
float H(vec2 p){float r=length(p),a=G*2.6*exp(-r*1.5);p=mat2(cos(a),-sin(a),sin(a),cos(a))*p;vec2 q=vec2(fb(p*1.7+T*.12),fb(p*1.7+5.2-T*.1));return fb(p*1.3+q*2.3);}
void main(){vec2 u=gl_FragCoord.xy/R,p=(gl_FragCoord.xy-.5*R)/min(R.x,R.y);
float e=L+(.055*sin(u.x*R.x/R.y*3.2+T*1.3)+.05*(n(vec2(u.x*R.x/R.y*5.,T*.8))-.5))*smoothstep(0.,.12,L)*smoothstep(1.3,1.1,L);float d=e-u.y;if(d<0.){gl_FragColor=vec4(0);return;}
float c=H(p),s=.012,x=H(p+vec2(s,0))-c,y=H(p+vec2(0,s))-c;vec3 N=normalize(vec3(-x*5.,-y*5.,s*6.));
vec3 l=normalize(vec3(-.5,.7,.6));float di=max(dot(N,l),0.),sp=pow(max(dot(reflect(-l,N),vec3(0,0,1)),0.),26.);
vec3 k=mix(A,B,smoothstep(.25,.75,c)*.75+di*.35);k+=sp*.5;k=mix(k,B*1.25,smoothstep(.16,0.,d)*.45);
float fo=smoothstep(.03+.035*n(p*9.+T),.0,d);k=mix(k,vec3(.94,.99,1.),fo*.9);float al=smoothstep(0.,.004,d)*mix(.9,1.,smoothstep(0.,.1,d));al*=O;gl_FragColor=vec4(k*al,al);}`));
gl.linkProgram(pr);ok=gl.getProgramParameter(pr,gl.LINK_STATUS);if(ok){gl.useProgram(pr);gl.bindBuffer(gl.ARRAY_BUFFER,gl.createBuffer());gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),gl.STATIC_DRAW);const q=gl.getAttribLocation(pr,'p');gl.enableVertexAttribArray(q);gl.vertexAttribPointer(q,2,gl.FLOAT,false,0,0);for(const k of'RTLGABO')U[k]=gl.getUniformLocation(pr,k)}}
const sz=()=>{pa.style.setProperty('--hh',$('#ba').offsetHeight+'px');const w=cv.clientWidth,h=cv.clientHeight,k=Math.min(1,Math.sqrt(8e5/(w*h)));cv.width=w*k|0;cv.height=h*k|0;gl&&gl.viewport(0,0,cv.width,cv.height)};
let ca=-1,su=0,last=-1,t0=performance.now(),vis=true;const ss=x=>(x=Math.max(0,Math.min(1,x)),x*x*(3-2*x));
new IntersectionObserver(e=>{vis=e[0].isIntersecting;vis&&requestAnimationFrame(cu)}).observe(vi);addEventListener('resize',()=>{sz();last=-1});sz();
function cu(now){if(!vis)return;requestAnimationFrame(cu);const o=vi.offsetHeight-innerHeight,y=Math.max(0,Math.min(1,(scrollY-vi.offsetTop)/o));
if(su<0||last<0)su=y;su+=(y-su)*.16;if(Math.abs(y-su)<.0004)su=y;
// 0-.16 arriba, .16-.42 se hunde, .42-.62 la ballena, .62-.72 funde al ojo, hasta 1 se acerca
const on=su<.30?0:1,ey=ss((su-.60)/.12);if(on!=ca){E[0].classList.toggle('on',!on);E[1].classList.toggle('on',!!on);ca=on}
E[2].classList.toggle('on',ey>0);E[2].style.opacity=ey;E[1].querySelector('.tx').style.opacity=1-ss((su-.57)/.05);E[2].querySelector('.tx').style.opacity=ss((su-.70)/.07);
X[0].style.transform=`scale(${1.22-.22*ss((su-.28)/.34)})`;X[1].style.transform=`scale(${1+.75*ss((su-.62)/.36)})`;
const w=su>.15&&su<.43;if(!w){if(last!=0&&ok){gl.clearColor(0,0,0,0);gl.clear(gl.COLOR_BUFFER_BIT)}last=0;return}
last=1;if(!ok)return;
gl.uniform2f(U.R,cv.width,cv.height);gl.uniform1f(U.T,(now-t0)/1e3%600);gl.uniform1f(U.L,1.16*ss((su-.15)/.14));gl.uniform1f(U.O,1-ss((su-.31)/.12));gl.uniform1f(U.G,0);gl.uniform3fv(U.A,C[0]);gl.uniform3fv(U.B,C[1]);gl.drawArrays(gl.TRIANGLES,0,3)}
}
