import numpy as np, wave, json, re
SR=44100; D=33.4; out=np.zeros(int(SR*D)); rng=np.random.default_rng(2)
F=json.loads(re.search(r'=(\[.*\]);',open('frases.js').read(),re.S).group(1))
PW=json.loads(re.search(r'=(\[.*\]);',open('palabras.js').read(),re.S).group(1))
W=lambda k,i:[w for w in PW if w[2]==k][i][0]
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
def tick():
    n=int(SR*.03); t=np.arange(n)/SR; return np.sin(2*np.pi*2400*t)*np.exp(-t*200)*.22
def zumbido(d=.5):
    n=int(SR*d); t=np.arange(n)/SR; return np.sign(np.sin(2*np.pi*150*t))*np.sin(np.pi*t/d)**2*.05
def tecla():
    n=int(SR*.025); return rng.standard_normal(n)*np.exp(-np.arange(n)/SR*250)*.12
for k in np.arange(0.2,4.0,1.0): add(k,tick())
for t in [W(0,4)-.3,W(0,8)-.2,F[1][0]+.05,F[2][0]+.35,F[8][0]-.1]: add(t,whoosh())
k=W(0,8)
while k<F[2][0]: add(k,zumbido()); k+=1.0
add(W(1,3)-.4,pop(800)); add(W(1,3),thud())
add(F[2][0]+.9,whoosh(.5))
add(F[4][1]-.1,pop(1400)); add(W(5,1)+.05,pop(1400)); add(W(5,2),thud()); add(W(5,2)+.05,ding(1568))
add(F[6][0]+.4,ding(1320)); add(W(7,5),pop(1400))
add(F[9][0],pop(800)); add(F[9][0]+.6,tecla()); add(F[9][0]+.85,tecla())
out=np.clip(out,-1,1); st=np.stack([out,out],1)
w=wave.open('sfx.wav','wb'); w.setnchannels(2); w.setsampwidth(2); w.setframerate(SR); w.writeframes((st*32767).astype('<i2').tobytes()); w.close()
