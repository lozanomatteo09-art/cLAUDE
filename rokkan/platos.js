/* Rokkan · cómo se arma cada platillo */
(()=>{
const CX=190,Y0=486,VW=600,VH=660;
let S=1;
const rnd=()=>(S=S*16807%2147483647)/2147483647,rr=(a,b)=>a+(b-a)*rnd(),pick=a=>a[Math.floor(rnd()*a.length)];
const f=v=>Math.round(v*10)/10;
const hash=s=>{let h=7;for(const c of s)h=(h*31+c.charCodeAt(0))%2147483646;return h+1;};
const u=k=>`url(#rk-${k})`;
const E=(x,y,rx,ry,fill,ex='')=>`<ellipse cx="${f(x)}" cy="${f(y)}" rx="${f(rx)}" ry="${f(ry)}" fill="${fill}"${ex}/>`;
const C=(x,y,r,fill,ex='')=>`<circle cx="${f(x)}" cy="${f(y)}" r="${f(r)}" fill="${fill}"${ex}/>`;
const P=(d,fill,ex='')=>`<path d="${d}" fill="${fill}"${ex}/>`;
const K=(c,w,x='')=>` stroke="${c}" stroke-width="${w}"${x}`;
const RC=' stroke-linecap="round" stroke-linejoin="round"';
const T=(x,y,r=0,s=1,sy)=>`translate(${f(x)},${f(y)})${r?` rotate(${f(r)})`:''}${s!==1||sy!==undefined?` scale(${f(s)},${f(sy??s)})`:''}`;
const G=(t,c,ex='')=>`<g transform="${t}"${ex}>${c}</g>`;
const SH=(x,y,rx,ry,o=.3)=>E(x,y,rx,ry,`rgba(0,0,0,${o})`);
const R=(x,y,w,h,rx,fill,ex='')=>`<rect x="${f(x)}" y="${f(y)}" width="${f(w)}" height="${f(h)}" rx="${f(rx)}" fill="${fill}"${ex}/>`;

/* ---------- degradados ---------- */
const DEF=[];
const stops=st=>st.map((c,i)=>{const [col,op]=Array.isArray(c)?c:[c,1];return `<stop offset="${(i/(st.length-1)).toFixed(2)}" stop-color="${col}"${op<1?` stop-opacity="${op}"`:''}/>`;}).join('');
const lin=(id,st,dir='v')=>{const [x2,y2]=dir==='h'?[1,0]:dir==='d'?[1,1]:[0,1];DEF.push(`<linearGradient id="rk-${id}" x1="0" y1="0" x2="${x2}" y2="${y2}">${stops(st)}</linearGradient>`);};
const rad=(id,st,cx=.38,cy=.32,r=.78)=>DEF.push(`<radialGradient id="rk-${id}" cx="${cx}" cy="${cy}" r="${r}">${stops(st)}</radialGradient>`);
rad('shadow',[['#000',.5],['#000',.18],['#000',0]],.5,.5,.5);
lin('bowl',['#0b0a09','#27221e','#3a332d','#221d19','#0a0908'],'h');
rad('bowlIn',['#1e1915','#0d0b0a'],.5,.35,.7);
lin('plate',['#35302b','#24201d','#1a1715'],'v');
rad('plateIn',['#2a2522','#1b1816'],.5,.4,.7);
lin('slate',['#34312e','#262422','#1b1a18'],'d');
lin('wood',['#9a6a40','#7a4f2c','#5a3720'],'d');
lin('iron',['#3b3633','#262220','#181514'],'v');
rad('tonk',['#fff2d6','#f0d4a2','#cfa267'],.45,.38,.7);
rad('shoyu',['#e3a75c','#b06a2c','#6e3613'],.45,.38,.7);
rad('miso',['#f6c07a','#d58d42','#985720'],.45,.38,.7);
rad('tori',['#ffe9b0','#f1c46e','#c8913a'],.45,.38,.7);
rad('spicy',['#ffa36a','#e4582e','#9e2415'],.45,.38,.7);
rad('crema',['#ffefd2','#f6c897','#d79a62'],.45,.38,.7);
rad('dashi',['#f6e2b6','#dcb67c','#ad8247'],.45,.38,.7);
rad('soya',['#cf9150','#93521f','#56290c'],.45,.38,.7);
rad('curry',['#e8a844','#bc761d','#7c460c'],.45,.38,.7);
rad('rice',['#ffffff','#f7f2e8','#e3dacb']);
lin('riceS',['#fffdf8','#f2ece1','#e0d7c7']);
lin('pork',['#d6925a','#a85d2e','#70351a'],'d');
lin('beef',['#b8644a','#84392a','#521d14'],'d');
lin('sear',['#8a4a2c','#5e2c18','#3a170c'],'d');
lin('salmon',['#ffb985','#f88b4f','#e1612f'],'d');
lin('tuna',['#e0505a','#b3283a','#7a1224'],'d');
lin('hama',['#fde8dc','#f4c6af','#e3a088'],'d');
lin('eel',['#b06a34','#743818','#3c1a08'],'d');
lin('akami',['#d22c3c','#a3182c','#6c0c1c'],'d');
lin('chutoro',['#ee7c84','#d24c5c','#a82c40'],'d');
lin('otoro',['#fbc4c6','#f39aa2','#e0707e'],'d');
lin('temp',['#fde7a2','#f0c060','#c98a2e'],'d');
lin('panko',['#f6cf86','#dfa04a','#b3722a'],'d');
lin('avo',['#e8f2a2','#b8d66c','#7fa63a'],'v');
lin('mango',['#ffe68a','#ffc53e','#f2951c'],'d');
rad('yolk',['#ffd98a','#ffa62a','#e0680e'],.4,.35,.75);
rad('white',['#ffffff','#f7f0e3','#e3d6c0']);
lin('corn',['#fff3b0','#ffd44e','#e0a618']);
lin('nori',['#2f4334','#1a281e','#0d1610'],'d');
lin('cheese',['#fffffb','#f8f3e7','#e9e0cc']);
lin('shrimp',['#ffc19c','#ff8d5e','#e25e36'],'d');
lin('kani',['#ff6a55','#e2453a']);
rad('tofu',['#ffffff','#f6f0e2','#e4d9c3']);
lin('bun',['#f8c578','#e0913a','#a85c1e'],'v');
lin('octo',['#fff6f2','#f6e2dc']);
rad('ball',['#ffffff',['#ffffff',.2],['#000',.25]],.35,.3,.8);
lin('glaze',['#a6622c','#6a3412','#3e1c08'],'d');
lin('coffee',['#6b3e22','#3c1f0e','#22110a'],'d');
rad('vanilla',['#fffdf4','#f8eed6','#e6d2a8']);
rad('choc',['#9a6440','#6a3a1e','#3e1e0c']);
rad('matcha',['#dcebb0','#a9cc6c','#74a03e']);
rad('straw',['#ffd2da','#f59bb0','#d9657e']);
rad('mangoB',['#fff0b0','#ffd166','#f2a42a']);
rad('marble',[['#ffffff',.95],['#bfe9ea',.55],['#5fb4b8',.7]],.35,.3,.8);
lin('glass',[['#ffffff',.16],['#ffffff',.03],['#ffffff',.1]],'h');
rad('veg',['#9fdb6a','#5ea33a','#2f6b22']);

/* ---------- utilidades de forma ---------- */
const blob=(rx,ry,n=8,ir=.18)=>{const p=[];for(let i=0;i<n;i++){const a=i/n*6.2832,k=1-ir/2+rnd()*ir;p.push([Math.cos(a)*rx*k,Math.sin(a)*ry*k]);}
  const m=(a,b)=>[(a[0]+b[0])/2,(a[1]+b[1])/2];let s=m(p[n-1],p[0]),d=`M${f(s[0])},${f(s[1])}`;
  for(let i=0;i<n;i++){const a=p[i],b=m(a,p[(i+1)%n]);d+=` Q${f(a[0])},${f(a[1])} ${f(b[0])},${f(b[1])}`;}return d+'Z';};
const pos=(F,a,r)=>F.t==='r'?[Math.cos(a*Math.PI/180)*r*F.w,Math.sin(a*Math.PI/180)*r*F.h]:[Math.cos(a*Math.PI/180)*r*F.rx,Math.sin(a*Math.PI/180)*r*F.ry];
const hal=(i,b)=>{let q=1,r=0;while(i>0){q/=b;r+=q*(i%b);i=Math.floor(i/b);}return r;};
const pts=(F,n,k=.84)=>{const a=[],o=1+Math.floor(rnd()*60),t0=rnd()*6.283;
  for(let i=0;i<n;i++){
    if(F.t==='r')a.push([(hal(i+o,2)*2-1)*F.w*k,(hal(i+o,3)*2-1)*F.h*k]);
    else{const r=Math.sqrt((i+.5)/n)*k,t=t0+i*2.39996;a.push([r*Math.cos(t)*F.rx+rr(-2,2),r*Math.sin(t)*F.ry+rr(-1,1)]);}
  }return a.sort((p,q)=>p[1]-q[1]);};
const cl=(cx,cy,n,rx,ry)=>{const a=[];for(let i=0;i<n;i++){const t=rnd()*6.283,r=Math.sqrt(rnd());a.push([cx+Math.cos(t)*r*rx,cy+Math.sin(t)*r*ry]);}return a.sort((p,q)=>p[1]-q[1]);};
const grains=(cx,cy,rx,ry,n,cols=['#ffffff','#f3ecdf','#e7ddcc'],rect)=>{let s='';for(let i=0;i<n;i++){let x,y;if(rect){x=cx+rr(-rx,rx);y=cy+rr(-ry,ry);}else{const a=rnd()*6.283,r=Math.sqrt(rnd());x=cx+Math.cos(a)*r*rx;y=cy+Math.sin(a)*r*ry;}
  const g=Math.round(rr(0,180));s+=`<ellipse cx="${f(x)}" cy="${f(y)}" rx="2.7" ry="1.35" fill="${pick(cols)}" transform="rotate(${g} ${f(x)} ${f(y)})"/>`;}return s;};
const ext=F=>F.t==='r'?F.w:F.rx, dep=F=>F.t==='r'?F.h:F.ry;

/* chorrito de salsa en zigzag */
const zz=(F,c,hl,w=3.4,n=7,k=.86)=>{const W=ext(F)*k,h=dep(F)*.62;const p=[];for(let i=0;i<=n;i++)p.push([-W+2*W*i/n,(i%2?h:-h)*rr(.55,1)]);
  let d=`M${f(p[0][0])},${f(p[0][1])}`;for(let i=1;i<p.length;i++){const a=p[i-1],b=p[i],dx=(b[0]-a[0])/2;d+=` C${f(a[0]+dx)},${f(a[1])} ${f(b[0]-dx)},${f(b[1])} ${f(b[0])},${f(b[1])}`;}
  return P(d,'none',K('rgba(0,0,0,.28)',w+1.5,RC)+' transform="translate(1.5,2.5)"')+P(d,'none',K(c,w,RC))+P(d,'none',K(hl,w*.3,RC)+' transform="translate(-.6,-.9)" opacity=".8"');};
/* charco de salsa */
const pool=(x,y,rx,ry,c1,c2)=>G(T(x,y),P(blob(rx,ry,11,.22),c1)+P(blob(rx*.78,ry*.7,9,.25),c2,' opacity=".55"')+E(-rx*.32,-ry*.38,rx*.26,ry*.16,'rgba(255,255,255,.32)'));
/* cubo en perspectiva */
const cube=(x,y,s,c1,c2,c3,sy=.62,extra='')=>{const h=s*sy,d=s*.3;return G(T(x,y),SH(d*.5,h*.6,s*.68,s*.2)+P(`M${f(-s/2)},${f(-h/2)}h${f(s)}v${f(h)}h${f(-s)}Z`,c2)+P(`M${f(-s/2)},${f(-h/2)}l${f(d)},${f(-d*.75)}h${f(s)}l${f(-d)},${f(d*.75)}Z`,c1)+P(`M${f(s/2)},${f(-h/2)}l${f(d)},${f(-d*.75)}v${f(h)}l${f(-d)},${f(d*.75)}Z`,c3)+extra);};
/* esfera */
const ball=(x,y,r,fill,hl=.55)=>SH(x+r*.18,y+r*.78,r*.95,r*.3,.35)+C(x,y,r,fill)+C(x,y,r,u('ball'),' opacity=".5"')+E(x-r*.36,y-r*.42,r*.3,r*.18,`rgba(255,255,255,${hl})`);
/* rebanada (pescado, carne) */
const slab=(x,y,r,L,W,top,front,lines=0,lc='rgba(255,240,228,.8)',gl=.35)=>{let s=SH(3,W*.5,L*.52,W*.42)+R(-L/2,-W/2+2.6,L,W,W*.36,front)+R(-L/2,-W/2,L,W,W*.36,top);
  for(let i=0;i<lines;i++){const xx=-L/2+L*(i+.75)/(lines+.5);s+=P(`M${f(xx-W*.28)},${f(-W/2+1.6)} q${f(W*.22)},${f(W*.42)} ${f(W*.52)},${f(W-3.2)}`,'none',K(lc,1.5,RC));}
  s+=R(-L/2+W*.3,-W/2+1.4,L*.5,1.7,.85,`rgba(255,255,255,${gl})`);return G(T(x,y,r),s);};
/* pieza irregular (pollo, pescado, carne) */
const chunk=(x,y,rx,ry,fill,edge,hl=.3)=>G(T(x,y),SH(2,ry*.7,rx*.95,ry*.5)+P(blob(rx,ry,9,.3),fill,edge?K(edge,1):'')+E(-rx*.3,-ry*.35,rx*.35,ry*.22,`rgba(255,255,255,${hl})`));
/* tira (juliana) */
const strip=(x,y,r,L,w,c,c2)=>G(T(x,y,r),R(-L/2,-w/2+1,L,w,w/2,'rgba(0,0,0,.25)')+R(-L/2,-w/2,L,w,w/2,c)+(c2?R(-L/2+1,-w/2,L-2,w*.35,w*.2,c2):''));
/* hoja */
const leaf=(x,y,r,s,c,v,frill)=>G(T(x,y,r,s),SH(2,3,18,5,.22)+P(frill?'M-20,0C-17,-6-12,-10-6,-8C-2,-12 4,-12 8,-8C13,-10 19,-6 20,0C15,7 6,9 0,7C-6,9-15,7-20,0Z':'M-19,0C-11,-9 10,-10 19,0C10,8-11,8-19,0Z',c,K('rgba(0,0,0,.22)',.6))+P('M-16,0C-6,-1 6,1 17,0M-6,0l-4,-4M2,0l-3,-5M9,0l-3,-4M-6,0l-4,4M2,0l-3,4M9,0l-3,4','none',K(v,.9,RC)));
/* aro */
const ringE=(x,y,rx,ry,c,w,inner)=>E(x,y,rx,ry,inner||'none',K(c,w));

/* ---------- piezas reutilizables ---------- */
const chs=(x,y,r)=>G(T(x,y,r),SH(3,6,33,11)+E(0,3.5,33,12,'#5b2a10')+E(0,0,33,12,u('pork'))+E(0,0,33,12,'none',K('#4a200b',3.2))+E(0,0,29,10,'none',K('rgba(255,205,160,.4)',1.1))+P('M-22,-3C-10,-9 4,5 21,-2M-17,5C-5,1 8,9 22,3M-6,-8C2,-4 10,-9 17,-6','none',K('rgba(255,230,200,.65)',1.5,RC))+E(-9,-5,10,2.6,'rgba(255,255,255,.16)'));
const eg=(x,y,r)=>G(T(x,y,r),SH(3,6,22,9)+E(0,3,22,11,'#d6bf98')+E(0,0,22,11,u('white'))+E(0,0,22,11,'none',K('#c99a5e',2.4))+E(1,-.5,12,7,u('yolk'))+E(1,-.5,12,7,'none',K('rgba(255,160,50,.7)',1))+E(-2.5,-2.8,4,1.7,'rgba(255,255,255,.85)'));
const nr=(x,y,r)=>G(T(x,y,r),SH(2,5,19,7)+E(0,2.6,19,7,'#e3d8cb')+E(0,0,19,7,'#fffaf5',K('#f3c4cf',2.6,' stroke-dasharray="2.4 2.2"'))+G('scale(1,.38)',P('M0,0c3,-3 7,0 6,3c-1,5-10,5-11,-1c-1,-6 8,-9 13,-5c6,4 6,12-1,15','none',K('#ea6a8e',2.4,RC))));
const shr=(x,y,r,s=1)=>G(T(x,y,r,s),SH(2,7,20,6,.25)+P('M-12,8l-9,6 3,-9Z','#e0502a')+P('M-18,4C-20,-10-4,-16 10,-10C18,-6 20,2 14,8C10,4 4,-4-4,-2C-10,0-12,4-12,8Z',u('shrimp'),K('#d4522c',.8))+P('M-9,-9c1,4 1,7-1,10M-1,-11c1,4 1,8-1,11M7,-9c0,4-1,7-2,10','none',K('rgba(255,244,232,.85)',1.5,RC))+E(-4,-10,6,1.6,'rgba(255,255,255,.4)'));
const kn=(x,y,r,L=40)=>G(T(x,y,r),SH(2,6,L/2,4)+R(-L/2,-4.6,L,9.2,4.6,'#fbf3ee')+R(-L/2,-4.6,L,4.6,2.3,u('kani'))+P(`M${-L/2+4},2.6h${L-8}`,'none',K('rgba(0,0,0,.08)',1)));
const tps=(x,y,r,s=1)=>{let b='';for(let i=0;i<9;i++)b+=C(-24+i*6+rr(-1,1),rr(-6,5),rr(1.8,3),'#f8dc92');return G(T(x,y,r,s),SH(3,7,30,6)+P('M27,-2l12,-8-2,8 2,8-12,-6Z','#e4502a')+P('M27,-2l12,-8-2,8Z','#ff8a5c')+P(blob(31,9,13,.24),u('temp'),K('#b9782a',.8))+b+E(-8,-4,14,2,'rgba(255,255,255,.4)'));};
const pul=(x,y,r,s=1)=>G(T(x,y,r,s),SH(2,4,13,5)+E(0,2,13,6.5,'#7c2238')+E(0,0,13,6.5,u('octo'),K('#9a2d48',3))+C(-4,0,1.6,'#e8b8c2')+C(3,1,1.4,'#e8b8c2')+E(-3,-2.4,4,1.2,'rgba(255,255,255,.7)'));
const tam=(x,y,s=30)=>cube(x,y,s,'#ffe27a','#f5c234','#dca21c',.55,P(`M${-s/2},${-s*.08}h${s}M${-s/2},${s*.1}h${s}`,'none',K('rgba(190,120,20,.45)',1)));
const bead=(x,y,c='#ff7a1f')=>C(x,y,1.9,c)+C(x-.6,y-.6,.6,'rgba(255,255,255,.8)');
const sesame=(x,y,dark)=>`<ellipse cx="${f(x)}" cy="${f(y)}" rx="2.2" ry="1.1" fill="${dark?'#2b2622':'#f3e3bd'}" transform="rotate(${Math.round(rr(-60,60))} ${f(x)} ${f(y)})"/>`;
const pea=(x,y)=>C(x,y,2.6,'#7cc04a')+C(x-.8,y-.9,.8,'rgba(255,255,255,.6)');
const ring=(x,y,r,c,w,c2)=>E(x,y,r,r*.5,c2||'none',K(c,w));
const shiitake=(x,y,r,s=1)=>G(T(x,y,r,s),SH(2,5,15,5)+E(0,2,15,8,'#5a3618')+E(0,0,15,8,'#8a5a32')+E(0,0,15,8,'none',K('#4a2a12',1.4))+P('M-8,-4L8,4M-8,4L8,-4','none',K('#e8d2b0',1.6,RC))+E(-5,-3,4,1.4,'rgba(255,255,255,.25)'));
const champi=(x,y,r,s=1)=>G(T(x,y,r,s,s*.62),SH(1,10,13,4)+P('M-13,1C-13,-11 13,-11 13,1L5,1L5,11L-5,11L-5,1Z','#f2e6d0',K('#a8805a',1.4))+P('M-10,-1C-8,-7 8,-7 10,-1','none',K('#c9a77c',1.2)));
const brote=(x,y,r)=>G(T(x,y,r),P('M-14,0C-6,-5 6,4 14,-1','none',K('#f4efe0',2.2,RC))+C(14,-1,2.3,'#efe0a0'));
const jal=(x,y)=>SH(x+1,y+3,9,3)+E(x,y,9,4.3,'#2f7a2a')+E(x,y,7,3.2,'#a9d77a')+E(x,y,3.4,1.6,'#eaf5c8')+C(x-1.5,y,.8,'#f6f0c8')+C(x+1.6,y+.3,.8,'#f6f0c8');
const cuke=(x,y,s=1)=>G(T(x,y,0,s),SH(1,3,10,3)+E(0,0,10,4.6,'#2f6b2e')+E(0,0,8.4,3.7,'#d7efb3')+E(0,0,4,1.8,'#bfe08f')+C(-1.6,0,.7,'#f4f8e2')+C(1.6,0,.7,'#f4f8e2'));
const fruitW=(x,y,s,rind,flesh,seg)=>G(T(x,y,0,s),SH(1,4,14,4)+E(0,0,14,6.5,rind)+E(0,0,12,5.4,flesh)+P('M-11,0H11M0,-5V5M-8,-3.8L8,3.8M-8,3.8L8,-3.8','none',K(seg,.9))+E(-4,-2,4,1.4,'rgba(255,255,255,.5)'));
const straw=(x,y,s=1)=>G(T(x,y,0,s),SH(1,6,10,3)+P('M0,9C-9,5-11,-4-6,-8C-3,-10 3,-10 6,-8C11,-4 9,5 0,9Z',u('straw'))+P('M-4,-9l4,-4 4,4Z','#4f8f2c')+C(-3,-2,.8,'#fff2b0')+C(2,-3,.8,'#fff2b0')+C(0,2,.8,'#fff2b0')+C(-4,3,.8,'#fff2b0')+C(4,2,.8,'#fff2b0'));
const kiwi=(x,y,s=1)=>G(T(x,y,0,s),SH(1,4,13,4)+E(0,0,13,6,'#7a5a2a')+E(0,0,11.5,5.2,'#8cc63e')+E(0,0,4,2,'#f2f6d6')+[0,1,2,3,4,5,6,7].map(i=>C(Math.cos(i*.785)*7,Math.sin(i*.785)*3.2,.8,'#1c1a12')).join(''));
const apple=(x,y,r)=>G(T(x,y,r),SH(1,4,13,4)+P('M-13,2C-13,-6 13,-6 13,2C8,5-8,5-13,2Z','#f7efd2',K('#c8323a',2.2))+C(0,0,1,'#5a3618'));
const mangoC=(x,y,s=9)=>cube(x,y,s,'#ffe07a','#ffbe3a','#e99a1c');

Object.assign(window.RK=window.RK||{},{_core:{CX,Y0,VW,VH,DEF,rnd,rr,pick,f,hash,u,E,C,P,K,RC,T,G,SH,R,blob,pos,pts,cl,grains,ext,dep,zz,pool,cube,ball,slab,chunk,strip,leaf,ringE,chs,eg,nr,shr,kn,tps,pul,tam,bead,sesame,pea,ring,shiitake,champi,brote,jal,cuke,fruitW,straw,kiwi,apple,mangoC,setSeed:v=>{S=v;}}});
})();

/* ---------- ingredientes ---------- */
(()=>{
const RK=window.RK;
const {rnd,rr,pick,f,u,E,C,P,K,RC,T,G,SH,R,blob,pos,pts,cl,grains,ext,dep,zz,pool,cube,ball,slab,chunk,strip,leaf,chs,eg,nr,shr,kn,tps,pul,tam,bead,sesame,pea,ring,shiitake,champi,brote,jal,cuke,fruitW,straw,kiwi,apple,mangoC}=RK._core;
const at=(F,o,a,r)=>pos(F,o.a??a,o.r??r);
const many=(arr,fn)=>arr.map(fn).join('');
const SAU={anguila:['#4a2410','#b26a3a'],tamarindo:['#7c3a14','#d58548'],spicy:['#ee7f36','#ffd2a6'],jalapeno:['#a9c96c','#eef7d4'],tonkatsu:['#3c1b0b','#9a5a34'],teriyaki:['#6b3410','#d08a48'],casa:['#5a2a12','#b97a48'],chile:['#e0482a','#ffb08a'],especial:['#a3261a','#f07a52']};
const BR={Tonkotsu:'tonk',Shoyu:'shoyu',Miso:'miso',Tori:'tori',spicy:'spicy',crema:'crema',dashi:'dashi',soya:'soya'};

const I={
/* caldos y bases de tazón */
caldo:(F,o)=>{const g=BR[o.c]||o.c||'tonk';let s=E(0,0,F.bx,F.by,u(g))+E(0,0,F.bx,F.by,'none',K('rgba(0,0,0,.28)',3));
  pts(F,26,.92).forEach(([x,y])=>{const r=rr(1.6,5.2);s+=E(x,y,r,r*.46,'rgba(255,246,220,.5)')+E(x-r*.3,y-r*.16,r*.36,r*.15,'rgba(255,255,255,.75)');});
  if(o.c==='dashi')pts(F,7,.7).forEach(([x,y])=>{s+=P(blob(rr(14,22),rr(4,6),8,.3),'rgba(255,240,210,.35)',` transform="translate(${f(x)},${f(y)})"`);});
  return s+P(`M${f(-F.bx*.72)},${f(-F.by*.3)} Q0,${f(-F.by*.86)} ${f(F.bx*.62)},${f(-F.by*.42)}`,'none',K('rgba(255,255,255,.3)',3,RC));},
salsaFondo:(F,o)=>{const [c1,c2]=SAU[o.s||'casa'];return pool(0,0,F.rx*.9,F.ry*.85,c1,c2);},
fideos:(F,o)=>{const col=o.col||'#f6dc8c',dk=o.dk||'#c99a42',w=o.w||3.3,rows=o.n||14,k=o.k||.86;let s=E(0,2,F.rx*k,F.ry*k*.92,o.bg||'#e2be62');
  const line=(d)=>P(d,'none',K(dk,w+1.7,RC)+' transform="translate(0,1.3)"')+P(d,'none',K(col,w,RC));
  for(let i=0;i<rows;i++){const yy=-F.ry*k*.86+i*(F.ry*k*1.72/(rows-1)),half=F.rx*k*Math.sqrt(Math.max(0,1-(yy/(F.ry*k*.95))**2));if(half<10)continue;
    const steps=Math.max(2,Math.round(2*half/rr(12,16))),per=2*half/steps,amp=rr(2.2,4.2);let d=`M${f(-half)},${f(yy)}`;for(let j=0;j<steps;j++)d+=` q${f(per/2)},${f((j%2?-1:1)*amp)} ${f(per)},0`;s+=line(d);}
  for(let i=0;i<7;i++){const x0=rr(-F.rx*.6,F.rx*.3),y0=rr(-F.ry*.5,F.ry*.4);s+=line(`M${f(x0)},${f(y0)} c${f(rr(10,20))},${f(rr(-10,-4))} ${f(rr(24,40))},${f(rr(4,10))} ${f(rr(40,60))},${f(rr(-3,3))}`);}
  return s;},
udon:(F,o)=>I.fideos(F,{col:'#fbf4df',dk:'#d9c9a2',w:6.4,n:8,bg:'#efe2c2'}),
fideosSalsa:(F,o)=>I.fideos(F,{col:'#e2a85a',dk:'#8a4a1c',bg:'#b8742e'}),
harusame:(F,o)=>{let s='';const k=o.k||.8;for(let i=0;i<22;i++){const x0=rr(-F.rx*k,F.rx*k*.4),y0=rr(-F.ry*k,F.ry*k);s+=P(`M${f(x0)},${f(y0)} c${f(rr(8,24))},${f(rr(-10,10))} ${f(rr(20,40))},${f(rr(-6,6))} ${f(rr(30,60))},${f(rr(-4,4))}`,'none',K('rgba(255,255,255,.7)',1.4,RC));}
  return E(0,0,F.rx*k,F.ry*k,'rgba(240,236,226,.18)')+s;},
arroz:(F,o)=>{const k=o.k||.95,rx=F.rx*k,ry=F.ry*k,h=o.h||ry*.9;let s=SH(0,ry*.4,rx,ry*.7,.25)+P(`M${f(-rx)},0 C${f(-rx)},${f(-h*1.25)} ${f(rx)},${f(-h*1.25)} ${f(rx)},0 A${f(rx)},${f(ry)} 0 0 1 ${f(-rx)},0Z`,o.fill||u('rice'));
  s+=grains(0,-h*.2,rx*.94,ry+h*.35,o.n||170,o.cols);return s+E(-rx*.25,-h*.55,rx*.35,ry*.3,'rgba(255,255,255,.35)');},
arrozFrito:(F,o)=>I.arroz(F,{...o,fill:'#e6c48a',cols:o.cols||['#e9c27a','#d9a85a','#f3d79a','#c98d40'],n:200})+many(pts(F,22,.8),([x,y])=>C(x,y-6,rr(1.5,2.6),pick(['#ffd54a','#7a3a14','#fff2b8'])+'')),
arrozTinta:(F,o)=>I.arroz(F,{...o,fill:'#2a2a2e',cols:['#26262a','#3a3a40','#141416','#4a4a52'],n:210}),

/* toppings de tazón por sector */
chashu:(F,o)=>{const[cx,cy]=at(F,o,-148,.5);return chs(cx-16,cy-5,-8)+chs(cx+16,cy+2,7)+(o.n===2?'':chs(cx-2,cy+10,-2));},
huevo:(F,o)=>{const[cx,cy]=at(F,o,32,.56);return eg(cx-14,cy-4,-8)+eg(cx+13,cy+4,10);},
naruto:(F,o)=>{const[cx,cy]=at(F,o,-32,.62);return nr(cx-10,cy-3,-6)+nr(cx+12,cy+3,8);},
elote:(F,o)=>{const[cx,cy]=at(F,o,140,.5);return many(cl(cx,cy,30,30,10),([x,y])=>R(x-4,y-3.2,8,6.4,2.6,u('corn'),K('#cf9718',.6))+E(x-1.4,y-1.5,1.5,.8,'rgba(255,255,255,.8)'));},
negi:(F,o)=>many(pts(F,o.n||26,.86),([x,y])=>{const r=rr(3.4,5.4),w=rnd()<.22;return E(x+1,y+1.5,r,r*.55,'rgba(0,0,0,.2)')+E(x,y,r,r*.55,w?'#eef5d8':'#a4d872',K(w?'#cfe1a8':'#4f8f2c',1.3))+E(x,y,r*.45,r*.25,w?'#f8fbea':'#dcf2b8');}),
rayu:(F,o)=>{let s=P(`M${f(-F.rx*.55)},-2 c18,-14 34,10 54,-2 s30,-12 48,2 s22,8 34,0`,'none',K('#c9301c',2.6,RC)+' opacity=".85"');
  pts(F,18,.85).forEach(([x,y])=>{const r=rr(2,4.6);s+=E(x,y,r,r*.5,'#d63a22')+E(x-r*.3,y-r*.2,r*.36,r*.15,'rgba(255,220,200,.85)');});
  pts(F,26,.8).forEach(([x,y])=>{s+=R(x,y,2.4,1.4,.3,'#7a1408',` transform="rotate(${Math.round(rr(0,180))} ${f(x)} ${f(y)})"`);});return s;},
brisket:(F,o)=>{const[cx,cy]=at(F,o,-150,.5);const sl=(x,y,r)=>G(T(x,y,r),SH(3,5,30,9)+P('M-31,-5C-18,-13 8,-12 30,-7C37,-2 35,6 27,9C6,13-16,12-31,7C-37,3-37,-2-31,-5Z',u('beef'),K('#3b120b',.9))+P('M-25,-1C-9,-6 9,2 25,-3M-20,5C-4,2 12,7 22,4','none',K('rgba(255,214,196,.5)',1.4,RC))+E(-8,-5,9,2,'rgba(255,255,255,.14)'));
  return sl(cx-14,cy-6,-10)+sl(cx+14,cy,6)+sl(cx-2,cy+9,-3);},
ajonjoli:(F,o)=>many(pts(F,o.n||50,.86),([x,y])=>sesame(x,y,rnd()<.25)),
jalapeno:(F,o)=>many(pts(F,o.n||7,.72),([x,y])=>jal(x,y)),
espinaca:(F,o)=>{const[cx,cy]=at(F,o,155,.5);return many(cl(cx,cy,8,22,8),([x,y])=>leaf(x,y,rr(-40,40),rr(.7,.95),pick(['#2f6b2a','#3a7a30','#285e24']),'#7fb85a'));},
moyashi:(F,o)=>{const[cx,cy]=at(F,o,o.a??165,o.r??.5);return many(cl(cx,cy,o.n||18,o.w||30,9),([x,y])=>brote(x,y,rr(-40,40)));},
tamagoC:(F,o)=>{const[cx,cy]=at(F,o,-20,.55);return tam(cx-12,cy-2,28)+tam(cx+14,cy+5,26);},
lechuga:(F,o)=>many(pts(F,o.n||12,.75),([x,y])=>leaf(x,y,rr(-60,60),rr(1,1.35),pick(['#9ccf63','#86c04f','#b4dc7c']),'#e2f3c4',1)),
zanahoria:(F,o)=>{const[cx,cy]=at(F,o,o.a??-30,o.r??.55);return many(cl(cx,cy,o.n||14,26,9),([x,y])=>strip(x,y,rr(-50,50),rr(18,26),2.6,'#f08a2c','#ffb366'));},
zanahoriaR:(F,o)=>{const[cx,cy]=at(F,o,-10,.6);return many(cl(cx,cy,5,22,7),([x,y])=>G(T(x,y),SH(1,3,8,3)+E(0,0,8,3.8,'#f07a22')+P('M-6,0l2,-2 2,2 2,-2 2,2 2,-2','none',K('#ffb06a',.8))));},
cherry:(F,o)=>{const[cx,cy]=at(F,o,20,.55);return many(cl(cx,cy,5,24,8),([x,y])=>ball(x,y,7,'#e2382a')+P(`M${f(x-3)},${f(y-6)}l3,2 3,-2-1,3`,'none',K('#3f7f2a',1.2,RC)));},
papa:(F,o)=>{const[cx,cy]=at(F,o,-150,.5);return many(cl(cx,cy,22,26,9),([x,y])=>strip(x,y,rr(-70,70),rr(16,24),2.4,'#f3c45a','#ffe39a'));},
vinagreta:(F,o)=>many(pts(F,24,.8),([x,y])=>{const r=rr(1.6,3.6);return E(x,y,r,r*.55,'rgba(226,170,60,.85)')+E(x-r*.3,y-r*.2,r*.35,r*.15,'rgba(255,255,255,.8)');}),
shiitake:(F,o)=>{const[cx,cy]=at(F,o,-150,.55);return shiitake(cx-14,cy-3,-6)+shiitake(cx+14,cy+3,8)+shiitake(cx,cy+8,0,.9);},
champinon:(F,o)=>{const[cx,cy]=at(F,o,o.a??-140,o.r??.55);return many(cl(cx,cy,5,24,8),([x,y])=>champi(x,y,rr(-25,25)));},
wakame:(F,o)=>{const[cx,cy]=at(F,o,o.a??150,o.r??.5);let s='';for(let i=0;i<7;i++){const x=cx+rr(-22,22),y=cy+rr(-7,7);s+=P(`M${f(x-14)},${f(y)} c5,-6 9,6 14,0 s9,-6 14,0`,'none',K('#1d5a33',5.2,RC)+' opacity=".92"')+P(`M${f(x-14)},${f(y-1.4)} c5,-6 9,6 14,0 s9,-6 14,0`,'none',K('#4c9a5c',1.1,RC));}return s;},
kakiage:(F,o)=>{const[cx,cy]=at(F,o,-120,.25);let b='';for(let i=0;i<16;i++)b+=C(rr(-26,26),rr(-9,8),rr(2.2,4),pick(['#f8d98c','#eebc5c','#f6cf7a']));
  for(let i=0;i<6;i++)b+=strip(rr(-18,18),rr(-6,6),rr(-40,40),rr(10,16),1.8,pick(['#f07a22','#5ea33a','#efe6b8']));return G(T(cx,cy),SH(3,8,32,9)+P(blob(32,13,12,.3),u('temp'),K('#b9782a',.8))+b+E(-10,-6,12,3,'rgba(255,255,255,.35)'));},
camaronT:(F,o)=>{const[cx,cy]=at(F,o,40,.45),n=o.n||3;let s='';for(let i=0;i<n;i++)s+=tps(cx-14+i*(28/Math.max(1,n-1))*1.2-8,cy-6+i*6,-18+i*12,.9);return s;},
col:(F,o)=>{const[cx,cy]=at(F,o,o.a??160,o.r??.5);let s='';for(let i=0;i<26;i++){const x=cx+rr(-26,26),y=cy+rr(-9,9);s+=P(`M${f(x-10)},${f(y)} q5,${f(rr(-4,4))} 10,0 t10,0`,'none',K(pick(['#eef3d6','#d9e8b0','#f6f8ea']),1.5,RC));}return s;},
cebolla:(F,o)=>{const[cx,cy]=at(F,o,o.a??30,o.r??.55);let s='';for(let i=0;i<6;i++){const x=cx+rr(-20,20),y=cy+rr(-7,7),r=rr(8,12);s+=P(`M${f(x-r)},${f(y)} A${f(r)},${f(r*.5)} 0 0 1 ${f(x+r)},${f(y)}`,'none',K('#f6eef4',3,RC))+P(`M${f(x-r)},${f(y)} A${f(r)},${f(r*.5)} 0 0 1 ${f(x+r)},${f(y)}`,'none',K('#c9a9c9',.8,RC));}return s;},
sirloin:(F,o)=>{const[cx,cy]=at(F,o,o.a??-150,o.r??.45);return many(cl(cx,cy,o.n||5,26,9),([x,y])=>slab(x,y,rr(-30,30),26,9,u('sear'),'#c95a5a',0,0,.2));},
pollo:(F,o)=>{const[cx,cy]=at(F,o,o.a??-30,o.r??.5);return many(cl(cx,cy,o.n||6,26,9),([x,y])=>chunk(x,y,rr(9,12),rr(6,7.5),o.c||'#d9a052',o.e||'#a8691e',.35));},
res:(F,o)=>{const[cx,cy]=at(F,o,o.a??-150,o.r??.5);return many(cl(cx,cy,o.n||6,26,9),([x,y])=>chunk(x,y,rr(9,12),rr(6,7),'#7a3a24','#4a1e10',.2));},
camaron:(F,o)=>{const[cx,cy]=at(F,o,o.a??40,o.r??.55);return many(cl(cx,cy,o.n||3,26,7),([x,y])=>shr(x,y,rr(-20,20),.95));},
salmonC:(F,o)=>{const[cx,cy]=at(F,o,o.a??-150,o.r??.45);return slab(cx-12,cy-4,-14,34,14,u('salmon'),'#c9502a',4)+slab(cx+10,cy+3,-6,34,14,u('salmon'),'#c9502a',4)+(o.n===2?'':slab(cx-2,cy+10,4,32,13,u('salmon'),'#c9502a',4));},
atunC:(F,o)=>{const[cx,cy]=at(F,o,o.a??-60,o.r??.55);return slab(cx-12,cy-3,-8,32,14,u('tuna'),'#6f1020',0)+slab(cx+12,cy+3,6,32,14,u('tuna'),'#6f1020',0)+(o.n===2?'':slab(cx,cy+10,-3,30,13,u('tuna'),'#6f1020',0));},
pulpo:(F,o)=>{const[cx,cy]=at(F,o,o.a??-110,o.r??.4);return many(cl(cx,cy,o.n||5,20,6),([x,y])=>pul(x,y,rr(-15,15)));},
kaniC:(F,o)=>{const[cx,cy]=at(F,o,o.a??90,o.r??.6);return kn(cx-6,cy-4,-8,36)+kn(cx+8,cy+3,6,36);},
masago:(F,o)=>{if(o.all)return many(pts(F,o.n||160,.9),([x,y])=>bead(x,y));const[cx,cy]=at(F,o,150,.55);return many(cl(cx,cy,o.n||60,16,6),([x,y])=>bead(x,y));},
salsa:(F,o)=>{const[c,h]=SAU[o.s||'casa'];return zz(F,c,h,o.w||3.4,o.n||7);},
tofu:(F,o)=>many(pts(F,o.n||7,.7),([x,y])=>cube(x,y,rr(11,14),'#fffdf6','#efe7d4','#ddd2bc')),
almeja:(F,o)=>many(pts(F,o.n||4,.6),([x,y])=>G(T(x,y,rr(-30,30)),SH(1,4,12,4)+P('M-12,2C-12,-8 12,-8 12,2Z','#cfc3b0',K('#8a7a64',1))+P('M-8,1C-6,-4 6,-4 8,1Z','#f3a26a')+P('M-8,-2l3,-3M-2,-5v-1M4,-4l3,2','none',K('#a8987e',.8)))),
pescado:(F,o)=>{const[cx,cy]=at(F,o,o.a??-130,o.r??.5);return many(cl(cx,cy,o.n||4,24,8),([x,y])=>G(T(x,y),chunk(0,0,12,7,'#f6efe2','#cfc2aa',.4)+P('M-6,-3q3,3 0,6M0,-4q3,3 0,7M6,-3q3,3 0,6','none',K('rgba(180,160,130,.6)',.8))));},
nueces:(F,o)=>many(pts(F,o.n||12,.75),([x,y])=>G(T(x,y,rr(-40,40)),SH(1,3,7,3)+P(blob(7,4.5,8,.35),'#a8743e',K('#6a4320',.8))+P('M-4,0c1,-2 3,2 4,0s3,-2 4,0','none',K('#e0b483',.8)))),
calamar:(F,o)=>many(pts(F,o.n||9,.78),([x,y])=>SH(x+1,y+3,10,3)+E(x,y,10,5,'none',K('#f6efe8',3.4))+E(x,y,10,5,'none',K('rgba(150,120,110,.5)',.6))),
vegMix:(F,o)=>{let s='';pts(F,o.n||40,.86).forEach(([x,y],i)=>{s+=i%3===0?pea(x,y):i%3===1?R(x-2.5,y-2,5,4,1,'#f08a2c'):R(x-2.5,y-2,5,4,1.6,u('corn'));});return s+I.negi(F,{n:10});},
furikake:(F,o)=>many(pts(F,70,.8),([x,y])=>R(x,y,rr(1.6,3.4),rr(1,2),.3,pick(['#1b2a1e','#26382a','#f3e3bd','#e8572c','#0f1a12']),` transform="rotate(${Math.round(rr(0,180))} ${f(x)} ${f(y)})"`)),
pepinoR:(F,o)=>many(pts(F,o.n||14,.8),([x,y])=>cuke(x,y,rr(.85,1.05))),
edamame:(F,o)=>many(pts(F,o.n||13,.8),([x,y])=>G(T(x,y,rr(-60,60)),SH(2,4,16,4)+P('M-16,2C-16,-4-10,-6-6,-4C-2,-7 2,-7 6,-4C10,-6 16,-4 16,2C10,6-10,6-16,2Z',u('veg'),K('#2f5f20',.8))+E(-6,-3,4,1.4,'rgba(255,255,255,.45)')+E(5,-3,3.5,1.2,'rgba(255,255,255,.35)'))),
glaseado:(F,o)=>{const[c,h]=SAU[o.s||'casa'];let s='';pts(F,o.n||18,.8).forEach(([x,y])=>{const r=rr(3,6);s+=E(x,y,r,r*.5,c,' opacity=".85"')+E(x-r*.3,y-r*.2,r*.3,r*.12,'rgba(255,255,255,.7)');});return s+many(pts(F,16,.8),([x,y])=>R(x,y,2.2,1.2,.3,'#8a160a'));},
};
RK.I=I;RK.SAU=SAU;
})();

/* ---------- makis, nigiris y platos ---------- */
(()=>{
const RK=window.RK,I=RK.I,SAU=RK.SAU;
const {rnd,rr,pick,f,u,E,C,P,K,RC,T,G,SH,R,blob,pos,pts,cl,grains,ext,dep,zz,pool,cube,ball,slab,chunk,strip,leaf,chs,eg,nr,shr,kn,tps,pul,tam,bead,sesame,pea,ring,shiitake,champi,brote,jal,cuke,fruitW,straw,kiwi,apple,mangoC}=RK._core;
const many=(arr,fn)=>arr.map(fn).join('');
/* palito de relleno a lo largo del rollo */
const STK={
  queso:['cheese','#e2d8c2','#fffef8'],pepino:['#cfe9a8','#2f6b2e','#e9f6d2',1],aguacate:['avo','#5f8a2a','#eef6c0'],salmon:['salmon','#c9502a','#ffd2b0',2],atun:['tuna','#6f1020','#f07a84'],
  tamago:['#f8cc3e','#d9a01c','#ffe58a',3],kampyo:['#b07a3e','#7a4a1c','#d6a46a'],shiitake:['#8a5a32','#4a2a12','#b88a5a'],zanahoria:['#f28a2c','#c9621a','#ffb86a'],
  manchego:['#f4d47a','#c9a23a','#fff0b0'],sirloin:['sear','#3a170c','#c96a6a'],katsu:['panko','#8a5418','#ffe0a0',4],kaniEmp:['panko','#8a5418','#ffe0a0',4],pescadoEmp:['panko','#8a5418','#ffe0a0',4],
  kani:['#fbf3ee','#e2453a','#ffffff',5],atunSpicy:['#e06a4a','#9a2a1c','#ffb08a',6]};
const stick=(F,k,y)=>{const [c,e,h,sp]=STK[k],L=F.w*1.84,t=k==='kampyo'?7:k==='zanahoria'?8:13,fill=c.startsWith('#')?c:u(c);let s=SH(0,t*.55+y,L/2,t*.45,.3);
  if(sp===5)return s+R(-L/2,y-t/2,L,t,t/2,'#fbf3ee')+R(-L/2,y-t/2,L,t*.48,t*.24,u('kani'))+E(L/2-2,y,3,t/2,'#f4e6e0');
  s+=R(-L/2,y-t/2+2,L,t,t/2,e)+R(-L/2,y-t/2,L,t,t/2,fill)+R(-L/2+6,y-t/2+1.6,L*.7,1.8,.9,h,' opacity=".8"');
  if(sp===1)s+=R(-L/2,y-t/2,L,2.6,1.3,'#2f6b2e');
  if(sp===2)for(let i=0;i<12;i++){const x=-L/2+10+i*L/12;s+=P(`M${f(x)},${f(y-t/2+1)} l5,${t-2}`,'none',K('rgba(255,236,220,.75)',1.2,RC));}
  if(sp===3)s+=P(`M${-L/2+3},${f(y)}h${L-6}`,'none',K('rgba(190,120,20,.5)',1));
  if(sp===4)for(let i=0;i<30;i++)s+=C(-L/2+rr(4,L-4),y+rr(-t/2+1,t/2-1),rr(1,2),'#f8dc92');
  if(sp===6)for(let i=0;i<20;i++)s+=C(-L/2+rr(4,L-4),y+rr(-t/2+1,t/2-1),rr(1.4,2.6),pick(['#b3283a','#f29a5a','#c9402c']));
  return s+E(L/2-2,y,3.2,t/2,h);};
const YS=[0,-8,8,-14,14];
const drape=(F,o,top,front,lines,edge)=>{const n=8,k=1,j=0,wd=F.w*2/n*1.04,sk=9,h=F.h*1.05;let s='';for(let i=0;i<n;i++){if(i%k!==j)continue;const x=-F.w+wd/2+i*(F.w*2-wd)/(n-1);
  const pg=(dy,c)=>P(`M${f(x-wd/2+sk)},${f(-h+dy)} L${f(x+wd/2+sk)},${f(-h+dy)} L${f(x+wd/2-sk)},${f(h+dy)} L${f(x-wd/2-sk)},${f(h+dy)}Z`,c,' stroke-linejoin="round"'+K(c,5));
  s+=SH(x+2,h+6,wd*.6,5,.3)+pg(3,front)+pg(0,top);
  if(lines)for(let q=0;q<3;q++){const yy=-h+6+q*(2*h-10)/2.4;s+=P(`M${f(x-wd/2+sk*(1-(yy+h)/h)+3)},${f(yy)} l${f(wd-8)},${f(8)}`,'none',K('rgba(255,236,220,.75)',1.4,RC));}
  if(edge)s+=P(`M${f(x+wd/2+sk)},${f(-h)} L${f(x+wd/2-sk)},${f(h)}`,'none',K(edge,3,RC));
  s+=P(`M${f(x-wd/2+sk+3)},${f(-h+3)} l${f(wd*.5)},0`,'none',K('rgba(255,255,255,.4)',1.6,RC));}return s;};
Object.assign(I,{
nori:(F,o)=>{let s=SH(0,F.h+8,F.w+14,8,.35)+R(-F.w-10,-F.h-8,(F.w+10)*2,(F.h+8)*2,5,u('nori'));for(let i=0;i<14;i++){const x=-F.w+i*F.w/7;s+=P(`M${f(x)},${f(-F.h-6)} l18,${f(F.h*2+12)}`,'none',K('rgba(120,160,120,.08)',2));}
  return s+R(-F.w-10,-F.h-8,(F.w+10)*2,1.4,.7,'rgba(255,255,255,.18)');},
arrozM:(F,o)=>R(-F.w,-F.h+3,F.w*2,F.h*2,8,'#d8cfbe')+R(-F.w,-F.h,F.w*2,F.h*2,8,u('riceS'))+grains(0,0,F.w-6,F.h-4,190,undefined,1),
stick:(F,o)=>stick(F,o.s,o.y??0),
salmonT:(F,o)=>drape(F,o,u('salmon'),'#c9502a',1),
atunT:(F,o)=>drape(F,o,u('tuna'),'#6f1020'),
unagiT:(F,o)=>drape(F,o,u('eel'),'#2c1206',0)+'',
mangoT:(F,o)=>drape(F,o,u('mango'),'#d8801a'),
aguacateT:(F,o)=>drape(F,o,u('avo'),'#5f8a2a',0,'#2f4a1a'),
quesoT:(F,o)=>R(-F.w*.95,-F.h*.9+3,F.w*1.9,F.h*1.8,10,'#e4dac6')+P(blob(F.w*.96,F.h*.92,16,.08),u('cheese'))+E(-F.w*.4,-F.h*.4,F.w*.3,3,'rgba(255,255,255,.7)'),
kaniT:(F,o)=>{let s='';for(let i=0;i<70;i++){const x=rr(-F.w*.9,F.w*.8),y=rr(-F.h*.85,F.h*.85),c=pick(['#fbf3ee','#fbf3ee','#e2453a','#ffd9b8']);s+=P(`M${f(x)},${f(y)} q${f(rr(4,8))},${f(rr(-3,3))} ${f(rr(10,18))},${f(rr(-2,2))}`,'none',K(c,1.6,RC));}return s;},
tampicoT:(F,o)=>P(blob(F.w*.92,F.h*.85,18,.1),'#f2934a')+many(pts(F,80,.85),([x,y])=>C(x,y,rr(1.4,3),pick(['#f7a866','#e2782e','#ffc08a']))),
kakiageT:(F,o)=>many(pts(F,110,.88),([x,y])=>C(x,y,rr(1.6,3.6),pick(['#f8d98c','#eebc5c','#d9962e','#f6cf7a']))),
wakameT:(F,o)=>{let s='';for(let i=0;i<34;i++){const x=rr(-F.w*.9,F.w*.75),y=rr(-F.h*.8,F.h*.8);s+=P(`M${f(x)},${f(y)} c5,-5 9,5 14,0 s9,-5 14,0`,'none',K(pick(['#2f8a3e','#3fa04c','#1d6a2e']),3.4,RC));}return s;},
capa:(F,o)=>{const g=o.p?'panko':'temp';let s=R(-F.w*1.02,-F.h*1.02+3,F.w*2.04,F.h*2.04,12,'#9a6020')+P(blob(F.w*1.04,F.h*1.08,22,.08),u(g));
  return s+many(pts(F,150,.95),([x,y])=>C(x,y,rr(1.2,3.2),pick(o.p?['#f6d08a','#c9822e','#e8ae5c']:['#fde7a2','#f0c060','#f8dc92'])));},
masagoR:(F,o)=>many(pts(F,o.n||190,.9),([x,y])=>bead(x,y)),

/* nigiri */
arrozN:(F,o)=>many(o.xs,x=>SH(x+2,12,30,7,.35)+P(`M${x-27},4 C${x-28},-14 ${x+28},-14 ${x+27},4 C${x+18},12 ${x-18},12 ${x-27},4Z`,u('rice'))+grains(x,-2,24,9,60)),
topN:(F,o)=>{const k=o.k;return many(o.xs,(x,i)=>{
  if(k==='tamago')return slab(x,-12,-4,60,22,'#ffd84a','#d99a1c',0,0,.4)+P(`M${x-26},${-14} h52 M${x-26},${-8} h52`,'none',K('rgba(190,120,20,.45)',1));
  if(k==='camaron')return G(T(x,-12,-4,1.25),shr(0,0,0,1.6));
  if(k==='pulpo')return slab(x,-11,-4,60,20,u('octo'),'#7c2238',0)+P(`M${x-29},${-19} c8,4 16,-4 24,0 s16,-4 34,0`,'none',K('#9a2d48',3,RC));
  if(k==='masago')return many(cl(x,-14,80,22,7),([a,b])=>bead(a,b));
  const M={atun:['tuna','#6f1020',0],salmon:['salmon','#c9502a',5],anguila:['eel','#2c1206',0],hamachi:['hama','#c98a74',3],kanikama:[0,0,0],akami:['akami','#5a0a16',0],chutoro:['chutoro','#8a1c2c',4],otoro:['otoro','#c45a66',6]}[k];
  if(k==='kanikama')return kn(x-6,-14,-4,54)+kn(x+4,-10,-4,54);
  return slab(x,-12,-4,62,20,u(M[0]),M[1],M[2],k==='anguila'?'rgba(30,10,0,.6)':'rgba(255,240,228,.8)')+(k==='anguila'?P(`M${x-24},${-17} l40,6`,'none',K('#d58548',1.6,' opacity=".7"')):'');});},
noriBand:(F,o)=>many(o.xs,x=>R(x-6,-24,12,34,2,u('nori'))),
gunkan:(F,o)=>many(o.xs,x=>SH(x+2,12,30,7,.35)+E(x,8,28,9,'#0e1610')+R(x-28,-14,56,22,4,u('nori'))+E(x,-14,28,9,'#1a281e')+E(x,-14,25,7.5,u('rice'))),

/* temaki */
cono:(F,o)=>SH(-10,26,110,12,.35)+P('M-104,24 L44,-46 C70,-40 82,-6 64,22 Z',u('nori'))+P('M-104,24 L44,-46','none',K('rgba(255,255,255,.12)',1.2))+E(54,-12,16,32,'#0b120d',' transform="rotate(-24 54 -12)"'),
arrozT:(F,o)=>G('rotate(-24 54 -12)',P(blob(18,30,10,.2),u('rice'),' transform="translate(56,-14)"')+grains(56,-14,13,24,40)),
topT:(F,o)=>{const k=o.k;if(k==='masago')return many(cl(60,-16,70,12,22),([a,b])=>bead(a,b));if(k==='tamago')return G('translate(66,-20) rotate(-60)',cube(0,0,46,'#ffe27a','#f5c234','#dca21c',.3));if(k==='camaron')return shr(68,-22,-70,1.5);if(k==='kanikama')return kn(66,-22,-62,56)+kn(72,-14,-58,52);if(k==='pulpo')return many([[64,-34],[66,-18],[70,-2]],([a,b])=>pul(a,b,-60,1.1));
  const M={atun:['tuna','#6f1020',0],salmon:['salmon','#c9502a',4],anguila:['eel','#2c1206',0],hamachi:['hama','#c98a74',3]}[k];return slab(68,-20,-62,62,18,u(M[0]),M[1],M[2]);},

/* sashimi */
sashimi:(F,o)=>{const th=o.g,M={atun:['tuna','#6f1020',0],salmon:['salmon','#c9502a',th?6:5],pulpo:['octo','#7c2238',0]}[o.k];const n=th?4:6,L=th?50:54,W=th?24:15;let s='';
  for(let i=0;i<n;i++){const x=-F.w*.55+i*(F.w*1.1/(n-1));s+=slab(x,-4+i*1.2,-12,L,W,u(M[0]),M[1],M[2])+(o.k==='pulpo'?P(`M${f(x-L/2)},${f(-4+i*1.2-W/2)} c12,-3 24,3 ${L},0`,'none',K('#9a2d48',3,RC)):'');}return s;},
});
})();

/* ---------- entradas, fuertes, postres y bebidas ---------- */
(()=>{
const RK=window.RK,I=RK.I,SAU=RK.SAU;
const {rnd,rr,pick,f,u,E,C,P,K,RC,T,G,SH,R,blob,pos,pts,cl,grains,ext,dep,zz,pool,cube,ball,slab,chunk,strip,leaf,chs,eg,nr,shr,kn,tps,pul,tam,bead,sesame,pea,ring,shiitake,champi,brote,jal,cuke,fruitW,straw,kiwi,apple,mangoC}=RK._core;
const many=(arr,fn)=>arr.map(fn).join('');
const st0=I.stick;
I.stick=(F,o)=>{if(o.s==='camaron')return many([-.75,-.38,0,.38,.75],(k,i)=>shr(k*F.w,(o.y||0)-2,i%2?8:-8,.8));if(o.s==='camaronT')return tps(-F.w*.42,o.y||0,180,.95)+tps(F.w*.42,o.y||0,0,.95);return st0(F,o);};
/* gyozas */
const GX=[[-84,-2,-8],[-46,2,-3],[-8,4,3],[30,3,8]];
const gyo=(x,y,r,sweet)=>G(T(x,y,r),SH(3,9,26,7,.38)+P('M-26,6C-26,-14 26,-14 26,6C14,11-14,11-26,6Z',sweet?u('temp'):'#f3e6cc',K(sweet?'#b9782a':'#d9c39a',.8))+P('M-26,6C-14,11 14,11 26,6C22,3-22,3-26,6Z',sweet?'#b9782a':'#c98a3a')+P('M-20,-4c2,4 0,6-2,8M-12,-9c2,5 0,9-2,12M-4,-11c2,5 0,10-2,14M4,-11c2,5 0,10-2,14M12,-9c2,5 0,9-2,12M20,-4c2,4 0,6-2,8','none',K(sweet?'#d9a04a':'#d6c29c',1.2,RC))+E(-8,-6,10,2.2,'rgba(255,255,255,.5)'));
/* posiciones de brochetas */
const SK=[[-116,-12,112,-2],[-112,10,118,20]];
const onSk=(s,t)=>{const[a,b,c,d]=SK[s];return [a+(c-a)*t,b+(d-b)*t];};
const YK=[.2,.34,.48,.62,.76,.9];
const TY=['pollo','pimiento','cebolla','pollo','pimiento','pollo'];
const piece=(k,x,y)=>k==='pollo'?chunk(x,y,13,9,'#e2a95a','#a8691e',.35):k==='pimiento'?cube(x,y,14,'#e2382a','#b8241a','#8a160e',.7):G(T(x,y),SH(1,6,11,4)+R(-10,-8,20,16,4,'#f4ecf0',K('#cbb3c9',1))+P('M-6,-8v16M0,-8v16M6,-8v16','none',K('#d9c6d6',.8)));
/* tempura */
const TPZ={veg:[['camote',-70,-6],['calabaza',-20,6],['brocoli',30,-4],['camote',76,6]],mixto:[['pescado',-70,-4],['camaron',-10,-8],['kakiage',50,4],['brocoli',-36,12],['calabaza',88,-6]],eby:[['kakiage',70,-12],['camaron',-74,-10],['camaron',-36,-2],['camaron',2,6],['camaron',40,14],['camaron',-50,16]]};
const raw=(k,x,y)=>k==='camote'?G(T(x,y),SH(1,5,16,5)+E(0,0,16,7,'#f29a4a',K('#7a3a5a',2.2))+E(-4,-2,6,1.6,'rgba(255,255,255,.35)')):k==='calabaza'?G(T(x,y),SH(1,5,17,5)+P('M-17,0A17,8 0 0 1 17,0Z','#e8f0c0',K('#3f7a2a',2.2))):k==='brocoli'?G(T(x,y),R(-3,-2,6,12,2,'#9cc86a')+many(cl(0,-6,9,10,5),([a,b])=>C(a,b,4,pick(['#3f7f2a','#4f9a34','#2f6b22'])))):k==='camaron'?G(T(x,y,-16),G('rotate(-90)',shr(0,0,0,1.05))):k==='pescado'?slab(x,y,-20,40,14,'#f6efe2','#d9ccb2',0,0,.4):G(T(x,y),many([0,1,2,3,4,5],()=>strip(rr(-12,12),rr(-4,4),rr(-60,60),rr(12,18),2,pick(['#f07a22','#5ea33a','#efe6b8']))));
const coat=(k,x,y)=>{const sz={camote:[22,10],calabaza:[22,10],brocoli:[16,14],camaron:[30,10],pescado:[26,12],kakiage:[26,12]}[k]||[22,10];let b='';for(let i=0;i<10;i++)b+=C(rr(-sz[0]*.7,sz[0]*.7),rr(-sz[1]*.6,sz[1]*.5),rr(1.8,3),'#fbe2a0');
  return G(T(x,y,k==='camaron'?-16:k==='pescado'?-20:0),SH(3,sz[1]*.8,sz[0],sz[1]*.4,.35)+(k==='camaron'?P(`M${sz[0]-2},-2l10,-7-1,7 1,7-10,-6Z`,'#e4502a'):'')+P(blob(sz[0],sz[1],12,.24),u('temp'),K('#b9782a',.8))+b+E(-sz[0]*.3,-sz[1]*.4,sz[0]*.35,2,'rgba(255,255,255,.4)'));};
/* mochi y postres */
const MOC={fresa:['straw','#fde2e8'],chocolate:['choc','#d8b8a0'],matcha:['matcha','#e6efcf'],mango:['mangoB','#fff1c8']};
const SALP={chocolate:['#4a2412','#9a6440'],cajeta:['#a8601e','#e0a050'],'frutos rojos':['#9c1430','#e2506a']};
/* bebidas */
const COL=(c,op=.85,b)=>({c,op,b});
const liquid=(F,o)=>{const t=o.top??-112;let s=P(`M-48,4 L${-48-(-t)/150*8},${t} A${f(48+(-t)/150*8)},12 0 0 0 ${f(48+(-t)/150*8)},${t} L48,4 A48,10 0 0 1 -48,4Z`,o.c,` opacity="${o.op??.85}"`);
  const wt=48+(-t)/150*8;s+=E(0,t,wt,12,o.c,' opacity=".95"')+E(0,t,wt,12,'rgba(255,255,255,.25)')+P(`M-30,${t+14} L-26,-6`,'none',K('rgba(255,255,255,.22)',4,RC));
  if(o.b)for(let i=0;i<26;i++)s+=C(rr(-38,38),rr(t+16,-4),rr(1,2.4),'none',K('rgba(255,255,255,.55)',.8));return s;};
Object.assign(I,{
gyozas:(F,o)=>many(GX,([x,y,r])=>gyo(x,y,r,o.sweet)),
gyozasD:(F,o)=>many([[-60,0,-6],[-14,4,2],[32,2,8]],([x,y,r])=>gyo(x,y,r,1)),
relleno:(F,o)=>many(GX,([x,y])=>G(T(x,y+2),SH(1,5,18,5)+P(blob(18,7,9,.25),'#c78470',K('#9a5a4a',.6))+many([0,1,2,3,4],()=>C(rr(-12,12),rr(-4,3),1,'#4f8f2c'))+E(-5,-3,6,1.6,'rgba(255,255,255,.3)'))),
salsaCuenco:(F,o)=>{const[c1,c2]=SAU[o.s||'chile'];return G(T(o.x??92,o.y??6),SH(2,10,30,8,.4)+E(0,4,30,11,'#12100e')+E(0,0,30,11,'#2a2522')+E(0,0,25,8.5,'#0c0a09')+pool(0,0,23,7.5,c1,c2)+many([0,1,2,3,4,5],()=>C(rr(-14,14),rr(-4,4),.9,'#fff2c0')));},
charco:(F,o)=>{const[c1,c2]=SAU[o.s||'anguila'];return pool(o.x||0,o.y||0,o.rx||F.rx*.85,o.ry||F.ry*.75,c1,c2);},
calamarB:(F,o)=>many([[-54,-6,-6],[6,4,4],[66,-4,-4]],([x,y,r])=>G(T(x,y,r),SH(2,8,34,6,.35)+P('M-6,-8L-26,-4M-6,-4L-30,2M-6,0L-28,8M-6,4L-24,12','none',K('#e8cfc2',2.4,RC))+P('M-8,0C-8,-10 18,-11 28,-6L40,-13 37,0 40,13 28,6C18,11-8,10-8,0Z','#f6e6da',K('#c9a28a',1))+many([0,1,2,3,4,5,6],()=>C(rr(0,30),rr(-5,5),rr(.8,1.6),'#c98a84'))+E(6,-5,12,2,'rgba(255,255,255,.45)'))),
surimiF:(F,o)=>many([[-54,-6,-6],[6,4,4],[66,-4,-4]],([x,y,r])=>kn(x+12,y,r,26)),
brochetas:(F,o)=>many(SK,([a,b,c,d])=>P(`M${a},${b} L${c},${d}`,'none',K('rgba(0,0,0,.35)',4.5,RC)+' transform="translate(1,3)"')+P(`M${a},${b} L${c},${d}`,'none',K('#c99a5e',3.6,RC))+P(`M${a},${b-1} L${c},${d-1}`,'none',K('#ecd2a6',1,RC))),
pieza:(F,o)=>{let s='';for(let k=0;k<2;k++)YK.forEach((t,i)=>{if(TY[i]===o.k){const[x,y]=onSk(k,t);s+=piece(o.k,x,y);}});return s;},
teriyakiB:(F,o)=>{let s='';for(let k=0;k<2;k++)YK.forEach((t,i)=>{if(TY[i]==='pollo'){const[x,y]=onSk(k,t);s+=E(x,y-3,12,5,'#7a3a12',' opacity=".75"')+E(x-4,y-5,5,1.6,'rgba(255,255,255,.55)');}});return s;},
esfera:(F,o)=>many([[-40,-2],[40,4]],([x,y])=>o.k==='core'?ball(x,y,14,'#f2934a')+many([0,1,2,3,4,5],()=>C(x+rr(-8,8),y+rr(-8,8),1.4,'#e2782e')):o.k==='queso'?ball(x,y,19,'#fbf8f0',.7):ball(x,y,24,u('panko'),.4)+many(Array(26).fill(0),()=>C(x+rr(-18,18),y+rr(-18,18),rr(1.2,2.4),pick(['#f6d08a','#c9822e','#e8ae5c'])))),
rolloP:(F,o)=>many([[-40,-6,-12],[14,8,8]],([x,y,r])=>G(T(x,y,r),SH(3,12,50,8,.38)+R(-48,-12,96,24,12,u('temp'),K('#b9782a',.8))+many(Array(18).fill(0),()=>C(rr(-40,40),rr(-8,8),rr(1.4,2.8),'#fbe2a0'))+E(46,0,6,11,'#e8c27a')+E(-20,-7,24,2.4,'rgba(255,255,255,.4)'))),
vegRollo:(F,o)=>many([[-40,-6,-12],[14,8,8]],([x,y,r])=>G(T(x,y,r),many(Array(16).fill(0),()=>strip(rr(-38,38),rr(-7,7),rr(-8,8),rr(24,40),2.2,pick(['#f07a22','#e8f0c0','#5ea33a','#d9e8b0']))))),
kushiS:(F,o)=>many([[-100,-6,80,-12],[-96,14,86,8]],([a,b,c,d])=>P(`M${a},${b} L${c},${d}`,'none',K('#c99a5e',3.4,RC))),
kushiF:(F,o)=>many([[-34,-8],[30,-10],[-30,12],[34,10]],([x,y])=>{const k=o.k;return k==='gouda'?cube(x,y,22,'#ffe08a','#f2c24a','#d9a12a',.62):k==='platano'?G(T(x,y),SH(1,7,18,5)+E(0,0,18,8,'#f6e0a0',K('#c9962e',1.6))+E(-5,-2,7,2,'rgba(255,255,255,.4)')):k==='camaron'?shr(x,y,0,1.1):k==='salmon'?slab(x,y,0,30,13,u('salmon'),'#c9502a',3):k==='kanikama'?kn(x,y,0,30):k==='queso'?G(T(x,y+4),E(0,0,12,6,'#fffdf4',K('#e4dac6',1))):'';}),
kushiC:(F,o)=>many([[-34,-8],[30,-10],[-30,12],[34,10]],([x,y])=>G(T(x,y),SH(3,9,26,7,.35)+P(blob(26,13,12,.2),u('panko'),K('#9a6020',.8))+many(Array(16).fill(0),()=>C(rr(-20,20),rr(-9,8),rr(1.2,2.4),pick(['#f6d08a','#c9822e','#e8ae5c'])))+E(-8,-6,10,2,'rgba(255,255,255,.35)'))),
calabaza:(F,o)=>{const[cx,cy]=pos(F,o.a??-160,o.r??.6);return many(cl(cx,cy,5,22,8),([x,y])=>raw('calabaza',x,y).replace('<g transform="','<g transform="scale(.9) '));},
camote:(F,o)=>{const[cx,cy]=pos(F,o.a??-20,o.r??.62);return many(cl(cx,cy,4,22,7),([x,y])=>raw('camote',x,y));},
brocoli:(F,o)=>{const[cx,cy]=pos(F,o.a??60,o.r??.6);return many(cl(cx,cy,4,22,6),([x,y])=>raw('brocoli',x,y));},
morron:(F,o)=>{const[cx,cy]=pos(F,o.a??110,o.r??.6);return many(cl(cx,cy,10,24,8),([x,y])=>strip(x,y,rr(-50,50),rr(18,24),4,pick(['#e2382a','#f6c12a','#3f8a2a']),'rgba(255,255,255,.3)'));},
salmonF:(F,o)=>{const[cx,cy]=pos(F,o.a??-90,o.r??.15);return slab(cx,cy,-4,74,26,u('salmon'),'#a8401e',6,'rgba(255,240,228,.8)')+many([-20,0,20],d=>P(`M${cx+d-6},${cy-12} l10,22`,'none',K('rgba(60,20,8,.55)',2.4,RC)));},
tempCrudo:(F,o)=>many(TPZ[o.k],([k,x,y])=>raw(k,x,y)),
tempCapa:(F,o)=>many(TPZ[o.k],([k,x,y])=>coat(k,x,y)),
tempPieza:(F,o)=>many(TPZ[o.k].filter(p=>p[0]===o.p||(o.p==='veg'&&['camote','calabaza','brocoli'].includes(p[0]))),([k,x,y])=>raw(k,x,y)),
curryS:(F,o)=>pool(34,4,84,22,'#a8641a','#d99a3a')+E(10,-2,30,4,'rgba(255,255,255,.2)'),
arrozCurry:(F,o)=>G('translate(-56,-2)',I.arroz({t:'e',rx:52,ry:18},{k:1,h:22,n:90})),
papaC:(F,o)=>many(cl(36,6,6,34,8),([x,y])=>cube(x,y,rr(11,14),'#f8e6a8','#e9cf80','#d2b462')),
zanahoriaC:(F,o)=>many(cl(70,0,5,22,6),([x,y])=>cube(x,y,rr(9,12),'#ff9a3a','#e9781c','#c95e10')),
katsuS:(F,o)=>many([-36,-14,8,30,52],(x,i)=>G(T(x,-10+i*1.5,-8),SH(3,9,12,4,.35)+R(-11,-9,22,20,6,'#8a5418')+R(-11,-11,22,20,6,u('panko'))+R(-8,-7,16,13,4,o.c||'#f6efe2')+many([0,1,2,3,4],()=>C(rr(-9,9),rr(-10,-6),1.2,'#f6d08a')))),
pan:(F,o)=>{const top=o.top;if(top)return SH(0,10,F.w*.98,8,.35)+P(`M${-F.w*.96},6 C${-F.w*.96},-26 ${F.w*.96},-26 ${F.w*.96},6 Z`,u('bun'),K('#8a4a18',1))+E(-F.w*.3,-12,F.w*.35,4,'rgba(255,255,255,.35)')+many([0,1,2,3,4,5],()=>sesame(rr(-F.w*.6,F.w*.6),rr(-14,-2)));
  return SH(0,14,F.w,8,.35)+R(-F.w,-F.h*.6+6,F.w*2,F.h*1.2+6,10,'#a85c1e')+R(-F.w,-F.h*.6,F.w*2,F.h*1.2,10,'#f8e2b4',K('#c9822e',3))+many(Array(40).fill(0),()=>C(rr(-F.w*.85,F.w*.85),rr(-F.h*.45,F.h*.45),rr(.6,1.4),'#e6c890'));},
katsuSlab:(F,o)=>SH(0,14,F.w*.95,8,.4)+R(-F.w*.92,-F.h*.5+8,F.w*1.84,F.h,8,'#8a5418')+R(-F.w*.92,-F.h*.5,F.w*1.84,F.h,8,u('panko'))+many(Array(70).fill(0),()=>C(rr(-F.w*.88,F.w*.88),rr(-F.h*.45,F.h*.45),rr(1.2,2.6),pick(['#f6d08a','#c9822e','#e8ae5c']))),
mochiR:(F,o)=>many([[-38,0],[38,4]],([x,y],i)=>ball(x,y,15,u(MOC[o.v[i]][0]))),
mochiM:(F,o)=>many([[-38,0],[38,4]],([x,y],i)=>ball(x,y,22,MOC[o.v[i]][1],.8)+many(Array(14).fill(0),()=>C(x+rr(-16,16),y+rr(-16,10),rr(.6,1.2),'rgba(255,255,255,.85)'))),
salsaP:(F,o)=>{const[c1,c2]=SALP[o.v]||SALP.chocolate;return pool(0,4,F.rx*.75,F.ry*.7,c1,c2);},
scoop:(F,o)=>G(T(o.x||0,o.y||-6),ball(0,0,o.r||18,u('vanilla'),.7)+P(`M${-(o.r||18)},2 q4,6 8,2 t8,2 8,0 8,2 6,-2`,'none',K('#efe0bc',2.4,RC))),
choux:(F,o)=>G('translate(0,-6)',ball(0,0,25,u('temp'),.45)+P('M-20,-4c6,-6 12,2 18,-6s14,4 20,-2','none',K('#b9782a',1.4,RC))),
capeado:(F,o)=>G('translate(0,-6)',SH(4,24,30,8,.4)+P(blob(30,29,14,.14),u('temp'),K('#b9782a',1))+many(Array(30).fill(0),()=>C(rr(-22,22),rr(-22,22),rr(1.6,3.2),'#fbe2a0'))+E(-10,-14,10,4,'rgba(255,255,255,.45)')),
gelatina:(F,o)=>{let s='';[[-22,-8],[14,-6],[-4,-22],[24,-30],[-26,-36],[2,-48],[-18,-60],[20,-62]].forEach(([x,y])=>{s+=cube(x,y,22,'rgba(120,70,40,.95)','rgba(70,36,16,.95)','rgba(50,24,10,.95)',.8)+E(x-5,y-8,4,1.4,'rgba(255,255,255,.4)');});return s;},
crema:(F,o)=>G(T(0,o.y||0),P(blob(40,10,12,.2),'#e8cfa4')+P('M-30,0c10,-6 20,6 30,0s20,-6 30,0','none',K('#c99a5e',1.6,RC))+E(-12,-4,12,2.4,'rgba(255,255,255,.5)')),
liquido:(F,o)=>liquid(F,o),
agua:(F,o)=>{let s=E(0,0,50,12,'rgba(220,240,255,.16)',K('rgba(255,255,255,.4)',1))+E(-14,-4,16,3,'rgba(255,255,255,.3)');for(let i=0;i<(o.min?26:9);i++){const x=rr(-40,40),y=rr(-8,8);s+=o.min?C(x,y,rr(1.2,2.8),'none',K('rgba(255,255,255,.75)',1)):E(x,y,2.4,1.4,'rgba(255,255,255,.5)');}return s;},
fruta:(F,o)=>{const k=o.k;if(k==='limon')return fruitW(-18,-2,1.25,'#9cc43a','#eaf5a8','#c8dc7a')+fruitW(20,3,1.1,'#9cc43a','#eaf5a8','#c8dc7a');if(k==='naranja')return fruitW(-16,-2,1.3,'#f08a1c','#ffc56a','#f6a840')+fruitW(20,4,1.1,'#f08a1c','#ffc56a','#f6a840');
  if(k==='fresa')return straw(-20,0,1.2)+straw(8,4,1.1)+straw(26,-3,1);if(k==='mango')return many([[-24,0],[-6,4],[12,-2],[28,4],[2,-6]],([x,y])=>mangoC(x,y,11));if(k==='kiwi')return kiwi(-16,0,1.2)+kiwi(18,3,1.05);if(k==='manzana')return apple(-16,0,-10)+apple(16,3,12);if(k==='pepino')return cuke(-20,0,1.3)+cuke(2,4,1.2)+fruitW(24,-2,1,'#9cc43a','#eaf5a8','#c8dc7a');return '';},
canica:(F,o)=>ball(0,0,10,u('marble'),.9),
});
RK.MOC=MOC;
})();

/* ---------- vajilla, rollos terminados, recetas y dibujo ---------- */
(()=>{
const RK=window.RK,I=RK.I,SAU=RK.SAU,MOC=RK.MOC;
const {CX,Y0,VW,VH,DEF,rnd,rr,pick,f,hash,u,E,C,P,K,RC,T,G,SH,R,blob,grains,ext,zz,setSeed}=RK._core;
const many=(arr,fn)=>arr.map(fn).join('');
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const sc=(s,c)=>`<g transform="scale(${s})">${c}</g>`;
const bowlBack=()=>E(0,130,156,18,u('shadow'))+P('M-56,112L-60,126Q0,134 60,126L56,112Z','#141110')+P('M-152,0C-150,72-96,120 0,122C96,120 150,72 152,0Z',u('bowl'))+P('M-140,34C-104,86 104,86 140,34','none',K('rgba(226,88,58,.6)',1.3))+P('M-146,18C-110,74 110,74 146,18','none',K('rgba(242,236,226,.1)',1))+P('M-122,26C-112,58-86,86-52,102','none',K('rgba(255,255,255,.09)',7,RC))+E(0,0,152,37,'#241f1b')+E(0,1,142,32,u('bowlIn'))+P('M-148,-6A152,37 0 0 1 148,-6','none',K('rgba(255,255,255,.12)',1.2));
const bowlFront=()=>P('M-152,0A152,37 0 0 0 152,0L142,1A142,32 0 0 1-142,1Z','#2a2420')+P('M-150,5A152,37 0 0 0 150,5','none',K('rgba(255,255,255,.2)',1.4));
const plateBack=()=>E(0,26,182,22,u('shadow'))+E(0,8,170,46,'#141211')+E(0,0,170,44,u('plate'))+E(0,0,170,44,'none',K('rgba(255,255,255,.16)',1.2))+E(0,2,128,32,u('plateIn'))+E(0,2,128,32,'none',K('rgba(0,0,0,.35)',1.5))+E(0,0,154,39,'none',K('rgba(226,88,58,.32)',.8))+many(Array(40).fill(0),()=>{const a=rnd()*6.28,r=.75+rnd()*.22;return C(Math.cos(a)*170*r,Math.sin(a)*44*r,.8,'rgba(242,236,226,.18)');});
const slateBack=()=>E(0,46,196,18,u('shadow'))+P('M-178,36L178,36L178,46L-178,46Z','#121110')+P('M-162,-40L162,-40L178,36L-178,36Z',u('slate'))+many([0,1,2,3,4,5,6],i=>P(`M${-150+rr(-10,10)},${-30+i*10} q${rr(80,140)},${rr(-3,3)} ${rr(200,290)},0`,'none',K('rgba(255,255,255,.035)',1.2)))+P('M-162,-40L162,-40','none',K('rgba(255,255,255,.16)',1))+P('M-178,36L178,36','none',K('rgba(255,255,255,.1)',1));
const boardBack=()=>E(0,44,170,16,u('shadow'))+P('M-150,34L150,34L150,46L-150,46Z','#4a2c16')+P('M-136,-38L136,-38L150,34L-150,34Z',u('wood'))+many([0,1,2,3,4,5,6],i=>P(`M-140,${-30+i*10} q140,${rr(-4,4)} 280,0`,'none',K('rgba(60,30,10,.25)',1)))+P('M-136,-38L136,-38','none',K('rgba(255,255,255,.18)',1));
const teppanBack=()=>E(0,24,190,24,u('shadow'))+E(0,14,182,50,'#4a2c16')+E(0,8,182,50,u('wood'))+E(0,6,164,43,'#0e0c0b')+E(0,0,164,43,u('iron'))+E(0,0,150,38,'#1e1b19')+E(0,0,150,38,'none',K('rgba(255,255,255,.08)',1.2));
const glassBack=()=>E(0,16,84,11,u('shadow'))+P('M-50,8L-58,-150A58,13 0 0 1 58,-150L50,8Z','rgba(255,255,255,.035)')+E(0,-150,58,13,'none',K('rgba(255,255,255,.25)',1.2))+E(0,8,50,11,'rgba(255,255,255,.06)');
const glassFront=()=>P('M-58,-150L-50,8A50,11 0 0 0 50,8L58,-150','none',K('rgba(255,255,255,.35)',1.3))+P('M-58,-150A58,13 0 0 0 58,-150','none',K('rgba(255,255,255,.5)',1.5))+P('M-45,-134L-39,-8','none',K('rgba(255,255,255,.2)',5,RC))+P('M41,-130L37,-40','none',K('rgba(255,255,255,.12)',2.5,RC))+P('M-50,8A50,11 0 0 0 50,8L50,16A50,11 0 0 1-50,16Z','rgba(255,255,255,.12)');
const BOT='M-34,8L-36,-88C-36,-108-16,-110-14,-126L-12,-146C-21,-152-21,-166-12,-170L-12,-190L12,-190L12,-170C21,-166 21,-152 12,-146L14,-126C16,-110 36,-108 36,-88L34,8Z';
const bottleBack=()=>E(0,16,64,10,u('shadow'))+P(BOT,'rgba(150,220,215,.12)')+R(-13,-198,26,10,3,'#2e6fb0');
const bottleFront=()=>P(BOT,'none',K('rgba(220,255,250,.5)',1.4))+P('M-27,-84L-25,-6','none',K('rgba(255,255,255,.3)',4,RC))+P('M-9,-140L-8,-128','none',K('rgba(255,255,255,.4)',2,RC));
const B={
  bowl:{k:1.18,F:{t:'e',rx:120,ry:29,bx:136,by:31},L0:96,back:bowlBack,front:bowlFront,at0:4},
  sbowl:{k:1.15,F:{t:'e',rx:95,ry:23,bx:108,by:25},L0:80,back:()=>sc(.79,bowlBack()),front:()=>sc(.79,bowlFront()),at0:3},
  plate:{k:1.35,F:{t:'e',rx:118,ry:28},L0:86,back:plateBack,front:()=>''},
  slate:{F:{t:'r',w:118,h:17},L0:84,back:slateBack,front:()=>''},
  board:{k:1.15,F:{t:'r',w:100,h:24},L0:84,back:boardBack,front:()=>''},
  teppan:{k:1.3,F:{t:'e',rx:122,ry:30},L0:88,back:teppanBack,front:()=>''},
  glass:{s:1.3,F:{t:'e',rx:44,ry:10},L0:248,back:glassBack,front:glassFront,lab0:-56},
  bottle:{s:1.15,F:{t:'e',rx:30,ry:7},L0:278,back:bottleBack,front:bottleFront,lab0:-48}
};
/* rollo terminado (piezas) */
const FC={queso:'#fffcf2',pepino:'#9fd07d',aguacate:'#b5d46a',salmon:'#f88b4f',atun:'#c42e3c',tamago:'#f8cc3e',kampyo:'#a8703a',shiitake:'#7a4a28',zanahoria:'#f28a2c',manchego:'#f4d47a',sirloin:'#6a2a18',katsu:'#e0a04a',kaniEmp:'#e0a04a',pescadoEmp:'#e0a04a',kani:'#f3a596',atunSpicy:'#e0603e',camaron:'#ff8d5e',camaronT:'#f0c060'};
const TC={salmonT:'#f88b4f',atunT:'#c42e3c',unagiT:'#6b3314',mangoT:'#ffc53e',aguacateT:'#b5d46a'};
const piece=(x,y,Rr,c,i)=>{let s=SH(6,Rr*.92,Rr*1.1,Rr*.26,.42);const side=c.o==='h'?'#121c15':c.o==='t'?'#d9a04a':c.o==='p'?'#b8782e':'#e4dccd';
  for(let k=4;k>0;k--)s+=C(x+k*2.4,y-k*1.8,Rr,side);
  if(c.o==='h')s+=C(x,y,Rr,'#16211a')+C(x,y,Rr-3.4,u('rice'))+grains(x,y,Rr-6,Rr-6,28);
  else if(c.o==='t'||c.o==='p')s+=C(x,y,Rr,u(c.o==='t'?'temp':'panko'))+many(Array(20).fill(0),()=>{const a=rnd()*6.28;return C(x+Math.cos(a)*(Rr-2),y+Math.sin(a)*(Rr-2),rr(1.4,2.6),c.o==='t'?'#fbe2a0':'#e8ae5c');})+C(x,y,Rr-5,u('rice'))+grains(x,y,Rr-8,Rr-8,22)+C(x,y,Rr*.6,'none',K('#16221a',2.4));
  else s+=C(x,y,Rr,u('rice'))+grains(x,y,Rr-3,Rr-3,30)+C(x,y,Rr*.6,'none',K('#16221a',2.6));
  const fl=c.f,n=fl.length;fl.forEach((col,j)=>{const a=j/n*6.283+.6,d=n>1?Rr*.22:0;s+=P(blob(Rr*(n>2?.24:.3),Rr*(n>2?.22:.28),7,.25),col,` transform="translate(${f(x+Math.cos(a)*d)},${f(y+Math.sin(a)*d)})"`);});
  if(c.t&&c.t.length){const col=c.t[i%c.t.length];s+=P(`M${f(x-Rr-1)},${f(y-4)} A${Rr+2},${Rr+2} 0 0 1 ${f(x+Rr+1)},${f(y-4)} L${f(x+Rr-8)},${f(y-3)} A${Rr-8},${Rr-8} 0 0 0 ${f(x-Rr+8)},${f(y-3)}Z`,col)+P(`M${f(x-Rr+2)},${f(y-10)} A${Rr},${Rr} 0 0 1 ${f(x+2)},${f(y-Rr-1)}`,'none',K('rgba(255,255,255,.35)',1.4,RC));}
  if(c.cap){const col=c.cap;s+=P(`M${f(x-Rr-2)},${f(y-2)} A${Rr+3},${Rr+3} 0 0 1 ${f(x+Rr+2)},${f(y-2)} L${f(x+Rr-6)},${f(y-1)} A${Rr-6},${Rr-6} 0 0 0 ${f(x-Rr+6)},${f(y-1)}Z`,col);}
  if(c.d){for(let k=0;k<(c.d==='masago'?34:14);k++){const a=rnd()*6.283,d=Rr*rr(.7,.95);s+=c.d==='masago'?C(x+Math.cos(a)*d,y+Math.sin(a)*d,1.6,'#ff7a1f'):c.d==='kakiage'?C(x+Math.cos(a)*d,y-Math.abs(Math.sin(a))*d,2.2,'#eebc5c'):`<ellipse cx="${f(x+Math.cos(a)*d)}" cy="${f(y+Math.sin(a)*d)}" rx="2" ry="1" fill="${rnd()<.3?'#2b2622':'#f3e3bd'}" transform="rotate(${Math.round(rr(0,180))} ${f(x+Math.cos(a)*d)} ${f(y+Math.sin(a)*d)})"/>`;}}
  return s+E(x-Rr*.45,y-Rr*.5,Rr*.28,Rr*.12,'rgba(255,255,255,.35)');};
const finRoll=(c)=>{const Rr=c.big?29:25,n=c.big?5:7,sp=c.big?58:42;const lay=[];for(let i=0;i<n;i++)lay.push([-(n-1)*sp/2+i*sp,(i%2?3:-3)]);
  let s='';for(let i=n-1;i>=0;i--){const [x,y]=lay[i];s+=piece(x,y,Rr,c,i);}if(c.s){const[col,hl]=SAU[c.s];s+=G(`translate(0,${f(-Rr*.45)})`,zz({t:'r',w:(n-1)*sp/2+Rr*.4,h:Rr*.42},col,hl,3,n*2-1,1));}return s;};
/* recetas */
const DR=new Set(['salmonT','atunT','unagiT','mangoT','aguacateT']);
const CAP={quesoT:'#fffcf2',tampicoT:'#f2934a',wakameT:'#2f8a3e',kaniT:'#f6e2dc'};
const MK=(fill,out,o={})=>{const L=[['nori','Nori'],['arrozM','Arroz']];const YS=[0,-8,8,-14,14];
  fill.forEach(([s,l],i)=>L.push(['stick',l,{s,y:YS[i%5]}]));const dr=out.filter(x=>DR.has(x[0]));let dj=0;
  out.forEach(([k,l,p])=>L.push([k,l,{...(p||{}),...(DR.has(k)?{k:dr.length,j:dj++}:{})}]));
  const fin={o:o.o||'u',big:o.big,f:fill.map(([s])=>FC[s]||'#ddd'),t:dr.map(x=>TC[x[0]])};
  out.forEach(([k,,p])=>{if(CAP[k])fin.cap=CAP[k];if(k==='salsa')fin.s=p.s;if(k==='masagoR')fin.d='masago';if(k==='ajonjoli')fin.d='sesame';if(k==='kakiageT')fin.d='kakiage';if(k==='capa')fin.o=p.p?'p':'t';});
  return {b:'slate',L,fin};};
const sau=(s,l)=>['salsa',l,{s}];
const NIG=k=>({Tamago:'tamago',Kanikama:'kanikama','Atún':'atun','Camarón':'camaron','Salmón':'salmon',Masago:'masago',Pulpo:'pulpo',Anguila:'anguila',Hamachi:'hamachi',Akami:'akami',Chutoro:'chutoro',Otoro:'otoro'}[k]||'atun');
const XS2=[-42,42],XS3=[-70,0,70];
const RAMEN=c=>[['caldo',c,{c:c.includes('pollo')?'tori':undefined}],['fideos','Fideos'],['chashu','Chashu de cerdo'],['huevo','Nitamago'],['naruto','Naruto'],['elote','Elote'],['negi','Negi'],['rayu','Rayu']];
const YAKI=(x)=>({b:'plate',hot:1,L:[['arrozFrito','Arroz frito'],['vegMix','Vegetales'],...x]});
const DRINK=(c,label,extra=[],min)=>({b:'glass',L:[['liquido',label,{c:c[0],op:c[1],b:min}],...extra]});
const AG=v=>['agua',v==='Mineral'?'Agua mineral':'Agua natural',{min:v==='Mineral'},-112];
const REC={
 'Ramen':v=>{const c={Tonkotsu:'tonk',Shoyu:'shoyu',Miso:'miso',Tori:'tori'}[v]||'tonk';const L=RAMEN('Caldo '+(v||'Tonkotsu').toLowerCase());L[0][2]={c};if(v==='Tori')L[0][1]='Caldo tori (pollo)';return {b:'bowl',hot:1,L};},
 'Tori (pollo)':()=>{const L=RAMEN('Caldo sabor pollo');L[0][2]={c:'tori'};return {b:'bowl',hot:1,L};},
 'Tan Tan men · Spicy':()=>({b:'bowl',hot:1,L:[['caldo','Caldo picante',{c:'spicy'}],['fideos','Fideos'],['brisket','Brisket de res'],['huevo','Huevo'],['negi','Cebollín'],['ajonjoli','Ajonjolí'],['jalapeno','Jalapeño']]}),
 'Tan Tan men · Cremoso':()=>({b:'bowl',hot:1,L:[['caldo','Caldo cremoso',{c:'crema'}],['fideos','Fideos'],['brisket','Brisket de res'],['huevo','Huevo'],['negi','Cebollín'],['espinaca','Espinaca'],['elote','Elote']]}),
 'Aburasoba':()=>({b:'bowl',hot:1,L:[['salsaFondo','Salsa de la casa',{s:'casa'}],['fideosSalsa','Fideos salteados'],['chashu','Chashu',{n:2}],['tamagoC','Tamago',{a:30}],['moyashi','Moyashi',{a:150}],['negi','Negi'],['ajonjoli','Ajonjolí'],['rayu','Rayu']]}),
 'Salad Ramen':()=>({b:'bowl',L:[['fideos','Ramen frío'],['lechuga','Lechuga'],['zanahoria','Zanahoria'],['cherry','Jitomate cherry'],['elote','Elote',{a:160}],['papa','Papa frita'],['vinagreta','Vinagreta de la casa']]}),
 'Udon':()=>({b:'bowl',hot:1,L:[['caldo','Caldo de soya',{c:'soya'}],['udon','Udon'],['shiitake','Shiitake'],['zanahoriaR','Zanahoria'],['naruto','Naruto',{a:-10,r:.25}],['wakame','Wakame'],['kakiage','Kakiage'],['camaronT','Camarón tempura']]}),
 'Udon Spicy':()=>({b:'bowl',hot:1,L:[['salsaFondo','Salsa especial',{s:'especial'}],['udon','Udon'],['zanahoria','Zanahoria'],['col','Col'],['cebolla','Cebolla'],['champinon','Champiñón'],['sirloin','Sirloin',{a:-60,r:.4}]]}),
 'Rokkan roll':()=>MK([['queso','Queso crema'],['pepino','Pepino']],[['atunT','Atún'],['salmonT','Salmón'],['mangoT','Mango'],['aguacateT','Aguacate'],sau('tamarindo','Salsa de tamarindo')]),
 'California Kani':()=>MK([['kani','Surimi'],['pepino','Pepino'],['aguacate','Aguacate']],[['ajonjoli','Ajonjolí',{n:70}]]),
 'California eby':()=>MK([['camaron','Camarón'],['pepino','Pepino'],['aguacate','Aguacate']],[['ajonjoli','Ajonjolí',{n:70}]]),
 'California especial':()=>MK([['camaron','Camarón'],['kani','Surimi'],['pepino','Pepino'],['aguacate','Aguacate']],[['masagoR','Masago']]),
 'Philadelphia':()=>MK([['salmon','Salmón fresco'],['queso','Queso crema'],['aguacate','Aguacate']],[['ajonjoli','Ajonjolí',{n:70}]]),
 'Philadelphia especial':()=>MK([['salmon','Salmón fresco'],['queso','Queso crema'],['aguacate','Aguacate']],[['masagoR','Masago']]),
 'Futo maki':()=>MK([['tamago','Tamago'],['kampyo','Kampyo'],['shiitake','Shiitake'],['zanahoria','Zanahoria dulce']],[],{o:'h',big:1}),
 'Dinamita':()=>MK([['kani','Surimi'],['queso','Queso crema'],['aguacate','Aguacate']],[['capa','Tempura',{}]]),
 'Tampico roll':()=>MK([['aguacate','Aguacate']],[['tampicoT','Pasta tampico'],['ajonjoli','Ajonjolí',{n:60}]]),
 'Tampico especial':()=>MK([['camaronT','Camarón tempura'],['aguacate','Aguacate']],[['tampicoT','Tampico'],['masagoR','Masago']]),
 'Kakiage maki':()=>MK([['kani','Surimi'],['queso','Queso crema'],['aguacate','Aguacate']],[['kakiageT','Kakiage'],sau('anguila','Salsa de anguila')]),
 'Tuna maki':()=>MK([['pepino','Pepino'],['aguacate','Aguacate']],[['atunT','Atún'],sau('jalapeno','Aderezo de jalapeño')]),
 'Nevado roll':()=>MK([['camaronT','Camarón tempura'],['aguacate','Aguacate']],[['quesoT','Queso crema'],['masagoR','Masago']]),
 'Shaggy dog':()=>MK([['camaronT','Camarón tempura'],['pepino','Pepino']],[['kaniT','Kanikama'],sau('spicy','Mayonesa spicy')]),
 'Katsu roll':()=>MK([['katsu','Cerdo empanizado'],['queso','Queso crema']],[['mangoT','Mango'],sau('tonkatsu','Salsa tonkatsu')]),
 'Samurai':()=>MK([['kaniEmp','Surimi empanizado'],['queso','Queso crema'],['pepino','Pepino']],[['mangoT','Mango'],['aguacateT','Aguacate'],sau('spicy','Salsa spicy')]),
 'Sakana fry':()=>MK([['pescadoEmp','Pescado empanizado'],['aguacate','Aguacate']],[['masagoR','Masago']]),
 'Midori':()=>MK([['atunSpicy','Atún spicy'],['aguacate','Aguacate']],[['wakameT','Wakame']]),
 'Nikku maki':()=>MK([['manchego','Queso manchego'],['sirloin','Sirloin']],[['capa','Empanizado',{p:1}],sau('jalapeno','Aderezo de jalapeño')]),
 'Unagi maki':()=>MK([['pepino','Pepino'],['queso','Queso crema']],[['unagiT','Anguila'],['aguacateT','Aguacate'],sau('anguila','Salsa de anguila')]),
 'Alaska':()=>MK([['aguacate','Aguacate'],['pepino','Pepino']],[['kaniT','Ensalada de kanikama'],['ajonjoli','Ajonjolí',{n:60}]]),
 'Dragon':()=>MK([['atunSpicy','Spicy tuna'],['pepino','Pepino']],[['salmonT','Salmón'],['aguacateT','Aguacate'],sau('anguila','Salsa de anguila')]),
 'Nigiri':v=>{v=v||'Atún';const k=NIG(v);if(k==='masago')return {b:'slate',L:[['gunkan','Arroz y nori',{xs:XS2,sc:1.45}],['topN','Masago',{k,xs:XS2,sc:1.45}]]};const L=[['arrozN','Arroz sushi',{xs:XS2,sc:1.45}],['topN',v,{k,xs:XS2,sc:1.45}]];if(k==='tamago')L.push(['noriBand','Nori',{xs:XS2,sc:1.45}]);return {b:'slate',L};},
 'Temaki':v=>{v=v||'Atún';return {b:'slate',L:[['cono','Nori',{sc:1.35}],['arrozT','Arroz',{sc:1.35}],['topT',v,{k:NIG(v),sc:1.35}]]};},
 'Sashimi corte delgado':v=>{v=v||'Atún';return {b:'slate',L:[['sashimi',v+' · 100 g',{k:NIG(v),sc:1.3}]]};},
 'Sashimi corte grueso':v=>{v=v||'Atún';return {b:'slate',L:[['sashimi',v+' · 140 g',{k:NIG(v),g:1,sc:1.3}]]};},
 'Tekka maki':()=>MK([['atun','Atún']],[],{o:'h'}),
 'Kappa maki':()=>MK([['pepino','Pepino']],[],{o:'h'}),
 'Chirashi':()=>({b:'bowl',L:[['arroz','Arroz sushi',{k:.92,h:14}],['atunC','Atún',{a:-60,r:.5}],['salmonC','Salmón',{a:-150,r:.45}],['pulpo','Pulpo',{a:-105,r:.15}],['camaron','Camarón',{a:15,r:.55}],['tamagoC','Tamago',{a:120,r:.55}],['kaniC','Kanikama',{a:75,r:.6}],['masago','Masago',{a:170,r:.55}],['salsa','Salsa de la casa',{s:'casa',n:6}]]}),
 'Nigiri de atún aleta azul':v=>{v=v||'Akami';return {b:'slate',L:[['arrozN','Arroz sushi',{xs:XS3,sc:1.4}],['topN','Aleta azul · '+v,{k:NIG(v),xs:XS3,sc:1.4}]]};},
 'Edamame Rokkan':()=>({b:'sbowl',L:[['edamame','Edamame'],['glaseado','Salsa de la casa',{s:'casa'}]]}),
 'Gyozas':()=>({b:'plate',L:[['salsaCuenco','Chile dulce',{s:'chile'}],['relleno','Cerdo'],['gyozas','Gyozas']]}),
 'Baby squid':()=>({b:'plate',L:[['charco','Salsa de anguila',{s:'anguila'}],['surimiF','Relleno de surimi'],['calamarB','Calamar']]}),
 'Yakitori':()=>({b:'plate',L:[['brochetas','Brochetas'],['pieza','Pollo',{k:'pollo'}],['pieza','Pimiento',{k:'pimiento'}],['pieza','Cebolla',{k:'cebolla'}],['teriyakiB','Teriyaki']]}),
 'Happy boru':()=>({b:'plate',L:[['esfera','Tampico',{k:'core'}],['esfera','Queso crema',{k:'queso'}],['esfera','Esferas fritas',{k:'frita'}],['salsa','Salsa tonkatsu',{s:'tonkatsu',n:5}]]}),
 'Rollo primavera':()=>({b:'plate',L:[['salsaCuenco','Chile dulce',{s:'chile'}],['vegRollo','Vegetales'],['rolloP','Rollo primavera']]}),
 'Kushiage':v=>{v=v||'Queso gouda';const m={'Queso gouda':[['gouda','Queso gouda']],'Plátano':[['platano','Plátano']],'Plátano con gouda':[['platano','Plátano'],['gouda','Queso gouda']],'Camarón con queso crema':[['camaron','Camarón'],['queso','Queso crema']],'Salmón con queso crema':[['salmon','Salmón'],['queso','Queso crema']],'Kanikama con queso crema':[['kanikama','Kanikama'],['queso','Queso crema']]}[v]||[['gouda','Queso gouda']];
   return {b:'plate',L:[['kushiS','Brochetas'],...m.map(([k,l])=>['kushiF',l,{k}]),['kushiC','Empanizado']]};},
 'Misoshiru':()=>({b:'sbowl',hot:1,L:[['caldo','Dashi y miso',{c:'dashi'}],['tofu','Tofu'],['wakame','Wakame',{a:-150,r:.45}],['negi','Cebollín',{n:20}]]}),
 'Misoshiru de mariscos':()=>({b:'bowl',hot:1,L:[['caldo','Misoshiru',{c:'dashi'}],['harusame','Harusame'],['camaron','Camarón',{a:20}],['pescado','Pescado'],['pulpo','Pulpo',{a:-40,r:.55}],['almeja','Almeja'],['kaniC','Kanikama',{a:100,r:.55}],['rayu','Rayu']]}),
 'Teppanyaki':v=>{v=v||'Pollo';const pr={Pollo:[['pollo','Pollo',{a:-90,r:.1,n:8}]],Sirloin:[['sirloin','Sirloin',{a:-90,r:.1,n:7}]],'Camarón':[['camaron','Camarón',{a:-90,r:.15,n:4}]],'Mar y tierra':[['sirloin','Sirloin',{a:-150,r:.3}],['camaron','Camarón',{a:-30,r:.3}]],'Salmón':[['salmonF','Salmón']]}[v];
   return {b:'teppan',hot:1,L:[['moyashi','Moyashi',{a:0,r:0,n:40,w:100}],['cebolla','Cebolla',{a:70,r:.55}],['calabaza','Calabaza'],['camote','Camote'],['brocoli','Brócoli'],['champinon','Champiñón',{a:-120,r:.62}],['morron','Morrón'],...pr]};},
 'Tempura de vegetales':()=>({b:'plate',L:[['tempCrudo','Vegetales',{k:'veg'}],['tempCapa','Capeado tempura',{k:'veg'}]]}),
 'Tempura mixto':()=>({b:'plate',L:[['tempPieza','Vegetales',{k:'mixto',p:'veg'}],['tempPieza','Kakiage',{k:'mixto',p:'kakiage'}],['tempPieza','Camarón',{k:'mixto',p:'camaron'}],['tempPieza','Pescado',{k:'mixto',p:'pescado'}],['tempCapa','Capeado tempura',{k:'mixto'}]]}),
 'Tempura eby':()=>({b:'plate',L:[['tempPieza','Kakiage',{k:'eby',p:'kakiage'}],['tempPieza','5 camarones',{k:'eby',p:'camaron'}],['tempCapa','Capeado tempura',{k:'eby'}]]}),
 'Curry japonés':v=>{const ton=(v||'').startsWith('Ton');return {b:'plate',hot:1,L:[['curryS','Curry japonés'],['arrozCurry','Arroz al vapor'],['papaC','Papa'],['zanahoriaC','Zanahoria'],['katsuS',ton?'Cerdo empanizado':'Pollo empanizado',{c:ton?'#f3e2d6':'#fbf3e4'}]]};},
 'Domburi':v=>{v=v||'Pollo';const pr={Pollo:['pollo','Pollo',{c:'#b8742e',e:'#6a3412',a:-40,r:.35}],Sirloin:['sirloin','Sirloin',{a:-60,r:.3}],'Camarón':['camaron','Camarón',{a:-60,r:.4,n:4}],'Salmón':['salmonC','Salmón',{a:-70,r:.35}]}[v];return {b:'bowl',hot:1,L:[['arroz','Arroz',{k:.92,h:14}],['vegMix','Verdura',{n:30}],pr,['salsa','Teriyaki',{s:'teriyaki',n:6}]]};},
 'Sando Pork Katsu':()=>({b:'board',L:[['pan','Pan brioche'],['col','Col',{a:0,r:0}],['katsuSlab','Cerdo empanizado'],['salsa','Aderezo tonkatsu',{s:'tonkatsu',n:6}],['pan','Pan brioche',{top:1}]]}),
 'Yakimeshi':()=>YAKI([]),
 'Yakimeshi tori':()=>YAKI([['pollo','Pollo',{a:-40,r:.4}]]),
 'Yakimeshi gyu':()=>YAKI([['sirloin','Sirloin',{a:-60,r:.4}]]),
 'Yakimeshi eby':()=>YAKI([['camaron','Camarón',{a:-60,r:.4,n:4}]]),
 'Yakimeshi mixto':()=>YAKI([['camaron','Camarón',{a:20,r:.45}],['res','Res',{a:-150,r:.45}],['pollo','Pollo',{a:-40,r:.45}]]),
 'Yakimeshi kurumi':()=>YAKI([['nueces','Nueces']]),
 'Yakimeshi kuro':()=>({b:'plate',hot:1,L:[['arrozTinta','Arroz con tinta'],['vegMix','Vegetales',{n:26}],['calamar','Calamar']]}),
 'Gohan':()=>({b:'sbowl',hot:1,L:[['arroz','Arroz al vapor',{h:22}]]}),
 'Gohan con furikake':v=>{v=v||'Salmón';return {b:'sbowl',L:[['arroz','Arroz al vapor',{h:18}],['furikake','Furikake'],v==='Camarón'?['camaron','Camarón',{a:-70,r:.3}]:['salmonC','Salmón',{a:-70,r:.3,n:2}]]};},
 'Sunomono kyuri':()=>({b:'sbowl',L:[['harusame','Harusame',{k:.85}],['pepinoR','Pepino'],['vinagreta','Vinagreta de arroz'],['ajonjoli','Ajonjolí',{n:30}]]}),
 'Sunomono especial':()=>({b:'sbowl',L:[['harusame','Harusame',{k:.85}],['pepinoR','Pepino',{n:10}],['pulpo','Pulpo',{a:-140,r:.45}],['camaron','Camarón',{a:-20,r:.45,n:2}],['kaniC','Kanikama',{a:90,r:.4}],['vinagreta','Vinagreta de arroz'],['ajonjoli','Ajonjolí',{n:30}]]}),
 'Yasai':()=>({b:'plate',L:[['lechuga','Lechugas',{n:14}],['zanahoria','Verduras',{a:160,r:.5}],['pescado','Pescado empanizado',{a:-60,r:.45,n:4}],['camaron','Camarón',{a:30,r:.5}]]}),
 'Mochi':v=>{const fl=['Fresa','Chocolate','Matcha','Mango'],a=(v||'Fresa'),b=fl[(fl.indexOf(a)+1)%4],vv=[a.toLowerCase(),b.toLowerCase()];return {b:'plate',L:[['mochiR','Relleno',{v:vv}],['mochiM','Masa de mochi',{v:vv}]]};},
 'Tempura helado':v=>{v=(v||'Chocolate');return {b:'plate',L:[['salsaP','Salsa de '+v.toLowerCase(),{v:v.toLowerCase()}],['scoop','Helado de vainilla'],['choux','Choux'],['capeado','Capeado']]};},
 'Camelado':()=>({b:'glass',L:[['gelatina','Gelatina de café'],['scoop','Helado de vainilla',{y:-8,r:28},-96],['crema','Crema de kahlúa',{},-118]]}),
 'Gyozas dulces':()=>({b:'plate',L:[['gyozasD','Gyozas dulces']]}),
 'Calpis natural':v=>DRINK(['#f8f6f0',.9],'Calpis',[AG(v)],v==='Mineral'),
 'Calpis con fruta':v=>{v=v||'Mango';return DRINK([v==='Fresa'?'#fbdbe2':'#fbefc8',.9],'Calpis',[['fruta',v,{k:v.toLowerCase()},-112],['agua','Agua o mineral',{},-112]]);},
 'Ramune':()=>({b:'bottle',L:[['liquido','Ramune · 200 ml',{c:'#dff4f2',op:.55,top:-92,b:1}],['canica','Canica de cristal',{},-158]]}),
 'Limonada':v=>DRINK(['#eef6c8',.7],'Limonada',[['fruta','Limón',{k:'limon'},-112],AG(v)],v==='Mineral'),
 'Naranjada':v=>DRINK(['#ffcf7a',.85],'Naranjada',[['fruta','Naranja',{k:'naranja'},-112],AG(v)],v==='Mineral'),
 'Agua de frutas de temporada':v=>{v=v||'Fresa';const c={Fresa:'#f7a3b4',Kiwi:'#bfe07e',Mango:'#ffd166',Manzana:'#f4ecc4','Pepino con limón':'#d6eeb0'}[v];return DRINK([c,.85],'Agua de '+v.toLowerCase(),[['fruta',v,{k:v.split(' ')[0].toLowerCase()},-112]]);}
};
/* dibujo */
let LAST=null;
const svg=(name,v,mode)=>{const mk=REC[name];if(!mk)return '';setSeed(hash(name+(v||'')));const D=mk(v),Bs=B[D.b],F=Bs.F,n=D.L.length;
  const avail=Y0-Bs.L0-64,gap=n>2?Math.min(60,avail/(n-2)):60;let ly='',lb='';
  const open=mode==='open',bake=!!mode;
  D.L.forEach(([k,lab,o,a],j)=>{const at=a!=null?a*(Bs.s||1):(j?-Math.min(j*1.4,8):(Bs.at0||0));let yexp=j?-Bs.L0-(j-1)*gap:(n===1?-Bs.L0*.55:at);
    const ss=Bs.s||1,kk=(o&&o.sc)||Bs.k||ss,Fk=Object.fromEntries(Object.entries(F).map(([a,b])=>[a,typeof b==='number'?b/kk:b])),dy=Math.round(yexp-at),inner=kk===1?I[k](Fk,o||{}):`<g transform="scale(${kk})">${I[k](Fk,o||{})}</g>`;
    const tr=bake?(open?` transform="translate(0,${dy})"`:''):'';
    const hid=bake&&D.fin&&!open?' opacity="0"':'';
    ly+=`<g class="ly" style="--i:${j};--dy:${dy}px"${tr}${hid}><g class="bob"><g transform="translate(0,${at})">${inner}</g></g></g>`;
    const ylab=Y0+(j||n===1?yexp:(Bs.lab0!=null?Bs.lab0*(Bs.s||1):at)),x1=CX+ext(F)*.9*(Bs.s||1)+10;
    lb+=`<g class="lb" style="--i:${j}"${bake&&!open?' opacity="0"':''}><path class="ln" d="M${f(x1)},${f(ylab)}H366" pathLength="1"/><circle cx="${f(x1)}" cy="${f(ylab)}" r="3"/><text class="n" x="374" y="${f(ylab-10)}">${String(j+1).padStart(2,'0')}</text><text class="t" x="374" y="${f(ylab+14)}">${esc(lab)}</text></g>`;});
  const steam=D.hot?`<g class="steam"${bake&&open?' opacity="0"':''}>${[-46,4,52].map((x,i)=>`<path style="--s:${i}" d="M${x},${-60} c-14,-20 14,-38 0,-58 s14,-38 0,-58" fill="none" stroke="rgba(255,255,255,.16)" stroke-width="5" stroke-linecap="round"/>`).join('')}</g>`:'';
  const fin=D.fin?`<g class="fin"${bake&&open?' opacity="0"':''}>${finRoll(D.fin)}</g>`:'';
  LAST=D;
  return `<svg class="rksvg${D.fin?' hf':''}" viewBox="0 0 ${VW} ${VH}" aria-hidden="true"><g transform="translate(${CX},${Y0})">${Bs.s?sc(Bs.s,Bs.back()):Bs.back()}${fin}${ly}${Bs.s?sc(Bs.s,Bs.front()):Bs.front()}${steam}</g>${lb}</svg>`;};
const defs=()=>`<svg width="0" height="0" style="position:absolute" aria-hidden="true" focusable="false"><defs>${DEF.join('')}</defs></svg>`;
const capas=(name,v)=>{const mk=REC[name];return mk?mk(v).L.map(x=>x[1]):[];};
Object.assign(RK,{svg,defs,capas,has:n=>!!REC[n],names:()=>Object.keys(REC)});
})();
