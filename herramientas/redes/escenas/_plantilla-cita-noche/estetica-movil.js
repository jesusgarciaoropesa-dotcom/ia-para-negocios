
// ===== «El móvil no para» (estética, 23-12-2026) — contado desde la esteticista. Personajes: Nerea (esteticista), Lucía (clienta que se va).
//  0 narr «Viernes por la tarde. Nerea, con una clienta… y el móvil, sin parar.» (salón: Nerea pinta uñas, el móvil vibra en la mesa)
//  1 Nerea «Ahora no puedo… tengo las manos llenas de esmalte.» (primer plano con el pincel; el móvil vibrando)
//  2 narr «Un mensaje. Otro. Y otro más.» (pantalla bloqueada: notificaciones apilándose)
//  3 Lucía «¿Hola? Bueno… pues busco otro sitio.» (en su casa, ✓✓ sin respuesta)
//  4 Nerea «Ya está. A ver… ¿veinte mensajes?» (silla vacía, Nerea con el móvil: 20)
//  5 Nerea «Y la del sábado… ya ha cogido en otro sitio.» (chat de Lucía: «Ya he cogido en otro sitio, gracias»)
//  6 narr «Con cita online, la clienta reserva sola.» (web: Pide tu cita) · 7 Lucía «Semipermanente, el sábado a las once. ¡Hecho!» (formulario)
//  8 narr «Y tú sigues trabajando tranquila.» (salón, móvil boca abajo, aviso «Nueva cita») · 9 Nerea «Mira, otra cita más. Y sin soltar el pincel.»
//  10 CTA BRILLO
const NEREA={ropa:"#2b2b3d",pant:"#2b2b3d",zap:"#2b2b3d",pelo:"#b5651d",piel:"#f0c7a0",pendiente:true};
const LUCIA={ropa:"#4a6fa5",pant:"#2f3550",zap:"#f2f2f2",pelo:"#2a1a12",piel:"#e7b48f",pendiente:true};
const CLIENTA1={ropa:"#e9a23b",pant:"#3a3a55",zap:"#f2f2f2",pelo:"#e8c26a",piel:"#f3d0b0"};
const CLIENTA2={ropa:"#5aa37a",pant:"#3a3a55",zap:"#f2f2f2",pelo:"#6b3a1f",piel:"#d9a07a",corto:true};
C.unasPelo=C.unasColor;
function movilMesa(id,x,y,boca){return `<g id="${id}" transform="translate(${x} ${y})">${boca?`<rect x="-46" y="-20" width="92" height="40" rx="10" fill="#17162b"/>`:`<rect x="-46" y="-24" width="92" height="48" rx="10" fill="#17162b"/><rect x="-38" y="-17" width="76" height="34" rx="6" fill="#8fd3ff"/>
 <g id="${id}vib" stroke="#ffd23f" stroke-width="6" stroke-linecap="round"><path d="M-62 -14 l-14 -8 M-62 6 l-16 0 M62 -14 l14 -8 M62 6 l16 0"/></g><g id="${id}num"><circle cx="40" cy="-28" r="22" fill="#d6283f"/><text id="${id}numT" x="40" y="-20" text-anchor="middle" font-family="I" font-weight="900" font-size="24" fill="#fff">1</text></g>`}</g>`}
function salon(cli,boca,der,cerrada){return `<svg viewBox="0 0 1080 1920">${fondoNegocio(true)}
 ${cli?`<g transform="translate(790 820) scale(1.3)">${persona("sc",conJ(cli,{izq:"unas",der:"regazo"}))}</g>`:`<g transform="translate(790 1100)"><rect x="-90" y="0" width="180" height="40" rx="14" fill="#c9a6b2"/><rect x="-80" y="-180" width="160" height="190" rx="30" fill="#d8b9c4"/><rect x="-70" y="40" width="20" height="200" fill="#a8879a"/><rect x="50" y="40" width="20" height="200" fill="#a8879a"/></g>`}
 <g transform="translate(290 820) scale(1.3)">${persona("sn",conJ(NEREA,{der:der||"pincel",izq:"regazo"}))}</g>
 <rect x="120" y="1180" width="840" height="46" rx="14" fill="#fff"/><rect x="160" y="1226" width="30" height="300" fill="#c9a6b2"/><rect x="890" y="1226" width="30" height="300" fill="#c9a6b2"/>
 <rect x="440" y="1160" width="40" height="24" rx="6" fill="${C.unasColor}"/><rect x="452" y="1140" width="16" height="22" fill="#333"/>
 ${der==="movil"?`<g id="sv20" transform="translate(372 1110)"><circle r="40" fill="#d6283f"/><text id="sv20T" y="14" text-anchor="middle" font-family="I" font-weight="900" font-size="40" fill="#fff">9</text></g>`:movilMesa("smov",640,1150,boca)}</svg>`}
$("cCasa").innerHTML=salon(CLIENTA1,false);
$("cCara").innerHTML=`<svg viewBox="0 0 1080 1920"><rect width="1080" height="1920" fill="#f6e4ea"/>${[0,1].map(r=>[0,1,2,3,4,5,6].map(i=>`<g transform="translate(${80+i*140} ${360+r*170})"><rect x="-24" y="0" width="48" height="70" rx="10" fill="${["#d6283f","#b03a6f","#f4a261","#7b2cbf","#e76f51","#ff8fab","#2a9d8f"][(i+r)%7]}" opacity=".5"/></g>`).join("")).join("")}
 <g transform="translate(470 760) scale(3)">${persona("cn",conJ(NEREA,{der:"pincel",izq:"regazo"}))}</g>
 <g transform="translate(860 1560) scale(3.2)">${movilMesa("cmov",0,0,false)}</g></svg>`;
$("cCalle").innerHTML=salaCasa(`<g transform="translate(610 880) scale(1.5)">${persona("lc",conJ(LUCIA,{der:"movil",izq:"regazo"}))}</g>
 <g id="lcBur" transform="translate(60 400) scale(1.6)"><rect width="520" height="250" rx="34" fill="#fff"/><path d="M420 250 l40 50 l10 -50z" fill="#fff"/>
  <g font-family="I" font-size="34"><rect x="24" y="24" width="440" height="70" rx="20" fill="#f0f0f0"/><text x="44" y="70" fill="#222">¿Tienes hueco el sábado?</text><text x="400" y="88" font-size="22" fill="#9aa3b5">✓✓</text>
  <g id="lcHola"><rect x="24" y="112" width="200" height="70" rx="20" fill="#f0f0f0"/><text x="44" y="158" fill="#222">¿Hola?</text><text x="170" y="176" font-size="22" fill="#9aa3b5">✓✓</text></g>
  <text x="24" y="228" font-size="28" fill="#9aa3b5">Nerea Estética · sin leer</text></g></g>`,null);
$("cFondo").innerHTML=`<svg viewBox="0 0 1080 1920"><defs><linearGradient id="nf" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#7b2d57"/><stop offset="1" stop-color="#3a1f45"/></linearGradient></defs><rect width="1080" height="1920" fill="url(#nf)"/>${Array.from({length:30},(_,i)=>`<circle cx="${(i*197)%1080}" cy="${(i*131)%1920}" r="${6+(i%4)*8}" fill="#fff" opacity=".06"/>`).join("")}</svg>`;
const SAL_A=salon(CLIENTA1,false), SAL_VACIO=salon(null,false,"movil"), SAL_B=salon(CLIENTA2,true), SAL_FIN=salon(CLIENTA2,true);
// ---------- planos ----------
const CORTES=[0,fr(1),fr(2),fr(3),fr(4),fr(5),fr(6),fr(7),fr(8),fr(9),fr(10)];
const TAP=["semipermanente","sábado","once","hecho"].map(k=>TW(k,F[7][0]));
const tC=TW("tienes",F[10][0])-.05;
const NOTI=[TW("mensaje",F[2][0]),TW("otro",F[2][0]),TW("más",F[2][0])];
const tCogido=TW("cogido",F[5][0]), tVeinte=TW("veinte",F[4][0]);
const PUNCH=[TW("parar",F[0][0]),TW("esmalte",F[1][0]),...NOTI,TW("sitio",F[3][0]),tVeinte,tCogido,TW("sola",F[6][0]),TAP[3],TW("tranquila",F[8][0]),TW("pincel",F[9][0]),TW("brillo",F[10][0])];
const planoDe=t=>{let i=0;while(i<CORTES.length-1&&t>=CORTES[i+1])i++;return i};
let salModo=null;
const NOTIS=[["Lucía","¿Tienes hueco el sábado?"],["Marta","¿Y para cejas?"],["Lucía","¿Hola?"]];
window.render=function(t){
 const S=planoDe(t),t0=CORTES[S],t1=CORTES[S+1]||t0+4,u=cl((t-t0)/(t1-t0)),a=t-t0;
 caption(t);if(S===0||S===10&&t>tC)$("cap").innerHTML="";$("cap").style.top=S===0?"370px":"256px";
 const sm={0:"A",4:"V",8:"B",9:"B",10:"F"}[S];if(sm&&salModo!==sm){$("cCasa").innerHTML={A:SAL_A,V:SAL_VACIO,B:SAL_B,F:SAL_FIN}[sm];salModo=sm}
 const capa={0:"cCasa",1:"cCara",2:"cFondo",3:"cCalle",4:"cCasa",5:"cFondo",6:"cFondo",7:"cFondo",8:"cCasa",9:"cCasa",10:"cCasa"}[S];
 ["cCasa","cCara","cCalle","cFondo","cClin","cCoche"].forEach(id=>pon(id,id===capa));
 pon("lock",S===2);pon("wa",S===5);pon("web",S===6||S===7);
 let pz=1;PUNCH.forEach(p=>{if(p&&t>p-.05&&t<p+.6)pz+=.12*Math.exp(-(t-p)*5)*cl((t-p+.05)/.05)});
 const larga=(t1-t0)>3.6, sub=larga&&u>.5;
 const zoomBase=({0:1.08,4:1.1,8:1.06,9:1.3,10:1.04,3:1.05}[S]||1)*(sub&&[0,1,3,4,8,10].includes(S)?1.2:1);
 const desp=S===9?"translate(110px,20px)":sub?({0:"translate(60px,-40px)",4:"translate(60px,-40px)",8:"translate(60px,-40px)",3:"translate(-60px,-40px)"}[S]||""):"";
 $(capa).style.transform=`scale(${pz*(zoomBase+.04*u)}) ${desp}`;
 ["wa","web","lock"].forEach(id=>$(id).style.transform=`scale(${pz})`);$("dedo").style.opacity=0;
 let fl=0;if(larga&&u>=.5&&u<.5+.14/(t1-t0))fl=.25;CORTES.slice(1).forEach(c=>{if(t>=c&&t<c+.14)fl=.35*(1-(t-c)/.14)});$("flash").style.opacity=fl;
 $("gancho").style.opacity=S===0?1:0;$("gancho").style.transform=`scale(${1+.08*(1-ease(t/.35))})`;
 // salón
 if(capa==="cCasa"){const feliz=S>=8;boca("sn",t,"nerea",feliz?BOCA_FELIZ:BOCA_MAL);at("snceja","d",feliz?CEJA_NORMAL:CEJA_MAL);
  at("sncab","transform",`rotate(${feliz?Math.sin(t*2)*3:8+Math.sin(t*3)*2} 0 60)`);at("snbdpin","transform",`translate(${Math.sin(t*9)*4} ${Math.cos(t*9)*3})`);
  at("sccab","transform",`rotate(${Math.sin(t*1.7)*3} 0 60)`);at("scboca","d",S===0?BOCA_NORMAL:BOCA_FELIZ);
  const vib=S===0||S===4;at("smov","transform",`translate(${640+(vib?Math.sin(t*60)*4:0)} 1150)`);at("smovvib","opacity",vib&&Math.floor(t*6)%2?1:0);
  const n=S===0?Math.min(9,1+Math.floor(a*2)):S===4?(t>=tVeinte?20:9+Math.floor(a*4)):1;const nt=$("smovnumT");if(nt)nt.textContent=Math.min(n,20);const n2=$("sv20T");if(n2)n2.textContent=n;at("sv20","transform",`translate(372 1110) scale(${1+(t>=tVeinte?.4*Math.exp(-(t-tVeinte)*5):0)})`);
  if(S===4){at("snbdtel","transform",`translate(40 262) scale(${1+ (t>=tVeinte?.15*Math.exp(-(t-tVeinte)*4):0)})`);}
 }
 // primer plano
 if(S===1){boca("cn",t,"nerea",BOCA_MAL);at("cnceja","d",CEJA_MAL);at("cncab","transform",`rotate(${Math.sin(t*3)*3} 0 60)`);
  at("cmov","transform",`translate(${Math.sin(t*60)*5} 0)`);at("cmovvib","opacity",Math.floor(t*6)%2?1:0);const nt=$("cmovnumT");if(nt)nt.textContent=3+Math.floor(a*3);}
 // pantalla bloqueada con notificaciones
 if(S===2){$("lock").style.transform=`scale(${pz}) translateY(${(1-ease(a/.25))*300}px)`;
  $("notis").innerHTML=NOTIS.map((m,i)=>{const s=t>=NOTI[i]-.1?sal((t-NOTI[i]+.1)/.3):0;return s>0?`<div style="background:rgba(255,255,255,.92);border-radius:30px;padding:22px 26px;transform:scale(${Math.max(.01,s)});transform-origin:top center;box-shadow:0 8px 24px rgba(0,0,0,.25)"><div style="font-size:26px;color:#666;display:flex;justify-content:space-between"><span>💬 WhatsApp</span><span>ahora</span></div><b style="font-size:34px;color:#111">${m[0]}</b><div style="font-size:34px;color:#333">${m[1]}</div></div>`:""}).reverse().join("")
   +(t>=NOTI[2]+.5?`<div style="text-align:center;color:#fff;font-size:34px;font-weight:800;opacity:${cl((t-NOTI[2]-.5)/.3)}">+17 mensajes más</div>`:"");}
 // Lucía en casa
 if(S===3){boca("lc",t,"lucia",BOCA_MAL);at("lcceja","d",CEJA_MAL);at("lccab","transform",`rotate(${6+Math.sin(t*2)*3} 0 60)`);luces(t);
  const h=TW("hola",F[3][0]);at("lcHola","opacity",t>=h-.05?1:0);at("lcBur","transform",`translate(60 400) scale(${1.6*sal(a/.3)})`);}
 // chat de Lucía
 if(S===5){$("wa").style.transform=`scale(${pz}) translateY(${(1-ease(a/.25))*300}px)`;$("waNom").textContent="Lucía";$("waAv").textContent="👩";
  const m=[["¿Tienes hueco el sábado?","17:02",true],["¿Hola?","17:31",true],["Ya he cogido en otro sitio, gracias 🙂","18:10",t>=tCogido-.1]];
  $("waMsgs").innerHTML=m.filter(x=>x[2]).map((x,i)=>`<div style="align-self:flex-start;max-width:80%;background:#fff;border-radius:0 26px 26px 26px;padding:18px 24px;font-size:38px;box-shadow:0 2px 4px rgba(0,0,0,.12);${i===2?`transform:scale(${sal((t-tCogido+.1)/.3)});transform-origin:left top`:""}">${x[0]}<div style="text-align:right;font-size:24px;color:#999">${x[1]}</div></div>`).join("");}
 webFlujo(t,S,a,pz,6,7,CORTES,TAP,"rojo, por favor");
 // aviso de nueva cita
 const tz=S===8?TW("trabajando",F[8][0]):S===9?CORTES[9]+.3:-1;
 if(S===8||S===9){const s=t>=tz?sal((t-tz)/.35):0;$("toast").style.opacity=cl(s*2);$("toast").style.transform=`translateY(${(1-Math.min(1,Math.max(0,s)))*-120}px)`;
  $("toastT").textContent=S===8?"Sábado · 11:00 · Lucía":"Lunes · 17:00 · Marta";}
 else $("toast").style.opacity=0;
 ctaFin(t,tC);
};
