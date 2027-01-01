const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)],H=document.documentElement,mov=H.classList.contains('mov');let en=false
const nav=$('.nav'),ab=$('.abre'),cu=$('.cua'),h1=$('.esc h1'),rv=$('.rev'),cl=(v,a=0,b=1)=>Math.min(b,Math.max(a,v)),ez=t=>t*t*(3-2*t)
function cuadro(){const y=scrollY,a=ab.offsetHeight-innerHeight;nav.classList.toggle('fi',y>(mov?a+innerHeight*.9:60));if(!mov)return
const p=cl(y/a),k=ez(cl(p/.72)),W=cu.offsetWidth,Hh=W*1366/1700,m=innerWidth<=820
// foco entre los dos ojos en escritorio, un ojo en celular
const fx=m?.416:.485,fy=.475,S=m?Math.max(innerHeight/(Hh*.34),innerWidth/(W*.2)):Math.max(innerWidth/(W*.315),innerHeight/(Hh*.285)),s=Math.pow(S,1-k)
const q=S>1?(s-1)/(S-1)+(1-k)*.0:0,cx=cu.offsetLeft,cy=cu.offsetTop,tx=(innerWidth/2-cx)*q-(fx-.5)*W*s*q,ty=(innerHeight*(m?.44:.43)-cy)*q-(fy-.5)*Hh*s*q
cu.style.transform=`translate(-50%,-50%) translate(${tx}px,${ty}px) scale(${s})`
h1.style.opacity=1-cl((p-.08)/.2);h1.style.visibility=p>.28?'hidden':'visible';const o=cl((p-.66)/.14);rv.style.opacity=o;rv.style.visibility=o?'visible':'hidden'}
addEventListener('scroll',()=>requestAnimationFrame(cuadro),{passive:true});addEventListener('resize',cuadro);cuadro()
// paleta
const g=$('.gir'),tb=$('.tab');let yy=-16,d0=null
const gi=(x,y)=>{g.style.setProperty('--y',x+'deg');g.style.setProperty('--x',y+'deg')}
tb.addEventListener('pointerdown',e=>{d0=[e.clientX,yy];tb.setPointerCapture(e.pointerId)});tb.addEventListener('pointerup',()=>d0=null);tb.addEventListener('pointercancel',()=>d0=null)
tb.addEventListener('pointermove',e=>{const r=tb.getBoundingClientRect(),v=(e.clientY-r.top)/r.height-.5;if(d0){yy=cl(d0[1]+(e.clientX-d0[0])*.35,-70,70);gi(yy,v*-12)}else if(e.pointerType=='mouse'){yy=((e.clientX-r.left)/r.width-.5)*84;gi(yy,v*-20)}})
$$('.eli button').forEach(b=>b.onclick=()=>{$$('.eli button').forEach(x=>x.setAttribute('aria-pressed',x==b));$$('.gir img').forEach(i=>i.src=`img/${b.dataset.p}.webp`);$('.gir .fr').alt=b.dataset.es+', pintado sobre una paleta de madera';$('.pal').style.setProperty('--pc',b.dataset.c);g.classList.remove('cam');void g.offsetWidth;g.classList.add('cam')})
// visor
const V=$('.vis'),vi=$('.vi'),vm=$('.vi img');let act=null,ar=null
const zoom=(z,fx=.5,fy=.4)=>{vi.classList.toggle('z',z);$('.zo').textContent=z?(en?'Fit':'Ver entero'):(en?'Zoom in':'Ampliar');if(z){const w=Math.max(vm.naturalWidth,innerWidth*1.3);vm.style.width=w+'px';requestAnimationFrame(()=>{vi.scrollLeft=vm.offsetWidth*fx-vi.clientWidth/2;vi.scrollTop=vm.offsetHeight*fy-vi.clientHeight/2})}else vm.style.width=''}
$$('.ob').forEach(b=>b.onclick=()=>{act=b;zoom(false);vm.src=`img/${b.dataset.g}.webp`;vm.alt=b.dataset.es;$('.vb p').textContent=en?b.dataset.i:b.dataset.es;V.showModal()})
let mv=0;vi.addEventListener('pointerdown',e=>{mv=0;if(e.pointerType=='mouse'&&vi.classList.contains('z')){ar=[e.clientX,e.clientY,vi.scrollLeft,vi.scrollTop];e.preventDefault()}});addEventListener('pointermove',e=>{if(ar){mv+=Math.abs(e.movementX)+Math.abs(e.movementY);vi.scrollLeft=ar[2]-e.clientX+ar[0];vi.scrollTop=ar[3]-e.clientY+ar[1]}});addEventListener('pointerup',()=>ar=null)
vi.addEventListener('click',e=>{if(mv>6)return;if(vi.classList.contains('z'))return zoom(false);const r=vm.getBoundingClientRect();zoom(true,cl((e.clientX-r.left)/r.width),cl((e.clientY-r.top)/r.height))})
$('.zo').onclick=()=>zoom(!vi.classList.contains('z'));$('.ce').onclick=()=>V.close()
// mensaje
const ms=$('#msj'),M={obra:['Hola Ricardo, vi tu página y quiero saber qué cuadros tenés disponibles.','Hi Ricardo, I saw your website and would like to know which paintings are available.'],encargo:['Hola Ricardo, vi tu página y quiero encargarte un retrato.','Hi Ricardo, I saw your website and would like to commission a portrait.'],marca:['Hola Ricardo, te escribo de una marca. Nos gustaría hacer algo con vos.','Hi Ricardo, I’m writing from a brand. We would love to work with you.'],libro:['Hola Ricardo, quiero comprar tu libro Los pilares del arte.','Hi Ricardo, I would like to buy your book Los pilares del arte.']};let mo='obra',ob=null
const pon=()=>{ms.value=ob?(en?`Hi Ricardo, I saw this painting on your website and would like to know if it’s available. It’s “${ob.dataset.i}”.`:`Hola Ricardo, vi este cuadro en tu página y quiero saber si está disponible. Es “${ob.dataset.es}”.`):M[mo][+en];$$('.hab .mot button').forEach(b=>b.setAttribute('aria-pressed',b.dataset.m==mo))}
$$('.hab .mot button').forEach(b=>b.onclick=()=>{mo=b.dataset.m;ob=null;pon()})
$('[data-pide]').onclick=()=>{mo='libro';ob=null;pon();$('#hablar').scrollIntoView()}
$('.pr').onclick=()=>{ob=act;mo='obra';pon();V.close();$('#hablar').scrollIntoView()};pon()
$('.ab').onclick=async()=>{let ok=true;try{await navigator.clipboard.writeText(ms.value)}catch(e){ms.select();ok=document.execCommand('copy')}$('.hab .av').textContent=ok?(en?'Message copied. Paste it in the chat.':'Mensaje copiado. Pegalo en el chat.'):(en?'Copy the message and paste it in the chat.':'Copiá el mensaje y pegalo en el chat.');open('https://ig.me/m/ricardocelma','_blank','noopener')}
// idioma
$$('[data-en]').forEach(e=>e._es=e.innerHTML)
$('.en').onclick=e=>{en=!en;H.lang=en?'en':'es';e.target.textContent=en?'ES':'EN';$$('[data-en]').forEach(x=>x.innerHTML=en?x.dataset.en:x._es);pon();cuadro()}
