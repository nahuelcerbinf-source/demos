const $=i=>document.getElementById(i),mov=document.documentElement.classList.contains('mov');
/* barra: fondo apenas se deja el inicio */
const barra=$('barra'),ini=$('inicio'),bar=()=>barra.classList.toggle('fo',scrollY>ini.offsetHeight*.55);
/* la foto más cercana al centro toma color y pone su nombre */
const ob=[...document.querySelectorAll('.ob')],cart=$('cart'),nom=$('nom'),sec=$('fotos');let act=-1;
const ajusta=()=>{const W=cart.clientWidth-2*parseFloat(getComputedStyle(cart).paddingLeft);nom.style.fontSize='100px';nom.style.fontStretch='100%';const w=nom.offsetWidth,t=Math.min(W/w*100,innerHeight*(innerWidth>800?.5:.3));nom.style.fontSize=t+'px'};
const alto=()=>cart.style.cssText=`--ch:${(innerWidth>800?innerHeight*.5*.9:innerHeight*.3*.9)+150}px`;
const mira=()=>{if(!mov)return;const c=innerHeight*.46;let b=-1,d=1e9;ob.forEach((o,i)=>{const r=o.getBoundingClientRect(),x=Math.abs(r.top+r.height/2-c);if(x<d&&x<innerHeight*.62){d=x;b=i}});
 if(b===act)return;act=b;ob.forEach((o,i)=>o.classList.toggle('si',i===b));const o=ob[b];cart.style.visibility=o?'':'hidden';sec.style.setProperty('--c',o?o.dataset.c:'#1c2022');if(!o)return;
 nom.textContent=o.dataset.n;$('txt').textContent=o.querySelector('.ep p').textContent;$('ped').dataset.f=o.dataset.n;ajusta();cart.classList.remove('ya');void cart.offsetWidth;cart.classList.add('ya')};
let pe=0;addEventListener('scroll',()=>{if(!pe)pe=requestAnimationFrame(()=>{pe=0;bar();mira()})},{passive:true});
const todo=()=>{alto();bar();act=-2;mira()};let aw=innerWidth;addEventListener('resize',()=>{if(innerWidth!==aw){aw=innerWidth;todo()}});todo();document.fonts.ready.then(todo);
/* números que giran hasta frenar */
if(mov){const dd=[...document.querySelectorAll('dd')];dd.forEach(d=>{const v=d.dataset.v;d.setAttribute('aria-label',v);d.innerHTML=[...v].map((n,i)=>`<i aria-hidden="true"><span style="--k:0;transition-delay:${i*.18}s">${[...Array(10+ +n+1).keys()].map(k=>`<u>${k%10}</u>`).join('')}</span></i>`).join('')});
 const an=()=>dd.forEach(d=>[...d.dataset.v].forEach((n,i)=>{const t=document.createElement('b');t.style.cssText='position:absolute;visibility:hidden;font-weight:400';t.textContent=n;d.append(t);d.children[i].style.width=t.offsetWidth+'px';t.remove()}));document.fonts.ready.then(an);addEventListener('resize',an);
 new IntersectionObserver((e,x)=>{if(e[0].isIntersecting){x.disconnect();dd.forEach(d=>[...d.dataset.v].forEach((n,i)=>d.children[i].firstChild.style.setProperty('--k',10+ +n)))}},{threshold:.35}).observe($('num'))}
/* mensaje */
const ops=$('ops'),msj=(t)=>{const m='Hola Maxi! '+t;$('msj').textContent=m;$('wa').href='https://wa.me/5492804575241?text='+encodeURIComponent(m)},marca=b=>[...ops.children].forEach(x=>x.setAttribute('aria-pressed',x===b));
const elige=b=>{marca(b);msj('Te escribo por '+b.dataset.q+'. Cómo trabajás y cuánto sale?')};
ops.onclick=e=>{const b=e.target.closest('button');if(b)elige(b)};elige(ops.firstElementChild);
document.addEventListener('click',e=>{const a=e.target.closest('[data-f]');if(a&&a.tagName==='A'){marca(ops.firstElementChild);msj('Vi tu foto "'+a.dataset.f+'" y la quiero usar. Cómo hacemos y cuánto sale?')}});
