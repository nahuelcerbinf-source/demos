// total del dia, con las tarifas publicadas por Turisur
const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)],pe=n=>'$'+n.toLocaleString('es-AR'),N={a:2,m:0,j:0},F=$('#f');
function calc(){const v=F.v.value,r=F.r.value,ex=r=='ex';if(ex)N.j=0;if(!(N.a+N.m+N.j))N.a=1;const{a,m,j}=N,g=a+m+j;
$('[data-k=j]').hidden=ex;$('.fr').hidden=v!='selva';
$$('.ge div').forEach(d=>{const k=d.dataset.k;d.querySelector('output').textContent=N[k];d.querySelector('button').disabled=N[k]==0||g==1});
const pa=a*164e3+(m+j)*82e3,tr=F.t.checked?g*26e3:0,fr=v=='selva'&&F.l.checked?a*64e3+(m+j)*32e3:0,pn=(a+m)*{ar:15e3,rn:8e3,ex:35e3}[r],ta=g*7600,T=pa+tr+fr+pn+ta;
const no=v=='isla'?'Isla Victoria y Arrayanes':'Puerto Blest y Cántaros',q=[a&&a+(a>1?' adultos':' adulto'),m&&m+(m>1?' menores':' menor'),j&&j+(j>1?' jubilados':' jubilado')].filter(Boolean).join(', ');
$('.tq').textContent=no+', '+q;$('.tg').textContent=pe(T);
$('.td').innerHTML=[['Pasaje',pa],tr&&['Traslado al puerto',tr],fr&&['Lago Frías',fr],['Se paga al reservar',pa+tr+fr,1],['Ingreso al Parque Nacional',pn],['Tasa de embarque',ta],['Se paga en el puerto',pn+ta,1]].filter(Boolean).map(([t,n,s])=>`<div${s?' class="su2"':''}><dt>${t}</dt><dd>${pe(n)}</dd></div>`).join('');
$('#wa').href='https://wa.me/5492944339000?text='+encodeURIComponent(`Hola, quería consultar lugar para ${no}. Somos ${q}${tr?', con traslado':''}${fr?', con lago Frías':''}. El total me da ${pe(T)}, con Parque y tasa.`)}
$$('.ge div').forEach(d=>d.querySelectorAll('button').forEach((b,i)=>b.onclick=()=>{N[d.dataset.k]=Math.max(0,Math.min(20,N[d.dataset.k]+(i?1:-1)));calc()}));F.onchange=calc;$$('[data-v]').forEach(b=>b.addEventListener('click',()=>{F.v.value=b.dataset.v;calc()}));calc();

// el agua sube, tapa la pantalla, gira y baja en la escena siguiente
if(document.documentElement.classList.contains('mov')){
const vi=$('.vi'),pa=$('.pa'),E=$$('.es'),cv=$('#ag'),gl=cv.getContext('webgl',{alpha:true,premultipliedAlpha:true,antialias:false});let pr,U={},ok=0;
const C=[[[.03,.30,.42],[.12,.66,.74]],[[.01,.13,.30],[.08,.42,.68]],[[.08,.33,.28],[.50,.80,.66]]];
if(gl){const sh=(t,s)=>{const o=gl.createShader(t);gl.shaderSource(o,s);gl.compileShader(o);if(!gl.getShaderParameter(o,gl.COMPILE_STATUS))console.error(gl.getShaderInfoLog(o));return o};pr=gl.createProgram();
gl.attachShader(pr,sh(gl.VERTEX_SHADER,'attribute vec2 p;void main(){gl_Position=vec4(p,0.,1.);}'));
gl.attachShader(pr,sh(gl.FRAGMENT_SHADER,`precision highp float;uniform vec2 R;uniform float T,L,G;uniform vec3 A,B;
float h(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y);}
float fb(vec2 p){return n(p)*.55+n(p*2.1+7.)*.28+n(p*4.3+3.)*.17;}
float H(vec2 p){float r=length(p),a=G*2.6*exp(-r*1.5);p=mat2(cos(a),-sin(a),sin(a),cos(a))*p;vec2 q=vec2(fb(p*1.7+T*.12),fb(p*1.7+5.2-T*.1));return fb(p*1.3+q*2.3);}
void main(){vec2 u=gl_FragCoord.xy/R,p=(gl_FragCoord.xy-.5*R)/min(R.x,R.y);
float e=L+(.055*sin(u.x*R.x/R.y*3.2+T*1.3)+.05*(n(vec2(u.x*R.x/R.y*5.,T*.8))-.5))*smoothstep(0.,.12,L)*smoothstep(1.3,1.1,L);float d=e-u.y;if(d<0.){gl_FragColor=vec4(0);return;}
float c=H(p),s=.012,x=H(p+vec2(s,0))-c,y=H(p+vec2(0,s))-c;vec3 N=normalize(vec3(-x*5.,-y*5.,s*6.));
vec3 l=normalize(vec3(-.5,.7,.6));float di=max(dot(N,l),0.),sp=pow(max(dot(reflect(-l,N),vec3(0,0,1)),0.),26.);
vec3 k=mix(A,B,smoothstep(.25,.75,c)*.75+di*.35);k+=sp*.5;k=mix(k,B*1.25,smoothstep(.16,0.,d)*.45);
float fo=smoothstep(.03+.035*n(p*9.+T),.0,d);k=mix(k,vec3(.94,.99,1.),fo*.9);float al=smoothstep(0.,.004,d)*mix(.9,1.,smoothstep(0.,.1,d));gl_FragColor=vec4(k*al,al);}`));
gl.linkProgram(pr);ok=gl.getProgramParameter(pr,gl.LINK_STATUS);if(ok){gl.useProgram(pr);gl.bindBuffer(gl.ARRAY_BUFFER,gl.createBuffer());gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),gl.STATIC_DRAW);const q=gl.getAttribLocation(pr,'p');gl.enableVertexAttribArray(q);gl.vertexAttribPointer(q,2,gl.FLOAT,false,0,0);for(const k of'RTLGAB')U[k]=gl.getUniformLocation(pr,k)}}
const sz=()=>{pa.style.setProperty('--hh',$('#ba').offsetHeight+'px');const w=cv.clientWidth,h=cv.clientHeight,k=Math.min(1,Math.sqrt(8e5/(w*h)));cv.width=w*k|0;cv.height=h*k|0;gl&&gl.viewport(0,0,cv.width,cv.height)};
let ca=-1,su=0,last=-1,t0=performance.now(),vis=true;const ss=x=>(x=Math.max(0,Math.min(1,x)),x*x*(3-2*x));
new IntersectionObserver(e=>{vis=e[0].isIntersecting;vis&&requestAnimationFrame(cu)}).observe(vi);addEventListener('resize',()=>{sz();last=-1});sz();
function cu(now){if(!vis)return;requestAnimationFrame(cu);const o=vi.offsetHeight-innerHeight,y=Math.max(0,Math.min(1,(scrollY-vi.offsetTop)/o));
if(su<0||last<0)su=y;su+=(y-su)*.16;if(Math.abs(y-su)<.0004)su=y;
// tramos: quieto .16, agua .11, x3
const Q=[.11,.38,.65],W=.19;let i=0,w=-1;Q.forEach((q,k)=>{if(su>=q+W/2)i=k+1;if(su>q&&su<q+W)w=k});
if(i!=ca){E.forEach((e,k)=>e.classList.toggle('on',k==i));ca=i}
if(w<0){if(last!=0&&ok){gl.clearColor(0,0,0,0);gl.clear(gl.COLOR_BUFFER_BIT)}last=0;return}
const q=(su-Q[w])/W,L=1.16*(q<.5?ss(q/.44):ss((1-q)/.44));last=1;if(!ok)return;
gl.uniform2f(U.R,cv.width,cv.height);gl.uniform1f(U.T,(now-t0)/1e3%600);gl.uniform1f(U.L,L);gl.uniform1f(U.G,(q-.5)*3);gl.uniform3fv(U.A,C[w][0]);gl.uniform3fv(U.B,C[w][1]);gl.drawArrays(gl.TRIANGLES,0,3)}
}
