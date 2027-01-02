const $=s=>document.querySelector(s),Q=document.documentElement.classList.contains('quieto');
// n nombre, w ancho en metros (aproximado), contado, 70/30, adentro, galería, dormitorios, fotos
const C=[['13','Dormis 13 m²',3.4,8470,9317,10,0,0,'a b'],['28','Dormis 28 m²',5.8,14985,16483,20,8,0,'b a'],['29','Concepción 29 m²',7,19679,21647,24,5,1,'a b'],['45','Alpina 45 m²',6.2,22763,25039,0,7.5,1,'a b'],['65','Delta 65 m²',9.9,26632,29295,43.56,21.78,1,'b a'],['84','Delta 84 m²',9.8,31607,34768,56,28,2,'a b'],['119','Soleil 119 m²',13.4,39507,43458,68,37.5,2,'a c'],['149','Asia 149 m²',14.6,45443,49988,86,63,2,'a b'],['148','Atardecer 148 m²',17.5,56651,62316,95.5,53.1,2,'a b']];
const R=[1073/979,656/761,567/815,827/779,472/1080,804/915,425/915,501/934,293/967];
const $n=x=>'USD '+String(Math.round(x)).replace(/\B(?=(\d{3})+$)/g,'.'),m2=x=>String(x).replace('.',',')+' m²',dor=d=>d?d+(d>1?' dormitorios':' dormitorio'):'monoambiente';
const pe=$('#pe');let sel=-1;
const gas=()=>{const g=+pe.value;let i=0;C.forEach((c,k)=>{if(c[3]<=g)i=k});$('#ga').textContent=$n(g);pe.style.setProperty('--v',(g-pe.min)/(pe.max-pe.min)*100+'%');if(i!=sel)elige(i)};
const elige=i=>{sel=i;const c=C[i],cf=$('#cf');cf.src=`img/c${c[0]}.webp`;cf.alt=c[1];cf.classList.remove('ca');void cf.offsetWidth;cf.classList.add('ca');$('#no').textContent=c[1];$('#de').textContent=dor(c[7]);$('#co').textContent=$n(c[3]);
 $('#t2').textContent=c[1]+', por dentro';$('#fo').innerHTML=c[8].split(' ').map((l,k)=>`<img src="img/i${c[0]}${l}.webp" width="1078" height="607" loading="lazy" alt="${c[1]}, foto ${k+1} de la cabaña" style="animation-delay:${k*.12}s">`).join('');
 $('#d1').textContent=$n(c[3]);$('#d2').textContent=$n(c[4]);$('#d3').textContent=c[7]||'Monoambiente';$('#mi').textContent=c[5]?m2(c[5]):m2(+c[0]-c[6])+' en dos plantas';$('.ley .g').hidden=!c[6];$('#mg').textContent=m2(c[6]);
 [...$('#chs').children].forEach((b,k)=>b.setAttribute('aria-pressed',k==i));$('#m').value=c[1];grilla(c);f()};
const grilla=c=>{const I=Math.round(c[5]||+c[0]-c[6]),G=Math.round(c[6]),F=I+G>100?8:I+G>40?6:4,L=Math.ceil(I/F),N=L+Math.ceil(G/F);let s='';for(let k=0;k<I+G;k++){const e=k<I,j=e?k:k-I,cx=(e?0:L)+Math.floor(j/F),cy=j%F;s+=`<rect class="q" x="${cx*40+1}" y="${cy*40+1}" width="38" height="38" fill="${e?'#d59a55':'#a92a1c'}" style="animation-delay:${(cx*.025+cy*.01).toFixed(3)}s"/>`}
 s+='<g><rect x="6" y="6" width="76" height="56" rx="3" fill="#fbfaf6"/><rect x="10" y="11" width="15" height="21" rx="3" fill="#cfe5e8"/><rect x="10" y="36" width="15" height="21" rx="3" fill="#cfe5e8"/><path d="M31 6V62" stroke="#cfd6d2" stroke-width="2"/></g>';const g=$('#gr');g.setAttribute('viewBox',`0 0 ${Math.max(N,20)*40} ${F*40}`);g.setAttribute('aria-label',`${I} metros cuadrados adentro${G?' y '+G+' de galería':''}`);g.innerHTML=s};
const f=()=>{const t=$('#l').value=='t',zz=$('#z').value.trim();$('#ln').textContent=t?'en':'y lo busco en';$('#wa').href='https://wa.me/5493442661646?text='+encodeURIComponent(`Hola, me interesa la ${$('#m').value} para ${$('#u').value}. ${t?'Ya tengo terreno':'Todavía no tengo terreno'}${zz?(t?' en ':' y lo busco en ')+zz:''}. ¿Me pasan la cotización?`)};
C.forEach((c,i)=>{const b=document.createElement('button');b.type='button';b.textContent=c[1].replace(' m²','');b.onclick=()=>{pe.value=Math.ceil(c[3]/500)*500;gas()};$('#chs').append(b);$('#m').add(new Option(c[1]))});
$('#m').onchange=e=>$('#chs').children[e.target.selectedIndex].click();$('#fm').oninput=f;$('#fm').onsubmit=e=>e.preventDefault();
pe.oninput=gas;
// plazos: 35 días hábiles + 5 de montaje, y 55 + 12
const dia=(h,c)=>{const d=new Date();while(h)d.setDate(d.getDate()+1),d.getDay()%6&&h--;d.setDate(d.getDate()+c);return d.toLocaleDateString('es-AR',{day:'numeric',month:'long'})};$('#f1').textContent=dia(35,5);$('#f2').textContent=dia(55,12);
const ol=$('.pla ol'),sc=()=>{const r=ol.getBoundingClientRect();ol.style.setProperty('--a',Math.max(0,Math.min(1,(innerHeight*.92-r.top)/(innerHeight*.42+(innerWidth<901?r.height*.6:0)))))};if(!Q){addEventListener('scroll',sc,{passive:true});sc()}
gas();
// recorrido en 3D: el scroll lleva la cámara de una parada a la otra
const esc=$('#esc'),pan=$('#pan'),NO=['Afuera','Galería','Living','Cocina','Dormitorio','Baño','Dormitorio 2'],tx=[...$('#tx').children];
NO.forEach((n,i)=>{const b=document.createElement('button');b.type='button';b.textContent=n;b.onclick=()=>ir(i);$('#amb').append(b)});const am=[...$('#amb').children];
let K3=null,PA=[0],par=-1,an3=0,anW=0,mir=0;
const sin3d=()=>{esc.classList.add('sin3d')};
const medi=()=>{if(!K3||innerWidth==anW)return;anW=innerWidth;const h=pan.clientHeight,ps=[];let y=0;K3.largos().forEach((l,i)=>{ps.push([y,y+=h*Math.max(.75,Math.min(1.7,l/5.6))]);y+=h*.4});PA=ps;esc.style.height=y+h+'px'};
const aT=y=>{for(let i=0;i<PA.length;i++){if(y<PA[i][0])return i;if(y<PA[i][1])return i+(y-PA[i][0])/(PA[i][1]-PA[i][0])}return PA.length},aY=t=>{const i=Math.min(PA.length-1,Math.floor(t));return t>=PA.length?PA[i][1]+pan.clientHeight*.15:PA[i][0]+(PA[i][1]-PA[i][0])*(t-i)+(t>0&&t==i?-pan.clientHeight*.2:0)};
const dic=p=>{if(p==par)return;par=p;tx.forEach((d,i)=>d.classList.toggle('on',i==p));am.forEach((b,i)=>b.setAttribute('aria-current',i==p));pan.classList.toggle('af',p==0);const b=am[p],c=$('#amb');c.scrollTo({left:b.offsetLeft-c.clientWidth/2+b.offsetWidth/2,behavior:Q?'instant':'smooth'});$('#arr').classList.toggle('on',p==2&&!mir)};
const top3=()=>esc.getBoundingClientRect().top+scrollY;
const alS=()=>{if(!K3)return;const r=esc.getBoundingClientRect();K3.activo(r.bottom>0);if(r.bottom<=0)return;let t=aT(Math.max(0,-r.top));const p=Math.round(t-.12);if(Q)t=Math.round(t);K3.ir(t,Q);dic(Math.max(0,Math.min(6,p)))};
const desliza=(de,a,ms,fin)=>{const t0=performance.now(),id=++an3;const f=t=>{if(id!=an3)return;const k=Math.min(1,(t-t0)/ms),e=k<.5?2*k*k:1-(2-2*k)**2/2;scrollTo({top:de+(a-de)*e,behavior:'instant'});k<1?requestAnimationFrame(f):fin&&fin()};requestAnimationFrame(f)};
function ir(i){if(!K3)return;const y=top3()+aY(i),t=aT(Math.max(0,scrollY-top3()));if(Q){scrollTo({top:y,behavior:'instant'});return}if(Math.abs(i-t)<1.25){desliza(scrollY,y,900+1500*Math.abs(i-t));return}
 an3++;pan.classList.add('velo');setTimeout(()=>{const s=top3()+aY(i?i-.3:0);scrollTo({top:s,behavior:'instant'});K3.ir(aT(s-top3()),1);setTimeout(()=>pan.classList.remove('velo'),120);if(i)desliza(s,y,1100)},240)}
['wheel','touchstart','keydown'].forEach(n=>addEventListener(n,()=>{an3++},{passive:true}));
$('#en').onclick=()=>{if(Q){ir(2);return}desliza(scrollY,top3()+aY(1),3600,()=>desliza(scrollY,top3()+aY(2),2600))};
let mub=true;$('#mue').onclick=async e=>{const b=e.currentTarget;b.disabled=true;await K3.muebles(!mub).then(()=>{mub=!mub;b.textContent=mub?'Sacar los muebles':'Poner los muebles'}).catch(()=>{});b.disabled=false};
function recorrido(){CASA.montar($('#tres'),{base:'3d/',chico:Math.min(innerWidth,innerHeight)<700,quieto:Q}).then(k=>{K3=k;window.K3=k;medi();alS();requestAnimationFrame(()=>esc.classList.add('listo'));addEventListener('scroll',alS,{passive:true});addEventListener('resize',()=>{medi();alS()})}).catch(sin3d)}
$('#tres').addEventListener('miro',()=>{if(par>1){mir=1;$('#arr').classList.remove('on')}});
pan.classList.add('af');tx[0].classList.add('on');
