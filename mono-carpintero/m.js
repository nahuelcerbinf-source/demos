const $=i=>document.getElementById(i),mov=document.documentElement.classList.contains('mov'),N='https://wa.me/5492215744420?text=';
const on=g=>g.querySelector('[aria-pressed=true]'),met=c=>(c/100).toFixed(2).replace('.',',')+' m';
let E3=null,A=0,obj=0,w=300,tocado=false,raf=0;
const dib=p=>{const[a,b]=[p.a,p.b],s=$('cota').style,l=Math.hypot(b[0]-a[0],b[1]-a[1]);s.width=l+'px';s.transform=`translate(${a[0]}px,${a[1]}px) rotate(${Math.atan2(b[1]-a[1],b[0]-a[0])}rad)`;const W=$('c').clientWidth;$('tira').style.transform=`translate(${Math.min(W-31,p.m[0])}px,${p.m[1]}px)`};
const txt=()=>{const t=on($('tipo')),c=on($('col')),an=+$('an').value,al=+$('al').value;$('va').textContent=$('cw').textContent=met(w);$('vh').textContent=met(al);
  const m=`Hola! Quiero ${t.dataset.n} a medida. La pared tiene ${met(an)} de ancho y ${met(al)} de alto, y lo pensé en ${c.dataset.n}. Les mando fotos por acá?`;$('msj').textContent=m;document.querySelectorAll('.wa').forEach(a=>a.href=N+encodeURIComponent(a.id==='ir'?m:'Hola! Vi sus muebles y quiero pedir un presupuesto.'))};
const pon=()=>{w=+$('an').value;E3&&E3.pon({w:w/100,h:$('al').value/100,tipo:on($('tipo')).dataset.v,color:on($('col')).dataset.v});txt()};
const abre=v=>{obj=v;$('abrir').setAttribute('aria-pressed',v?'true':'false');$('abrir').textContent=v?'Cerrarlo':'Abrirlo';if(!E3)return;if(!mov){A=v;E3.abre(A);return}cancelAnimationFrame(raf);let u=0;const f=t=>{const d=u?Math.min(.05,(t-u)/1000):.016;u=t;A+=Math.sign(obj-A)*d/1.5;if(Math.abs(obj-A)<d/1.5)A=obj;E3.abre(A);if(A!==obj)raf=requestAnimationFrame(f)};raf=requestAnimationFrame(f)};
for(const g of[$('tipo'),$('col')])g.addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;tocado=true;on(g).setAttribute('aria-pressed','false');b.setAttribute('aria-pressed','true');pon()});
for(const i of['an','al'])$(i).addEventListener('input',()=>{tocado=true;pon()});
$('abrir').onclick=()=>{tocado=true;abre(obj?0:1)};
/* estirar la pared con el dedo */
let d0=null;const baja=e=>{tocado=true;d0=[e.clientX,+$('an').value];e.target.setPointerCapture(e.pointerId)},mueve=e=>{if(!d0)return;const k=620/$('c').clientWidth;const v=Math.round((d0[1]+(e.clientX-d0[0])*k)/5)*5;if(Math.max(120,Math.min(420,v))!=$('an').value){$('an').value=v;pon()}},sube=()=>d0=null;
for(const x of[$('tira'),$('c')]){x.addEventListener('pointerdown',baja);x.addEventListener('pointermove',mueve);x.addEventListener('pointerup',sube);x.addEventListener('pointercancel',sube)}
try{E3=Medida($('c'),dib)}catch(x){document.querySelector('.esc').style.display='none'}
if(E3){new ResizeObserver(()=>E3.pinta()).observe($('c'));
 if(mov){/* al entrar, la pared crece sola y el mueble se abre */const q=performance.now();$('an').value=150;pon();const f=t=>{if(tocado)return;const k=Math.min(1,Math.max(0,(t-q-500)/2300)),s=k*k*(3-2*k),v=Math.round((150+s*150)/5)*5;if(v!=$('an').value){$('an').value=v;pon()}k<1?requestAnimationFrame(f):abre(1)};requestAnimationFrame(f)}else{pon();abre(1)}}else txt();
