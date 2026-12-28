// Dedos que se quedan pillados. A veces el móvil no avisa de que un dedo se ha levantado (gesto del sistema, aviso, llamada…)
// y el juego lo seguía dando por apoyado. Aquí se lleva la cuenta y se da por levantado el que ya no está. Igual en los tres juegos.
(() => {
  const vivos = new Map(); let dedos = [], espera = 0;
  const levanta = id => { const v = vivos.get(id); if (!v) return; vivos.delete(id); let e; try { e = new PointerEvent('pointercancel', { pointerId: id, pointerType: 'touch', bubbles: true }); } catch (x) { return; } (v.en && v.en.isConnected ? v.en : document.body || document).dispatchEvent(e); };
  const todos = () => [...vivos.keys()].forEach(levanta), op = { capture: true, passive: true };
  // si este es el único dedo, los de antes ya no están; va antes que el juego
  addEventListener('pointerdown', e => { if (e.pointerType != 'touch') return; if (e.isPrimary) [...vivos.keys()].forEach(k => k != e.pointerId && levanta(k)); vivos.set(e.pointerId, { en: e.target, x: e.clientX, y: e.clientY }); }, op);
  addEventListener('pointermove', e => { const v = vivos.get(e.pointerId); if (v) { v.x = e.clientX; v.y = e.clientY; } }, op);
  for (const t of ['pointerup', 'pointercancel']) addEventListener(t, e => { vivos.delete(e.pointerId); }, op);
  // con varios dedos a la vez: si hay más apuntados que tocando la pantalla, sobra el que no tiene un toque de verdad en su sitio
  const cuenta = () => { if (vivos.size <= dedos.length) return; const libres = new Set(vivos.keys()); for (const [x, y] of dedos) { let m = null, d = 1e9; for (const k of libres) { const v = vivos.get(k), q = Math.hypot(v.x-x, v.y-y); if (q < d) { d = q; m = k; } } libres.delete(m); } libres.forEach(levanta); };
  for (const t of ['touchstart', 'touchend', 'touchcancel']) addEventListener(t, e => { dedos = [...e.touches].map(t => [t.clientX, t.clientY]); clearTimeout(espera); espera = setTimeout(cuenta, 90); }, op);
  addEventListener('touchmove', e => { dedos = [...e.touches].map(t => [t.clientX, t.clientY]); }, op);
  addEventListener('blur', todos); addEventListener('pagehide', todos); document.addEventListener('visibilitychange', () => document.hidden && todos());
  window.DEDOS_VIVOS = vivos;
})();
