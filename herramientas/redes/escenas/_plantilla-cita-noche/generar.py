"""Genera un reel de la plantilla «cita de noche» a partir del dental (dental-muela-nochebuena) y de reels.json.
Uso: python3 generar.py <slug>   → escribe escenas/<slug>/{escena.html, conf.js, logica.js, cola.txt}
"""
import json, pathlib, sys, re
AQUI = pathlib.Path(__file__).parent; ESC = AQUI.parent
slug = sys.argv[1]; R = json.loads((AQUI / "reels.json").read_text())[slug]
h = (ESC / "dental-muela-nochebuena" / "escena.html").read_text()
col = R["C"]["color"]
def rep(a, b, n=1):
    global h
    assert a in h, a[:70]; h = h.replace(a, b) if n == 0 else h.replace(a, b, n)
rep("/* «Dolor de muelas en Nochebuena» (21-12-2026). A CORTES. Marta (paciente) y Luis (dentista). DIENTE solo al final. Sin precios. */",
    f"/* {R['titulo']}: generado con _plantilla-cita-noche. {R['C']['palabra']} solo al final. Sin precios. */")
rep("#1e7f8c", col, 0)
rep("🦷", R["icono"]); rep("Clínica Dental Sonrisa", R["negocio"], 0)
rep("últ. vez hoy a las 14:00", R.get("ultvez", "últ. vez hoy a las 14:00"))
rep("<span>23:04</span>", f"<span>{R['C']['reloj'][0]}</span>"); rep("🌙 23:04", "🌙 " + R["C"]["reloj"][0])
rep("<span>23:05</span>", f"<span>{R['hora_web']}</span>")
rep("Tu sonrisa,<br>en buenas manos", R["hero"])
rep("1. ¿Qué te pasa?", R["paso1"])
s, d, hh = R["servicios"], R["dias"], R["horas"]
rep('<i id="w_urg">Urgencia</i><i>Revisión</i><i>Limpieza</i>', f'<i id="w_s">{s[0]}</i><i>{s[1]}</i><i>{s[2]}</i>')
rep('<i id="w_26">Vie 26</i><i>Sáb 27</i><i>Lun 29</i>', f'<i id="w_d">{d[0]}</i><i>{d[1]}</i><i>{d[2]}</i>')
hs = [f'<i id="w_h">{x[1:]}</i>' if x.startswith("*") else f"<i>{x}</i>" for x in hh]
rep('<i>9:30</i><i id="w_10">10:00</i><i>10:30</i>', "".join(hs))
rep("Viernes 26 · 10:00 · Urgencia", R["confirmada"])
rep("🌙 La clínica, cerrada…", R["dormida"])
rep("<span>Agenda · Viernes 26</span><span>9:58</span>", f"<span>Agenda · {R['agenda_dia']}</span><span>{R['agenda_hora']}</span>")
a = R["agenda"]
rep('<b>9:30</b><div>Revisión · J. Pérez</div>', f"<b>{a[0][0]}</b><div>{a[0][1]}</div>")
rep('<b>10:00</b><div>Urgencia · <b style="width:auto;color:#1b2340">Marta</b><small>📝 «Me duele la muela de abajo»</small><small style="color:' + col + '">Reservada el 24 a las 23:05 · online</small>',
    f'<b>{a[1][0]}</b><div>{a[1][1]} · <b style="width:auto;color:#1b2340">{a[1][2]}</b><small>📝 «{a[1][3]}»</small><small style="color:{col}">{a[1][4]}</small>')
rep('<b>10:30</b><div>Limpieza · A. Ruiz</div>', f"<b>{a[2][0]}</b><div>{a[2][1]}</div>")
rep('<div id="gancho">Nochebuena · 23:04<br><i>y duele una muela</i></div>', f'<div id="gancho">{R["gancho"]}</div>')
rep("¿Tienes una clínica dental?", R["cta"]); rep('<i id="yoT">DIENTE</i>', f'<i id="yoT">{R["C"]["palabra"]}</i>')
rep('<div class="capa" id="cCalle"></div>', '<div class="capa" id="cCalle"></div>\n<div class="capa" id="cCoche"></div>')
if R["C"].get("modoS2") == "llamada":   # pantalla de llamada en vez de escribir
    rep('<div class="msgs"></div>', '<div class="msgs" style="display:flex;flex-direction:column;align-items:center;padding-top:120px;gap:30px"><div style="width:240px;height:240px;border-radius:50%;background:#e8eef6;display:flex;align-items:center;justify-content:center;font-size:130px">' + R["icono"] + '</div><b style="font-size:54px;color:#1b2340">' + R["negocio"] + '</b><div id="llEst" style="font-size:40px;color:#666">Llamando…</div><div id="llBtn" style="margin-top:220px;width:170px;height:170px;border-radius:50%;background:#d6283f;color:#fff;display:flex;align-items:center;justify-content:center;font-size:80px">✆</div></div>')
    h = h.replace('<span id="waInT"></span><span id="waCur" style="color:#1f7a5a">|</span>', '<span id="waInT"></span><span id="waCur"></span>')
    h = h.replace('<div style="position:absolute;left:20px;right:20px;bottom:24px;display:flex', '<div style="display:none;position:absolute;left:20px;right:20px;bottom:24px;display:none')
o = ESC / slug; o.mkdir(exist_ok=True)
(o / "escena.html").write_text(h.replace('<script src="logica.js">', '<script src="conf.js"></script><script src="logica.js">'))
(o / "conf.js").write_text("window.C=" + json.dumps(R["C"], ensure_ascii=False, indent=1) + ";\nconst C=window.C;\n")
(o / "logica.js").write_text(f"// {R['titulo']} — generado con _plantilla-cita-noche/generar.py (no editar a mano: cambia reels.json o escenas.js)\n"
                             + (AQUI / "base.js").read_text() + (AQUI / "escenas.js").read_text())
(o / "cola.txt").write_text("0.4\n"); (o / "sfx.py").write_text((AQUI / "sfx.py").read_text())
print("ok", o)
