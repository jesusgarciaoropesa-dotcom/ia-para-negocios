import numpy as np, wave, json, re
F=json.loads(re.search(r'=(\[.*\]);',open('frases.js').read(),re.S).group(1))
PW=json.loads(re.search(r'=(\[.*\]);',open('palabras.js').read(),re.S).group(1))
import os
SR=44100; D=F[-1][1]+(float(open('cola.txt').read()) if os.path.exists('cola.txt') else 2.6); out=np.zeros(int(SR*D)); rng=np.random.default_rng(3)
def W(k,i):
    w=[x for x in PW if x[2]==k]; return w[i][0]
def add(t,x,g=1.0):
    i=int(t*SR); n=min(len(x),len(out)-i); out[i:i+n]+=x[:n]*g
def whoosh(d=.45):
    n=int(SR*d); z=rng.standard_normal(n); env=np.sin(np.linspace(0,np.pi,n))**2
    return (np.convolve(z,np.ones(30)/30,'same')-np.convolve(z,np.ones(300)/300,'same'))*env*.6
def pop(f=900):
    n=int(SR*.12); t=np.arange(n)/SR; return np.sin(2*np.pi*(f+800*np.exp(-t*40))*t)*np.exp(-t*35)*.45
def thud():
    n=int(SR*.25); t=np.arange(n)/SR; return (np.sin(2*np.pi*70*t)*np.exp(-t*18)+rng.standard_normal(n)*np.exp(-t*60)*.3)*.65
def ding(f=1320):
    n=int(SR*.8); t=np.arange(n)/SR; return (np.sin(2*np.pi*f*t)+.5*np.sin(2*np.pi*f*1.5*t))*np.exp(-t*5)*.25
def timbre(d=.9):   # tono de llamada suave (dos notas)
    n=int(SR*d); t=np.arange(n)/SR; env=(np.sin(2*np.pi*t/d*2)>0).astype(float)*np.minimum(1,(d-t)*8)
    return (np.sin(2*np.pi*880*t)+np.sin(2*np.pi*660*t))*env*.05
def llave():
    n=int(SR*.18); t=np.arange(n)/SR; return (np.sin(2*np.pi*2600*t)+np.sin(2*np.pi*3900*t))*np.exp(-t*30)*.12
def motor(d):   # rumor suave de coche en marcha
    n=int(SR*d); z=rng.standard_normal(n); x=np.convolve(z,np.ones(400)/400,'same'); return x*.35
def rebobina(d):   # cinta rebobinando: zumbido que sube
    n=int(SR*d); t=np.arange(n)/SR; f=300+2200*(t/d)**1.5; ph=2*np.pi*np.cumsum(f)/SR
    return (np.sign(np.sin(ph))*.04+rng.standard_normal(n)*.02)*np.minimum(1,t*8)*np.minimum(1,(d-t)*8)
add(F[1][0]-.05,rebobina(F[1][1]-F[1][0]+.15))
add(0.05,ding(1180))                      # aviso de la reseña en el fotograma 0
add(W(2,0),thud())                         # «¿Cerrado?»
for t in [F[1][1]-.05,F[3][0]+.05,F[4][0]+.1,F[4][1]-.25,F[5][0]-.1]: add(t,whoosh())
add(F[3][0]+.6,thud())                     # sello OTRA PELUQUERÍA
a=F[4][0]+.3; t1=a+1.3; t2=t1+.8
add(t1,pop(1400)); add(t2,pop(1500)); add(t2+.6,ding())
add(F[4][1]+.1,ding(1560))                 # cita nueva en el móvil de Marta
add(F[5][0],pop(800))
tc=[w for w in PW if w[2]==5 and w[1].startswith('Comenta')][0][0]
for q in range(7): add(tc+.5+q*.12,llave()*.5)
out=np.clip(out,-1,1); st=np.stack([out,out],1)
w=wave.open('sfx.wav','wb'); w.setnchannels(2); w.setsampwidth(2); w.setframerate(SR); w.writeframes((st*32767).astype('<i2').tobytes()); w.close()
