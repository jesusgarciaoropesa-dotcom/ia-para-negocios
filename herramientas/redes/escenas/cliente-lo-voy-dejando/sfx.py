# Sonidos del reel «Lo voy dejando» (18-12-2026), A CORTES: un golpe en cada corte y en cada cosa que pasa.
import numpy as np, wave, json, re
SR=44100; rng=np.random.default_rng(11)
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
def tic(): n=int(SR*.04); return rng.standard_normal(n)*np.exp(-np.arange(n)/200)*.4
def tijera(): n=int(SR*.09); t=np.arange(n)/SR; return (ruido(.09,3)*np.exp(-t*60)*.5+np.sin(2*np.pi*3200*t)*np.exp(-t*70)*.2)
def papel(): return whoosh(.45)*.8
def buzz(f=110,d=.25): n=int(SR*d); t=np.arange(n)/SR; return np.sin(2*np.pi*f*t)*(np.sin(2*np.pi*30*t)>0)*.12
fr=lambda i: F[i][0]-.02
tUy=TW("uy",F[2][0]); tMejor=TW("mejor",F[2][0]); tHecho=TW("hecho")
CORTES=[fr(1),fr(2),fr(3),fr(4),fr(5),fr(6),fr(7),fr(8),tHecho+.05,fr(10)]
for c in CORTES: add(c-.12,whoosh(.25),.8)
for i in range(3): add(.2+i*.5,ruido(.18,6)*.25,.6)                                        # se rasca el pelo
add(fr(1)+.15,pop(1300)); [add(fr(1)+.4+i*.2,tijera(),.6) for i in range(4)]              # bocadillo con tijeras
for i in range(10): add(fr(2)+.2+i*.08,tic(),.6)                                           # escribe
add(tUy-.05,golpe(70),.5); add(tUy,ding(990),.5)                                            # salta la hora
for i in range(10): add(tMejor+.1+i*.05,tic(),.4)                                           # lo borra
add(fr(3)+.25,golpe(60),.6)                                                                 # suelta el móvil
for k,c in enumerate([fr(4),fr(5),fr(6)]): add(c+.05,ruido(.2,4)*.4,.7); add(c+.1,pop(700-k*100),.5)   # hoja de calendario
add(fr(6)+.2,buzz(220,1.2),.5)                                                              # la mosca
add(fr(7)-.1,whoosh(.9),.4); add(F[7][1]-.2,golpe(110),.9)                                  # bola de paja · NO VAS
for k,x in enumerate([TW("corte"),TW("martes"),TW("seis"),tHecho]): add(x-.05,pop(1200+k*150),.8)   # toca en la web
add(tHecho+.05,ding(1320),.8); add(tHecho+.55,ding(1760),.4)                                # ¡Cita confirmada!
for i in range(12): add(fr(10)+.1+i*.25,tijera(),.6)                                       # corte de pelo
add(fr(11)+.6,papel()); add(fr(11)+1.05,ding(1568),.5)                                     # avión de papel
add(TW("comenta")-.03,golpe(140),.5)
out=out/max(1,np.abs(out).max()*1.05)
with wave.open('sfx.wav','wb') as w: w.setnchannels(1); w.setsampwidth(2); w.setframerate(SR); w.writeframes((out*32767*.6).astype('<i2').tobytes())
