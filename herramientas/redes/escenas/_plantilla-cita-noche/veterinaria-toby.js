
// ===== «Lo cuenta Toby» (veterinaria, 26-12-2026) — narra el perro. Personajes: Toby (perro), Elena (su humana), Javier (veterinario).
//  0 Toby «Hola, soy Toby. Y llevo toda la tarde rascándome.» (salón: Toby en primer término rascándose; Elena en el sofá)
//  1 Toby «Mi humana me mira preocupada… y luego mira el móvil.» (Elena preocupada; en «móvil» saca el móvil)
//  2 Elena «¿Escribo a la clínica? Es domingo… no van a contestar.» (WhatsApp: escribe y borra; «Domingo, 21:40»)
//  3 Toby «Y lo deja. Otra vez.» (el móvil cae boca abajo en la mesa; Toby resopla)
//  4 Toby «Pero esta vez pulsó un botón distinto.» (web: Pide tu cita) · 5 Elena «Consulta… el lunes a las seis… ¡Hecho!» (formulario)
//  6 Toby «Y se quedó tan tranquila. Yo también, la verdad.» (los dos dormidos en el sofá)
//  7 Toby «El lunes, el veterinario ya sabía lo que me pasaba.» (Javier con la agenda: «Se rasca mucho»)
//  8 Javier «Toby, ¿tú eres el que se rasca tanto? A ver esa oreja.» (camilla) · 9 Toby «Me dio un premio. Bueno… dos.» (primer plano con dos huesos)
//  10 CTA MASCOTA
const ELENA={ropa:"#8a5cb8",pant:"#2f3550",zap:"#f2f2f2",pelo:"#5a3a22",piel:"#e7b48f",pendiente:true};
const JAVIER={ropa:"#3f9e6a",pant:"#3f9e6a",zap:"#2b2b3d",pelo:"#2a1a12",piel:"#d9a07a",corto:true,gafas:true};
const SALA_A=salaCasa(`<g transform="translate(640 860) scale(1.25)">${persona("se",conJ(ELENA,{}))}</g><g transform="translate(560 1560) scale(2.3)">${perro("tp",{})}</g>`,"21:38");
const SALA_DORM=salaCasa(`<g transform="translate(560 880) scale(1.5)">${persona("sd",conJ(ELENA,{}))}</g><g transform="translate(820 1250) scale(.95)">${perro("dp",{})}</g>
 <text id="zz" x="700" y="820" font-family="I" font-weight="900" font-size="80" fill="#fff" opacity=".85">z<tspan font-size="60" dy="-34">z</tspan><tspan font-size="44" dy="-28">z</tspan></text>`,"22:15");
const SALA_FIN=salaCasa(`<g transform="translate(560 880) scale(1.5)">${persona("sf",conJ(ELENA,{}))}</g><g transform="translate(830 1250) scale(.95)">${perro("fp",{})}${hueso(-120,-130,1.1)}</g>
 <g transform="translate(780 640)"><rect x="-160" y="-60" width="320" height="96" rx="30" fill="#fff"/><text x="0" y="6" text-anchor="middle" font-family="I" font-weight="900" font-size="40" fill="${COL}">Toby, mejor ✓</text></g>`,null);
$("cCasa").innerHTML=SALA_A;
// plano 1: Elena preocupada (dos versiones de brazo: mirando a Toby / con el móvil)
$("cCara").innerHTML=salaCasa(`<g id="e1a" transform="translate(560 760) scale(2.1)">${persona("ea",conJ(ELENA,{}))}</g><g id="e1b" transform="translate(560 760) scale(2.1)" opacity="0">${persona("eb",conJ(ELENA,{der:"movil"}))}</g>
 <g transform="translate(300 1700) scale(1.3)">${perro("p1",{})}</g>`,null);
// plano 3: el móvil cae en la mesa y Toby resopla
$("cCalle").innerHTML=`<svg viewBox="0 0 1080 1920"><rect width="1080" height="1920" fill="#3a3252"/><rect y="1100" width="1080" height="820" fill="#5a4a3e"/>
 <rect x="80" y="980" width="920" height="60" rx="18" fill="#8a6a4e"/><rect x="120" y="1040" width="40" height="400" fill="#6b4f38"/><rect x="920" y="1040" width="40" height="400" fill="#6b4f38"/>
 <g transform="translate(260 900)"><rect x="-40" y="-60" width="80" height="80" rx="14" fill="#e8e0c8"/><path d="M40 -40 q30 0 30 25 q0 25 -30 25" stroke="#e8e0c8" stroke-width="12" fill="none"/></g>
 <g id="m3" transform="translate(560 940)"><rect x="-100" y="-30" width="200" height="50" rx="14" fill="#17162b"/></g>
 <g transform="translate(720 1560) scale(3)">${perro("p3",{})}</g>
 <g id="uff" font-family="I" font-weight="900" fill="#fff"><rect x="150" y="1190" width="260" height="120" rx="40" fill="#fff"/><path d="M360 1300 l40 40 l0 -50z" fill="#fff"/><text x="280" y="1272" text-anchor="middle" font-size="70" fill="#2b2b3d">uff…</text></g></svg>`;
$("cFondo").innerHTML=`<svg viewBox="0 0 1080 1920"><defs><linearGradient id="nf" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#141b33"/><stop offset="1" stop-color="#2c3963"/></linearGradient></defs>
 <rect width="1080" height="1920" fill="url(#nf)"/>${estrellas(60)}<circle cx="900" cy="250" r="90" fill="#f4e7b5"/><circle cx="940" cy="220" r="90" fill="#141b33"/></svg>`;
const CLIN_A=`<svg viewBox="0 0 1080 1920">${fondoNegocio(false)}<g transform="translate(300 1080) scale(1.45)">${persona("lu",conJ(JAVIER,{pie:true,der:"tablet"}))}</g></svg>`;
const CLIN_B=`<svg viewBox="0 0 1080 1920">${fondoNegocio(true)}<g transform="translate(830 1160)"><rect x="-240" y="0" width="480" height="36" rx="10" fill="#b9c3cd"/><rect x="-20" y="36" width="40" height="230" fill="#8a95a3"/><ellipse cx="0" cy="270" rx="140" ry="24" fill="#8a95a3"/>
  <g transform="translate(0 -40) scale(1.1)">${perro("np",{})}</g></g>
 <g transform="translate(190 900) scale(1.3)">${persona("cl",conJ(ELENA,{pie:true,der:"cadera",izq:"cadera"}))}</g>
 <g transform="translate(470 900) scale(1.3)">${persona("ld",conJ(JAVIER,{pie:true,der:"toca",izq:"regazo"}))}</g></svg>`;
const PREMIO=`<svg viewBox="0 0 1080 1920"><rect width="1080" height="1920" fill="#e3f2ea"/><rect y="1350" width="1080" height="570" fill="#c6d9cd"/>
 <g transform="translate(680 1180) scale(3)">${perro("pz",{})}</g>${hueso(250,1520,1.6,"h1")}${hueso(250,1680,1.6,"h2")}</svg>`;
// ---------- planos ----------
const CORTES=[0,fr(1),fr(2),fr(3),fr(4),fr(5),fr(6),fr(7),fr(8),fr(9),fr(10)];
const TAP=["consulta","lunes","seis","hecho"].map(k=>TW(k,F[5][0]));
const tC=TW("tienes",F[10][0])-.05;
const tMovil=TW("móvil",F[1][0]), tNo=TW("no",F[2][0]+.3), tDom=TW("domingo",F[2][0]), tDos=TW("dos",F[9][0]), tPremio=TW("premio",F[9][0]), tOreja=TW("oreja",F[8][0]);
const PUNCH=[TW("rascándome",F[0][0]),tMovil,tDom,TW("vez",F[3][0]),TW("distinto",F[4][0]),TAP[3],TW("verdad",F[6][0]),TW("pasaba",F[7][0]),tOreja,tDos,TW("mascota",F[10][0])];
const planoDe=t=>{let i=0;while(i<CORTES.length-1&&t>=CORTES[i+1])i++;return i};
let casaModo=null, clinModo=null;
window.render=function(t){
 const S=planoDe(t),t0=CORTES[S],t1=CORTES[S+1]||t0+4,u=cl((t-t0)/(t1-t0)),a=t-t0;
 caption(t);if(S===0||S===10&&t>tC)$("cap").innerHTML="";$("cap").style.top=S===0?"370px":"256px";
 const cm={0:"A",6:"D",10:"F"}[S];if(cm&&casaModo!==cm){$("cCasa").innerHTML={A:SALA_A,D:SALA_DORM,F:SALA_FIN}[cm];casaModo=cm}
 const km={7:"A",8:"B",9:"P"}[S];if(km&&clinModo!==km){$("cClin").innerHTML={A:CLIN_A,B:CLIN_B,P:PREMIO}[km];clinModo=km}
 const capa={0:"cCasa",1:"cCara",2:"cFondo",3:"cCalle",4:"cFondo",5:"cFondo",6:"cCasa",7:"cClin",8:"cClin",9:"cClin",10:"cCasa"}[S];
 ["cCasa","cCara","cCalle","cFondo","cClin","cCoche"].forEach(id=>pon(id,id===capa));
 pon("wa",S===2);pon("web",S===4||S===5);pon("agendaL",S===7);
 let pz=1;PUNCH.forEach(p=>{if(p&&t>p-.05&&t<p+.6)pz+=.12*Math.exp(-(t-p)*5)*cl((t-p+.05)/.05)});
 const larga=(t1-t0)>3.6, sub=larga&&u>.5;
 const zoomBase=({0:1.06,1:1,3:1,6:1.08,7:1.02,8:1.02,9:1,10:1.04}[S]||1)*(sub&&[0,1,6,8,9,10].includes(S)?1.2:1);
 const desp=sub?({0:"translate(40px,-120px)",6:"translate(-40px,-40px)",8:"translate(80px,-40px)",9:"translate(-60px,-80px)",1:"translate(0,-60px)"}[S]||""):"";
 $(capa).style.transform=`scale(${pz*(zoomBase+.04*u)}) ${desp}`;
 ["wa","web"].forEach(id=>$(id).style.transform=`scale(${pz})`);$("dedo").style.opacity=0;
 let fl=0;if(larga&&u>=.5&&u<.5+.14/(t1-t0))fl=.25;CORTES.slice(1).forEach(c=>{if(t>=c&&t<c+.14)fl=.35*(1-(t-c)/.14)});$("flash").style.opacity=fl;
 $("gancho").style.opacity=S===0?1:0;$("gancho").style.transform=`scale(${1+.08*(1-ease(t/.35))})`;
 if(capa==="cCasa"||capa==="cCara")luces(t);
 if(S===0){rasca("tp",t,!habla(t,"toby")||Math.sin(t*1.3)>0);bocaPerro("tp",t,"toby");boca("se",t,"elena",BOCA_MAL);at("seceja","d",CEJA_MAL);at("secab","transform",`rotate(${8+Math.sin(t*2)*3} 0 60)`);}
 if(S===1){const m=t>=tMovil-.1;at("e1a","opacity",m?0:1);at("e1b","opacity",m?1:0);["ea","eb"].forEach(p=>{at(p+"boca","d",BOCA_MAL);at(p+"ceja","d",CEJA_MAL);at(p+"cab","transform",`rotate(${10+Math.sin(t*2)*3} 0 60)`)});
  rasca("p1",t,true);bocaPerro("p1",t,"toby");}
 if(S===2){$("wa").style.transform=`scale(${pz}) translateY(${(1-ease(a/.25))*300}px)`;const txt=C.textoWA;const tB=Math.max(.9,tNo-t0);
  const n=a<tB?Math.min(txt.length,Math.floor(Math.max(0,a-.2)/.045)):Math.max(0,txt.length-Math.floor((a-tB-.15)/.025));
  $("waInT").textContent=txt.slice(0,Math.min(txt.length,n));$("waCur").style.opacity=Math.floor(t*3)%2;
  const r=t>tDom-.05?sal((t-tDom+.05)/.3):0;$("reloj").textContent="🌙 Domingo, 21:40";$("reloj").style.opacity=cl(r*2);$("reloj").style.transform=`scale(${Math.max(0,r)})`;}
 else $("reloj").style.opacity=0;
 if(S===3){const c=ease(a/.4);at("m3","transform",`translate(560 ${700+240*c}) rotate(${(1-c)*-25})`);bocaPerro("p3",t,"toby");at("p3cab","transform",`translate(-110 -50) rotate(${-6+Math.sin(t*2)*2})`);
  const v=TW("vez",F[3][0]);at("uff","opacity",t>=v?cl((t-v)/.2):0);}
 webFlujo(t,S,a,pz,4,5,CORTES,TAP,"se rasca mucho");
 if(S===6){ojosPerro("dp",true);at("sdojos","transform","translate(0 30) scale(1 .15)");at("sdboca","d",BOCA_FELIZ);at("sdcab","transform",`rotate(${14+Math.sin(t*1.2)*2} 0 60)`);
  bocaPerro("dp",t,"toby");at("zz","transform",`translate(0 ${-((t*40)%60)})`);at("dpcola","transform",`rotate(${Math.sin(t*2)*6} 70 -10)`);}
 if(S===7){boca("lu",t,"javier",BOCA_FELIZ);at("lucab","transform",`rotate(${Math.sin(t*1.5)*3} 0 60)`);
  $("agendaL").style.transform=`translateY(${(1-ease(a/.35))*200}px) scale(${pz})`;$("agendaL").style.opacity=cl(sal(a/.35)*2);$("agM").style.background=Math.floor(t*2.5)%2&&a<1.6?"#ffe58a":"#fff6d6";}
 if(S===8){boca("ld",t,"javier",BOCA_FELIZ);boca("cl",t,"elena",BOCA_FELIZ);at("ldcab","transform",`rotate(${Math.sin(t*2)*3} 0 60)`);
  rasca("np",t,false);at("npcab","transform",`translate(-110 -50) rotate(${t>=tOreja?-10+Math.sin(t*8)*3:Math.sin(t*2)*3})`);bocaPerro("np",t,"toby");}
 if(S===9){bocaPerro("pz",t,"toby");at("pzcola","transform",`rotate(${Math.sin(t*16)*18} 70 -10)`);
  const h1=t>=tPremio-.1?sal((t-tPremio+.1)/.3):0, h2=t>=tDos-.1?sal((t-tDos+.1)/.3):0;
  at("h1","transform",`translate(250 1520) scale(${1.6*Math.max(0,h1)}) rotate(-10)`);at("h2","transform",`translate(320 1680) scale(${1.6*Math.max(0,h2)}) rotate(12)`);}
 if(S===10){boca("sf",t,"elena",BOCA_FELIZ);at("sfcab","transform",`rotate(${Math.sin(t*2)*3} 0 60)`);at("fpcola","transform",`rotate(${Math.sin(t*14)*16} 70 -10)`);}
 ctaFin(t,tC);
};
