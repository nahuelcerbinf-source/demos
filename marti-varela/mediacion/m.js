const $=i=>document.getElementById(i),mov=document.documentElement.classList.contains('mov');
// archivo, título, autor, ancho/alto, pregunta para hacerle al grupo
const B=[['arnolfini','El matrimonio Arnolfini','Jan van Eyck, 1434',.731,'¿Quién está parado donde estamos nosotros?'],['gioconda','La Gioconda','Leonardo da Vinci, desde 1503',.671,'¿Cuándo fue la última vez que la miraron sin sacarle una foto?'],['judith','Judit y Holofernes','Artemisia Gentileschi',.785,'¿Dónde miran ellas mientras lo hacen?'],['friedrich','El caminante sobre el mar de nubes','Caspar David Friedrich, hacia 1817',.781,'¿Cambiaría algo si le viéramos la cara?'],['ola','La gran ola de Kanagawa','Katsushika Hokusai, hacia 1831',1.45,'¿Cuánto tardaron en ver los botes?'],['monet','Impresión, sol naciente','Claude Monet, 1872',1.285,'¿Qué hora es y cómo se dan cuenta?'],['bar','El bar del Folies-Bergère','Édouard Manet, 1882',1.339,'¿A quién atiende ella en el espejo?']];
let S=[],k=0;const dep=$('dep');
B.forEach((b,i)=>{const e=document.createElement('button');e.type='button';e.innerHTML=`<span class="m"><img src="../img/${b[0]}-c.webp" alt="" width="520" height="520"></span><span class="t"><b>${b[1]}</b><br>${b[2]}</span><span class="o"></span>`;e.onclick=()=>{const j=S.indexOf(i);if(j>-1)S.splice(j,1);else if(S.length<5)S.push(i);pin()};dep.append(e)});
const az=document.createElement('button');az.type='button';az.id='azar';az.textContent='Elegir por mí';dep.append(az);
const pin=()=>{[...dep.children].forEach((e,i)=>{if(e==az)return;const j=S.indexOf(i);e.setAttribute('aria-pressed',j>-1);if(j>-1)e.lastElementChild.textContent=j+1});$('cu').textContent=S.length+' de 5';$('colgar').disabled=S.length<5};
$('azar').onclick=()=>{const r=[...B.keys()].sort(()=>Math.random()-.5);S=S.concat(r.filter(x=>!S.includes(x))).slice(0,5);pin()};
// la sala: paredes en x=±R, se camina hacia -z
const R=430,AL=640,PASO=620,esc=$('esc'),mu=$('mu');let D=[];
// los planos se dibujan a un cuarto y se agrandan: entran en una sola baldosa de la placa y nunca quedan huecos
const pon=(c,w,h,t)=>{const d=document.createElement('div');if(c!='ob'){w/=4;h/=4;t+=' scale(4)'}d.className=c;d.style.cssText=`width:${w}px;height:${h}px;left:${-w/2}px;top:${-h/2}px;transform:${t}`;esc.append(d);return d};
const armar=()=>{esc.innerHTML='';D=[];if(gl){colgar();S.forEach((n,i)=>D.push({s:i%2?1:-1,z:-PASO*(i+.75)}));return}const L=PASO*5+900,z=-L/2+500;
 for(let i=0;i<5;i++){const l=L/5,q=500-l*(i+.5);pon('pared',l+1,AL,`translate3d(${-R}px,0,${q}px) rotateY(90deg)`);pon('pared',l+1,AL,`translate3d(${R}px,0,${q}px) rotateY(-90deg)`);pon('piso',R*2,l+1,`translate3d(0,${AL/2}px,${q}px) rotateX(90deg)`);pon('techo',R*2,l+1,`translate3d(0,${-AL/2}px,${q}px) rotateX(-90deg)`)}
 pon('fondo',R*2,AL,`translate3d(0,0,${500-L}px)`);pon('fondo',R*2,AL,'translate3d(0,0,500px) rotateY(180deg)');
 S.forEach((n,i)=>{const b=B[n],a=b[3],h=a>1?300:330,w=h*a,s=i%2?1:-1,zz=-PASO*(i+.75);pon('luz',w+220,h+200,`translate3d(${s*(R-2)}px,-20px,${zz}px) rotateY(${-s*90}deg)`);const d=pon('ob',w+22,h+22,`translate3d(${s*(R-8)}px,-10px,${zz}px) rotateY(${-s*90}deg)`);d.innerHTML=`<img src="../img/${b[0]}-g.webp" alt="${b[1]}">`;D.push({s,z:zz})})};

// sala en la placa de video: cada píxel tira un rayo contra la caja, los cuadros y el reflejo del piso
const cv=document.createElement('canvas'),gl=cv.getContext('webgl',{antialias:false}),U={};cv.setAttribute('aria-hidden','true');
const FS=`#extension GL_OES_standard_derivatives:enable
precision highp float;uniform vec2 S;uniform float p,L;uniform vec3 C;uniform float y;uniform vec4 O[5];uniform sampler2D T0,T1,T2,T3,T4;
const float R=430.,A=320.;
float h(float x){return fract(sin(x*91.7)*4375.5);}
vec3 tx(int i,vec2 u){return i==0?texture2D(T0,u).rgb:i==1?texture2D(T1,u).rgb:i==2?texture2D(T2,u).rgb:i==3?texture2D(T3,u).rgb:texture2D(T4,u).rgb;}
vec3 pared(vec3 q,float s,float e){vec3 c=vec3(.47,.185,.155)*(.62+.38*smoothstep(A,-A*.3,q.y));c*=mix(.72,1.,smoothstep(-A,-A*.5,q.y));
if(q.y>A-26.)c=vec3(.2,.07,.06)+.05*step(q.y,A-23.);
for(int i=0;i<5;i++){vec4 o=O[i];if(o.x*s<0.)continue;vec2 d=vec2((q.z-o.y)*s,q.y+10.);
c+=vec3(.34,.22,.12)*exp(-dot(d*vec2(1.,.8),d*vec2(1.,.8))/42000.)*.75;
vec2 k=abs(d-vec2(0.,14.))-o.zw-12.;c*=1.-.55*smoothstep(34.,-10.,max(k.x,k.y));
vec2 f=abs(d)-o.zw;float m=max(f.x,f.y);float fr=smoothstep(13.+e,13.,m);
vec3 g=mix(vec3(.66,.47,.2),vec3(.36,.23,.08),f.x>f.y?(d.x>0.?.75:.25):(d.y>0.?.9:.0));g*=.78+.4*smoothstep(0.,6.,m)*smoothstep(13.,7.,m);
c=mix(c,g,fr);if(m<e)c=mix(c,tx(i,d/(o.zw*2.)+.5)*1.02,smoothstep(e,0.,m));}
return c;}
vec3 ve(vec3 o,vec3 r,float px,out vec3 q,out float k){vec3 v=1./(abs(r)+1e-5);float tz=r.z>0.?(480.-o.z)*v.z:(o.z+L)*v.z,tX=(R-o.x*sign(r.x))*v.x,ty=(A-o.y*sign(r.y))*v.y,t=min(tz,min(tX,ty));q=o+r*t;float e=max(.6,t*px);vec3 c;k=0.;
if(t==tX)c=pared(q,sign(r.x),e);
else if(t==tz)c=vec3(.52,.21,.175)*(1.-.45*length(q.xy/vec2(R*1.5,A*1.5)));
else if(r.y<0.){c=vec3(.93,.87,.79)*(.8+.2*smoothstep(R,0.,abs(q.x)));c=mix(c,vec3(1.,.98,.93)*1.08,smoothstep(20.+e,20.,abs(q.x)));}
else{float b=floor(q.x/62.),z=q.z/300.+h(b)*3.;c=mix(vec3(.5,.33,.19),vec3(.66,.45,.26),h(b+floor(z)*7.3));float ju=min(abs(fract(q.x/62.)-.5)*-62.+31.,(.5-abs(fract(z)-.5))*300.);c*=mix(1.,.55,smoothstep(1.2+e,.2,ju)*min(1.,2.5/e));c*=.66+.34*smoothstep(R,R*.35,abs(q.x));k=1.;}
return c;}
void main(){vec2 x=vec2(gl_FragCoord.x-S.x*.5,S.y*.48-gl_FragCoord.y);float a=cos(y),b=sin(y);vec3 r=vec3(x.x*a+p*b,x.y,x.x*b-p*a),q;r=normalize(r);float k;vec3 o=vec3(C.x,0.,C.z);vec3 c=ve(o,r,1./p,q,k);
if(k>.5){vec3 q2;float k2;vec3 z=vec3(r.x,-r.y,r.z);vec3 l=ve(vec3(q.x,A-.5,q.z),z,2.6/p,q2,k2);c=mix(c,l,.1+.34*pow(1.-abs(r.y),3.));}
gl_FragColor=vec4(c,1.);}`;
if(gl){gl.getExtension('OES_standard_derivatives');const sh=(k,t)=>{const o=gl.createShader(k);gl.shaderSource(o,t);gl.compileShader(o);if(!gl.getShaderParameter(o,gl.COMPILE_STATUS))console.warn(gl.getShaderInfoLog(o));return o},P=gl.createProgram();gl.attachShader(P,sh(gl.VERTEX_SHADER,'attribute vec2 a;void main(){gl_Position=vec4(a,0,1);}'));gl.attachShader(P,sh(gl.FRAGMENT_SHADER,FS));gl.linkProgram(P);gl.useProgram(P);gl.bindBuffer(gl.ARRAY_BUFFER,gl.createBuffer());gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),gl.STATIC_DRAW);const q=gl.getAttribLocation(P,'a');gl.enableVertexAttribArray(q);gl.vertexAttribPointer(q,2,gl.FLOAT,false,0,0);['S','p','L','C','y','O','T0','T1','T2','T3','T4'].forEach(k=>U[k]=gl.getUniformLocation(P,k));[0,1,2,3,4].forEach(i=>gl.uniform1i(U['T'+i],i));esc.remove();mu.style.perspective='none';mu.append(cv)}
const TX=[];let sucio=0;const colgar=()=>{const L=PASO*5+400,o=[];S.forEach((n,i)=>{const b=B[n],h=b[3]>1?300:330;o.push(i%2?1:-1,-PASO*(i+.75),h*b[3]/2,h/2);gl.activeTexture(gl.TEXTURE0+i);TX[i]=TX[i]||gl.createTexture();gl.bindTexture(gl.TEXTURE_2D,TX[i]);gl.texImage2D(gl.TEXTURE_2D,0,gl.RGB,1,1,0,gl.RGB,gl.UNSIGNED_BYTE,new Uint8Array([70,40,34]));const im=new Image(),u=i;im.onload=()=>{if(S[u]!=n)return;const c=document.createElement('canvas');c.width=c.height=1024;c.getContext('2d').drawImage(im,0,0,1024,1024);gl.activeTexture(gl.TEXTURE0+u);gl.texImage2D(gl.TEXTURE_2D,0,gl.RGB,gl.RGB,gl.UNSIGNED_BYTE,c);gl.generateMipmap(gl.TEXTURE_2D);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.LINEAR_MIPMAP_LINEAR);const x=gl.getExtension('EXT_texture_filter_anisotropic');if(x)gl.texParameterf(gl.TEXTURE_2D,x.TEXTURE_MAX_ANISOTROPY_EXT,8);pinta()};im.src=`../img/${b[0]}-g.webp`;gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.LINEAR);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE)});gl.uniform4fv(U.O,new Float32Array(o));gl.uniform1f(U.L,L)};
let C={x:0,z:420,y:0},raf=0;
const pinta=()=>{const p=parseFloat(mu.style.getPropertyValue('--p'));if(gl){const d=Math.min(1.75,devicePixelRatio||1),w=Math.round(mu.clientWidth*d),h=Math.round(mu.clientHeight*d);if(cv.width!=w||cv.height!=h){cv.width=w;cv.height=h;gl.viewport(0,0,w,h)}gl.uniform2f(U.S,w,h);gl.uniform1f(U.p,p*d);gl.uniform3f(U.C,C.x,0,C.z);gl.uniform1f(U.y,C.y*Math.PI/180);gl.drawArrays(gl.TRIANGLES,0,3);return}esc.style.transform=`translateZ(${p}px) rotateY(${C.y}deg) translate3d(${-C.x}px,0,${-C.z}px)`};
const meta=()=>{const d=D[k];if(!d)return{x:0,z:D[4].z-330,y:180};const ch=mu.clientWidth<700;return{x:-d.s*(ch?210:190),z:d.z+(ch?0:60),y:d.s*(ch?90:84)}};
const andar=()=>{cancelAnimationFrame(raf);const a={...C},b=meta(),t0=performance.now(),T=2100;if(!mov){C=b;pinta();return}const e=x=>x<.5?4*x*x*x:1-Math.pow(-2*x+2,3)/2,f=t=>{const u=Math.min(1,(t-t0)/T),g=e(Math.min(1,u*1.25)),r=e(u),m=Math.sin(Math.PI*u);C={x:(a.x+(b.x-a.x)*g)*(1-m*.45),z:a.z+(b.z-a.z)*g,y:(a.y+(b.y-a.y)*r)*(1-m*.35)};if(u==1)C=b;pinta();if(u<1)raf=requestAnimationFrame(f)};raf=requestAnimationFrame(f)};
const med=()=>{const w=mu.clientWidth,h=mu.clientHeight;mu.style.setProperty('--p',Math.round(Math.min(w*(w<700?1.35:.8),h*1.42))+'px')};
const txt=()=>{const b=B[S[k]],u=k==5;$('nu').textContent=u?'Fin del recorrido':`Obra ${k+1} de 5`;$('ti').textContent=u?'¿Qué une a estas cinco?':`${b[1]}`;$('qu').textContent=u?'Esa idea es tu recorrido. En la formación la trabajás el 13 de febrero.':`${b[2]}. Para preguntarle al grupo: ${b[4]}`;$('hl').hidden=!u;$('an').textContent=k?'Anterior':'Cambiar obras';$('si').textContent=u?'Anotarme':k==4?'Terminar':'Siguiente obra'};
const ira=n=>{k=n;txt();med();andar()};
$('colgar').onclick=()=>{$('ele').hidden=true;$('reco').hidden=false;scrollTo({top:0,behavior:'instant'});med();armar();C={x:0,z:420,y:0};pinta();ira(0);msj()};
$('si').onclick=()=>k==5?$('inscripcion').scrollIntoView():ira(k+1);$('an').onclick=()=>{if(k)return ira(k-1);$('reco').hidden=true;$('ele').hidden=false};
addEventListener('resize',()=>{if(!$('reco').hidden){med();C=meta();pinta()}});
let pago='pagarla completa';const msj=()=>{const h=$('hi').value.trim(),t=`Hola Marti! Quiero anotarme a la Formación en Mediación Cultural del 23 de enero y ${pago}.${S.length==5&&!$('reco').hidden?` En tu página armé un recorrido${h?` que se llama "${h}"`:''} con ${S.map(i=>B[i][1]).join(', ')}.`:''} Quedan lugares?`;$('msj').textContent=t;$('ir').href='https://wa.me/5491170589603?text='+encodeURIComponent(t)};$('hi').oninput=msj;
document.querySelectorAll('.bs button').forEach(b=>b.onclick=()=>{[...b.parentNode.children].forEach(y=>y.setAttribute('aria-pressed',y==b));pago=b.dataset.v;msj()});pin();msj();
