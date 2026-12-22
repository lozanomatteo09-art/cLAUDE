/* Rokkan · motor del «cómo se arma»: ingredientes fotográficos que caen y arman el plato */
(()=>{
const RM=matchMedia('(prefers-reduced-motion: reduce)').matches,R=window.RKR,D=window.RKD,P='arma/';
const cache={},img=s=>cache[s]||(cache[s]=new Promise((ok,no)=>{const i=new Image();i.onload=()=>ok(i);i.onerror=()=>{delete cache[s];no(new Error(s));};i.src=P+s;}));
const cl=(v,a=0,b=1)=>Math.min(b,Math.max(a,v)),mix=(a,b,t)=>a+(b-a)*t,io=t=>t<.5?4*t*t*t:1-Math.pow(-2*t+2,3)/2;
const lienzo=(w,h)=>{const c=document.createElement('canvas');c.width=w;c.height=h;return c;};
const SOM=(()=>{const c=lienzo(128,128),x=c.getContext('2d'),g=x.createRadialGradient(64,64,2,64,64,63);g.addColorStop(0,'rgba(0,0,0,.85)');g.addColorStop(.5,'rgba(0,0,0,.36)');g.addColorStop(1,'rgba(0,0,0,0)');x.fillStyle=g;x.fillRect(0,0,128,128);return c;})();
const HUMO=(()=>{const c=lienzo(128,128),x=c.getContext('2d'),g=x.createRadialGradient(64,64,2,64,64,63);g.addColorStop(0,'rgba(255,244,228,.75)');g.addColorStop(.45,'rgba(255,242,224,.28)');g.addColorStop(1,'rgba(255,240,220,0)');x.fillStyle=g;x.fillRect(0,0,128,128);return c;})();
/* ancho de cada plato, caldos y lugares donde esperan los ingredientes */
const AN={ramen:300,tantan:304,chirashi:300,bw:300,shoyu:300,miso:300,tori:300,crema:300,sb:252,sbmiso:252,sbmar:252,pl:322,gris:338,gyozas:340,tp:344,bd:318,vaso:108,copa:134};
const LIQ=new Set(['ramen','tantan','shoyu','miso','tori','crema','sbmiso','sbmar']);
const RUEDA=[0,[[0,0]],[[-.17,-.03],[.17,.05]],[[-.18,-.07],[.18,-.08],[0,.1]],[[-.17,-.1],[.16,-.11],[-.15,.09],[.19,.07]],[[0,-.14],[-.22,-.04],[.23,-.05],[-.12,.12],[.13,.12]],[[-.12,-.14],[.13,-.14],[-.25,-.01],[.25,-.02],[-.12,.13],[.13,.13]]],RW=[0,.5,.4,.35,.32,.29,.27];
const N=200,COL=9,CH=150;

/* vapor: humo suave por WebGL */
const vapor=(cv,op={})=>{
  const gl=cv.getContext('webgl',{premultipliedAlpha:true,alpha:true,antialias:false,powerPreference:'low-power'});if(!gl||RM)return {ver(){},on(){}};
  const sh=(t,s)=>{const o=gl.createShader(t);gl.shaderSource(o,s);gl.compileShader(o);return o;},p=gl.createProgram();
  gl.attachShader(p,sh(gl.VERTEX_SHADER,'attribute vec2 a;void main(){gl_Position=vec4(a,0.,1.);}'));
  gl.attachShader(p,sh(gl.FRAGMENT_SHADER,`#ifdef GL_FRAGMENT_PRECISION_HIGH
precision highp float;
#else
precision mediump float;
#endif
uniform vec2 r;uniform float t,cx,an,fz;
float h(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1.,0.)),f.x),mix(h(i+vec2(0.,1.)),h(i+vec2(1.,1.)),f.x),f.y);}
float fb(vec2 p){float a=.5,s=0.;for(int i=0;i<5;i++){s+=a*n(p);p=p*2.03+vec2(1.7,9.2);a*=.5;}return s;}
void main(){vec2 u=gl_FragCoord.xy/r;vec2 p=vec2((u.x-.5)*r.x/r.y*2.4,u.y*2.);float s=t*.13;
vec2 w=vec2(fb(p*1.5+vec2(0.,-s*2.)),fb(p*1.5+vec2(5.2,-s*1.7)));
float d=smoothstep(.40,.92,fb(p*vec2(2.1,1.05)+w*1.5+vec2(0.,-s*2.6)));
float e=smoothstep(0.,.14,u.y)*(1.-smoothstep(.35,1.,u.y));float x=cx+.045*sin(u.y*5.+s*4.);
float c=exp(-pow((u.x-x)/(an*(.55+u.y)),2.));float a=d*e*c*fz;gl_FragColor=vec4(vec3(1.,.975,.94)*a,a);}`));
  gl.linkProgram(p);if(!gl.getProgramParameter(p,gl.LINK_STATUS))return {ver(){},on(){}};gl.useProgram(p);
  gl.bindBuffer(gl.ARRAY_BUFFER,gl.createBuffer());gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),gl.STATIC_DRAW);const a=gl.getAttribLocation(p,'a');gl.enableVertexAttribArray(a);gl.vertexAttribPointer(a,2,gl.FLOAT,false,0,0);
  const U=k=>gl.getUniformLocation(p,k),ur=U('r'),ut=U('t');gl.uniform1f(U('cx'),op.cx||.5);gl.uniform1f(U('an'),op.an||.3);gl.uniform1f(U('fz'),op.fz||.62);
  let vis=false,quiere=op.siempre!==false,id=0;const t0=performance.now();
  const pinta=n=>{id=0;if(!vis||!quiere||document.hidden)return;const w=Math.max(2,Math.round(cv.clientWidth*.5)),h=Math.max(2,Math.round(cv.clientHeight*.5));if(cv.width!==w||cv.height!==h){cv.width=w;cv.height=h;gl.viewport(0,0,w,h);}gl.uniform2f(ur,w,h);gl.uniform1f(ut,(n-t0)/1000+20);gl.drawArrays(gl.TRIANGLES,0,3);id=requestAnimationFrame(pinta);};
  const va=()=>{if(!id)id=requestAnimationFrame(pinta);};
  new IntersectionObserver(e=>{vis=e[0].isIntersecting;va();}).observe(cv);document.addEventListener('visibilitychange',va);
  return {on(v){if(quiere!==v){quiere=v;va();}},ver(o){cv.style.opacity=o;}};
};

class Escena{
  constructor(el,op={}){
    this.el=el;this.op=op;this.t=0;this.n=0;this.m=[0,0];this.mv=[0,0];this.vis=false;this.anim=null;this.ficha=0;this.K=[];
    el.innerHTML='<canvas class="rk-c"></canvas><canvas class="rk-v" aria-hidden="true"></canvas><ol class="rk-l" aria-hidden="true"></ol><span class="rk-n">Imagen ilustrativa</span>';
    this.c=el.querySelector('.rk-c');this.x=this.c.getContext('2d');this.lb=el.querySelector('.rk-l');
    this.vap=vapor(el.querySelector('.rk-v'),{an:.2,fz:.6,siempre:false});
    el.addEventListener('pointermove',e=>{if(e.pointerType==='touch')return;const b=el.getBoundingClientRect();this.m=[(e.clientX-b.left)/b.width-.5,(e.clientY-b.top)/b.height-.5];});
    el.addEventListener('pointerleave',()=>{this.m=[0,0];});
    new IntersectionObserver(e=>{this.vis=e[0].isIntersecting;this.va();},{rootMargin:'60px'}).observe(el);
    document.addEventListener('visibilitychange',()=>this.va());
    if(window.ResizeObserver)new ResizeObserver(()=>{this.mide();this.va();}).observe(el);
    this.paso=this.paso.bind(this);
  }
  async carga(nombre,v){
    const yo=++this.ficha,q=R[nombre](v);this.el.classList.add('carga');
    const bs=q.b==='vaso'?'v-vaso':q.b==='copa'?'v-copa':'b-'+q.b,cam=[...new Set(q.L.map(l=>typeof l[3]==='string'&&l[3].length>1?l[3].split(':')[0]:0).filter(Boolean))];
    const [base,fin,mapa,CA,du,sp]=await Promise.all([img(bs+'.webp'),q.f?img(`f-${q.f}.webp`):q.r?img(q.r+'.webp'):q.v?img(`v-${q.v}.webp`):null,q.f&&!q.m?img('mapas.png').catch(()=>null):null,Promise.all(cam.map(c=>img(c+'.webp'))),Promise.all((q.d||[]).map(d=>img(`i/${d[0]}.webp`))),Promise.all(q.L.map(l=>img(`i/${l[1]}.webp`)))]);
    if(yo!==this.ficha)return false;
    this.K.forEach(k=>{if(k.z&&k.z.p)k.z.c.width=0;});
    this.q=q;this.base=base;this.fin=fin;this.sp=sp;this.du=du;this.rollo=!!(q.r||q.m);const cel={};
    /* sitio de cada capa: z = zona que aparece al caer, o = donde espera */
    this.K=q.L.map((l,i)=>{const s=l[3];
      if(this.rollo)return {o:Array.isArray(s)?[...s,0]:'p'};if(q.v)return {};
      if(s===undefined){const z=this.zona(mapa,q.f,i+1,fin,cel);return z?{z}:{o:'x'};}
      if(typeof s==='string'&&s.length>1){const [n,k]=s.split(':'),im=CA[cam.indexOf(n)];const z=k?this.zona(mapa,n,+k,im,cel):{c:im,x:0,y:0,w:1,h:1,e:D.C[n]};if(z)z.g=n==='c-fid'?'ramen':0;return z?{z,cama:!k}:{o:'x'};}
      if(typeof s==='number'&&s>0){const m=D.M[q.f];return {o:m&&m[2][s-1]||'p',con:s-1};}
      return {o:Array.isArray(s)?[...s,0]:s||'r'};});
    this.tmp=this.rollo?lienzo(fin.width,fin.height):null;
    this.lb.innerHTML=(q.B?`<li class="b"><b>01</b>${q.B}</li>`:'')+q.L.map((l,i)=>`<li><b>${String(i+1+(q.B?1:0)).padStart(2,'0')}</b>${l[0]}</li>`).join('');
    this.li=[...this.lb.children];this.el.classList.remove('carga');this.mide();this.pone(RM?0:1);return true;
  }
  /* recorta de una foto la zona k del mapa, con borde suave */
  zona(mapa,nom,k,src,cel){
    const M=D.M[nom];if(!mapa||!M||!M[2][k-1])return null;const [i,h,st]=M;let d=cel[nom];
    try{if(!d){const c=lienzo(N,h),x=c.getContext('2d',{willReadFrequently:true});x.drawImage(mapa,(i%COL)*N,Math.floor(i/COL)*CH,N,h,0,0,N,h);const a=x.getImageData(0,0,N,h).data;d=cel[nom]=new Uint8Array(N*h);for(let p=0;p<N*h;p++)d[p]=Math.round(a[p*4]/25);}}catch(e){return null;}
    let x0=N,x1=-1,y0=h,y1=-1;const m=new Uint8Array(N*h);
    for(let y=0;y<h;y++)for(let u=0;u<N;u++){const p=y*N+u;if(d[p]===k||u&&d[p-1]===k||u<N-1&&d[p+1]===k||y&&d[p-N]===k||y<h-1&&d[p+N]===k){m[p]=255;if(u<x0)x0=u;if(u>x1)x1=u;if(y<y0)y0=y;if(y>y1)y1=y;}}
    if(x1<0)return null;x0=Math.max(0,x0-2);y0=Math.max(0,y0-2);x1=Math.min(N-1,x1+2);y1=Math.min(h-1,y1+2);const w=x1-x0+1,hh=y1-y0+1,s=lienzo(w,hh),sx=s.getContext('2d'),I=sx.createImageData(w,hh);
    for(let y=0;y<hh;y++)for(let u=0;u<w;u++)I.data[(y*w+u)*4+3]=m[(y+y0)*N+u+x0];sx.putImageData(I,0,0);
    const e=src.width/N,r=lienzo(Math.round(w*e),Math.round(hh*e)),g=r.getContext('2d');g.imageSmoothingQuality='high';g.drawImage(s,0,0,r.width,r.height);g.globalCompositeOperation='source-in';g.drawImage(src,-x0*e,-y0*e,src.width,src.height);
    return {c:r,p:1,x:x0/N,y:y0/h,w:w/N,h:hh/h,e:st[k-1]};
  }
  mide(){
    const w=this.el.clientWidth,h=this.el.clientHeight,d=Math.min(2,window.devicePixelRatio||1);if(!w||!this.q)return;
    if(this.c.width!==Math.round(w*d)||this.c.height!==Math.round(h*d)){this.c.width=Math.round(w*d);this.c.height=Math.round(h*d);}
    this.e=w/600;const H=this.H=h/this.e,q=this.q,n=q.L.length,vaso=q.b==='vaso'||q.b==='copa',plano=/^(pl|gris|gyozas|tp|bd)$/.test(q.b),cx=190;
    const A=AN[q.b]*(vaso?(n>3?.88:1):n>7?.84:n>5?.9:1),geo=(b,yb)=>{const [iw,ih,x0,y0,x1,y1]=D.B[b],k=A/(x1-x0);return {x:cx-(x0+x1)/2*k,y:yb-y1*k,w:iw*k,h:ih*k,vh:(y1-y0)*k};};
    let yb=H-34;const g0=geo(q.b,yb),vh=g0.vh,yt0=yb-vh;
    /* columna de ingredientes: cada uno con su alto real y aire entre ellos; con muchos, en zigzag */
    const top=30,bot=vaso?yt0-8:yt0+vh*(plano?.08:.12),ava=bot-top,dz=vaso?0:n>7?34:n>5?18:0,nat=q.L.map((l,i)=>{const im=this.sp[i];return [Math.min(204,196*l[2])*(vaso?.74:1),im.width/im.height];});
    const pasos=(s,gp)=>{const y=[nat[0][0]*s/nat[0][1]/2];for(let i=1;i<n;i++){const a=nat[i-1],b=nat[i],ap=(a[0]+b[0])*s/2,bp=(a[0]/a[1]+b[0]/b[1])*s/2,f=dz?Math.sqrt(1-Math.min(.62,(2*dz/ap)**2)):1;y.push(y[i-1]+bp*f+gp);}return y;};
    const alto=(s,gp)=>{const y=pasos(s,gp);return y[n-1]+nat[n-1][0]*s/nat[n-1][1]/2;};
    let lo=.25,hi=1.08;for(let i=0;i<18;i++){const m=(lo+hi)/2;if(alto(m,8)<=ava)lo=m;else hi=m;}
    const s=lo,ext=n>1?cl((ava-alto(s,8))/(n-1),0,26):0,ys=pasos(s,8+ext),sobra=Math.max(0,ava-alto(s,8+ext)),sube=sobra*.4;yb-=sube;
    const G=geo(q.b,yb),yt=yb-vh,o=this.g={A,cx,G,vh,yt,yb,geo:b=>b?geo(b,yb):G},sup=vaso?yt+vh*.45:plano?yt+vh*.42:yt+vh*.36;o.sup=sup;
    const ani=this.K.map((k,i)=>k.o==='r'?i:-1).filter(i=>i>=0),pz=RUEDA[Math.min(6,ani.length)];
    o.L=q.L.map((l,i)=>{const [w0,as]=nat[i],K=this.K[i],wx=w0*s,L={im:this.sp[i],as,w:wx,x:cx+(dz?(i%2?dz:-dz):0),y:bot-sube-ys[i],rot:((i*37)%7-3)*.9};
      if(K.z){const e=K.z.e,g=o.geo(K.z.g);K.G=g;L.f={x:g.x+e[0]*g.w,y:g.y+e[1]*g.h,w:cl(e[2]*g.w*1.04,wx*.4,wx*(K.cama?2.4:1.5))};}
      else if(Array.isArray(K.o))L.f={x:G.x+K.o[0]*G.w,y:G.y+K.o[1]*G.h,w:cl(K.o[2]*G.w,wx*.6,wx*1.7)};
      else if(vaso)L.f={x:cx,y:yt+vh*(.72-.14*i),w:Math.min(wx*.62,A*.8)};
      else if(K.o==='r'){const j=ani.indexOf(i),p=pz[Math.min(j,pz.length-1)];L.f={x:cx+p[0]*A,y:sup+p[1]*A,w:A*RW[Math.min(6,ani.length)]*(.7+.3*l[2])};}
      else if(K.o==='x')L.f={x:cx,y:sup,w:A*(plano?.66:.5)*l[2]};
      else L.f={x:cx,y:sup+(q.b==='gris'?8:0)-i*(q.b==='bd'?9:4.5),w:Math.min(A*(q.b==='gris'?.42:.46)*(.55+.45*l[2]),190)};
      return L;});
    /* camara final */
    o.z=vaso?Math.min(H*.8/vh,3):Math.min(500/A,H*.74/vh);o.zy=H*.535;
    const lx=100*402/600;this.li.forEach((li,i)=>{const j=i-(q.B?1:0),y=j<0?yt+vh*.36:o.L[j].y;li.style.left=lx+'%';li.style.top=y*this.e+'px';});
    /* cuando cae cada capa y cuando se funde la que solo espera */
    this.a=q.L.map((_,i)=>n>1?i/(n-1)*.5:.1);this.cons=this.K.map((k,i)=>{if(k.z||vaso)return 0;if(k.con!==undefined)return this.a[k.con]+.19;if(Array.isArray(k.o))for(let j=i+1;j<n;j++)if(this.K[j].z)return this.a[j]+.19;return q.d?.765:.84;});
    this.junta=!this.rollo&&!vaso&&this.K.filter(k=>k.o&&!Array.isArray(k.o)&&k.con===undefined).length>1;
  }
  pone(p){this.t=1-p;this.va();}
  /* anima t hacia un valor */
  ve(t,ms,lin){this.anim={de:this.t,a:t,t0:performance.now(),ms:RM?1:ms,lin,fin:null};this.va();return new Promise(r=>{this.anim.fin=r;});}
  para(){if(this.anim){const f=this.anim.fin;this.anim=null;f&&f(false);}}
  va(){if(!this.id&&this.vis&&!document.hidden)this.id=requestAnimationFrame(this.paso);}
  paso(now){
    this.id=0;if(!this.vis||document.hidden||!this.q)return;
    if(this.anim){const A=this.anim,u=cl((now-A.t0)/A.ms);this.t=mix(A.de,A.a,A.lin?u:u<.5?2*u*u:1-Math.pow(-2*u+2,2)/2);if(u>=1){this.anim=null;A.fin&&A.fin(true);}if(this.op.alMover)this.op.alMover(this.t);}
    this.dibuja(now/1000);if(!RM||this.anim)this.id=requestAnimationFrame(this.paso);
  }
  dibuja(s){
    const {x,q,g:o,t,K}=this;if(!o)return;const e=this.e*(this.c.width/this.el.clientWidth);
    this.mv[0]+=(this.m[0]-this.mv[0])*.08;this.mv[1]+=(this.m[1]-this.mv[1])*.08;const [mx,my]=this.mv;
    x.setTransform(1,0,0,1,0,0);x.clearRect(0,0,this.c.width,this.c.height);x.imageSmoothingQuality='high';
    const z=io(cl((t-.6)/.4)),Z=mix(1,o.z,z),cy0=o.yt+o.vh/2,X=mix(o.cx,300,z)+mx*8*z,Y=mix(cy0,o.zy,z)+my*6*z;
    x.setTransform(e*Z,0,0,e*Z,e*(X-o.cx*Z),e*(Y-cy0*Z));
    const vaso=q.b==='vaso'||q.b==='copa',G=o.G,som=(X,Y,w,a)=>{x.globalAlpha=a;x.drawImage(SOM,X-w/2,Y-w*.13,w,w*.36);};
    x.globalAlpha=.9;x.drawImage(SOM,o.cx-o.A*.56,o.yb-o.A*.09,o.A*1.12,o.A*.2);x.globalAlpha=1;
    x.drawImage(this.base,G.x,G.y,G.w,G.h);
    const u=this.a.map(a=>cl((t-a)/.2)),pon=(l,X,Y,w,a,r=0,hy=1)=>{x.save();x.globalAlpha=a;x.translate(X,Y);if(r)x.rotate(r);x.drawImage(l.im,-w/2,-w/l.as/2*hy,w,w/l.as*hy);x.restore();};
    /* sombra que proyecta lo que va cayendo */
    if(!vaso)o.L.forEach((l,i)=>{const h=u[i];if(h<=.02||h>=1)return;const w=l.f.w*mix(.7,1,h);som(l.f.x,l.f.y+l.f.w/l.as*.24,w,.4*h*(K[i].z?1-cl((h-.7)/.3):1));});
    /* lo que ya cayo: zonas del plato terminado o ingredientes que esperan */
    const fr=cl((t-.79)/.16),F=this.fin;let rw=0,rx=0,rh=0,ry=0;
    if(this.rollo){if(q.m){rw=G.w;rh=G.h;rx=G.x;ry=G.y;}else{const as=F.width/F.height;rw=o.A*(q.b==='gris'?(as>2.4?.8:.7):as>1.75?.62:.54);rh=rw/as;rx=o.cx-rw/2;ry=q.b==='gris'?o.yt+o.vh*.83-rh:o.sup+o.vh*.2-rh;}}
    const filo=rx+rw*fr;
    if(this.rollo&&fr<1){const sq=io(cl((t-.73)/.07)),py=o.sup+(q.b==='gris'?14:8);x.save();if(fr>0){x.beginPath();x.rect(filo,-900,2400,2400);x.clip();}const pila=fx=>o.L.forEach((l,i)=>{if(u[i]>=1&&fx===Array.isArray(K[i].o)){const b=cl((t-this.a[i]-.2)/.08);if(!i||fx)som(l.f.x,l.f.y+l.f.w/l.as*.3,l.f.w*1.1,.5);pon(l,l.f.x,l.f.y+(b<1?-Math.sin(b*3.14)*4*(1-b):0),l.f.w,1);}});
      x.save();x.translate(o.cx,py);x.scale(1+.3*sq,1-.4*sq);x.translate(-o.cx,-py);pila(false);x.restore();pila(true);x.restore();}
    else if(!this.rollo&&!vaso)o.L.forEach((l,i)=>{const k=K[i],h=u[i];
      if(k.z){const a=cl((h-.72)/.28);if(a>0){x.globalAlpha=a;const c=k.z,g=k.G;x.drawImage(c.c,g.x+c.x*g.w,g.y+c.y*g.h,c.w*g.w,c.h*g.h);}}
      else if(h>=1){const c=cl((t-this.cons[i])/.08);if(c<1){const b=cl((t-this.a[i]-.2)/.08),f=l.f,j=this.junta?io(cl((t-.745)/.1))*.45:0,X=mix(f.x,o.cx,j),Y=mix(f.y,o.sup,j)+(b<1?-Math.sin(b*3.14)*4*(1-b):0);if(k.o!=='x')som(X,Y+f.w/l.as*.26,f.w*1.04,.5*(1-c));pon(l,X,Y,f.w*(1-.25*j),1-c);}}});
    x.globalAlpha=1;
    if(q.v){const a=cl((t-.08)/.66);if(a>0){const w=o.A,h=q.b==='vaso'?o.vh:w*F.height/F.width,y=o.yb-h,lv=h*a;x.save();x.beginPath();x.rect(o.cx-w,y+h-lv,w*2,lv+2);x.clip();x.drawImage(F,o.cx-w/2,y,w,h);x.restore();}}
    /* ondas del caldo */
    if(LIQ.has(q.b))o.L.forEach((l,i)=>{const r=cl((t-this.a[i]-.19)/.12);if(r>0&&r<1){const w=Math.min(l.f.w,o.A*.4);x.globalAlpha=.36*(1-r);x.lineWidth=1.5;x.strokeStyle='#fff3dc';x.beginPath();x.ellipse(l.f.x,l.f.y+4,w*(.3+.5*r),w*(.3+.5*r)*.42,0,0,6.3);x.stroke();}});
    /* lineas a las etiquetas */
    const la=1-cl(z*2.2);
    if(la>0){x.lineWidth=.9;const li=(x0,y,a)=>{if(a<=.02)return;x.globalAlpha=a*la;x.strokeStyle='rgba(242,236,226,.42)';x.beginPath();x.moveTo(x0,y);x.lineTo(394,y);x.stroke();x.fillStyle='#e2583a';x.beginPath();x.arc(x0,y,2.6,0,6.3);x.fill();};
      if(q.B)li(o.cx+o.A*.36,o.yt+o.vh*.36,1);o.L.forEach((l,i)=>li(Math.min(384,l.x+l.w/2+9),l.y,1-cl(u[i]*5)));}
    /* ingredientes en el aire */
    o.L.forEach((l,i)=>{const h=u[i];if(h>=1)return;const a=vaso?1-cl((h-.8)/.2):K[i].z?1-cl((h-.8)/.2):1;if(a<=0)return;
      const f=l.f,vv=RM?0:1-h,px=mix(l.x,f.x,io(h))+(mx*(5+i*3.2)+Math.sin(s*.8+i*1.3)*1.6)*vv,py=mix(l.y,f.y,h*h)+(Math.sin(s*1.15+i*.9)*2.6+my*(3+i*1.6))*vv,ro=((l.rot+Math.sin(s*.7+i)*1.1)*vv+Math.sin(h*3.14)*(i%2?5:-5))*.01745;
      pon(l,px,py,mix(l.w,f.w,io(h)),a,ro);});
    /* plato terminado */
    if(q.f&&!q.m){const a=io(cl((t-.76)/.08));if(a>0){x.globalAlpha=a;x.drawImage(F,G.x,G.y,G.w,G.h);}}
    if(q.d){const a=io(cl((t-.76)/.08));if(a>0)q.d.forEach((d,i)=>{const im=this.du[i],w=o.A*.42*mix(.9,1,io(a)),X=o.cx+d[1]*o.A,Y=o.sup+o.vh*.1+d[2]*o.A;som(X,Y+w*.2,w*1.04,.5*a);x.globalAlpha=a;x.drawImage(im,X-w/2,Y-w*im.height/im.width/2,w,w*im.height/im.width);});}
    if(this.rollo&&fr>0){const T=this.tmp,c=T.getContext('2d');c.globalCompositeOperation='source-over';c.clearRect(0,0,T.width,T.height);c.drawImage(F,0,0);if(fr<1){const gr=c.createLinearGradient(0,0,T.width,0),p=fr;gr.addColorStop(cl(p-.05),'#000');gr.addColorStop(cl(p+.02),'rgba(0,0,0,0)');c.globalCompositeOperation='destination-in';c.fillStyle=gr;c.fillRect(0,0,T.width,T.height);}
      if(!q.m){x.save();x.beginPath();x.rect(-900,-900,filo+900,2400);x.clip();x.globalAlpha=.75;x.drawImage(SOM,o.cx-rw*.56,ry+rh*.62,rw*1.12,rh*.5);x.restore();}x.globalAlpha=1;x.drawImage(T,rx,ry,rw,rh);
      if(fr<1){const al=Math.sin(fr*3.14),y0=q.m?o.yt+o.vh*.06:ry-10,y1=q.m?o.yt+o.vh*.9:ry+rh+6,gr=x.createLinearGradient(0,y0,0,y1);gr.addColorStop(0,'rgba(255,255,255,0)');gr.addColorStop(.5,'rgba(255,250,240,.95)');gr.addColorStop(1,'rgba(255,255,255,0)');x.fillStyle=gr;x.globalAlpha=al*.16;x.fillRect(filo-6,y0,12,y1-y0);x.globalAlpha=al*.9;x.fillRect(filo-.7,y0,1.4,y1-y0);}}
    /* al juntarse: un soplo de vapor */
    if(this.junta){const k=(t-.71)/.2;if(k>0&&k<1){const a=Math.sin(k*3.14)*.5;for(let i=0;i<4;i++){const w=o.A*(.42+.4*k+i*.05),X=o.cx+Math.cos(i*1.7+.6)*o.A*.13*(1+k),Y=o.sup+Math.sin(i*1.7+.6)*o.A*.05-k*24;x.globalAlpha=a*.6;x.drawImage(HUMO,X-w/2,Y-w*.32,w,w*.64);}}}
    x.globalAlpha=1;
    this.li.forEach((li,i)=>{const j=i-(q.B?1:0),h=j<0?0:u[j];li.style.opacity=(la*(h<=0?1:mix(1,.22,h))).toFixed(3);li.classList.toggle('on',h>0&&h<1);});
    const v=q.h?cl((t-.86)/.14):0;if(v!==this._v){this._v=v;this.vap.ver(v);this.vap.on(v>0);}
  }
}
window.RK={Escena,vapor,capas:(n,v)=>{const q=R[n]&&R[n](v);return q?[...(q.B?[q.B]:[]),...q.L.map(l=>l[0])]:[];},tiene:n=>!!R[n]};
})();
