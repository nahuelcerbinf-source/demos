const $=q=>document.querySelector(q),H=document.documentElement,fuerza=location.search.includes('animada'),quieto=!fuerza&&matchMedia('(prefers-reduced-motion:reduce)').matches
const cl=(x,a=0,b=1)=>Math.min(b,Math.max(a,x)),sua=t=>{t=cl(t);return t*t*(3-2*t)}
const esc=$('#esc'),pin=$('#pin'),fo=$('#fo'),hu=$('#hu'),bo=$('#bo'),ve=$('#ve'),on=$('#on'),ti=$('#ti'),li=[...document.querySelectorAll('#ca li')],ix=$('#ix')
const FIN=11.2,NOM=['Frente','Base','Abrigo','Membrana','Tablero','Acero','Yeso']
if(quieto)H.classList.add('quieto')
if(fuerza)document.querySelectorAll('a[href="porque/"]').forEach(a=>a.href+='?animada')
let W,A,chico,bajo,base,P,listo=0,tea=0,gol=0,ver=0,uu=0,sucio=1
NOM.forEach((n,i)=>{const b=document.createElement('button');b.type='button';b.textContent=n;b.setAttribute('aria-label','Capa '+(i+1)+', '+n);b.onclick=()=>ir(2.15+i);ix.append(b)})
const largo=()=>esc.offsetHeight-pin.offsetHeight
const ir=u=>scrollTo({top:esc.offsetTop+u/FIN*largo(),behavior:quieto?'auto':'smooth'})
function medir(){W=pin.clientWidth;A=quieto?Math.max(innerHeight,520):pin.clientHeight;bajo=A<520;chico=W<=900&&!bajo
let s,ox;if(chico){s=Math.max(A/1352,W/840,.44);ox=W*.5-s*1200;if(W>600){s=Math.max(s,W/1100);ox=W*.5-s*1180}}else{s=Math.max(W/1840,A/1352,bajo?.5:0);ox=W-1840*s;if(A/1352>W/1840)ox=Math.min(0,W*.7-s*1235)}
ox=cl(ox,W-1840*s,0);base={s,ox,oy:A-1352*s};const c=$('#cv');c.style.height=A+'px';fo.parentNode.style.setProperty('--a',A+'px');ve.style.height=A+'px';P&&P.medir(W,A);sucio=1}
function estado(u){const q={ab:sua(u/1),lleg:sua((u-1.45)/.55),foco:0};const k=cl(u-2,0,7),e=Math.floor(k);q.foco=e+sua((k-e-.38)/.62);if(u>9.55){const c=sua((u-9.55)/.55);q.lleg=1-c;q.ab=1-sua((u-10)/.9)}return q}
function pinta(u){const q=estado(u),te=u<9?tea:0,ab=q.ab,as=sua(ab),z=1+.3*as,sac=gol*2.2
const px=base.ox+base.s*1269,py=base.oy+base.s*987,s=base.s*z,ox=px-s*1269+sac,oy=py-s*987
fo.style.transform=`translate(${ox}px,${oy}px) scale(${s})`;bo.style.opacity=sua(q.ab*1.5-.2);hu.style.opacity=ver*(ab>.02||te>.02?1:0)
on.style.transform=`translate(${px}px,${py}px) scale(${base.s/.75},${base.s/.66})`
ti.style.opacity=1-sua(u/.45);ti.style.visibility=u>.45?'hidden':'';ti.inert=u>.45
const sitio=chico?{x:W*.52,y:70+(A*.72-70)/2,w:W*.96,h:A*.72-70}:bajo?{x:W*.72,y:A*.53,w:W*.5,h:A*.84}:{x:W*(W<1150?.75:.71),y:A*.53,w:W*(W<1150?.44:.52),h:A*.84}
if(P&&listo)P.pintar({s,ox,oy,tea:te,ab,foco:q.foco,lleg:q.lleg,sep:Math.max(te,as>0?1:0),gol,sitio,ver:u>10.9?1-sua((u-10.9)/.1):Math.max(ver,sua(u*8))})
if(quieto)return
const c=u<.6?-1:u<1.62?0:u<9.5?1+Math.round(q.foco):u<10.35?-1:9
li.forEach((e,i)=>{if(e.v!==(i==c)){e.v=i==c;e.style.transition='opacity .35s,transform .5s cubic-bezier(.2,.7,.2,1),visibility 0s '+(e.v?'0s':'.35s');e.style.opacity=+e.v;e.style.visibility=e.v?'visible':'hidden';e.style.transform=`translateY(${chico||bajo?0:-50}%) translateY(${e.v?0:i<c?-22:22}px)`;e.inert=!e.v}})
const hay=u>1.62&&u<9.5;ix.style.opacity=+hay;ix.style.transition='opacity .3s';ix.style.visibility=hay?'visible':'hidden';[...ix.children].forEach((b,i)=>i==Math.min(6,c-1)?b.setAttribute('aria-current','step'):b.removeAttribute('aria-current'))}
let ac;function toc(){ac=ac||new(window.AudioContext||webkitAudioContext);ac.resume();for(const d of[0,.24]){const t=ac.currentTime+d+.01;for(const[f,g,l]of[[150,.5,.13],[92,.55,.2],[410,.12,.05]]){const o=ac.createOscillator(),v=ac.createGain();o.frequency.setValueAtTime(f,t);o.frequency.exponentialRampToValueAtTime(f*.6,t+l);v.gain.setValueAtTime(g,t);v.gain.exponentialRampToValueAtTime(.001,t+l);o.connect(v).connect(ac.destination);o.start(t);o.stop(t+l+.02)}}}
let gt=-9;const ahora=()=>performance.now()/1e3
function golpe(){gt=ahora();on.classList.remove('v');void on.getBoundingClientRect();on.classList.add('v')}
function cuadro(){const t=ahora();let g=0;for(const d of[0,.24]){const x=t-gt-d;if(x>0&&x<.5)g+=Math.sin(x*60)*Math.exp(-x*13)}gol=g
if(listo&&auto){ver=sua((t-auto-.5)/.25);tea=(x=>x<=0?0:x>=1?1:1+2.2*(x-1)**3+1.2*(x-1)**2)((t-auto-.85)/1.3)}
const m=cl((scrollY-esc.offsetTop)/largo())*FIN;const d=m-uu;uu=Math.abs(d)<.002?m:uu+d*.16
const k=[uu,gol,ver,tea,W,A,listo].join();if(k!=cuadro.k||sucio){cuadro.k=k;sucio=0;if(scrollY<esc.offsetTop+esc.offsetHeight)pinta(uu)}requestAnimationFrame(cuadro)}
let auto=0;medir();addEventListener('resize',medir)
import('./pared.js').then(m=>{P=m.pared($('#cv'),()=>{listo=1;sucio=1;P.medir(W,A);if(quieto){ver=tea=1;pinta(0)}else if(scrollY<A*.3)setTimeout(()=>{golpe();auto=ahora()},700);else auto=ahora()-9});}).catch(()=>{H.classList.add('quieto')})
if(quieto){pinta(0);const i=new Image;i.src='img/abierta.webp';i.width=740;i.height=500;i.alt='La pared abierta, con sus siete capas separadas';li[0].querySelector('p').textContent='Siete capas, del revestimiento al yeso.';li[0].append(i);addEventListener('resize',()=>pinta(0))}else requestAnimationFrame(cuadro)
$('#go').onclick=()=>{try{toc()}catch(e){}if(quieto)return li[0].scrollIntoView();golpe();setTimeout(()=>ir(1.25),420)}
const ro=$('#ro'),cu=()=>Math.round(ro.scrollLeft/(ro.children[1].offsetLeft-ro.children[0].offsetLeft)),va=d=>{const n=ro.children.length,i=(cu()+d+n)%n;ro.scrollTo({left:ro.children[i].offsetLeft-ro.children[0].offsetLeft,behavior:quieto?'auto':'smooth'})}
$('#an').onclick=()=>va(-1);$('#si').onclick=()=>va(1);ro.onscroll=()=>{$('#nu').textContent=cu()+1+' de 4'}
const wa=()=>{const m=$('#m').value,z=$('#z').value.trim();$('#wa').href='https://wa.me/5491177160868?text='+encodeURIComponent(`Hola! Quiero hacer una casa${m?' de '+m:', los metros los tengo que definir'}${z?' en '+z:''}. ${$('#l').value} Me gustaría empezar ${$('#c').value}.`)};$('#fm').oninput=wa;$('#fm').onsubmit=e=>{e.preventDefault();$('#wa').click()};wa()
