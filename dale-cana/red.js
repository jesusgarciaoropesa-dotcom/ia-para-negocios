// Conexión directa entre móviles. Uno crea la sala y reparte; los demás se conectan a él.
// El juego solo usa RED: si un día se cambia a un servidor, se cambia este archivo y nada más.
const RED = (() => {
  const VER = 1, MAX = 8, PRE = 'dalecana-oropesa-', ABC = 'ABCDEFGHJKLMNPRSTUVWXYZ', azar = (n, a) => Array.from(crypto.getRandomValues(new Uint8Array(n)), b => a[b % a.length]).join('');
  const lee = k => { try { return JSON.parse(localStorage.getItem('dalecana-' + k)); } catch (e) { return null; } }, pon = (k, v) => { try { localStorage.setItem('dalecana-' + k, JSON.stringify(v)); } catch (e) {} };
  let clave = lee('clave'); if (typeof clave != 'string' || clave.length != 12) pon('clave', clave = azar(12, ABC));
  const S = { al: {}, estado: 'fuera', codigo: '', jefe: false, id: 0, js: new Map(), amb: 'dia' };
  let peer = null, con = null, cons = new Map(), yo = null, ult = 0, ficha = '', lib = null, turno = 0, visto = 0, plazo = 0, oculto = 0, seq = 0, mio = null, tic = 0;
  const di = (k, ...a) => S.al[k] && S.al[k](...a);
  const num = (v, m) => { v = +v; return isFinite(v) ? Math.max(-m, Math.min(m, v)) : 0; };
  const limpia = j => ({ n: String(j && j.n || 'Anónimo').replace(/[^\p{L}\p{N} ._-]/gu, '').trim().slice(0, 12) || 'Anónimo', veh: Math.round(num(j && j.veh, 9)) & 3, col: Math.round(num(j && j.col, 9)) & 3 });
  const estadoDe = e => Array.isArray(e) && e.length >= 8 ? [num(e[0], 1e12), num(e[1], 1000), num(e[2], 1000), num(e[3], 1e5), num(e[4], 1e5), num(e[5], 80), num(e[6], 1.5), num(e[7], 255) | 0] : null;
  const envia = (c, m) => { try { if (c && c.open && !(m.t.toLowerCase() == 'e' && c.dataChannel && c.dataChannel.bufferedAmount > 6000)) c.send(m); } catch (e) {} };
  const todos = (m, menos) => cons.forEach((c, id) => id != menos && envia(c, m));
  const carga = () => lib || (lib = new Promise((si, no) => { const s = document.createElement('script'); s.src = 'peerjs.min.js?v=1'; s.onload = si; s.onerror = () => { lib = null; s.remove(); no(new Error('red')); }; document.body.append(s); }));
  const opc = () => { const o = { debug: 0, config: { iceServers: [{ urls: ['stun:stun.l.google.com:19302', 'stun:stun.cloudflare.com:3478'] }, { urls: ['turn:eu-0.turn.peerjs.com:3478', 'turn:eu-0.turn.peerjs.com:3478?transport=tcp'], username: 'peerjs', credential: 'peerjsp' }], sdpSemantics: 'unified-plan' } }; if (/^(127\.|localhost)/.test(location.hostname)) Object.assign(o, { host: '127.0.0.1', port: 9000, path: '/', secure: false }); if (ficha) o.token = ficha; return o; };
  const FALLO = { red: 'No hay conexión. Mira si tienes internet y prueba otra vez.', nadie: 'No encuentro esa sala. Mira que el código esté bien y que quien la creó tenga el juego abierto.', directo: 'Los dos móviles se ven, pero vuestras redes no les dejan conectar. Probad los dos con wifi, o cambiad de red uno de los dos.', ausente: 'Quien creó la sala no está en el juego ahora. Que lo abra y volved a probar.', llena: `La sala está llena: caben ${MAX}.`, version: 'No tenéis la misma versión del juego. Recargad la página los dos.', viejo: 'Este navegador no puede jugar en línea. Prueba con Safari o Chrome actualizados.' };
  function suelta() { turno++; clearTimeout(plazo); const p = peer; peer = con = null; cons.clear(); if (p) try { p.destroy(); } catch (e) {} }
  function salir(motivo) { const estaba = S.estado; suelta(); S.estado = 'fuera'; S.js.clear(); S.codigo = ''; S.jefe = false; clearInterval(tic); tic = 0; if (!motivo) pon('sala', null); if (estaba != 'fuera') di('fuera', motivo ? FALLO[motivo] : ''); }
  const apunta = () => pon('sala', { c: S.codigo, jefe: S.jefe, ficha, t: Date.now() });
  const arranca = () => { if (!tic) tic = setInterval(late, 66); };
  const baja = id => { const j = S.js.get(id), c = cons.get(id); cons.delete(id); S.js.delete(id); if (c) try { c.close(); } catch (e) {} if (j) { todos({ t: 'menos', id }); di('menos', j); } };

  /* ---------- quien crea la sala ---------- */
  async function crear(perfil, amb, vuelta) {
    suelta(); const mi = turno; yo = limpia(perfil); S.jefe = true; S.id = 1; S.amb = amb; S.js.clear(); S.estado = 'abriendo'; S.codigo = vuelta ? vuelta.c : azar(5, ABC); ficha = vuelta && vuelta.ficha || azar(16, ABC); let intentos = 0;
    try { await carga(); } catch (e) { return mi == turno && salir('red'); } if (mi != turno) return;
    const abre = () => { const p = peer = new Peer(PRE + S.codigo, opc());
      p.on('open', () => { if (mi != turno || S.estado == 'dentro') return; clearTimeout(plazo); S.estado = 'dentro'; apunta(); arranca(); di('dentro'); });
      p.on('connection', c => recibe(c, mi)); p.on('disconnected', () => { if (mi == turno && peer == p && !document.hidden) setTimeout(revive, 1500); });
      p.on('error', e => { if (mi != turno || peer != p) return; if (e.type == 'browser-incompatible') return salir('viejo'); if (e.type == 'unavailable-id' && S.estado == 'abriendo' && intentos++ < 4) { try { p.destroy(); } catch (x) {} if (!vuelta) S.codigo = azar(5, ABC); return setTimeout(() => mi == turno && abre(), vuelta ? 3000 : 50); } if (S.estado == 'abriendo') salir('red'); }); };
    plazo = setTimeout(() => mi == turno && S.estado == 'abriendo' && salir('red'), 25000); abre();
  }
  function recibe(c, mi) { let id = 0; const cierra = () => { if (mi == turno && id && cons.get(id) == c) baja(id); };
    c.on('data', m => { if (mi != turno || !m || typeof m != 'object') return;
      if (m.t == 'hola') { if (id) return; const adios = r => { envia(c, { t: 'no', r }); setTimeout(() => { try { c.close(); } catch (e) {} }, 800); }; if (m.v != VER) return adios('version'); const cl = String(m.k || '').slice(0, 12); for (const [i, j] of S.js) if (cl && j.k == cl) baja(i); if (S.js.size >= MAX - 1) return adios('llena'); id = 2; while (S.js.has(id)) id++; const j = { id, k: cl, ...limpia(m), e: null, t: Date.now() }; S.js.set(id, j); cons.set(id, c); envia(c, { t: 'sala', id, amb: S.amb, js: [{ id: 1, ...yo }, ...[...S.js.values()].filter(o => o != j).map(o => ({ id: o.id, n: o.n, veh: o.veh, col: o.col }))] }); todos({ t: 'mas', j: { id, n: j.n, veh: j.veh, col: j.col } }, id); return di('mas', j); }
      const j = id && S.js.get(id); if (!j) return; j.t = Date.now(); if (m.t == 'e') pone(j, m.s); else if (m.t == 'p') { todos({ t: 'p', id }, id); di('pita', j); } else if (m.t == 'adios') baja(id); });
    c.on('close', cierra); c.on('error', cierra); }

  /* ---------- quien entra ---------- */
  async function entrar(codigo, perfil, otra) {
    const era = otra && S.estado == 'volviendo'; suelta(); const mi = turno; if (perfil) yo = limpia(perfil); S.jefe = false; S.codigo = codigo; ficha = ''; if (!era) { S.js.clear(); S.estado = 'entrando'; } const ini = Date.now(), TOPE = era ? { nadie: 60000, ausente: 90000, directo: 60000, red: 60000 } : { nadie: 75000, ausente: 180000, directo: 34000, red: 25000 };
    try { await carga(); } catch (e) { return mi == turno && (era ? setTimeout(() => mi == turno && entrar(codigo, null, true), 4000) : salir('red')); } if (mi != turno) return;
    const p = peer = new Peer(opc()), falla = r => { if (mi != turno || S.estado == 'dentro') return; clearTimeout(plazo); if (Date.now() - ini > TOPE[r]) return salir(r); if (!era) di('espera', r); plazo = setTimeout(() => { if (mi != turno) return; if (p.destroyed) return salir('red'); if (p.disconnected) { try { p.reconnect(); } catch (e) {} return falla('red'); } llama(); }, 2500); };
    const llama = () => { if (con) try { con.close(); } catch (e) {} const c = con = p.connect(PRE + codigo, { reliable: false, serialization: 'json' }); if (!c) return falla('red'); clearTimeout(plazo); const contesta = () => { try { return !!c.peerConnection.remoteDescription; } catch (e) { return false; } }; plazo = setTimeout(() => { if (mi != turno || con != c) return; if (!contesta()) return falla('ausente'); plazo = setTimeout(() => falla('directo'), 10000); }, 6000);
      c.on('open', () => { if (con == c) envia(c, { t: 'hola', v: VER, k: clave, ...yo }); });
      c.on('data', m => { if (mi != turno || con != c || !m || typeof m != 'object') return; visto = Date.now();
        if (m.t == 'no') return salir(FALLO[m.r] ? m.r : 'red');
        if (m.t == 'sala') { clearTimeout(plazo); S.id = m.id; S.amb = String(m.amb); const antes = S.js; S.js = new Map(); (Array.isArray(m.js) ? m.js : []).slice(0, MAX).forEach(o => { const id = num(o.id, 99); S.js.set(id, { id, ...limpia(o), e: null, t: Date.now() }); }); const v = S.estado == 'volviendo'; S.estado = 'dentro'; apunta(); arranca(); antes.forEach(j => di('menos', j, true)); return di('dentro', v); }
        if (S.estado != 'dentro') return;
        if (m.t == 'E' && Array.isArray(m.e)) m.e.slice(0, MAX).forEach(q => { const j = Array.isArray(q) && S.js.get(q[0]); if (j) { j.t = Date.now(); pone(j, q[1]); } });
        else if (m.t == 'mas' && m.j) { const id = num(m.j.id, 99); if (id != S.id && S.js.size < MAX) { const j = { id, ...limpia(m.j), e: null, t: Date.now() }; S.js.set(id, j); di('mas', j); } }
        else if (m.t == 'menos') { const j = S.js.get(m.id); if (j) { S.js.delete(m.id); di('menos', j); } }
        else if (m.t == 'p') { const j = S.js.get(m.id); if (j) di('pita', j); }
        else if (m.t == 'fin') salir('cerrada'); });
      const cae = () => { if (mi != turno || con != c) return; if (S.estado == 'dentro') pierde(); }; c.on('close', cae); c.on('error', cae); };
    p.on('open', () => { if (mi == turno && !con) llama(); });
    p.on('error', e => { if (mi != turno) return; if (e.type == 'browser-incompatible') return salir('viejo'); if (S.estado == 'dentro') return; falla(e.type == 'peer-unavailable' ? 'nadie' : e.type == 'webrtc' ? 'directo' : 'red'); });
    p.on('disconnected', () => {}); plazo = setTimeout(() => falla('red'), 12000);
  }
  FALLO.cerrada = 'Quien creó la sala la ha cerrado. Puedes seguir paseando solo.';
  function pierde() { if (S.estado != 'dentro') return; S.estado = 'volviendo'; di('corte'); entrar(S.codigo, null, true); }
  const pone = (j, s) => { const e = estadoDe(s); if (e && (!j.e || e[0] > j.e[0] || j.e[0] - e[0] > 3000)) { j.e = e; j.te = performance.now(); } };
  const revive = () => { if (S.jefe && peer && !peer.destroyed && peer.disconnected) try { peer.reconnect(); } catch (e) {} };

  /* ---------- latido ---------- */
  function late() { const h = Date.now(); if (S.estado != 'dentro') return; if (h % 30000 < 70) apunta(); const m = di('yo'); if (m) mio = m; const s = mio && [Math.round(performance.now()), ...mio];
    if (S.jefe) { if (h - ult > 60) { ult = h; const E = [...S.js.values()].filter(j => j.e && performance.now() - j.te < 400).map(j => [j.id, j.e]); if (s) E.push([1, s]); if (E.length) cons.forEach((c, id) => envia(c, { t: 'E', e: E.filter(q => q[0] != id) })); } for (const [id, j] of S.js) if (h - j.t > 75000) baja(id); if (peer && peer.disconnected && h % 5000 < 70) revive(); }
    else { if (s) envia(con, { t: 'e', s }); else if (h - ult > 2000) { ult = h; envia(con, { t: 'v' }); } if (h - visto > 25000 && !document.hidden) pierde(); } }
  document.addEventListener('visibilitychange', () => { if (document.hidden) { oculto = Date.now(); return; } if (S.estado != 'dentro') return; const h = Date.now(); if (S.jefe) { S.js.forEach(j => j.t = h); if (h - oculto > 4000 && peer && !peer.destroyed) { try { if (!peer.disconnected) peer.disconnect(); } catch (e) {} setTimeout(revive, 300); } } else visto = Math.max(visto, h - 19000); });
  addEventListener('pagehide', () => { if (S.estado == 'dentro' && !S.jefe) envia(con, { t: 'adios' }); });
  return Object.assign(S, { MAX, crear, entrar, pita: () => S.estado == 'dentro' && (S.jefe ? todos({ t: 'p', id: 1 }) : envia(con, { t: 'p' })), salir: () => { if (S.estado == 'dentro') S.jefe ? todos({ t: 'fin' }) : envia(con, { t: 'adios' }); if (S.estado != 'fuera') { const p = peer; peer = null; setTimeout(() => { try { p && p.destroy(); } catch (e) {} }, 400); salir(); } }, reciente: () => { const s = lee('sala'); return s && /^[A-Z]{5}$/.test(s.c) && Date.now() - s.t < 9e5 ? s : null; }, enlace: () => location.origin + location.pathname + '#sala=' + S.codigo });
})();
