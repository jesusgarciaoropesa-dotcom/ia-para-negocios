# Sonidos del reel de uñas (Nochevieja), A CORTES: un golpe en cada corte y en cada cosa que pasa.
import numpy as np, wave, json, re
SR=44100; rng=np.random.default_rng(7)
F=json.loads(re.search(r'=(\[.*\]);',open('frases.js').read(),re.S).group(1))
PW=json.loads(re.search(r'=(\[.*\]);',open('palabras.js').read(),re.S).group(1))
def TW(s,desde=0): return next(w[0] for w in PW if w[0]>=desde and re.sub('[¿¡]','',w[1].lower()).startswith(s))
D=float(open('cola.txt').read())+F[-1][1]+0.6; out=np.zeros(int(SR*(D+1)))
def add(t,x,g=1.0):
    i=max(0,int(t*SR)); out[i:i+len(x)]+=x[:len(out)-i]*g
def ruido(d,lp=25): n=int(SR*d); z=rng.standard_normal(n); return np.convolve(z,np.ones(lp)/lp,'same')
def whoosh(d=.3): x=ruido(d); return x*np.sin(np.pi*np.arange(len(x))/len(x))**2*.5
def pop(f=900): n=int(SR*.12); t=np.arange(n)/SR; return np.sin(2*np.pi*(f+800*np.exp(-t*40))*t)*np.exp(-t*35)*.45
def ding(f=1320): n=int(SR*.8); t=np.arange(n)/SR; return (np.sin(2*np.pi*f*t)+.5*np.sin(2*np.pi*f*1.5*t))*np.exp(-t*5)*.25
def golpe(f=90): n=int(SR*.35); t=np.arange(n)/SR; return (np.sin(2*np.pi*f*t*np.exp(-t*4))*np.exp(-t*12)+ruido(.35,8)*np.exp(-t*30)*.3)*.7
def buzz(d=.8): n=int(SR*d); t=np.arange(n)/SR; return np.sin(2*np.pi*150*t)*(np.sin(2*np.pi*6*t)>0)*.25
def tic(): n=int(SR*.04); return rng.standard_normal(n)*np.exp(-np.arange(n)/200)*.4
def chin(): n=int(SR*1.0); t=np.arange(n)/SR; return sum(np.sin(2*np.pi*f*t) for f in (2093,2637,3136))*np.exp(-t*4)*.12
PRIMER=1.35
tLlega=TW("llega"); tDos=TW("dos:"); tTres=TW("tres:"); tC=TW("comenta")
CORTES=[tLlega-.05,F[1][0]-.02,F[2][0]-.02,F[3][0]-.02,tDos-.05,tTres-.05,F[4][0]-.02]
for c in CORTES+[PRIMER]: add(c-.12,whoosh(.25),.8)
add(0,buzz(1.3),.6); add(.2,whoosh(.6),.4); add(.92,ding(2093),.35)            # pincel y brillo
for i in range(4): add(.1+i*.25,pop(1500+i*60),.5)
for i in range(6): add(PRIMER+.15+i*.22,pop(1500+i*60),.35)                                  # bocadillos ¿31?
for i in range(10): add(tLlega+.1+i*.18,pop(1700),.35)                                # mensajes que llueven
add(TW("nochevieja")-.03,golpe(120),.6); add(TW("nochevieja"),ding(990),.5)          # 31 DIC
add(F[1][0]+.2,pop(1200)); add(TW("contestar")-.1,golpe(80),.5)                     # ¿Hueco el 31? · sin respuesta
for k in range(5): add(TW("van")-.25+k*.16,tic(),.5)
for k in range(3): add(TW("van")+.55+k*.3,pop(600),.6)                           # −1, −2, −3 clientas                                       # se va andando
for i in range(3): add(F[2][0]+.25+i*.55,ding(1320+i*120),.5)                          # la agenda se llena
add(tLlega*0+F[3][0]+.9,pop(1400)); add(F[3][0]+1.0,whoosh(.35))                      # toca Reservar, sube la hoja
add(F[3][0]+1.9,pop(1500))
add(tDos+.25,buzz(.9)); add(tDos+.35,ding(1320)); add(tDos+1.25,pop(1400)); add(tDos+1.3,ding(1760),.6)
add(tTres+1.1,pop(1500)); add(tTres+1.15,ding(1560))                                    # ¡Tuya!
add(F[4][0]+.45,chin()); add(F[4][0]+.4,golpe(70),.4)                                   # brindis
for i in range(8): add(F[4][0]+.4+i*.12,pop(2000+i*80),.25)                             # confeti
add(TW("demo")-.03,golpe(140),.5)
out=out/max(1,np.abs(out).max()*1.05)
with wave.open('sfx.wav','wb') as w: w.setnchannels(1); w.setsampwidth(2); w.setframerate(SR); w.writeframes((out*32767*.6).astype('<i2').tobytes())
