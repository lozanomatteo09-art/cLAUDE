{
const $=i=>document.getElementById(i);
const RM=matchMedia('(prefers-reduced-motion: reduce)').matches;

/* ---------- datos: edite aquí ---------- */
const CORREO='info@valtorini.net';
// minutos desde medianoche por día (0 = domingo); null = cerrado
const HORARIO=[null,[600,1080],[600,1080],[600,1080],[600,1080],[600,1080],[600,900]];
const EQUIPOS=['Sub-Zero','Wolf','Miele','Viking','Thermador','Liebherr','Dacor','Asko','KitchenAid','Teka','Electrolux','Whirlpool','Maytag','Frigidaire','Ariston','Elica','Faber','Franke','Blanco','Brizo','Delta','InSinkErator','Scotsman','Marvel','Coyote','Napoleon'];
const CUBIERTAS=['Silestone','Dekton','Caesarstone','QStone','Qvarzo','Granito natural'];
// id, nombre, tipo, resumen, materiales, acabados, número de acabados
const LAM=['Roble Tabacco','Roble Dolomiti','Roble Nordico','Roble Grafite','Cemento Antibes','Cemento Portland','Botticino','Pietra Lavica','Pietra Basaltica','Porfido Reale','Bianco Kos','Nero Ingo','Castoro','Grigio Londra','Rosso Jaipur','Blu Fes','Noce Savoia'];
const POL=['Bianco Neve','Avorio','Beige','Grigio Luna','Grigio Pomice','Grigio Vulcano','Lava','Moka','Nero','Bordeaux','Melanzana','Roble claro','Roble natural','Roble oscuro','Ulivo'];
const LAC=['Bianco Ice','Bianco Ghiaccio','Magnolia','Ecru','Sabbia','Tortora','Visone','Moka','Grigio Seta','Grigio Pietra','Grigio Ghisa','Cobalto','Rosso Fuoco','Bordeaux','Senape','Nero'];
const MOD=[
 ['people','People','con','Puertas de buen espesor y manija cómoda. Mezcla madera y laqueado con repisas abiertas.','Melamina efecto madera de poro abierto, olmo, roble y laqueado brillante, mate o súper opaco.',['Fresno Bianco','Roble Nodino','Roble Artico','Roble Provenza','Nogal Bruno','Nogal Vivo','Beton',...LAC],67],
 ['infinity','Infinity','con','Contraste entre superficies claras y tonos cálidos, con barra para sentarse a platicar.','Polímero brillante y mate, y efecto madera en mate y brillante.',POL,32],
 ['ideal','Ideal','con','Combina maderas, laqueados y acero. Elegante y robusta, pensada para una casa contemporánea.','Laqueado mate y brillante; fresno, roble, roble cepillado y nogal.',['Fresno Caffè','Fresno Naturale','Fresno Sahara','Nogal Italia','Essenza Rame',...LAC],69],
 ['cortina','Cortina','con','Muebles grandes y bien equipados, con mucha capacidad para guardar.','Laminado HPL efecto piedra, efecto madera y FENIX.',LAM,32],
 ['lamina','Lamina','sin','Líneas continuas y volúmenes amplios, sin una sola manija a la vista.','Laminado HPL efecto piedra, efecto madera y FENIX.',LAM,32],
 ['newnice','New Nice','sin','Líneas esenciales en vidrio, que reflejan la luz y agrandan el espacio.','Vidrio satinado y vidrio brillante, con fresno.',['Bianco brillante','Bianco mate','Nero brillante','Nero mate','Crema brillante','Crema mate','Fumé mate','Grigio Quarzo brillante','Nuvola mate'],9],
 ['urban','Urban','sin','Puertas gruesas, islas y barras para una vida activa y abierta a la sala.','Melamina efecto madera, olmo, roble, efecto muro y laqueado brillante, mate o súper mate.',['Beton','Materia Vulcano','Roble Rustico','Roble Provenza','Nogal Puro','Rosso Rubino','Giallo Limone',...LAC],40],
 ['ainoa','Ainoa','sin','Fresno veteado y laqueado blanco, para que cocina y sala se lean como un solo espacio.','Laqueado mate y brillante; fresno, roble, roble cepillado y nogal.',['Fresno Sahara','Fresno Cuoio','Fresno Creta','Fresno Olivato','Fresno Piombo','Nogal Italia','Olmo 134',...LAC],68],
 ['young','Young','sin','Fresca y contemporánea: pone la cocina en el centro de la vida familiar.','Polímero brillante y mate, y efecto madera en mate y brillante.',POL,32],
 ['ginevra','Ginevra','cla','Contemporánea con un toque romántico, en fresno laqueado con la veta a la vista.','Puertas de fresno, y de vidrio con marco de madera.',['Fresno Bianco','Fresno Cipria','Fresno Visone','Fresno Crema','Fresno Antracite'],5],
 ['micol','Micol','cla','Elegancia de estilo inglés, con molduras y vitrinas de cuadrícula.','Madera maciza de 24 mm, y vidrio con marco de madera.',['Bianco laqueado','Avorio laqueado','Nero laqueado','Rosso laqueado','Bianco decapé','Antracite decapé','Cipria decapé','Crema decapé','Visone decapé','Creta','Moro','Noce'],12],
 ['nene','Nené','cla','Cálida y atemporal, para cocinas donde siempre hay alguien a la mesa.','Fresno contrachapado, y vidrio con marco de madera.',['Fresno decapé Avorio'],1],
 ['zara','Zara','cla','Marco de madera maciza que une lo tradicional con lo actual.','Marco de madera maciza de 24 mm con panel en pino amarillo, y vidrio en algunas puertas.',['Bianco','Avorio','Lino','Grigio','Moro','Cognac','Salvia','Salmone','Rosso','Blu Oltremare','Giallo Zafferano','Melanzana'],12],
 ['canova','Ca’Nova','cla','La más ornamentada: relieves finos y detalles envejecidos en oro o plata.','Fresno contrachapado brillante o mate, envejecido en oro o en plata.',['Bianco Freddo','Crema','Visone','Antracite','Nero','Rosso'],6]
].map(([id,n,t,d,m,a,c])=>({id,n,t,d,m,a,c}));
const TIPO={con:'Con manija',sin:'Sin manija',cla:'Clásica'};
const DEST=['ainoa','urban','lamina','ginevra','micol'];

/* ---------- horario ---------- */
const DN={Sun:0,Mon:1,Tue:2,Wed:3,Thu:4,Fri:5,Sat:6};
const DIAS=['domingo','lunes','martes','miércoles','jueves','viernes','sábado'];
const MESES=['enero','febrero','marzo','abril','mayo','junio','julio','agosto','septiembre','octubre','noviembre','diciembre'];
const ahora=()=>{
  const p={};
  for(const x of new Intl.DateTimeFormat('en-US',{timeZone:'America/Mexico_City',weekday:'short',year:'numeric',month:'2-digit',day:'2-digit',hour:'2-digit',minute:'2-digit',hourCycle:'h23'}).formatToParts(new Date()))p[x.type]=x.value;
  return {d:DN[p.weekday],m:(+p.hour%24)*60+(+p.minute),iso:`${p.year}-${p.month}-${p.day}`};
};
const fH=m=>`${Math.floor(m/60)%12||12}:${String(m%60).padStart(2,'0')} ${m>=720?'pm':'am'}`;
const estado=()=>{
  const n=ahora(),h=HORARIO[n.d];
  if(h&&n.m>=h[0]&&n.m<h[1])return [true,`Abierto ahora, cierra a las ${fH(h[1])}`];
  if(h&&n.m<h[0])return [false,`Cerrado, abre hoy a las ${fH(h[0])}`];
  for(let i=1;i<8;i++){const k=(n.d+i)%7;if(HORARIO[k])return [false,`Cerrado, abre ${i===1?'mañana':'el '+DIAS[k]} a las ${fH(HORARIO[k][0])}`];}
};
const pinta=()=>{
  const [on,t]=estado(),d=ahora().d;
  document.querySelectorAll('[data-estado]').forEach(e=>{e.innerHTML=`<span class="dot${on?' on':''}"></span>${t}`;});
  $('horas').innerHTML=[['Lunes a viernes',1,[1,2,3,4,5]],['Sábado',6,[6]],['Domingo',0,[0]]].map(([n,k,ds])=>`<div${ds.includes(d)?' class="hoy"':''}><dt>${n}</dt><dd>${HORARIO[k]?HORARIO[k].map(fH).join(' a '):'Cerrado'}</dd></div>`).join('');
};
pinta();setInterval(pinta,60000);

/* ---------- marcas ---------- */
$('m-eq').innerHTML=EQUIPOS.map(x=>x.replace('-','\u2011')).join('\u00a0<i>·</i> ');
$('m-cu').innerHTML=CUBIERTAS.join('\u00a0<i>·</i> ');

/* ---------- destacadas ---------- */
const DM=DEST.map(i=>MOD.find(m=>m.id===i));
$('rota').innerHTML=DM.map(m=>`<img src="img/${m.id}.jpg" alt="Cocina ${m.n}">`).join('');
$('dl').innerHTML=DM.map((m,i)=>`<button type="button" data-i="${i}"><strong>${m.n}<small>${TIPO[m.t]}</small></strong><span>${m.d}</span></button>`).join('');
let cur=0,tim=0,quieto=RM;
const va=i=>{
  cur=(i+DM.length)%DM.length;
  [...$('rota').children].forEach((e,j)=>e.classList.toggle('on',j===cur));
  [...$('dl').children].forEach((e,j)=>{e.classList.toggle('on',j===cur);e.setAttribute('aria-pressed',j===cur);});
};
const corre=()=>{clearInterval(tim);$('dl').classList.toggle('quieto',quieto);$('pausa').textContent=quieto?'Rotar solas':'Pausar';if(!quieto)tim=setInterval(()=>va(cur+1),6000);};
$('dl').addEventListener('click',e=>{const b=e.target.closest('button');if(b){quieto=true;va(+b.dataset.i);corre();}});
$('pausa').addEventListener('click',()=>{quieto=!quieto;corre();});
va(0);corre();

/* ---------- isla por piezas ---------- */
const FR=[['Roble','#b98d5e',1],['Nogal','#5f4230',1],['Bianco','#ece8df'],['Tortora','#8d8174'],['Cobalto','#2c4468'],['Nero','#2b2a29']];
const CU=[['Cuarzo claro','#eeeae2'],['Cuarzo gris','#8b8c8a'],['Granito negro','#34332f',1]];
const sel={fr:0,cu:2};
const sh=(h,f)=>'#'+[1,3,5].map(i=>Math.max(0,Math.min(255,Math.round(parseInt(h.slice(i,i+2),16)*f))).toString(16).padStart(2,'0')).join('');
const OX=178,OY=402;
const P=(x,y,z)=>`${(OX+(x-y)*.866).toFixed(1)},${(OY+(x+y)*.5-z).toFixed(1)}`;
const pol=(pts,f,ex='')=>`<polygon points="${pts.map(p=>P(...p)).join(' ')}" fill="${f}" stroke="rgba(0,0,0,.35)" stroke-width=".7" stroke-linejoin="round" ${ex}/>`;
const caja=(x0,y0,z0,x1,y1,z1,c)=>pol([[x0,y0,z1],[x1,y0,z1],[x1,y1,z1],[x0,y1,z1]],sh(c,1.08))+pol([[x0,y1,z0],[x1,y1,z0],[x1,y1,z1],[x0,y1,z1]],sh(c,.86))+pol([[x1,y0,z0],[x1,y1,z0],[x1,y1,z1],[x1,y0,z1]],sh(c,.62));
const W=200,F=100;
const frentes=()=>{
  const [,c,veta]=FR[sel.fr];let o='';
  for(let i=0;i<3;i++)for(const [a,b] of i===1?[[14,90]]:[[14,51],[53,90]]){
    const x0=i*W/3+1.5,x1=(i+1)*W/3-1.5;
    o+=caja(x0,F,a,x1,F+4,b,c);
    if(veta)for(let z=a+6;z<b-2;z+=7)o+=`<path d="M${P(x0+2,F+4,z)} L${P((x0+x1)/2,F+4,z+1.6)} L${P(x1-2,F+4,z)}" fill="none" stroke="${sh(c,.68)}" stroke-width=".8" opacity=".65"/>`;
  }
  return o;
};
const cubierta=()=>{
  const [,c,grano]=CU[sel.cu];let o=caja(-5,-5,92,W+7,F+9,99,c),s=11;
  const r=()=>(s=(s*9301+49297)%233280)/233280;
  for(let i=0;i<(grano?110:36);i++){const [x,y]=P(r()*W,r()*F,99).split(',');o+=`<circle cx="${x}" cy="${y}" r="${(.4+r()*.8).toFixed(1)}" fill="${grano?'#a39d92':sh(c,.8)}" opacity=".7"/>`;}
  return o;
};
const quemador=(x,y)=>{const [a,b]=P(x,y,103).split(',');return `<ellipse cx="${a}" cy="${b}" rx="11" ry="6.4" fill="none" stroke="#8d8a85" stroke-width="2"/><ellipse cx="${a}" cy="${b}" rx="4" ry="2.4" fill="#c9a24a"/>`;};
const equipo=()=>caja(112,22,99,182,78,102,'#3a3937')+quemador(130,36)+quemador(130,64)+quemador(164,36)+quemador(164,64)
  +pol([[18,26,99],[78,26,99],[78,74,99],[18,74,99]],'#c3c5c6')+pol([[24,32,99],[72,32,99],[72,68,99],[24,68,99]],'#6f7274')
  +`<path d="M${P(48,20,99)} V${OY+34-140} q0,-12 -10,-8 q-8,3 -8,14" fill="none" stroke="#d6d8d9" stroke-width="3.4" stroke-linecap="round"/>`;
const campana=()=>caja(134,38,186,160,62,226,'#a9abac')+caja(108,16,176,186,84,186,'#c6c8c9');
const PZ=[
 ['Zoclo',()=>caja(6,6,0,W-4,F-6,12,'#77756f'),0,34,()=>[W-4,F/2,6]],
 ['Gabinete',()=>caja(0,0,12,W,F,92,'#d9d3c8'),0,0,()=>[W,F/2,50]],
 ['Frentes',frentes,-46,30,()=>[W/3,F+4,32]],
 ['Cubierta',cubierta,0,-46,()=>[W+7,F/2,96]],
 ['Estufa y tarja',equipo,0,-82,()=>[182,50,101]],
 ['Campana',campana,0,-118,()=>[186,50,181]]
];
let abierto=false;
const dibuja=()=>{
  const g=PZ.map(([,f,dx,dy],i)=>`<g class="ly" style="--i:${i};--dx:${dx}px;--dy:${dy}px">${f()}</g>`).join('');
  const l=PZ.map(([n,,dx,dy,at],i)=>{
    let [x,y]=P(...at()).split(',').map(Number);x+=dx;y+=dy;
    if(n==='Frentes')return `<g class="lb" style="--i:${i}"><circle cx="${x}" cy="${y}" r="3"/><line x1="${x}" y1="${y}" x2="${x}" y2="566"/><text x="${x-8}" y="588">${n}</text></g>`;
    return `<g class="lb" style="--i:${i}"><circle cx="${x}" cy="${y}" r="3"/><line x1="${x}" y1="${y}" x2="392" y2="${y}"/><text x="400" y="${y+7}">${n}</text></g>`;
  }).join('');
  $('stage').innerHTML=`<svg viewBox="0 0 560 640" aria-hidden="true"><ellipse cx="222" cy="486" rx="190" ry="72" fill="rgba(0,0,0,.35)"/>${g}${l}</svg><span class="hint"></span>`;
  $('n-fr').textContent=FR[sel.fr][0];$('n-cu').textContent=CU[sel.cu][0];
  marca();
};
const marca=()=>{
  $('stage').classList.toggle('open',abierto);
  $('armar').textContent=abierto?'Armar la isla':'Separar piezas';
  $('stage').querySelector('.hint').textContent=abierto?'Toque para armar':'Toque para separar';
};
for(const [k,L] of [['fr',FR],['cu',CU]]){
  const s=$('s-'+k);
  s.innerHTML=L.map(([n,c],i)=>`<button type="button" data-i="${i}" style="background:${c}" aria-label="${n}" title="${n}"></button>`).join('');
  const act=()=>[...s.children].forEach((b,i)=>{b.classList.toggle('on',i===sel[k]);b.setAttribute('aria-pressed',i===sel[k]);});
  s.addEventListener('click',e=>{const b=e.target.closest('button');if(b){sel[k]=+b.dataset.i;act();dibuja();}});
  act();
}
let visto=false;
const tog=()=>{visto=true;abierto=!abierto;marca();};
$('stage').addEventListener('click',tog);$('armar').addEventListener('click',tog);
dibuja();
const stObs=new IntersectionObserver(es=>{for(const e of es)if(e.isIntersecting&&!visto){stObs.disconnect();setTimeout(()=>{if(!visto)tog();},500);}},{threshold:.5});
stObs.observe($('stage'));

/* ---------- colección ---------- */
const llano=s=>s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/’/g,'');
let tipo='';
$('tabs').innerHTML=[['','Todas'],['con','Con manija'],['sin','Sin manija'],['cla','Clásicas']].map(([k,n])=>`<button type="button" data-t="${k}">${n} (${k?MOD.filter(m=>m.t===k).length:MOD.length})</button>`).join('');
$('mods').innerHTML=MOD.map(m=>`<article class="mod" data-t="${m.t}" data-q="${llano([m.n,TIPO[m.t],m.d,m.m,...m.a].join(' '))}"><figure><img src="img/${m.id}.jpg" alt="Cocina ${m.n}" loading="lazy"></figure><h3>${m.n}<small>${TIPO[m.t]}</small></h3><p>${m.d}</p><details><summary>${m.c===1?'1 acabado':m.c+' acabados'} y materiales</summary><dl><dt>Puertas</dt><dd>${m.m}</dd><dt>${m.a.length<m.c?'Algunos acabados':'Acabados'}</dt><dd>${m.a.join(', ')}</dd></dl></details><a class="pide" href="#cita" data-mod="${m.n}">Pedir cita para ver ${m.n}</a></article>`).join('');
const filtra=()=>{
  const q=llano($('q').value.trim());let n=0;
  for(const a of $('mods').children){const ok=(!tipo||a.dataset.t===tipo)&&(!q||a.dataset.q.includes(q));a.style.display=ok?'':'none';if(ok)n++;}
  $('vacio').style.display=n?'none':'block';
  for(const b of $('tabs').children)b.classList.toggle('on',b.dataset.t===tipo);
};
$('q').addEventListener('input',filtra);
$('tabs').addEventListener('click',e=>{const b=e.target.closest('button');if(b){tipo=b.dataset.t;filtra();}});
filtra();

/* ---------- cita ---------- */
$('f-mod').innerHTML='<option>Aún no lo sé</option>'+MOD.map(m=>`<option>${m.n}</option>`).join('');
const fecha=s=>{const [y,m,d]=s.split('-').map(Number);return new Date(y,m-1,d);};
const iso=d=>`${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,'0')}-${String(d.getDate()).padStart(2,'0')}`;
const HOY=ahora().iso;
{const d=fecha(HOY);do d.setDate(d.getDate()+1);while(!HORARIO[d.getDay()]);$('f-dia').min=HOY;$('f-dia').value=iso(d);}
const horas=()=>{
  const s=$('f-hora'),pv=s.value,v=$('f-dia').value,h=v&&HORARIO[fecha(v).getDay()],n=ahora(),o=[];
  if(h)for(let m=h[0];m<=h[1]-60;m+=60)if(v>n.iso||(v===n.iso&&m>n.m+30))o.push(fH(m));
  s.innerHTML=o.length?o.map(x=>`<option>${x}</option>`).join(''):'<option value="">Cerrado, elija otro día</option>';
  if(o.includes(pv))s.value=pv;
};
horas();
$('f-dia').addEventListener('change',horas);
const texto=()=>{
  const d=fecha($('f-dia').value),c=$('f-com').value.trim();
  return `Hola, quiero agendar una cita en el showroom de León.\n\nNombre: ${$('f-nom').value.trim()}\nTeléfono: ${$('f-tel').value.trim()}\nProyecto: ${$('f-pro').value}\nModelo de interés: ${$('f-mod').value}\nDía: ${DIAS[d.getDay()]} ${d.getDate()} de ${MESES[d.getMonth()]}\nHora: ${$('f-hora').value}${c?'\nComentarios: '+c:''}`;
};
const falta=()=>{
  if(!$('f-nom').value.trim())return 'Escriba su nombre.';
  if($('f-tel').value.replace(/\D/g,'').length<10)return 'Escriba su teléfono a 10 dígitos.';
  if(!$('f-dia').value||$('f-dia').value<ahora().iso)return 'Elija una fecha de hoy en adelante.';
  if(!$('f-hora').value)return 'Ese día está cerrado. Elija otro.';
  return '';
};
$('f-mail').addEventListener('click',e=>{
  const m=falta();$('f-err').textContent=m||'Se abre su correo con el mensaje listo. Si no se abre, use Copiar mensaje.';
  if(m){e.preventDefault();return;}
  e.currentTarget.href=`mailto:${CORREO}?subject=${encodeURIComponent('Cita en showroom: '+$('f-nom').value.trim())}&body=${encodeURIComponent(texto())}`;
});
$('f-copia').addEventListener('click',async()=>{
  const m=falta();if(m){$('f-err').textContent=m;return;}
  try{await navigator.clipboard.writeText(texto());$('f-err').textContent=`Mensaje copiado. Péguelo en un correo a ${CORREO}.`;}
  catch{$('f-err').textContent='No se pudo copiar. Llame al (477) 717 5617.';}
});
$('fcita').addEventListener('submit',e=>e.preventDefault());
$('usar').addEventListener('click',()=>{
  const t=`Isla con frentes ${FR[sel.fr][0]} y cubierta ${CU[sel.cu][0]}.`,c=$('f-com');
  c.value=[t,...c.value.split('\n').filter(l=>l&&!l.startsWith('Isla con frentes'))].join('\n');
});
document.addEventListener('click',e=>{const a=e.target.closest('a[data-mod]');if(a)$('f-mod').value=a.dataset.mod;});

/* ---------- menú y vistas ---------- */
const cierra=()=>{document.body.classList.remove('mo');$('burger').setAttribute('aria-expanded','false');};
$('burger').addEventListener('click',()=>$('burger').setAttribute('aria-expanded',String(document.body.classList.toggle('mo'))));
$('mmenu').addEventListener('click',e=>{if(e.target.closest('a'))cierra();});
addEventListener('keydown',e=>{if(e.key==='Escape')cierra();});
const ruta=()=>{
  cierra();
  const h=location.hash.slice(1),c=h==='coleccion';
  document.body.classList.toggle('vc',c);
  const el=!c&&h&&h!=='inicio'?$(h):null;
  if(el)el.scrollIntoView({block:'start'});else scrollTo(0,0);
};
addEventListener('hashchange',ruta);
// si el enlace repite la sección actual, también debe llevar ahí
document.addEventListener('click',e=>{const a=e.target.closest('a[href^="#"]');if(a&&a.getAttribute('href')===location.hash){e.preventDefault();ruta();}});
if(location.hash)ruta();
$('up').addEventListener('click',()=>scrollTo({top:0,behavior:RM?'auto':'smooth'}));
const rv=new IntersectionObserver(es=>{for(const e of es)if(e.isIntersecting){e.target.classList.add('in');rv.unobserve(e.target);}},{rootMargin:'0px 0px -8% 0px'});
document.querySelectorAll('.rv').forEach(e=>rv.observe(e));

/* ---------- galería ---------- */
const strip=$('strip'),paso=d=>strip.scrollBy({left:d*strip.firstElementChild.clientWidth,behavior:RM?'auto':'smooth'});
$('gprev').addEventListener('click',()=>paso(-1));
$('gnext').addEventListener('click',()=>paso(1));
strip.addEventListener('keydown',e=>{if(e.key==='ArrowRight'){e.preventDefault();paso(1);}if(e.key==='ArrowLeft'){e.preventDefault();paso(-1);}});
}
