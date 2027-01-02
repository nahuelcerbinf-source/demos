// [clave, nombre, grupo, largo, fondo, medida en texto, efectivo, lista, qué tiene, modelo 3D]
const SIL=[
['mini','Mini Julia','dos',1.4,.85,'1,40 × 0,85 m',299990,389987,'Para un living chico. Placas Soft 24 y almohadones de mezcla.','mini'],
['york','New York','dos',1.6,.9,'1,60 × 0,90 m',399990,519987,'Respaldo con botones. Asiento de placa Soft 24.','york'],
['julia','Julia','dos',1.8,.9,'1,80 × 0,90 m',469990,610987,'Placa Soft 28 de 14 cm. Respaldo de copo triturado y vellón.','julia'],
['noruega','Noruega','dos',1.8,.9,'1,80 × 0,90 m',499990,649987,'Asiento con botones y dos rollos. Placa Soft 28 de 14 cm.','noru'],
['pestanas','GH Pestañas','dos',2,.9,'2,00 × 0,90 m, con apoyapiés de 0,70 × 0,70',549990,714987,'Costuras con pestaña y apoyapiés suelto. Placa Soft 24.','gh'],
['deep','Deep','dos',2.2,1.1,'2,20 × 1,10 m',899990,1259986,'Bien profundo. Placa Soft 28 y respaldo de vellón siliconado.','deep'],
['guadalupe','Guadalupe','dos',1.8,.9,'1,80 × 0,90 m',499990,649987,'Placa Soft 28 de 14 cm. Almohadones mitad copo, mitad vellón.'],
['italiano','Italiano','dos',1.6,.9,'1,60 × 0,90 m',399990,519987,'Apoyabrazos acolchados, para dos.'],
['gh','GH con camastro','dos',2,.9,'2,00 × 0,90 m, con camastro de 0,70 × 0,70',449990,584987,'El camastro va del lado que quieras.'],
['gala','Gala','dos',1.3,.85,'1,30 × 0,85 m',329990,428987,'Asiento entero y tres almohadones de respaldo.'],
['enfundado','Enfundado','dos',1.8,.9,'1,80 × 0,90 m',699990,909987,'Con funda de tussor, crudo u off white. Placa Soft 24.'],
['chester','Chesterfield','dos',2,1,'2,00 × 1,00 m',699990,909987,'Capitoné completo. Placa Soft 24.'],
['cubo','Cubo Modular','dos',2,1,'2,00 × 1,00 m',699990,909987,'Dos módulos. Placa Soft 24.'],
['nube','GH Nube','dos',2,1,'2,00 × 1,00 m',649990,909986,'Muy mullido, con seis almohadones.'],
['curvo','Sillón Curvo','dos',1.5,.8,'1,50 × 0,80 m',499990,699986,'Respaldo que abraza. Placa Soft 24.'],
['teddy','Teddy','dos',2,1,'2,00 × 1,00 m',799990,1039987,'Asiento y respaldo de placa Soft 32, con caños negros o grises.'],
['113simple','Esquinero 113 Simple','esq',0,0,'2,40 × 0,90 × 1,80 m',699990,909987,'Asiento con botones. Placa Soft 26.'],
['113','Esquinero 113','esq',0,0,'2,40 × 0,90 × 1,80 m',899990,1169987,'Placa Soft 28 de 14 cm.'],
['113plus','Rinconero 113 Plus','esq',0,0,'2,80 × 0,90 × 2,10 m',999990,1299987,'Placa Soft 28 de 14 cm.'],
['reversible','Reversible','esq',0,0,'2,00 × 0,90 × 1,60 m',549990,714987,'Placa Soft 24.'],
['angelo','Angelo','esq',0,0,'2,50 × 0,95 × 1,30 m',799990,1039987,'Líneas rectas. Placa Soft 24.'],
['lupe','Esquinero Lupe','esq',0,0,'2,60 × 0,95 × 1,80 m',1199990,1559987,'Placa Soft 28 y respaldo de vellón siliconado.'],
['lupemod','Lupe Modular','esq',0,0,'3,30 × 1,20 m',1399000,1819987,'Placa Soft 28 de 14 cm y respaldo de vellón.'],
['tresmod','Rinconero de 3 módulos','esq',0,0,'3,30 × 1,60 × 2,00 m',1290000,1806000,'Placa Soft 28 de 14 cm.'],
['roma','Roma Cama','cama',1.8,.9,'1,80 × 0,90 m',399990,519987,'Diván que se hace cama.'],
['romasis','Roma con sistema','cama',1.9,.9,'1,90 × 0,90 m. Cama de 1,90 × 1,20',399990,539986,'Se abre en un movimiento. Placa Soft 24.'],
['carga','Cama Carga','cama',1.6,.85,'1,60 × 0,85 m. Cama de 1,30 × 1,90',499990,649987,'La cama sale de abajo.'],
['cargachico','Cama Carga individual','cama',1.15,.85,'1,15 × 0,85 m. Cama de 0,85 × 1,90',399990,519987,'De un cuerpo, con cama adentro.'],
['extensible','Cama Extensible','cama',1.7,1,'1,70 × 1,00 m. Cama de 1,40 × 1,80',549990,714987,'Placa Soft 26.'],
['plegable','Cama Plegable Soft','cama',2,1.1,'2,00 × 1,10 m. Cama de 2,00 × 1,40',649990,844987,'Placa Soft 28.'],
['sinsistema','Cama sin sistema','cama',1,.9,'1,00 × 0,90 m',499990,649987,'Placa Soft 28 y vellón, fundas con cierre para lavar.'],
['individual','Individual Gala','uno',.85,.85,'0,85 × 0,85 m',299990,389987,'Placa Soft 28 de 14 cm.'],
['curvochico','Curvo','uno',.6,.6,'0,60 m de diámetro',399990,519987,'Carga en espuma Soft 26.']];
const DECO=[['almohadon','Almohadón','Por unidad',15000,19500],['alfombra','Alfombra color natural','2,00 × 1,40 m',49990,64987],['rack','Rack Domo','136 × 36 × 65 cm',129990,168990],['espejo','Espejo cápsula','120 cm, marco negro. No se envía al interior',39990,51987]];
// colores tomados de sus dos cartas: [nombre, tono, brillo del pelo]
const PANA=[['Oro','#dca016'],['Rosa','#d49292'],['Chicle','#c90f63'],['Rojo','#b50c26'],['Bordó','#661322'],['Obispo','#744258'],['Gamuza','#b87530'],['Suela','#5e2b1b'],['Océano','#3f86a5'],['Azul','#06264f'],['Verde Inglés','#184c39'],['Tiza','#e0dbd1'],['Vainilla','#dccdaf'],['Latte','#ab947c'],['Stone','#887a6c'],['Visón','#877a69'],['Plata','#9b9b9b'],['Onyx','#5f6265'],['Grafito','#444548'],['Black','#1b1b1b']];
const BOSS=[['Natural','#c0bdb0'],['Beige','#a9a699'],['Arena','#978a7a'],['Antique','#7a6c5c'],['Cielo','#8995a6'],['Turquesa','#3e7f94'],['Blue','#374e6b'],['Lila','#af85a2'],['Uva','#715161'],['Brinck','#9c372f'],['Rojo','#941a2d'],['Bordó','#6a2527'],['Mango','#b6944d'],['Verde Inglés','#5f664f'],['Chocolate','#67584e'],['Piedra','#878787'],['Almendra','#7d7e79'],['Plata','#686868'],['Gris','#5c5c5c'],['Plomo','#4f504c'],['Black','#333333']];
