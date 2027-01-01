/* al tocarla, la vuelven a tirar para arriba */
(()=>{const i=document.querySelector('.aire img');if(!document.documentElement.classList.contains('mov'))return i.style.cursor='auto';
i.addEventListener('click',()=>{i.classList.remove('otra');i.offsetWidth;i.classList.add('otra')})})()
