import numpy as np, wave, json, re
SR=44100; rng=np.random.default_rng(3)
F=json.loads(re.search(r'=(\[.*\]);',open('frases.js').read(),re.S).group(1))
PW=json.loads(re.search(r'=(\[.*\]);',open('palabras.js').read(),re.S).group(1))
D=float(open('cola.txt').read())+F[-1][1]+0.6; out=np.zeros(int(SR*(D+1)))
def add(t,x,g=1.0):
    i=int(t*SR); out[i:i+len(x)]+=x[:len(out)-i]*g
def whoosh(d=.35):
    n=int(SR*d); z=rng.standard_normal(n); x=np.convolve(z,np.ones(25)/25,'same'); return x*np.sin(np.pi*np.arange(n)/n)**2*.5
def pop(f=900):
    n=int(SR*.12); t=np.arange(n)/SR; return np.sin(2*np.pi*(f+800*np.exp(-t*40))*t)*np.exp(-t*35)*.45
def ding(f=1320):
    n=int(SR*.8); t=np.arange(n)/SR; return (np.sin(2*np.pi*f*t)+.5*np.sin(2*np.pi*f*1.5*t))*np.exp(-t*5)*.25
for k in (1,2,3): add(F[k][0]-.15,whoosh()); add(F[k][0]-.05,pop(1100))
add(F[1][0]+.9,ding()); t1=F[3][0]+.6; t2=t1+.8
add(t1,pop(1400)); add(t2,pop(1500)); add(t2+.6,ding(1560)); add(F[4][0]+.2,ding(1560)); add(F[4][0]+.25,whoosh())
out=out/max(1,np.abs(out).max()*1.05)
with wave.open('sfx.wav','wb') as w: w.setnchannels(1); w.setsampwidth(2); w.setframerate(SR); w.writeframes((out*32767*.6).astype('<i2').tobytes())
