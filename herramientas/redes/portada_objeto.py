"""
Portada «objeto» para reels sin escena animada (4-12-2026, para cambiar las portadas de los reels ya publicados).

Fondo de un color (el del sector o el tema, nunca morado), un texto de 2-4 palabras que deja la pregunta abierta y UN
objeto grande: un móvil con avisos, una conversación de chat o una etiqueta. Todo dentro del recorte 3:4 del perfil.

Uso: python3 portada_objeto.py config.json salida.jpg
config: {"texto": "Se fue **a otra**", "color": "#0f5c4d",
         "objeto": "movil", "hora": "17:42", "avisos": [["J","#25d366","Javier","Vale, ya he pedido en otra clínica"]], "globo": "4",
         "objeto": "chat", "titulo": "Tu clínica", "burbujas": [["ella","Hola, soy el asistente…"],["yo","Quería pedir cita"]],
         "objeto": "etiqueta", "etiqueta": "-50 %", "sub": "¿de verdad?",
         "sello": "OBLIGATORIO"   (opcional, sobre el objeto)}
"""
import html, json, pathlib, re, sys, tempfile
from playwright.sync_api import sync_playwright

F = pathlib.Path(__file__).resolve().parent / "fuentes"
c = json.load(open(sys.argv[1], encoding="utf-8")); salida = sys.argv[2]
col = c.get("color", "#0f5c4d")
txt = re.sub(r"\*\*(.+?)\*\*", r"<em>\1</em>", html.escape(c["texto"]))
e = html.escape
if c["objeto"] == "movil":
    av = "".join(f'<div class="n"><i style="background:{a[1]}">{e(a[0])}</i><div><b>{e(a[2])}</b><span>{e(a[3])}</span></div></div>'
                 for a in c.get("avisos", []))
    obj = f'<div class="phone"><div class="hora">{e(c.get("hora","21:47"))}</div><div class="avs">{av}</div></div>'
    if c.get("globo"): obj += f'<div class="badge">{e(str(c["globo"]))}</div>'
elif c["objeto"] == "chat":
    bb = "".join(f'<div class="b {"yo" if q=="yo" else "ella"}">{e(t)}</div>' for q, t in c.get("burbujas", []))
    obj = f'<div class="chat"><div class="cab"><i>{e(c.get("titulo","?")[0])}</i>{e(c.get("titulo",""))}</div>{bb}</div>'
else:
    obj = f'<div class="tag"><div class="agujero"></div><div class="t1">{e(c.get("etiqueta",""))}</div><div class="t2">{e(c.get("sub",""))}</div></div>'
if c.get("sello"): obj += f'<div class="sello">{e(c["sello"])}</div>'
pagina = f"""<!doctype html><html><head><meta charset="utf-8"><style>
@font-face{{font-family:I;src:url(file://{F}/inter-latin-800-normal.woff2);font-weight:800}}
@font-face{{font-family:I;src:url(file://{F}/inter-latin-600-normal.woff2);font-weight:600}}
*{{box-sizing:border-box;margin:0}}
body{{width:1080px;height:1920px;overflow:hidden;font-family:I,sans-serif;color:#fff;position:relative;
 background:radial-gradient(90% 60% at 50% 62%,color-mix(in srgb,{col} 70%,#fff 30%) 0%,{col} 55%,color-mix(in srgb,{col} 70%,#000 30%) 100%)}}
h1{{position:absolute;top:330px;left:60px;right:60px;text-align:center;font-weight:800;font-size:{c.get('tam',132)}px;line-height:1.1;letter-spacing:-.02em;text-shadow:0 6px 30px rgba(0,0,0,.35)}}
h1 em{{white-space:nowrap;font-style:normal;background:#ffd23f;color:{col};padding:0 18px 4px;border-radius:18px;text-shadow:none;box-decoration-break:clone;-webkit-box-decoration-break:clone}}
.phone{{position:absolute;left:200px;top:820px;width:680px;height:1000px;border-radius:80px;background:#0b0b14;border:12px solid #23232f;box-shadow:0 50px 120px rgba(0,0,0,.5);transform:rotate(-4deg)}}
.hora{{text-align:center;margin-top:70px;font-size:120px;font-weight:600;color:#e6e6f2}}
.avs{{padding:30px 30px 0;display:flex;flex-direction:column;gap:18px}}
.n{{background:rgba(255,255,255,.97);color:#111;border-radius:30px;padding:22px 24px;display:flex;gap:18px;align-items:center;box-shadow:0 10px 30px rgba(0,0,0,.3)}}
.n i{{flex:none;width:66px;height:66px;border-radius:18px;display:flex;align-items:center;justify-content:center;color:#fff;font-style:normal;font-weight:800;font-size:32px}}
.n b{{display:block;font-size:28px}}.n span{{font-size:30px;color:#333}}
.badge{{position:absolute;right:150px;top:770px;width:160px;height:160px;border-radius:50%;background:#ff3b30;color:#fff;font-weight:800;font-size:90px;display:flex;align-items:center;justify-content:center;border:10px solid {col};transform:rotate(8deg)}}
.chat{{position:absolute;left:110px;right:110px;top:840px;background:#efe7dc;border-radius:50px;padding:0 0 40px;box-shadow:0 50px 120px rgba(0,0,0,.45);overflow:hidden;transform:rotate(-2deg)}}
.cab{{background:#1f6f5c;color:#fff;font-weight:800;font-size:40px;padding:30px 36px;display:flex;align-items:center;gap:22px}}
.cab i{{width:70px;height:70px;border-radius:50%;background:#fff;color:#1f6f5c;font-style:normal;display:flex;align-items:center;justify-content:center}}
.b{{margin:30px 36px 0;max-width:78%;padding:24px 30px;border-radius:30px;font-size:40px;line-height:1.25;color:#111;box-shadow:0 4px 10px rgba(0,0,0,.08)}}
.b.ella{{background:#fff;border-top-left-radius:6px}}.b.yo{{background:#d6f8c4;margin-left:auto;border-top-right-radius:6px}}
.tag{{position:absolute;left:190px;top:860px;width:700px;height:640px;background:#fff;color:{col};border-radius:40px 40px 40px 40px;transform:rotate(-8deg);box-shadow:0 50px 120px rgba(0,0,0,.45);text-align:center;padding-top:150px}}
.agujero{{position:absolute;top:50px;left:50%;margin-left:-40px;width:80px;height:80px;border-radius:50%;background:{col}}}
.t1{{display:inline-block;font-size:200px;font-weight:800;line-height:1;white-space:nowrap}}.t2{{font-size:54px;font-weight:600;margin-top:30px;color:#333;padding:0 40px;line-height:1.2}}
.sello{{position:absolute;left:50%;top:1390px;transform:translateX(-50%) rotate(-7deg);border:10px solid #e0413a;color:#e0413a;background:rgba(255,255,255,.92);font-weight:800;font-size:72px;padding:10px 34px;border-radius:20px;letter-spacing:.04em;white-space:nowrap}}
</style></head><body><h1>{txt}</h1>{obj}
<script>const t=document.querySelector('.t1');if(t){{let f=200;while(t.getBoundingClientRect().width>600&&f>80){{f-=6;t.style.fontSize=f+'px'}}}}</script></body></html>"""
with tempfile.NamedTemporaryFile("w", suffix=".html", delete=False, encoding="utf-8") as f:
    f.write(pagina); ruta = f.name
with sync_playwright() as p:
    b = p.chromium.launch(); pg = b.new_page(viewport={"width": 1080, "height": 1920})
    pg.goto("file://" + ruta); pg.wait_for_timeout(300); pg.screenshot(path=salida, type="jpeg", quality=90); b.close()
pathlib.Path(ruta).unlink()
print(salida)
