// El profundímetro: cuenta los metros mientras la página baja.
(()=>{
  if(!document.documentElement.classList.contains('mov'))return;
  const s=document.querySelector('.baj'),b=s.querySelector('.pro b'),u=s.querySelector('.p5');let t=0,v=-1;
  const g=()=>{t=0;const r=s.getBoundingClientRect(),f=u.getBoundingClientRect();b.parentNode.classList.toggle('si',r.top<innerHeight*.35);if(r.top>innerHeight||r.bottom<0)return;
    const d=f.top-r.top+f.height*.35-innerHeight*.5,k=Math.min(1,Math.max(0,-r.top/d)),n=Math.round(k*40);if(n!==v)b.textContent=v=n};
  addEventListener('scroll',()=>{t||(t=requestAnimationFrame(g))},{passive:true});addEventListener('resize',g);g();
})();
