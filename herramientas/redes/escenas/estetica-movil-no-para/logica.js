// estetica-movil-no-para: kit común (_plantilla-cita-noche/kit.js) + escenas propias (estetica-movil.js)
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
