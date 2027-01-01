(function(){
var $=function(s){return document.querySelector(s)},mov=document.documentElement.classList.contains('mov');
var cv=$('#cv'),c=cv.getContext('2d'),est=$('#est'),RO='#f7a3c4',BL='#f6f2f0';
var S={W:12,D:7,n:7,f:'uve',m:'juntos',art:true};
if(innerWidth<700){S.W=8;S.D=6;S.n=5;$('#an').value=8;$('#fo').value=6;$('#ba').value=5}
/* ocho tiempos: cadera, inclinación, pies y manos (manos desde el pecho). Medidas en alturas de persona */
var P=[
{h:[.07,.475],l:.02,a:[-.13,0],b:[.23,0],i:[-.31,.03],d:[.31,.03],s:1},
{h:[.05,.5],l:0,a:[-.02,0],b:[.11,.02],i:[.07,-.06],d:[-.05,-.12],s:.8},
{h:[-.1,.41],l:-.05,a:[-.27,0],b:[.13,0],i:[-.13,.29],d:[.2,-.21],s:1},
{h:[0,.505],l:0,a:[-.09,0],b:[.09,0],i:[-.15,.28],d:[.15,.28],s:1},
{h:[0,.33],l:0,a:[-.23,0],b:[.23,0],i:[-.21,-.21],d:[.21,-.21],s:1},
{h:[-.05,.495],l:-.06,a:[-.05,0],b:[.33,.2],i:[-.27,.15],d:[.18,-.17],s:1},
{h:[.02,.49],l:.03,a:[-.02,0],b:[.07,.05],i:[-.05,.08],d:[.06,.1],s:.45},
{h:[.07,.48],l:-.07,a:[-.15,0],b:[.12,0],i:[-.13,-.24],d:[.24,.21],s:1}];
function esp(p){var x=function(v){return[-v[0],v[1]]};return{h:x(p.h),l:-p.l,a:x(p.b),b:x(p.a),i:x(p.d),d:x(p.i),s:p.s}}
var Q=P.concat(P.map(esp));
function mz(a,b,t){var k=function(u,v){return[u[0]+(v[0]-u[0])*t,u[1]+(v[1]-u[1])*t]};return{h:k(a.h,b.h),l:a.l+(b.l-a.l)*t,a:k(a.a,b.a),b:k(a.b,b.b),i:k(a.i,b.i),d:k(a.d,b.d),s:a.s+(b.s-a.s)*t}}
function pose(t){t=((t%16)+16)%16;var i=Math.floor(t),u=t-i,e=Math.min(1,u/.52);e=1-Math.pow(1-e,3);var p=mz(Q[(i+15)%16],Q[i],e);p.h=[p.h[0],p.h[1]-Math.sin(Math.min(1,u/.52)*Math.PI)*.018];return p}
/* dos huesos: dónde queda la rodilla o el codo */
function art(o,f,l,dir){var dx=f[0]-o[0],dy=f[1]-o[1],r=Math.hypot(dx,dy)||1e-4,m=Math.min(r,l*2*.999),x=Math.sqrt(Math.max(0,l*l-m*m/4)),fx=o[0]+dx/r*m,fy=o[1]+dy/r*m;return[[(o[0]+fx)/2-dy/r*x*dir,(o[1]+fy)/2+dx/r*x*dir],[fx,fy]]}
function figura(x,y,k,p,col,sombra){
 var X=function(v){return[x+v[0]*k,y-v[1]*k]},L=function(a,b,w1,w2){a=X(a);b=X(b);w1*=k;w2*=k;var g=Math.atan2(b[1]-a[1],b[0]-a[0]);c.beginPath();c.arc(a[0],a[1],w1,g+Math.PI/2,g-Math.PI/2);c.arc(b[0],b[1],w2,g-Math.PI/2,g+Math.PI/2);c.closePath();c.fill()};
 var H=p.h,C=[H[0]+p.l,H[1]+.29],sw=.083*p.s,hw=.043*(.55+.45*p.s),hi=[H[0]-hw,H[1]],hd=[H[0]+hw,H[1]],si=[C[0]-sw,C[1]],sd=[C[0]+sw,C[1]];
 var ki=art(hi,[p.a[0],p.a[1]+.03],.25,-1),kd=art(hd,[p.b[0],p.b[1]+.03],.25,1),ei=art(si,[C[0]+p.i[0],C[1]+p.i[1]],.15,p.i[1]>.05?-1:1),ed=art(sd,[C[0]+p.d[0],C[1]+p.d[1]],.15,p.d[1]>.05?1:-1);
 c.fillStyle='#0006';c.beginPath();var pi=X([(p.a[0]+p.b[0])/2,0]);c.ellipse(pi[0],pi[1],k*(.1+Math.abs(p.a[0]-p.b[0])*.55),k*.035,0,0,7);c.fill();
 c.fillStyle=col;
 L(hi,ki[0],.054,.036);L(ki[0],ki[1],.037,.022);L(hd,kd[0],.054,.036);L(kd[0],kd[1],.037,.022);
 L(ki[1],[ki[1][0]-.045,Math.max(.014,ki[1][1]-.016)],.022,.015);L(kd[1],[kd[1][0]+.045,Math.max(.014,kd[1][1]-.016)],.022,.015);
 var t=[[si[0]-.012,si[1]+.015],[sd[0]+.012,sd[1]+.015],[H[0]+p.l*.4+.068*(.6+.4*p.s),H[1]+.12],[hd[0]+.038,hd[1]+.01],[hd[0]+.03,hd[1]-.03],[hi[0]-.03,hi[1]-.03],[hi[0]-.038,hi[1]+.01],[H[0]+p.l*.4-.068*(.6+.4*p.s),H[1]+.12]].map(X);c.beginPath();c.moveTo(t[0][0],t[0][1]);t.forEach(function(v){c.lineTo(v[0],v[1])});c.closePath();c.lineJoin='round';c.lineWidth=.02*k;c.strokeStyle=col;c.fill();c.stroke();
 L(si,ei[0],.034,.026);L(ei[0],ei[1],.025,.017);L(sd,ed[0],.034,.026);L(ed[0],ed[1],.025,.017);
 var q=[C[0]+p.l*.5,C[1]+.118];L([C[0],C[1]],q,.03,.027);q=X(q);c.beginPath();c.ellipse(q[0],q[1],.05*k,.064*k,p.l*2,0,7);c.fill()}
/* formaciones en metros, x al centro, z desde el borde del público */
function plan(){var n=S.n,W=S.W,D=S.D,r=[],i,m=.7,z0=S.art?Math.min(2.15,D*.45):m,aw=W/2-m,ad=Math.max(.01,D-m-z0);
 if(S.f==='linea'){for(i=0;i<n;i++)r.push([n>1?-aw+2*aw*i/(n-1):0,z0+ad*.35]);var t=n>1?2*aw/(n-1):0;if(t>2.2)r=r.map(function(p){return[p[0]*2.2/t,p[1]]})}
 else if(S.f==='uve'){var h=Math.ceil((n-1)/2)||1,px=Math.min(1.7,aw/h),pz=Math.min(1.25,ad/h);r.push([0,z0]);for(i=1;i<n;i++){var k=Math.ceil(i/2);r.push([(i%2?-1:1)*px*k,z0+pz*k])}}
 else if(S.f==='bloque'){var best=null;for(var co=1;co<=n;co++){var fi=Math.ceil(n/co),dx=co>1?2*aw/(co-1):9,dz=fi>1?ad/(fi-1):9,d=Math.min(dx,dz);if(!best||d>best.d+.01)best={d:d,co:co,fi:fi}}
  var dx=Math.min(2.1,best.co>1?2*aw/(best.co-1):0),dz=Math.min(2,best.fi>1?ad/(best.fi-1):0);for(i=0;i<n;i++){var f=Math.floor(i/best.co),en=f===best.fi-1?n-f*best.co:best.co;r.push([(i%best.co-(en-1)/2)*dx,z0+f*dz])}}
 else{if(n===1)return[[0,z0+ad/2]];var R=Math.min(1,1.9*n/(2*Math.PI)/Math.max(aw,ad/2));for(i=0;i<n;i++){var g=-Math.PI/2+i/n*Math.PI*2;r.push([Math.cos(g)*aw*R,z0+ad/2+Math.sin(g)*ad/2*Math.max(R,Math.min(1,1.9*n/(2*Math.PI)/(ad/2)))])}}
 return r}
function sep(r){var m=99;for(var i=0;i<r.length;i++)for(var j=0;j<i;j++)m=Math.min(m,Math.hypot(r[i][0]-r[j][0],r[i][1]-r[j][1]));if(S.art)r.forEach(function(p){m=Math.min(m,Math.hypot(p[0],p[1]-.6))});return m}
var NF={uve:'uve',linea:'línea',bloque:'bloque',circulo:'círculo'},met=function(v){return(Math.round(v*10)/10).toString().replace('.',',')};
function estado(){var d=sep(plan()),n=S.n,t;if(n===1&&!S.art)t='Un solo, con todo el escenario para moverse.';else if(d>=1.5)t='Entran cómodos: '+met(Math.min(d,9))+' m entre uno y otro.';
 else{var k=n,g=S.n;while(k>1){S.n=--k;if(sep(plan())>=1.5)break}var ok=sep(plan())>=1.5;S.n=g;t=(d>=1?'Quedan justos: ':'Se van a chocar: ')+met(d)+' m entre uno y otro. '+(ok?'En '+NF[S.f]+(k===1?' va mejor con uno solo.':' van cómodos hasta '+k+'.'):'Probá con otra formación o más fondo.')}
 est.textContent=t;$('#oa').textContent=S.W+' m';$('#of').textContent=S.D+' m';$('#ob').textContent=n}
var pos=[],ori=[],des=[],tr=1;
function nueva(){var q=plan();ori=q.map(function(p,i){return pos[i]?pos[i].slice():[p[0]<0?-S.W/2-1:S.W/2+1,p[1]]});des=q;tr=corre?0:1;estado();if(!corre){pos=q.map(function(p){return p.slice()});dib()}}
var beat=7.6,corre=mov,ult=0,visto=true,raf=0,bpm=104;
function dib(){var w=cv.width,h=cv.height;c.setTransform(1,0,0,1,0,0);c.fillStyle='#0b0a0b';c.fillRect(0,0,w,h);
 var tel=cv.parentNode.clientWidth<700,cam=tel?4.2:2.7,dist=Math.max(tel?5.5:7,S.W*(tel?.6:.75)),zf=Math.min(tel?2:1.1,S.D*.4),hor=0,f=w*(tel?.97:.9)*(dist+zf)/S.W,ap=(tel?62:24)*(w/cv.parentNode.clientWidth),alto=S.W<7?3.4:4.4,pr=function(x,y,z){var k=f/(dist+z);return[w/2+x*k,hor+(cam-y)*k,k]};
 var tot=(cam/dist+(alto-cam)/(dist+S.D))*f*1.04,dis=h-ap-h*.03;if(tot>dis)f*=dis/tot,tot=dis;hor=ap+(dis-tot)/2+(alto-cam)*f/(dist+S.D);
 var A=pr(-S.W/2,0,0),B=pr(S.W/2,0,0),C2=pr(S.W/2,0,S.D),D2=pr(-S.W/2,0,S.D),al=alto*C2[2],i;
 /* pantalla del fondo con el tiempo */
 c.fillStyle='#241a1f';c.fillRect(D2[0],C2[1]-al,C2[0]-D2[0],al);
 var nt=Math.floor(((beat%8)+8)%8)+1,u=beat-Math.floor(beat),th=al*1.18;c.save();c.beginPath();c.rect(D2[0],C2[1]-al,C2[0]-D2[0],al);c.clip();c.fillStyle=RO;c.globalAlpha=corre?.55+.45*Math.max(0,1-u*2.2):.8;c.font='900 '+th+'px T';c.textAlign='center';c.textBaseline='alphabetic';c.fillText(nt,w/2,C2[1]-al*.08);c.restore();
 c.fillStyle='#4a3b42';c.beginPath();[A,B,C2,D2].forEach(function(p,i){i?c.lineTo(p[0],p[1]):c.moveTo(p[0],p[1])});c.closePath();c.fill();
 c.strokeStyle='#ffffff1f';c.lineWidth=w/900;c.beginPath();for(i=1;i<S.W;i++){var a=pr(-S.W/2+i,0,0),b=pr(-S.W/2+i,0,S.D);c.moveTo(a[0],a[1]);c.lineTo(b[0],b[1])}for(i=1;i<S.D;i++){a=pr(-S.W/2,0,i);b=pr(S.W/2,0,i);c.moveTo(a[0],a[1]);c.lineTo(b[0],b[1])}c.stroke();
 var bd=Math.min(h-A[1],A[2]*.35);c.fillStyle='#1b1518';c.fillRect(A[0],A[1],B[0]-A[0],bd);c.fillStyle=RO;c.fillRect(A[0],A[1],B[0]-A[0],Math.max(3,h*.006));
 var L=pos.map(function(p,i){return{p:p,i:i}});if(S.art)L.push({p:[0,.6],i:-1});L.sort(function(a,b){return b.p[1]-a.p[1]});
 L.forEach(function(o){var q=pr(o.p[0],0,o.p[1]),r=S.m==='cadena'&&o.i>=0?(Math.abs(o.p[0])/(S.W/2))*2+o.p[1]/S.D*1:0,v=o.p[1]/S.D,g=Math.round(246-78*v);
  figura(q[0],q[1],q[2]*1.74,pose(beat-r),o.i<0?RO:'rgb('+g+','+(g-5)+','+(g-5)+')')})}
function paso(t){raf=0;if(!corre||!visto)return;var d=Math.min(.05,(t-(ult||t))/1000);ult=t;var v=Math.floor(beat);beat+=d*bpm/60;if(Math.floor(beat)!==v)golpe(Math.floor(beat));
 if(tr<1){tr=Math.min(1,tr+d/1.15);var e=tr<.5?2*tr*tr:1-Math.pow(-2*tr+2,2)/2;pos=des.map(function(p,i){return[ori[i][0]+(p[0]-ori[i][0])*e,ori[i][1]+(p[1]-ori[i][1])*e]})}
 dib();raf=requestAnimationFrame(paso)}
function arrancar(){ult=0;if(!raf)raf=requestAnimationFrame(paso)}
/* ritmo: bombo y palma hechos en el momento */
var ac=null,son=false;
function golpe(b){if(!son||!ac)return;var t=ac.currentTime+.01,g=ac.createGain();g.connect(ac.destination);if(b%2===0){var o=ac.createOscillator();o.frequency.setValueAtTime(130,t);o.frequency.exponentialRampToValueAtTime(42,t+.14);g.gain.setValueAtTime(.55,t);g.gain.exponentialRampToValueAtTime(.001,t+.24);o.connect(g);o.start(t);o.stop(t+.25)}
 else{var n=ac.createBuffer(1,ac.sampleRate*.12,ac.sampleRate),x=n.getChannelData(0);for(var i=0;i<x.length;i++)x[i]=(Math.random()*2-1)*Math.pow(1-i/x.length,3);var s=ac.createBufferSource(),f=ac.createBiquadFilter();s.buffer=n;f.type='bandpass';f.frequency.value=1500;g.gain.value=.5;s.connect(f);f.connect(g);s.start(t)}}
function bp(){$('#play').textContent=corre?'Pausar':'Ver bailar';$('#play').setAttribute('aria-pressed',corre)}
$('#play').onclick=function(){corre=!corre;bp();if(corre)arrancar();else{pos=des.map(function(p){return p.slice()});tr=1;dib()}};
$('#son').onclick=function(){son=!son;if(son){ac=ac||new(window.AudioContext||window.webkitAudioContext)();ac.resume();if(!corre){corre=true;bp();arrancar()}}this.textContent=son?'Apagar el ritmo':'Prender el ritmo';this.setAttribute('aria-pressed',son)};
function seg(id,L,k){L.forEach(function(o){var b=document.createElement('button');b.type='button';b.textContent=o[1];b.setAttribute('aria-pressed',S[k]===o[0]);b.onclick=function(){S[k]=o[0];[].forEach.call($(id).children,function(x){x.setAttribute('aria-pressed',x===b)});nueva()};$(id).appendChild(b)})}
seg('#fm',[['uve','Uve'],['linea','Línea'],['bloque','Bloque'],['circulo','Círculo']],'f');seg('#md',[['juntos','Todos juntos'],['cadena','En cadena']],'m');
[['#an','W'],['#fo','D'],['#ba','n']].forEach(function(r){$(r[0]).oninput=function(){S[r[1]]=+this.value;nueva()}});$('#ar').onchange=function(){S.art=this.checked;nueva()};
$('#co').onclick=function(){var t='Hola Mati, cómo va? Tengo un escenario de '+S.W+' m de ancho por '+S.D+' de fondo y me imagino '+(S.n===1?'un bailarín':S.n+' bailarines en '+NF[S.f])+(S.art?', con el artista al frente':'')+'. Me gustaría armar la coreografía con vos. Cómo seguimos?';
 function ok(){est.textContent='Mensaje copiado. Pegalo en su Instagram.'}
 function pl(){var a=document.createElement('textarea');a.value=t;a.style.cssText='position:fixed;opacity:0';document.body.appendChild(a);a.select();var r=false;try{r=document.execCommand('copy')}catch(e){}a.remove();r?ok():est.textContent=t}
 navigator.clipboard?navigator.clipboard.writeText(t).then(ok,pl):pl()};
function med(){var w=cv.parentNode.clientWidth,d=Math.min(2,devicePixelRatio||1),h=w<700?w*.98:Math.min(w*.5,innerHeight*.78);cv.width=Math.round(w*d);cv.height=Math.round(h*d);dib()}
addEventListener('resize',med);bp();nueva();pos=des.map(function(p){return p.slice()});tr=1;med();document.fonts&&document.fonts.load('900 100px T').then(dib);
new IntersectionObserver(function(e){visto=e[0].isIntersecting;if(visto&&corre)arrancar()}).observe(cv);
})();
