(()=>{const r=document.documentElement,mov=r.classList.contains('mov'),cara=document.querySelector('#cara'),bs=[...document.querySelectorAll('.emo button')],hero=document.querySelector('.hero'),tc=document.querySelector('meta[name=theme-color]');
let i=0,t=0,toco=false,ve=true;
bs.slice(1).forEach(b=>{const m=new Image(1200,1260);m.src='img/'+b.dataset.e+'.webp';m.alt='';m.dataset.e=b.dataset.e;cara.append(m)});
const ims=[...cara.children],listas=ims.map(m=>m.decode?m.decode().catch(()=>{}):Promise.resolve());
/* una emoción: cambia la cara y el color de toda la página */
const pone=async k=>{i=k;await listas[k];if(i!==k)return;ims.forEach((m,j)=>{m.classList.toggle('on',j===k);m.classList.toggle('go',j===k)});bs.forEach((b,j)=>b.setAttribute('aria-pressed',j===k));r.style.setProperty('--c',bs[k].dataset.c);tc.content=bs[k].dataset.c};
bs.forEach((b,k)=>b.onclick=()=>{toco=true;clearInterval(t);pone(k)});
/* si nadie toca, van pasando solas mientras se ve la portada */
if(mov){const anda=()=>{clearInterval(t);if(!toco&&ve&&!document.hidden)t=setInterval(()=>pone((i+1)%bs.length),1900)};new IntersectionObserver(e=>{ve=e[0].isIntersecting;anda()},{threshold:.35}).observe(hero);document.addEventListener('visibilitychange',anda)}})()
