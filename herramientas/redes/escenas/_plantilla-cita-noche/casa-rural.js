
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
