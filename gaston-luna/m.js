const $=i=>document.getElementById(i),mov=document.documentElement.classList.contains('mov'),L=(a,b,t)=>a+(b-a)*t,C=t=>Math.max(0,Math.min(1,t)),S=t=>t*t*(3-2*t);
/* menú */
const menu=$('menu'),abre=$('abre'),alt=v=>{menu.hidden=!v;abre.setAttribute('aria-expanded',v);abre.textContent=v?'Cerrar':'Menú';document.body.style.overflow=v?'hidden':''};
abre.onclick=()=>alt(menu.hidden);menu.onclick=e=>{if(e.target.closest('a'))alt(false)};addEventListener('keydown',e=>{if(e.key==='Escape'&&!menu.hidden){alt(false);abre.focus()}});
/* el sol sube y apaga el retrato */
const ini=$('inicio'),noche=$('noche');
/* la foto se achica hasta entrar en la frase, después suben las tiras */
const fra=$('frase'),fij=fra.firstElementChild,foto=$('foto'),hue=$('hue'),tir=[...$('tir').children],tt=$('tt');let q=null;
const medir=()=>{const a=hue.getBoundingClientRect(),b=fij.getBoundingClientRect();q=[a.left-b.left,a.top-b.top,a.width,a.height,b.width,b.height]};
const pinta=()=>{let t=1;if(mov){const r=fra.getBoundingClientRect(),p=-r.top/(r.height-innerHeight);if(p>-1&&p<1.4){t=S(C((p-.06)/.48));tir.forEach((e,i)=>e.style.transform=`scaleY(${S(C((p-.76-i*.022)/.13))})`)}else t=p<0?0:1;
  const z=C(scrollY/(ini.offsetHeight-innerHeight||1));noche.style.transform=`translateY(${L(0,-62,z)}%)`;ini.style.setProperty('--z',C(1-z*1.7));
  const h=tt.getBoundingClientRect();tt.style.setProperty('--a',S(C((innerHeight*.95-h.top)/(innerHeight*.5))).toFixed(3))}
  foto.style.cssText=`left:${L(0,q[0],t)}px;top:${L(0,q[1],t)}px;width:${L(q[4],q[2],t)}px;height:${L(q[5],q[3],t)}px`};
let pend=0;const pide=()=>{if(!pend)pend=requestAnimationFrame(()=>{pend=0;pinta()})};
const rem=()=>{medir();pinta()};addEventListener('scroll',pide,{passive:true});addEventListener('resize',rem);rem();document.fonts.ready.then(rem);
/* ronda de marcas: gira sola y se puede arrastrar */
if(mov){const esc=$('esc'),ron=$('ron'),li=[...ron.children];let g=0,v=-.16,ag=0,x0=0,ver=false,raf=0;
  const paso=()=>{raf=0;if(!ag){g+=v;v+=(-.16-v)*.02}ron.style.setProperty('--g',g+'deg');li.forEach((e,i)=>{const c=Math.cos((g+360/li.length*i)*Math.PI/180);e.style.setProperty('--o1',(.16+.84*C((c+.35)/1.1)).toFixed(2))});if(ver)raf=requestAnimationFrame(paso)};
  new IntersectionObserver(e=>{ver=e[0].isIntersecting;if(ver&&!raf)raf=requestAnimationFrame(paso)}).observe(esc);
  esc.onpointerdown=e=>{ag=1;x0=e.clientX;esc.setPointerCapture(e.pointerId)};esc.onpointermove=e=>{if(ag){v=(e.clientX-x0)*.22;g+=v;x0=e.clientX}};esc.onpointerup=esc.onpointercancel=()=>{ag=0;v=Math.max(-4,Math.min(4,v))}}
/* tarifas */
const tabs=[...document.querySelectorAll('[role=tab]')],el=(b,f)=>{for(const t of tabs){const s=t===b;t.setAttribute('aria-selected',s);t.tabIndex=s?0:-1;$(t.getAttribute('aria-controls')).hidden=!s}if(f)b.focus();const c=b.parentNode;if(c.scrollWidth>c.clientWidth)c.scrollTo({left:b.offsetLeft-c.offsetLeft-20,behavior:mov?'smooth':'auto'})};
tabs.forEach((b,i)=>{b.onclick=()=>el(b);b.onkeydown=e=>{const d={ArrowRight:1,ArrowLeft:-1}[e.key];if(d){e.preventDefault();el(tabs[(i+d+tabs.length)%tabs.length],1)}}});
/* mensaje */
const que=$('que'),don=$('don'),arma=()=>{const d=don.value.trim(),m='Hola Gastón! Te escribo por '+que.value+(d?', '+d:'')+'. '+['Me contás cómo trabajás y cuánto sale?','Me contás cómo trabajás y cuánto sale?','Cuándo es el próximo y cuánto sale?','Cómo hago para anotarme?','Cuál me conviene para mi cámara?'][que.selectedIndex];$('msj').textContent=m;$('mail').href='mailto:gaston@gastonlunafilms.com?subject='+encodeURIComponent('Consulta por '+que.value)+'&body='+encodeURIComponent(m);$('aviso').textContent=''};
que.onchange=don.oninput=arma;document.querySelectorAll('[data-q]').forEach(a=>a.addEventListener('click',()=>{que.value=a.dataset.q;arma()}));arma();
$('ig').onclick=()=>{const a=$('aviso');(navigator.clipboard?navigator.clipboard.writeText($('msj').textContent):Promise.reject()).then(()=>a.textContent='Mensaje copiado, pegalo en el chat.',()=>a.textContent='Copiá el mensaje de arriba y pegalo en el chat.')};
