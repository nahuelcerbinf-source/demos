const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)],an=/animada/.test(location.search),Q=matchMedia('(prefers-reduced-motion:reduce)').matches&&!an;
if(Q){document.documentElement.classList.add('q');document.documentElement.style.scrollBehavior='auto'}
const wa=t=>'https://wa.me/5493415498721?text='+encodeURIComponent(t);$$('[data-wa]').forEach(a=>{a.href=wa(a.dataset.wa);a.target='_blank';a.rel='noopener'});
// foto, fondo de la habitación [izq,arriba,der,abajo], punto de fuga, cuánto se avanza, foco horizontal, lugar en el plano, hacia dónde mira, camino hasta ahí
const U={b:[
['f17','Abrís la puerta','La cocina queda a la derecha y al fondo se ve el balcón.',[100,175,440,375],[190,268],.42,.36,[134,525],180,[]],
['f14','Living','Entran el sillón y una mesa. El ventanal da al balcón.',[133,133,417,410],[215,253],.34,.42,[134,605],180,[]],
['f15','Te das vuelta','Desde el sillón se ve la barra de la cocina y el pasillo al dormitorio.',[400,150,868,400],[815,290],.5,.55,[112,735],0,[]],
['f19','Dormitorio','Da al contrafrente y tiene lugar para un escritorio.',[500,170,717,415],[600,275],.36,.6,[146,300],345,[[134,605],[134,345]]],
['f18','Balcón del dormitorio','El segundo balcón, con mesada, bacha y lugar para guardar.',[400,180,830,490],[560,330],.16,.5,[118,132],325,[[118,215]]]],
a:[
['f11','Abrís la puerta','El living y el comedor van de corrido hasta el balcón.',[358,183,675,367],[480,275],.44,.5,[284,552],180,[]],
['f8','Comedor','Entra una mesa de ocho. Al lado está la cocina, con su propia salida al balcón.',[30,50,640,520],[430,300],.2,.5,[304,668],200,[]],
['f10','Balcón','Ocupa todo el ancho del living y la cocina.',[640,170,830,430],[760,300],.2,.55,[352,800],270,[[325,735]]],
['f9','Volvés a entrar','Cocina, comedor y living, todo a la vista.',[500,175,783,367],[660,265],.34,.5,[330,745],335,[[325,780]]],
['f13','Dormitorio principal','La cama de dos plazas, la entrada al vestidor y el pasillo al living.',[470,150,890,470],[760,295],.3,.56,[318,118],190,[[284,560],[281,235]]],
['f12','Vestidor y baño','Placares de los dos lados y el baño del dormitorio al final.',[375,110,540,530],[462,300],.5,.5,[338,232],180,[]]]};
let u='b',i=-1,z=0,zo=0,ta=0,pv=null,pos=[134,525],gi=180,cam=null,K=1;
const N=()=>U[u].length,pas=$('#pas'),cv=$('#cv'),tapa=$('#tapa'),pl=$('#pl');
// plano
pl.innerHTML=`<g id="gi"><image href="img/plano.webp" width="427" height="880"/><path id="vl" fill="#fff" fill-opacity=".8"/><path id="ca" fill="none" stroke="#134f60" stroke-width="3" stroke-dasharray="1 7" stroke-linecap="round"/><g id="ps"></g><g id="yo"><path d="M0 0L-34-60A69 69 0 0 1 34-60Z" fill="#e0641f" fill-opacity=".38"/><circle r="10" fill="#e0641f" stroke="#fff" stroke-width="3"/></g></g><text id="tc">Calle Dorrego</text>`;
const rot=()=>innerWidth<760||innerHeight<=560;
function gira(){const r=rot();pl.setAttribute('viewBox',r?'34 32 812 356':'30 32 362 826');$('#gi').setAttribute('transform',r?'translate(0 427) rotate(-90)':'');const t=$('#tc');t.textContent=r?'':'Calle Dorrego';t.setAttribute('x',50);t.setAttribute('y',855);const b=pl.getBoundingClientRect();K=Math.max(1,Math.min(2,8/10/((r?b.width/812:b.height/826)||1)));$$('.pt circle:last-child').forEach(c=>c.setAttribute('r',7*K*.8));yo()}
function unidad(n){u=n;$$('.un button').forEach(b=>b.setAttribute('aria-pressed',b.dataset.u==u));
$('#vl').setAttribute('d',u=='b'?'M142 66H164V200H142ZM164 36H390V845H164ZM150 412H164V555H150Z':'M40 60H164V845H40ZM164 268H262V555H164Z');
$('#ca').setAttribute('d','M'+U[u].flatMap(s=>[...s[9],s[7]]).join('L'));
$('#ps').innerHTML=U[u].map((s,k)=>`<g class="pt" data-k="${k}" role="button" tabindex="0" aria-label="${s[1]}" transform="translate(${s[7]})"><circle r="24" fill="transparent"/><circle r="7" fill="#fff" stroke="#134f60" stroke-width="3"/></g>`).join('');
$$('.pt').forEach(g=>{g.onclick=()=>ir(+g.dataset.k);g.onkeydown=e=>{if(e.key=='Enter'||e.key==' '){e.preventDefault();ir(+g.dataset.k)}}});
$('#pw').href=wa(`Hola, recorrí el departamento de ${u=='b'?'1 dormitorio':'2 dormitorios'} del Guía 43. ¿Cuáles quedan y cuándo lo puedo ir a ver?`);$('#pw').target='_blank';alto();U[u].forEach(s=>carga(s[0]))}
// medida del recorrido: una parte de tapa y una por ambiente
let P=0,H=0;function alto(){H=innerHeight;P=H*.62;pas.style.height=$('.esc').offsetHeight+P*(N()+.35)+'px';gira()}
const top0=()=>pas.getBoundingClientRect().top+scrollY;
function ir(k){scrollTo({top:k<0?top0():top0()+P*(k+.38),behavior:Q||Math.abs(k-i)>1?'auto':'smooth'})}
// imagen con profundidad: la foto se proyecta en una caja y la cámara avanza
const gl=cv.getContext('webgl',{antialias:false}),T={};let pr,un={};
function carga(n){if(T[n])return T[n];const im=new Image;const o=T[n]={im,ok:0};im.onload=()=>{o.ok=1;if(gl){o.t=gl.createTexture();gl.bindTexture(gl.TEXTURE_2D,o.t);gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL,0);gl.texImage2D(gl.TEXTURE_2D,0,gl.RGB,gl.RGB,gl.UNSIGNED_BYTE,im);for(const[a,b]of[[10242,33071],[10243,33071],[10241,9729],[10240,9729]])gl.texParameteri(gl.TEXTURE_2D,a,b)}pide()};im.src=`img/${n}.webp`;return o}
if(gl){const s=(t,c)=>{const h=gl.createShader(t);gl.shaderSource(h,c);gl.compileShader(h);if(!gl.getShaderParameter(h,gl.COMPILE_STATUS))console.error(gl.getShaderInfoLog(h));gl.attachShader(pr,h)};pr=gl.createProgram();
s(gl.VERTEX_SHADER,'attribute vec2 p;varying vec2 c;void main(){c=vec2(p.x,-p.y)*.5;gl_Position=vec4(p,0,1);}');
s(gl.FRAGMENT_SHADER,`precision highp float;varying vec2 c;uniform vec2 R;uniform float m;uniform sampler2D A,B;uniform vec4 ra,rb;uniform vec4 va,vb;
vec3 f(sampler2D t,vec4 r,vec4 v){float s=max(R.x/900.,R.y/600.)*1.02;vec2 h=R/s*.5;vec2 k=vec2(clamp(v.w,h.x,900.-h.x),300.);vec2 d=k+c*R/s-v.xy;float z=v.z,a=1.-z;
vec2 w=vec2(d.x<0.?r.x-v.x:r.z-v.x,d.y<0.?r.y-v.y:r.w-v.y);vec2 q=w/(d+sign(d)*.0001);float n=min(a,min(q.x,q.y));return texture2D(t,(v.xy+d*n/(z+n))/vec2(900.,600.)).rgb;}
void main(){vec3 a=f(A,ra,va);if(m>0.)a=mix(a,f(B,rb,vb),m);gl_FragColor=vec4(a,1);}`);
gl.linkProgram(pr);gl.useProgram(pr);gl.bindBuffer(gl.ARRAY_BUFFER,gl.createBuffer());gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),gl.STATIC_DRAW);gl.enableVertexAttribArray(0);gl.bindAttribLocation(pr,0,'p');gl.vertexAttribPointer(gl.getAttribLocation(pr,'p'),2,gl.FLOAT,false,0,0);for(const k of['R','m','A','B','ra','rb','va','vb'])un[k]=gl.getUniformLocation(pr,k)}else{cv.hidden=true;$('#fx').hidden=false}
function pon(x,s,av){gl.activeTexture(gl.TEXTURE0+(x=='a'?0:1));gl.bindTexture(gl.TEXTURE_2D,T[s[0]].t);gl.uniform1i(un[x=='a'?'A':'B'],x=='a'?0:1);const fx=s[6]*900;gl.uniform4f(un['r'+x],...s[3]);gl.uniform4f(un['v'+x],...s[4],s[5]*av,fx+(s[4][0]-fx)*av)}
const lim=(x)=>Math.max(0,Math.min(1,x)),su=x=>x*x*(3-2*x);
let pide0=0;function pide(){if(!pide0)pide0=requestAnimationFrame(cuadro)}
function cuadro(t){pide0=0;let sigue=false;if(i<0)return;const s=U[u][i];zo+=(z-zo)*(Q?1:.14);if(Math.abs(z-zo)>.001)sigue=true;
const m=pv?lim((t-ta)/(Q?1:650)):1;if(pv&&m<1)sigue=true;
if(gl&&T[s[0]].ok){const d=Math.min(devicePixelRatio,1.6),W=cv.clientWidth*d|0,Hh=cv.clientHeight*d|0;if(cv.width!=W||cv.height!=Hh){cv.width=W;cv.height=Hh;gl.viewport(0,0,W,Hh)}gl.uniform2f(un.R,W,Hh);
if(pv&&m<1&&T[pv[0][0]].ok){pon('a',pv[0],Math.min(1.25,pv[1]+m*.35*pv[2]));pon('b',s,zo);gl.uniform1f(un.m,su(m))}else{pon('a',s,zo);gl.uniform1f(un.m,0)}gl.drawArrays(gl.TRIANGLES,0,3)}
if(cam){const k=lim((t-ta)/(Q?1:900)),e=su(k)*cam.L;let a=0;for(const g of cam.g){if(e<=a+g.l||g===cam.g[cam.g.length-1]){const r=g.l?lim((e-a)/g.l):1;pos=[g.a[0]+(g.b[0]-g.a[0])*r,g.a[1]+(g.b[1]-g.a[1])*r];break}a+=g.l}gi=cam.d+cam.dd*su(k);if(k<1)sigue=true;else cam=null;yo()}
if(sigue)pide()}
function yo(){$('#yo').setAttribute('transform',`translate(${pos}) rotate(${gi}) scale(${K})`)}
function parada(k,corte){const s=U[u][k],ant=i;if(k==ant&&!corte)return;const ad=k>ant;
if(ant>=0&&!corte&&!Q){pv=[U[u][ant],zo,ad?1:-.6];const c=[pos,...(ad?s[9]:[...U[u][ant][9]].reverse()),s[7]],g=c.slice(1).map((b,j)=>({a:c[j],b,l:Math.hypot(b[0]-c[j][0],b[1]-c[j][1])}));cam={g,L:g.reduce((a,x)=>a+x.l,0),d:gi,dd:((s[8]-gi)%360+540)%360-180}}else{pv=null;cam=null;pos=s[7];gi=s[8];yo()}
ta=performance.now();i=k;zo=ad?0:z;$('#no').textContent=s[1];$('#de').textContent=s[2];cv.setAttribute('aria-label','Foto del departamento terminado: '+s[1]);if(!gl)$('#fx').src=`img/${s[0]}.webp`;
$('#at').disabled=false;$('#ad').textContent=k==N()-1?'Terminar':'Seguir: '+(U[u][k+1][1].startsWith('Te das')||U[u][k+1][1].startsWith('Volv')?'la otra vista':U[u][k+1][1].toLowerCase());pide()}
function mira(){const y=scrollY-top0(),q=y/P-.16;if(q<0){tapa.classList.remove('ido');$('#at').disabled=true;if(i!=0)parada(0,1);z=0}else{tapa.classList.add('ido');const k=Math.min(N()-1,Math.floor(q));z=lim(q-k);parada(k)}pide()}
addEventListener('scroll',mira,{passive:true});addEventListener('resize',()=>{alto();mira()});
$$('.un button').forEach(b=>b.onclick=()=>{if(b.dataset.u==u)return;unidad(b.dataset.u);i=-1;ir(0);mira()});
$$('[data-ir]').forEach(b=>b.onclick=()=>{unidad(b.dataset.ir);i=-1;parada(0,1);ir(0)});
$('#at').onclick=()=>ir(i-1);$('#ad').onclick=()=>i==N()-1?$('#pedir').scrollIntoView():ir(i+1);
// edificios
const G='1;9 de Julio 1161;1969|2;Entre Ríos 1514;1970|3;Sarmiento y Catamarca;1972|4;Entre Ríos 1524;1975|5;Laprida y Zeballos;1976|6;Mitre y Catamarca;1979|7;Mitre y 3 de Febrero;1980|8;Mitre 1741;1981|9;Ricardone 1261;1983|10;Corrientes 1072;1985|11;Salta y Entre Ríos;1986|13;Presidente Roca 912;1989|14;Bv. Oroño 1414;1990|15;Santa Fe y Laprida;1993|16;Mendoza 311;1995|17;Mitre 248;1998|18;Presidente Roca 40;2001|19;Rivadavia 2331;2004|20;Buenos Aires 1851;2005|21;Rivadavia 2219;2006|22;A. Storni 777;2006|23;Chacabuco 1446;2007|24;Italia 34;2008|25;9 de Julio 124;2008|26;España 24;2009|27;Ayacucho 1132;2010|28;Güemes 1919;2010|29;España 1747;2011|30;Italia 159;2011|31;Italia 264;2012|32;Córdoba y Callao;2012|33;Italia 173;2016|34;Salta 1778;2017|35;Salta 1770;2017|36;Chacabuco 1502;2018|37;Jujuy 1660;2019|38;Paraguay 1639;2020|39;Catamarca 2036;2021|40;Pje. Cajaraville 180;2022|41;Catamarca 1725;2023|42;Moreno 281;2024|43;Dorrego 325;2025';
$('#lg').innerHTML=G.split('|').map(x=>{const[n,d,a]=x.split(';');return`<li><a href="https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(d+', Rosario, Santa Fe')}" target="_blank" rel="noopener"><b>${n}</b><span>${d}</span><span>${a}</span></a></li>`}).join('');$('#mas').onclick=()=>$('#lg').classList.add('to');
unidad('b');mira();
