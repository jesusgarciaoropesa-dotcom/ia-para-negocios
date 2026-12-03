"""
Portada «gancho» para reels de servicios (aprobada por Jesús el 1-12-2026: «Así mejor»).

Fondo oscuro, etiqueta del sector arriba, titular grande con la palabra clave en amarillo y un móvil con
mensajes de WhatsApp sin contestar + globo rojo. Todo cabe en el recorte 3:4 de la cuadrícula del perfil.
Además, el reel EMPIEZA con esta imagen durante medio segundo (antes de la primera escena), para que quien la ve
en el feed y entra encuentre lo mismo que le hizo parar.

Uso:
  python3 herramientas/redes/portada_gancho.py <portada.json> <reel.mp4>
     → crea <reel>-portada.jpg (Instagram la usa como portada; el vídeo no se toca. Con --anteponer, el vídeo empieza con ella)
  python3 herramientas/redes/portada_gancho.py <portada.json> --solo-imagen salida.jpg

portada.json:
  {"etiqueta": "PELUQUERÍAS",
   "titular": "Cada mensaje sin contestar es una **clienta** que se va",
   "hora": "21:47", "globo": "7",
   "mensajes": [["Laura", "¿Hueco el sábado para corte y color?", "21:12"], ...]}   (3-4 mensajes; el último, el que se va)
Nombres y mensajes, inventados (negocio de ejemplo).
"""
import html, json, pathlib, re, subprocess, sys, tempfile

AQUI = pathlib.Path(__file__).resolve().parent
F = AQUI / "fuentes"


def pagina(c):
    tit = html.escape(c["titular"])
    tit = re.sub(r"\*\*(.+?)\*\*", r"<em>\1</em>", tit)
    tit = re.sub(r" (\S+)$", r"&nbsp;\1", tit)  # sin palabra huérfana en la última línea
    msgs = ""
    for i, (n, t, h) in enumerate(c["mensajes"][:4]):
        msgs += (f'<div class="n" style="top:{250 + i * 145}px"><i>W</i><div><b>{html.escape(n)}</b>'
                 f'<span>{html.escape(t)}</span></div><small>{html.escape(h)}</small></div>')
    return f"""<!doctype html><html><head><meta charset="utf-8"><style>
@font-face{{font-family:I;src:url(file://{F}/inter-latin-800-normal.woff2);font-weight:800}}
@font-face{{font-family:I;src:url(file://{F}/inter-latin-600-normal.woff2);font-weight:600}}
@font-face{{font-family:I;src:url(file://{F}/inter-latin-400-normal.woff2);font-weight:400}}
*{{box-sizing:border-box;margin:0}}
body{{width:1080px;height:1920px;overflow:hidden;font-family:I,sans-serif;background:radial-gradient(120% 70% at 50% 35%,#3a1f8f 0%,#1a0f45 55%,#0d0826 100%);color:#fff;position:relative}}
.top{{position:absolute;top:270px;left:70px;right:70px;text-align:center}}
.pill{{display:inline-block;background:#ff3b6b;color:#fff;font-weight:800;font-size:34px;letter-spacing:.06em;padding:12px 28px;border-radius:40px}}
h1{{font-weight:800;font-size:104px;line-height:1.12;margin-top:34px;letter-spacing:-.02em}}
h1 em{{font-style:normal;background:#ffd23f;color:#1a0f45;padding:0 14px;border-radius:14px;box-decoration-break:clone;-webkit-box-decoration-break:clone;padding-bottom:4px}}
.phone{{position:absolute;left:190px;top:820px;width:700px;height:900px;border-radius:70px;background:#0b0b14;border:10px solid #2b2b3d;box-shadow:0 40px 120px rgba(0,0,0,.6)}}
.hora{{position:absolute;top:70px;width:100%;text-align:center;font-size:110px;font-weight:600;color:#d9d9f0}}
.n{{position:absolute;left:34px;right:34px;background:rgba(255,255,255,.96);color:#111;border-radius:30px;padding:20px 26px;display:flex;gap:18px;align-items:center;box-shadow:0 10px 30px rgba(0,0,0,.35)}}
.n i{{flex:none;width:62px;height:62px;border-radius:16px;background:#25d366;display:flex;align-items:center;justify-content:center;color:#fff;font-style:normal;font-weight:800;font-size:30px}}
.n b{{display:block;font-size:26px}}.n span{{font-size:27px;color:#333}}.n small{{margin-left:auto;font-size:22px;color:#888;align-self:flex-start}}
.badge{{position:absolute;right:120px;top:780px;width:150px;height:150px;border-radius:50%;background:#ff3b30;color:#fff;font-weight:800;font-size:84px;display:flex;align-items:center;justify-content:center;border:10px solid #1a0f45;transform:rotate(8deg)}}
</style></head><body>
<div class="top"><span class="pill">{html.escape(c["etiqueta"])}</span><h1>{tit}</h1></div>
<div class="phone"><div class="hora">{html.escape(c.get("hora", "21:47"))}</div>{msgs}</div>
<div class="badge">{html.escape(str(c.get("globo", "7")))}</div>
<script>/* el titular encoge hasta quedar por encima del móvil */
const h=document.querySelector('h1');let f=104;while(h.getBoundingClientRect().bottom>770&&f>70){{f-=2;h.style.fontSize=f+'px'}}</script>
</body></html>"""


def imagen(c, salida):
    from playwright.sync_api import sync_playwright
    with tempfile.NamedTemporaryFile("w", suffix=".html", delete=False, encoding="utf-8") as f:
        f.write(pagina(c)); ruta = f.name
    with sync_playwright() as p:
        b = p.chromium.launch(); pg = b.new_page(viewport={"width": 1080, "height": 1920})
        pg.goto("file://" + ruta); pg.wait_for_timeout(300)
        pg.screenshot(path=str(salida), type="jpeg", quality=90); b.close()
    pathlib.Path(ruta).unlink()


def anteponer(jpg, reel, segundos=0.5):
    """Sustituye el reel por uno que empieza con la portada fija (con silencio) y sigue igual."""
    tmp = reel.with_suffix(".tmp.mp4")
    fps = subprocess.run(["ffprobe", "-v", "error", "-select_streams", "v:0", "-show_entries", "stream=r_frame_rate",
                          "-of", "csv=p=0", str(reel)], capture_output=True, text=True).stdout.strip() or "30/1"
    subprocess.run(["ffmpeg", "-nostdin", "-v", "error", "-y", "-loop", "1", "-framerate", fps, "-t", str(segundos), "-i", str(jpg),
                    "-f", "lavfi", "-t", str(segundos), "-i", "anullsrc=r=44100:cl=stereo", "-i", str(reel),
                    "-filter_complex", "[0:v]scale=1080:1920,format=yuv420p,setsar=1[v0];[2:v]scale=1080:1920,format=yuv420p,setsar=1[v1];"
                    "[1:a]aformat=sample_rates=44100:channel_layouts=stereo[a0];[2:a]aformat=sample_rates=44100:channel_layouts=stereo[a1];"
                    "[v0][a0][v1][a1]concat=n=2:v=1:a=1[v][a]",
                    "-map", "[v]", "-map", "[a]", "-c:v", "libx264", "-preset", "veryfast", "-crf", "20", "-c:a", "aac", "-b:a", "160k",
                    "-movflags", "+faststart", str(tmp)], check=True)
    tmp.replace(reel)


if __name__ == "__main__":
    c = json.load(open(sys.argv[1], encoding="utf-8"))
    if sys.argv[2] == "--solo-imagen":
        imagen(c, sys.argv[3]); sys.exit()
    reel = pathlib.Path(sys.argv[2])
    jpg = reel.with_name(reel.stem + "-portada.jpg")
    imagen(c, jpg)
    # 1-12-2026: Jesús vio raro que el vídeo empiece con la portada. Instagram ya la usa como portada (cover_url en
    # publicar), así que por defecto el vídeo NO la lleva dentro; solo con --anteponer.
    if "--anteponer" in sys.argv:
        anteponer(jpg, reel)
    print(json.dumps({"reel": str(reel), "portada": str(jpg)}, ensure_ascii=False))
