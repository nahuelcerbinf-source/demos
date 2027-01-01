(()=>{
const $=s=>document.querySelector(s),D=document,H=D.documentElement;
const anim=/[?&]animada/.test(location.search),quieto=!anim&&matchMedia('(prefers-reduced-motion: reduce)').matches;
const cl=(v,a=0,b=1)=>Math.min(b,Math.max(a,v)),tr=(p,a,b)=>cl((p-a)/(b-a)),su=t=>t*t*(3-2*t);
const wa=t=>'https://wa.me/5492216378992?text='+encodeURIComponent(t);
// ---- portada: terreno, estructura y edificio terminado, todo en píxeles del render (1528 x 1995)
const IW=1528,IH=1995,sec=$('#inicio'),esc=$('#esc'),cv=$('#lienzo'),fija=$('#fija'),chico=matchMedia('(max-width:760px)').matches;
let W,A,gl,U,listo=0,tx;
const pasos=[0,1,2,3,4,5].map(i=>$('#p'+i));let act=0;
function vista(p){ // qué parte del render se ve
  const ang=W/A<1.05,pan=ang?Math.min(250,A*.34):0,a=A-pan;
  const s=ang?Math.max(W/1215,a/1560):W/IW,f=a/s;
  const bajo=1868-(ang?0:0),ini=ang?1862:Math.min(1905,1225+f),ox=ang?Math.max(0,Math.min(IW-W/s,757-W/s/2)):0;
  const arr=ang?Math.min(ini,330+f):Math.min(ini,395+f);
  let b;if(ang&&f>1480)b=ini;else{const sube=su(tr(p,.1,.5)),baja=su(tr(p,.6,.9));b=ini+(arr-ini)*sube+(ini-arr)*baja}
  return{s,ox,oy:b-f,f}}
function estado(p){return{o:tr(p,.07,.5)*12.4,f:tr(p,.58,.9)*12.4}}
function titulo(){ // el nombre va detrás del edificio: la obra lo tapa al crecer
  const c=D.createElement('canvas'),k=chico?.6:1;c.width=IW*k;c.height=IH*k;const x=c.getContext('2d');x.scale(k,k);
  const v=vista(0),w=Math.min(1040,W/v.s*.86);x.font='100px Marcellus';const t='ALTOS 15',z=100*w/x.measureText(t).width;x.font=z+'px Marcellus';x.fillStyle='#6d1345';x.textAlign='center';x.textBaseline='alphabetic';
  const cen=v.ox+W/v.s/2,alto=z*.7;x.fillText(t,cen,W/A<1.05?Math.max(v.oy+alto+90,1010):v.oy+alto+(v.f>600?46:34));return c}
const VS='attribute vec2 a;varying vec2 v;uniform vec4 r;void main(){v=r.xy+(a*vec2(.5,-.5)+.5)*r.zw;gl_Position=vec4(a,0.,1.);}';
const FS=`precision highp float;varying vec2 v;uniform sampler2D fo,ob,fi,ma,ti;uniform vec2 k;
float h(vec2 p){return fract(sin(dot(p,vec2(12.9,78.2)))*43758.5);}
float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1.,0.)),f.x),mix(h(i+vec2(0.,1.)),h(i+1.),f.x),f.y);}
void main(){vec2 u=clamp(v,vec2(.001),vec2(.999));vec3 m=texture2D(ma,u).rgb*255./20.;vec3 c=texture2D(fo,u).rgb;
vec4 t=texture2D(ti,u);c=mix(c,t.rgb,t.a*.94*(1.-smoothstep(7.5,10.,k.x)));
vec4 o=texture2D(ob,u);float po=floor(m.r+.5),pf=floor(m.g+.5);
float x=(n(u*vec2(60.,78.))*.16+u.x*.5);
float e=k.x-po;float ao=po<.5?1.:smoothstep(0.,.22,e-x*.9);
vec3 oc=mix(o.rgb*1.25+vec3(.12,.07,.03),o.rgb,smoothstep(.2,1.2,e-x*.9));
c=mix(c,oc,o.a*ao);
float e2=k.y-(11.-pf)-1.+.999;float b=texture2D(ma,u).b;
float af=smoothstep(0.,.22,e2-x*.9);float cu=max(b,(u.y>.815&&pf<1.5)?1.:0.);
vec3 fc=texture2D(fi,u).rgb;fc+=vec3(.95,.6,.38)*(1.-smoothstep(.0,.7,e2-x*.9))*.35;
c=mix(c,fc,af*cu);c=mix(c,texture2D(fi,u).rgb,smoothstep(12.,12.4,k.y));
c=mix(c,vec3(.05,.09,.125),smoothstep(.985,1.03,v.y));gl_FragColor=vec4(c,1.);}`;
const carga=s=>new Promise((ok,no)=>{const i=new Image;i.onload=()=>ok(i);i.onerror=no;i.src=s});
function sube(i,u,f){gl.activeTexture(gl.TEXTURE0+u);const t=gl.createTexture();gl.bindTexture(gl.TEXTURE_2D,t);gl.pixelStorei(gl.UNPACK_COLORSPACE_CONVERSION_WEBGL,gl.NONE);gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,i);for(const[a,b]of[[gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE],[gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE],[gl.TEXTURE_MIN_FILTER,f],[gl.TEXTURE_MAG_FILTER,f]])gl.texParameteri(gl.TEXTURE_2D,a,b);return t}
async function arma(){
  gl=cv.getContext('webgl',{alpha:false,antialias:false});if(!gl)throw 0;
  const q=chico?'_m':'',L=await Promise.all([carga(`img/fondo${q}.webp`),carga(`img/obra${q}.webp`),carga(`img/final${q}.webp`),carga(`img/mapa${q}.png`),D.fonts.load('100px Marcellus')]);
  const P=gl.createProgram();for(const[t,s]of[[gl.VERTEX_SHADER,VS],[gl.FRAGMENT_SHADER,FS]]){const o=gl.createShader(t);gl.shaderSource(o,s);gl.compileShader(o);if(!gl.getShaderParameter(o,gl.COMPILE_STATUS))throw gl.getShaderInfoLog(o);gl.attachShader(P,o)}
  gl.linkProgram(P);gl.useProgram(P);gl.bindBuffer(gl.ARRAY_BUFFER,gl.createBuffer());gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([-1,-1,1,-1,-1,1,1,1]),gl.STATIC_DRAW);const a=gl.getAttribLocation(P,'a');gl.enableVertexAttribArray(a);gl.vertexAttribPointer(a,2,gl.FLOAT,false,0,0);
  U={r:gl.getUniformLocation(P,'r'),k:gl.getUniformLocation(P,'k')};['fo','ob','fi','ma','ti'].forEach((n,i)=>gl.uniform1i(gl.getUniformLocation(P,n),i));
  L.slice(0,4).forEach((i,u)=>sube(i,u,u==3?gl.NEAREST:gl.LINEAR));listo=1;mide();fija.style.visibility='hidden'}
function pos(){const r=sec.getBoundingClientRect(),t=parseFloat(getComputedStyle(esc).top)||0;return quieto?1:cl((t-r.top)/(r.height-A))}
function pinta(){
  const p=pos(),v=vista(p),e=estado(p);
  if(!listo||quieto){fija.style.width=IW*v.s+'px';fija.style.left=-v.ox*v.s+'px';fija.style.top=-v.oy*v.s+'px'}
  else if(sec.getBoundingClientRect().bottom>0){gl.viewport(0,0,cv.width,cv.height);gl.uniform4f(U.r,v.ox/IW,v.oy/IH,W/v.s/IW,A/v.s/IH);gl.uniform2f(U.k,e.o,e.f);gl.drawArrays(gl.TRIANGLE_STRIP,0,4)}
  const n=quieto?0:p<.1?0:p<.33?1:p<.43?2:p<.64?3:p<.84?4:5;if(n!==act){pasos.forEach((x,i)=>x.classList.toggle('on',i===n));act=n}}
function mide(){W=esc.clientWidth;A=esc.clientHeight;const d=Math.min(devicePixelRatio||1,chico?2:1.5);cv.width=W*d;cv.height=A*d;
  if(listo&&!quieto){if(tx)gl.deleteTexture(tx);tx=sube(titulo(),4,gl.LINEAR)}pinta()}
if(quieto)H.classList.add('q');
let pd=0,aw=0;addEventListener('scroll',()=>{if(!pd){pd=1;requestAnimationFrame(()=>{pd=0;pinta()})}},{passive:true});
addEventListener('resize',()=>{if(innerWidth===aw&&chico)return;aw=innerWidth;mide()});aw=innerWidth;mide();
if(!quieto)arma().catch(e=>{console.warn('sin animación',e);listo=0;H.classList.add('q');mide()});
cv.addEventListener('webglcontextlost',e=>{e.preventDefault();listo=0;H.classList.add('q');fija.style.visibility='';mide()});

// ---- departamentos (folleto de Altos 15)
const TI={
 A:{n:'2 dormitorios',a:'3 ambientes',d:2,m:'83',pl:['A'],s:'Al frente, sobre avenida 19',l:[['Living comedor','3,55 × 5,75 m'],['Dormitorio principal','3,92 × 2,78 m'],['Segundo dormitorio','3,50 × 2,75 m'],['Balcón','1,90 × 4,47 m'],['Cocina separada','sí'],['Toilette y baño','sí']]},
 B:{n:'2 dormitorios, en la esquina',a:'3 ambientes',d:2,m:'83',pl:['B'],s:'En la esquina de 19 y 45, con el living vidriado a las dos calles',l:[['Living comedor','3,69 × 5,62 m'],['Dormitorio principal','2,86 × 3,83 m'],['Segundo dormitorio','2,75 × 3,83 m'],['Balcón','1,90 × 4,50 m'],['Cocina separada','1,98 × 3,33 m'],['Toilette y baño','sí']]},
 C:{n:'1 dormitorio',a:'2 ambientes',d:1,m:'61',pl:['C'],s:'Al frente, sobre calle 45',l:[['Living comedor','4,10 × 5,15 m'],['Dormitorio','2,89 × 3,83 m'],['Cocina separada','1,52 × 3,95 m'],['Balcón','6,05 × 1,90 m']]},
 D:{n:'1 dormitorio',a:'2 ambientes',d:1,m:'61',pl:['D'],s:'Al frente, sobre calle 45',l:[['Living comedor','4,10 × 5,17 m'],['Dormitorio','2,78 × 3,83 m'],['Cocina separada','1,52 × 3,95 m'],['Balcón','6,05 × 1,90 m']]},
 V:{n:'1 dormitorio con vestidor',a:'2 ambientes',d:1,m:'78',pl:['Cv'],s:'Al frente, sobre calle 45',l:[['Living comedor','4,10 × 5,17 m'],['Dormitorio','3,85 × 3,70 m'],['Vestidor','1,90 m de ancho'],['Cocina separada','1,52 × 3,95 m'],['Balcón','6,05 × 1,90 m'],['Toilette y baño','sí']]},
 X:{n:'Dúplex de 3 dormitorios',a:'4 ambientes, pisos 8 y 9',d:3,m:'285',pl:['X1','X2'],s:'En la esquina, con terraza propia en el piso 9',l:[['Dormitorio principal','con baño en suite'],['Otros dormitorios','2'],['Terraza','5,65 m de ancho'],['Quincho privado','con parrilla'],['Hidromasaje','exterior'],['Lavadero','cubierto']]}};
const tipo=(k,u)=>k<8?'ABCD'[u]:u===0?'X':u===2?'V':u===3?'D':null;
const nom=(k,u)=>tipo(k,u)==='X'?'Dúplex 8º A':k+'º '+'ABCD'[u];
const mc=$('#mapa'),mx=mc.getContext('2d'),glo=$('#glo'),piso=$('#piso'),us=$('#us'),det=$('#det');
const OX=72,OY=196,MW=680,MH=730;let ids=null,base=null,k0=4,u0=1,fil=0,sob=null;
for(let k=9;k>0;k--)piso.add(new Option(k+'º',k));
const par=i=>i?[((i-1)>>2)+1,(i-1)&3]:null;
function igual(a,b){if(!a||!b)return false;const x=tipo(...a)==='X',y=tipo(...b)==='X';return x||y?x&&y:a[0]===b[0]&&a[1]===b[1]}
function fachada(){if(!ids)return;const im=new ImageData(new Uint8ClampedArray(base.data),MW,MH),d=im.data,S=[];
  for(let i=0;i<37;i++){const q=par(i);let s=0;if(q&&tipo(...q)){const e=igual(q,[k0,u0]),o=igual(q,sob),f=!fil||TI[tipo(...q)].d===fil;s=e?3:o?2:f?1:0}S.push(s)}
  for(let j=0,p=0;p<ids.length;p++,j+=4){const c=S[ids[p]];if(!ids[p]){d[j]*=.5;d[j+1]*=.55;d[j+2]*=.62;continue}
    const bo=c>1&&(S[ids[p-1]]!==c||S[ids[p+1]]!==c||S[ids[p-MW]]!==c||S[ids[p+MW]]!==c||S[ids[p-2]]!==c||S[ids[p+2*MW]]!==c);
    if(bo){d[j]=255;d[j+1]=255;d[j+2]=255}else if(c===3){d[j]=d[j]*.72+92;d[j+1]=d[j+1]*.6+12;d[j+2]=d[j+2]*.68+44}else if(c===2){d[j]=d[j]*.9+46;d[j+1]=d[j+1]*.9+30;d[j+2]=d[j+2]*.9+20}else if(c===1){const g=fil?1.08:.86;d[j]*=g;d[j+1]*=g;d[j+2]*=g}else{d[j]*=.34;d[j+1]*=.38;d[j+2]*=.45}}
  mx.putImageData(im,0,0)}
function ficha(){const t=TI[tipo(k0,u0)],n=nom(k0,u0),X=tipo(k0,u0)==='X';piso.value=k0;
  us.innerHTML=[0,1,2,3].filter(u=>tipo(k0,u)).map(u=>`<button type="button" data-u="${u}" aria-pressed="${u===u0}">${'ABCD'[u]}</button>`).join('');
  det.innerHTML=`<h3>${n}. ${t.n}</h3><p class="m2"><b>${t.m} m²</b> totales, ${t.a}. ${t.s}.</p><div class="cu${X?" x":""}"><div class="pls">${t.pl.map((p,i)=>`<img src="img/pl_${p}.webp" alt="Plano de ${n}${X?i?', piso 9 con terraza':', piso 8':''}">`).join('')}</div><ul>${t.l.map(([a,b])=>`<li>${a}<b>${b}</b></li>`).join('')}</ul></div><a class="bt" target="_blank" rel="noopener" href="${wa(`Hola, vi el ${n} de Altos 15 (${t.n.toLowerCase()}, ${t.m} m²). ¿Está disponible? Me gustaría saber el precio y la forma de pago.`)}">Consultar por el ${n}</a><p class="dis">El precio y la disponibilidad te los confirma Altos Construye por WhatsApp.</p>`;fachada()}
function elige(k,u){if(!tipo(k,u))u=0;if(tipo(k,u)==='X')k=k;k0=k;u0=u;ficha()}
piso.onchange=()=>elige(+piso.value,u0);us.onclick=e=>{const b=e.target.closest('button');if(b){const u=+b.dataset.u;elige(k0,u);us.querySelector(`[data-u="${u}"]`).focus()}};
$('#fil').onclick=e=>{const b=e.target.closest('button');if(!b)return;fil=+b.dataset.d;for(const x of D.querySelectorAll('#fil button'))x.setAttribute('aria-pressed',x===b);
  if(fil&&TI[tipo(k0,u0)].d!==fil){const q=fil===3?[8,0]:fil===2?[Math.min(k0,7),1]:[k0,2];elige(...q)}else fachada()};
function donde(e){if(!ids)return null;const r=mc.getBoundingClientRect(),s=Math.max(r.width/MW,r.height/MH),x=Math.round((e.clientX-r.left-(r.width-MW*s)/2)/s),y=Math.round((e.clientY-r.top-(r.height-MH*s)/2)/s);if(x<0||y<0||x>=MW||y>=MH)return null;const q=par(ids[y*MW+x]);return q&&tipo(...q)?q:null}
mc.addEventListener('pointermove',e=>{if(e.pointerType==='touch')return;const q=donde(e);if(q){glo.hidden=false;glo.textContent=nom(...q)+', '+TI[tipo(...q)].m+' m²';const r=mc.getBoundingClientRect();glo.style.transform=`translate(${Math.min(e.clientX-r.left+14,r.width-170)}px,${Math.max(4,e.clientY-r.top-38)}px)`}else glo.hidden=true;if(String(q)!==String(sob)){sob=q;fachada()}});
mc.addEventListener('pointerleave',()=>{glo.hidden=true;sob=null;fachada()});
mc.addEventListener('click',e=>{const q=donde(e);if(q){elige(...q);if(innerWidth<=760){glo.hidden=false;glo.textContent=nom(...q)+', '+TI[tipo(...q)].m+' m²';const r=mc.getBoundingClientRect();glo.style.transform=`translate(${cl(e.clientX-r.left-60,6,r.width-170)}px,${Math.max(6,e.clientY-r.top-52)}px)`}}});
ficha();
Promise.all([carga('img/final_m.webp'),carga('img/unidades.png')]).then(([a,b])=>{const c=D.createElement('canvas');c.width=764;c.height=998;const x=c.getContext('2d',{willReadFrequently:true});x.drawImage(a,0,0,764,998);base=x.getImageData(OX,OY,MW,MH);x.drawImage(b,0,0);const d=x.getImageData(OX,OY,MW,MH).data;ids=new Uint8Array(MW*MH);for(let i=0;i<ids.length;i++)ids[i]=Math.round(d[i*4]/6);fachada()});
$('#fo').onsubmit=e=>{e.preventDefault();const n=$('#no').value.trim();open(wa(`Hola${n?', soy '+n:''}. Quiero visitar Altos 15. Busco: ${$('#bu').value.toLowerCase()}. Puedo ir: ${$('#cu').value.toLowerCase()}.`),'_blank','noopener')};
window.__altos={donde,estado:()=>({k0,u0,fil,listo,act})};
})();
