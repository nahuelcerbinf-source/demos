const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
const quieto=matchMedia('(prefers-reduced-motion: reduce)').matches&&!/[?&]animada/.test(location.search);
if(quieto)document.documentElement.classList.add('quieto');

// cada corte: castellano, inglés, portugués, para qué sirve (es / en)
const C={
'12':['Bife angosto','Striploin','Contrafilé','A la plancha o a la parrilla, en bifes de dos dedos.','On the grill or griddle, in thick steaks.'],
'13':['Bife ancho','Cube roll','Filé de costela','A la parrilla. La grasa de adentro lo deja jugoso.','On the grill. The fat inside keeps it juicy.'],
'12b':['Lomo','Tenderloin','Filé mignon','El más tierno. En medallones a la plancha, o entero al horno.','The most tender cut. Pan-seared medallions, or roasted whole.'],
'15':['Asado','Ribs (asado)','Costela','A la parrilla, con fuego suave y tiempo.','On the grill, slowly, over gentle heat.'],
'14':['Cuadril','Rump','Alcatra','En bifes a la plancha, o entero al horno.','As griddled steaks, or roasted whole.'],
'14a':['Tapa de cuadril','Cap of rump','Picanha','A la parrilla, con la grasa para abajo primero.','On the grill, fat side down first.'],
'14b':['Corazón de cuadril','Heart of rump','Coração da alcatra','En bifes gruesos, vuelta y vuelta.','In thick steaks, quickly seared.'],
'03':['Colita de cuadril','Tail of rump (tri-tip)','Maminha','Entera, al horno o a la parrilla.','Whole, in the oven or on the grill.'],
'04':['Bola de lomo','Knuckle','Patinho','Para milanesas y bifes finos.','For breaded cutlets and thin steaks.'],
'01':['Nalga','Topside','Coxão mole','La de las milanesas. También para escalopes.','The classic for milanesas and thin escalopes.'],
'02':['Cuadrada','Outside flat','Coxão duro','Al horno o a la olla. También para milanesas.','Roasted or braised. Also for breaded cutlets.'],
'02b':['Peceto','Eyeround','Lagarto','Para vitel toné, o mechado a la olla.','For vitello tonnato, or larded and braised.'],
'06':['Tortuguita','Heel muscle','Músculo mole','Guisos y estofados de cocción larga.','Long, slow stews.'],
'05':['Garrón','Shank','Músculo duro','Pucheros, caldos y guisos.','Broths, boiled dinners and stews.'],
'09':['Roast beef','Chuck roll','Acém','Bifes a la criolla, guisos y estofados.','Braised steaks and stews.'],
'11':['Marucha','Oyster blade','Raquete','A la parrilla, entera y despacio.','On the grill, whole and slow.'],
'07':['Centro de carnaza de paleta','Bolar blade','Coração da paleta','A la olla, al horno o picada.','Braised, roasted or minced.'],
'07b':['Palomita o chingolo','Chuck tender','Peixinho','Estofada, entera o en rodajas.','Braised, whole or sliced.'],
'08':['Cogote','Neck','Pescoço','Guisos y carne picada.','Stews and minced beef.'],
'10':['Brazuelo u osobuco','Shin','Músculo do dianteiro','En rodajas con hueso: osobuco a la olla.','Sliced on the bone: slow-cooked osso buco.']};
let L='es',sel='12';
// los nombres con número entero se reordenan solos en un objeto: el orden va aparte
const O=['12','13','12b','15','14','14a','14b','03','04','01','02','02b','09','11','07','07b','10','06','05','08'];
$('.chs').innerHTML=O.map(k=>`<button data-k="${k}"></button>`).join('');
function corte(k){sel=k;const c=C[k],es=L=='es',gr=k=='14'?['14','14a','14b']:[k];
 $$('[data-k]').forEach(b=>{const on=b.tagName=='BUTTON'?b.dataset.k==k:gr.includes(b.dataset.k);b.classList.toggle('on',on);if(b.tagName=='BUTTON')b.setAttribute('aria-pressed',on)});
 $$('[data-n]').forEach(t=>t.classList.toggle('on',gr.includes(t.dataset.n)));
 const f=$('#ft');f.src=`img/c${k}.webp`;f.alt=es?'Corte: '+c[0]:'Cut: '+c[1];
 $('#n1').textContent=es?c[0]:c[1];$('#l2').textContent=es?'Inglés':'Spanish';$('#n2').textContent=es?c[1]:c[0];$('#l3').textContent=es?'Portugués':'Portuguese';$('#n3').textContent=c[2];$('#us').textContent=es?c[3]:c[4]}
$$('[data-k]').forEach(b=>b.addEventListener('click',()=>corte(b.dataset.k)));
Object.keys(C).forEach(k=>new Image().src=`img/c${k}.webp`);

// idioma de toda la página
const txt=$$('[data-en]').map(e=>[e,e.innerHTML,e.dataset.en]),alt=$$('[data-en-alt]').map(e=>[e,e.alt,e.dataset.enAlt]);
function idioma(l){L=l;const en=l=='en';document.documentElement.lang=en?'en':'es-AR';document.documentElement.classList.toggle('en',en);
 txt.forEach(([e,a,b])=>{e.innerHTML=en?b:a});alt.forEach(([e,a,b])=>{e.alt=en?b:a});
 $$('[data-l]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.l==l));
 document.title=en?'Frigorífico Gorina, Argentine beef from La Plata':'Frigorífico Gorina, carne argentina desde La Plata';
 $$('.chs button').forEach(b=>b.textContent=C[b.dataset.k][en?1:0]);$$('[data-c]').forEach(b=>b.textContent=num(+b.dataset.c));corte(sel)}
const num=n=>Math.round(n).toLocaleString(L=='en'?'en-US':'es-AR',{useGrouping:'always'});
$$('[data-l]').forEach(b=>b.onclick=()=>idioma(b.dataset.l));
idioma(/[?&]lang=en/.test(location.search)?'en':'es');

// mapa de destinos: pasa solo hasta que alguien toca uno
const bt=$$('.pa button');let im=0,tm=0;
function destino(k){$$('[data-m]').forEach(e=>{const on=e.dataset.m==k;e.classList.toggle('on',on);if(e.tagName=='BUTTON')e.setAttribute('aria-pressed',on)})}
const orden=['China','UE','Israel','USA','Chile','Brasil','Egipto','Sudafrica','Vietnam','Canada'];
bt.forEach(b=>b.onclick=()=>{clearInterval(tm);tm=-1;destino(b.dataset.m)});destino('China');
// en el celular la lista se corre sola hasta el destino encendido, sin mover la página
function centrar(){const l=$('.pa'),b=l.querySelector('.on');if(l.scrollWidth>l.clientWidth)l.scrollTo({left:b.offsetLeft-l.offsetLeft-l.clientWidth/2+b.offsetWidth/2,behavior:quieto?'auto':'smooth'})}centrar();

// una sola vigilancia: arranca el mapa y los números cuando se ven
const ve=new IntersectionObserver(es=>es.forEach(e=>{
 if(e.target.matches('.mapa')){if(tm<0)return;clearInterval(tm);tm=e.isIntersecting&&!quieto?setInterval(()=>{destino(orden[im=(im+1)%orden.length]);centrar()},2600):0}
 else if(e.isIntersecting&&!quieto){ve.unobserve(e.target);const t0=performance.now(),b=e.target.querySelectorAll('[data-c]');const f=t=>{const p=Math.min(1,(t-t0)/1300),q=1-(1-p)**3;b.forEach(x=>x.textContent=num(x.dataset.c*q));p<1&&requestAnimationFrame(f)};requestAnimationFrame(f)}
}),{threshold:.3});
ve.observe($('.mapa'));ve.observe($('.nu'));

// menú del celular: se cierra al elegir o al tocar afuera
const mn=$('.mn');addEventListener('click',e=>{if(mn.open&&!e.target.closest('.mn summary'))mn.open=false});
