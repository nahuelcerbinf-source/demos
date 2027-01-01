(function(){
var $=function(s){return document.querySelector(s)},mov=document.documentElement.classList.contains('mov');
/* portada: del boceto al mural */
var cp=$('#pinta'),cx=cp.getContext('2d'),bo=new Image(),raf=0,W=900,H=Math.round(900*844/1125);cp.width=W;cp.height=H;
function trazos(){var t=[],y,i=0;for(y=H*.98;y>-H*.02;y-=H*.072){var a=i++%2;t.push([a?W*.78:W*.33,y,a?W*.33:W*.78,y-H*.045])}return t}
function pintar(){cancelAnimationFrame(raf);cx.globalCompositeOperation='source-over';cx.clearRect(0,0,W,H);cx.drawImage(bo,0,0,W,H);
 var T=trazos(),n=0,ini=0,dur=270,R=H*.072;
 var sp=document.createElement('canvas');sp.width=sp.height=R*2;var s=sp.getContext('2d'),g=s.createRadialGradient(R,R,R*.25,R,R,R);g.addColorStop(0,'rgba(0,0,0,.95)');g.addColorStop(.55,'rgba(0,0,0,.55)');g.addColorStop(1,'rgba(0,0,0,0)');s.fillStyle=g;s.fillRect(0,0,R*2,R*2);
 cx.globalCompositeOperation='destination-out';var last=0;
 function f(t){if(!ini)ini=t+900;var p=Math.max(0,(t-ini)/dur),hasta=Math.min(p,T.length);
  for(;last<hasta;last+=.022){var k=Math.min(T.length-1,Math.floor(last)),q=T[k],u=last-k,x=q[0]+(q[2]-q[0])*u,y=q[1]+(q[3]-q[1])*u+Math.sin(u*9+k)*7;cx.drawImage(sp,x-R,y-R);
   for(var j=0;j<3;j++){cx.beginPath();cx.arc(x+(Math.random()-.5)*R*3,y+(Math.random()-.5)*R*3,Math.random()*2.2,0,7);cx.fill()}}
  if(p<T.length+.3)raf=requestAnimationFrame(f);else{var o=1;(function z(){o-=.06;cp.style.opacity=Math.max(0,o);if(o>0)raf=requestAnimationFrame(z)})()}}
 cp.style.opacity=1;raf=requestAnimationFrame(f)}
bo.onload=function(){if(mov)pintar();else cp.style.opacity=0};bo.src='img/hero-boceto.webp?2';
$('#otra').onclick=function(){if(!bo.complete)return;pintar();var r=$('.h-foto').getBoundingClientRect();if(r.top<-80)$('#inicio').scrollIntoView()};

/* prueba en la pared */
var cv=$('#cv'),c=cv.getContext('2d'),li=$('#lienzo'),est=$('#est'),pared,mural,base,Q,asp=1.1,pend=0,propia=false;
var M=[['m-ojos','La mirada'],['m-diego','Maradona'],['m-copa','Messi con la Copa'],['m-alto','El Diego de 40 metros']];
var HB=['arriba a la izquierda','arriba a la derecha','abajo a la derecha','abajo a la izquierda'].map(function(n,i){var b=document.createElement('button');b.type='button';b.className='esq';b.setAttribute('aria-label','Esquina '+n+', movela con el dedo o con las flechas');li.appendChild(b);
 var on=false;b.addEventListener('pointerdown',function(e){on=true;b.setPointerCapture(e.pointerId);e.preventDefault();b.focus({preventScroll:true})});
 b.addEventListener('pointermove',function(e){if(!on)return;var r=cv.getBoundingClientRect();mover(i,(e.clientX-r.left)/r.width*cv.width,(e.clientY-r.top)/r.height*cv.height)});
 b.addEventListener('pointerup',function(){on=false});b.addEventListener('pointercancel',function(){on=false});
 b.addEventListener('keydown',function(e){var d={ArrowLeft:[-8,0],ArrowRight:[8,0],ArrowUp:[0,-8],ArrowDown:[0,8]}[e.key];if(d){e.preventDefault();mover(i,Q[i][0]+d[0],Q[i][1]+d[1])}});return b});
function convexo(q){var s=0;for(var i=0;i<4;i++){var a=q[i],b=q[(i+1)%4],d=q[(i+2)%4],z=(b[0]-a[0])*(d[1]-b[1])-(b[1]-a[1])*(d[0]-b[0]);if(z<1500)return false}return true}
function mover(i,x,y){var v=Q[i];Q[i]=[Math.max(0,Math.min(cv.width,x)),Math.max(0,Math.min(cv.height,y))];if(!convexo(Q)){Q[i]=v;return}pedir()}
function pedir(){if(!pend)pend=requestAnimationFrame(function(){pend=0;dib()})}
function hom(q){var x0=q[0][0],y0=q[0][1],x1=q[1][0],y1=q[1][1],x2=q[2][0],y2=q[2][1],x3=q[3][0],y3=q[3][1],dx1=x1-x2,dx2=x3-x2,sx=x0-x1+x2-x3,dy1=y1-y2,dy2=y3-y2,sy=y0-y1+y2-y3,d=dx1*dy2-dx2*dy1,g=(sx*dy2-dx2*sy)/d,h=(dx1*sy-sx*dy1)/d;
 return function(u,v){var w=g*u+h*v+1;return[((x1-x0+g*x1)*u+(x3-x0+h*x3)*v+x0)/w,((y1-y0+g*y1)*u+(y3-y0+h*y3)*v+y0)/w]}}
function tri(a,b,d,ua,ub,ud){var mx=(a[0]+b[0]+d[0])/3,my=(a[1]+b[1]+d[1])/3,k=[a,b,d].map(function(p){var x=p[0]-mx,y=p[1]-my,l=Math.hypot(x,y)||1;return[p[0]+x/l*1.1,p[1]+y/l*1.1]});
 c.save();c.beginPath();c.moveTo(k[0][0],k[0][1]);c.lineTo(k[1][0],k[1][1]);c.lineTo(k[2][0],k[2][1]);c.clip();
 var D=(ub[0]-ua[0])*(ud[1]-ua[1])-(ud[0]-ua[0])*(ub[1]-ua[1]);
 var A=((b[0]-a[0])*(ud[1]-ua[1])-(d[0]-a[0])*(ub[1]-ua[1]))/D,C=((d[0]-a[0])*(ub[0]-ua[0])-(b[0]-a[0])*(ud[0]-ua[0]))/D,B=((b[1]-a[1])*(ud[1]-ua[1])-(d[1]-a[1])*(ub[1]-ua[1]))/D,E=((d[1]-a[1])*(ub[0]-ua[0])-(b[1]-a[1])*(ud[0]-ua[0]))/D;
 c.transform(A,B,C,E,a[0]-A*ua[0]-C*ua[1],a[1]-B*ua[0]-E*ua[1]);c.drawImage(mural,0,0);c.restore()}
function dib(){if(!pared||!mural)return;c.drawImage(pared,0,0,cv.width,cv.height);var h=hom(Q),n=12,mw=mural.naturalWidth||mural.width,mh=mural.naturalHeight||mural.height,i,j;
 for(i=0;i<n;i++)for(j=0;j<n;j++){var u=i/n,v=j/n,u2=(i+1)/n,v2=(j+1)/n,a=h(u,v),b=h(u2,v),d=h(u2,v2),e=h(u,v2);tri(a,b,d,[u*mw,v*mh],[u2*mw,v*mh],[u2*mw,v2*mh]);tri(a,d,e,[u*mw,v*mh],[u2*mw,v2*mh],[u*mw,v2*mh])}
 HB.forEach(function(x,k){x.style.left=Q[k][0]/cv.width*100+'%';x.style.top=Q[k][1]/cv.height*100+'%'})}
function encajar(){var r=(mural.naturalWidth||mural.width)/(mural.naturalHeight||mural.height),k=r/asp,w=k>1?.94:.94*k,a=k>1?.94/k:.94,h=hom(base),u=(1-w)/2,v=(1-a)*.5;Q=[h(u,v),h(u+w,v),h(u+w,v+a),h(u,v+a)];dib()}
function carga(src,f){var i=new Image();i.onload=function(){f(i)};i.onerror=function(){est.textContent='No pude abrir esa imagen. Probá con una foto JPG o PNG.'};i.src=src}
function archivo(inp,f){inp.addEventListener('change',function(){var a=inp.files[0];if(!a)return;var u=URL.createObjectURL(a);carga(u,function(i){var m=Math.min(1,1600/Math.max(i.naturalWidth,i.naturalHeight)),k=document.createElement('canvas');k.width=Math.round(i.naturalWidth*m);k.height=Math.round(i.naturalHeight*m);k.getContext('2d').drawImage(i,0,0,k.width,k.height);URL.revokeObjectURL(u);f(k)});inp.value=''})}
var bots=M.map(function(m,i){var b=document.createElement('button');b.type='button';b.style.backgroundImage='url(img/'+m[0]+'.webp)';b.setAttribute('aria-label',m[1]);b.setAttribute('aria-pressed',i==1);b.onclick=function(){marcar(i);carga('img/'+m[0]+'.webp',function(x){mural=x;encajar()})};$('#ops').appendChild(b);return b});
function marcar(i){bots.forEach(function(b,k){b.setAttribute('aria-pressed',k==i)})}
archivo($('#fp'),function(k){pared=k;propia=true;cv.width=k.width;cv.height=k.height;var w=k.width,h=k.height;base=[[w*.18,h*.16],[w*.82,h*.16],[w*.82,h*.84],[w*.18,h*.84]];asp=w*.64/(h*.68);encajar();est.textContent='Listo. Ahora llevá cada esquina amarilla a una esquina de tu pared.'});
archivo($('#fm'),function(k){mural=k;marcar(-1);encajar();est.textContent='Esa es tu idea puesta en la pared. Acomodala con las esquinas.'});
carga('img/pared.webp',function(p){pared=p;base=[[232,176],[958,54],[1046,835],[186,842]];carga('img/m-diego.webp',function(m){mural=m;encajar()})});
$('#gu').onclick=function(){cv.toBlob(function(b){var a=document.createElement('a');a.href=URL.createObjectURL(b);a.download='mi-pared-con-mural.jpg';document.body.appendChild(a);a.click();a.remove();setTimeout(function(){URL.revokeObjectURL(a.href)},4000);est.textContent='Imagen guardada. Adjuntala cuando le escribas.'},'image/jpeg',.9)};
function txt(){var v=function(i){return $(i).value.trim()},al=v('#al'),an=v('#an'),ci=v('#ci');return'Hola Maxi, cómo va? Tengo una pared'+(al&&an?' de '+al+' m de alto por '+an+' m de ancho':al?' de '+al+' m de alto':an?' de '+an+' m de ancho':'')+(ci?' en '+ci:'')+' y me gustaría un mural tuyo. Te mando una imagen de cómo la imagino. Me pasás un presupuesto?'}
$('#co').onclick=function(){var t=txt();function ok(){est.textContent='Copiado: “'+t+'”'}
 function plan(){var a=document.createElement('textarea');a.value=t;a.style.cssText='position:fixed;opacity:0';document.body.appendChild(a);a.select();var r=false;try{r=document.execCommand('copy')}catch(e){}a.remove();r?ok():est.textContent=t}
 navigator.clipboard?navigator.clipboard.writeText(t).then(ok,plan):plan()};
})();
