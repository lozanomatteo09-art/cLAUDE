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
document.body.insertAdjacentHTML('afterbegin',RK.defs());
const ITEMS=CARTA.flatMap(([cat,,its])=>its.map(([n,p,d,o])=>({n,p,d,o,cat})));
const OPS=it=>{if(Array.isArray(it.o))return it.o.map(x=>x[0]);const t=(typeof it.o==='string'?it.o:'')||(/Elija[^:]*:/.test(it.d)?it.d:'');const m=t.match(/Elija[^:]*:\s*(.+)$/);return m?m[1].replace(/\.$/,'').split(/,\s*/):[];};
const vOf=l=>l?l.split(' (')[0]:undefined;
const abre=(el,v)=>{el.classList.toggle('open',v);};
const anima=el=>{abre(el,false);requestAnimationFrame(()=>requestAnimationFrame(()=>setTimeout(()=>abre(el,true),RM?0:160)));};
let iH=0,visto=false;
const dibuja=i=>{
  iH=i;const [n,p,d]=FIRMA[i];
  $('stage').innerHTML=RK.svg(n)+'<span class="hint" id="hint"></span>';
  $('stage').setAttribute('aria-label',`${n}: ${RK.capas(n).join(', ')}`);
  $('dinfo').innerHTML=`<div class="nl"><h3>${esc(n)}</h3><span class="dots"></span><span class="pr">${esc(p)}</span></div><p>${esc(d)}</p><div class="dacc"><button class="btn" type="button" id="armar">Separar ingredientes</button><a class="btn" href="#carta">Ver la carta completa</a></div>`;
  $('armar').addEventListener('click',()=>{visto=true;toggle();});
  [...$('dtabs').children].forEach((b,j)=>{b.classList.toggle('on',j===i);b.setAttribute('aria-pressed',j===i);});
  txtA();
};
const txtA=()=>{const o=$('stage').classList.contains('open'),a=$('armar'),h=$('hint');if(a)a.textContent=o?'Armar el plato':'Separar ingredientes';if(h)h.textContent=o?'Toque para armar':'Toque para separar';};
const toggle=v=>{abre($('stage'),v===undefined?!$('stage').classList.contains('open'):v);txtA();};
$('dtabs').innerHTML=FIRMA.map(([n],i)=>`<button type="button" data-i="${i}">${esc(n.replace(' · Spicy',''))}</button>`).join('');
$('dtabs').addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;visto=true;dibuja(+b.dataset.i);anima($('stage'));setTimeout(txtA,RM?0:200);});
$('stage').addEventListener('click',()=>{visto=true;toggle();});
dibuja(0);
const stObs=new IntersectionObserver(es=>{for(const en of es)if(en.isIntersecting&&!visto){visto=true;setTimeout(()=>toggle(true),RM?0:350);stObs.disconnect();}},{threshold:.4});
stObs.observe($('stage'));

/* ventana "cómo se arma" */
let mI=0,mV,mFoco=null;
const pintaM=(i,v)=>{
  mI=(i+ITEMS.length)%ITEMS.length;const it=ITEMS[mI],ops=OPS(it);mV=v??ops[0];
  $('rkm-c').textContent=it.cat;$('rkm-t').textContent=it.n;$('rkm-p').textContent=it.p;
  $('rkm-d').textContent=it.d;
  $('rkm-op').innerHTML=ops.length>1?ops.map(o=>`<button type="button" class="${o===mV?'on':''}" data-v="${esc(o)}" aria-pressed="${o===mV}">${esc(o)}</button>`).join(''):'';
  $('rkm-s').innerHTML=RK.svg(it.n,vOf(mV));
  $('rkm-s').setAttribute('aria-label',`${it.n}: ${RK.capas(it.n,vOf(mV)).join(', ')}`);
  anima($('rkm-s'));$('rkm-arm').textContent='Armar el plato';
};
const abreM=(i,btn)=>{mFoco=btn||document.activeElement;const m=$('rkm');m.hidden=false;document.documentElement.classList.add('lock');pintaM(i);requestAnimationFrame(()=>m.classList.add('on'));$('rkm-x').focus();};
const cierraM=()=>{const m=$('rkm');if(m.hidden)return;m.classList.remove('on');document.documentElement.classList.remove('lock');setTimeout(()=>{m.hidden=true;$('rkm-s').innerHTML='';},RM?0:250);if(mFoco&&mFoco.focus)mFoco.focus();};
$('rkm-x').addEventListener('click',cierraM);
$('rkm').addEventListener('click',e=>{if(e.target===$('rkm'))cierraM();});
$('rkm-prev').addEventListener('click',()=>pintaM(mI-1));
$('rkm-next').addEventListener('click',()=>pintaM(mI+1));
$('rkm-arm').addEventListener('click',()=>{const s=$('rkm-s'),o=!s.classList.contains('open');abre(s,o);$('rkm-arm').textContent=o?'Armar el plato':'Separar ingredientes';});
$('rkm-s').addEventListener('click',()=>$('rkm-arm').click());
$('rkm-op').addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;pintaM(mI,b.dataset.v);const n=$('rkm-op').querySelector('.on');if(n)n.focus();});
addEventListener('keydown',e=>{if($('rkm').hidden)return;if(e.key==='Escape')cierraM();else if(e.key==='ArrowRight')pintaM(mI+1);else if(e.key==='ArrowLeft')pintaM(mI-1);else if(e.key==='Tab'){const f=[...$('rkm').querySelectorAll('button')].filter(b=>b.offsetParent);if(!f.length)return;const a=f[0],z=f[f.length-1];if(e.shiftKey&&document.activeElement===a){e.preventDefault();z.focus();}else if(!e.shiftKey&&document.activeElement===z){e.preventDefault();a.focus();}}});

/* ---------- carta ---------- */
const sinAc=s=>s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'');
const favs=new Set(FIRMA.map(f=>f[0]));
const hot=t=>/spicy|picante|rayu|jalape/i.test(t);
const opt=o=>!o?'':Array.isArray(o)?`<p class="op">${o.map(([a,b])=>`${esc(a)} <b>${esc(b)}</b>`).join(' &nbsp;·&nbsp; ')}</p>`:`<p class="op">${esc(o)}</p>`;
$('tabs').innerHTML=CARTA.map(([n],i)=>`<button type="button" data-c="${i}">${esc(n)}</button>`).join('');
$('cats').innerHTML=CARTA.map(([n,jp,its],i)=>`<section class="cat" id="cat${i}"><div class="ch"><span class="jp">${esc(jp)}</span><h2>${esc(n)}</h2></div><div class="items">${its.map(([a,p,d,o])=>{const t=[a,d,Array.isArray(o)?o.map(x=>x[0]).join(' '):(o||'')].join(' ');return `<div class="it" data-t="${esc(sinAc(t))}"><div class="nl"><h3>${esc(a)}${favs.has(a)?'<span class="mk">Favorito</span>':''}${hot(a+' '+d)?'<span class="mk hot">Picante</span>':''}</h3><span class="dots"></span><span class="pr">${esc(p)}</span></div><p>${esc(d)}</p>${opt(o)}<button type="button" class="arma" data-k="${ITEMS.findIndex(x=>x.n===a)}"><svg viewBox="0 0 20 20" aria-hidden="true"><path d="M3 13l7 3.5 7-3.5M3 9.5l7 3.5 7-3.5M10 3L3 6.5 10 10l7-3.5z"/></svg>Cómo se arma</button></div>`;}).join('')}</div></section>`).join('');
const cats=[...document.querySelectorAll('.cat')];
$('cats').addEventListener('click',e=>{const b=e.target.closest('.arma');if(b)abreM(+b.dataset.k,b);});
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
