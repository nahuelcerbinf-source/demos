const $=i=>document.getElementById(i),mov=document.documentElement.classList.contains('mov'),cl=v=>Math.max(0,Math.min(1,v)),sm=(a,b,v)=>{v=cl((v-a)/(b-a));return v*v*(3-2*v)};
const sec=$('inicio'),fj=$('fijo'),to=$('torc'),im=$('im'),tapa=document.querySelector('.tapa');let t=mov?1:0,o=t,pend=0,Z=1.56;
// la foto cubre la pantalla; los hilos van pegados a tres aristas de la casa
const med=()=>{const W=fj.clientWidth,H=fj.clientHeight,a=2205/2100,w=Math.max(W,H/a),h=w*a,fx=W<H?.44:.5,fy=.56;Object.assign(im.style,{width:w+'px',height:h+'px',left:Math.min(0,Math.max(W-w,W/2-w*fx))+'px',top:Math.min(0,Math.max(H-h,H/2-h*fy))+'px'});Z=Math.max(1.56,H/2/(H/2-im.offsetTop)/.529*1.03);pi()};
const ks=[...document.querySelectorAll('.k')];
const dib=()=>{pend=0;const f=mov?cl(scrollY/(sec.offsetHeight-innerHeight)):0;if(mov)o=1-sm(.3,.74,f);t+=(o-t)*(mov?.18:1);if(Math.abs(o-t)<.001)t=o;
 const H=fj.clientHeight;to.style.transform=t?`perspective(${H*1.05}px) rotateX(${t*36}deg) scale(${1+t*(Z-1)})`:'none';im.style.setProperty('--g',mov?sm(.16,.3,f)*(1-sm(.82,.95,f)):0);
 tapa.classList.toggle('no',f>.1);$('fa').classList.toggle('on',f>.14&&f<.46);$('fz').classList.toggle('on',f>.62);
 if(mov)ks.forEach(k=>{const r=k.getBoundingClientRect();if(r.top<innerHeight*1.1&&r.bottom>0)k.style.setProperty('--t',(1-sm(.0,.62,1-r.top/innerHeight)).toFixed(3))});
 $('b').classList.toggle('on',scrollY>sec.offsetHeight-70);if(t!=o)pi()};
const pi=()=>{if(!pend)pend=requestAnimationFrame(dib)};addEventListener('scroll',pi,{passive:true});new ResizeObserver(med).observe(fj);med();
$('ver').onclick=e=>{o=o?0:1;e.target.setAttribute('aria-pressed',!!o);e.target.textContent=o?'Ver la foto de él':'Ver cómo saldría con el celular';pi()};
const E=[['Jorgelina Tortorici','tortorici','Casa One, Martínez, 2024'],['Social Arquitectos','social','Tigre'],['Estudio Gambotto','gambotto','Tigre'],['Remy Arquitectos','remy','Tigre'],['Sabrina Nerguizián','nerguizian','Hudson'],['Estudio PKA','pka2','Casa HI-KA-RI, Tigre'],['CLC Arquitectos','clc-m','Amarras, Escobar'],['Leandro Arfuso','arfuso','Pilar'],['Estudio Pacífica','pacifica','Tigre'],['Mazzinghi Sanchez','mazzinghi','Un spa en medio del campo'],['Fores Nicoletti','fores','City Bell'],['V2 Arquitectos','v2','Gonnet'],['Estudio LMArq','lmarq','Terralagos']];
const L=$('lista'),pon=i=>{const e=E[i];[...L.children].forEach((l,j)=>l.firstChild.setAttribute('aria-pressed',i==j));$('ef').src='img/'+e[1]+'.webp';$('ef').alt='Obra de '+e[0]+' fotografiada por Alejandro Peral';$('ep').textContent=e[0]+'. '+e[2]+'.'};
E.forEach((e,i)=>{const l=document.createElement('li'),b=document.createElement('button');b.type='button';b.textContent=e[0];b.onclick=b.onfocus=()=>pon(i);b.onpointerenter=v=>v.pointerType=='mouse'&&pon(i);l.append(b);L.append(l)});pon(0);
const val=['una casa','en zona norte'],msj=()=>$('msj').textContent=`Hola Alejandro! Terminé ${val[0]} ${val[1]} y me gustaría que la fotografíes vos. Te mando unas fotos del celular para que la veas?`.replace(/la fotografíes(.*)la veas/,val[0].startsWith('una')?'la fotografíes$1la veas':'lo fotografíes$1lo veas');
document.querySelectorAll('.bs button').forEach(b=>b.onclick=()=>{const q=b.parentNode;[...q.children].forEach(y=>y.setAttribute('aria-pressed',y==b));val[q.dataset.g]=b.dataset.v;msj()});msj();
$('ir').onclick=()=>{const a=$('aviso');(navigator.clipboard?navigator.clipboard.writeText($('msj').textContent):Promise.reject()).then(()=>a.textContent='Mensaje copiado, pegalo en el chat.',()=>a.textContent='Copiá el mensaje de arriba y pegalo en el chat.')};
