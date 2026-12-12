// Barbería · REBOBINAR (12-12-2026). Frases: 0 narrador (sábado, vacía) · 1 narrador (rebobinemos al jueves) · 2 Dani · 3 Álex · 4 narrador (web + aviso) · 5 cierre (Comenta CORTE, SOLO al final)
const $=id=>document.getElementById(id);
const ease=x=>{x=Math.min(1,Math.max(0,x));return x<.5?4*x*x*x:1-Math.pow(-2*x+2,3)/2};
const F=window.FRASES, PW=window.PALABRAS;
const W=k=>PW.filter(w=>w[2]===k);
const WT=(k,i)=>{const w=W(k);return w[Math.max(0,Math.min(i<0?w.length+i:i,w.length-1))][0]};
const COLQ={dani:"#7a1f1f",cliente:"#3b6ea8"}, NOMQ={dani:"Dani, barbero",cliente:"Álex"};
const TROZOS=[];{let cur=[];PW.forEach(w=>{if(cur.length&&(cur.length>=6||w[2]!==cur[cur.length-1][2])){TROZOS.push(cur);cur=[]}
 cur.push(w);if(/[.,…?:!]$/.test(w[1])&&cur.length>=2){TROZOS.push(cur);cur=[]}});if(cur.length)TROZOS.push(cur);}
function caption(t){let k=-1;for(let i=0;i<TROZOS.length;i++)if(t>=TROZOS[i][0][0])k=i;
 const fin=k>=0?TROZOS[k][TROZOS[k].length-1][0]+1.4:0;
 if(k<0||(t>fin&&(k===TROZOS.length-1||t<TROZOS[k+1][0][0]))){$("cap").innerHTML="";$("quien").style.opacity=0;return}
 const tr=TROZOS[k];const fr=F[tr[0][2]];const key=fr[3]||"";const q=fr[4];const norm=x=>x.replace(/[.,…?¿:¡!]/g,"").toLowerCase();
 const bg=COLQ[q]?COLQ[q]+"e6":"rgba(25,18,12,.62)";
 $("cap").innerHTML=`<div style="display:inline-block;background:${bg};border-radius:30px;padding:14px 16px">`+tr.filter(w=>t>=w[0]).map(w=>{
  const isk=key&&norm(w[1])===norm(key);const a=Math.min(1,(t-w[0])/.12);
  return `<span class="${isk?"k":""}" style="opacity:${a};transform:translateY(${(1-a)*10}px) scale(${isk?1+.12*Math.max(0,1-(t-w[0])*3):1})">${w[1]}</span>`}).join("")+'</div>';
 if(NOMQ[q]){$("quien").innerHTML=`<span style="background:${COLQ[q]}">${NOMQ[q]}</span>`;$("quien").style.opacity=1}else $("quien").style.opacity=0;}
function habla(q,t){for(let k=0;k<F.length;k++)if(F[k][4]===q&&t>F[k][0]&&t<F[k][1])return Math.abs(Math.sin(t*22))>.35;return false}
// cámara
const CAJAS={};
function medir(){const m=$("mundo");m.style.transform="none";$("fuera").setAttribute("opacity",1);
 for(const id of ["sillon","dentista","bandeja","fuera"]){const r=$(id).getBoundingClientRect();CAJAS[id]={x:r.left+r.width/2,y:r.top+r.height/2,w:r.width,h:r.height}}
 const d=CAJAS.dentista,a=CAJAS.sillon;CAJAS.sala={x:1500,y:(d.y-d.h/2+a.y+a.h/2)/2,w:1060,h:a.y+a.h/2-(d.y-d.h/2)};
 CAJAS.cerca={x:1500,y:960,w:940,h:520};$("fuera").setAttribute("opacity",0);}
function plano(id,llenar,sy,alto){const c=CAJAS[id];const z=alto?alto/c.h:1080*llenar/c.w;return [c.x,c.y-(sy-960)/z,z]}
let CAM=null;
function C(){medir();
 const SALA=plano("sala",1.0,1080), SALA2=[SALA[0]+20,SALA[1]-20,SALA[2]*1.12], CERCA=plano("cerca",.98,1150), FUERA=plano("fuera",0,1180,900);
 const SALAB=[SALA[0],SALA[1]+120,SALA[2]*.92];
 const tAv=WT(4,-1);
 return [[0,...SALA],[F[0][1]-.1,...SALA2],[F[1][1],...SALA],[F[2][0]+.3,...CERCA],[F[2][1],CERCA[0]+20,CERCA[1]-20,CERCA[2]*1.08],
  [F[3][0]+.35,...FUERA],[F[3][1],FUERA[0],FUERA[1]-20,FUERA[2]*1.08],[F[4][0]+.4,...SALAB],[tAv-.6,...SALAB],
  [tAv,...CERCA],[F[5][0]+.4,...SALA2],[F[5][1]+.4,...SALA]];}
function cam(t){if(!CAM)CAM=C();let i=0;while(i<CAM.length-2&&t>CAM[i+1][0])i++;const A=CAM[i],B=CAM[i+1];const f=ease((t-A[0])/Math.max(.01,B[0]-A[0]));
 const cx=A[1]+(B[1]-A[1])*f,cy=A[2]+(B[2]-A[2])*f,z=A[3]+(B[3]-A[3])*f;
 const rb=t>F[1][0]&&t<F[1][1]?Math.sin(t*60)*8:0;
 $("mundo").style.transform=`translate(${540-cx*z+rb}px,${960-cy*z}px) scale(${z})`;}
function pan(id){document.querySelectorAll("#movil .pan").forEach(e=>e.classList.toggle("on",e.id===id))}
const KX=652/780;
function dedo(x,y,o,p){const d=$("dedo");d.style.opacity=o;d.style.left=(x*KX-45)+"px";d.style.top=(y*KX-45)+"px";d.style.transform=p?"scale(.8)":"scale(1)"}
function toque(t,a,x,y){if(t<a-.4||t>a+.45)return;const q=ease((t-a+.4)/.35);dedo(x,y+(1-q)*200,1,t>a&&t<a+.15)}
function sello(id,t,a,b){const s=t>a&&t<b?ease((t-a)/.22):0;$(id).style.opacity=s;$(id).style.transform=`rotate(-7deg) scale(${2.2-1.2*s})`}
window.render=function(t){
 caption(t);
 // sábado vacía → rebobinar → jueves con cliente
 const jueves=t>F[1][1]-.15;
 $("diaT").textContent=jueves?"JUEVES":"SÁBADO";$("diaN").textContent=jueves?"12":"14";
 $("clienteG").setAttribute("opacity",jueves?1:0);
 const rb=t>F[1][0]-.1&&t<F[1][1]+.15?Math.min(1,(t-F[1][0]+.1)/.15,(F[1][1]+.15-t)/.15):0;
 $("rebob").style.opacity=rb;$("vp").style.filter=rb>0?`saturate(${1-.7*rb}) contrast(${1+.2*rb})`:"none";
 $("barra1").style.top=((t*900)%1920)+"px";$("barra2").style.top=((t*900+900)%1920)+"px";
 // Dani: brazos cruzados el sábado; cortando con la máquina el jueves
 $("dcruz").setAttribute("opacity",jueves?0:1);$("dbrazo").style.opacity=jueves?1:0;
 const cor=Math.sin(t*9);$("dbrazo").style.transform=`rotate(${cor*3}deg) translate(${cor*4}px,${Math.cos(t*9)*3}px)`;
 $("dcuerpo").setAttribute("transform",`translate(0 ${Math.sin(t*2.2)*2})`);$("dcab").setAttribute("transform",`translate(0 ${Math.sin(t*2.2)*3})`);
 $("ccab").setAttribute("transform",`translate(0 ${Math.sin(t*1.7)*2})`);
 $("pelos").setAttribute("transform",`translate(0 ${(t*60)%60})`);$("pelos").setAttribute("opacity",jueves?.9:0);
 $("dboca").setAttribute("d",habla("dani",t)?"M26 200 q14 16 28 0 q-14 6 -28 0":t<F[1][0]?"M26 210 q14 -8 28 0":"M26 206 q14 6 28 0");
 // fuera: Álex llama y se va a otra barbería
 const fuera=t>F[3][0]-.1&&t<F[4][0]+.4;$("fuera").setAttribute("opacity",fuera?1:0);
 $("bocaF").setAttribute("opacity",t>WT(3,-4)&&fuera?ease((t-WT(3,-4))/.3):0);
 $("fcab").setAttribute("transform",`translate(0 ${Math.sin(t*2.4)*4})`);
 $("fboca").setAttribute("d",habla("cliente",t)?"M-14 104 q19 -14 38 0 q-19 10 -38 0":"M-14 104 q19 -12 38 0");
 // móvil del taburete: suena el jueves hasta que Dani dice que no puede
 const suena=jueves&&t<F[2][1];const pul=suena&&(t*2.5%1)<.6;
 $("movilD").setAttribute("transform",`translate(${1880+(pul?Math.sin(t*90)*5:0)} 1088)`);
 const aviso=t>WT(4,-1)-.1&&t<F[5][0]+.2;
 $("pantD").setAttribute("fill",suena?"#8fd3ff":aviso?"#8ff0b0":jueves&&t<F[3][0]?"#ffb3b3":"#2a2a40");
 $("ondasD").setAttribute("opacity",pul?1:0);
 const perd=t>F[2][1]&&t<F[3][0]+.1;$("notiP").setAttribute("opacity",perd?ease((t-F[2][1])/.3):0);
 $("notiOk").setAttribute("opacity",aviso?ease((t-WT(4,-1)+.1)/.3):0);
 const agobio=jueves&&t<F[3][0], feliz=aviso, triste=t<F[1][0];
 $("dgota").setAttribute("opacity",agobio?.4+.6*Math.abs(Math.sin(t*3)):0);
 $("dojos").setAttribute("transform",feliz?"translate(0 86) scale(1 .5)":agobio&&(t*1.2%1)<.5?"translate(14 4)":triste?"translate(0 10)":"");$("dceja").setAttribute("opacity",agobio||triste?1:0);
 const bl=[2.4,5.9,9.6,13.8].some(b=>t>b&&t<b+.14);$("fojos").style.opacity=bl?.1:1;
 sello("sPerd",t,F[2][1],F[3][0]); sello("sNo",t,WT(3,-1),F[4][0]+.1);
 // la web: móvil pequeño en la escena, solo la hora y «¡Cita pedida!»
 const a=F[4][0]+.3,z=WT(4,-1)-.5;
 const mv=t>a&&t<z?ease((t-a)/.3)*(1-ease((t-z+.3)/.3)):0;
 $("movil").style.opacity=mv;$("movil").style.transform=`translate(0px,${170+(1-mv)*260}px) scale(.46) rotate(-3deg)`;dedo(0,0,0);
 const t3=a+.8;if(t<t3+.45){pan("pHoras");toque(t,t3,138,950)}else pan("pRes");
 $("horasSel").style.opacity=t>t3+.05?1:0;
 sello("sOk",t,t3+.6,z);
 cam(t);
 // cierre: la palabra SOLO aquí
 const tC=F[5][0]-.05;
 const fo=t>tC?ease((t-tC)/.4):0;$("cta").style.opacity=fo;$("cta").style.transform=`translateY(${(1-fo)*200}px)`;
 $("yoT").style.transform=`scale(${1+.05*Math.sin(t*6)})`;if(t>tC){$("cap").innerHTML="";$("quien").style.opacity=0}
 const c=Math.floor(Math.max(0,(t-tC-.5)/.12));$("teclea").textContent="CORTE".slice(0,Math.min(5,c))+(Math.floor(t*2)%2?"|":" ");
 // llamada entrante el jueves, hasta que Dani dice que no puede
 const l0=F[1][1]-.1,ll=F[2][1]-.2;const lo=t<l0?0:t<ll?ease((t-l0)/.3):1-ease((t-ll)/.3);
 $("llamada").style.opacity=lo;$("llamada").style.transform=`translateY(${(1-lo)*-200}px) translateX(${t<ll&&(t*2.5%1)<.5?Math.sin(t*80)*4:0}px)`;
};
