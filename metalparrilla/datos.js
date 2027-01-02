const MODELOS={
 mecano:{n:'Mecano',alt:'Variable, con manivela',piso:'Libre: se amura o va con patas',plazo:'25 a 30 días',inst:'Incluida en CABA y GBA',t:'Sube y baja con la manivela y deja el piso libre para mover las brasas.',f:'m09'},
 pro:{n:'Mecano Pro',alt:'Variable, con manivela',piso:'Libre',plazo:'30 a 35 días',inst:'Incluida en CABA y GBA',t:'Más hierro, para uso profesional intensivo.',f:'p02'},
 clasica:{n:'Clásica',alt:'Fija, 15 cm a definir',piso:'Apoya con patas',plazo:'20 a 25 días',inst:'Se coordina al cotizar',t:'Se apoya y listo. Con o sin brasero integrado.',f:'c02'},
 flotante:{n:'Flotante',alt:'Fija, 15 cm a definir',piso:'Libre: no tiene patas',plazo:'20 a 25 días',inst:'Se coordina al cotizar',t:'Sin patas: el piso queda completo para las brasas.',f:'f01'},
 muro:{n:'Muro',alt:'Fija',piso:'Va en la pared o con ruedas',plazo:'20 a 25 días',inst:'Incluida en CABA y GBA',t:'Para terrazas y patios, sin necesidad de un parrillero.',f:'u03'}};
const MATS={hierro:'Hierro',mix:'Mix',inox:'Inoxidable'},TIPO={r:'barra redonda',a:'ángulo',p:'plancha'};
const MURO={base:{70:{hierro:548000,inox:632000},90:{hierro:592000,inox:685000},100:{hierro:612000,inox:705000},120:{hierro:663000,inox:767000}},
 op:[['plancha','Plancha con mango inox',54000],['tapa','Tapa común',65000],['tapa2','Tapa 2 fuegos',88000],['tabla','Tabla de eucalipto 30 x 50 cm',76000],['patas','Patas con ruedas',82000],['estaca','Estaca asador inox 30 x 50 cm',94000]]};
const OBRAS={mecano:Array.from({length:31},(_,i)=>'m'+String(i+1).padStart(2,'0')).filter(x=>!['m04'].includes(x)),pro:['p01','p02','p03','p04','p05','p06'],clasica:Array.from({length:13},(_,i)=>'c'+String(i+1).padStart(2,'0')),flotante:Array.from({length:9},(_,i)=>'f0'+(i+1)),muro:['u01','u02','u03','u04','u05','u06'],fogonero:['g04','g01','g02','g03']};
