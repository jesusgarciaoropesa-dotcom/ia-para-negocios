import numpy as np, wave, json, re, os
F=json.loads(re.search(r'=(\[.*\]);',open('frases.js').read(),re.S).group(1))
PW=json.loads(re.search(r'=(\[.*\]);',open('palabras.js').read(),re.S).group(1))
SR=44100; D=F[-1][1]+float(open('cola.txt').read()); out=np.zeros(int(SR*D)); rng=np.random.default_rng(5)
def W(k,i): w=[x for x in PW if x[2]==k]; return w[i][0]
def add(t,x,g=1.0):
    i=int(t*SR); n=min(len(x),len(out)-i)
    if n>0: out[i:i+n]+=x[:n]*g
def whoosh(d=.45):
    n=int(SR*d); z=rng.standard_normal(n); env=np.sin(np.linspace(0,np.pi,n))**2
    return (np.convolve(z,np.ones(30)/30,'same')-np.convolve(z,np.ones(300)/300,'same'))*env*.6
def pop(f=900):
    n=int(SR*.12); t=np.arange(n)/SR; return np.sin(2*np.pi*(f+800*np.exp(-t*40))*t)*np.exp(-t*35)*.45
def thud():
    n=int(SR*.25); t=np.arange(n)/SR; return (np.sin(2*np.pi*70*t)*np.exp(-t*18)+rng.standard_normal(n)*np.exp(-t*60)*.3)*.65
def ding(f=1320):
    n=int(SR*.8); t=np.arange(n)/SR; return (np.sin(2*np.pi*f*t)+.5*np.sin(2*np.pi*f*1.5*t))*np.exp(-t*5)*.25
def timbre(d=.9):
    n=int(SR*d); t=np.arange(n)/SR; env=(np.sin(2*np.pi*t/d*2)>0).astype(float)*np.minimum(1,(d-t)*8)
    return (np.sin(2*np.pi*880*t)+np.sin(2*np.pi*660*t))*env*.05
def bullicio(d):
    n=int(SR*d); z=rng.standard_normal(n); x=np.convolve(z,np.ones(60)/60,'same'); env=np.minimum(1,np.minimum(np.arange(n),n-np.arange(n))/(SR*.3)); return x*env*.5
def rebobina(d):
    n=int(SR*d); t=np.arange(n)/SR; f=2400-1800*t/d; return (np.sin(2*np.pi*np.cumsum(f)/SR)*.08+rng.standard_normal(n)*.03)*np.minimum(1,(d-t)*6)
R0,R1=F[1][0]-.05,F[1][1]+.1
add(R0,rebobina(R1-R0)); add(R1,thud())
add(R1+.05,bullicio(F[3][0]-R1),.35)
k=R1+.1
while k<F[3][0]-.3: add(k,timbre()); k+=1.25
for t in [F[0][1]-.3,F[3][0]+.1,F[5][0],F[6][0]-.2,F[7][0]]: add(t,whoosh())
add(W(3,-3),pop(1400)); add(W(4,-5),thud())
add(F[6][0]-.25,ding()); add(F[5][1]-.6,ding(1560))
out=out/max(1,np.abs(out).max()*1.05)
with wave.open('sfx.wav','wb') as w: w.setnchannels(1); w.setsampwidth(2); w.setframerate(SR); w.writeframes((out*32767*.6).astype('<i2').tobytes())
print(round(D,2))
