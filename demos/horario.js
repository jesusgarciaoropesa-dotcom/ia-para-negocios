/* Horario de las demos de citas: si el negocio ha cambiado su horario desde el panel
   (citas/index.html → Ajustes → Horario de apertura), la página lo muestra tal cual.
   Mientras no lo cambie (sin config.horario_editado), se queda el texto escrito en la página.
   Uso: <script src="../horario.js" data-negocio="<id del negocio>" defer></script> */
(function () {
  var yo = document.currentScript;
  var NEGOCIO = yo && yo.getAttribute("data-negocio");
  if (!NEGOCIO) return;
  var SB = "https://gimoqpusrdltlkrwsykr.supabase.co";
  var KEY = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImdpbW9xcHVzcmRsdGxrcndzeWtyIiwicm9sZSI6ImFub24iLCJpYXQiOjE3ODI0MDA0NDIsImV4cCI6MjA5Nzk3NjQ0Mn0.xmxP3TGAkXNPsrIKSYj1A-NXrIN1JIyzl9Fv6_FP8Dw";
  var DIAS = ["lunes", "martes", "miércoles", "jueves", "viernes", "sábado", "domingo"];
  var may = function (t) { return t.charAt(0).toUpperCase() + t.slice(1); };
  var hh = function (h) { return String(h).slice(0, 5).replace(/^0(\d)/, "$1"); };
  var lista = function (a) { return a.length < 2 ? a.join("") : a.slice(0, -1).join(", ") + " y " + a[a.length - 1]; };

  /* Agrupa días seguidos con el mismo horario: [{dias: "martes a viernes", horas: "9:30 a 14:00 y 16:30 a 20:00"}, …] y los cerrados aparte */
  function grupos(H) {
    var abiertos = [], cerrados = [], prev = null;
    for (var i = 0; i < 7; i++) {
      var t = Array.isArray(H[String(i + 1)]) ? H[String(i + 1)] : [];
      if (!t.length) { cerrados.push(DIAS[i]); prev = null; continue; }
      var horas = t.map(function (x) { return hh(x[0]) + " a " + hh(x[1]); }).join(" y ");
      if (prev && prev.horas === horas && prev.fin === i - 1) { prev.fin = i; }
      else { prev = { ini: i, fin: i, horas: horas }; abiertos.push(prev); }
    }
    abiertos.forEach(function (g) {
      g.dias = g.ini === g.fin ? DIAS[g.ini] : g.fin === g.ini + 1 ? DIAS[g.ini] + " y " + DIAS[g.fin] : DIAS[g.ini] + " a " + DIAS[g.fin];
    });
    /* «Domingo y lunes, cerrado» se lee mejor empezando por el domingo */
    if (cerrados.indexOf("domingo") >= 0 && cerrados.indexOf("lunes") >= 0) cerrados = ["domingo"].concat(cerrados.filter(function (d) { return d !== "domingo"; }));
    return { abiertos: abiertos, cerrado: cerrados.length ? may(lista(cerrados)) + ", cerrado" : "" };
  }

  function pintar(H) {
    var g = grupos(H);
    if (!g.abiertos.length) return;
    var partes = g.abiertos.map(function (x) { return may(x.dias) + ": " + x.horas; });
    if (g.cerrado) partes.push(g.cerrado);
    var corto = partes.join(" · ");
    document.querySelectorAll(".horario-mini").forEach(function (p) {
      var ico = p.querySelector("svg");
      p.textContent = corto;
      if (ico) p.insertBefore(ico, p.firstChild);
    });
    /* Bloque de contacto: <li><svg …#i-reloj/><span>Primera línea<br><span class="horas">resto</span></span></li> */
    document.querySelectorAll('li use[href="#i-reloj"]').forEach(function (u) {
      var li = u.closest("li"), span = li && li.querySelector(":scope > span");
      if (!span) return;
      var primero = g.abiertos[0], resto = g.abiertos.slice(1).map(function (x) { return may(x.dias) + ", " + x.horas; });
      if (g.cerrado) resto.push(g.cerrado);
      span.textContent = "";
      span.appendChild(document.createTextNode(may(primero.dias)));
      span.appendChild(document.createElement("br"));
      var horas = document.createElement("span"); horas.className = "horas";
      horas.appendChild(document.createTextNode(primero.horas));
      resto.forEach(function (r) { horas.appendChild(document.createElement("br")); horas.appendChild(document.createTextNode(r)); });
      span.appendChild(horas);
    });
    /* Botones de día del formulario de cita: se quitan los días que ahora están cerrados */
    var dias = document.getElementById("rv-dias");
    if (dias) dias.querySelectorAll("button[data-f]").forEach(function (b) {
      var d = (new Date(b.getAttribute("data-f") + "T12:00:00").getDay() + 6) % 7 + 1;
      var t = H[String(d)];
      if (!Array.isArray(t) || !t.length) b.remove();
    });
  }

  fetch(SB + "/rest/v1/negocios?select=config&id=eq." + encodeURIComponent(NEGOCIO), { headers: { apikey: KEY, Authorization: "Bearer " + KEY } })
    .then(function (r) { return r.ok ? r.json() : []; })
    .then(function (filas) {
      var c = filas && filas[0] && filas[0].config;
      if (c && c.horario_editado && c.horario) pintar(c.horario);
    })
    .catch(function () { /* sin conexión: se queda el horario escrito en la página */ });
})();
