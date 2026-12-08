// Gimnasio · DOS NEGOCIOS EN LA MISMA CALLE (8-12-2026). Frases: 0 narrador (pregunta) · 1 Raúl · 2 clienta · 3 narrador (web) · 4 narrador (aviso) · 5 Raúl · 6 cierre
const $=id=>document.getElementById(id);
const ease=x=>{x=Math.min(1,Math.max(0,x));return x<.5?4*x*x*x:1-Math.pow(-2*x+2,3)/2};
const F=window.FRASES, PW=window.PALABRAS;
const W=k=>PW.filter(w=>w[2]===k);
const WT=(k,i)=>{const w=W(k);return w[Math.max(0,Math.min(i<0?w.length+i:i,w.length-1))][0]};
const COLQ={raul:"#e53935",clienta:"#8e44ad"}, NOMQ={raul:"Raúl",clienta:"Clienta"};
const COL=["#e76f51","#3d5a80","#f4a261","#16a085","#c0392b","#8e44ad"],PIEL=["#e0a77a","#c68b59","#f1c27d","#8d5524"],PELO=["#2b1d14","#5a2a14","#7a4b2a","#17162b","#b0703a"];
// socios con cara, pelo y manos (regla 9)
function socio(x,y,i,cls){const s=.8;return `<g class="${cls}" data-x="${x}" data-y="${y}" data-i="${i}" transform="translate(${x} ${y}) scale(${s})">
 ${i%2?`<path d="M-46 6 q-4 -60 46 -60 q50 0 46 60 l2 56 q-12 10 -22 0 l-2 -48 h-48 l-2 48 q-10 10 -22 0z" fill="${PELO[i%5]}"/>`:""}
 <rect x="-40" y="42" width="80" height="170" rx="30" fill="${COL[i%6]}"/>
 <g class="br" style="transform-origin:0 70px"><path d="M-34 70 q-40 -40 -30 -110" stroke="${COL[i%6]}" stroke-width="22" fill="none" stroke-linecap="round"/><circle cx="-64" cy="-42" r="13" fill="${PIEL[i%4]}"/>
  <path d="M34 70 q40 -40 30 -110" stroke="${COL[i%6]}" stroke-width="22" fill="none" stroke-linecap="round"/><circle cx="64" cy="-42" r="13" fill="${PIEL[i%4]}"/></g>
 <circle cx="0" cy="0" r="42" fill="${PIEL[i%4]}"/>
 <path d="M-44 -4 q2 -50 44 -52 q42 2 44 52 q-20 -26 -44 -28 q-24 2 -44 28z" fill="${PELO[i%5]}"/>
 <circle cx="-14" cy="4" r="5" fill="#17162b"/><circle cx="14" cy="4" r="5" fill="#17162b"/><path d="M-9 22 q9 7 18 0" stroke="#5a2a14" stroke-width="4" fill="none" stroke-linecap="round"/></g>`}
$("sociosA").innerHTML=socio(110,1150,0,"sA")+socio(190,1170,1,"sA");
$("sociosB").innerHTML=[640,730,820].map((x,i)=>socio(x,1150+(i%2)*18,i+2,"sB")).join("")+`<g id="nuevo" opacity="0">${socio(690,1290,5,"sB2")}</g>`;
// subtítulos con quién habla
const TROZOS=[];{let cur=[];PW.forEach(w=>{if(cur.length&&(cur.length>=6||w[2]!==cur[cur.length-1][2])){TROZOS.push(cur);cur=[]}
 cur.push(w);if(/[.,…?:!]$/.test(w[1])&&cur.length>=2){TROZOS.push(cur);cur=[]}});if(cur.length)TROZOS.push(cur);}
function caption(t){let k=-1;for(let i=0;i<TROZOS.length;i++)if(t>=TROZOS[i][0][0])k=i;
 const fin=k>=0?TROZOS[k][TROZOS[k].length-1][0]+1.4:0;
 if(k<0||(t>fin&&(k===TROZOS.length-1||t<TROZOS[k+1][0][0]))){$("cap").innerHTML="";$("quien").style.opacity=0;return}
 const tr=TROZOS[k];const fr=F[tr[0][2]];const key=fr[3]||"";const q=fr[4];const norm=x=>x.replace(/[.,…?¿:¡!]/g,"").toLowerCase();
 const bg=COLQ[q]?COLQ[q]+"e6":"rgba(10,10,30,.55)";
 $("cap").innerHTML=`<div style="display:inline-block;background:${bg};border-radius:30px;padding:14px 16px">`+tr.filter(w=>t>=w[0]).map(w=>{
  const isk=key&&norm(w[1])===norm(key);const a=Math.min(1,(t-w[0])/.12);
  return `<span class="${isk?"k":""}" style="opacity:${a};transform:translateY(${(1-a)*10}px) scale(${isk?1+.12*Math.max(0,1-(t-w[0])*3):1})">${w[1]}</span>`}).join("")+'</div>';
 if(NOMQ[q]){$("quien").innerHTML=`<span style="background:${COLQ[q]}">${NOMQ[q]}</span>`;$("quien").style.opacity=1}else $("quien").style.opacity=0;}
function habla(q,t){for(let k=0;k<F.length;k++)if(F[k][4]===q&&t>F[k][0]&&t<F[k][1])return Math.abs(Math.sin(t*22))>.35;return false}
// cámara [t,cx,cy,z]
const SPLIT=[540,1000,1.0], IZQ=[300,1120,1.7], CLI=[330,1640,1.45], DER=[800,1080,1.6], IZQ2=[360,1100,1.6];
let CAM=null;
function C(){const tC=WT(6,5)-.1;return [[0,...SPLIT],[WT(0,-6),540,1010,1.04],[F[1][0]-.1,...IZQ],[F[1][1],IZQ[0],IZQ[1]-10,1.8],[F[2][0]+.1,...CLI],[WT(2,-5),CLI[0],CLI[1],1.45],
 [F[2][1]+.1,760,1600,1.4],[F[3][0]+.35,...DER],[F[4][1],DER[0]+20,DER[1],1.68],[F[5][0]+.1,...IZQ2],[F[5][1],IZQ2[0]+30,IZQ2[1],1.7],[tC+.3,...SPLIT],[F[6][1]+.6,...SPLIT]]}
function cam(t){if(!CAM)CAM=C();let i=0;while(i<CAM.length-2&&t>CAM[i+1][0])i++;const A=CAM[i],B=CAM[i+1];const f=ease((t-A[0])/Math.max(.01,B[0]-A[0]));
 const cx=A[1]+(B[1]-A[1])*f,cy=A[2]+(B[2]-A[2])*f,z=A[3]+(B[3]-A[3])*f;const sh=window.SHAKE||0;
 $("mundo").style.transform=`translate(${540-cx*z+sh*Math.sin(t*90)*12}px,${960-cy*z+sh*Math.cos(t*77)*9}px) scale(${z})`;}
function pan(id){document.querySelectorAll("#movil .pan").forEach(e=>e.classList.toggle("on",e.id===id))}
const KX=652/780;
function dedo(x,y,o,p){const d=$("dedo");d.style.opacity=o;d.style.left=(x*KX-45)+"px";d.style.top=(y*KX-45)+"px";d.style.transform=p?"scale(.8)":"scale(1)"}
function toque(t,a,x,y){if(t<a-.4||t>a+.45)return;const q=ease((t-a+.4)/.35);dedo(x,y+(1-q)*200,1,t>a&&t<a+.15)}
function sello(id,t,a,z){const v=t>a&&t<z?ease((t-a)/.22):0;$(id).style.opacity=v;$(id).style.transform=`rotate(-7deg) scale(${2.2-1.2*v})`}
window.render=function(t){
 caption(t);
 const tC=WT(6,5)-.1;
 // socios: en el de Raúl hacen sentadillas; en el de enfrente, clase animada
 document.querySelectorAll(".sA,.sB,.sB2").forEach((e,i)=>{const x=+e.dataset.x,y=+e.dataset.y;const b=Math.abs(Math.sin(t*3.2+i*.6))*26;
  e.setAttribute("transform",`translate(${x} ${y+b}) scale(.8)`);const br=e.querySelector(".br");if(br)br.style.transform=`rotate(${Math.sin(t*3.2+i*.6)*10}deg)`});
 // la clienta nueva entra a la clase de enfrente
 $("nuevo").setAttribute("opacity",t>F[3][1]?ease((t-F[3][1])/.4):0);
 $("letreroB").setAttribute("stroke-opacity",Math.sin(t*15)>.9?.4:1);
 // Raúl: dando clase y agobiado con el teléfono; al final, envidia
 const suena=t<F[2][0]+.2, pul=suena&&(t*2.5%1)<.6, envidia=t>F[5][0]-.2&&t<tC+.3;
 $("telA").setAttribute("transform",`translate(${450+(pul?Math.sin(t*90)*4:0)} 1270)`);$("ondasA").setAttribute("opacity",pul?1:0);$("pantA").setAttribute("fill",suena?"#8fd3ff":"#2a2a40");
 const hR=habla("raul",t), agobio=t>WT(0,-6)&&t<F[2][0];
 $("raul").setAttribute("transform",`translate(300 ${1010+Math.abs(Math.sin(t*3.2))*(envidia?0:14)})`);
 $("rbrazoD").style.transform=`rotate(${t>F[1][0]-.2&&t<F[1][1]+.2?-70+Math.sin(t*10)*12:envidia?-20:Math.sin(t*3.2)*-60}deg)`;
 $("rbrazoI").style.transform=`rotate(${envidia?30:Math.sin(t*3.2)*60}deg)`;
 $("rboca").setAttribute("d",hR?"M-14 62 q14 18 28 0 q-14 6 -28 0":agobio?"M-14 70 q14 -10 28 0":envidia?"M-14 68 q14 -6 28 2":"M-14 66 q14 10 28 0");
 $("rcejas").setAttribute("d",agobio?"M-34 20 l22 -6 M12 14 l22 6":envidia?"M-34 14 q11 -8 22 0 M12 14 q11 -8 22 0":"M-34 16 l22 4 M12 20 l22 -4");
 $("rojos").setAttribute("transform",envidia?"translate(10 0)":agobio&&(t*1.2%1)<.5?"translate(8 2)":"");
 $("rcab").setAttribute("transform",envidia?"rotate(8 0 30)":"");
 const gp=agobio?((t%1.2)/1.2):0;$("rgota").setAttribute("opacity",agobio?1-gp:0);$("rgota").setAttribute("transform",`translate(0 ${gp*50})`);
 window.SHAKE=t>F[1][0]&&t<F[1][0]+.35?.5:0;
 // la clienta: llama, se rinde y cruza a la acera de enfrente
 const hC=habla("clienta",t);$("cboca").setAttribute("ry",hC?7:3);
 const anda=t>WT(2,-5)?ease((t-WT(2,-5))/1.6):0;
 $("cli").setAttribute("transform",`translate(${300+anda*470} ${1560-Math.abs(Math.sin(t*9))*anda*(1-anda)*40})`);
 $("cli").setAttribute("opacity",t<F[3][1]+.2?1:0);
 $("cbrazo").style.transform=`rotate(${t>F[1][0]-.3&&t<WT(2,-5)?0:60}deg)`;
 $("ccejas").setAttribute("d",t>F[1][0]&&t<F[2][1]?"M-30 -10 l18 -4 M12 -14 l18 4":"M-30 -14 l18 2 M12 -12 l18 -2");
 sello("sNo",t,WT(2,-4),F[3][0]+.1);
 // la web: móvil pequeño dentro de la escena, 2-3 s, solo la hora y «¡Reservada!» (regla 11)
 const a=F[3][0]+.4,z=F[3][1]+.15;const mv=t>a&&t<z?ease((t-a)/.3)*(1-ease((t-z+.3)/.3)):0;
 $("movil").style.opacity=mv;$("movil").style.transform=`translate(-110px,${110+(1-mv)*260}px) scale(.42) rotate(-3deg)`;dedo(0,0,0);
 const t3=a+.7;if(t<t3+.4){pan("p2");toque(t,t3,170,1348)}else pan("p3");
 $("hsel").style.opacity=t>t3+.05?1:0;
 sello("sOk",t,t3+.55,z);
 // aviso a la entrenadora de enfrente
 const nt=t>F[4][0]-.1&&t<F[5][0]+.2?ease((t-F[4][0]+.1)/.3):0;$("noti").style.opacity=nt;$("noti").style.transform=`translateY(${(1-nt)*-120}px)`;
 $("ebrazo").style.transform=`rotate(${t>F[4][0]&&t<F[5][0]?-60+Math.sin(t*8)*8:Math.sin(t*3.2)*20}deg)`;
 $("ecab").setAttribute("transform",`translate(0 ${Math.sin(t*2.4)*3})`);
 cam(t);
 // cierre en franja; la escena sigue y vuelve al primer plano (pantalla partida)
 const fo=t>tC?ease((t-tC)/.4):0;$("cta").style.opacity=fo;$("cta").style.transform=`translateY(${(1-fo)*200}px)`;
 $("yoT").style.transform=`scale(${1+.05*Math.sin(t*6)})`;if(t>tC){$("cap").innerHTML="";$("quien").style.opacity=0}
 const c=Math.floor(Math.max(0,(t-tC-.5)/.13));$("teclea").textContent="CLASE".slice(0,Math.min(5,c))+(Math.floor(t*2)%2?"|":" ");
 const bl=[2.3,6.4,10.1,14.2,18.3,22.5].some(x=>t>x&&t<x+.14);["rojos","eojos","cojos"].forEach(id=>$(id).style.opacity=bl?.1:1);
};
