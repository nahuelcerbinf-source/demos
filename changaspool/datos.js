'use strict';
// i, nombre, frase, fotos, cómo es, está en 3D
const MO=[
['industrial','Industrial','Patas de hierro macizo y madera enchapada en petiribí.',['industrial','jardin','canto'],'Base de hierro estructural, enchapado en petiribí o paraíso laqueado y, si querés, devolución de bolas.',1],
['versalles','Versalles','Molduras y patas acanaladas, la más clásica.',['versalles','helsinki','tapa','estudiantes'],'Molduras, detalles torneados y patas trabajadas. En petiribí, paraíso o melamina impermeable.',1],
['enx','Industrial en X','Limpia y liviana a la vista, con patas en X.',['enx'],'Patas cruzadas, líneas rectas y devolución de bolas. La de la foto es blanca con paño negro.',1],
['titan','Titán','Hierro por dentro y petiribí por fuera.',['titan'],'Estructura de hierro con patas en U revestidas en petiribí. Pool, comedor y ping pong.',1],
['barcelona','Barcelona','Esquinas redondeadas, en paraíso.',['barcelona'],'Enchapada en paraíso, teñida, sellada y laqueada. Las esquinas redondeadas la hacen cómoda para el comedor.',1],
['nordico','Nórdico','Patas rectas y nada de más.',['nordico'],'Líneas simples y veta a la vista. La de la foto lleva paño verde oscuro.',1],
['versind','Versalles Industrial','Las molduras de la Versalles sobre patas de hierro.',['versind'],'La mezcla de las dos: cuerpo con molduras y base en X. Se hace a medida.',0],
['milano','Milano','Marco negro y borde de madera.',['milano'],'Un marco fino y oscuro que deja ver la madera del borde.',0],
['berlin','Berlín','Pensada para ambientes más chicos.',['taller','azul'],'Pool, comedor y ping pong en un tamaño que se adapta a espacios reducidos.',0]];
const MA={petiribi:['Petiribí',['#b5804e',1],'#a87443'],paraiso:['Paraíso',['#cf9a63',1],'#cd9a62'],negro:['Negra',['#1e1e20',0],'#1e1e20'],blanco:['Blanca',['#f0eeea',0],'#f5f3ee'],gris:['Gris clara',['#b9b4aa',1],'#bdb8ae']};
const PA={verde:['Verde','#1c5144'],negro:['Negro','#1b1c1f'],azul:['Azul','#1d3c98'],celeste:['Celeste','#2a74b5'],gris:['Gris','#5f6468'],rojo:['Rojo','#b3141c']};
const ME={chica:['190 x 110',1.9,1.1],grande:['240 x 140',2.4,1.4]};
