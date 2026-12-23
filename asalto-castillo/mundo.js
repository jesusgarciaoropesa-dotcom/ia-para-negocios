// La zona de combate: recorta Oropesa al barrio del castillo, cierra las salidas, coloca parapetos y resuelve choques, disparos y caminos.
const ZONA = { x0: -275, x1: 45, z0: -345, z1: 20, margen: 170 };
{ // solo se levanta el casco que se puede ver desde aquí: carga antes y ocupa menos memoria
  const { x0, x1, z0, z1, margen: M } = ZONA, X0 = x0-M, X1 = x1+M, Z0 = z0-M, Z1 = z1+M;
  const toca = (a, k = 10) => { let p = 1e9, q = -1e9, r = 1e9, s = -1e9; for (let i = 0; i < a.length; i += 2) { p = Math.min(p, a[i]/k); q = Math.max(q, a[i]/k); r = Math.min(r, a[i+1]/k); s = Math.max(s, a[i+1]/k); } return q > X0 && p < X1 && s > Z0 && r < Z1; };
  OROPESA.casas = OROPESA.casas.filter(c => toca(c[4])); OROPESA.muros = OROPESA.muros.filter(m => toca(m[1])); OROPESA.calles = OROPESA.calles.filter(c => toca(c[1]));
  for (const k of ['prado', 'via', 'pavi']) OROPESA[k] = OROPESA[k].filter(p => toca(p[0]));
  for (const k of ['arboles', 'olivos']) OROPESA[k] = OROPESA[k].filter(a => toca([a[0], a[1]]));
  // sin rótulos de negocios de verdad
  NEGOCIOS.length = 0; const en = q => { const [X, Y] = HOJAS[q.h], a = X+q.p[0]/1396*160, b = Y+99*(1-q.p[1]/863), [x, z] = PX((a+576230)/.3, (4854450-b)/.3); return x > X0 && x < X1 && z > Z0 && z < Z1; };
  const F = FACHADAS.filter(en).map(q => ({ ...q, v: q.v.filter(v => v.t != 'r') })); FACHADAS.length = 0; FACHADAS.push(...F);
  Object.assign(MUNDO, { x0: x0-40, z0: z0-40, W: x1-x0+80, H: z1-z0+80 });
}
const SITIOS = [{ n: 'A', t: 'el castillo', x: -112, z: -271, r: 9 }, { n: 'B', t: 'la plaza', x: -124, z: -94, r: 10 }];
const SALIDAS = [{ x: -233, z: -62, a: 0 }, { x: -62, z: -183, a: 0 }]; // 0 asalto, 1 defensa
// vallas que cierran las calles: x, z, ángulo de la valla, medio largo
const VALLAS = [[-259, -216, 0, 6], [-284, -200, 1.57, 9], [-284, -100, 1.45, 5], [-223, 8, 0, 6], [-121, -10, .3, 6], [-52, -323, -.35, 10], [38, -159, 1.5, 6], [31, -83, 1.05, 5]];
// parapetos: tipo, x, z, giro
const PARAPETOS = [
  // sitio A y calle del castillo
  ['cajas', -117, -266, .5], ['sacos', -100, -276, 1], ['paca', -108, -280, .3], ['bidones', -127, -262, 0], ['caja', -92, -285, .7], ['sacos', -140, -255, 1.1], ['caja', -152, -248, .4], ['bidones', -176, -238, 0], ['paca', -192, -228, .5], ['sacos', -214, -217, .9], ['caja', -78, -290, .6], ['bidones', -62, -301, 0],
  // sitio B y plaza
  ['cajas', -128, -98, .3], ['sacos', -115, -84, 1.9], ['paca', -138, -108, .2], ['caja', -108, -112, .8], ['bidones', -118, -72, 0], ['sacos', -150, -116, 1.2], ['paca', -98, -118, 1.1], ['caja', -88, -130, .5], ['sacos', -128, -118, .1], ['paca', -110, -98, .6],
  // norte de la iglesia
  ['sacos', -158, -179, 1.6], ['caja', -140, -176, .3], ['paca', -122, -186, .2], ['bidones', -168, -160, 0], ['caja', -98, -183, .7], ['sacos', -84, -176, 1.4], ['paca', -170, -190, .4],
  // calles de los lados
  ['caja', -205, -194, .2], ['bidones', -234, -200, 0], ['caja', -251, -196, .5], ['paca', -28, -268, .4], ['caja', -44, -300, .3], ['bidones', 1, -221, 0], ['caja', 21, -192, .1], ['paca', 14, -164, .2], ['caja', -22, -170, .4], ['bidones', -26, -50, 0], ['caja', -72, -86, .6], ['caja', -229, -20, .3], ['caja', -178, -40, .6], ['bidones', -66, -230, 0]];

const MAPA = (() => {
  let campo, tapas = [], aristas = {}, NW, NH, paso, coste; const CE = 1.5, X0 = ZONA.x0-20, Z0 = ZONA.z0-20, cub = 10, lim = (v, a, b) => Math.max(a, Math.min(b, v));
  const mM = new THREE.MeshLambertMaterial({ vertexColors: true }), mTexto = {};
  const caja = (x, z, a, hw, hd, h, y = alto(x, z)) => { const t = { x, z, y, h, hw, hd, c: Math.cos(a), s: Math.sin(a), r: Math.hypot(hw, hd) }; tapas.push(t); return t; };
  const local = (t, x, z) => { const dx = x-t.x, dz = z-t.z; return [dx*t.c-dz*t.s, dx*t.s+dz*t.c]; };

  function pintaParapetos(E, o) { // o: Obra con texturas en trozos
    const madera = (y, w, x = 0, z = 0) => { o.con(null, () => { o.caja(x, y+.02, z, w-.06, w-.04, w-.06, '#80603a'); const g = w/2, b = '#654828'; for (const s of [-1, 1]) { for (const v of [0, w-.16]) { o.caja(x, y+v, z+s*(g-.03), w, .16, .08, b); o.caja(x+s*(g-.03), y+v, z, .08, .16, w, b); } for (const q of [-1, 1]) o.caja(x+s*(g-.06), y, z+q*(g-.06), .15, w, .15, b); } for (const s of [-1, 1]) for (let i = -1; i <= 1; i++) o.caja(x+i*w*.27, y+.16, z+s*(g-.035), .025, w-.32, .02, '#5f4123'); }); };
    for (const [t, x, z, a] of PARAPETOS) { const y = alto(x, z)-.05; o.en(x, y, z, a);
      if (t == 'caja') { madera(0, 1.3); caja(x, z, a, .65, .65, 1.27); }
      else if (t == 'cajas') { madera(0, 1.4); madera(0, 1.4, 1.5, .1); madera(1.4, 1.2, .5, 0); const k = (u, v) => [x+u*Math.cos(a)+v*Math.sin(a), z-u*Math.sin(a)+v*Math.cos(a)]; caja(...k(.75, .05), a, 1.45, .75, 1.38, y+.02); caja(...k(.5, 0), a, .6, .6, 2.55, y+.02); }
      else if (t == 'sacos') { for (let f = 0; f < 4; f++) for (let i = 0; i < (f % 2 ? 4 : 5); i++) for (const q of f < 3 ? [-.2, .2] : [0]) o.geo(new THREE.SphereGeometry(.38, 7, 5).scale(1.02, .42, .62), ['#b5a27a', '#a8966f', '#bfae87'][(i+f) % 3], (i-(f % 2 ? 1.5 : 2))*.68, .14+f*.27, q); caja(x, z, a, 1.7, .46, 1.1); }
      else if (t == 'paca') { for (const [w, v, d] of [[0, 0, 0], [0, .92, .1]]) { o.caja(w, v, d, 2, .9, 1.05, '#b08d47', '#bf9c52'); for (const s of [-.55, .55]) o.caja(s, v-.01, d, .05, .93, 1.08, '#8f5a30'); } caja(x, z, a, 1, .56, 1.78); }
      else if (t == 'bidones') { [[0, 0, '#3b5260'], [.82, .1, '#7a3327'], [.35, .75, '#3b5260']].forEach(([u, v, c]) => { o.tubo(u, 0, v, .38, .38, 1.15, 12, c, '#23292e'); for (const h of [.05, .4, .76, 1.09]) o.tubo(u, h, v, .405, .405, .05, 12, c); }); const c = Math.cos(a), s = Math.sin(a); caja(x+.4*c+.3*s, z-.4*s+.3*c, a, .8, .7, 1.12); } }
    for (const [x, z, a, L] of VALLAS) { const y = alto(x, z); o.en(x, y, z, a); const n = Math.round(L*2/.42); for (let i = 0; i < n; i++) { const u = -L+(i+.5)*L*2/n, h = 3+((i*7) % 5)*.05; const X = x+u*Math.cos(a), Z = z-u*Math.sin(a), d = alto(X, Z)-y; o.caja(u, d-.3, 0, L*2/n-.03, h+.3, .09, ['#8b6a45', '#7d5e3c', '#96754e'][i % 3]); if (i % 6 == 0) { o.caja(u, d-.3, -.16, .2, h+.5, .2, '#5d452b'); o.caja(u, d-.3, .16, .2, h+.5, .2, '#5d452b'); } if (i % 6 < 5) for (const s of [-1, 1]) o.caja(u+.2, d+1.5, s*.09, .5, .32, .04, i % 2 ? '#c5372c' : '#efe7d6'); } }
  }

  function prepara(pueblo) { // campo de distancias, paredes exactas para los impactos y rejilla de caminos
    const lejos = t => !pueblo.coches.some(c => Math.hypot(c.position.x-t[0], c.position.z-t[1]) < 1.6 && t[2] == 1.05);
    for (const c of pueblo.coches) { const { x, z } = c.position; if (x < X0 || x > ZONA.x1 || z < Z0 || z > ZONA.z1) continue; caja(x, z, c.rotation.y, .98, 2.05, 1.05); caja(x, z, c.rotation.y, .8, 1.2, 1.6); }
    const vallas = []; for (const [x, z, a, L] of VALLAS) for (let u = -L; u <= L; u += .8) vallas.push([x+u*Math.cos(a), z-u*Math.sin(a), .8]);
    for (const f of pueblo.reales) for (let u = -f.w/2+.5; u <= f.w/2-.4; u += .7) vallas.push([f.x+u*Math.cos(f.r)-.75*Math.sin(f.r), f.z-u*Math.sin(f.r)-.75*Math.cos(f.r), .85]); // las fachadas copiadas de fotos sobresalen algo del plano
    campo = campoLibre([...pueblo.topes.filter(lejos), ...vallas]);
    const mete = (a, b, c, d) => { const L = Math.hypot(c-a, d-b); if (L < .05) return; const e = [a, b, c, d]; for (let i = Math.floor(Math.min(a, c)/cub); i <= Math.floor(Math.max(a, c)/cub); i++) for (let j = Math.floor(Math.min(b, d)/cub); j <= Math.floor(Math.max(b, d)/cub); j++) (aristas[i+'_'+j] = aristas[i+'_'+j] || []).push(e); };
    for (const c of OROPESA.casas) { const p = c[4]; for (let i = 0; i < p.length; i += 2) { const k = (i+2) % p.length; mete(p[i]/10, p[i+1]/10, p[k]/10, p[k+1]/10); } } for (const [, p] of OROPESA.muros) for (let i = 0; i < p.length-2; i += 2) mete(p[i]/10, p[i+1]/10, p[i+2]/10, p[i+3]/10);
    NW = Math.ceil((ZONA.x1+20-X0)/CE); NH = Math.ceil((ZONA.z1+20-Z0)/CE); coste = new Float32Array(NW*NH);
    for (let j = 1; j < NH-1; j++) for (let i = 1; i < NW-1; i++) { const x = X0+(i+.5)*CE, z = Z0+(j+.5)*CE, d = libre(x, z, .62); coste[j*NW+i] = d ? 1+Math.max(0, 1.7-campo(x, z))*1.4 : 0; }
    // solo cuenta lo que se alcanza andando desde la salida
    const v = new Uint8Array(NW*NH), Q = [cerca(celda(SALIDAS[0].x, SALIDAS[0].z))]; v[Q[0]] = 1; while (Q.length) { const c = Q.pop(); for (const d of [1, -1, NW, -NW]) if (coste[c+d] && !v[c+d]) { v[c+d] = 1; Q.push(c+d); } } for (let i = 0; i < v.length; i++) if (!v[i]) coste[i] = 0;
  }
  const libre = (x, z, r) => { if (campo(x, z) < r+.05) return false; for (const t of tapas) { if (Math.abs(x-t.x) > t.r+r || Math.abs(z-t.z) > t.r+r) continue; const [u, v] = local(t, x, z); if (Math.abs(u) < t.hw+r && Math.abs(v) < t.hd+r) return false; } return true; };
  const suelo = (x, z, y = -1e9) => { let s = alto(x, z)+.06; for (const t of tapas) { if (Math.abs(x-t.x) > t.r || Math.abs(z-t.z) > t.r || y < t.y+t.h-.35) continue; const [u, v] = local(t, x, z); if (Math.abs(u) < t.hw+.2 && Math.abs(v) < t.hd+.2) s = Math.max(s, t.y+t.h); } return s; };
  function choca(e, r) { // empuja a e fuera de paredes y parapetos
    for (let k = 0; k < 3; k++) { const d = campo(e.x, e.z); if (d < r+.12) { let gx = campo(e.x+.6, e.z)-campo(e.x-.6, e.z), gz = campo(e.x, e.z+.6)-campo(e.x, e.z-.6); const l = Math.hypot(gx, gz) || 1; e.x += gx/l*(r+.12-d); e.z += gz/l*(r+.12-d); }
      for (const t of tapas) { if (Math.abs(e.x-t.x) > t.r+r || Math.abs(e.z-t.z) > t.r+r || e.y > t.y+t.h-.35) continue; const [u, v] = local(t, e.x, e.z), cu = lim(u, -t.hw, t.hw), cv = lim(v, -t.hd, t.hd); let du = u-cu, dv = v-cv, q = Math.hypot(du, dv); if (q > r) continue; if (q < .001) { const a = t.hw-Math.abs(u), b = t.hd-Math.abs(v); if (a < b) { du = Math.sign(u) || 1; dv = 0; q = -a; } else { du = 0; dv = Math.sign(v) || 1; q = -b; } } else { du /= q; dv /= q; } const m = r-q, pu = du*m, pv = dv*m; e.x += pu*t.c+pv*t.s; e.z += -pu*t.s+pv*t.c; } } }
  function rayo(x, y, z, dx, dy, dz, max) { // primer choque con pared, parapeto o suelo; dirección unitaria
    let T = max, n = null, que = null; const H = Math.hypot(dx, dz);
    for (const t of tapas) { const px = t.x-x, pz = t.z-z, a = px*dx+pz*dz; if (a < -t.r-1 || Math.abs(px*dz-pz*dx) > t.r*Math.max(H, .2)+.1) continue; const [u, v] = local(t, x, z), du = dx*t.c-dz*t.s, dv = dx*t.s+dz*t.c; let t0 = 0, t1 = T, k = 0, sg = 1; const O = [u, y-(t.y+t.h/2), v], D = [du, dy, dv], M = [t.hw, t.h/2, t.hd]; let ok = true;
      for (let i = 0; i < 3; i++) { if (Math.abs(D[i]) < 1e-6) { if (Math.abs(O[i]) > M[i]) { ok = false; break; } continue; } let a0 = (-M[i]-O[i])/D[i], a1 = (M[i]-O[i])/D[i], s = -1; if (a0 > a1) { [a0, a1] = [a1, a0]; s = 1; } if (a0 > t0) { t0 = a0; k = i; sg = s; } t1 = Math.min(t1, a1); if (t0 > t1) { ok = false; break; } }
      if (ok && t0 < T && t0 > 0) { T = t0; que = 'tapa'; n = k == 1 ? [0, sg, 0] : k == 0 ? [sg*t.c, 0, -sg*t.s] : [sg*t.s, 0, sg*t.c]; } }
    let s = 0; for (let i = 0; i < 400 && s < T; i++) { const X = x+dx*s, Y = y+dy*s, Z = z+dz*s, g = Y-alto(X, Z)-.05; if (g < 0) { T = s; que = 'suelo'; n = [0, 1, 0]; break; } if (g > 26) break; const d = campo(X, Z);
      if (d < .03) { if (s < T) { let b = pared(x, z, dx, dz, s, H); T = b ? Math.min(b[0], T) : s; if (b) n = b[1]; else { const gx = campo(X+.7, Z)-campo(X-.7, Z), gz = campo(X, Z+.7)-campo(X, Z-.7), l = Math.hypot(gx, gz) || 1; n = [gx/l, 0, gz/l]; } que = 'pared'; } break; }
      s += Math.max(.1, Math.min(H > .05 ? d*.95/H : 9, dy < 0 ? Math.max(.1, g/(-dy+.25)) : 9)); }
    return { t: T, n, que }; }
  function pared(x, z, dx, dz, s, H) { let m = null; const X = x+dx*s, Z = z+dz*s; for (let i = Math.floor((X-3)/cub); i <= Math.floor((X+3)/cub); i++) for (let j = Math.floor((Z-3)/cub); j <= Math.floor((Z+3)/cub); j++) for (const [a, b, c, d] of aristas[i+'_'+j] || []) { const ex = c-a, ez = d-b, D = dx*ez-dz*ex; if (Math.abs(D) < 1e-6) continue; const t = ((a-x)*ez-(b-z)*ex)/D, q = ((a-x)*dz-(b-z)*dx)/D; if (q < 0 || q > 1 || t < s-1.6 || t > s+2 || (m && t > m[0])) continue; const l = Math.hypot(ex, ez), g = D > 0 ? -1 : 1; m = [t, [g*ez/l, 0, -g*ex/l]]; } return m; }
  const ve = (x, y, z, X, Y, Z) => { const dx = X-x, dy = Y-y, dz = Z-z, l = Math.hypot(dx, dy, dz) || 1; return rayo(x, y, z, dx/l, dy/l, dz/l, l).t >= l-.05; };
  const celda = (x, z) => lim(Math.floor((z-Z0)/CE), 1, NH-2)*NW+lim(Math.floor((x-X0)/CE), 1, NW-2), centro = c => [X0+(c % NW+.5)*CE, Z0+(Math.floor(c/NW)+.5)*CE];
  const cerca = c => { if (coste[c]) return c; for (let r = 1; r < 12; r++) for (let j = -r; j <= r; j++) for (let i = -r; i <= r; i++) if (Math.max(Math.abs(i), Math.abs(j)) == r && coste[c+j*NW+i]) return c+j*NW+i; return c; };
  const recto = (a, b) => { const l = Math.hypot(b[0]-a[0], b[1]-a[1]), n = Math.ceil(l/.6); for (let i = 1; i < n; i++) if (!libre(a[0]+(b[0]-a[0])*i/n, a[1]+(b[1]-a[1])*i/n, .6)) return false; return true; };
  let G, De, marca, vuelta = 0;
  function camino(x, z, X, Z, extra) { // A* con montículo; extra encarece zonas para que no vayan todos por el mismo sitio
    if (!G) { G = new Float32Array(NW*NH); De = new Int32Array(NW*NH); marca = new Int32Array(NW*NH); } vuelta += 2; const ini = cerca(celda(x, z)), fin = cerca(celda(X, Z)), fi = fin % NW, fj = Math.floor(fin/NW), h = c => { const a = Math.abs(c % NW-fi), b = Math.abs(Math.floor(c/NW)-fj); return Math.max(a, b)+.414*Math.min(a, b); };
    const M = [], P = []; const mete = (c, p) => { let i = M.length; M.push(c); P.push(p); while (i) { const q = (i-1) >> 1; if (P[q] <= p) break; M[i] = M[q]; P[i] = P[q]; i = q; } M[i] = c; P[i] = p; }, saca = () => { const r = M[0], c = M.pop(), p = P.pop(), n = M.length; if (n) { let i = 0; for (;;) { let k = 2*i+1; if (k >= n) break; if (k+1 < n && P[k+1] < P[k]) k++; if (P[k] >= p) break; M[i] = M[k]; P[i] = P[k]; i = k; } M[i] = c; P[i] = p; } return r; };
    G[ini] = 0; marca[ini] = vuelta; De[ini] = -1; mete(ini, h(ini)); let ok = false; while (M.length) { const c = saca(); if (c == fin) { ok = true; break; } if (marca[c] == vuelta+1) continue; marca[c] = vuelta+1; for (let k = 0; k < 8; k++) { const di = [1, -1, 0, 0, 1, 1, -1, -1][k], dj = [0, 0, 1, -1, 1, -1, 1, -1][k], q = c+dj*NW+di; if (!coste[q] || marca[q] == vuelta+1 || (k > 3 && (!coste[c+di] || !coste[c+dj*NW]))) continue; let g = G[c]+(k > 3 ? 1.414 : 1)*coste[q]; if (extra) { const [a, b] = centro(q); if (Math.hypot(a-extra[0], b-extra[1]) < extra[2]) g += 4; } if (marca[q] != vuelta || g < G[q]) { G[q] = g; De[q] = c; marca[q] = vuelta; mete(q, g+h(q)); } } }
    if (!ok) return []; const L = []; for (let c = fin; c != -1; c = De[c]) L.push(centro(c)); L.reverse(); const S = [L[0]]; let i = 0; while (i < L.length-1) { let k = Math.min(L.length-1, i+16); while (k > i+1 && !recto(L[i], L[k])) k--; S.push(L[k]); i = k; } S.shift(); return S; }
  const azar = (x, z, r, rmin = 0) => { for (let k = 0; k < 60; k++) { const a = Math.random()*6.283, d = rmin+Math.sqrt(Math.random())*(r-rmin), X = x+Math.cos(a)*d, Z = z+Math.sin(a)*d; if (coste[celda(X, Z)] && libre(X, Z, .7)) return [X, Z]; } const c = centro(cerca(celda(x, z))); return c; };
  return { prepara, pintaParapetos, libre, suelo, choca, rayo, ve, camino, azar, tapas, pisable: (x, z) => coste[celda(x, z)] > 0, get campo() { return campo; }, get rejilla() { return { NW, NH, CE, X0, Z0, coste }; } };
})();
