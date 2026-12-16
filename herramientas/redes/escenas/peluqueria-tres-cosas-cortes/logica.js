// Peluquería · «Si yo tuviera una peluquería…» A CORTES (16-12-2026). Misma voz que peluqueria-tres-cosas.
// Un plano nuevo cada 1,5-2,5 s y en cada plano pasa algo (con su sonido en sfx.py):
//  S1 persiana sube y se encienden las luces · S2 agenda con 3 huecos libres · S3 Marta se agobia + reloj de arena
//  S4 Lucía en el sofá: le vibra el móvil con el recordatorio · S5 pulgar arriba + ✓ · S6 pantalla partida sin/con recordatorio
//  S7 la persiana baja y cae el cartel CERRADO · S8 Lucía llega, ficha del mapa «Cerrado 25 y 26», asiente
//  S9 se hace de noche, reloj 23:47 · S10 Lucía en la cama pide cita en el móvil · S11 amanece, a Marta le llega la cita + corazones · S12 CTA (CITA solo aquí)
// Barra 1/3-2/3-3/3, golpes de zoom en «recordatorio», «cierre», «cualquier hora».
const $=id=>document.getElementById(id);
const ease=x=>{x=Math.min(1,Math.max(0,x));return x<.5?4*x*x*x:1-Math.pow(-2*x+2,3)/2};
const cl=x=>Math.min(1,Math.max(0,x));
const sal=x=>{x=cl(x);const c=1.7;return 1+(c+1)*Math.pow(x-1,3)+c*Math.pow(x-1,2)}; // entrada con rebote
const F=window.FRASES, PW=window.PALABRAS;
const W=k=>PW.filter(w=>w[2]===k);
const TW=(txt)=>{const w=PW.find(w=>w[1].toLowerCase().startsWith(txt));return w?w[0]:0};
// ---------- subtítulos (igual que la versión anterior) ----------
const TROZOS=[];{let cur=[];PW.forEach(w=>{if(cur.length&&(cur.length>=6||w[2]!==cur[cur.length-1][2])){TROZOS.push(cur);cur=[]}
 cur.push(w);if(/[.,…?:!]$/.test(w[1])&&cur.length>=2){TROZOS.push(cur);cur=[]}});if(cur.length)TROZOS.push(cur);}
function caption(t){let k=-1;for(let i=0;i<TROZOS.length;i++)if(t>=TROZOS[i][0][0])k=i;
 const fin=k>=0?TROZOS[k][TROZOS[k].length-1][0]+1.4:0;
 if(k<0||(t>fin&&(k===TROZOS.length-1||t<TROZOS[k+1][0][0]))){$("cap").innerHTML="";return}
 const tr=TROZOS[k];const fr=F[tr[0][2]];const key=fr[3]||"";const norm=x=>x.replace(/[.,…?¿:¡!]/g,"").toLowerCase();
 $("cap").innerHTML=`<div style="display:inline-block;background:rgba(25,18,12,.62);border-radius:30px;padding:14px 16px">`+tr.filter(w=>t>=w[0]).map(w=>{
  const isk=key&&norm(w[1])===norm(key);const a=Math.min(1,(t-w[0])/.12);
  return `<span class="${isk?"k":""}" style="opacity:${a};transform:translateY(${(1-a)*10}px) scale(${isk?1+.12*Math.max(0,1-(t-w[0])*3):1})">${w[1]}</span>`}).join("")+'</div>';}

// ---------- Lucía sentada (mismo dibujo que de pie; cabeza en 0,60; zapatos hasta y≈560) ----------
function lucia(id,o){
 const ropa=o.ropa||"#e0a84f",pant=o.pant||"#3f5d8a",zap=o.zap||"#f08aa6";
 const brazo=o.brazo==="pulgar"
  ?`<g id="${id}pul" style="display:none"><path d="M78 186 q70 -6 76 -96" stroke="${ropa}" stroke-width="34" fill="none" stroke-linecap="round"/><circle cx="154" cy="84" r="22" fill="#e2ad86"/><rect x="146" y="38" width="16" height="36" rx="8" fill="#e2ad86"/></g>
    <g id="${id}mov"><path d="M78 186 q34 70 -16 132" stroke="${ropa}" stroke-width="34" fill="none" stroke-linecap="round"/><circle cx="58" cy="318" r="19" fill="#e2ad86"/>
     <g id="${id}tel" transform="translate(40 262)"><rect x="-24" y="-44" width="48" height="84" rx="9" fill="#17162b"/><rect id="${id}pan" x="-18" y="-37" width="36" height="66" rx="5" fill="#9fb9e0"/></g></g>`
  :o.brazo==="regazo"
  ?`<path d="M78 186 q36 80 0 170" stroke="${ropa}" stroke-width="34" fill="none" stroke-linecap="round"/><circle cx="72" cy="356" r="19" fill="#e2ad86"/>`
  :`<path d="M78 186 q34 70 -16 132" stroke="${ropa}" stroke-width="34" fill="none" stroke-linecap="round"/><circle cx="58" cy="318" r="19" fill="#e2ad86"/>
    <g transform="translate(40 262)"><rect x="-24" y="-44" width="48" height="84" rx="9" fill="#17162b"/><rect id="${id}pan" x="-18" y="-37" width="36" height="66" rx="5" fill="#9ff0c2"/></g>`;
 return `<g id="${id}">
  <rect x="-70" y="380" width="44" height="150" rx="14" fill="${pant}"/><rect x="26" y="380" width="44" height="150" rx="14" fill="${pant}"/>
  <ellipse cx="-50" cy="540" rx="40" ry="18" fill="${zap}"/><ellipse cx="50" cy="540" rx="40" ry="18" fill="${zap}"/>
  <rect x="-92" y="326" width="184" height="72" rx="28" fill="${pant}"/>
  <path d="M-82 150 q82 -24 164 0 l12 196 h-188z" fill="${ropa}"/>
  <path d="M-78 186 q-36 80 0 170" stroke="${ropa}" stroke-width="34" fill="none" stroke-linecap="round"/><circle cx="-72" cy="356" r="19" fill="#e2ad86"/>
  <g id="${id}cab">
   <path d="M-78 56 q-6 -100 78 -102 q84 2 78 102 l8 110 q-28 12 -48 0 l-8 -80 h-60 l-8 80 q-22 12 -48 0z" fill="#3a2418"/>
   <circle cx="0" cy="60" r="68" fill="#e2ad86"/>
   <path d="M-68 48 q2 -78 68 -80 q66 2 70 78 q-30 -36 -70 -38 q-40 6 -68 40z" fill="#3a2418"/>
   <g id="${id}ojos"><circle cx="-22" cy="58" r="8" fill="#17162b"/><circle cx="24" cy="58" r="8" fill="#17162b"/></g>
   <path d="M-36 38 l20 -2 M12 36 l20 2" stroke="#3a2418" stroke-width="6" stroke-linecap="round"/>
   <path id="${id}boca" d="M-14 100 q14 8 28 0" stroke="#a3334d" stroke-width="6" fill="none" stroke-linecap="round"/></g>
  ${brazo}
 </g>`;}
// Marta del salón, reutilizada en la pantalla partida
const martaUse=(x,y,s)=>`<g transform="translate(${x} ${y}) scale(${s}) translate(-1180 -690)"><use href="#marta"/></g>`;

// ---------- capas nuevas ----------
$("cSofa").innerHTML=`<svg viewBox="0 0 1080 1920">
 <rect width="1080" height="1320" fill="#efe3cf"/><rect y="1320" width="1080" height="600" fill="#c49a6c"/><rect y="1310" width="1080" height="16" fill="#9c7650"/>
 <g transform="translate(90 330)"><rect width="340" height="420" rx="14" fill="#fff"/><rect x="18" y="18" width="304" height="384" fill="#bfe3f5"/><path d="M60 140 q30 -40 70 -10 q30 -30 60 0 q30 0 30 30 h-170 q-20 -20 10 -20z" fill="#fff"/><rect x="164" y="18" width="12" height="384" fill="#fff"/></g>
 <g transform="translate(720 420)"><rect width="240" height="170" rx="10" fill="#7d5f57"/><rect x="14" y="14" width="212" height="142" fill="#f2c27b"/><circle cx="80" cy="70" r="26" fill="#fff6cf"/><path d="M14 156 l70 -60 l50 40 l40 -30 l52 50z" fill="#8bb174"/></g>
 <g transform="translate(990 760)"><rect x="-6" y="120" width="12" height="560" fill="#3d3d3d"/><path d="M-70 120 h140 l-30 -120 h-80z" fill="#f4d58d"/><ellipse cx="0" cy="680" rx="60" ry="14" fill="#3d3d3d"/></g>
 <g transform="translate(70 1180)"><rect x="-40" y="120" width="80" height="110" rx="12" fill="#c76b8a"/><path d="M0 120 q-60 -90 -20 -150 q10 60 20 150 q10 -90 40 -140 q20 70 -40 140z" fill="#4f8a5b"/></g>
 <rect x="170" y="1000" width="740" height="330" rx="56" fill="#5f7fa3"/>
 <rect x="110" y="1150" width="120" height="330" rx="44" fill="#56769a"/><rect x="850" y="1150" width="120" height="330" rx="44" fill="#56769a"/>
 <rect x="150" y="1300" width="780" height="120" rx="30" fill="#6d8fb5"/><rect x="150" y="1400" width="780" height="80" rx="20" fill="#4f6b8c"/>
 <rect x="190" y="1480" width="26" height="40" fill="#3d2b20"/><rect x="864" y="1480" width="26" height="40" fill="#3d2b20"/>
 <g transform="translate(540 830) scale(1.45)">${lucia("ls",{brazo:"pulgar"})}</g>
 <g id="ondas" opacity="0" stroke="#17162b" stroke-width="7" fill="none" stroke-linecap="round"><path d="M640 1150 q24 30 0 60 M664 1136 q36 44 0 88"/><path d="M546 1150 q-24 30 0 60 M522 1136 q-36 44 0 88"/></g>
 <g id="sNoti" opacity="0" transform="translate(540 630)"><rect x="-330" y="-80" width="660" height="160" rx="34" fill="#fff" stroke="#1f8a4c" stroke-width="8"/>
  <text x="0" y="-12" text-anchor="middle" font-family="I" font-weight="800" font-size="46" fill="#1f8a4c">⏰ Recordatorio</text>
  <text x="0" y="44" text-anchor="middle" font-family="I" font-size="40" fill="#222">Tu cita es mañana a las 17:00</text></g>
 <g id="sCheck" opacity="0" transform="translate(860 560)"><circle r="62" fill="#1f8a4c"/><path d="M-28 2 l20 22 l38 -44" stroke="#fff" stroke-width="16" fill="none" stroke-linecap="round" stroke-linejoin="round"/></g>
</svg>`;

$("cSplit").innerHTML=`<svg viewBox="0 0 1080 1920">
 <rect width="1080" height="1100" fill="#f1e4e6"/><rect y="1100" width="1080" height="70" fill="#b08f86"/><rect y="1092" width="1080" height="10" fill="#7d5f57"/>
 <g transform="translate(220 640)"><circle r="96" fill="#fff" stroke="#5b3a4a" stroke-width="14"/><rect id="spH" x="-7" y="-52" width="14" height="58" rx="7" fill="#17162b"/><rect id="spM" x="-5" y="-80" width="10" height="86" rx="5" fill="#c76b8a"/><circle r="10" fill="#17162b"/></g>
 <g transform="translate(740 0)"><ellipse cx="0" cy="1098" rx="110" ry="14" fill="#2b2b2b"/><rect x="-16" y="1000" width="32" height="98" fill="#9a9a9a"/>
  <rect x="-110" y="950" width="220" height="56" rx="18" fill="#c76b8a"/><rect x="-130" y="730" width="58" height="250" rx="26" fill="#c76b8a"/><rect x="-80" y="916" width="190" height="16" rx="8" fill="#5b3a4a"/></g>
 <g id="spTela" opacity="0"><text x="820" y="820" font-family="I" font-weight="800" font-size="60" fill="#9a9a9a">z z z</text></g>
 ${martaUse(440,620,.8)}
 <rect y="1166" width="1080" height="12" fill="#fff"/>
 <rect y="1178" width="1080" height="672" fill="#f1e4e6"/><rect y="1850" width="1080" height="70" fill="#b08f86"/><rect y="1842" width="1080" height="10" fill="#7d5f57"/>
 <g transform="translate(720 0)"><rect x="-100" y="1420" width="200" height="270" rx="30" fill="#c76b8a"/>
  <ellipse cx="0" cy="1858" rx="110" ry="14" fill="#2b2b2b"/><rect x="-16" y="1700" width="32" height="158" fill="#9a9a9a"/><rect x="-70" y="1792" width="140" height="14" rx="7" fill="#9a9a9a"/></g>
 <g transform="translate(720 1355) scale(.8)">${lucia("lp",{brazo:"regazo",ropa:"#d6283f"})}</g>
 <rect x="590" y="1640" width="260" height="56" rx="18" fill="#c76b8a"/>
 ${martaUse(400,1370,.8)}
 <g transform="translate(600 1400)"><g id="spTij2"><circle cx="-14" cy="20" r="12" fill="none" stroke="#5b3a4a" stroke-width="6"/><circle cx="14" cy="20" r="12" fill="none" stroke="#5b3a4a" stroke-width="6"/><path d="M-8 10 L18 -40 M8 10 L-18 -40" stroke="#9a9a9a" stroke-width="7" stroke-linecap="round"/></g></g>
</svg>`;

$("cCama").innerHTML=`<svg viewBox="0 0 1080 1920">
 <rect width="1080" height="1320" fill="#2a2f55"/><rect y="1320" width="1080" height="600" fill="#3a3550"/><rect y="1310" width="1080" height="14" fill="#221f36"/>
 <g transform="translate(620 360)"><rect width="380" height="400" rx="14" fill="#d9d4ef"/><rect x="18" y="18" width="344" height="364" fill="#0d1238"/>
  <circle cx="250" cy="120" r="54" fill="#fff6cf"/><circle cx="226" cy="108" r="54" fill="#0d1238"/>
  <g fill="#fff"><circle cx="80" cy="80" r="5"/><circle cx="140" cy="200" r="4"/><circle cx="300" cy="280" r="5"/><circle cx="90" cy="300" r="4"/></g><rect x="182" y="18" width="14" height="364" fill="#d9d4ef"/></g>
 <rect x="0" y="880" width="70" height="560" rx="14" fill="#6b4e3d"/>
 <rect x="0" y="1250" width="760" height="150" rx="40" fill="#efeaf7"/><path d="M0 1280 h700 q60 0 60 60 v60 h-760z" fill="#8e7cc3"/>
 <rect x="0" y="1400" width="760" height="60" fill="#6b4e3d"/>
 <rect x="20" y="1190" width="220" height="80" rx="40" fill="#fff"/>
 <g transform="translate(900 1210)"><rect x="-120" y="0" width="240" height="250" rx="14" fill="#6b4e3d"/><rect x="-100" y="-46" width="150" height="50" rx="10" fill="#17162b"/>
  <text x="-25" y="-9" text-anchor="middle" font-family="I" font-weight="800" font-size="34" fill="#9ff0c2">23:47</text></g>
 <g id="cLuz"><circle cx="1010" cy="1080" r="160" fill="#ffe8a8" opacity=".18"/><path d="M970 1150 h80 l-16 -70 h-48z" fill="#f4d58d"/><rect x="1004" y="1150" width="12" height="60" fill="#3d3d3d"/></g>
 <g transform="translate(330 830) scale(1.45)">${lucia("lc",{ropa:"#8fa6d8",pant:"#7b8fc4",zap:"#f08aa6"})}</g>
</svg>`;

// ---------- cámara del mundo (salón y calle) ----------
const CAJAS={};
function medir(){const m=$("mundo");m.style.transform="none";$("fuera").setAttribute("transform","translate(3060 770)");
 for(const id of ["marta","fuera","cartel"]){const r=$(id).getBoundingClientRect();CAJAS[id]={x:r.left+r.width/2,y:r.top+r.height/2,w:r.width,h:r.height}}}
function plano(c,llenar,sy){const z=1080*llenar/c.w;return [c.x,c.y-(sy-960)/z,z]}
let P=null;
function planos(){medir();const d=CAJAS.marta,c=CAJAS.cartel,f=CAJAS.fuera;
 const CERCA=plano({x:d.x+10,y:d.y-40,w:720},1,1080);
 return {CERCA, CERCA_Z:[CERCA[0]+170,CERCA[1]-10,CERCA[2]*1.18], AGOB:plano({x:d.x+40,y:d.y-130,w:600},1,1060),
  FACH:plano({x:c.x+185,y:c.y+250,w:860},1,1040), CALLE:plano({x:f.x+40,y:f.y-60,w:900},1,1120)};}
function pon(cam){$("mundo").style.transform=`translate(${540-cam[0]*cam[2]}px,${960-cam[1]*cam[2]}px) scale(${cam[2]})`}
const mezcla=(A,B,f)=>A.map((a,i)=>a+(B[i]-a)*f);
const dz=(c,k)=>[c[0],c[1],c[2]*k];

// ---------- planos (cortes) ----------
const tC=W(4).find(w=>/^Comenta/.test(w[1]))[0]-.05;
const K=1.15; // voz a velocidad normal (antes ×1,15): todos los cortes más largos para que dé tiempo a verlo
const CORTES=[0,1.9*K,3.3*K,F[1][0]-.02,6.4*K,7.6*K,F[2][0]-.02,11.2*K,F[3][0]-.02,15.0*K,F[4][0]-.02];
const PUNCH=[TW("recordatorio"),TW("cierre"),TW("cualquier"),TW("demo")];
function plano_de(t){let i=0;while(i<CORTES.length-1&&t>=CORTES[i+1])i++;return i}
window.render=function(t){
 if(!P)P=planos();
 caption(t);if(t<TW("haría")-.02)$("cap").innerHTML="";
 const S=plano_de(t), t0=CORTES[S], t1=CORTES[S+1]||22.5, u=cl((t-t0)/(t1-t0));
 // qué se ve
 const capa={3:"cSofa",4:"cSofa",5:"cSplit",9:"cCama"}[S];
 ["cSofa","cSplit","cCama"].forEach(id=>$(id).style.display=id===capa?"block":"none");
 $("etq1").style.display=$("etq2").style.display=S===5?"block":"none";
 // golpe de zoom en las palabras clave
 let pz=1;PUNCH.forEach(p=>{if(t>p-.05&&t<p+.6)pz+=.13*Math.exp(-(t-p)*5)*cl((t-p+.05)/.05)});
 $("vp").style.transform=`scale(${pz})`;if(capa)$(capa).style.transform=`scale(${pz*(1+.04*u)})`;
 // destello corto en cada corte
 let fl=0;CORTES.slice(1).forEach(c=>{if(t>=c&&t<c+.14)fl=.35*(1-(t-c)/.14)});$("flash").style.opacity=fl;
 // gancho y tarjeta de consejo con barra 1/3
 $("gancho").style.opacity=t<F[1][0]-.1?1:0;
 let k=0;for(let i=1;i<=3;i++)if(t>F[i][0]-.15&&t<F[i][1]+.3)k=i;
 const TIPS=[null,["1","Recordatorio antes de la cita"],["2","Avisa de tus días de cierre"],["3","Cita a cualquier hora"]];
 if(k){$("tipN").textContent=TIPS[k][0];$("tipT").textContent=TIPS[k][1];const v=cl((t-F[k][0]+.15)/.45);
  $("tip").style.opacity=cl(v*3);$("tip").style.transform=`translateX(${(1-ease(v))*-160}px) scale(${1+Math.sin(v*Math.PI*2.5)*.12*(1-v)})`;
  $("tipN").style.transform=`rotate(${(1-ease(v))*-90}deg)`;
  $("prog").style.opacity=1;[...$("prog").children].forEach((e,i)=>e.className=i<k?"on":"");}
 else{$("tip").style.opacity=0;$("prog").style.opacity=0}

 // ===== MUNDO: estado de los personajes =====
 const feliz=t>F[4][0];
 $("mcuerpo").setAttribute("transform",`translate(0 ${Math.sin(t*2.2)*2})`);$("mcab").setAttribute("transform",`translate(0 ${Math.sin(t*2.2)*3})`);
 const agob=S===2;
 $("mboca").setAttribute("d",feliz?"M20 198 q16 14 32 0":agob?"M24 208 q12 -10 24 0":"M22 202 q14 4 28 0");
 $("mceja").setAttribute("d",feliz?"M10 144 q10 -6 20 -2 M40 142 q10 -4 20 2":agob?"M10 140 l20 8 M40 148 l20 -8":"M10 146 l20 -2 M40 144 l20 2");
 const blM=[2.1*K,8.4*K,15.3*K].some(b=>t>b&&t<b+.14);$("mojos").setAttribute("transform",blM||feliz?"translate(0 84) scale(1 .5)":"");
 $("mpant").setAttribute("fill",feliz?"#8ff0b0":"#ffd6d6");
 $("mbrazo").setAttribute("transform",agob?`rotate(${-150*ease((t-t0)/.3)} 70 286)`:"");
 ["sPerd","sNo","rebob","bocaF"].forEach(id=>{const e=$(id);if(e){e.style.opacity=0;e.setAttribute&&e.setAttribute("opacity",0)}});
 $("aguM").setAttribute("transform",`rotate(${60+t*8})`);$("aguH").setAttribute("transform","rotate(300)");
 // S1: sube la persiana y se encienden las luces
 const pv=ease((t-.15)/.75);$("persiana").style.transform=`translateY(${-1920*pv}px)`;$("persiana").style.display=t<1?"block":"none";
 const luz=t<.95?.6:t<1.05?.0:t<1.12?.45:t<1.3?.15*(1-(t-1.12)/.18):0;$("oscuro").style.opacity=S===0?luz:0;
 // S2: agenda con huecos libres
 const ag=S===1?sal((t-t0)/.35):0;$("agenda").style.opacity=S===1?cl((t-t0)/.15):0;$("agenda").style.transform=`scale(${.6+.4*ag})`;
 [...$("agenda").querySelectorAll(".f")].forEach((e,i)=>{const a=cl((t-t0-.25-i*.45)/.15);e.style.opacity=a;e.style.transform=`translateX(${(1-a)*60}px)`});
 // S3: reloj de arena que gira
 $("arena").style.opacity=S===2?cl((t-t0)/.15):0;$("arena").style.transform=`rotate(${S===2?180*ease((t-t0-.4)/.4):0}deg) scale(${S===2?sal((t-t0)/.3):0})`;
 // S7-S9: calle — persiana que baja, cartel que cae, Lucía que llega, ficha del mapa, se hace de noche
 const baja=ease((t-F[2][0]-.05)/.6);const h=S>=6?730*baja:0;
 $("pers2r").setAttribute("height",h);$("pers2b").setAttribute("y",560+h-20);$("escap").setAttribute("opacity",h>=729?0:1);
 const cae=cl((t-F[2][0]-.7)/.45);const cy=S>=6?-520*(1-sal(cae)):0;const crot=S>=6?(1-cae)*-200:0;
 const lat=(t>TW("cierre")-.05&&t<TW("cierre")+.7)?1+.08*Math.sin((t-TW("cierre"))*14)*Math.exp(-(t-TW("cierre"))*3):1;
 $("cartel").setAttribute("transform",`translate(2875 ${690+cy}) rotate(${crot}) scale(${lat}) translate(-2875 -690)`);
 $("cartel").setAttribute("opacity",S===6&&cae<=0?0:1);
 const lx=S<7?3900:3700-640*ease((t-CORTES[7])/.9);const paso=S===7&&t<CORTES[7]+.9?Math.abs(Math.sin(t*12))*-10:0;
 $("fuera").setAttribute("transform",`translate(${lx} ${770+paso})`);
 const asiente=t>12.95*K&&t<12.95*K+.55?Math.sin((t-12.95*K)*18)*6:0;$("lcab").setAttribute("transform",`translate(0 ${Math.sin(t*2.4)*3+asiente})`);
 const contenta=t>12.9*K;$("lboca").setAttribute("d",contenta?"M-16 96 q16 14 32 0":"M-14 100 q14 8 28 0");$("lceja").setAttribute("d","M-36 38 l20 -2 M12 36 l20 2");$("lojos").setAttribute("transform","");
 const mp=S===7?sal((t-12.25*K)/.35):S===8?1-ease((t-t0)/.25):0;$("mapa").style.opacity=cl(mp*2);$("mapa").style.transform=`scale(${Math.max(0,mp)})`;
 const no=S===8?ease((t-t0-.05)/.5):0;$("noche").style.opacity=no*.62;$("luna").style.opacity=no;$("luna").style.transform=`translateY(${(1-no)*120}px)`;
 document.querySelectorAll("#luces circle").forEach((c,i)=>c.setAttribute("opacity",S===8?(Math.floor(t*6+i)%2?1:.4):1));
 const ch=S===8?cl((t-t0-.35)/.15):0;$("chip").style.opacity=ch;$("chip").style.transform=`scale(${.5+.5*sal((t-t0-.35)/.3)})`;
 {const m=Math.round(20*60+(23*60+47-20*60)*ease((t-t0-.4)/.8));$("chip").textContent=`${String(Math.floor(m/60)).padStart(2,"0")}:${String(m%60).padStart(2,"0")}`;}
 // S11: amanece, nueva cita para Marta y corazones
 $("sol").style.opacity=S===10?cl((t-t0)/.4):0;
 const r1=false, fin=S===10||t>F[4][0];
 const vb=fin?Math.max(0,1-(t-F[4][0]-.2)/.7)+Math.max(0,1-Math.abs(t-TW("demo")-.3)/.4)*(t>TW("demo")?1:0):0;
 $("notiA").textContent="✓ Nueva cita";$("notiB").textContent="Lucía · martes 29, 17:00";
 $("notiOk").setAttribute("transform",`translate(1190 715) rotate(${vb*5*Math.sin(t*70)}) scale(${1+.08*vb})`);
 $("notiOk").setAttribute("opacity",fin?ease((t-F[4][0]-.2)/.3):0);
 [["cor1",170,.0],["cor2",860,.25],["cor3",250,.5]].forEach(([id,x,d])=>{let a=t-F[4][0]-.5-d;if(a>1.6)a=(a-1.6)%1.6;const e=$(id);
  if(S===10&&t-F[4][0]-.5-d>0){e.style.opacity=cl(a/.2)*cl((1.3-a)/.3);e.style.left=x+"px";e.style.top=(1250-a*260)+"px";e.style.transform=`scale(${.6+.5*sal(a/.3)}) rotate(${Math.sin(a*6)*12}deg)`}else e.style.opacity=0});

 // cámara del mundo según el plano
 const Pm={0:[P.CERCA,dz(P.CERCA,1.05)],1:[P.CERCA_Z,dz(P.CERCA_Z,1.06)],2:[P.AGOB,dz(P.AGOB,1.08)],6:[P.FACH,dz(P.FACH,1.06)],7:[P.CALLE,dz(P.CALLE,1.05)],8:[P.CALLE,dz(P.CALLE,.97)],10:[P.CERCA,dz(P.CERCA,1.08)]}[S];
 if(Pm){const c=mezcla(Pm[0],Pm[1],ease(u));c[0]+=Math.sin(t*1.3)*3;c[1]+=Math.sin(t*1.7+1)*3;pon(c)}

 // ===== SOFÁ (S4-S5) =====
 if(S===3||S===4){const a=t-F[1][0];
  const vib=S===3&&a>.5&&a<1.4;$("lstel").setAttribute("transform",`translate(${40+(vib?Math.sin(t*90)*4:0)} 262) rotate(${vib?Math.sin(t*70)*6:0})`);
  $("ondas").setAttribute("opacity",vib&&Math.floor(t*8)%2?1:0);
  $("lspan").setAttribute("fill",a>.5?"#9ff0c2":"#9fb9e0");
  const n=S===3?sal((a-.6)/.35):1;$("sNoti").setAttribute("opacity",cl(n*2));$("sNoti").setAttribute("transform",`translate(540 630) scale(${Math.max(0,n)})`);
  const pul=S===4;$("lspul").style.display=pul?"block":"none";$("lsmov").style.display=pul?"none":"block";
  const ck=S===4?sal((t-t0-.25)/.35):0;$("sCheck").setAttribute("opacity",cl(ck*2));$("sCheck").setAttribute("transform",`translate(860 560) scale(${Math.max(0,ck)})`);
  $("lsboca").setAttribute("d",a>1?"M-16 96 q16 14 32 0":"M-14 100 q14 8 28 0");
  $("lscab").setAttribute("transform",`translate(0 ${Math.sin(t*2.4)*3}) rotate(${S===4?Math.sin((t-t0)*10)*3*Math.exp(-(t-t0)*2):0} 0 60)`);}
 // ===== PANTALLA PARTIDA (S6) =====
 if(S===5){const a=t-t0;
  $("spM").setAttribute("transform",`rotate(${a*900})`);$("spH").setAttribute("transform",`rotate(${a*75})`);
  $("spTela").setAttribute("opacity",Math.floor(t*3)%2?1:.4);
  $("spTij2").setAttribute("transform",`rotate(${Math.sin(t*22)*14})`);
  $("lpboca").setAttribute("d","M-16 96 q16 14 32 0");}
 // ===== CAMA (S10): pide cita a las 23:47 =====
 const zc=F[4][0]-.05;const enCama=S===9;
 const mv=enCama?ease((t-t0-.05)/.3):0;
 $("movil").style.opacity=mv;$("movil").style.transform=`translate(250px,${170+(1-mv)*260}px) scale(.5) rotate(3deg)`;dedo(0,0,0);
 const ta=t0+.45, tb=ta+.8;
 if(!enCama||t<tb+.45)pan("pHoras");else pan("pRes");
 if(enCama&&t>ta-.5&&t<tb+.45){toque(t,ta,67*2,349*2);toque(t,tb,69*2,573*2)}
 $("horasSel").style.opacity=t>tb+.05?1:0;
 sello("sOk",t,enCama?tb+.6:99,zc);
 if(enCama){$("lcboca").setAttribute("d",t>tb+.6?"M-16 96 q16 14 32 0":"M-14 100 q14 8 28 0");$("lccab").setAttribute("transform",`translate(0 ${Math.sin(t*2.4)*3}) rotate(8 0 60)`);
  $("cLuz").setAttribute("opacity",.85+.15*Math.sin(t*9));}
 // cierre: CITA solo aquí
 const fo=t>tC?ease((t-tC)/.4):0;$("cta").style.opacity=fo;$("cta").style.transform=`translateY(${(1-fo)*200}px)`;
 $("yoT").style.transform=`scale(${1+.05*Math.sin(t*6)})`;if(t>tC)$("cap").innerHTML="";
 const c=Math.floor(Math.max(0,(t-tC-.5)/.13));$("teclea").textContent="CITA".slice(0,Math.min(4,c))+(Math.floor(t*2)%2?"|":" ");
};
function pan(id){document.querySelectorAll("#movil .pan").forEach(e=>e.classList.toggle("on",e.id===id))}
const KX=652/780;
function dedo(x,y,o,p){const d=$("dedo");d.style.opacity=o;d.style.left=(x*KX-45)+"px";d.style.top=(y*KX-45)+"px";d.style.transform=p?"scale(.8)":"scale(1)"}
function toque(t,a,x,y){if(t<a-.4||t>a+.45)return;const q=ease((t-a+.4)/.35);dedo(x,y+(1-q)*200,1,t>a&&t<a+.15)}
function sello(id,t,a,b){const s=t>a&&t<b?ease((t-a)/.22):0;$(id).style.opacity=s;$(id).style.transform=`rotate(-7deg) scale(${2.2-1.2*s})`}
