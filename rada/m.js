// Julio rejuvenece al bajar: la línea cruza la cara y pasa de viejo a joven.
(()=>{
  if(!document.documentElement.classList.contains('mov'))return;
  const s=document.querySelector('.jul'),j=s.querySelector('.jo');let t=0;
  const g=()=>{t=0;const r=s.getBoundingClientRect(),h=r.height-innerHeight;if(r.top>innerHeight||r.bottom<0)return;
    const k=Math.min(1,Math.max(0,(-r.top-h*.06)/(h*.8)));j.style.setProperty('--p',(100-k*100)+'%')};
  addEventListener('scroll',()=>{t||(t=requestAnimationFrame(g))},{passive:true});addEventListener('resize',g);j.style.setProperty('--p','100%');g();
})();
