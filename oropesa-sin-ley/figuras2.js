// Personajes articulados (una sola malla con huesos cada uno) y coches con ruedas que giran.
const GENTE = (() => {
  const { Taller, mat } = VEHICULOS, PI = Math.PI, TAU = PI*2, lim = (v, a, b) => Math.max(a, Math.min(b, v));
  const TEL = [.96, 0], PIEL = [.74, 0], PLA = [.62, 0], CRI = [.06, .35], BR = [.12, .1], GOM = [.93, 0];
  const mS = mat.clone(); mS.onBeforeCompile = mat.onBeforeCompile; mS.skinning = true;
  // hueso: posición y padre. El personaje mira hacia +z, así que su derecha es -x
  const H = { cad: 0, tor: 1, cab: 2, brD: 3, anD: 4, brI: 5, anI: 6, muD: 7, piD: 8, muI: 9, piI: 10 };
  const POS = [[0,.93,0],[0,1.02,0],[0,1.5,0],[-.225,1.41,0],[-.255,1.13,0],[.225,1.41,0],[.255,1.13,0],[-.1,.9,0],[-.105,.49,0],[.1,.9,0],[.105,.49,0]], PAD = [-1,0,1,1,3,1,5,0,7,0,9];
  const memo = {};
  function cuerpo(o) { const k = JSON.stringify(o); if (memo[k]) return memo[k];
    const T = POS.map(() => new Taller()), P = o.piel || '#d79c78', C = o.camisa, J = o.pan || '#2f3b52', Z = o.zap || '#2b1f18', M = o.manga === 'corta';
    // tronco
    T[1].caja(0, 1.24, 0, .42, .56, .25, C, TEL, .11, { k: 2, f: q => [q[0]*(.86+.3*(q[1]+.2)), q[1], q[2]*(q[2] > 0 ? 1.05 : 1)] });
    if (o.abierta) { T[1].caja(0, 1.25, .118, .15, .5, .04, o.abierta, TEL, .015); for (const s of [-1,1]) T[1].caja(s*.1, 1.42, .125, .07, .16, .025, C, TEL, .01, { rz: s*.35 }); }
    if (o.capucha) T[1].bola(0, 1.46, -.1, .13, C, TEL, [1.1,.6,.8], 10);
    if (o.chaleco) { T[1].caja(0, 1.25, .01, .45, .42, .32, o.chaleco, TEL, .07, { k: 2 }); T[1].caja(0, 1.2, .01, .456, .05, .326, o.banda || '#d9e36a', PLA, .02); for (const x of [-.12,.02,.13]) T[1].caja(x, 1.09, .175, .09, .11, .05, '#23262a', TEL, .015); }
    if (o.cadena) T[1].add(new THREE.TorusGeometry(.105, .011, 5, 18, PI), '#e2b33c', [.2,1], 0, 1.4, .125, .15, 0, PI);
    T[1].palo([0,1.46,0], [0,1.58,.01], .058, P, PIEL, .055, 9);
    // cadera y cinturón
    T[0].caja(0, .93, 0, .36, .19, .24, J, TEL, .06); T[0].caja(0, 1.01, 0, .37, .05, .25, '#231a14', PLA, .02); T[0].caja(0, 1.01, .125, .06, .045, .02, '#c7b06a', [.3,.9], .008); if (o.poli) { T[0].caja(-.2, .93, .02, .07, .17, .11, '#1b1c1e', PLA, .02); T[0].caja(.19, .97, .06, .06, .09, .08, '#1b1c1e', PLA, .02); }
    // cabeza
    const y = 1.67; T[2].bola(0, y, .01, .135, P, PIEL, [.92,1.16,1.02], 14); T[2].bola(0, y-.065, .035, .092, P, PIEL, [.95,.8,1], 10); T[2].bola(0, y-.012, .145, .023, P, PIEL, [.8,1.1,1.1], 6);
    for (const s of [-1,1]) { T[2].bola(s*.127, y-.005, .005, .028, P, PIEL, [.5,1,.8], 6); if (!o.gafas) { T[2].bola(s*.048, y+.024, .127, .016, '#f4efe6', BR, [1.2,.8,.6], 6); T[2].bola(s*.048, y+.024, .136, .009, '#1b1411', BR, 1, 5); } T[2].caja(s*.049, y+.056, .131, .05, .013, .018, o.pelo || '#2c2019', TEL, .004); }
    T[2].caja(0, y-.068, .13, .062, .013, .02, '#8a4b3a', PIEL, .005);
    if (o.gafas) { for (const s of [-1,1]) T[2].caja(s*.05, y+.024, .137, .074, .046, .02, '#0d0e10', CRI, .012); T[2].caja(0, y+.032, .14, .03, .012, .015, '#0d0e10', PLA, .004); }
    if (o.barba) { T[2].bola(0, y-.085, .045, .1, o.pelo, TEL, [1,.72,.98], 10); T[2].caja(0, y-.045, .139, .08, .016, .018, o.pelo, TEL, .006); }
    if (!o.calvo) T[2].bola(0, y+.036, -.024, .147, o.pelo || '#2c2019', TEL, [.97,1.08,1], 12);
    if (o.tupe) T[2].caja(0, y+.15, .06, .17, .07, .14, o.pelo, TEL, .03, { rx: -.25 });
    if (o.coleta) T[2].bola(0, y, -.17, .06, o.pelo, TEL, [.9,1.7,.8], 8);
    if (o.gorra) { T[2].torno([[.15,.02],[.155,.07],[.13,.125],[.07,.155],[.001,.16]], o.gorra, TEL, 0, y+.03, -.005, 0, 0, 16); T[2].caja(0, y+.055, .175, .19, .018, .12, o.visera || o.gorra, PLA, .01, { rx: .12 }); }
    if (o.boina) { T[2].bola(.02, y+.13, -.02, .175, o.boina, TEL, [1,.36,1.05], 12); }
    // brazos y piernas
    for (const [s, a, b, m, p] of [[-1,3,4,7,8],[1,5,6,9,10]]) { T[a].bola(s*.222, 1.405, 0, .083, C, TEL, 1, 9); T[a].miembro([s*.225,1.41,0], [s*.255,1.13,0], .074, .058, C, TEL); if (M) T[a].miembro([s*.243,1.24,0], [s*.255,1.13,0], .052, .05, P, PIEL);
      T[b].miembro([s*.255,1.13,0], [s*.262,.9,.012], .054, .042, M ? P : C, M ? PIEL : TEL); T[b].bola(s*.264, .845, .018, .05, o.guante || P, o.guante ? PLA : PIEL, [.8,1.35,1.05], 8);
      T[m].miembro([s*.1,.9,0], [s*.105,.49,0], .098, .074, J, TEL); T[p].miembro([s*.105,.49,0], [s*.11,.12,-.005], .072, .055, J, TEL); T[p].caja(s*.11, .055, .045, .108, .11, .28, Z, PLA, .04); T[p].caja(s*.11, .012, .045, .112, .024, .29, '#15110e', GOM, .008); }
    const pos = [], n = [], c = [], a = [], si = []; T.forEach((t, i) => { for (const v of t.p) pos.push(v); for (const v of t.n) n.push(v); for (const v of t.c) c.push(v); for (const v of t.a) a.push(v); for (let q = 0; q < t.p.length/3; q++) si.push(i, 0, 0, 0); });
    const g = new THREE.BufferGeometry(), sw = new Float32Array(si.length); for (let i = 0; i < sw.length; i += 4) sw[i] = 1;
    for (const [q, v, t] of [['position', pos, 3],['normal', n, 3],['color', c, 3],['pbr', a, 2]]) g.setAttribute(q, new THREE.Float32BufferAttribute(v, t)); g.setAttribute('skinIndex', new THREE.Uint16BufferAttribute(si, 4)); g.setAttribute('skinWeight', new THREE.BufferAttribute(sw, 4));
    g.boundingSphere = new THREE.Sphere(new THREE.Vector3(0, .9, 0), 2.1); return memo[k] = g; }

  function hacer(o) { const g = new THREE.Group(), m = new THREE.SkinnedMesh(cuerpo(o), mS), B = POS.map((p, i) => { const b = new THREE.Bone(), q = PAD[i] < 0 ? [0,0,0] : POS[PAD[i]]; b.position.set(p[0]-q[0], p[1]-q[1], p[2]-q[2]); return b; }); B.forEach((b, i) => { b.rotation.order = 'YXZ'; if (PAD[i] >= 0) B[PAD[i]].add(b); }); m.add(B[0]); m.updateMatrixWorld(true); m.bind(new THREE.Skeleton(B)); m.receiveShadow = false; g.add(m); g.cuerpo = m; g.B = B; g.rotation.order = 'YXZ';
    const mano = new THREE.Group(); mano.position.set(-.008, -.29, .03); mano.rotation.x = PI/2; B[H.anD].add(mano); g.mano = mano; g.fase = Math.random()*6; g.ap = 0; g.cae = 0; g.gol = 0; g.sen = 0;
    g.lleva = k => { if (g.armaId === k) return; g.armaId = k; mano.clear(); g.arma = null; if (k && k != 'punos') { const a = FIGURAS.arma(k); mano.add(a); g.arma = a; } }; g.lleva(null); return g; }

  const va = (b, x, y, z, k) => { b.rotation.x += (x-b.rotation.x)*k; b.rotation.y += (y-b.rotation.y)*k; b.rotation.z += (z-b.rotation.z)*k; };
  // o: v velocidad, at andar hacia atrás, apunta, pit, larga (arma de dos manos), pega (puñetazo), dispara, manos (arriba), sentado, muerto
  function anima(g, dt, o) { const B = g.B, k = 1-Math.exp(-dt*14);
    if (o.muerto) { g.cae = Math.min(1, g.cae+dt*2.6); const c = 1-(1-g.cae)**3; g.cuerpo.rotation.x = -c*1.5*(g.lado || 1); g.cuerpo.position.y = .13*c; g.cuerpo.position.z = c*.5*(g.lado || 1); va(B[H.brD], -.6, 0, -.9, k*.5); va(B[H.brI], -.3, 0, 1.1, k*.5); va(B[H.muD], .1, 0, -.12, k*.5); va(B[H.muI], -.5, 0, .2, k*.5); va(B[H.piI], .8, 0, 0, k*.5); va(B[H.cab], .2, .5, 0, k*.5); return; }
    g.cae = 0; g.cuerpo.rotation.x = 0; g.cuerpo.position.z = 0; const v = o.v, A = Math.min(1, v/5.4), corre = lim((v-3)/3, 0, 1); g.fase += dt*(v < .15 ? 1.4 : 4.4+v*1.12)*(o.at ? -1 : 1); const s = Math.sin(g.fase), c = Math.cos(g.fase), quieto = v < .15;
    g.ap += ((o.apunta ? 1 : 0)-g.ap)*(1-Math.exp(-dt*16)); g.gol = Math.max(0, g.gol-dt*8); if (o.dispara) g.gol = 1; g.puno = Math.max(0, (g.puno || 0)-dt*3.4); if (o.pega) { g.puno = 1; g.cual = !g.cual; }
    if (o.rueda) { const q = Math.min(1, k*2); B[0].position.y = .93; va(B[H.tor], .95, 0, 0, q); va(B[H.cab], .6, 0, 0, q); for (const [m, p] of [[H.muD, H.piD],[H.muI, H.piI]]) { va(B[m], -1.75, 0, 0, q); va(B[p], 2.2, 0, 0, q); } va(B[H.brD], -1.2, 0, .1, q); va(B[H.anD], -1.1, 0, 0, q); va(B[H.brI], -1.2, 0, -.1, q); va(B[H.anI], -1.1, 0, 0, q); return; }
    if (o.sentado) { B[0].position.y = .93; va(B[H.tor], -.1, 0, 0, k); va(B[H.cab], .1, 0, 0, k); for (const [m, p] of [[H.muD, H.piD],[H.muI, H.piI]]) { va(B[m], -1.5, 0, 0, k); va(B[p], 1.3, 0, 0, k); } va(B[H.brD], -1.1, 0, .1, k); va(B[H.anD], -.5, 0, 0, k); va(B[H.brI], -1.1, 0, -.1, k); va(B[H.anI], -.5, 0, 0, k); return; }
    const am = quieto ? 0 : .34+A*.62; B[0].position.y = .93-(quieto ? 0 : Math.abs(s)*.045*A+corre*.03)+(quieto ? Math.sin(g.fase)*.004 : 0);
    va(B[H.muD], -s*am-corre*.12, 0, 0, k); va(B[H.muI], s*am-corre*.12, 0, 0, k); va(B[H.piD], quieto ? .02 : Math.max(0, c)*am*1.5+.08+corre*.25, 0, 0, k); va(B[H.piI], quieto ? .02 : Math.max(0, -c)*am*1.5+.08+corre*.25, 0, 0, k);
    const pit = o.pit || 0; va(B[H.tor], .03+corre*.2-(o.apunta ? pit*.25 : 0), (quieto ? 0 : s*.09)+(g.puno > 0 ? (g.cual ? .5 : -.5)*Math.sin(g.puno*PI) : 0), 0, k); va(B[H.cab], -corre*.14-(o.apunta ? pit*.4 : 0), 0, 0, k);
    if (o.manos) { va(B[H.brD], -2.9, 0, -.35, k); va(B[H.anD], -.35, 0, 0, k); va(B[H.brI], -2.9, 0, .35, k); va(B[H.anI], -.35, 0, 0, k); return; }
    // brazos: balanceo al andar, mezclado con la postura de apuntar
    const w = g.ap, co = 1-w, bal = quieto ? .02 : .3+A*.4, codo = .16+corre*1.1, ba = o.larga && g.arma ? 1 : 0, r = g.gol*.12;
    let dx = s*bal*co, dc = -codo*co, ix = -s*bal*co, ic = -codo*co, dy = 0, iy = 0, dz = -.06*co, iz = .06*co;
    if (g.arma && !w) { if (ba) { dx = -.45; dc = -.95; ix = -.75; ic = -.8; iy = -.55; dy = .3; } else { dx = -.05+s*.1; dc = -.25; } }
    if (w) { dx += w*(-PI/2-pit+.12+r*1.6); dc += w*(-.12-r); dy += w*(ba ? .24 : .16); if (ba) { ix += w*(-PI/2-pit+.3+r); ic += w*(-.2); iy += w*-.5; } else { ix += w*(-PI/2-pit+.2+r); ic += w*-.22; iy += w*-.42; } }
    if (g.puno > 0) { const q = Math.sin(Math.min(1, g.puno)*PI); if (g.cual) { dx = -.7-q*.9; dc = -1.7+q*1.6; ix = -.8; ic = -1.7; } else { ix = -.7-q*.9; ic = -1.7+q*1.6; dx = -.8; dc = -1.7; } }
    const kb = 1-Math.exp(-dt*22); va(B[H.brD], dx, dy, dz, kb); va(B[H.anD], dc, 0, 0, kb); va(B[H.brI], ix, iy, iz, kb); va(B[H.anI], ic, 0, 0, kb); }

  /* ---- coches: carrocería por un lado y ruedas por otro ---- */
  const PIN = [.24, .22], CRO = [.13, 1], MET = [.42, .85], N = '#1b1c1e', G = '#141c23', autos = {}, ruedaG = {};
  const RU = { 0: [1.22, -1.2, .335], 1: [1.22, -1.43, .335], 2: [1.35, -1.35, .35], dep: [1.24, -1.24, .35], pol: [1.22, -1.43, .345] };
  function rueda(r, dep) { const k = r+(dep ? 'd' : ''); if (ruedaG[k]) return ruedaG[k]; const o = new Taller(), h = .1; o.torno([[r*.62,-h],[r*.9,-h*1.05],[r,-h*.7],[r,h*.7],[r*.9,h*1.05],[r*.62,h]], '#191818', GOM, 0, 0, 0, 0, -PI/2, 22); for (const s of [-1,1]) { o.disco(s*h*.72, 0, 0, r*.64, .02, dep ? '#2a2c30' : '#7d8186', MET, 0, PI/2, 18); for (let i = 0; i < 5; i++) { const a = i/5*TAU; o.palo([s*h*.92, 0, 0], [s*h*.92, Math.cos(a)*r*.58, Math.sin(a)*r*.58], r*.085, dep ? '#d9b13a' : '#d3d6d9', CRO, r*.07, 5); } o.disco(s*h*.95, 0, 0, r*.15, .03, '#8d9195', CRO, 0, PI/2, 10); } return ruedaG[k] = o.malla(mat).geometry; }
  function carroceria(t, col) { const k = t+col; if (autos[k]) return autos[k]; const o = new Taller(), dep = t == 'dep', fa = t == 1 || t == 'pol', fu = t == 2, a = fa ? -2.15 : dep ? -2.02 : -1.92, X = fu ? 1.78 : dep ? 1.8 : 1.7, zr = RU[t];
    if (fu) { o.perfil([[-2.2,.34],[-2.24,1.2],[-2.18,1.86,.16],[.75,1.88,.3],[1.5,1.12,.2],[2.05,.96,.2],[2.16,.6],[2.1,.32]], X, col, PIN, .1, .12, 0, 0, 0, { f: p => [p[0]*(1-.06*Math.max(0, p[1]-1.1)), p[1], p[2]] }); o.caja(0, 1.48, 1.17, 1.5, .84, .03, G, CRI, .01, { rx: -.78 }); for (const s of [-1,1]) { o.caja(s*.862, 1.42, .55, .03, .42, .82, G, CRI, .01, { rz: s*.05 }); o.caja(s*.4, 1.5, -2.2, .6, .4, .03, G, CRI, .01); } o.caja(0, 1.1, -2.235, .02, 1.3, .03, N, PLA, .005); }
    else if (dep) { const f = p => [p[0]*(1-.3*Math.max(0, p[1]-.82)), p[1], p[2]]; o.perfil([[a,.28],[a-.04,.74],[a+.1,.92,.1],[.62,.84,.35],[1.72,.68,.25],[2.08,.5],[2.02,.24]], X, col, PIN, .1, .1, 0, 0, 0, { bs: 3 }); o.perfil([[-1.5,.84],[-.78,1.2,.3],[-.02,1.23,.3],[.92,.8]], 1.56, col, PIN, .06, .16, 0, 0, 0, { f }); o.perfil([[-1.15,.88],[-.7,1.13],[-.05,1.15],[.62,.86]], 1.6, G, CRI, .02, .07, 0, 0, 0, { f }); o.caja(0, 1.03, .46, 1.3, .92, .03, G, CRI, .01, { rx: -1.15 }); o.caja(0, 1.03, -1.13, 1.2, .8, .03, G, CRI, .01, { rx: 1.12 }); o.caja(0, 1.13, a+.12, 1.6, .035, .26, N, PIN, .015, { rx: -.12 }); for (const s of [-1,1]) { o.caja(s*.62, 1.02, a+.14, .04, .2, .12, N, PLA, .01); o.caja(s*.22, .885, .2+1, .1, .02, 1.5, '#f4efe2', PIN, .005, { rx: .09 }); o.caja(s*(X/2-.01), .5, -.55, .03, .16, .4, N, PLA, .01); } }
    else { o.perfil([[a,.34],[a-.05,.72],[a+.04,.96,.12],[.8,.98,.3],[1.78,.8,.22],[1.96,.56],[1.9,.3]], X, col, PIN, .09, .12); const q1 = 1.46, z0 = a+.12, z1 = fa ? a+.42 : a+.55, f = p => [p[0]*(1-.24*Math.max(0, p[1]-.95)), p[1], p[2]]; o.perfil([[z0,.9],[z1,q1],[0,q1+.03],[.92,.9]], 1.6, col, PIN, .06, .16, 0, 0, 0, { f }); o.perfil([[z0+.3,.98],[z1+.16,q1-.09],[-.05,q1-.07],[.6,.98]], 1.635, G, CRI, .02, .07, 0, 0, 0, { f }); o.caja(0, 1.22, .475, 1.3, .84, .03, G, CRI, .01, { rx: -1.03 }); o.caja(0, 1.2, (z0+z1)/2-.02, 1.26, .46, .03, G, CRI, .01, { rx: Math.atan2(z1-z0, .5) }); for (const s of [-1,1]) for (const z of fa ? [-1.25,-.42] : [-.55]) o.caja(s*.745, 1.2, z, .05, .5, .06, col, PIN, .01, { rz: s*.23 }); }
    const zf = fu ? 2.12 : dep ? 2.02 : 1.92, zb = fu ? -2.2 : a-.02, B = '#f4f2e6';
    for (const s of [-1,1]) { o.caja(s*(dep ? .66 : .62), fu ? .8 : dep ? .6 : .68, zf-(dep ? .1 : .03), dep ? .4 : .36, dep ? .1 : .17, .1, B, BR, .04, { ry: s*.25 }); o.caja(s*(dep ? .55 : .7), .8, zb-(dep ? .03 : 0), dep ? .55 : .22, fu ? .4 : dep ? .07 : .2, .06, '#a81c22', BR, .02); o.caja(s*(X/2+.1), fu ? 1.02 : dep ? .95 : 1.02, fu ? 1.05 : .62, .18, .12, .1, col, PIN, .04); o.caja(s*X/2, dep ? .34 : .42, 0, .03, .1, 1.7, N, PLA, .01); if (!dep) for (const z of fu ? [.95] : [.35,-.5]) o.caja(s*(X/2+.005), .84, z-.28, .03, .03, .14, '#c9ccd0', CRO, .01); for (let i = 0; i < 2; i++) { o.disco(s*(X/2-.07), zr[2]+.02, zr[i], zr[2]+.07, .16, '#0c0c0d', [.9,0], 0, PI/2, 20); } }
    o.caja(0, .4, zf+.01, X-.1, .2, .12, fu ? N : col, fu ? PLA : PIN, .05); o.caja(0, dep ? .42 : .62, zf+(dep ? .06 : 0), dep ? 1.1 : .7, .1, .06, N, PLA, .02); o.caja(0, .42, zb-.04, X-.1, .2, .12, fu ? N : col, fu ? PLA : PIN, .05); for (const z of [zf+.075, zb-.105]) o.caja(0, z > 0 ? .4 : .46, z, .5, .11, .015, '#f4f4f0', [.85,0], .004);
    if (t == 'pol') { const V = '#1f6b3f'; for (const s of [-1,1]) { o.caja(s*(X/2+.004), .74, -.1, .012, .2, 3.3, V, PIN, .004); o.caja(s*(X/2+.007), .6, -.1, .012, .035, 3.4, '#e9d64a', PIN, .004); } o.caja(0, .955, 1.2, 1.1, .02, .5, V, PIN, .006, { rx: .13 }); o.caja(0, 1.53, -.45, 1.15, .05, .26, N, PLA, .02); }
    return autos[k] = o.malla(mat).geometry; }
  const mQuem = mat.clone(); mQuem.onBeforeCompile = mat.onBeforeCompile; mQuem.color.setScalar(.09);
  const letrero = (() => { let m = null; return () => { if (m) return m; const c = document.createElement('canvas'); c.width = 256; c.height = 48; const x = c.getContext('2d'); x.fillStyle = '#fff'; x.font = '700 40px "Barlow Semi Condensed",Arial,sans-serif'; x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillText('GUARDIA', 128, 26); const t = new THREE.CanvasTexture(c); t.encoding = THREE.sRGBEncoding; const P = [], U = []; for (const s of [-1,1]) { const g = new THREE.PlaneGeometry(1, .19).toNonIndexed(); g.rotateY(s*PI/2); g.translate(s*.868, .745, -.1); P.push(...g.attributes.position.array); U.push(...g.attributes.uv.array); } const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(P, 3)); g.setAttribute('uv', new THREE.Float32BufferAttribute(U, 2)); return m = [g, new THREE.MeshBasicMaterial({ map: t, transparent: true, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -2, polygonOffsetUnits: -2 })]; }; })();
  const gLuzP = new THREE.BoxGeometry(.42, .11, .2);
  function coche(t, col) { const g = new THREE.Group(), c = new THREE.Group(), b = new THREE.Mesh(carroceria(t, col), mat), [zd, zt, r] = RU[t], X = t == 2 ? .8 : t == 'dep' ? .82 : .76; g.rotation.order = 'YXZ'; b.receiveShadow = true; c.add(b); g.add(c); g.caja = c; g.chapa = b; g.ruedas = []; for (const z of [zd, zt]) for (const s of [-1,1]) { const p = new THREE.Group(), m = new THREE.Mesh(rueda(r, t == 'dep'), mat); p.position.set(s*X, r, z); p.add(m); g.add(p); g.ruedas.push({ p, m, r, del: z == zd }); }
    if (t == 'pol') { const [lg, lm] = letrero(); c.add(new THREE.Mesh(lg, lm)); g.sirena = [-1,1].map(s => { const m = new THREE.Mesh(gLuzP, new THREE.MeshBasicMaterial({ color: '#123a8c' })); m.position.set(s*.32, 1.62, -.45); c.add(m); return m; }); }
    return g; }
  return { hacer, anima, coche, mS, mQuem, H, reflejos: () => { for (const m of [mS, mQuem]) { m.envMap = mat.envMap; m.envMapIntensity = mat.envMapIntensity; m.needsUpdate = true; } } };
})();
