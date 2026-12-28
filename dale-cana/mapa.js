// Pasa los datos reales (datos.js) a terreno y circuitos. 1 unidad de juego ≈ 0,67 m reales: todo está ampliado 1,5 veces
// por igual, y las calles más estrechas se ensanchan un poco más para que quepan dos vehículos.
const ESC = .3 * 1.15;
const PX = (x, y) => [(x - 1300) * ESC, (y - 1350) * ESC]; // píxel de la hoja del IGN -> mundo

const MUNDO = { x0: -897, z0: -776.25, W: 1962, H: 2040 }; // límites del plano
const altoB = (() => { // altitud real suavizada (malla de 80 m, interpolación cúbica), con las pendientes a escala
  const A = OROPESA.alt, V = A.v, N = A.n, M = A.m, g = (i, j) => V[Math.max(0, Math.min(M-1, j))*N + Math.max(0, Math.min(N-1, i))];
  const c = (a, b, d, e, t) => .5*(2*b + (d-a)*t + (2*a-5*b+4*d-e)*t*t + (3*b-a-3*d+e)*t*t*t);
  return (x, z) => { const u = Math.max(0, Math.min(N-1.001, (x-A.x0)/A.paso)), v = Math.max(0, Math.min(M-1.001, (z-A.z0)/A.paso)), i = Math.floor(u), j = Math.floor(v), f = u-i, h = v-j;
    const q = k => c(g(i-1,j+k), g(i,j+k), g(i+1,j+k), g(i+2,j+k), f); return (c(q(-1), q(0), q(1), q(2), h) - 416) * 1.5; };
})();
// Ronda Adentro: la calle de arriba, detrás de la muralla de la Calzada Real
const alzado = (() => { const m = OROPESA.muralla || [], P = []; for (let i = 0; i < m.length; i += 2) P.push([m[i], m[i+1]]); const L = [0]; for (let i = 1; i < P.length; i++) L.push(L[i-1]+Math.hypot(P[i][0]-P[i-1][0], P[i][1]-P[i-1][1])); const T = L[L.length-1], x0 = Math.min(...P.map(p => p[0]))-1, x1 = Math.max(...P.map(p => p[0]))+1, z0 = Math.min(...P.map(p => p[1]))-10, z1 = Math.max(...P.map(p => p[1]))+1, su = t => { t = Math.max(0, Math.min(1, t)); return t*t*(3-2*t); };
  return (x, z) => { if (!P.length || x < x0 || x > x1 || z < z0 || z > z1) return 0; let b = null; for (let i = 1; i < P.length; i++) { const [ax, az] = P[i-1], dx = P[i][0]-ax, dz = P[i][1]-az, l = L[i]-L[i-1], t = Math.max(0, Math.min(1, ((x-ax)*dx+(z-az)*dz)/l/l)), px = x-ax-dx*t, pz = z-az-dz*t, d = Math.hypot(px, pz); if (!b || d < b[0]) b = [d, L[i-1]+l*t, (px*dz-pz*dx)/l]; } if (b[2] < 0 || b[0] > 8.8) return 0; return 1.25*su((b[1]-3)/17)*su((T-1-b[1])/15); }; })();
// escaleras de la calle: el suelo sube con ellas, sigue un trecho y vuelve a su sitio
const subida = (() => { const E = (OROPESA.escal || []).filter(e => e[7] > 0), su = t => { t = Math.max(0, Math.min(1, t)); return t*t*(3-2*t); };
  return (x, z) => { let h = 0; for (const [ax, az, ux, uz, L, w, k, H, P, D] of E) { const dx = x-ax, dz = z-az, s = dx*ux+dz*uz; if (s <= 0 || s >= L+P+D) continue; const v = Math.abs(dz*ux-dx*uz-k*Math.min(s, L)); if (v > w+.35) continue; h += (s < L ? H*s/L : H*(1-su((s-L-P)/D)))*(v < w ? 1 : 1-(v-w)/.35); } return h; }; })();
const alto = (x, z) => { const b = altoB(x, z); return b+alzado(x, z)+subida(x, z)+(x > -175 && x < -120 && z > -328 && z < -283 ? CAST.h(x, z, b) : 0); };

function hacerPista(d, rev) {
  const n = d.w.length, T = [];
  for (let i = 0; i < n; i++) { let calle = d.c[0][1]; for (const [k, t] of d.c) if (k <= i) calle = t; T.push({ x: d.p[i*2]/100, z: d.p[i*2+1]/100, w: d.w[i]/100, calle, l: [d.b[0][i], d.b[1][i]] }); }
  if (rev) { T.reverse(); T.forEach(p => p.l.reverse()); }
  let L = 0; T.forEach((p, i) => { const q = T[(i+1) % n]; L += Math.hypot(q.x-p.x, q.z-p.z); }); const ds = L/n;
  T.forEach((p, i) => { const a = T[(i+n-1) % n], b = T[(i+1) % n], l = Math.hypot(b.x-a.x, b.z-a.z); p.tx = (b.x-a.x)/l; p.tz = (b.z-a.z)/l; p.a = Math.atan2(p.tx, p.tz); });
  T.forEach((p, i) => { const a = T[(i+n-2) % n], b = T[(i+2) % n]; let k = b.a - a.a; k = Math.atan2(Math.sin(k), Math.cos(k)); p.k = k/(4*ds); });
  T.forEach(p => p.v = Math.min(40, Math.sqrt(15/Math.max(.004, Math.abs(p.k)))));
  for (let r = 0; r < 2; r++) for (let i = n-1; i >= 0; i--) { const s = T[(i+1) % n].v; T[i].v = Math.min(T[i].v, Math.sqrt(s*s + 2*11*ds)); }
  return { T, N: n, L, ds };
}
const CIRCUITOS = [
  { id: 'vuelta2', nombre: 'La Vuelta', sub: 'Plaza, castillo y Torre del Reloj', d: 0, vueltas: 2 },
  { id: 'ronda2', nombre: 'La Ronda', sub: 'Muralla, iglesia y Museo', d: 1, vueltas: 3 },
  { id: 'reves2', nombre: 'Al revés', sub: 'La Vuelta en sentido contrario', d: 0, rev: true, vueltas: 2 },
  { id: 'grande', nombre: 'La Grande', sub: 'Corredera, San Alonso y Ferial', d: 2, vueltas: 1 },
  { id: 'carretera', nombre: 'Las Monjas', sub: 'Las Monjas y Don Eduardo Martín', d: 3, vueltas: 3 },
  { id: 'agueda', nombre: 'El Águeda', sub: 'Rodrigo de Ordóñez, Parra y callejón', d: 4, vueltas: 2 },
  { id: 'ferial', nombre: 'El Ferial', sub: 'Ferial, Torralba y San Sebastián', d: 5, vueltas: 4 },
  { id: 'miragredos', nombre: 'Miragredos', sub: 'Corredera, Conejal y Aguirre', d: 6, vueltas: 3 },
  { id: 'rio', nombre: 'Los Ríos', sub: 'Río Tiétar, Peñitas y Río Tajo', d: 7, vueltas: 3 },
  { id: 'navarro', nombre: 'El Navarro', sub: 'Lagartera, Navarro y Palacio', d: 8, vueltas: 2 },
  { id: 'zigzag', nombre: 'El Zigzag', sub: 'Lagartera, Toledo y Martín Lasso', d: 9, vueltas: 2 },
  { id: 'compania', nombre: 'La Compañía', sub: 'Compañía, Ferial y Concejo', d: 10, vueltas: 2 },
  { id: 'concejo', nombre: 'El Concejo', sub: 'San Sebastián y Travesía del Concejo', d: 11, vueltas: 3 },
  { id: 'bola', nombre: 'La Bola', sub: 'Juego de la Bola y Río Alberche', d: 12, vueltas: 3 },
  { id: 'palacio', nombre: 'El Palacio', sub: 'Hospital, Palacio e iglesia', d: 13, vueltas: 3 },
  { id: 'teatinos', nombre: 'Los Teatinos', sub: 'Teatinos, Ferial y Herradero', d: 14, vueltas: 2 },
  { id: 'virrey', nombre: 'El Virrey', sub: 'Virrey de Toledo y Las Monjas', d: 15, vueltas: 2 },
  { id: 'torralba', nombre: 'Torralba', sub: 'Torralba y Campana de Oropesa', d: 16, vueltas: 3 },
  { id: 'monumental', nombre: 'La Monumental', sub: 'Navarro, castillo, iglesia y Calzada Real', d: 17, vueltas: 1 },
  { id: 'navales', nombre: 'Los Navales', sub: 'Corredera, Aguirre y Navales', d: 18, vueltas: 2 },
  { id: 'alberche', nombre: 'El Alberche', sub: 'Río Alberche, Peñitas y Torralba', d: 19, vueltas: 2 },
  { id: 'tierra', nombre: 'La Tierra', sub: 'El circuito de tierra de las afueras', d: 20, vueltas: 2 }
];
const COPAS = { 1: { nombre: 'Copa del Centro', sub: '3 carreras, con puntos', c: [0, 1, 2] }, 2: { nombre: 'Copa de los Barrios', sub: '4 carreras, con puntos', c: [6, 4, 5, 3] }, 3: { nombre: 'Copa del Sur', sub: '3 carreras, con puntos', c: [8, 7, 5] }, 4: { nombre: 'Copa de las Curvas', sub: '4 carreras, con puntos', c: [10, 12, 9, 11] }, 5: { nombre: 'Gran Copa', sub: '6 carreras, con puntos', c: [0, 13, 10, 11, 14, 9] }, 6: { nombre: 'Copa de Reyes', sub: '6 carreras, con puntos', c: [18, 15, 17, 16, 19, 20] } };

// Campo de distancias del pueblo: positivo en la calle (metros de juego hasta el obstáculo más cercano), negativo dentro de lo macizo.
const campoLibre = topes => { const W = MUNDO.W, H = MUNDO.H, X0 = MUNDO.x0, Z0 = MUNDO.z0, c = document.createElement('canvas'); c.width = W; c.height = H; const g = c.getContext('2d', { willReadFrequently: true }); g.translate(-X0, -Z0); const traza = a => { for (let i = 0; i < a.length; i += 2) i ? g.lineTo(a[i]/10, a[i+1]/10) : g.moveTo(a[i]/10, a[i+1]/10); g.closePath(); };
  g.fillStyle = '#fff'; for (const p of [...OROPESA.prado, ...OROPESA.via, ...OROPESA.abierto]) { g.beginPath(); p.forEach(traza); g.fill('evenodd'); } g.fillStyle = '#000'; for (const q of OROPESA.casas) { g.beginPath(); traza(q[4]); g.fill(); } g.strokeStyle = '#000'; g.lineWidth = 1.1; for (const [, a] of OROPESA.muros) { g.beginPath(); for (let i = 0; i < a.length; i += 2) i ? g.lineTo(a[i]/10, a[i+1]/10) : g.moveTo(a[i]/10, a[i+1]/10); g.stroke(); }
  for (const [x, z, r] of [[...PX(882,228),5.6],[...PX(763,302),7],[...PX(956,532),6.2],[...PX(589,763),5.4]]) { g.beginPath(); g.arc(x, z, r, 0, 7); g.fill(); }
  g.strokeStyle = '#fff'; g.lineJoin = g.lineCap = 'round'; const eje = (P, k, n, cerrada) => { for (let i = 0; i < P.length-(cerrada ? 0 : 1); i++) { const a = P[i], b = P[(i+1)%P.length]; g.lineWidth = 2*Math.min(a.w, b.w)*k+n; g.beginPath(); g.moveTo(a.x, a.z); g.lineTo(b.x, b.z); g.stroke(); } }; for (const p of OROPESA.pistas) eje(hacerPista(p).T, 1, .3, true); for (const [, a, b] of OROPESA.calles) eje(b.map((w, i) => ({ x: a[2*i]/10, z: a[2*i+1]/10, w: Math.min(w/10, 2.4) })), 1, .2, false);
  g.fillStyle = '#000'; for (const [x, z, r] of topes) { g.beginPath(); g.arc(x, z, r, 0, 7); g.fill(); } g.setTransform(1, 0, 0, 1, 0, 0); g.lineWidth = 8; g.strokeStyle = '#000'; g.strokeRect(0, 0, W, H);
  const I = g.getImageData(0, 0, W, H).data, INF = 1e9, edt = u => { const f = new Float32Array(W*H); for (let i = 0; i < W*H; i++) f[i] = (I[i*4] > 127) == u ? INF : 0; const N = Math.max(W, H), v = new Int32Array(N), z = new Float64Array(N+1), q = new Float64Array(N), una = (n, ini, sal) => { let k = 0; for (let i = 0; i < n; i++) q[i] = f[ini+i*sal]; v[0] = 0; z[0] = -INF; z[1] = INF; for (let i = 1; i < n; i++) { let s = ((q[i]+i*i)-(q[v[k]]+v[k]*v[k]))/(2*i-2*v[k]); while (s <= z[k]) { k--; s = ((q[i]+i*i)-(q[v[k]]+v[k]*v[k]))/(2*i-2*v[k]); } v[++k] = i; z[k] = s; z[k+1] = INF; } k = 0; for (let i = 0; i < n; i++) { while (z[k+1] < i) k++; f[ini+i*sal] = (i-v[k])**2+q[v[k]]; } }; for (let i = 0; i < W; i++) una(H, i, W); for (let j = 0; j < H; j++) una(W, j*W, 1); return f; };
  const D = edt(true); for (let i = 0; i < W*H; i++) D[i] = D[i] > 0 ? Math.sqrt(D[i])-.5 : 1e6; { const B = edt(false); for (let i = 0; i < W*H; i++) if (D[i] == 1e6) D[i] = .5-Math.sqrt(B[i]); }
  const f = (x, z) => { const u = Math.max(0, Math.min(W-1.001, x-X0-.5)), v = Math.max(0, Math.min(H-1.001, z-Z0-.5)), i = Math.floor(u), j = Math.floor(v), a = u-i, b = v-j, o = j*W+i; return (D[o]*(1-a)+D[o+1]*a)*(1-b)+(D[o+W]*(1-a)+D[o+W+1]*a)*b; }; c.width = c.height = 0; f.X0 = X0; f.Z0 = Z0; return f; };
