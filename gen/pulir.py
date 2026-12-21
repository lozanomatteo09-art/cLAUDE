#!/usr/bin/env python3
"""Capa de pulido compartida: vista previa para WhatsApp, celular, «abierto ahora» y accesibilidad.

build.py la aplica sola. Para páginas hechas a mano:
    python3 gen/pulir.py <slug> "<título>" "<descripción>" [foto]
Se puede correr varias veces: reemplaza su propio bloque.
"""
import html, os, re, sys

BASE = "https://muestras-web-ay2.pages.dev/"

CSS = """
html{scroll-behavior:smooth}section,.band{scroll-margin-top:84px}
h1,h2{text-wrap:balance}p{text-wrap:pretty}
a:focus-visible,button:focus-visible{outline:3px solid var(--accl,var(--gold2,#e2bb7c));outline-offset:3px;border-radius:6px}
.ahora{display:inline-flex;align-items:center;gap:9px;margin-top:22px;font-size:14px;font-weight:600}
.ahora:before{content:"";width:8px;height:8px;border-radius:50%;background:#e0a63c}.ahora.si:before{background:#45b873}
.visit .row.hoy dd{font-weight:700}
@media(prefers-reduced-motion:reduce){html{scroll-behavior:auto}}
@media(max-width:860px){
 .hero .w{padding-top:0!important;gap:28px!important;padding-bottom:44px!important}
 .hero figure{order:-1;margin:0 -24px;border-radius:0!important;aspect-ratio:5/4!important}
 .hero h1{font-size:clamp(34px,9.6vw,44px)!important;margin-bottom:16px!important}
 .hero .eyebrow{font-size:11px;letter-spacing:.13em;margin-bottom:14px!important}
 .hero p:not(.eyebrow){font-size:16px;margin-bottom:0!important}
 .hero .cta{display:none}
 .hero .meta{margin-top:24px;padding-top:20px}
 .hero .hlogo{display:none}
 section{padding:60px 0!important}.band{padding:60px 0!important}
 .logo{font-size:26px}
}
"""

JS = r"""
(()=>{const D=['domingo','lunes','martes','miercoles','jueves','viernes','sabado'],
n=s=>s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,''),W=[[],[],[],[],[],[],[]],
filas=[...document.querySelectorAll('.visit .row')].map(r=>({r,t:n([...r.children].map(c=>c.textContent).join(' '))}));
let hay=false;
filas.forEach(f=>{const T=f.t,H=[...T.matchAll(/(\d{1,2}):(\d\d)\s*(am|pm)?\s*[–-]\s*(\d{1,2}):(\d\d)\s*(am|pm)/g)];
 let d=[];if(/todos los dias/.test(T))d=[0,1,2,3,4,5,6];else{const k=T.split(/\d/)[0],re=new RegExp('('+D.join('|')+')(?:\\s+a\\s+('+D.join('|')+'))?','g');
  for(const m of k.matchAll(re)){let a=D.indexOf(m[1]),b=m[2]?D.indexOf(m[2]):a;for(;;a=(a+1)%7){d.push(a);if(a===b)break}}}
 f.d=d;if(!d.length||!H.length)return;hay=true;
 const x=(h,m,p)=>(h%12+(p==='pm'?12:0))*60+ +m;
 H.forEach(m=>{let b=x(+m[4],m[5],m[6]),a=x(+m[1],m[2],m[3]||m[6]);if(!m[3]&&a>=b)a-=720;if(b<=a)b+=1440;d.forEach(i=>W[i].push([a,b]))})});
if(!hay)return;
const p=Object.fromEntries(new Intl.DateTimeFormat('en-US',{timeZone:'America/Mexico_City',weekday:'short',hour:'2-digit',minute:'2-digit',hourCycle:'h23',month:'numeric',day:'numeric'}).formatToParts(new Date()).map(q=>[q.type,q.value])),
h=['Sun','Mon','Tue','Wed','Thu','Fri','Sat'].indexOf(p.weekday),t=+p.hour*60+ +p.minute;
filas.forEach(f=>{if(f.d.includes(h)&&f.r.querySelector('dt'))f.r.classList.add('hoy')});
if(['12-24','12-25','12-31','1-1'].includes(p.month+'-'+p.day))return;
const F=v=>{v%=1440;const H=Math.floor(v/60);return(H%12||12)+':'+String(v%60).padStart(2,'0')+(H<12?' am':' pm')};
const ab=W[h].find(([a,b])=>t>=a&&t<b)||W[(h+6)%7].map(([a,b])=>[a-1440,b-1440]).find(([a,b])=>t>=a&&t<b);
let s;if(ab)s='Abierto ahora · cierra a las '+F(ab[1]+1440);else for(let i=0;i<8&&!s;i++){const g=W[(h+i)%7].map(q=>q[0]).filter(a=>i||a>t).sort((a,b)=>a-b)[0];
 if(g!=null)s='Cerrado · abre '+(i?i===1?'mañana':'el '+['domingo','lunes','martes','miércoles','jueves','viernes','sábado'][(h+i)%7]:'hoy')+' a las '+F(g)}
const m=document.querySelector('.hero .meta');if(m&&s){const e=document.createElement('div');e.className='ahora'+(ab?' si':'');e.textContent=s.replace('las 1:','la 1:');m.after(e)}})()
"""


def pulir(out, slug, titulo, desc, foto="", css_extra=""):
    out = re.sub(r"<!--pulido-->.*?<!--/pulido-->", "", out, flags=re.S)
    e = lambda s: html.escape(str(s), quote=True)
    if foto and not foto.startswith("https://"):
        foto = BASE + slug + "/" + foto
    og = (f'<meta property="og:type" content="website"><meta property="og:locale" content="es_MX">'
          f'<meta property="og:title" content="{e(titulo)}"><meta property="og:description" content="{e(desc)}">'
          f'<meta property="og:url" content="{BASE}{slug}/">'
          + (f'<meta property="og:image" content="{e(foto)}"><meta name="twitter:card" content="summary_large_image">' if foto else ""))
    usa = css_extra is not None
    cab = f"<!--pulido-->{og}" + (f"<style>{CSS}{css_extra}</style>" if usa else "") + "<!--/pulido-->"
    out = out.replace("</head>", cab + "</head>", 1)
    if usa:
        out = out.replace("</body>", f"<!--pulido--><script>{JS}</script><!--/pulido--></body>", 1)
    return out


if __name__ == "__main__":
    slug, titulo, desc = sys.argv[1:4]
    foto = sys.argv[4] if len(sys.argv) > 4 else ""
    solo_og = "--solo-vista" in sys.argv
    if foto == "--solo-vista":
        foto = ""
    f = os.path.join(os.path.dirname(os.path.dirname(os.path.abspath(__file__))), slug, "index.html")
    s = open(f, encoding="utf-8").read()
    open(f, "w", encoding="utf-8").write(pulir(s, slug, titulo, desc, foto, None if solo_og else ""))
    print("OK", slug)
