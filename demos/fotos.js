/* Fotos de las demos de citas: si el negocio ha subido sus fotos desde el panel
   (citas/index.html → Ajustes → Fotos de tu web), la página las enseña en lugar de las de ejemplo.
   config.fotos = {"portada": url, "otras": [url|null, …]}: «portada» cambia la foto grande de arriba
   y «otras» las demás fotos de la página, por orden. Mientras no suba nada, se quedan las de la página.
   Uso: <script src="../fotos.js" data-negocio="<id del negocio>" defer></script> */
(function () {
  var yo = document.currentScript;
  var NEGOCIO = yo && yo.getAttribute("data-negocio");
  if (!NEGOCIO) return;
  var SB = "https://gimoqpusrdltlkrwsykr.supabase.co";
  var KEY = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImdpbW9xcHVzcmRsdGxrcndzeWtyIiwicm9sZSI6ImFub24iLCJpYXQiOjE3ODI0MDA0NDIsImV4cCI6MjA5Nzk3NjQ0Mn0.xmxP3TGAkXNPsrIKSYj1A-NXrIN1JIyzl9Fv6_FP8Dw";
  var buena = function (u) { return typeof u === "string" && u.indexOf(SB + "/storage/v1/object/public/negocios-fotos/") === 0; };

  function poner(img, url) {
    if (!img || !buena(url)) return;
    var w = img.getAttribute("width"), h = img.getAttribute("height");
    /* Mantiene el hueco de la foto de ejemplo aunque la nueva tenga otra forma */
    if (w && h) img.style.aspectRatio = w + " / " + h;
    img.style.objectFit = "cover";
    img.removeAttribute("srcset");
    img.src = url;
  }

  function pintar(F) {
    var fotos = Array.prototype.slice.call(document.querySelectorAll('img[src^="img/"]'));
    if (!fotos.length) return;
    var portada = fotos.filter(function (i) { return i.getAttribute("fetchpriority") === "high"; })[0] || fotos[0];
    var resto = fotos.filter(function (i) { return i !== portada; });
    if (F.portada) poner(portada, F.portada);
    (Array.isArray(F.otras) ? F.otras : []).forEach(function (u, k) { if (u && resto[k]) poner(resto[k], u); });
  }

  fetch(SB + "/rest/v1/negocios?select=config&id=eq." + encodeURIComponent(NEGOCIO), { headers: { apikey: KEY, Authorization: "Bearer " + KEY } })
    .then(function (r) { return r.ok ? r.json() : []; })
    .then(function (d) {
      var F = d && d[0] && d[0].config && d[0].config.fotos;
      if (!F || typeof F !== "object") return;
      if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", function () { pintar(F); });
      else pintar(F);
    })
    .catch(function () {});
})();
