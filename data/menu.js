/* MENÚ — edita aquí. t: C = Caliente, F = Frío, CF = Caliente/Frío
   p: precios [chico, mediano, grande] (2 precios = chico|mediano, 1 = precio único)
   img: foto opcional (si falta se usa una imagen de relleno) */
window.PUC_MENU = [
 {id:'limited', name:'Limited', items:[
  {n:'Ginger Cookie Latte', t:'CF', p:[75], img:'img/GINGERLATTELIMITED.jpeg', sq:true},
  {n:'Tiramisu Latte', t:'CF', p:[75], img:'img/TIRAMISULIMITED.jpeg', sq:true}]},
 {id:'favoritos', name:'Favoritos', items:[
  {n:'Dark Mocha', t:'CF', p:[49,55,59], img:'img/DarkMOcha.jpeg'},
  {n:'Spanish Latte', t:'CF', p:[45,49,55], img:'img/SpanishLatte.jpeg'},
  {n:'Nutelatte', t:'CF', p:[45,49,55], img:'img/NuteLatte.jpeg'},
  {n:'Mazapán Espresso', t:'CF', p:[55,59,65], img:'img/MazapanEspresso.jpeg'}]},
 {id:'protein', name:'Protein', items:[
  {n:'Protein Latte', t:'F', p:[59,65], img:'img/ProteinaLatte.jpeg'}, {n:'Matcha Protein Milk', t:'F', p:[59,65], img:'img/ProteinaMatcha.jpeg'},
  {n:'Dark Chocolate Protein Milk', t:'F', p:[59,65], img:'img/ProteinaChocolate.jpeg'}, {n:'Strawberry Protein Milk', t:'F', p:[59,65], img:'img/ProteinaFresa.jpeg'}]},
 {id:'yoghurt', name:'Yoghurt', items:[
  {n:'Yoghurt Mango Maracuyá', t:'F', p:[59,79], img:'img/YoghurtMangoMaracuya.jpeg'}, {n:'Yoghurt Berries', t:'F', p:[59,79], img:'img/YoghurtBerries.jpeg'},
  {n:'Yoghurt Mango Matcha', t:'F', p:[59,79], img:'img/YoghurtMangoMatcha.jpeg'}, {n:'Yoghurt Durazno Lychee', t:'F', p:[59,79], img:'img/YoghurtDuraznoLychee.jpeg'}]},
 {id:'con-espresso', name:'Con Espresso', items:[
  {n:'French Vainilla Latte', t:'CF', p:[55,59,65], img:'img/FrenchVainillaLatte.jpeg'}, {n:'Cajelatte', t:'CF', p:[45,49,55], img:'img/CajeLatte.jpeg'},
  {n:'Capuccino', t:'C', p:[30,35,39], img:'img/Capuchino.jpeg'}, {n:'Caramel Macchiato', t:'CF', p:[49,55,59], img:'img/caramelMachiato.jpeg'},
  {n:'Flat White', t:'C', p:[35,39,45], img:'img/FlatWhite.jpeg'}, {n:'Americano', t:'CF', p:[25,29,35], img:'img/Americano.jpeg'},
  {n:'Dark Mocha', t:'CF', p:[49,55,59], img:'img/DarkMOcha.jpeg'}, {n:'Latte', t:'CF', p:[30,35,39], img:'img/late.jpeg'},
  {n:'Café del día', t:'CF', p:[13,15,20], img:'img/CafedelDia.jpeg'}]},
 {id:'tapiocas', name:'Tapiocas', items:[
  {n:'Tapioca Black Milk Tea', t:'F', p:[49,55], img:'img/TapioccaBlackMIlkTea.jpeg'}, {n:'Tapioca Maple Milk', t:'F', p:[49,55], img:'img/TapioccaMappleMilk.jpeg'},
  {n:'Tapioca Taro Milk', t:'F', p:[49,55], img:'img/TapiocaTaroMilk.jpeg'}]},
 {id:'matcha', name:'Matcha', items:[
  {n:'Matcha Latte', t:'CF', p:[45,49,55], img:'img/MatchaLatte.jpeg'}, {n:'Matcha Sugar Free', t:'CF', p:[45,49,55], img:'img/MatchaSugarfree.jpeg'},
  {n:'Fresa Matcha', t:'F', p:[55,59], img:'img/StrawberryMatcha.jpeg'}, {n:'Blueberry Matcha', t:'F', p:[55,59], img:'img/BlueBerryMatcha.jpeg'}, {n:'Mango Matcha', t:'F', p:[55,59], img:'img/MangoMatcha.jpeg'}]},
 {id:'sin-cafe', name:'Sin Café', items:[
  {n:'Horchata', t:'CF', p:[39,45,49], img:'img/HOrchata.jpeg'}, {n:'Chai Latte', t:'CF', p:[39,45,49], img:'img/chailatte.jpg'},
  {n:'Taro', t:'CF', p:[39,45,49], img:'img/Taro.jpeg'}, {n:'Chocolate', t:'CF', p:[39,45,49], img:'img/CHocolate.jpeg'}]},
 /* EJEMPLO: esta categoría no venía en tu lista; ajusta productos y precios */
 {id:'te-helado', name:'Té Helado', items:[
  {n:'Té Helado de Limón', t:'F', p:[35,39,45], img:'img/TeHeladoDeLimon.jpeg'}, {n:'Té Helado de Durazno', t:'F', p:[35,39,45], img:'img/TeHeladoDUrazno.jpeg'},
  {n:'Té Helado de Frutos Rojos', t:'F', p:[35,39,45], img:'img/TeHeladoFrutosRojos.jpeg'}]}
];
