"""
Portada sacada de la propia escena animada (3-12-2026, Jesús: «que las portadas no sean todas iguales»).

Se congela la escena en un instante (render(t)), se coloca la cámara donde se quiera, se quitan subtítulos y marca,
y encima va un texto MUY corto (2-4 palabras) que deja la pregunta abierta. Fondo y franja con el color del sector.

Uso: python3 portada_escena.py escena.html salida.jpg '{"t":4.2,"cam":[cx,cy,zoom],"texto":"¿Lo coge **o no?**",
        "pos":"arriba|abajo","color":"#1d3a5f","js":"código extra opcional"}'
cam en coordenadas del dibujo (viewBox), sin contar el translate(0 350) del grupo.
El texto queda dentro del recorte 3:4 del perfil (franja central 1080x1440).
"""
import json, re, sys, html
from playwright.sync_api import sync_playwright

esc, out, cfg = sys.argv[1], sys.argv[2], json.loads(sys.argv[3])
cam = cfg.get("cam")
txt = html.escape(cfg["texto"]); txt = re.sub(r"\*\*(.+?)\*\*", r"<em>\1</em>", txt)
if cfg.get("sub"): txt += "<small>" + html.escape(cfg["sub"]) + "</small>"   # línea pequeña debajo (historias)
col = cfg.get("color", "#14284a")
arriba = cfg.get("pos", "arriba") == "arriba"
grad = f"linear-gradient({'180deg' if arriba else '0deg'},{col}f2 0%,{col}cc 30%,{col}00 52%)"
css = f"""
#cap,#marca,#fin,#sombra,#gancho{{display:none!important}}
#vp{{background:linear-gradient(#e6e9ee 50%,#8a909c 50%)}}
#portadaT{{position:absolute;left:0;right:0;{'top:380px' if arriba else 'bottom:380px'};z-index:20;text-align:center;padding:0 60px;
 font-family:I;font-weight:800;font-size:{cfg.get('tam',138)}px;line-height:1.08;letter-spacing:-.02em;color:#fff;text-shadow:0 6px 30px rgba(0,0,0,.45)}}
#portadaT em{{font-style:normal;background:#ffd23f;color:{col};padding:0 18px;border-radius:18px;text-shadow:none;
 box-decoration-break:clone;-webkit-box-decoration-break:clone}}
#portadaT small{{display:block;margin-top:34px;font-size:54px;font-weight:600;letter-spacing:0}}
#portadaG{{position:absolute;inset:0;z-index:19;background:{grad}}}
"""
with sync_playwright() as p:
    b = p.chromium.launch(); pg = b.new_page(viewport={"width": 1080, "height": 1920})
    pg.goto("file://" + esc); pg.wait_for_timeout(800)
    pg.evaluate(f"window.render({cfg['t']})")
    pg.evaluate("()=>{" + cfg.get("js", "") + "}")
    if cfg.get("foco"):   # [id, alto en px que debe ocupar, desplazamiento vertical y (opcional) horizontal en px de pantalla]
        fid, alto, dy, *resto = cfg["foco"]; dx = resto[0] if resto else 0
        r = pg.evaluate(f"""()=>{{const m=document.getElementById('mundo')||{{style:{{}}}};m.style.transform='none';
          const r=document.getElementById('{fid}').getBoundingClientRect();return [r.left+r.width/2,r.top+r.height/2,r.height]}}""")
        z = alto / r[2]; cx, cy = r[0] - dx / z, r[1] - dy / z
    else:
        cx, cy, z = cam; cy += 350
    pg.evaluate(f"""()=>{{const m=document.getElementById('mundo')||{{style:{{}}}};
      m.style.transform=`translate(${{540-{cx}*{z}}}px,${{960-{cy}*{z}}}px) scale({z})`;m.style.filter='none';
      const s=document.createElement('style');s.textContent={json.dumps(css)};document.head.appendChild(s);
      const g=document.createElement('div');g.id='portadaG';document.body.appendChild(g);
      const d=document.createElement('div');d.id='portadaT';d.innerHTML={json.dumps(txt)};document.body.appendChild(d);}}""")
    pg.wait_for_timeout(300)
    pg.screenshot(path=out, type="jpeg", quality=90)
    b.close()
print(json.dumps({"portada": out}))
