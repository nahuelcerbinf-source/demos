const $=s=>document.querySelector(s);
const ro=$('#ro'),mv=s=>ro.scrollBy({left:s*(ro.children[1].offsetLeft-ro.children[0].offsetLeft),behavior:document.documentElement.classList.contains('quieto')?'auto':'smooth'});$('#an').onclick=()=>mv(-1);$('#si').onclick=()=>mv(1);
$('#mas').onclick=e=>{const o=$('#pl').classList.toggle('on');e.target.setAttribute('aria-pressed',o);e.target.textContent=o?'Volver a la primera etapa':'Sumarle un dormitorio';$('#me').textContent=o?'Con un dormitorio más y la galería más larga':'Primera etapa, 100 m²'};
const f=()=>{const t=$('#l').value=='t',z=$('#z').value.trim(),u=$('#u').value,m=$('#m').value;$('#pu').hidden=!t;
 let s='Hola, quiero consultar por una casa'+(m?' de '+m:', con los metros a definir')+', '+$('#q').value+'. ';
 s+=t?'Tengo terreno'+(z?' en '+z:'')+(u?' y es '+u:', con una forma difícil de explicar')+'.':'Me interesan las chacras'+(z?' en '+z:'')+'.';
 $('#wa').href='https://wa.me/5493516344381?text='+encodeURIComponent(s)};
$('#fm').addEventListener('input',f);$('#fm').addEventListener('change',f);$('#fm').onsubmit=e=>e.preventDefault();
$('#chb').onclick=()=>{$('#l').value='n';if(!$('#z').value)$('#z').value='San Clemente';f()};f();
