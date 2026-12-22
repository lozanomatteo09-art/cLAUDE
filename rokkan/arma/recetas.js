/* Rokkan · qué lleva cada platillo (capas del «cómo se arma»)
   c(etiqueta, imagen, escala, sitio). sitio: nada = su zona en el plato terminado · 'c-cama:n' = zona n de una capa de abajo
   0 = espera en su lugar del plato · 'p' = espera apilado al centro · 'x' = cae encima de todo · n = espera en la zona n · [x,y,ancho] = espera ahí */
(()=>{
const c=(l,s,k,f)=>[l,s,k||1,f],w=(l,s,k)=>c(l,s,k,0),p=(l,s,k)=>c(l,s,k,'p'),x=(l,s,k)=>c(l,s,k,'x');
const RAM=[c('Fideos','fideos',1,'c-fid'),c('Chashu de cerdo','chashu'),c('Nitamago','huevo'),c('Naruto','naruto',.7),c('Elote','elote',.8),c('Negi','cebollin',.75),c('Rayu','rayu',.9)];
const MK=(r,dentro,fuera=[])=>({b:'gris',r:'r-'+r,L:[c('Nori','nori'),c('Arroz','arrozM'),...dentro,...fuera]});
const Q=c('Queso crema','queso'),PE=c('Pepino','pepino'),AG=c('Aguacate','aguacate'),SU=c('Surimi','surimi'),CA=c('Camarón','camaron'),SA=c('Salmón fresco','salmonS'),CT=c('Camarón tempura','camaronT'),AJ=c('Ajonjolí','ajonjoli',.9),MA=c('Masago','masago',.85),SP=c('Spicy tuna','atunSpicy',.85),BE=z=>c('Betabel','betabel',.75,z);
const sal=(l,s='anguila')=>c(l,s,.9);
const NG={Tamago:'nTamago',Kanikama:'surimi','Atún':'nAtun','Camarón':'nCamaron','Salmón':'nSalmon',Pulpo:'nPulpo',Anguila:'nAnguila',Hamachi:'nHamachi'};
const TM={Tamago:'tamago',Kanikama:'kani','Atún':'atunS','Camarón':'camaron','Salmón':'salmonS',Masago:'masago',Pulpo:'pulpo',Anguila:'unagi',Hamachi:'nHamachi'};
const sl=v=>v.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'');
const PL=(f,L,o={})=>({b:'pl',f,L,...o});
const VEG=['Moyashi moyashi .9','Cebolla cebollaC .85','Calabaza calabazaC .9','Camote camote .85','Brócoli brocoli .85','Champiñón champinonC .85','Morrón morronV .9'].map(t=>t.split(' '));
const YA=(f,L=[])=>PL('yakimeshi'+f,[c('Arroz frito','arrozFrito',1,'c-yakimeshi'),c('Zanahoria','zanahoriaD',.85),c('Calabacita','calabacitaD',.85),c('Moyashi','moyashi',.9),...L,c('Cebollín','cebollin',.75)],{h:1});
const POL=c('Pollo','polloN',.95),RES=l=>c(l||'Sirloin','sirloinC',.95),CAM=c('Camarón','camaronC');
const SAS=(v,g,k)=>[p('Daikon','daikon',.9),p('Hoja de shiso','shiso',.75),p(v+' · '+g+' g',{'Atún':'atun','Salmón':'salmon',Pulpo:'pulpo'}[v],k)];
const HI=c('Hielo','hielo',.8),AGU=v=>c(v==='Mineral'?'Agua mineral':'Agua natural','agua',.8);
const V=(f,L)=>({b:'vaso',v:f,L});
window.RKR={
'Ramen':v=>{const [b,f,l]={Tonkotsu:['ramen','ramen','tonkotsu'],Shoyu:['shoyu','ramen-shoyu','shoyu'],Miso:['miso','ramen-miso','miso'],Tori:['tori','ramen-tori','tori (pollo)']}[v||'Tonkotsu'];return {b,f,h:1,B:'Caldo '+l,L:RAM};},
'Tori (pollo)':()=>({b:'tori',f:'ramen-tori',h:1,B:'Caldo sabor pollo',L:RAM}),
'Tan Tan men · Spicy':()=>({b:'tantan',f:'tantan',h:1,B:'Caldo picante',L:[c('Fideos','fideos',1,'c-fid'),c('Brisket de res','brisket'),c('Huevo','huevo'),c('Cebollín','cebollin',.75),c('Ajonjolí','ajonjoli',.85),c('Jalapeño','jalapeno',.85)]}),
'Tan Tan men · Cremoso':()=>({b:'crema',f:'tantan-cremoso',h:1,B:'Caldo cremoso',L:[c('Fideos','fideos',1,'c-fid'),c('Brisket de res','brisket'),c('Huevo','huevo'),c('Cebollín','cebollin',.75),c('Espinaca','espinaca',.85),c('Elote','elote',.8)]}),
'Aburasoba':()=>({b:'bw',f:'aburasoba',h:1,L:[c('Fideos','fideos',1,'c-salad-ramen'),c('Salsa de la casa','soya',.85,'c-aburasoba'),c('Chashu','chashu'),c('Tamago','huevo'),c('Moyashi','moyashi',.9),c('Negi','cebollin',.75),c('Ajonjolí','ajonjoli',.8),c('Rayu','rayu',.9)]}),
'Salad Ramen':()=>({b:'bw',f:'salad-ramen',L:[c('Ramen frío','fideos',1,'c-salad-ramen'),c('Lechuga','lechuga'),c('Zanahoria','zanahoria',.85),c('Jitomate cherry','cherry',.85),c('Elote','elote',.8),c('Papa frita','papa',.9),x('Vinagreta de la casa','vinagreta',.9)]}),
'Udon':()=>({b:'shoyu',f:'udon',h:1,B:'Caldo de soya',L:[c('Udon','udon',1,'c-udon'),c('Shiitake','shiitake',.8),c('Zanahoria','zanahoriaR',.75),c('Naruto','naruto',.7),c('Wakame','wakame',.85),c('Kakiage','kakiage',.8),c('3 camarones tempura','camaronT')]}),
'Udon Spicy':()=>({b:'bw',f:'udon-spicy',h:1,L:[c('Udon','udon',1,'c-udon-p'),c('Zanahoria','zanahoriaR',.8),c('Col','col',.85),c('Cebolla','cebollaC',.85),c('Champiñón','champinonC',.85),c('Sirloin','sirloinC',.9),c('Salsa especial','soya',.85)]}),
'Rokkan roll':()=>({b:'gris',f:'rokkan-roll',L:[c('Nori','nori'),c('Arroz','arrozM'),Q,PE,c('Atún','atun'),c('Salmón','salmon'),c('Mango','mango'),AG,sal('Salsa de tamarindo'),BE([.195,.72,.18])],m:1}),
'California Kani':()=>MK('california-kani',[SU,PE,AG],[AJ]),
'California eby':()=>MK('california-eby',[CA,PE,AG],[AJ]),
'California especial':()=>MK('california-especial',[CA,SU,PE,AG],[MA]),
'Philadelphia':()=>MK('philadelphia',[SA,Q,AG],[AJ]),
'Philadelphia especial':()=>MK('philadelphia-especial',[SA,Q,AG],[MA]),
'Futo maki':()=>MK('futo-maki',[c('Tamago','tamago'),c('Kampyo','kampyo'),c('Shiitake','shiitake',.85),c('Zanahoria dulce','zanahoria',.9)]),
'Dinamita':()=>MK('dinamita',[SU,Q,AG],[c('Tempura','capeado',.95)]),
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
'Dragon':()=>({b:'gris',f:'dragon',L:[c('Nori','nori'),c('Arroz','arrozM'),SP,PE,c('Salmón','salmon'),AG,sal('Salsa de anguila'),BE([.505,.72,.22])],m:1}),
'Nigiri':v=>{v=v||'Atún';return {b:'pl',r:'g-'+sl(v),L:v==='Masago'?[p('Arroz sushi','arrozN',.95),p('Nori','noriT',.8),p('Masago','masago',.85)]:[p('Arroz sushi','arrozN',.95),p(v,NG[v]),...(/Tamago|Kanikama|Pulpo|Anguila/.test(v)?[p('Nori','noriT',.7)]:[])]};},
'Temaki':v=>{v=v||'Atún';return {b:'pl',r:'t-'+sl(v),L:[p('Nori','nori'),p('Arroz','arroz',.85),...(v==='Masago'?[]:[p('Pepino','pepino',.75)]),p(v,TM[v],.9)]};},
'Sashimi corte delgado':v=>({b:'pl',r:'h-'+sl(v||'Atún'),L:SAS(v||'Atún',100,1)}),
'Sashimi corte grueso':v=>({b:'pl',r:'h-'+sl(v||'Atún')+'-g',L:SAS(v||'Atún',140,1.1)}),
'Tekka maki':()=>MK('tekka-maki',[c('Atún','atunS')]),
'Kappa maki':()=>MK('kappa-maki',[PE]),
'Chirashi':()=>({b:'chirashi',f:'chirashi',B:'Arroz sushi',L:[c('Atún','atun'),c('Salmón','salmon'),c('Pulpo','pulpo'),c('Camarón','camaron'),c('Tamago','tamago',.9),c('Kanikama','kani',.9),c('Masago','masago',.8),x('Salsa de la casa','soya',.75)]}),
'Nigiri de atún aleta azul':v=>{v=v||'Akami';return {b:'pl',r:'g-'+sl(v),L:[p('Arroz sushi','arrozN',.95),p('Aleta azul · '+v,v==='Akami'?'nAtun':'nToro')]};},
'Edamame Rokkan':()=>({b:'sb',f:'edamame',L:[c('Edamame','edamame'),x('Salsa de la casa','soya',.85)]}),
'Gyozas':()=>({b:'gyozas',f:'gyozas',L:[c('Masa','masa',1,2),c('Relleno de cerdo','relleno',.9),c('Zanahoria','zanahoria',.85),c('Cebollín','cebollin',.7),c('Salsa de chile dulce','chile',.75)]}),
'Baby squid':()=>PL('baby-squid',[w('Zanahoria','zanahoria',.9),w('Calamar','squidC'),w('Relleno de surimi','kani',.85),x('Salsa de anguila','anguila',.9),x('Ajonjolí','ajonjoli',.85)]),
'Yakitori':()=>PL('yakitori',[w('Betabel','betabel',.8),w('Pollo','polloN'),w('Pimiento','pimientoV',.9),w('Cebolla','cebollaP',.9),w('Brocheta','brocheta',.85),x('Teriyaki','anguila',.9),x('Ajonjolí','ajonjoli',.85)],{h:1}),
'Happy boru':()=>PL('happy-boru',[w('Betabel','betabel',.8),w('Tampico','tampico',.9),w('Queso crema','queso',.95),x('Empanizado','crujiente',.95),x('Salsa tonkatsu','anguila',.9),x('Cebollín','cebollin',.7)]),
'Rollo primavera':()=>PL('rollo-primavera',[w('Masa','masaP'),w('Col','col',.9),w('Zanahoria','zanahoria',.85),w('Moyashi','moyashi',.9),c('Salsa de chile dulce','chile',.75)]),
'Kushiage':v=>{const m={'Queso gouda':[['Queso gouda','quesoA']],'Plátano':[['Plátano','platano']],'Plátano con gouda':[['Plátano','platano'],['Queso gouda','quesoA']],'Camarón con queso crema':[['Camarón','camaronC'],['Queso crema','queso']],'Salmón con queso crema':[['Salmón','salmonS'],['Queso crema','queso']],'Kanikama con queso crema':[['Kanikama','surimi'],['Queso crema','queso']]};return PL('kushiage',[w('Betabel','betabel',.8),...(m[v]||m['Queso gouda']).map(a=>w(...a)),w('Brocheta','brocheta',.85),x('Empanizado','crujiente',.95)]);},
'Misoshiru':()=>({b:'sbmiso',f:'misoshiru',h:1,B:'Dashi y miso',L:[c('Tofu','tofu',.9),c('Wakame','wakame',.9),c('Cebollín','cebollin',.8)]}),
'Misoshiru de mariscos':()=>({b:'sbmar',f:'misoshiru-mariscos',h:1,B:'Misoshiru',L:[c('Harusame','harusame',.9,4),c('Camarón','camaronC'),c('Pescado','pescadoC',.9),c('Pulpo','pulpo',.9),c('Almeja','almeja',.9),c('Kanikama','kani',.85),c('Rayu','rayu',.9)]}),
'Teppanyaki':v=>{const [f,P]={Pollo:['pollo',[POL]],Sirloin:['sirloin',[RES()]],'Camarón':['camaron',[CAM]],'Mar y tierra':['mar',[RES(),CAM]],'Salmón':['salmon',[c('Salmón','salmonC',.95)]]}[v||'Pollo'],S=f==='salmon',G=VEG.map(([l,s,k],i)=>c(l,s,+k,S?undefined:'c-teppan:'+(i+1)));return {b:'tp',f:'teppan-'+f,h:1,L:S?[...P,...G]:[...G,...P]};},
'Tempura de vegetales':()=>PL('tempura-de-vegetales',[w('Camote','camote',.9),w('Calabaza','calabazaC',.9),w('Cebolla','cebollaC',.9),w('Ejote','ejote',.9),w('Brócoli','brocoli',.9),x('Capeado tempura','capeado')]),
'Tempura mixto':()=>PL('tempura-mixto',[w('Pescado','pescadoC'),w('Camarón','camaronC'),w('Camote','camote',.85),w('Kakiage: vegetales en tiras','vegMix',.9),x('Capeado tempura','capeado')]),
'Tempura eby':()=>PL('tempura-eby',[w('5 camarones','camaronC',1.05),w('Kakiage: vegetales en tiras','vegMix',.95),x('Capeado tempura','capeado')]),
'Curry japonés':v=>{const t=(v||'').startsWith('Ton');return PL(t?'curry-ton':'curry-tori',[c('Arroz al vapor','gohan',1,'c-curry:1'),c('Curry japonés','curry',.95,'c-curry:2'),c('Papa','papaC',.85),c('Zanahoria','zanahoriaD',.8),c(t?'Cerdo':'Pollo',t?'cerdoC':'polloC',.95,6),c('Empanizado','crujiente',.95)],{h:1});},
'Domburi':v=>{const S=v==='Sirloin',[f,P]={Pollo:['pollo',POL],Sirloin:['sirloin',RES()],'Camarón':['camaron',CAM],'Salmón':['salmon',c('Salmón','salmonC',.95)]}[v||'Pollo'];return {b:'bw',f:'domburi-'+f,h:1,L:[c('Arroz al vapor','gohan',1,'c-arroz'),c('Col','col',.85),c('Zanahoria','zanahoria',.8),...(S?[c('Elotitos','maicito',.8),c('Morrón','morron',.8)]:[c('Chícharo chino','chicharo',.85)]),P,c('Cebollín','cebollin',.7),x('Teriyaki','anguila',.9)]};},
'Sando Pork Katsu':()=>({b:'bd',f:'sando',L:[p('Pan brioche','pan',.95),p('Aderezo tonkatsu','anguila',.85),p('Cerdo','cerdoC',.95),p('Empanizado','crujiente',.95),p('Col','col',.95),p('Pan brioche','pan',.95)]}),
'Yakimeshi':()=>YA(''),'Yakimeshi tori':()=>YA('-tori',[POL]),'Yakimeshi gyu':()=>YA('-gyu',[RES()]),'Yakimeshi eby':()=>YA('-eby',[CAM]),
'Yakimeshi mixto':()=>YA('-mixto',[CAM,RES('Res'),POL]),'Yakimeshi kurumi':()=>YA('-kurumi',[c('Nueces','nueces',.9)]),
'Yakimeshi kuro':()=>PL('yakimeshi-kuro',[c('Arroz frito','arrozFrito',1,'c-yakimeshi'),c('Tinta de calamar','tinta',.9,'c-kuro'),c('Calabacita','calabacitaD',.8),c('Calamar','calamar',.95),c('Cebollín','cebollin',.7)],{h:1}),
'Gohan':()=>({b:'sb',f:'gohan',h:1,L:[p('Arroz japonés','arrozC',1.05),x('Agua','agua',.9)]}),
'Gohan con furikake':v=>({b:'sb',f:v==='Camarón'?'furikake-camaron':'furikake-salmon',L:[c('Arroz al vapor','gohan',1,'f-gohan'),c('Furikake','furikake',.95,'c-furikake'),v==='Camarón'?CAM:c('Salmón','salmon')]}),
'Sunomono kyuri':()=>({b:'sb',f:'sunomono-kyuri',L:[c('Harusame','harusame',1,'c-harusame'),c('Pepino','pepinoR',.9),x('Vinagreta de arroz','vinagreta',.9),x('Ajonjolí','ajonjoli',.8)]}),
'Sunomono especial':()=>({b:'sb',f:'sunomono-especial',L:[c('Harusame','harusame',1,'c-harusame'),c('Pepino','pepinoR',.9),c('Pulpo','pulpo',.9),CAM,c('Kanikama','kani',.85),x('Vinagreta de arroz','vinagreta',.9),x('Ajonjolí','ajonjoli',.8)]}),
'Yasai':()=>PL('yasai',[c('Lechugas','lechuga',1,'c-yasai'),c('Zanahoria','zanahoria',.85),c('Pepino','pepinoR',.8),c('Aguacate','aguacate',.9),c('Camarón','camaronC',1,[.36,.55,.3]),c('Pescado','pescadoC',.9,[.66,.58,.29]),c('Empanizado','crujiente',.95)]),
'Mochi':v=>{const F=['Fresa','Chocolate','Matcha','Mango'],a=v||'Fresa',b=F[(F.indexOf(a)+1)%4];return {b:'pl',d:[['m'+a,-.17,-.06],['m'+b,.17,.1]],L:[w('Masa de mochi','masaMochi',.9),w('Relleno de '+a.toLowerCase(),'r'+a,.72),w('Relleno de '+b.toLowerCase(),'r'+b,.72)]};},
'Tempura helado':v=>{v=v||'Chocolate';return PL({Chocolate:'tempura-helado',Cajeta:'tempura-helado-cajeta','Frutos rojos':'tempura-helado-rojos'}[v],[p('Choux','choux',.95),p('Helado de vainilla','helado',.7),x('Capeado','capeado',.95),x('Salsa de '+v.toLowerCase(),{Chocolate:'anguila',Cajeta:'cajeta','Frutos rojos':'frutos'}[v],.9)]);},
'Camelado':()=>({b:'copa',v:'camelado',L:[c('Gelatina de café','gelatina',.85),c('Helado de vainilla','helado',.75),c('Crema de kahlúa','crema',.7)]}),
'Gyozas dulces':()=>PL('gyozas-dulces',[p('Masa','masa',.95),p('Relleno dulce','rellenoD',.75),x('Azúcar','azucar',.95)]),
'Calpis natural':v=>V(v==='Mineral'?'calpis-mineral':'calpis-natural',[c('Calpis','calpis',.85),AGU(v),HI]),
'Calpis con fruta':v=>v==='Fresa'?V('calpis-fresa',[c('Calpis','calpis',.85),c('Fresa','fresa',.85),c('Agua natural o mineral','agua',.8),HI]):V('calpis-mango',[c('Calpis','calpis',.85),c('Mango','mangoC',.85),c('Agua natural o mineral','agua',.8),HI]),
'Limonada':v=>V(v==='Mineral'?'limonada-mineral':'limonada-natural',[c('Limón','limon',.85),AGU(v),HI]),
'Naranjada':v=>V(v==='Mineral'?'naranjada-mineral':'naranjada-natural',[c('Naranja','naranja',.85),AGU(v),HI]),
'Agua de frutas de temporada':v=>{const m={Fresa:['fresa',[c('Fresa','fresa',.85)]],Kiwi:['kiwi',[c('Kiwi','kiwi',.85)]],Mango:['mango',[c('Mango','mangoC',.85)]],Manzana:['manzana',[c('Manzana','manzana',.85)]],'Pepino con limón':['pepino',[c('Pepino','pepinoR',.8),c('Limón','limon',.8)]]}[v||'Fresa'];return V('agua-'+m[0],[...m[1],c('Agua natural','agua',.8),HI]);}
};
})();
