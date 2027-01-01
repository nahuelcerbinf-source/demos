(()=>{
const D=document,$=(s,e=D)=>e.querySelector(s),$$=(s,e=D)=>[...e.querySelectorAll(s)];
const anim=/[?&]animada/.test(location.search),quieto=!anim&&matchMedia('(prefers-reduced-motion: reduce)').matches;
if(quieto)D.documentElement.classList.add('q');if(anim)D.documentElement.style.scrollBehavior='smooth';
const cl=(v,a=0,b=1)=>Math.min(b,Math.max(a,v)),su=t=>t*t*(3-2*t);
const wa=t=>'https://wa.me/5492215644487?text='+encodeURIComponent(t);
$$('[data-wa]').forEach(a=>{a.href=wa(a.dataset.wa);a.target='_blank';a.rel='noopener'});
// ---- comparador: la manija es la mira del logo
const MIRA='<svg viewBox="0 0 62 62" aria-hidden="true"><circle cx="31" cy="31" r="29" fill="#fff"/><path d="M31 31V12a19 19 0 0 1 19 19zM31 31v19a19 19 0 0 1-19-19z" fill="#131313"/><path d="M31 5v52" stroke="#131313" stroke-width="1.6"/></svg>';
const C=$$('.cmp').map(c=>{
  const r=D.createElement('input');r.type='range';r.min=0;r.max=100;r.value=c.dataset.i;r.setAttribute('aria-label','Comparar: '+$('.et.i',c).textContent+' y '+$('.et.d',c).textContent);
  const m=D.createElement('span');m.className='man';m.innerHTML=MIRA;c.append(r,m);
  const o={c,v:+c.dataset.i,tocado:false,pon(v){o.v=v=cl(v,0,100);c.style.setProperty('--x',v+'%');r.value=v;$('.et.i',c).classList.toggle('no',v<24);$('.et.d',c).classList.toggle('no',v>76)}};
  r.oninput=()=>{o.tocado=true;o.pon(+r.value)};
  let d=null;const mv=e=>{const b=c.getBoundingClientRect();o.pon((e.clientX-b.left)/b.width*100)};
  c.addEventListener('pointerdown',e=>{if(e.button)return;d={x:e.clientX,y:e.clientY,ok:e.pointerType==='mouse'};if(d.ok){o.tocado=true;c.setPointerCapture(e.pointerId);mv(e);e.preventDefault()}});
  c.addEventListener('pointermove',e=>{if(!d)return;if(!d.ok&&Math.abs(e.clientX-d.x)>6&&Math.abs(e.clientX-d.x)>Math.abs(e.clientY-d.y)){d.ok=true;o.tocado=true;c.setPointerCapture(e.pointerId)}if(d.ok)mv(e)});
  const fin=e=>{if(d&&!d.ok&&e.type==='pointerup'){o.tocado=true;mv(e)}d=null};c.addEventListener('pointerup',fin);c.addEventListener('pointercancel',fin);
  o.pon(o.v);return o});
// ---- portada: se sube piso por piso y la obra pasa a terminada
const av=$('.aviso'),alt=()=>D.documentElement.style.setProperty('--av',av.offsetHeight+'px');alt();addEventListener('resize',alt);
const sec=$('.sube'),T=C[0],pan=$('.pan',T.c),niv=$$('#niv li');
function pinta(){
  const H=T.c.clientHeight,hp=pan.offsetHeight||1,tope=Math.max(0,hp-H);
  if(quieto){pan.style.transform=`translateY(${-tope*.06}px)`;if(!T.tocado)T.pon(50);niv.forEach(n=>n.classList.add('on'));return}
  const r=sec.getBoundingClientRect(),p=cl((64-r.top)/(r.height-innerHeight+64)),s=su(cl((p-.05)/.72));
  const y=tope*(1-s)*.94;pan.style.transform=`translateY(${-y}px)`;
  if(!T.tocado)T.pon(68-58*su(cl((p-.3)/.62)));
  const piso=s<.25?5:s<.5?6:s<.86?11:12;niv.forEach(n=>n.classList.toggle('on',+n.dataset.n===piso))}
let pd=0;addEventListener('scroll',()=>{if(!pd){pd=1;requestAnimationFrame(()=>{pd=0;pinta()})}},{passive:true});addEventListener('resize',pinta);$$('img',pan).forEach(i=>i.addEventListener('load',pinta));pinta();
// ---- corte del edificio
const S=$('#corte'),NS='http://www.w3.org/2000/svg',el=(t,a,p=S,x)=>{const n=D.createElementNS(NS,t);for(const k in a)n.setAttribute(k,a[k]);if(x)n.textContent=x;p.append(n);return n};
const h=40,y0=534,Y=k=>y0-k*h,AX=116,AW=148,NX=264,NW=92,BX=356,BW=148;
el('rect',{x:0,y:y0,width:620,height:106,fill:'#dedbd5'});el('path',{d:`M0 ${y0}H620`,stroke:'#131313','stroke-width':3});
// subsuelo y planta baja con cocheras
el('rect',{x:AX,y:y0+4,width:BX+BW-AX+70,height:44,fill:'#fff',stroke:'#131313','stroke-width':2});
const auto=(x,y)=>{el('path',{d:`M${x} ${y}v-8l7-2 6-8h15l7 8 8 2v8z`,fill:'#8b8783'});el('circle',{cx:x+10,cy:y,r:4,fill:'#131313'});el('circle',{cx:x+33,cy:y,r:4,fill:'#131313'})};
[0,1,2,3,4,5,6].forEach(i=>auto(AX+10+i*57,y0+40));
el('rect',{x:AX,y:y0-h-12,width:BX+BW-AX,height:h+12,fill:'#fff',stroke:'#131313','stroke-width':2});el('text',{x:AX+12,y:y0-19,'font-size':14,fill:'#5b5855'},S,'Hall');
[0,1].forEach(i=>auto(BX+36+i*57,y0-6));auto(BX+BW+14,y0-6);auto(BX+BW+66,y0-6);
const U={},alto=12;const Yp=k=>y0-h-12-k*(h-2);
el('rect',{x:NX,y:Yp(12),width:NW,height:12*(h-2),fill:'#cfccc6',stroke:'#131313','stroke-width':2});
for(let k=1;k<=12;k++){const y=Yp(k);el('path',{d:`M${NX+8} ${y+h-4}l10 -8h8l10 -8h8l10 -8h8`,fill:'none',stroke:'#76726d','stroke-width':1.5});el('text',{x:NX+NW/2+22,y:y+24,'font-size':13,fill:'#131313','text-anchor':'middle'},S,k+'º')}
function un(l,k){const du=k>10,y=Yp(du?12:k),al=(h-2)*(du?2:1),x=l==='A'?AX+(du?14:0):BX,w=AW-(du?14:0);
  const g=el('g',{class:'un',tabindex:0,role:'button','aria-label':(du?'Dúplex, pisos 11 y 12':'Piso '+k)+(l==='A'?', al frente':', al contrafrente')});
  const bx=l==='A'?x-22:x+w;if(!du)el('path',{d:l==='A'?`M${x} ${y+al-1}h-22v-13`:`M${x+w} ${y+al-1}h22v-13`,fill:'none',stroke:'#131313','stroke-width':2.5},g);else{el('path',{d:l==='A'?`M${x} ${y+al-1}h-24v-13M${x} ${y+al/2}h-14v-10`:`M${x+w} ${y+al-1}h24v-13M${x+w} ${y+al/2}h14v-10`,fill:'none',stroke:'#131313','stroke-width':2.5},g)}
  el('rect',{x,y,width:w,height:al},g);if(du)el('path',{d:`M${x+6} ${y+al/2}H${x+w-6}`,stroke:'#8b8783','stroke-dasharray':'4 4'},g);
  el('text',{x:x+w/2,y:y+al/2+(du?-8:5),'text-anchor':'middle'},g,du?'Dúplex':k+'º '+l);if(du)el('text',{x:x+w/2,y:y+al/2+22,'text-anchor':'middle'},g,l==='A'?'145 m²':'141 m²');
  const f=()=>elige(du?11:k,l);g.onclick=f;g.onkeydown=e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();f()}};U[(du?11:k)+l]=g}
for(let k=1;k<=11;k++){un('A',k);un('B',k)}
// calle y fondo
const arbol=(x,y,e)=>{el('path',{d:`M${x} ${y}v${-44*e}`,stroke:'#6b4a38','stroke-width':5*e});[[0,-62,24],[-16,-48,18],[17,-50,18]].forEach(([a,b,r])=>el('circle',{cx:x+a*e,cy:y+b*e,r:r*e,fill:'#5d7a55'}))};arbol(46,y0,1);arbol(590,y0-6,.8);
el('text',{x:10,y:y0+30,'font-size':16,'font-weight':700,fill:'#131313'},S,'Calle 48');el('text',{x:10,y:y0+80,'font-size':14,fill:'#5b5855'},S,'Siete cocheras en el subsuelo y siete en planta baja. Dibujo esquemático.');
const M={A:[['Living comedor','3,40 × 7,24 m'],['Dormitorio principal','3,00 × 2,90 m'],['Segundo dormitorio','2,70 × 2,90 m'],['Balcón','6,54 × 1,65 m'],['Cocina','3,07 m de largo'],['Lavadero','1,55 × 1,49 m'],['Baño','1,66 × 1,97 m'],['Toilette','1,90 × 0,90 m']]};M.B=M.A;
M.DA=[['Living comedor','9,63 m de ancho'],['Dormitorio con vestidor','3,45 × 2,87 m'],['Segundo dormitorio','2,20 × 2,64 m'],['Tercer dormitorio','3,06 × 2,85 m'],['Balcón terraza','9,63 × 1,50 m'],['Parrilla','individual']];
M.DB=[['Living comedor','9,63 m de ancho'],['Dormitorio con vestidor','3,45 × 2,83 m'],['Segundo dormitorio','2,24 × 2,83 m'],['Tercer dormitorio','3,05 × 2,90 m'],['Balcón terraza','8,93 × 1,50 m'],['Parrilla','individual']];
let k0=7,l0='A';const ps=$('#piso');for(let k=10;k>0;k--)ps.add(new Option(k+'º',k));ps.add(new Option('11º y 12º',11),0);
function elige(k,l){k0=k;l0=l;for(const u in U){const s=u===k+l;U[u].classList.toggle('on',s);U[u].setAttribute('aria-pressed',s)}ps.value=k;ps.style.width=k>10?'128px':'';$$('#lado button').forEach(b=>b.setAttribute('aria-pressed',b.dataset.l===l));
  const du=k>10,lg=l==='A'?'al frente':'al contrafrente',n=du?'Dúplex '+l:k+'º '+l,m=du?(l==='A'?145:141):88;
  const im=du?[['D'+l+'1','Piso 11'],['D'+l+'2','Piso 12']]:[[l,'']];
  $('#det').innerHTML=`<h3>${n}, ${lg}</h3><p class="m">${du?'Tres dormitorios':'Dos dormitorios'}, ${m} m² aproximados.${l==='A'?' Da a calle 48.':' Da al fondo, lejos de la calle.'}</p><div class="pls">${im.map(([a,b])=>`<figure><img src="img/pl_${a}.webp" alt="Plano del ${n}${b?', '+b:''}">${b?`<figcaption>${b}</figcaption>`:''}</figure>`).join('')}</div><ul class="med">${M[(du?'D':'')+l].map(([a,b])=>`<li>${a}<b>${b}</b></li>`).join('')}</ul><a class="bt" target="_blank" rel="noopener" href="${wa(`Hola, vi el ${n} del Edificio 48, ${lg} (${m} m²). ¿Está disponible? Quiero saber el valor y la forma de pago.`)}">Consultar por el ${n}</a><p class="nota">El valor y la disponibilidad te los confirma ERCON por WhatsApp.</p>`}
ps.onchange=()=>elige(+ps.value,l0);$('#lado').onclick=e=>{const b=e.target.closest('button');if(b)elige(k0,b.dataset.l)};elige(k0,l0);
$('#fo').onsubmit=e=>{e.preventDefault();const n=$('#no').value.trim();open(wa(`Hola${n?', soy '+n:''}. Vi la página del Edificio 48. Me interesa: ${$('#qu').value}. Es para: ${$('#pa').value.toLowerCase()}. ¿Me pasan valores y forma de pago?`),'_blank','noopener')};
window.__e={C,estado:()=>({k0,l0})};
})();
