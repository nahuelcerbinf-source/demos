(()=>{const $=s=>document.querySelector(s);
/* ---------- tu molde ---------- */
const REC=[{t:'Torta Sacher',m:{f:0,d:22},dos:1,l:['140 g de chocolate semiamargo','140 g de manteca','40 g de azúcar impalpable','2 cucharadas de esencia de vainilla','6 yemas','6 claras','180 g de azúcar','140 g de harina','125 g de azúcar, para el baño','70 cc de agua, para el baño','150 g de chocolate semiamargo, para el baño','300 g de dulce de damascos']},
{t:'Budín inglés',m:{f:2,a:28,b:8},l:['200 g de manteca','200 g de azúcar','4 huevos','1 cucharada de miel','Ralladura de limón','300 g de harina','15 g de polvo leudante','1 pizca de sal','150 g de pasas de uva','100 g de cerezas confitadas','150 g de frutas secas','100 g de frutas abrillantadas','100 cc de coñac']},
{t:'Una receta mía',m:{f:0,d:24},l:null}];
const FO=['Redondo','Cuadrado','Rectangular'];let r=0;const B={f:0,d:26,l:20,a:30,b:20},A={f:0,d:24,l:20,a:28,b:8};
const area=m=>m.f===0?Math.PI*m.d*m.d/4:m.f===1?m.l*m.l:m.a*m.b;
const nom=m=>m.f===0?`redondo de ${m.d} cm`:m.f===1?`cuadrado de ${m.l} cm`:`de ${m.a} por ${m.b} cm`;
const ar=()=>({f:A.f,d:A.d,l:A.l||20,a:A.a,b:A.b});
const C=[[['d','Diámetro',10,40]],[['l','Lado',10,40]],[['a','Largo',14,45],['b','Ancho',6,35]]];
function med(el,m,id){el.innerHTML=C[m.f].map(([k,t,a,b])=>`<label>${t}<output>${m[k]} cm</output><input type="range" min="${a}" max="${b}" step="1" value="${m[k]}" data-k="${k}" aria-label="${t} en centímetros"></label>`).join('');el.oninput=e=>{const k=e.target.dataset.k;m[k]=+e.target.value;e.target.previousElementSibling.textContent=m[k]+' cm';sale()}}
function formas(el,m,zona){const p=()=>{el.innerHTML=FO.map((t,i)=>`<button type="button" aria-pressed="${i===m.f}">${t}</button>`).join('');med(zona,m)};el.onclick=e=>{const b=e.target.closest('button');if(!b)return;m.f=[...el.children].indexOf(b);p();el.children[m.f].focus();sale()};p()}
const num=s=>{s=s.trim().replace(/½/g,' 1/2').replace(/¼/g,' 1/4').replace(/¾/g,' 3/4').trim();const m=s.match(/^(\d+)\s+(?:y\s+)?(\d)\/(\d)|^(\d)\/(\d)|^(\d{1,3}\.\d{3})(?!\d)|^(\d+(?:[.,]\d+)?)/);if(!m)return null;const v=m[1]?+m[1]+m[2]/m[3]:m[4]?m[4]/m[5]:m[6]?+m[6].replace('.',''):+m[7].replace(',','.');return isFinite(v)?[v,s.slice(m[0].length).trim()]:null};
const co=v=>String(v).replace('.',',');
const cuarto=v=>{let q=Math.round(v*4);if(v>=8)return String(Math.round(v));if(!q)return'un poco menos de ¼';const e=q>>2,f=['','¼','½','¾'][q&3];return e&&f?`${e} y ${f}`:e?String(e):f};
const H=[[/^huevos?\b/i,50,'huevo','huevos'],[/^yemas?\b/i,20,'yema','yemas'],[/^claras?\b/i,30,'clara','claras']];
function una(s,k){const n=num(s);if(!n)return[null,s];let[v,t]=n;v*=k;
 for(const[re,g,a,b]of H)if(re.test(t)){let e=Math.floor(v+.06),x=Math.round((v-e)*g/5)*5;if(x>=g-4){e++;x=0}if(x<0)x=0;const q=e?`${e} ${e===1?a:b}`:'',w=t.replace(re,'').trim();return[[q,x?`${x} g ${e?'más':'de '+a}`:''].filter(Boolean).join(' y ')||`${Math.max(1,Math.round(v*g))} g de ${a}`,w]}
 const m=t.match(/^(kg|kilos?|g|gr|grs|gramos?|cc|cm3|ml|l|litros?)\b\.?\s*(?:de\s+)?(.*)$/i);
 if(m){let u=m[1].toLowerCase();if(/^k/.test(u)){v*=1000;u='g'}else if(/^l/.test(u)){v*=1000;u='cc'}else u=/^g/.test(u)?'g':u==='ml'?'ml':'cc';v=v<10?Math.round(v*2)/2:v<100?Math.round(v):Math.round(v/5)*5;return[`${co(v)} ${u}`,m[2]]}
 if(/^pizcas?\b/i.test(t))return[null,s];
 const c=t.match(/^(cucharadas?|cucharaditas?|cdas?|cditas?|tazas?|vasos?|sobres?|latas?|potes?)\b\.?\s*(?:de\s+)?(.*)$/i);
 if(c){let u=c[1].toLowerCase().replace(/^cda$/,'cucharada').replace(/^cdas$/,'cucharadas').replace(/^cdita$/,'cucharadita').replace(/^cditas$/,'cucharaditas').replace(/s$/,'');return[`${cuarto(v)} ${u}${v>1.12?'s':''}`,c[2]]}
 return[cuarto(v),t]}
function dibu(a,b){const w=m=>m.f===0?m.d:m.f===1?m.l:m.a,h=m=>m.f===0?m.d:m.f===1?m.l:m.b,W=Math.max(w(a),w(b)),Hh=Math.max(h(a),h(b)),k=Math.min(340/W,250/Hh),f=(m,c)=>m.f===0?`<circle class="${c}" cx="200" cy="150" r="${m.d*k/2}"/>`:`<rect class="${c}" x="${200-w(m)*k/2}" y="${150-h(m)*k/2}" width="${w(m)*k}" height="${h(m)*k}" rx="5"/>`;
 $('#sv').innerHTML=`<title id="dt">Tu molde ${nom(b)} comparado con el de la receta, ${nom(a)}</title><style>.x{fill:#ef8420}.y{fill:none;stroke:#36201a;stroke-width:3;stroke-dasharray:9 7}</style>`+f(b,'x')+f(a,'y')}
let txt='';
function sale(){const R=REC[r],a=R.l?R.m:ar(),k=area(B)/area(a),p=Math.round((k-1)*100),li=R.l||$('#tx').value.split('\n').map(s=>s.trim()).filter(Boolean);dibu(a,B);
 $('#rn').textContent=`${R.t}, para ${R.dos?'dos moldes':'un molde'} ${R.dos?nom(B).replace('redondo','redondos').replace('cuadrado','cuadrados'):nom(B)}`;
 $('#ver').textContent=Math.abs(p)<4?'Tu molde es casi igual. Usá las cantidades como están.':`En tu molde entra un ${Math.abs(p)} % ${p>0?'más':'menos'}.`;
 const kk=Math.abs(p)<4?1:k,o=li.map(s=>una(s,kk));
 $('#li').replaceChildren(...o.map(([q,t])=>{const e=document.createElement('li');if(q){const b=document.createElement('b'),s=document.createElement('span');b.textContent=q;s.textContent=t.replace(/^de\s+/,'');e.append(b,s)}else{e.className='un';e.textContent=t}return e}));
 if(!li.length){const e=document.createElement('li');e.className='un';e.textContent='Pegá tu receta y acá aparece la lista nueva.';$('#li').append(e)}$('#cp').hidden=!li.length;
 txt=$('#rn').textContent+'\n'+o.map(([q,t])=>q?`${q}${t?(/^(cuch|taza)/.test(t)?' ':/^[\d¼½¾u].*(g|cc|ml|cucharada|cucharadita|taza|vaso|sobre|lata|pote)s?$/.test(q)&&!/^de /.test(t)?' de ':' ')+t:''}`:t).join('\n');
 const hu=li.some(s=>/huevo|yema|clara/i.test(s));
 $('#no').textContent=(R.l?(R.dos?'La receta de Osvaldo usa dos moldes iguales de 20 a 22 cm; la cuenta parte del de 22. ':'La receta de Osvaldo usa un molde de 28 por 8 cm. '):'')+(hu?'Para los gramos de huevo, batí uno aparte y pesalo. ':'')+'La cuenta es para la misma altura de masa. Mirá el horno unos minutos antes si tu molde es más chico.'}
$('#rec').innerHTML=REC.map((x,i)=>`<button type="button" aria-pressed="${!i}">${x.t}</button>`).join('');
$('#rec').onclick=e=>{const b=e.target.closest('button');if(!b)return;r=[...b.parentNode.children].indexOf(b);[...b.parentNode.children].forEach((x,i)=>x.setAttribute('aria-pressed',i===r));$('#propia').hidden=!!REC[r].l;sale()};
$('#tx').oninput=sale;$('#fo').onsubmit=e=>e.preventDefault();formas($('#fb'),B,$('#mb'));formas($('#fa'),A,$('#ma'));sale();
async function copia(s){try{await navigator.clipboard.writeText(s);return 1}catch{const t=document.createElement('textarea');t.value=s;document.body.append(t);t.select();const ok=document.execCommand('copy');t.remove();return ok}}
$('#cp').onclick=async e=>{const b=e.target,ok=await copia(txt);b.textContent=ok?'Lista copiada':'No se pudo copiar';setTimeout(()=>b.textContent='Copiar la lista',2400)};
/* ---------- escribirle ---------- */
document.querySelectorAll('[data-m]').forEach(b=>b.onclick=()=>{copia(b.dataset.m).then(ok=>{$('#av').textContent=ok?'Mensaje copiado. Pegalo en el chat de Instagram que se abrió.':'No se pudo copiar el mensaje. Escribile directo por Instagram.'});window.open('https://www.instagram.com/osvaldo_gross/','_blank','noopener')})
})()
