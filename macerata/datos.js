const COL=[['fucsia','Fucsia','#c4127a','#eda6c8'],['rojo','Rojo','#b70d16','#e48b7f'],['nacarado','Blanco nacarado','#efe6dd','#93b0b5'],['mate','Blanco mate','#f8f8f6','#87a396'],['arena','Arena','#c9a577','#e6c698'],['vison','Visón','#8f7d6d','#cdb9a6'],['marron','Marrón','#43271b','#bb9678'],['negro','Negro','#19181a','#bab6b2']];
const TA=[[34,'22'],[35,'22,5'],[36,'23'],[37,'24'],[38,'24,5'],[39,'25'],[40,'25,5'],[41,'27'],[42,'27,5'],[43,'28']];
/* k, nombre, taco, plataforma, inclinacion, material, talles, tipos, fotos (la primera es la de la caja), plazo, nota */
const P=[
['tian','Tian',8,0,0,'Forro de cabra y suela de cuero. Hebilla oro o níquel.',[34,43],'c','t-fucsia t-rojo t-nacarado t-mate t-arena t-vison t-marron t-negro','p',''],
['aleph','Aleph',4.5,0,0,'Forro de cabra y suela de cuero. Hebilla oro o níquel.',[36,42],'cb','aleph-7 aleph-3 aleph-0 aleph-1 aleph-2 aleph-9 aleph-6 aleph-8','p',''],
['tina','Tina',7.5,0,0,'Cabritilla blanca nacarada, hebilla plata.',[35,41],'c','tina-0 tina-1','t','Podés sumarle hebilla de strass o accesorios.'],
['titaflor','Tita Flor',9,0,9,'Gamuza roja con una flor del mismo material.',[35,41],'s','titaflor-0 titaflor-1 titaflor-2','m',''],
['nati','Nati',7.5,0,7.5,'Cabritilla del color que elijas.',[35,40],'c','nati-5 nati-3 nati-4 nati-1 nati-0','m',''],
['abril','Abril',11,3.5,7.5,'Cabritilla blanca nacarada, con perlas y canutillos bordados.',[35,40],'sp','abril-1 abril-0 abril-2 abril-3','m','La tira del empeine da más agarre. El bordado se elige según las piedras que haya.'],
['tita','Tita con plataforma',11,3.5,7.5,'Cabritilla blanca.',[35,40],'sp','tita-0 tita-1 tita-2','m',''],
['titafina','Tita',7.5,0,7.5,'Cuero grabado nude.',[33,43],'s','tita-4 tita-3','m',''],
['matti','Matti',8,1.5,6.5,'Gamuza nude, con hebilla de strass y piedras.',[35,42],'sp','matti-0','m',''],
['pearls','Pearls',8.5,0,0,'Gamuza bordó, moño con perla.',[35,40],'c','pearls-0 pearls-1 pearls-2 pearls-3','l',''],
['josefina','Josefina',8.5,1.5,7,'Gamuza violeta y rosa, o cabritilla blanca nacarada.',[34,41],'sp','josefina-4 josefina-5 josefina-1 josefina-0','m',''],
['magdalena','Magdalena',7.5,0,0,'Gamuza verde seco y taco platino, hebilla oro.',[34,43],'s','magdalena-0 magdalena-1 magdalena-2','m','En las fotos, con la cartera al tono.'],
['tianst','Tian con strass',8.5,0,0,'Gamuza azul Francia, hebilla de strass.',[35,41],'c','tianw-0 tianw-1 tianw-2','m',''],
['olivia','Olivia',8.5,1,0,'Pana bordó, hebilla plata. También en cabritilla visón.',[34,42],'sp','olivia-2 olivia-0 olivia-1','m',''],
['lody','Lody',7.5,0,0,'Cabritilla blanca nacarada, tira bordada con cristales.',[35,41],'c','lody-3 lody-0 lody-2 lody-1','m',''],
['mackay','Mackay',8,4,4,'Gamuza y cabritilla nacarada beige.',[35,40],'sp','mackay-1 mackay-0 mackay-2','m',''],
['sofia','Sofía plateada',10,5,5,'Cuero grabado reptil plata.',[35,40],'sp','sofia-1 sofia-0 sofia-2','m',''],
['isabel','Isabel',10,5,5,'Gamuza nude.',[35,40],'sp','isabel-2 isabel-1 isabel-0','m',''],
['anne','Anne',8,4,4,'Cabritilla blanca o plata.',[35,40],'sp','anne-1 anne-2 anne-3 anne-0','m',''],
['sinna','Sinna',8,4,4,'Cuero nude.',[35,40],'sp','sinna-0 sinna-1 sinna-2','m',''],
['giulia','Giulia',8,1.5,6.5,'Cuero blanco.',[35,40],'sp','giulia-0 giulia-1 giulia-2','m',''],
['emilia','Emilia',8,1.5,6.5,'Cabra beige, moño y taco en charol nacarado.',[35,40],'cp','emilia-1 emilia-0 emilia-2 emilia-3','m',''],
['jane','Jane',8,1.5,6.5,'Cuero blanco.',[35,40],'sp','jane-4 jane-2 jane-5 jane-3 jane-0 jane-1','m',''],
['mary','Mary',9,1.5,7.5,'Cuero blanco.',[35,40],'sp','mary-3 mary-0 mary-1 mary-2','m',''],
['morangie','Morangie',7.5,0,0,'Cuero blanco.',[35,41],'c','morangie-1 morangie-0 morangie-2 morangie-3','m',''],
['caol','Caol',5.5,0,0,'Cuero blanco natural.',[35,42],'sb','caol-1 caol-0 caol-2 caol-3','m',''],
['sofiag','Sofía',8,1.5,6.5,'Gamuza beige.',[35,42],'sp','sofia1-1 sofia1-0','m',''],
['clash','Clash',9,2.5,0,'Pana visón y taco platino, hebilla oro.',[34,41],'sp','clash-0 clash-1','m',''],
['indra','Indra',8.5,1.5,0,'Cuero grabado platino, tres hebillas de strass por pie.',[35,41],'sp','indra-0 indra-2 indra-1 indra-4','m',''],
['ingrid','Ingrid',8.5,0,0,'Pana gris perla, tres hebillas de strass por pie.',[34,43],'s','ingrid-0 ingrid-4 ingrid-3','m',''],
['tinab','Tina taco bajo',3.5,0,0,'Cabritilla blanca.',[37,42],'cb','tinab-1 tinab-0','m','Si cambiás la altura, cambia también la forma del taco.'],
['jeff','Jeff',6.5,0,0,'Botita en tela glitter: plata, platino, rose gold, azul noche o negro.',[35,40],'c','jeff-0','m',''],
['maca','Maca Piedras',0,0,0,'Cabritilla blanca, pulsera con piedras bordadas a mano.',[35,43],'sb','macap-1 macap-0','m','Sin taco: apoya sobre dos tapas de suela.']
].map(a=>({k:a[0],n:a[1],t:a[2],p:a[3],i:a[4],m:a[5],ta:a[6],tp:a[7],f:a[8].split(' '),pz:a[9],no:a[10],$:a[0]=='tian'||a[0]=='aleph'?485000:a[0]=='tina'?580000:0}));
const CF={tian:Object.fromEntries(COL.map(c=>[c[0],'t-'+c[0]])),aleph:{fucsia:'aleph-7',rojo:'aleph-3',nacarado:'aleph-0',mate:'aleph-1',arena:'aleph-2',vison:'aleph-9',marron:'aleph-6',negro:'aleph-8'}};
const PZ={p:'10 días hábiles desde el pago, y viaja por Correo Argentino.',m:'De 15 a 20 días hábiles en Buenos Aires, con una prueba en el medio si hace falta. Al resto del país, a coordinar.',t:'30 días en CABA, con una prueba en el medio si hace falta. Al resto del país, a coordinar.',l:'De 20 a 30 días hábiles en Buenos Aires. Al resto del país, a coordinar.'};
const ALT=['mackay','sofia','giulia','mary','titaflor'];
const NOV=[['tina-0','tina','Tina'],['jane-3','jane','Jane'],['indra-4','indra','Indra'],['josefina-0','josefina','Josefina'],['abril-2','abril','Abril'],['tita-2','tita','Tita con plataforma'],['lody-1','lody','Lody'],['ingrid-2','ingrid','Ingrid']];
