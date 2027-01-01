(()=>{const $=s=>document.querySelector(s);
async function copia(s){try{await navigator.clipboard.writeText(s);return true}catch{const t=document.createElement('textarea');t.value=s;t.style.position='fixed';document.body.append(t);t.select();const k=document.execCommand('copy');t.remove();return k}}
/* ---------- escribirle ---------- */
document.querySelectorAll('[data-m]').forEach(b=>b.onclick=()=>{copia(b.dataset.m).then(ok=>{$('#av').textContent=ok?'Mensaje copiado. Pegalo en el chat de Instagram que se abrió.':'No se pudo copiar el mensaje. Escribile directo por Instagram.'});window.open('https://www.instagram.com/osvaldo_gross/','_blank','noopener')})
})()
