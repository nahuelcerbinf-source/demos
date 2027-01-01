const $=i=>document.getElementById(i),Q=s=>[...document.querySelectorAll(s)],mov=document.documentElement.classList.contains('mov'),cl=v=>Math.max(0,Math.min(1,v));
/* recorrido: cada cuarto se abre en forma de puerta sobre el anterior */
const im=Q('.marco img'),le=Q('.let div'),re=$('reco'),OR=['21% 87%','50% 45%','50% 40%','56% 50%','50% 50%','50% 50%'],N=im.length;im.forEach((m,i)=>m.style.transformOrigin=OR[i]);
function sc(){$('barra').classList.toggle('f',scrollY>40);if(!mov)return;const t=cl(-re.getBoundingClientRect().top/(re.offsetHeight-innerHeight))*(N-1);im.forEach((m,i)=>{const e=i?cl((t-(i-1)-.35)/.6):1,z=cl((t-i-.15)/.85),[ox,oy]=OR[i?i-1:0].split(' ').map(parseFloat);m.style.transform=`scale(${1+z*(i?.5:2.2)})`;if(i){const q=1-e;m.style.clipPath=e>=1?'none':`inset(${oy*q}% ${(100-ox)*q}% ${(100-oy)*q}% ${ox*q}% round 999px 999px 0 0)`}m.style.visibility=e>0&&t-i<1.05?'visible':'hidden'});const k=Math.min(N-1,Math.floor(t+.38));le.forEach((l,i)=>l.classList.toggle('on',i==k))}
addEventListener('scroll',()=>requestAnimationFrame(sc),{passive:true});addEventListener('resize',sc);sc();
const g=i=>document.querySelector(`#${i} [aria-pressed=true]`).dataset.v;
function msj(){const t=`Hola Ramiro, avisame cuando haya fecha para ${g('cual')}. ${g('cuan')}.`;$('msj').textContent=t;$('wa').href='https://wa.me/5491160573313?text='+encodeURIComponent(t)}
['cual','cuan'].forEach(i=>$(i).onclick=e=>{const b=e.target.closest('button');if(!b)return;Q(`#${i} button`).forEach(x=>x.setAttribute('aria-pressed',x==b));msj()});msj();
Q('[data-k]').forEach(b=>b.onclick=()=>{Q('#cual button').forEach(x=>x.setAttribute('aria-pressed',x.dataset.v==b.dataset.k));msj();$('avisar').scrollIntoView({behavior:mov?'smooth':'auto'})});
