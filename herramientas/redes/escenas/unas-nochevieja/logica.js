// Uñas · NOCHEVIEJA (17-12-2026). A CORTES: un plano nuevo cada ~2-3 s y en cada uno pasa algo.
//  S0 Nuria pinta las uñas a Lucía y el móvil de la mesa no para (gancho «Dueña de un centro de uñas:»)
//  S1 el móvil en grande: mensajes que llueven + «31 DIC» en «Nochevieja»
//  S2/S3 pantalla partida: sin reservas (Lucía sin respuesta se va a otro centro) / con reservas (la agenda se llena sola)
//  S4 «Uno: reservar desde Instagram» (perfil → Reservar → día 31) · S5 «Dos: recordatorio» (Lucía en el sofá)
//  S6 «Tres: huecos libres a la vista» (rejilla del 31, toca uno) · S7 brindis + confeti + CTA (CITA solo aquí)
const $=id=>document.getElementById(id);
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
 $("cap").innerHTML=`<div style="display:inline-block;background:rgba(30,12,20,.62);border-radius:30px;padding:14px 16px">`+tr.filter(w=>t>=w[0]).map(w=>{
  const isk=key&&norm(w[1])===norm(key);const a=Math.min(1,(t-w[0])/.12);
  return `<span class="${isk?"k":""}" style="opacity:${a};transform:translateY(${(1-a)*10}px) scale(${isk?1+.12*Math.max(0,1-(t-w[0])*3):1})">${w[1]}</span>`}).join("")+'</div>';}

// ---------- personas (cabeza en 0,60; sentadas: zapatos hasta y≈560; de pie: hasta y≈510) ----------
function brazo(s,tipo,ropa,piel,id){
 const X=v=>v*s;
 if(tipo==="mesa")return `<g id="${id||""}"><path d="M${X(78)} 186 q${X(60)} 50 ${X(84)} 124" stroke="${ropa}" stroke-width="34" fill="none" stroke-linecap="round"/><circle cx="${X(162)}" cy="312" r="19" fill="${piel}"/>${s>0?`<g fill="#d6283f"><circle cx="${X(176)}" cy="300" r="5"/><circle cx="${X(181)}" cy="311" r="5"/><circle cx="${X(178)}" cy="322" r="5"/></g>`:""}</g>`;
 if(tipo==="pincel")return `<g id="${id||""}"><path d="M${X(78)} 186 q${X(60)} 44 ${X(80)} 110" stroke="${ropa}" stroke-width="34" fill="none" stroke-linecap="round"/><path d="M${X(156)} 300 l${X(26)} -8" stroke="#2b1622" stroke-width="8" stroke-linecap="round"/><path d="M${X(182)} 292 l${X(9)} -3" stroke="#d6283f" stroke-width="10" stroke-linecap="round"/><circle cx="${X(156)}" cy="300" r="19" fill="${piel}"/></g>`;
 if(tipo==="brindis")return `<g id="${id||""}"><path d="M${X(78)} 186 q${X(70)} -6 ${X(76)} -96" stroke="${ropa}" stroke-width="34" fill="none" stroke-linecap="round"/><g transform="translate(${X(154)} 20)"><path d="M-16 -70 h32 l-6 56 h-20z" fill="#fff6cf" stroke="#d9ad5f" stroke-width="4"/><rect x="-3" y="-14" width="6" height="62" fill="#d9ad5f"/></g><circle cx="${X(154)}" cy="84" r="20" fill="${piel}"/></g>`;
 if(tipo==="movil")return `<g id="${id||""}"><path d="M${X(78)} 186 q${X(34)} 70 ${X(-16)} 132" stroke="${ropa}" stroke-width="34" fill="none" stroke-linecap="round"/><circle cx="${X(58)}" cy="318" r="19" fill="${piel}"/>
   <g id="${id}tel" transform="translate(${X(40)} 262)"><rect x="-24" y="-44" width="48" height="84" rx="9" fill="#17162b"/><rect id="${id}pan" x="-18" y="-37" width="36" height="66" rx="5" fill="#9fb9e0"/></g></g>`;
 if(tipo==="pulgar")return `<g id="${id||""}"><path d="M${X(78)} 186 q${X(70)} -6 ${X(76)} -96" stroke="${ropa}" stroke-width="34" fill="none" stroke-linecap="round"/><circle cx="${X(154)}" cy="84" r="22" fill="${piel}"/><rect x="${X(154)-8}" y="38" width="16" height="36" rx="8" fill="${piel}"/></g>`;
 if(tipo==="colgado")return `<g id="${id||""}"><path d="M${X(78)} 186 q${X(36)} 70 ${X(16)} 160" stroke="${ropa}" stroke-width="34" fill="none" stroke-linecap="round"/><circle cx="${X(94)}" cy="348" r="19" fill="${piel}"/></g>`;
 return `<g id="${id||""}"><path d="M${X(78)} 186 q${X(36)} 80 0 170" stroke="${ropa}" stroke-width="34" fill="none" stroke-linecap="round"/><circle cx="${X(72)}" cy="356" r="19" fill="${piel}"/></g>`;}
function persona(id,o){
 const ropa=o.ropa,pant=o.pant,zap=o.zap,piel=o.piel||"#e2ad86",pelo=o.pelo||"#3a2418";
 const piernas=o.pie
  ?`<g id="${id}pier"><rect x="-50" y="380" width="40" height="110" rx="10" fill="${pant}"/><rect x="10" y="380" width="40" height="110" rx="10" fill="${pant}"/>
    <path d="M-58 470 h50 v30 q0 10 -10 10 h-52 q-4 -26 12 -40z" fill="${zap}"/><path d="M8 470 h50 q16 14 12 40 h-52 q-10 0 -10 -10z" fill="${zap}"/></g>
    <path d="M-82 150 q82 -24 164 0 l12 250 h-188z" fill="${ropa}"/>`
  :`<rect x="-70" y="380" width="44" height="150" rx="14" fill="${pant}"/><rect x="26" y="380" width="44" height="150" rx="14" fill="${pant}"/>
    <ellipse cx="-50" cy="540" rx="40" ry="18" fill="${zap}"/><ellipse cx="50" cy="540" rx="40" ry="18" fill="${zap}"/>
    <rect x="-92" y="326" width="184" height="72" rx="28" fill="${pant}"/><path d="M-82 150 q82 -24 164 0 l12 196 h-188z" fill="${ropa}"/>`;
 const atras=o.mono?`<circle cx="0" cy="-36" r="40" fill="${pelo}"/>`:`<path d="M-78 56 q-6 -100 78 -102 q84 2 78 102 l8 110 q-28 12 -48 0 l-8 -80 h-60 l-8 80 q-22 12 -48 0z" fill="${pelo}"/>`;
 const delante=o.mono?`<path d="M-68 52 q0 -80 68 -82 q68 2 68 82 q-24 -44 -68 -46 q-44 2 -68 46z" fill="${pelo}"/>`:`<path d="M-68 48 q2 -78 68 -80 q66 2 70 78 q-30 -36 -70 -38 q-40 6 -68 40z" fill="${pelo}"/>`;
 return `<g id="${id}">${piernas}${o.extra||""}
  ${brazo(-1,o.izq||"regazo",ropa,piel,id+"bi")}
  <g id="${id}cab">${atras}<circle cx="0" cy="60" r="68" fill="${piel}"/>${delante}
   <g id="${id}ojos"><circle cx="-22" cy="58" r="8" fill="#17162b"/><circle cx="24" cy="58" r="8" fill="#17162b"/></g>
   <path id="${id}ceja" d="M-36 38 l20 -2 M12 36 l20 2" stroke="${pelo}" stroke-width="6" stroke-linecap="round"/>
   <path id="${id}boca" d="M-14 100 q14 8 28 0" stroke="#a3334d" stroke-width="6" fill="none" stroke-linecap="round"/>${o.pendiente?`<circle cx="-66" cy="84" r="7" fill="#d9ad5f"/>`:""}</g>
  ${brazo(1,o.der||"regazo",ropa,piel,id+"bd")}</g>`;}
const NURIA={ropa:"#b02e5c",pant:"#2b1622",zap:"#f4f4f4",pelo:"#1f1414",mono:true,piel:"#d9a07a",pendiente:true};
const LUCIA={ropa:"#e0a84f",pant:"#3f5d8a",zap:"#f08aa6"};
const conJ=(o,x)=>Object.assign({},o,x);
const BOCA_FELIZ="M-16 96 q16 14 32 0", BOCA_NORMAL="M-14 100 q14 8 28 0", BOCA_AGOB="M-14 106 q14 -10 28 0";

// ---------- escenarios ----------
const pared=(y0,y1,suelo)=>`<rect y="${y0}" width="1080" height="${y1-y0}" fill="#f6e3e8"/><rect y="${y1}" width="1080" height="${suelo}" fill="#d9b8a8"/><rect y="${y1-8}" width="1080" height="12" fill="#b02e5c"/>`;
function mesa(cx,top){ // mesa de manicura con lámpara y esmaltes
 return `<rect x="${cx-170}" y="${top}" width="340" height="26" rx="10" fill="#fff"/><rect x="${cx-150}" y="${top+26}" width="10" height="${1590-top-26}" fill="#c9c9c9"/><rect x="${cx+140}" y="${top+26}" width="10" height="${1590-top-26}" fill="#c9c9c9"/>
  <rect x="${cx-90}" y="${top-12}" width="180" height="14" rx="7" fill="#f3c6d4"/>
  <g transform="translate(${cx+110} ${top})"><rect x="-4" y="-150" width="8" height="150" fill="#9a9a9a"/><path d="M-4 -150 l-60 -10" stroke="#9a9a9a" stroke-width="8"/><path d="M-100 -175 h70 l12 34 h-94z" fill="#fff" stroke="#ddd" stroke-width="3"/><ellipse cx="-58" cy="-138" rx="40" ry="8" fill="#fff6cf" opacity=".9"/></g>
  <g transform="translate(${cx-140} ${top})">${["#d6283f","#b02e5c","#e8799f","#2b1622"].map((c,i)=>`<rect x="${i*26}" y="-40" width="20" height="40" rx="5" fill="${c}"/><rect x="${i*26+6}" y="-54" width="8" height="16" fill="#1f1f1f"/>`).join("")}</g>`;}
function escenaMesa(brindis){
 return `<svg viewBox="0 0 1080 1920">${pared(0,1320,600)}
  <g transform="translate(110 420)"><rect width="300" height="380" rx="150" fill="#b02e5c"/><rect x="16" y="16" width="268" height="348" rx="134" fill="#dbe9ee"/></g>
  <text x="760" y="560" text-anchor="middle" font-family="I" font-weight="800" font-size="58" fill="#b02e5c" opacity=".9">Tu estudio</text><text x="760" y="610" text-anchor="middle" font-family="I" font-weight="600" font-size="26" letter-spacing="6" fill="#b02e5c" opacity=".7">UÑAS Y ESTÉTICA</text>
  <path d="M560 680 q100 50 200 0 q100 50 200 0" stroke="#d9ad5f" stroke-width="6" fill="none"/>${[600,700,800,900].map((x,i)=>`<circle cx="${x}" cy="${i%2?705:712}" r="12" fill="${["#ffd23f","#b02e5c","#fff","#ffd23f"][i]}"/>`).join("")}
  <rect x="215" y="1290" width="170" height="40" rx="14" fill="#7d5f57"/><rect x="292" y="1330" width="16" height="250" fill="#7d5f57"/><ellipse cx="300" cy="1590" rx="80" ry="12" fill="#5b3a4a"/>
  <rect x="695" y="1290" width="170" height="40" rx="14" fill="#7d5f57"/><rect x="772" y="1330" width="16" height="250" fill="#7d5f57"/><ellipse cx="780" cy="1590" rx="80" ry="12" fill="#5b3a4a"/>
  ${mesa(540,1210)}
  <g transform="translate(300 790) scale(1.2)">${persona("mL",conJ(LUCIA,{der:brindis?"brindis":"mesa"}))}</g>
  <g transform="translate(780 790) scale(1.2)">${persona("mN",conJ(NURIA,{izq:brindis?"brindis":"pincel"}))}</g>
  ${brindis?"":`<g id="mTel" transform="translate(470 1188)"><rect x="-44" y="-12" width="88" height="22" rx="6" fill="#17162b"/><rect id="mTelP" x="-38" y="-9" width="76" height="14" rx="4" fill="#9ff0c2"/></g>
  <g id="mOndas" stroke="#17162b" stroke-width="6" fill="none" stroke-linecap="round" opacity="0"><path d="M410 1160 q-12 18 0 36 M396 1150 q-22 28 0 56"/><path d="M530 1160 q12 18 0 36 M544 1150 q22 28 0 56"/></g>
  <g id="mBur"></g>`}
 </svg>`;}
$("cMesa").innerHTML=escenaMesa(false);
const MESA_NORMAL=$("cMesa").innerHTML, MESA_BRINDIS=escenaMesa(true);

$("cSplit").innerHTML=`<svg viewBox="0 0 1080 1920">
 ${pared(0,1100,70)}
 <g transform="translate(760 560)"><rect width="280" height="540" fill="#fff3c9" stroke="#2f5d7a" stroke-width="12"/><rect x="200" y="260" width="20" height="60" rx="8" fill="#2f5d7a"/>
  <rect x="-20" y="-110" width="320" height="90" rx="12" fill="#2f5d7a"/><text x="140" y="-52" text-anchor="middle" font-family="I" font-weight="800" font-size="40" fill="#fff">OTRO CENTRO</text>
  <rect x="40" y="40" width="200" height="60" rx="14" fill="#1f8a4c"/><text x="140" y="83" text-anchor="middle" font-family="I" font-weight="800" font-size="36" fill="#fff">ABIERTO</text></g>
 <g id="spL" transform="translate(300 590)"><g transform="scale(.95)">${persona("sl",conJ(LUCIA,{pie:true,der:"movil",zap:"#c76b8a"}))}</g></g>
 <g id="spBur" opacity="0" transform="translate(300 470)"><rect x="-210" y="-60" width="420" height="104" rx="30" fill="#fff"/><path d="M-20 44 l20 34 l22 -34z" fill="#fff"/>
  <text x="0" y="6" text-anchor="middle" font-family="I" font-weight="800" font-size="40" fill="#17162b">¿Hueco el 31?</text></g>
 <g id="spSin" opacity="0" transform="translate(300 400)"><rect x="-170" y="-34" width="340" height="62" rx="20" fill="#d6283f"/><text x="0" y="10" text-anchor="middle" font-family="I" font-weight="800" font-size="34" fill="#fff">Sin respuesta</text></g>
 <g id="spMenos" opacity="0" transform="translate(560 760)"><rect x="-150" y="-58" width="300" height="104" rx="30" fill="#d6283f"/><text id="spMenosT" x="0" y="18" text-anchor="middle" font-family="I" font-weight="900" font-size="58" fill="#fff">−1 clienta</text></g>
 <rect id="dimA" y="0" width="1080" height="1170" fill="#1d0f16" opacity="0"/>
 <rect y="1166" width="1080" height="12" fill="#fff"/>
 <g transform="translate(0 0)">${pared(1178,1850,70)}</g>
 <g transform="translate(0 1250) scale(.62) translate(140 -790)">
  <rect x="215" y="1290" width="170" height="40" rx="14" fill="#7d5f57"/><rect x="292" y="1330" width="16" height="250" fill="#7d5f57"/>
  <rect x="695" y="1290" width="170" height="40" rx="14" fill="#7d5f57"/><rect x="772" y="1330" width="16" height="250" fill="#7d5f57"/>
  ${mesa(540,1210)}
  <g transform="translate(300 790) scale(1.2)">${persona("bL",conJ(LUCIA,{der:"mesa"}))}</g>
  <g transform="translate(780 790) scale(1.2)">${persona("bN",conJ(NURIA,{izq:"pincel"}))}</g></g>
 <g transform="translate(760 1250)"><rect x="0" y="0" width="280" height="560" rx="30" fill="#fff" stroke="#efd9d6" stroke-width="6"/>
  <text x="140" y="60" text-anchor="middle" font-family="I" font-weight="800" font-size="36" fill="#2b1622">Miércoles 31</text>
  ${[0,1,2].map(i=>`<g id="ag${i}"><rect x="20" y="${96+i*150}" width="240" height="132" rx="22" fill="#f3f3f6"/><text x="140" y="${152+i*150}" text-anchor="middle" font-family="I" font-weight="900" font-size="46" fill="#999">${["10:00","12:00","17:00"][i]}</text><text class="ok" x="140" y="${204+i*150}" text-anchor="middle" font-family="I" font-weight="800" font-size="34" fill="#fff" opacity="0">✓ Reserva</text></g>`).join("")}</g>
 <rect id="dimB" y="1178" width="1080" height="742" fill="#1d0f16" opacity="0"/>
</svg>`;

$("cRosa").innerHTML=`<svg viewBox="0 0 1080 1920"><defs><radialGradient id="rg" cx=".5" cy=".45" r=".7"><stop offset="0" stop-color="#fffaf3"/><stop offset="1" stop-color="#f1cdd8"/></radialGradient></defs>
 <rect width="1080" height="1920" fill="url(#rg)"/>${Array.from({length:26},(_,i)=>`<circle cx="${(i*197)%1080}" cy="${(i*331)%1920}" r="${6+(i%4)*4}" fill="#b02e5c" opacity=".08"/>`).join("")}</svg>`;

$("cSofa").innerHTML=`<svg viewBox="0 0 1080 1920">
 <rect width="1080" height="1320" fill="#efe3cf"/><rect y="1320" width="1080" height="600" fill="#c49a6c"/><rect y="1310" width="1080" height="16" fill="#9c7650"/>
 <g transform="translate(90 330)"><rect width="340" height="420" rx="14" fill="#fff"/><rect x="18" y="18" width="304" height="384" fill="#bfe3f5"/><rect x="164" y="18" width="12" height="384" fill="#fff"/></g>
 <g transform="translate(990 760)"><rect x="-6" y="120" width="12" height="560" fill="#3d3d3d"/><path d="M-70 120 h140 l-30 -120 h-80z" fill="#f4d58d"/><ellipse cx="0" cy="680" rx="60" ry="14" fill="#3d3d3d"/></g>
 <rect x="170" y="1000" width="740" height="330" rx="56" fill="#5f7fa3"/>
 <rect x="110" y="1150" width="120" height="330" rx="44" fill="#56769a"/><rect x="850" y="1150" width="120" height="330" rx="44" fill="#56769a"/>
 <rect x="150" y="1300" width="780" height="120" rx="30" fill="#6d8fb5"/><rect x="150" y="1400" width="780" height="80" rx="20" fill="#4f6b8c"/>
 <rect x="190" y="1480" width="26" height="40" fill="#3d2b20"/><rect x="864" y="1480" width="26" height="40" fill="#3d2b20"/>
 <g transform="translate(540 830) scale(1.45)">${persona("ls",conJ(LUCIA,{der:"movil"}))}<g id="lsPul" style="display:none">${brazo(1,"pulgar",LUCIA.ropa,"#e2ad86","lspu")}</g></g>
 <g id="ondas" opacity="0" stroke="#17162b" stroke-width="7" fill="none" stroke-linecap="round"><path d="M640 1150 q24 30 0 60 M664 1136 q36 44 0 88"/><path d="M546 1150 q-24 30 0 60 M522 1136 q-36 44 0 88"/></g>
 <g id="sNoti" opacity="0" transform="translate(540 630)"><rect x="-430" y="-80" width="860" height="160" rx="34" fill="#fff" stroke="#b02e5c" stroke-width="8"/>
  <text x="0" y="-12" text-anchor="middle" font-family="I" font-weight="800" font-size="46" fill="#b02e5c">⏰ Recordatorio · Tu estudio</text>
  <text x="0" y="44" text-anchor="middle" font-family="I" font-size="38" fill="#222">Mañana 16:45 · Semipermanente</text></g>
 <g id="sCheck" opacity="0" transform="translate(880 560)"><circle r="62" fill="#1f8a4c"/><path d="M-28 2 l20 22 l38 -44" stroke="#fff" stroke-width="16" fill="none" stroke-linecap="round" stroke-linejoin="round"/></g>
</svg>`;


// ---------- 1. primer plano: la mano, el pincel y el móvil que no para ----------
const DEDOS=[[1062,812],[1128,842],[1194,826],[1258,772]]; // [y, punta x]
$("cPrimer").innerHTML=`<svg viewBox="0 0 1080 1920"><defs>${DEDOS.map((d,i)=>`<clipPath id="cu${i}"><rect id="cur${i}" x="${d[1]-92}" y="${d[0]-30}" width="0" height="60"/></clipPath>`).join("")}</defs>
 <rect width="1080" height="760" fill="#f3d3dc"/><circle cx="880" cy="300" r="190" fill="#fff" opacity=".35"/><circle cx="200" cy="520" r="120" fill="#fff" opacity=".25"/>
 <rect y="740" width="1080" height="1180" fill="#fffaf3"/><rect y="740" width="1080" height="14" fill="#efd9d6"/>
 <g transform="translate(540 1130) scale(1.6) translate(-560 -1160)"><rect x="120" y="930" width="820" height="470" rx="40" fill="#f3c6d4"/>
 <g transform="translate(150 640)"><rect x="-40" y="40" width="80" height="120" rx="18" fill="#d6283f"/><rect x="-24" y="-30" width="48" height="74" rx="8" fill="#1f1f1f"/><rect x="-28" y="70" width="14" height="70" rx="7" fill="#fff" opacity=".35"/></g>
 <g transform="translate(290 690)"><rect x="-34" y="50" width="68" height="100" rx="16" fill="#e8799f"/><rect x="-20" y="-8" width="40" height="62" rx="8" fill="#1f1f1f"/></g>
 <path d="M-60 1150 h330" stroke="${LUCIA.ropa}" stroke-width="190" stroke-linecap="round"/>
 <g fill="#e2ad86">
  <rect x="230" y="1030" width="300" height="270" rx="90"/>
  ${DEDOS.map(d=>`<rect x="470" y="${d[0]-28}" width="${d[1]-470}" height="56" rx="28"/>`).join("")}
  <path d="M300 1280 q60 90 190 110" stroke="#e2ad86" stroke-width="62" stroke-linecap="round" fill="none"/></g>
 <g stroke="#c98d6b" stroke-width="4" fill="none" opacity=".6">${DEDOS.map(d=>`<path d="M${d[1]-150} ${d[0]-20} v40"/>`).join("")}</g>
 ${DEDOS.map((d,i)=>`<rect x="${d[1]-92}" y="${d[0]-22}" width="80" height="44" rx="20" fill="#f6dcd2"/>
  <g clip-path="url(#cu${i})"><rect x="${d[1]-92}" y="${d[0]-22}" width="80" height="44" rx="20" fill="#d6283f"/><rect x="${d[1]-80}" y="${d[0]-14}" width="34" height="9" rx="4" fill="#fff" opacity=".6"/></g>`).join("")}
 <rect x="474" y="1372" width="56" height="40" rx="18" fill="#f6dcd2"/>
 <g id="brillo" opacity="0"><path d="M0 -40 l10 30 l30 10 l-30 10 l-10 30 l-10 -30 l-30 -10 l30 -10z" fill="#fff"/><path d="M0 -40 l10 30 l30 10 l-30 10 l-10 30 l-10 -30 l-30 -10 l30 -10z" fill="none" stroke="#ffd23f" stroke-width="4"/></g>
 <g id="pinc"><path d="M1140 560 Q1000 700 930 860" stroke="#b02e5c" stroke-width="150" stroke-linecap="round" fill="none"/>
  <circle cx="900" cy="900" r="62" fill="#d9a07a"/><rect x="852" y="880" width="96" height="40" rx="20" fill="#d9a07a"/>
  <path id="pal" d="M890 900 L800 1040" stroke="#1f1f1f" stroke-width="20" stroke-linecap="round"/><path id="pun" d="M800 1040 L785 1062" stroke="#d6283f" stroke-width="24" stroke-linecap="round"/></g>
 </g>
 <g id="pTel" transform="translate(800 1700) rotate(-12)"><rect x="-130" y="-70" width="260" height="140" rx="26" fill="#17162b"/><rect id="pTelP" x="-116" y="-56" width="232" height="112" rx="16" fill="#9ff0c2"/>
  <text x="0" y="12" text-anchor="middle" font-family="I" font-weight="900" font-size="46" fill="#0d3b2e" id="pTelN">12</text></g>
 <g id="pOndas" stroke="#17162b" stroke-width="8" fill="none" stroke-linecap="round"><path d="M640 1660 q-20 40 0 80 M616 1644 q-34 56 0 112"/><path d="M960 1630 q20 40 0 80 M984 1614 q34 56 0 112"/></g>
 <g id="pBur"></g></svg>`;

// mensajes que llueven
const NOM=["Marta","Ana","Lucía","Sara","Paula","Bea","Irene","Carmen","Laura","Elena"],COL=["#e8799f","#7fa3d6","#e0a84f","#8bb174","#b02e5c","#c08a55","#6b5ca5","#d6283f","#4f8a8b","#f08aa6"];
const MSJ=["¿Tienes hueco el 31? 🙏","Hola!! ¿para Nochevieja?","¿Me haces el semi el 30?","¿Queda algo el 31 por la tarde?","Porfa, ¿hueco para gel?","¿Y el 29? Lo que sea","¿Sigue libre el de las 5?","Hola guapa, ¿el 31?","¿Puedes hacerme un relleno?","¿Para dos amigas el 31?"];
$("filas").innerHTML=NOM.map((n,i)=>`<div class="fila"><span class="av" style="background:${COL[i]}"></span><div><strong>${n}</strong><span>${MSJ[i]}</span></div><em>${1+i%3}</em></div>`).join("");
document.querySelectorAll('#perfil .rej i').forEach((e,i)=>{const fondo=['#fde7ee','#f3c6d4','#fff3c9','#e8f1ff','#fde7ee','#efe3cf','#f3c6d4','#fff3c9','#fde7ee'][i],c=['#d6283f','#b02e5c','#e8799f','#2b1622','#ffd23f','#7fa3d6','#d6283f','#b02e5c','#1f8a4c'][i];
 e.innerHTML=`<svg viewBox="0 0 100 100"><rect width="100" height="100" fill="${fondo}"/>${[0,1,2,3].map(k=>`<rect x="${14+k*19}" y="${30+Math.abs(k-1.5)*8}" width="15" height="${52-Math.abs(k-1.5)*8}" rx="7.5" fill="#e2ad86"/><rect x="${15+k*19}" y="${31+Math.abs(k-1.5)*8}" width="13" height="16" rx="6.5" fill="${c}"/>`).join("")}${i%3===1?'<circle cx="80" cy="20" r="6" fill="#fff"/>':''}</svg>`});
// confeti
$("conf").innerHTML=Array.from({length:40},(_,i)=>`<i class="conf" style="background:${["#ffd23f","#b02e5c","#fff","#e8799f","#1f8a4c"][i%5]}"></i>`).join("");

// ---------- planos ----------
const tLlega=TW("llega"), tNoche=TW("nochevieja"), tDos=TW("dos:"), tTres=TW("tres:"), tC=TW("comenta")-.05, tVan=TW("van");
const CORTES=[0,tLlega-.05,F[1][0]-.02,F[2][0]-.02,F[3][0]-.02,tDos-.05,tTres-.05,F[4][0]-.02];
const PUNCH=[tNoche,TW("contestar"),TW("solo"),TW("instagram"),TW("recordatorio"),TW("huecos"),TW("demo")];
const planoDe=t=>{let i=0;while(i<CORTES.length-1&&t>=CORTES[i+1])i++;return i};
let brindisPuesto=false;
function pon(id,show){$(id).style.display=show?"block":"none"}
function dedo(x,y,o,p){const d=$("dedo");d.style.opacity=o;d.style.left=(x-50)+"px";d.style.top=(y-50)+"px";d.style.transform=p?"scale(.8)":"scale(1)"}
function toque(t,a,x,y){if(t<a-.45||t>a+.45)return false;const q=ease((t-a+.45)/.4);dedo(x,y+(1-q)*220,1,t>a&&t<a+.15);return true}
const at=(el,k,v)=>{const e=$(el);if(e)e.setAttribute(k,v)};

window.render=function(t){
 caption(t);if(t<TW("llega")-.02||t>tC)$("cap").innerHTML="";
 const S=planoDe(t),t0=CORTES[S],t1=CORTES[S+1]||t0+4,u=cl((t-t0)/(t1-t0));
 // escena del brindis (último plano)
 if(S===7&&!brindisPuesto){$("cMesa").innerHTML=MESA_BRINDIS;brindisPuesto=true}
 if(S!==7&&brindisPuesto){$("cMesa").innerHTML=MESA_NORMAL;brindisPuesto=false}
 const PRIMER=1.35;
 const capa={0:(t<PRIMER?"cPrimer":"cMesa"),1:"cRosa",2:"cSplit",3:"cSplit",4:"cRosa",5:"cSofa",6:"cRosa",7:"cMesa"}[S];
 ["cPrimer","cMesa","cSplit","cRosa","cSofa"].forEach(id=>pon(id,id===capa));
 pon("chat",S===1);pon("perfil",S===4);pon("huecos",S===6);
 $("etq1").style.display=$("etq2").style.display=(S===2||S===3)?"block":"none";
 // zoom lento + golpe en palabras clave
 let pz=1;PUNCH.forEach(p=>{if(p&&t>p-.05&&t<p+.6)pz+=.12*Math.exp(-(t-p)*5)*cl((t-p+.05)/.05)});
 $(capa).style.transform=`scale(${pz*(1+.05*u)})`;
 ["chat","perfil","huecos"].forEach(id=>$(id).style.transform=`scale(${pz})`);
 let fl=0;[...CORTES.slice(1),PRIMER].forEach(c=>{if(t>=c&&t<c+.14)fl=.35*(1-(t-c)/.14)});$("flash").style.opacity=fl;
 $("gancho").style.opacity=S===0?1:0;$("gancho").style.transform=`scale(${S===0?sal(t/.35):1})`;
 dedo(0,0,0);
 // tarjeta del consejo + barra
 let k=0;if(S===4)k=1;if(S===5)k=2;if(S===6)k=3;
 const TIPS=[null,"Reservar desde Instagram","Recordatorio automático","Huecos libres a la vista"];
 if(k){$("tipN").textContent=k;$("tipT").textContent=TIPS[k];const v=cl((t-t0)/.45);
  $("tip").style.opacity=cl(v*3);$("tip").style.transform=`translateX(${(1-ease(v))*-160}px) scale(${1+Math.sin(v*Math.PI*2.5)*.12*(1-v)})`;
  $("tipN").style.transform=`rotate(${(1-ease(v))*-90}deg)`;$("prog").style.opacity=1;[...$("prog").children].forEach((e,i)=>e.className=i<k?"on":"")}
 else{$("tip").style.opacity=0;$("prog").style.opacity=0}

 // ===== S0a: primer plano =====
 if(S===0&&t<PRIMER){
  const pin=cl(t/.9); // la uña 2 se pinta en 0,9 s; las 1 ya está pintada
  DEDOS.forEach((d,i)=>at("cur"+i,"width",i===0?80:i===1?80*pin:0));
  const d=DEDOS[1];const px=d[1]-88+76*pin+Math.sin(t*30)*4,py=d[0]-2;
  at("pinc","transform",`translate(${px-785} ${py-1062})`);
  const b=t>.9?sal((t-.9)/.3):0;at("brillo","opacity",t>.9?1:0);at("brillo","transform",`translate(${d[1]-30} ${d[0]-40}) scale(${b}) rotate(${t*90})`);
  const vib=Math.floor(t*14)%2;at("pTel","transform",`translate(${800+(vib?4:-4)} 1700) rotate(${-12+(vib?2:-2)})`);at("pOndas","opacity",Math.floor(t*7)%2);
  $("pTelN").textContent=String(12+Math.floor(t*9));
  let h="";for(let i=0;i<4;i++){const a=t-.1-i*.25;if(a<0)continue;const P=[[300,1590],[300,1690],[300,1790],[560,1830]][i];const x=P[0],y=P[1];
   h+=`<g transform="translate(${x} ${y}) scale(${Math.min(1,sal(a/.25))})"><rect x="-120" y="-36" width="240" height="68" rx="24" fill="#fff" stroke="#1f8a4c" stroke-width="5"/><text x="0" y="12" text-anchor="middle" font-family="I" font-weight="800" font-size="34" fill="#1f8a4c">¿Hueco el 31?</text></g>`}
  $("pBur").innerHTML=h;
 }
 // ===== S0 y S7: la mesa =====
 if(S===0&&t>=PRIMER){
  const vib=Math.floor(t*10)%2;at("mTel","transform",`translate(${470+(vib?3:-3)} 1188) rotate(${vib?3:-3} 470 1188)`);at("mOndas","opacity",Math.floor(t*6)%2);
  // bocadillos que salen del móvil
  let h="";for(let i=0;i<6;i++){const a=t-.15-i*.22;if(a<0)continue;const y=Math.max(640+i*70,1120-a*420), x=540+((i%2)?1:-1)*28;
   h+=`<g transform="translate(${x} ${y}) scale(${Math.min(1,sal(a/.25))})" opacity="${cl(a/.1)}"><rect x="-70" y="-30" width="140" height="56" rx="20" fill="#fff" stroke="#1f8a4c" stroke-width="4"/><text x="0" y="8" text-anchor="middle" font-family="I" font-weight="800" font-size="28" fill="#1f8a4c">¿31? 🙏</text></g>`}
  $("mBur").innerHTML=h;
  at("mNbi","transform",`rotate(${Math.sin(t*9)*5} -78 186)`);at("mNboca","d",BOCA_AGOB);at("mNceja","d","M-36 34 l20 8 M12 42 l20 -8");
  at("mNcab","transform",`translate(0 ${Math.sin(t*2.4)*3}) rotate(${-6+Math.sin(t*4)*2} 0 60)`);at("mLboca","d",BOCA_NORMAL);
 }
 if(S===7){const a=t-t0;
  const ch=Math.max(0,1-Math.abs(a-.45)/.25);at("mLbd","transform",`translate(${-ch*16} 0)`);at("mNbi","transform",`translate(${ch*16} 0)`);
  at("mLboca","d",BOCA_FELIZ);at("mNboca","d",BOCA_FELIZ);at("mNcab","transform",`translate(0 ${Math.sin(t*2.4)*3})`);at("mLcab","transform",`translate(0 ${Math.sin(t*2.4+1)*3})`);
  [...$("conf").children].forEach((e,i)=>{const d=a-.4-(i%10)*.08;if(d<0){e.style.opacity=0;return}
   e.style.opacity=1;e.style.left=((i*137)%1040+20+Math.sin(d*3+i)*30)+"px";e.style.top=(-60+((d*(380+(i%7)*40))%1300)+(i%5)*40)+"px";e.style.transform=`rotate(${d*300+i*40}deg)`});
 } else [...$("conf").children].forEach(e=>e.style.opacity=0);

 // ===== S1: mensajes que llueven =====
 if(S===1){const a=t-t0;
  [...$("filas").children].forEach((e,i)=>{const b=cl((a-.1-i*.18)/.15);e.style.opacity=b;e.style.transform=`translateX(${(1-b)*120}px)`});
  $("cuenta").textContent=Math.min(47,12+Math.floor(a*16));
  $("chat").style.transform=`scale(${pz}) rotate(${Math.sin(t*40)*(a<.6?1.2:0)}deg)`;
 }
 const f31=S===1&&t>tNoche-.05?sal((t-tNoche+.05)/.35):0;$("fecha31").style.opacity=cl(f31*2);$("fecha31").style.transform=`scale(${f31}) rotate(-4deg)`;

 // ===== S2/S3: pantalla partida =====
 if(S===2||S===3){
  at("dimA","opacity",S===3?.5:0);at("dimB","opacity",S===2?.5:0);
  const a=t-F[1][0];
  at("spBur","opacity",S===2?cl((a-.2)/.15):1);at("spBur","transform",`translate(300 470) scale(${S===2?sal((a-.2)/.3):1})`);
  const sinA=S===2?cl((t-TW("contestar")+.1)/.2):1;at("spSin","opacity",sinA);at("spSin","transform",`translate(300 400) scale(${.6+.4*sal((t-TW("contestar")+.1)/.3)})`);
  const va=ease((t-tVan+.25)/.8);const x=300+600*va;at("spL","transform",`translate(${x} ${590+(va>0&&va<1?-Math.abs(Math.sin(t*12))*8:0)})`);
  at("spBur","transform",`translate(${x} 470) scale(${S===2?sal((a-.2)/.3):1})`);at("spSin","transform",`translate(${x} 400)`);
  at("spL","opacity",1-cl((va-.8)/.2));
  {const tm=tVan+.55;const n=t<tm?0:Math.min(3,1+Math.floor((t-tm)/.3));const b=n?sal((t-tm-(n-1)*.3)/.25):0;
   at("spMenos","opacity",S===2&&n?1:0);at("spMenos","transform",`translate(560 760) scale(${.6+.4*b}) rotate(-4)`);if(n)$("spMenosT").textContent=`−${n} clienta${n>1?"s":""}`;}if(va>.05){at("spBur","opacity",cl(1-va*3));at("spSin","opacity",cl(1-va*3))}
  at("slboca","d",t>TW("contestar")?"M-14 104 q14 -8 28 0":BOCA_NORMAL);
  at("slbdtel","transform",`translate(40 262)`);
  for(let i=0;i<3;i++){const b=S===3?cl((t-F[2][0]-.25-i*.55)/.15):0;const g=$("ag"+i);g.querySelector("rect").setAttribute("fill",b>.5?"#1f8a4c":"#f3f3f6");
   g.querySelectorAll("text")[0].setAttribute("fill",b>.5?"#fff":"#999");g.querySelector(".ok").setAttribute("opacity",b);
   g.setAttribute("transform",`translate(${140*(1-1)} 0) scale(1)`);}
  at("bNbi","transform",`rotate(${Math.sin(t*6)*6} -78 186)`);at("bNboca","d",BOCA_FELIZ);at("bLboca","d",BOCA_FELIZ);
 }

 // ===== S4: perfil → Reservar → día 31 =====
 if(S===4){const a=t-t0;const tr=t0+.9, td=t0+1.9;
  const ent=ease(a/.35);$("perfil").style.transform=`scale(${pz}) translateY(${(1-ent)*400}px)`;
  $("btRes").style.transform=`scale(${a<.9?1+.06*Math.sin(a*12):1})`;
  toque(t,tr,190+520,520+700) ;
  if(t>tr+.5&&t<td+.5)toque(t,td,190+16+44+2*(612/3)+60,520+16+1300-640+40+60+60);
  const h=ease((t-tr-.1)/.35);$("hojaRes").style.transform=`translateY(${(1-h)*700}px)`;
 }
 // ===== S5: recordatorio en el sofá =====
 if(S===5){const a=t-t0;
  const vib=a>.25&&a<1.1;at("lsbdtel","transform",`translate(${40+(vib?Math.sin(t*90)*4:0)} 262) rotate(${vib?Math.sin(t*70)*6:0})`);
  at("ondas","opacity",vib&&Math.floor(t*8)%2?1:0);at("lsbdpan","fill",a>.25?"#9ff0c2":"#9fb9e0");
  const n=sal((a-.3)/.35);at("sNoti","opacity",cl(n*2));at("sNoti","transform",`translate(540 630) scale(${Math.max(0,n)})`);
  const pul=a>1.15;$("lsPul").style.display=pul?"block":"none";$("lsbd").style.display=pul?"none":"block";
  const ck=sal((a-1.25)/.35);at("sCheck","opacity",pul?cl(ck*2):0);at("sCheck","transform",`translate(965 545) scale(${pul?Math.max(0,ck)*.8:0})`);
  at("lsboca","d",a>.6?BOCA_FELIZ:BOCA_NORMAL);at("lscab","transform",`translate(0 ${Math.sin(t*2.4)*3})`);
 }
 // ===== S6: huecos libres =====
 if(S===6){const a=t-t0;const ent=sal(a/.4);$("huecos").style.transform=`scale(${pz*(.7+.3*ent)})`;$("huecos").style.opacity=cl(a/.15);
  const libres=[...$("rej").children];const tt=t0+1.1;
  libres.forEach((e,i)=>{if(e.classList.contains("o"))return;const on=e.textContent==="16:45"&&t>tt+.05;
   e.className=on?"l t":"l";e.textContent=on?"¡Tuya!":(e.dataset.h||(e.dataset.h=e.textContent));
   e.style.transform=`scale(${on?1+.1*Math.exp(-(t-tt)*4):1+.05*Math.max(0,Math.sin(a*7-i))})`});
  toque(t,tt,246,947);
 } else {[...$("rej").children].forEach(e=>{if(e.dataset.h){e.textContent=e.dataset.h;e.className="l"}})}

 // CTA (CITA solo aquí)
 const fo=t>tC?ease((t-tC)/.4):0;$("cta").style.opacity=fo;$("cta").style.transform=`translateY(${(1-fo)*200}px)`;
 $("yoT").style.transform=`scale(${1+.05*Math.sin(t*6)})`;
 const c=Math.floor(Math.max(0,(t-tC-.5)/.12));$("teclea").textContent="CITA".slice(0,Math.min(4,c))+(Math.floor(t*2)%2?"|":" ");
};
