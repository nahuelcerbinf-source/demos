/* La tabla y el agua: dos lienzos WebGL, sin librerías. */
function Escena(cm,ct,quieto){
const o={alpha:false,antialias:false,powerPreference:'low-power'},G=cm.getContext('webgl',o),T=ct.getContext('webgl',{alpha:true,antialias:true,premultipliedAlpha:true});if(!G||!T)return null;
const prog=(g,v,f)=>{const p=g.createProgram();for(const[t,s]of[[g.VERTEX_SHADER,v],[g.FRAGMENT_SHADER,'precision highp float;'+f]]){const h=g.createShader(t);g.shaderSource(h,s);g.compileShader(h);if(!g.getShaderParameter(h,g.COMPILE_STATUS))throw Error(g.getShaderInfoLog(h));g.attachShader(p,h)}g.linkProgram(p);g.useProgram(p);const c={};return{p,u:n=>c[n]===undefined?c[n]=g.getUniformLocation(p,n):c[n]}};
const RU='float h1(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}float no(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h1(i),h1(i+vec2(1,0)),f.x),mix(h1(i+vec2(0,1)),h1(i+vec2(1,1)),f.x),f.y);}';
/* mar visto de arriba, y la chapa del taller cuando el agua baja */
const M=prog(G,'attribute vec2 a;void main(){gl_Position=vec4(a,0,1);}',RU+`uniform vec2 R,C;uniform float t,K,S,A,l,z,ve;uniform sampler2D W;
float agua(vec2 p){vec2 i=p;float c=1.;for(int n=0;n<4;n++){float q=t*(1.-3.5/float(n+1));i=p+vec2(cos(q-i.x)+sin(q+i.y),sin(q-i.y)+cos(q+i.x));c+=1./length(vec2(p.x/(sin(i.x+q)/.005),p.y/(cos(i.y+q)/.005)));}c/=4.;c=1.17-pow(c,1.4);return pow(abs(c),8.);}
float dis(vec2 q){float s=q.x/l+.5;vec2 w=texture2D(W,vec2(acos(clamp(1.-2.*s,-1.,1.))/3.14159,.5)).rg*.25*l;float y=abs(q.y),d=max(y-w.x,w.y-y),e=abs(q.x)-l*.5;return length(max(vec2(d,e),0.))+min(max(d,e),0.);}
void main(){vec2 f=gl_FragCoord.xy;vec2 m=(f-.5*R)/S;/* pies */float c=cos(A),s=sin(A);
vec2 q=m-C;q=vec2(c*q.x+s*q.y,-s*q.x+c*q.y);vec2 qs=m-C-vec2(.10+z*.25,-.16-z*.42);qs=vec2(c*qs.x+s*qs.y,-s*qs.x+c*qs.y);
float d=dis(q),so=1.-smoothstep(-.16-z*.14,.16+z*.3,dis(qs));
float y=1.-f.y/R.y,fr=K*1.36-.18+.035*sin(m.x*.9+t*1.3)+.05*(no(vec2(m.x*.7,t*.6))-.5),b=y-fr;
vec3 o;
if(b>-.02){vec2 p=m+.25*vec2(no(m*.5+t*.12),no(m*.5-t*.1+9.));float a=agua(mod(p*.95,6.28318)-250.),g=no(m*.22+vec2(t*.05,-t*.03)),h=no(m*.55-vec2(t*.11,0.));
vec3 v=mix(vec3(.015,.33,.36),vec3(.06,.60,.58),g*.75+.35*h);v=mix(v,vec3(.20,.74,.68),smoothstep(.55,1.,h)*.5);v+=vec3(.55,.80,.72)*min(a,1.)*(.25+.5*g);
float on=sin(m.x*.55+m.y*1.15-t*.55+2.2*no(m*.35));v*=.93+.10*on;
float es=.75*smoothstep(.56,.86,no(m*2.6+vec2(t*.25,0.))*.45+no(m*7.5-vec2(t*.3,0.))*.35+no(m*17.)*.28)*smoothstep(.86,1.,on);
float ri=no(vec2(atan(q.y,q.x)*5.,length(q)*2.-t))*.35;es+=(1.-smoothstep(.02,.16+ri*.5,d))*step(0.,d)*.55;
float at=q.x-l*.5+.5;es+=smoothstep(0.,.5,at)*(1.-smoothstep(.15,.5+at*.16,abs(q.y)))*exp(-at*.28)*ve*(.45+.8*no(vec2(q.x*2.-t*3.,q.y*6.)));
es+=(1.-smoothstep(.0,.10,b))*(.35+.9*no(m*5.+t))*step(.001,K);
v*=1.-.50*so;o=mix(v,vec3(.93,.985,.965),clamp(es,0.,.95));}
else{float k=m.y*17.,g=no(m*vec2(.5,2.))*.5+no(m*vec2(3.,9.))*.3+h1(floor(f))*.07;float n=cos(k),e=.5+.5*sin(k);
o=mix(vec3(.120,.285,.210),vec3(.245,.455,.350),smoothstep(0.,1.,e))*(.86+.24*g);o+=vec3(.05,.07,.06)*pow(max(0.,sin(k+.75)),10.);
float u=mod(m.y+3.1,4.6);o*=1.-.45*(1.-smoothstep(.0,.05,abs(u-2.)));
o*=1.12-.10*dot(m,m)*.05;o*=1.-.62*so;o*=.8+.2*smoothstep(-.02,-.16,b);}
gl_FragColor=vec4(o,1.);}`);
const qb=G.createBuffer();G.bindBuffer(G.ARRAY_BUFFER,qb);G.bufferData(G.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),G.STATIC_DRAW);const la=G.getAttribLocation(M.p,'a');G.enableVertexAttribArray(la);G.vertexAttribPointer(la,2,G.FLOAT,false,0,0);
const tx=G.createTexture();G.bindTexture(G.TEXTURE_2D,tx);
/* la tabla: resina brillante sobre la forma real de cada modelo */
const B=prog(T,`attribute vec3 p,n;attribute vec4 i;uniform mat3 R;uniform vec2 V,C;uniform float S;varying vec3 N,Q;varying vec4 I;varying vec2 Y;void main(){vec3 q=R*p;N=R*n;Q=q;I=i;Y=p.xy;float w=1.-q.z/26.;gl_Position=vec4((q.xy+C*w)*S*2./V,-q.z*.05,w);}`,RU+`varying vec3 N,Q;varying vec4 I;varying vec2 Y;uniform vec3 a1,a2,b1,b2;uniform float da,db,fr,bo,l,t,K;uniform sampler2D L;
vec3 mad(vec2 p){float g=no(vec2(p.x*.9,p.y*9.))*.55+no(vec2(p.x*3.,p.y*34.))*.35,v=step(.5,fract(p.y*1.35+.5))*.06;vec2 z=vec2(p.x*.9,p.y*2.9+.5),ce=floor(z),h=vec2(h1(ce+3.),h1(ce+17.)),k=(fract(z)-.25-.5*h)*vec2(1.,.34);float nu=(1.-smoothstep(.0,.06,length(k*vec2(.6,1.))))*step(.62,h1(ce+41.));return mix(vec3(.93,.84,.68),vec3(.70,.47,.25),smoothstep(.35,.85,g)+v)*(1.-.62*nu);}
vec3 co(vec3 c,vec2 p){if(c.r<0.)return mad(p);return c*(.94+.10*no(p*vec2(.8,2.5))+.03*no(p*9.));}
vec3 pin(float d,vec3 c,vec3 e){float s=I.x,y=Y.y,ay=abs(y),b=I.z;vec2 p=Y;vec3 o=co(c,p);
if(d>.5&&d<1.5){float ln=smoothstep(.155,.165,b);o=mix(co(e,p),o,ln);o=mix(o,vec3(.05),smoothstep(.150,.156,b)*(1.-smoothstep(.178,.184,b)));}
else if(d>1.5&&d<2.5)o=mix(o,co(e,p),smoothstep(.352,.362,ay));
else if(d>2.5&&d<3.5){float q=p.x-.35*y;float z=q/l+.04;o=mix(o,co(e,p),step(-.055,z)*step(z,.055)+step(.068,abs(z))*step(abs(z),.076));}
else if(d>3.5&&d<4.5){float k=smoothstep(.16,.86,s+.05*(no(p*2.)-.5));o=mix(o,co(e,p),k);}
else if(d>4.5){float z=p.x-.32*y-l*.05;o=mix(o,co(e,p),smoothstep(-.02,.02,z));o*=1.-.16*(smoothstep(-.02,.0,z)-smoothstep(.10,.13,z));}
if(I.w<.5&&!(d>.5&&d<1.5)&&!(d>3.5))o=co(c,p);return o;}
vec3 cie(vec3 r){float h=r.y*.5+.5;vec3 k=mix(vec3(.10,.30,.30),vec3(.85,.95,.97),smoothstep(.2,.9,h));float q=r.y*.9+r.x*.55,v=smoothstep(.16,.20,q)*(1.-smoothstep(.46,.50,q));v+=.7*smoothstep(.56,.59,q)*(1.-smoothstep(.64,.67,q));v+=.5*smoothstep(-.62,-.5,r.y)*(1.-smoothstep(-.40,-.30,r.y));return mix(k,k*vec3(.55,.75,.62),K)+v*1.5;}
void main(){vec3 n=normalize(N);if(!gl_FrontFacing&&I.w>1.5)n=-n;vec3 c;float cl=1.;
if(I.w>1.5){c=mix(vec3(.10,.11,.12),vec3(.16,.19,.20),I.z);}
else{float s=I.x,on=s+.022*sin(Y.y*7.+2.)+.03*(no(vec2(Y.y*3.,7.))-.5),f=fr*1.12-.06;
c=on<f?pin(da,a1,a2):pin(db,b1,b2);float bd=abs(on-f);if(fr<.999)c=mix(c,a1.r<0.?vec3(.9,.8,.6):a1*1.15,(1.-smoothstep(.0,.03,bd))*.8);
c=mix(c,vec3(.52,.36,.20),(1.-smoothstep(.012,.02,abs(Y.y)))*.85);
if(I.w>.5){vec2 u=(Y-vec2(-l*.235,.36))/vec2(.96,.318)+.5;if(u.x>0.&&u.x<1.&&u.y>0.&&u.y<1.){float q=texture2D(L,vec2(u.x,1.-u.y)).a;float lu=dot(c,vec3(.3,.6,.1));c=mix(c,lu<.3?vec3(.95):vec3(.04,.05,.05),q*.92);}
float pu=length(Y-vec2(l*.455,0.));c=mix(c,vec3(.96),1.-smoothstep(.035,.045,pu));}
float bb=1.-s;if(bb<bo*1.1-.05){cl=.25;float cs=abs(I.z-.10);c=vec3(.10,.115,.115)*(.85+.3*no(Y*vec2(30.,60.)));c=mix(c,vec3(.16,.60,.54),1.-smoothstep(.0,.03,cs));vec2 u=(Y-vec2(0.,0.))/vec2(2.3,.76)+.5;if(I.w>.5&&u.x>0.&&u.x<1.&&u.y>0.&&u.y<1.)c=mix(c,vec3(.95),texture2D(L,vec2(u.x,1.-u.y)).a);}}
vec3 v=normalize(vec3(-Q.x*.11,-Q.y*.16,1.)),r=reflect(-v,n);float di=.5+.5*dot(n,normalize(vec3(-.35,.65,.7))),fz=pow(1.-max(n.z,0.),3.);
float ro=smoothstep(.55,1.,abs(I.y));vec3 o=c*(.34+.69*di)*(1.-.10*ro);o=mix(o,cie(r),cl*(.085+.50*fz));o+=cl*.5*pow(max(0.,dot(r,normalize(vec3(-.30,.55,.78)))),60.);
if(K<.99){o+=(1.-K)*vec3(-.03,.01,.01);}
gl_FragColor=vec4(o,1.);}`);
const vb=T.createBuffer(),ib=T.createBuffer();let ni=0;
T.bindBuffer(T.ARRAY_BUFFER,vb);T.bindBuffer(T.ELEMENT_ARRAY_BUFFER,ib);for(const[n,c,f]of[['p',3,0],['n',3,3],['i',4,6]]){const a=T.getAttribLocation(B.p,n);T.enableVertexAttribArray(a);T.vertexAttribPointer(a,c,T.FLOAT,false,40,f*4)}T.enable(T.DEPTH_TEST);
const lt=T.createTexture(),im=new Image();T.bindTexture(T.TEXTURE_2D,lt);T.texImage2D(T.TEXTURE_2D,0,T.RGBA,1,1,0,T.RGBA,T.UNSIGNED_BYTE,new Uint8Array(4));im.onload=()=>{const c=document.createElement('canvas');c.width=512;c.height=256;c.getContext('2d').drawImage(im,0,0,512,256);T.texImage2D(T.TEXTURE_2D,0,T.RGBA,T.RGBA,T.UNSIGNED_BYTE,c);T.generateMipmap(T.TEXTURE_2D);T.texParameteri(T.TEXTURE_2D,T.TEXTURE_MIN_FILTER,T.LINEAR_MIPMAP_LINEAR);pide()};im.src='img/logo.webp';
function malla(m){const v=[],x=[],l=m.l,n=m.w.length,J=13,cut=s=>{const k=Math.acos(1-2*s)/Math.PI*(n-1),i=Math.min(n-2,k|0),f=k-i;return[(m.w[i]*(1-f)+m.w[i+1]*f)*l,(m.g[i]*(1-f)+m.g[i+1]*f)*l]};
const ro=s=>.42*Math.max(0,1-s/.42)**2*(m.l>8?.8:1)+.14*Math.max(0,(s-.7)/.3)**2,gr=s=>.255*(.30+.70*Math.sin(Math.PI*Math.pow(s,.86))**.75);
const S=[0];for(let i=0;i<n;i++)S.push((1-Math.cos(Math.PI*i/(n-1)))/2);S.push(1);
const P=(s,cap,q,k,d)=>{let[w,g]=cut(s);if(cap){w*=.02;g*=0}const y=g+(w-g)*q,a=w?y/w:0,e=Math.min(1,(g>.003?(y-g)/.07:1)),T=gr(s)*Math.sqrt(Math.max(0,Math.min(1,e)))*(cap?.15:1);const z=d?T*.58*Math.pow(Math.max(0,1-a**2.6),.62):-T*.42*Math.pow(Math.max(0,1-a**5),.5);return[(s-.5)*l,k*y,ro(s)+z,s,a,Math.max(0,w-y)]};
for(const d of[1,0])for(const k of[1,-1]){const b=v.length/10,F=[];S.forEach((s,i)=>{for(let j=0;j<=J;j++)F.push(P(s,i==0||i==S.length-1,Math.sin(Math.PI/2*j/J),k,d))});const w=J+1;
F.forEach((p,c)=>{const i=c/w|0,j=c%w,A=F[Math.min(S.length-1,i+1)*w+j],Z=F[Math.max(0,i-1)*w+j],U=F[i*w+Math.min(J,j+1)],D=F[i*w+Math.max(0,j-1)],a=[A[0]-Z[0]+1e-6,A[1]-Z[1],A[2]-Z[2]],e=[U[0]-D[0],(U[1]-D[1])||k*1e-5,U[2]-D[2]];let m=[a[1]*e[2]-a[2]*e[1],a[2]*e[0]-a[0]*e[2],a[0]*e[1]-a[1]*e[0]];const g=k*(d?1:-1);m=m.map(x=>x*g);if(j==0&&F[c][1]==0)m[1]=0;const h=Math.hypot(...m)||1;v.push(p[0],p[1],p[2],m[0]/h,m[1]/h,m[2]/h,p[3],p[4],p[5],d)});
for(let i=0;i<S.length-1;i++)for(let j=0;j<J;j++){const a=b+i*w+j;x.push(a,a+w,a+1,a+1,a+w,a+w+1)}}
const qi=(s,y,h)=>{const b=v.length/10,z=ro(s)-gr(s)*.30,H=9,X=(s-.5)*l;for(let i=0;i<=H;i++){const u=i/H,x0=h*.95*u**1.5,an=h*1.05*(1-u**2.4);for(const f of[0,1])v.push(X+x0+f*an,y+(y?Math.sign(y)*u*.05:0),z-h*u,0,1,.15,s,0,f,2)}for(let i=0;i<H;i++){const a=b+i*2;x.push(a,a+1,a+2,a+2,a+1,a+3)}};
if(m.q[0]){const[w]=cut(.83);qi(m.g.some(g=>g>.005)?.82:.80,w*.66,.40);qi(m.g.some(g=>g>.005)?.82:.80,-w*.66,.40)}if(m.q[1])qi(m.q[0]?.90:.80,0,m.q[0]?.36:.66);
T.bufferData(T.ARRAY_BUFFER,new Float32Array(v),T.STATIC_DRAW);T.bufferData(T.ELEMENT_ARRAY_BUFFER,new Uint16Array(x),T.STATIC_DRAW);ni=x.length;
const tp=new Uint8Array(n*4);for(let i=0;i<n;i++){tp[i*4]=Math.min(255,m.w[i]*1020);tp[i*4+1]=Math.min(255,m.g[i]*1020)}G.pixelStorei(G.UNPACK_ALIGNMENT,1);G.texImage2D(G.TEXTURE_2D,0,G.RGBA,n,1,0,G.RGBA,G.UNSIGNED_BYTE,tp);for(const[k,w]of[[G.TEXTURE_WRAP_S,G.CLAMP_TO_EDGE],[G.TEXTURE_WRAP_T,G.CLAMP_TO_EDGE],[G.TEXTURE_MIN_FILTER,G.LINEAR],[G.TEXTURE_MAG_FILTER,G.LINEAR]])G.texParameteri(G.TEXTURE_2D,k,w)}
const E={m:null,x:0,ve:0,K:0,fr:1,bo:0,gi:0,gt:0,a:[0,[1,1,1],[1,1,1]],b:[0,[1,1,1],[1,1,1]],cx:0,cy:0,s:100,an:0,z:0,esc:1,px:0,py:0};let W=1,H=1,vis=true,ped=false,t0=performance.now(),ul=0,esc=1,len=[],an=[];
const ease=x=>x<.5?4*x*x*x:1-(-2*x+2)**3/2,anim=(ms,f,fin)=>{if(quieto||!vis){f(1);fin&&fin();pide();return}an.push({t:performance.now(),ms,f,fin});pide()};
function medir(){W=ct.clientWidth;H=ct.clientHeight;const r=Math.min(devicePixelRatio||1,1.6);ct.width=W*r;ct.height=H*r;T.viewport(0,0,ct.width,ct.height);const k=Math.min(1,480/Math.max(W,H))*esc;cm.width=Math.max(2,W*k);cm.height=Math.max(2,H*k);G.viewport(0,0,cm.width,cm.height);pide()}
function dibuja(now){const t=(now-t0)/1000;for(const a of[...an]){const k=Math.min(1,(now-a.t)/a.ms);a.f(k);if(k>=1){an.splice(an.indexOf(a),1);a.fin&&a.fin()}}
E.gi+=(E.gt-E.gi)*(quieto?1:.14);const q=quieto?0:1,fl=(1-E.K)*q,ox=E.x*Math.cos(E.an)+.05*Math.sin(t*.7)*fl,oy=E.x*Math.sin(E.an)+.06*Math.sin(t*.9+1)*fl,C=[E.cx/E.s+ox,E.cy/E.s+oy],A=E.an+.018*Math.sin(t*.6)*fl;
let u=M.u;G.uniform2f(u('R'),cm.width,cm.height);G.uniform2f(u('C'),...C);G.uniform1f(u('t'),t+3);G.uniform1f(u('K'),E.K);G.uniform1f(u('S'),E.s*cm.width/W);G.uniform1f(u('A'),A);G.uniform1f(u('l'),E.m.l);G.uniform1f(u('z'),E.K);G.uniform1f(u('ve'),Math.min(1.2,E.ve));G.drawArrays(G.TRIANGLES,0,3);
const r=E.gi+.10+.07*Math.sin(t*.8)*fl+E.py,ry=.035*Math.sin(t*.55+1)*fl+E.px,ca=Math.cos(A),sa=Math.sin(A),cr=Math.cos(r),sr=Math.sin(r),cb=Math.cos(ry),sb=Math.sin(ry);
/* giro sobre el largo, cabeceo y orientación */const X=[[cb,sb*sr,sb*cr],[0,cr,-sr],[-sb,cb*sr,cb*cr]],R=[X[0].map((v,i)=>ca*v-sa*X[1][i]),X[0].map((v,i)=>sa*v+ca*X[1][i]),X[2]];
u=B.u;T.clearColor(0,0,0,0);T.clear(T.COLOR_BUFFER_BIT|T.DEPTH_BUFFER_BIT);T.uniformMatrix3fv(u('R'),false,[R[0][0],R[1][0],R[2][0],R[0][1],R[1][1],R[2][1],R[0][2],R[1][2],R[2][2]]);T.uniform2f(u('V'),W,H);T.uniform2f(u('C'),...C);T.uniform1f(u('S'),E.s*E.esc);for(const[n,d]of[['a',E.a],['b',E.b]]){T.uniform1f(u('d'+n),d[0]);T.uniform3fv(u(n+'1'),d[1]);T.uniform3fv(u(n+'2'),d[2])}
T.uniform1f(u('fr'),E.fr);T.uniform1f(u('bo'),E.bo);T.uniform1f(u('l'),E.m.l);T.uniform1f(u('t'),t);T.uniform1f(u('K'),E.K);T.drawElements(T.TRIANGLES,ni,T.UNSIGNED_SHORT,0)}
function cuadro(now){ped=false;if(!E.m)return;if(!quieto&&now-ul<30&&vis){pide();return}const dt=now-ul;ul=now;dibuja(now);if(!quieto&&esc>.5&&dt<400){len.push(dt);if(len.length>14){const m=[...len].sort((a,b)=>a-b)[7];len=[];if(m>62){esc*=.72;medir()}}}if(vis&&(!quieto||an.length))pide()}
function pide(){if(!ped){ped=true;requestAnimationFrame(cuadro)}}
const api={E,medir,anim,ease,pide,activo:v=>{vis=v;if(v)pide()},
modelo(m,pin,ya){const pone=()=>{malla(m);E.m=m;E.a=E.b=pin;E.fr=1;E.gt=E.gi=0};if(ya||quieto||!E.m){pone();pide();return}an=[];const d=(W/E.s/Math.max(Math.abs(Math.cos(E.an)),.01)),far=Math.min(d,H/E.s/Math.max(Math.abs(Math.sin(E.an)),.01))/2+6;const x0=E.x;anim(620,k=>{const e=k*k*k;E.x=x0-(far+x0)*e;E.ve=.3+k*1.2},()=>{pone();api.lugar&&api.lugar();anim(1150,k=>{const e=1-(1-k)**3;E.x=far*(1-e);E.ve=1.2*(1-k)})})},
pinta(p){if(E.fr<1)E.b=E.a;else E.b=E.a;E.a=p;E.fr=0;anim(1300,k=>{E.fr=ease(k)})}
};return api}
