const $=i=>document.getElementById(i),mov=document.documentElement.classList.contains('mov'),cl=v=>Math.max(0,Math.min(1,v)),sm=(a,b,v)=>{v=cl((v-a)/(b-a));return v*v*(3-2*v)};
const sec=$('inicio'),fj=$('fijo'),foto=$('foto'),paso=$('paso');let M,t=0,pend=0,W,H,r;
const PA=[[.1,.3,'Cada travesaño termina en una espiga.'],[.32,.48,'Las patas tienen la caja donde entra.'],[.5,.62,'El estante apoya sobre dos piezas cruzadas.'],[.64,.8,'La tapa se cierra con un listón en cada punta.']];
const med=()=>{W=fj.clientWidth;H=fj.clientHeight;const v=W<=820,w=v?Math.min(W*1.24,H*.8):Math.min(W*.86,H*1.28),h=w/1.5;r={w,h,x:v?W/2-w*.515:Math.max(W*.56-w/2,W-w*1.06),y:v?H*.56-h/2:H-h*1.0-H*.02};
 Object.assign(foto.style,{width:w+'px',height:h+'px',left:r.x+'px',top:r.y+'px'});const k=w/180;Object.assign(fj.style,{backgroundImage:'url(img/placa.webp)',backgroundSize:`${540*k}px ${600*k}px`,backgroundPosition:`${r.x-180*k}px ${r.y-240*k}px`});
 M&&M.tam(W,H,r,Math.min(devicePixelRatio,W>900?1.5:2),v?[W*.5,H*.62]:[W*.69,H*.68]);pi()};
const dib=()=>{pend=0;const f=cl(scrollY/(sec.offsetHeight-innerHeight)),o=mov?f:f>.35?1:0;t=mov?t+(o-t)*.16:o;if(Math.abs(o-t)<.0006)t=o;
 const q=sm(.84,.93,t);foto.style.opacity=M?q:1;if(M){$('c').style.opacity=1-sm(.9,.97,t);if(q<1)M.pinta(cl(t/.84))}
 fj.classList.toggle('fuera',f>.07);$('fin').classList.toggle('on',t>.9);const p=mov&&PA.find(p=>t>=p[0]&&t<p[1]);if(p)paso.textContent=p[2];paso.classList.toggle('on',!!p);if(t!=o)pi()};
const pi=()=>{if(!pend)pend=requestAnimationFrame(dib)};
addEventListener('scroll',()=>{if(scrollY<sec.offsetHeight)pi();$('b').classList.toggle('on',scrollY>sec.offsetHeight-70)},{passive:true});
try{M=PL.mesa($('c'))}catch(e){sec.style.height='100svh';fj.classList.add('sin')}
new ResizeObserver(med).observe(fj);med();
const val=['una mesa','para mi casa'],msj=()=>$('msj').textContent=`Hola Germán! Vi el mesón de roble y quiero encargarte ${val[0]} ${val[1]}. Te paso las medidas y una foto del lugar?`;
document.querySelectorAll('.bs button').forEach(b=>b.onclick=()=>{const q=b.parentNode;[...q.children].forEach(y=>y.setAttribute('aria-pressed',y==b));val[q.dataset.g]=b.dataset.v;msj()});msj();
$('ir').onclick=()=>{const a=$('aviso');(navigator.clipboard?navigator.clipboard.writeText($('msj').textContent):Promise.reject()).then(()=>a.textContent='Mensaje copiado, pegalo en el chat.',()=>a.textContent='Copiá el mensaje de arriba y pegalo en el chat.')};
