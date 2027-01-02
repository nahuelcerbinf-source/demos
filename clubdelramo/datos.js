// flores: nombre en singular y plural, ancho en el ramo (px sobre 700)
const FL={
ger:['gerbera rosa','gerberas rosas',180],lib:['lilium blanco','liliums blancos',190],lin:['lilium naranja','liliums naranjas',185],roj:['rosa roja','rosas rojas',160],ros:['rosa crema','rosas crema',172],
mar:['margarita lila','margaritas lilas',172],ast:['alstroemeria coral','alstroemerias coral',172],zif:['zinnia fucsia','zinnias fucsia',166],zic:['zinnia coral','zinnias coral',160],zin:['zinnia naranja','zinnias naranjas',164],
pom:['crisantemo blanco','crisantemos blancos',150],cra:['crisantemo amarillo','crisantemos amarillos',158],crf:['crisantemo fucsia','crisantemos fucsia',160],gea:['gerbera amarilla','gerberas amarillas',140]},
VE={hel:'helecho',euc:'eucalipto',mag:'hojas de magnolia',gyp:'gypsophila',sta:'statice'},
TA={chico:{n:'Chico',m:5,t:'flores de estación'},mediano:{n:'Mediano',m:8,t:'con lilium y gerberas'},premium:{n:'Premium',m:12,t:'con lilium, gerberas y rosas'}},
AR={
rosa:{n:'Rosas y lilas',c:'#ef8fa8',chico:['ger','mar','ros','zic','ast'],mediano:['lib','ger','mar','ger','lib','zic','pom','ast'],premium:['ros','lib','ger','ros','mar','lib','ger','zic','pom','ger','ros','ast']},
fuerte:{n:'Fucsias y naranjas',c:'#e0207b',chico:['zif','zin','crf','gea','lin'],mediano:['lin','zif','ger','crf','lin','gea','zin','ger'],premium:['roj','lin','zif','ger','crf','roj','lin','gea','zin','ger','zif','roj']},
sol:{n:'Amarillas',c:'#f0b91d',chico:['cra','gea','lin','pom','cra'],mediano:['lin','gea','cra','ros','lin','cra','gea','pom'],premium:['ros','lin','gea','cra','lin','ros','cra','gea','pom','lin','ros','cra']},
blanca:{n:'Blancas',c:'#fdf7ea',chico:['lib','pom','ros','pom','ros'],mediano:['lib','ros','pom','lib','ros','pom','lib','ros'],premium:['ros','lib','pom','ros','lib','pom','ros','lib','pom','ros','lib','pom']}},
PR=[
{id:'p73',n:'Ramo en papel rosa',t:'Rosa, lisianthus, alhelíes y margaritas, con filo cobre'},
{id:'p11',n:'Ramo de rosas durazno',t:'Rosas y statice, en papel kraft'},
{id:'p43',n:'Caja lila con espumante',t:'Crisantemos, alstroemerias y gypsophila, en caja a rayas'},
{id:'p59',n:'Ramo en papel verde',t:'Alhelíes, crisantemos y hojas de magnolia'},
{id:'p30',n:'Caja con vaso térmico',t:'Flores de estación y el vaso, en caja rosa o lila'},
{id:'p24',n:'Ramo amarillo',t:'Gerberas, crisantemos, girasol y cala, con filo dorado'},
{id:'p26',n:'Cono con fresias',t:'Chico, en cartulina con forma de corazón'},
{id:'p89',n:'Canasta de flores',t:'La de la foto es de Pascua, se arma para cada fecha'}],
EV=['Ramo de novia','Altar y ceremonia','Centros de mesa','Flower shop en la fiesta','Box flowers para invitados'];
