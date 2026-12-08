// Toni · forma REBOBINAR (8-12-2026). Voz propia por personaje: narrador, toni, clienta (frases.js trae quién habla).
const $=id=>document.getElementById(id);
const ease=x=>{x=Math.min(1,Math.max(0,x));return x<.5?4*x*x*x:1-Math.pow(-2*x+2,3)/2};
const cl=(x,a,b)=>Math.min(b,Math.max(a,x));
const F=window.FRASES, PW=window.PALABRAS;
const W=k=>PW.filter(w=>w[2]===k);
const WT=(k,i)=>{const w=W(k);return w[Math.max(0,Math.min(i<0?w.length+i:i,w.length-1))][0]};
const COLQ={narrador:"",toni:"#c0392b",clienta:"#e76f51"}, NOMQ={toni:"Toni",clienta:"Clienta"};
// decorado
let s="";for(let i=0;i<60;i++){const x=(i*397)%3000,y=(i*131)%160+10;s+=`<circle class="st" cx="${x}" cy="${y}" r="${2+(i%3)}" fill="#fff"/>`}$("estrellas").innerHTML=s;
let b="";for(let i=0;i<14;i++){b+=`<circle class="bo" cx="${1800+i*84}" cy="${370+Math.sin(i)*8}" r="11" fill="#ffd23f"/>`}$("bombillas").innerHTML=b;
const COL=["#e76f51","#2a9d8f","#8e44ad","#f4a261","#3d5a80","#c0392b","#16a085","#d35400"],PIEL=["#e0a77a","#c68b59","#f1c27d","#8d5524"];
const PELO=["#2b1d14","#5a2a14","#7a4b2a","#17162b","#b0703a"];
const pelo=(i)=>i%3===0?`<path d="M-48 10 q-4 -64 48 -64 q52 0 48 64 l2 60 q-12 10 -22 0 l-2 -52 h-52 l-2 52 q-10 10 -22 0z" fill="${PELO[i%5]}"/>`:"";
const flequillo=(i)=>i%3===0?`<path d="M-46 -6 q4 -50 46 -52 q42 2 46 52 q-20 -26 -46 -28 q-26 2 -46 28z" fill="${PELO[i%5]}"/>`:i%3===1?`<path d="M-46 4 q-4 -58 46 -58 q50 0 46 58 q-10 -26 -30 -30 q-30 8 -62 30z" fill="${PELO[i%5]}"/>`:`<path d="M-44 -6 q2 -48 44 -50 q42 2 44 50 q-22 -20 -44 -20 q-22 0 -44 20z" fill="${PELO[i%5]}"/>`;
const persona=(x,y,i,cls)=>`<g class="${cls}" data-x="${x}" data-y="${y}" data-i="${i}" transform="translate(${x} ${y})">${pelo(i)}<rect x="-40" y="40" width="80" height="190" rx="30" fill="${COL[i%8]}"/><circle cx="0" cy="0" r="44" fill="${PIEL[i%4]}"/>${flequillo(i)}<circle cx="${i%2?-12:-16}" cy="4" r="5" fill="#17162b"/><circle cx="${i%2?16:12}" cy="4" r="5" fill="#17162b"/><path d="M-10 22 q10 8 20 0" stroke="#5a2a14" stroke-width="4" fill="none" stroke-linecap="round"/></g>`;
let g="";for(let i=0;i<8;i++)g+=persona(1900+i*125+(i%2)*20,760+(i%3)*25,i,"per");
g+=`<g transform="translate(2150 860)"><rect x="-100" y="0" width="200" height="20" rx="8" fill="#7a4b2a"/></g><g transform="translate(2600 860)"><rect x="-100" y="0" width="200" height="20" rx="8" fill="#7a4b2a"/></g>`;
$("gente").innerHTML=g;
let gt="";for(let i=0;i<6;i++)gt+=persona(180+i*120+(i%2)*15,640+(i%3)*22,i+3,"perT");$("genteT").innerHTML=gt;
// subtítulos palabra a palabra con etiqueta de quién habla
const TROZOS=[];{let cur=[];PW.forEach(w=>{if(cur.length&&(cur.length>=6||w[2]!==cur[cur.length-1][2])){TROZOS.push(cur);cur=[]}
 cur.push(w);if(/[.,…?:!]$/.test(w[1])&&cur.length>=2){TROZOS.push(cur);cur=[]}});if(cur.length)TROZOS.push(cur);}
function caption(t){let k=-1;for(let i=0;i<TROZOS.length;i++)if(t>=TROZOS[i][0][0])k=i;
 const fin=k>=0?TROZOS[k][TROZOS[k].length-1][0]+1.4:0;
 if(k<0||(t>fin&&(k===TROZOS.length-1||t<TROZOS[k+1][0][0]))){$("cap").innerHTML="";$("quien").style.opacity=0;return}
 const tr=TROZOS[k];const fr=F[tr[0][2]];const key=fr[3]||"";const q=fr[4];const norm=x=>x.replace(/[.,…?¿:¡!]/g,"").toLowerCase();
 const bg=COLQ[q]?COLQ[q]+"e6":"rgba(20,8,4,.55)";
 $("cap").innerHTML=`<div style="display:inline-block;background:${bg};border-radius:30px;padding:14px 16px">`+tr.filter(w=>t>=w[0]).map(w=>{
  const isk=key&&norm(w[1])===norm(key);const a=Math.min(1,(t-w[0])/.12);
  return `<span class="${isk?"k":""}" style="opacity:${a};transform:translateY(${(1-a)*10}px) scale(${isk?1+.12*Math.max(0,1-(t-w[0])*3):1})">${w[1]}</span>`}).join("")+'</div>';
 if(NOMQ[q]){$("quien").innerHTML=`<span style="background:${COLQ[q]}">${NOMQ[q]}</span>`;$("quien").style.opacity=1}else $("quien").style.opacity=0;}
// ¿está hablando el personaje q ahora? (boca)
function habla(q,t){for(let k=0;k<F.length;k++)if(F[k][4]===q&&t>F[k][0]&&t<F[k][1])return Math.abs(Math.sin(t*22))>.35;return false}
// cámara [t,cx,cy,z] en coordenadas del dibujo (el grupo va desplazado 350 hacia abajo)
const TONI=[700,880,.95], ESQ=[2360,880,.95], TCERCA=[980,860,1.55], AMI=[1500,1150,1.25], AMI2=[1520,1100,1.6];
let CAM=null;
function C(){return [[0,...TONI],[WT(0,-3)-.3,TONI[0]+40,880,.98],[WT(0,-1)-.1,...ESQ],[F[0][1]+.05,ESQ[0]+30,880,1.0],
 [F[1][0]+.3,...TONI],[F[1][1],...TONI],[F[2][0]+.2,...TCERCA],[F[2][1],TCERCA[0]+20,850,1.65],[F[3][0]+.3,...AMI],[WT(3,-2),AMI[0],AMI[1],1.35],
 [F[4][0]+.2,...AMI2],[WT(4,-6),...AMI2],[F[4][1]-.2,2100,1000,1.1],[F[5][0]+.2,2100,1000,1.1],[F[6][0]-.1,...TCERCA],[F[6][1],TCERCA[0],840,1.7],[F[7][0]+.3,...TONI],[F[7][1]+.6,...TONI]]}
function cam(t){if(!CAM)CAM=C();let i=0;while(i<CAM.length-2&&t>CAM[i+1][0])i++;const A=CAM[i],B=CAM[i+1];const f=ease((t-A[0])/Math.max(.01,B[0]-A[0]));
 const cx=A[1]+(B[1]-A[1])*f,cy=A[2]+(B[2]-A[2])*f,z=A[3]+(B[3]-A[3])*f;const vel=Math.abs(B[1]-A[1])/Math.max(.01,B[0]-A[0]);const rap=vel>1500?Math.sin(f*Math.PI):0;
 const sh=window.SHAKE||0,mv=window.MV||0;
 $("mundo").style.transform=`translate(${540-cx*z+sh*Math.sin(t*90)*14}px,${960-cy*z+sh*Math.cos(t*77)*10}px) scale(${z})`;
 $("mundo").style.filter=`blur(${rap*10+mv*14}px) brightness(${1-mv*.45})`+(window.GRIS?` grayscale(${window.GRIS}) contrast(1.1)`:"");}
function pan(id){document.querySelectorAll("#movil .pan").forEach(e=>e.classList.toggle("on",e.id===id))}
const KX=652/780;
function dedo(x,y,o,p){const d=$("dedo");d.style.opacity=o;d.style.left=(x*KX-45)+"px";d.style.top=(y*KX-45)+"px";d.style.transform=p?"scale(.8)":"scale(1)"}
function toque(t,a,x,y){if(t<a-.4||t>a+.45)return;const q=ease((t-a+.4)/.35);dedo(x,y+(1-q)*200,1,t>a&&t<a+.15)}
function sello(id,t,a,z){const v=t>a&&t<z?ease((t-a)/.22):0;$(id).style.opacity=v;$(id).style.transform=`rotate(-7deg) scale(${2.2-1.2*v})`}
window.render=function(t){
 caption(t);
 const R0=F[1][0]-.05,R1=F[1][1]+.1;              // rebobinado
 const jueves=t>R1&&t<F[6][0]-.2;                  // de jueves a casi el final
 const lleno=jueves||t>F[6][0]-.2;                 // el bar de Toni con gente: el jueves y, tras la web, el sábado
 // ambiente
 document.querySelectorAll(".st").forEach((e,i)=>e.setAttribute("opacity",.4+.6*Math.abs(Math.sin(t*1.3+i))));
 document.querySelectorAll(".bo").forEach((e,i)=>e.setAttribute("opacity",.55+.45*Math.abs(Math.sin(t*3+i*.7))));
 document.querySelectorAll(".per,.perT").forEach((e,i)=>{const x=+e.dataset.x,y=+e.dataset.y;e.setAttribute("transform",`translate(${x} ${y+Math.sin(t*(4+i%3)+i)*9}) rotate(${Math.sin(t*2.2+i)*4})`)});
 $("letrero2").setAttribute("opacity",(Math.sin(t*17)>0.92?.55:1));
 $("lampara").setAttribute("transform",`rotate(${Math.sin(t*1.4)*3} 645 390)`);
 $("genteT").setAttribute("opacity",lleno?1:0);$("luzToni").setAttribute("opacity",lleno?.9:0);
 // Toni
 const resp=Math.sin(t*2.4)*4;$("cuerpo").setAttribute("transform",`translate(0 ${resp*.5})`);
 const triste=t<R0, agobio=t>F[2][0]-.3&&t<F[3][0]+.3, feliz=t>F[6][0]-.2;
 $("cabeza").setAttribute("transform",`translate(0 ${resp+(triste?10:0)}) rotate(${triste?-6:0} 5 50)`);
 const bl=[2.2,8.1,12.3,16.2,20.6,25.1].some(x=>t>x&&t<x+.14);
 const mira=(t>WT(0,-3)&&t<F[1][0])?6:(feliz?8:0);
 $("ojos").setAttribute("transform",(bl?"translate(0 52) scale(1 .15) translate(0 -52) ":"")+`translate(${mira} ${feliz?4:0})`);
 $("cejas").setAttribute("transform",triste?"translate(0 6)":"translate(0 4)");$("cejas").setAttribute("d",feliz?"M-32 30 q11 -10 22 -2 M14 28 q11 -8 22 2":agobio?"M-32 34 l22 -6 M14 28 l22 6":"M-32 30 l22 6 M14 36 l22 -6");
 const hT=habla("toni",t);
 $("boca").setAttribute("d",hT?"M-12 84 q17 18 34 0 q-17 6 -34 0":feliz?"M-12 84 q17 16 34 0":triste?"M-12 92 q17 -12 34 0":"M-12 88 q17 -10 34 0");
 const gp=agobio?((t-F[2][0])%1.2)/1.2:0;$("gota").setAttribute("opacity",agobio?1-gp:0);$("gota").setAttribute("transform",`translate(0 ${gp*60})`);
 let ang=0;if(agobio)ang=-40+Math.sin(t*9)*25; if(feliz)ang=-150+Math.sin(t*6)*8;
 $("brazoD").style.transform=`rotate(${ang}deg)`;$("brazoI").style.transform=`rotate(${triste?20:0}deg)`;
 // teléfono de Toni: suena el jueves; el sábado le entra la reserva
 const suena=t>R1&&t<F[3][0];const pul=suena&&(t*2.5%1)<.6;
 $("telT").setAttribute("transform",`translate(${1160+(pul?Math.sin(t*90)*5:0)} 740)`);$("ondasT").setAttribute("opacity",pul?1:0);
 $("pantT").setAttribute("fill",suena?"#8fd3ff":feliz?"#7be495":"#2a2a40");
 // los amigos: aparecen el jueves, buscan, deciden y se van a La Esquina
 const amOn=t>F[3][0]-.3&&t<F[5][0]+.2;$("amigos").setAttribute("opacity",amOn?1:0);
 const vaE=t>WT(4,-6)?ease((t-WT(4,-6))/1.6):0;$("amigos").setAttribute("transform",`translate(${1500+vaE*700} ${Math.abs(Math.sin(t*8))*vaE*8})`);
 $("busca").setAttribute("opacity",t>WT(3,-3)&&t<WT(4,-6)?ease((t-WT(3,-3))/.3):0);
 const hC=habla("clienta",t);$("cboca").setAttribute("ry",hC?7:3);$("cpant").setAttribute("fill",t>WT(4,-6)?"#7be495":"#8fd3ff");
 $("ccab").setAttribute("transform",`rotate(${hC?Math.sin(t*5)*4:0})`);
 sello("sPerd",t,WT(4,-5),F[5][0]+.1);
 // rebobinado: blanco y negro, rayas, reloj hacia atrás
 const vh=t>R0&&t<R1;$("vhs").style.opacity=vh?.9:0;$("vhs").style.backgroundPositionY=`${t*900}px`;
 $("vp").style.transform=vh?`translateX(${Math.sin(t*120)*8}px)`:"";$("rew").style.opacity=vh?(Math.sin(t*14)>0?1:.6):0;
 window.GRIS=vh?1:0;window.SHAKE=agobio&&t<F[2][0]+.4?.5:0;
 let dia="SÁB",hh=21,mm=40+Math.floor(t/3),rot=t*30;
 if(t>R0&&t<F[6][0]-.2){const p=cl((t-R0)/(R1-R0),0,1);rot=R0*30-p*2600;if(p>.85){dia="JUE";mm=47+Math.floor((t-R1)/3)}}
 if(t>=F[6][0]-.2){dia="SÁB";mm=30+Math.floor((t-F[6][0])/2)}
 $("mh").setAttribute("transform",`rotate(${rot} 32 32)`);$("hh").setAttribute("transform",`rotate(${rot/12} 32 32)`);
 $("hudt").textContent=`${dia} · ${hh}:${String(Math.min(59,mm)).padStart(2,"0")}`;
 const big=vh?ease((t-R0)/.35):0;$("hud").style.opacity=1-(window.MV||0);$("hud").style.transform=`translate(${big*20}px,${-big*800}px) scale(${1+big*1.25})`;
 // la web en el móvil (capturas reales de la demo del bar)
 const a=F[5][0]-.1,z=F[5][1]+.3;const mv=t>a&&t<z?ease((t-a)/.35)*(1-ease((t-z+.35)/.35)):0;window.MV=mv;
 $("movil").style.opacity=mv;$("movil").style.transform=`translateY(${(1-mv)*300}px)`;dedo(0,0,0);
 const d=(F[5][1]-F[5][0]), t1=a+.55, t2=t1+d*.22, t3=t2+d*.3;
 if(t<t1+.2){pan("p0");toque(t,t1,390,1503)}else if(t<t2+.2){pan("p1");toque(t,t2,390,1572)}
 else if(t<t3+.35){pan("p2");toque(t,t3,609,933)}else pan("p3");
 $("hsel").style.opacity=t>t3+.05?1:0;
 sello("sOk",t,t3+.45,F[5][1]+.25);
 // aviso de la reserva en el móvil de Toni
 const nt=t>F[6][0]-.3&&t<F[7][0]+.2?ease((t-F[6][0]+.3)/.3):0;$("noti").style.opacity=nt;$("noti").style.transform=`translateY(${(1-nt)*-120}px)`;
 cam(t);
 // cierre en franja, la escena sigue y vuelve al primer plano (bucle)
 const fo=t>F[7][0]-.1?ease((t-F[7][0]+.1)/.4):0;$("cta").style.opacity=fo;$("cta").style.transform=`translateY(${(1-fo)*200}px)`;
 $("yoT").style.transform=`scale(${1+.05*Math.sin(t*6)})`;if(t>F[7][0]-.1){$("cap").innerHTML="";$("quien").style.opacity=0}
 const c=Math.floor(Math.max(0,(t-F[7][0]-.5)/.15));$("teclea").textContent="YO".slice(0,Math.min(2,c))+(Math.floor(t*2)%2?"|":" ");
 $("flash").style.opacity=t>R1?ease((t-R1)/.12)*(1-ease((t-R1-.15)/.35)):0;
};
