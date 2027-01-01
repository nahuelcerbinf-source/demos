// La persiana del final baja con el scroll y queda cerrada con el contacto pintado.
(()=>{
  if(!document.documentElement.classList.contains('mov'))return;
  const s=document.querySelector('.fin'),p=s.querySelector('.per');let t=0;
  const g=()=>{t=0;const r=s.getBoundingClientRect(),h=r.height-innerHeight;if(r.top>innerHeight)return;
    const k=Math.min(1,Math.max(0,(-r.top-h*.08)/(h*.72)));p.style.setProperty('--y',(k*100-100)+'%')};
  p.style.setProperty('--y','-100%');
  // si entran por "Contratarlo", van directo a la persiana ya cerrada
  document.querySelectorAll('a[href="#contacto"]').forEach(a=>a.addEventListener('click',e=>{e.preventDefault();scrollTo({top:s.offsetTop+s.offsetHeight-innerHeight,behavior:'smooth'})}));
  addEventListener('scroll',()=>{t||(t=requestAnimationFrame(g))},{passive:true});addEventListener('resize',g);g();
})();
