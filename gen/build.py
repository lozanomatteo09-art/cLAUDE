#!/usr/bin/env python3
"""Generador de muestras premium (estilo Zimo).

Uso:  python3 gen/build.py gen/data/<slug>.json
Sale: <slug>/index.html en la raíz del repo (Cloudflare Pages lo publica en
      https://muestras-web-ay2.pages.dev/<slug>/ unos minutos después del push).

Solo usa la biblioteca estándar. Las fotos se enlazan por URL (no se descargan).
Si el JSON no pasa el control de calidad, no escribe nada y sale con código 2.
"""
import html, json, os, sys, urllib.parse
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from pulir import pulir

E = lambda s: html.escape(str(s), quote=True)

PALETAS = {
    # fondo hero, fondo footer, crema, papel, tinta, gris, acento, acento claro (sobre oscuro), eyebrow sobre oscuro
    "olivo":  ("#33382a", "#272b20", "#f4ede1", "#fbf7f0", "#24211c", "#6f685c", "#c2502c", "#e9a07f", "#d8c9a8"),
    "noche":  ("#1f2633", "#161b24", "#efeae1", "#faf8f4", "#1d1f24", "#666a72", "#b8873f", "#e2bb7c", "#cdbb98"),
    "vino":   ("#3b1e23", "#2b1519", "#f5ece7", "#fcf8f6", "#26191b", "#6f6062", "#b4473b", "#e89a8c", "#dcbcae"),
    "cacao":  ("#3a2a20", "#2a1e17", "#f5ece2", "#fcf8f3", "#261d17", "#6f6358", "#c0703a", "#e8ad80", "#d9c2a5"),
    "rosa":   ("#46303a", "#33232a", "#f8eef0", "#fdf9fa", "#2a1f23", "#74656b", "#c8647d", "#efa6b7", "#e3c6cd"),
    "carbon": ("#1d1d1b", "#141413", "#efeae2", "#faf8f5", "#1b1b19", "#6b6862", "#b8893c", "#e0bd7c", "#cfc3ab"),
    "tonton": ("#141214", "#0d0c0d", "#f7eef2", "#fdf9fb", "#1a1418", "#6e6268", "#d84f8f", "#f28dbd", "#f2bcd6"),
    "mostaza":("#1d1b19", "#141312", "#f6f0e4", "#fdfaf4", "#1b1a18", "#6b6862", "#d9532b", "#f3c44a", "#ead9ae"),
    "jocho":  ("#181313", "#110d0d", "#fbf3e6", "#fffaf3", "#1c1616", "#6b6260", "#d7262e", "#f5c518", "#f5c518"),
    # paleta clara: el hero va en claro con texto oscuro (consultorios, spas)
    "porcelana": ("#f8eeeb", "#33272a", "#faf4f2", "#ffffff", "#2b2123", "#6b5e61", "#a8556a", "#ecb9c4", "#e6cfd3"),
    "verde":  ("#203a33", "#172b25", "#eef1ea", "#f9faf7", "#18211e", "#5f6964", "#c96a3b", "#eaa47f", "#bfd1c4"),
}
FUENTES = {
    "cormorant": ("Cormorant Garamond", "Cormorant+Garamond:ital,wght@0,500;0,600;0,700;1,600;1,700"),
    "fraunces":  ("Fraunces", "Fraunces:ital,opsz,wght@0,9..144,500;0,9..144,600;1,9..144,600"),
    "dmserif":   ("DM Serif Display", "DM+Serif+Display:ital@0;1"),
    "lilita":    ("Lilita One", "Lilita+One"),
    "playfair":  ("Playfair Display", "Playfair+Display:ital,wght@0,500;0,600;1,600"),
}


CLARAS = {"porcelana"}


def boton(c):
    """Oscurece el acento hasta que el texto blanco se lea bien (contraste 4.5)."""
    v = [int(c[i:i + 2], 16) for i in (1, 3, 5)]
    def lum(v):
        q = [x / 255 for x in v]
        q = [x / 12.92 if x <= .03928 else ((x + .055) / 1.055) ** 2.4 for x in q]
        return .2126 * q[0] + .7152 * q[1] + .0722 * q[2]
    while 1.05 / (lum(v) + .05) < 4.5:
        v = [x * .97 for x in v]
    return "#" + "".join(f"{int(x):02x}" for x in v)


def falla(msg):
    print("NO PASA CALIDAD:", msg)
    sys.exit(2)


def validar(d):
    for k in ("slug", "nombre", "tipo", "h1", "intro", "direccion", "maps_url"):
        if not str(d.get(k, "")).strip():
            falla(f"falta '{k}'")
    if d["tipo"] not in ("comida", "cita"):
        falla("tipo debe ser 'comida' o 'cita'")
    fotos = [f for f in d.get("fotos", []) if str(f).startswith(("https://","img/"))]
    if len(fotos) < 5:
        falla(f"se necesitan al menos 5 fotos https (hay {len(fotos)})")
    if len(d.get("resenas", [])) < 3:
        falla("se necesitan al menos 3 reseñas reales")
    if len(d.get("horario", [])) < 1:
        falla("falta horario")
    if not d.get("rating") or not d.get("num_resenas"):
        falla("falta calificación o número de reseñas")
    for s in d["slug"]:
        if not (s.islower() or s.isdigit() or s == "-"):
            falla("slug solo con minúsculas, números y guiones")


def construir(d):
    validar(d)
    hero, ink_bg_footer, cream, paper, ink, muted, acc, acc_l, eyeb = PALETAS.get(d.get("paleta", "olivo"), PALETAS["olivo"])
    claro = d.get("paleta") in CLARAS
    fam, gf = FUENTES.get(d.get("fuente", "cormorant"), FUENTES["cormorant"])
    cita = d["tipo"] == "cita"
    verbo = "Agendar cita" if cita else "Reservar mesa"
    verbo_corto = "Agendar" if cita else "Reservar"
    nombre = d["nombre"]
    tel = d.get("telefono", "").strip()
    tel_dig = "".join(c for c in tel if c.isdigit())
    tel_href = "tel:+52" + tel_dig[-10:]
    wa = d.get("whatsapp", "").strip()
    if wa:
        wa_dig = "".join(c for c in wa if c.isdigit())
        if len(wa_dig) == 10:
            wa_dig = "52" + wa_dig
        msg = f"Hola, quiero {'agendar una cita' if cita else 'reservar una mesa'} en {nombre}"
        accion = f"https://wa.me/{wa_dig}?text=" + urllib.parse.quote(msg)
        accion_txt = f"{verbo_corto} por WhatsApp"
        tgt = ' target="_blank" rel="noopener"'
    else:
        accion, accion_txt, tgt = tel_href, f"{verbo_corto} por teléfono", ""
    if not tel and not wa:
        verbo_corto = verbo = "Cómo llegar"
        accion, accion_txt, tgt = d["maps_url"], "Cómo llegar", ' target="_blank" rel="noopener"'
    if d.get("cta_texto"):
        verbo_corto = verbo = d["cta_texto"]
    maps = d["maps_url"]
    tel_row = f'<div class="row"><dt>Teléfono</dt><dd><a href="{tel_href}">{E(tel)}</a></dd></div>' if tel else ""
    contacto_col = (f"<div><h4>{'Citas' if cita else 'Reservas'}</h4><ul><li><a href=\"{E(accion)}\"{tgt}>{'WhatsApp' if wa else 'Llamar'}</a></li><li><a href=\"{tel_href}\">{E(tel)}</a></li></ul></div>") if (tel or wa) else ""
    f = [x for x in d["fotos"] if str(x).startswith(("https://","img/"))]
    HERO, LADO, CARTA, VISITA = f[0], f[1], f[2], f[3]
    galeria = (f[4:] + f[:4])[:4]
    logo = d.get("logo_texto") or nombre.lower()
    li = d.get("logo_img", "")
    logo_html = (f'<img class="lgi" src="{E(li)}" alt="{E(nombre)}"><span>{E(logo)}</span>') if li else E(logo)
    logo_pie = (f'<img class="lgi lgp" src="{E(li)}" alt="{E(nombre)}">') if li else E(logo)
    seccion_menu = "Servicios" if cita else "La carta"
    eyebrow_menu = "Lo que hacemos" if cita else "El menú"
    menu = d.get("menu") or []

    if menu:
        filas = ""
        for cat in menu:
            filas += f'<h4 class="cat">{E(cat["categoria"])}</h4>'
            for it in cat["items"]:
                n, desc = it[0], (it[1] if len(it) > 1 else "")
                precio = it[2] if len(it) > 2 and it[2] else ""
                pr = f'<span class="pr">{E(precio)}</span>' if precio else ""
                dd = f"<p>{E(desc)}</p>" if desc else ""
                filas += f'<div class="item"><div><h3>{E(n)}</h3>{dd}</div>{pr}</div>'
        nota = d.get("nota_menu") or ("Una selección de nuestros servicios. Pregunta por precios y disponibilidad al agendar." if cita else "Una selección de nuestra carta. Pregunta por los platillos del día al reservar.")
        cuerpo_menu = filas + f'<p class="note">{E(nota)}</p>'
    else:
        txt = d.get("sin_menu_texto") or ("Escríbenos y te mandamos la lista de servicios y precios." if cita else "Escríbenos y te mandamos el menú completo del día.")
        cuerpo_menu = f'<p class="lead">{E(txt)}</p>'
        if d.get("pasos"):
            cuerpo_menu += '<ol class="pasos">' + "".join(f"<li><b>{i}</b><h3>{E(a)}</h3><p>{E(b)}</p></li>" for i, (a, b) in enumerate(d["pasos"], 1)) + "</ol>"

    quotes = "".join(f'<div class="quote"><p>“{E(r[0])}”</p><span>{E(r[1] if len(r) > 1 else "Reseña en Google")}</span></div>' for r in d["resenas"][:3])
    rows = "".join(f'<div class="row"><dt>{E(a)}</dt><dd>{E(b)}</dd></div>' for a, b in d["horario"])
    hor_pie = "".join(f"<li>{E(a)} · {E(b)}</li>" for a, b in d["horario"])
    strip = "".join(f'<figure><img src="{E(s)}" alt="{E(nombre)}" loading="lazy"></figure>' for s in galeria)
    rating, nres = d["rating"], d["num_resenas"]
    meta2 = d.get("meta2") or ["", ""]
    meta2_html = f'<div><b>{E(meta2[0])}</b>{E(meta2[1])}</div>' if meta2[0] else ""
    colonia = d.get("colonia", "")
    titulo = d.get("titulo") or f"{nombre} · {d.get('eyebrow', '')}".strip(" ·")
    ig = d.get("instagram", "").strip()
    ig_li = f'<li><a href="{E(ig)}" target="_blank" rel="noopener">Instagram</a></li>' if ig.startswith("https://") else ""

    css = f"""
:root{{--hero:{hero};--foot:{ink_bg_footer};--cream:{cream};--paper:{paper};--ink:{ink};--muted:{muted};--acc:{acc};--btn:{boton(acc)};--herot:{ink if claro else cream};--heroe:{acc if claro else eyeb};--herol:{"rgba(0,0,0,.14)" if claro else "rgba(255,255,255,.18)"};--bandb:{cream if claro else hero};--bandt:{ink if claro else "#fff"};--bandl:{"rgba(0,0,0,.16)" if claro else "rgba(255,255,255,.25)"};--star:{acc if claro else acc_l};--accl:{acc_l};--eyeb:{eyeb};--line:rgba(0,0,0,.12)}}
*{{box-sizing:border-box;margin:0;padding:0}}
body{{background:var(--paper);color:var(--ink);font:400 16px/1.6 Manrope,system-ui,sans-serif;-webkit-font-smoothing:antialiased}}
a{{color:inherit;text-decoration:none}}img{{display:block;width:100%;height:100%;object-fit:cover;background:#ddd}}
.w{{max-width:1180px;margin:0 auto;padding:0 24px}}
.serif{{font-family:'{fam}',Georgia,serif;font-weight:500;letter-spacing:-.01em}}
.demo{{background:#111;color:#eee;font-size:12px;text-align:center;padding:7px 12px;letter-spacing:.02em}}
.eyebrow{{font-size:12px;font-weight:700;letter-spacing:.18em;text-transform:uppercase}}
.btn{{display:inline-flex;align-items:center;justify-content:center;height:50px;padding:0 28px;border-radius:999px;font-size:13px;font-weight:700;letter-spacing:.14em;text-transform:uppercase;border:1.5px solid currentColor;text-align:center}}
.btn.fill{{background:var(--btn);border-color:var(--btn);color:#fff}}
nav{{position:sticky;top:0;z-index:5;background:var(--paper);border-bottom:1px solid var(--line)}}
nav .w{{display:flex;align-items:center;justify-content:space-between;height:72px;gap:16px}}
.logo{{font-family:'{fam}',serif;font-size:30px;font-weight:700;font-style:italic;color:var(--acc);line-height:1}}
.links{{display:flex;align-items:center;gap:32px;font-size:14px;color:var(--muted)}}
.links .btn{{height:42px;padding:0 22px;font-size:12px}}
.hero{{background:var(--hero);color:var(--herot)}}
.hero .w{{display:grid;grid-template-columns:1.05fr .95fr;gap:56px;align-items:center;padding-top:80px;padding-bottom:80px}}
.hero .eyebrow{{color:var(--heroe);margin-bottom:22px}}
.hero h1{{font-size:clamp(42px,5.6vw,72px);line-height:1.03;margin-bottom:24px}}
.hero p{{font-size:17px;opacity:.85;max-width:450px;margin-bottom:36px}}
.cta{{display:flex;gap:12px;flex-wrap:wrap}}
.hero .btn.line{{color:var(--herot)}}
.hero figure{{border-radius:28px;overflow:hidden;aspect-ratio:4/5}}
.meta{{display:flex;gap:28px;margin-top:40px;padding-top:28px;border-top:1px solid var(--herol);font-size:14px;opacity:.9}}
.meta b{{display:block;font-family:'{fam}',serif;font-size:30px;font-weight:600;line-height:1.1}}
section{{padding:110px 0}}
.split{{display:grid;grid-template-columns:1fr 1fr;gap:72px;align-items:center}}
.split figure{{border-radius:28px;overflow:hidden;aspect-ratio:4/3}}
.split .eyebrow{{color:var(--acc);margin-bottom:18px}}
h2{{font-size:clamp(34px,4.2vw,54px);line-height:1.06;margin-bottom:22px}}
.lead{{color:var(--muted);font-size:17px;max-width:470px;margin-bottom:30px}}
.menu{{background:var(--cream)}}
.menu .grid{{display:grid;grid-template-columns:.9fr 1.1fr;gap:72px;align-items:start}}
.menu figure{{border-radius:28px;overflow:hidden;aspect-ratio:4/5;position:sticky;top:110px}}.pasos{{list-style:none;margin:6px 0 8px}}.pasos li{{display:grid;grid-template-columns:44px 1fr;gap:4px 14px;padding:20px 0;border-top:1px solid var(--line)}}.pasos b{{font:600 26px/1.1 '{fam}',serif;color:var(--acc);grid-row:span 2}}.pasos h3{{font:600 22px/1.2 '{fam}',serif}}.pasos p{{color:var(--muted);font-size:15px}}
.item{{display:flex;justify-content:space-between;gap:24px;padding:22px 0;border-bottom:1px solid var(--line)}}
.item h3{{font-family:'{fam}',serif;font-size:24px;font-weight:600;line-height:1.15;margin-bottom:4px}}
.item p{{color:var(--muted);font-size:15px}}
.item .pr{{font-weight:700;white-space:nowrap;padding-top:4px}}
.cat{{font-size:12px;font-weight:700;letter-spacing:.18em;text-transform:uppercase;color:var(--acc);margin:34px 0 4px}}.cat:first-of-type{{margin-top:8px}}
.menu .note{{margin-top:28px;font-size:14px;color:var(--muted)}}
.band{{background:var(--bandb);color:var(--bandt);padding:96px 0}}
.band .eyebrow{{opacity:.85;margin-bottom:28px;text-align:center}}
.quotes{{display:grid;grid-template-columns:1.5fr 1fr 1fr;gap:40px}}.quote:first-child p{{font-size:clamp(26px,2.9vw,36px);line-height:1.18}}.st{{color:var(--star);letter-spacing:3px;font-size:14px;margin-bottom:14px}}
.quote{{border-top:1px solid var(--bandl);padding-top:24px}}
.quote p{{font-family:'{fam}',serif;font-size:24px;line-height:1.28;font-weight:500;margin-bottom:18px}}
.quote span{{font-size:12px;letter-spacing:.14em;text-transform:uppercase;opacity:.85}}
.score{{text-align:center;margin-top:56px;font-size:15px;opacity:.9}}
.score b{{font-family:'{fam}',serif;font-size:44px;font-weight:600;display:block;line-height:1}}
.visit .rows{{margin:8px 0 30px}}
.visit .row{{display:grid;grid-template-columns:150px 1fr;gap:16px;padding:16px 0;border-bottom:1px solid var(--line);font-size:15px}}
.visit .row dt{{font-size:12px;font-weight:700;letter-spacing:.16em;text-transform:uppercase;color:var(--acc);padding-top:3px}}
.visit .row a{{border-bottom:1px solid var(--acc)}}
.visit figure{{aspect-ratio:4/5;border-radius:28px;overflow:hidden}}
footer{{background:var(--foot);color:rgba(255,255,255,.75);padding:72px 0 40px}}
footer .eyebrow{{color:var(--eyeb);margin-bottom:22px}}
.strip{{display:grid;grid-template-columns:repeat(4,1fr);gap:14px;margin-bottom:64px}}
.strip figure{{border-radius:18px;overflow:hidden;aspect-ratio:1}}
.cols{{display:grid;grid-template-columns:1.4fr 1fr 1fr 1fr;gap:40px;font-size:14px}}
.logo:has(.lgi){{display:flex;align-items:center;gap:12px}}.lgi{{width:52px;height:52px;border-radius:50%;object-fit:cover;flex:none}}.lgp{{width:110px;height:110px}}
.cols .logo{{font-size:46px;margin-bottom:16px;color:var(--accl)}}
.cols h4{{font-size:12px;letter-spacing:.16em;text-transform:uppercase;color:var(--eyeb);margin-bottom:14px}}
.cols li{{list-style:none;margin-bottom:8px}}
.legal{{margin-top:56px;padding-top:24px;border-top:1px solid rgba(255,255,255,.12);font-size:12px;opacity:.6;display:flex;justify-content:space-between;gap:16px;flex-wrap:wrap}}
.mbar{{display:none}}
@media(max-width:860px){{
 .links a:not(.btn){{display:none}}
 .hero .w{{grid-template-columns:1fr;gap:36px;padding-top:44px;padding-bottom:56px}}
 .hero figure{{aspect-ratio:4/4.4;order:-1;border-radius:22px}}
 .split,.menu .grid{{grid-template-columns:1fr;gap:36px}}
 .menu figure{{position:static;aspect-ratio:4/3.4}}
 section{{padding:72px 0}}.band{{padding:72px 0}}
 .quotes{{grid-template-columns:1fr;gap:22px}}
 .strip{{grid-template-columns:repeat(2,1fr);gap:10px;margin-bottom:44px}}
 .cols{{grid-template-columns:1fr 1fr;gap:28px}}.cols>div:first-child{{grid-column:1/-1}}
 .visit .row{{grid-template-columns:110px 1fr}}
 .visit figure{{order:-1;aspect-ratio:4/3}}
 body{{padding-bottom:76px}}
 .mbar{{display:flex;gap:10px;position:fixed;left:0;right:0;bottom:0;padding:12px 16px calc(12px + env(safe-area-inset-bottom));background:var(--paper);border-top:1px solid var(--line);z-index:6}}
 .mbar .btn{{flex:1;height:48px;padding:0 12px}}
}}"""

    return f"""<!doctype html><html lang="es"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
{'' if d.get("indexar") else '<meta name="robots" content="noindex,nofollow">'}<title>{E(titulo)}</title>{f'<link rel="icon" href="{E(d["logo_img"])}"><meta name="description" content="{E(d["intro"])}">' if d.get("logo_img") else ''}
<meta name="description" content="{E(d['intro'])}">
<link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family={gf}&family=Manrope:wght@400;600;700&display=swap" rel="stylesheet">
<style>{css}</style></head><body>
{"" if d.get("sin_aviso") else f'<div class="demo">Muestra de diseño · No es el sitio oficial del negocio</div>'}
<nav><div class="w"><a href="#" class="logo">{logo_html}</a><div class="links"><a href="#menu">{'Servicios' if cita else 'Menú'}</a><a href="#nosotros">Nosotros</a><a href="#visitanos">Visítanos</a><a class="btn fill" href="{E(accion)}"{tgt}>{E(verbo_corto)}</a></div></div></nav>
<header class="hero"><div class="w"><div>
<p class="eyebrow">{E(d.get('eyebrow', ''))}</p>
<h1 class="serif">{E(d['h1'])}</h1>
<p>{E(d['intro'])}</p>
<div class="cta"><a class="btn line" href="#menu">{'Ver servicios' if cita else 'Ver menú'}</a><a class="btn fill" href="{E(accion)}"{tgt}>{E(verbo)}</a></div>
<div class="meta"><div><b>{E(rating)} ★</b>{E(nres)} reseñas en Google</div>{meta2_html}</div>
</div><figure><img src="{E(HERO)}" alt="{E(nombre)}"></figure></div></header>
<section id="nosotros"><div class="w split"><figure><img src="{E(LADO)}" alt="{E(nombre)}" loading="lazy"></figure><div>
<p class="eyebrow">{E(d.get('nosotros_eyebrow', 'Nosotros'))}</p><h2 class="serif">{E(d.get('nosotros_titulo', nombre))}</h2>
<p class="lead">{E(d.get('nosotros_texto', d['intro']))}</p>
<a class="btn" style="color:var(--acc)" href="#menu">{'Ver servicios' if cita else 'Ver la carta'}</a></div></div></section>
<section class="menu" id="menu"><div class="w grid"><figure><img src="{E(CARTA)}" alt="{E(nombre)}" loading="lazy"></figure><div>
<p class="eyebrow" style="color:var(--acc);margin-bottom:18px">{eyebrow_menu}</p><h2 class="serif">{seccion_menu}</h2>
{cuerpo_menu}
<div class="cta" style="margin-top:30px"><a class="btn fill" href="{E(accion)}"{tgt}>{E(verbo)}</a></div></div></div></section>
<div class="band"><div class="w"><p class="eyebrow">Lo que dicen nuestros clientes</p><div class="quotes">{quotes}</div>
<div class="score"><b>{E(rating)} de 5</b>con {E(nres)} reseñas en Google</div></div></div>
<section class="visit" id="visitanos"><div class="w split"><div>
<p class="eyebrow">Visítanos</p><h2 class="serif">{E(d.get('visita_titulo', 'Te esperamos' + (' en ' + colonia if colonia else '') + '.'))}</h2>
<dl class="rows">{rows}<div class="row"><dt>Dirección</dt><dd>{E(d['direccion'])} · <a href="{E(maps)}" target="_blank" rel="noopener">Abrir en Google Maps</a></dd></div>{tel_row}</dl>
<div class="cta"><a class="btn fill" href="{E(accion)}"{tgt}>{E(accion_txt)}</a><a class="btn" style="color:var(--ink)" href="{E(maps)}" target="_blank" rel="noopener">Cómo llegar</a></div>
</div><figure><img src="{E(VISITA)}" alt="{E(nombre)}" loading="lazy"></figure></div></section>
<footer><div class="w"><p class="eyebrow">Galería</p><div class="strip">{strip}</div>
<div class="cols"><div><div class="logo">{logo_pie}</div><p>{E(d['direccion'])}</p></div>
<div><h4>Horario</h4><ul>{hor_pie}</ul></div>
<div><h4>Visita</h4><ul><li><a href="#menu">{'Servicios' if cita else 'Menú'}</a></li><li><a href="#nosotros">Nosotros</a></li><li><a href="{E(maps)}" target="_blank" rel="noopener">Cómo llegar</a></li>{ig_li}</ul></div>
{contacto_col}</div>
<div class="legal"><span>© 2026 {E(nombre)}</span><span>{E(d.get("legal", "Muestra preparada por Matteo · Fotos y reseñas de Google"))}</span></div></div></footer>
<div class="mbar"><a class="btn" href="#menu" style="color:var(--ink)">{'Servicios' if cita else 'Ver menú'}</a><a class="btn fill" href="{E(accion)}"{tgt}>{E(verbo_corto)}</a></div>
</body></html>"""


if __name__ == "__main__":
    if len(sys.argv) != 2:
        print(__doc__)
        sys.exit(1)
    data = json.load(open(sys.argv[1], encoding="utf-8"))
    out = construir(data)
    if data.get("favoritos"):
        import re as _re
        fs = [x for x in data["fotos"] if str(x).startswith(("https://","img/"))]
        cards = "".join(
            f'<article class="fav"><figure><img src="{html.escape(fs[f[3]])}" alt="{html.escape(f[0])}" loading="lazy"></figure>'
            f'<div class="fb"><div class="fh"><h3>{html.escape(f[0])}</h3>{f"<span>{html.escape(f[2])}</span>" if f[2] else ""}</div><p>{html.escape(f[1])}</p></div></article>'
            for f in data["favoritos"])
        sec = ('<section class="favs" id="menu"><div class="w"><p class="eyebrow" style="color:var(--acc);margin-bottom:14px">Los favoritos</p>'
               '<div class="fhead"><h2 class="serif">Lo más pedido de la casa</h2><div style="display:flex;gap:10px;flex-wrap:wrap"><a class="btn fill" href="menu/">Ver el menú completo</a>'
               + (f'<a class="btn fill" style="background:#06c167;border-color:#06c167" href="{html.escape(data["uber_url"])}" target="_blank" rel="noopener">Pedir en Uber Eats</a>' if data.get("uber_url") else '')
               + '</div></div>'
               f'<div class="fgrid">{cards}</div></div></section>')
        out = _re.sub(r'<section class="menu" id="menu">.*?</section>', lambda m: sec, out, count=1, flags=_re.S)
        css = (".favs{background:var(--cream);padding:110px 0}.fhead{display:flex;justify-content:space-between;align-items:end;gap:24px;flex-wrap:wrap;margin-bottom:44px}"
               ".fgrid{display:grid;grid-template-columns:repeat(3,1fr);gap:26px}.fav{background:var(--paper);border-radius:24px;overflow:hidden;box-shadow:0 1px 0 var(--line)}"
               ".fav figure{aspect-ratio:4/3;overflow:hidden}.fb{padding:22px 24px 26px}.fh{display:flex;justify-content:space-between;gap:14px;align-items:baseline}"
               ".fh h3{font-size:24px;line-height:1.15}.fh span{font-weight:700;color:var(--acc);white-space:nowrap}.fb p{color:var(--muted);font-size:15px;margin-top:8px;line-height:1.55}"
               "@media(max-width:820px){.favs{padding:72px 0}.fgrid{grid-template-columns:1fr}}")
        out = out.replace("</style>", css + "</style>", 1)
    if data.get("franja_color"):
        out = out.replace("</style>", ".band{background:var(--btn);color:#fff}.st{color:#fff}</style>", 1)
    if data.get("fuente") == "lilita":
        out = out.replace("</style>", "h1,h2,h3,.serif,.logo,.item h3{font-weight:400!important;font-style:normal!important;letter-spacing:.01em}.logo span{text-transform:uppercase}</style>", 1)
    if data.get("modo_pedido"):
        for a, b in [("Reservar por WhatsApp", "Pedir por WhatsApp"), ("Reservar mesa", "Hacer un pedido"), (">Reservar<", ">Pedir<"), ("Reservas", "Pedidos"), ("Reservar", "Pedir")]:
            out = out.replace(a, b)
    if data.get("orden_pedido"):
        import re as _re2
        mp = html.escape(data["maps_url"])
        ir = f'<a class="btn line" href="{mp}" target="_blank" rel="noopener">📍 Cómo llegar</a>'
        out = _re2.sub(r'(<header class="hero">.*?<div class="cta">.*?)(</div>)', lambda m: m.group(1) + ir + m.group(2), out, count=1, flags=_re2.S)
        out = out.replace('<a href="#visitanos">Visítanos</a>', f'<a class="btn line navir" href="{mp}" target="_blank" rel="noopener">📍 Cómo llegar</a>', 1)
        out = out.replace("</style>", ".navir{padding:10px 14px!important;font-size:11px!important}@media(max-width:820px){.links .navir{display:inline-flex!important}}</style>", 1)
        out = out.replace("quiero%20reservar%20una%20mesa%20en", "quiero%20hacer%20un%20pedido%20en")
        nos = _re2.search(r'<section id="nosotros">.*?</section>', out, _re2.S).group(0)
        favs = _re2.search(r'<section class="favs" id="menu">.*?</section>', out, _re2.S).group(0)
        vis = _re2.search(r'<section class="visit" id="visitanos">.*?</section>', out, _re2.S).group(0)
        out = out.replace(nos, "@@NOS@@", 1).replace(favs, "@@FAV@@", 1).replace(vis, "@@VIS@@", 1)
        out = out.replace("@@NOS@@", favs + vis, 1).replace("@@FAV@@", nos, 1).replace("@@VIS@@", "", 1)
    if data.get("galeria_fotos"):
        import re as _re3
        gf = data["galeria_fotos"]
        figs = "".join(f'<button class="gi" data-i="{i}" aria-label="Ver foto {i+1}"><img src="{html.escape(u)}" alt="{html.escape(data["nombre"])}" loading="lazy"></button>' for i, u in enumerate(gf))
        ig = data.get("instagram", "")
        gsec = ('<section class="gal" id="galeria"><div class="w"><p class="eyebrow" style="color:var(--acc);margin-bottom:14px">Galería</p>'
                '<div class="fhead"><h2 class="serif">Así se ve el antojo</h2>'
                + (f'<a class="btn line" href="{html.escape(ig)}" target="_blank" rel="noopener">Ver más en Instagram</a>' if ig else '')
                + f'</div><div class="ggrid">{figs}</div></div></section>'
                '<div class="lb" id="lb" hidden><button class="lbx" aria-label="Cerrar">×</button><button class="lbp" aria-label="Anterior">‹</button><img alt=""><button class="lbn" aria-label="Siguiente">›</button></div>')
        out = _re3.sub(r'<p class="eyebrow">Galería</p><div class="strip">.*?</div>', '', out, count=1, flags=_re3.S)
        out = out.replace("<footer>", gsec + "<footer>", 1)
        css = (".gal{padding:110px 0;background:var(--paper)}.ggrid{display:grid;grid-template-columns:repeat(3,1fr);gap:14px}"
               ".gi{border:0;padding:0;cursor:zoom-in;border-radius:18px;overflow:hidden;aspect-ratio:4/5;background:#ddd}.gi img{width:100%;height:100%;object-fit:cover;transition:transform .5s}.gi:hover img{transform:scale(1.04)}"
               ".lb{position:fixed;inset:0;z-index:100;background:rgba(10,8,8,.94);display:flex;align-items:center;justify-content:center}.lb[hidden]{display:none}"
               ".lb img{max-width:92vw;max-height:86vh;border-radius:12px;object-fit:contain}.lb button{position:absolute;background:none;border:0;color:#fff;font-size:44px;cursor:pointer;padding:16px}"
               ".lbx{top:8px;right:14px}.lbp{left:6px}.lbn{right:6px}@media(max-width:820px){.gal{padding:72px 0}.ggrid{grid-template-columns:repeat(2,1fr);gap:8px}.gi{border-radius:12px}}")
        js = ("<script>(()=>{const g=[...document.querySelectorAll('.gi img')].map(i=>i.src),lb=document.getElementById('lb'),im=lb.querySelector('img');let k=0;"
              "const sh=n=>{k=(n+g.length)%g.length;im.src=g[k];lb.hidden=false};"
              "document.querySelectorAll('.gi').forEach(b=>b.onclick=()=>sh(+b.dataset.i));"
              "lb.querySelector('.lbx').onclick=()=>lb.hidden=true;lb.querySelector('.lbp').onclick=e=>{e.stopPropagation();sh(k-1)};lb.querySelector('.lbn').onclick=e=>{e.stopPropagation();sh(k+1)};"
              "lb.onclick=e=>{if(e.target===lb)lb.hidden=true};document.addEventListener('keydown',e=>{if(lb.hidden)return;if(e.key==='Escape')lb.hidden=true;if(e.key==='ArrowLeft')sh(k-1);if(e.key==='ArrowRight')sh(k+1)})})()</script>")
        out = out.replace("</style>", css + "</style>", 1).replace("</body>", js + "</body>", 1)
    if data.get("menu_pagina"):
        out = out.replace('href="#menu"', 'href="menu/"')
        out = out.replace('<p class="note">', '<p class="note"><a href="menu/" style="font-weight:700;text-decoration:underline">Ver el menú completo →</a><br>', 1)
    data_t = data.get("titulo") or f"{data['nombre']} · {data.get('eyebrow', '')}".strip(" ·")
    extra = ""
    if data.get("orden_pedido"):
        extra = "@media(max-width:860px){.links .navir{display:none!important}.lgi{width:44px;height:44px}}"
    out = pulir(out, data["slug"], data_t, data["intro"], data["fotos"][0], extra)
    raiz = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
    carpeta = os.path.join(raiz, data["slug"])
    os.makedirs(carpeta, exist_ok=True)
    open(os.path.join(carpeta, "index.html"), "w", encoding="utf-8").write(out)
    print("OK", data["slug"], f"{len(out)//1024} KB", f"https://muestras-web-ay2.pages.dev/{data['slug']}/")
