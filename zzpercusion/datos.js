// t: b bombo, t tom, p pie, s tambor. c: contorno en la foto. e: parche (centro, radios, giro)
const KI=[
{id:'llamas',n:'Set 22 12 14 16 14',f:'Llamas azules',dx:-53,p:[
{t:'b',d:22,c:'580,480 590,410 620,345 690,282 770,252 850,250 910,268 990,312 1060,352 1130,405 1185,490 1208,570 1200,690 1150,780 1080,838 960,876 850,874 745,825 690,740 676,660 640,625 592,590',e:[940,615,258,254,0]},
{t:'t',d:12,c:'1030,98 1160,72 1318,60 1330,90 1330,300 1240,325 1120,330 1045,312 1030,290',e:[1180,92,138,17,-5]},
{t:'p',d:14,c:'322,200 360,165 460,142 560,146 618,172 625,230 604,340 590,482 530,510 430,510 360,487 325,390',e:[472,190,143,46,2]},
{t:'p',d:16,c:'150,145 200,110 310,97 420,106 455,128 452,142 360,163 322,195 325,390 342,425 220,417 180,385 155,300',e:[305,138,143,37,-2]},
{t:'s',d:14,c:'870,125 950,108 1030,103 1030,290 950,290 885,268 872,200',e:[955,126,76,15,-3]}]},
{id:'blanca',n:'Set 22 12 16 14',f:'Blanco nacarado',dx:4,p:[
{t:'b',d:22,c:'412,760 440,655 470,470 530,390 600,368 652,372 655,420 700,470 790,482 800,640 825,755 805,840 700,890 600,898 500,882 430,830',e:[618,768,196,118,0]},
{t:'s',d:14,c:'825,198 900,172 980,174 1045,215 1052,300 1020,362 920,382 917,250 860,206',e:[935,228,104,44,2]},
{t:'t',d:12,c:'642,250 680,215 770,194 860,205 918,250 915,330 882,460 790,483 700,468 655,412 648,300',e:[782,250,132,50,0]},
{t:'p',d:16,c:'213,245 260,185 340,152 430,150 497,188 502,380 470,425 465,502 370,517 290,502 252,400 225,300',e:[355,228,136,70,-6]}]},
{id:'sol',n:'Set 20 10 14 14',f:'Sunburst',dx:36,p:[
{t:'b',d:20,c:'383,700 396,620 430,540 495,472 600,446 705,470 757,540 787,640 784,765 722,870 590,910 468,877 393,790',e:[583,722,194,184,0]},
{t:'s',d:14,c:'735,418 803,410 805,325 880,317 975,348 982,440 930,472 800,470 738,450',e:[880,350,92,27,0]},
{t:'t',d:10,c:'603,275 630,235 700,227 802,237 806,402 720,416 625,407 603,310',e:[714,243,86,12,0]},
{t:'p',d:14,c:'203,330 250,303 330,297 420,306 449,345 446,590 400,604 250,604 210,590 201,480',e:[328,333,118,32,0]}]},
{id:'miel',n:'Set ZZ Bop 18 12 14',f:'Miel satinado',x:'El tambor es un CláZZico de la misma madera y va aparte.',dx:0,p:[
{t:'b',d:18,c:'178,560 228,470 310,412 440,318 530,304 620,330 705,405 742,490 735,570 690,640 625,740 592,830 500,874 380,862 255,790 192,680',e:[405,655,200,212,40]},
{t:'t',d:12,c:'622,85 700,66 880,64 970,90 966,300 880,332 770,343 640,317 622,200',e:[798,86,160,18,1]},
{t:'p',d:14,c:'152,108 210,65 330,41 440,56 490,95 495,302 440,312 330,402 290,436 215,422 192,330 160,270',e:[322,88,150,44,-3]},
{t:'s',d:14,c:'884,690 960,682 1050,682 1180,686 1262,706 1262,890 1220,925 1080,938 940,932 886,900',e:[1078,708,178,18,1]}]},
{id:'rosa',n:'Pocket 16 10 13 12',f:'Rosa brillante',dx:60,p:[
{t:'p',d:13,c:'208,402 320,392 437,404 444,436 372,520 346,600 335,642 208,642 198,540',e:[322,405,112,9,1]},
{t:'s',d:12,c:'766,374 830,368 905,388 917,460 890,502 790,510 712,496 680,455 765,428',e:[835,380,70,10,3]},
{t:'b',d:16,c:'732,616 717,541 674,477 610,434 535,419 460,434 396,477 353,541 338,616 353,691 396,755 460,798 535,813 610,798 674,755 717,691',e:[535,616,182,180,0]},
{t:'t',d:10,c:'577,242 640,220 752,232 767,300 767,402 700,442 640,444 582,417 578,372',e:[668,236,86,12,4]}]}];
const NT={b:'bombo',t:'tom',p:'pie',s:'tambor'},PR={b:['18','18','18','14','14']};
const ME={b:{16:14,18:14,20:18,22:18,24:18},t:{8:8,10:8,12:9,13:10},p:{13:13,14:14,16:16,18:16},s:{12:5,13:6,14:5}};
// b | toms | pies | tambor (0: va sin tambor)
const SE=['24|10,12,13|14,16|14','24|13|16,18|14','24|13|16|14','22|10,12|14,16|14','22|12|14,16|14','22|10,12|16|14','22|12|16|14','22|10|14|14','20|8,10,12|14,16|14','20|10,12|16|14','20|10,12|14|14','20|12|16|14','20|12|14|14','20|10|14|14','18|10,12|14|14','18|10,12|14|13','18|8,10|14|14','18|12|14|13','18|12|14|14','18|10|14|14','16|10|13|14','16|10|13|13','16|10|13|12','18|10|13|12','20|10|13|12','20|10|13|13','20|12|14|0','18|12|14|0'];
const SN={'20|10|13|13':'Set ZZ Hip Hop','20|12|14|0':'Set JaZZ','18|12|14|0':'Set ZZ Bop'};
const ES=[['Rock','22|12|16|14'],['Rock pesado','24|13|16,18|14'],['Funk y pop','22|10,12|16|14'],['Jazz','18|12|14|0'],['Hip hop','20|10|13|13'],['Para viajar','16|10|13|12']];
const TE={miel:'Miel',caoba:'Caoba',claro:'Natural',gris:'Gris veteado',sol:'Sunburst',rojo:'Rojo',rosa:'Rosa',agua:'Verde agua',blanco:'Blanco nacarado',naranja:'Naranja glitter',llamas:'Llamas azules'};
const TA=[
{id:'az',n:'AZZero',t:'Casco de acero, 10 torres, bordona de 40 hilos y tirabordona magnético.',m:['14×6,5','14×5'],v:[['acero','Acero']],u:['s',14,1]},
{id:'cl',n:'CláZZico',t:'Casco de araucaria a contraveta, torres tubulares y tirabordona magnético.',m:['14×6,5','14×5'],v:[['gris','Gris veteado','gris'],['caoba','Caoba','caoba'],['miel14','Miel','miel'],['claro','Natural','claro']],u:['s',14,0]},
{id:'tr',n:'Tradicional',t:'Casco de araucaria, torres de aluminio fundido con bujes de bronce y aros de 1,6 mm.',m:['12×5','12×6,5','13×6','14×5','14×6,5'],v:[['cerezo','Caoba brillante','caoba'],['oro','Miel','miel'],['naranja12','Naranja','tn']],u:['s',0,0]}];
const OT=[
{id:'ti',i:'timbales',n:'Timbales de acero',t:'Uno solo o el par, con aros y ganchos cromados.',m:['14 y 15 × 7','14 y 15 × 9','Timbalito 10 y 12','Uno de 14×6'],u:['m',14]},
{id:'tb',i:'timbombo',n:'Timbales, bombo 18×14 y soporte',t:'Para tocar parado, con el bombo en el color que elijas.',u:['m',15]},
{id:'ct',i:'combo',n:'El Combo Total',t:'Timbales, bombo, pie y tambor en un solo equipo.',u:['m',14]},
{id:'bo',i:'bombo',n:'Bombo suelto',t:'Araucaria de 6 mm con aros de refuerzo, para agrandar la tuya.',m:['22×18','20×18','18×14','16×14'],u:['b',0]},
{id:'mu',i:'muda',n:'Batería muda',t:'Parches de malla para estudiar a cualquier hora. Los pedales van aparte.'},
{id:'pa',i:'pad',n:'Pad de práctica',t:'Un cuerpo con parche de malla, para llevar a todos lados.'}];

// Afinacion de muestra de cada bateria y de cada tambor: af altura, du cuanto dura, br ataque. La altura de base sale de la medida. Es una propuesta nuestra, se ajusta con grabaciones del taller.
const CK={llamas:{k:'ll',af:.92,du:1.35,br:.8,s:'Suena grave y larga, para rock'},blanca:{k:'bl',af:1.03,du:.58,br:1.3,s:'Suena seca y al frente, para funk'},sol:{k:'so',af:1.06,du:.95,br:1,s:'Suena redonda, para pop'},miel:{k:'mi',af:1.18,du:1.7,br:.55,s:'Suena abierta, para jazz'},rosa:{k:'ro',af:1.12,du:.48,br:1.5,s:'Suena corta y con punch, para hip hop'}};
const CT={az:{ac:1,af:1.08,du:1.3,br:1.15},cl:{af:.95,du:1.05,br:.8},tr:{af:1.03,du:.72,br:1.1}};
