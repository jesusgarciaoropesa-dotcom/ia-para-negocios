// Bar · DOS NEGOCIOS EN LA MISMA CALLE, de noche y en Navidad (15-12-2026). Frases: 0 narrador (¿Tienes un bar?) · 1 Toni · 2 clienta · 3 narrador (web) · 4 narrador (aviso) · 5 Toni · 6 cierre (CENA solo aquí)
const $=id=>document.getElementById(id);
const ease=x=>{x=Math.min(1,Math.max(0,x));return x<.5?4*x*x*x:1-Math.pow(-2*x+2,3)/2};
const F=window.FRASES, PW=window.PALABRAS;
const W=k=>PW.filter(w=>w[2]===k);
const WT=(k,i)=>{const w=W(k);return w[Math.max(0,Math.min(i<0?w.length+i:i,w.length-1))][0]};
const COLQ={toni:"#c0392b",clienta:"#7b4fa0"}, NOMQ={toni:"Toni",clienta:"Clienta"};
const COL=["#e76f51","#3d5a80","#f4a261","#16a085","#c0392b","#8e44ad"],PIEL=["#e0a77a","#c68b59","#f1c27d","#8d5524"],PELO=["#2b1d14","#5a2a14","#7a4b2a","#17162b","#b0703a"];
// comensales sentados detrás de la mesa: cara, pelo, manos sobre la mesa y piernas con zapatos por debajo
function comensal(x,i){const c=COL[i%6],p=PIEL[i%4],h=PELO[i%5];return `<g class="com" data-x="${x}" data-i="${i}" transform="translate(${x} 0)">
 <rect x="-28" y="1110" width="56" height="186" rx="8" fill="#8a5a3a"/><rect x="-30" y="1286" width="60" height="14" rx="5" fill="#6b4f3a"/><rect x="-26" y="1300" width="8" height="110" fill="#6b4f3a"/><rect x="18" y="1300" width="8" height="110" fill="#6b4f3a"/>
 <rect x="-18" y="1300" width="15" height="104" rx="6" fill="#3d4a6b"/><rect x="4" y="1300" width="15" height="104" rx="6" fill="#3d4a6b"/>
 <path d="M-22 1400 h22 v12 h-28 q-2 -8 6 -12z M2 1400 h22 q8 4 6 12 h-28z" fill="#1a1a22"/>
 <g class="cs"><rect x="-30" y="1092" width="60" height="110" rx="22" fill="${c}"/>
 <path d="M-26 1120 q-18 40 -6 70 M26 1120 q18 40 6 70" stroke="${c}" stroke-width="16" fill="none" stroke-linecap="round"/><circle cx="-30" cy="1192" r="9" fill="${p}"/><circle cx="30" cy="1192" r="9" fill="${p}"/>
 ${i%2?`<path d="M-34 1060 q-2 -40 34 -40 q36 0 34 40 l2 40 q-10 8 -18 0 l-2 -32 h-32 l-2 32 q-8 8 -18 0z" fill="${h}"/>`:""}
 <circle cx="0" cy="1062" r="30" fill="${p}"/><path d="M-32 1056 q2 -36 32 -38 q30 2 32 38 q-14 -20 -32 -20 q-18 2 -32 20z" fill="${h}"/>
 <circle cx="-10" cy="1064" r="4" fill="#17162b"/><circle cx="10" cy="1064" r="4" fill="#17162b"/><path class="rie" d="M-8 1078 q8 7 16 0" stroke="#5a2a14" stroke-width="3.5" fill="none" stroke-linecap="round"/></g></g>`}
$("comensales").innerHTML=[628,700,772,844].map((x,i)=>comensal(x,i+1)).join("");
// bombillas de la calle
$("luces").innerHTML=Array.from({length:15},(_,i)=>{const x=-150+i*100;const u=((x+200)%740)/740;const y=420+Math.sin(Math.PI*u)*60;return `<circle class="bom" cx="${x}" cy="${y+12}" r="11" fill="${["#f4c542","#d6283f","#2f9e5a"][i%3]}"/>`}).join("");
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
const SPLIT=[540,1010,1.0], IZQ=[290,1160,1.7], CLI=[330,1760,1.4], DER=[810,1110,1.6], IZQ2=[300,1150,1.65];
let CAM=null;
function C(){const tC=F[6][0]-.05;return [[0,...SPLIT],[(F[0][1]-.25),540,1020,1.04],[F[1][0]-.1,...IZQ],[F[1][1],IZQ[0],IZQ[1]-10,1.8],[F[2][0]+.1,...CLI],[WT(2,-6),CLI[0],CLI[1],1.42],
 [F[2][1]+.1,760,1720,1.35],[F[3][0]+.35,...DER],[F[4][1],DER[0]+20,DER[1],1.68],[F[5][0]+.1,...IZQ2],[F[5][1],IZQ2[0]+30,IZQ2[1],1.7],[tC+.3,...SPLIT],[F[6][1]+.6,...SPLIT]]}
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
 const tC=F[6][0]-.05;
 document.querySelectorAll(".bom").forEach((b,i)=>b.setAttribute("opacity",(Math.sin(t*3+i*1.7)>-.3)?1:.35));
 // comensales de La Esquina: charlan y brindan
 document.querySelectorAll(".com").forEach((e,i)=>{const cs=e.querySelector(".cs");cs.setAttribute("transform",`translate(0 ${Math.abs(Math.sin(t*2.6+i*1.3))*-6}) rotate(${Math.sin(t*1.8+i)*3} 0 1200)`);
  e.querySelector(".rie").setAttribute("d",Math.sin(t*5+i*2)>.3?"M-8 1076 q8 10 16 0 q-8 4 -16 0":"M-8 1078 q8 7 16 0")});
 // Toni: con la bandeja y el teléfono sonando en la barra; al final, envidia
 const suena=t<F[2][0]+.2, pul=suena&&(t*2.5%1)<.6, envidia=t>F[5][0]-.2&&t<tC+.3;
 $("telA").setAttribute("transform",`translate(${440+(pul?Math.sin(t*90)*4:0)} 1150)`);$("ondasA").setAttribute("opacity",pul?1:0);$("pantA").setAttribute("fill",suena?"#8fd3ff":"#2a2a40");
 const hT=habla("toni",t), agobio=t>(F[0][1]-.25)&&t<F[2][0];
 const tx=envidia?260:200+Math.sin(t*1.6)*(agobio?40:24);
 $("toni").setAttribute("transform",`translate(${tx} ${990+Math.abs(Math.sin(t*5))*(envidia?0:6)}) scale(.74)`);
 $("tbrazoD").style.transform=`rotate(${t>F[1][0]-.2&&t<F[1][1]+.2?-60+Math.sin(t*10)*12:envidia?-15:0}deg)`;
 $("tboca").setAttribute("d",hT?"M-12 82 q17 18 34 0 q-17 6 -34 0":agobio?"M-12 92 q17 -10 34 0":envidia?"M-12 90 q17 -6 34 2":"M-12 86 q17 8 34 0");
 $("tcejas").setAttribute("d",agobio?"M-32 36 l22 -6 M14 30 l22 6":envidia?"M-32 30 q11 -8 22 0 M14 30 q11 -8 22 0":"M-32 30 l22 6 M14 36 l22 -6");
 $("tojos").setAttribute("transform",envidia?"translate(12 0)":agobio&&(t*1.2%1)<.5?"translate(10 2)":"");
 $("tcab").setAttribute("transform",envidia?"rotate(8 5 50)":"");
 const gp=agobio?((t%1.2)/1.2):0;$("tgota").setAttribute("opacity",agobio?1-gp:0);$("tgota").setAttribute("transform",`translate(0 ${gp*50})`);
 window.SHAKE=t>F[1][0]&&t<F[1][0]+.35?.5:0;
 $("letA").setAttribute("fill-opacity",Math.sin(t*13)>.85?.4:1);
 // la clienta: llama para la cena de Navidad, se rinde y se va hacia La Esquina
 const hC=habla("clienta",t);
 $("cboca").setAttribute("d",hC?"M-14 96 q14 16 28 0 q-14 6 -28 0":t>F[3][0]+1.6?"M-16 96 q16 14 32 0":t>F[1][0]&&t<F[3][0]?"M-14 104 q14 -10 28 0":"M-14 100 q14 8 28 0");
 $("ccejas").setAttribute("d",t>F[1][0]&&t<F[2][1]?"M-36 36 l20 6 M12 42 l20 -6":"M-36 40 l20 2 M12 42 l20 -2");
 const anda=t>WT(2,-6)?ease((t-WT(2,-6))/1.6):0;
 $("cli").setAttribute("transform",`translate(${300+anda*950} ${1560-Math.abs(Math.sin(t*9))*anda*(1-anda)*40}) scale(.74)`);
 $("cpant").setAttribute("fill",t>F[3][0]?"#ffd9b8":"#8fd3ff");
 sello("sNo",t,WT(2,-5),F[3][0]+.1);
 // la web: móvil pequeño dentro de la escena, solo lo justo: cena para 8 → 21:30 → ¡reservada!
 const a=F[3][0]+.35,z=F[3][1]+.15;const mv=t>a&&t<z?ease((t-a)/.3)*(1-ease((t-z+.3)/.3)):0;
 $("movil").style.opacity=mv;$("movil").style.transform=`translate(-150px,${450+(1-mv)*260}px) scale(.44) rotate(-3deg)`;dedo(0,0,0);
 const t2=a+.9,t3=t2+.85;
 if(t<t2-.35){pan("p1");toque(t,t2-.55,380,1000)}else if(t<t3+.4){pan("p2");toque(t,t3,171,548)}else pan("p3");
 $("hsel").style.opacity=t>t3+.05?1:0;
 sello("sOk",t,t3+.55,z);
 // aviso a Pilar, la dueña de La Esquina
 const nt=t>F[4][0]-.1&&t<F[5][0]+.2?ease((t-F[4][0]+.1)/.3):0;$("noti").style.opacity=nt;$("noti").style.transform=`translateY(${(1-nt)*-120}px)`;
 $("pbrazo").style.transform=`rotate(${t>F[4][0]&&t<F[5][0]?-35+Math.sin(t*8)*5:0}deg)`;
 $("pcab").setAttribute("transform",`translate(0 ${Math.sin(t*2.4)*3})`);
 cam(t);
 // cierre: CENA solo aquí; la escena vuelve a la pantalla partida
 const fo=t>tC?ease((t-tC)/.4):0;$("cta").style.opacity=fo;$("cta").style.transform=`translateY(${(1-fo)*200}px)`;
 $("yoT").style.transform=`scale(${1+.05*Math.sin(t*6)})`;if(t>tC){$("cap").innerHTML="";$("quien").style.opacity=0}
 const c=Math.floor(Math.max(0,(t-tC-.5)/.13));$("teclea").textContent="CENA".slice(0,Math.min(4,c))+(Math.floor(t*2)%2?"|":" ");
 const bl=[2.3,6.4,10.1,14.2,18.3,22.5].some(x=>t>x&&t<x+.14);["tojos","pojos","cojos"].forEach(id=>$(id).style.opacity=bl?.1:1);
};
