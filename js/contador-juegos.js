// Contador anónimo de Dale Caña, Asalto al Castillo y Oropesa sin ley: cuántas veces se abren y qué se juega.
// Solo guarda un número al azar por navegador. Ni nombres, ni IP, ni ubicación. Se puede apagar en la política de privacidad.
(function () {
  'use strict';
  var URL_ = 'https://gimoqpusrdltlkrwsykr.supabase.co/rest/v1/rpc/';
  var LLAVE = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImdpbW9xcHVzcmRsdGxrcndzeWtyIiwicm9sZSI6ImFub24iLCJpYXQiOjE3ODI0MDA0NDIsImV4cCI6MjA5Nzk3NjQ0Mn0.xmxP3TGAkXNPsrIKSYj1A-NXrIN1JIyzl9Fv6_FP8Dw';
  var MESES13 = 395 * 864e5, ult = '', cuando = 0;
  var juego = /\/asalto-castillo\//.test(location.pathname) ? 'asalto' : /\/dale-cana\//.test(location.pathname) ? 'dalecana' : /\/oropesa-sin-ley\//.test(location.pathname) ? 'sinley' : '';

  function lee(k) { try { return localStorage.getItem(k); } catch (e) { return null; } }
  function pon(k, v) { try { v === null ? localStorage.removeItem(k) : localStorage.setItem(k, v); return true; } catch (e) { return false; } }
  function movil(crea) {
    var v = (lee('juegos-movil') || '').split('.');
    if (/^[A-Z]{16}$/.test(v[0]) && Date.now() - v[1] < MESES13) return v[0];
    if (!crea) return '';
    var id = Array.from(crypto.getRandomValues(new Uint8Array(16)), function (b) { return String.fromCharCode(65 + b % 26); }).join('');
    return pon('juegos-movil', id + '.' + Date.now()) ? id : '';
  }
  function manda(f, datos) {
    return fetch(URL_ + f, { method: 'POST', keepalive: true, headers: { apikey: LLAVE, Authorization: 'Bearer ' + LLAVE, 'Content-Type': 'application/json' }, body: JSON.stringify(datos) });
  }
  function apagado() { return lee('juegos-no') === '1' || navigator.globalPrivacyControl === true || navigator.doNotTrack === '1'; }
  function anota(tipo, modo, mapa, online) {
    try {
      if (!juego || !/(^|\.)iando\.xyz$/.test(location.hostname) || navigator.webdriver || /prueba/.test(location.search) || apagado()) return;
      var id = movil(true); if (!id) return;
      manda('juegos_anota', { p_juego: juego, p_movil: id, p_tipo: tipo, p_modo: String(modo || ''), p_mapa: String(mapa || ''), p_online: !!online }).catch(function () {});
    } catch (e) {}
  }

  // Los juegos llaman aquí al empezar cada partida; las repeticiones en pocos segundos no cuentan.
  window.CUENTA = function (modo, mapa, online) {
    var k = [modo, mapa, !!online].join(), h = Date.now();
    if (k === ult && h - cuando < 8000) return;
    ult = k; cuando = h; anota('partida', modo, mapa, online);
  };
  if (juego) anota('abre');
  // Oropesa sin ley avisa de si ha terminado de cargar o si alguien se va antes, y en cuántos segundos. Va como 'abre' con modo.
  window.ETSALE = function () { var L = window.ETQ || [], q; while ((q = L.shift())) anota('abre', String(q[0]), 't' + (q[1] | 0)); }; window.ETSALE();

  // Botón de la política de privacidad: deja de contar y borra lo de este navegador.
  var b = document.getElementById('juegos-no');
  if (b) {
    var pinta = function () { b.textContent = lee('juegos-no') === '1' ? 'Volver a contar mis partidas' : 'No contar mis partidas'; };
    var aviso = document.getElementById('juegos-aviso');
    b.onclick = function () {
      if (lee('juegos-no') === '1') { pon('juegos-no', null); aviso.textContent = 'Hecho: tus partidas vuelven a contar.'; return pinta(); }
      var id = movil(false);
      if (!pon('juegos-no', '1')) { aviso.textContent = 'Tu navegador no deja guardar esta opción.'; return; }
      pinta(); if (!id) { aviso.textContent = 'Hecho: no se contarán.'; return; }
      manda('juegos_olvida', { p_movil: id }).then(function (r) { if (!r.ok) throw 0; pon('juegos-movil', null); aviso.textContent = 'Hecho: no se contarán, y lo anterior está borrado.'; })
        .catch(function () { pon('juegos-no', null); pinta(); aviso.textContent = 'No se ha podido borrar. Mira si tienes conexión y prueba otra vez.'; });
    };
    pinta();
  }
})();

// De dónde llega la gente: solo la página y el sitio del que viene. Sin cookies y sin nada que identifique a nadie.
(function () {
  'use strict';
  try {
    var p = location.pathname, r = document.referrer || '', ua = navigator.userAgent, juego = /^\/(asalto-castillo|dale-cana|oropesa-sin-ley)\/(index\.html)?$/;
    if (!/(^|\.)iando\.xyz$/.test(location.hostname) || !juego.test(p) || navigator.webdriver || /bot|crawl|spider|lighthouse|preview/i.test(ua) || /prueba/.test(location.search) || navigator.globalPrivacyControl === true || navigator.doNotTrack === '1') return;
    try { if (localStorage.getItem('juegos-no') === '1') return; } catch (e) {}
    var h = '', de = new URLSearchParams(location.search).get('utm_source') || '';
    try { h = r ? new URL(r).hostname.replace(/^www\./, '') : ''; } catch (e) {}
    if (!de) {
      if (/(^|\.)iando\.xyz$/.test(h)) de = juego.test(new URL(r).pathname) ? 'juegos' : 'iando';
      else if (/#sala=[a-z]{5}$/i.test(location.hash) || /#sala=[a-z]{5}$/i.test(((performance.getEntriesByType('navigation')[0] || {}).name) || '')) de = 'invitacion';
      else if (/(^|\.)google\./.test(h)) de = 'google';
      else if (/bing\.com$/.test(h)) de = 'bing';
      else if (/instagram/.test(h) || /Instagram/.test(ua)) de = 'instagram';
      else if (/facebook|^fb\./.test(h) || /FBAN|FBAV/.test(ua)) de = 'facebook';
      else if (/whatsapp/.test(r)) de = 'whatsapp';
      else de = h || 'directo';
    }
    var K = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImdpbW9xcHVzcmRsdGxrcndzeWtyIiwicm9sZSI6ImFub24iLCJpYXQiOjE3ODI0MDA0NDIsImV4cCI6MjA5Nzk3NjQ0Mn0.xmxP3TGAkXNPsrIKSYj1A-NXrIN1JIyzl9Fv6_FP8Dw';
    fetch('https://gimoqpusrdltlkrwsykr.supabase.co/rest/v1/rpc/visita_iando', { method: 'POST', keepalive: true, headers: { apikey: K, Authorization: 'Bearer ' + K, 'Content-Type': 'application/json' }, body: JSON.stringify({ p_pagina: p.replace(/^\/|\/?(index)?(\.html)?$/g, '') || 'inicio', p_origen: de, p_destino: null }) }).catch(function () {});
  } catch (e) {}
})();
