"""
Historia de Instagram en vídeo (3-12-2026, elegida por Jesús en vez de la imagen con encuesta falsa).

Los primeros segundos del reel (el problema, con voz y subtítulos), cortados justo antes de la solución, y una pantalla
final hecha con portada_escena.py («¿Y si…?» + «Cómo acaba, en el reel nuevo · toca @iando.xyz»).
Nada de encuestas ni botones dibujados: la publicación automática no puede poner stickers de verdad.

Uso: python3 historia_video.py reels/<slug>.mp4 <segundo_de_corte> final.jpg reels/<slug>-historia.mp4 [segundos_final=3.4]
"""
import subprocess, sys, tempfile, os

reel, corte, final, out = sys.argv[1], float(sys.argv[2]), sys.argv[3], sys.argv[4]
dur_final = float(sys.argv[5]) if len(sys.argv) > 5 else 3.4
ff = ["ffmpeg", "-loglevel", "error", "-y"]
with tempfile.TemporaryDirectory() as d:
    a, b = os.path.join(d, "a.mp4"), os.path.join(d, "b.mp4")
    subprocess.run(ff + ["-i", reel, "-t", str(corte), "-af", f"afade=t=out:st={corte-0.3}:d=0.3",
                         "-vf", "fps=30,scale=1080:1920,format=yuv420p,setsar=1",
                         "-c:v", "libx264", "-preset", "veryfast", "-crf", "20", "-c:a", "aac", "-ar", "44100", "-ac", "2", a], check=True)
    subprocess.run(ff + ["-loop", "1", "-t", str(dur_final), "-i", final, "-f", "lavfi", "-t", str(dur_final),
                         "-i", "anullsrc=r=44100:cl=stereo", "-vf", "scale=1080:1920,fps=30,format=yuv420p,setsar=1",
                         "-c:v", "libx264", "-preset", "veryfast", "-crf", "20", "-c:a", "aac", "-shortest", b], check=True)
    subprocess.run(ff + ["-i", a, "-i", b, "-filter_complex", "[0:v][0:a][1:v][1:a]concat=n=2:v=1:a=1[v][x]",
                         "-map", "[v]", "-map", "[x]", "-c:v", "libx264", "-preset", "veryfast", "-crf", "21",
                         "-c:a", "aac", "-movflags", "+faststart", out], check=True)
print(out)
