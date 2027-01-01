(function(){
var $=function(s){return document.querySelector(s)},H=document.documentElement,mov=H.classList.contains('mov');
var L=[['00','Volados, flecos y bordado','Latir, 2025','#8fcfe3',492],['04','Gasa pintada y capelina','Latir, 2025','#f58fb4',540],['07','Túnica bordada y pantalón BF','Luz, 2024','#f6cf45',396],['24','Tul celeste con espalda al aire','Luz, 2024','#ff9166',921],['08','Lentejuelas y flores de tafeta','Luz, 2024','#8ecf9f',488],['09','Flores bordadas y cola de gasa','Luz, 2024','#8fcfe3',474],['19','Tafeta lima con corset','Luz, 2024','#f58fb4',793],['17','Largo estampado con volado','Luz, 2024','#f6cf45',465],['21','Paillettes en degradé','Luz, 2024','#ff9166',563],['11','Espalda abierta en naranja','Luz, 2024','#8fcfe3',516]];
var n=L.length,i=0,el=$('#esc'),pas=$('.pas'),sel=[],tm=0,parado=!mov,vis=true;
var E=L.map(function(x,k){var d=document.createElement('div');d.className='lk';d.innerHTML='<img src="img/l'+x[0]+'.webp" width="'+x[4]+'" height="1300" alt="">';el.appendChild(d);return d});
function chica(){return innerWidth<768}
function pos(d){var c=chica();return d==0?[0,0,1]:d==1?[c?27:13,-19,.5]:d==2?[c?-22:-9,-29,.3]:d==3?[c?9:4,-34.5,.19]:d==4?[0,-37,.12]:null}
function ver(){E.forEach(function(e,k){var d=(k-i+n)%n,p=pos(d);
 if(p){e.style.transform='translate('+p[0]+'vw,'+p[1]*(el.clientHeight/100)+'px) scale('+p[2]+')';e.style.opacity=1;e.style.zIndex=20-d}
 else if(d==n-1){e.style.transform='translate('+(k%2?-90:90)+'vw,6%) scale(1.15)';e.style.opacity=1;e.style.zIndex=21}
 else{e.style.opacity=0;e.style.zIndex=0;e.style.transform='translate(0,'+(-37*el.clientHeight/100)+'px) scale(.1)'}});
 if(!mov)E.forEach(function(e,k){if((k-i+n)%n==n-1)e.style.opacity=0});
 var x=L[i];pas.style.backgroundColor=x[3];$('#col').textContent=x[2];$('#nom').textContent=x[1];E.forEach(function(e,k){e.firstChild.alt=k==i?x[1]:''});boton()}
function boton(){var s=sel.indexOf(i)>-1;$('#gus').textContent=s?'Anotado':'Me gusta'}
function ir(d){i=(i+d+n)%n;if(d<0&&mov){var e=E[i];e.style.transition='none';e.style.transform='translate('+(i%2?-90:90)+'vw,6%) scale(1.15)';e.offsetWidth;e.style.transition=''}
 if(mov){el.classList.remove('anda');el.offsetWidth;el.classList.add('anda')}ver();prog()}
function prog(){clearTimeout(tm);if(!parado&&vis)tm=setTimeout(function(){ir(1)},4200)}
$('#sig').onclick=function(){ir(1)};$('#ant').onclick=function(){ir(-1)};
$('#pau').onclick=function(){parado=!parado;this.textContent=parado?'Seguir':'Pausar';prog()};
$('#gus').onclick=function(){tocar(i)};
var x0=null;el.addEventListener('pointerdown',function(e){x0=e.clientX});el.addEventListener('pointerup',function(e){if(x0===null)return;var d=e.clientX-x0;x0=null;if(Math.abs(d)>40)ir(d<0?1:-1)});
new IntersectionObserver(function(a){vis=a[0].isIntersecting;prog()},{threshold:.25}).observe(pas);
document.addEventListener('visibilitychange',function(){vis=!document.hidden;prog()});addEventListener('resize',ver);

var B=L.map(function(x,k){var b=document.createElement('button');b.type='button';b.setAttribute('aria-pressed','false');b.innerHTML='<img src="img/l'+x[0]+'.webp" width="'+x[4]+'" height="1300" loading="lazy" alt="'+x[1]+'"><span>Me gusta</span>';b.onclick=function(){tocar(k)};$('#fila').appendChild(b);return b});
function tocar(k){var p=sel.indexOf(k);p>-1?sel.splice(p,1):sel.push(k);B[k].setAttribute('aria-pressed',p<0);B[k].lastChild.textContent=p<0?'Anotado':'Me gusta';boton();lista();msj()}
function lista(){var s=$('#sel');s.textContent='';if(!sel.length){var p=document.createElement('p');p.textContent='Todavía no marcaste ningún vestido. Podés pedir la cita igual.';s.appendChild(p);return}sel.forEach(function(k){var m=new Image();m.src='img/l'+L[k][0]+'.webp';m.alt=L[k][1];s.appendChild(m)})}
function msj(){var f=$('#fe').value,q=f?f.split('-').reverse().map(Number).join('/'):'',no=$('#no').value.trim(),p=$('[name=p]:checked').value;
 $('#me').value='Hola, '+(no?'soy '+no+' y ':'')+'quiero pedir una cita en el atelier. Es para '+p+(q?', el '+q:'')+'.'+(sel.length?' Me gustaron: '+sel.map(function(k){return L[k][1].charAt(0).toLowerCase()+L[k][1].slice(1).replace('bf','BF')+' ('+L[k][2]+')'}).join('; ')+'.':'')+' Qué días tienen?'}
$('#fo').addEventListener('input',msj);
$('#fo').onsubmit=function(e){e.preventDefault();var t=$('#me').value,w=window.open('https://www.instagram.com/benitofernandezatelier/','_blank');if(w)w.opener=null;
 function ok(){$('#est').textContent='Mensaje copiado. Pegalo en el chat del atelier.'}function no(){$('#me').focus();$('#me').select();$('#est').textContent='Copiá el mensaje marcado y pegalo en el chat del atelier.'}
 navigator.clipboard?navigator.clipboard.writeText(t).then(ok,no):no()};

var T=[['t-flecos','Flecos sobre gasa estampada'],['t-raya','Tejido con lentejuelas'],['t-flor','Estampa de flores geométricas'],['t-pluma','Flores y plumas rojas'],['t-gasa','Gasa de colores'],['t-taf','Tafeta lima']];
var Z=T.map(function(x,k){var b=document.createElement('button');b.type='button';b.style.backgroundImage='url(img/'+x[0]+'.webp)';b.setAttribute('aria-label',x[1]);b.setAttribute('aria-expanded',k==0);b.innerHTML='<span>'+x[1]+'</span>';function f(){Z.forEach(function(z){z.setAttribute('aria-expanded',z==b)})}b.onclick=f;b.addEventListener('pointerenter',function(e){if(e.pointerType=='mouse')f()});$('#tiras').appendChild(b);return b});
if(mov)E.forEach(function(e){e.style.transition='none'});ver();el.offsetWidth;E.forEach(function(e){e.style.transition=''});lista();msj();prog();
})();
