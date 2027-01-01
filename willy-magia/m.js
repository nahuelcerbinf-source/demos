const $=i=>document.getElementById(i),mov=document.documentElement.classList.contains('mov'),cl=v=>Math.max(0,Math.min(1,v)),sm=(a,b,v)=>{v=cl((v-a)/(b-a));return v*v*(3-2*v)};
const sec=$('inicio'),fj=$('fijo'),cv=$('c');let P=null;
// el vaso: un cilindro resuelto en el shader, con el agua que absorbe luz a medida que le cae el fernet
const fs=`precision highp float;uniform vec2 R;uniform vec3 C;uniform vec4 U;
float h(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y);}
float fb(vec2 p){float a=.5,s=0.;for(int i=0;i<5;i++){s+=a*n(p);p=mat2(1.6,1.2,-1.2,1.6)*p;a*=.5;}return s;}
float S(float a,float b,float v){return smoothstep(a,b,v);}
vec3 fondo(vec2 p){float d=length((p-vec2(0.,.12))*vec2(.9,.72));vec3 c=vec3(.03,.033,.05)+vec3(1.,.8,.55)*exp(-d*d*2.6)*.62+vec3(.25,.33,.6)*exp(-d*1.1)*.22;
float y=(1.9-p.y)/2.9,w=abs(p.x)/(.28+y*.75);c+=vec3(1.,.86,.66)*S(1.,.2,w)*.1*S(-1.02,-.6,p.y)*S(3.2,0.,p.y);return c;}
void main(){vec2 p=(gl_FragCoord.xy-C.xy)/C.z;float t=U.x,f=U.y,m=U.z;
float yb=-1.,yt=1.,e=.15,px=1.5/C.z;float Rg=.43+.05*(p.y+1.)*.5;
vec3 c=fondo(p);
// mesa
if(p.y<yb+.0){}
float my=-1.03;float me=S(.02,-.02,p.y-my-.02);
vec3 mc=vec3(.05,.035,.03)+vec3(.5,.33,.2)*exp(-pow(length((p-vec2(0.,my))*vec2(.8,1.9)),2.)*1.6)*.55;
float ca=exp(-pow(length((p-vec2(.1*m,my-.16))*vec2(1.7,5.5)),2.));mc+=mix(vec3(.5,.55,.6),vec3(.95,.34,.07),f)*ca*.5*(.6+.8*fb(p*vec2(7.,16.)+t*.15));
float rf=S(.47,.3,abs(p.x))*S(-1.9,-1.05,p.y);mc=mix(mc,mix(mc*1.25,vec3(.05,.02,.012),f*.85),rf*.6);
mc*=S(.0,.10,length((p-vec2(0.,my+.01))*vec2(.9,4.))-.33)*.55+.45;
c=mix(c,mc,me);
float q=p.x/Rg;
if(abs(q)<1.02){float z=sqrt(max(0.,1.-q*q)),b=Rg*e;
float yB=yb-b*z*.9+.03,yF=yt-b*z,yA=yt+b*z;
float bo=S(1.,1.-px*2./Rg,abs(q));
// pared de atrás y vidrio vacío
if(p.y>yB&&p.y<yA){vec3 g=fondo(vec2(-p.x*.9,p.y))*.88;
float Ri=Rg*.915,qi=p.x/Ri,zi=sqrt(max(0.,1.-qi*qi)),bi=Ri*e;
float yl=.60,fo=.30*S(.35,1.,f),li=yb+.2;
float sup=yl-bi*zi,atr=yl+bi*zi;float pi=S(1.,.985,abs(qi));
if(abs(qi)<1.){
 float baj=li-bi*zi;
 if(p.y<sup+.0&&p.y>baj){float y=(sup-p.y)/(sup-baj);
  vec2 w=vec2(qi*1.25,p.y*1.2);float a=fb(w*2.1+vec2(0.,t*.13)),k=fb(w*3.2+a*1.9+vec2(t*.05,t*.22));
  float fr=f*2.5-.35-y*1.25;float de=S(-.15,.5,fr+(k-.5)*1.7)*S(0.,.06,f);de*=mix(.45+1.1*k,1.,S(.6,1.,f));
  vec3 bg=fondo(vec2(-p.x*1.15,p.y*.96+.03))*1.1+vec3(.02,.03,.04);bg+=vec3(.8,.9,1.)*.10*S(.55,.8,fb(vec2(qi*3.,p.y*2.-t*.1)+a))*(1.-f);
  vec3 ag=fondo(vec2(-p.x*2.3,p.y*1.25+.1))*(.48+.22*qi)+vec3(.05,.075,.10)+vec3(.55,.68,.8)*(.20*S(.72,.99,abs(qi))+.10*S(.6,.0,abs(qi+.35))*S(.52,.78,fb(vec2(qi*3.,p.y*2.2-t*.12)+a)));ag*=.75+.45*y;
bg+=vec3(1.,.75,.45)*(.5*S(.55,.97,abs(qi))+.15);bg=mix(ag,bg,S(.02,.6,de));
  vec3 ab=exp(-vec3(2.6,6.2,13.)*de*(.10+1.05*zi));g=bg*ab+vec3(.018,.007,.004)*de;
  float bu=0.;for(int i=0;i<3;i++){float s=12.+float(i)*9.;vec2 u=vec2(qi*s*.5,p.y*s-t*(1.2+float(i)*.5));vec2 id=floor(u),o=fract(u)-.5;float r=h(id+float(i)*7.);if(r>.86){float d=length(o-vec2((r-.93)*4.,0.));bu+=S(.2,.13,d)*S(.05,.14,d);}}
  g+=bu*mix(vec3(.25),vec3(.5,.24,.1),f)*.6*S(.1,.5,f+.25);
  g+=mix(vec3(.35,.42,.5),vec3(.5,.2,.06),f)*S(.035,0.,sup-p.y)*.5*(1.-S(.4,.6,f));
 }else if(p.y<=baj){float y=(p.y-yB)/(baj-yB);vec3 tin=mix(vec3(.75,.85,1.),vec3(1.,.5,.2),f);g=fondo(vec2(p.x*-1.8,p.y+.5))*.8+tin*(.28*S(.3,.0,abs(y-.72))+.4*S(.5,1.,abs(qi))*y)+vec3(1.)*.35*S(.12,.0,abs(y-.3+.1*sin(qi*5.)))*S(.9,.2,abs(qi+.25));g*=mix(.55,1.,y);}
 else if(p.y<atr){float r=length(vec2(p.x/Ri,(p.y-yl)/bi));g=mix(mix(g,vec3(.62,.72,.82),.35)+.25*S(.9,1.,r),vec3(.10,.035,.015),f);}
 if(fo>.005){float ft=yl+fo,fF=ft-bi*zi,fA=ft+bi*zi;float fb0=sup-.02+.035*(fb(vec2(qi*6.,t*.1))-.5);
  if(p.y>fb0&&p.y<fF){float y=(p.y-fb0)/(fF-fb0);float gr=fb(vec2(asin(clamp(qi,-.99,.99))*9.,p.y*16.-t*.06)),gr2=n(vec2(asin(clamp(qi,-.99,.99))*46.,p.y*80.));
   vec3 fc=mix(vec3(.62,.38,.18),vec3(.95,.80,.58),S(0.,.75,y+.25*(gr-.5)));fc*=(.42+.66*zi)*(.84+.2*gr+.12*gr2);fc+=vec3(.25,.12,.03)*S(.7,1.,abs(qi));g=mix(g,fc,S(0.,.08,y+.05));}
  else if(p.y>=fF&&p.y<fA){float gr=n(vec2(p.x*70.,p.y*330.)),g3=fb(vec2(p.x*11.,p.y*58.));g=vec3(1.,.90,.72)*(.72+.18*g3+.12*gr)*(.85+.2*(p.y-ft)/bi);}}
}
 // grosor del vidrio
 float ed=S(.90,.985,abs(q));g=mix(g,g*.35+vec3(.9,.82,.7)*.35*S(.965,.99,abs(q)),ed*(p.y<yF?1.:.3));
 c=mix(c,g,bo);
 // brillos de adelante
 if(p.y<yF){float s1=S(.05,.0,abs(q+.70-m*.05)-.045)*S(-.97,-.7,p.y)*S(.96,.8,p.y),s2=S(.02,.0,abs(q-.80-m*.05)-.012)*S(-.8,-.3,p.y)*S(.9,.3,p.y),s3=S(.05,.0,abs(q+.50-m*.05)-.008)*S(-.6,.0,p.y)*S(.9,.5,p.y);
  c+=(vec3(.9,.95,1.)*s1*.34+vec3(1.,.85,.65)*s2*.5+vec3(.9,.95,1.)*s3*.14)*bo;c+=vec3(.75,.85,1.)*pow(1.-z,4.)*.22*bo;}}
 // boca del vaso
 float rr=length(vec2(p.x/Rg,(p.y-yt)/b));float an=abs(rr-.965);c+=vec3(1.,.96,.9)*S(.05,.0,an)*(.28+.55*S(.2,-.9,(p.y-yt)/b)*S(.9,.1,abs(q+.35))+.25*S(.6,1.,abs(q)));}
c+=vec3(1.,.8,.5)*U.w*exp(-length(p)*1.2)*.5;
c+=(h(gl_FragCoord.xy+fract(t))-.5)*.022;c=c/(1.+c*.18);gl_FragColor=vec4(pow(max(c,0.),vec3(.86)),1.);}`;
const armar=()=>{const g=cv.getContext('webgl',{alpha:false,antialias:false});if(!g)return null;const pr=g.createProgram();for(const[t,x]of[[g.VERTEX_SHADER,'attribute vec2 a;void main(){gl_Position=vec4(a,0.,1.);}'],[g.FRAGMENT_SHADER,fs]]){const s=g.createShader(t);g.shaderSource(s,x);g.compileShader(s);if(!g.getShaderParameter(s,g.COMPILE_STATUS)){console.error(g.getShaderInfoLog(s));return null}g.attachShader(pr,s)}
g.linkProgram(pr);g.useProgram(pr);g.bindBuffer(g.ARRAY_BUFFER,g.createBuffer());g.bufferData(g.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),g.STATIC_DRAW);g.enableVertexAttribArray(0);g.bindAttribLocation(pr,0,'a');const a=g.getAttribLocation(pr,'a');g.enableVertexAttribArray(a);g.vertexAttribPointer(a,2,g.FLOAT,false,0,0);
const C=g.getUniformLocation(pr,'C'),U=g.getUniformLocation(pr,'U');let W,H,e;
return{med(){e=Math.min(devicePixelRatio||1,1.5);W=cv.width=Math.round(fj.clientWidth*e);H=cv.height=Math.round(fj.clientHeight*e);g.viewport(0,0,W,H)},
pinta(t,f,m,b,z){const v=fj.clientWidth<821,s=(v?Math.min(H*.245,W*.58):H*.36)*(1+.1*z);g.uniform3f(C,v?W*(.64-.1*z):W*(.795-.05*z),v?H*.315:H*.5,s);g.uniform4f(U,t,f,m,b);g.drawArrays(g.TRIANGLES,0,3)}}};
try{P=armar()}catch(e){console.error(e)}
let f=0,ff=0,m=0,mm=0,on=0,ult=0,fl=0,pas=0;
const cua=t=>{on=0;const d=Math.min(.05,(t-ult)/1000||0);ult=t;ff=mov?ff+(f-ff)*Math.min(1,d*7):f;mm+=(m-mm)*Math.min(1,d*4);const k=sm(.2,.72,ff);if(k>.02&&!pas){pas=1;fl=1}if(k<.01)pas=0;fl*=Math.pow(.05,d);
 if(P)P.pinta(t/1000%600,k,mm,mov?fl:0,mov?sm(0,1,ff):0);if(mov&&scrollY<sec.offsetHeight&&!document.hidden){on=1;requestAnimationFrame(cua)}};
const va=()=>{if(!on){on=1;ult=performance.now();requestAnimationFrame(cua)}};
const baja=()=>{if(mov){f=cl(scrollY/(sec.offsetHeight-innerHeight));va()}$('tapa').classList.toggle('no',mov&&f>.1);$('f1').classList.toggle('on',f>.15&&f<.5);$('f2').classList.toggle('on',f>.66);$('b').classList.toggle('on',scrollY>sec.offsetHeight-70)};
addEventListener('scroll',baja,{passive:true});document.addEventListener('visibilitychange',()=>document.hidden||va());fj.addEventListener('pointermove',e=>m=e.clientX/innerWidth*2-1,{passive:true});
new ResizeObserver(()=>{P&&P.med();baja();va()}).observe(fj);
$('ver').onclick=e=>{f=f?0:1;e.target.setAttribute('aria-pressed',!!f);e.target.textContent=f?'Volver al agua':'Convertir el agua';va()};
// la carta que pensaste
const Q={h:'M12 21C5 15 2 11.500 2 7.800 2 4.800 4.300 3 6.800 3 9 3 11 4.300 12 6.500 13 4.300 15 3 17.200 3 19.700 3 22 4.800 22 7.800 22 11.500 19 15 12 21Z',d:'M12 1.500 20 12 12 22.500 4 12Z',s:'M12 2C15 7 21.500 10 21.500 14.700 21.500 17.400 19.500 19 17.300 19 15.300 19 13.800 18 13 16.600 13.100 19 14 20.700 15.500 22H8.500C10 20.700 10.900 19 11 16.600 10.200 18 8.700 19 6.700 19 4.500 19 2.500 17.400 2.500 14.700 2.500 10 9 7 12 2Z',c:'M12 2A4.600 4.600 0 0 1 15.600 9.500 4.700 4.700 0 1 1 13 16.300C13.100 19 14 20.700 15.500 22H8.500C10 20.700 10.900 19 11 16.300A4.700 4.700 0 1 1 8.400 9.500 4.600 4.600 0 0 1 12 2Z'},No={h:'corazones',d:'diamantes',s:'picas',c:'tréboles'};
const mesa=$('mesa'),ya=$('ya'),es=t=>new Promise(r=>setTimeout(r,mov?t:0));
const cara=c=>{const s=`<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="${Q[c[1]]}"/></svg>`;return`<span class="fr ${/[hd]/.test(c[1])?'r':''}"><b>${c[0]}${s}</b>${s}</span><span class="do"></span>`};
// doce cartas, todas de distinto número. La fila de la primera vuelta y la de la segunda se cruzan en una sola carta: no puede fallar
const Nu={A:'as',J:'jota',Q:'reina',K:'rey'},nom=c=>`${Nu[c[0]]||c[0]} de ${No[c[1]]}`,mez=a=>{a=[...a];for(let i=a.length-1;i>0;i--){const j=Math.random()*(i+1)|0;[a[i],a[j]]=[a[j],a[i]]}return a};
let F1,F2,g1=null,fase=0;
const filas=(F,al)=>{mesa.className='mesa n'+F[0].length;mesa.innerHTML='';F.forEach((L,i)=>{const b=document.createElement('button');b.type='button';b.className='fi';b.setAttribute('aria-label',`Está en la fila ${i+1}: ${L.map(nom).join(', ')}`);L.forEach((c,k)=>{const d=document.createElement('span');d.className='ca';d.innerHTML=cara(c);d.style.setProperty('--r',(k%2?1.2:-1.2)+'deg');if(mov){d.style.setProperty('--v','180deg');d.style.transitionDelay=(i*L.length+k)*40+'ms'}b.append(d)});b.onclick=()=>al(L);mesa.append(b)});if(mov)mesa.offsetWidth,requestAnimationFrame(()=>requestAnimationFrame(()=>mesa.querySelectorAll('.ca').forEach(c=>c.style.setProperty('--v','0deg'))))};
const tapar=async()=>{mesa.querySelectorAll('button').forEach(b=>b.disabled=true);mesa.querySelectorAll('.ca').forEach((c,i)=>{c.style.transitionDelay=i*25+'ms';c.style.setProperty('--v','180deg')});await es(950)};
const ini=()=>{const V=mez(['A','2','3','4','5','6','7','8','9','10','J','Q','K']).slice(0,12).map((v,i)=>[v,'hsdc'[i%4]]),M=mez(V);F1=[0,1,2].map(i=>M.slice(i*4,i*4+4));const C=F1.map(mez);F2=mez([0,1,2,3].map(j=>mez(C.map(f=>f[j]))));g1=null;fase=0;ya.hidden=true;$('ct').textContent='Pensá una carta';$('cp').textContent='Elegí una de estas doce y no la digas. Después tocá la fila donde está.';filas(F1,uno)};
const uno=async L=>{if(fase)return;fase=1;g1=L;$('ct').textContent='Mezclo todo';$('cp').textContent='Un segundo.';await tapar();$('ct').textContent='Buscala otra vez';$('cp').textContent='Mezclé las mismas doce. Tocá la fila donde quedó la tuya.';filas(F2,dos)};
const dos=async L=>{if(fase!=1)return;fase=2;const c=L.find(x=>g1.includes(x));$('ct').textContent='No me la digas';$('cp').textContent='Ya sé cuál es.';await tapar();mesa.className='mesa una';mesa.innerHTML=`<div class="ca" role="img" aria-label="Carta tapada" style="--v:180deg;--r:-4deg">${cara(c)}</div>`;await es(900);const d=mesa.firstChild;d.style.setProperty('--v','0deg');d.style.setProperty('--r','3deg');d.setAttribute('aria-label',nom(c));await es(500);$('ct').textContent='Era esta';$('cp').textContent=`Pensaste en ${c[0]=='Q'?'la':'el'} ${nom(c)}.`.replace('el jota','la jota');ya.textContent='Otra vez';ya.hidden=false};
ya.onclick=ini;ini();
const val=['la fiesta de fin de año de mi empresa','entre 100 y 500','el show'],msj=()=>{const t=`Hola Willy! Estoy organizando ${val[0]}, van a ser ${val[1]} personas y me interesa ${val[2]}. Me pasás disponibilidad y presupuesto?`;$('msj').textContent=t;$('ir').href='https://wa.me/5493516772828?text='+encodeURIComponent(t)};
document.querySelectorAll('.bs button').forEach(b=>b.onclick=()=>{const q=b.parentNode;[...q.children].forEach(y=>y.setAttribute('aria-pressed',y==b));val[q.dataset.g]=b.dataset.v;msj()});msj();
