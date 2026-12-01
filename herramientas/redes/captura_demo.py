"""Capturas reales de una demo (demos/<sector>-ejemplo) para reel_movil.py, con la base de datos SIMULADA: no se crea ninguna reserva ni se envía nada.
Uso: python3 herramientas/redes/captura_demo.py <carpeta con demos/> configs/cap-<sector> '<servicios en JSON>' <demo, p. ej. fisio-ejemplo> <inicio del servicio> <nombre del cliente>"""
import json, sys, pathlib, threading, http.server, functools
from playwright.sync_api import sync_playwright
RAIZ = pathlib.Path(sys.argv[1]); OUT = pathlib.Path(sys.argv[2]); OUT.mkdir(parents=True, exist_ok=True)
SERV = json.loads(sys.argv[3])
DEMO = sys.argv[4] if len(sys.argv) > 4 else "fisio-ejemplo"; PREF = sys.argv[5] if len(sys.argv) > 5 else "Sesión"
NOMBRE = sys.argv[6] if len(sys.argv) > 6 else "Javier"
H = functools.partial(http.server.SimpleHTTPRequestHandler, directory=str(RAIZ))
srv = http.server.ThreadingHTTPServer(("127.0.0.1", 8765), H); threading.Thread(target=srv.serve_forever, daemon=True).start()
def ruta(route):
    u = route.request.url
    if "127.0.0.1" in u: return route.continue_()
    if "/rest/v1/servicios" in u: return route.fulfill(json=SERV)
    if "huecos_libres" in u: return route.fulfill(json=["10:00:00", "11:00:00", "12:30:00", "16:00:00", "17:00:00", "18:00:00", "19:00:00"])
    if "reservar_hueco" in u: return route.fulfill(json={"ok": True})
    return route.abort()
caja = {}
with sync_playwright() as p:
    b = p.chromium.launch(); pg = b.new_page(viewport={"width": 378, "height": 578}, device_scale_factor=2)
    pg.route("**/*", ruta)
    pg.goto("http://127.0.0.1:8765/demos/" + DEMO + "/index.html"); pg.wait_for_timeout(800)
    pg.evaluate("document.querySelectorAll('a[href*=\"wa.me\"]').forEach(a=>{if(getComputedStyle(a).position==='fixed')a.style.display='none'})")
    pg.evaluate("document.querySelector('#rv-pasos').scrollIntoView({block:'start'})"); pg.wait_for_timeout(300)
    if pg.locator("#rv-servs").count():   # variante con botones (demo de peluquería): servicio y día se tocan
        pg.locator("#rv-servs button", has_text=PREF).first.click(); pg.wait_for_timeout(200)
    else:
        pg.select_option("#rv-serv", label=[o for o in pg.eval_on_selector_all("#rv-serv option", "o=>o.map(x=>x.textContent)") if o.startswith(PREF)][0])
        pg.dispatch_event("#rv-serv", "change"); pg.wait_for_timeout(200)
        opts = pg.eval_on_selector_all("#rv-fecha option", "o=>o.map(x=>[x.value,x.textContent])")
        jue = [o for o in opts if o[1].lower().startswith("jue")][0]; pg.select_option("#rv-fecha", jue[0]); pg.dispatch_event("#rv-fecha", "change"); pg.wait_for_timeout(300)
        print("FECHA", jue, file=sys.stderr)
    def bb(sel):
        r = pg.locator(sel).first.bounding_box(); return [r["x"] + r["width"] / 2, r["y"] + r["height"] / 2]
    pg.screenshot(path=str(OUT / "1.png"))
    caja["1"] = bb("#rv-servs button[aria-checked='true']") if pg.locator("#rv-servs").count() else bb("#rv-sig1")
    pg.click("#rv-sig1"); pg.wait_for_timeout(500)
    if pg.locator("#rv-dias").count():
        pg.locator("#rv-dias button[data-f='2026-12-03']").click(); pg.wait_for_timeout(500)
    pg.evaluate("document.querySelector('#rv-pasos').scrollIntoView({block:'start'})"); pg.wait_for_timeout(200)
    pg.screenshot(path=str(OUT / "2.png")); caja["2"] = bb("#rv-horas button[data-h='17:00']")
    pg.click("#rv-horas button[data-h='17:00']"); pg.wait_for_timeout(200)
    pg.screenshot(path=str(OUT / "3.png")); caja["3"] = bb("#rv-sig2")
    pg.click("#rv-sig2"); pg.wait_for_timeout(400)
    pg.fill("#rv-nombre", NOMBRE); pg.fill("#rv-tel", "600000000")
    if pg.locator("#rv-email").count(): pg.fill("#rv-email", NOMBRE.lower() + "@ejemplo.com")
    if pg.locator("#rv-ok").count(): pg.check("#rv-ok")
    pg.evaluate("document.querySelector('#rv-enviar').scrollIntoView({block:'end'})"); pg.wait_for_timeout(200)
    pg.screenshot(path=str(OUT / "4.png")); caja["4"] = bb("#rv-enviar")
    pg.click("#rv-enviar"); pg.wait_for_timeout(600)
    pg.evaluate("document.querySelector('#rv-pasos').scrollIntoView({block:'start'})"); pg.wait_for_timeout(200)
    pg.screenshot(path=str(OUT / "5.png"))
    b.close()
print(json.dumps(caja))
