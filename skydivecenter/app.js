// precios que publica Skydive Center, leídos el 1/1/2027
const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)],pe=n=>'$'+n.toLocaleString('es-AR');
const P=[[370000,'sin video'],[380000,'con fotos y video desde la mano'],[550000,'con camarógrafo'],[680000,'con las dos cámaras']];let p=1,c=1,dia='';
const H=new Date(),F=[];for(let i=10;F.length<6;i++){const d=new Date(H.getFullYear(),H.getMonth(),H.getDate()+i);if(d.getDay()%6==0)F.push(d.toLocaleDateString('es-AR',{weekday:'long',day:'numeric',month:'long'}).replace(',',''))}
$('.di').innerHTML=F.map(f=>`<button type="button">${f[0].toUpperCase()+f.slice(1).replace(/ de (\w+)$/,(_,m)=>' de '+m)}</button>`).join('');
function ca(){$('.ve').dataset.v=p;$('.ct output').textContent=c;$('.ct button').disabled=c==1;const t=`${c>1?c+' saltos':'1 salto'} ${P[p][1]}`;$('#tt').textContent=pe(P[p][0]*c);$('#td').textContent=t+(dia?', '+dia:'');
$$('.di button').forEach((b,i)=>b.setAttribute('aria-pressed',F[i]==dia));$('#wa').href='https://wa.me/5491159556060?text='+encodeURIComponent(`Hola, quiero reservar ${t}${dia?' para el '+dia:''}. Hay lugar?`)}
$('.op').onchange=e=>{p=+e.target.value;ca()};$$('.ct button').forEach((b,i)=>b.onclick=()=>{c=Math.max(1,Math.min(12,c+(i?1:-1)));ca()});$$('.di button').forEach((b,i)=>b.onclick=()=>{dia=dia==F[i]?'':F[i];ca()});ca();

// bajar por la página es caer: altímetro, cuenta regresiva y nubes que se atraviesan
if(document.documentElement.classList.contains('mov')){
for(let i=0;i<20;i++){const l=document.createElementNS('http://www.w3.org/2000/svg','line');l.setAttribute('x1',60);l.setAttribute('x2',60);l.setAttribute('y1',5);l.setAttribute('y2',i%5?11:17);l.setAttribute('transform',`rotate(${i*18} 60 60)`);$('#ma').append(l)}
const vi=$('.vi'),pa=$('.pa'),E=$$('.es'),cv=$('#nb'),gl=cv.getContext('webgl',{alpha:true,premultipliedAlpha:true,antialias:false}),U={};let ok=0;
if(gl){const pr=gl.createProgram(),sh=(t,s)=>{const o=gl.createShader(t);gl.shaderSource(o,s);gl.compileShader(o);if(!gl.getShaderParameter(o,gl.COMPILE_STATUS))console.error(gl.getShaderInfoLog(o));gl.attachShader(pr,o)};
sh(gl.VERTEX_SHADER,'attribute vec2 p;void main(){gl_Position=vec4(p,0.,1.);}');
sh(gl.FRAGMENT_SHADER,`precision highp float;uniform vec2 R;uniform float Z,C;
float h(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y);}
float fb(vec2 p){float a=.5,s=0.;for(int i=0;i<5;i++){s+=a*n(p);p=mat2(1.6,1.2,-1.2,1.6)*p+3.1;a*=.5;}return s;}
void main(){vec2 p=(gl_FragCoord.xy-vec2(.5,.45)*R)/min(R.x,R.y);vec3 col=vec3(0);float al=0.;
for(int i=0;i<4;i++){float f=fract(Z+float(i)*.25),k=floor(Z+float(i)*.25);vec2 q=p*mix(5.,.55,f)+k*17.3+float(i)*9.7;float d=fb(q+fb(q*.7)*.8),w=smoothstep(0.,.25,f)*smoothstep(1.,.7,f);
float t=mix(.95,.18,C),a=smoothstep(t,t+.34,d)*w,l=smoothstep(.0,.16,d-fb(q+vec2(.12,-.22)+fb(q*.7)*.8)+.07);vec3 c=mix(vec3(.66,.76,.87),vec3(1.),l*.75+d*.25);col=mix(col,c*1.,a*(1.-0.));al=al+(1.-al)*a;}
float full=smoothstep(.8,1.,C);col=mix(col/max(al,.001),mix(vec3(.84,.9,.96),col/max(al,.001),.6),full);al=max(al,full);gl_FragColor=vec4(col*al,al);}`);
gl.linkProgram(pr);ok=gl.getProgramParameter(pr,gl.LINK_STATUS);if(ok){gl.useProgram(pr);gl.bindBuffer(gl.ARRAY_BUFFER,gl.createBuffer());gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),gl.STATIC_DRAW);const q=gl.getAttribLocation(pr,'p');gl.enableVertexAttribArray(q);gl.vertexAttribPointer(q,2,gl.FLOAT,false,0,0);for(const k of'RZC')U[k]=gl.getUniformLocation(pr,k)}}
let su=0,last=-1,on=-1,vis=true;const ss=x=>(x=Math.max(0,Math.min(1,x)),x*x*(3-2*x)),pu=(x,a,m,b)=>x<m?ss((x-a)/(m-a)):1-ss((x-m)/(b-m)),I0=$('.e0 .bg'),h0=$('.e0 .ho'),I2=$('.e2 img'),bg=$('.e1 .bg'),ho=$('.e1 .ho'),nu=$('.nu'),ag=$('#ag'),mt=$('#mt');
const sz=()=>{document.documentElement.style.setProperty('--hh',$('#ba').offsetHeight+'px');const w=cv.clientWidth,h=cv.clientHeight,k=Math.min(1,Math.sqrt(3.2e5/(w*h)));cv.width=w*k|0;cv.height=h*k|0;gl&&gl.viewport(0,0,cv.width,cv.height)};
new IntersectionObserver(e=>{vis=e[0].isIntersecting;vis&&requestAnimationFrame(cu)}).observe(vi);addEventListener('resize',()=>{sz();last=-1});sz();
function cu(now){if(!vis)return;requestAnimationFrame(cu);const y=Math.max(0,Math.min(1,(scrollY-vi.offsetTop+$('#ba').offsetHeight)/(vi.offsetHeight-pa.offsetHeight)));
if(last<0)su=y;su+=(y-su)*.16;if(Math.abs(y-su)<.0004)su=y;const t=now/1e3;
// 0-.12 puerta, nube con centro .24, caída hasta .66, nube con centro .68, paracaídas hasta 1
const s=su<.24?0:su<.68?1:2;if(s!=on){E.forEach((e,i)=>e.classList.toggle('on',i==s));on=s}
const m=su<.12?3000:su<.68?3000-1700*((su-.12)/.56):1300*(1-Math.min(1,(su-.68)/.27));mt.textContent=(Math.round(m/10)*10).toLocaleString('es-AR')+' m';ag.setAttribute('transform',`rotate(${m/3000*300} 60 60)`);
if(!s){I0.style.transform=`scale(${1.05+su*1.6})`;h0.style.transform=`translate(${Math.sin(t*2.1)*.5}%,${Math.sin(t*3.3)*.7}%) rotate(${Math.sin(t*1.7)*.7}deg)`}
if(s==1){const k=(su-.24)/.44;nu.textContent=String(Math.round(45*(1-ss((k-.16)/.74)))).padStart(2,'0');bg.style.transform=`scale(${1.05+.55*k}) rotate(${-2+4*k}deg)`;ho.style.transform=`translate(${Math.sin(t*2.1)*.5}%,${Math.sin(t*3.3)*.7}%) rotate(${Math.sin(t*1.7)*.7}deg) scale(${1.12-.12*ss(k*4)})`}
if(s==2)I2.style.transform=`scale(${1.14-.12*ss((su-.68)/.3)}) rotate(${Math.sin(t*.9)*.5}deg)`;
const C=Math.max(pu(su,.1,.24,.38),pu(su,.56,.68,.8));if(C<=0){if(last!=0&&ok){gl.clearColor(0,0,0,0);gl.clear(gl.COLOR_BUFFER_BIT)}last=0;return}last=1;if(!ok)return;
gl.uniform2f(U.R,cv.width,cv.height);gl.uniform1f(U.Z,20+su*9+(t%600)*.05);gl.uniform1f(U.C,C);gl.drawArrays(gl.TRIANGLES,0,3)}
}
