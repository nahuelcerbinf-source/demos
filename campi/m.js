// En la portada, Campi presenta a sus personajes uno por uno y termina con su propio nombre.
(async()=>{
  if(!document.documentElement.classList.contains('mov'))return;
  const h=document.querySelector('.esc h1'),o=document.querySelector('.otro'),esc=document.querySelector('.esc');
  const L=[['El Turco','C','#ffce00'],['Pucheta','D','#ff4a3f'],['Jorge','E','#e6cf9f'],['NACHO','G','#ff8038'],['Doña Beba','H','#ffb9cd'],['El Negro Mario','I','#7cc4ff']];
  const w=ms=>new Promise(r=>setTimeout(r,ms));
  await Promise.all(L.map(x=>document.fonts.load('40px '+x[1],x[0])));
  const pinta=x=>{o.textContent='';const s=document.createElement('span');s.textContent=x[0];o.append(s);o.style.fontFamily=x[1];o.style.color=x[2];o.style.wordSpacing=x[1]=='C'?'-.45em':'';o.style.fontSize='100px';
    const a=esc.clientWidth,t=Math.min(a*.44/s.offsetWidth*100,a*.17);o.style.fontSize=t/a*100+'cqw'};
  const pasa=(el,c)=>{el.classList.remove('fue','vino');void el.offsetWidth;el.classList.add(c)};
  await w(1500);pasa(h,'fue');await w(260);
  for(const x of L){pinta(x);pasa(o,'vino');await w(1050);pasa(o,'fue');await w(220)}
  o.textContent='';pasa(h,'vino');
})();
