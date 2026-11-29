/* Botón «Añadir a mi calendario» tras confirmar una cita (archivo .ics, sin coste).
   Uso: botonCalendario({ titulo: "Corte", fecha: "2026-12-03", hora: "10:30", minutos: 45 });
   El nombre y la dirección del negocio se leen del JSON-LD de la página. */
(function () {
  function negocio() {
    var out = { nombre: "", lugar: "" };
    document.querySelectorAll('script[type="application/ld+json"]').forEach(function (s) {
      if (out.nombre) return;
      try {
        var j = JSON.parse(s.textContent);
        if (j && j.name && j.address) {
          out.nombre = j.name;
          var a = j.address;
          out.lugar = [a.streetAddress, a.postalCode, a.addressLocality].filter(Boolean).join(", ");
        }
      } catch (e) {}
    });
    return out;
  }
  function txt(t) { return String(t || "").replace(/\\/g, "\\\\").replace(/;/g, "\\;").replace(/,/g, "\\,").replace(/\r?\n/g, "\\n"); }
  function pad(n) { return String(n).padStart(2, "0"); }
  function local(d) { return d.getFullYear() + pad(d.getMonth() + 1) + pad(d.getDate()) + "T" + pad(d.getHours()) + pad(d.getMinutes()) + "00"; }

  window.botonCalendario = function (o) {
    var caja = document.getElementById(o.contenedor || "rv-fin-botones");
    if (!caja || !o.fecha || !o.hora) return;
    var viejo = caja.querySelector(".btn-cal"); if (viejo) viejo.remove();
    var n = negocio();
    var p = o.fecha.split("-"), h = String(o.hora).split(":");
    var ini = new Date(+p[0], +p[1] - 1, +p[2], +h[0], +h[1]);
    var fin = new Date(ini.getTime() + (+o.minutos || 60) * 60000);
    var ahora = new Date();
    var stamp = ahora.getUTCFullYear() + pad(ahora.getUTCMonth() + 1) + pad(ahora.getUTCDate()) + "T" + pad(ahora.getUTCHours()) + pad(ahora.getUTCMinutes()) + "00Z";
    var titulo = o.titulo + (n.nombre ? " · " + n.nombre : "");
    var ics = [
      "BEGIN:VCALENDAR", "VERSION:2.0", "PRODID:-//iando.xyz//Citas//ES", "CALSCALE:GREGORIAN", "METHOD:PUBLISH",
      "BEGIN:VTIMEZONE", "TZID:Europe/Madrid",
      "BEGIN:DAYLIGHT", "TZOFFSETFROM:+0100", "TZOFFSETTO:+0200", "TZNAME:CEST", "DTSTART:19700329T020000", "RRULE:FREQ=YEARLY;BYMONTH=3;BYDAY=-1SU", "END:DAYLIGHT",
      "BEGIN:STANDARD", "TZOFFSETFROM:+0200", "TZOFFSETTO:+0100", "TZNAME:CET", "DTSTART:19701025T030000", "RRULE:FREQ=YEARLY;BYMONTH=10;BYDAY=-1SU", "END:STANDARD",
      "END:VTIMEZONE",
      "BEGIN:VEVENT",
      "UID:" + local(ini) + "-" + Math.random().toString(36).slice(2) + "@iando.xyz",
      "DTSTAMP:" + stamp,
      "DTSTART;TZID=Europe/Madrid:" + local(ini),
      "DTEND;TZID=Europe/Madrid:" + local(fin),
      "SUMMARY:" + txt(titulo),
      n.lugar ? "LOCATION:" + txt(n.lugar) : "",
      "DESCRIPTION:" + txt("Cita pedida online. Si necesitas cambiarla, avisa al negocio."),
      "BEGIN:VALARM", "TRIGGER:-PT2H", "ACTION:DISPLAY", "DESCRIPTION:" + txt(titulo), "END:VALARM",
      "END:VEVENT", "END:VCALENDAR"
    ].filter(Boolean).join("\r\n");
    var a = document.createElement("a");
    a.className = "btn btn-atras btn-cal";
    a.href = URL.createObjectURL(new Blob([ics], { type: "text/calendar;charset=utf-8" }));
    a.download = "cita.ics";
    a.textContent = "Añadir a mi calendario";
    caja.insertBefore(a, caja.firstChild);
  };
})();
