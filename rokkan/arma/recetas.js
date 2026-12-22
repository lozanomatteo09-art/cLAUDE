/* Rokkan · qué lleva cada platillo (capas del «cómo se arma») */
(()=>{
const c=(l,s,k)=>[l,s,k||1];
const RAM=[c('Fideos','fideos'),c('Chashu de cerdo','chashu'),c('Nitamago','huevo'),c('Naruto','naruto',.7),c('Elote','elote',.85),c('Negi','negi',.9),c('Rayu','rayu',.95)];
const MK=(r,dentro,fuera=[],x={})=>({b:'gris',r:'r-'+r,L:[c('Nori','nori'),c('Arroz','arrozM'),...dentro,...fuera],...x});
const Q=c('Queso crema','queso'),PE=c('Pepino','pepino'),AG=c('Aguacate','aguacate'),SU=c('Surimi','surimi'),CA=c('Camarón','camaron'),SA=c('Salmón fresco','salmonS'),CT=c('Camarón tempura','camaronT'),AJ=c('Ajonjolí','ajonjoli'),MA=c('Masago','masago',.85),SP=c('Spicy tuna','atunSpicy',.85);
const sal=(l,s='anguila')=>c(l,s,.9);
const NG={Tamago:'nTamago',Kanikama:'surimi','Atún':'nAtun','Camarón':'nCamaron','Salmón':'nSalmon',Pulpo:'nPulpo',Anguila:'nAnguila',Hamachi:'nHamachi'};
const TM={Tamago:'tamago',Kanikama:'kani','Atún':'atunS','Camarón':'camaron','Salmón':'salmonS',Masago:'masago',Pulpo:'pulpo',Anguila:'unagi',Hamachi:'nHamachi'};
const sl=v=>v.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'');
const PL=(f,L,x={})=>({b:'pl',f,L,...x});
const VEG=[c('Moyashi','moyashi'),c('Cebolla','cebolla'),c('Calabaza','calabaza'),c('Camote','camote'),c('Brócoli','brocoli'),c('Champiñón','champinon'),c('Morrón','morron')];
const YA=(f,x=[])=>PL('yakimeshi'+f,[c('Arroz frito','yakimeshi'),c('Vegetales','vegMix'),...x],{h:1});
const HI=c('Hielo','hielo',.8),AGU=v=>c(v==='Mineral'?'Agua mineral':'Agua natural','agua',.8);
const V=(f,L)=>({b:'vaso',v:f,L});
window.RKR={
'Ramen':v=>{const [b,f,l]={Tonkotsu:['ramen','ramen','tonkotsu'],Shoyu:['shoyu','ramen-shoyu','shoyu'],Miso:['miso','ramen-miso','miso'],Tori:['tori','ramen-tori','tori (pollo)']}[v||'Tonkotsu'];return {b,f,h:1,B:'Caldo '+l,L:RAM};},
'Tori (pollo)':()=>({b:'tori',f:'ramen-tori',h:1,B:'Caldo sabor pollo',L:RAM}),
'Tan Tan men · Spicy':()=>({b:'tantan',f:'tantan',h:1,B:'Caldo picante',L:[c('Fideos','fideos'),c('Brisket de res','brisket'),c('Huevo','huevo'),c('Cebollín','negi',.9),c('Ajonjolí','ajonjoli',.9),c('Jalapeño','jalapeno',.85)]}),
'Tan Tan men · Cremoso':()=>({b:'crema',f:'tantan-cremoso',h:1,B:'Caldo cremoso',L:[c('Fideos','fideos'),c('Brisket de res','brisket'),c('Huevo','huevo'),c('Cebollín','negi',.9),c('Espinaca','espinaca',.85),c('Elote','elote',.85)]}),
'Aburasoba':()=>({b:'bw',f:'aburasoba',h:1,L:[c('Salsa de la casa','soya',.9),c('Fideos salteados','fideos'),c('Chashu','chashu'),c('Tamago','huevo'),c('Moyashi','moyashi',.9),c('Negi','negi',.9),c('Ajonjolí','ajonjoli',.9),c('Rayu','rayu',.95)]}),
'Salad Ramen':()=>({b:'bw',f:'salad-ramen',L:[c('Ramen frío','fideos'),c('Lechuga','lechuga'),c('Zanahoria','zanahoria',.85),c('Jitomate cherry','cherry',.85),c('Elote','elote',.85),c('Papa frita','papa',.9),c('Vinagreta de la casa','vinagreta',.9)]}),
'Udon':()=>({b:'shoyu',f:'udon',h:1,B:'Caldo de soya',L:[c('Udon','udon'),c('Shiitake','shiitake',.8),c('Zanahoria','zanahoriaR',.75),c('Naruto','naruto',.7),c('Wakame','wakame',.85),c('Kakiage','kakiage',.8),c('Camarón tempura','camaronT')]}),
'Udon Spicy':()=>({b:'bw',f:'udon-spicy',h:1,L:[c('Udon','udon'),c('Zanahoria','zanahoriaR',.8),c('Col','col',.9),c('Cebolla','cebolla',.85),c('Champiñón','champinon',.85),c('Sirloin','sirloin',.9),c('Salsa especial','soya',.9)]}),
'Rokkan roll':()=>({b:'gris',f:'rokkan-roll',L:[c('Nori','nori'),c('Arroz','arrozM'),Q,PE,c('Atún','atun'),c('Salmón','salmon'),c('Mango','mango'),AG,sal('Salsa de tamarindo')],m:1}),
'California Kani':()=>MK('california-kani',[SU,PE,AG],[AJ]),
'California eby':()=>MK('california-eby',[CA,PE,AG],[AJ]),
'California especial':()=>MK('california-especial',[CA,SU,PE,AG],[MA]),
'Philadelphia':()=>MK('philadelphia',[SA,Q,AG],[AJ]),
'Philadelphia especial':()=>MK('philadelphia-especial',[SA,Q,AG],[MA]),
'Futo maki':()=>MK('futo-maki',[c('Tamago','tamago'),c('Kampyo','kampyo'),c('Shiitake','shiitake',.85),c('Zanahoria dulce','zanahoria',.9)]),
'Dinamita':()=>MK('dinamita',[SU,Q,AG],[c('Tempura','crujiente')]),
'Tampico roll':()=>MK('tampico-roll',[AG],[c('Pasta tampico','tampico',.9),AJ]),
'Tampico especial':()=>MK('tampico-especial',[CT,AG],[c('Tampico','tampico',.9),MA]),
'Kakiage maki':()=>MK('kakiage-maki',[SU,Q,AG],[c('Kakiage','kakiage',.85),sal('Salsa de anguila')]),
'Tuna maki':()=>MK('tuna-maki',[PE,AG],[c('Atún','atun'),sal('Aderezo de jalapeño','jalapenoS')]),
'Nevado roll':()=>MK('nevado-roll',[CT,AG],[Q,MA]),
'Shaggy dog':()=>MK('shaggy-dog',[CT,PE],[c('Kanikama','kani'),sal('Mayonesa spicy','spicy')]),
'Katsu roll':()=>MK('katsu-roll',[c('Cerdo empanizado','katsu'),Q],[c('Mango','mango'),sal('Salsa tonkatsu')]),
'Samurai':()=>MK('samurai',[c('Surimi empanizado','empanizado'),Q,PE],[c('Mango','mango'),AG,sal('Salsa spicy','spicy')]),
'Sakana fry':()=>MK('sakana-fry',[c('Pescado empanizado','pescadoE'),AG],[MA]),
'Midori':()=>MK('midori',[c('Atún spicy','atunSpicy',.85),AG],[c('Wakame','wakameG',.9)]),
'Nikku maki':()=>MK('nikku-maki',[c('Queso manchego','quesoA'),c('Sirloin','sirloin',.9)],[c('Empanizado','crujiente'),sal('Aderezo de jalapeño','jalapenoS')]),
'Unagi maki':()=>MK('unagi-maki',[PE,Q],[c('Anguila','unagi'),AG,sal('Salsa de anguila')]),
'Alaska':()=>MK('alaska',[AG,PE],[c('Ensalada de kanikama','tampico',.9),AJ]),
'Dragon':()=>({b:'gris',f:'dragon',L:[c('Nori','nori'),c('Arroz','arrozM'),SP,PE,c('Salmón','salmon'),AG,sal('Salsa de anguila')],m:1}),
'Nigiri':v=>{v=v||'Atún';return v==='Masago'?{b:'pl',r:'g-masago',L:[c('Arroz y nori','gunkan',.9),c('Masago','masago',.85)]}:{b:'pl',r:'g-'+sl(v),L:[c('Arroz sushi','arrozN',.95),c(v,NG[v]),...(/Tamago|Kanikama|Pulpo|Anguila/.test(v)?[c('Nori','nori',.8)]:[])]};},
'Temaki':v=>{v=v||'Atún';return {b:'pl',r:'t-'+sl(v),L:[c('Nori','cono'),c('Arroz','arroz',.9),c(v,TM[v])]};},
'Sashimi corte delgado':v=>{v=v||'Atún';return {b:'pl',r:'h-'+sl(v),L:[c(v+' · 100 g',{'Atún':'atun','Salmón':'salmon',Pulpo:'pulpo'}[v],1.15)]};},
'Sashimi corte grueso':v=>{v=v||'Atún';return {b:'pl',r:'h-'+sl(v)+'-g',L:[c(v+' · 140 g',{'Atún':'atun','Salmón':'salmon'}[v],1.25)]};},
'Tekka maki':()=>MK('tekka-maki',[c('Atún','atunS')]),
'Kappa maki':()=>MK('kappa-maki',[PE]),
'Chirashi':()=>({b:'chirashi',f:'chirashi',B:'Arroz sushi',L:[c('Atún','atun'),c('Salmón','salmon'),c('Pulpo','pulpo'),c('Camarón','camaron'),c('Tamago','tamago',.9),c('Kanikama','kani',.9),c('Masago','masago',.8)]}),
'Nigiri de atún aleta azul':v=>{v=v||'Akami';return {b:'pl',r:'g-'+sl(v),L:[c('Arroz sushi','arrozN',.95),c('Aleta azul · '+v,v==='Akami'?'nAtun':'nToro')]};},
'Edamame Rokkan':()=>({b:'sb',f:'edamame',L:[c('Edamame','edamame'),c('Salsa de la casa','soya',.85)]}),
'Gyozas':()=>({b:'gyozas',f:'gyozas',L:[c('Masa','masa'),c('Relleno de cerdo','relleno',.9),c('Gyozas doradas','gyozas',1.1),c('Zanahoria','zanahoria',.85),c('Salsa de chile dulce','chile',.75)]}),
'Baby squid':()=>PL('baby-squid',[c('Relleno de surimi','kani',.9),c('Calamar','squid'),sal('Salsa de anguila')],{o:[0]}),
'Yakitori':()=>PL('yakitori',[c('Pollo','pollo'),c('Pimiento','morron',.9),c('Cebolla','cebolla',.9),sal('Teriyaki')],{h:1}),
'Happy boru':()=>PL('happy-boru',[c('Tampico','tampico',.9),Q,c('Esferas fritas','boru',.9),sal('Salsa tonkatsu')],{o:[0,1]}),
'Rollo primavera':()=>PL('rollo-primavera',[c('Vegetales','vegMix'),c('Rollo primavera','rollos'),c('Chile dulce','chile',.75)],{o:[0]}),
'Kushiage':v=>{const m={'Queso gouda':[c('Queso gouda','quesoA')],'Plátano':[c('Plátano','platano')],'Plátano con gouda':[c('Plátano','platano'),c('Queso gouda','quesoA')],'Camarón con queso crema':[CA,Q],'Salmón con queso crema':[c('Salmón','salmonS'),Q],'Kanikama con queso crema':[c('Kanikama','surimi'),Q]};const r=m[v]||m['Queso gouda'];return PL('kushiage',[...r,c('Empanizado','crujiente'),c('Brochetas','kushiage')],{o:r.length>1?[0,1,2]:[0,1]});},
'Misoshiru':()=>({b:'sbmiso',f:'misoshiru',h:1,B:'Dashi y miso',L:[c('Tofu','tofu',.9),c('Wakame','wakame',.9),c('Cebollín','negi',.9)]}),
'Misoshiru de mariscos':()=>({b:'sbmar',f:'misoshiru-mariscos',h:1,B:'Misoshiru',L:[c('Harusame','harusame',.9),CA,c('Pescado','pescado',.85),c('Pulpo','pulpo',.9),c('Almeja','almeja',.9),c('Kanikama','kani',.85),c('Rayu','rayu',.9)]}),
'Teppanyaki':v=>{const m={Pollo:['pollo',[c('Pollo','pollo')]],Sirloin:['sirloin',[c('Sirloin','sirloin')]],'Camarón':['camaron',[CA]],'Mar y tierra':['mar',[c('Sirloin','sirloin'),CA]],'Salmón':['salmon',[c('Salmón','salmonF')]]}[v||'Pollo'];return {b:'tp',f:'teppan-'+m[0],h:1,L:[...VEG,...m[1]]};},
'Tempura de vegetales':()=>PL('tempura-de-vegetales',[c('Vegetales','vegCrudo'),c('Capeado tempura','crujiente')],{o:[0]}),
'Tempura mixto':()=>PL('tempura-mixto',[c('Vegetales','vegCrudo'),c('Kakiage','kakiage',.85),c('Camarón','camaronT'),c('Pescado','pescadoE'),c('Capeado tempura','crujiente',.9)]),
'Tempura eby':()=>PL('tempura-eby',[c('Kakiage','kakiage',.85),c('5 camarones','camaronT',1.1),c('Capeado tempura','crujiente',.9)]),
'Curry japonés':v=>{const t=(v||'').startsWith('Ton');return PL(t?'curry-ton':'curry-tori',[c('Arroz al vapor','gohan'),c('Curry japonés','curry'),c('Papa','papaC',.85),c('Zanahoria','zanahoriaR',.8),c(t?'Cerdo empanizado':'Pollo empanizado','katsu')],{h:1});},
'Domburi':v=>{const m={Pollo:['pollo','pollo'],Sirloin:['sirloin','sirloin'],'Camarón':['camaron','camaron'],'Salmón':['salmon','salmonF']}[v||'Pollo'];return {b:'bw',f:'domburi-'+m[0],h:1,L:[c('Arroz','arroz'),c('Verdura','vegMix',.95),c(v||'Pollo',m[1]),sal('Teriyaki')]};},
'Sando Pork Katsu':()=>({b:'bd',f:'sando',L:[c('Pan brioche','pan',.95),c('Col','col',.95),c('Cerdo empanizado','chuleta'),sal('Aderezo tonkatsu'),c('Pan brioche','pan',.95)],o:[0,1,2,3]}),
'Yakimeshi':()=>YA(''),'Yakimeshi tori':()=>YA('-tori',[c('Pollo','pollo',.95)]),'Yakimeshi gyu':()=>YA('-gyu',[c('Sirloin','sirloin',.95)]),'Yakimeshi eby':()=>YA('-eby',[CA]),
'Yakimeshi mixto':()=>YA('-mixto',[CA,c('Res','sirloin',.95),c('Pollo','pollo',.95)]),'Yakimeshi kurumi':()=>YA('-kurumi',[c('Nueces','nueces',.9)]),
'Yakimeshi kuro':()=>PL('yakimeshi-kuro',[c('Arroz con tinta','arrozTinta'),c('Vegetales','vegMix'),c('Calamar','calamar',.9)],{h:1}),
'Gohan':()=>({b:'sb',f:'gohan',h:1,L:[c('Arroz al vapor','gohan',1.1)]}),
'Gohan con furikake':v=>({b:'sb',f:v==='Camarón'?'furikake-camaron':'furikake-salmon',L:[c('Arroz al vapor','gohan'),c('Furikake','furikake'),v==='Camarón'?CA:c('Salmón','salmon')]}),
'Sunomono kyuri':()=>({b:'sb',f:'sunomono-kyuri',L:[c('Harusame','harusame'),c('Pepino','pepinoR',.9),c('Vinagreta de arroz','vinagreta',.9),AJ]}),
'Sunomono especial':()=>({b:'sb',f:'sunomono-especial',L:[c('Harusame','harusame'),c('Pepino','pepinoR',.9),c('Pulpo','pulpo',.9),CA,c('Kanikama','kani',.85),c('Vinagreta de arroz','vinagreta',.9),AJ]}),
'Yasai':()=>PL('yasai',[c('Lechugas','lechuga'),c('Verduras','zanahoria',.85),c('Pescado empanizado','pescadoE'),c('Camarón','camaronT')]),
'Mochi':v=>{const F=['Fresa','Chocolate','Matcha','Mango'],a=v||'Fresa',b=F[(F.indexOf(a)+1)%4];return {b:'pl',d:[['m'+a,-.17,-.06],['m'+b,.17,.1]],L:[c('Mochi de '+a.toLowerCase(),'m'+a,.95),c('Mochi de '+b.toLowerCase(),'m'+b,.95)]};},
'Tempura helado':v=>{v=v||'Chocolate';return PL({Chocolate:'tempura-helado',Cajeta:'tempura-helado-cajeta','Frutos rojos':'tempura-helado-rojos'}[v],[v==='Frutos rojos'?c('Salsa de frutos rojos','fresa',.9):sal('Salsa de '+v.toLowerCase(),v==='Cajeta'?'cajeta':'anguila'),c('Helado de vainilla','helado',.8),c('Choux','choux',.95),c('Capeado','crujiente',.9)],{o:[1,2]});},
'Camelado':()=>({b:'copa',v:'camelado',L:[c('Gelatina de café','gelatina',.85),c('Helado de vainilla','helado',.75),c('Crema de kahlúa','crema',.7)]}),
'Gyozas dulces':()=>PL('gyozas-dulces',[c('Gyozas dulces','gyozasD',1.1)]),
'Calpis natural':v=>V(v==='Mineral'?'calpis-mineral':'calpis-natural',[c('Calpis','calpis',.85),AGU(v),HI]),
'Calpis con fruta':v=>v==='Fresa'?V('calpis-fresa',[c('Calpis','calpis',.85),c('Fresa','fresa',.85),c('Agua natural o mineral','agua',.8),HI]):V('calpis-mango',[c('Calpis','calpis',.85),c('Mango','mangoC',.85),c('Agua natural o mineral','agua',.8),HI]),
'Limonada':v=>V(v==='Mineral'?'limonada-mineral':'limonada-natural',[c('Limón','limon',.85),AGU(v),HI]),
'Naranjada':v=>V(v==='Mineral'?'naranjada-mineral':'naranjada-natural',[c('Naranja','naranja',.85),AGU(v),HI]),
'Agua de frutas de temporada':v=>{const m={Fresa:['fresa',[c('Fresa','fresa',.85)]],Kiwi:['kiwi',[c('Kiwi','kiwi',.85)]],Mango:['mango',[c('Mango','mangoC',.85)]],Manzana:['manzana',[c('Manzana','manzana',.85)]],'Pepino con limón':['pepino',[c('Pepino','pepinoR',.8),c('Limón','limon',.8)]]}[v||'Fresa'];return V('agua-'+m[0],[...m[1],c('Agua natural','agua',.8),HI]);}
};
})();
