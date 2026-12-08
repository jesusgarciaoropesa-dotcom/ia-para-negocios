"""
Como preparar_escena.py, pero con VOZ PROPIA PARA CADA PERSONAJE (8-12-2026, idea de Jesús).
La config lleva "reparto" {personaje: {voz, estilo}} y en cada escena "quien" (personaje), "voz" (texto),
"tono" opcional y "ruta" (la escribe --pedido). Cada frase es una pieza de audio con su voz de Gemini.

Uso:
  python3 herramientas/redes/preparar_escena_voces.py configs/<reel>.json --pedido   -> imprime el SQL (una pieza por frase)
  python3 herramientas/redes/preparar_escena_voces.py configs/<reel>.json herramientas/redes/escenas/<carpeta>
Escribe voz.wav, frases.js (inicio, fin, texto, clave, quien) y palabras.js en la carpeta.
"""
import hashlib, io, json, pathlib, sys, urllib.request, wave
AQUI = pathlib.Path(__file__).resolve().parent
sys.path.insert(0, str(AQUI))
import generar_historia as GH
import tiempos_palabras as TP

ruta_cfg = sys.argv[1]; cfg = json.load(open(ruta_cfg, encoding="utf-8"))
def estilo(e):
    r = cfg["reparto"][e["quien"]]; return r["voz"], r["estilo"] + (f" (tono: {e['tono']})" if e.get("tono") else "")
if sys.argv[2] == "--pedido":
    pz = []
    for e in cfg["escenas"]:
        v, s = estilo(e); e["ruta"] = "reels/" + hashlib.sha1((v + s + e["voz"]).encode()).hexdigest()[:16] + ".wav"
        pz.append({"ruta": e["ruta"], "texto": e["voz"], "voz": v, "estilo": s})
    json.dump(cfg, open(ruta_cfg, "w", encoding="utf-8"), ensure_ascii=False, indent=1)
    print("select net.http_post(url:='https://gimoqpusrdltlkrwsykr.supabase.co/functions/v1/voz', headers:='{\"Content-Type\":\"application/json\"}'::jsonb, body:=$v$"
          + json.dumps({"piezas": pz}, ensure_ascii=False) + "$v$::jsonb, timeout_milliseconds:=150000);")
    sys.exit()
out = pathlib.Path(sys.argv[2]); out.mkdir(parents=True, exist_ok=True)
t = GH.INICIO; F = []; W = []; pcms = []; sr = 24000
for k, e in enumerate(cfg["escenas"]):
    url = "https://raw.githubusercontent.com/jesusgarciaoropesa-dotcom/otro/voces/" + e["ruta"]
    with wave.open(io.BytesIO(urllib.request.urlopen(url).read())) as w: sr = w.getframerate(); pcm = w.readframes(w.getnframes())
    pcm = GH.G.recortar(pcm, sr); dur = len(pcm) / 2 / sr; f = e["voz"].strip()
    F.append([round(t, 3), round(t + dur, 3), f, e.get("clave") or "", e["quien"]])
    for x, wd in zip(TP.palabras_frase(pcm, sr, f), f.split()): W.append([round(t + x, 3), wd, k])
    pcms.append((t, pcm)); t += dur + GH.HUECO
total = t - GH.HUECO + GH.FIN
m = bytearray(int(total * sr) * 2)
for ini, pcm in pcms: i = int(ini * sr) * 2; m[i:i + len(pcm)] = pcm
with wave.open(str(out / "voz.wav"), "wb") as w: w.setnchannels(1); w.setsampwidth(2); w.setframerate(sr); w.writeframes(bytes(m))
(out / "frases.js").write_text("window.FRASES=" + json.dumps(F, ensure_ascii=False) + ";")
(out / "palabras.js").write_text("window.PALABRAS=" + json.dumps(W, ensure_ascii=False) + ";")
print(json.dumps({"segundos": round(total, 2), "frases": len(F), "palabras": len(W)}))
