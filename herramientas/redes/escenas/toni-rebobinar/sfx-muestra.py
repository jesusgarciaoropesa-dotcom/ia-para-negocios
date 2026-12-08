import numpy as np, wave
SR=44100; D=22.2; out=np.zeros(int(SR*D))
rng=np.random.default_rng(1)
def add(t,x,g=1.0):
    i=int(t*SR); n=min(len(x),len(out)-i); out[i:i+n]+=x[:n]*g
def whoosh(dur=.55):
    n=int(SR*dur); noise=rng.standard_normal(n); env=np.sin(np.linspace(0,np.pi,n))**2
    # filtro paso banda móvil sencillo: media móvil variable
    y=np.convolve(noise,np.ones(30)/30,'same')-np.convolve(noise,np.ones(300)/300,'same')
    return y*env*0.9
def pop(f=900):
    n=int(SR*.12); t=np.arange(n)/SR; return np.sin(2*np.pi*(f+800*np.exp(-t*40))*t)*np.exp(-t*35)*0.6
def thud():
    n=int(SR*.25); t=np.arange(n)/SR; return (np.sin(2*np.pi*70*t)*np.exp(-t*18)+rng.standard_normal(n)*np.exp(-t*60)*.3)*0.9
def rewind(dur=1.6):
    n=int(SR*dur); t=np.arange(n)/SR
    f=600+500*np.sin(2*np.pi*7*t)  # cinta acelerada
    ph=2*np.pi*np.cumsum(f)/SR; chirp=np.sign(np.sin(ph))*0.18
    tape=np.convolve(rng.standard_normal(n),np.ones(8)/8,'same')*0.25
    env=np.minimum(1,t/.1)*np.minimum(1,(dur-t)/.15)
    return (chirp+tape)*env
def ding():
    n=int(SR*.9); t=np.arange(n)/SR; return (np.sin(2*np.pi*1320*t)+.5*np.sin(2*np.pi*1980*t))*np.exp(-t*5)*.35
def tick():
    n=int(SR*.03); t=np.arange(n)/SR; return np.sin(2*np.pi*2400*t)*np.exp(-t*200)*.25
for k in np.arange(0.3,20.3,1.0): add(k,tick())
add(4.5,whoosh()); add(7.25,whoosh())
add(13.6,pop(700)); add(15.6,pop(900)); add(17.4,pop(1100)); add(13.62,thud(),.5)
add(21.5,ding(),.6)
out=np.clip(out,-1,1); st=np.stack([out,out],1)
w=wave.open('sfx.wav','wb'); w.setnchannels(2); w.setsampwidth(2); w.setframerate(SR); w.writeframes((st*32767).astype('<i2').tobytes()); w.close()
