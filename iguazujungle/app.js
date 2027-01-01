const $=s=>document.querySelector(s),H=document.documentElement,ba=$('#ba'),vi=$('.vi'),cl=(x,a=0,b=1)=>Math.min(b,Math.max(a,x)),ra=(p,a,b)=>{const t=cl((p-a)/(b-a));return t*t*(3-2*t)};
/* agua: dos fotos, cortina que cae entre una y otra, gotas en el lente */
const VS='#version 300 es\nin vec2 p;out vec2 v;void main(){v=p*.5+.5;gl_Position=vec4(p,0,1);}',FS=`#version 300 es
precision highp float;in vec2 v;out vec4 o;uniform sampler2D A,B;uniform vec2 r,fa,fb;uniform float m,w,e,t,z;
float h(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+1.),f.x),f.y);}
float fb2(vec2 p){return n(p)*.55+n(p*2.1+7.)*.3+n(p*4.3+3.)*.15;}
vec2 cu(vec2 u,vec2 f,float k){float a=r.x/r.y,b=16./9.;vec2 s=a>b?vec2(1,b/a):vec2(a/b,1);s/=k;vec2 c=clamp(f,s*.5,1.-s*.5);return c+(u-.5)*s;}
vec3 dr(vec2 u,float es,float ve,float am,float se){vec2 g=u*es;float c=floor(g.x);g.y=g.y*.62+t*ve*(.35+h(vec2(c,se)))+h(vec2(c,se+3.))*9.;vec2 i=vec2(c,floor(g.y)),f=vec2(fract(g.x),fract(g.y))-.5;float q=h(i+se);if(q>am)return vec3(0);vec2 k=(vec2(h(i+1.7+se),h(i+5.1+se))-.5)*.5;vec2 d=(f-k)*vec2(1.,1.5);d.x+=(n(vec2(f.y*9.,q*40.))-.5)*.16;d.y+=(n(vec2(f.x*9.,q*70.))-.5)*.14;float R=.1+.2*h(i+9.3+se),l=length(d)/R;float a=smoothstep(1.,.78,l);return vec3(d/R*a,a);}
void main(){vec2 u=v;float as=r.x/r.y;vec2 q=vec2(u.x*as,u.y);
vec3 g=dr(q,26.,0.,w*.55,1.);vec3 g2=dr(q,11.,.10,w*.5,20.);vec3 g3=dr(q,6.,.22,max(0.,w-.25)*.6,40.);if(g2.z>0.)g=g2;if(g3.z>0.)g=g3;
float co=fb2(vec2(q.x*5.,u.y*1.6+t*1.4));
float li=1.25-m*1.7+(fb2(vec2(q.x*3.,t*.5))-.5)*.35;float mk=smoothstep(li-.04,li+.04,u.y);float es=m>0.&&m<1.?exp(-abs(u.y-li)*9.)*smoothstep(0.,.1,m)*smoothstep(1.,.9,m):0.;
vec2 of=-g.xy*.07+vec2((co-.5)*.03*(es+w*.25),0.);float bl=(1.-g.z)*w*1.3+es*3.;
vec3 a=textureLod(A,cu(u+of,fa,z),bl).rgb,b=textureLod(B,cu(u+of,fb,z),bl).rgb,c=mix(a,b,mk);
float st=fb2(vec2(q.x*16.,u.y*1.1+t*2.6));c=mix(c,vec3(.95,.98,.98),clamp(es*(.35+st*1.1),0.,.96));
c+=g.z*(smoothstep(.55,.1,length(g.xy-vec2(-.35,.45)))*.22-smoothstep(.55,1.,length(g.xy))*.1);
float fo=smoothstep(0.,1.,e*1.75-(1.-u.y)*.35-st*.4);c=mix(c,vec3(.933,.961,.957),clamp(fo,0.,1.));o=vec4(c,1);}`;
let gl,U={},T=[],rd=0,vis=true,t0=performance.now();
function arma(){const c=$('#ag');gl=c.getContext('webgl2',{antialias:false,alpha:false});if(!gl)return 0;const P=gl.createProgram();for(const[k,s]of[[gl.VERTEX_SHADER,VS],[gl.FRAGMENT_SHADER,FS]]){const x=gl.createShader(k);gl.shaderSource(x,s);gl.compileShader(x);if(!gl.getShaderParameter(x,gl.COMPILE_STATUS)){console.error(gl.getShaderInfoLog(x));return 0}gl.attachShader(P,x)}gl.linkProgram(P);if(!gl.getProgramParameter(P,gl.LINK_STATUS))return 0;gl.useProgram(P);gl.bindBuffer(gl.ARRAY_BUFFER,gl.createBuffer());gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),gl.STATIC_DRAW);const l=gl.getAttribLocation(P,'p');gl.enableVertexAttribArray(l);gl.vertexAttribPointer(l,2,gl.FLOAT,false,0,0);for(const k of'ABrmwetz'.split('').concat('fa','fb'))U[k]=gl.getUniformLocation(P,k);gl.uniform1i(U.A,0);gl.uniform1i(U.B,1);
gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL,true);['salto','rapidos','bautismo'].forEach((n,i)=>{const x=T[i]=gl.createTexture();gl.bindTexture(gl.TEXTURE_2D,x);gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,1,1,0,gl.RGBA,gl.UNSIGNED_BYTE,new Uint8Array([95,169,221,255]));const g=new Image;g.onload=()=>{gl.activeTexture(gl.TEXTURE0);gl.bindTexture(gl.TEXTURE_2D,x);gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,g);gl.generateMipmap(gl.TEXTURE_2D);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.LINEAR_MIPMAP_LINEAR);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_S,gl.MIRRORED_REPEAT);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_T,gl.MIRRORED_REPEAT);pide()};g.src='img/'+n+'.webp'});mide();return 1}
function mide(){const c=$('#ag'),d=Math.min(devicePixelRatio||1,1.5);c.width=c.clientWidth*d;c.height=c.clientHeight*d;gl.viewport(0,0,c.width,c.height);gl.uniform2f(U.r,c.width,c.height);pide()}
function pide(){rd||(rd=requestAnimationFrame(pinta))}
const cp=[...document.querySelectorAll('.cp')],V=[[-1,-.5,.15,.2],[.3,.37,.5,.56],[.64,.7,.77,.82],[.88,.95,2,3]];
function pinta(){rd=0;const b=vi.getBoundingClientRect(),p=cl(-b.top/(b.height-innerHeight));if(b.bottom<-50)return;const x=innerWidth<innerHeight,F=x?[[.77,.5],[.5,.55],[.5,.5]]:[[.6,.45],[.5,.5],[.5,.4]],s=p<.45?0:1;
gl.activeTexture(gl.TEXTURE0);gl.bindTexture(gl.TEXTURE_2D,T[s]);gl.activeTexture(gl.TEXTURE1);gl.bindTexture(gl.TEXTURE_2D,T[s+1]);gl.uniform2f(U.fa,...F[s]);gl.uniform2f(U.fb,...F[s+1]);gl.uniform1f(U.m,s?cl((p-.5)/.17):cl((p-.16)/.17));gl.uniform1f(U.w,p<.5?ra(p,.28,.4)*.32:.32+ra(p,.6,.8)*.68);gl.uniform1f(U.e,cl((p-.8)/.15));gl.uniform1f(U.z,1+.12*p);gl.uniform1f(U.t,(performance.now()-t0)/1000);gl.drawArrays(gl.TRIANGLES,0,3);
cp.forEach((c,i)=>{const[a,d,e,f]=V[i],o=Math.min(ra(p,a,d),1-ra(p,e,f));c.style.opacity=o;c.style.visibility=o>.02?'visible':'hidden';c.style.transform=`translateY(${(1-ra(p,a,d))*40-ra(p,e,f)*40}px)`});
if(p>.15&&p<1)pide()}
if(H.classList.contains('mov')){if(arma()){addEventListener('resize',mide);addEventListener('scroll',pide,{passive:true})}else H.classList.remove('mov')}
const top_=()=>ba.classList.toggle('s',H.classList.contains('mov')?vi.getBoundingClientRect().bottom<innerHeight*1.45:scrollY>80);addEventListener('scroll',top_,{passive:true});top_();
/* quiénes van */
const G=[['a','Adultos','',2],['j','Jubilados argentinos','20% menos',0],['c','Chicos de 12 a 16','20% menos',0],['n','Chicos de 7 a 11','',0],['b','Chicos de hasta 6','',0]],N={},fo=$('#fo');
$('#ge').innerHTML=G.map(([k,a,b,n])=>{N[k]=n;return`<li><span>${a}${b?`<small>${b}</small>`:''}</span><div class="ma"><button type="button" data-k="${k}" data-d="-1" aria-label="Uno menos: ${a}">−</button><output>${n}</output><button type="button" data-k="${k}" data-d="1" aria-label="Uno más: ${a}">+</button></div></li>`}).join('');
const pe=n=>'$'+n.toLocaleString('es-AR');
function ver(){const c=k=>fo.elements[k].checked,tot=N.a+N.j+N.c+N.n+N.b,ps=(...x)=>x.filter(Boolean);
fo.querySelectorAll('button').forEach(b=>{const k=b.dataset.k;b.disabled=b.dataset.d<0&&(N[k]<1||tot<2);b.parentNode.querySelector('output').textContent=N[k]});
const une=a=>a.length<2?a.join(''):a.slice(0,-1).join(', ')+' ni '+a.at(-1);
const ga=ps(N.n+N.b&&'menores de 12',c('emb')&&'embarazadas',c('mov')&&'personas con movilidad reducida',c('dia')&&'personas con diabetes tipo 1',c('dis')&&'personas con discapacidad motriz, visceral, sensorial o cognitiva'),tr=ps(c('emb')&&'embarazadas',c('mov')&&'personas con movilidad reducida');
const p2=x=>x*N.a+x*.8*(N.j+N.c+N.n);
const R=[['camion','Gran Aventura',ga.length?'No suben '+une(ga)+'.':'Dos horas, con rápidos y salto. Salen empapados.',!ga.length,100000*N.a+80000*(N.j+N.c)],['rio','Travesía Iguazú',tr.length?'No suben '+une(tr)+'.':c('aut')?'Termina en Puerto Iguazú y no vuelve al parque a buscar el auto.':'Río tranquilo al atardecer. Termina en Puerto Iguazú.',!tr.length&&!c('aut'),p2(50000)],['eco','Paseo Ecológico','Lo puede hacer cualquiera, pero hoy no sale: está cerrado el acceso a la estación.',false,0,'Cerrado por ahora']];
$('#re').innerHTML=R.map(([i,n,d,ok,x,z])=>`<li class="${ok?'si':'no'}"><img src="img/${i}.webp" alt=""><h3>${n}</h3><p class="t">${ok?`${pe(x)} <small>${tot>1?'los '+tot:'en total'}</small>`:z||'No pueden todos'}</p><p class="d">${d}</p></li>`).join('')}
fo.addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;N[b.dataset.k]=cl(N[b.dataset.k]+ +b.dataset.d,0,20);ver()});fo.addEventListener('change',ver);ver();
