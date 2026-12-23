// Conexión directa entre móviles. Uno crea la sala y reparte; los demás se conectan a él.
// El juego solo usa RED: si un día se cambia a un servidor, se cambia este archivo y nada más.
// Vía de reserva: cuando dos redes no dejan conectar directo, los mensajes pasan cifrados por un servidor público de mensajería (MQTT).
const VIA = (() => {
  const local = /^(127\.|localhost)/.test(location.hostname), SITIOS = local ? ['ws://127.0.0.1:9001/mqtt'] : ['wss://public.cloud.shiftr.io:443|public', 'wss://broker.emqx.io:8084/mqtt', 'wss://broker.hivemq.com:8884/mqtt'];
  const te = new TextEncoder(), td = new TextDecoder(), hex = b => Array.from(b, x => x.toString(16).padStart(2, '0')).join(''), memo = {};
  const llaves = cod => memo[cod] || (memo[cod] = (async () => { const k = await crypto.subtle.importKey('raw', te.encode(cod), 'PBKDF2', false, ['deriveBits']), b = new Uint8Array(await crypto.subtle.deriveBits({ name: 'PBKDF2', hash: 'SHA-256', salt: te.encode('dale-cana-oropesa'), iterations: 60000 }, k, 384)); return { tema: 'dalecana/' + hex(b.slice(32)), k: await crypto.subtle.importKey('raw', b.slice(0, 32), 'AES-GCM', false, ['encrypt', 'decrypt']) }; })());
  const cierra = async (k, o) => { const iv = crypto.getRandomValues(new Uint8Array(12)), c = new Uint8Array(await crypto.subtle.encrypt({ name: 'AES-GCM', iv }, k, te.encode(JSON.stringify(o)))), r = new Uint8Array(12 + c.length); r.set(iv); r.set(c, 12); return r; }, abre = async (k, b) => JSON.parse(td.decode(await crypto.subtle.decrypt({ name: 'AES-GCM', iv: b.slice(0, 12) }, k, b.slice(12))));
  const txt = s => { const b = te.encode(s); return [b.length >> 8, b.length & 255, ...b]; }, trama = (t, c) => { let n = c.length; const L = []; do { let d = n % 128; n = n >> 7; if (n) d |= 128; L.push(d); } while (n); const r = new Uint8Array(1 + L.length + c.length); r[0] = t; r.set(L, 1); r.set(c, 1 + L.length); return r; };
  // cliente mínimo: conectar, suscribirse, publicar y latir
  function linea(url, oye, dice, sube) { let w = null, vivo = true, lat = 0, buf = new Uint8Array(0), pr = 0; const L = { lista: false, get cola() { return w ? w.bufferedAmount : 0; },
      manda: (t, d) => { if (!L.lista) return; const h = txt(t), c = new Uint8Array(h.length + d.length); c.set(h); c.set(d, h.length); try { w.send(trama(0x30, c)); } catch (e) {} },
      otra: () => { if (!vivo) return; const v = w; w = null; L.lista = false; clearInterval(lat); if (v) try { v.close(); } catch (e) {} abreLinea(); }, fin: () => { vivo = false; clearInterval(lat); clearTimeout(pr); setTimeout(() => { L.lista = false; if (w) try { w.close(); } catch (e) {} }, 400); } };
    function abreLinea() { clearTimeout(pr); let v; try { v = w = new WebSocket(url.split('|')[0], 'mqtt'); } catch (e) { return; } v.binaryType = 'arraybuffer'; buf = new Uint8Array(0); const cae = () => { if (w != v || !vivo) return; L.lista = false; clearInterval(lat); w = null; pr = setTimeout(abreLinea, 2500); }; v.onclose = v.onerror = cae;
      v.onopen = () => v.send(trama(0x10, new Uint8Array([...txt('MQTT'), 4, url.includes('|') ? 194 : 2, 0, 40, ...txt('dc' + hex(crypto.getRandomValues(new Uint8Array(9)))), ...(url.includes('|') ? [...txt(url.split('|')[1]), ...txt(url.split('|')[1])] : [])])));
      v.onmessage = e => { if (w != v) return; const n = new Uint8Array(e.data), b = new Uint8Array(buf.length + n.length); b.set(buf); b.set(n, buf.length); let i = 0; for (;;) { let q = i + 1, l = 0, m = 1, d; if (q >= b.length) break; do { d = b[q++]; l += (d & 127)*m; m *= 128; } while (d & 128 && q < b.length); if (d === undefined || d & 128 || q + l > b.length) break; const t = b[i] >> 4, c = b.slice(q, q + l); i = q + l; if (t == 2) { if (c[1]) { v.close(); break; } v.send(trama(0x82, new Uint8Array([0, 1, ...txt(oye), 0]))); lat = setInterval(() => { try { v.send(new Uint8Array([0xc0, 0])); } catch (x) {} }, 20000); } else if (t == 9) { L.lista = true; sube && sube(); } else if (t == 3) { const k = c[0] << 8 | c[1]; dice(c.slice(2 + k + (b[0] & 6 ? 2 : 0))); } } buf = b.slice(i); }; }
    abreLinea(); return L; }
  const canal = (manda, L) => { const H = {}, c = { open: true, srv: true, on: (k, f) => { (H[k] || (H[k] = [])).push(f); }, emite: (k, ...a) => (H[k] || []).forEach(f => f(...a)), send: manda, close: () => { c.open = false; }, get cola() { return L().cola; } }; return c; };
  // la sala escucha en todos los sitios; quien entra prueba con uno y luego con otro
  async function sala(cod, llega, lista) { const { tema, k } = await llaves(cod), gente = new Map(); const Ls = SITIOS.map((u, i) => { const L = linea(u, tema + '/s', async b => { let o; try { o = await abre(k, b); } catch (e) { return; } if (!o || typeof o.g != 'string' || !/^[a-f0-9]{12}$/.test(o.g)) return; const q = i + o.g; let c = gente.get(q); if (c && !c.open) { gente.delete(q); c = null; } if (!c) { if (!o.m || o.m.t != 'hola' || gente.size > 40) return; c = canal(async m => L.manda(tema + '/' + o.g, await cierra(k, m)), () => L); gente.set(q, c); llega(c); } c.emite('data', o.m); }, lista); return L; }); return { fin: () => Ls.forEach(L => L.fin()), otra: () => Ls.forEach(L => L.otra()), get lista() { return Ls.some(L => L.lista); } }; }
  async function entra(cod, n) { const { tema, k } = await llaves(cod), g = hex(crypto.getRandomValues(new Uint8Array(6))); let L; const c = canal(async m => L.manda(tema + '/s', await cierra(k, { g, m })), () => L); c.open = false; L = linea(SITIOS[n % SITIOS.length], tema + '/' + g, async b => { let m; try { m = await abre(k, b); } catch (e) { return; } c.emite('data', m); }, () => { c.open = true; c.emite('open'); }); c.close = () => { c.open = false; L.fin(); }; return c; }
  const mide = u => new Promise(r => { const t = performance.now(), tema = 'dalecana/prueba/' + hex(crypto.getRandomValues(new Uint8Array(8))); let t1 = 0; const L = linea(u, tema, () => { r([t1, Math.round(performance.now() - t) - t1]); L.fin(); }, () => { t1 = Math.round(performance.now() - t); L.manda(tema, te.encode('hola')); }); setTimeout(() => { r(null); L.fin(); }, 9000); });
  return { sala, entra, mide, SITIOS, n: SITIOS.length };
})();
const hazRed = (conf = {}) => {
  const VER = 1, MAX = 8, PRE = 'dalecana-oropesa-', ABC = 'ABCDEFGHJKLMNPRSTUVWXYZ', azar = (n, a) => Array.from(crypto.getRandomValues(new Uint8Array(n)), b => a[b % a.length]).join('');
  const lee = k => { try { return JSON.parse(localStorage.getItem('dalecana-' + k)); } catch (e) { return null; } }, pon = (k, v) => { if (!conf.prueba) try { localStorage.setItem('dalecana-' + k, JSON.stringify(v)); } catch (e) {} };
  let clave = lee('clave'); if (typeof clave != 'string' || clave.length != 12) pon('clave', clave = azar(12, ABC)); if (conf.prueba) clave = azar(12, ABC);
  const S = { al: {}, estado: 'fuera', codigo: '', jefe: false, id: 0, js: new Map(), amb: 'dia' };
  let peer = null, con = null, cons = new Map(), yo = null, ult = 0, ficha = '', lib = null, turno = 0, visto = 0, plazo = 0, oculto = 0, seq = 0, mio = null, tic = 0, puente = null, con2 = null, rit = 0, dato = '';
  const di = (k, ...a) => S.al[k] && S.al[k](...a);
  const num = (v, m) => { v = +v; return isFinite(v) ? Math.max(-m, Math.min(m, v)) : 0; };
  const limpia = j => ({ n: String(j && j.n || 'Anónimo').replace(/[^\p{L}\p{N} ._-]/gu, '').trim().slice(0, 12) || 'Anónimo', veh: Math.round(num(j && j.veh, 9)) & 3, col: Math.round(num(j && j.col, 9)) & 3 });
  const estadoDe = e => Array.isArray(e) && e.length >= 8 ? [num(e[0], 1e12), num(e[1], 1000), num(e[2], 1000), num(e[3], 1e5), num(e[4], 1e5), num(e[5], 80), num(e[6], 1.5), num(e[7], 255) | 0] : null;
  const envia = (c, m) => { try { if (c && c.open && !(m.t.toLowerCase() == 'e' && (c.srv ? c.cola : c.dataChannel && c.dataChannel.bufferedAmount) > 6000)) c.send(m); } catch (e) {} };
  const todos = (m, menos) => cons.forEach((c, id) => id != menos && envia(c, m));
  const carga = () => lib || (lib = new Promise((si, no) => { const s = document.createElement('script'); s.src = 'peerjs.min.js?v=1'; s.onload = si; s.onerror = () => { lib = null; s.remove(); no(new Error('red')); }; document.body.append(s); }));
  const opc = () => { const o = { debug: 0, config: { iceServers: [{ urls: ['stun:stun.l.google.com:19302', 'stun:stun.cloudflare.com:3478'] }, { urls: ['turn:eu-0.turn.peerjs.com:3478', 'turn:eu-0.turn.peerjs.com:3478?transport=tcp'], username: 'peerjs', credential: 'peerjsp' }], sdpSemantics: 'unified-plan' } }; if (/^(127\.|localhost)/.test(location.hostname)) Object.assign(o, { host: '127.0.0.1', port: 9000, path: '/', secure: false }); if (ficha) o.token = ficha; return o; };
  const FALLO = { red: 'No hay conexión. Mira si tienes internet y prueba otra vez.', nadie: 'No encuentro esa sala. Mira que el código esté bien y que quien la creó tenga el juego abierto.', directo: 'Los dos móviles se ven, pero vuestras redes no les dejan conectar. Probad los dos con wifi, o cambiad de red uno de los dos.', ausente: 'Quien creó la sala no está en el juego ahora. Que lo abra y volved a probar.', llena: `La sala está llena: caben ${MAX}.`, version: 'No tenéis la misma versión del juego. Recargad la página los dos.', viejo: 'Este navegador no puede jugar en línea. Prueba con Safari o Chrome actualizados.' };
  function suelta() { turno++; clearTimeout(plazo); const p = peer; if (con && con.srv) con.close(); peer = con = null; cons.clear(); if (puente) puente.fin(); puente = null; if (con2) con2.close(); con2 = null; if (p) try { p.destroy(); } catch (e) {} }
  function salir(motivo) { const estaba = S.estado; suelta(); S.estado = 'fuera'; S.js.clear(); S.codigo = ''; S.jefe = false; clearInterval(tic); tic = 0; S.srv = false; if (!motivo) pon('sala', null); if (estaba != 'fuera') di('fuera', motivo ? FALLO[motivo] + (dato && /nadie|ausente|directo|red/.test(motivo) ? ` (${dato})` : '') : ''); }
  const apunta = () => pon('sala', { c: S.codigo, jefe: S.jefe, ficha, t: Date.now() });
  const arranca = () => { if (!tic) tic = setInterval(late, 66); };
  const baja = id => { const j = S.js.get(id), c = cons.get(id); cons.delete(id); S.js.delete(id); if (c) try { c.close(); } catch (e) {} if (j) { todos({ t: 'menos', id }); di('menos', j); } };

  /* ---------- quien crea la sala ---------- */
  async function crear(perfil, amb, vuelta) {
    suelta(); const mi = turno; yo = limpia(perfil); S.jefe = true; S.id = 1; S.amb = amb; S.js.clear(); S.estado = 'abriendo'; S.codigo = vuelta ? vuelta.c : azar(5, ABC); ficha = vuelta && vuelta.ficha || azar(16, ABC); let intentos = 0;
    const listo = () => { if (mi != turno || S.estado == 'dentro') return; clearTimeout(plazo); S.estado = 'dentro'; apunta(); arranca(); di('dentro'); }; plazo = setTimeout(() => mi == turno && S.estado == 'abriendo' && salir('red'), 25000);
    if (conf.via != 'directa') VIA.sala(S.codigo, c => { if (mi == turno) recibe(c, mi); }, () => setTimeout(listo, S.estado == 'abriendo' && conf.via != 'servidor' ? 5000 : 0)).then(v => { if (mi == turno) puente = v; else v.fin(); }).catch(() => {});
    if (conf.via == 'servidor') return; try { await carga(); } catch (e) { return; } if (mi != turno) return;
    const abre = () => { const p = peer = new Peer(PRE + S.codigo, opc());
      p.on('open', listo);
      p.on('connection', c => recibe(c, mi)); p.on('disconnected', () => { if (mi == turno && peer == p && !document.hidden) setTimeout(revive, 1500); });
      p.on('error', e => { if (mi != turno || peer != p) return; if (e.type == 'browser-incompatible') return salir('viejo'); if (e.type == 'unavailable-id' && S.estado == 'abriendo' && intentos++ < 4) { try { p.destroy(); } catch (x) {} if (!vuelta) return crear(perfil, amb); return setTimeout(() => mi == turno && abre(), vuelta ? 3000 : 50); } }); }; abre();
  }
  const hola = (c, id) => envia(c, { t: 'sala', id, amb: S.amb, js: [{ id: 1, ...yo }, ...[...S.js.values()].filter(o => o.id != id).map(o => ({ id: o.id, n: o.n, veh: o.veh, col: o.col }))] });
  function recibe(c, mi) { let id = 0; const cierra = () => { if (mi == turno && id && cons.get(id) == c) baja(id); };
    c.on('data', m => { if (mi != turno || !m || typeof m != 'object') return;
      if (m.t == 'hola') { if (id) { if (c.srv && S.js.get(id)) hola(c, id); return; } const adios = r => { envia(c, { t: 'no', r }); setTimeout(() => { try { c.close(); } catch (e) {} }, 800); }; if (m.v != VER) return adios('version'); const cl = String(m.k || '').slice(0, 12); for (const [i, j] of S.js) if (cl && j.k == cl) baja(i); if (S.js.size >= MAX - 1) return adios('llena'); id = 2; while (S.js.has(id)) id++; const j = { id, k: cl, ...limpia(m), e: null, t: Date.now() }; S.js.set(id, j); cons.set(id, c); hola(c, id); todos({ t: 'mas', j: { id, n: j.n, veh: j.veh, col: j.col } }, id); return di('mas', j); }
      const j = id && S.js.get(id); if (!j) return; j.t = Date.now(); if (m.t == 'e') pone(j, m.s); else if (m.t == 'p') { todos({ t: 'p', id }, id); di('pita', j); } else if (m.t == 'adios') baja(id); });
    c.on('close', cierra); c.on('error', cierra); }

  /* ---------- quien entra ---------- */
  async function entrar(codigo, perfil, otra) {
    const era = otra && S.estado == 'volviendo'; suelta(); const mi = turno; if (perfil) yo = limpia(perfil); S.jefe = false; S.codigo = codigo; ficha = ''; if (!era) { S.js.clear(); S.estado = 'entrando'; } const ini = Date.now(), TOPE = era ? { nadie: 60000, ausente: 90000, directo: 60000, red: 60000 } : { nadie: 75000, ausente: 180000, directo: 34000, red: 25000 };
    const D = { p: 0, r: '-', s: 0 }; const anota = () => dato = `d${D.p}${D.r[0]} s${D.s}`; anota();
    // segunda vía: empieza a los pocos segundos si la directa no ha entrado
    let nv = 0; const reserva = async () => { if (mi != turno || S.estado == 'dentro' || conf.via == 'directa') return; if (con2) con2.close(); let c; try { c = await VIA.entra(codigo, nv++); } catch (e) { return; } if (mi != turno || S.estado == 'dentro') return c.close(); con2 = c; let rep = 0; const pide = () => { if (mi != turno || con2 != c || S.estado == 'dentro') return clearInterval(rep); envia(c, { t: 'hola', v: VER, k: clave, ...yo }); }; c.on('open', () => { D.s = 1; anota(); pide(); clearInterval(rep); rep = setInterval(pide, 2000); }); escucha(c); setTimeout(() => { if (con2 == c && S.estado != 'dentro') { clearInterval(rep); reserva(); } }, 9000); };
    const escucha = c => c.on('data', m => { if (mi != turno || !m || typeof m != 'object' || (con != c && con2 != c)) return; if (S.estado == 'dentro' && con != c) return; visto = Date.now();
        if (m.t == 'no') return salir(FALLO[m.r] ? m.r : 'red');
        if (m.t == 'sala') { if (S.estado == 'dentro') return; clearTimeout(plazo); if (con != c) { const v = con; con = c; if (v) try { v.close(); } catch (e) {} if (peer) { const q = peer; peer = null; try { q.destroy(); } catch (e) {} } } else if (con2) con2.close(); con2 = null; S.srv = !!c.srv; S.id = m.id; S.amb = String(m.amb); const antes = S.js; S.js = new Map(); (Array.isArray(m.js) ? m.js : []).slice(0, MAX).forEach(o => { const id = num(o.id, 99); S.js.set(id, { id, ...limpia(o), e: null, t: Date.now() }); }); const v = S.estado == 'volviendo'; S.estado = 'dentro'; apunta(); arranca(); antes.forEach(j => di('menos', j, true)); return di('dentro', v); }
        if (S.estado != 'dentro') return;
        if (m.t == 'E' && Array.isArray(m.e)) m.e.slice(0, MAX).forEach(q => { const j = Array.isArray(q) && S.js.get(q[0]); if (j) { j.t = Date.now(); pone(j, q[1]); } });
        else if (m.t == 'mas' && m.j) { const id = num(m.j.id, 99); if (id != S.id && S.js.size < MAX) { const j = { id, ...limpia(m.j), e: null, t: Date.now() }; S.js.set(id, j); di('mas', j); } }
        else if (m.t == 'menos') { const j = S.js.get(m.id); if (j) { S.js.delete(m.id); di('menos', j); } }
        else if (m.t == 'p') { const j = S.js.get(m.id); if (j) di('pita', j); }
        else if (m.t == 'fin') salir('cerrada'); });
    if (conf.via != 'directa') setTimeout(reserva, conf.via == 'servidor' ? 0 : 1800); if (conf.via == 'servidor') { plazo = setTimeout(() => mi == turno && S.estado != 'dentro' && salir('nadie'), 40000); return; }
    let sinLib = 0; const conLib = async () => { try { await carga(); return 1; } catch (e) { if (mi != turno || S.estado == 'dentro') return 0; if (sinLib++ > 8) { salir('red'); return 0; } await new Promise(r => setTimeout(r, 4000)); return mi == turno ? conLib() : 0; } }; if (!await conLib() || mi != turno || S.estado == 'dentro') return;
    const p = peer = new Peer(opc()), falla = r => { if (mi != turno || S.estado == 'dentro') return; clearTimeout(plazo); if (Date.now() - ini > TOPE[r]) return salir(r); if (!era) di('espera', r); plazo = setTimeout(() => { if (mi != turno) return; if (p.destroyed) return falla('red'); if (p.disconnected) { try { p.reconnect(); } catch (e) {} return falla('red'); } llama(); }, 2500); };
    const llama = () => { if (con) try { con.close(); } catch (e) {} const c = con = p.connect(PRE + codigo, { reliable: false, serialization: 'json' }); if (!c) return falla('red'); clearTimeout(plazo); const contesta = () => { try { return !!c.peerConnection.remoteDescription; } catch (e) { return false; } }; plazo = setTimeout(() => { if (mi != turno || con != c || S.estado == 'dentro') return; D.r = contesta() ? c.peerConnection.iceConnectionState : 'x'; anota(); if (!contesta()) return falla('ausente'); plazo = setTimeout(() => falla('directo'), 10000); }, 6000);
      c.on('open', () => { if (con == c && S.estado != 'dentro') envia(c, { t: 'hola', v: VER, k: clave, ...yo }); });
      escucha(c);
      const cae = () => { if (mi != turno || con != c) return; if (S.estado == 'dentro') pierde(); }; c.on('close', cae); c.on('error', cae); };
    p.on('open', () => { D.p = 1; anota(); if (mi == turno && !con && S.estado != 'dentro') llama(); });
    p.on('error', e => { if (mi != turno) return; if (e.type == 'browser-incompatible') return salir('viejo'); if (S.estado == 'dentro') return; falla(e.type == 'peer-unavailable' ? 'nadie' : e.type == 'webrtc' ? 'directo' : 'red'); });
    p.on('disconnected', () => {}); plazo = setTimeout(() => falla('red'), 12000);
  }
  S.via = () => S.srv ? 'servidor' : 'directa';
  FALLO.cerrada = 'Quien creó la sala la ha cerrado. Puedes seguir paseando solo.';
  function pierde() { if (S.estado != 'dentro') return; S.estado = 'volviendo'; di('corte'); entrar(S.codigo, null, true); }
  const pone = (j, s) => { const e = estadoDe(s); if (e && (!j.e || e[0] > j.e[0] || j.e[0] - e[0] > 3000)) { j.e = e; j.te = performance.now(); } };
  const revive = () => { if (S.jefe && peer && !peer.destroyed && peer.disconnected) try { peer.reconnect(); } catch (e) {} };

  /* ---------- latido ---------- */
  function late() { const h = Date.now(); if (S.estado != 'dentro') return; if (h % 30000 < 70) apunta(); const m = di('yo'); if (m) mio = m; const s = mio && [Math.round(performance.now()), ...mio];
    if (S.jefe) { if (h - ult > 60) { ult = h; const E = [...S.js.values()].filter(j => j.e && performance.now() - j.te < 400).map(j => [j.id, j.e]); if (s) E.push([1, s]); rit++; cons.forEach((c, id) => (!c.srv || rit % 2) && envia(c, { t: 'E', e: E.filter(q => q[0] != id) })); } for (const [id, j] of S.js) if (h - j.t > 75000) baja(id); if (peer && peer.disconnected && h % 5000 < 70) revive(); }
    else { rit++; if (s) (!con.srv || rit % 2) && envia(con, { t: 'e', s }); else if (h - ult > 2000) { ult = h; envia(con, { t: 'v' }); } if (h - visto > (con.srv ? 9000 : 25000) && !document.hidden) pierde(); } }
  document.addEventListener('visibilitychange', () => { if (document.hidden) { oculto = Date.now(); return; } if (S.estado != 'dentro') return; const h = Date.now(); if (S.jefe) { S.js.forEach(j => j.t = h); if (h - oculto > 4000 && puente) puente.otra(); if (h - oculto > 4000 && peer && !peer.destroyed) { try { if (!peer.disconnected) peer.disconnect(); } catch (e) {} setTimeout(revive, 300); } } else visto = Math.max(visto, h - (con && con.srv ? 5000 : 19000)); });
  addEventListener('pagehide', () => { if (S.estado == 'dentro' && !S.jefe) envia(con, { t: 'adios' }); });
  return Object.assign(S, { MAX, crear, entrar, pita: () => S.estado == 'dentro' && (S.jefe ? todos({ t: 'p', id: 1 }) : envia(con, { t: 'p' })), salir: () => { if (S.estado == 'dentro') S.jefe ? todos({ t: 'fin' }) : envia(con, { t: 'adios' }); if (S.estado != 'fuera') { const p = peer; peer = null; setTimeout(() => { try { p && p.destroy(); } catch (e) {} }, 400); salir(); } }, reciente: () => { const s = lee('sala'); return s && /^[A-Z]{5}$/.test(s.c) && Date.now() - s.t < 9e5 ? s : null; }, enlace: () => location.origin + location.pathname + '#sala=' + S.codigo });
};
const RED = hazRed();
