const $=i=>document.getElementById(i),mov=document.documentElement.classList.contains('mov'),fijo=$('fijo'),mun=$('mundo'),pas=$('inicio'),cv=$('vos'),g=cv.getContext('2d');
/* la sombra de una persona de 1,70 que camina a la par del que baja */
let u=2,dx=0,an=0,dir=1,mov1=0,tk=0;
/* un tramo de cuerpo que se afina, de un radio a otro */
const tr=(x1,y1,r1,x2,y2,r2)=>{const d=Math.hypot(x2-x1,y2-y1)||1,nx=-(y2-y1)/d,ny=(x2-x1)/d;g.beginPath();g.moveTo(x1+nx*r1,y1+ny*r1);g.lineTo(x2+nx*r2,y2+ny*r2);g.lineTo(x2-nx*r2,y2-ny*r2);g.lineTo(x1-nx*r1,y1-ny*r1);g.fill();g.beginPath();g.arc(x1,y1,r1,0,7);g.arc(x2,y2,r2,0,7);g.fill()};
const persona=()=>{const W=130,H=185,r=Math.min(2,devicePixelRatio);cv.width=W*u*r;cv.height=H*u*r;cv.style.width=W*u+'px';cv.style.height=H*u+'px';g.setTransform(u*r,0,0,u*r,0,0);g.translate(W/2,0);g.scale(dir,1);g.fillStyle='#1b1424';
 const A=mov1,f=dx/(u*24),s=Math.sin(f)*A,y=H-94+(1-Math.abs(Math.cos(f))*A)*1.6-1.6;
 const pierna=q=>{const a=Math.sin(q)*.44*A+.03,b=a-Math.max(0,Math.cos(q+.5))*.8*A-.05,kx=Math.sin(a)*43,ky=y+Math.cos(a)*43,px=kx+Math.sin(b)*41,py=ky+Math.cos(b)*41;tr(0,y,8.6,kx,ky,5.6);tr(kx,ky,5.8,px,py,3.3);const t=-Math.max(0,a-b-.15)*.7+Math.max(0,a)*-.35;g.save();g.translate(px,py);g.rotate(-t);g.beginPath();g.moveTo(-5,-3);g.quadraticCurveTo(-6.5,5.5,-4,6);g.lineTo(15,6);g.quadraticCurveTo(16,2.5,9,.5);g.lineTo(4,-4);g.fill();g.restore()};
 const brazo=q=>{const a=q*.5-.05,b=a+.2+.22*A,ex=-1+Math.sin(a)*28,ey=y-49+Math.cos(a)*28,mx=ex+Math.sin(b)*25,my=ey+Math.cos(b)*25;tr(-1,y-49,5.6,ex,ey,4.2);tr(ex,ey,4.3,mx,my,2.9);tr(mx,my,3.1,mx+Math.sin(b)*6,my+6,2.3)};
 brazo(-s);pierna(f+Math.PI);pierna(f);
 /* saco */
 const v=s*3;g.beginPath();g.moveTo(-3,y-60);g.bezierCurveTo(-12,y-58,-13,y-44,-11,y-30);g.bezierCurveTo(-10,y-18,-13,y-4,-15-A*2,y+17);g.quadraticCurveTo(0,y+21,13+Math.abs(v),y+17);g.bezierCurveTo(11,y,8,y-16,10,y-32);g.bezierCurveTo(12,y-46,11,y-57,4,y-60);g.fill();brazo(s);
 /* cuello, cara y pelo atado */
 tr(0,y-58,5,2.5,y-68,4.3);g.beginPath();g.moveTo(-6,y-84);g.bezierCurveTo(-2,y-92,10,y-90,11,y-81);g.lineTo(11.2,y-78);g.lineTo(14,y-74.5);g.lineTo(11.6,y-73);g.lineTo(11.4,y-69);g.quadraticCurveTo(10,y-65.5,4,y-66.5);g.quadraticCurveTo(-6,y-68,-6,y-84);g.fill();g.beginPath();g.ellipse(-1,y-80,9.6,9.4,-.3,0,7);g.fill();g.beginPath();g.ellipse(-10.5,y-82,4.6,5,.4,0,7);g.fill()};
let corre=0,max=0,raf=0,ult=0,vis=0;
const medir=()=>{u=parseFloat(getComputedStyle(pas.querySelector('.pz img')).height)/52;if(mov){max=mun.offsetWidth-fijo.clientWidth;pas.style.height=max+fijo.offsetHeight+'px'}const x=mov?fijo.clientWidth*(innerWidth>820?.2:.19):innerWidth*.2;corre=mov&&innerWidth>820?fijo.clientWidth*.31:0;cv.style.left=Math.max(-u*18,x-65*u)+'px';cv.style.bottom=fijo.clientHeight*.025+'px';pinta(1)};
const pos=()=>Math.max(0,Math.min(max,scrollY-pas.offsetTop+60));
const pinta=z=>{if(mov){const d=pos();if(Math.abs(d-ult)>.5){dir=d>ult?1:-1;tk=performance.now();ult=d}vis+=(d-vis)*(z?1:.2);if(Math.abs(d-vis)<.3)vis=d;dx=vis;cv.style.transform=corre?`translateX(${corre*Math.max(0,1-vis/(fijo.clientWidth*.5))}px)`:'';mun.style.transform=`translate3d(${-vis}px,0,0)`;const q=performance.now()-tk<160||Math.abs(d-vis)>2?1:0;mov1+=(q-mov1)*.14;if(z)mov1=0}persona()};
const anda=()=>{raf=0;pinta();if(vis!==pos()||mov1>.02)raf=requestAnimationFrame(anda);else{mov1=0;persona()}};
if(mov){addEventListener('scroll',()=>{if(scrollY<pas.offsetTop+pas.offsetHeight+200&&!raf)raf=requestAnimationFrame(anda)},{passive:true});
 mun.addEventListener('focusin',e=>{const s=e.target.closest('.sala');fijo.scrollLeft=0;if(!e.target.matches(':focus-visible')||!s)return;scrollTo(0,pas.offsetTop-60+Math.min(max,s.offsetLeft-fijo.clientWidth*.25))})}
let aw=0;addEventListener('resize',()=>{if(innerWidth!==aw){aw=innerWidth;medir()}});aw=innerWidth;medir();addEventListener('load',medir);
/* ficha y mensaje */
const dg=$('dg'),cual=$('cual');let act='ciclo';
for(const k in OB)cual.add(new Option(OB[k][0],k));cual.add(new Option('El libro Umbralia','libro'));cual.add(new Option('Un encargo, una criatura nueva','encargo'));
const txt=()=>{const k=cual.value,m=k==='libro'?'Hola Guillermo! Quiero un ejemplar de Umbralia. Te quedan?':k==='encargo'?'Hola Guillermo! Me gustaría encargarte una escultura. Te cuento la idea?':`Hola Guillermo! Me interesa "${OB[k][0]}". Sigue disponible?`;$('msj').textContent=m;$('mail').href='mailto:rigattieriesculturas@gmail.com?subject='+encodeURIComponent('Consulta por una escultura')+'&body='+encodeURIComponent(m);$('aviso').textContent=''};
const lleva=k=>{cual.value=k;txt();$('hablar').scrollIntoView();cual.focus({preventScroll:true})};
mun.addEventListener('click',e=>{const b=e.target.closest('[data-o]');if(!b)return;act=b.dataset.o;const[t,m,p,f,a]=OB[act];$('dt').textContent=t;$('dm').textContent=m+(p?'. USD '+p+'.':'. Precio a consultar.')+(f.length>1?' Deslizá para ver más fotos.':'');$('fo').replaceChildren(...f.map((x,i)=>{const o=new Image();o.src=`img/${x}.webp`;o.alt=i?t+', otra vista':a;return o}));dg.showModal();$('fo').scrollLeft=0});
$('ce').onclick=()=>dg.close();dg.addEventListener('click',e=>{if(e.target===dg)dg.close()});$('dq').onclick=()=>{dg.close();lleva(act)};$('qlib').onclick=()=>lleva('libro');cual.onchange=txt;txt();
$('ir').onclick=()=>{const a=$('aviso');(navigator.clipboard?navigator.clipboard.writeText($('msj').textContent):Promise.reject()).then(()=>a.textContent='Mensaje copiado, pegalo en el chat.',()=>a.textContent='Copiá el mensaje de arriba y pegalo en el chat.')};
