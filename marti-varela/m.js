const $=i=>document.getElementById(i),mov=document.documentElement.classList.contains('mov'),cl=(x,a=0,b=1)=>Math.min(b,Math.max(a,x)),sm=x=>x*x*(3-2*x);
const W=1500,H=1035,cua=$('cua'),sala=$('sala'),sec=$('inicio');
// x, y del detalle y ancho que entra en pantalla, sobre 1500 x 1035
const P=[[750,517,0,''],[750,517,0,'La viste mil veces, en remeras, en tazas, en algún póster.'],[1120,915,430,'Acá abajo hay gente. Son remeros, agachados sobre el bote.'],[1240,665,440,'Y hay otro bote, atrás, subiendo por la ola.'],[215,655,470,'Son tres. Este ya casi no se ve.'],[770,330,460,'La espuma termina en dedos, como si fuera a agarrarlos.'],[960,725,330,'Esto parece otra ola y es una montaña. Es el monte Fuji.'],[150,215,360,'El cartel lo aclara, es una de las Treinta y seis vistas del monte Fuji. La protagonista era la montaña.'],[750,517,0,'']];
let n=-1,t0=0,seg=0;
const cam=(a,b,f)=>{const w=sala.clientWidth,h=sala.clientHeight,ch=w<821,q=p=>{let v=p[2],s;if(!v)s=Math.min((ch?h*.5:h*.8)/H,(ch?w*.86:w*.5)/W);else s=(ch?w:w*.6)/v;return[p[0],p[1],Math.log(s)]},A=q(a),B=q(b),s=Math.exp(A[2]+(B[2]-A[2])*f),k=Math.abs(B[2]-A[2])<.05?f:(s-Math.exp(A[2]))/(Math.exp(B[2])-Math.exp(A[2])),g=isFinite(k)?cl(s>=Math.exp(A[2])&&B[2]>A[2]?1-Math.pow(1-f,1.8):Math.pow(f,1.8)):f,x=A[0]+(B[0]-A[0])*g,y=A[1]+(B[1]-A[1])*g,cx=w*(ch?.5:.685),cy=h*(ch?.34:.5);cua.style.transform=`translate(${cx-x*s}px,${cy-y*s}px) scale(${s})`};
const fmt=s=>Math.floor(s/60)+':'+String(Math.floor(s%60)).padStart(2,'0');
const ver=()=>{$('b').classList.toggle('on',scrollY>sec.offsetHeight-70);if(!mov){cam(P[0],P[0],0);return}
 const p=cl(scrollY/(sec.offsetHeight-innerHeight)),u=p*(P.length-1)*1.0001,i=Math.min(P.length-2,Math.floor(u)),f=sm(cl((u-i-.34)/.66));cam(P[i],P[i+1],f);
 const m=f>.55?i+1:i,o=Math.abs(f-.55)<.25&&f>0&&f<1;if(m!=n){n=m;if(P[m][3])$('dice').firstElementChild.textContent=P[m][3]}
 $('dice').style.opacity=P[m][3]&&!o?1:0;$('tapa').style.opacity=u<.5?1:0;const z=u>P.length-1.3;$('fin').classList.toggle('on',z);
 if(u>.05&&!t0)t0=performance.now();$('rel').classList.toggle('on',u>.4)};
setInterval(()=>{if(!t0||document.hidden||scrollY>sec.offsetHeight-innerHeight*.6)return;seg+=.5;$('rel').lastElementChild.textContent=fmt(seg)},500);
let pd=0;addEventListener('scroll',()=>{if(!pd){pd=1;requestAnimationFrame(()=>{pd=0;ver()})}},{passive:true});addEventListener('resize',ver);ver();if(!mov)$('fin').remove();
const WA='https://wa.me/5491170589603?text=';
const O=[['Entender la historia del arte desde cero','Introducción a la Historia del Arte','De las cuevas al pop art, en orden y sin saber nada antes.',['28 clases grabadas, en 7 módulos','Lo mirás cuando quieras, durante 12 meses','Con material para bajar, foro y certificado'],'$69.990','Ver el curso','https://artalertcultura.tiendup.com/curso/curso-introduccion-a-la-historia-del-arte'],
['Armar mis propias visitas guiadas','Formación en Mediación Cultural','Terminás con un recorrido tuyo, diseñado y corregido.',['Empieza el sábado 23 de enero','6 sábados en vivo por Zoom, de 10 a 12','30 lugares'],'$150.000','Ver la formación','mediacion/'],
['Ir a un museo acompañado','Visitas guiadas','Las obras delante y Marti al lado, para preguntarle.',['En museos de Buenos Aires','En grupo, con inscripción previa'],'Fecha a confirmar','Avisame de la próxima',WA+encodeURIComponent('Hola Marti! Me avisás cuando abras la próxima visita guiada?')],
['Destrabar un proyecto creativo','Sesiones de creatividad','Un espacio a solas con Marti, para conectar con tu creatividad.',['Individuales'],'Precio a consultar','Preguntarle a Marti',WA+encodeURIComponent('Hola Marti! Quiero saber cómo son las sesiones de creatividad y cuánto salen')]];
const pin=k=>{const o=O[k];[...$('ops').children].forEach((b,i)=>b.setAttribute('aria-pressed',i==k));$('fic').innerHTML=`<h3>${o[1]}</h3><p>${o[2]}</p><ul>${o[3].map(x=>`<li>${x}</li>`).join('')}</ul><p class="pr">${o[4]}</p><a class="bt" href="${o[6]}"${/^http/.test(o[6])?' target="_blank" rel="noopener"':''}>${o[5]}</a>`};
O.forEach((o,i)=>{const b=document.createElement('button');b.type='button';b.textContent=o[0];b.onclick=()=>pin(i);$('ops').append(b)});pin(0);
$('bl').href=WA+encodeURIComponent('Hola Marti! Quiero el libro Cómo mirar(nos) a través del arte. Cómo lo compro?');
const val=['el curso de Introducción a la Historia del Arte','Arranco de cero'],msj=()=>{const t=`Hola Marti! Me interesa ${val[0]}. ${val[1]}. Me contás cómo me anoto?`;$('msj').textContent=t;$('ir').href=WA+encodeURIComponent(t)};
document.querySelectorAll('.bs button').forEach(b=>b.onclick=()=>{const q=b.parentNode;[...q.children].forEach(y=>y.setAttribute('aria-pressed',y==b));val[q.dataset.g]=b.dataset.v;msj()});msj();
