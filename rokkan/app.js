{
const $=i=>document.getElementById(i);
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const RM=matchMedia('(prefers-reduced-motion: reduce)').matches;

/* ---------- datos ---------- */
const SUC=[
  {id:'coyoacan',n:'Coyoacán',tag:'La más nueva · terraza',dir:'Av. Miguel Ángel de Quevedo 600, Santa Catarina, Coyoacán',rate:'4.8 en Google',tel:'56 3542 2435',wa:'525635422435',
   h:[['Dom a jue','1:30 – 9:30 pm',[0,1,2,3,4]],['Vie y sáb','1:30 – 10:00 pm',[5,6]]],sch:{0:[810,1290],1:[810,1290],2:[810,1290],3:[810,1290],4:[810,1290],5:[810,1320],6:[810,1320]},
   map:'https://www.google.com/maps/search/?api=1&query=Rokkan+cocina+japonesa&query_place_id=ChIJa3T2p0P_0YUR5ySyIJXEUIk',dom:''},
  {id:'coapa',n:'Coapa',tag:'La original · con jardín',dir:'Prol. División del Norte 4215, Prados Coapa 2ª Secc., Tlalpan',rate:'4.8 en Google · 807 reseñas',tel:'55 5554 8850',wa:'525634569795',
   h:[['Lun a sáb','2:00 – 9:30 pm',[1,2,3,4,5,6]],['Domingo','2:00 – 8:30 pm',[0]]],sch:{0:[840,1230],1:[840,1290],2:[840,1290],3:[840,1290],4:[840,1290],5:[840,1290],6:[840,1290]},
   map:'https://www.google.com/maps/search/?api=1&query=Rokkan+cocina+japonesa&query_place_id=ChIJc3cuzF8BzoURqI4Ql9JITsI',dom:'https://www.maspedidos.menu/rokkan/rokkan'},
  {id:'delvalle',n:'Del Valle',tag:'Benito Juárez',dir:'San Lorenzo 177, Tlacoquemécatl del Valle, Benito Juárez',rate:'4.8 en Google · 307 reseñas',tel:'56 3457 0735',wa:'525634570735',
   h:[['Dom a mié','1:30 – 9:00 pm',[0,1,2,3]],['Jue a sáb','1:30 – 10:00 pm',[4,5,6]]],sch:{0:[810,1260],1:[810,1260],2:[810,1260],3:[810,1260],4:[810,1320],5:[810,1320],6:[810,1320]},
   map:'https://www.google.com/maps/search/?api=1&query=Rokkan+cocina+japonesa&query_place_id=ChIJfbQ9YgD_0YURSDSCSrZ8YLc',dom:'https://www.maspedidos.menu/rokkan/delvalle'}
];

const FIRMA=[
  ['Ramen','$209','Caldo del sabor que elija, fideos, chashu, naruto, nitamago, elote, negi y rayu.'],
  ['Tan Tan men · Spicy','$209','Caldo picante, brisket de res, huevo, cebollín, ajonjolí y jalapeño.'],
  ['Rokkan roll','$159','Queso crema y pepino; por fuera atún, salmón, mango, aguacate y salsa de tamarindo.'],
  ['Dragon','$149','Spicy tuna y pepino, cubierto de salmón, aguacate y salsa de anguila.'],
  ['Chirashi','$299','300 g de arroz sushi con atún, salmón, pulpo, camarón, tamago, kanikama y masago.'],
  ['Gyozas','$99','4 piezas de cerdo con salsa de chile dulce.']
];

const CARTA=[
 ['Ramen y fideos','ラーメン',[
  ['Ramen','$209','Caldo base del sabor que elija, fideos, chashu (cerdo), naruto, nitamago, elote, negi y rayu.','Elija: Tonkotsu (cerdo), Shoyu (soya), Miso, Tori (pollo)'],
  ['Tori (pollo)','$199','Ramen con caldo base sabor pollo.'],
  ['Tan Tan men · Spicy','$209','Caldo picante, brisket de res, huevo, cebollín, ajonjolí y jalapeño.'],
  ['Tan Tan men · Cremoso','$209','Caldo cremoso, brisket de res, huevo, cebollín, espinaca y elote.'],
  ['Aburasoba','$249','Fideos salteados en salsa de la casa con chashu, negi, ajonjolí, tamago, moyashi y rayu.'],
  ['Salad Ramen','$159','Ramen frío con lechuga, zanahoria, cherry, elote, papa frita y vinagreta de la casa.'],
  ['Udon','$169','Caldo de soya con shiitake, zanahoria, naruto, wakame, kakiage y 3 camarones tempura.'],
  ['Udon Spicy','$199','Udon con zanahoria, col, cebolla, champiñón y sirloin en salsa especial.']]],
 ['Makis','巻き寿司',[
  ['Rokkan roll','$159','Dentro: queso crema y pepino. Fuera: atún, salmón, mango, aguacate y salsa de tamarindo.'],
  ['California Kani','$109','Surimi, pepino y aguacate, con ajonjolí.'],
  ['California eby','$129','Camarón, pepino y aguacate, con ajonjolí.'],
  ['California especial','$149','Camarón, surimi, pepino y aguacate, con masago.'],
  ['Philadelphia','$129','Salmón fresco, queso crema y aguacate, con ajonjolí.'],
  ['Philadelphia especial','$149','Salmón fresco, queso crema y aguacate, con masago.'],
  ['Futo maki','$129','Tamago, kampyo, shiitake y zanahoria dulce, envuelto en nori.'],
  ['Dinamita','$119','Surimi, queso crema y aguacate, en tempura.'],
  ['Tampico roll','$109','Aguacate por dentro; pasta tampico y ajonjolí por fuera.'],
  ['Tampico especial','$139','Camarón tempura, tampico y aguacate, con masago.'],
  ['Kakiage maki','$109','Surimi, queso crema y aguacate, con kakiage y salsa de anguila.'],
  ['Tuna maki','$149','Pepino y aguacate, cubierto de atún y aderezo de jalapeño.'],
  ['Nevado roll','$149','Camarón tempura y aguacate, cubierto de queso crema y masago.'],
  ['Shaggy dog','$149','Camarón tempura y pepino, con kanikama y mayonesa spicy.'],
  ['Katsu roll','$139','Cerdo empanizado y queso crema, con mango y salsa tonkatsu.'],
  ['Samurai','$129','Surimi empanizado, queso crema y pepino, con mango, aguacate y salsa spicy.'],
  ['Sakana fry','$119','Pescado empanizado y aguacate, con masago.'],
  ['Midori','$149','Atún spicy y aguacate, cubierto de wakame.'],
  ['Nikku maki','$149','Queso manchego y sirloin, empanizado con aderezo de jalapeño.'],
  ['Unagi maki','$199','Pepino y queso crema, cubierto de anguila, aguacate y salsa de anguila.'],
  ['Alaska','$129','Aguacate y pepino, con ensalada de kanikama y ajonjolí.'],
  ['Dragon','$149','Spicy tuna y pepino, cubierto de salmón, aguacate y salsa de anguila.']]],
 ['Sushi tradicional','寿司',[
  ['Nigiri','$79 – $149','2 piezas.',[['Tamago','$79'],['Kanikama','$89'],['Atún','$99'],['Camarón','$99'],['Salmón','$109'],['Masago','$109'],['Pulpo','$119'],['Anguila','$139'],['Hamachi','$149']]],
  ['Temaki','$89 – $172','1 pieza.',[['Tamago','$89'],['Kanikama','$99'],['Atún','$109'],['Camarón','$109'],['Salmón','$119'],['Masago','$119'],['Pulpo','$129'],['Anguila','$149'],['Hamachi','$172']]],
  ['Sashimi corte delgado','$149 – $299','100 g.',[['Atún','$149'],['Salmón','$159'],['Pulpo','$299']]],
  ['Sashimi corte grueso','$189 – $209','140 g.',[['Atún','$189'],['Salmón','$209']]],
  ['Tekka maki','$100','Rollo tradicional de atún.'],
  ['Kappa maki','$76','Rollo tradicional de pepino.'],
  ['Chirashi','$299','300 g de arroz sushi con atún, salmón, pulpo, camarón, tamago, kanikama, masago y salsa de la casa.'],
  ['Nigiri de atún aleta azul','$202','3 piezas.','Elija: Akami, Chutoro, Otoro']]],
 ['Entradas y sopas','前菜',[
  ['Edamame Rokkan','$89','120 g salteados en salsa de la casa, ligeramente picantes.'],
  ['Gyozas','$99','4 piezas de cerdo con salsa de chile dulce.'],
  ['Baby squid','$109','Calamar relleno de surimi en salsa de anguila.'],
  ['Yakitori','$99','2 brochetas de pollo, pimiento y cebolla en teriyaki.'],
  ['Happy boru','$89','2 esferas de tampico y queso crema, fritas, con tonkatsu.'],
  ['Rollo primavera','$79','2 piezas de vegetales con chile dulce.'],
  ['Kushiage','$69 – $79','Brocheta empanizada, 2 piezas.',[['Queso gouda','$69'],['Plátano','$69'],['Plátano con gouda','$69'],['Camarón con queso crema','$79'],['Salmón con queso crema','$79'],['Kanikama con queso crema','$79']]],
  ['Misoshiru','$69','Dashi y miso con tofu, wakame y cebollín.'],
  ['Misoshiru de mariscos','$99','Camarón, pescado, pulpo, almeja, kanikama, harusame y rayu.']]],
 ['Platos fuertes','主菜',[
  ['Teppanyaki','$189 – $229','A la plancha con calabaza, champiñón, brócoli, camote, cebolla, moyashi y morrón.',[['Pollo','$189'],['Sirloin','$209'],['Camarón','$209'],['Mar y tierra','$209'],['Salmón','$229']]],
  ['Tempura de vegetales','$109','2 piezas de cada vegetal.'],
  ['Tempura mixto','$179','Pescado, camarón, kakiage y vegetales.'],
  ['Tempura eby','$209','Kakiage y 5 camarones.'],
  ['Curry japonés','$149','Con arroz al vapor, papa y zanahoria.','Elija: Tori (pollo empanizado), Ton (cerdo empanizado)'],
  ['Domburi','$129 – $209','Tazón de arroz frito con verdura o arroz al vapor en teriyaki.',[['Pollo','$129'],['Sirloin','$179'],['Camarón','$189'],['Salmón','$209']]],
  ['Sando Pork Katsu','$149','Pan brioche con cerdo empanizado, col y aderezo tonkatsu.']]],
 ['Arroces y ensaladas','ご飯',[
  ['Yakimeshi','$79','Arroz frito con vegetales.'],
  ['Yakimeshi tori','$89','Con pollo.'],
  ['Yakimeshi gyu','$99','Con sirloin.'],
  ['Yakimeshi eby','$99','Con camarón.'],
  ['Yakimeshi mixto','$109','Camarón, res y pollo.'],
  ['Yakimeshi kurumi','$109','Con nueces.'],
  ['Yakimeshi kuro','$159','Con calamar y su tinta.'],
  ['Gohan','$69','Arroz al vapor.'],
  ['Gohan con furikake','$99','Salmón o camarón.','Elija: Salmón, Camarón'],
  ['Sunomono kyuri','$69','Harusame, pepino, vinagreta de arroz y ajonjolí.'],
  ['Sunomono especial','$99','Con pulpo, camarón y kanikama.'],
  ['Yasai','$129','Camarón y pescado empanizado sobre lechugas y verduras.']]],
 ['Postres','デザート',[
  ['Mochi','$109','2 piezas.','Elija 2: Fresa, Chocolate, Matcha, Mango'],
  ['Tempura helado','$89','Choux relleno de helado de vainilla, capeado.','Elija: Chocolate, Cajeta, Frutos rojos'],
  ['Camelado','$99','Gelatina de café, helado de vainilla y crema de kahlúa.'],
  ['Gyozas dulces','$89','3 piezas.']]],
 ['Bebidas','飲み物',[
  ['Calpis natural','$69','La bebida de la casa.','Elija: Natural, Mineral'],
  ['Calpis con fruta','$79','Natural o mineral.','Elija: Mango, Fresa'],
  ['Ramune','$98','200 ml, varios sabores.'],
  ['Limonada','$49','350 ml.','Elija: Natural, Mineral'],
  ['Naranjada','$49','350 ml.','Elija: Natural, Mineral'],
  ['Agua de frutas de temporada','$49','Elija: Fresa, Kiwi, Mango, Manzana, Pepino con limón.']]]
];

/* ---------- hora de la CDMX ---------- */
const DN={Sun:0,Mon:1,Tue:2,Wed:3,Thu:4,Fri:5,Sat:6};
const cdmx=()=>{
  const p={};
  for(const x of new Intl.DateTimeFormat('en-US',{timeZone:'America/Mexico_City',weekday:'short',year:'numeric',month:'2-digit',day:'2-digit',hour:'2-digit',minute:'2-digit',hourCycle:'h23'}).formatToParts(new Date()))p[x.type]=x.value;
  return {d:DN[p.weekday],m:(+p.hour%24)*60+(+p.minute),iso:`${p.year}-${p.month}-${p.day}`};
};
const fmtH=m=>{let h=Math.floor(m/60),mm=m%60,ap=h>=12?'pm':'am';h=h%12||12;return `${h}:${String(mm).padStart(2,'0')} ${ap}`;};
const estado=s=>{
  const n=cdmx(),[a,b]=s.sch[n.d];
  if(n.m>=a&&n.m<b)return {on:true,t:`Abierto ahora · cierra a las ${fmtH(b)}`};
  if(n.m<a)return {on:false,t:`Cerrado · abre hoy a las ${fmtH(a)}`};
  return {on:false,t:`Cerrado · abre mañana a las ${fmtH(s.sch[(n.d+1)%7][0])}`};
};

/* ---------- inicio ---------- */
$('platos').innerHTML=FIRMA.map(([n,p,d])=>`<div class="plato"><div class="nl"><h3>${esc(n)}</h3><span class="dots"></span><span class="pr">${esc(p)}</span></div><p>${esc(d)}</p></div>`).join('');
const pintaCasas=()=>{
  const hoy=cdmx().d;
  $('casas').innerHTML=SUC.map(s=>{const e=estado(s);return `<article class="casa-s"><span class="tag">${esc(s.tag)}</span><h3>${esc(s.n)}</h3><p class="st"><span class="dot${e.on?' on':''}"></span>${esc(e.t)}</p><p class="dir">${esc(s.dir)}, CDMX</p><p class="rate">★ ${esc(s.rate)}</p><dl class="horas">${s.h.map(([d,h,ds])=>`<div${ds.includes(hoy)?' class="hoy"':''}><dt>${esc(d)}</dt><dd>${esc(h)}</dd></div>`).join('')}</dl><p class="tel"><a href="tel:+52${s.tel.replace(/\s/g,'')}">${esc(s.tel)}</a></p><div class="acc"><a href="#reservar" data-suc="${s.id}">Reservar aquí</a><a href="${esc(s.map)}">Cómo llegar</a>${s.dom?`<a href="${esc(s.dom)}">Pedir a domicilio</a>`:''}</div></article>`;}).join('');
  const ab=SUC.filter(s=>estado(s).on).length;
  $('hoyres').innerHTML=ab?`<span class="dot on"></span>${ab===3?'Las tres sucursales están abiertas ahora':ab+' de 3 sucursales abiertas ahora'}`:`<span class="dot"></span>Ahora estamos cerrados · reserve para su próxima visita`;
};
pintaCasas();
setInterval(pintaCasas,60000);
$('ftel').innerHTML=SUC.map(s=>`<li>${esc(s.n)} · ${esc(s.tel)}</li>`).join('');

/* ---------- dentro del plato ---------- */
const Y0=430,CX=200;
let seed=7;
const rnd=()=>(seed=(seed*9301+49297)%233280)/233280;
const E=(rx,ry,fill,st,sw,dx=0,dy=0)=>`<ellipse cx="${CX+dx}" cy="${Y0+dy}" rx="${rx}" ry="${ry}" fill="${fill}"${st?` stroke="${st}" stroke-width="${sw||1}"`:''}/>`;
const scatter=(n,rx,ry,f,ox=0)=>{let o='';for(let i=0;i<n;i++){const a=rnd()*Math.PI*2,r=Math.sqrt(rnd());o+=f(ox+Math.cos(a)*r*rx,Math.sin(a)*r*ry);}return o;};
const D={
  caldo:()=>E(118,24,'url(#gCaldo)','#f2c879',1)+E(84,14,'rgba(255,240,200,.16)'),
  fideos:()=>{let o='';for(let k=-4;k<=4;k++){const yy=k*4.4,w=Math.round(100*Math.sqrt(1-(yy/22)**2)/14)*14;let d=`M${CX-w},${Y0+yy}`;for(let x=-w;x<w;x+=14)d+=` q7,${k%2?-5:5} 14,0`;o+=`<path d="${d}" fill="none" stroke="#f3dc9b" stroke-width="3" stroke-linecap="round"/>`;}return o;},
  chashu:()=>[[-40,-2],[30,4]].map(([x,y])=>E(46,15,'#7b3f22','#c27a4b',2,x,y)+`<path d="M${CX+x-30},${Y0+y} q30,-7 60,0" stroke="#e0a774" stroke-width="2" fill="none" opacity=".7"/>`).join(''),
  huevo:()=>[[-55,-4],[55,2]].map(([x,y])=>E(26,12,'#f7f1e4','#fff',1,x,y)+E(13,6.5,'#f0a227',0,0,x,y)).join(''),
  naruto:()=>E(24,9,'#fbf6ee','#f4c3cf',1,10,-2)+`<path d="M${CX+2},${Y0-2} q8,-6 16,0 q-6,5 -12,0 q4,-3 7,0" stroke="#e86a8d" stroke-width="2.2" fill="none"/>`,
  elote:()=>scatter(22,40,10,(x,y)=>`<rect x="${(CX+x-4).toFixed(1)}" y="${(Y0+y-3.5).toFixed(1)}" width="8" height="7" rx="2.5" fill="#f5c542" stroke="#d99d1c" stroke-width=".6"/>`,-60),
  negi:()=>scatter(16,90,17,(x,y)=>`<ellipse cx="${(CX+x).toFixed(1)}" cy="${(Y0+y).toFixed(1)}" rx="5" ry="2.6" fill="none" stroke="#8cc56b" stroke-width="2"/>`),
  rayu:()=>scatter(14,95,18,(x,y)=>`<ellipse cx="${(CX+x).toFixed(1)}" cy="${(Y0+y).toFixed(1)}" rx="4" ry="2" fill="#e0412b"/>`)+`<path d="M${CX-30},${Y0-6} c20,-12 30,8 52,-4 c12,-6 20,4 30,0" stroke="#e0412b" stroke-width="1.4" fill="none"/>`,
  arroz:()=>E(112,23,'#f4f0e8','#fff',1)+scatter(60,100,19,(x,y)=>`<ellipse cx="${(CX+x).toFixed(1)}" cy="${(Y0+y).toFixed(1)}" rx="2.8" ry="1.3" fill="#dcd5c8"/>`),
  atun:()=>[[-60,0],[-25,6],[10,-2]].map(([x,y])=>E(26,10,'#b52a38','#d8505c',1.2,x,y)).join(''),
  salmon:()=>[[30,-6],[62,4],[-5,10]].map(([x,y])=>E(26,10,'#f08a4b','#ffb07a',1.2,x,y)+`<path d="M${CX+x-18},${Y0+y-2} l36,3 M${CX+x-16},${Y0+y+3} l30,2" stroke="#fde0c8" stroke-width="1.4"/>`).join(''),
  pulpo:()=>[[-70,-10],[78,-8]].map(([x,y])=>E(22,9,'#f6ebe6','#8e2f45',4,x,y)+E(4,2,'#8e2f45',0,0,x-8,y)+E(4,2,'#8e2f45',0,0,x+8,y)).join(''),
  camaron:()=>[[-30,-6],[40,6]].map(([x,y])=>`<path d="M${CX+x-22},${Y0+y} a22,12 0 1,1 30,8" fill="none" stroke="#f5874f" stroke-width="9" stroke-linecap="round"/><path d="M${CX+x-22},${Y0+y} a22,12 0 1,1 30,8" fill="none" stroke="#fff2e6" stroke-width="2" stroke-dasharray="3 6"/>`).join(''),
  tamago:()=>[[-82,8],[84,10]].map(([x,y])=>`<rect x="${CX+x-16}" y="${Y0+y-7}" width="32" height="14" rx="2" fill="#f6cf4a" stroke="#e0a91f"/>`).join(''),
  kani:()=>[[-10,-8],[20,8]].map(([x,y])=>`<rect x="${CX+x-30}" y="${Y0+y-4}" width="60" height="8" rx="4" fill="#fbf4ee"/><rect x="${CX+x-30}" y="${Y0+y-4}" width="60" height="3.5" rx="1.75" fill="#e2453a"/>`).join(''),
  masago:()=>scatter(70,26,8,(x,y)=>`<circle cx="${(CX+x).toFixed(1)}" cy="${(Y0+y).toFixed(1)}" r="1.9" fill="#ff7a1f"/>`,5),
  salsa:()=>`<path d="M${CX-90},${Y0-4} c20,-14 30,12 50,0 s30,-12 50,0 s30,12 50,0 s25,-10 30,-2" stroke="#6a3519" stroke-width="3.2" fill="none" stroke-linecap="round"/>`,
  nori:()=>`<rect x="${CX-46}" y="${Y0-30}" width="92" height="56" rx="44" ry="26" fill="#f6f2ea" stroke="#1c2a1f" stroke-width="7"/>`+scatter(40,36,18,(x,y)=>`<ellipse cx="${(CX+x).toFixed(1)}" cy="${(Y0-2+y).toFixed(1)}" rx="2.6" ry="1.2" fill="#ddd5c6"/>`),
  pepino:()=>[[-14,-4],[14,4]].map(([x,y])=>`<rect x="${CX+x-36}" y="${Y0+y-5}" width="72" height="10" rx="5" fill="#9fd07d" stroke="#3f7a3a" stroke-width="2"/>`).join(''),
  queso:()=>`<rect x="${CX-42}" y="${Y0-8}" width="84" height="16" rx="5" fill="#fffdf6" stroke="#e8e1d1"/>`,
  aguacate:()=>`<path d="M${CX-80},${Y0+6} c30,-26 130,-26 160,0 c-30,10 -130,10 -160,0z" fill="#b6d36a" stroke="#4f7d2b" stroke-width="3"/>`,
  mango:()=>`<path d="M${CX-76},${Y0+4} c30,-22 122,-22 152,0 c-30,9 -122,9 -152,0z" fill="#f7b733" stroke="#e5951a" stroke-width="1.5"/>`,
  salmonR:()=>`<path d="M${CX-74},${Y0+4} c30,-22 118,-22 148,0 c-30,9 -118,9 -148,0z" fill="#f08a4b"/>`+[-40,-10,20,48].map(x=>`<path d="M${CX+x},${Y0-10} l10,16" stroke="#fde0c8" stroke-width="1.6"/>`).join(''),
  atunR:()=>`<path d="M${CX-70},${Y0+4} c30,-21 110,-21 140,0 c-30,9 -110,9 -140,0z" fill="#b52a38" stroke="#d8505c" stroke-width="1"/>`
};
const tazon=`<path d="M58,${Y0} C58,${Y0+92} 120,${Y0+128} 200,${Y0+128} C280,${Y0+128} 342,${Y0+92} 342,${Y0}" fill="#16130f" stroke="rgba(242,236,226,.45)" stroke-width="1.2"/><path d="M80,${Y0+40} C110,${Y0+96} 290,${Y0+96} 320,${Y0+40}" fill="none" stroke="rgba(226,88,58,.55)" stroke-width="1"/><ellipse cx="200" cy="${Y0+134}" rx="54" ry="9" fill="#100e0c" stroke="rgba(242,236,226,.3)"/>`+E(142,30,'#0f0d0b','rgba(242,236,226,.6)',1.2);
const plato=`<path d="M40,${Y0+16} L360,${Y0+16} L384,${Y0+52} L16,${Y0+52} Z" fill="#26231f" stroke="rgba(242,236,226,.4)"/><path d="M16,${Y0+52} L384,${Y0+52} L384,${Y0+60} L16,${Y0+60} Z" fill="#141210"/>`;
const PLATOS=[
  {n:'Ramen',p:'$209',d:'Caldo del sabor que elija, fideos, chashu, naruto, nitamago, elote, negi y rayu.',base:tazon,ly:[['caldo','Caldo lento'],['fideos','Fideos'],['chashu','Chashu de cerdo'],['huevo','Nitamago'],['naruto','Naruto'],['elote','Elote'],['negi','Negi'],['rayu','Rayu']]},
  {n:'Rokkan roll',p:'$159',d:'Queso crema y pepino por dentro; atún, salmón, mango, aguacate y salsa de tamarindo por fuera.',base:plato,ly:[['nori','Arroz y nori'],['pepino','Pepino'],['queso','Queso crema'],['aguacate','Aguacate'],['mango','Mango'],['salmonR','Salmón'],['atunR','Atún'],['salsa','Salsa de tamarindo']]},
  {n:'Chirashi',p:'$299',d:'300 g de arroz sushi con atún, salmón, pulpo, camarón, tamago, kanikama, masago y salsa de la casa.',base:tazon,ly:[['arroz','Arroz sushi'],['atun','Atún'],['salmon','Salmón'],['pulpo','Pulpo'],['camaron','Camarón'],['tamago','Tamago'],['kani','Kanikama'],['masago','Masago'],['salsa','Salsa de la casa']]}
];
const RX={caldo:118,fideos:100,chashu:86,huevo:81,naruto:34,elote:100,negi:95,rayu:100,arroz:112,atun:86,salmon:88,pulpo:100,camaron:72,tamago:100,kani:52,masago:31,salsa:100,nori:50,pepino:50,queso:42,aguacate:80,mango:76,salmonR:74,atunR:70};
let abierto=false;
const dibuja=i=>{
  seed=7+i;
  const P=PLATOS[i],n=P.ly.length,gap=Math.min(48,350/(n-1));
  let g='',l='';
  P.ly.forEach(([k,nom],j)=>{
    const dy=j?-Math.round(j*gap)-14:0,y=Y0+dy;
    g+=`<g class="ly" style="--i:${j};--dy:${dy}px">${D[k]()}</g>`;
    const x1=CX+(RX[k]||90)+10;
    l+=`<g class="lb" style="--i:${j}"><line x1="${x1}" y1="${y}" x2="366" y2="${y}"/><circle cx="${x1}" cy="${y}" r="2.6"/><text class="n" x="374" y="${y-9}">${String(j+1).padStart(2,'0')}</text><text x="374" y="${y+13}">${esc(nom)}</text></g>`;
  });
  $('stage').innerHTML=`<svg viewBox="0 0 560 620" aria-hidden="true"><defs><radialGradient id="gCaldo" cx=".45" cy=".4" r=".7"><stop offset="0" stop-color="#f3c776"/><stop offset="1" stop-color="#b9772f"/></radialGradient></defs>${P.base}${g}${l}</svg><span class="hint" id="hint"></span>`;
  $('stage').setAttribute('aria-label',`${P.n}: ${P.ly.map(x=>x[1]).join(', ')}`);
  $('dinfo').innerHTML=`<div class="nl"><h3>${esc(P.n)}</h3><span class="dots"></span><span class="pr">${esc(P.p)}</span></div><p>${esc(P.d)}</p><div class="dacc"><a class="btn" href="#carta">Ver en la carta</a><button class="btn" type="button" id="armar">Separar ingredientes</button></div>`;
  $('armar').addEventListener('click',()=>toggle());
  [...$('dtabs').children].forEach((b,j)=>{b.classList.toggle('on',j===i);b.setAttribute('aria-pressed',j===i);});
};
const toggle=v=>{
  abierto=v===undefined?!abierto:v;
  $('stage').classList.toggle('open',abierto);
  const a=$('armar');if(a)a.textContent=abierto?'Armar el plato':'Separar ingredientes';
  const h=$('hint');if(h)h.textContent=abierto?'Toque para armar':'Toque para separar';
};
$('dtabs').innerHTML=PLATOS.map((p,i)=>`<button type="button" data-i="${i}">${esc(p.n)}</button>`).join('');
let visto=false;
$('dtabs').addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;visto=true;dibuja(+b.dataset.i);toggle(false);requestAnimationFrame(()=>requestAnimationFrame(()=>setTimeout(()=>toggle(true),RM?0:120)));});
$('stage').addEventListener('click',()=>{visto=true;toggle();});
dibuja(0);toggle(false);
const stObs=new IntersectionObserver(es=>{for(const en of es)if(en.isIntersecting&&!visto){visto=true;setTimeout(()=>toggle(true),RM?0:400);stObs.disconnect();}},{threshold:.45});
stObs.observe($('stage'));

/* ---------- carta ---------- */
const sinAc=s=>s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'');
const favs=new Set(FIRMA.map(f=>f[0]));
const hot=t=>/spicy|picante|rayu|jalape/i.test(t);
const opt=o=>!o?'':Array.isArray(o)?`<p class="op">${o.map(([a,b])=>`${esc(a)} <b>${esc(b)}</b>`).join(' &nbsp;·&nbsp; ')}</p>`:`<p class="op">${esc(o)}</p>`;
$('tabs').innerHTML=CARTA.map(([n],i)=>`<button type="button" data-c="${i}">${esc(n)}</button>`).join('');
$('cats').innerHTML=CARTA.map(([n,jp,its],i)=>`<section class="cat" id="cat${i}"><div class="ch"><span class="jp">${esc(jp)}</span><h2>${esc(n)}</h2></div><div class="items">${its.map(([a,p,d,o])=>{const t=[a,d,Array.isArray(o)?o.map(x=>x[0]).join(' '):(o||'')].join(' ');return `<div class="it" data-t="${esc(sinAc(t))}"><div class="nl"><h3>${esc(a)}${favs.has(a)?'<span class="mk">Favorito</span>':''}${hot(a+' '+d)?'<span class="mk hot">Picante</span>':''}</h3><span class="dots"></span><span class="pr">${esc(p)}</span></div><p>${esc(d)}</p>${opt(o)}</div>`;}).join('')}</div></section>`).join('');
const cats=[...document.querySelectorAll('.cat')];
const tabBtns=[...document.querySelectorAll('#tabs button')];
const filtra=()=>{
  const q=sinAc($('q').value.trim());
  let total=0;
  cats.forEach(c=>{let k=0;c.querySelectorAll('.it').forEach(it=>{const ok=!q||it.dataset.t.includes(q);it.style.display=ok?'':'none';if(ok)k++;});c.style.display=k?'':'none';total+=k;});
  $('vacio').style.display=total?'none':'block';
};
$('q').addEventListener('input',filtra);
$('tabs').addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;if($('q').value){$('q').value='';filtra();}$('cat'+b.dataset.c).scrollIntoView({block:'start'});});
const spy=new IntersectionObserver(es=>{for(const en of es)if(en.isIntersecting){const i=cats.indexOf(en.target);tabBtns.forEach((b,j)=>b.classList.toggle('on',j===i));const b=tabBtns[i];if(b)b.parentElement.scrollTo({left:b.offsetLeft-24});}},{rootMargin:'-140px 0px -60% 0px'});
cats.forEach(c=>spy.observe(c));

/* ---------- menú y vistas ---------- */
const cierraMenu=()=>{document.body.classList.remove('mo');$('burger').setAttribute('aria-expanded','false');};
$('burger').addEventListener('click',()=>{const o=document.body.classList.toggle('mo');$('burger').setAttribute('aria-expanded',String(o));});
$('mmenu').addEventListener('click',e=>{if(e.target.closest('a'))cierraMenu();});
addEventListener('keydown',e=>{if(e.key==='Escape')cierraMenu();});
const route=()=>{
  cierraMenu();
  const h=location.hash.slice(1);
  const carta=h==='carta';
  document.body.classList.toggle('vc',carta);
  if(carta){window.scrollTo(0,0);return;}
  const el=h&&h!=='inicio'?document.getElementById(h):null;
  if(el)el.scrollIntoView({block:'start'});else window.scrollTo(0,0);
};
addEventListener('hashchange',route);
route();
$('up').addEventListener('click',()=>window.scrollTo({top:0,behavior:RM?'auto':'smooth'}));

/* ---------- aparición al bajar ---------- */
const rv=new IntersectionObserver(es=>{for(const en of es)if(en.isIntersecting){en.target.classList.add('in');rv.unobserve(en.target);}},{rootMargin:'0px 0px -8% 0px'});
document.querySelectorAll('.rv').forEach(el=>RM?el.classList.add('in'):rv.observe(el));

/* ---------- galería ---------- */
const strip=$('strip');
const step=d=>strip.scrollBy({left:d*strip.clientWidth*.8});
$('gprev').addEventListener('click',()=>step(-1));
$('gnext').addEventListener('click',()=>step(1));
strip.tabIndex=0;
strip.addEventListener('keydown',e=>{if(e.key==='ArrowRight')step(1);if(e.key==='ArrowLeft')step(-1);});

/* ---------- reservaciones ---------- */
const DIAS=['domingo','lunes','martes','miércoles','jueves','viernes','sábado'];
const MESES=['enero','febrero','marzo','abril','mayo','junio','julio','agosto','septiembre','octubre','noviembre','diciembre'];
const pDate=s=>{const [y,m,d]=s.split('-').map(Number);return new Date(y,m-1,d);};
const fDia=s=>{const d=pDate(s);return `${DIAS[d.getDay()]}, ${d.getDate()} de ${MESES[d.getMonth()]}`;};
const sucOpts=SUC.map(s=>`<option value="${s.id}">${esc(s.n)}</option>`).join('');
$('r-suc').innerHTML=sucOpts;
$('r-pers').innerHTML=Array.from({length:12},(_,i)=>`<option value="${i+1}"${i===1?' selected':''}>${i+1}</option>`).join('')+'<option value="Más de 12">Más de 12</option>';
const HOY=cdmx().iso;
$('r-dia').min=HOY;
if(!$('r-dia').value||$('r-dia').value<HOY)$('r-dia').value=HOY;
const suc=id=>SUC.find(s=>s.id===id)||SUC[0];
const horas=()=>{
  const sel=$('r-hora'),prev=sel.value,dv=$('r-dia').value||HOY,d=pDate(dv);
  const [a,b]=suc($('r-suc').value).sch[d.getDay()];
  const n=cdmx(),min=dv===n.iso?n.m+30:0;
  const out=[];for(let m=a;m<=b-30;m+=30)if(m>=min)out.push(fmtH(m));
  sel.innerHTML=out.length?out.map(h=>`<option>${h}</option>`).join(''):'<option value="">Sin horarios hoy, elija otro día</option>';
  if(out.includes(prev))sel.value=prev;
};
const linkRes=()=>{
  const s=suc($('r-suc').value),dv=$('r-dia').value;
  let t=`Hola, quiero reservar en Rokkan ${s.n}.\nNombre: ${$('r-nom').value.trim()}\nDía: ${dv?fDia(dv):''}\nHora: ${$('r-hora').value}\nPersonas: ${$('r-pers').value}`;
  const c=$('r-com').value.trim();if(c)t+=`\nComentarios: ${c}`;
  $('r-wa').href=`https://wa.me/${s.wa}?text=${encodeURIComponent(t)}`;
};
const updR=()=>{horas();linkRes();};
['r-suc','r-dia'].forEach(i=>$(i).addEventListener('change',updR));
['r-hora','r-pers','r-nom','r-com'].forEach(i=>{$(i).addEventListener('input',linkRes);$(i).addEventListener('change',linkRes);});
updR();
$('r-wa').addEventListener('click',e=>{
  let m='';
  if(!$('r-nom').value.trim())m='Escriba su nombre para enviar la reservación.';
  else if(!$('r-dia').value||$('r-dia').value<cdmx().iso)m='Elija una fecha de hoy en adelante.';
  else if(!$('r-hora').value)m='Ese día ya no hay horarios en esa sucursal. Elija otro día.';
  if(m){e.preventDefault();$('r-err').textContent=m;return;}
  $('r-err').textContent='';linkRes();
});
$('fres').addEventListener('submit',e=>e.preventDefault());

/* ---------- facturación ---------- */
const REG=[['601','General de Ley Personas Morales'],['603','Personas Morales con Fines no Lucrativos'],['605','Sueldos y Salarios'],['606','Arrendamiento'],['612','Personas Físicas con Actividades Empresariales y Profesionales'],['616','Sin obligaciones fiscales'],['621','Incorporación Fiscal'],['625','Plataformas Tecnológicas'],['626','Régimen Simplificado de Confianza']];
const USO=[['G03','Gastos en general'],['G01','Adquisición de mercancías'],['S01','Sin efectos fiscales'],['CP01','Pagos']];
$('f-suc').innerHTML=sucOpts;
$('f-reg').innerHTML='<option value="">Elija su régimen</option>'+REG.map(([c,t])=>`<option value="${c}">${c} · ${esc(t)}</option>`).join('');
$('f-uso').innerHTML=USO.map(([c,t])=>`<option value="${c}">${c} · ${esc(t)}</option>`).join('');
$('f-fecha').max=HOY;
if(!$('f-fecha').value)$('f-fecha').value=HOY;
const txt=sel=>{const o=sel.options[sel.selectedIndex];return o?o.text:'';};
const linkFac=()=>{
  const s=suc($('f-suc').value),fv=$('f-fecha').value;
  const tot=$('f-total').value.trim().replace(/^\$\s*/,'');
  let t=`Hola, quiero solicitar factura de mi consumo en Rokkan ${s.n}.\nFecha de consumo: ${fv?fDia(fv):''}\nTotal: $${tot}`;
  const fol=$('f-folio').value.trim();if(fol)t+=`\nFolio del ticket: ${fol}`;
  t+=`\nRFC: ${$('f-rfc').value.trim().toUpperCase()}\nNombre o razón social: ${$('f-razon').value.trim()}\nCódigo postal fiscal: ${$('f-cp').value.trim()}\nRégimen fiscal: ${$('f-reg').value?txt($('f-reg')):''}\nUso del CFDI: ${txt($('f-uso'))}\nCorreo: ${$('f-mail').value.trim()}\n\nAdjunto la foto de mi ticket.`;
  $('f-wa').href=`https://wa.me/${s.wa}?text=${encodeURIComponent(t)}`;
};
['f-suc','f-fecha','f-total','f-folio','f-rfc','f-razon','f-cp','f-reg','f-uso','f-mail'].forEach(i=>{$(i).addEventListener('input',linkFac);$(i).addEventListener('change',linkFac);});
linkFac();
$('f-wa').addEventListener('click',e=>{
  const chk=[
    ['f-total',v=>/^\$?\s*\d[\d,]*(\.\d{1,2})?$/.test(v),'Escriba el total de su ticket.'],
    ['f-rfc',v=>/^[A-ZÑ&]{3,4}\d{6}[A-Z0-9]{3}$/i.test(v),'Revise su RFC: son 12 o 13 caracteres, sin espacios ni guiones.'],
    ['f-cp',v=>/^\d{5}$/.test(v),'El código postal fiscal lleva 5 números.'],
    ['f-razon',v=>v.length>1,'Escriba su nombre o razón social.'],
    ['f-reg',v=>!!v,'Elija su régimen fiscal.'],
    ['f-mail',v=>/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v),'Escriba un correo válido para recibir su factura.']
  ];
  let m='';
  for(const [id,ok,msg] of chk){const el=$(id),bad=!ok(el.value.trim());el.classList.toggle('bad',bad);if(bad&&!m){m=msg;el.focus();}}
  if(!m&&(!$('f-fecha').value||$('f-fecha').value>cdmx().iso))m='Elija la fecha en que consumió.';
  if(m){e.preventDefault();$('f-err').textContent=m;return;}
  $('f-err').textContent='';linkFac();
});
$('ffac').addEventListener('submit',e=>e.preventDefault());

document.addEventListener('click',e=>{const a=e.target.closest('a[data-suc]');if(a){$('r-suc').value=a.dataset.suc;$('f-suc').value=a.dataset.suc;updR();linkFac();}});
}
