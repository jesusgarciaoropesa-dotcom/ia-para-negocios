# Sonidos de la versión A CORTES: un golpe en cada corte y en cada cosa que pasa.
import numpy as np, wave, json, re
SR=44100; rng=np.random.default_rng(5)
F=json.loads(re.search(r'=(\[.*\]);',open('frases.js').read(),re.S).group(1))
PW=json.loads(re.search(r'=(\[.*\]);',open('palabras.js').read(),re.S).group(1))
TW=lambda s: next(w[0] for w in PW if w[1].lower().startswith(s))
D=float(open('cola.txt').read())+F[-1][1]+0.6; out=np.zeros(int(SR*(D+1)))
def add(t,x,g=1.0):
    i=int(t*SR); out[i:i+len(x)]+=x[:len(out)-i]*g
def ruido(d,lp=25): n=int(SR*d); z=rng.standard_normal(n); return np.convolve(z,np.ones(lp)/lp,'same')
def whoosh(d=.3): x=ruido(d); return x*np.sin(np.pi*np.arange(len(x))/len(x))**2*.5
def pop(f=900): n=int(SR*.12); t=np.arange(n)/SR; return np.sin(2*np.pi*(f+800*np.exp(-t*40))*t)*np.exp(-t*35)*.45
def ding(f=1320): n=int(SR*.8); t=np.arange(n)/SR; return (np.sin(2*np.pi*f*t)+.5*np.sin(2*np.pi*f*1.5*t))*np.exp(-t*5)*.25
def golpe(f=90): n=int(SR*.35); t=np.arange(n)/SR; return (np.sin(2*np.pi*f*t*np.exp(-t*4))*np.exp(-t*12)+ruido(.35,8)*np.exp(-t*30)*.3)*.7
def persiana(d=.7,sube=True):
    n=int(SR*d); t=np.arange(n)/SR; x=ruido(d,6)*.25
    clic=(np.sin(2*np.pi*(18 if sube else 22)*t)>.92)*rng.standard_normal(n)*.5
    return (x+clic)*np.minimum(1,np.minimum(t/.05,(d-t)/.1))
def buzz(d=.8): n=int(SR*d); t=np.arange(n)/SR; return np.sin(2*np.pi*150*t)*(np.sin(2*np.pi*6*t)>0)*.25
def tic(): n=int(SR*.04); return rng.standard_normal(n)*np.exp(-np.arange(n)/200)*.4
def sello(): return golpe(70)*1.1
K=1.15
CORTES=[1.9*K,3.3*K,F[1][0]-.02,6.4*K,7.6*K,F[2][0]-.02,11.2*K,F[3][0]-.02,15.0*K,F[4][0]-.02]
for c in CORTES: add(c-.12,whoosh(.25),.8)
add(.15,persiana(.75)); add(1.05,pop(500),.6); add(1.12,pop(500),.4)            # persiana y luces
for i in range(3): add(1.9*K+.25+i*.45,pop(700+i*120))                            # huecos LIBRE
add(3.3*K+.4,whoosh(.35))                                                          # reloj de arena
add(F[1][0]+.5,buzz(.9)); add(F[1][0]+.6,ding(1320))                             # recordatorio
add(6.4*K+.25,pop(1400)); add(6.4*K+.3,ding(1760),.6)                                # ✓
for k in range(10): add(7.6*K+k*.18,tic(),.8)                                       # reloj rápido
add(F[2][0]+.05,persiana(.6,False)); add(F[2][0]+.65,golpe(60))                  # persiana baja
add(F[2][0]+1.12,golpe(110))                                                      # cae el cartel
for k in range(6): add(11.2*K+k*.15,tic(),.5)                                       # pasos de Lucía
add(12.25*K,pop(1200)); add(12.95*K,pop(900),.5)                                      # ficha del mapa · asiente
add(F[3][0]+.05,whoosh(.6)); add(F[3][0]+.4,ding(990),.6)                         # se hace de noche
t1=15.0*K+.45; t2=t1+.8; add(t1,pop(1400)); add(t2,pop(1500)); add(t2+.6,sello()); add(t2+.62,ding(1560))
for p in (TW("recordatorio"),TW("cierre"),TW("cualquier"),TW("demo")): add(p-.03,golpe(140),.55)   # golpes de zoom
add(F[4][0]+.2,buzz(.6)); add(F[4][0]+.25,ding(1560)); 
for i in range(3): add(F[4][0]+.5+i*.25,pop(1700+i*150),.6); add(F[4][0]+2.1+i*.25,pop(1700+i*150),.4)
add(TW('demo')+.3,buzz(.4),.7)                       # corazones
out=out/max(1,np.abs(out).max()*1.05)
with wave.open('sfx.wav','wb') as w: w.setnchannels(1); w.setsampwidth(2); w.setframerate(SR); w.writeframes((out*32767*.6).astype('<i2').tobytes())
