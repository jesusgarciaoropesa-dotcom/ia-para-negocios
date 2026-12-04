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
k=0.05
while k<W(1,-2)-.3: add(k,timbre()); k+=1.4      # suena desde el fotograma 0 hasta que se pierde la llamada
add(W(1,-1),thud()); add(W(1,-2),pop(600))
for t in [F[0][1]-.3,F[2][0]+.05,F[3][0]+.1,F[4][0]+.1,F[5][0]+.1,F[6][0]+.1,F[7][0]-.1]: add(t,whoosh())
k=W(2,3)
while k<W(2,-6): add(k,timbre(.7)*.7); k+=1.0     # devuelve la llamada: da tono
add(W(2,-1),thud())
add(W(4,-5),pop(1400)); add(W(4,-3),ding(1320))
add(W(5,-2),pop(1400)); add(W(5,-1)+.05,thud()); add(W(5,-1)+.1,ding(1568))
add(F[6][0]+.4,pop(1000)); add(W(7,-2),thud())
add(F[8][0],pop(800))
for q in range(8): add(F[8][0]+.5+q*.11,llave()*.5)
for k in [0.5,1.3,2.1,3.0,27.4,28.3]: add(k,llave()*.6)   # instrumental del dentista
out=np.clip(out,-1,1); st=np.stack([out,out],1)
w=wave.open('sfx.wav','wb'); w.setnchannels(2); w.setsampwidth(2); w.setframerate(SR); w.writeframes((st*32767).astype('<i2').tobytes()); w.close()
print(round(D,2))
