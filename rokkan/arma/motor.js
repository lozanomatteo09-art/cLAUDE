/* Rokkan · motor del «cómo se arma»: ingredientes fotográficos que caen y arman el plato */
(()=>{
const RM=matchMedia('(prefers-reduced-motion: reduce)').matches,R=window.RKR,D=window.RKD,P='arma/';
const cache={},img=s=>cache[s]||(cache[s]=new Promise((ok,no)=>{const i=new Image();i.onload=()=>ok(i);i.onerror=()=>{delete cache[s];no(new Error(s));};i.src=P+s;}));
const cl=(v,a=0,b=1)=>Math.min(b,Math.max(a,v)),mix=(a,b,t)=>a+(b-a)*t,io=t=>t<.5?4*t*t*t:1-Math.pow(-2*t+2,3)/2;
const lienzo=(w,h)=>{const c=document.createElement('canvas');c.width=w;c.height=h;return c;};
const SOM=(()=>{const c=lienzo(128,128),x=c.getContext('2d'),g=x.createRadialGradient(64,64,2,64,64,63);g.addColorStop(0,'rgba(0,0,0,.85)');g.addColorStop(.5,'rgba(0,0,0,.36)');g.addColorStop(1,'rgba(0,0,0,0)');x.fillStyle=g;x.fillRect(0,0,128,128);return c;})();
const AN={ramen:322,tantan:326,chirashi:322,bw:322,shoyu:322,miso:322,tori:322,crema:322,sb:268,sbmiso:268,sbmar:268,pl:334,gris:352,gyozas:352,tp:356,bd:330,vaso:112,copa:138};
const LIQ=new Set(['ramen','tantan','shoyu','miso','tori','crema','sbmiso','sbmar']);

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
    this.el=el;this.op=op;this.t=0;this.n=0;this.m=[0,0];this.mv=[0,0];this.vis=false;this.anim=null;this.ficha=0;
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
    const bs=q.b==='vaso'?'v-vaso':q.b==='copa'?'v-copa':'b-'+q.b;
    const [base,fin,mapa,...sp]=await Promise.all([img(bs+'.webp'),q.f?img(`f-${q.f}.webp`):q.r?img(q.r+'.webp'):q.v?img(`v-${q.v}.webp`):null,q.f&&!q.m?img('mapas.png').catch(()=>null):null,...q.L.map(l=>img(`i/${l[1]}.webp`))]);
    if(yo!==this.ficha)return false;
    this.q=q;this.base=base;this.fin=fin;this.sp=sp;this.reg=[];this.est=[];
    if(mapa&&D.M[q.f]){const [k,h,st]=D.M[q.f];const oc=new Set(q.o||[]);this.est=st.map((s,i)=>oc.has(i)?0:s);try{this.reg=this.regiones(mapa,k,h,fin,q.L.length,this.est,oc);}catch(e){this.reg=[];this.est=[];}}
    this.tmp=q.r||q.m?lienzo(fin.width,fin.height):null;
    this.lb.innerHTML=(q.B?`<li class="b"><b>01</b>${q.B}</li>`:'')+q.L.map((l,i)=>`<li><b>${String(i+1+(q.B?1:0)).padStart(2,'0')}</b>${l[0]}</li>`).join('');
    this.li=[...this.lb.children];this.el.classList.remove('carga');this.mide();this.pone(RM?0:1);return true;
  }
  regiones(mapa,k,h,fin,n,st,oc){
    const va=i=>{while(oc.has(i)&&i<n-1)i++;return i;};
    const c=lienzo(160,h),x=c.getContext('2d',{willReadFrequently:true});x.drawImage(mapa,(k%9)*160,Math.floor(k/9)*120,160,h,0,0,160,h);const d=x.getImageData(0,0,160,h).data;
    return Array.from({length:n},(_,i)=>{if(!st[i])return null;const m=x.createImageData(160,h);
      for(let y=0;y<h;y++)for(let u=0;u<160;u++){let s=0;for(const [a,b] of [[0,0],[1,0],[-1,0],[0,1],[0,-1]]){const X=u+a,Y=y+b;if(X>=0&&X<160&&Y>=0&&Y<h&&d[(Y*160+X)*4]>12&&va(Math.round(d[(Y*160+X)*4]/25)-1)===i){s=1;break;}}m.data[(y*160+u)*4+3]=s*255;}
      const s=lienzo(160,h);s.getContext('2d').putImageData(m,0,0);const r=lienzo(fin.width,fin.height),g=r.getContext('2d');g.imageSmoothingQuality='high';g.drawImage(s,0,0,fin.width,fin.height);g.globalCompositeOperation='source-in';g.drawImage(fin,0,0);return r;});
  }
  mide(){
    const w=this.el.clientWidth,h=this.el.clientHeight,d=Math.min(2,window.devicePixelRatio||1);if(!w||!this.q)return;
    if(this.c.width!==Math.round(w*d)||this.c.height!==Math.round(h*d)){this.c.width=Math.round(w*d);this.c.height=Math.round(h*d);}
    this.e=w/600;const H=this.H=h/this.e,q=this.q,B=D.B[q.b],n=q.L.length,[iw,ih,x0,y0,x1,y1]=B,A=AN[q.b],k=A/(x1-x0),vh=(y1-y0)*k,cx=196,yb=H-30;
    const o=this.g={k,cx,ox:cx-(x0+x1)/2*k,oy:yb-y1*k,vw:A,vh,yt:yb-vh,iw,ih};
    const vaso=q.b==='vaso'||q.b==='copa',plano=/^(pl|gris|gyozas|tp|bd)$/.test(q.b);
    o.sup=vaso?o.yt+vh*.45:plano?o.yt+vh*.42:o.yt+vh*.36;
    const top=46,bot=vaso?o.yt+4:plano?o.yt+vh*.06:o.yt+vh*.1,s=(bot-top)/Math.max(1,n-.3);
    o.L=q.L.map((l,i)=>{const im=this.sp[i],as=im.width/im.height,wx=Math.min(196*l[2],Math.max(56,s*(i?1.32:1.6))*as,(vaso?150:220)),y=n===1?mix(top,bot,.5):bot-s*(i+.32);
      const e=this.est[i];let f;
      if(e)f={x:o.ox+e[0]*iw*k,y:o.oy+e[1]*ih*k,w:cl(e[2]*iw*k*1.04,wx*.4,wx*1.35)};
      else if(q.d)f={x:cx+q.d[i][1]*A,y:o.sup+vh*.1+q.d[i][2]*A,w:A*.42};
      else if(vaso)f={x:cx,y:o.yt+vh*(.72-.14*i),w:Math.min(wx*.62,A*.8)};
      else f={x:cx,y:o.sup-(plano?i*4:0),w:Math.min(wx*.92,A*.52)};
      return {im,as,x:cx+(n>5?(i%2?11:-11):0),y,w:wx,f,rot:((i*37)%7-3)*.9};});
    /* camara final */
    const zw=vaso?H*.8/vh:Math.min(496/A,H*.78/vh);o.z=zw;o.zy=H*.535;
    const lx=100*402/600;this.li.forEach((li,i)=>{const j=i-(q.B?1:0),y=j<0?o.yt+vh*.34:o.L[j].y;li.style.left=lx+'%';li.style.top=y*this.e+'px';});
    /* cuando se consume cada capa que no tiene region propia */
    this.a=q.L.map((_,i)=>n>1?i/(n-1)*.52:.1);this.cons=q.L.map((_,i)=>{if(q.d)return 9;if(this.est[i])return 0;if(q.r||q.m)return .77;if(vaso)return 0;for(let j=i+1;j<n;j++)if(this.est[j])return this.a[j]+.2;return .8;});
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
    const {x,q,g,t}=this,o=g;if(!o)return;const e=this.e*(this.c.width/this.el.clientWidth);
    this.mv[0]+=(this.m[0]-this.mv[0])*.08;this.mv[1]+=(this.m[1]-this.mv[1])*.08;const [mx,my]=this.mv;
    x.setTransform(1,0,0,1,0,0);x.clearRect(0,0,this.c.width,this.c.height);x.imageSmoothingQuality='high';
    const z=io(cl((t-.6)/.4)),Z=mix(1,o.z,z),cy0=o.yt+o.vh/2,X=mix(o.cx,300,z)+mx*8*z,Y=mix(cy0,o.zy,z)+my*6*z;
    x.setTransform(e*Z,0,0,e*Z,e*(X-o.cx*Z),e*(Y-cy0*Z));
    const vaso=q.b==='vaso'||q.b==='copa',W=o.iw*o.k,H=o.ih*o.k,n=q.L.length;
    x.globalAlpha=.9;x.drawImage(SOM,o.cx-o.vw*.56,o.yt+o.vh-o.vw*.09,o.vw*1.12,o.vw*.2);x.globalAlpha=1;
    x.drawImage(this.base,o.ox,o.oy,W,H);
    const u=this.a.map(a=>cl((t-a)/.2));
    /* sombra que proyecta lo que va cayendo */
    if(!vaso)o.L.forEach((l,i)=>{const h=u[i];if(h<=.02||h>=1&&this.est[i])return;const f=l.f,k=f.w*mix(.7,1.02,h);x.globalAlpha=.42*h*(1-cl((t-this.cons[i])/.05)*(this.est[i]?0:1));x.drawImage(SOM,f.x-k/2,f.y-k*.16+f.w/l.as*.2,k,k*.42);});
    /* partes del plato que ya llegaron */
    if(this.reg.length)o.L.forEach((l,i)=>{const a=cl((u[i]-.74)/.26);if(a>0&&this.reg[i]){x.globalAlpha=a;x.drawImage(this.reg[i],o.ox,o.oy,W,H);}});
    if(q.v){const a=cl((t-.08)/.66);if(a>0){const F=this.fin,w=o.vw,h=q.b==='vaso'?o.vh:w*F.height/F.width,y=o.yt+o.vh-h,lv=h*a;x.save();x.beginPath();x.rect(o.cx-w,y+h-lv,w*2,lv+2);x.clip();x.globalAlpha=1;x.drawImage(F,o.cx-w/2,y,w,h);x.restore();}}
    /* ondas del caldo */
    if(LIQ.has(q.b))o.L.forEach((l,i)=>{const r=cl((t-this.a[i]-.19)/.12);if(r>0&&r<1){x.globalAlpha=.4*(1-r);x.lineWidth=1.6;x.strokeStyle='#fff3dc';x.beginPath();x.ellipse(l.f.x,l.f.y+4,l.f.w*(.3+.5*r),l.f.w*(.3+.5*r)*.42,0,0,6.3);x.stroke();}});
    /* lineas a las etiquetas */
    const la=1-cl(z*2.2);
    if(la>0){x.lineWidth=.9;const li=(x0,y,a)=>{if(a<=.02)return;x.globalAlpha=a*la;x.strokeStyle='rgba(242,236,226,.42)';x.beginPath();x.moveTo(x0,y);x.lineTo(394,y);x.stroke();x.fillStyle='#e2583a';x.beginPath();x.arc(x0,y,2.6,0,6.3);x.fill();};
      if(q.B)li(o.cx+o.vw*.34,o.yt+o.vh*.34,1);o.L.forEach((l,i)=>li(Math.min(384,l.x+l.w/2+9),l.y,1-cl(u[i]*5)));}
    /* ingredientes en el aire */
    o.L.forEach((l,i)=>{const h=u[i],r=this.est[i];let a=1;if(h>=1&&(r||vaso))return;if(r)a=1-cl((h-.84)/.16);else if(vaso)a=1-cl((h-.8)/.2);else a=1-cl((t-this.cons[i])/.06);if(a<=0)return;
      const f=l.f,vv=RM?0:1-h,b=cl((t-this.a[i]-.2)/.08),bo=!r&&b>0&&b<1?-Math.sin(b*3.14)*4*(1-b):0;
      const px=mix(l.x,f.x,io(h))+(mx*(5+i*3.2)+Math.sin(s*.8+i*1.3)*1.6)*vv,py=mix(l.y,f.y,h*h)+(Math.sin(s*1.15+i*.9)*3.2+my*(3+i*1.6))*vv+bo,w=mix(l.w,f.w,io(h)),hh=w/l.as,ro=((l.rot+Math.sin(s*.7+i)*1.1)*vv+Math.sin(h*3.14)*(i%2?5:-5))*.01745;
      x.save();x.globalAlpha=a;x.translate(px,py);x.rotate(ro);x.drawImage(l.im,-w/2,-hh/2,w,hh);x.restore();});
    /* plato terminado */
    if(q.f&&!q.m){const a=cl((t-.76)/.1);if(a>0){x.globalAlpha=a;x.drawImage(this.fin,o.ox,o.oy,W,H);}}
    if(this.tmp){const a=cl((t-.75)/.2);if(a>0){const T=this.tmp,c=T.getContext('2d'),F=this.fin;c.globalCompositeOperation='source-over';c.clearRect(0,0,T.width,T.height);c.drawImage(F,0,0);if(a<1){const p=a*1.25,gr=c.createLinearGradient(0,0,T.width,0);gr.addColorStop(cl(p-.25),'#000');gr.addColorStop(cl(p),'rgba(0,0,0,0)');c.globalCompositeOperation='destination-in';c.fillStyle=gr;c.fillRect(0,0,T.width,T.height);}
      x.globalAlpha=1;if(q.m)x.drawImage(T,o.ox,o.oy,W,H);else{const as=F.width/F.height,w=o.vw*(q.b==='gris'?(as>2.4?.8:.7):as>1.75?.62:.54),h=w/as,yy=q.b==='gris'?o.yt+o.vh*.83-h:o.sup+o.vh*.2-h;x.globalAlpha=.75*a;x.drawImage(SOM,o.cx-w*.56,yy+h*.62,w*1.12,h*.5);x.globalAlpha=1;x.drawImage(T,o.cx-w/2,yy,w,h);}}}
    x.globalAlpha=1;
    this.li.forEach((li,i)=>{const j=i-(q.B?1:0),h=j<0?0:u[j];li.style.opacity=(la*(h<=0?1:mix(1,.22,h))).toFixed(3);li.classList.toggle('on',h>0&&h<1);});
    const v=q.h?cl((t-.86)/.14):0;if(v!==this._v){this._v=v;this.vap.ver(v);this.vap.on(v>0);}
  }
}
window.RK={Escena,vapor,capas:(n,v)=>{const q=R[n]&&R[n](v);return q?[...(q.B?[q.B]:[]),...q.L.map(l=>l[0])]:[];},tiene:n=>!!R[n]};
})();
