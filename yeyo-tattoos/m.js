(()=>{const $=s=>document.querySelector(s),mov=document.documentElement.classList.contains('mov');
/* ---------- portada: el tatuaje separado en tintas ---------- */
const T=[['Negro','#17171b','Sin negro no hay mirada ni barba: se pierde el retrato.'],['Rojo','#d2412b','Sin rojo la cara queda sin sangre.'],['Amarillo','#ffb912','Sin amarillo se va el cuello de la camiseta.'],['Azul','#1565a8','Sin azul ya no sabés de qué cuadro es.'],['Blanco','#f3f3ee','Sin blanco se apaga el brillo de la piel.']];
const on=[1,1,1,1,1],t=mov?[0,0,0,0,0]:[1,1,1,1,1];let pinta=()=>{};
$('#tin').innerHTML=T.map((x,i)=>`<button type="button" class="fr" aria-pressed="true"><svg viewBox="0 0 44 84" aria-hidden="true"><path d="M19 1h6l4 24H15z" fill="${x[1]}" stroke="#f4f6f6" stroke-width="1.5"/><path d="M12 25h20v7H12z" fill="#f4f6f6"/><path d="M5 40q0-7 8-7h18q8 0 8 7v40q0 3-3 3H8q-3 0-3-3z" fill="#1b2452"/><path class="liq" d="M5 40q0-7 8-7h18q8 0 8 7v40q0 3-3 3H8q-3 0-3-3z" fill="${x[1]}"/><path d="M5 40q0-7 8-7h18q8 0 8 7v40q0 3-3 3H8q-3 0-3-3z" fill="none" stroke="#f4f6f6" stroke-width="1.5"/></svg>${x[0]}</button>`).join('');
document.querySelectorAll('.fr').forEach((b,i)=>b.onclick=()=>{on[i]^=1;b.setAttribute('aria-pressed',!!on[i]);const f=on.filter(x=>!x).length;$('#pista').textContent=!f?'Ahí está de nuevo, completo.':f===5?'Piel sin tatuar. Ahora ponele las tintas vos.':on[i]?'Volvió el '+T[i][0].toLowerCase()+'.':T[i][2];pinta()});
const carga=s=>new Promise((o,n)=>{const i=new Image;i.onload=()=>o(i);i.onerror=n;i.src=s});
const piel=carga('img/piel.webp');
(async()=>{const c=$('#gl'),g=c.getContext('webgl',{premultipliedAlpha:false,preserveDrawingBuffer:true});if(!g)return $('#tin').hidden=$('#pista').hidden=true;
const im=await Promise.all([carga('img/foto.webp'),piel,carga('img/m1.webp'),carga('img/m2.webp')]);
const sh=(k,s)=>{const o=g.createShader(k);g.shaderSource(o,s);g.compileShader(o);return o},P=g.createProgram();
g.attachShader(P,sh(g.VERTEX_SHADER,'attribute vec2 p;varying vec2 u;void main(){u=vec2(p.x*.5+.5,.5-p.y*.5);gl_Position=vec4(p,0.,1.);}'));
g.attachShader(P,sh(g.FRAGMENT_SHADER,`precision mediump float;varying vec2 u;uniform sampler2D f,s,a,b;uniform float t[5];
float h(vec2 p){vec3 q=fract(vec3(p.xyx)*.1031);q+=dot(q,q.yzx+33.33);return fract((q.x+q.y)*q.z);}
float w(float k,float n){return smoothstep(0.,1.,clamp((k*1.5-n)/.5,0.,1.));}
void main(){vec3 F=texture2D(f,u).rgb,S=texture2D(s,u).rgb,A=texture2D(a,u).rgb,B=texture2D(b,u).rgb;
float n=.42*h(floor(u*360.))+.58*u.y;vec3 o=S+(F-S)*(A.r*w(t[0],n)+B.r*w(t[1],n)+A.g*w(t[2],n)+A.b*w(t[3],n)+B.g*w(t[4],n)+B.b*t[0]*t[1]*t[2]*t[3]*t[4]);
float q=t[0]*t[1]*t[2]*t[3]*t[4];gl_FragColor=vec4(mix(o,F,smoothstep(.9,1.,q)),1.);}`));
g.linkProgram(P);if(!g.getProgramParameter(P,g.LINK_STATUS))return $('#tin').hidden=$('#pista').hidden=true;g.useProgram(P);
g.bindBuffer(g.ARRAY_BUFFER,g.createBuffer());g.bufferData(g.ARRAY_BUFFER,new Float32Array([-1,-1,1,-1,-1,1,1,1]),g.STATIC_DRAW);g.enableVertexAttribArray(0);g.bindAttribLocation(P,0,'p');g.vertexAttribPointer(g.getAttribLocation(P,'p'),2,g.FLOAT,false,0,0);
im.forEach((x,i)=>{g.activeTexture(g.TEXTURE0+i);g.bindTexture(g.TEXTURE_2D,g.createTexture());g.texImage2D(g.TEXTURE_2D,0,g.RGB,g.RGB,g.UNSIGNED_BYTE,x);for(const k of[g.TEXTURE_WRAP_S,g.TEXTURE_WRAP_T])g.texParameteri(g.TEXTURE_2D,k,g.CLAMP_TO_EDGE);g.texParameteri(g.TEXTURE_2D,g.TEXTURE_MIN_FILTER,g.LINEAR);g.uniform1i(g.getUniformLocation(P,'fsab'[i]),i)});
const U=g.getUniformLocation(P,'t[0]'),d=()=>{g.uniform1fv(U,t);g.drawArrays(g.TRIANGLE_STRIP,0,4)};
let r=0,a0=0,ini=mov?performance.now()+500:0;const paso=n=>{const e=Math.min(50,n-a0||16);a0=n;let v=0;for(let i=0;i<5;i++){if(ini&&n<ini+i*620){v=1;continue}const k=(on[i]?1:-1)*e/(ini?1150:850);const y=mov?Math.max(0,Math.min(1,t[i]+k)):on[i];if(y!==t[i]){t[i]=y;v=1}}d();if(v)r=requestAnimationFrame(paso);else{r=0;ini=0}};
pinta=()=>{if(!r){a0=performance.now();r=requestAnimationFrame(paso)}};d();document.documentElement.classList.add('gl');pinta()})().catch(()=>{$('#tin').hidden=$('#pista').hidden=true});
/* ---------- acercarse a un tatuaje ---------- */
document.querySelectorAll('.zo').forEach(z=>{let m=0,b=0;const p=e=>{const r=z.getBoundingClientRect();z.style.setProperty('--x',Math.max(0,Math.min(100,(e.clientX-r.left)/r.width*100))+'%');z.style.setProperty('--y',Math.max(0,Math.min(100,(e.clientY-r.top)/r.height*100))+'%')};
z.onpointerdown=e=>{b=1;m=0;z._x=e.clientX;z._y=e.clientY;if(z.classList.contains('on')&&e.pointerType!=='mouse')z.setPointerCapture(e.pointerId)};z.onpointermove=e=>{if(b&&Math.hypot(e.clientX-z._x,e.clientY-z._y)>8)m=1;if(z.classList.contains('on')&&(e.pointerType==='mouse'||b))p(e)};z.onpointerup=()=>{b=0};
z.onclick=e=>{if(m){m=0;return}if(e.detail&&!z.classList.contains('on'))p(e);z.classList.toggle('on')};z.onblur=()=>z.classList.remove('on')});
/* ---------- probá tu foto ---------- */
const C=$('#pc'),x=C.getContext('2d'),N=900,Q={x:215,y:120,w:480,h:640};let F=null,S=null,ej=true,z=1,ox=0,oy=0,modo='color',med=null;
const lim=()=>{const k=Math.max(Q.w/F.width,Q.h/F.height)*z,w=Q.w/k,h=Q.h/k;ox=Math.max(0,Math.min(F.width-w,ox));oy=Math.max(0,Math.min(F.height-h,oy));return{w,h}};
const mk=(w,h)=>{const c=document.createElement('canvas');c.width=w;c.height=h;return c};
const mas=mk(Q.w,Q.h),mx=mas.getContext('2d');{mx.filter='blur(16px)';mx.fillStyle='#000';mx.beginPath();mx.ellipse(Q.w/2,Q.h/2,Q.w/2-34,Q.h/2-34,0,0,7);mx.fill();
 if(mx.filter===undefined||mx.filter==='none'){mx.clearRect(0,0,Q.w,Q.h);mx.save();mx.translate(Q.w/2,Q.h/2);mx.scale(Q.w/2,Q.h/2);const g=mx.createRadialGradient(0,0,.8,0,0,1);g.addColorStop(0,'#000');g.addColorStop(1,'#0000');mx.fillStyle=g;mx.fillRect(-1,-1,2,2);mx.restore()}}
const cap=mk(Q.w,Q.h),cx=cap.getContext('2d',{willReadFrequently:true});
function dib(){if(!S)return;x.globalCompositeOperation='source-over';x.drawImage(S,0,0,N,N);if(!F)return;const q=lim();cx.globalCompositeOperation='source-over';cx.clearRect(0,0,Q.w,Q.h);cx.drawImage(F,ox,oy,q.w,q.h,0,0,Q.w,Q.h);
 const d=cx.getImageData(0,0,Q.w,Q.h),p=d.data;/* la tinta sobre piel: nunca más clara que el papel, un poco más de contraste */
 for(let i=0;i<p.length;i+=4){let r=p[i],g=p[i+1],b=p[i+2];if(modo==='gris')r=g=b=.3*r+.59*g+.11*b;const s=v=>{v/=255;v=v+(v*v*(3-2*v)-v)*.35;return 34+221*Math.min(1,v*1.1)};p[i]=s(r);p[i+1]=s(g);p[i+2]=s(b)}
 cx.putImageData(d,0,0);cx.globalCompositeOperation='destination-in';cx.drawImage(mas,0,0);x.globalCompositeOperation='multiply';x.drawImage(cap,Q.x,Q.y);x.globalCompositeOperation='source-over';/* y algo de la foto encima, porque la tinta también tapa */x.globalAlpha=.5;x.drawImage(cap,Q.x,Q.y);x.globalAlpha=1}
function medir(){if(!F)return;const q=lim(),W=300,H=400,c=mk(W,H),k=c.getContext('2d');k.imageSmoothingQuality='high';k.drawImage(F,ox,oy,q.w,q.h,0,0,W,H);const p=k.getImageData(0,0,W,H).data,l=new Float32Array(W*H),hi=new Uint32Array(256);let lo=0,al=0;
 for(let i=0;i<l.length;i++){const v=.3*p[i*4]+.59*p[i*4+1]+.11*p[i*4+2];l[i]=v;hi[v|0]++;if(v<10)lo++;if(v>249)al++}
 const pc=f=>{let s=0;for(let i=0;i<256;i++){s+=hi[i];if(s>=f*l.length)return i}return 255},a=pc(.05),b=pc(.95),med5=pc(.5),con=b-a;
 /* foco: los bordes más marcados de la zona central, en relación al contraste */
 const g=[];for(let y=50;y<350;y++)for(let X=40;X<260;X++){const i=y*W+X;g.push(Math.abs(4*l[i]-l[i-1]-l[i+1]-l[i-W]-l[i+W]))}g.sort((m,n)=>m-n);const foco=g[g.length*.97|0]/Math.max(30,con);
 const px=Math.round(q.w),n=v=>Math.max(.04,Math.min(1,v)),e=(v,m,b)=>v>=b?2:v>=m?1:0;
 const det=e(px,420,800),fo=e(foco,.13,.24),qu=(lo+al)/l.length,lz=(qu>.22||con<70||med5<38)?0:(qu>.1||con<110||med5<62||med5>205)?1:2;
 med={px,det,fo,lz,foco,qu,con,med5};
 const M=[['Detalle',n(px/1100),det,[`La cara tiene ${px} píxeles de ancho. Es poco: buscá la foto original, no una captura.`,`${px} píxeles de ancho. Alcanza justo.`,`${px} píxeles de ancho. Sobra detalle.`]],['Foco',n(foco/.36),fo,['Está movida o fuera de foco.','Un poco blanda. Si tenés otra más nítida, mandá esa.','Los rasgos se ven nítidos.']],['Luz',lz===2?.9:lz===1?.55:.2,lz,[con<70?'Muy pareja: faltan sombras que le den forma a la cara.':med5<38?'Muy oscura: se pierden los rasgos.':'Hay partes quemadas o negras sin información.',med5>205?'Algo clara, pero se puede trabajar.':'Un poco dura o apagada, pero se puede trabajar.','Buenas luces y sombras.']]];
 $('#ch').innerHTML=M.map(m=>`<li><span><b>${m[0]}</b><i style="--v:${m[1]*100}%;--c:${['#a72a17','#ffc21a','#0a1136'][m[2]]}"></i></span><span>${m[3][m[2]]}</span></li>`).join('');
 const mi=Math.min(det,fo,lz);med.v=mi;$('#ver').textContent=(ej?'Ejemplo: ':'')+(ej?['esta no serviría','esta serviría con lo justo','esta serviría'][mi]:['Mejor buscá otra foto','Sirve, con lo justo','Esta foto sirve'][mi])}
let tm;const todo=()=>{requestAnimationFrame(dib);clearTimeout(tm);tm=setTimeout(medir,120)};
const pon=(i,e)=>{const m=Math.min(1,3000/Math.max(i.width,i.height)),c=mk(Math.round(i.width*m),Math.round(i.height*m));c.getContext('2d').drawImage(i,0,0,c.width,c.height);F=c;ej=e;z=1;$('#zm').value=1;const q=lim();ox=(F.width-q.w)/2;oy=(F.height-q.h)*.3;dib();medir()};
$('#ar').onchange=async e=>{const f=e.target.files[0];if(!f)return;try{const u=URL.createObjectURL(f),i=await carga(u);pon(i,false);URL.revokeObjectURL(u);$('#art').textContent='Cambiar la foto';$('#ay').textContent='Arrastrá la foto hasta que la cara llene el espacio.'}catch{$('#ver').textContent='No pude abrir esa foto. Probá con una en JPG o PNG.';$('#ch').innerHTML=''}e.target.value=''};
$('#zm').oninput=e=>{if(!F)return;const a=lim(),mx=ox+a.w/2,my=oy+a.h/2;z=+e.target.value;const b=lim();ox=mx-b.w/2;oy=my-b.h/2;todo()};
let ag=null;C.onpointerdown=e=>{ag=[e.clientX,e.clientY];C.setPointerCapture(e.pointerId);C.classList.add('ag')};C.onpointermove=e=>{if(!ag||!F)return;const q=lim(),k=q.w/Q.w*N/C.clientWidth;ox-=(e.clientX-ag[0])*k;oy-=(e.clientY-ag[1])*k;ag=[e.clientX,e.clientY];todo()};C.onpointerup=C.onpointercancel=()=>{ag=null;C.classList.remove('ag')};
C.onkeydown=e=>{const d={ArrowLeft:[1,0],ArrowRight:[-1,0],ArrowUp:[0,1],ArrowDown:[0,-1]}[e.key];if(!d||!F)return;e.preventDefault();const q=lim();ox+=d[0]*q.w*.04;oy+=d[1]*q.h*.04;todo()};
$('#co').onclick=e=>{const b=e.target.closest('button');if(!b)return;modo=b.dataset.v;$('#co').querySelectorAll('button').forEach(k=>k.setAttribute('aria-pressed',k===b));dib()};
$('#cp').onclick=async e=>{const a=$('#al').value,w=$('#zo').value,s='Hola Yeyo, quiero tatuarme un retrato '+(modo==='gris'?'en negro y gris':'a color')+(w[0]==='T'?', todavía no sé en qué parte del cuerpo':({Pierna:' en la pierna',Brazo:' en el brazo',Antebrazo:' en el antebrazo',Pecho:' en el pecho',Espalda:' en la espalda'})[w])+(a[0]==='T'?'.':', de unos '+a+' de alto.')+(ej?' Te mando la foto por acá.':` Te mando la foto por acá, la cara tiene ${med.px} píxeles de ancho.`)+' ¿Cómo seguimos con el turno?';
 let ok=1;try{await navigator.clipboard.writeText(s)}catch{const t=document.createElement('textarea');t.value=s;document.body.append(t);t.select();ok=document.execCommand('copy');t.remove()}const b=e.target;b.textContent=ok?'Copiado, pegalo en el chat':'No se pudo copiar';setTimeout(()=>b.textContent='Copiar el pedido',2600)};
piel.then(async s=>{S=s;const i=await carga('img/messi-firma.webp');if(!F){pon(i,true);z=1.35;$('#zm').value=z;const q=lim();ox=(F.width-q.w)/2-10;oy=40;dib();medir();$('#ay').textContent='Este es un ejemplo, con un tatuaje de Yeyo. Subí tu foto y probala acá.'}});
})()
