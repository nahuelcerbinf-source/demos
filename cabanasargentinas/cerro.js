// El cerro: se inclina el terreno, la casa queda derecha y cada pilote crece lo que hace falta.
const c=document.querySelector('#cv'),x=c.getContext('2d'),esc=document.querySelector('#esc'),ra=document.querySelector('#pe'),d=document;
const anim=!d.documentElement.classList.contains('quieto');
const X0=-780,Y0=-100,W=2210,H=1740,XP=1046,YP=1142,MAX=.26;
// frente: [x, y del piso, ancho]
const F=[[187,1097,11],[239,1099,12],[297,1106,14],[467,1111,12],[617,1113,11],[737,1115,13],[821,1119,11],[902,1122,11],[978,1126,9]];
const A=[[211,9],[276,10],[334,11],[361,8],[386,8],[415,9],[503,8],[533,7],[588,9],[757,8],[790,7],[845,7],[935,6]];
const im={};let k=0,meta=0,vis=1,w,h,e,ox,oy,dpr,listo=0,raf=0,t0=0,tocado=0;
const carga=n=>new Promise(r=>{const i=new Image;i.onload=()=>{im[n]=i;r()};i.src='img/'+n+'.webp'});
const suave=(v,l,m)=>v<l?v:l+(1-Math.exp(-(v-l)/m))*m;
const G=(X,K)=>{const q=XP-X;return q>0?YP+K*suave(q,920,420):YP-K*suave(-q,60,260)};
const mida=()=>{const r=c.getBoundingClientRect();w=r.width;h=r.height;dpr=Math.min(devicePixelRatio||1,w<700?2.5:1.6);c.width=w*dpr;c.height=h*dpr;
 const t=d.querySelector('#ti').getBoundingClientRect().bottom-r.top;
 if(w>=900){e=w/2150;const cx=w*.655;ox=Math.min(-X0*e,Math.max(cx-560*e,w-(X0+W)*e));oy=Math.max(t+14-668*e,h-1640*e)}
 else{e=Math.min(w/1085,h/1150);ox=w/2-558*e;oy=t+6-636*e}
 pinta()};
const post=(X,y0,y1,an,o)=>{const l=y1-y0;if(l>0)x.drawImage(im[o?'posteo':'poste'],0,0,19,Math.min(480,l*19/an*.74),X-an/2-1,y0,an+2,l)};
function pinta(){if(!listo)return;const K=k*MAX;x.setTransform(dpr,0,0,dpr,0,0);x.fillStyle='#e3e6ea';x.fillRect(0,0,w,h);x.setTransform(dpr*e,0,0,dpr*e,dpr*ox,dpr*oy);x.imageSmoothingQuality='high';
 x.drawImage(im.fondo,X0,Y0);
 // debajo del piso: ladera de atras, en sombra
 const s=im.suelo,pa=Math.max(3,Math.ceil(2/e));
 x.save();
 const piso=[[67,1094],[182,1098],[246,1100],[247,1109],[628,1114],[629,1188],[716,1188],[717,1117],[1057,1131],[1057,1720],[67,1720]];x.beginPath();for(const q of piso)x.lineTo(...q);x.clip();
 const AT=X=>G(X,K)-14-22*Math.min(1,k*2);
 for(let X=67;X<1057;X+=pa){const g=AT(X);if(g>1100)x.drawImage(s,X-X0,8,pa,180,X,g,pa+.6,180)}
 const o=x.createLinearGradient(67,0,400,0);o.addColorStop(0,'rgba(15,13,9,0)');o.addColorStop(.3,'rgba(15,13,9,.55)');o.addColorStop(.6,'rgba(15,13,9,.88)');o.addColorStop(1,'rgba(15,13,9,.95)');x.fillStyle=o;x.fillRect(67,1090,990,640);
 const o2=x.createLinearGradient(0,1094,0,1210);o2.addColorStop(0,'rgba(10,8,6,.85)');o2.addColorStop(1,'rgba(10,8,6,0)');x.fillStyle=o2;for(let X=67;X<187;X+=8){x.globalAlpha=(X-59)/128;x.fillRect(X,1090,8.3,130)}x.globalAlpha=1;x.fillRect(187,1090,870,130);
 for(const[X,a]of A)post(X,X<628?1108:1122,AT(X)+12,a,1);
 x.restore();
 const pb=G(670,K)+8;if(pb>1186)x.drawImage(im.piedra,0,0,97,Math.min(430,pb-1186),622,1186,95,Math.min(430,pb-1186));
 for(const[X,y,a]of F)post(X,y,G(X,K)+5,a);
 // terreno de adelante, columna por columna
 const a=Math.max(X0,Math.floor((-ox)/e)),b=Math.min(X0+W,Math.ceil((w-ox)/e));
 for(let X=a;X<b;X+=pa){const g=G(X+pa/2,K)-10;x.drawImage(s,X-X0,0,pa,690,X,g,pa+.6,690)}
 const f=(h-oy)/e;let m=1e9;for(const X of[a,b])m=Math.min(m,G(X,K)+676);if(f>m){const q=x.createLinearGradient(0,m-170,0,m);q.addColorStop(0,'rgba(38,46,24,0)');q.addColorStop(1,'#262e18');x.fillStyle=q;x.fillRect(a,m-170,b-a,f-m+172)}
}
const di=()=>{const K=k*MAX,p=Math.round(K*100),m=(G(187,K)-1097)/55;d.querySelector('#gr').textContent=p?p+' %':'plano';d.querySelector('#pi').textContent=m.toFixed(1).replace('.',',')+' m';ra.setAttribute('aria-valuetext',p?'pendiente de '+p+' por ciento':'terreno plano');ra.style.setProperty('--v',k*100+'%');const t=d.querySelector('#fr'),n=p<5?0:p<17?1:2;if(t.dataset.n!=n){t.dataset.n=n;[...t.children].forEach((l,i)=>l.hidden=i!=n)}
 const u=d.querySelector('#u');if(u&&tocado){u.selectedIndex=p<5?0:p<17?1:2;u.dispatchEvent(new Event('change',{bubbles:true}))}};
function paso(t){raf=0;const v=t0?Math.min(60,t-t0):16;t0=t;k+=(meta-k)*(1-Math.exp(-v/(tocado?70:520)));if(Math.abs(meta-k)<.0006)k=meta;pinta();di();if(!tocado)ra.value=k*100;if(k!=meta)raf=requestAnimationFrame(paso);else t0=0}
const ir=v=>{meta=Math.max(0,Math.min(1,v));if(!raf)raf=requestAnimationFrame(paso)};
ra.addEventListener('input',()=>{tocado=1;esc.classList.add('tocado');ir(ra.value/100)});
// arrastrar el cerro: el lado izquierdo baja o sube con el dedo
let ar=null;c.addEventListener('pointerdown',v=>{ar={y:v.clientY,x:v.clientX,k:meta,m:0}});
addEventListener('pointermove',v=>{if(!ar)return;const dy=v.clientY-ar.y,dx=v.clientX-ar.x;if(!ar.m){if(Math.hypot(dx,dy)<6)return;if(v.pointerType!='mouse'&&Math.abs(dy)>Math.abs(dx)){ar=null;return}ar.m=1;tocado=1;esc.classList.add('tocado');c.classList.add('ag')}
 const l=v.pointerType=='mouse'&&Math.abs(dy)>Math.abs(dx)?dy*(ar.x<ox+560*e?1:-1):-dx;ir(ar.k+l/Math.min(w*.5,380));ra.value=meta*100});
for(const n of['pointerup','pointercancel'])addEventListener(n,()=>{ar=null;c.classList.remove('ag')});
Promise.all(['fondo','suelo','poste','posteo','piedra'].map(carga)).then(()=>{listo=1;mida();esc.classList.add('ya');if(anim){di();setTimeout(()=>{if(!tocado)ir(.72)},900)}else{k=meta=.72;ra.value=72;pinta();di()}});
let an=0;d.fonts.ready.then(mida);new ResizeObserver(()=>{const r=c.getBoundingClientRect();if(Math.abs(r.width-w)>1||Math.abs(r.height-h)>1)mida()}).observe(c);
