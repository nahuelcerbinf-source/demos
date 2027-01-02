'use strict';
// forma, adornos y colores de la torta que se diseña
const FO={corazon:['Corazón','18 cm',{forma:'corazon',chica:0}],r16:['Redonda','16 cm',{forma:'redonda',chica:1}],r18:['Redonda','18 cm',{forma:'redonda',chica:0}],pisos:['Dos pisos','a medida',{forma:'pisos',chica:0}]};
const CO={rosa:['Rosa','#f4afba','#fbe3e4'],marfil:['Marfil','#f6ead3','#f3e6dc'],lila:['Lila','#c6aee6','#ece2f6'],celeste:['Celeste','#a4cfea','#dcebf5'],rojo:['Rojo','#c20d1b','#f9d9d6'],bordo:['Bordó','#6d0d1b','#efd5d3'],negro:['Negro','#232024','#e5dfe0'],plata:['Plateado','#a9adb5','#e2e5ea']};
const LE={bordo:['Bordó','#98101f'],blanco:['Blanco','#fff7ee'],negro:['Negro','#1d1a1c'],dorado:['Dorado','#c08a35'],rosa:['Rosa','#ee8fa8']};
const AD={monios:'Moños',cerezas:'Cerezas',perlas:'Perlas',flores:'Flores'};
// i, nombre, detalle, grupo, tamaños, diseño parecido para la portada
const P16=['16 cm','18 cm'],V18=['18 cm'];
const TO=[
['rositas','Corazón con rositas','Manga, rositas y cintas en marfil','v',V18,['corazon','marfil','rosa','',['monios','flores']]],
['cerezas','Roja con cerezas','Manga roja, cerezas con brillo y moños negros','v',V18,['corazon','rojo','negro','',['monios','cerezas']]],
['cumple','Happy birthday','Rosa, frase con manga y moños bordó','v',V18,['corazon','rosa','bordo','Happy birthday',['monios']]],
['dancing','Dancing Queen','Plateada, con bolas de espejos','v',V18,['corazon','plata','negro','Dancing Queen',['perlas']]],
['bordo','Con tu frase','Bordó, con la frase que quieras','v',V18,['corazon','bordo','blanco','Too old for this',['monios']]],
['negra','Star Girl','Negra con brillo y corazones chiquitos','v',V18,['corazon','negro','blanco','Star Girl',['perlas']]],
['corona','Con corona','Manga salmón, cintas y corona','v',P16,['r16','rosa','rosa','',['monios']]],
['doradas','Cinta dorada','Marfil, con corazoncitos dorados','v',P16,['r16','marfil','dorado','',['monios','perlas']]],
['flores','Flores y perlas','Guirnaldas de manga y flores','f',P16,['r18','marfil','rosa','',['flores','perlas']]],
['citricos','Cítricos y flores','Crema lisa, pomelo seco y flores','f',P16,0],
['amarillas','Flores amarillas','Flores y pétalos sobre crema','f',P16,0],
['desnuda','Desnuda con macarons','Alta, con flores y macarons en la base','f',P16,0],
['cinta','Frutillas y cinta rizada','Una cinta de crema que baja por el costado','f',P16,0],
['frutillas','Frutillas y manga','Crema, frutillas y toques de manga','f',P16,0],
['espatula','Flores a espátula','Flores de colores en relieve','r',P16,0],
['abejas','Abejitas','Flores y abejas en relieve','r',P16,0],
['tulipanes','Jardín','Tulipanes y lavandas hechos con manga','r',P16,0],
['rosas','Rosas rojas','Rosas en relieve y tu frase','r',P16,0],
['libros','Lectora','Lomos de libros, espátula y flores','r',P16,0],
['perlas','Dos pisos blanca','Relieve de flores, perlas y dorado','r',['A medida'],['pisos','marfil','dorado','',['perlas']]],
['tfrutilla','Tarta de frutillas','Crema y frutillas frescas','c',['18 cm','24 cm'],0],
['tmacaron','Tarta de crema y macarons','Crema en ondas y macarons','c',['18 cm','24 cm'],0],
['oreo','Oreo y dulce de leche','Alta, con galletitas en todo el borde','c',['22 cm'],0],
['marmolada','Dulce de leche y chocolate','Con copetes y galletitas de chocolate','c',['22 cm'],0],
['trufa','Chocolate y macarons','Cubierta de chocolate','c',['22 cm'],0],
['choco','Chocolate y frutillas','Manga de chocolate y frutillas enteras','c',['22 cm'],0],
['merengue','Merengue y frutos rojos','Merengue, dulce de leche y frutos rojos','c',['22 cm'],0],
['pistacho','Crema rayada y frutos secos','Frutos secos y frambuesas arriba','c',['22 cm'],0]];
const GT={v:'Vintage',f:'Con flores y fruta',r:'En relieve',c:'Clásicas y tartas'};
const ME=[['petits','Petits fours','La caja surtida, para la mesa dulce'],['cajapetits','Caja de petits fours','Una caja para llevar o regalar'],['macarons','Macarons','En caja'],['cajacookies','Cookies estilo New York','Grandes, rellenas y surtidas'],['box','Box dulce','Mini torta, cookies y petits fours']];
// recetarios: i, nombre, detalle, precio, antes
const RE=[['e1','Tortas en buttercream','Más de 50 páginas',14000,20000],['e2','Macarons y ganaches','Más de 40 páginas',10500,15000],['e3','Tortas americanas','Red velvet, cheesecake New York, Matilda y carrot cake',14000,20000],['e4','Petits fours','El recetario',10500,15000],['e5','Cookies estilo New York','14 recetas, de la clásica a la de pistachos',18000,26000],['e6','Recetas navideñas','34 páginas',12000,17000],['curso','Curso online de petits fours','14 videos, 10 sabores y el recetario incluido',25000,50000]];
const CB=['combo','Combo Pastelería para emprender','Cuatro recetarios y el curso de petits fours',49900];
