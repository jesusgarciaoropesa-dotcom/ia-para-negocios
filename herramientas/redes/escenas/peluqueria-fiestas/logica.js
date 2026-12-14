// Peluquería · FIESTAS (14-12-2026), forma REBOBINAR. Frases: 0 Marta (reseña de 1 estrella) · 1 narrador (rebobinemos al sábado 26) · 2 Lucía (¿cerrado?) · 3 narrador (se va a la de al lado) · 4 narrador (web: aviso de fiestas y cita para otro día) · 5 cierre (Comenta HORARIO, SOLO al final)
const $=id=>document.getElementById(id);
const ease=x=>{x=Math.min(1,Math.max(0,x));return x<.5?4*x*x*x:1-Math.pow(-2*x+2,3)/2};
const F=window.FRASES, PW=window.PALABRAS;
const W=k=>PW.filter(w=>w[2]===k);
const WT=(k,i)=>{const w=W(k);return w[Math.max(0,Math.min(i<0?w.length+i:i,w.length-1))][0]};
const COLQ={marta:"#8c3b5e",lucia:"#3b6ea8"}, NOMQ={marta:"Marta, peluquera",lucia:"Lucía"};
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
function medir(){const m=$("mundo");m.style.transform="none";$("fuera").setAttribute("transform","translate(3060 770)");$("mundo").setAttribute("viewBox","0 0 4200 2100");
 for(const id of ["marta","sillon","fuera"]){const r=$(id).getBoundingClientRect();CAJAS[id]={x:r.left+r.width/2,y:r.top+r.height/2,w:r.width,h:r.height}}
 const d=CAJAS.marta;CAJAS.cerca={x:d.x+10,y:d.y-40,w:720,h:d.h};
 const f=CAJAS.fuera;CAJAS.calle={x:f.x+40,y:f.y-60,w:900,h:f.h};CAJAS.lado={x:f.x+760,y:f.y-60,w:900,h:f.h};}
function plano(id,llenar,sy,alto){const c=CAJAS[id];const z=alto?alto/c.h:1080*llenar/c.w;return [c.x,c.y-(sy-960)/z,z]}
let CAM=null;
function C(){medir();
 const CERCA=plano("cerca",1.0,1000), CERCA2=[CERCA[0]+10,CERCA[1]-30,CERCA[2]*1.08];
 const CALLE=plano("calle",1.0,1060), CALLE2=[CALLE[0],CALLE[1]-20,CALLE[2]*1.1], LADO=plano("lado",1.0,1060);
 const MOV=[CALLE[0]+250,CALLE[1]+60,CALLE[2]*.95];
 const tR=F[4][1]-.2;
 return [[0,...CERCA],[F[0][1]-.1,...CERCA2],[F[1][0]+.05,...CERCA2],[F[1][1],...CALLE],[F[2][1],...CALLE2],
  [F[3][0]+.2,...CALLE],[F[3][1],...LADO],[F[4][0]+.4,...MOV],[tR-.1,...MOV],[tR+.5,...CERCA],[F[5][0]+.4,...CERCA2],[F[5][1]+.4,...CERCA]];}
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
 const tR=F[4][1]-.2; // vuelta al salón el martes 29
 const sab=t>F[1][1]-.3&&t<tR+.3;
 // fecha de la historia (abajo a la izquierda); crece mientras rebobina
 const DIAS=[["MARTES","29 DIC"],["LUNES","28 DIC"],["DOMINGO","27 DIC"],["SÁBADO","26 DIC"]];
 let di=sab?3:0;if(t>F[1][0]&&t<F[1][1]-.3)di=Math.min(3,Math.floor(4*(t-F[1][0])/(F[1][1]-.3-F[1][0])));
 $("fechaS").textContent=DIAS[di][0];$("fechaN").textContent=DIAS[di][1];
 const rbF=t>F[1][0]&&t<F[1][1]?Math.sin(Math.PI*(t-F[1][0])/(F[1][1]-F[1][0])):0;$("fecha").style.transform=`scale(${1+.5*rbF})`;
 $("fecha").style.opacity=t>F[5][0]-.1?0:1;
 // rebobinado
 const rb=t>F[1][0]-.1&&t<F[1][1]+.15?Math.min(1,(t-F[1][0]+.1)/.15,(F[1][1]+.15-t)/.15):0;
 $("rebob").style.opacity=rb;$("vp").style.filter=rb>0?`saturate(${1-.7*rb}) contrast(${1+.2*rb})`:"none";
 $("barra1").style.top=((t*900)%1920)+"px";$("barra2").style.top=((t*900+900)%1920)+"px";
 // reseña de 1 estrella: desde el fotograma 0
 let ro=t<F[0][1]+.3?1:1-ease((t-F[0][1]-.3)/.3);
 if(t>F[1][0]&&t<F[1][1]){const p=(t-F[1][0])/(F[1][1]-F[1][0]);ro=p<.5?ease(p*4):1-ease((p-.5)*4)}
 $("resena").style.opacity=ro;
 $("resena").style.transform=`translateY(${(1-ro)*-200}px)`;
 // Marta: triste con la reseña, contenta con la cita nueva
 const feliz=t>tR;
 $("mcuerpo").setAttribute("transform",`translate(0 ${Math.sin(t*2.2)*2})`);$("mcab").setAttribute("transform",`translate(0 ${Math.sin(t*2.2)*3})`);
 $("mboca").setAttribute("d",habla("marta",t)?"M22 198 q14 14 28 0 q-14 5 -28 0":feliz?"M20 198 q16 14 32 0":"M22 206 q14 -10 28 0");
 $("mceja").setAttribute("d",feliz?"M10 144 q10 -6 20 -2 M40 142 q10 -4 20 2":"M10 142 l20 6 M40 148 l20 -6");
 const blM=[1.9,6.1,12.4,17.2].some(b=>t>b&&t<b+.14);$("mojos").setAttribute("transform",blM?"translate(0 84) scale(1 .5)":feliz?"translate(0 84) scale(1 .5)":"");
 $("mpant").setAttribute("fill",feliz?"#8ff0b0":"#ffd6d6");
 $("notiOk").setAttribute("opacity",feliz&&t<F[5][1]+1?ease((t-tR-.2)/.3):0);
 // Lucía en la calle
 // reloj: hora quieta, y al rebobinar las agujas giran al revés muy deprisa
 let ang=0;if(t>F[1][0]&&t<F[1][1])ang=-(t-F[1][0])*1440;
 $("aguM").setAttribute("transform",`rotate(${60+ang})`);$("aguH").setAttribute("transform",`rotate(${300+ang/12})`);
 let lx=3060;const sale=t>F[3][0]&&t<F[4][0];if(sale)lx=3060+780*ease((t-F[3][0])/(F[3][1]-F[3][0]+.2));
 const paso=sale?Math.sin(t*14)*6:0;
 $("fuera").setAttribute("transform",`translate(${lx} ${770+Math.abs(paso)*-1})`);
 $("lcab").setAttribute("transform",`translate(0 ${Math.sin(t*2.4)*3})`);
 const enfado=t>F[2][0]-.1&&t<F[4][0], contenta=t>F[4][0]+1.6;
 $("lboca").setAttribute("d",habla("lucia",t)?"M-14 96 q14 16 28 0 q-14 6 -28 0":enfado?"M-14 104 q14 -10 28 0":contenta?"M-16 96 q16 14 32 0":"M-14 100 q14 8 28 0");
 $("lceja").setAttribute("d",enfado?"M-36 34 l20 8 M12 42 l20 -8":"M-36 38 l20 -2 M12 36 l20 2");
 const blL=[5.2,9.1,14.2].some(b=>t>b&&t<b+.14);$("lojos").setAttribute("transform",blL||contenta?"translate(0 29) scale(1 .5)":"");
 $("bocaF").setAttribute("opacity",t>F[2][0]+.2&&t<F[3][0]+.2?ease((t-F[2][0]-.2)/.3):0);
 sello("sPerd",t,WT(2,-1),F[3][0]+.1); sello("sNo",t,F[3][0]+.6,F[4][0]+.1);
 // la web: móvil pequeño junto a Lucía; aviso de fiestas, toca el martes 29 y la hora
 const a=F[4][0]+.3,z=tR-.3;
 const mv=t>a&&t<z?ease((t-a)/.3)*(1-ease((t-z+.3)/.3)):0;
 $("movil").style.opacity=mv;$("movil").style.transform=`translate(240px,${150+(1-mv)*260}px) scale(.52) rotate(3deg)`;dedo(0,0,0);
 const t1=a+1.3,t2=t1+.8;
 if(t<t1-.5)pan("pWeb");else if(t<t2+.45)pan("pHoras");else pan("pRes");
 if(t>t1-.5&&t<t2+.45){toque(t,t1,67*2,349*2);toque(t,t2,69*2,573*2)}
 $("horasSel").style.opacity=t>t2+.05?1:0;
 sello("sOk",t,t2+.6,z);
 cam(t);
 // cierre: la palabra SOLO aquí
 const tC=W(5).find(w=>/^Comenta/.test(w[1]))[0]-.05;
 const fo=t>tC?ease((t-tC)/.4):0;$("cta").style.opacity=fo;$("cta").style.transform=`translateY(${(1-fo)*200}px)`;
 $("yoT").style.transform=`scale(${1+.05*Math.sin(t*6)})`;if(t>tC){$("cap").innerHTML="";$("quien").style.opacity=0}
 const c=Math.floor(Math.max(0,(t-tC-.5)/.12));$("teclea").textContent="HORARIO".slice(0,Math.min(7,c))+(Math.floor(t*2)%2?"|":" ");
};
