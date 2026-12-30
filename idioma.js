/* Menú en español e inglés.
   - Abre en el idioma del celular: español si está en español, inglés en cualquier otro caso.
   - El botón ES / EN lo cambia y el celular recuerda la elección. Para forzarlo: ?lang=en o ?lang=es
   - TEXTO: español del menú : inglés. Si cambias un texto en index.html, cambia aquí también su lado izquierdo.
   - NOMBRES: platillos con nombre genérico. En inglés sale el nombre traducido y el original en chiquito. */
(function(){
const NOMBRES={
'Jugo Verde':'Green Juice','Jugo Açaí Berrie':'Açaí Berry Juice','Bowl de Frutas':'Fruit Bowl','Croissant Americano':'American Croissant',
'Pavo & Panela':'Turkey & Panela','Pollo Ahumado':'Smoked Chicken','Mediterránea':'Mediterranean','César':'Caesar','Caribeña':'Caribbean',
'Americana':'American','Turín':'Turin','Italiana':'Italian','Pollo BBQ':'BBQ Chicken','3 Quesos':'Three Cheese','Clásicos':'Classic','Americanos':'American style','Con Pollo':'With Chicken',
'4 Quesos':'Four Cheese','Italiano':'Italian','Galleta New York':'New York Cookie','Cold Brew de la Casa':'House Cold Brew','Latte Frío':'Iced Latte',
'Tisana':'Fruit Tisane','Infusiones':'Herbal Teas','Refresco':'Soft Drink','Agua Mineral':'Sparkling Water','Soda Italiana':'Italian Soda'};
const TEXTO={
/* encabezado, pases y pie */
'Nuestro menú':'Our menu','Pase de abordar':'Boarding pass','Vuelo':'Flight','Puerta':'Gate','Asiento':'Seat','Precio':'Price','Descubrir otra bebida':'Discover another drink',
'Origen:':'From:','Destino:':'To:','Aerolínea:':'Airline:','Vuelo:':'Flight:','Puerta:':'Gate:','Asiento:':'Seat:',
'Descubre tu':'Discover your','bebida especial':'special drink','antojo especial':'special treat','Descubre':'Discover','otra bebida':'another drink',
'Descubre tu bebida especial':'Discover your special drink','Descubre otra bebida':'Discover another drink','Tu bebida especial':'Your special drink',
'Haz check in':'Check in','Déjanos tu reseña en Google Maps':'Leave us a Google Maps review','¿En qué Akymbo estás?':'Which Akymbo are you at?',
'Dejar reseña de Akymbo Coyoacán en Google Maps':'Review Akymbo Coyoacán on Google Maps','Dejar reseña de Akymbo Narvarte en Google Maps':'Review Akymbo Narvarte on Google Maps',
'← Volver al inicio':'← Back to start','Volver al menú':'Back to the menu','Precios en pesos mexicanos · sujetos a cambio sin previo aviso.':'Prices in Mexican pesos (MXN), subject to change without notice.',
/* ciudades */
'Tokio':'Tokyo','París':'Paris','Londres':'London','Lisboa':'Lisbon','Nueva York':'New York','Roma':'Rome','Seúl':'Seoul','Bélgica':'Belgium','Italia':'Italy','Japón':'Japan','Corea':'Korea','Toscana':'Tuscany','Marsella':'Marseille','Milán':'Milan','Ámsterdam':'Amsterdam',
'El carácter del matcha con la frescura de la fresa.':'The character of matcha with the freshness of strawberry.',
'Un clásico para recorrer la ciudad de punta a punta.':'A classic to walk the city from end to end.',
'Pollo a la plancha, jamón de pavo, tocino y queso Monterrey Jack.':'Grilled chicken, turkey ham, bacon and Monterey Jack cheese.',
'Queso de cabra, pera, jamón serrano, aceite de oliva y lluvia de pistaches.':'Goat cheese, pear, serrano ham, olive oil and a shower of pistachios.',
'Cold brew de la casa con una crema de caramelo suave y cremosa.':'House cold brew under a smooth, velvety caramel cream.',
'Espresso, un toque de amaretto, crema de queso mascarpone, cocoa y soletilla.':'Espresso, a touch of amaretto, mascarpone cream, cocoa and ladyfinger.',
'Coronada con una nube de crema batida, inspirada en las montañas de Chamonix.':'Crowned with a cloud of whipped cream, inspired by the mountains of Chamonix.',
'Nuestra mezcla de la casa con una cremosa capa de Lotus.':'Our house blend with a creamy layer of Lotus.',
/* horarios y portada */
'Buenos días':'Good morning','A la hora de comer':'Lunchtime','Para cerrar el día':'To end the day','Imperdibles':'Must-tries','¿Primera escala? Empieza aquí.':'First stopover? Start here.',
'Algo para cenar':'Something for dinner','Focaccias, sandwiches, molletes y más, para quedarte un rato.':'Focaccias, sandwiches, molletes and more, to stay a while.','Ver qué cenar':'See dinner options',
'El imperdible':'The must-try','Los originales':'The originals','Más vendido':'Best seller','Favorito':'Favorite','Nuevo':'New',
'Brisket ahumado durante 12 horas.':'Brisket smoked for 12 hours.','Hotcakes con arroz con leche y crema de horchata.':'Hotcakes with Mexican rice pudding and horchata cream (sweet rice and cinnamon).',
'Cheesecake horneado con galleta y crema Lotus.':'Baked cheesecake with Lotus cookie and cream.','Queso philadelphia, galleta Oreo y lechera.':'Cream cheese, Oreo and sweet condensed milk.',
'Sorbete de açaí con fruta, coco y almendras.':'Açaí sorbet with fruit, coconut and almonds.','Cold brew con crema de leche al caramelo.':'Cold brew with caramel milk cream.','Crepa Manhattan':'Manhattan Crepe','Crepa Parisina':'Parisina Crepe',
'NUEVO':'NEW','SIN CAFÉ':'NO COFFEE','MÁS VENDIDO':'BEST SELLER','FAVORITO':'FAVORITE',
/* secciones */
'Bebidas':'Drinks','BEBIDAS':'DRINKS','Desayuno':'Breakfast','OPCIONES PARA DESAYUNAR':'BREAKFAST TIME','Alimentos':'Food','ALIMENTOS':'FOOD','Postres':'Desserts','Crepas':'Crepes','CREPAS':'CREPES',
'Con café y sin café, nuestro menú te hará despegar a tu destino favorito':'With or without coffee, our menu takes you to your favorite destination','Ver menú de bebidas':'See the drinks menu',
'Una selección de Akymbo Café para que inicies tu día.':'An Akymbo Café selection to start your day.','Ver opciones para desayunar':'See breakfast options',
'Focaccias, sandwiches, ensaladas, molletes, bagels y más.':'Focaccias, sandwiches, salads, molletes, bagels and more.','Conoce todo nuestro menú':'See the full food menu',
'Bizcochos, cheesecakes estilo vasco y panqués artesanales.':'Sponge cakes, Basque-style cheesecakes and handmade loaf cakes.','Ver postres Kymbos':'See Kymbos desserts',
'Sabores de origen, recetas originales.':'Flavors from around the world, original recipes.','Ver crepas':'See the crepes',
'Calientes':'Hot','Frías':'Cold','Espresso, latte y especialidades de la casa':'Espresso, lattes and house specialties','Heladas, frappés, smoothies y burbujas':'Iced drinks, frappés, smoothies and bubbles',
'Elige tu favorito':'Pick your favorite','Elige tu sabor':'Pick your flavor','Elige la que más te guste':'Pick the one you like best','Personaliza tu bebida':'Customize your drink',
'Bebidas calientes':'Hot drinks','Bebidas frías':'Cold drinks','Bebidas heladas':'Iced drinks','Sodas italianas':'Italian sodas','con popping pearls':'with popping pearls','Tisanas heladas & frappés':'Iced & frappé tisanes','Tisana Helada':'Iced tisane','Tisana Frappé':'Frappé tisane','Otras':'Others',
'Ensaladas':'Salads','Focaccias · masa madre':'Focaccias · sourdough','Galletas':'Cookies','Estilo Nueva York':'New York style','Pregunta por los sabores.':"Ask for today's flavors.",'Cheesecakes & bizcochos':'Cheesecakes & sponge cakes','Crepas dulces':'Sweet crepes','Crepas saladas':'Savory crepes',
/* bebidas */
'Sencillo':'Single','Doble':'Double','G':'L','Chai con espresso.':'Chai with espresso.','Nuestro popular taro con leche cremada.':'Our popular taro with steamed milk.','Blanco u oscuro.':'White or dark.','Leche caliente con caramelo.':'Hot milk with caramel.',
'Fruta deshidratada con agua caliente.':'Dried fruit steeped in hot water.','Tés herbales 100% naturales.':'100% natural herbal teas.','Matcha ceremonial 100% orgánico de Hadong, Corea del Sur.':'100% organic ceremonial matcha from Hadong, South Korea.',
'Té negro, jengibre, canela y clavo con leche cremada.':'Black tea, ginger, cinnamon and clove with steamed milk.','Con crema batida.':'With whipped cream.','Espresso dulce.':'Sweet espresso.','Con helado de vainilla.':'With vanilla ice cream.','Cortado con leche.':'Cut with milk.',
'Cold brew de la casa con crema de leche al caramelo.':'House cold brew with caramel milk cream.','Con café de grano de tueste italiano.':'Made with Italian roast coffee beans.',
'Cremosos y bien fríos, coronados con crema batida.':'Creamy and ice cold, crowned with whipped cream.','Fruta natural licochada con hielo. 100% refrescantes.':'Real fruit blended with ice. 100% refreshing.','Agua mineral saborizada con perlas explosivas.':'Flavored sparkling water with popping pearls.',
'Menta':'Mint','Fresa':'Strawberry','Vainilla':'Vanilla','Caramelo':'Caramel','Chocoreta':'Mint Chocolate','Galleta María':'Maria Cookie','Frambuesa':'Raspberry','Manzana Verde':'Green Apple','Frutas de la Pasión':'Passion Fruit',
'Fresa con Kiwi':'Strawberry Kiwi','Pasión de Moras':'Berry Passion','Fantasía Tropical':'Tropical Fantasy','Ponche de Guayaba':'Guava Punch','Jengibre Mandarina':'Ginger Mandarin','Cereza Silvestre':'Wild Cherry',
'Cambia tu tipo de leche':'Change your milk','Deslactosada +$7':'Lactose-free +$7','Light +$7':'Low-fat +$7','Soya +$12':'Soy +$12','Almendra +$12':'Almond +$12','Avena +$12':'Oat +$12','Coco +$12':'Coconut +$12','Agrega un sabor +$15':'Add a flavor +$15','Rompope':'Rompope (Mexican eggnog)','Avellana':'Hazelnut','Coco':'Coconut','Vainilla francesa':'French vanilla',
/* desayuno y alimentos */
'Los originales de Akymbo. 4 esponjosos hotcakes con cremoso arroz con leche entre sus capas, coronados con crema batida de horchata.':'The Akymbo originals. 4 fluffy hotcakes layered with arroz con leche, creamy Mexican rice pudding, and topped with whipped horchata cream (sweet rice and cinnamon).',
'4 esponjosos hotcakes con miel de abeja y mantequilla.':'4 fluffy hotcakes with honey and butter.',
'Sorbete de açaí, moras y leche de almendra. Por encima: plátano, fresa y blueberry. Con coco tostado, cacao nibs y almendras.':'Açaí, berry and almond milk sorbet. On top: banana, strawberry and blueberry. With toasted coconut, cacao nibs and almonds.',
'Sorbete de matcha, mango y leche de almendra. Por encima: kiwi, fresa y blueberries. Con avellana y quinoa tostada.':'Matcha, mango and almond milk sorbet. On top: kiwi, strawberry and blueberries. With hazelnut and toasted quinoa.',
'Manzana, pera, kiwi, fresa y blueberry con yoghurt griego, miel de abeja y granola homemade.':'Apple, pear, kiwi, strawberry and blueberry with Greek yogurt, honey and homemade granola.',
'Croissant con pechuga de pavo, tocino, queso americano, aguacate y huevo con un toque de mostaza.':'Croissant with turkey breast, bacon, American cheese, avocado and egg with a touch of mustard.',
'Pollo empanizado picoso, mozzarella derretido y mermelada de berries con toque picante. Dulce y picante en cada bocado.':'Spicy breaded chicken, melted mozzarella and berry jam with a kick. Sweet and spicy in every bite.',
'Sándwich tostado con huevos revueltos, queso ricotta y cremosa pasta de aguacate con finas hierbas.':'Toasted sandwich with scrambled eggs, ricotta and creamy avocado spread with fine herbs.',
'Aguacate macerado, huevo revuelto o estrellado, pepitas de calabaza, finas hierbas, chili flakes y parmesano fresco.':'Seasoned avocado, scrambled or fried egg, pumpkin seeds, fine herbs, chili flakes and fresh parmesan.',
'Pesto sobre pan rústico, mozzarella fresco, hojas de albahaca y jitomate cherry asado.':'Pesto on rustic bread, fresh mozzarella, basil leaves and roasted cherry tomatoes.',
'Base de queso de cabra, pera, jamón serrano, aceite de oliva y lluvia de pistaches.':'Goat cheese base, pear, serrano ham, olive oil and a shower of pistachios.',
'Base de queso doble crema, láminas de aguacate, cebolla morada, crema de chilaquil y pollo deshebrado.':'Double cream cheese base, sliced avocado, red onion, shredded chicken and a creamy sauce inspired by chilaquiles, the Mexican breakfast classic.',
'El mejor brisket que has probado, ahumado durante 12 horas. Un imperdible de Akymbo Café.':"The best brisket you've ever had, smoked for 12 hours. An Akymbo Café must-try.",
'Jugoso roast beef horneado estilo inglés, queso mozzarella y aderezo de mostaza. Decorado con arúgula.':'Juicy English-style roast beef, mozzarella and mustard dressing. Finished with arugula.',
'Pechuga de pavo con queso panela, aceite de oliva y aguacate.':'Turkey breast with panela, a fresh Mexican cheese, olive oil and avocado.',
'Pechuga deshebrada cocida al horno sobre madera con notas ahumadas, aderezada con mostaza.':'Shredded chicken breast, oven-cooked over wood for a smoky note, dressed with mustard.',
'Lechugas, pera, queso de cabra, nuez y arándano. Gajos de higo y aderezo de frambuesa.':'Mixed greens, pear, goat cheese, nuts and cranberries. Fig wedges and raspberry dressing.',
'Lechugas, jamón serrano, pistache, manzana, betabel crujiente y aderezo de mango.':'Mixed greens, serrano ham, pistachio, apple, crispy beet and mango dressing.',
'Lechugas, pollo a la plancha, crutones, parmesano fresco y aderezo césar.':'Mixed greens, grilled chicken, croutons, fresh parmesan and Caesar dressing.',
'Lechugas, arándano, durazno, mezcla especial de nueces y queso panela, acompañada de miel.':'Mixed greens, cranberries, peach, a special nut mix and panela, a fresh Mexican cheese, served with honey.',
'Rico jamón de pavo con queso mozzarella, aceite de oliva y cebolla crujiente.':'Turkey ham with mozzarella, olive oil and crispy onion.',
'Tomates deshidratados, huevo revuelto y queso Monterrey Jack.':'Sun-dried tomatoes, scrambled egg and Monterey Jack cheese.',
'Pepperoni, nuestra salsa italiana de la casa y queso mozzarella.':'Pepperoni, our house Italian sauce and mozzarella.',
'Delicioso pollo a la plancha, queso mozzarella y salsa BBQ.':'Grilled chicken, mozzarella and BBQ sauce.',
'Boneless de pollo estilo búfalo, queso americano y salsa spicy honey.':'Buffalo-style boneless chicken, American cheese and spicy honey sauce.',
'Mezcla de quesos philadelphia, provolone, romano y parmesano.':'A blend of cream cheese, provolone, romano and parmesan.',
'Queso crema especial, salmón ahumado, pepino, aguacate, cebolla morada y un toque de limón.':'Special cream cheese, smoked salmon, cucumber, avocado, red onion and a touch of lime.',
'Salsa italiana de la casa, un toque picante, pepperoni y queso mozzarella.':'House Italian sauce, a hint of heat, pepperoni and mozzarella.',
/* postres y crepas */
'Bizcocho de pera con crema de queso de cabra e higo. ¡Una delicia!':'Pear sponge cake with goat cheese cream and fig. A delight!',
'Cheesecake horneado con galleta Oreo y crema de queso philadelphia.':'Baked cheesecake with Oreo and cream cheese frosting.','Cheesecake horneado con matcha ceremonial y crema de queso philadelphia.':'Baked cheesecake with ceremonial matcha and cream cheese frosting.',
'Cheesecake horneado con taro y crema de taro.':'Baked taro cheesecake with taro cream.','Cheesecake horneado con galleta y crema Lotus, una delicia irresistible.':'Baked cheesecake with Lotus cookie and cream. Impossible to resist.',
'Cheesecake horneado con crema de avellana, almendra y Ferrero.':'Baked cheesecake with hazelnut cream, almond and Ferrero.','Pastel de chocolate semiamargo con gotas de chocolate y cocoa.':'Semi-sweet chocolate cake with chocolate chips and cocoa.','4 capas de pan de zanahoria, nuez y especias.':'4 layers of carrot cake with nuts and spices.',
'Nuestra crepa estrella. Queso philadelphia, galleta Oreo y lechera. Coronada con crema batida, almendra y polvo de Oreo.':'Our star crepe. Cream cheese, Oreo and sweet condensed milk. Topped with whipped cream, almond and Oreo dust.',
'Nutella rallada con chocolate.':'Nutella with grated chocolate.','Nutella, rodajas de plátano y nuez.':'Nutella, banana slices and nuts.',
'Durazno en almíbar, queso philadelphia y un toque de lechera. Coronada con caramelo.':'Peaches in syrup, cream cheese and a touch of sweet condensed milk. Topped with caramel.',
'Queso philadelphia y fresa natural con mermelada artesanal de fresa, espolvoreada de azúcar glass.':'Cream cheese and fresh strawberry with handmade strawberry jam, dusted with powdered sugar.',
'Cajeta y queso philadelphia, espolvoreada con azúcar glass.':"Cajeta, Mexican goat's milk caramel, and cream cheese, dusted with powdered sugar.",
'Rellena de delicioso cheesecake estilo New York, espolvoreada con azúcar glass.':'Filled with New York-style cheesecake, dusted with powdered sugar.',
'Queso mozzarella y jamón de pavo.':'Mozzarella and turkey ham.','Mozzarella, salsa italiana de la casa y pepperoni.':'Mozzarella, house Italian sauce and pepperoni.','Pechuga de pollo ahumada y salsa chipotle homemade.':'Smoked chicken breast and homemade chipotle sauce.',
/* preguntas y resultado */
'¿Cómo quieres despegar hoy?':'How do you want to take off today?','Elige tu forma de viajar. En ambos casos aterrizas con una bebida, un alimento y un Kymbo a tu medida.':'Choose how to travel. Either way, you land with a drink, a dish and a Kymbo made for you.',
'Vuelo sorpresa':'Surprise flight','Dame un destino al azar, sin preguntas':'Give me a random destination, no questions','Respondo 5 preguntas y me ayudan a elegir':'I answer 5 questions and you help me choose',
'¿A dónde quieres escapar hoy?':'Where do you want to escape to today?','🥐 Europa':'🥐 Europe','🌶️ América':'🌶️ The Americas','🌍 África':'🌍 Africa',
'¿Cómo viaja tu equipaje?':'How does your luggage travel?','🎒 Carry-on · ligero y fresco':'🎒 Carry-on · light and fresh','🧳 Maleta completa · contundente y satisfactorio':'🧳 Full suitcase · hearty and satisfying',
'¿Viajar con itinerario o dejarte llevar?':'Travel with an itinerary or go with the flow?','📋 Itinerario · clásico y sin sorpresas':'📋 Itinerary · classic, no surprises','🌊 Fluir · atrevido e inesperado':'🌊 Flow · bold and unexpected',
'¿Qué tipo de viajero eres?':'What kind of traveler are you?','🗺️ Explorador · lo más raro del menú':'🗺️ Explorer · the most unusual on the menu','🏨 Comfort traveler · rico y sin riesgos':'🏨 Comfort traveler · tasty, no risks','📸 Visual · que se vea increíble':'📸 Visual · it has to look amazing','⚡ Sin escalas · rápido pero memorable':'⚡ Nonstop · quick but memorable',
'¿Café o sin café?':'Coffee or no coffee?','☕ Con café':'☕ With coffee','🍵 Sin café':'🍵 No coffee',
'Akymbo Air · Imprimiendo':'Akymbo Air · Printing','Completa tu viaje con':'Complete your trip with','Aprobado':'Approved','¡Buen viaje! Tu pase está listo ✈':'Have a great trip! Your pass is ready ✈','↻ Descubrir otra bebida':'↻ Discover another drink','Alimento':'Food','Tu pase de abordar':'Your boarding pass',
'La dolce vita en cada sorbo: dulce, cremoso y sin prisa.':'La dolce vita in every sip: sweet, creamy and unhurried.','Intenso y con ritmo, como la ciudad que nunca duerme.':'Intense and full of rhythm, like the city that never sleeps.','Fresco, equilibrado y lleno de chispa.':'Fresh, balanced and full of spark.','Cálido y cremoso, como un refugio en la nieve.':'Warm and creamy, like a cabin in the snow.','Chocolate y confort en su forma más dulce.':'Chocolate and comfort in their sweetest form.',
'Pesto, mozzarella fresco, albahaca y jitomate cherry asado.':'Pesto, fresh mozzarella, basil and roasted cherry tomatoes.','Brisket ahumado 12 horas. Un imperdible de Akymbo.':'Brisket smoked for 12 hours. An Akymbo must-try.','Cheesecake horneado con galleta Oreo.':'Baked cheesecake with Oreo.',
'Sorbete de matcha y mango, kiwi, fresa y quinoa tostada.':'Matcha and mango sorbet, kiwi, strawberry and toasted quinoa.','Cheesecake horneado con matcha ceremonial.':'Baked cheesecake with ceremonial matcha.','Croissant con pavo, tocino, queso americano, aguacate y huevo.':'Croissant with turkey, bacon, American cheese, avocado and egg.',
'4 hotcakes esponjosos con arroz con leche y crema de horchata.':'4 fluffy hotcakes with Mexican rice pudding and horchata cream (sweet rice and cinnamon).',
/* despegue */
'Bienvenido a bordo':'Welcome aboard','Destino sorpresa':'Surprise destination','puerta':'gate','Abrocha tu cinturón':'Fasten your seat belt','Ir al menú':'See menu','Activar sonido':'Turn sound on','Quitar sonido':'Turn sound off'};
/* Notas chiquitas bajo un título, solo en inglés */
const NOTAS={'Molletes':'Mexican open-faced toasts'};
const REGLAS=[[/^Tu bebida de (.+)$/,c=>`Your ${c} drink`],[/^Tu antojo de (.+)$/,c=>`Your ${c} treat`],[/^Descubre tu bebida especial de (.+)$/,c=>`Discover your special ${c} drink`],[/^Descubre tu antojo especial de (.+)$/,c=>`Discover your special ${c} treat`],[/^Tu vuelo a (.+)$/,c=>`Your flight to ${c}`],[/^Pregunta (\d+) de (\d+)$/,(a,b)=>`Question ${a} of ${b}`]];

let L;const g=k=>{try{return localStorage.getItem(k)}catch(e){return null}};
const p=new URLSearchParams(location.search).get('lang');
L=/^(es|en)$/.test(p||'')?p:/^(es|en)$/.test(g('akx-idioma')||'')?g('akx-idioma'):/^es/i.test((navigator.languages&&navigator.languages[0])||navigator.language||'es')?'es':'en';
const PASE=/^(\.?\/?img\/pase-(?:sicilia|nyc|seul|chamonix|belgica))\.webp$/; // estos pases tienen versión -en
function T(s){
  if(L==='es'||!s)return s;const m=/^(\s*)([\s\S]*?)(\s*)$/.exec(s),k=m[2].replace(/\s+/g,' ');
  let r=PASE.test(k)?k.replace(PASE,'$1-en.webp'):Object.hasOwn(TEXTO,k)?TEXTO[k]:Object.hasOwn(NOMBRES,k)?NOMBRES[k]:null;
  if(r==null)for(const [e,f] of REGLAS){const q=e.exec(k);if(q){r=f(...q.slice(1).map(c=>TEXTO[c]||c));break}}
  return r==null?s:m[1]+r+m[3];
}
window.AKX_T=T;window.AKX_IDIOMA=()=>L;

/* Traduce lo que pinta el menú. Guarda el original para poder regresar. */
const ES=new WeakMap(),AT=['alt','aria-label','src'];
function nodo(n){
  const e=n.parentElement;if(!e||/^(SCRIPT|STYLE|TEMPLATE)$/.test(e.tagName)||e.closest('#akx-idioma'))return;
  const o=ES.get(n);if(!o||n.data!==o.en)ES.set(n,{es:n.data});
  const r=ES.get(n),t=T(r.es);r.en=t;if(n.data!==t)n.data=t;
  const k=r.es.trim(),sub=L==='en'&&(Object.hasOwn(NOMBRES,k)?k:/^H[23]$/.test(e.tagName)&&NOTAS[k]);
  if(sub)e.dataset.sub=sub;else if(e.dataset.sub)delete e.dataset.sub;
}
function attrs(e){for(const a of AT){if(!e.hasAttribute(a))continue;const v=e.getAttribute(a);let m=ES.get(e);if(!m)ES.set(e,m={});let o=m[a];if(!o||v!==o.en)m[a]=o={es:v};const t=T(o.es);o.en=t;if(v!==t)e.setAttribute(a,t)}}
function todo(r){
  if(r.nodeType===3)return nodo(r);if(r.nodeType!==1)return;if(r.id==='akx-idioma'||r.id==='vj')return;
  attrs(r);const w=document.createTreeWalker(r,NodeFilter.SHOW_TEXT|NodeFilter.SHOW_ELEMENT);while(w.nextNode()){const n=w.currentNode;n.nodeType===3?nodo(n):attrs(n)}
}
function pinta(){
  document.documentElement.lang=L==='es'?'es-MX':'en';document.title=L==='es'?'Menú Akymbo Café':'Akymbo Café Menu';
  const b=document.getElementById('akx-idioma');if(b){b.setAttribute('aria-label',L==='es'?'View menu in English':'Ver menú en español');b.lang=L==='es'?'en':'es';b.dataset.l=L}
}
function inicia(){
  const s=document.createElement('style');s.textContent=`#akx-idioma{position:absolute;z-index:40;top:12px;right:calc(50% - min(50vw,220px) + 8px);display:flex;align-items:center;min-height:44px;padding:0 6px;border:0;background:none;cursor:pointer;-webkit-tap-highlight-color:transparent}
#akx-idioma span{font:700 12px/1 Poppins,sans-serif;color:#2741CF;background:#E6F3FF;padding:7px 8px}#akx-idioma span:first-child{border-radius:99px 0 0 99px;padding-left:10px}#akx-idioma span:last-child{border-radius:0 99px 99px 0;padding-right:10px}
#akx-idioma[data-l=es] span:first-child,#akx-idioma[data-l=en] span:last-child{background:#2741CF;color:#fff}
[data-sub]{flex-direction:column}[data-sub]::after{content:attr(data-sub);display:block;font:500 12px/1.3 Poppins,sans-serif;letter-spacing:normal;text-transform:none;color:#5B6885;margin-top:3px}`;document.head.append(s);
  const b=document.createElement('button');b.id='akx-idioma';b.type='button';b.innerHTML='<span>ES</span><span>EN</span>';
  b.onclick=()=>{L=L==='es'?'en':'es';try{localStorage.setItem('akx-idioma',L)}catch(e){}pinta();todo(document.body)};
  document.body.append(b);pinta();todo(document.body);
  new MutationObserver(ms=>{if(!document.body.contains(b))document.body.append(b);for(const m of ms){if(m.type==='childList')m.addedNodes.forEach(todo);else if(m.type==='characterData')nodo(m.target);else if(m.target.id!=='akx-idioma')attrs(m.target)}}).observe(document.body,{childList:true,subtree:true,characterData:true,attributes:true,attributeFilter:AT});
}
document.body?inicia():document.addEventListener('DOMContentLoaded',inicia);
})();
