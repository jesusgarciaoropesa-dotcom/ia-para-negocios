"""
Reel «móvil» para servicios de iando (estilo pedido por Jesús el 1-12-2026, igual que la portada gancho):
fondo morado oscuro, titular grande arriba con la palabra clave en amarillo y un móvil GRANDE con pantallas
creíbles (bloqueo con notificaciones, WhatsApp, web de citas de ejemplo, correo) que se animan con la voz.

Usa la misma voz y el mismo reparto por frases que generar_historia.py (cada escena lleva "voz"), así que una
config ya pedida reaprovecha el audio. Uso:
  python3 herramientas/redes/reel_movil.py configs/<slug>.json [--pedido-voz | --sin-voz]
Salida: reels/<slug>.mp4 (y luego portada_gancho.py para la portada).

Escenas ("tipo"), todas con "voz" y "titulo" (con **palabra** en amarillo):
  notis       {"hora": "17:42", "notis": [["Javier", "¿Tenéis cita?"], ...]}   van entrando y sube el globo rojo
  whatsapp    {"contacto": "Javier", "mensajes": [{"de": "el"|"yo", "texto": "...", "hora": "17:10"}], "desde": 0,
               "sello": "PACIENTE PERDIDO"}   desde = cuántos mensajes están ya al empezar; el resto entra con «escribiendo…»
  web         {"negocio": "Fisio Ejemplo", "color": "#2e7d6b", "servicio": "...", "dia": "Jueves 10",
               "horas": ["10:00", ...], "elegida": "17:00", "ok": "Cita confirmada"}   se elige la hora, se pulsa y se confirma
  capturas    {"imagenes": ["cap-fisio/1.png", ...], "toques": [[x, y] | null, ...]}   capturas REALES (756x1156, ruta relativa a la
               config) que se suceden dentro del móvil; cada una termina con un toque del dedo en (x, y) en píxeles de la imagen
  aviso       {"hora": "17:05", "app": "Fisio Ejemplo · Nueva cita", "texto": "...", "icono": "📅", "color": "#2e7d6b"}
  cierre      {"pregunta": "¿Quieres la de tu clínica?", "abajo": "y te preparo una demo<br>con tu nombre"}
Negocios, nombres y mensajes, siempre inventados (negocio de ejemplo).
"""
import html, json, sys, pathlib, re

AQUI = pathlib.Path(__file__).resolve().parent
sys.path.insert(0, str(AQUI))
import generar_historia as GH  # noqa: E402

F = AQUI / "fuentes"
CSS = f"""
@font-face{{font-family:I;src:url(file://{F}/inter-latin-800-normal.woff2);font-weight:800}}
@font-face{{font-family:I;src:url(file://{F}/inter-latin-600-normal.woff2);font-weight:600}}
@font-face{{font-family:I;src:url(file://{F}/inter-latin-400-normal.woff2);font-weight:400}}
*{{box-sizing:border-box;margin:0}}
body{{width:1080px;height:1920px;overflow:hidden;font-family:I,sans-serif;color:#fff;position:relative;
 background:radial-gradient(120% 70% at 50% 35%,#3a1f8f 0%,#1a0f45 55%,#0d0826 100%)}}
.esc{{position:absolute;inset:0;display:none}}
.cap{{position:absolute;top:210px;left:60px;right:60px;text-align:center;font-weight:800;font-size:90px;line-height:1.06;letter-spacing:-.02em}}
.cap em{{font-style:normal;background:#ffd23f;color:#1a0f45;padding:0 14px;border-radius:14px}}
.phone{{position:absolute;left:150px;top:640px;width:780px;height:1180px;border-radius:80px;background:#0b141a;border:12px solid #2b2b3d;
 box-shadow:0 40px 120px rgba(0,0,0,.6);overflow:hidden}}
.lock{{background:linear-gradient(#141428,#0b0b14)}}
.reloj{{text-align:center;font-size:140px;font-weight:600;color:#e3e3f5;margin-top:90px}}
.fecha{{text-align:center;font-size:32px;color:#a9a9c8;margin-top:4px}}
.n{{position:absolute;left:30px;right:30px;background:rgba(255,255,255,.96);color:#111;border-radius:30px;padding:22px 26px;display:flex;gap:18px;align-items:center;opacity:0}}
.n i{{flex:none;width:68px;height:68px;border-radius:16px;background:#25d366;display:grid;place-items:center;color:#fff;font-style:normal;font-weight:800;font-size:32px}}
.n b{{display:block;font-size:28px}}.n span{{font-size:31px;color:#333}}.n small{{margin-left:auto;align-self:flex-start;font-size:22px;color:#888}}
.badge{{position:absolute;right:90px;top:590px;width:160px;height:160px;border-radius:50%;background:#ff3b30;font-weight:800;font-size:80px;display:grid;place-items:center;border:10px solid #1a0f45;opacity:0}}
.wa-top{{background:#1f2c34;height:150px;display:flex;align-items:center;gap:22px;padding:40px 34px 0}}
.av{{width:78px;height:78px;border-radius:50%;background:#25d366;display:grid;place-items:center;font-weight:800;font-size:36px;color:#fff;flex:none}}
.wa-top b{{font-size:36px}}.wa-top small{{display:block;font-size:24px;color:#8696a0;font-weight:400}}
.chat{{padding:30px 28px;display:flex;flex-direction:column;gap:20px}}
.m{{max-width:82%;font-size:38px;line-height:1.3;padding:20px 26px;border-radius:26px;background:#202c33;opacity:0}}
.m.yo{{align-self:flex-end;background:#005c4b}}
.m small{{display:block;text-align:right;font-size:22px;color:#9fb3ad;margin-top:6px}}
.escr{{font-size:30px;color:#8fd9b6;font-style:italic;opacity:0;padding-left:8px}}
.sello{{position:absolute;left:0;right:0;top:1540px;margin:auto;width:fit-content;border:10px solid #ff3b6b;color:#ff3b6b;font-weight:800;font-size:64px;
 padding:10px 34px;border-radius:16px;background:rgba(13,8,38,.88);opacity:0}}
.web{{background:#fff;color:#17162b}}
.web .cab{{color:#fff;padding:70px 40px 34px}}.web .cab div:first-child{{font-size:28px;opacity:.85}}.web .cab div:last-child{{font-size:50px;font-weight:800}}
.web .cuerpo{{padding:34px 36px}}.web label{{display:block;font-size:28px;font-weight:600;color:#666}}
.serv{{margin:14px 0 30px;border:4px solid currentColor;border-radius:22px;padding:24px;font-size:36px;font-weight:600}}
.horas{{display:grid;grid-template-columns:repeat(3,1fr);gap:16px;margin:16px 0 40px}}
.h{{border:3px solid #ddd;border-radius:18px;padding:22px;text-align:center;font-size:34px;color:#17162b}}
.btn{{color:#fff;border-radius:24px;padding:30px;text-align:center;font-size:40px;font-weight:800}}
.ok{{position:absolute;inset:0;background:rgba(255,255,255,.97);display:flex;flex-direction:column;align-items:center;justify-content:center;gap:30px;opacity:0}}
.ok .c{{width:200px;height:200px;border-radius:50%;display:grid;place-items:center;color:#fff;font-size:120px;font-weight:800}}
.ok b{{font-size:54px;color:#17162b}}.ok span{{font-size:34px;color:#555;text-align:center}}
.dedo{{position:absolute;width:90px;height:90px;border-radius:50%;background:rgba(255,255,255,.55);border:6px solid rgba(255,255,255,.9);box-shadow:0 0 0 4px rgba(0,0,0,.15);opacity:0;z-index:4}}
.fin{{position:absolute;top:640px;left:0;right:0;text-align:center}}
.fin .yo{{display:inline-block;margin:30px 0;background:#ffd23f;color:#1a0f45;font-weight:800;font-size:260px;line-height:1;padding:20px 70px;border-radius:40px}}
.caja{{position:absolute;left:120px;right:120px;top:1450px;background:#fff;border-radius:60px;padding:30px 40px;display:flex;align-items:center;gap:24px;color:#111;font-size:44px}}
.marca{{position:absolute;bottom:120px;width:100%;text-align:center;font-size:36px;opacity:.7}}
"""

e = html.escape


def titulo(t):
    t = e(t)
    t = re.sub(r"\*\*(.+?)\*\*", r"<em>\1</em>", t)
    return f'<div class="cap" data-in="0">{t}</div>'


def esc_notis(s):
    h = f'<div class="phone lock"><div class="reloj">{e(s.get("hora", "17:42"))}</div><div class="fecha">{e(s.get("fecha", "martes, 1 de diciembre"))}</div>'
    k = len(s["notis"])
    for i, (n, t) in enumerate(s["notis"]):
        h += (f'<div class="n" data-at="{0.08 + i * 0.8 / k:.2f}" style="top:{330 + i * 150}px"><i>W</i><div><b>{e(n)}</b><span>{e(t)}</span></div>'
              f'<small>ahora</small></div>')
    h += "</div>"
    h += f'<div class="badge" data-cuenta="{k}" style="transform:rotate(8deg)">1</div>'
    return h


def esc_whatsapp(s):
    c = s["contacto"]
    h = f'<div class="phone"><div class="wa-top"><div class="av">{e(c[0])}</div><div><b>{e(c)}</b><small>en línea</small></div></div><div class="chat">'
    desde = s.get("desde", 0); nuevos = len(s["mensajes"]) - desde
    for i, m in enumerate(s["mensajes"]):
        at = 0 if i < desde else 0.12 + (i - desde) * 0.62 / max(1, nuevos)
        cls = "m yo" if m.get("de") == "yo" else "m"
        h += f'<div class="{cls}" data-at="{at:.2f}">{e(m["texto"])}<small>{e(m.get("hora", ""))}</small></div>'
        if i >= desde and m.get("de") != "yo":
            h += f'<div class="escr" data-escr="{max(0, at - 0.1):.2f},{at:.2f}">escribiendo…</div>'
    h += "</div></div>"
    if s.get("sello"):
        h += f'<div class="sello" data-sello="0.72">{e(s["sello"])}</div>'
    return h


def esc_web(s):
    col = s.get("color", "#2e7d6b")
    horas = "".join(f'<div class="h" {"data-elige" if x == s["elegida"] else ""}>{e(x)}</div>' for x in s["horas"])
    return (f'<div class="phone web"><div class="cab" style="background:{col}"><div>{e(s["negocio"])}</div><div>Pide tu cita</div></div>'
            f'<div class="cuerpo"><label>Servicio</label><div class="serv" style="color:{col}"><span style="color:#17162b">{e(s["servicio"])}</span></div>'
            f'<label>{e(s["dia"])}</label><div class="horas" data-col="{col}">{horas}</div>'
            f'<div class="btn" style="background:{col}">Reservar cita</div></div>'
            f'<div class="ok" data-ok="0.78"><div class="c" style="background:{col}">✓</div><b>{e(s.get("ok", "Cita confirmada"))}</b>'
            f'<span>{e(s["dia"])} · {e(s["elegida"])}<br>{e(s["servicio"])}</span></div></div>'
            f'<div class="dedo" data-dedo="1"></div>')


def esc_aviso(s):
    return (f'<div class="phone lock"><div class="reloj">{e(s.get("hora", "17:05"))}</div><div class="fecha">{e(s.get("fecha", "martes, 1 de diciembre"))}</div>'
            f'<div class="n" data-baja="0.15" style="top:340px"><i style="background:{s.get("color", "#2e7d6b")}">{s.get("icono", "📅")}</i>'
            f'<div><b>{e(s["app"])}</b><span>{e(s["texto"])}</span></div><small>ahora</small></div></div>')


def esc_cierre(s):
    return (f'<div class="fin"><div style="font-size:70px;font-weight:600;opacity:.85">Comenta</div><div class="yo" data-pop="0.05">YO</div>'
            f'<div style="font-size:56px;font-weight:600;opacity:.85">{s.get("abajo", "y te preparo una demo<br>con tu nombre")}</div></div>'
            f'<div class="caja"><div class="av" style="width:70px;height:70px;font-size:30px;background:#5b5bd6">T</div><span data-teclea="YO|0.35"></span>'
            f'<b style="margin-left:auto;color:#3b82f6;font-size:36px">Publicar</b></div><div class="marca">iando.xyz</div>')


def esc_capturas(s):
    base = pathlib.Path(s["_base"])
    imgs = "".join(f'<img class="capi" src="file://{(base / i).resolve()}" style="position:absolute;inset:0;width:100%;height:100%;opacity:0">' for i in s["imagenes"])
    return (f'<div class="phone" data-caps=\'{json.dumps(s.get("toques", []))}\' style="background:#fff">{imgs}</div>'
            f'<div class="dedo" data-dedo="1"></div>')


TIPOS = {"capturas": esc_capturas, "notis": esc_notis, "whatsapp": esc_whatsapp, "web": esc_web, "aviso": esc_aviso, "cierre": esc_cierre}

JS = r"""
const E=[...document.querySelectorAll('.esc')];
const ease=x=>1-Math.pow(1-Math.min(1,Math.max(0,x)),3);
window.render=function(t){
  let k=0; for(let i=0;i<D.length;i++) if(t>=D[i].ini-0.18) k=i;
  E.forEach((el,i)=>el.style.display=i===k?'block':'none');
  const el=E[k], d=D[k], loc=t-d.ini, p=loc/d.dur;
  const cap=el.querySelector('.cap'); const a=ease((loc+0.18)/0.35); cap.style.opacity=a; cap.style.transform=`translateY(${(1-a)*40}px)`;
  const ph=el.querySelector('.phone'); if(ph){const b=ease((loc+0.18)/0.45); ph.style.transform=`translateY(${(1-b)*120}px)`;}
  el.querySelectorAll('[data-at]').forEach(n=>{const at=+n.dataset.at, q=ease((p-at)*d.dur/0.3); n.style.opacity=at===0?1:q; n.style.transform=`translateY(${(1-(at===0?1:q))*30}px)`;});
  el.querySelectorAll('[data-escr]').forEach(n=>{const [x,y]=n.dataset.escr.split(',').map(Number); n.style.opacity=(p>=x&&p<y)?1:0; n.style.display=(p>=y)?'none':'block';});
  const bd=el.querySelector('.badge'); if(bd){const N=+bd.dataset.cuenta; const vis=el.querySelectorAll('.n[data-at]'); let c=0; vis.forEach(v=>{if(p>=+v.dataset.at)c++});
    bd.textContent=Math.max(1,c); bd.style.opacity=c?1:0; const sh=(c&&p<0.95)?Math.sin(loc*40)*6:0; bd.style.transform=`rotate(${8+sh}deg) scale(${1+0.08*Math.max(0,Math.sin(loc*12))})`;
    if(ph) ph.style.transform+=` rotate(${c&&p<0.9?Math.sin(loc*55)*0.6:0}deg)`;}
  const se=el.querySelector('[data-sello]'); if(se){const s0=+se.dataset.sello, q=ease((p-s0)*d.dur/0.25); se.style.opacity=q; se.style.transform=`rotate(-6deg) scale(${2.2-1.2*q})`;}
  const hs=el.querySelector('.horas'); if(hs){const col=hs.dataset.col, h=hs.querySelector('[data-elige]'), dd=el.querySelector('.dedo'), btn=el.querySelector('.btn'), ok=el.querySelector('.ok');
    const r=h.getBoundingClientRect(), rb=btn.getBoundingClientRect();
    const t1=0.30,t2=0.45,t3=0.62,t4=0.72; let x,y,o=0;
    if(p<t1){o=ease((p-0.12)/0.1);x=r.left+r.width/2;y=r.top+r.height/2+200*(1-ease((p-0.12)/0.18));}
    else if(p<t2){o=1;x=r.left+r.width/2;y=r.top+r.height/2;}
    else if(p<t3){o=1;const q=ease((p-t2)/(t3-t2));x=r.left+r.width/2+(rb.left+rb.width/2-r.left-r.width/2)*q;y=r.top+r.height/2+(rb.top+rb.height/2-r.top-r.height/2)*q;}
    else {o=p<t4+0.04?1:0;x=rb.left+rb.width/2;y=rb.top+rb.height/2;}
    dd.style.opacity=o; dd.style.left=(x-45)+'px'; dd.style.top=(y-45)+'px';
    const sel=p>=t1; h.style.background=sel?col:''; h.style.color=sel?'#fff':''; h.style.fontWeight=sel?800:''; h.style.borderColor=sel?col:'';
    btn.style.transform=(p>=t3&&p<t4)?'scale(.96)':''; const q=ease((p-+ok.dataset.ok)*d.dur/0.3); ok.style.opacity=q; ok.querySelector('.c').style.transform=`scale(${0.5+0.5*q})`;}
  const cp=el.querySelector('[data-caps]'); if(cp){const T=JSON.parse(cp.dataset.caps), im=[...cp.querySelectorAll('.capi')], n=im.length, dd=el.querySelector('.dedo');
    const seg=Math.min(n-1,Math.floor(Math.max(0,p)*n)), f=Math.max(0,p)*n-seg; im.forEach((x,i)=>x.style.opacity=i===seg?1:(i===seg-1&&f<0.08?1-f/0.08:0));
    const tp=T[seg]; const r=cp.getBoundingClientRect(), k=r.width/756;
    if(tp&&f>0.45){const q=ease((f-0.45)/0.25); dd.style.opacity=f<0.95?1:0; dd.style.left=(r.left+tp[0]*k-45)+'px'; dd.style.top=(r.top+tp[1]*k-45+(1-q)*160)+'px';
      dd.style.transform=(f>0.78&&f<0.92)?'scale(.8)':'scale(1)';} else dd.style.opacity=0;}
  el.querySelectorAll('[data-baja]').forEach(n=>{const q=ease((p-+n.dataset.baja)*d.dur/0.4); n.style.opacity=q; n.style.transform=`translateY(${(1-q)*-160}px)`;});
  el.querySelectorAll('[data-pop]').forEach(n=>{const q=ease((p-+n.dataset.pop)*d.dur/0.35); n.style.transform=`scale(${0.6+0.4*q+0.04*Math.sin(Math.max(0,loc-0.4)*6)})`; n.style.opacity=q;});
  el.querySelectorAll('[data-teclea]').forEach(n=>{const [w,s0]=n.dataset.teclea.split('|'); const c=Math.floor(Math.max(0,(p-+s0)*d.dur/0.25)); n.textContent=w.slice(0,Math.min(w.length,c))+((Math.floor(loc*2)%2)?'|':' ');});
};
"""


def pagina(cfg, datos):
    css = CSS
    if cfg.get("degradado"):   # 2-12-2026 (estilo C de Jesús): color del sector en vez del morado
        a, b, c = cfg["degradado"]
        css = css.replace("#3a1f8f 0%,#1a0f45 55%,#0d0826 100%", f"{c} 0%,{b} 45%,{a} 100%").replace("border:10px solid #1a0f45", f"border:10px solid {a}")
    base = pathlib.Path(cfg.get("_ruta", ".")).parent
    for s in cfg["escenas"]:
        s["_base"] = str(base)
    escenas = "".join(f'<div class="esc">{titulo(s["titulo"])}{TIPOS[s["tipo"]](s)}</div>' for s in cfg["escenas"])
    return (f'<!doctype html><html><head><meta charset="utf-8"><style>{css}</style></head><body>{escenas}'
            f'<script>window.D={json.dumps(datos)};{JS}</script></body></html>')


if __name__ == "__main__":
    GH.pagina = pagina
    GH.main()
