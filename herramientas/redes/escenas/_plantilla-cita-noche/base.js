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
 if(tipo==="llave")return `<g id="${id||""}"><path d="M${X(78)} 186 q${X(70)} 20 ${X(110)} -20" stroke="${ropa}" stroke-width="34" fill="none" stroke-linecap="round"/><circle cx="${X(190)}" cy="164" r="19" fill="${piel}"/><g transform="translate(${X(214)} 150) rotate(${s*20})"><circle r="12" fill="none" stroke="#c9a227" stroke-width="6"/><path d="M10 0 h30 M30 0 v10 M38 0 v8" stroke="#c9a227" stroke-width="6"/></g></g>`;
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
