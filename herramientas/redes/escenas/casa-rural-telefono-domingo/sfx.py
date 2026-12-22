# Sonidos de la plantilla «cita de noche» (lee conf.js), A CORTES: un golpe en cada corte y en cada cosa que pasa.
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
def timbre(d=.9):
    n=int(SR*d); t=np.arange(n)/SR; return (np.sin(2*np.pi*880*t)+np.sin(2*np.pi*1320*t))*(np.sin(2*np.pi*14*t)>0)*np.exp(-t*1.5)*.12
for c in [fr(i) for i in range(1,11)]: add(c-.12,whoosh(.25),.8)
for k in range(3): add(.3+k*1.4,timbre(),.7)                                     # el teléfono sonando
add(fr(1)+.1,pop(700),.4)
for k,w in enumerate(["libreta","calendario","mensajes"]): add(TW(w,F[2][0])-.08,pop(900+k*200),.7)
add(TW("acuerdo",F[3][0])-.05,golpe(70),.4)
add(fr(4)+.2,ding(1175),.35)
add(fr(5)+.55,pop(1100),.8)
TAP=[TW(k,F[6][0]) for k in ["viernes","sábado","cuatro","hecho"]]
for k,x in enumerate(TAP): add(x-.05,pop(1200+k*150),.8)
add(TAP[2]+.3,pop(1500),.6)
add(TAP[3]+.05,ding(1320),.8); add(TAP[3]+.55,ding(1760),.4)
add(fr(7)+.4,ding(1046),.35); add(fr(8)+.5,ding(1568),.45)
add(fr(9)+.1,cascabel(.5),.35); add(fr(10)+.1,cascabel(),.35)
add(TW("tienes",F[10][0])-.03,golpe(140),.5)
out=out/max(1,np.abs(out).max()*1.05)
with wave.open('sfx.wav','wb') as w: w.setnchannels(1); w.setsampwidth(2); w.setframerate(SR); w.writeframes((out*32767*.6).astype('<i2').tobytes())
