// «Dolor de muelas en Nochebuena» (21-12-2026). Clínica dental. A CORTES, con voces: narrador (Achird), Marta (Aoede), Luis el dentista (Charon).
//  0 narr «Nochebuena, once de la noche… y te empieza a doler una muela» (salón con luces, reloj 23:04, mano en la mejilla)
//  1 Marta «Ay… ay, ay. Justo hoy» (primer plano, rayos de dolor) · 2 Marta «¿Le escribo al dentista? A estas horas… no» (WhatsApp: escribe y borra; salta 23:04)
//  3 narr «Y la clínica, cerrada hasta después de Navidad» (baja la persiana, cartel CERRADO hasta el 26) · 4 Marta «Pues nada… a aguantar» (con hielo)
//  5 narr «Pero esta clínica tiene cita online» (toca «Pide tu cita») · 6 Marta «Urgencia… el 26 a las diez… ¡Hecho!» (toques sincronizados + nota)
//  7 narr «Sin llamar. A cualquier hora» (¡Cita confirmada! y «la clínica, cerrada… y tu cita, guardada») · 8 Luis lee la agenda · 9 Marta en el sillón «¡Qué alivio!»
//  10 vuelta al salón, ya sin dolor, y CTA «¿Tienes una clínica dental? Comenta DIENTE»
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
 const quien=F[tr[0][2]][4], nom={marta:["Marta","#ff9bb3"],luis:["Luis","#7fe0e8"]}[quien];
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
 if(tipo==="mejilla"||tipo==="hielo")return `<g id="${id||""}"><path d="M${X(78)} 186 q${X(60)} -16 ${X(10)} -84" stroke="${ropa}" stroke-width="34" fill="none" stroke-linecap="round"/>${tipo==="hielo"?`<rect x="${X(86)-30}" y="70" width="60" height="56" rx="16" fill="#9fd8f5" stroke="#5fb0dc" stroke-width="5"/><path d="M${X(86)-14} 84 l10 10 M${X(86)+4} 80 l10 10" stroke="#fff" stroke-width="5"/>`:""}<circle cx="${X(84)}" cy="${tipo==="hielo"?128:104}" r="21" fill="${piel}"/></g>`;
 if(tipo==="tablet")return `<g id="${id||""}"><path d="M${X(78)} 186 q${X(40)} 60 ${X(-30)} 100" stroke="${ropa}" stroke-width="34" fill="none" stroke-linecap="round"/><g transform="translate(${X(10)} 250) rotate(${s*-8})"><rect x="-70" y="-50" width="140" height="100" rx="12" fill="#17162b"/><rect x="-60" y="-40" width="120" height="80" rx="6" fill="#bfe3e8"/><rect x="-48" y="-28" width="70" height="10" rx="4" fill="#1e7f8c"/><rect x="-48" y="-8" width="90" height="8" rx="4" fill="#ffd23f"/><rect x="-48" y="10" width="60" height="8" rx="4" fill="#8fb5bb"/></g><circle cx="${X(48)}" cy="286" r="19" fill="${piel}"/></g>`;
 if(tipo==="cadera")return `<g id="${id||""}"><path d="M${X(78)} 186 q${X(46)} 50 ${X(14)} 120" stroke="${ropa}" stroke-width="34" fill="none" stroke-linecap="round"/><circle cx="${X(88)}" cy="308" r="19" fill="${piel}"/></g>`;
 if(tipo==="cruzado")return `<g id="${id||""}"><path d="M${X(78)} 186 q${X(10)} 90 ${X(-70)} 80" stroke="${ropa}" stroke-width="34" fill="none" stroke-linecap="round"/><circle cx="${X(-64)}" cy="264" r="18" fill="${piel}"/></g>`;
 return `<g id="${id||""}"><path d="M${X(78)} 186 q${X(36)} 80 0 170" stroke="${ropa}" stroke-width="34" fill="none" stroke-linecap="round"/><circle cx="${X(72)}" cy="356" r="19" fill="${piel}"/></g>`;}
function persona(id,o){
 const ropa=o.ropa,pant=o.pant,zap=o.zap,piel=o.piel||"#e2ad86",pelo=o.pelo||"#3a2418";
 const piernas=o.pie
  ?`<g id="${id}pier"><rect x="-50" y="380" width="40" height="110" rx="10" fill="${pant}"/><rect x="10" y="380" width="40" height="110" rx="10" fill="${pant}"/>
    <path d="M-58 470 h50 v30 q0 10 -10 10 h-52 q-4 -26 12 -40z" fill="${zap}"/><path d="M8 470 h50 q16 14 12 40 h-52 q-10 0 -10 -10z" fill="${zap}"/></g>
    <path d="M-82 150 q82 -24 164 0 l${o.bata?22:12} ${o.bata?300:250} h${o.bata?-208:-188}z" fill="${ropa}"/>${o.bata?`<path d="M0 132 v300" stroke="#d6dde4" stroke-width="5"/><circle cx="-12" cy="200" r="6" fill="#b9c3cd"/><circle cx="-12" cy="260" r="6" fill="#b9c3cd"/><rect x="26" y="190" width="40" height="44" rx="6" fill="none" stroke="#d6dde4" stroke-width="5"/>`:""}`
  :`<rect x="-70" y="380" width="44" height="150" rx="14" fill="${pant}"/><rect x="26" y="380" width="44" height="150" rx="14" fill="${pant}"/>
    <ellipse cx="-50" cy="540" rx="40" ry="18" fill="${zap}"/><ellipse cx="50" cy="540" rx="40" ry="18" fill="${zap}"/>
    <rect x="-92" y="326" width="184" height="72" rx="28" fill="${pant}"/><path d="M-82 150 q82 -24 164 0 l12 196 h-188z" fill="${ropa}"/>`;
 let atras,delante;
 if(o.corto){atras="";delante=`<path d="M-66 44 q-4 -76 66 -78 q70 2 66 78 q-10 -30 -30 -38 q-30 10 -70 -4 q-20 14 -32 42z" fill="${pelo}"/>`}
 else{atras=`<path d="M-80 60 q-8 -104 80 -106 q88 2 80 106 l10 130 q-30 14 -52 0 l-8 -92 h-60 l-8 92 q-24 14 -52 0z" fill="${pelo}"/>`;delante=`<path d="M-68 48 q2 -78 68 -80 q66 2 70 78 q-24 -40 -58 -44 q-30 4 -80 46z" fill="${pelo}"/>`}
 return `<g id="${id}">${piernas}${o.extra||""}
  ${brazo(-1,o.izq||"regazo",ropa,piel,id+"bi")}
  <g id="${id}cab">${atras}<circle cx="0" cy="60" r="68" fill="${piel}"/><ellipse id="${id}hin" cx="44" cy="92" rx="0" ry="0" fill="#f08a8a" opacity=".55"/>${delante}
   <g id="${id}ojos"><circle cx="-22" cy="58" r="8" fill="#17162b"/><circle cx="24" cy="58" r="8" fill="#17162b"/></g>
   ${o.gafas?`<g fill="none" stroke="#2b3a4a" stroke-width="5"><circle cx="-22" cy="58" r="18"/><circle cx="24" cy="58" r="18"/><path d="M-4 58 h10"/></g>`:""}
   <path id="${id}ceja" d="M-36 38 l20 -2 M12 36 l20 2" stroke="${pelo}" stroke-width="6" stroke-linecap="round"/>
   <path id="${id}boca" d="M-14 100 q14 8 28 0" stroke="#a3334d" stroke-width="6" fill="none" stroke-linecap="round"/>${o.pendiente?`<circle cx="-66" cy="84" r="7" fill="#d9ad5f"/>`:""}</g>
  ${brazo(1,o.der||"regazo",ropa,piel,id+"bd")}</g>`;}
const MARTA={ropa:"#b8455a",pant:"#3a3a55",zap:"#f2f2f2",pelo:"#3a2418",piel:"#e7b48f",pendiente:true};
const LUIS={ropa:"#ffffff",pant:"#5d7fa6",zap:"#2b2b3d",pelo:"#8d939c",piel:"#d9a07a",corto:true,gafas:true,bata:true,pie:true};
const conJ=(o,x)=>Object.assign({},o,x);
const BOCA_FELIZ="M-16 96 q16 14 32 0", BOCA_NORMAL="M-14 100 q14 8 28 0", BOCA_MAL="M-14 106 q14 -10 28 0", BOCA_O="M-8 102 a8 9 0 1 0 16 0 a8 9 0 1 0 -16 0", BOCA_DOLOR="M-18 104 l8 -6 l8 6 l8 -6 l8 6";
const CEJA_MAL="M-36 34 l20 8 M12 42 l20 -8", CEJA_NORMAL="M-36 38 l20 -2 M12 36 l20 2";

// ---------- escenarios ----------
const estrellas=(n,h)=>Array.from({length:n},(_,i)=>`<circle cx="${(i*197)%1080}" cy="${(i*131)%(h||900)}" r="${2+(i%3)*2}" fill="#fff" opacity="${.3+(i%4)*.15}"/>`).join("");
function arbol(){let s=`<rect x="-16" y="380" width="32" height="70" fill="#6b4a2f"/>`;
 [[0,-20,120],[0,90,170],[0,210,220],[0,330,250]].forEach(([x,y,w],i)=>s+=`<path d="M0 ${y-110} L${w} ${y+60} H${-w}z" fill="${i%2?"#2f7d4a":"#3a9157"}"/>`);
 s+=`<path d="M0 -170 l14 30 l32 4 l-24 22 l6 32 l-28 -16 l-28 16 l6 -32 l-24 -22 l32 -4z" fill="#ffd23f"/>`;
 const L=[[-60,60],[50,40],[-110,170],[0,150],[100,190],[-150,290],[-40,280],[70,300],[160,320],[-200,400],[-90,390],[30,410],[140,420],[220,430]];
 L.forEach(([x,y],i)=>s+=`<circle class="luz" data-i="${i}" cx="${x}" cy="${y}" r="13" fill="${["#ff5a5a","#ffd23f","#5ac8fa","#7ee081"][i%4]}"/>`);
 return s+`<rect x="-60" y="450" width="70" height="56" rx="6" fill="#d6283f"/><rect x="-32" y="450" width="14" height="56" fill="#ffd23f"/><rect x="20" y="466" width="60" height="40" rx="6" fill="#5ac8fa"/>`;}
function casa(pref,brazoDer,feliz){return `<svg viewBox="0 0 1080 1920">
 <rect width="1080" height="1340" fill="#3a3252"/><rect y="1340" width="1080" height="580" fill="#5a4a3e"/><rect y="1330" width="1080" height="14" fill="#2a2338"/>
 ${Array.from({length:12},(_,i)=>`<path d="M${i*90+20} 0 v1330" stroke="#433a5e" stroke-width="3"/>`).join("")}
 <g transform="translate(620 420)"><rect width="380" height="420" rx="14" fill="#241e38"/><rect x="18" y="18" width="344" height="384" fill="#121a36"/>${Array.from({length:14},(_,i)=>`<circle cx="${40+(i*71)%300}" cy="${40+(i*53)%350}" r="${2+i%3}" fill="#fff" opacity=".7"/>`).join("")}<rect x="182" y="18" width="14" height="384" fill="#241e38"/>
  ${Array.from({length:18},(_,i)=>`<circle class="nieve" data-i="${i}" r="${4+i%3}" fill="#fff" opacity=".85"/>`).join("")}</g>
 <path d="M0 260 Q270 320 540 260 T1080 260" stroke="#2b2b3d" stroke-width="4" fill="none"/>${Array.from({length:14},(_,i)=>`<circle class="luz" data-i="${i+3}" cx="${40+i*76}" cy="${270+Math.sin(i/13*Math.PI*2)*-24+12}" r="12" fill="${["#ff5a5a","#ffd23f","#5ac8fa","#7ee081"][i%4]}"/>`).join("")}
 <g transform="translate(170 760) scale(1.1)">${arbol()}</g>
 <g transform="translate(150 640)"><rect width="250" height="110" rx="18" fill="#111"/><text id="${pref}Reloj" x="125" y="82" text-anchor="middle" font-family="I" font-weight="900" font-size="72" fill="#ff4d4d">23:04</text></g>
 <rect x="230" y="1040" width="760" height="320" rx="56" fill="#7a4e5e"/><rect x="170" y="1170" width="120" height="330" rx="44" fill="#6c4453"/><rect x="930" y="1170" width="120" height="330" rx="44" fill="#6c4453"/>
 <rect x="210" y="1320" width="800" height="120" rx="30" fill="#8c5c6c"/><rect x="210" y="1420" width="800" height="80" rx="20" fill="#5e3a48"/>
 <g transform="translate(610 880) scale(1.5)"><g id="${pref}M">${persona(pref+"m",conJ(MARTA,{der:brazoDer,izq:"regazo"}))}</g></g>
 <g id="${pref}Ray" opacity="0" transform="translate(760 960)"><path d="M0 0 l26 -40 l-10 30 l30 -6 l-40 52 l10 -32z" fill="#ffd23f" stroke="#d6283f" stroke-width="4"/><path d="M60 50 l30 -26 l-14 26 l26 2 l-40 30 l14 -26z" fill="#ffd23f" stroke="#d6283f" stroke-width="4"/></g>
 ${feliz?`<g transform="translate(860 720)"><rect x="-120" y="-60" width="240" height="96" rx="30" fill="#fff"/><text x="0" y="6" text-anchor="middle" font-family="I" font-weight="900" font-size="46" fill="#1e7f8c">Vie 26 ✓</text></g>`:""}
</svg>`;}
$("cCasa").innerHTML=casa("k","mejilla",false);
$("cCara").innerHTML=`<svg viewBox="0 0 1080 1920"><defs><radialGradient id="bk" cx=".5" cy=".45" r=".7"><stop offset="0" stop-color="#4a3e66"/><stop offset="1" stop-color="#1f1a30"/></radialGradient></defs>
 <rect width="1080" height="1920" fill="url(#bk)"/>${Array.from({length:24},(_,i)=>`<circle class="luz" data-i="${i}" cx="${(i*173)%1080}" cy="${200+(i*97)%1500}" r="${30+(i%4)*16}" fill="${["#ff5a5a","#ffd23f","#5ac8fa","#7ee081"][i%4]}" opacity=".18"/>`).join("")}
 <g transform="translate(540 760) scale(4.2)"><g id="cMc">${persona("cm",conJ(MARTA,{der:"mejilla"}))}</g></g>
 <g id="cRay"><path d="M770 760 l60 -90 l-22 70 l70 -14 l-92 120 l22 -72z" fill="#ffd23f" stroke="#d6283f" stroke-width="8"/><path d="M880 960 l80 -50 l-34 56 l66 6 l-100 70 l34 -60z" fill="#ffd23f" stroke="#d6283f" stroke-width="8"/><path d="M800 1120 l70 10 l-50 30 l50 40 l-90 -20 l40 -30z" fill="#ffd23f" stroke="#d6283f" stroke-width="8"/></g>
</svg>`;
$("cFondo").innerHTML=`<svg viewBox="0 0 1080 1920"><defs><linearGradient id="nf" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#141b33"/><stop offset="1" stop-color="#2c3963"/></linearGradient></defs>
 <rect width="1080" height="1920" fill="url(#nf)"/>${estrellas(60)}<circle cx="900" cy="250" r="90" fill="#f4e7b5"/><circle cx="940" cy="220" r="90" fill="#141b33"/></svg>`;
$("cCalle").innerHTML=`<svg viewBox="0 0 1080 1920"><defs><linearGradient id="cn" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#0f1530"/><stop offset="1" stop-color="#26315a"/></linearGradient></defs>
 <rect width="1080" height="1920" fill="url(#cn)"/>${estrellas(40,500)}
 <rect x="60" y="420" width="960" height="1180" fill="#d9d2c4"/><rect x="60" y="420" width="960" height="40" fill="#bdb5a5"/>
 <g transform="translate(540 560)"><rect x="-380" y="-70" width="760" height="140" rx="22" fill="#1e7f8c"/><text x="60" y="22" text-anchor="middle" font-family="I" font-weight="900" font-size="50" fill="#fff">Clínica Dental Sonrisa</text>
  <path d="M-350 -30 q20 -16 40 0 q20 -16 40 0 q6 40 -10 70 q-10 10 -16 -6 q-8 -24 -14 0 q-6 16 -16 6 q-16 -30 -24 -70z" fill="#fff"/></g>
 <rect x="160" y="700" width="760" height="760" fill="#2a3a46"/><rect x="180" y="720" width="720" height="720" fill="#9fc6cf"/>
 <g id="calPer"><rect x="160" y="700" width="760" height="0" fill="#8c96a3"/></g>
 <g id="calCart" opacity="0" transform="translate(540 1180) rotate(-4)"><rect x="-230" y="-130" width="460" height="260" rx="10" fill="#fffdf4" stroke="#d6283f" stroke-width="8"/><rect x="-40" y="-150" width="80" height="34" fill="#e8e0c8" opacity=".9"/>
  <text x="0" y="-40" text-anchor="middle" font-family="I" font-weight="900" font-size="54" fill="#d6283f">CERRADO</text><text x="0" y="30" text-anchor="middle" font-family="I" font-weight="800" font-size="46" fill="#1b2340">hasta el 26</text><text x="0" y="92" text-anchor="middle" font-family="I" font-weight="600" font-size="38" fill="#2f7d4a">¡Felices fiestas! 🎄</text></g>
 <rect y="1600" width="1080" height="320" fill="#3b4256"/><rect y="1600" width="1080" height="16" fill="#9aa3b5"/>
 ${Array.from({length:40},(_,i)=>`<circle class="nieve" data-i="${i}" r="${4+i%4}" fill="#fff" opacity=".9"/>`).join("")}
</svg>`;
function clinica(conMarta){return `<svg viewBox="0 0 1080 1920"><rect width="1080" height="1420" fill="#e3f2f3"/><rect y="1420" width="1080" height="500" fill="#c9d6d8"/><rect y="1410" width="1080" height="14" fill="#a9bcbf"/>
 <g transform="translate(90 430)"><rect width="360" height="420" rx="14" fill="#fff"/><rect x="18" y="18" width="324" height="384" fill="#bfe6f5"/><circle cx="260" cy="110" r="56" fill="#ffd23f"/><rect x="172" y="18" width="14" height="384" fill="#fff"/></g>
 ${conMarta?`<g transform="translate(560 440)"><rect width="380" height="120" rx="18" fill="#1e7f8c"/><text x="190" y="80" text-anchor="middle" font-family="I" font-weight="900" font-size="52" fill="#fff">Vie 26 · 9:58</text></g>`:""}
 <path d="M660 640 q120 -30 220 60" stroke="#9aa3b5" stroke-width="16" fill="none"/><ellipse cx="890" cy="720" rx="80" ry="44" fill="#f4f4f4" stroke="#9aa3b5" stroke-width="8"/>
 <g transform="translate(560 1100)"><rect x="-260" y="40" width="520" height="90" rx="40" fill="#5fb0bb"/><rect x="180" y="-200" width="110" height="280" rx="50" fill="#5fb0bb" transform="rotate(14 230 -60)"/><rect x="-40" y="130" width="80" height="200" fill="#9aa3b5"/><ellipse cx="0" cy="330" rx="170" ry="30" fill="#9aa3b5"/></g>
 ${conMarta?`<g transform="translate(640 700) scale(1.25)">${persona("cl",conJ(MARTA,{}))}</g>`:""}
 <g transform="translate(${conMarta?250:540} ${conMarta?780:1000}) scale(${conMarta?1.4:1.5})">${persona(conMarta?"ld":"lu",conJ(LUIS,{der:conMarta?"regazo":"tablet",izq:"regazo"}))}</g>
</svg>`;}
const CLIN_A=clinica(false), CLIN_B=clinica(true);

// ---------- planos ----------
const fr=i=>F[i][0]-.02;
const tVerg=TW("no,",F[2][0])||TW("no",F[2][0]+.6), tHoras=TW("estas",F[2][0]);
const tHecho=TW("hecho",F[6][0]);
const TAP=[TW("urgencia",F[6][0]),TW("veintiséis",F[6][0]),TW("diez",F[6][0]),tHecho];
const tC=TW("tienes",F[10][0])-.05;
//  0 casa · 1 cara · 2 WhatsApp · 3 calle cerrada · 4 casa con hielo · 5 web · 6 formulario · 7 ¡cita! · 8 Luis agenda · 9 sillón · 10 casa feliz + CTA
const CORTES=[0,fr(1),fr(2),fr(3),fr(4),fr(5),fr(6),fr(7),fr(8),fr(9),fr(10)];
const PUNCH=[TW("muela",F[0][0]),TW("hoy",F[1][0]),tHoras,TW("cerrada"),TW("aguantar"),TW("online"),tHecho,TW("hora",F[7][0]+.3),TW("escrito"),TW("alivio"),TW("diente",F[10][0])];
const planoDe=t=>{let i=0;while(i<CORTES.length-1&&t>=CORTES[i+1])i++;return i};
const habla=(t,quien)=>F.some(f=>f[4]===quien&&t>=f[0]&&t<=f[1]-.05);
function boca(id,t,quien,reposo){at(id+"boca","d",habla(t,quien)?(Math.sin(t*23)>-.1?BOCA_O:BOCA_NORMAL):reposo)}
function pon(id,show){$(id).style.display=show?"block":"none"}
function dedoEn(id,q,pulsa){const r=$(id).getBoundingClientRect(),d=$("dedo");d.style.opacity=1;d.style.left=(r.left+r.width/2-50)+"px";d.style.top=(r.top+r.height/2-50+(1-q)*160)+"px";d.style.transform=pulsa?"scale(.8)":"scale(1)"}
function luces(t){document.querySelectorAll(".luz").forEach(e=>{const i=+e.dataset.i;e.style.opacity=(Math.floor(t*3+i*1.3)%3===0)?.35:1})}
function nieve(t,w,h,x0,y0){document.querySelectorAll(".nieve").forEach(e=>{const i=+e.dataset.i;const x=x0+((i*83+Math.sin(t*1.3+i)*30)%w+w)%w,y=y0+((i*137+t*(40+i%5*14))%h);e.setAttribute("cx",x);e.setAttribute("cy",y)})}
let casaModo=null, clinModo=null;
window.render=function(t){
 const S=planoDe(t),t0=CORTES[S],t1=CORTES[S+1]||t0+4,u=cl((t-t0)/(t1-t0)),a=t-t0;const F10=fr(10);
 caption(t);if(S===0||S===10&&t>tC)$("cap").innerHTML="";$("cap").style.top=S===0?"370px":"256px";
 // la casa: con la mano en la mejilla, con hielo o ya contenta
 const modo=S===4?"hielo":S===10?"feliz":"mejilla";
 if((S===0||S===4||S===10)&&casaModo!==modo){$("cCasa").innerHTML=casa("k",modo==="hielo"?"hielo":modo==="feliz"?"regazo":"mejilla",modo==="feliz");casaModo=modo}
 const cm=S===9?"B":"A";if((S===8||S===9)&&clinModo!==cm){$("cClin").innerHTML=cm==="B"?CLIN_B:CLIN_A;clinModo=cm}
 const capa={0:"cCasa",1:"cCara",2:"cFondo",3:"cCalle",4:"cCasa",5:"cFondo",6:"cFondo",7:"cFondo",8:"cClin",9:"cClin",10:"cCasa"}[S];
 ["cCasa","cCara","cCalle","cFondo","cClin"].forEach(id=>pon(id,id===capa));
 pon("wa",S===2);pon("web",S>=5&&S<=7);pon("agendaL",S===8);
 let pz=1;PUNCH.forEach(p=>{if(p&&t>p-.05&&t<p+.6)pz+=.12*Math.exp(-(t-p)*5)*cl((t-p+.05)/.05)});
 const larga=(t1-t0)>3.6, sub=larga&&u>.5; // corte de encuadre a mitad de los planos largos
 const zoomBase=({0:1.12,4:1.12,10:1.04,1:1,3:1.02,8:1.02,9:1.02}[S]||1)*(sub&&[0,1,3,4,8,9,10].includes(S)?1.22:1), desp=sub?({0:"translate(-80px,-60px)",4:"translate(-80px,-60px)",8:"translate(0,-60px)",9:"translate(-60px,-40px)"}[S]||""):"";
 $(capa).style.transform=`scale(${pz*(zoomBase+.05*u)}) ${desp}`;
 ["wa","web"].forEach(id=>$(id).style.transform=`scale(${pz})`);$("dedo").style.opacity=0;
 let fl=0;if(larga&&u>=.5&&u<.5+.14/(t1-t0))fl=.25;CORTES.slice(1).forEach(c=>{if(t>=c&&t<c+.14)fl=.35*(1-(t-c)/.14)});$("flash").style.opacity=fl;
 $("gancho").style.opacity=S===0?1:0;$("gancho").style.transform=`scale(${1+.08*(1-ease(t/.35))})`;
 luces(t);
 // ===== S0/S4/S10: el salón =====
 if(S===0||S===4||S===10){const p="km";
  at("kReloj","textContent","");const rl=$("kReloj");if(rl)rl.textContent=S===10?"23:10":S===4?"23:06":"23:04";
  at(p+"cab","transform",`translate(0 ${Math.sin(t*2.4)*3}) rotate(${S===10?Math.sin(t*2)*3:8+Math.sin(t*9)*(S===0?2:1)} 0 60)`);
  at(p+"hin","rx",S===10?0:26);at(p+"hin","ry",S===10?0:20);
  boca(p,t,"marta",S===10?BOCA_FELIZ:BOCA_DOLOR);at(p+"ceja","d",S===10?CEJA_NORMAL:CEJA_MAL);
  const ry=S===0&&a>.3?(Math.floor(t*6)%2?1:.4):0;at("kRay","opacity",ry);
  nieve(t,340,380,638,438);
 }
 // ===== S1: primer plano de la cara =====
 if(S===1){at("cmcab","transform",`rotate(${8+Math.sin(t*14)*2} 0 60)`);at("cmhin","rx",30);at("cmhin","ry",24);
  boca("cm",t,"marta",BOCA_DOLOR);at("cmceja","d",CEJA_MAL);
  at("cRay","opacity",Math.floor(t*7)%2?1:.25);at("cRay","transform",`translate(${Math.sin(t*20)*8} 0)`);
  at("cMc","transform",`translate(${Math.sin(t*30)*1.5} 0)`);}
 // ===== S2: escribe al dentista… y lo borra =====
 if(S===2){
  $("wa").style.transform=`scale(${pz}) translateY(${(1-ease(a/.25))*300}px)`;
  const txt="Hola, me duele una mu";const tBorra=Math.max(.9,tVerg-t0);
  const n=a<tBorra?Math.min(txt.length,Math.floor(Math.max(0,a-.2)/.045)):Math.max(0,txt.length-Math.floor((a-tBorra-.15)/.025));
  $("waInT").textContent=txt.slice(0,Math.min(txt.length,n));$("waCur").style.opacity=Math.floor(t*3)%2;
  const tR=tHoras-t0-.05;const r=a>tR?sal((a-tR)/.3):0;$("reloj").style.opacity=cl(r*2);$("reloj").style.transform=`scale(${Math.max(0,r)*(1+.06*Math.sin(t*12))}) rotate(${Math.sin(t*30)*2*(a<tR+.4)}deg)`;
 } else {$("reloj").style.opacity=0;$("waInT").textContent="";}
 // ===== S3: la clínica: baja la persiana y aparece el cartel =====
 if(S===3){const h=760*ease(a/1.1);$("calPer").innerHTML=(`<rect x="160" y="700" width="760" height="${h}" fill="#8c96a3"/>${Array.from({length:Math.floor(h/38)},(_,i)=>`<rect x="160" y="${700+i*38}" width="760" height="4" fill="#6f7a88"/>`).join("")}<rect x="160" y="${700+h-18}" width="760" height="18" fill="#5d6776"/>`);
  const c=a>1.05?sal((a-1.05)/.3):0;at("calCart","opacity",cl(c*2));at("calCart","transform",`translate(540 1100) rotate(-4) scale(${Math.max(0,c)})`);
  nieve(t,1080,1600,0,0);}
 // ===== S5-S7: la web de la clínica =====
 if(S>=5&&S<=7){
  if(S===5){$("web").style.transform=`scale(${pz}) translateY(${(1-ease(a/.25))*300}px)`;
   const tp=.55;if(a<tp+.3)dedoEn("w_pide",ease(a/tp),a>tp-.05&&a<tp+.15);$("w_pide").style.transform=`scale(${a>tp&&a<tp+.15?.94:1})`;
   const sl=ease((a-tp-.1)/.35);$("w_home").style.transform=`translateY(${-sl*1500}px)`;$("w_home").style.opacity=1-sl;}
  else{$("w_home").style.opacity=0;}
  const b=S===6?a:S===7?99:-1;const T=TAP.map(x=>x-CORTES[6]-.05);
  [["w_urg",T[0]],["w_26",T[1]],["w_10",T[2]]].forEach(([id,tt])=>$(id).classList.toggle("on",b>=tt+.08));
  const nota="muela de abajo";const tn1=T[3]-.12,tn0=Math.min(T[2]+.15,tn1-.45);const nn=b<tn0?0:Math.min(nota.length,Math.floor((b-tn0)/Math.max(.03,(tn1-tn0)/nota.length)));
  $("w_notaT").textContent=nota.slice(0,nn);$("w_notaC").style.opacity=b>=tn0&&b<T[3]?Math.floor(t*3)%2:0;
  $("w_res").style.opacity=b>=T[2]+.08?1:.45;$("w_res").style.transform=`scale(${b>=T[3]&&b<T[3]+.15?.94:1})`;
  if(S===6){let k=T.findIndex(x=>b<x+.15);if(k>=0){const ids=["w_urg","w_26","w_10","w_res"],prev=k?T[k-1]+.15:0;if(!(k===3&&b<tn1))dedoEn(ids[k],ease((b-prev)/Math.max(.2,T[k]-prev)),b>T[k]-.02&&b<T[k]+.12)}}
  const ok=S===7?sal(a/.35):(S===6&&b>T[3]+.05?sal((b-T[3]-.05)/.35):0);$("w_ok").style.opacity=cl(ok*2);$("w_chk").style.transform=`scale(${Math.max(0,ok)})`;
 }
 const dz=S===7?sal((a-.35)/.35):0;$("dormida").style.opacity=cl(dz*2);$("dormida").style.transform=`translateY(${(1-Math.max(0,Math.min(1,dz)))*60}px)`;
 // ===== S8: Luis mira la agenda =====
 if(S===8){boca("lu",t,"luis",BOCA_FELIZ);at("lucab","transform",`translate(0 ${Math.sin(t*2.4)*3}) rotate(${Math.sin(t*1.5)*3} 0 60)`);
  const ag=sal(a/.35);$("agendaL").style.transform=`translateY(${(1-ease(a/.35))*200}px) scale(${pz})`;$("agendaL").style.opacity=cl(ag*2);
  $("agM").style.background=Math.floor(t*2.5)%2&&a<1.6?"#ffe58a":"#fff6d6";}
 // ===== S9: en el sillón, ya sin dolor =====
 if(S===9){boca("cl",t,"marta",BOCA_FELIZ);at("clceja","d",CEJA_NORMAL);boca("ld",t,"luis",BOCA_FELIZ);
  at("ldcab","transform",`rotate(${10+Math.sin(t*2)*3} 0 60)`);at("ldbd","transform",`rotate(${Math.sin(t*6)*8} 78 186)`);}
 // CTA (DIENTE solo aquí)
 const fo=t>tC?ease((t-tC)/.4):0;$("cta").style.opacity=fo;$("cta").style.transform=`translateY(${(1-fo)*200}px)`;
 $("yoT").style.transform=`scale(${1+.05*Math.sin(t*6)})`;
 const c=Math.floor(Math.max(0,(t-tC-.5)/.12));$("teclea").textContent="DIENTE".slice(0,Math.min(6,c))+(Math.floor(t*2)%2?"|":" ");
};
