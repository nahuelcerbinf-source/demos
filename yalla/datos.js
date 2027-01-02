// Datos de yalla.com.ar, vistos el 2/1/2027
const PR=[
{id:'c1',n:'Carbono Silver',p:59990,a:120000,s:172,mm:40.5,px:[270,722],ma:'Policarbonato mate',g:'6 meses',dos:1,co:'#c9ced1',t:'Todo negro, con las agujas y los números plateados. Liviano: hay quien se olvida de que lo tiene puesto.',f:['c6','c8','c9'],b:'e'},
{id:'k1',n:'Carbono Black',p:69990,a:199900,s:1,mm:40.5,px:[268,725],ma:'Policarbonato mate',g:'6 meses',co:'#a4adb2',t:'Negro sobre negro: los números aparecen cuando les da la luz.',f:['k2','k5'],b:'e'},
{id:'r1',n:'Carbono Red',p:69990,a:199900,s:2,mm:40.5,px:[228,760],ma:'Policarbonato mate',g:'6 meses',co:'#b5160c',t:'Esfera roja con caligrafía árabe en relieve.',f:['r2','r5'],b:'e'},
{id:'g1',n:'Carbono Mármol',p:59990,a:120000,s:2,mm:40.5,px:[262,715],ma:'Policarbonato mate',g:'6 meses',dos:1,co:'#d9cba9',t:'Esfera partida en blanco y negro, con vetas y agujas doradas.',f:['g2'],b:'e'},
{id:'m1',n:'Old Metal',p:99770,a:200000,s:47,mm:38,px:[290,690],ma:'Acero inoxidable',g:'1 año',dos:1,co:'#23272b',t:'Caja cuadrada con tornillos a la vista, esfera negra y malla de acero.',f:['m6','m5','m8'],b:'e'},
{id:'l2',n:'Old Leather',p:96470,a:193000,s:28,mm:38,px:[297,697],ma:'Acero y cuero',g:'1 año',dos:1,co:'#2b5d50',t:'La misma caja cuadrada, con esfera blanca y correa de cuero negro.',f:['l1','l6','l5'],b:'h'},
{id:'a2',n:'Aurea cuero',p:84990,a:170000,s:86,ma:'Acero y cuero',g:'1 año',dos:1,mu:1,co:'#e3c5bb',t:'Caja rectangular más chica, esfera blanca y correa de cuero con hebilla.',f:['ab','af'],b:'h'},
{id:'a3',n:'Aurea acero',p:87990,a:176000,s:91,ma:'Acero inoxidable',g:'1 año',dos:1,mu:1,co:'#8f4b3e',t:'Caja rectangular más chica, esfera negra y malla de acero.',f:['a9','ad','ae'],b:'e'},
{id:'b1',n:'Metal Black',p:79990,a:160000,s:0,mm:42,px:[270,727],ma:'Acero inoxidable',g:'1 año',co:'#9aa3a8',t:'Acero negro cepillado, con segundero.',f:['b8','b5','b7'],b:'e'},
{id:'s2',n:'Metal Silver',p:79990,a:160000,s:0,mm:42,px:[272,722],ma:'Acero inoxidable',g:'1 año',co:'#596a74',t:'Acero cepillado, esfera negra y segundero.',f:['s7','s6','s5'],b:'e'}],
PK=[{id:'p1',n:'Pack Minimalist',p:94500,t:'Carbono Black y Carbono Silver'},{id:'p4',n:'Pack Double Black',p:96700,t:'Dos Carbono Black'},{id:'p2',n:'Pack Unique',p:99700,t:'Carbono Mármol y Carbono Red'},{id:'p3',n:'Pack Absolut',p:197200,t:'Los cuatro Carbono'}],
RE=[['Martín','La numeración árabe le da una impronta distinta a todo.','Zaman'],['Milagros','Vino con todo para ajustarlo y con la pila puesta.','Zaman'],['Nicolás','Es muy liviano.','Carbono']];
// relojes de la portada, en la medida de la foto original (1024)
const RL={
c1:{c:[494,463],b:[265,24,495,979],ti:'d',h:117,m:154,r:206,l:'#eef1f2',bg:'#c9ced1',x:'#111'},
r1:{c:[494,459],b:[226,25,580,974],ti:'d',h:122,m:166,sg:170,r:225,l:'#fff',bg:'#b5160c',x:'#fff'},
l2:{c:[503,500],b:[294,25,450,978],ti:'p',h:76,m:116,sg:150,l:'#14211d',bg:'#2b5d50',x:'#fff',q:[346,660,327,676]},
m1:{c:[499,491],b:[288,19,455,979],ti:'p',h:79,m:120,sg:148,l:'#15181b',bg:'#23272b',x:'#fff',q:[337,659,315,667]}};
