/* «¿Dudas?»: asistente de respuestas fijas para las demos (sin IA y sin coste).
   Contesta precios, duración, horario, dirección y las preguntas frecuentes con los datos
   que ya están en la página: el JSON-LD del negocio (horario, dirección, teléfono),
   el FAQPage y la lista de servicios del formulario de reserva. Siempre lleva a reservar.
   Uso: <script src="../dudas.js" defer></script> (después del formulario de reserva). */
(function () {
  if (window.__dudas) return; window.__dudas = true;

  /* ---------- Datos de la ficha ---------- */
  var ficha = { nombre: "", tel: "", direccion: "", horario: [], faq: [] };
  document.querySelectorAll('script[type="application/ld+json"]').forEach(function (s) {
    try {
      var j = JSON.parse(s.textContent);
      (Array.isArray(j) ? j : [j]).forEach(function (o) {
        if (!o) return;
        if (o["@type"] === "FAQPage" && Array.isArray(o.mainEntity)) {
          o.mainEntity.forEach(function (q) {
            if (q && q.name && q.acceptedAnswer && q.acceptedAnswer.text) ficha.faq.push({ p: q.name, r: q.acceptedAnswer.text });
          });
        } else if (o.name && (o.address || o.openingHoursSpecification)) {
          if (!ficha.nombre) ficha.nombre = o.name;
          if (o.telephone && !ficha.tel) ficha.tel = String(o.telephone);
          var a = o.address || {};
          if (!ficha.direccion) ficha.direccion = [a.streetAddress, a.postalCode, a.addressLocality].filter(Boolean).join(", ");
          if (Array.isArray(o.openingHoursSpecification)) ficha.horario = o.openingHoursSpecification;
        }
      });
    } catch (e) {}
  });

  var waLink = (function () {
    var a = document.querySelector('a[href*="wa.me/"]');
    return a ? a.href.split("?")[0] : "";
  })();

  /* Servicios: se leen del formulario de reserva (botones #rv-servs o desplegable #rv-serv). */
  function servicios() {
    var out = [];
    document.querySelectorAll("#rv-servs button").forEach(function (b) {
      var n = b.querySelector("b"), d = b.querySelector("small");
      if (n) out.push({ nombre: n.textContent.trim(), detalle: d ? d.textContent.trim() : "", el: b, tipo: "boton" });
    });
    var sel = document.getElementById("rv-serv");
    if (sel && sel.tagName === "SELECT") {
      Array.prototype.forEach.call(sel.options, function (op) {
        if (!op.value) return;
        var partes = op.textContent.split(" · ");
        out.push({ nombre: partes[0].trim(), detalle: partes.slice(1).join(" · ").trim(), valor: op.value, tipo: "select" });
      });
    }
    return out;
  }

  /* ---------- Horario en texto ---------- */
  var DIAS = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"];
  var NOMBRES = ["lunes", "martes", "miércoles", "jueves", "viernes", "sábado", "domingo"];
  function hhmm(t) { t = String(t || "").slice(0, 5); return t.charAt(0) === "0" ? t.slice(1) : t; }
  function textoHorario() {
    if (!ficha.horario.length) return "";
    var porDia = DIAS.map(function () { return []; });
    ficha.horario.forEach(function (h) {
      var ds = Array.isArray(h.dayOfWeek) ? h.dayOfWeek : [h.dayOfWeek];
      ds.forEach(function (d) {
        var i = DIAS.indexOf(String(d || "").split("/").pop());
        if (i >= 0 && h.opens && h.closes) porDia[i].push(hhmm(h.opens) + " a " + hhmm(h.closes));
      });
    });
    var grupos = [];
    porDia.forEach(function (r, i) {
      var k = r.join(" y ");
      var g = grupos[grupos.length - 1];
      if (g && g.k === k) g.fin = i; else grupos.push({ k: k, ini: i, fin: i });
    });
    var abiertos = [], cerrados = [];
    grupos.forEach(function (g) {
      var dias = g.ini === g.fin ? NOMBRES[g.ini] : (g.fin - g.ini === 1 ? NOMBRES[g.ini] + " y " + NOMBRES[g.fin] : "de " + NOMBRES[g.ini] + " a " + NOMBRES[g.fin]);
      if (g.k) abiertos.push(dias + ", de " + g.k); else cerrados.push(dias);
    });
    var t = abiertos.map(function (x) { return x.charAt(0).toUpperCase() + x.slice(1) + "."; }).join(" ");
    if (cerrados.length) t += " " + cerrados.join(" y ").replace(/^./, function (c) { return c.toUpperCase(); }) + ": cerrado.";
    return t + " En festivos puede cambiar: lo verás en el calendario de reservas.";
  }

  /* ---------- Entender la pregunta ---------- */
  function norm(t) { return String(t || "").toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/[^a-z0-9€ ]/g, " ").replace(/\s+/g, " ").trim(); }
  var VACIAS = " para por con sin los las una unos unas que como cual cuando donde del al el la lo le les mi mis tu tus su sus se me te nos hay hace puedo puede tengo tiene es son esta estan ser algo muy mas pero porque o y a de en un vosotros os ";
  function palabras(t) { return norm(t).split(" ").filter(function (w) { return w.length > 2 && VACIAS.indexOf(" " + w + " ") < 0; }); }
  function raiz(w) { return w.length > 5 ? w.slice(0, 5) : w; }

  function buscarServicio(q, lista) {
    var nq = " " + norm(q) + " ", mejor = null, max = 0;
    lista.forEach(function (s) {
      var ps = palabras(s.nombre.replace(/\(.*?\)/g, ""));
      var hits = ps.filter(function (w) { return nq.indexOf(" " + raiz(w)) >= 0; }).length;
      var score = ps.length ? hits / ps.length : 0;
      if (hits && score > max) { max = score; mejor = s; }
    });
    return max >= 0.5 ? mejor : null;
  }
  function buscarFaq(q) {
    var pq = palabras(q).map(raiz), mejor = null, max = 0;
    ficha.faq.forEach(function (f) {
      var pf = palabras(f.p).map(raiz);
      var hits = pf.filter(function (w) { return pq.indexOf(w) >= 0; }).length;
      if (hits > max) { max = hits; mejor = f; }
    });
    return max >= 2 || (max === 1 && pq.length <= 2) ? mejor : null;
  }
  function tiene(q, re) { return re.test(norm(q)); }

  function responder(q) {
    var lista = servicios();
    var s = buscarServicio(q, lista);
    var faq = buscarFaq(q);
    if (tiene(q, /\b(hola|buenas|buenos dias|buenas tardes|hey)\b/) && q.length < 25)
      return { t: "¡Hola! Te respondo al momento sobre precios, horario, dónde estamos o cómo pedir cita. ¿Qué quieres saber?", chips: true };
    if (tiene(q, /(precio|cuesta|cuanto vale|vale |tarifa|cobrais|cobran|euros|€|barato|caro)/)) {
      if (s) return { t: s.nombre + ": " + (s.detalle || "pregúntanos el precio por WhatsApp") + ".", serv: s };
      var conPrecio = lista.filter(function (x) { return /€/.test(x.detalle); });
      if (conPrecio.length) return { t: "Estos son los precios orientativos:", lista: conPrecio, reservar: true };
      return { t: "Los precios te los damos en un momento por WhatsApp, según lo que necesites.", wa: true, reservar: true };
    }
    if (tiene(q, /(cuanto tarda|cuanto dura|duracion|cuanto tiempo|minutos)/) && s)
      return { t: s.nombre + ": " + (s.detalle || "pregúntanos la duración") + ". Al reservar, el calendario ya guarda ese tiempo.", serv: s };
    if (tiene(q, /(que servicios|servicios|haceis|ofreceis|tratamientos|que teneis)/) && lista.length)
      return { t: "Esto es lo que puedes reservar:", lista: lista, reservar: true };
    if (s && palabras(q).length <= 2) return { t: s.nombre + ": " + (s.detalle || "") + ".", serv: s };
    if (faq) return { t: faq.r, reservar: true };
    if (tiene(q, /(horario|abris|abren|abre |abierto|cierra|cerrais|cierran|cerrado|que dias|que hora|lunes|martes|miercoles|jueves|viernes|sabado|domingo|festivo)/)) {
      var h = textoHorario();
      return h ? { t: h, reservar: true } : { t: "Escríbenos por WhatsApp y te decimos el horario.", wa: true };
    }
    if (tiene(q, /(donde|direccion|como llego|ubicacion|calle|aparcar|aparcamiento|mapa)/)) {
      if (ficha.direccion) return { t: "Estamos en " + ficha.direccion + ".", mapa: true, reservar: true };
      return { t: "Escríbenos por WhatsApp y te mandamos la ubicación.", wa: true };
    }
    if (tiene(q, /(telefono|llamar|whatsapp|contacto|hablar con)/))
      return { t: "Puedes escribirnos por WhatsApp" + (ficha.tel ? " o llamar al " + ficha.tel.replace(/^\+34/, "").replace(/(\d{3})(\d{3})(\d{3})/, "$1 $2 $3") : "") + ".", wa: true };
    if (tiene(q, /(reserv|cita|hueco|turno|mesa|apuntar)/))
      return { t: "Elige el día y la hora en el calendario de reservas y te confirmamos al momento. Solo te pedimos nombre, teléfono y correo.", reservar: true };
    if (s) return { t: s.nombre + ": " + (s.detalle || "") + ".", serv: s };
    return { t: "Esa no la tengo apuntada. Escríbenos por WhatsApp y te contestamos en persona.", wa: true, chips: true };
  }

  /* ---------- Ir a reservar ---------- */
  function irAReservar(s) {
    var sec = document.getElementById("reservar");
    if (s && s.tipo === "boton" && s.el) s.el.click();
    if (s && s.tipo === "select") {
      var sel = document.getElementById("rv-serv");
      if (sel) { sel.value = s.valor; sel.dispatchEvent(new Event("change", { bubbles: true })); }
    }
    cerrar();
    if (sec) sec.scrollIntoView({ behavior: "smooth", block: "start" });
  }

  /* ---------- Interfaz ---------- */
  var css = document.createElement("style");
  css.textContent =
    ".dd-btn{position:fixed;right:18px;bottom:90px;z-index:31;display:flex;align-items:center;gap:8px;padding:12px 16px;border:0;border-radius:999px;background:#1d1d1f;color:#fff;font:600 15px/1 system-ui,-apple-system,'Segoe UI',sans-serif;box-shadow:0 8px 24px rgba(0,0,0,.3);cursor:pointer}" +
    ".dd-btn svg{width:20px;height:20px}" +
    ".dd-panel{position:fixed;right:12px;bottom:150px;z-index:32;width:min(370px,calc(100vw - 24px));max-height:min(560px,calc(100vh - 180px));display:flex;flex-direction:column;background:#fff;color:#1d1d1f;border-radius:16px;box-shadow:0 18px 50px rgba(0,0,0,.3);font:400 15px/1.45 system-ui,-apple-system,'Segoe UI',sans-serif;overflow:hidden}" +
    ".dd-panel[hidden]{display:none}" +
    ".dd-cab{display:flex;justify-content:space-between;align-items:center;gap:8px;padding:12px 14px;background:#1d1d1f;color:#fff}" +
    ".dd-cab b{font-size:15px}.dd-cab small{display:block;opacity:.75;font-size:12px}" +
    ".dd-x{background:none;border:0;color:#fff;font-size:24px;line-height:1;cursor:pointer;padding:4px 8px}" +
    ".dd-log{flex:1;overflow-y:auto;padding:12px;display:flex;flex-direction:column;gap:8px;background:#f5f4f2}" +
    ".dd-m{max-width:88%;padding:9px 12px;border-radius:14px;white-space:pre-line}" +
    ".dd-el{background:#fff;align-self:flex-start;border-bottom-left-radius:4px}" +
    ".dd-yo{background:#1d1d1f;color:#fff;align-self:flex-end;border-bottom-right-radius:4px}" +
    ".dd-m ul{margin:6px 0 0;padding-left:18px}.dd-m li{margin:2px 0}" +
    ".dd-acc{display:flex;flex-wrap:wrap;gap:6px;align-self:flex-start}" +
    ".dd-acc button,.dd-acc a{border:1px solid #cfcac3;background:#fff;color:#1d1d1f;border-radius:999px;padding:6px 11px;font:500 13px/1.2 inherit;cursor:pointer;text-decoration:none}" +
    ".dd-acc .dd-res{background:#1d1d1f;color:#fff;border-color:#1d1d1f}" +
    ".dd-form{display:flex;gap:6px;padding:10px;border-top:1px solid #e6e2dc;background:#fff}" +
    ".dd-form input{flex:1;min-width:0;border:1px solid #cfcac3;border-radius:999px;padding:9px 13px;font:inherit}" +
    ".dd-form button{border:0;border-radius:999px;background:#1d1d1f;color:#fff;padding:0 14px;font:600 14px inherit;cursor:pointer}" +
    ".dd-pie{font-size:11px;color:#6b655e;padding:0 12px 8px;background:#fff}" +
    "@media (max-width:480px){.dd-btn span{display:none}.dd-btn{padding:14px}}";
  document.head.appendChild(css);

  var btn = document.createElement("button");
  btn.type = "button"; btn.className = "dd-btn"; btn.setAttribute("aria-expanded", "false"); btn.setAttribute("aria-controls", "dd-panel");
  btn.innerHTML = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M21 12a8 8 0 0 1-11.6 7.1L4 20l1-4.6A8 8 0 1 1 21 12z"/></svg><span>¿Dudas?</span>';
  btn.setAttribute("aria-label", "Preguntar dudas sobre precios, horario o citas");

  var panel = document.createElement("div");
  panel.className = "dd-panel"; panel.id = "dd-panel"; panel.hidden = true;
  panel.setAttribute("role", "dialog"); panel.setAttribute("aria-label", "Dudas frecuentes");
  panel.innerHTML =
    '<div class="dd-cab"><div><b>' + esc(ficha.nombre || "Dudas") + '</b><small>Respuestas al momento, a cualquier hora</small></div><button type="button" class="dd-x" aria-label="Cerrar">×</button></div>' +
    '<div class="dd-log" aria-live="polite"></div>' +
    '<form class="dd-form"><input type="text" maxlength="200" placeholder="Escribe tu pregunta…" aria-label="Tu pregunta" autocomplete="off"><button type="submit">Enviar</button></form>' +
    '<div class="dd-pie">Respuestas automáticas con la información del negocio.</div>';
  document.body.appendChild(panel);
  document.body.appendChild(btn);

  var log = panel.querySelector(".dd-log"), input = panel.querySelector("input");
  function esc(t) { return String(t).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/"/g, "&quot;"); }

  function burbuja(html, quien) {
    var d = document.createElement("div"); d.className = "dd-m " + (quien === "yo" ? "dd-yo" : "dd-el");
    d.innerHTML = html; log.appendChild(d); log.scrollTop = log.scrollHeight; return d;
  }
  function acciones(r) {
    var c = document.createElement("div"); c.className = "dd-acc";
    if (r.serv) {
      var b = document.createElement("button"); b.type = "button"; b.className = "dd-res"; b.textContent = "Reservar " + r.serv.nombre.toLowerCase();
      b.onclick = function () { irAReservar(r.serv); }; c.appendChild(b);
    } else if (r.reservar && document.getElementById("reservar")) {
      var b2 = document.createElement("button"); b2.type = "button"; b2.className = "dd-res"; b2.textContent = "Ir a reservar";
      b2.onclick = function () { irAReservar(null); }; c.appendChild(b2);
    }
    if (r.mapa && ficha.direccion) {
      var m = document.createElement("a"); m.target = "_blank"; m.rel = "noopener"; m.textContent = "Ver en el mapa";
      m.href = "https://www.google.com/maps/search/?api=1&query=" + encodeURIComponent((ficha.nombre ? ficha.nombre + ", " : "") + ficha.direccion);
      c.appendChild(m);
    }
    if (r.wa && waLink) {
      var w = document.createElement("a"); w.target = "_blank"; w.rel = "noopener"; w.textContent = "Escribir por WhatsApp"; w.href = waLink;
      c.appendChild(w);
    }
    if (r.chips) sugerencias(c);
    if (c.children.length) { log.appendChild(c); log.scrollTop = log.scrollHeight; }
  }
  function sugerencias(c) {
    var opciones = [];
    if (servicios().some(function (x) { return /€/.test(x.detalle); })) opciones.push("¿Cuánto cuesta?");
    if (ficha.horario.length) opciones.push("¿Qué horario tenéis?");
    if (ficha.direccion) opciones.push("¿Dónde estáis?");
    ficha.faq.slice(0, 2).forEach(function (f) { opciones.push(f.p); });
    opciones.push("¿Cómo pido cita?");
    opciones.forEach(function (o) {
      var b = document.createElement("button"); b.type = "button"; b.textContent = o;
      b.onclick = function () { preguntar(o); }; c.appendChild(b);
    });
  }
  function preguntar(q) {
    q = String(q || "").trim(); if (!q) return;
    burbuja(esc(q), "yo");
    var r = responder(q);
    var html = esc(r.t);
    if (r.lista) html += "<ul>" + r.lista.map(function (s) { return "<li><b>" + esc(s.nombre) + "</b>" + (s.detalle ? " · " + esc(s.detalle) : "") + "</li>"; }).join("") + "</ul>";
    setTimeout(function () { burbuja(html, "el"); acciones(r); }, 250);
  }

  var abierto = false, primera = true;
  function abrir() {
    abierto = true; panel.hidden = false; btn.setAttribute("aria-expanded", "true");
    if (primera) {
      primera = false;
      burbuja("¡Hola! Soy el asistente de " + esc(ficha.nombre || "este negocio") + ". Te respondo al momento sobre precios, horario, dónde estamos o cómo pedir cita.", "el");
      acciones({ chips: true });
    }
    setTimeout(function () { input.focus(); }, 50);
  }
  function cerrar() { abierto = false; panel.hidden = true; btn.setAttribute("aria-expanded", "false"); }
  btn.onclick = function () { abierto ? cerrar() : abrir(); };
  panel.querySelector(".dd-x").onclick = function () { cerrar(); btn.focus(); };
  panel.addEventListener("keydown", function (e) { if (e.key === "Escape") { cerrar(); btn.focus(); } });
  panel.querySelector("form").onsubmit = function (e) { e.preventDefault(); preguntar(input.value); input.value = ""; };
})();
