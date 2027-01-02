// Una linea de 49 horas que se acerca con el scroll hasta que se ven los dos segundos.
(()=>{
  const mov=document.documentElement.classList.contains('mov'),d=document.getElementById('dos'),tp=document.querySelector('.tapa');
  const T=49*3600+41,G=2,A=Math.log(T+G),Z=Math.log(1.85);
  const tit=document.getElementById('tit'),baj=document.getElementById('baj'),mk=d.querySelector('.marcas');
  const pasos=[36000,18000,7200,3600,1800,600,300,120,60,30,10,5,2,1];
  const nom=s=>s>=3600?s/3600+' h':s>=60?s/60+' min':s+' s';
  const ms=[...Array(9)].map(()=>{const s=document.createElement('span');s.append(document.createElement('em'));mk.append(s);return s});
  const textos=[[30000,'Todo el Dakar entra en esta línea','Son 49 horas de carrera por el desierto.'],[400,'De cerca siguen igual','Después de trece etapas, no se ve quién ganó.'],[14,'Hasta que asoma una franja','Luciano ya llegó. Brabec todavía no.'],[0,'Esa franja son dos segundos','Luciano ya llegó. Brabec todavía no.']];
  let q=0,ya=-1;
  const dib=W=>{
    const w=d.clientWidth,x=100*(1-G/W);
    d.style.setProperty('--x',Math.max(0,x).toFixed(4));
    const max=w<700?4:8,p=pasos.find((s,i)=>!(pasos[i+1])||W/pasos[i+1]>max);
    ms.forEach((m,i)=>{const s=(i+1)*p,px=w*(1-(G+s)/W);if(px<2){m.style.display='none';return}
      m.style.display='';m.style.transform='translateX('+px.toFixed(1)+'px)';const t='a '+nom(s)+' de la meta';m.title='';const e=m.firstChild,tx=i==0&&w>700?t:nom(s);if(e.textContent!=tx)e.textContent=tx});
    const k=textos.findIndex(t=>W>=t[0]);if(k!=ya){ya=k;tit.textContent=textos[k][1];baj.textContent=textos[k][2]}
  };
  if(!mov){const f=()=>{dib(innerWidth<700?14:7);tit.textContent='Ganó por dos segundos';baj.textContent='Después de 49 horas de carrera, es la diferencia más chica en la historia del Dakar.'};f();addEventListener('resize',f);return}
  const g=()=>{q=0;const h=innerHeight,y=scrollY;
    if(y<h*1.2)tp.style.setProperty('--s',(y*.38).toFixed(1));
    const r=d.getBoundingClientRect();if(r.top>h||r.bottom<0)return;
    const p=Math.min(1,Math.max(0,-r.top/(r.height-h))),u=Math.min(1,Math.max(0,(p-.05)/.78));
    dib(Math.exp(A+(Z-A)*u));
    d.style.setProperty('--a',Math.min(1,Math.max(0,(.755-p)/.05)).toFixed(3));
    d.style.setProperty('--f',Math.min(1,Math.max(0,(p-.83)/.05)).toFixed(3));
  };
  addEventListener('scroll',()=>{q||(q=requestAnimationFrame(g))},{passive:true});addEventListener('resize',g);g();
})();
