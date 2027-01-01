const $=i=>document.getElementById(i),R=document.documentElement,mov=R.classList.contains('mov'),cl=(x,a=0,b=1)=>Math.min(b,Math.max(a,x)),sec=$('inicio'),im=$('est'),cv=$('c');
// la pintura terminada, revelada por capas: agua y manchas, color, oscuros
const FS=`precision highp float;varying vec2 v;uniform sampler2D I,B;uniform float t,T;
float h(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}
float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+1.),f.x),f.y);}
float fb(vec2 p){float s=0.,a=.5;for(int i=0;i<5;i++){s+=a*n(p);p=p*2.03+7.1;a*=.5;}return s;}
void main(){vec2 u=v,q=vec2(u.x,u.y*1.433);float w=fb(q*3.2),w2=fb(q*9.+3.);
float d=9.;for(int i=0;i<6;i++){float k=float(i);vec2 c=vec2(.16+.68*fract(k*.618+.12),.32+.92*fract(k*.371+.3));d=min(d,length(q-c)*(1.+.25*sin(k*5.))+k*.055);}
d+=(w-.5)*.62+(w2-.5)*.2;
float r=t*3.1-.08,m=smoothstep(0.,.05,r-d),borde=smoothstep(.0,.03,r-d)*(1.-smoothstep(.03,.15,r-d));
vec3 D=1.-texture2D(I,u).rgb,S=1.-texture2D(B,u).rgb;
float a=smoothstep(.27,.72,t+(w-.5)*.2),o=smoothstep(.68,.9,t+(w2-.5)*.24);
vec3 lava=S*(.5+.35*w2);float mx=max(D.r,max(D.g,D.b));float mi=min(D.r,min(D.g,D.b));
vec3 col=D*min(1.,(.34+.3*w)/max(mi,.001));col=mix(lava,col,a);col=mix(col,D,o);
col*=m;col+=S*borde*.5*(1.-o);float e=smoothstep(.0,.13,u.x+(w2-.5)*.12-.02);if(T>.5)e*=smoothstep(.0,.13,1.-u.x+(w2-.5)*.12-.02);col*=e;
gl_FragColor=vec4(1.-col,1.);}`;
let gl,ut,uT;const ini=()=>{gl=cv.getContext('webgl',{alpha:false,antialias:false});if(!gl)return false;const s=(t,c)=>{const x=gl.createShader(t);gl.shaderSource(x,c);gl.compileShader(x);if(!gl.getShaderParameter(x,gl.COMPILE_STATUS))console.warn(gl.getShaderInfoLog(x));return x},p=gl.createProgram();gl.attachShader(p,s(gl.VERTEX_SHADER,'attribute vec2 a;varying vec2 v;void main(){v=a*vec2(.5,-.5)+.5;gl_Position=vec4(a,0,1);}'));gl.attachShader(p,s(gl.FRAGMENT_SHADER,FS));gl.linkProgram(p);if(!gl.getProgramParameter(p,gl.LINK_STATUS))return false;gl.useProgram(p);gl.bindBuffer(gl.ARRAY_BUFFER,gl.createBuffer());gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),gl.STATIC_DRAW);gl.enableVertexAttribArray(0);gl.bindAttribLocation(p,0,'a');gl.vertexAttribPointer(gl.getAttribLocation(p,'a'),2,gl.FLOAT,false,0,0);
 const tx=(k,src)=>{gl.activeTexture(gl.TEXTURE0+k);gl.bindTexture(gl.TEXTURE_2D,gl.createTexture());gl.texImage2D(gl.TEXTURE_2D,0,gl.RGB,gl.RGB,gl.UNSIGNED_BYTE,src);for(const[a,b]of[[gl.TEXTURE_MIN_FILTER,gl.LINEAR],[gl.TEXTURE_MAG_FILTER,gl.LINEAR],[gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE],[gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE]])gl.texParameteri(gl.TEXTURE_2D,a,b)};
 tx(0,im);const b=document.createElement('canvas');b.width=54;b.height=78;const x=b.getContext('2d');x.fillStyle='#fff';x.fillRect(0,0,54,78);x.filter='blur(1.6px)';x.drawImage(im,0,0,54,78);tx(1,b);gl.uniform1i(gl.getUniformLocation(p,'I'),0);gl.uniform1i(gl.getUniformLocation(p,'B'),1);ut=gl.getUniformLocation(p,'t');uT=gl.getUniformLocation(p,'T');return true};
let act=-1,obj=0,cur=-1,cor=0;const ver=()=>{if(!mov)return;const p=cl(scrollY/(sec.offsetHeight-innerHeight));obj=cl(.13+p*.93);const k=p<.1?0:p<.42?1:p<.74?2:3;$('t0').style.opacity=k?0:1;[1,2,3].forEach(i=>$('t'+i).classList.toggle('on',i==k));if(!cor){cor=1;requestAnimationFrame(dib)}};
const dib=()=>{if(cur<0)cur=0;cur+=(obj-cur)*.1;if(Math.abs(obj-cur)<.0008)cur=obj;if(gl){gl.uniform1f(ut,cur);gl.uniform1f(uT,innerWidth<821?1:0);gl.drawArrays(gl.TRIANGLES,0,3)}if(cur!=obj)requestAnimationFrame(dib);else cor=0};
const go=()=>{try{if(mov&&!ini())R.classList.add('nogl')}catch(e){R.classList.add('nogl')}ver()};im.complete&&im.naturalWidth?go():im.onload=go;addEventListener('scroll',ver,{passive:true});addEventListener('resize',ver);
const val=['una ilustración para mi marca','flores'],msj=()=>{$('msj').textContent=`Hola Carla! Quiero ${val[0]}, con ${val[1]}. Me contás cómo trabajás y los precios?`;$('aviso').textContent=''};
document.querySelectorAll('.bs button').forEach(b=>b.onclick=()=>{const q=b.parentNode;[...q.children].forEach(y=>y.setAttribute('aria-pressed',y==b));val[q.dataset.g]=b.dataset.v;msj()});msj();
$('ir').onclick=()=>{navigator.clipboard?.writeText($('msj').textContent).then(()=>$('aviso').textContent='Mensaje copiado. Pegalo en el chat de Instagram.',()=>$('aviso').textContent='Copiá el mensaje de arriba y pegalo en el chat.')};
