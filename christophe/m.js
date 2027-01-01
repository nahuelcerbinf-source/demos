// El bol gira con la página, como el pollo en el spiedo.
(()=>{
  if(!document.documentElement.classList.contains('mov'))return;
  const c=document.querySelector('.pla'),b=c.querySelector('.bowl');let t=0;
  const g=()=>{t=0;const r=c.getBoundingClientRect();if(r.bottom<-50||r.top>innerHeight+50)return;
    b.style.setProperty('--r',(innerHeight-r.top)/(innerHeight+r.height)*200-100+'deg')};
  addEventListener('scroll',()=>{t||(t=requestAnimationFrame(g))},{passive:true});addEventListener('resize',g);g();
})();
