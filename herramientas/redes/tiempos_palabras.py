"""
Tiempo de cada palabra en una voz (para subtítulos que salen según se dicen). 2-12-2026.

No hay modelo de transcripción disponible (las webs de modelos están bloqueadas), así que se alinea el guion con la voz
por sílabas: en español cada sílaba es un pico de energía en la banda de la voz. Se detectan los picos dentro de cada
frase (frases.js da inicio y fin de cada una), se cuentan las sílabas de cada palabra del guion y cada palabra empieza en
el pico de su primera sílaba.

Uso: python3 herramientas/redes/tiempos_palabras.py voz.wav frases.js palabras.js
Salida: window.PALABRAS = [[inicio, "palabra", frase], ...]
"""
import json, re, sys, wave
import numpy as np


def leer(wav):
    w = wave.open(wav)
    sr, n, ch = w.getframerate(), w.getnframes(), w.getnchannels()
    x = np.frombuffer(w.readframes(n), dtype=np.int16).astype(float)
    if ch > 1:
        x = x.reshape(-1, ch).mean(1)
    return x / 32768, sr


def envolvente(x, sr):
    # banda de la voz (300-3000 Hz) por FFT, energía cada 10 ms y suavizado de 40 ms
    X = np.fft.rfft(x); f = np.fft.rfftfreq(len(x), 1 / sr)
    X[(f < 300) | (f > 3000)] = 0
    y = np.fft.irfft(X, len(x))
    hop = int(sr * 0.01)
    e = np.sqrt(np.convolve(y ** 2, np.ones(hop) / hop, "same"))[::hop]
    k = 4
    return np.convolve(e, np.ones(k) / k, "same")


def picos(e, a, z, dist=7):
    """Picos (núcleos de sílaba) entre los índices a y z, separados al menos dist*10 ms."""
    seg = e[a:z]
    if len(seg) < 3:
        return []
    umbral = max(seg.max() * 0.18, np.median(seg) * 0.8)
    p = [i for i in range(1, len(seg) - 1) if seg[i] >= seg[i - 1] and seg[i] > seg[i + 1] and seg[i] > umbral]
    # quitar picos demasiado juntos (se queda el más alto) y los que no bajan entre medias (mismo núcleo)
    p.sort(key=lambda i: -seg[i]); ok = []
    for i in p:
        if all(abs(i - j) >= dist for j in ok):
            ok.append(i)
    ok.sort()
    return [a + i for i in ok]


FUERTES = set("aeoáéíóú")


def silabas(palabra):
    w = re.sub(r"[^a-záéíóúüñ]", "", palabra.lower())
    if not w:
        return 0
    if w in ("y",):
        return 1
    n = 0; prev = None
    for c in w:
        v = c in "aeiouáéíóúü"
        if v:
            if prev is None or not prev[0]:
                n += 1
            elif c in FUERTES and prev[1] in FUERTES:   # dos vocales fuertes: hiato
                n += 1
        prev = (v, c)
    return max(1, n)


def tramos(e, a, z, hueco=18):
    """Tramos de voz entre a y z (índices de 10 ms), separados por silencios de al menos hueco*10 ms."""
    seg = e[a:z]
    if not len(seg):
        return []
    um = max(seg.max() * 0.08, 1e-4); voz = seg > um
    T = []; ini = None; sil = 0
    for i, v in enumerate(voz):
        if v:
            if ini is None: ini = i
            sil = 0; fin = i
        elif ini is not None:
            sil += 1
            if sil >= hueco: T.append([a + ini, a + fin + 1]); ini = None
    if ini is not None: T.append([a + ini, a + fin + 1])
    return T


def repartir(unidades, durs):
    """Reparte unidades (sílabas de cada trozo) en len(durs) grupos seguidos con el ritmo más parecido posible."""
    n, m = len(unidades), len(durs)
    if n < m: return None
    tot = sum(unidades) / sum(durs); pre = np.cumsum([0] + unidades)
    INF = 1e18; D = np.full((m + 1, n + 1), INF); B = np.zeros((m + 1, n + 1), int); D[0][0] = 0
    for g in range(1, m + 1):
        for j in range(g, n - (m - g) + 1):
            for i in range(g - 1, j):
                if D[g - 1][i] == INF: continue
                c = D[g - 1][i] + ((pre[j] - pre[i]) / durs[g - 1] - tot) ** 2 * durs[g - 1]
                if c < D[g][j]: D[g][j] = c; B[g][j] = i
    cortes = []; j = n
    for g in range(m, 0, -1): cortes.append(j); j = B[g][j]
    cortes.append(0); cortes.reverse()
    return [(cortes[g], cortes[g + 1]) for g in range(m)]


def alinear(wav, frases):
    x, sr = leer(wav); e = envolvente(x, sr)
    out = []
    for k, (a, z, txt, *_rest) in enumerate(frases):
        pals = txt.split(); sil = [silabas(p) for p in pals]
        # trozos de frase: se corta tras cada palabra con puntuación
        trozos = []; cur = []
        for i, p in enumerate(pals):
            cur.append(i)
            if re.search(r"[.,…?:!;]$", p) or i == len(pals) - 1: trozos.append(cur); cur = []
        T = tramos(e, int(a * 100), int(z * 100) + 5)
        grupos = None
        if T:
            durs = [(t1 - t0) / 100 for t0, t1 in T]
            r = repartir([sum(sil[i] for i in tr) for tr in trozos], durs)
            if r: grupos = [(T[g], [i for tr in trozos[r[g][0]:r[g][1]] for i in tr]) for g in range(len(T))]
            else:
                r = repartir(sil, durs)
                if r: grupos = [(T[g], list(range(r[g][0], r[g][1]))) for g in range(len(T))]
        if not grupos: grupos = [([int(a * 100), int(z * 100)], list(range(len(pals))))]
        for (t0, t1), idxs in grupos:
            if not idxs: continue
            ss = [sil[i] for i in idxs]; total = sum(ss)
            P = picos(e, t0, t1) or [t0]
            acc = 0
            for i, s_ in zip(idxs, ss):
                idx = int(round(acc * (len(P) - 1) / max(1, total - 1))) if total > 1 else 0
                t = P[min(idx, len(P) - 1)] / 100 - 0.06
                if acc == 0: t = t0 / 100          # la primera palabra del tramo empieza cuando empieza la voz
                out.append([round(max(a, t), 3), pals[i], k]); acc += s_
    for i in range(1, len(out)):
        if out[i][0] < out[i - 1][0] + 0.05: out[i][0] = round(out[i - 1][0] + 0.05, 3)
    return out


def palabras_frase(pcm, sr, texto):
    """Inicio (s, relativo al audio de la frase) de cada palabra de una frase cuyo audio va solo (generar_historia)."""
    x = np.frombuffer(pcm, dtype=np.int16).astype(float) / 32768
    if not len(x):
        return []
    e = envolvente(x, sr); dur = len(x) / sr
    import tempfile, os
    return [w[0] for w in _alinear_env(e, [[0.0, dur, texto]])]


def _alinear_env(e, frases):
    """Igual que alinear(), pero con la envolvente ya calculada."""
    global envolvente, leer
    viejo_e, viejo_l = envolvente, leer
    envolvente = lambda x, sr: e
    leer = lambda wav: (np.zeros(1), 100)
    try:
        return alinear(None, frases)
    finally:
        envolvente, leer = viejo_e, viejo_l


if __name__ == "__main__":
    wav, fr, salida = sys.argv[1:4]
    F = json.loads(re.search(r"window.FRASES=(\[.*\]);", open(fr, encoding="utf-8").read(), re.S).group(1))
    W = alinear(wav, F)
    open(salida, "w", encoding="utf-8").write("window.PALABRAS=" + json.dumps(W, ensure_ascii=False) + ";\n")
    print(len(W), "palabras")
