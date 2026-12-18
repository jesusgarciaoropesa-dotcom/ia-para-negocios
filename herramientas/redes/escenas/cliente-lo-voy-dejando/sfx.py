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
tTengo=TW("tengo"); tPelu=TW("peluquero",F[1][0]); tHoras=TW("horas",F[1][0]); tPero2=TW("pero",F[2][0]); tLunes=TW("lunes"); tPasan=TW("pasan"); tFinal=TW("final"); tVas=TW("vas",F[2][0]); tCual=TW("cualquier")
CORTES=[tTengo-.05,F[1][0]-.02,tPelu+.25,F[2][0]-.02,tPero2-.08,tLunes-.08,tPasan-.08,tFinal-.3,F[3][0]-.02,tCual-.05,F[4][0]-.02]
for c in CORTES: add(c-.12,whoosh(.25),.8)
for i in range(3): add(.2+i*.5,ruido(.18,6)*.25,.6)                                        # se rasca el pelo
add(tTengo+.15,pop(1300)); [add(tTengo+.4+i*.2,tijera(),.8) for i in range(4)]            # bocadillo con tijeras
tr2=tPelu+.25-F[1][0]; tB=max(.9,tr2*.55)
for i in range(10): add(F[1][0]+.2+i*.08,tic(),.6)                                         # empieza a escribir
add(F[1][0]+tB-.35,golpe(70),.5); add(F[1][0]+tB-.3,ding(990),.5)                          # salta la hora
for i in range(10): add(F[1][0]+tB+.25+i*.05,tic(),.4)                                      # lo borra
add(tHoras-.1,golpe(60),.6)                                                                 # suelta el móvil
add(F[2][0]+.15,pop(1100),.6)                                                               # «Mañana la llamo»
for k,c in enumerate([F[2][0],tPero2,tLunes,tPasan]): add(c+.05,ruido(.2,4)*.4,.7); add(c+.1,pop(700-k*100),.5)   # hoja de calendario
add(tPasan+.2,buzz(220,1.2),.5)                                                             # la mosca
add(tFinal-.2,whoosh(.9),.4); add(tVas,golpe(110),.9)                                       # bola de paja · NO VAS
du=(tCual-.05)-(F[3][0]-.02)
for k,x in enumerate([.14,.36,.58,.8]): add(F[3][0]-.02+x*du,pop(1200+k*150),.8)                   # toca Corte, Mar 22, 18:00, Reservar
add(tCual,ding(1320),.8); add(tCual+.5,ding(1760),.4)                                       # ¡Cita confirmada!
for i in range(10): add(F[4][0]+.1+i*.25,tijera(),.6)                                      # corte de pelo
add(F[4][0]+.6,papel()); add(F[4][0]+1.05,ding(1568),.5)                                   # avión de papel
add(TW("comenta")-.03,golpe(140),.5)
out=out/max(1,np.abs(out).max()*1.05)
with wave.open('sfx.wav','wb') as w: w.setnchannels(1); w.setsampwidth(2); w.setframerate(SR); w.writeframes((out*32767*.6).astype('<i2').tobytes())
