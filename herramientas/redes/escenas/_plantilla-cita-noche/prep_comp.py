# preparar_escena_voces.py acortando los silencios internos largos de cada frase (sin acelerar la voz)
import sys, runpy, numpy as np
sys.path.insert(0,'herramientas/redes')
import generar_historia as GH
orig=GH.G.recortar
def rec(pcm,sr,**k):
    a=np.frombuffer(orig(pcm,sr),dtype='<i2'); w=int(sr*.01); n=len(a)//w
    en=np.array([np.abs(a[i*w:(i+1)*w]).max() for i in range(n)]); out=[]; i=0
    while i<n:
        if en[i]<450:
            j=i
            while j<n and en[j]<450: j+=1
            run=j-i; keep=min(run,15) if run>20 else run   # silencios de más de 0,30 s -> 0,22 s
            out.append(a[i*w:(i+keep)*w]); i=j
        else: out.append(a[i*w:(i+1)*w]); i+=1
    out.append(a[n*w:]); return np.concatenate(out).astype('<i2').tobytes()
GH.G.recortar=rec
sys.argv=['preparar_escena_voces.py']+sys.argv[1:]
runpy.run_path('herramientas/redes/preparar_escena_voces.py',run_name='__main__')
