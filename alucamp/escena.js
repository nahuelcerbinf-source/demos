'use strict';
/* La camioneta real, separada en piezas. Medidas en unidades del dibujo (1400 de ancho). */
window.Escena=function(caja){
 const HX=826,HY=523.6,BA=2.7,AB=28.1,co=(v,a=0,b=1)=>Math.max(a,Math.min(b,v)),ss=t=>{t=co(t);return t*t*(3-2*t)},rad=Math.PI/180;
 const im=(n,c='')=>{const[x,y,w,h]=CP[n];return`<img class="z ${c}" data-p="${n}" src="img/${n}.webp" alt="" width="${w}" height="${h}" style="left:${x}px;top:${y}px">`};
 caja.innerHTML=`<img class="fo" src="img/fondo.webp" alt=""><div class="ve"><div class="mv">${im('sombra')}<div class="ba"><div class="g pu">${im('puerta')}</div>${im('camioneta')}${im('rt')}${im('rd')}<div class="g te">${im('visera')}${im('lona')}${im('tapa')}</div><div class="g bo">${im('caja')}${im('panel')}</div><div class="g te b2">${im('base')}</div></div></div></div><i class="no"></i><img class="st" src="img/estrellas.webp" alt=""><div class="ve lz"><div class="mv"><i class="su"></i><img class="z" data-p="luz" src="img/lona_luz.webp" alt="" width="502" height="246" style="left:328px;top:285px"><i class="vl"></i></div></div>`;
 const q=s=>caja.querySelector(s),P={};caja.querySelectorAll('[data-p]').forEach(e=>P[e.dataset.p]=e);
 let U=1;const OR={tapa:[HX,HY],lona:[HX,HY],luz:[HX,HY],visera:[389,322],puerta:[292,639],panel:[427,527]},CX={...CP,luz:CP.lona};P.su=q('.su');P.vl=q('.vl');CX.su=[60,850,1000,150];CX.vl=[361,553,173,72];
 const E={t:1,n:1,k:'cc',x:0};
 const pone=()=>{const{t,n,k}=E,con=k!='cu',a=ss((t-.2)/.56),an=AB*a,ks=Math.tan(an*rad)/Math.tan(AB*rad),v=con?ss((t-.78)/.22):0;
  P.panel.style.transform=`scaleY(${Math.max(.001,1-ss(t/(con?.2:1))).toFixed(4)})`;P.puerta.style.transform=`scaleX(${(.3+.7*ss((t-.04)/.3)).toFixed(4)})`;
  P.tapa.style.transform=`rotate(${(an-AB).toFixed(3)}deg)`;const l=`rotate(${BA}deg) scaleY(${Math.max(.001,ks).toFixed(4)}) rotate(${-BA}deg)`;P.lona.style.transform=P.luz.style.transform=l;
  P.visera.style.transform=`rotate(${((1-v)*-62).toFixed(2)}deg) scaleX(${Math.max(.001,v).toFixed(4)})`;
  q('.no').style.opacity=q('.st').style.opacity=n.toFixed(3);P.luz.style.opacity=(con?n*a:0).toFixed(3);q('.su').style.opacity=(con?n*(.35+.65*a)*(E.x?0:1):0).toFixed(3);q('.vl').style.opacity=(n*ss(t/(con?.3:1))*(E.x?0:1)).toFixed(3)};
 const mueve=x=>{E.x=x;const gi=x/82/rad;caja.querySelectorAll('.mv').forEach(e=>e.style.transform=x?`translate3d(${Math.round(x*U)}px,0,0)`:'');P.rt.style.transform=P.rd.style.transform=`rotate(${gi.toFixed(1)}deg)`;};
 const tipo=k=>{E.k=k;caja.dataset.k=k;pone()};
 // u: escala; gy: piso en px; x0: corrimiento de la camioneta
 const mide=(u,x,gy,W,H,sin)=>{U=u;const L=sin?1270:1832,b=Math.max(1.094*u,W/L,(H-gy)/104);caja.querySelectorAll('.ve').forEach(e=>{e.style.left=Math.round(x)+'px';e.style.top=Math.round(gy-931*u)+'px'});
  for(const n in P){const[a,c,w,h]=CX[n],s=P[n].style;s.left=a*u+'px';s.top=c*u+'px';s.width=w*u+'px';s.height=h*u+'px';if(OR[n])s.transformOrigin=`${(OR[n][0]-a)*u}px ${(OR[n][1]-c)*u}px`}
  const w=1832*b,fx=Math.min(0,Math.max(W-w,sin?W-w:x+700*u-w*.66));for(const s of['.fo','.st']){const e=q(s).style;e.width=w+'px';e.height=851*b+'px';e.left=fx+'px';e.top=gy-744*b+'px'}};
 return{E,pone,mueve,tipo,mide,ss,co,listo:()=>Promise.all([...caja.querySelectorAll('img')].map(i=>i.decode().catch(()=>0)))}};
