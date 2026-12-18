// «Lo voy dejando» (18-12-2026). Idea de Jesús: la vista DEL CLIENTE, solo peluquería. A CORTES: un plano nuevo cada ~2 s.
// v5 (18:25, guion aprobado por Jesús): la solución es la CITA ONLINE.
// v6 (18:57): con VOCES de los personajes. Dani (Puck) y Sonia (Aoede) dicen sus frases y mueven la boca; el narrador solo abre, enlaza y cierra.
//  Frases: 0 narr gancho · 1 Dani «Uf… tengo que cortarme el pelo» · 2 Dani escribe/«Uy, las doce menos cuarto… mejor no» · 3 Dani «mañana la llamo»
//  4 Dani «¡Se me olvidó!» · 5 Dani «la semana que viene» · 6 narr «Y pasan dos semanas» · 7 Sonia «¿Y Dani?…» · 8 narr «Si tu peluquero tuviera cita online…»
//  9 Dani «Corte… martes… a las seis. ¡Hecho!» · 10 Sonia «¿Ves? Si era facilísimo» · 11 narr CTA
//  S0 espejo, despeinado (gancho «¿Cuántas veces has dicho «mañana pido cita»?») · S1 bocadillo con tijeras
//  S2 «¿quién le manda un WhatsApp a su peluquero a estas horas?»: empieza a escribir, salta 23:47 y lo borra · S3 sofá: suelta el móvil
//  S4-S7 en casa, el calendario con contexto: Hoy «Mañana la llamo» / Mañana «¡Se me olvidó!» / Lunes «Tampoco» / 2 semanas «Sin cita»; el pelo crece
//  S8 «y al final, no vas»: silla vacía, sello NO VAS · S9 web «Pide tu cita»: Corte → Mar 22 → 18:00 → Reservar · S10 ¡Cita confirmada! y Sonia durmiendo
//  S11 corte de pelo + «Mándaselo a tu peluquero» · CTA «¿La peluquería es tuya? Comenta CITA» solo al final
const $=id=>document.getElementById(id);
const at=(el,k,v)=>{const e=$(el);if(e)e.setAttribute(k,v)};
const ease=x=>{x=Math.min(1,Math.max(0,x));return x<.5?4*x*x*x:1-Math.pow(-2*x+2,3)/2};
const cl=x=>Math.min(1,Math.max(0,x));
const sal=x=>{x=cl(x);const c=1.7;return 1+(c+1)*Math.pow(x-1,3)+c*Math.pow(x-1,2)};
const F=window.FRASES, PW=window.PALABRAS;
const TW=(txt,desde=0)=>{const w=PW.find(w=>w[0]>=desde&&w[1].toLowerCase().replace(/[¿¡]/g,"").startsWith(txt));return w?w[0]:0};
// ---------- subtítulos ----------
const TROZOS=[];{let cur=[];PW.forEach(w=>{if(cur.length&&(cur.length>=6||w[2]!==cur[cur.length-1][2])){TROZOS.push(cur);cur=[]}
 cur.push(w);if(/[.,…?:!]$/.test(w[1])&&cur.length>=2){TROZOS.push(cur);cur=[]}});if(cur.length)TROZOS.push(cur);}
function caption(t){let k=-1;for(let i=0;i<TROZOS.length;i++)if(t>=TROZOS[i][0][0])k=i;
 const fin=k>=0?TROZOS[k][TROZOS[k].length-1][0]+1.4:0;
 if(k<0||(t>fin&&(k===TROZOS.length-1||t<TROZOS[k+1][0][0]))){$("cap").innerHTML="";return}
 const tr=TROZOS[k];const key=F[tr[0][2]][3]||"";const norm=x=>x.replace(/[.,…?¿:¡!]/g,"").toLowerCase();
 if(!tr.some(w=>t>=w[0]+.05)){$("cap").innerHTML="";return}
 const quien=F[tr[0][2]][4], nom={dani:["Dani","#7fb2ff"],sonia:["Sonia","#ff9b8f"]}[quien];
 $("cap").innerHTML=`<div style="display:inline-block;background:rgba(14,20,34,.62);border-radius:30px;padding:14px 16px">`+(nom?`<span style="color:${nom[1]};font-size:52px;margin-right:4px">${nom[0]}:</span>`:"")+tr.filter(w=>t>=w[0]).map(w=>{
  const isk=key&&norm(w[1])===norm(key);const a=Math.min(1,(t-w[0])/.12);
  return `<span class="${isk?"k":""}" style="opacity:${a};transform:translateY(${(1-a)*10}px) scale(${isk?1+.12*Math.max(0,1-(t-w[0])*3):1})">${w[1]}</span>`}).join("")+'</div>';}

// ---------- personas (cabeza en 0,60; sentadas: zapatos hasta y≈560; de pie: hasta y≈510) ----------
function brazo(s,tipo,ropa,piel,id){
 const X=v=>v*s;
 if(tipo==="movil")return `<g id="${id||""}"><path d="M${X(78)} 186 q${X(34)} 70 ${X(-16)} 132" stroke="${ropa}" stroke-width="34" fill="none" stroke-linecap="round"/><circle cx="${X(58)}" cy="318" r="19" fill="${piel}"/>
   <g id="${id}tel" transform="translate(${X(40)} 262)"><rect x="-24" y="-44" width="48" height="84" rx="9" fill="#17162b"/><rect id="${id}pan" x="-18" y="-37" width="36" height="66" rx="5" fill="#9fb9e0"/></g></g>`;
 if(tipo==="cabeza")return `<g id="${id||""}"><path d="M${X(78)} 186 q${X(96)} -70 ${X(-6)} -222" stroke="${ropa}" stroke-width="34" fill="none" stroke-linecap="round"/><g id="${id}ma"><circle cx="${X(66)}" cy="-44" r="22" fill="${piel}"/><path d="M${X(50)} -60 l${X(-8)} -14 M${X(64)} -66 l0 -16 M${X(78)} -62 l${X(8)} -14" stroke="${piel}" stroke-width="10" stroke-linecap="round"/></g></g>`;
 if(tipo==="tijera")return `<g id="${id||""}"><path d="M${X(78)} 186 q${X(76)} -80 ${X(62)} -306" stroke="${ropa}" stroke-width="34" fill="none" stroke-linecap="round"/>
   <g id="${id}tij" transform="translate(${X(150)} -138)"><path id="${id}h1" d="M0 0 L${X(54)} -12" stroke="#9aa3b5" stroke-width="9" stroke-linecap="round"/><path id="${id}h2" d="M0 0 L${X(54)} 12" stroke="#9aa3b5" stroke-width="9" stroke-linecap="round"/>
   <circle cx="${X(-12)}" cy="-10" r="10" fill="none" stroke="#d6283f" stroke-width="6"/><circle cx="${X(-12)}" cy="10" r="10" fill="none" stroke="#d6283f" stroke-width="6"/></g><circle cx="${X(140)}" cy="-120" r="20" fill="${piel}"/></g>`;
 if(tipo==="cadera")return `<g id="${id||""}"><path d="M${X(78)} 186 q${X(46)} 50 ${X(14)} 120" stroke="${ropa}" stroke-width="34" fill="none" stroke-linecap="round"/><circle cx="${X(88)}" cy="308" r="19" fill="${piel}"/></g>`;
 if(tipo==="cruzado")return `<g id="${id||""}"><path d="M${X(78)} 186 q${X(10)} 90 ${X(-70)} 80" stroke="${ropa}" stroke-width="34" fill="none" stroke-linecap="round"/><circle cx="${X(-64)}" cy="264" r="18" fill="${piel}"/></g>`;
 return `<g id="${id||""}"><path d="M${X(78)} 186 q${X(36)} 80 0 170" stroke="${ropa}" stroke-width="34" fill="none" stroke-linecap="round"/><circle cx="${X(72)}" cy="356" r="19" fill="${piel}"/></g>`;}
// pelo de Dani (v5): L = largo (0 recién cortado … 1 dos semanas sin ir), D = despeinado (0 peinado … 1 recién levantado)
// detrás: una «nube» de mechones alrededor de la cabeza; con D algunos mechones se disparan en punta (cada uno hacia un lado);
// delante: flequillo de mechones en pico que baja con L hasta las cejas (nunca tapa los ojos); y unos pelos sueltos arriba
const K=[.9,.2,.7,.4,1,.1,.6,.8,.3,.95,.5,.15,.75,.45,.65,.25];
function peloAtras(L,D,ph=0){
 const rx=72+30*L, ry=66+24*L, cy=22+8*L, be=.25+.6*L, N=13, t0=Math.PI-be, t1=2*Math.PI+be;
 const P=th=>[rx*Math.cos(th),cy+ry*Math.sin(th)];
 let d="M"+P(t0).map(v=>v.toFixed(1)).join(" ");
 for(let i=0;i<N;i++){const a=t0+(t1-t0)*i/N,b=t0+(t1-t0)*(i+1)/N,m=(a+b)/2,arriba=Math.sin(m)<.2;
  const amp=(arriba?9+10*L:5+8*L)+(arriba?D*K[i]*(22+16*L)*(.85+.15*Math.sin(ph*7+i*1.7)):0), q=P(b);
  if(arriba&&D>.15&&K[i]>.5){const tilt=(K[(i+5)%16]-.5)*.5*D, r=1+amp*1.7/Math.max(rx,ry);
   d+=` L${(rx*r*Math.cos(m+tilt)).toFixed(1)} ${(cy+ry*r*Math.sin(m+tilt)).toFixed(1)} L${q[0].toFixed(1)} ${q[1].toFixed(1)}`}
  else{const r=1+amp*2/Math.max(rx,ry);d+=` Q${(rx*r*Math.cos(m)).toFixed(1)} ${(cy+ry*r*Math.sin(m)).toFixed(1)} ${q[0].toFixed(1)} ${q[1].toFixed(1)}`}}
 return d+"Z";}
function flequillo(L,D){
 const ys=46+22*L, n=6; let d=`M-71 ${ys} Q-76 -36 0 -40 Q76 -36 71 ${ys}`;
 for(let j=0;j<n;j++){const x0=70-140*j/n,x1=70-140*(j+1)/n,xm=(x0+x1)/2+D*(K[j]-.5)*22;
  const tip=Math.min(34,12+20*L+8*K[j+3]), val=Math.min(20,-2+12*L);
  d+=` L${x0.toFixed(1)} ${j===0?ys:val} L${xm.toFixed(1)} ${tip.toFixed(1)}`}
 return d+` L-70 ${-2+12*L} Z`;}
function sueltos(L,D,ph=0){if(D<.2)return "";const top=-44-18*L;
 return [-26,6,34].map((x,i)=>`M${x} ${top+8} q${(i%2?14:-14)+Math.sin(ph*5+i)*4} ${-26*D} ${(i%2?30:-30)*D} ${-44*D}`).join(" ");}
function setPelo(p,L,D,ph){at(p+"pa","d",peloAtras(L,D,ph));at(p+"pf","d",flequillo(L,D));at(p+"pp","d",sueltos(L,D,ph))}
function persona(id,o){
 const ropa=o.ropa,pant=o.pant,zap=o.zap,piel=o.piel||"#e2ad86",pelo=o.pelo||"#3a2418";
 const piernas=o.pie
  ?`<g id="${id}pier"><rect x="-50" y="380" width="40" height="110" rx="10" fill="${pant}"/><rect x="10" y="380" width="40" height="110" rx="10" fill="${pant}"/>
    <path d="M-58 470 h50 v30 q0 10 -10 10 h-52 q-4 -26 12 -40z" fill="${zap}"/><path d="M8 470 h50 q16 14 12 40 h-52 q-10 0 -10 -10z" fill="${zap}"/></g>
    <path d="M-82 150 q82 -24 164 0 l12 250 h-188z" fill="${ropa}"/>`
  :`<rect x="-70" y="380" width="44" height="150" rx="14" fill="${pant}"/><rect x="26" y="380" width="44" height="150" rx="14" fill="${pant}"/>
    <ellipse cx="-50" cy="540" rx="40" ry="18" fill="${zap}"/><ellipse cx="50" cy="540" rx="40" ry="18" fill="${zap}"/>
    <rect x="-92" y="326" width="184" height="72" rx="28" fill="${pant}"/><path d="M-82 150 q82 -24 164 0 l12 196 h-188z" fill="${ropa}"/>`;
 let atras,delante;
 if(o.dani){atras=`<path id="${id}pa" d="${peloAtras(o.L||0,o.D||0)}" fill="${pelo}" stroke="${pelo}" stroke-width="4" stroke-linejoin="round"/>`;
  delante=`<path id="${id}pf" d="${flequillo(o.L||0,o.D||0)}" fill="${pelo}"/><path id="${id}pp" d="${sueltos(o.L||0,o.D||0)}" stroke="${pelo}" stroke-width="9" fill="none" stroke-linecap="round"/>`}
 else if(o.mono){atras=`<circle cx="0" cy="-36" r="40" fill="${pelo}"/>`;delante=`<path d="M-68 52 q0 -80 68 -82 q68 2 68 82 q-24 -44 -68 -46 q-44 2 -68 46z" fill="${pelo}"/>`}
 else{atras=`<path d="M-78 56 q-6 -100 78 -102 q84 2 78 102 l8 110 q-28 12 -48 0 l-8 -80 h-60 l-8 80 q-22 12 -48 0z" fill="${pelo}"/>`;delante=`<path d="M-68 48 q2 -78 68 -80 q66 2 70 78 q-30 -36 -70 -38 q-40 6 -68 40z" fill="${pelo}"/>`}
 return `<g id="${id}">${piernas}${o.extra||""}
  ${brazo(-1,o.izq||"regazo",ropa,piel,id+"bi")}
  <g id="${id}cab">${atras}<circle cx="0" cy="60" r="68" fill="${piel}"/>${delante}
   <g id="${id}ojos"><circle cx="-22" cy="58" r="8" fill="#17162b"/><circle cx="24" cy="58" r="8" fill="#17162b"/></g>
   <path id="${id}ceja" d="M-36 38 l20 -2 M12 36 l20 2" stroke="${o.dani?pelo:pelo}" stroke-width="6" stroke-linecap="round"/>
   <path id="${id}boca" d="M-14 100 q14 8 28 0" stroke="#a3334d" stroke-width="6" fill="none" stroke-linecap="round"/>${o.pendiente?`<circle cx="-66" cy="84" r="7" fill="#d9ad5f"/>`:""}</g>
  ${brazo(1,o.der||"regazo",ropa,piel,id+"bd")}</g>`;}
const DANI={ropa:"#4f7cac",pant:"#2f3e5c",zap:"#e9e9e9",pelo:"#5a3a22",piel:"#e7b48f",dani:true};
const SONIA={ropa:"#2b2b3d",pant:"#1b1b28",zap:"#d6283f",pelo:"#c0392b",mono:true,piel:"#d9a07a",pendiente:true};
const conJ=(o,x)=>Object.assign({},o,x);
const BOCA_FELIZ="M-16 96 q16 14 32 0", BOCA_NORMAL="M-14 100 q14 8 28 0", BOCA_MAL="M-14 106 q14 -10 28 0", BOCA_O="M-8 102 a8 9 0 1 0 16 0 a8 9 0 1 0 -16 0";
const CEJA_MAL="M-36 34 l20 8 M12 42 l20 -8", CEJA_NORMAL="M-36 38 l20 -2 M12 36 l20 2";

// ---------- escenarios ----------
const azulejos=(y0,y1,c1,c2)=>{let s=`<rect y="${y0}" width="1080" height="${y1-y0}" fill="${c1}"/>`;for(let y=y0;y<y1;y+=90)for(let x=(y/90)%2?0:45;x<1080;x+=90)s+=`<rect x="${x}" y="${y}" width="86" height="86" fill="${c2}" opacity=".5"/>`;return s};
$("cBano").innerHTML=`<svg viewBox="0 0 1080 1920">${azulejos(0,1360,"#dfeef6","#cfe3ef")}<rect y="1360" width="1080" height="560" fill="#9fb3c8"/><rect y="1352" width="1080" height="14" fill="#7e93ab"/>
 <defs><clipPath id="esp"><rect x="630" y="600" width="360" height="470" rx="40"/></clipPath></defs>
 <rect x="614" y="584" width="392" height="502" rx="52" fill="#c9a46b"/><rect x="630" y="600" width="360" height="470" rx="40" fill="#bfe0ee"/>
 <g clip-path="url(#esp)"><g transform="translate(810 830) scale(-1.15 1.15)">${persona("re",conJ(DANI,{D:1,L:.4}))}</g><path d="M660 640 l80 -60 M690 700 l140 -110" stroke="#fff" stroke-width="16" opacity=".45"/></g>
 <rect x="600" y="1130" width="420" height="34" rx="12" fill="#fff"/><ellipse cx="810" cy="1132" rx="120" ry="18" fill="#dfe7ee"/><rect x="800" y="1086" width="16" height="44" fill="#9aa3b5"/><rect x="782" y="1080" width="52" height="14" rx="6" fill="#9aa3b5"/>
 <rect x="620" y="1164" width="380" height="196" rx="10" fill="#f4f4f4"/><circle cx="810" cy="1262" r="10" fill="#9aa3b5"/>
 <g transform="translate(330 760) scale(1.3)">${persona("bD",conJ(DANI,{der:"cabeza",D:1,L:.4}))}</g>
 <g id="bBur" opacity="0" transform="translate(330 560)"><ellipse rx="190" ry="84" fill="#fff"/><circle cx="60" cy="100" r="18" fill="#fff"/><circle cx="40" cy="130" r="10" fill="#fff"/>
  <g id="bTij" transform="translate(0 0)"><path id="bH1" d="M-50 -10 L60 -30" stroke="#5a6478" stroke-width="14" stroke-linecap="round"/><path id="bH2" d="M-50 10 L60 30" stroke="#5a6478" stroke-width="14" stroke-linecap="round"/>
   <circle cx="-74" cy="-22" r="22" fill="none" stroke="#d6283f" stroke-width="10"/><circle cx="-74" cy="22" r="22" fill="none" stroke="#d6283f" stroke-width="10"/></g></g>
</svg>`;

const estrellas=n=>Array.from({length:n},(_,i)=>`<circle cx="${(i*197)%1080}" cy="${(i*131)%900}" r="${2+(i%3)*2}" fill="#fff" opacity="${.3+(i%4)*.15}"/>`).join("");
$("cFondo").innerHTML=`<svg viewBox="0 0 1080 1920"><defs><linearGradient id="nf" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#141b33"/><stop offset="1" stop-color="#2c3963"/></linearGradient></defs>
 <rect width="1080" height="1920" fill="url(#nf)"/>${estrellas(60)}<circle cx="900" cy="250" r="90" fill="#f4e7b5"/><circle cx="940" cy="220" r="90" fill="#141b33"/></svg>`;

$("cNoche").innerHTML=`<svg viewBox="0 0 1080 1920">
 <rect width="1080" height="1320" fill="#2a3355"/><rect y="1320" width="1080" height="600" fill="#3b3550"/><rect y="1310" width="1080" height="16" fill="#1f2640"/>
 <g transform="translate(90 520)"><rect width="340" height="400" rx="14" fill="#1c2340"/><rect x="18" y="18" width="304" height="364" fill="#0f1530"/>${Array.from({length:12},(_,i)=>`<circle cx="${40+(i*71)%280}" cy="${40+(i*53)%330}" r="${2+i%3}" fill="#fff" opacity=".7"/>`).join("")}<circle cx="240" cy="110" r="44" fill="#f4e7b5"/><circle cx="262" cy="96" r="44" fill="#0f1530"/><rect x="164" y="18" width="12" height="364" fill="#1c2340"/></g>
 <g transform="translate(620 560)"><rect width="360" height="160" rx="24" fill="#111"/><text id="nReloj" x="180" y="118" text-anchor="middle" font-family="I" font-weight="900" font-size="104" fill="#ff4d4d">23:47</text></g>
 <ellipse id="nLuz" cx="540" cy="1000" rx="230" ry="200" fill="#9fd0ff" opacity=".18"/>
 <rect x="170" y="1000" width="740" height="330" rx="56" fill="#4d5f86"/>
 <rect x="110" y="1150" width="120" height="330" rx="44" fill="#455579"/><rect x="850" y="1150" width="120" height="330" rx="44" fill="#455579"/>
 <rect x="150" y="1300" width="780" height="120" rx="30" fill="#5b6e98"/><rect x="150" y="1400" width="780" height="80" rx="20" fill="#3f4f70"/>
 <rect x="190" y="1480" width="26" height="40" fill="#2a1f18"/><rect x="864" y="1480" width="26" height="40" fill="#2a1f18"/>
 <g id="nTelSofa" opacity="0" transform="translate(800 1290) rotate(-70)"><rect x="-24" y="-44" width="48" height="84" rx="9" fill="#17162b"/><rect x="-18" y="-37" width="36" height="66" rx="5" fill="#2b2b3d"/></g>
 <g transform="translate(540 830) scale(1.45)"><g id="nCon">${persona("nD",conJ(DANI,{der:"movil",L:.4,D:.6}))}</g><g id="nSin" style="display:none">${persona("nE",conJ(DANI,{L:.4,D:.6}))}</g></g>
 <g id="nUf" opacity="0" transform="translate(760 760)"><rect x="-110" y="-56" width="220" height="100" rx="30" fill="#fff"/><path d="M-40 40 l-30 40 l50 -40z" fill="#fff"/><text x="0" y="18" text-anchor="middle" font-family="I" font-weight="900" font-size="54" fill="#1b2340">Uff…</text></g>
</svg>`;

$("cSplit").innerHTML=`<svg viewBox="0 0 1080 1920">
 <rect width="1080" height="1440" fill="#f1e6d6"/><rect y="1440" width="1080" height="480" fill="#b08a64"/><rect y="1432" width="1080" height="12" fill="#8a6a4c"/>
 ${Array.from({length:9},(_,i)=>`<rect x="${i*120}" y="1444" width="4" height="476" fill="#9c7856"/>`).join("")}
 <g transform="translate(110 640)"><rect width="300" height="380" rx="12" fill="#fff"/><rect x="16" y="16" width="268" height="348" fill="#cfe6ef"/><rect x="142" y="16" width="16" height="348" fill="#fff"/><circle id="spSol" cx="90" cy="110" r="40" fill="#ffd23f"/></g>
 <rect x="640" y="1100" width="360" height="30" rx="8" fill="#8a6a4c"/><rect x="660" y="1130" width="20" height="310" fill="#8a6a4c"/><rect x="960" y="1130" width="20" height="310" fill="#8a6a4c"/>
 <g transform="translate(820 1060)"><rect x="-50" y="-40" width="100" height="40" rx="10" fill="#c0392b"/><path d="M-30 -40 q30 -60 60 0" stroke="#5a6478" stroke-width="8" fill="none"/></g>
 <g transform="translate(400 820) scale(1.35)"><g id="spD">${persona("sD",conJ(DANI,{pie:true,L:.4,D:.5}))}</g></g>
 <g id="spBur" opacity="0" transform="translate(420 590)"><rect x="-250" y="-70" width="500" height="130" rx="60" fill="#fff"/><circle cx="-10" cy="84" r="16" fill="#fff"/><circle cx="-24" cy="112" r="9" fill="#fff"/><text x="0" y="16" text-anchor="middle" font-family="I" font-weight="900" font-size="50" fill="#1b2340">Mañana la llamo 📞</text></g>
 <g id="spMosca" opacity="0"><circle r="12" fill="#222"/><ellipse cx="-10" cy="-12" rx="12" ry="7" fill="#fff" opacity=".8"/><ellipse cx="10" cy="-12" rx="12" ry="7" fill="#fff" opacity=".8"/></g>
</svg>`;

function salon(conDani){
 const suelo=Array.from({length:12},(_,i)=>Array.from({length:7},(_,j)=>(i+j)%2?`<rect x="${i*96}" y="${1440+j*80}" width="96" height="80" fill="#2b2b3d"/>`:"").join("")).join("");
 return `<svg viewBox="0 0 1080 1920"><rect width="1080" height="1440" fill="#f4ece4"/><rect y="1440" width="1080" height="480" fill="#f4f4f4"/>${suelo}<rect y="1432" width="1080" height="12" fill="#c9b8a6"/>
  <text x="540" y="560" text-anchor="middle" font-family="I" font-weight="900" font-size="60" fill="#c0392b" opacity=".85">Peluquería Sonia</text>
  <g transform="translate(220 610)"><rect width="400" height="430" rx="30" fill="#d9c2a5"/><rect x="18" y="18" width="364" height="394" rx="20" fill="#cfe6ef"/>${[0,1,2,3,4].map(i=>`<circle cx="${40+i*80}" cy="8" r="14" fill="#fff6cf" stroke="#d9c2a5" stroke-width="4"/>`).join("")}<path d="M40 60 l90 -60 M60 140 l160 -110" stroke="#fff" stroke-width="16" opacity=".5"/></g>
  <g transform="translate(900 690)"><circle r="78" fill="#fff" stroke="#2b2b3d" stroke-width="10"/><path id="pAguja" d="M0 0 L0 -56" stroke="#2b2b3d" stroke-width="8" stroke-linecap="round"/><path d="M0 0 L34 10" stroke="#2b2b3d" stroke-width="10" stroke-linecap="round"/><circle r="9" fill="#d6283f"/></g>
  <rect x="400" y="1150" width="40" height="230" fill="#b8c0cc"/><rect x="392" y="1300" width="56" height="30" rx="8" fill="#9aa3b5"/><ellipse cx="420" cy="1430" rx="130" ry="22" fill="#8c95a6"/><rect x="380" y="1380" width="80" height="50" rx="10" fill="#9aa3b5"/>
  <path d="M330 1310 h180" stroke="#b8c0cc" stroke-width="16" stroke-linecap="round"/><path d="M420 1150 v160" stroke="#b8c0cc" stroke-width="10"/>
  ${conDani?"":`<rect x="318" y="760" width="204" height="60" rx="26" fill="#3b2a26"/>`}<rect x="306" y="820" width="228" height="280" rx="36" fill="#5b3a32"/>
  <rect x="270" y="1080" width="300" height="80" rx="30" fill="#5b3a32"/><rect x="250" y="1010" width="56" height="26" rx="12" fill="#b8c0cc"/><rect x="534" y="1010" width="56" height="26" rx="12" fill="#b8c0cc"/>
  <rect x="260" y="1030" width="36" height="70" rx="10" fill="#b8c0cc"/><rect x="544" y="1030" width="36" height="70" rx="10" fill="#b8c0cc"/>
  ${conDani?"":`<path d="M330 830 q90 -30 180 0 l30 250 q-120 30 -240 0z" fill="#e9eef5" opacity=".95"/><path d="M360 860 v200 M420 850 v220 M480 860 v200" stroke="#c9d3df" stroke-width="6"/>`}
  ${conDani?`<g transform="translate(420 650) scale(1.2)">${persona("pD",conJ(DANI,{ropa:"#eef2f7",pant:"#2f3e5c",L:0}))}</g><g id="pPelos"></g>`:`<g id="pTelar" opacity=".0"></g>`}
  <g transform="translate(720 828) scale(1.2)"><g id="pSon">${persona(conDani?"pS":"pV",conJ(SONIA,{pie:true,izq:conDani?"tijera":"cadera",der:conDani?"regazo":"cadera"}))}</g></g>
  ${conDani?"":`<g id="pBola"><circle r="92" fill="#e8d3a8" opacity=".35"/><circle r="92" fill="none" stroke="#a87b3c" stroke-width="9"/><circle r="64" fill="none" stroke="#c9a46b" stroke-width="8" stroke-dasharray="26 14"/><path d="M-80 -16 q60 46 140 -30 M-66 46 q50 -66 130 14 M-30 -80 q-10 80 40 160 M40 -84 q-50 70 -20 166" stroke="#a87b3c" stroke-width="7" fill="none"/></g>
   <g id="pSello" opacity="0" transform="translate(400 960)"><rect x="-190" y="-70" width="380" height="132" rx="22" fill="rgba(255,255,255,.85)" stroke="#d6283f" stroke-width="14"/><text x="0" y="30" text-anchor="middle" font-family="I" font-weight="900" font-size="88" fill="#d6283f">NO VAS</text></g>`}
 </svg>`;}
const SALON_VACIO=salon(false), SALON_DANI=salon(true);
$("cPelu").innerHTML=SALON_VACIO;

// ---------- planos ----------
const fr=i=>F[i][0]-.02;
const tUy=TW("uy",F[2][0]), tMejor=TW("mejor",F[2][0]), tHecho=TW("hecho"), tC=TW("si",F[11][0])-.05;
const TAP=[TW("corte"),TW("martes"),TW("seis"),tHecho];
//         0 baño · 1 baño+bocadillo · 2 WhatsApp · 3 sofá · 4 «¡Se me olvidó!» · 5 «la semana que viene» · 6 +2 semanas · 7 silla vacía · 8 web · 9 ¡cita! · 10 corte
const CORTES=[0,fr(1),fr(2),fr(3),fr(4),fr(5),fr(6),fr(7),fr(8),tHecho+.05,fr(10)];
const PUNCH=[TW("pelo"),tUy,TW("llamo"),TW("olvidó"),TW("semana",F[5][0]),TW("semanas",F[6][0]),TW("dani"),TW("online"),tHecho,TW("facilísimo"),TW("mándaselo"),TW("cita",F[11][0])];
const planoDe=t=>{let i=0;while(i<CORTES.length-1&&t>=CORTES[i+1])i++;return i};
let salonCon=null;
// boca que habla: abre y cierra mientras dice su frase
const habla=(t,quien)=>F.some(f=>f[4]===quien&&t>=f[0]&&t<=f[1]-.05);
function boca(id,t,quien,reposo){at(id+"boca","d",habla(t,quien)?(Math.sin(t*23)>-.1?BOCA_O:BOCA_NORMAL):reposo)}
function pon(id,show){$(id).style.display=show?"block":"none"}
function dedoEn(id,q,pulsa){const r=$(id).getBoundingClientRect(),d=$("dedo");d.style.opacity=1;d.style.left=(r.left+r.width/2-50)+"px";d.style.top=(r.top+r.height/2-50+(1-q)*160)+"px";d.style.transform=pulsa?"scale(.8)":"scale(1)"}
window.render=function(t){
 const S=planoDe(t),t0=CORTES[S],t1=CORTES[S+1]||t0+4,u=cl((t-t0)/(t1-t0)),a=t-t0;const F11=fr(11);
 caption(t);if(S===0||t>F11-.03)$("cap").innerHTML="";$("cap").style.top=S===0?"370px":"256px";
 const quiere=S===10;if(salonCon!==quiere&&(S===7||S===10)){$("cPelu").innerHTML=quiere?SALON_DANI:SALON_VACIO;salonCon=quiere}
 const capa={0:"cBano",1:"cBano",2:"cFondo",3:"cNoche",4:"cSplit",5:"cSplit",6:"cSplit",7:"cPelu",8:"cFondo",9:"cFondo",10:"cPelu"}[S];
 ["cBano","cNoche","cSplit","cPelu","cFondo"].forEach(id=>pon(id,id===capa));
 pon("agenda",false);pon("ig",false);pon("wa",S===2);pon("web",S===8||S===9);pon("cal",S>=4&&S<=6);
 let pz=1;PUNCH.forEach(p=>{if(p&&t>p-.05&&t<p+.6)pz+=.12*Math.exp(-(t-p)*5)*cl((t-p+.05)/.05)});
 const zoomBase={1:1.12}[S]||1;
 $(capa).style.transform=`scale(${pz*(zoomBase+.05*u)})`;
 ["agenda","wa","ig","web"].forEach(id=>$(id).style.transform=`scale(${pz})`);$("dedo").style.opacity=0;
 let fl=0;CORTES.slice(1).forEach(c=>{if(t>=c&&t<c+.14)fl=.35*(1-(t-c)/.14)});$("flash").style.opacity=fl;
 $("gancho").style.opacity=S===0?1:0;$("gancho").style.transform=`scale(${1+.08*(1-ease(t/.35))})`;

 // ===== S0/S1: el espejo =====
 if(S<=1){
  const ras=Math.sin(t*16);at("bDbdma","transform",`translate(${ras*10} ${Math.abs(ras)*-6})`);
  setPelo("bD",.4,1,t);setPelo("re",.4,1,t);
  at("bDcab","transform",`translate(0 ${Math.sin(t*2.4)*3}) rotate(${Math.sin(t*1.7)*3} 0 60)`);
  boca("bD",t,"dani",S===0?BOCA_O:BOCA_MAL);at("bDceja","d",S===0?CEJA_NORMAL:CEJA_MAL);
  at("reboca","d",BOCA_O);
  const b=S===1?sal(a/.35):0;at("bBur","opacity",cl(b*2));at("bBur","transform",`translate(330 560) scale(${Math.max(0,b)})`);
  const ab=S===1?Math.abs(Math.sin(a*10))*26:0;at("bH1","d",`M-50 0 L60 ${-ab}`);at("bH2","d",`M-50 0 L60 ${ab}`);
 }
 // ===== S2: abre el chat de la pelu, empieza a escribir… ve la hora y lo borra =====
 if(S===2){
  ["m1","m2","m3","okCita","escr"].forEach(id=>$(id).style.display="none");
  $("wa").style.transform=`scale(${pz}) translateY(${(1-ease(a/.25))*300}px)`;
  const txt="Hola, ¿tenéis hueco p";const tBorra=Math.max(.9,tMejor-t0);
  const n=a<tBorra?Math.min(txt.length,Math.floor(Math.max(0,a-.2)/.04)):Math.max(0,txt.length-Math.floor((a-tBorra-.25)/.025));
  $("waInT").textContent=txt.slice(0,Math.min(txt.length,n));$("waCur").style.opacity=Math.floor(t*3)%2;
  const tR=tUy-t0-.05;const r=a>tR?sal((a-tR)/.3):0;$("reloj").style.opacity=cl(r*2);$("reloj").style.transform=`scale(${Math.max(0,r)*(1+.06*Math.sin(t*12))}) rotate(${Math.sin(t*30)*2*(a<tR+.4)}deg)`;
 }
 if(S!==2)$("reloj").style.opacity=0;
 if(S!==2){$("waInT").textContent="";}
 // ===== S3: 23:47 en el sofá =====
 if(S===3){
  const suelta=a>.25;setPelo("nD",.4,.6,t);setPelo("nE",.4,.6,t);
  $("nCon").style.display=suelta?"none":"block";$("nSin").style.display=suelta?"block":"none";
  at("nTelSofa","opacity",suelta?1:0);at("nLuz","opacity",suelta?0:.22+.05*Math.sin(t*8));
  at("nReloj","opacity",.75+.25*(Math.floor(t*2)%2));
  at("nDboca","d",BOCA_NORMAL);at("nDceja","d",CEJA_MAL);at("nDcab","transform",`rotate(${-6+Math.sin(t*2)*2} 0 60)`);
  boca("nE",t,"dani",BOCA_MAL);at("nEcab","transform",`translate(0 ${Math.sin(t*2.4)*3}) rotate(8 0 60)`);
  const uf=0;at("nUf","opacity",cl(uf*2));at("nUf","transform",`translate(800 840) scale(${Math.max(0,uf)})`);
 }
 // ===== S4-S7: en casa, el calendario con contexto; el pelo crece y se despeina =====
 if(S>=4&&S<=6){const k=S-2;
  const L=.4+.2*(k-1)+.2*ease(a/.35), D=.45+.18*k;setPelo("sD",Math.min(1.05,L),Math.min(1,D),t);
  boca("sD",t,"dani",BOCA_MAL);at("sDceja","d",k===1?CEJA_NORMAL:CEJA_MAL);at("sDcab","transform",`translate(0 ${Math.sin(t*2.4)*3}) rotate(${k===4?Math.sin(t*3)*4:0} 0 60)`);
  at("sDbi","transform",k===4?`rotate(${Math.sin(t*9)*10} -78 186)`:"");
  const bu=k===1?sal((a-.15)/.35):0;at("spBur","opacity",cl(bu*2));at("spBur","transform",`translate(420 590) scale(${Math.max(0,bu)})`);
  at("spMosca","opacity",k===4?1:0);at("spMosca","transform",`translate(${560+Math.sin(t*5)*70} ${640+Math.cos(t*7)*40})`);
  $("calD").textContent=["","Hoy · 23:48","Mañana","Lunes","+2 semanas"][k];$("calT").textContent=["","Mañana la llamo 📞","¡Se me olvidó! 🤦","Otra vez no 🙈","Sin cita 😩"][k];
  const p=ease(a/.3);$("cal").style.transform=`rotate(${(1-p)*-80+3*Math.sin(t*2)}deg) scale(${pz})`;$("cal").style.transformOrigin="50% 0";
 }
 // ===== S7: la silla vacía (Sonia: «¿Y Dani?») =====
 if(S===7&&!salonCon){const tVas=F[7][1]-.2;
  at("pAguja","transform",`rotate(${t*200} 0 0)`);
  boca("pV",t,"sonia",BOCA_MAL);at("pVcab","transform",`rotate(${-8+Math.sin(t*3)*4} 0 60)`);at("pVojos","transform","translate(8 -6)");
  const bx=-140+1360*cl(a/1.9);at("pBola","transform",`translate(${bx} ${1560-Math.abs(Math.sin(a*6))*50}) rotate(${bx*.6})`);
  const s=sal((t-tVas+.05)/.3);at("pSello","opacity",t>tVas-.05?1:0);at("pSello","transform",`translate(400 960) scale(${t>tVas-.05?2-1*Math.max(0,s):0}) rotate(-10)`);
 }
 // ===== S9/S10: la web de la pelu: «Pide tu cita» → Corte → Mar 22 → 18:00 → Reservar → ¡Cita confirmada! (y Sonia durmiendo) =====
 if(S===8||S===9){
  const b=S===8?a:99;const T=TAP.map(x=>x-t0-.05);
  if(S===8)$("web").style.transform=`scale(${pz}) translateY(${(1-ease(a/.25))*300}px)`;
  [["w_corte",T[0]],["w_mar",T[1]],["w_18",T[2]]].forEach(([id,tt])=>$(id).classList.toggle("on",b>=tt+.08));
  $("w_res").style.opacity=b>=T[2]+.08?1:.45;$("w_res").style.transform=`scale(${b>=T[3]&&b<T[3]+.15?.94:1})`;
  let k=T.findIndex(x=>b<x+.15);if(S===8&&k>=0){const ids=["w_corte","w_mar","w_18","w_res"],prev=k?T[k-1]+.15:.1;dedoEn(ids[k],ease((b-prev)/(T[k]-prev)),b>T[k]-.02&&b<T[k]+.12)}
  const ok=S===9?sal(a/.35):0;$("w_ok").style.opacity=cl(ok*2);$("w_chk").style.transform=`scale(${Math.max(0,ok)})`;
 }
 const dz=S===9?sal((a-.45)/.35):0;$("dormida").style.opacity=cl(dz*2);$("dormida").style.transform=`translateY(${(1-Math.max(0,Math.min(1,dz)))*60}px)`;
 // ===== S11: corte de pelo + «Mándaselo a tu peluquero» =====
 if(S===10&&salonCon){setPelo("pD",0,0,t);
  at("pDboca","d",BOCA_FELIZ);at("pDcab","transform",`translate(0 ${Math.sin(t*2.4)*3})`);boca("pS",t,"sonia",BOCA_FELIZ);
  const ab=Math.abs(Math.sin(a*14))*14;at("pSbih1","d",`M0 0 L-54 ${-ab}`);at("pSbih2","d",`M0 0 L-54 ${ab}`);
  at("pSbi","transform",`translate(${Math.sin(a*3)*10} ${Math.cos(a*3)*8})`);
  let h="";for(let i=0;i<10;i++){const d=(a*1.3+i*.17)%1.4;h+=`<path d="M${470+(i*23)%60-20} ${720+d*420} q8 ${6} 16 0" stroke="#5a3a22" stroke-width="5" fill="none" opacity="${1-d/1.4}"/>`}
  $("pPelos").innerHTML=h;
  at("pAguja","transform",`rotate(${t*200} 0 0)`);
 }
 const a2=t-F11,enT=S===10&&a2>=0;const tj=enT?sal(a2/.4):0;$("tarjeta").style.opacity=cl(tj*2);$("tarjeta").style.transform=`translateY(${(1-ease(a2/.4))*-120*enT}px) scale(${enT?Math.max(.01,tj):0})`;
 // avión de papel: de la tarjeta a «Mi peluquera»
 if(enT){const a=a2;const P0=[540,500],P1=[540,370],P2=[540,370];const v1=cl((a-.6)/.45),v2=cl((a-1.25)/.45);
  let x,y,o=0;if(a>.6&&a<1.05){x=P0[0]+(P1[0]-P0[0])*ease(v1);y=P0[1]+(P1[1]-P0[1])*ease(v1)-Math.sin(v1*Math.PI)*120;o=1}
  else if(false){x=P0[0]+(P2[0]-P0[0])*ease(v2);y=P0[1]+(P2[1]-P0[1])*ease(v2)-Math.sin(v2*Math.PI)*120;o=1}
  $("avion").style.opacity=o;if(o){$("avion").style.left=(x-55)+"px";$("avion").style.top=(y-55)+"px"}
  const k1=a>1.05?sal((a-1.05)/.3):0;$("ok1").style.opacity=cl(k1*2);$("ok1").style.transform=`scale(${Math.max(0,k1)})`;
 } else $("avion").style.opacity=0;
 // CTA (CITA solo aquí)
 const fo=t>tC?ease((t-tC)/.4):0;$("cta").style.opacity=fo;$("cta").style.transform=`translateY(${(1-fo)*200}px)`;
 $("yoT").style.transform=`scale(${1+.05*Math.sin(t*6)})`;
 const c=Math.floor(Math.max(0,(t-tC-.5)/.12));$("teclea").textContent="CITA".slice(0,Math.min(4,c))+(Math.floor(t*2)%2?"|":" ");
};
