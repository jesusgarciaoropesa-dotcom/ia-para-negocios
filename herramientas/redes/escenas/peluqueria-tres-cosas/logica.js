// Peluquería · «Si yo tuviera una peluquería…» (16-12-2026). Frases: 0 gancho · 1 recordatorio · 2 avisar de los cierres · 3 cita a cualquier hora · 4 cierre (CITA solo aquí)
const $=id=>document.getElementById(id);
const ease=x=>{x=Math.min(1,Math.max(0,x));return x<.5?4*x*x*x:1-Math.pow(-2*x+2,3)/2};
const F=window.FRASES, PW=window.PALABRAS;
const W=k=>PW.filter(w=>w[2]===k);
const TROZOS=[];{let cur=[];PW.forEach(w=>{if(cur.length&&(cur.length>=6||w[2]!==cur[cur.length-1][2])){TROZOS.push(cur);cur=[]}
 cur.push(w);if(/[.,…?:!]$/.test(w[1])&&cur.length>=2){TROZOS.push(cur);cur=[]}});if(cur.length)TROZOS.push(cur);}
function caption(t){let k=-1;for(let i=0;i<TROZOS.length;i++)if(t>=TROZOS[i][0][0])k=i;
 const fin=k>=0?TROZOS[k][TROZOS[k].length-1][0]+1.4:0;
 if(k<0||(t>fin&&(k===TROZOS.length-1||t<TROZOS[k+1][0][0]))){$("cap").innerHTML="";return}
 const tr=TROZOS[k];const fr=F[tr[0][2]];const key=fr[3]||"";const norm=x=>x.replace(/[.,…?¿:¡!]/g,"").toLowerCase();
 $("cap").innerHTML=`<div style="display:inline-block;background:rgba(25,18,12,.62);border-radius:30px;padding:14px 16px">`+tr.filter(w=>t>=w[0]).map(w=>{
  const isk=key&&norm(w[1])===norm(key);const a=Math.min(1,(t-w[0])/.12);
  return `<span class="${isk?"k":""}" style="opacity:${a};transform:translateY(${(1-a)*10}px) scale(${isk?1+.12*Math.max(0,1-(t-w[0])*3):1})">${w[1]}</span>`}).join("")+'</div>';}
// cámara (cajas medidas en pantalla, como en peluqueria-fiestas)
const CAJAS={};
function medir(){const m=$("mundo");m.style.transform="none";$("fuera").setAttribute("transform","translate(3060 770)");
 $("notiOk").setAttribute("transform","translate(1690 700)");
 for(const id of ["marta","sillon","fuera","cartel","notiOk"]){const r=$(id).getBoundingClientRect();CAJAS[id]={x:r.left+r.width/2,y:r.top+r.height/2,w:r.width,h:r.height}}
 const d=CAJAS.marta;CAJAS.cerca={x:d.x+10,y:d.y-40,w:720,h:d.h};
 const s=CAJAS.sillon;CAJAS.silla={x:s.x-40,y:s.y-80,w:760,h:s.h};
 const f=CAJAS.fuera;CAJAS.calle={x:f.x+40,y:f.y-60,w:900,h:f.h};
 const c=CAJAS.cartel;CAJAS.cart={x:c.x+60,y:c.y+40,w:820,h:c.h};CAJAS.lucia={x:f.x-20,y:f.y-160,w:640,h:f.h};
 const n=CAJAS.notiOk;CAJAS.noti={x:n.x,y:n.y+130,w:n.w*1.25,h:n.h};}
function plano(id,llenar,sy){const c=CAJAS[id];const z=1080*llenar/c.w;return [c.x,c.y-(sy-960)/z,z]}
let CAM=null;
function C(){medir();
 const CERCA=plano("cerca",1.0,1080), CERCA2=[CERCA[0]+10,CERCA[1]-20,CERCA[2]*1.07];
 const SILLA=plano("silla",1.0,1080), SILLA2=[SILLA[0]+20,SILLA[1],SILLA[2]*1.08];
 const CALLE=plano("calle",1.0,1120), MOV=[CALLE[0]+80,CALLE[1]+60,CALLE[2]*.95];
 // más movimiento: cada cosa que se nombra, la cámara va a ella
 const CART=plano("cart",1.0,1000), LUC=plano("lucia",1.0,1060);
 const NOTI=plano("noti",1.0,960);
 return [[0,...CERCA],[F[0][1]-.2,...CERCA2],
  [F[1][0]+.2,...SILLA],[F[1][0]+1.1,...NOTI],[F[1][1]-.3,NOTI[0]+25,NOTI[1]+10,NOTI[2]*1.04],
  [F[2][0]+.4,...CART],[F[2][0]+2.0,CART[0]+20,CART[1]-10,CART[2]*1.12],
  [F[3][0]+.1,...LUC],[F[3][1],LUC[0]+10,LUC[1]-10,LUC[2]*1.08],
  [F[4][0]+.3,...CERCA],[F[4][1]+.5,...CERCA2]]}
function cam(t){if(!CAM)CAM=C();let i=0;while(i<CAM.length-2&&t>CAM[i+1][0])i++;const A=CAM[i],B=CAM[i+1];const f=ease((t-A[0])/Math.max(.01,B[0]-A[0]));
 const cx=A[1]+(B[1]-A[1])*f+Math.sin(t*1.3)*6,cy=A[2]+(B[2]-A[2])*f+Math.sin(t*1.7+1)*5,z=(A[3]+(B[3]-A[3])*f)*(1+.012*Math.sin(t*.9));
 $("mundo").style.transform=`translate(${540-cx*z}px,${960-cy*z}px) scale(${z})`;}
function pan(id){document.querySelectorAll("#movil .pan").forEach(e=>e.classList.toggle("on",e.id===id))}
const KX=652/780;
function dedo(x,y,o,p){const d=$("dedo");d.style.opacity=o;d.style.left=(x*KX-45)+"px";d.style.top=(y*KX-45)+"px";d.style.transform=p?"scale(.8)":"scale(1)"}
function toque(t,a,x,y){if(t<a-.4||t>a+.45)return;const q=ease((t-a+.4)/.35);dedo(x,y+(1-q)*200,1,t>a&&t<a+.15)}
function sello(id,t,a,b){const s=t>a&&t<b?ease((t-a)/.22):0;$(id).style.opacity=s;$(id).style.transform=`rotate(-7deg) scale(${2.2-1.2*s})`}
const TIPS=[null,["1","Recordatorio antes de la cita"],["2","Avisa de tus días de cierre"],["3","Cita a cualquier hora"]];
window.render=function(t){
 caption(t);
 const tC=W(4).find(w=>/^Comenta/.test(w[1]))[0]-.05;
 // gancho: el sector en el primer segundo
 const g=t<F[1][0]-.1?1:0;$("gancho").style.opacity=g;
 // tarjeta del consejo
 let k=0;for(let i=1;i<=3;i++)if(t>F[i][0]-.15&&t<F[i][1]+.3)k=i;
 if(k){$("tipN").textContent=TIPS[k][0];$("tipT").textContent=TIPS[k][1];const u=Math.min(1,Math.max(0,(t-F[k][0]+.15)/.45));const a=Math.min(1,u*3);const rb=1+Math.sin(u*Math.PI*2.5)*.12*(1-u);$("tip").style.opacity=a;$("tip").style.transform=`translateX(${(1-ease(u))*-160}px) scale(${rb})`;$("tipN").style.transform=`scale(${1+.1*Math.max(0,Math.sin((t-F[k][0])*7))*Math.exp(-(t-F[k][0])*1.2)}) rotate(${(1-ease(u))*-90}deg)`}else $("tip").style.opacity=0;
 // Marta: pensativa al principio, contenta al final
 const feliz=t>F[4][0];
 $("mcuerpo").setAttribute("transform",`translate(0 ${Math.sin(t*2.2)*2})`);$("mcab").setAttribute("transform",`translate(0 ${Math.sin(t*2.2)*3})`);
 $("mboca").setAttribute("d",feliz?"M20 198 q16 14 32 0":"M22 202 q14 4 28 0");
 $("mceja").setAttribute("d",feliz?"M10 144 q10 -6 20 -2 M40 142 q10 -4 20 2":"M10 146 l20 -2 M40 144 l20 2");
 const blM=[2.1,8.4,15.3].some(b=>t>b&&t<b+.14);$("mojos").setAttribute("transform",blM||feliz?"translate(0 84) scale(1 .5)":"");
 $("mbrazo").setAttribute("transform",`rotate(${t>F[1][0]&&t<F[3][1]?-14-10*Math.sin(t*3.1):-4*Math.sin(t*1.5)} 70 286)`);
 $("mpant").setAttribute("fill",feliz?"#8ff0b0":"#ffd6d6");
 // aviso del móvil: consejo 1 (recordatorio que le llega a la clienta) y final (cita nueva para Marta)
 const r1=t>F[1][0]+.9&&t<F[1][1]+.2, fin=t>F[4][0]+.2;
 $("notiA").textContent=r1?"⏰ Recordatorio":"✓ Nueva cita";
 $("notiB").textContent=r1?"Tu cita es mañana a las 17:00":"Lucía · martes 29, 17:00";
 const vb=r1?Math.max(0,1-(t-F[1][0]-.9)/.7):fin?Math.max(0,1-(t-F[4][0]-.2)/.7):0;const vr=vb*5*Math.sin(t*70);
 $("notiOk").setAttribute("transform",(r1?"translate(1690 700)":"translate(1190 715)")+` rotate(${vr}) scale(${1+.08*vb})`);
 $("notiOk").setAttribute("opacity",r1?ease((t-F[1][0]-.9)/.3):fin?ease((t-F[4][0]-.2)/.3):0);
 // Lucía en la calle: ve el aviso de cierre (2) y pide cita para otro día (3)
 $("fuera").setAttribute("transform","translate(3060 770)");
 {const on=t>F[2][0]+.3&&t<F[2][1]+.3;const sc=on?1+.06*Math.abs(Math.sin((t-F[2][0])*4.2)):1;$("cartel").setAttribute("transform",`translate(2875 690) scale(${sc}) translate(-2875 -690)`);
  document.querySelectorAll("#luces circle").forEach((c,i)=>c.setAttribute("opacity",on?(Math.floor(t*5+i)%2?1:.35):1));}
 $("lcab").setAttribute("transform",`translate(0 ${Math.sin(t*2.4)*3})`);
 const contenta=t>F[2][0]+1.4;
 $("lboca").setAttribute("d",contenta?"M-16 96 q16 14 32 0":"M-14 100 q14 8 28 0");$("lceja").setAttribute("d","M-36 38 l20 -2 M12 36 l20 2");
 $("lojos").setAttribute("transform",contenta&&t>F[3][1]?"translate(0 29) scale(1 .5)":"");
 $("bocaF").setAttribute("opacity",0);
 // móvil pequeño junto a Lucía: aviso de fiestas → día → hora → ¡cita pedida!
 const a=F[2][0]+.4,z=F[3][1]+.1;const mv=t>a&&t<z?ease((t-a)/.3)*(1-ease((t-z+.3)/.3)):0;
 $("movil").style.opacity=mv;$("movil").style.transform=`translate(240px,${150+(1-mv)*260}px) scale(.52) rotate(3deg)`;dedo(0,0,0);
 const t1=F[3][0]+.6,t2=t1+.8;
 if(t<F[3][0])pan("pWeb");else if(t<t2+.45)pan("pHoras");else pan("pRes");
 if(t>t1-.5&&t<t2+.45){toque(t,t1,67*2,349*2);toque(t,t2,69*2,573*2)}
 $("horasSel").style.opacity=t>t2+.05?1:0;
 sello("sOk",t,t2+.6,z);
 ["sPerd","sNo","rebob"].forEach(id=>{const e=$(id);if(e)e.style.opacity=0});
 // reloj de pared quieto
 $("aguM").setAttribute("transform","rotate(60)");$("aguH").setAttribute("transform","rotate(300)");
 cam(t);
 // cierre: CITA solo aquí
 const fo=t>tC?ease((t-tC)/.4):0;$("cta").style.opacity=fo;$("cta").style.transform=`translateY(${(1-fo)*200}px)`;
 $("yoT").style.transform=`scale(${1+.05*Math.sin(t*6)})`;if(t>tC)$("cap").innerHTML="";
 const c=Math.floor(Math.max(0,(t-tC-.5)/.13));$("teclea").textContent="CITA".slice(0,Math.min(4,c))+(Math.floor(t*2)%2?"|":" ");
};
