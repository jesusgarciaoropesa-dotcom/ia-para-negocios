// Fisioterapia · DESDE EL DUEÑO (11-12-2026). Frases: 0 narrador (¿Tienes una clínica de fisio?) · 1 Laura · 2 clienta · 3 narrador (web + «Comenta FISIO») · 4 aviso · 5 Laura contenta · 6 cierre
const $=id=>document.getElementById(id);
const ease=x=>{x=Math.min(1,Math.max(0,x));return x<.5?4*x*x*x:1-Math.pow(-2*x+2,3)/2};
const F=window.FRASES, PW=window.PALABRAS;
const W=k=>PW.filter(w=>w[2]===k);
const WT=(k,i)=>{const w=W(k);return w[Math.max(0,Math.min(i<0?w.length+i:i,w.length-1))][0]};
const COLQ={laura:"#1f8f74",clienta:"#c0602a"}, NOMQ={laura:"Laura, fisio",clienta:"Marisa"};
// subtítulos palabra a palabra, con quién habla
const TROZOS=[];{let cur=[];PW.forEach(w=>{if(cur.length&&(cur.length>=6||w[2]!==cur[cur.length-1][2])){TROZOS.push(cur);cur=[]}
 cur.push(w);if(/[.,…?:!]$/.test(w[1])&&cur.length>=2){TROZOS.push(cur);cur=[]}});if(cur.length)TROZOS.push(cur);}
function caption(t){let k=-1;for(let i=0;i<TROZOS.length;i++)if(t>=TROZOS[i][0][0])k=i;
 const fin=k>=0?TROZOS[k][TROZOS[k].length-1][0]+1.4:0;
 if(k<0||(t>fin&&(k===TROZOS.length-1||t<TROZOS[k+1][0][0]))){$("cap").innerHTML="";$("quien").style.opacity=0;return}
 const tr=TROZOS[k];const fr=F[tr[0][2]];const key=fr[3]||"";const q=fr[4];const norm=x=>x.replace(/[.,…?¿:¡!]/g,"").toLowerCase();
 const bg=COLQ[q]?COLQ[q]+"e6":"rgba(10,45,36,.6)";
 $("cap").innerHTML=`<div style="display:inline-block;background:${bg};border-radius:30px;padding:14px 16px">`+tr.filter(w=>t>=w[0]).map(w=>{
  const isk=key&&norm(w[1])===norm(key);const a=Math.min(1,(t-w[0])/.12);
  return `<span class="${isk?"k":""}" style="opacity:${a};transform:translateY(${(1-a)*10}px) scale(${isk?1+.12*Math.max(0,1-(t-w[0])*3):1})">${w[1]}</span>`}).join("")+'</div>';
 if(NOMQ[q]){$("quien").innerHTML=`<span style="background:${COLQ[q]}">${NOMQ[q]}</span>`;$("quien").style.opacity=1}else $("quien").style.opacity=0;}
function habla(q,t){for(let k=0;k<F.length;k++)if(F[k][4]===q&&t>F[k][0]&&t<F[k][1])return Math.abs(Math.sin(t*22))>.35;return false}
// cámara
const CAJAS={};
function medir(){const m=$("mundo");m.style.transform="none";$("fuera").setAttribute("opacity",1);
 for(const id of ["sillon","dentista","bandeja","fuera"]){const r=$(id).getBoundingClientRect();CAJAS[id]={x:r.left+r.width/2,y:r.top+r.height/2,w:r.width,h:r.height}}
 const d=CAJAS.dentista,a=CAJAS.sillon;CAJAS.sala={x:1480,y:(d.y-d.h/2+a.y+a.h/2)/2,w:1060,h:a.y+a.h/2-(d.y-d.h/2)};
 CAJAS.cerca={x:1500,y:930,w:940,h:520};$("fuera").setAttribute("opacity",0);}
function plano(id,llenar,sy,alto){const c=CAJAS[id];const z=alto?alto/c.h:1080*llenar/c.w;return [c.x,c.y-(sy-960)/z,z]}
let CAM=null;
function C(){medir();
 const SALA=plano("sala",1.0,1080), SALA2=[SALA[0]+20,SALA[1]-20,SALA[2]*1.12], CERCA=plano("cerca",.98,1150), FUERA=plano("fuera",0,1180,900);
 const SALAB=[SALA[0],SALA[1]+120,SALA[2]*.92]; // durante la web: la escena algo más arriba para dejar sitio al móvil
 return [[0,...SALA],[F[0][1]-.1,...SALA2],[F[1][0]+.3,...CERCA],[F[1][1],CERCA[0]+20,CERCA[1]-20,CERCA[2]*1.08],
  [F[2][0]+.35,...FUERA],[F[2][1],FUERA[0],FUERA[1]-20,FUERA[2]*1.08],[F[3][0]+.4,...SALAB],[F[3][1],...SALAB],
  [F[4][0]+.3,...CERCA],[F[5][1],CERCA[0]+20,CERCA[1]-10,CERCA[2]*1.06],[F[6][0]+.4,...SALA2],[F[6][1]+.4,...SALA]];}
function cam(t){if(!CAM)CAM=C();let i=0;while(i<CAM.length-2&&t>CAM[i+1][0])i++;const A=CAM[i],B=CAM[i+1];const f=ease((t-A[0])/Math.max(.01,B[0]-A[0]));
 const cx=A[1]+(B[1]-A[1])*f,cy=A[2]+(B[2]-A[2])*f,z=A[3]+(B[3]-A[3])*f;
 $("mundo").style.transform=`translate(${540-cx*z}px,${960-cy*z}px) scale(${z})`;}
function pan(id){document.querySelectorAll("#movil .pan").forEach(e=>e.classList.toggle("on",e.id===id))}
const KX=652/780;
function dedo(x,y,o,p){const d=$("dedo");d.style.opacity=o;d.style.left=(x*KX-45)+"px";d.style.top=(y*KX-45)+"px";d.style.transform=p?"scale(.8)":"scale(1)"}
function toque(t,a,x,y){if(t<a-.4||t>a+.45)return;const q=ease((t-a+.4)/.35);dedo(x,y+(1-q)*200,1,t>a&&t<a+.15)}
function sello(id,t,a,b){const s=t>a&&t<b?ease((t-a)/.22):0;$(id).style.opacity=s;$(id).style.transform=`rotate(-7deg) scale(${2.2-1.2*s})`}
window.render=function(t){
 caption(t);
 // fuera: Marisa llama y se va a otra clínica
 const fuera=t>F[2][0]-.1&&t<F[3][0]+.4;$("fuera").setAttribute("opacity",fuera?1:0);
 $("bocaF").setAttribute("opacity",t>WT(2,-5)&&fuera?ease((t-WT(2,-5))/.3):0);
 $("fcab").setAttribute("transform",`translate(0 ${Math.sin(t*2.4)*4})`);
 $("fboca").setAttribute("d",habla("clienta",t)?"M-14 104 q19 -14 38 0 q-19 10 -38 0":"M-14 104 q19 -12 38 0");
 $("dolor").setAttribute("opacity",(t*2%1)<.6?1:.3);
 // Laura masajea: brazos arriba y abajo; agobiada mientras suena, contenta al final
 const mas=Math.sin(t*5);$("dbrazo").style.transform=`rotate(${mas*2.5}deg) translateX(${mas*6}px)`;
 $("dcuerpo").setAttribute("transform",`translate(0 ${Math.sin(t*2.2)*2})`);$("dcab").setAttribute("transform",`translate(0 ${Math.sin(t*2.2)*3})`);
 $("pcab").setAttribute("transform",`translate(0 ${Math.sin(t*1.7)*2})`);
 $("luz").setAttribute("opacity",.35+.1*Math.sin(t*4));
 // móvil sobre la camilla: suena hasta que se pierde la llamada
 const suena=t<F[1][1];const pul=suena&&(t*2.5%1)<.6;
 $("movilD").setAttribute("transform",`translate(${1880+(pul?Math.sin(t*90)*5:0)} 1088)`);
 const aviso=t>F[4][0]-.1&&t<F[6][0]+.2;
 $("pantD").setAttribute("fill",suena?"#8fd3ff":aviso?"#8ff0b0":t<F[2][0]?"#ffb3b3":"#2a2a40");
 $("ondasD").setAttribute("opacity",pul?1:0);
 const perd=t>F[1][1]&&t<F[2][0]+.1;$("notiP").setAttribute("opacity",perd?ease((t-F[1][1])/.3):0);
 $("notiOk").setAttribute("opacity",aviso?ease((t-F[4][0]+.1)/.3):0);
 const agobio=t>.3&&t<F[2][0], feliz=t>F[5][0]-.2;
 $("dgota").setAttribute("opacity",agobio?.4+.6*Math.abs(Math.sin(t*3)):0);
 $("dojos").setAttribute("transform",feliz?"translate(0 88) scale(1 .5)":agobio&&(t*1.2%1)<.5?"translate(14 4)":"");$("dceja").setAttribute("opacity",agobio?1:0);
 const bl=[2.6,6.1,9.8,14.1,18.2,22.6].some(b=>t>b&&t<b+.14);$("fojos").style.opacity=bl?.1:1;
 sello("sPerd",t,F[1][1],F[2][0]); sello("sNo",t,WT(2,-1),F[3][0]+.1);
 // la web: móvil pequeño dentro de la escena (regla 11), solo la hora y «¡Cita pedida!»
 const tCom=W(3)[Math.max(0,W(3).findIndex(w=>/Comenta/.test(w[1])))][0];
 const a=F[3][0]+.3,z=tCom+.25;
 const mv=t>a&&t<z?ease((t-a)/.3)*(1-ease((t-z+.3)/.3)):0;
 $("movil").style.opacity=mv;$("movil").style.transform=`translate(0px,${170+(1-mv)*260}px) scale(.46) rotate(-3deg)`;dedo(0,0,0);
 const t3=a+.8;if(t<t3+.45){pan("pHoras");toque(t,t3,390,578)}else pan("pRes");
 $("horasSel").style.opacity=t>t3+.05?1:0;
 sello("sOk",t,t3+.6,z);
 cam(t);
 // la palabra a mitad: píldora desde «Comenta FISIO» de la frase 3 hasta el cierre
 const tP=tCom-.05, tC=F[6][0]-.05;
 const pi=t>tP&&t<tC?ease((t-tP)/.3):0;$("pild").style.opacity=pi;$("pild").style.transform=`scale(${.8+.2*pi})`;
 // cierre en franja; la escena sigue y vuelve al primer plano
 const fo=t>tC?ease((t-tC)/.4):0;$("cta").style.opacity=fo;$("cta").style.transform=`translateY(${(1-fo)*200}px)`;
 $("yoT").style.transform=`scale(${1+.05*Math.sin(t*6)})`;if(t>tC){$("cap").innerHTML="";$("quien").style.opacity=0}
 const c=Math.floor(Math.max(0,(t-tC-.5)/.12));$("teclea").textContent="FISIO".slice(0,Math.min(5,c))+(Math.floor(t*2)%2?"|":" ");
 // llamada entrante desde el fotograma 0
 const ll=F[1][1]-.2, lo=t<ll?1:1-ease((t-ll)/.3);$("llamada").style.opacity=lo;$("llamada").style.transform=`translateY(${(1-lo)*-200}px) translateX(${t<ll&&(t*2.5%1)<.5?Math.sin(t*80)*4:0}px)`;
};
