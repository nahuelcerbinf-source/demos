// La moto sigue bajando la duna con la página, y el auto cae en la suya.
(()=>{
  if(!document.documentElement.classList.contains('mov'))return;
  const t=document.querySelector('.tapa'),a=document.querySelector('.auto');let q=0;
  const g=()=>{q=0;const h=innerHeight,y=scrollY;
    if(y<h*1.2)t.style.setProperty('--s',(y/h*62).toFixed(2));
    const r=a.getBoundingClientRect();if(r.top<h&&r.bottom>0)a.style.setProperty('--v',Math.min(1,Math.max(0,(r.top-h*.02)/(h*.85))).toFixed(4))};
  addEventListener('scroll',()=>{q||(q=requestAnimationFrame(g))},{passive:true});addEventListener('resize',g);g();
})();
