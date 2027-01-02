// Vestidos: fotos y colecciones de mariamagnin.com.ar. Los nombres describen lo que se ve en la foto.
// r: rasgos. c: recorte de tela para la funda [foto,x%,y%,ancho%]
const RA={con:'Con mangas',sin:'Sin mangas',ve:'Escote en V',al:'Cuello alto o cruzado',en:'Encajes y bordados',li:'Telas lisas',br:'Brillos y perlas',es:'Espalda a la vista',ca:'Capa o bata',ci:'Detalle en la cintura',vu:'Falda con vuelo'};
const CO={Amelie:['Siluetas livianas, texturas delicadas y detalles con alma.'],Elise:['Una oda a la sutileza y la fluidez del ballet: tul, encaje y perlas.'],Colette:['Encajes delicados, tules suaves y flores en relieve.'],Amour:['Las texturas de los géneros se mezclan con el metal de los accesorios.'],Madeleine:['Diseños frescos: géneros lisos, texturas y transparencias.']};
const VE=[
['halter','Halter de encaje','Amelie',[0,3,1],'sin al en es vu',"Cuello alto bordado, transparencia al frente y botones forrados en la espalda.",[3,30,54,26]],
['gasa','Mangas de gasa','Amelie',[4,5],'con al li',"Blusa transparente con puño y espalda abierta, sobre una falda lisa y recta.",[4,30,62,24]],
['strapless','Strapless liso','Amelie',[9,7,10],'sin li vu es',"Escote recto, corte en la cintura y una falda amplia que se mueve sola.",[7,30,52,26]],
['perlas','Capa de perlas','Elise',[15],'con al br ca',"Vestido liso de cuello alto con una capa transparente cubierta de brillos.",[15,40,44,20]],
['red','Espalda de flores','Elise',[16],'sin al en es',"Tejido calado, apliques de flores y tiras cruzadas en la espalda.",[16,27,72,22]],
['saten','Satén y organza','Elise',[18,17,19],'con li es ci',"Mangas dobles de organza, satén al cuerpo y un lazo largo en la espalda.",[17,58,64,26]],
['jardin','Corset y tul','Elise',[20],'sin en vu',"Corset transparente con flores bordadas y una falda de tul en capas.",[20,34,70,34]],
['guantes','Corset con guantes','Elise',[21],'sin al en br',"Corset bordado con perlas, cuello transparente y guantes de tul.",[21,46,58,18]],
['drapeado','Drapeado con velo','Elise',[22,23],'sin ve li ca vu',"Escote cruzado con encaje, falda de tul y un velo salpicado de perlas.",[22,26,66,26]],
['cinto','Encaje y cinto dorado','Colette',[28],'con ve en ci ca',"Escote cruzado, falda de encaje en relieve y cinto con hebilla dorada.",[28,46,68,34]],
['cola','Capa de tul','Colette',[31,30,29],'con ve es ca ci',"Una capa de tul que nace en los hombros y termina en cola.",[30,30,66,32]],
['plumeti','Plumetí y hojas doradas','Colette',[32],'con ve en ci',"Mangas de plumetí, puntillas y una flor dorada en la cintura.",[32,34,74,24]],
['mariposa','Espalda en V','Colette',[33,34],'con ve en es vu',"Mangas cortas de encaje y una espalda profunda en V.",[33,32,72,26]],
['lazo','Espalda drapeada','Colette',[35,36],'sin ve en es',"Encaje entero y una tela suave que cae de hombro a hombro.",[35,30,72,30]],
['hojas','Mangas de hojas','Colette',[41],'con ve en vu',"Hojas bordadas sobre tul, con mangas amplias en el puño.",[41,30,62,28]],
['lluvia','Halter de brillos','Colette',[43,42],'sin al br es',"Cuello alto liso y todo el vestido cubierto de brillos.",[42,40,62,18]],
['guipur','Chaleco de guipur','Amour',[45,46],'sin ve en ca ci',"Vestido liso con una bata de encaje grueso, flecos y broche dorado.",[46,48,76,20]],
['margaritas','Flores tejidas','Amour',[51,50],'sin al en',"Cuello alto y flores tejidas, de la espalda hasta el ruedo.",[51,46,62,18]],
['monos','Mangas con moños','Amour',[52,53],'con es li vu',"Plumetí transparente en la espalda, mangas con moños y falda lisa.",[53,46,84,18]],
['tajo','Calado con cinto','Amour',[55,54],'sin ve li ci',"Liso al frente con tajo, calado a los costados y cinto de cuero.",[54,40,54,16]],
['hebilla','Cruzado con hebilla','Amour',[56],'sin ve li ci',"Escote cruzado, gasa drapeada y una hebilla dorada.",[56,48,62,14]],
['bata','Bata bordada','Madeleine',[69,66],'con ve en ca es',"Vestido liso de breteles con una bata de bordados para la ceremonia.",[66,46,66,20]],
['top','Top y falda','Madeleine',[70,71],'con li ci vu',"Dos piezas: top con mangas y falda con bolsillos y cola.",[71,38,46,22]],
['organza','Mangas de organza','Madeleine',[76],'con ve li es',"Mangas transparentes con puño, cintura calada y falda recta con cola.",[76,58,64,9]],
['viento','Bordado con capa','Madeleine',[79,78,25],'con ve en ca br',"Bordados en V sobre tul y una capa liviana desde los hombros.",[78,54,84,20]],
['cruzado','Halter cruzado','Madeleine',[81],'sin al li',"Breteles cruzados al cuello, línea limpia y falda recta.",[81,36,56,10]],
['puntilla','Espalda de puntilla','Madeleine',[83],'sin al en es',"Liso al frente y una cascada de puntilla en la espalda.",[83,36,76,20]],
['breteles','Espalda descubierta','Madeleine',[84],'sin li es vu',"Breteles finos, espalda al aire con un detalle dorado y mucha cola.",[84,34,62,13]],
['petalos','Hojas en relieve','Madeleine',[85,87,86],'sin ve en vu',"Hojas en relieve que bajan del escote a una falda de tul.",[85,52,72,24]],
['floral','Encaje de flores','Madeleine',[91],'con en es',"Mangas cortas y flores en relieve que enmarcan una espalda en V.",[91,60,90,14]],
['aplique','Apliques en la cintura','Madeleine',[89],'sin li es ci',"Liso, espalda baja y flores de metal bordadas en la cintura.",[89,64,70,12]]
].map(([id,n,co,f,r,t,c])=>({id,n,co,f,r:r.split(' '),t,c}));
// los ocho de la portada, con su segunda foto
const OC=[['viento',79,78],['monos',52,53],['petalos',85,87],['top',70,71],['halter',0,3],['lluvia',43,42],['tajo',55,54],['bata',69,66]];
const RE=[['Agustina Vacca','Llegué a María sin tener idea de lo que quería, ahí mismo las chicas se pusieron en campaña para encontrar el vestido. Sin duda lo encontraron, el primero que me probé fue el indicado.'],['Juana Matheu','Me gusta que hay opciones de vestidos ya hechos o que se puede hacer el vestido a medida.'],['Majo Veraldez','Me acompañaron durante todo el proceso con muchísima paciencia. Un vestido que era totalmente yo.'],['Catalina Morelli','Viviendo fuera del país el proceso podría haber sido engorroso, pero fue totalmente lo opuesto.'],['Mercedes Guerrico','Estuve tranquila durante todo el proceso y confiando en que iba a quedar un vestido cómodo y lindo.'],['Valentina Horan','Un proceso soñado, único, con mil vueltas que les di, y me acompañaron en todo el camino con una sonrisa.']];
