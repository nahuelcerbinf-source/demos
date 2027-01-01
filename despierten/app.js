'use strict';
const $=s=>document.querySelector(s),B=document.body;
const SEGUNDA=location.search.includes('pantalla');
const canal='BroadcastChannel' in window?new BroadcastChannel('despierten'):null;
const SR=window.SpeechRecognition||window.webkitSpeechRecognition;
const limpio=t=>t.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/[^a-z0-9 ]/g,' ').replace(/\s+/g,' ').trim();
const DESPERTAR=/\b(despiert\w*|despert\w*|jarvis|yarvis|llarvis|harvis)\b/;
const DORMIR=/\b(dormi\w*|duerm\w*|apaga(te|te todo| todo)?|descans\w*|hasta manana|buenas noches)\b/;
let despierto=false,hablando=false,activo=false,nivel=0,t0=0,tFin=0,reloj=null,finReloj=0;

/* ---------- lo que se ve ---------- */
const c=$('#c'),x=c.getContext('2d');let W,H,K;
function medir(){K=Math.min(devicePixelRatio||1,2);W=innerWidth;H=innerHeight;c.width=W*K;c.height=H*K;x.setTransform(K,0,0,K,0,0)}
addEventListener('resize',medir);medir();
const suave=p=>p<=0?0:p>=1?1:1-Math.pow(1-p,3);
const barras=new Float32Array(120);
let analiza=null,datosMic=null;
function medirVoz(t){
  let n=0;
  if(hablando)n=.35+.35*Math.abs(Math.sin(t/90)*Math.sin(t/233));
  else if(analiza){analiza.getByteTimeDomainData(datosMic);let s=0;for(const v of datosMic){const d=(v-128)/128;s+=d*d}n=Math.min(1,Math.sqrt(s/datosMic.length)*6)}
  nivel+=(n-nivel)*.25;
}
function arco(r,a,b,g,col,al){x.beginPath();x.arc(0,0,r,a,b);x.lineWidth=g;x.strokeStyle=col;x.globalAlpha=al;x.stroke()}
function dibujar(t){
  requestAnimationFrame(dibujar);
  x.globalAlpha=1;x.fillStyle='#000';x.fillRect(0,0,W,H);
  if(B.classList.contains('inicio'))return;
  medirVoz(t);
  const cx=W/2,cy=H/2,R=Math.min(W,H)*(SEGUNDA?.44:.3);
  const p=despierto?(t-t0)/1000:0,sal=despierto?1:1-suave((t-tFin)/700);
  if(!despierto&&sal<=0){ // dormido: un puntito que respira
    if(activo||SEGUNDA){x.globalAlpha=.25+.2*Math.sin(t/900)+nivel*.5;x.fillStyle='#1c78c8';x.beginPath();x.arc(cx,cy,3+nivel*5,0,7);x.fill()}
    return;
  }
  const q=despierto?p:9;
  // la luz que sale del centro y llena la pantalla
  const l=suave(q/1.6)*sal,g=x.createRadialGradient(cx,cy,0,cx,cy,Math.hypot(W,H)*.62*Math.max(l,.01));
  g.addColorStop(0,'rgba(38,128,205,.62)');g.addColorStop(.35,'rgba(13,62,110,.5)');g.addColorStop(1,'rgba(2,14,28,0)');
  x.globalAlpha=sal;x.fillStyle=g;x.fillRect(0,0,W,H);
  // línea que cruza la pantalla al prenderse
  const z=suave(q/.5),f=1-suave((q-.5)/.6);
  if(f>0){x.globalAlpha=f*sal;x.fillStyle='#e9f7ff';x.fillRect(cx-W/2*z,cy-1.5,W*z,3)}
  x.save();x.translate(cx,cy);x.lineCap='butt';
  const e=i=>suave((q-.45-i*.16)/.9),T=Math.PI*2,late=1+nivel*.05;
  // anillos
  let a=e(0);arco(R*a*late,0,T*a,2,'#9fdcff',.9*sal);
  a=e(1);x.save();x.rotate(t/5200);for(let i=0;i<3;i++)arco(R*.9*a,i*T/3,i*T/3+T/3*.72*a,R*.045,'#1c78c8',.85*sal);x.restore();
  a=e(2);x.save();x.rotate(-t/3400);for(let i=0;i<48;i++)arco(R*.79*a,i*T/48,i*T/48+T/48*.45,R*.05,i%12?'#9fdcff':'#ffb45e',(i/48<a?.6:0)*sal);x.restore();
  a=e(3);x.save();x.rotate(t/2100);arco(R*.66*a,0,T*.3*a,4,'#ffb45e',sal);arco(R*.66*a,T*.5,T*.5+T*.22*a,4,'#9fdcff',sal);x.restore();
  // voz en círculo
  a=e(4);const n=barras.length;x.strokeStyle='#e9f7ff';x.lineWidth=Math.max(2,R*.011);x.globalAlpha=a*sal;
  for(let i=0;i<n;i++){const m=nivel*(.35+.65*Math.abs(Math.sin(i*.7+t/130)*Math.cos(i*.31-t/210)));barras[i]+=(m-barras[i])*.35;
    const an=i*T/n,r1=R*.44*a,r2=r1+R*(.02+barras[i]*.2);x.beginPath();x.moveTo(Math.cos(an)*r1,Math.sin(an)*r1);x.lineTo(Math.cos(an)*r2,Math.sin(an)*r2);x.stroke()}
  if(!SEGUNDA){const gg=x.createRadialGradient(0,0,0,0,0,R*.4*Math.max(a,.01));gg.addColorStop(0,'#fff');gg.addColorStop(.25,'rgba(159,220,255,.9)');gg.addColorStop(1,'rgba(28,120,200,0)');
    x.globalAlpha=Math.min(1,(.55+nivel*.6)*a)*sal;x.fillStyle=gg;x.beginPath();x.arc(0,0,R*.4*a*late,0,T);x.fill()}
  x.restore();x.globalAlpha=1;
}
requestAnimationFrame(dibujar);

/* ---------- datos de verdad ---------- */
const dos=n=>String(n).padStart(2,'0');
const diaDelAnio=d=>Math.round((Date.UTC(d.getFullYear(),d.getMonth(),d.getDate())-Date.UTC(d.getFullYear(),0,1))/864e5)+1;
const diasAnio=y=>new Date(y,1,29).getMonth()===1?366:365;
let bateria=null,diaPintado='';
if(navigator.getBattery)navigator.getBattery().then(b=>bateria=b).catch(()=>{});
function tablero(){
  const d=new Date();$('#hm').textContent=d.getHours()+':'+dos(d.getMinutes());$('#ss').textContent=dos(d.getSeconds());
  const clave=d.toDateString();
  if(clave!==diaPintado){diaPintado=clave;
    const f=d.toLocaleDateString('es-AR',{weekday:'long',day:'numeric',month:'long'});$('#fecha').textContent=f[0].toUpperCase()+f.slice(1);
    const n=diaDelAnio(d),tot=diasAnio(d.getFullYear());
    $('#puntos').innerHTML=Array.from({length:tot},(_,i)=>`<i class="${i+1<n?'ya':i+1===n?'hoy':''}"></i>`).join('');
    $('#anioTxt').textContent=`Día ${n} de ${tot} del ${d.getFullYear()}`}
  const L=[['Internet',navigator.onLine?'conectado':'sin conexión']];
  if(bateria)L.push(['Batería',Math.round(bateria.level*100)+' %'+(bateria.charging?', cargando':'')]);
  if(finReloj){const s=Math.max(0,Math.ceil((finReloj-Date.now())/1000));L.push(['Temporizador',Math.floor(s/60)+':'+dos(s%60)])}
  $('#datos').innerHTML=L.map(([k,v])=>`<dt>${k}</dt><dd>${v}</dd>`).join('');
}
setInterval(tablero,500);tablero();

/* ---------- sonido y voz ---------- */
let ac=null;
function tono(f1,f2,dur,vol,cuando=0,tipo='sine'){if(!ac)return;const o=ac.createOscillator(),g=ac.createGain(),t=ac.currentTime+cuando;o.type=tipo;o.frequency.setValueAtTime(f1,t);o.frequency.exponentialRampToValueAtTime(f2,t+dur);g.gain.setValueAtTime(.0001,t);g.gain.exponentialRampToValueAtTime(vol,t+dur*.3);g.gain.exponentialRampToValueAtTime(.0001,t+dur);o.connect(g).connect(ac.destination);o.start(t);o.stop(t+dur+.05)}
const sonidoPrender=()=>{tono(45,190,1.5,.3);tono(90,760,1.3,.06,.1,'triangle');[523,784,1047].forEach((f,i)=>tono(f,f,.35,.08,1+i*.12))};
const sonidoApagar=()=>tono(420,50,.8,.2);
function elegirVoz(){const v=speechSynthesis.getVoices().filter(v=>/^es/i.test(v.lang));const pts=v=>(/es[-_]AR/i.test(v.lang)?4:0)+(/tomas|pablo|raul|jorge|alvaro|diego|male/i.test(v.name)?3:0)+(/natural/i.test(v.name)?2:0)+(/es[-_](MX|US|419)/i.test(v.lang)?1:0);return v.sort((a,b)=>pts(b)-pts(a))[0]}
if('speechSynthesis' in window)speechSynthesis.getVoices();
let turno=0;
function decir(txt,luego){
  $('#el').textContent=txt;hablando=true;const mio=++turno;callarOido();
  const fin=()=>{if(mio!==turno)return;turno++;hablando=false;setTimeout(escuchar,250);if(luego)luego()};
  if(!('speechSynthesis' in window)){setTimeout(fin,2500);return}
  speechSynthesis.cancel();const u=new SpeechSynthesisUtterance(txt),v=elegirVoz();if(v)u.voice=v;u.lang=v?v.lang:'es-AR';u.pitch=.85;u.rate=1.02;
  u.onend=u.onerror=fin;decir.u=u;speechSynthesis.speak(u);setTimeout(fin,3000+txt.length*110);
}

/* ---------- lo que sabe hacer ---------- */
function prender(eco){if(despierto)return;despierto=true;t0=performance.now();B.classList.add('despierto');if(eco&&canal)canal.postMessage('prender')}
function apagar(eco){if(!despierto)return;despierto=false;tFin=performance.now();B.classList.remove('despierto');if(eco&&canal)canal.postMessage('apagar')}
const horaDicha=()=>{const d=new Date(),h=d.getHours()%12||12,m=d.getMinutes();return (h===1?'Es la una':'Son las '+h)+(m?' y '+m:' en punto')};
function despertar(){
  prender(true);sonidoPrender();$('#vos').textContent='';$('#el').textContent='';hablando=true;callarOido();
  const h=new Date().getHours(),s=h>=5&&h<13?'Buen día':h>=13&&h<20?'Buenas tardes':'Buenas noches',d=new Date();
  setTimeout(()=>decir(`${s}, Nahuel. Ya estamos todos despiertos. ${horaDicha()}. Hoy es el día ${diaDelAnio(d)} del año. ¿Qué hacemos?`),1700);
}
const NUM={un:1,una:1,uno:1,dos:2,tres:3,cuatro:4,cinco:5,diez:10,quince:15,veinte:20,treinta:30};
function atender(t){
  let m;
  if(DORMIR.test(t)){decir('Descansá, Nahuel. Me quedo escuchando.',()=>{sonidoApagar();apagar(true)});return true}
  if((m=t.match(/(\d+|un|una|uno|dos|tres|cuatro|cinco|diez|quince|veinte|treinta) (minuto|segundo)s?/))&&/tempor|avis|cont|cronom|alarm|pone/.test(t)){
    const n=+m[1]||NUM[m[1]],ms=n*(m[2]==='minuto'?6e4:1e3);clearTimeout(reloj);finReloj=Date.now()+ms;
    reloj=setTimeout(()=>{finReloj=0;prender(true);[0,.3,.6].forEach(k=>tono(880,880,.22,.2,k));setTimeout(()=>decir('Nahuel, se cumplió el tiempo.'),1000)},ms);
    decir(`Listo, te aviso en ${n} ${m[2]}${n===1?'':'s'}.`);return true}
  if(/\bhora\b/.test(t)){decir(horaDicha()+'.');return true}
  if(/\b(que dia|fecha)\b/.test(t)){decir('Hoy es '+new Date().toLocaleDateString('es-AR',{weekday:'long',day:'numeric',month:'long'})+'.');return true}
  if(/\b(cuanto falta|cuantos dias)\b/.test(t)){const d=new Date(),q=diasAnio(d.getFullYear())-diaDelAnio(d);decir(`Quedan ${q} días del ${d.getFullYear()}.`);return true}
  if(/\bquien sos\b|\bcomo te llamas\b/.test(t)){decir('Soy tu asistente. Por ahora prendo pantallas, digo la hora y cuento el tiempo. Recién empiezo.');return true}
  if(/\bque (podes|sabes) hacer\b|\bayuda\b/.test(t)){decir('Pedime la hora, la fecha, cuántos días quedan del año, o que te avise en diez minutos. Para apagar, decime descansá.');return true}
  if(/\bgracias\b/.test(t)){decir('A vos, Nahuel.');return true}
  return false;
}
function oir(texto,final){
  const t=limpio(texto);if(!t||hablando)return;
  if(!despierto){if(DESPERTAR.test(t))despertar();return}
  $('#vos').textContent='“'+texto.trim()+'”';
  if(!final)return;
  if(atender(t))return;
  if(DESPERTAR.test(t))decir('Acá estoy.');
}

/* ---------- oído ---------- */
let rec=null,oyendo=false,frena=false;
function estado(t,mal){$('#estado').textContent=t;$('#estado').classList.toggle('error',!!mal)}
function escuchar(){
  if(!activo||hablando||oyendo||frena)return;
  rec=new SR();rec.lang='es-AR';rec.continuous=true;rec.interimResults=true;const yo=rec;
  rec.onresult=e=>{if(yo!==rec)return;for(let i=e.resultIndex;i<e.results.length;i++)oir(e.results[i][0].transcript,e.results[i].isFinal)};
  rec.onstart=()=>estado('Escuchando. Decí “Hola, despierten”.');
  rec.onerror=e=>{if(e.error==='not-allowed'||e.error==='service-not-allowed'){frena=true;estado('No tengo permiso para el micrófono. Habilitalo en el candado de la barra de direcciones y recargá la página.',true)}
    else if(e.error==='audio-capture'){frena=true;estado('No encuentro un micrófono conectado. Conectá uno y recargá la página.',true)}
    else if(e.error==='network')estado('Necesito internet para entenderte. Sigo probando.',true)};
  rec.onend=()=>{if(yo!==rec)return;oyendo=false;setTimeout(escuchar,400)};
  try{rec.start();oyendo=true}catch(_){oyendo=false;setTimeout(escuchar,1000)}
}
function callarOido(){if(rec){const r=rec;rec=null;oyendo=false;try{r.abort()}catch(_){}}}

/* ---------- arranque ---------- */
let traba=null;
async function noDormir(){try{traba=await navigator.wakeLock.request('screen')}catch(_){}}
document.addEventListener('visibilitychange',()=>{if(!document.hidden&&(activo||SEGUNDA))noDormir()});
const llena=()=>document.documentElement.requestFullscreen&&document.documentElement.requestFullscreen().catch(()=>{});
if(canal)canal.onmessage=e=>{if(!SEGUNDA)return;e.data==='prender'?prender():apagar()};
if(SEGUNDA){
  B.classList.add('segunda');B.classList.remove('inicio');estado('Arrastrame a la otra pantalla y hacé clic para llenarla.');
  addEventListener('click',()=>{llena();noDormir();estado('')});
}else{
  if(!SR){$('#ayuda').textContent='Este navegador no puede escucharte. Abrí este link en Chrome, desde la compu.';$('#activar').hidden=$('#otra').hidden=true}
  $('#activar').onclick=async()=>{
    activo=true;ac=new (window.AudioContext||window.webkitAudioContext)();ac.resume();llena();noDormir();B.classList.remove('inicio');estado('Prendiendo el micrófono…');
    if('speechSynthesis' in window)speechSynthesis.speak(new SpeechSynthesisUtterance(' '));
    try{const s=await navigator.mediaDevices.getUserMedia({audio:true});analiza=ac.createAnalyser();analiza.fftSize=512;datosMic=new Uint8Array(512);ac.createMediaStreamSource(s).connect(analiza)}catch(_){}
    escuchar();
  };
  $('#otra').onclick=()=>window.open('?pantalla','_blank','width=900,height=560');
}
