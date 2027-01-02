// Precios, notas y medidas: tienda.vibroacustica.com.ar, 2 de enero de 2027. Los videos son los de la tienda, en YouTube.
const V={o:'or3F6Ljjic8',t:'KZMjgPPtPwk',w:'UrGAj-E2LhE',c:'LQqlT1VC_Wk'};
const KO=[
{id:'ocean',n:'Ocean',s:'océano',f:'ocean',p:323999,l:359999,no:['C#4','D#4','F#4','B4','C#5','D#5','F#5','B5'],c:['#2b3a50','#1c2733','#0c1116'],v:V.o},
{id:'forest',n:'Forest',s:'bosque',f:'forest',p:359999,no:['C#4','F#4','G#4','A4','C#5','F#5','G#5','A5'],c:['#4b5a3f','#37422f','#161c12'],v:V.o},
{id:'mountain',n:'Mountain',s:'montaña',f:'mountain',p:359999,no:['E4','G#4','A4','B4','E5','G#5','A5','B5'],c:['#8a3a12','#62230a','#230c04'],v:V.o},
{id:'aria',n:'Aria',s:'aire',f:'elem',p:299999,no:['A3','C4','E4','A4','B4','C5','E5','B5'],c:['#6f93a6','#4a6b7d','#1d2f3a']},
{id:'aqua',n:'Aqua',s:'agua',f:'elem',p:299999,no:['A3','D4','F4','G4','A4','D5','F5','A5'],c:['#16626e','#0d4650','#041d23']},
{id:'terra',n:'Terra',s:'tierra',f:'elem',p:299999,no:['G3','C4','E4','F4','G4','C5','E5','G5'],c:['#6d5537','#4c3a25','#1c140b'],v:V.t},
{id:'ignis',n:'Ignis',s:'fuego',f:'elem',p:299999,no:['G3','B3','D4','G4','B4','D5','G5','A5'],c:['#8f2018','#66130f','#240504']}];
const NO={C:'Do',D:'Re',E:'Mi',F:'Fa',G:'Sol',A:'La',B:'Si'};
// Cuencos: numero = diametro maximo en cm
const CU={j:{n:'Jambati',t:'El tradicional. Paredes curvas, con las marcas del martillo a la vista.',m:[[12,276700],[15,437600,0,'M5CNKCMsaQw'],[17,506070,562300,'TAL4rXU_wQQ'],[18,601400],[19,630900,0,'fIObWdA9fZo'],[20,687100],[21,744900,0,'Nv5V8uYvjJU'],[22,843000,0,'lS5T5ARlnts'],[23,956900,0],[26,1125300]]},
t:{n:'Jambati Therapy',t:'Paredes más finas y forma más panzona: suena más profundo y se le notan más los armónicos.',m:[[20,716000],[21,789900],[22,922500],[23,991400],[24,1098100],[25,1164200]]}};
// Gongs: pulgadas, precio, precio anterior, stock
const GO={w:{n:'Wind Storm',t:'Sin borde. Responde enseguida, con un brillo que sube de golpe.',v:V.w,vd:38,m:[[18,1048200],[20,1231800],[22,991830,1416900,2],[24,1448160,2068800,1],[26,2745500],[28,3089400],[30,3795600],[32,4429400],[34,5328300],[36,6185200],[38,7328700],[40,8457400]]},
c:{n:'Cosmic Storm',t:'Con borde y más espeso. Grave, profundo y largo.',v:V.c,vd:28,m:[[20,1665700],[22,1938100],[24,2489400],[26,3451700],[28,2939930,4199900,1],[30,5104600],[32,5884800],[34,7072700],[36,8486100],[38,9658300],[40,10815600]]}};
const SA=[{id:'allegro',n:'Allegro Sami',p:241000,no:['G6','D6','B5','A5'],w:670,h:720,y:[32,41.5,51,60.5],g:0},{id:'etereo',n:'Etéreo Sami',p:241000,no:['F#6','E6','C#6','B5'],w:732,h:1000,y:[37.5,47,56.3,66.3],g:-7}];
const CA=[
{id:'set4',n:'Los cuatro elementos',t:'Aria, Aqua, Terra e Ignis. Combinan entre sí, así que se pueden tocar juntas.',p:959997,l:1199996,i:'set4',e:[['Escuchar la Terra',V.t]]},
{id:'set2',n:'Ocean y Mountain',t:'Dos campanas de la colección Earth Symphony, en sus cajas originales.',p:611998,l:719998,i:'set2',e:[['Escuchar las dos',V.o]]},
{id:'tierra',n:'Set Tierra',t:'Semillas somáticas, cuenco Jambati N°17, campana Terra y una baqueta.',p:972480,l:1215600,i:'tierra',e:[['La campana',V.t],['El cuenco','TAL4rXU_wQQ']]},
{id:'yogui',n:'Set Yogui',t:'Dos cuencos Jambati: el N°15 y el N°19.',p:854800,l:1068500,i:'yogui',e:[['El N°15','M5CNKCMsaQw'],['El N°19','fIObWdA9fZo']]},
{id:'semi',n:'Semillas somáticas',t:'Semillas de ojo de buey, livianas y suaves al tacto. Las telas cambian en cada importación.',p:282640,l:353300,i:'semillas',e:[]},
{id:'mani',n:'Cuenco con manija N°22',t:'La manija deja moverlo sobre el cuerpo sin apagar la vibración.',p:1101400,i:'manija',e:[['Ver cómo se usa','po9seWMq5aY']]}];
