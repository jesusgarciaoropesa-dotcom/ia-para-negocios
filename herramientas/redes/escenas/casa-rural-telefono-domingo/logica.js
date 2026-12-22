// casa-rural-telefono-domingo: kit común (_plantilla-cita-noche/kit.js) + escenas propias (casa-rural.js)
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
 const quien=F[tr[0][2]][4], nom=C.nombres[quien];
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
 if(tipo==="unas")return `<g id="${id||""}"><path d="M${X(78)} 186 q${X(70)} 40 ${X(70)} -10" stroke="${ropa}" stroke-width="34" fill="none" stroke-linecap="round"/><g transform="translate(${X(150)} 160)"><circle r="22" fill="${piel}"/>${[-14,-5,4,13].map((x,i)=>`<rect x="${x-3}" y="-40" width="8" height="22" rx="4" fill="${piel}"/><rect x="${x-3}" y="-42" width="8" height="9" rx="4" fill="${C.unasPelo||"#d6283f"}"/>`).join("")}</g></g>`;
 if(tipo==="oreja")return `<g id="${id||""}"><path d="M${X(78)} 186 q${X(50)} -40 ${X(-2)} -96" stroke="${ropa}" stroke-width="34" fill="none" stroke-linecap="round"/><g transform="translate(${X(64)} 70) rotate(${s*12})"><rect x="-14" y="-34" width="28" height="60" rx="7" fill="#17162b"/></g><circle cx="${X(72)}" cy="92" r="19" fill="${piel}"/></g>`;
 if(tipo==="toca")return `<g id="${id||""}"><path d="M${X(78)} 186 q${X(70)} 20 ${X(110)} -20" stroke="${ropa}" stroke-width="34" fill="none" stroke-linecap="round"/><circle cx="${X(190)}" cy="164" r="19" fill="${piel}"/></g>`;
 if(tipo==="llave")return `<g id="${id||""}"><path d="M${X(78)} 186 q${X(70)} 20 ${X(110)} -20" stroke="${ropa}" stroke-width="34" fill="none" stroke-linecap="round"/><circle cx="${X(190)}" cy="164" r="19" fill="${piel}"/><g transform="translate(${X(214)} 150) rotate(${s*20})"><circle r="12" fill="none" stroke="#c9a227" stroke-width="6"/><path d="M10 0 h30 M30 0 v10 M38 0 v8" stroke="#c9a227" stroke-width="6"/></g></g>`;
 if(tipo==="pincel")return `<g id="${id||""}"><path d="M${X(78)} 186 q${X(60)} 30 ${X(96)} 10" stroke="${ropa}" stroke-width="34" fill="none" stroke-linecap="round"/><g id="${id}pin"><circle cx="${X(176)}" cy="196" r="19" fill="${piel}"/><path d="M${X(176)} 196 L${X(232)} 150" stroke="#2b2b3d" stroke-width="9" stroke-linecap="round"/><circle cx="${X(236)}" cy="146" r="7" fill="${C.unasColor||"#d6283f"}"/></g></g>`;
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
const conJ=(o,x)=>Object.assign({},o,x);
const BOCA_FELIZ="M-16 96 q16 14 32 0", BOCA_NORMAL="M-14 100 q14 8 28 0", BOCA_MAL="M-14 106 q14 -10 28 0", BOCA_O="M-8 102 a8 9 0 1 0 16 0 a8 9 0 1 0 -16 0", BOCA_BOSTEZO="M-12 96 a12 16 0 1 0 24 0 a12 16 0 1 0 -24 0";
const CEJA_MAL="M-36 34 l20 8 M12 42 l20 -8", CEJA_NORMAL="M-36 38 l20 -2 M12 36 l20 2";
const COL=C.color;
// ---------- accesorios ----------
function coche(luz){return `<g><path d="M-330 40 q0 -60 60 -70 l90 -10 q40 -80 130 -86 h150 q70 6 120 86 l70 14 q50 10 50 66 v40 h-670z" fill="#3d6fb5"/>
 <path d="M-150 -40 q36 -66 112 -70 h70 v70z M50 -40 v-70 h40 q50 4 86 70z" fill="#bfe1f5"/><rect x="-330" y="70" width="680" height="24" rx="10" fill="#2b4f86"/>
 <circle cx="-190" cy="96" r="62" fill="#222"/><circle cx="-190" cy="96" r="26" fill="#9aa3b5"/><circle cx="200" cy="96" r="62" fill="#222"/><circle cx="200" cy="96" r="26" fill="#9aa3b5"/>
 <rect x="300" y="0" width="40" height="22" rx="8" fill="#ffe9a8"/><rect x="-330" y="4" width="26" height="22" rx="6" fill="#d6283f"/>
 ${luz?`<g id="cocheLuz" transform="translate(40 -300) scale(2.2)"><circle r="46" fill="#fff" stroke="#ff9f1c" stroke-width="6"/><path d="M-22 10 v-16 h8 v-8 h20 v8 h12 l6 -6 h6 v28 h-6 l-6 -6 h-6 v8 h-26 v-8z" fill="#ff9f1c"/></g>`:""}</g>`;}
function perro(id,o){o=o||{};return `<g id="${id}"><path id="${id}cola" d="M70 -10 q40 -30 30 -70" stroke="#c98a4b" stroke-width="16" fill="none" stroke-linecap="round"/>
 <ellipse cx="0" cy="0" rx="100" ry="56" fill="#d9a066"/><ellipse cx="10" cy="14" rx="60" ry="30" fill="#f1d3ae"/>
 <rect x="-80" y="30" width="26" height="60" rx="12" fill="#d9a066"/><rect x="50" y="30" width="26" height="60" rx="12" fill="#d9a066"/>
 <g id="${id}pata"><rect x="20" y="10" width="26" height="70" rx="12" fill="#c98a4b" transform="rotate(-50 33 20)"/></g>
 <g id="${id}cab" transform="translate(-110 -50)"><ellipse cx="0" cy="0" rx="60" ry="54" fill="#d9a066"/><ellipse cx="-40" cy="30" rx="32" ry="24" fill="#f1d3ae"/>
  <path d="M10 -40 q40 -20 50 30 q-20 10 -40 -6z" fill="#8a5a2b"/><path d="M-30 -44 q-20 -10 -30 30 q16 6 26 -10z" fill="#8a5a2b"/>
  <g id="${id}ojos"><circle cx="-14" cy="-6" r="8" fill="#17162b"/><circle cx="16" cy="-8" r="8" fill="#17162b"/></g><ellipse cx="-62" cy="22" rx="12" ry="9" fill="#17162b"/>
  <path id="${id}boca" d="M-60 40 q12 8 24 0" stroke="#7a3b2b" stroke-width="5" fill="none"/></g>
 </g>`;}
function manoGrande(rota){return `<g><path d="M-120 520 q-20 -200 40 -300 h170 q50 110 30 300z" fill="${CLI.ropa}"/><ellipse cx="0" cy="180" rx="150" ry="130" fill="${CLI.piel}"/>
 ${[-110,-40,30,100].map((x,i)=>`<rect x="${x-26}" y="${-60+(i===1||i===2?-30:0)}" width="54" height="${210-(i===3?20:0)}" rx="27" fill="${CLI.piel}"/>
  <rect x="${x-20}" y="${-54+(i===1||i===2?-30:0)}" width="42" height="56" rx="20" fill="${rota?"#f3ded2":C.unasColor}"/>
  ${rota?`<path d="M${x-20} ${-30+(i===1||i===2?-30:0)} q20 ${i%2?-20:10} 42 ${i%2?6:-14} v-30 h-42z" fill="${C.unasViejo}"/>`:`<path d="M${x-10} ${-44+(i===1||i===2?-30:0)} q6 -6 12 0" stroke="#fff" stroke-width="6" opacity=".8" fill="none"/>`}`).join("")}
 </g>`;}
// ---------- escenarios ----------
const estrellas=(n,h)=>Array.from({length:n},(_,i)=>`<circle cx="${(i*197)%1080}" cy="${(i*131)%(h||900)}" r="${2+(i%3)*2}" fill="#fff" opacity="${.3+(i%4)*.15}"/>`).join("");
function arbol(){let s=`<rect x="-16" y="380" width="32" height="70" fill="#6b4a2f"/>`;
 [[0,-20,120],[0,90,170],[0,210,220],[0,330,250]].forEach(([x,y,w],i)=>s+=`<path d="M0 ${y-110} L${w} ${y+60} H${-w}z" fill="${i%2?"#2f7d4a":"#3a9157"}"/>`);
 s+=`<path d="M0 -170 l14 30 l32 4 l-24 22 l6 32 l-28 -16 l-28 16 l6 -32 l-24 -22 l32 -4z" fill="#ffd23f"/>`;
 [[-60,60],[50,40],[-110,170],[0,150],[100,190],[-150,290],[-40,280],[70,300],[160,320],[-200,400],[-90,390],[30,410],[140,420],[220,430]].forEach(([x,y],i)=>s+=`<circle class="luz" data-i="${i}" cx="${x}" cy="${y}" r="13" fill="${["#ff5a5a","#ffd23f","#5ac8fa","#7ee081"][i%4]}"/>`);
 return s;}
function casa(modo){const feliz=modo==="feliz";C.unasPelo=feliz?C.unasColor:C.unasViejo;
 const der={sueno:"regazo",feliz:C.brazoFeliz||"regazo"}[modo]||C.brazoMal||"regazo";
 return `<svg viewBox="0 0 1080 1920">
 <rect width="1080" height="1340" fill="#3a3252"/><rect y="1340" width="1080" height="580" fill="#5a4a3e"/><rect y="1330" width="1080" height="14" fill="#2a2338"/>
 ${Array.from({length:12},(_,i)=>`<path d="M${i*90+20} 0 v1330" stroke="#433a5e" stroke-width="3"/>`).join("")}
 <g transform="translate(620 420)"><rect width="380" height="420" rx="14" fill="#241e38"/><rect x="18" y="18" width="344" height="384" fill="#121a36"/>${Array.from({length:14},(_,i)=>`<circle cx="${40+(i*71)%300}" cy="${40+(i*53)%350}" r="${2+i%3}" fill="#fff" opacity=".7"/>`).join("")}<rect x="182" y="18" width="14" height="384" fill="#241e38"/></g>
 <path d="M0 260 Q270 320 540 260 T1080 260" stroke="#2b2b3d" stroke-width="4" fill="none"/>${Array.from({length:14},(_,i)=>`<circle class="luz" data-i="${i+3}" cx="${40+i*76}" cy="${270+Math.sin(i/13*Math.PI*2)*-24+12}" r="12" fill="${["#ff5a5a","#ffd23f","#5ac8fa","#7ee081"][i%4]}"/>`).join("")}
 <g transform="translate(170 760) scale(1.1)">${arbol()}</g>
 <g transform="translate(150 640)"><rect width="250" height="110" rx="18" fill="#111"/><text id="kReloj" x="125" y="82" text-anchor="middle" font-family="I" font-weight="900" font-size="72" fill="#ff4d4d">${C.reloj[0]}</text></g>
 <rect x="230" y="1040" width="760" height="320" rx="56" fill="#7a4e5e"/><rect x="170" y="1170" width="120" height="330" rx="44" fill="#6c4453"/><rect x="930" y="1170" width="120" height="330" rx="44" fill="#6c4453"/>
 <rect x="210" y="1320" width="800" height="120" rx="30" fill="#8c5c6c"/><rect x="210" y="1420" width="800" height="80" rx="20" fill="#5e3a48"/>
 <g transform="translate(610 880) scale(1.5)"><g id="kM">${persona("km",conJ(CLI,{der,izq:"regazo"}))}</g></g>
 ${C.prop==="perro"?`<g transform="${feliz?"translate(400 1250) scale(.95)":"translate(360 1600) scale(1.45)"}">${perro("kp",{})}</g>`:""}
 ${C.prop==="unas"&&!feliz&&modo!=="sueno"?`<g id="kBur" transform="translate(860 860)"><circle r="120" fill="#fff" stroke="${COL}" stroke-width="8"/><g transform="translate(0 -20) scale(.36)">${manoGrande(true)}</g></g>`:""}
 ${modo==="sueno"?`<text id="kZ" x="760" y="900" font-family="I" font-weight="900" font-size="70" fill="#fff" opacity=".8">z<tspan font-size="54" dy="-30">z</tspan><tspan font-size="40" dy="-26">z</tspan></text>`:""}
 ${feliz?`<g transform="translate(860 720)"><rect x="-150" y="-60" width="300" height="96" rx="30" fill="#fff"/><text x="0" y="6" text-anchor="middle" font-family="I" font-weight="900" font-size="44" fill="${COL}">${C.badge}</text></g>`:""}
</svg>`;}
function calleCoche(){return `<svg viewBox="0 0 1080 1920"><defs><linearGradient id="ccn" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#0f1530"/><stop offset="1" stop-color="#2c3963"/></linearGradient></defs>
 <rect width="1080" height="1920" fill="url(#ccn)"/>${estrellas(50,700)}<circle cx="880" cy="230" r="80" fill="#f4e7b5"/>
 <rect x="40" y="520" width="620" height="900" fill="#4a4466"/><rect x="120" y="640" width="180" height="220" fill="#ffd77a" opacity=".85"/><rect x="380" y="640" width="180" height="220" fill="#3a3456"/><rect x="380" y="1060" width="180" height="360" fill="#2a2440"/>
 <rect x="880" y="700" width="20" height="720" fill="#555"/><circle cx="890" cy="690" r="40" fill="#ffe9a8" opacity=".9"/><path d="M890 700 L740 1420 H1040z" fill="#ffe9a8" opacity=".08"/>
 <rect y="1420" width="1080" height="500" fill="#3b4256"/><rect y="1420" width="1080" height="14" fill="#9aa3b5"/>
 <g transform="translate(560 1450) scale(.95)">${coche(true)}</g>
 <g transform="translate(300 930) scale(1.45)"><g id="ccP">${persona("cc",conJ(CLI,{pie:true,der:"cabeza",izq:"cadera"}))}</g></g>
</svg>`;}
function cara(){
 if(C.prop==="unas")return `<svg viewBox="0 0 1080 1920"><defs><radialGradient id="bk" cx=".5" cy=".45" r=".7"><stop offset="0" stop-color="#4a3e66"/><stop offset="1" stop-color="#1f1a30"/></radialGradient></defs><rect width="1080" height="1920" fill="url(#bk)"/>
  <g transform="translate(540 560) scale(2.4)">${persona("cm",conJ(CLI,{}))}</g><g id="cMano" transform="translate(560 1400) scale(1.25)">${manoGrande(true)}</g></svg>`;
 if(C.prop==="perro")return `<svg viewBox="0 0 1080 1920"><rect width="1080" height="1920" fill="#5a4a3e"/><rect width="1080" height="900" fill="#3a3252"/>
  <g id="cPerro" transform="translate(700 1100) scale(3)">${perro("cp",{})}</g>
  <g id="cRasca" font-family="I" font-weight="900" fill="#ffd23f"><text x="760" y="760" font-size="84" transform="rotate(-12 760 760)">ras</text><text x="800" y="900" font-size="84" transform="rotate(8 800 900)">ras</text></g></svg>`;
 return `<svg viewBox="0 0 1080 1920"><defs><radialGradient id="bk" cx=".5" cy=".45" r=".7"><stop offset="0" stop-color="#26315a"/><stop offset="1" stop-color="#0f1530"/></radialGradient></defs><rect width="1080" height="1920" fill="url(#bk)"/>
  <g transform="translate(500 820) scale(4)">${persona("cm",conJ(CLI,{der:"cabeza"}))}</g>
  <g id="cLuz" transform="translate(860 1420) scale(3)"><circle r="44" fill="#ff9f1c" opacity=".3"/><path d="M-22 10 v-16 h8 v-8 h20 v8 h12 l6 -6 h6 v28 h-6 l-6 -6 h-6 v8 h-26 v-8z" fill="#ff9f1c"/></g></svg>`;}
function calle(){const k=C.calle;return `<svg viewBox="0 0 1080 1920"><defs><linearGradient id="cn" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#0f1530"/><stop offset="1" stop-color="#26315a"/></linearGradient></defs>
 <rect width="1080" height="1920" fill="url(#cn)"/>${estrellas(40,500)}
 <rect x="60" y="420" width="960" height="1180" fill="#d9d2c4"/><rect x="60" y="420" width="960" height="40" fill="#bdb5a5"/>
 <g transform="translate(540 560)"><rect x="-380" y="-70" width="760" height="140" rx="22" fill="${COL}"/><text x="-300" y="26" text-anchor="middle" font-size="64">${k.icono}</text><text x="50" y="22" text-anchor="middle" font-family="I" font-weight="900" font-size="54" fill="#fff">${k.nombre}</text></g>
 <rect x="160" y="700" width="760" height="760" fill="#2a3a46"/><rect x="180" y="720" width="720" height="720" fill="#9fc6cf"/>
 <g id="calPer"></g>
 <g id="calCart" opacity="0"><rect x="-230" y="-130" width="460" height="260" rx="10" fill="#fffdf4" stroke="#d6283f" stroke-width="8"/><rect x="-40" y="-150" width="80" height="34" fill="#e8e0c8" opacity=".9"/>
  <text x="0" y="-40" text-anchor="middle" font-family="I" font-weight="900" font-size="54" fill="#d6283f">${k.cartel[0]}</text><text x="0" y="26" text-anchor="middle" font-family="I" font-weight="800" font-size="42" fill="#1b2340">${k.cartel[1]}</text><text x="0" y="86" text-anchor="middle" font-family="I" font-weight="700" font-size="38" fill="#2f7d4a">${k.cartel[2]}</text></g>
 <rect y="1600" width="1080" height="320" fill="#3b4256"/><rect y="1600" width="1080" height="16" fill="#9aa3b5"/>
 ${Array.from({length:30},(_,i)=>`<circle class="nieve" data-i="${i}" r="${4+i%4}" fill="#fff" opacity=".9"/>`).join("")}
</svg>`;}
function fondoNegocio(conCli){const cartel=(t,fs)=>conCli?`<rect x="560" y="440" width="460" height="110" rx="16" fill="${COL}"/><text x="790" y="512" text-anchor="middle" font-family="I" font-weight="900" font-size="${fs}" fill="#fff">${t}</text>`:"";
 if(C.fondo==="taller")return `<rect width="1080" height="1420" fill="#d8dde3"/><rect y="1420" width="1080" height="500" fill="#8f979f"/><rect y="1410" width="1080" height="14" fill="#6c757d"/>
  <rect x="60" y="430" width="400" height="300" rx="10" fill="#4a5560"/>${[0,1,2,3,4].map(i=>`<rect x="${90+i*72}" y="470" width="20" height="${120+i%2*60}" rx="6" fill="#c9ced4"/>`).join("")}<circle cx="160" cy="680" r="26" fill="none" stroke="#c9ced4" stroke-width="10"/><circle cx="380" cy="680" r="26" fill="none" stroke="#c9ced4" stroke-width="10"/>
  ${cartel(C.calle.nombre,46)}`;
 if(C.fondo==="salon")return `<rect width="1080" height="1420" fill="#f6e4ea"/><rect y="1420" width="1080" height="500" fill="#e2c9d1"/><rect y="1410" width="1080" height="14" fill="#c9a6b2"/>
  ${[0,1,2].map(r=>`<rect x="70" y="${440+r*120}" width="420" height="14" fill="#c9a6b2"/>`+[0,1,2,3,4,5].map(i=>`<g transform="translate(${100+i*66} ${400+r*120})"><rect x="-14" y="0" width="28" height="40" rx="6" fill="${["#d6283f","#b03a6f","#f4a261","#7b2cbf","#e76f51","#ff8fab"][(i+r)%6]}"/><rect x="-6" y="-18" width="12" height="20" fill="#333"/></g>`).join("")).join("")}
  ${cartel(C.calle.nombre,46)}`;
 return `<rect width="1080" height="1420" fill="#e3f2ea"/><rect y="1420" width="1080" height="500" fill="#c6d9cd"/><rect y="1410" width="1080" height="14" fill="#a3bfae"/>
  <g transform="translate(90 430)"><rect width="360" height="300" rx="14" fill="#fff"/><text x="180" y="190" text-anchor="middle" font-size="150">🐾</text></g>
  ${cartel(C.calle.nombre,40)}`;}
function mesaNegocio(conCli){
 if(C.fondo==="taller")return `<g transform="translate(${conCli?700:760} 1300) scale(.62)">${coche(false)}</g>`;
 if(C.fondo==="salon")return `<g transform="translate(700 1180)"><rect x="-240" y="0" width="480" height="40" rx="12" fill="#fff"/><rect x="-220" y="40" width="30" height="200" fill="#c9a6b2"/><rect x="190" y="40" width="30" height="200" fill="#c9a6b2"/><circle cx="120" cy="-10" r="14" fill="${C.unasColor}"/><rect x="100" y="-50" width="30" height="40" rx="6" fill="${C.unasColor}"/></g>`;
 return `<g transform="translate(${conCli?830:720} 1160)"><rect x="-240" y="0" width="480" height="36" rx="10" fill="#b9c3cd"/><rect x="-20" y="36" width="40" height="230" fill="#8a95a3"/><ellipse cx="0" cy="270" rx="140" ry="24" fill="#8a95a3"/>
  ${conCli?`<g transform="translate(0 -40) scale(1.1)">${perro("np",{})}</g>`:""}</g>`;}
function negocio(conCli){return `<svg viewBox="0 0 1080 1920">${fondoNegocio(conCli)}${mesaNegocio(conCli)}
 ${conCli?`<g transform="translate(${C.fondo==="vet"?190:640} 900) scale(1.3)">${persona("cl",conJ(CLI,{pie:true,der:C.brazoS9||"cadera",izq:"cadera"}))}</g>`:""}
 <g transform="translate(${conCli?(C.fondo==="vet"?440:250):300} ${conCli?900:1080}) scale(${conCli?1.3:1.45})">${persona(conCli?"ld":"lu",conJ(DUE,{pie:true,der:conCli?(C.brazoDueS9||"cadera"):"tablet",izq:"regazo"}))}</g>
</svg>`;}

// ---------- utilidades comunes del kit ----------
const fr=i=>F[i][0]-.02;
const habla=(t,quien)=>F.some(f=>f[4]===quien&&t>=f[0]&&t<=f[1]-.05);
function boca(id,t,quien,reposo){at(id+"boca","d",habla(t,quien)?(Math.sin(t*23)>-.1?BOCA_O:BOCA_NORMAL):reposo)}
function bocaPerro(id,t,quien){const h=habla(t,quien)&&Math.sin(t*22)>-.2;at(id+"boca","d",h?"M-64 34 q14 26 30 0z":"M-60 40 q12 8 24 0");at(id+"boca","fill",h?"#7a3b2b":"none")}
function ojosPerro(id,cerrados){at(id+"ojos","transform",cerrados?"translate(0 -6) scale(1 .18)":"")}
function pon(id,show){const e=$(id);if(e)e.style.display=show?"block":"none"}
function dedoEn(id,q,pulsa){const r=$(id).getBoundingClientRect(),d=$("dedo");d.style.opacity=1;d.style.left=(r.left+r.width/2-50)+"px";d.style.top=(r.top+r.height/2-50+(1-q)*160)+"px";d.style.transform=pulsa?"scale(.8)":"scale(1)"}
function luces(t){document.querySelectorAll(".luz").forEach(e=>{const i=+e.dataset.i;e.style.opacity=(Math.floor(t*3+i*1.3)%3===0)?.35:1})}
function rasca(id,t,on,x0,y0){at(id+"pata","transform",on?`rotate(${Math.sin(t*28)*22} 33 20)`:"");at(id+"cab","transform",`translate(-110 -50) rotate(${on?Math.sin(t*28)*4:Math.sin(t*2)*3})`);at(id+"cola","transform",`rotate(${Math.sin(t*(on?4:12))*12} 70 -10)`)}
function hueso(x,y,s,id){return `<g id="${id||""}" transform="translate(${x} ${y}) scale(${s})"><rect x="-40" y="-10" width="80" height="20" rx="10" fill="#f4ead2"/><circle cx="-40" cy="-12" r="14" fill="#f4ead2"/><circle cx="-40" cy="12" r="14" fill="#f4ead2"/><circle cx="40" cy="-12" r="14" fill="#f4ead2"/><circle cx="40" cy="12" r="14" fill="#f4ead2"/></g>`}
function salaCasa(contenido,reloj){return `<svg viewBox="0 0 1080 1920">
 <rect width="1080" height="1340" fill="#3a3252"/><rect y="1340" width="1080" height="580" fill="#5a4a3e"/><rect y="1330" width="1080" height="14" fill="#2a2338"/>
 ${Array.from({length:12},(_,i)=>`<path d="M${i*90+20} 0 v1330" stroke="#433a5e" stroke-width="3"/>`).join("")}
 <g transform="translate(620 420)"><rect width="380" height="420" rx="14" fill="#241e38"/><rect x="18" y="18" width="344" height="384" fill="#121a36"/>${Array.from({length:14},(_,i)=>`<circle cx="${40+(i*71)%300}" cy="${40+(i*53)%350}" r="${2+i%3}" fill="#fff" opacity=".7"/>`).join("")}<rect x="182" y="18" width="14" height="384" fill="#241e38"/></g>
 <path d="M0 260 Q270 320 540 260 T1080 260" stroke="#2b2b3d" stroke-width="4" fill="none"/>${Array.from({length:14},(_,i)=>`<circle class="luz" data-i="${i+3}" cx="${40+i*76}" cy="${270+Math.sin(i/13*Math.PI*2)*-24+12}" r="12" fill="${["#ff5a5a","#ffd23f","#5ac8fa","#7ee081"][i%4]}"/>`).join("")}
 <g transform="translate(170 760) scale(1.1)">${arbol()}</g>
 ${reloj?`<g transform="translate(150 640)"><rect width="250" height="110" rx="18" fill="#111"/><text x="125" y="82" text-anchor="middle" font-family="I" font-weight="900" font-size="72" fill="#ff4d4d">${reloj}</text></g>`:""}
 <rect x="230" y="1040" width="760" height="320" rx="56" fill="#7a4e5e"/><rect x="170" y="1170" width="120" height="330" rx="44" fill="#6c4453"/><rect x="930" y="1170" width="120" height="330" rx="44" fill="#6c4453"/>
 <rect x="210" y="1320" width="800" height="120" rx="30" fill="#8c5c6c"/><rect x="210" y="1420" width="800" height="80" rx="20" fill="#5e3a48"/>
 ${contenido}</svg>`}
// flujo de la web de cita: Sh = plano de «Pide tu cita», Sf = plano del formulario (el siguiente muestra el ¡Cita confirmada!)
function webFlujo(t,S,a,pz,Sh,Sf,CORTES,TAP,nota){
 if(S<Sh||S>Sf)return;
 if(S===Sh){$("web").style.transform=`scale(${pz}) translateY(${(1-ease(a/.25))*300}px)`;
  const tp=.55;if(a<tp+.3)dedoEn("w_pide",ease(a/tp),a>tp-.05&&a<tp+.15);$("w_pide").style.transform=`scale(${a>tp&&a<tp+.15?.94:1})`;
  const sl=ease((a-tp-.1)/.35);$("w_home").style.transform=`translateY(${-sl*1500}px)`;$("w_home").style.opacity=1-sl;}
 else $("w_home").style.opacity=0;
 const b=S===Sf?t-CORTES[Sf]:-1;const T=TAP.map(x=>x-CORTES[Sf]-.05);
 [["w_s",T[0]],["w_d",T[1]],["w_h",T[2]]].forEach(([id,tt])=>$(id).classList.toggle("on",b>=tt+.08));
 const tn1=T[3]-.12,tn0=Math.min(T[2]+.15,tn1-.45);const nn=b<tn0?0:Math.min(nota.length,Math.floor((b-tn0)/Math.max(.02,(tn1-tn0)/nota.length)));
 $("w_notaT").textContent=nota.slice(0,nn);$("w_notaC").style.opacity=b>=tn0&&b<T[3]?Math.floor(t*3)%2:0;
 $("w_res").style.opacity=b>=T[2]+.08?1:.45;$("w_res").style.transform=`scale(${b>=T[3]&&b<T[3]+.15?.94:1})`;
 if(S===Sf){let k=T.findIndex(x=>b<x+.15);if(k>=0){const ids=["w_s","w_d","w_h","w_res"],prev=k?T[k-1]+.15:0;if(!(k===3&&b<tn1))dedoEn(ids[k],ease((b-prev)/Math.max(.2,T[k]-prev)),b>T[k]-.02&&b<T[k]+.12)}}
 const ok=S===Sf&&b>T[3]+.05?sal((b-T[3]-.05)/.35):0;$("w_ok").style.opacity=cl(ok*2);$("w_chk").style.transform=`scale(${Math.max(0,ok)})`;}
function ctaFin(t,tC){const fo=t>tC?ease((t-tC)/.4):0;$("cta").style.opacity=fo;$("cta").style.transform=`translateY(${(1-fo)*200}px)`;
 $("yoT").style.transform=`scale(${1+.05*Math.sin(t*6)})`;const c=Math.floor(Math.max(0,(t-tC-.5)/.12));$("teclea").textContent=C.palabra.slice(0,Math.min(C.palabra.length,c))+(Math.floor(t*2)%2?"|":" ");}

// ===== «El teléfono de la casa rural» (22-12-2026) — contado desde la dueña. Carmen (dueña), Álex (huésped).
//  0 narr «Domingo, comiendo con la familia… y el teléfono de la casa rural, sonando.» (comedor: Carmen y familia, el móvil suena en la mesa)
//  1 Carmen «¿Sí? ¿Para el puente? Espere, que miro la libreta…» (con el móvil en la oreja y la libreta)
//  2 narr «La libreta, el calendario de la cocina, los mensajes…» (aparecen las tres cosas)
//  3 Carmen «¿El sábado lo di ya? Ay, no me acuerdo.» (libreta con el sábado apuntado dos veces)
//  4 Álex «Bueno… lo miro en otra casa, que tienen calendario.» (en su sofá con el móvil)
//  5 narr «Con reservas online, el calendario se ve solo.» (web: Ver noches libres) · 6 Álex «Viernes y sábado… cuatro personas… ¡Hecho!»
//  7 narr «Sin llamadas. Y sin dar dos veces la misma noche.» (calendario con sus noches ya ocupadas)
//  8 Carmen «Mira, otra reserva. Y yo comiendo tranquila.» (comedor, aviso de nueva reserva) · 9 Álex «¡Qué maravilla de casa!» (llegan a la casa)
//  10 CTA ESCAPADA
const CARMEN={ropa:"#7a4e8a",pant:"#3a3a55",zap:"#2b2b3d",pelo:"#8d939c",piel:"#e7b48f",pendiente:true};
const ALEX={ropa:"#3f7d5c",pant:"#2f3550",zap:"#f2f2f2",pelo:"#4a3020",piel:"#e2ad86",corto:true};
const FAM1={ropa:"#e9a23b",pant:"#3a3a55",zap:"#f2f2f2",pelo:"#2a1a12",piel:"#d9a07a",corto:true,gafas:true};
const FAM2={ropa:"#5aa3c8",pant:"#3a3a55",zap:"#f2f2f2",pelo:"#b5651d",piel:"#f3d0b0"};
function cocina(movilSuena){return `<svg viewBox="0 0 1080 1920">
 <rect width="1080" height="1300" fill="#ead9bf"/>${Array.from({length:40},(_,i)=>`<rect x="${(i*137)%1080}" y="${(i*89)%1280}" width="${70+(i%3)*30}" height="34" rx="10" fill="#dcc6a5" opacity=".7"/>`).join("")}
 <rect y="1290" width="1080" height="630" fill="#8a6a4e"/>
 <g transform="translate(700 380)"><rect width="300" height="320" rx="10" fill="#5e4026"/><rect x="14" y="14" width="272" height="292" fill="#bfe3f0"/><path d="M14 200 C80 150 160 180 286 140 V306 H14z" fill="#9ab87a"/><rect x="143" y="14" width="14" height="292" fill="#5e4026"/></g>
 <g transform="translate(110 360)" stroke="#5e4026" stroke-width="6"><path d="M0 0 h360"/>${[30,120,210,300].map((x,i)=>`<path d="M${x} 0 v40"/><circle cx="${x}" cy="${70+i%2*10}" r="${26+i%2*8}" fill="${i%2?"#b45a32":"#9aa3b5"}" stroke="none"/>`).join("")}</g>
 <g transform="translate(260 980) scale(1.05)">${persona("fa",conJ(FAM1,{}))}</g>
 <g transform="translate(820 980) scale(1.05)">${persona("fb",conJ(FAM2,{}))}</g>
 <g transform="translate(540 900) scale(1.3)">${persona("ca",conJ(CARMEN,{}))}</g>
 <rect x="60" y="1240" width="960" height="50" rx="16" fill="#a5784f"/><rect x="100" y="1290" width="40" height="300" fill="#7a5638"/><rect x="940" y="1290" width="40" height="300" fill="#7a5638"/>
 ${[260,540,820].map(x=>`<ellipse cx="${x}" cy="1236" rx="80" ry="16" fill="#fff"/><ellipse cx="${x}" cy="1230" rx="46" ry="9" fill="#e9a23b"/>`).join("")}
 <g transform="translate(400 1220) rotate(-6)"><rect x="-30" y="-110" width="60" height="110" rx="8" fill="#b9d6e8" opacity=".85"/><rect x="-30" y="-20" width="60" height="20" fill="#b45a32" opacity=".7"/></g>
 <g id="mesaMov" transform="translate(690 1228)"><rect x="-50" y="-14" width="100" height="22" rx="8" fill="#17162b"/>${movilSuena?`<g id="ring" stroke="#ffd23f" stroke-width="7" stroke-linecap="round" fill="none"><path d="M-66 -30 q-18 -20 0 -44 M66 -30 q18 -20 0 -44 M-86 -26 q-30 -32 0 -66 M86 -26 q30 -32 0 -66"/></g>`:""}</g>
</svg>`}
function libreta(dob){return `<g><rect x="-230" y="-170" width="460" height="340" rx="14" fill="#fffdf4" stroke="#c9b48f" stroke-width="6"/><path d="M0 -170 v340" stroke="#c9b48f" stroke-width="4"/>
 ${[0,1,2,3,4,5].map(i=>`<path d="M-200 ${-120+i*50} h170 M30 ${-120+i*50} h170" stroke="#e3d6bd" stroke-width="3"/>`).join("")}
 <g font-family="Gochi Hand, Comic Sans MS, cursive" font-size="34" fill="#2b3a8a"><text x="-200" y="-128">Vie: López</text><text x="-200" y="-78">Sáb: García</text>${dob?`<text x="-200" y="-28" fill="#d6283f">Sáb: ¿Martín?</text>`:""}<text x="30" y="-128">Puente:</text><text x="30" y="-78" text-decoration="line-through">Ruiz</text><text x="30" y="-28">¿llamar?</text></g></g>`}
$("cCasa").innerHTML=cocina(true);
$("cCara").innerHTML=`<svg viewBox="0 0 1080 1920"><rect width="1080" height="1920" fill="#ead9bf"/>${Array.from({length:30},(_,i)=>`<rect x="${(i*137)%1080}" y="${(i*97)%1900}" width="90" height="34" rx="10" fill="#dcc6a5" opacity=".7"/>`).join("")}
 <g transform="translate(540 700) scale(2.6)">${persona("cc",conJ(CARMEN,{der:"oreja"}))}</g>
 <g id="lib1" transform="translate(540 1560) rotate(-4) scale(1.1)">${libreta(false)}</g></svg>`;
$("cCalle").innerHTML=`<svg viewBox="0 0 1080 1920"><rect width="1080" height="1920" fill="#f3e9d8"/>
 <g id="mLib" transform="translate(330 560) rotate(-6)">${libreta(false)}</g>
 <g id="mCal" transform="translate(760 1000) rotate(5)"><rect x="-230" y="-200" width="460" height="400" rx="12" fill="#fff" stroke="#bbb" stroke-width="4"/><rect x="-230" y="-200" width="460" height="70" rx="12" fill="#b45a32"/><text x="0" y="-150" text-anchor="middle" font-family="I" font-weight="900" font-size="40" fill="#fff">ENERO</text>
  ${Array.from({length:28},(_,i)=>`<text x="${-190+(i%7)*62}" y="${-90+Math.floor(i/7)*70}" font-family="I" font-size="30" fill="#555">${i+1}</text>${[4,5,11,12,17,18,25].includes(i)?`<path d="M${-200+(i%7)*62} ${-115+Math.floor(i/7)*70} l40 36 M${-160+(i%7)*62} ${-115+Math.floor(i/7)*70} l-40 36" stroke="#d6283f" stroke-width="5"/>`:""}`).join("")}</g>
 <g id="mMsg" transform="translate(320 1450)">${[["¿Libre el puente?",0],["¿Y en enero?",110],["¿Hola?",220]].map(([t,y])=>`<rect x="-200" y="${y-50}" width="${t.length*24+60}" height="86" rx="26" fill="#fff" stroke="#ddd" stroke-width="3"/><text x="-170" y="${y+6}" font-family="I" font-size="38" fill="#222">${t}</text>`).join("")}</g></svg>`;
$("cFondo").innerHTML=`<svg viewBox="0 0 1080 1920"><defs><linearGradient id="nf" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#f6d9b8"/><stop offset="1" stop-color="#b9c99a"/></linearGradient></defs><rect width="1080" height="1920" fill="url(#nf)"/>
 <path d="M0 1400 C200 1300 400 1340 600 1380 S900 1300 1080 1340 V1920 H0z" fill="#8fa86e"/></svg>`;
function casaFuera(){return `<svg viewBox="0 0 1080 1920"><defs><linearGradient id="cf" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#f6d9b8"/><stop offset=".6" stop-color="#f2e6d2"/></linearGradient></defs>
 <rect width="1080" height="1920" fill="url(#cf)"/><circle cx="850" cy="300" r="90" fill="#f7c27a"/>
 <path d="M0 900 C200 800 400 840 560 880 S900 800 1080 860 V1920 H0z" fill="#a9b98a"/><path d="M0 1080 C240 1000 480 1040 700 1070 S960 1020 1080 1040 V1920 H0z" fill="#7f9a62"/>
 <g transform="translate(160 640) scale(3)"><rect x="186" y="-10" width="20" height="50" fill="#8a6a4e"/><path d="M-14 74 L118 -6 L250 74z" fill="#b45a32"/><rect x="6" y="72" width="224" height="140" fill="#e9dcc6"/>
  <g fill="#d8c8ac"><rect x="16" y="84" width="34" height="16" rx="5"/><rect x="58" y="96" width="40" height="16" rx="5"/><rect x="150" y="84" width="30" height="16" rx="5"/><rect x="190" y="104" width="30" height="16" rx="5"/><rect x="24" y="168" width="38" height="16" rx="5"/><rect x="170" y="176" width="44" height="16" rx="5"/></g>
  <rect x="98" y="132" width="40" height="80" rx="20" fill="#5e4026"/><rect x="32" y="116" width="44" height="40" rx="4" fill="#f7d58f"/><rect x="162" y="116" width="44" height="40" rx="4" fill="#f7d58f"/></g>
 <rect y="1560" width="1080" height="360" fill="#cdbb9b"/>
 <g transform="translate(330 1060) scale(1.3)">${persona("hl",conJ(ALEX,{pie:true,der:"cabeza",izq:"cadera"}))}</g>
 <g transform="translate(620 1080) scale(1.25)">${persona("h2",conJ(FAM2,{pie:true,der:"cadera"}))}</g>
 <g transform="translate(820 1500)"><rect x="-60" y="-80" width="120" height="130" rx="16" fill="#3d6fb5"/><rect x="-20" y="-104" width="40" height="30" rx="8" fill="none" stroke="#2b4f86" stroke-width="8"/></g>
</svg>`}
const SALA_H=salaCasa(`<g transform="translate(610 880) scale(1.5)">${persona("hs",conJ(ALEX,{der:"movil"}))}</g>
 <g id="hBur" transform="translate(120 560)"><rect width="520" height="150" rx="34" fill="#fff"/><path d="M440 150 l40 46 l10 -46z" fill="#fff"/><text x="34" y="66" font-family="I" font-size="34" fill="#888">Buscando…</text><text x="34" y="116" font-family="I" font-weight="800" font-size="38" fill="#222">casa rural con calendario</text></g>`,null);
// ---------- planos ----------
const CORTES=[0,fr(1),fr(2),fr(3),fr(4),fr(5),fr(6),fr(7),fr(8),fr(9),fr(10)];
const tC=TW("tienes",F[10][0])-.05;
const TAP=[TW("viernes",F[6][0]),TW("sábado",F[6][0]),TW("cuatro",F[6][0]),TW("hecho",F[6][0])];
const tLib=TW("libreta",F[2][0]),tCal=TW("calendario",F[2][0]),tMsg=TW("mensajes",F[2][0]);
const PUNCH=[TW("sonando",F[0][0]),TW("libreta",F[1][0]),tLib,tCal,tMsg,TW("acuerdo",F[3][0]),TW("calendario",F[4][0]),TW("solo",F[5][0]),TAP[3],TW("noche",F[7][0]),TW("tranquila",F[8][0]),TW("casa",F[9][0]),TW("escapada",F[10][0])];
const planoDe=t=>{let i=0;while(i<CORTES.length-1&&t>=CORTES[i+1])i++;return i};
const OCUP=[2,3,9,10,23,24,30];  // días de enero ya ocupados; Álex elige 15 (vie) y 16 (sáb), sale el 17
function calendario(b,S){let h=["L","M","X","J","V","S","D"].map(x=>`<span style="text-align:center;font-size:26px;color:#999;font-weight:700">${x}</span>`).join("");
 const sel1=b>=TAP[0]-CORTES[6]+.05||S===7, sel2=b>=TAP[1]-CORTES[6]+.05||S===7;
 for(let i=0;i<3;i++)h+="<span></span>";
 for(let d=1;d<=28;d++){const oc=OCUP.includes(d)||(S===7&&(d===15||d===16));let st="background:#f4efe6;color:#333";
  if(oc)st="background:repeating-linear-gradient(135deg,#efe7da 0 6px,#e0d4c0 6px 12px);color:#b2a690;text-decoration:line-through";
  if(S===6&&((d===15&&sel1)||(d===16&&sel2)||(d===17&&sel2)))st=d===16?"background:#f1d2c2;color:#8f4325":"background:#b45a32;color:#fff";
  h+=`<span id="wd${d}" style="aspect-ratio:1;border-radius:14px;display:flex;align-items:center;justify-content:center;font-size:32px;font-weight:700;${st}">${d}</span>`}
 $("w_cal").innerHTML=h;}
let casaModo=null, otra=null;
window.render=function(t){
 const S=planoDe(t),t0=CORTES[S],t1=CORTES[S+1]||t0+4,u=cl((t-t0)/(t1-t0)),a=t-t0;
 caption(t);if(S===0||S===10&&t>tC)$("cap").innerHTML="";$("cap").style.top=S===0?"370px":"256px";
 const cm=S===0?"A":S===8?"B":S===4?"H":(S===9||S===10)?"F":null;
 if(cm&&casaModo!==cm){$("cCasa").innerHTML=cm==="A"?cocina(true):cm==="B"?cocina(false):cm==="H"?SALA_H:casaFuera();casaModo=cm}
 const capa={0:"cCasa",1:"cCara",2:"cCalle",3:"cCara",4:"cCasa",5:"cFondo",6:"cFondo",7:"cFondo",8:"cCasa",9:"cCasa",10:"cCasa"}[S];
 ["cCasa","cCara","cCalle","cFondo","cClin","cCoche"].forEach(id=>pon(id,id===capa));
 pon("wa",false);pon("web",S>=5&&S<=7);pon("agendaL",false);
 let pz=1;PUNCH.forEach(p=>{if(p&&t>p-.05&&t<p+.6)pz+=.12*Math.exp(-(t-p)*5)*cl((t-p+.05)/.05)});
 const larga=(t1-t0)>3.6, sub=larga&&u>.5;
 const zoomBase=({0:1.06,1:1,3:1.25,4:1.08,8:1.06,9:1.04,10:1.04}[S]||1)*(sub&&[0,1,4,8,9,10].includes(S)?1.2:1);
 const desp=S===3?"translate(0,120px)":sub?({0:"translate(0,-60px)",8:"translate(0,-60px)",4:"translate(-60px,-40px)",9:"translate(60px,-60px)"}[S]||""):"";
 $(capa).style.transform=`scale(${pz*(zoomBase+.04*u)}) ${desp}`;
 $("web").style.transform=`scale(${pz})`;$("dedo").style.opacity=0;
 let fl=0;if(larga&&u>=.5&&u<.5+.14/(t1-t0))fl=.25;CORTES.slice(1).forEach(c=>{if(t>=c&&t<c+.14)fl=.35*(1-(t-c)/.14)});$("flash").style.opacity=fl;
 $("gancho").style.opacity=S===0?1:0;$("gancho").style.transform=`scale(${1+.08*(1-ease(t/.35))})`;
 if(capa==="cCasa"&&(S===0||S===8)){const feliz=S===8;boca("ca",t,"carmen",feliz?BOCA_FELIZ:BOCA_MAL);at("caceja","d",feliz?CEJA_NORMAL:CEJA_MAL);at("cacab","transform",`rotate(${feliz?Math.sin(t*2)*3:Math.sin(t*3)*4} 0 60)`);
  boca("fa",t,"",BOCA_NORMAL);boca("fb",t,"",BOCA_NORMAL);at("facab","transform",`rotate(${S===0?-12:Math.sin(t*1.6)*3} 0 60)`);at("fbcab","transform",`rotate(${S===0?12:Math.sin(t*1.9)*3} 0 60)`);
  at("mesaMov","transform",`translate(${690+(S===0?Math.sin(t*60)*4:0)} 1228)`);at("ring","opacity",Math.floor(t*5)%2?1:.2);}
 if(S===1||S===3){boca("cc",t,"carmen",BOCA_MAL);at("ccceja","d",CEJA_MAL);at("cccab","transform",`rotate(${S===3?8+Math.sin(t*5)*4:Math.sin(t*2)*3} 0 60)`);
  if(S===3&&otra!=="d"){$("lib1").innerHTML=libreta(true);otra="d"} if(S===1&&otra!=="s"){$("lib1").innerHTML=libreta(false);otra="s"}}
 if(S===2){[["mLib",tLib,"translate(330 560) rotate(-6)"],["mCal",tCal,"translate(760 1000) rotate(5)"],["mMsg",tMsg,"translate(320 1450)"]].forEach(([id,tt,tr])=>{const s=t>=tt-.1?sal((t-tt+.1)/.35):0;at(id,"opacity",cl(s*2));at(id,"transform",tr+` scale(${Math.max(.01,s)})`)});}
 if(S===4){boca("hs",t,"huesped",BOCA_NORMAL);at("hscab","transform",`rotate(${Math.sin(t*2)*3} 0 60)`);luces(t);at("hBur","transform",`translate(120 560) scale(${sal(a/.3)})`);}
 // web de reservas
 if(S>=5&&S<=7){
  if(S===5){$("web").style.transform=`scale(${pz}) translateY(${(1-ease(a/.25))*300}px)`;const tp=.55;if(a<tp+.3)dedoEn("w_pide",ease(a/tp),a>tp-.05&&a<tp+.15);
   $("w_pide").style.transform=`scale(${a>tp&&a<tp+.15?.94:1})`;const sl=ease((a-tp-.1)/.35);$("w_home").style.transform=`translateY(${-sl*1500}px)`;$("w_home").style.opacity=1-sl;}
  else $("w_home").style.opacity=0;
  const b=S===6?a:S===7?99:-1;calendario(b,S);
  const T=TAP.map(x=>x-CORTES[6]-.05);const n=S===7?4:(b>=T[2]+.08?(b>=T[2]+.35?4:3):2);$("w_np").textContent=n+" personas";
  $("w_res").style.opacity=S===6&&b>=T[1]+.08?1:.45;
  if(S===6){const ids=["wd15","wd17","w_mas","w_res"];let k=T.findIndex(x=>b<x+.15);if(k>=0){const prev=k?T[k-1]+.15:0;dedoEn(ids[k],ease((b-prev)/Math.max(.2,T[k]-prev)),b>T[k]-.02&&b<T[k]+.12)}
   else if(b<T[3]+.5)dedoEn("w_res",1,false);}
  const ok=S===6&&b>T[3]+.05?sal((b-T[3]-.05)/.35):0;$("w_ok").style.opacity=cl(ok*2);$("w_chk").style.transform=`scale(${Math.max(0,ok)})`;
  if(S===7){$("w_ok").style.opacity=0;}
 }
 const dz=S===7?sal((a-.35)/.35):0;$("dormida").style.opacity=cl(dz*2);$("dormida").style.transform=`translateY(${(1-Math.max(0,Math.min(1,dz)))*60}px)`;
 if(S===8){const tz=CORTES[8]+.5;const s=t>=tz?sal((t-tz)/.35):0;$("toast").style.opacity=cl(s*2);$("toast").style.transform=`translateY(${(1-Math.min(1,Math.max(0,s)))*-120}px)`}else $("toast").style.opacity=0;
 if(S===9||S===10){boca("hl",t,"huesped",BOCA_FELIZ);boca("h2",t,"",BOCA_FELIZ);at("hlcab","transform",`rotate(${Math.sin(t*3)*4} 0 60)`);at("h2cab","transform",`rotate(${Math.sin(t*2.4)*3} 0 60)`);}
 ctaFin(t,tC);
};
