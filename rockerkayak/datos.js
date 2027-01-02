const M={
one:{n:'One',q:'El más chico y liviano. Para remar solo, cambiar de laguna seguido y jugar en las olas.',l:2.9,a:.69,p:20,c:95,g:1,$:565000,u:['pasear'],inc:'un remo y un asiento con respaldo',s:'azul celeste limon naranja rojo'},
wave:{n:'Wave',q:'Proa afilada que corta la ola. Con posacañas y lugar atrás para la conservadora.',l:3.45,a:.82,p:26,c:140,g:1,$:760000,u:['pasear','pescar'],inc:'un remo y un asiento con respaldo',s:'celeste naranja azul manzana amarillo rojo limon'},
wavefishing:{n:'Wave Fishing',q:'El Wave preparado para pescar: rieles para la ecosonda y lugar para cañas armadas.',l:3.45,a:.82,p:26,c:140,g:1,$:910000,u:['pescar'],inc:'un remo y un asiento con respaldo',s:'amarillo celeste naranja azul manzana rojo'},
twin:{n:'Twin',q:'Se transforma: kayak, trimarán con flotadores o catamarán para cuatro.',l:3.9,a:.85,p:33,c:160,g:1,$:900000,u:['pasear','pescar'],inc:'dos remos y dos asientos con respaldo',s:'rojo celeste naranja'},
mirage:{n:'Mirage',q:'De una a tres personas: las butacas corren y se acomodan. El de la familia.',l:4,a:.9,p:34,c:250,g:3,$:1094400,u:['pasear'],inc:'dos remos y dos asientos con respaldo',s:'azul manzana rojo celeste limon'},
warriorfishing:{n:'Warrior Fishing',q:'El que más lleva. Asientos altos para ir seco y seis puntos para fijar tus accesorios.',l:4.2,a:.9,p:37,c:280,g:3,$:1090000,u:['pescar'],inc:'dos remos',s:'azul manzana amarillo rojo celeste limon naranja'},
miragefishing:{n:'Mirage Fishing',q:'El Mirage para pescar de a dos o tres, con rieles y cabo de seguridad alrededor.',l:4,a:.9,p:34,c:250,g:3,$:1140000,u:['pescar'],inc:'dos remos y dos asientos con respaldo',s:'naranja azul manzana amarillo rojo celeste limon'},
stingray:{n:'Stingray',q:'Tabla para remar parado, con superficie que no resbala y quilla que se saca.',l:3.36,a:.85,p:19,c:120,g:1,$:690000,u:['parado'],inc:'el remo y la pita',s:'celeste manzana rojo',cs:'celeste manzana naranja rojo'}};
const C={amarillo:['Amarillo','#eee21a'],naranja:['Naranja','#f4752c'],rojo:['Rojo','#e62440'],limon:['Verde limón','#c8e022'],manzana:['Verde manzana','#62d02c'],celeste:['Celeste','#3f9ff0'],azul:['Azul','#2450dc']};
const T3=['S/M','L/XL','XXL'];
const X=[
['chaleco','Be Free',59000,[['befree','Naranja'],['befree2','Verde']],T3,'De 50 a 160 kg, con bolsillo'],
['chaleco','Sea2',87800,[['sea2','Rojo'],['sea2b','Verde']],T3,'De 50 a 160 kg, tela trucker'],
['chaleco','Ride',89400,[['ride','Rojo']],T3,'De 50 a 160 kg, reforzado'],
['chaleco','Over',86200,[['over','Naranja']],T3,'Con cierre y bolsillo'],
['chaleco','Para tu perro',45000,[['perro','Naranja']],['Chico','Mediano','Grande'],'Tres tamaños'],
['llevar','Carrito con ruedas de caucho',127000,[['carrito','']],0,'Se desarma. Va en todos los modelos'],
['llevar','Carrito con ruedas plásticas',90000,[['carritop','']],0,'Se desarma. Va en todos los modelos'],
['llevar','Carrito cuna de caucho',135000,[['cuna','']],0,'El kayak apoya y se sujeta'],
['llevar','Mochila Rocker',75000,[['mochila','Rojo']],0,'Para todos los días'],
['seco','Bolso estanco',61900,[['dry3','Naranja'],['dry2','Azul'],['dry','Negro']],['15 litros','25 litros','40 litros'],'La ropa llega seca'],
['seco','Valija estanca',62000,[['valija','']],0,'valija'],
['seco','Sobre para el celular',17880,[['sobre','']],0,'Cierre hermético'],
['seco','Anorak termosellado',122000,[['anorak','Rojo y negro']],['M','L','XL','XXL'],'Costuras selladas, neoprene en puños y cuello'],
['seguro','Cabo de vida',24400,[['cabo','']],0,'15 metros de cabo flotante'],
['seguro','Silbato',8200,[['silbato','']],0,'Para hacerte oír'],
['seguro','Salva kayak',17800,[['salvak','']],0,'Si te caés, no se va solo'],
['seguro','Boya de fondeo',13000,[['boya','']],0,'Para quedarte quieto pescando'],
['remos','Remo doble',40000,[['remo','Negro']],['2,10 m','2,30 m'],'Para el que se suma'],
['remos','Remo bichero',35000,[['bichero','']],0,'1,40 m, con gancho en la punta'],
['remos','Remo de stand up',75000,[['remosup','Rojo']],0,'Para remar parado'],
['remos','Asiento',65100,[['asiento','']],0,'Corre por la guía y se traba. Wave, Mirage y Twin']];
const XG={chaleco:'Chalecos',seco:'Que no se moje',llevar:'Para llevarlo',seguro:'Seguridad',remos:'Remos y asientos'};
const F=[['mirage','Mirage, de a dos','mirage'],['sup','Stingray en la cordillera','stingray'],['wavef','Wave Fishing','wavefishing'],['one','One','one'],['niebla','Salir a pescar antes que el sol','wavefishing'],['olas','One en las olas','one'],['cata','Dos kayaks armados como catamarán','twin'],['wave','Wave','wave'],['parado','Stingray','stingray']];
