"""
Prepara una escena animada (herramientas/redes/escenas/<carpeta>) a partir de una config de generar_historia:
monta la voz igual que generar_historia (frase a frase, con sus huecos) y escribe en la carpeta:
voz.wav, frases.js (inicio, fin, texto, clave de cada frase) y palabras.js (instante de cada palabra).
Uso: python3 herramientas/redes/preparar_escena.py configs/<reel>.json herramientas/redes/escenas/<carpeta>
"""
import json, pathlib, sys, wave
AQUI = pathlib.Path(__file__).resolve().parent
sys.path.insert(0, str(AQUI))
import generar_historia as GH
import tiempos_palabras as TP

cfg = json.load(open(sys.argv[1], encoding="utf-8")); out = pathlib.Path(sys.argv[2]); out.mkdir(parents=True, exist_ok=True)
frases = [e["voz"].strip() for e in cfg["escenas"]]
voces = GH.voces_reel(frases)
if not voces or not all(voces):
    sys.exit("Falta la voz: pídela con generar_historia.py --pedido-voz")
t = GH.INICIO; F = []; W = []; pcms = []; sr = 24000
for k, ((pcm, sr), e, f) in enumerate(zip(voces, cfg["escenas"], frases)):
    pcm = GH.G.recortar(pcm, sr); dur = len(pcm) / 2 / sr
    F.append([round(t, 3), round(t + dur, 3), f, e.get("clave") or ""])
    for x, w in zip(TP.palabras_frase(pcm, sr, f), f.split()):
        W.append([round(t + x, 3), w, k])
    pcms.append((t, pcm)); t += dur + GH.HUECO
total = t - GH.HUECO + GH.FIN
muestras = bytearray(int(total * sr) * 2)
for ini, pcm in pcms:
    i = int(ini * sr) * 2; muestras[i:i + len(pcm)] = pcm
with wave.open(str(out / "voz.wav"), "wb") as w:
    w.setnchannels(1); w.setsampwidth(2); w.setframerate(sr); w.writeframes(bytes(muestras))
(out / "frases.js").write_text("window.FRASES=" + json.dumps(F, ensure_ascii=False) + ";\n", encoding="utf-8")
(out / "palabras.js").write_text("window.PALABRAS=" + json.dumps(W, ensure_ascii=False) + ";\n", encoding="utf-8")
print(json.dumps({"segundos": round(total, 2), "frases": len(F), "palabras": len(W)}))
