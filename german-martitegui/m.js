(()=>{const $=s=>document.querySelector(s);
/* la casa pasa del café del mediodía a la barra de la noche mientras bajás */
if(document.documentElement.classList.contains('mov')){const c=$('.casa');let p=0;const f=()=>{p=0;const b=c.getBoundingClientRect(),v=Math.min(1,Math.max(0,(-(b.top-50)/(b.height-innerHeight+50)-.25)/.5));c.style.setProperty('--v',v.toFixed(4))};addEventListener('scroll',()=>{p||(p=requestAnimationFrame(f))},{passive:true});addEventListener('resize',f);f()}
/* contacto */
async function copia(s){try{await navigator.clipboard.writeText(s);return true}catch{const t=document.createElement('textarea');t.value=s;t.style.position='fixed';document.body.append(t);t.select();const k=document.execCommand('copy');t.remove();return k}}
document.querySelectorAll('[data-m]').forEach(b=>b.onclick=()=>{copia(b.dataset.m).then(k=>$('#av').textContent=k?'Mensaje copiado. Pegalo en el chat de @germanmartitegui y completá lo que está entre paréntesis.':'No se pudo copiar. Escribile directo a @germanmartitegui.');window.open('https://www.instagram.com/germanmartitegui/','_blank','noopener')})})()
