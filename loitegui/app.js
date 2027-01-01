(()=>{const $=s=>document.querySelector(s),anim=/animada/.test(location.search)||!matchMedia('(prefers-reduced-motion:reduce)').matches;if(anim)document.documentElement.classList.add('anim');
/* portada: cae la noche y se prenden las parrillas */
const es=$('#es'),ma=$('#ma'),no=$('#no'),cv=$('#cv'),c=cv.getContext('2d'),dn=$('#dn');
// fuego x,y,tamaño; recorte del balcón; chimenea
const F=[[251,584,1.25,222,540,126,108],[132,547,1,98,500,116,92],[1058,541,1,1004,508,76,60],[121,470,.7,98,420,116,80],[248,491,.95,222,424,126,94],[1058,467,.7,1004,418,76,64],[121,390,.8,98,330,116,70],[248,391,.95,222,322,126,78],[1058,390,.85,1004,340,76,60],[122,306,.7,98,220,116,92],[250,277,.7,222,192,126,102],[1058,311,.75,1004,260,76,60]];
const CH=[[245,104,1],[278,106,.8],[132,168,.9],[1052,181,1]];
const br=new Image;br.src='img/brasa.webp';
function ajusta(){const w=es.clientWidth,h=es.clientHeight,m=innerWidth<821,k=Math.max(w/1272,h/798)*(m?1.03:1),fx=m?.02:.42,fy=m?.62:.55;ma.style.transform=`translate(${-(1272*k-w)*fx}px,${-(798*k-h)*fy}px)scale(${k})`}
addEventListener('resize',ajusta);ajusta();
let dia=false,n=0,t0=0,ult=0,vis=true,P=[],S=[];
const suave=x=>x<0?0:x>1?1:x*x*(3-2*x);
function fuego(k,t,a){const[x,y,s]=F[k];for(let i=0;i<7;i++){const f=(t*.0011*(1+i*.07)+i/7+k*.31)%1,w=Math.sin(t*.006+i*2.1+k)*2.4*f,r=(5.2-3.7*f)*s,yy=y-3-f*19*s,g=c.createRadialGradient(x+w+(i-3)*1.1*(1-f),yy,0,x+w+(i-3)*1.1*(1-f),yy,r*1.5);g.addColorStop(0,`rgba(255,${228-90*f|0},${130-100*f|0},${.85*a*(1-f*f)})`);g.addColorStop(1,'rgba(255,80,10,0)');c.fillStyle=g;c.fillRect(x-20,yy-12,40,24)}}
function pinta(t){c.clearRect(0,0,1272,798);if(n<.02)return;const e=(t-t0)/1000;
c.globalCompositeOperation='lighter';
F.forEach((f,k)=>{const a=suave((e-2.5-k*.24)/.5)*n;if(a<=0)return;const q=a*(.8+.13*Math.sin(t*.011+k*1.7)+.1*Math.sin(t*.027+k*3.1));if(br.complete&&br.naturalWidth){c.globalAlpha=Math.min(1,q);c.drawImage(br,f[3],f[4],f[5],f[6],f[3],f[4],f[5],f[6]);c.globalAlpha=1}fuego(k,t,a)});
CH.forEach((h,j)=>{const a=suave((e-4-j*.5)/2)*n;if(a<=0)return;for(let i=0;i<16;i++){const f=(t*.00008+i/16+j*.17)%1,x=h[0]+f*f*44+Math.sin(f*6+j*2+t*.0003)*6*f,y=h[1]+4-f*96,r=5+f*21,g=c.createRadialGradient(x,y,0,x,y,r);g.addColorStop(0,`rgba(140,152,190,${.11*a*h[2]*Math.min(1,f*6)*(1-f)})`);g.addColorStop(1,'rgba(140,152,190,0)');c.fillStyle=g;c.fillRect(x-r,y-r,r*2,r*2)}})}
function paso(t){requestAnimationFrame(paso);if(!vis||t-ult<32)return;const d=Math.min(80,t-ult);ult=t;if(!t0)t0=t;const o=dia?0:t-t0>700?1:0;n+=(o>n?1:-1)*Math.min(Math.abs(o-n),d/(dia?900:2100));no.style.opacity=suave(n);pinta(t)}
new IntersectionObserver(e=>vis=e[0].isIntersecting).observe(es);
if(anim)requestAnimationFrame(paso);else{n=1;t0=-9999;no.style.opacity=1;br.onload=()=>pinta(5000);if(br.complete)pinta(5000)}
dn.onclick=()=>{dia=!dia;dn.setAttribute('aria-pressed',dia);dn.querySelector('span').textContent=dia?'Ver de noche':'Ver de día';if(!dia)t0=performance.now()-1400;if(!anim){n=dia?0:1;t0=-9999;no.style.opacity=n;pinta(5000)}};

/* plano: 23 px = 1 m */
const M=23,N='http://www.w3.org/2000/svg',mi=$('#mi'),zo=$('#zo');
const U=[
{p:[155,160,405,160,405,182,575,182,575,328,365,328,365,283,155,283],j:[90,120,548,120,548,182,405,182,405,160,155,160,155,283,90,283],t:[300,262],b:[[157,166,56,92]],g:[[94,166,56,112],[170,124,230,34]],v:[78,105,512,236]},
{p:[155,283,402,283,402,522,155,522],j:[90,283,155,283,155,522,90,522],t:[300,418],b:[[157,308,56,208]],g:[[94,300,56,212]],v:[78,272,350,262]},
{p:[155,522,404,522,404,597,530,597,530,697,404,697,404,729,155,729],t:[310,640],b:[[157,548,56,178]],g:[],v:[138,508,408,234]},
{p:[537,600,620,600,620,612,772,612,772,846,537,846],j:[537,846,772,846,772,886,537,886],t:[655,745],b:[[543,789,208,54]],g:[],v:[522,590,266,304]},
{p:[772,612,820,612,820,600,935,600,935,612,1010,612,1010,846,772,846],j:[772,846,1010,846,1010,984,772,984],t:[890,745],b:[[800,789,206,54]],g:[[792,852,212,120]],v:[760,590,264,402]},
{p:[955,402,1103,402,1103,570,1135,570,1135,846,1012,846,1012,608,955,608],j:[1135,585,1178,585,1178,984,1012,984,1012,846,1135,846],t:[1054,690],b:[[1042,772,91,70]],g:[[1034,852,140,120]],v:[940,392,252,600]}];
const PB=[0,1,3,4,5],m0=[[93.42,27,70.18],[86.39,28.83,35.2],[88.29,29.1,24.2],[86.8,28.69,75.8],[94.45,34.11,76.73]],m1=[[93.42,27],[86.39,28.83],[93.15,37.04],[88.29,29.1],[86.8,28.69],[94.45,34.11]];
const E={n:8,p:2,u:3};
const el=(t,a,p)=>{const e=document.createElementNS(N,t);for(const k in a)e.setAttribute(k,a[k]);p&&p.append(e);return e},num=x=>x.toLocaleString('es-AR',{maximumFractionDigits:2});
// mesas: 60 cm por persona, 95 cm de ancho, sillas a los dos lados
const largo=q=>Math.max(1.3,q/2*.6),HO=2.15;
function entra(q,zs,us){const L=(largo(q)+.1)*M,A=HO*M;for(const z of zs){const[x,y,w,h]=z,v=h>w,fl=v?h:w,fa=v?w:h,o=us.get(z)||0;if(fa>=A-1&&fl-o>=L){us.set(z,o+L+.45*M);const c0=o+L/2+Math.max(0,o?0:0);return v?{x:x+w/2,y:y+c0,v,q,z,L}:{x:x+c0,y:y+h/2,v,q,z,L}}}}
function mesas(u,q,pb){const b=U[u].b,g=pb?U[u].g:[],us=new Map,una=entra(q,b,us);if(una)return[[una],0];us.clear();
const a=q/2%2?[q/2+1,q/2-1]:[q/2,q/2];let r=a.map(k=>entra(k,b,us));if(r.every(Boolean))return[r,0];if(!g.length)return[[],2];us.clear();r=[entra(a[0],b,us)||entra(a[0],g,us),entra(a[1],g,us)];if(r.every(Boolean))return[r,1];us.clear();const s=entra(q,g,us);return s?[[s],1]:[[],2]}
function dibuja(r,G){r.forEach(m=>{const g=el('g',{transform:`translate(${m.x},${m.y})rotate(${m.v?90:0})`},G),L=largo(m.q)*M,k=m.q/2;for(let i=0;i<k;i++)for(const s of[-1,1])el('rect',{x:-L/2+L/k*(i+.5)-5,y:s*16-5,width:10,height:10,rx:3,fill:'#18223e'},g);el('rect',{x:-L/2,y:-10.5,width:L,height:21,rx:2,fill:'#ff8b3d',stroke:'#18223e','stroke-width':1},g)})}
const pts=(a)=>a.join(' ');let V=null,raf;
function mover(d){if(!anim||!V){V=d;zo.setAttribute('viewBox',d.join(' '));return}cancelAnimationFrame(raf);const a=V.slice(),t=performance.now();(function f(n){const k=suave((n-t)/600);V=a.map((x,i)=>x+(d[i]-x)*k);zo.setAttribute('viewBox',V.join(' '));if(k<1)raf=requestAnimationFrame(f)})(t)}
function todo(fo){const pb=!E.p,ids=pb?PB:[0,1,2,3,4,5];if(!ids.includes(E.u))E.u=3;const i=ids.indexOf(E.u),nom=pb?i+1:E.p+'0'+(i+1),d=pb?m0[i]:m1[i],u=U[E.u];
mi.textContent='';ids.forEach((k,j)=>{const g=el('g',{role:'button',tabindex:0,'aria-pressed':k==E.u,'aria-label':'Departamento '+(pb?j+1:E.p+'0'+(j+1)),'data-u':k},mi);if(pb)el('polygon',{class:'z',points:pts(U[k].j),style:'opacity:.55'},g);el('polygon',{class:'z',points:pts(U[k].p)},g);const t=el('text',{x:U[k].t[0],y:U[k].t[1]+14},g);t.textContent=pb?j+1:E.p+'0'+(j+1)});
el('rect',{x:172,y:905,width:265,height:75,fill:'#a9dbe6'},mi);if(pb){el('rect',{x:215,y:530,width:188,height:168,fill:'#eceef2'},mi)}
const ot=(x,y,s)=>{const t=el('text',{x,y,style:'font-size:30px;font-weight:450'},mi);t.textContent=s};ot(305,953,'Pileta');if(pb)ot(309,624,'Salón');
if(fo)mi.querySelector(`[data-u="${E.u}"]`).focus();
zo.textContent='';if(pb)el('polygon',{points:pts(u.j),fill:'#cfe3c4'},zo);el('polygon',{points:pts(u.p),fill:'#fff'},zo);const B=u.b[0];el('image',{href:`img/plano${pb?0:1}.webp`,x:0,y:0,width:1272,height:1000},zo);
const[r,w]=mesas(E.u,E.n,pb);dibuja(r,el('g',{},zo));mover(u.v);
$('#ft').textContent=(pb?'Planta baja, departamento ':'Departamento ')+nom;const dos=r.length>1;
$('#rs').textContent=w==0?(dos?`Entran los ${E.n} en el balcón, en dos mesas.`:`Entran los ${E.n} en una sola mesa, en el balcón.`):w==1?(dos?`Son ${E.n}: una mesa en el balcón y otra en tu jardín.`.replace(/una mesa en el balcón y otra/,r[0]&&u.g.includes(r[0].z)?'dos mesas':'una mesa en el balcón y otra'):`Entran los ${E.n} en una mesa, en tu jardín.`):`Para ${E.n} este balcón queda chico. Probá con otro, o usá el salón del edificio, que tiene parrilla propia.`;
const F2=[['Cubiertos',d[0]],['Balcón',d[1]]];if(pb)F2.push(['Jardín propio',d[2]]);F2.push(['Total',d.reduce((a,b)=>a+b)]);$('#dl').innerHTML='<dt>Dormitorios</dt><dd>2</dd>'+F2.map(x=>`<dt>${x[0]}</dt><dd>${num(Math.round(x[1]*100)/100)} m²</dd>`).join('');
const tx=`Hola, estuve viendo Mirazur. Me interesa el departamento ${nom}${pb?' de planta baja, con jardín':' del piso '+E.p}. ¿Está disponible?`;$('#mw').href=$('#mf').href='https://wa.me/5491156662935?text='+encodeURIComponent(tx);
document.querySelectorAll('[data-k]').forEach(b=>b.setAttribute('aria-pressed',E[b.dataset.k]==b.dataset.v))}
document.querySelectorAll('[data-k]').forEach(b=>b.onclick=()=>{E[b.dataset.k]=+b.dataset.v;todo()});
const sel=(e,f)=>{const g=e.target.closest('[data-u]');if(g){E.u=+g.dataset.u;todo(f)}};mi.onclick=e=>sel(e);mi.onkeydown=e=>{if(e.key=='Enter'||e.key==' '){e.preventDefault();sel(e,1)}};
todo();window.__E=E;window.__m=mesas})();
