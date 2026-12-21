# Sonidos del reel «Dolor de muelas en Nochebuena» (21-12-2026), A CORTES: un golpe en cada corte y en cada cosa que pasa.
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
def cascabel(d=.6):
    n=int(SR*d); t=np.arange(n)/SR; x=np.zeros(n)
    for k in range(6): i=int(k*.08*SR); m=n-i; tt=t[:m]; x[i:]+=np.sin(2*np.pi*(2600+k*130)*tt)*np.exp(-tt*25)*.18
    return x
def persiana(d=1.1): x=ruido(d,4); n=len(x); return x*(.25+.15*np.sin(np.arange(n)/SR*2*np.pi*22))*np.minimum(1,np.arange(n)[::-1]/(SR*.05))*.5
fr=lambda i: F[i][0]-.02
tHoras=TW("estas",F[2][0]); tNo=TW("no",tHoras); tHecho=TW("hecho",F[6][0])
CORTES=[fr(i) for i in range(1,11)]
for c in CORTES: add(c-.12,whoosh(.25),.8)
add(.1,cascabel(),.5); add(2.6,cascabel(),.35)                                              # Nochebuena
add(TW("muela",F[0][0])-.05,golpe(70),.5)                                                   # ¡pum! el dolor
for i in range(3): add(fr(1)+.15+i*.6,golpe(55),.35)                                        # latidos de dolor
for i in range(12): add(fr(2)+.35+i*.07,tic(),.6)                                           # escribe
add(tHoras-.05,golpe(70),.5); add(tHoras,ding(990),.5)                                      # salta la hora
for i in range(14): add(tNo+.15+i*.03,tic(),.4)                                             # lo borra
add(fr(3)+.05,persiana(),.8); add(fr(3)+1.1,golpe(80),.7)                                   # baja la persiana · cartel
add(fr(4)+.2,ruido(.25,3)*.5,.6); add(fr(4)+.5,pop(600),.4)                                 # bolsa de hielo
add(fr(5)+.55,pop(1100),.8)                                                                 # «Pide tu cita»
for k,x in enumerate([TW("urgencia",F[6][0]),TW("veintiséis",F[6][0]),TW("diez",F[6][0]),tHecho]): add(x-.05,pop(1200+k*150),.8)
add(tHecho+.05,ding(1320),.8); add(tHecho+.55,ding(1760),.4)                                # ¡Cita confirmada!
add(fr(7)+.4,ding(1046),.35)                                                                # cita guardada
add(fr(8)+.1,pop(900),.5); add(fr(8)+.4,ding(1568),.4)                                      # aparece en la agenda
add(fr(9)+.1,cascabel(.4),.4)
add(fr(10)+.1,cascabel(),.4)
add(TW("comenta",F[10][0])-.03,golpe(140),.5)
out=out/max(1,np.abs(out).max()*1.05)
with wave.open('sfx.wav','wb') as w: w.setnchannels(1); w.setsampwidth(2); w.setframerate(SR); w.writeframes((out*32767*.6).astype('<i2').tobytes())
