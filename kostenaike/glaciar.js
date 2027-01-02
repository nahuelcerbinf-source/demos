// Portada: la pared de hielo se parte en bloques, cae al agua y por el hueco se pasa al hotel.
// Todo se dibuja en el espacio de la foto (2400 x 1600, con 400 px más de cielo arriba).
window.GLACIAR=(cv,base,chico)=>{
const gl=cv.getContext('webgl',{alpha:true,antialias:true,premultipliedAlpha:true,powerPreference:'high-performance'});if(!gl)return null;
const G=900,AGUA=1138,FIN=3.1;
const sh=(t,s)=>{const o=gl.createShader(t);gl.shaderSource(o,s);gl.compileShader(o);if(!gl.getShaderParameter(o,gl.COMPILE_STATUS))throw Error(gl.getShaderInfoLog(o));return o};
const pr=(v,f)=>{const p=gl.createProgram();gl.attachShader(p,sh(gl.VERTEX_SHADER,v));gl.attachShader(p,sh(gl.FRAGMENT_SHADER,'precision highp float;\n'+f));gl.linkProgram(p);if(!gl.getProgramParameter(p,gl.LINK_STATUS))throw Error(gl.getProgramInfoLog(p));const u={};for(let i=0;i<gl.getProgramParameter(p,gl.ACTIVE_UNIFORMS);i++){const n=gl.getActiveUniform(p,i).name;u[n]=gl.getUniformLocation(p,n)}return{p,u,a:n=>gl.getAttribLocation(p,n)}};
// V: esquina x, y de la vista en la foto y píxeles de foto por punto de pantalla; S: tamaño en pantalla
const PROY='uniform vec3 V;uniform vec2 S;vec4 pr(vec2 q){vec2 s=(q-V.xy)/V.z/S;return vec4(s.x*2.-1.,1.-s.y*2.,0,1);}\n';
const RECT='uniform vec4 R;uniform sampler2D A,M;vec2 tx(vec2 q){return(q-R.xy)/R.zw;}float hi(vec2 q){return texture2D(M,(q+vec2(0,400.))/vec2(2400.,2000.)).r;}\n';
const P1=pr('attribute vec2 p;varying vec2 q;uniform vec3 V;uniform vec2 S;void main(){q=V.xy+p*S*V.z;gl_Position=vec4(p.x*2.-1.,1.-p.y*2.,0,1);}',
 RECT+`varying vec2 q;uniform float modo,t;uniform sampler2D L;uniform vec4 Q;void main(){if(modo<.5){vec2 u=tx(q);u.x=1.-abs(1.-abs(u.x));u.y=u.y>1.?2.-u.y:u.y;gl_FragColor=vec4(texture2D(A,u).rgb,1);return;}
 if(modo>2.5){float h=hi(q)*t;vec3 c=texture2D(A,tx(q)).rgb;vec2 l=(q-Q.xy)/Q.zw;if(l.x>0.&&l.x<1.&&l.y>0.&&l.y<1.){vec4 z=texture2D(L,l);c=mix(c,c*.16+vec3(.0,.085,.2),z.a*.93);}gl_FragColor=vec4(c*h,h);return;}
 vec2 w=q;float ag=smoothstep(1235.,1290.,q.y);w+=ag*vec2(sin(q.y*.13+t*1.3)+sin(q.y*.05-t*.8+q.x*.01),.9*sin(q.x*.035+q.y*.09+t*1.1))*1.5;
 float a=modo>1.5?smoothstep(1118.,1124.,q.y)*(1.-hi(q)):1.-hi(q);gl_FragColor=vec4(texture2D(A,tx(w)).rgb*a,a);}`);
// bloques: a = posición y centro, b = arranque, azar, azar, capa (0 canto, 1 cara)
const P2=pr(PROY+`attribute vec4 a,b;varying vec2 q;varying vec3 d;uniform float T,K;void main(){q=a.xy;float u=max(0.,T-b.x),k=clamp(K*1.9-abs(a.z-1750.)/1150.,0.,1.);
 float r=(b.y-.5)*1.25*u*u;vec2 o=a.xy-a.zw;float c=cos(r),s=sin(r);o=mat2(c,s,-s,c)*o*(b.w<.5?1.012:1.-.013*k);vec2 m=vec2((b.z-.5)*120.*u,min(1000.,${G/2}.*u*u));
 if(b.w<.5)m+=vec2(-8.,6.)*min(1.,u*5.)+vec2(-1.5,1.)*k;gl_Position=pr(a.zw+o+m);d=vec3(b.w,min(1.,max(u*6.,k*2.5)),r);}`,
 RECT+`varying vec2 q;varying vec3 d;uniform sampler2D L;uniform vec4 Q;void main(){float a=hi(q);if(a<.02)discard;vec3 c=texture2D(A,tx(q)).rgb;
 vec2 l=(q-Q.xy)/Q.zw;if(l.x>0.&&l.x<1.&&l.y>0.&&l.y<1.){vec4 z=texture2D(L,l);c=mix(c,c*.16+vec3(.0,.085,.2),z.a*.93);}
 if(d.x<.5)c=mix(c,vec3(.16,.47,.76)*(.5+.6*dot(c,vec3(.333))),d.y);else c*=1.+d.z*.22;gl_FragColor=vec4(c*a,a);}`);
// salpicado y bruma: a = origen y velocidad, b = momento, vida, tamaño, tipo (0 gota, 1 bruma, 2 astilla, 3 astilla suelta en reposo)
const P3=pr(PROY+`attribute vec4 a,b;varying vec2 c;uniform float T,t,D;void main(){float u=(b.w>2.5?mod(t+b.x,b.y*5.):T-b.x),v=u/b.y;if(u<0.||v>1.||(b.w>2.5&&T>.02)){gl_Position=vec4(9);gl_PointSize=1.;return;}
 vec2 p=a.xy+a.zw*(b.w>.5&&b.w<1.5?(1.-exp(-u*2.2))/2.2:u);float s=b.z;
 if(b.w<.5)p.y+=650.*u*u;else if(b.w<1.5)s*=.45+1.1*sqrt(v);else p.y+=${G/2}.*u*u;
 if(b.w>1.5&&p.y>${AGUA}.){gl_Position=vec4(9);gl_PointSize=1.;return;}
 gl_Position=pr(p);gl_PointSize=max(1.5,s/V.z*D);c=vec2(b.w,b.w>.5&&b.w<1.5?smoothstep(0.,.12,v)*(1.-v)*(1.-v):1.-v*v);}`,
 `varying vec2 c;void main(){vec2 p=gl_PointCoord*2.-1.;float r=dot(p,p);if(r>1.)discard;float a=c.x>.5&&c.x<1.5?pow(1.-r,1.6)*.4*c.y:(1.-r*r)*.95*c.y;gl_FragColor=vec4(vec3(.93,.97,1.)*a,a);}`);
const buf=(d,t=gl.ARRAY_BUFFER)=>{const b=gl.createBuffer();gl.bindBuffer(t,b);gl.bufferData(t,d,gl.STATIC_DRAW);return b};
const bq=buf(new Float32Array([0,0,1,0,0,1,1,1]));
const TX=()=>{const t=gl.createTexture();gl.bindTexture(gl.TEXTURE_2D,t);for(const[k,v]of[[gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE],[gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE],[gl.TEXTURE_MIN_FILTER,gl.LINEAR],[gl.TEXTURE_MAG_FILTER,gl.LINEAR]])gl.texParameteri(gl.TEXTURE_2D,k,v);return t};
const sube=(t,i)=>{gl.bindTexture(gl.TEXTURE_2D,t);gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,i)};
const im=(u)=>new Promise((k,n)=>{const i=new Image;i.onload=()=>k(i);i.onerror=n;i.src=base+u});
const tG=TX(),tM=TX(),tH=TX(),tL=TX();sube(tH,new ImageData(new Uint8ClampedArray([150,190,225,255]),1,1));sube(tL,new ImageData(1,1));let Q=[0,0,1,1];
let nB=0,nP=0,bB,bP;const o={listo:false,hotel:false,FIN};
const az=(s=>()=>(s=s*16807%2147483647)/2147483647)(77);
function arma(J){const B=[],P=[];let i=0,j=0;const C=J.c.map(([x,y,n])=>{const r={x,y,i0:i,n};i+=n;const dx=Math.abs(x-1780);r.t=.1+dx/1000*.95+(1150-y)/720*.1+az()*.28;r.a=az();r.b=az();return r});
  const de=v=>C.findIndex(c=>v>=c.i0&&v<c.i0+c.n),tr=C.map(()=>[]);for(let k=0;k<J.t.length;k+=3)tr[de(J.t[k])].push(J.t[k],J.t[k+1],J.t[k+2]);
  [...C.keys()].sort((a,b)=>C[b].t-C[a].t).forEach(k=>{const c=C[k];for(const cp of[0,1])for(const v of tr[k])B.push(J.v[v*2],J.v[v*2+1],c.x,c.y,c.t,c.a,c.b,cp)});
  for(const c of C){const h=c.t+Math.sqrt(Math.max(20,AGUA-c.y)*2/G),f=.6+(AGUA-c.y)/700;
    for(let k=0;k<(chico?9:14);k++){const a=-Math.PI/2+(az()-.5)*1.1,v=(260+az()*480)*f;P.push(c.x+(az()-.5)*130,AGUA,Math.cos(a)*v,Math.sin(a)*v,h+az()*.12,.55+az()*.5,4+az()*9,0)}
    for(let k=0;k<4;k++)P.push(c.x+(az()-.5)*170,AGUA-20,(az()-.5)*190,-(60+az()*230)*f,h+az()*.15,.9+az()*.8,(190+az()*210)*f,1);
    for(let k=0;k<5;k++)P.push(c.x+(az()-.5)*110,c.y+(az()-.5)*120,(az()-.5)*90,-20+az()*40,c.t-.05+az()*.3,1.3,4+az()*10,2);}
  for(let k=0;k<16;k++)P.push(930+az()*1400,620+az()*180,(az()-.5)*16,0,az()*7.5,1.5,4+az()*6,3);
  bB=buf(new Float32Array(B));nB=B.length/8;bP=buf(new Float32Array(P));nP=P.length/8}
const Rg=chico?[1250,-400,1150,2000]:[0,-400,2400,2000];
o.va=Promise.all([im(chico?'img/glaciar_m.webp':'img/glaciar.webp'),im('img/mh.webp'),fetch(base+'hielo.json').then(r=>r.json())]).then(([g,m,J])=>{sube(tG,g);sube(tM,m);arma(J);o.listo=true;im('img/frente.webp').then(h=>{sube(tH,h);o.hotel=true;o.cambio&&o.cambio()})});
// el título va pintado sobre el hielo y se cae con él. r: rectángulo en la foto
o.letra=(c,r)=>{gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL,false);sube(tL,c);Q=r};
let W=1,A=1,D=1;o.tam=(w,a,d)=>{W=w;A=a;D=d;cv.width=Math.round(w*d);cv.height=Math.round(a*d)};
const ata=(p,b)=>{gl.bindBuffer(gl.ARRAY_BUFFER,b);for(const[n,f]of[['a',0],['b',16]]){const l=p.a(n);gl.enableVertexAttribArray(l);gl.vertexAttribPointer(l,4,gl.FLOAT,false,32,f)}};
const cuad=()=>{gl.bindBuffer(gl.ARRAY_BUFFER,bq);const l=P1.a('p');gl.enableVertexAttribArray(l);gl.vertexAttribPointer(l,2,gl.FLOAT,false,0,0);gl.drawArrays(gl.TRIANGLE_STRIP,0,4)};
const pon=(p,v,r,tex)=>{gl.useProgram(p.p);const u=p.u;gl.uniform3fv(u.V,v);gl.uniform2f(u.S,W,A);if(u.R)gl.uniform4fv(u.R,r);const k=[['A',tex],['M',tM],['L',tL]];k.forEach(([n,t],i)=>{if(u[n]){gl.activeTexture(gl.TEXTURE0+i);gl.bindTexture(gl.TEXTURE_2D,t);gl.uniform1i(u[n],i)}});gl.activeTexture(gl.TEXTURE0)};
// t: segundos, T: avance del derrumbe (0 a FIN), K: grietas (0 a 1), c: vista del glaciar, h: vista del hotel, paso: ya se cruzó el hueco
o.pinta=(t,T,K,c,h,paso)=>{gl.viewport(0,0,cv.width,cv.height);gl.enable(gl.BLEND);gl.blendFunc(gl.ONE,gl.ONE_MINUS_SRC_ALPHA);
  pon(P1,h,[0,-300,1920,1580],tH);gl.uniform1f(P1.u.modo,0);cuad();if(paso)return;
  pon(P1,c,Rg,tG);gl.uniform1f(P1.u.modo,1);gl.uniform1f(P1.u.t,t);cuad();
  // hielo entero por debajo hasta que arranca el derrumbe: tapa las rendijas entre bloques
  const en=Math.min(1,Math.max(0,(.34-T)/.24));if(en>0){gl.uniform1f(P1.u.modo,3);gl.uniform1f(P1.u.t,en);gl.uniform4fv(P1.u.Q,Q);cuad()}
  pon(P2,c,Rg,tG);gl.uniform1f(P2.u.T,T);gl.uniform1f(P2.u.K,K);gl.uniform4fv(P2.u.Q,Q);ata(P2,bB);gl.drawArrays(gl.TRIANGLES,0,nB);
  pon(P1,c,Rg,tG);gl.uniform1f(P1.u.modo,2);gl.uniform1f(P1.u.t,t);cuad();
  pon(P3,c);gl.uniform1f(P3.u.T,T);gl.uniform1f(P3.u.t,t);gl.uniform1f(P3.u.D,D);ata(P3,bP);gl.drawArrays(gl.POINTS,0,nP)};
return o};
