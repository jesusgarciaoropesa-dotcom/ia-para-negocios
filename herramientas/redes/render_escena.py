"""
Genera el vídeo de una escena animada (herramientas/redes/escenas/<carpeta>): fotograma a fotograma con Playwright
(window.render(t)) + voz.wav + sfx.wav + música baja.
Uso: python3 herramientas/redes/render_escena.py <carpeta> <salida.mp4> [musica: suave|animada]
La duración sale de frases.js: fin de la última frase + la cola (cola.txt en la carpeta; si no hay, 2,6 s).
4-12-2026: con cierre en franja y bucle, cola de 0,4 s (la gente se iba en la tarjeta quieta del final).
"""
import json, pathlib, re, subprocess, sys
from playwright.sync_api import sync_playwright

AQUI = pathlib.Path(__file__).resolve().parent
d = pathlib.Path(sys.argv[1]).resolve(); salida = pathlib.Path(sys.argv[2]).resolve(); musica = sys.argv[3] if len(sys.argv) > 3 else "suave"
F = json.loads(re.search(r"=(\[.*\]);", (d / "frases.js").read_text(), re.S).group(1))
COLA = float((d / "cola.txt").read_text()) if (d / "cola.txt").exists() else 2.6
D = round(F[-1][1] + COLA, 2); fps = 30
if not (d / "sfx.wav").exists() and (d / "sfx.py").exists():
    subprocess.run([sys.executable, "sfx.py"], cwd=d, check=True)
video = salida.with_suffix(".solo.mp4")
ff = subprocess.Popen(["ffmpeg", "-v", "error", "-y", "-f", "image2pipe", "-framerate", str(fps), "-i", "-", "-c:v", "libx264", "-preset", "veryfast",
                       "-crf", "20", "-pix_fmt", "yuv420p", str(video)], stdin=subprocess.PIPE)
with sync_playwright() as p:
    b = p.chromium.launch(); pg = b.new_page(viewport={"width": 1080, "height": 1920})
    errores = []; pg.on("pageerror", lambda e: errores.append(str(e)))
    pg.goto(f"file://{d / 'escena.html'}"); pg.wait_for_timeout(700)
    for i in range(int(D * fps)):
        pg.evaluate(f"render({i / fps})"); ff.stdin.write(pg.screenshot(type="jpeg", quality=88))
    b.close()
ff.stdin.close(); ff.wait()
if errores:
    print("ERRORES JS:", errores[:3], file=sys.stderr)
M = AQUI / "musica" / f"{musica}.wav"
ent = ["-i", str(video), "-i", str(d / "voz.wav")]; filt = "[1]aformat=sample_rates=44100:channel_layouts=stereo[v];"; mez = "[v]"; n = 1
if (d / "sfx.wav").exists():
    ent += ["-i", str(d / "sfx.wav")]; n += 1; filt += f"[{n}]volume=0.7[s];"; mez += "[s]"
ent += ["-stream_loop", "-1", "-i", str(M)]; n += 1
filt += f"[{n}]atrim=0:{D},volume=0.10,aformat=sample_rates=44100:channel_layouts=stereo[m];"; mez += "[m]"
filt += f"{mez}amix=inputs={mez.count('[')}:normalize=0:duration=longest,atrim=0:{D},afade=t=out:st={D - 0.3}:d=0.3[a]"
subprocess.run(["ffmpeg", "-v", "error", "-y", *ent, "-filter_complex", filt, "-map", "0:v", "-map", "[a]", "-c:v", "copy", "-c:a", "aac", "-b:a", "160k",
                "-movflags", "+faststart", str(salida)], check=True)
video.unlink()
print(json.dumps({"video": str(salida), "segundos": D}))
