/* el cinturón se ata cuando llegás al contacto */
(()=>{const n=document.querySelector('.nudo');new IntersectionObserver((e,o)=>{if(e[0].isIntersecting){n.classList.add('on');o.disconnect()}},{threshold:.3}).observe(n)})()
