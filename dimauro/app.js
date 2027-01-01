(()=>{const $=(s,e=document)=>e.querySelector(s),$$=(s,e=document)=>[...e.querySelectorAll(s)];
const wa=t=>'https://wa.me/5493412500870?text='+encodeURIComponent(t),liga=(a,t)=>{a.href=wa(t);a.target='_blank';a.rel='noopener'};
$$('[data-wa]').forEach(a=>liga(a,a.dataset.wa));
const quieto=matchMedia('(prefers-reduced-motion:reduce)').matches&&!/animada/.test(location.search);
const G=Math.PI/180,lim=(v,a,b)=>Math.max(a,Math.min(b,v)),PX=39.5; // píxeles del plano por metro

/* Posición del sol en Rosario. Devuelve altura y azimut en grados */
const DIA={v:355,o:80,i:172},LAT=-32.96*G,LON=-60.65;
function sol(dia,min){const g=2*Math.PI/365*(dia-1+(min/60-12)/24),eq=229.18*(.000075+.001868*Math.cos(g)-.032077*Math.sin(g)-.014615*Math.cos(2*g)-.040849*Math.sin(2*g)),dc=.006918-.399912*Math.cos(g)+.070257*Math.sin(g)-.006758*Math.cos(2*g)+.000907*Math.sin(2*g)-.002697*Math.cos(3*g)+.00148*Math.sin(3*g);
const H=((min+eq+4*LON+180)/4-180)*G,sa=Math.sin(LAT)*Math.sin(dc)+Math.cos(LAT)*Math.cos(dc)*Math.cos(H),al=Math.asin(sa),az=Math.atan2(-Math.cos(dc)*Math.sin(H),Math.sin(dc)*Math.cos(LAT)-Math.cos(dc)*Math.sin(LAT)*Math.cos(H));return[al/G,(az/G+360)%360]}

/* Departamentos, medidos sobre los planos publicados. El frente mira a 102° (este, con la inclinación de la calle).
v: ventanas [x, y0, y1, cuarto, es living]; p: pasos del living a otros ambientes; b: balcón */
const U={
'1f':{n:'02-01',pi:2,m:58,r:[1296,18,1810,288],f:[[1299,26,1715,164],[1299,164,1492,285]],b:[1711,42,1805,165],v:[[1710,54,132,[1482,33,1706,157],1],[1302,185,257,[1311,162,1488,283]]],p:[[1480,58,88,[1311,33,1482,88]],[1480,118,157,[1436,118,1482,157]]],t:['Living',1590,125,'Cocina',1380,75,'Dormitorio',1381,179,'Balcón',1760,108]},
'1c':{n:'03-04',pi:3,m:58,r:[432,18,946,288],f:[[516,26,942,164],[750,164,942,285]],b:[438,42,520,165],v:[[519,54,132,[522,33,760,157],1],[936,185,257,[752,161,932,283]]],p:[[760,57,90,[760,33,932,90]],[760,120,157,[760,120,805,157]]],t:['Living',655,125,'Cocina',853,75,'Dormitorio',862,179,'Balcón',479,108]},
'2f':{n:'04-01',pi:4,m:95,r:[1296,18,1810,374],f:[[1299,26,1715,286],[1540,160,1744,371]],b:[1711,42,1804,371],bb:[[1711,42,1804,164],[1744,160,1804,371]],v:[[1709,57,137,[1579,34,1736,285],1],[1738,176,255,[1579,160,1736,285],1],[1302,59,132,[1311,34,1502,158]],[1302,184,258,[1311,161,1470,282]]],p:[[1579,161,197,[1475,161,1581,197]]],t:['Living',1644,171,'Cocina',1661,324,'Dormitorio',1368,139,'Dormitorio',1368,179,'Balcón',1772,232]},
'2c':{n:'04-03',pi:4,m:95,r:[432,18,946,374],f:[[514,26,942,286],[496,284,703,371]],b:[438,42,516,371],bb:[[438,42,516,280],[438,278,497,371]],v:[[517,57,137,[520,34,661,285],1],[517,177,255,[520,34,661,285],1],[936,59,132,[731,34,932,158]],[936,184,258,[772,161,932,282]]],p:[[661,161,197,[659,161,768,197]]],t:['Living',590,169,'Cocina',580,324,'Dormitorio',862,139,'Dormitorio',862,179,'Balcón',478,212]},
'3f':{n:'08-01',pi:9,m:116,r:[1296,14,1812,494],f:[[1299,20,1715,286],[1540,160,1746,490]],b:[1713,42,1806,487],bb:[[1713,42,1806,164],[1728,160,1806,382],[1746,380,1806,487],[1696,418,1750,450]],v:[[1725,183,264,[1558,162,1722,452],1],[1725,268,378,[1558,162,1722,452],1],[1710,54,133,[1535,28,1706,158]],[1302,61,130,[1311,28,1452,158]],[1302,186,257,[1311,161,1470,282]]],p:[[1558,162,198,[1475,122,1560,198]]],t:['Living',1634,289,'Cocina',1605,440,'Dormitorio',1632,139,'Dormitorio',1366,139,'Dormitorio',1366,179,'Balcón',1768,300]},
'3c':{n:'08-02',pi:9,m:116,r:[432,14,946,494],f:[[500,20,942,286],[494,160,703,490]],b:[438,42,500,487],bb:[[438,42,502,164],[438,160,518,382],[438,380,497,487],[495,418,549,450]],v:[[520,183,264,[522,162,682,452],1],[520,268,378,[522,162,682,452],1],[503,54,133,[506,28,690,158]],[936,61,130,[775,28,932,158]],[936,186,257,[772,161,932,282]]],p:[[682,162,198,[680,122,768,198]]],t:['Living',597,289,'Cocina',625,440,'Dormitorio',592,139,'Dormitorio',862,139,'Dormitorio',862,179,'Balcón',474,300]}};
const E={d:'2',l:'f',e:'i',h:570},cual=()=>E.d+E.l;

/* Luz que pasa por una ventana: el tramo de piso que alcanza. Tiene en cuenta el techo del balcón de arriba y, en el patio, el otro bloque */
function rayo(u,X,cara,D,patio,alt,az,h0,h1){const sx=Math.cos((az-102)*G),sy=-Math.cos((az-12)*G),c=cara*sx;if(alt<1.5||c<.02)return null;const tp=Math.tan(alt*G)/c;if(D>0)h1=Math.min(h1,2.6-D*tp);if(patio)h0=Math.max(h0,(12-u.pi)*2.9-9.1*tp);if(h1-h0<.04)return null;const k=PX/Math.tan(alt*G);return{a:[-sx*k*h0,-sy*k*h0],z:[-sx*k*h1,-sy*k*h1],lejos:[-sx*900,-sy*900],hondo:(h1-h0)/tp}}
function luces(u,alt,az){const L=[],fr=E.l=='f'?1:-1,borde=fr>0?u.b[2]-3:u.b[0]+3;
const bl=rayo(u,borde,fr,0,0,alt,az,0,2.6);if(bl)L.push({x:borde,y0:u.b[1],y1:u.b[3],r:bl,q:0,bal:1});
for(const[x,y0,y1,q,li]of u.v){const cara=x>(q[0]+q[2])/2?1:-1,patio=cara!=fr,r=rayo(u,x,cara,patio?0:Math.abs(borde-x)/PX,patio,alt,az,patio?.9:0,2.1);if(r){const m=(y0+y1)/2;for(const[a,b]of[[y0+1.5,m-1.2],[m+1.2,y1-1.5]])L.push({x,y0:a,y1:b,r,q,li})}}return L}
function enLiving(u,dia,min){const[a,z]=sol(dia,min);return luces(u,a,z).some(l=>l.li&&l.r.hondo>.35)}
function rango(u,dia){let a=0,b=0;for(let m=300;m<1260;m+=5)if(enLiving(u,dia,m)){a=a||m;b=m}return[a,b]}
const hora=m=>Math.floor(m/60)+':'+String(m%60).padStart(2,'0');

/* Colores según la altura del sol */
const C=[[-12,'1a1f45','3e4468'],[-3.6,'4a3d72','6a6790'],[-2.4,'e98a5c','8f84a0'],[2,'f6a765','a79bab'],[9,'fbd08c','b7b0bb'],[20,'b5dbee','bcc3d4'],[50,'8fcbec','c3cad9']].map(c=>[c[0],...c.slice(1).map(h=>[0,2,4].map(i=>parseInt(h.substr(i,2),16)))]);
function tono(a){a=lim(a,-12,50);let i=0;while(i<C.length-2&&a>C[i+1][0])i++;const t=(a-C[i][0])/(C[i+1][0]-C[i][0]);return[1,2].map(k=>'rgb('+C[i][k].map((v,j)=>Math.round(v+(C[i+1][k][j]-v)*t))+')')}

const cv=$('#cv'),x=cv.getContext('2d'),pl=$('#pl'),ini=$('#ini'),im={};let w=0,h=0,d=1;
function carga(k){if(!im[k]){im[k]=new Image;im[k].onload=pinta;im[k].src='img/u'+k+'.webp'}return im[k]}
// de noche las líneas del plano van claras
function clara(g){if(!g.cl){const c=g.cl=document.createElement('canvas');c.width=g.naturalWidth;c.height=g.naturalHeight;const q=c.getContext('2d');q.drawImage(g,0,0);q.globalCompositeOperation='source-in';q.fillStyle='#cfcdec';q.fillRect(0,0,c.width,c.height)}return g.cl}
function pinta(){if(!w)return;const u=U[cual()],[alt,az]=sol(DIA[E.e],E.h),[cielo,piso]=tono(alt),claro=alt>-3;
ini.style.setProperty('--c',cielo);ini.classList.toggle('no',!claro);
// cada lado del plano lleva el nombre de lo que tiene enfrente
const mg=w<520?17:26,[X0,Y0,X1,Y1]=u.r,s=Math.min((w-2*mg)/(X1-X0),h/(Y1-Y0)),ox=(w-(X1-X0)*s)/2-X0*s,oy=(h-(Y1-Y0)*s)/2-Y0*s;
x.setTransform(d,0,0,d,0,0);x.clearRect(0,0,w,h);x.setTransform(d*s,0,0,d*s,d*ox,d*oy);
const rc=(q)=>x.rect(q[0],q[1],q[2]-q[0],q[3]-q[1]);x.fillStyle=piso;x.beginPath();u.f.forEach(rc);x.fill();x.beginPath();(u.bb||[u.b]).forEach(rc);x.fillStyle=piso;x.fill();x.fillStyle=claro?'#ffffff38':'#ffffff10';x.fill();
const F='#ffd84d',fuerza=lim((alt-1)/5,0,1);
const cuad=(l,a,z)=>{x.beginPath();x.moveTo(l.x+a[0],l.y0+a[1]);x.lineTo(l.x+a[0],l.y1+a[1]);x.lineTo(l.x+z[0],l.y1+z[1]);x.lineTo(l.x+z[0],l.y0+z[1]);x.closePath()};
x.fillStyle=F;x.globalAlpha=.35+.65*fuerza;for(const l of luces(u,alt,az)){x.save();x.beginPath();l.q?rc(l.q):(u.bb||[u.b]).forEach(rc);x.clip();cuad(l,l.r.a,l.r.z);x.fill();x.restore();
if(l.li)for(const[px,y0,y1,q]of u.p){x.save();x.beginPath();rc(q);x.clip();cuad({x:px,y0,y1},[0,0],l.r.lejos);x.clip();cuad(l,l.r.a,l.r.z);x.fill();x.restore()}}
x.globalAlpha=1;x.strokeStyle=claro?'#1c1a2b':'#cfcdec';x.lineWidth=2;const b=u.b,fr=E.l=='f',e=fr?b[2]-1:b[0]+1;x.beginPath();x.moveTo(fr?b[0]:b[2],b[1]+1);x.lineTo(e,b[1]+1);x.lineTo(e,b[3]-1);x.lineTo(fr?b[0]:b[2],b[3]-1);x.stroke();
const g=carga(cual());if(g.complete&&g.naturalWidth)x.drawImage(claro?g:clara(g),X0,Y0,X1-X0,Y1-Y0);
x.setTransform(d,0,0,d,0,0);x.textAlign='center';x.textBaseline='middle';const ft=lim(11.5*s*1.15,11,17);x.font=`600 ${ft}px M,sans-serif`;x.fillStyle=claro?'#1c1a2b':'#fff';const chico=s<.95;
for(let i=0;i<u.t.length;i+=3){const t=u.t[i];if(chico&&t=='Balcón'&&x.measureText(t).width>(b[2]-b[0])*s)continue;x.fillText(t,u.t[i+1]*s+ox,u.t[i+2]*s+oy)}
x.font=`600 ${w<520?12.5:15}px M,sans-serif`;const izq=fr?'Patio interno':'Contrafrente, oeste',der=fr?'Calle Mitre, este':'Patio interno';for(const[t,px,a]of[[izq,X0*s+ox-mg*.55,-1],[der,X1*s+ox+mg*.55,1]]){x.save();x.translate(px,h/2);x.rotate(a*Math.PI/2);x.fillText(t,0,0);x.restore()}
// edificio y disco del sol (se mira hacia el noroeste: de mañana el sol queda a la espalda)
const ed=$('#ed').style,man=lim(Math.cos((az-102)*G),0,1)*lim(alt/10,0,1),lu=alt<-4?.34:alt<2?.34+(alt+4)/6*.36:.74+.42*man;ed.filter=`brightness(${lu.toFixed(2)}) saturate(${(alt<0?.7:1+.15*man).toFixed(2)})`;
const so=$('#sol'),q=((az-240+360)%360)/130;so.style.opacity=q<1.02&&alt>-3?1:0;if(q<1.02)so.style.transform=`translate(${(.34+.6*q)*ini.clientWidth}px,${(.66-.62*lim(alt/78,-.06,1))*(ini.clientWidth>1000?ini.clientHeight:$('.ti').offsetTop+$('.ti').offsetHeight)}px)`;
$('#hh').textContent=hora(E.h);$('#hr').value=E.h;$('#hr').setAttribute('aria-valuetext',hora(E.h))}
const EP={v:'verano',o:'otoño y primavera',i:'invierno'};
function textos(){const u=U[cual()],[a,b]=rango(u,DIA[E.e]),R=m=>hora(Math.round(m/10)*10),pz=u.pi==9?'Pisos 8 a 10':'Piso '+u.pi;
$('#rs').innerHTML=a?`<b>En ${EP[E.e]}, el sol entra al living de ${R(a)} a ${R(b)}.</b> ${pz}, ${E.d} dormitorio${E.d>1?'s':''}, ${u.m} m².`:`<b>En ${EP[E.e]}, al living no le da el sol directo.</b> ${pz}, ${u.m} m².`;
const fr=$('#fr').style;fr.left=(a-360)/9+'%';fr.width=Math.max(0,(b-a)/9)+'%';
$$('.op button').forEach(o=>o.setAttribute('aria-pressed',E[o.dataset.k]==o.dataset.v));
const lado=E.l=='f'?'a la calle Mitre':'al contrafrente';$('#ft').textContent=`¿Queda alguno con sol a la ${E.l=='f'?'mañana':'tarde'}?`;
const t=`Hola, busco un departamento de ${E.d} dormitorio${E.d>1?'s':''} que dé ${lado} en DM61, Mitre 1866. ¿Qué queda disponible?`;$('#ms').textContent='“'+t+'”';liga($('#mw'),t);return[a,b]}
let raf=0,auto=true;const medio=()=>{const[a,b]=rango(U[cual()],DIA[E.e]);return a?Math.round((a*.62+b*.38)/5)*5:600};
function lleva(de,a,ms){cancelAnimationFrame(raf);if(quieto){E.h=a;return pinta()}const t0=performance.now();(function f(t){const k=lim((t-t0)/ms,0,1),e=k<.5?2*k*k:1-2*(1-k)*(1-k);E.h=Math.round(de+(a-de)*e);pinta();if(k<1)raf=requestAnimationFrame(f)})(t0)}
$$('.op button').forEach(o=>o.onclick=()=>{auto=false;E[o.dataset.k]=o.dataset.v;textos();lleva(E.h,medio(),900)});
$('#hr').oninput=e=>{auto=false;cancelAnimationFrame(raf);E.h=+e.target.value;pinta()};
function mide(){w=pl.clientWidth;h=pl.clientHeight;d=Math.min(devicePixelRatio||1,2.5);cv.width=w*d;cv.height=h*d;pinta()}
new ResizeObserver(mide).observe(pl);textos();E.h=medio();mide();document.fonts&&document.fonts.ready.then(pinta);
if(!quieto){const fin=medio();E.h=400;const t=setTimeout(()=>{if(!auto)return;const t0=performance.now();(function f(n){if(!auto)return;const k=lim((n-t0)/8500,0,1);E.h=Math.round(400+(1190-400)*k);pinta();if(k<1)raf=requestAnimationFrame(f);else raf=setTimeout(()=>auto&&lleva(1190,fin,1600),500)})(t0)},700)}
if(!quieto){document.documentElement.classList.add('an');const o=new IntersectionObserver(l=>l.forEach(e=>{if(e.isIntersecting){e.target.classList.add('v');o.unobserve(e.target)}}),{rootMargin:'0px 0px -8%'});$$('.re').forEach(e=>o.observe(e))}
window.DM={E,sol,rango,U,DIA,luces};
})();
