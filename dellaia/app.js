const $=s=>document.querySelector(s),WA='https://wa.me/5493416436977?text=',quieto=matchMedia('(prefers-reduced-motion:reduce)').matches&&!/animada/.test(location.search);
document.querySelectorAll('[data-wa]').forEach(a=>{a.href=WA+encodeURIComponent(a.dataset.wa);a.target='_blank';a.rel='noopener'});
// departamentos. m: ancho del plano en metros, medido con la cama de 1,80 dibujada en cada uno
const D={41:{m:12.9,n:'Monoambiente de 41 m²',d:'Cocina con barra, lugar para el sillón y la cama, y salida a un patio propio.',e:'',p:'Está en el primer piso y su patio da al jardín de la pileta.',z:'465,442 758,442 758,521 465,521'},
45:{m:8,n:'1 dormitorio de 45 m²',d:'El dormitorio y el living salen los dos al patio.',e:'',p:'Está en el primer piso y su patio da al jardín de la pileta.',z:'590,267 758,267 758,410 590,410'},
54:{m:9.6,n:'1 dormitorio de 54 m²',d:'Tiene el patio más grande de los de un dormitorio.',e:'',p:'Está en el primer piso, con un patio interno.',z:'388,267 590,267 590,410 388,410'},
59:{m:14,n:'1 dormitorio de 59 m²',d:'Living comedor largo, cocina aparte y balcón a la calle.',e:'Escritura y posesión inmediata. Cochera opcional.',p:'Está al frente, sobre Alvear. Así queda en el primer piso, y hay uno en cada piso hasta el cuarto.',z:'7,379 155,379 155,444 310,444 310,521 7,521'},
87:{m:14.3,n:'2 dormitorios de 87 m²',d:'Baño, toilette, comedor para seis y balcones al frente y al contrafrente.',e:'Escritura y posesión inmediata. Cochera opcional.',p:'Está al frente, en los pisos 2, 3 y 4.'},
100:{m:16.5,n:'2 dormitorios de 100 m²',d:'Como el de 87, pero con un patio grande donde entra una mesa para cuatro.',e:'',p:'Está al frente, en el primer piso, y suma un patio propio atrás.',z:'7,267 386,267 386,410 310,410 310,442 156,442 156,377 7,377'},
137:{m:13.3,n:'3 dormitorios de 137 m²',d:'Tres baños, cocina con isla, lavadero y un balcón terraza al contrafrente.',e:'A estrenar. Cochera opcional.',p:'Está en los pisos 2, 3 y 4, del lado de la pileta.'}};
const pn=$('#pn');let sel;
function ver(k){const d=D[k];sel=k;document.querySelectorAll('.op button').forEach(b=>b.setAttribute('aria-pressed',b.dataset.k==k));
 const i=new Image;i.onload=()=>{if(sel!=k)return;pn.src=i.src;pn.width=i.naturalWidth;pn.height=i.naturalHeight;pn.style.width=d.m/17*100+'%';pn.style.height='auto';pn.alt='Plano: '+d.n;pn.style.opacity=1};pn.style.opacity=0;i.src='img/p'+k+'.webp';
 $('#no').textContent=d.n;$('#de').textContent=d.d;$('#es').textContent=d.e;$('#es').hidden=!d.e;$('#dn').textContent=d.p;$('#co').src='img/k'+k+'.webp';$('#co').alt='La cocina del departamento de '+k+' m², foto real';
 $('#zo').setAttribute('points',d.z||'');$('.ps div').hidden=!d.z;$('#wp').href=WA+encodeURIComponent('Hola, quiero información del departamento de '+k+' m² ('+d.n.split(' de ')[0].toLowerCase()+') en el Edificio Positano.');$('#wp').target='_blank';$('#wp').rel='noopener'}
document.querySelectorAll('.op button').forEach(b=>b.onclick=()=>ver(b.dataset.k));ver('59');
// agua: mueve solo los pixeles de la pileta, lo demas es la foto tal cual
(()=>{const fo=$('.fo'),c=fo.querySelector('canvas'),f=fo.querySelector('img'),g=c.getContext('webgl',{premultipliedAlpha:true,alpha:true,antialias:false});if(!g)return fo.classList.add('ya');
const N=8,sh=(t,s)=>{const o=g.createShader(t);g.shaderSource(o,s);g.compileShader(o);return o},P=g.createProgram();
g.attachShader(P,sh(g.VERTEX_SHADER,'attribute vec2 a;varying vec2 v;void main(){v=vec2(a.x*.5+.5,.5-a.y*.5);gl_Position=vec4(a,0,1);}'));
g.attachShader(P,sh(g.FRAGMENT_SHADER,`precision highp float;varying vec2 v;uniform sampler2D F,M;uniform float t;uniform vec3 o[${N}];
void main(){float m=v.y<.5926?0.:texture2D(M,vec2(v.x,(v.y-.5926)/.4074)).g;if(m<.02){gl_FragColor=vec4(0.);return;}
float s=mix(.34,1.25,clamp((v.y-.61)/.39,0.,1.));vec2 p=vec2((v.x-.42)*1.78/s,1.35/s);p.y*=2.1;
vec2 d=vec2(sin(p.y*23.+t*1.5+sin(p.x*9.+t*.7)*1.3)+.6*sin(p.x*31.-t*1.9+p.y*14.),cos(p.x*19.+t*1.2+sin(p.y*12.-t*.9)*1.4)+.6*sin((p.x+p.y)*27.+t*1.7))*.00115*s;float b=0.;
for(int i=0;i<${N};i++){float e=t-o[i].z;if(e<0.||e>3.2)continue;vec2 q=(v-o[i].xy)*vec2(1.78,2.7)/s;float r=length(q),w=r-e*.17;float h=sin(w*95.)*exp(-w*w*330.)*exp(-e*1.05)*smoothstep(0.,.12,e);d+=(q/(r+.0008))*h*.0075*s*vec2(.56,.37);b+=h;}
vec3 k=texture2D(F,v+d).rgb+b*.17+max(b,0.)*max(b,0.)*.12;gl_FragColor=vec4(clamp(k,0.,1.)*m,m);}`));
g.linkProgram(P);if(!g.getProgramParameter(P,g.LINK_STATUS))return fo.classList.add('ya');g.useProgram(P);
g.bindBuffer(g.ARRAY_BUFFER,g.createBuffer());g.bufferData(g.ARRAY_BUFFER,new Float32Array([-1,-1,1,-1,-1,1,1,1]),g.STATIC_DRAW);g.enableVertexAttribArray(0);g.bindAttribLocation(P,0,'a');const l=g.getAttribLocation(P,'a');g.enableVertexAttribArray(l);g.vertexAttribPointer(l,2,g.FLOAT,false,0,0);
const U=n=>g.getUniformLocation(P,n),tx=(im,i)=>{g.activeTexture(g.TEXTURE0+i);g.bindTexture(g.TEXTURE_2D,g.createTexture());for(const[k,x]of[[g.TEXTURE_WRAP_S,g.CLAMP_TO_EDGE],[g.TEXTURE_WRAP_T,g.CLAMP_TO_EDGE],[g.TEXTURE_MIN_FILTER,g.LINEAR],[g.TEXTURE_MAG_FILTER,g.LINEAR]])g.texParameteri(g.TEXTURE_2D,k,x);g.texImage2D(g.TEXTURE_2D,0,g.RGB,g.RGB,g.UNSIGNED_BYTE,im)};
const O=new Float32Array(N*3).fill(-99),T=()=>performance.now()/1000;let n=0,vis=true,va=false,hasta=0,ult=0,auto=1.2,lx=0,ly=0;
const gota=(x,y)=>{O.set([x,y,T()],n*3);n=(n+1)%N;hasta=T()+3.3;if(!va){va=true;requestAnimationFrame(paso)}};
function paso(){const t=T();if(!vis||(quieto&&t>hasta)){va=false;if(quieto)g.clear(g.COLOR_BUFFER_BIT);return}
 if(!quieto&&t>auto){const q=[[.62,.86],[.44,.66],[.74,.83],[.55,.7],[.36,.91]][Math.random()*5|0];O.set([q[0],q[1],t],n*3);n=(n+1)%N;auto=t+2.6}
 g.uniform1f(U('t'),t);g.uniform3fv(U('o[0]'),O);g.drawArrays(g.TRIANGLE_STRIP,0,4);requestAnimationFrame(paso)}
const pos=e=>{const r=f.getBoundingClientRect(),s=Math.max(r.width/1920,r.height/1080),[px,py]=getComputedStyle(f).objectPosition.split(' ').map(x=>parseFloat(x)/100);return[(e.clientX-r.left-(r.width-1920*s)*px)/1920/s,(e.clientY-r.top-(r.height-1080*s)*py)/1080/s]};
const toca=(e,fz)=>{const[x,y]=pos(e);if(y<.61||x<.26)return;if(!fz&&(T()-ult<.09||Math.hypot(x-lx,y-ly)<.022))return;ult=T();lx=x;ly=y;gota(x,y);fo.classList.add('ya')};
const m=new Image;m.onload=()=>f.decode().catch(()=>0).then(()=>{g.viewport(0,0,1920,1080);g.enable(g.SCISSOR_TEST);g.scissor(0,0,1920,440);tx(f,0);tx(m,1);g.uniform1i(U('F'),0);g.uniform1i(U('M'),1);auto=T()+.8;
 fo.addEventListener('pointerdown',e=>toca(e,1));fo.addEventListener('pointermove',e=>toca(e));fo.addEventListener('touchmove',e=>toca(e.touches[0]),{passive:true});
 new IntersectionObserver(a=>{vis=a[0].isIntersecting;if(vis&&!va&&!quieto){va=true;paso()}}).observe(fo)});m.src='img/agua.webp'})();
