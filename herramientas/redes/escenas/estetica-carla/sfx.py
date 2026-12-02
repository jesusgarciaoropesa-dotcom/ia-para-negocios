import numpy as np, wave, json, re
SR=44100; D=59.0; out=np.zeros(int(SR*D)); rng=np.random.default_rng(1)
F=json.loads(re.search(r'window.FRASES=(\[.*\]);',open('frases.js').read(),re.S).group(1))
P=lambda k,f:F[k][0]+(F[k][1]-F[k][0])*f
def add(t,x,g=1.0):
    i=int(t*SR); n=min(len(x),len(out)-i); out[i:i+n]+=x[:n]*g
def whoosh(dur=.5):
    n=int(SR*dur); noise=rng.standard_normal(n); env=np.sin(np.linspace(0,np.pi,n))**2
    y=np.convolve(noise,np.ones(30)/30,'same')-np.convolve(noise,np.ones(300)/300,'same'); return y*env*0.7
def pop(f=900):
    n=int(SR*.12); t=np.arange(n)/SR; return np.sin(2*np.pi*(f+800*np.exp(-t*40))*t)*np.exp(-t*35)*0.5
def thud():
    n=int(SR*.25); t=np.arange(n)/SR; return (np.sin(2*np.pi*70*t)*np.exp(-t*18)+rng.standard_normal(n)*np.exp(-t*60)*.3)*0.7
def ding(f=1320):
    n=int(SR*.8); t=np.arange(n)/SR; return (np.sin(2*np.pi*f*t)+.5*np.sin(2*np.pi*f*1.5*t))*np.exp(-t*5)*.28
def tick():
    n=int(SR*.03); t=np.arange(n)/SR; return np.sin(2*np.pi*2400*t)*np.exp(-t*200)*.2
def tecla():
    n=int(SR*.025); return rng.standard_normal(n)*np.exp(-np.arange(n)/SR*250)*.12
for k in np.arange(0.3,F[2][1],1.0): add(k,tick())
for t in [P(0,.62),F[1][0]+.05,F[3][0]+.1,P(4,.27),P(4,.8),F[5][0]+.1,F[6][0]+.25]: add(t,whoosh())
add(P(1,.75),pop(700)); add(F[2][0],pop(900)); add(P(2,.4),pop(1100))
for i in range(30): add(P(3,.4)+i*0.047,tecla())
add(F[4][0]+.3,pop(1200)); add(F[4][0]+1.1,pop(1200))
def zumbido(d=.5):
    n=int(SR*d); t=np.arange(n)/SR; return np.sign(np.sin(2*np.pi*150*t))*np.sin(2*np.pi*3*t/d*0.5)**2*0.06
k=P(4,.45)
while k<F[5][0]-.3: add(k,zumbido()); k+=1.0
add(P(5,.27),pop(1500)); add(P(5,.57),pop(1500)); add(P(5,.62),ding(1568)); add(P(5,.8),ding(1760))
add(P(6,.2),thud())
for k in range(5): add(F[7][0]+.4+(k+0.85)*(F[8][0]+.2-F[7][0]-.4)/5,pop(1400))
add(F[8][0]+.4,ding(1320)); add(P(8,.55),ding(1175))
add(F[10][0],pop(800)); add(F[10][0]+.6,tecla()); add(F[10][0]+.85,tecla())
out=np.clip(out,-1,1); st=np.stack([out,out],1)
w=wave.open('sfx.wav','wb'); w.setnchannels(2); w.setsampwidth(2); w.setframerate(SR); w.writeframes((st*32767).astype('<i2').tobytes()); w.close()
print(round(F[2][1]+.05,2), round(F[9][0]-.05,2))
