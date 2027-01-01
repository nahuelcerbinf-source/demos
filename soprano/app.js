const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
const WA='https://wa.me/5492235471640?text=';
const quieto=matchMedia('(prefers-reduced-motion: reduce)').matches&&!/[?&]animada/.test(location.search);
if(quieto)document.documentElement.classList.add('quieto');
$$('[data-wa]').forEach(a=>{a.href=WA+encodeURIComponent(a.dataset.wa);a.target='_blank';a.rel='noopener'});

// precios publicados por la empresa
const D={2:{p:90000,t:'55 m², al contrafrente. Un dormitorio en suite, baño de recepción y balcón.'},3:{p:175000,t:'95 m², a la calle. Dos dormitorios en suite, baño de recepción y balcón de lado a lado.'}};
const us=n=>'US$ '+Math.round(n).toLocaleString('es-AR');
function elegir(t){const d=D[t];$$('[data-t]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.t==t));$('#de').textContent=d.t;$('#pr').textContent=us(d.p);$('#an').textContent=us(d.p/2);$('#cu').textContent=us(d.p/80);const w=$('#wp');w.target='_blank';w.rel='noopener';w.href=WA+encodeURIComponent(`Hola, me interesa un ${t} ambientes en Soprano 10 Meikyo, desde ${us(d.p)}. ¿Qué pisos quedan?`)}
$$('[data-t]').forEach(b=>b.onclick=()=>elegir(b.dataset.t));elegir(3);

// viaje: de la vereda al living
const V=$('.viaje'),E=$('.esc'),F=$('.fach'),C=$('.casa'),L=$('.liv'),T=$('.tar'),G=$('.vid'),t1=$('.t1'),t2=$('.t2'),t3=$('.t3');
const lim=(x,a=0,b=1)=>Math.min(b,Math.max(a,x)),tr=(p,a,b)=>lim((p-a)/(b-a)),sua=x=>x*x*(3-2*x);
let des=0,W,H,ch,b0,cx,cy,sub,ult=-1;
function medir(){W=E.clientWidth;H=E.clientHeight;ch=W<641;
 if(ch){sub=t1.offsetHeight;b0=Math.max(W/700,(H-sub)/1250);cx=795;cy=860}
 else{sub=0;b0=Math.max(W/1366,H/1500);cx=683;cy=Math.max(H/2/b0,820)}ult=-1}
// cubre la pantalla con una foto y la corre de costado (x de 0 a 1)
function foto(i,x,z){const r=i.width/i.height,a=i.naturalWidth?1920/1072:r;let w=Math.max(W,H*a),h=w/a;w*=z;h*=z;i.style.width=w+'px';i.style.height=h+'px';i.style.transform=`translate3d(${-(w-W)*x}px,${-(h-H)/2}px,0)`}
function texto(e,o){e.style.opacity=o;e.style.visibility=o<.02?'hidden':'visible'}
let giro=0,gt=0,an=0;
function girar(a){giro=a;if(an)return;let t0=performance.now();const f=t=>{const d=Math.min(50,t-t0)/750;t0=t;gt=lim(gt+(giro?d:-d));an=gt==giro?0:requestAnimationFrame(f);pinta(ult)};an=requestAnimationFrame(f)}
function pinta(p){
 const e=sua(tr(p,0,.46)),z=Math.pow(11,e),s=b0*z,u=(1-1/z)/(1-1/11),fx=cx+(772-cx)*u,fy=cy+(975-cy)*u,mx=W/2,my=(H-sub*(1-Math.min(1,e*3)))/2;
 F.style.transform=`translate3d(${mx-fx*s}px,${my-fy*s}px,0) scale(${s})`;
 G.style.opacity=1-sua(tr(p,.05,.2));
 const fo=1-sua(tr(p,.36,.45));F.style.opacity=fo;F.style.visibility=fo<.01?'hidden':'visible';F.style.filter=z>3?`blur(${Math.min(1.2,(z-3)*.12)}px)`:'none';
 // el interior se ve chico detrás del vidrio y crece hasta llenar la pantalla
 const k=lim(Math.max(660*s/W,330*s/H),0,1),q=lim((1-k)*2.5),ix=mx-(fx-830)*s*q,iy=my-(fy-975)*s*q;
 C.style.transform=`translate3d(${ix-W/2}px,${iy-H/2}px,0) scale(${k})`;
 // media vuelta: se dispara sola al llegar y siempre termina, así nunca quedan las dos fotos a medias.
 // cada foto cubre toda la pantalla; el cambio ocurre en el momento más borroso del giro
 if(!giro&&p>.68)girar(1);else if(giro&&p<.64)girar(0);
 const g=sua(gt),x1=ch?.12+.5*tr(p,.3,.66):.5,x2=ch?.42+.3*tr(p,.7,1):.5,m=.3;
 foto(L,x1+(.93-x1)*g,1+.07*tr(p,.3,.75)+m*g);foto(T,.07+(x2-.07)*g,1+m*(1-g));
 const q2=tr(gt,.4,.6);T.style.opacity=1;L.style.opacity=1-q2;L.style.visibility=q2>=1?'hidden':'visible';T.style.visibility=gt>.35?'visible':'hidden';
 const bl=Math.sin(Math.PI*gt)*(ch?16:22);L.style.filter=T.style.filter=bl>.3?`blur(${bl}px)`:'none';
 const o1=1-tr(p,.04,.13);t1.style.opacity=ch?1:o1;t1.style.visibility=o1<.02&&!ch||ch&&p>.2?'hidden':'visible';if(ch)t1.style.transform=`translateY(calc(${sua(tr(p,.01,.14))*100}% - ${des}px))`;
 texto(t2,Math.min(tr(p,.47,.51),1-tr(gt,0,.25)));texto(t3,tr(gt,.75,1));
}
function paso(){const ar=V.getBoundingClientRect().top-66,d=quieto?0:Math.max(0,ar);if(d!=des){des=d;ult=-1}const p=quieto?0:lim((66-V.getBoundingClientRect().top)/(V.offsetHeight-E.offsetHeight));if(Math.abs(p-ult)>.00005){ult=p;pinta(p)}}
let ped=0;const pide=()=>{if(!ped){ped=1;requestAnimationFrame(()=>{ped=0;paso()})}};
addEventListener('scroll',pide,{passive:true});addEventListener('resize',()=>{const w=W;medir();pide()});
medir();paso();document.fonts.ready.then(()=>{medir();paso()});
