// Calle San Alonso de Orozco, del final del pueblo al instituto y la entrada por la carretera, tal como se ve en las fotos que hizo Jesús desde el coche el 28-12-2026.
// Igual en los tres juegos; se carga después de fachadas.js y antes de pueblo.js. Matrículas y personas de las fotos no salen en el juego.
const OROZCO = (() => {
  const M = OROPESA.muros, d = p => p.map(v => Math.round(v*10));
  // cambia una tapia por otra u otras con el mismo recorrido: [puntos en m, aspecto]
  const cambia = (x, z, n, L) => { const i = M.findIndex(m => m[1][0] == x && m[1][1] == z && m[1].length == n); if (i < 0) { console.warn('tapia', x, z); return; } const t = M[i][0]; M.splice(i, 1, ...L.map(([p, o]) => o ? ['q', d(p), o] : [t, d(p)])); };
  const LAD = ['ladrillo', '#e0a78c'], OCRE = '#e2b286';
  const adosado = g => ({ k: 'verja', m: 'cal', c: OCRE, h: 1.75, hb: .75, pil: LAD, g: g || [[.3, 1.1, '#1d1e20'], [.75, 2.6, '#1d1e20']] }), hiedra = { k: 'seto', m: 'cal', c: OCRE, h: 2, hb: .75 };
  const malla = (o = {}) => ({ k: 'malla', m: 'cal', c: '#b7b1a5', h: 1.6, hb: .14, ...o }), ROJA = g => ({ k: 'verja', m: 'cal', c: '#b7b0a1', h: 2.15, hb: .75, hc: '#93473d', g }), crema = (o = {}) => ({ k: 'muro', m: 'cal', c: '#ead9ac', h: 2.6, teja: 1, ...o });
  /* --- tapias y vallas, de norte a sur --- */
  cambia(3421, 3406, 10, [[[342.1,340.6,342.6,336.2], { k: 'muro', m: 'mamp', c: '#d9cdb8', h: 1.8 }], [[342.6,336.2,345.7,328.8], { k: 'muro', m: 'liso', c: '#7d3f3a', h: 2, g: [[.3, 2.4, '#1c1d20']] }], [[345.7,328.8,345.4,320.2,345.7,318.7], { k: 'muro', m: 'liso', c: '#7d3f3a', h: 2, g: [[.45, 1.2, '#1c1d20']] }]]);
  cambia(3353, 3537, 6, [[[335.3,353.7,337.2,350.9,340.3,351.2], { k: 'muro', m: 'mamp', c: '#d9cdb8', h: 2.5 }]]);
  cambia(3231, 3798, 6, [[[323.1,379.8,323.1,377.6,335.3,353.7], { k: 'muro', m: 'mamp', c: '#d9cdb8', h: 1.65, s: 1, g: [[.35, 1.1, '#2a2b2e']] }]]);
  cambia(3045, 4152, 8, [[[304.5,415.2,305,413.3,310.2,403.3,311.4,401.3], { k: 'verja', m: 'mamp', c: '#dccdb4', h: 2, hb: .8, s: 1, pil: LAD, g: [[.35, 1.2, '#4a2e24'], [.8, 2.6, '#4a2e24']] }]]);
  cambia(3512, 2584, 22, [[[351.2,258.4,355.7,260.1,354.7,266.3,342.6,295,338.1,299.1,337.8,307.7], malla({ h: 1.8, hb: .3 })], [[337.8,307.7,324.3,341.5], { k: 'lona', m: 'cal', c: '#b0aa9d', h: 2.2, hb: .35, lc: '#86b5a8', g: [[.1, 2.8, '#94534a']] }], [[324.3,341.5,312.9,365.4], { k: 'seto', m: 'cal', c: '#b0aa9d', h: 2.2, hb: .45, fc: '#b9ac8c' }], [[312.9,365.4,303.9,376.7], { k: 'lona', m: 'cal', c: '#b0aa9d', h: 2.1, hb: .35, lc: '#6b463b', g: [[.35, 3.2, '#4a332c']] }], [[303.9,376.7,298.8,394.3,297.5,396.1], { k: 'lona', m: 'cal', c: '#a9a59b', h: 2.2, hb: .7, lc: '#7b7060' }]]);
  cambia(2868, 4159, 16, [[[286.8,415.9,285.3,417.4,281.9,418.5,270.1,411.9,265.6,395.7], { k: 'seto', m: 'cal', c: '#cfc8b6', h: 2.2, hb: .5 }], [[265.6,395.7,265.7,395.7]]]); M.push(['q', d([265.6,395.7,250.1,359.5,251.8,350.5,256.7,348.1]), { k: 'seto', m: 'mamp', c: '#e2cfa8', h: 2, hb: .7 }]); // la casa del torreón: murete de piedra con seto, como en su foto
  cambia(2405, 4740, 8, [[[240.5,474,243.2,473,253.9,474,251.7,481.7], { k: 'verja', m: 'cal', c: '#d6d0c0', h: 1.9, hb: .85, hc: '#f1f1ee', pil: ['cal', '#cbc5b5'], s: 1, g: [[.3, 1.2, '#eceae4']] }]]);
  cambia(2467, 4936, 14, [[[246.7,493.6,246.9,495.9,244,501.7], malla({ h: 1.7 })], [[244,501.7,237,515.7], { k: 'muro', m: 'cal', c: '#c2bdae', h: 4.1 }], [[237,515.7,230.8,528.2], { k: 'seto', m: 'cal', c: '#bdb8aa', h: 2.4, hb: .8, fc: '#56703c' }], [[230.8,528.2,218.4,529.6], { k: 'muro', m: 'cal', c: '#c2bdae', h: 2.2 }], [[218.4,529.6,213.9,527.8,206.7,531,192.5,531]]]);
  cambia(2619, 5016, 6, [[[261.9,501.6,262.2,499.9,273.2,497.5], adosado([])]]);
  cambia(2534, 5174, 8, [[[260.1,503.4,261.9,501.6], adosado([])], [[256.6,509.4,260.1,503.4], adosado([[.5, 2.4, '#1d1e20']])], [[253.4,517.4,253.2,515.4,256.6,509.4], hiedra]]);
  cambia(2467, 5299, 6, [[[246.7,529.9,251.2,519.2,253,519.1], adosado()]]);
  cambia(2385, 5455, 8, [[[238.5,545.5,238.7,543.7,246,531,246.7,529.9], { ...adosado(), s: 1 }]]);
  cambia(2353, 5687, 8, [[[235.3,568.7,234.6,566.8,235.9,550.1,238,545.4], { ...adosado(), s: 1 }]]);
  cambia(2363, 5958, 8, [[[236.3,595.8,235.6,594.1,234.9,579.6,235.9,577.8], { ...adosado(), s: 1 }]]);
  cambia(2380, 6227, 8, [[[238,622.7,237.7,621,236.7,606.5,237,604.8], { ...adosado(), s: 1 }]]);
  cambia(2401, 6496, 8, [[[240.1,649.6,239.4,647.9,238.4,633.4,239.2,631.5], { ...adosado(), s: 1 }]]);
  cambia(2163, 5416, 10, [[[216.3,541.6,218,541,223.9,543.4,218.4,558.9,217,560.6], { k: 'muro', m: 'mamp', c: '#c9bda8', h: 4.3 }]]);
  cambia(2184, 6531, 6, [[[218.4,653.1,221.9,655,222,658.8], malla()]]); cambia(2220, 6588, 6, [[[222,658.8,221.8,664.2,221.7,666.5], malla()]]); cambia(2217, 6665, 6, [[[221.7,666.5,220.9,684.2,220.7,689], malla()]]);
  M.push(['q', d([220.5,698.4,220.4,704.1]), { k: 'muro', m: 'mamp', c: '#ecdcba', h: 2.5, teja: 1, pil: LAD, g: [[.5, 1.3, '#4a2e22']] }]);
  { const i = M.findIndex(m => m[1][0] == 2728 && m[1][1] == 7344); if (i >= 0) { const p = M[i][1]; M.splice(i, 1, ['q', p.slice(0, 16), malla()], ['p', p.slice(14)]); } }
  cambia(2183, 7418, 8, [[[218.3,741.8,218.8,743.8,216.9,753.3,216.3,765.9], malla({ h: 1.9, pc: '#6e4334' })]]); cambia(2163, 7659, 6, [[[216.3,765.9,214.6,779.7,213.9,781.4], malla({ h: 1.9, pc: '#6e4334' })]]);
  cambia(2408, 7559, 8, [[[240.8,755.9,239.1,756.6,233.6,755.2,233.3,753.5], { k: 'verja', m: 'mamp', c: '#ecd6b0', h: 1.9, hb: .85, pil: LAD }]]);
  // el instituto: verja roja sobre murete de hormigón, con sus tres portones
  cambia(2274, 7901, 6, [[[227.4,790.1,228,789.2,229.3,779.6], { ...ROJA([[.3, 3.4, '#93473d'], [.8, 2.4, '#39413a']]), s: 1 }]]);
  cambia(2153, 8323, 6, [[[215.3,832.3,224.2,806.3,227.4,790.1], ROJA([])]]);
  cambia(2059, 8565, 6, [[[205.4,857.4,205.9,856.5,211,845.8,215.3,832.3], { ...ROJA([[.42, 3.2, '#93473d']]), s: 1 }]]);
  cambia(2008, 8677, 4, [[[200.8,867.7,205.4,857.4], ROJA([])]]);
  cambia(1876, 8925, 6, [[[187.6,892.5,198.7,878], { k: 'muro', m: 'toledo', c: '#e6d3bd', h: 2.6, teja: 1 }], [[198.7,878,200.8,867.7], ROJA([[.45, 4.6, '#93473d']])]]);
  // de ahí a la carretera
  cambia(1699, 9295, 8, [[[169.9,929.5,183.5,904.2,187,894,187.6,892.5], malla()]]);
  cambia(1497, 9791, 12, [[[149.7,979.1,150.4,977.4,157.7,961.5,163.2,955.3], malla({ h: 1.8 })], [[163.2,955.3,168.2,934], { k: 'verja', m: 'visto', c: '#cfa79b', h: 1.95, hb: .85, pil: ['cal', '#f3f2ee'], g: [[.3, 1.2, '#4c3428']] }], [[168.2,934,169.9,929.5], malla({ h: 1.8 })]]);
  cambia(1796, 8840, 10, [[[179.6,884,179.1,885.3,173.5,889.1], { k: 'muro', m: 'cal', c: '#eceae4', h: 2.4 }], [[173.5,889.1,168,905.6,167.7,907.7], { k: 'muro', m: 'mamp', c: '#efe0c4', h: .95, g: [[.55, 1.3, '#6e3f26']] }]]);
  cambia(1596, 9211, 10, [[[159.6,921.1,159.4,922.9,152.5,935.6], { k: 'verja', m: 'mamp', c: '#d8d0c0', h: 2, hb: .95, pil: LAD, s: 1, g: [[.75, 2.6, '#3a3c40']] }], [[152.5,935.6,148.4,950.5,147.5,952.4], crema({ g: [[.3, 1.05, '#9a5a34']] })]]);
  cambia(1446, 9594, 8, [[[144.6,959.4,144.6,961.2,141.8,967,140.7,969.4], crema()]]);
  cambia(493, 8766, 10, [[[49.3,876.6,51.1,877.7,58.6,894.2,48.6,903.2,46.9,903.6], { k: 'muro', m: 'mamp', c: '#dccbab', h: 2.3, teja: 1, s: 2, g: [[.75, 2.6, '#7a3a2a']] }]]);
  cambia(838, 9015, 10, [[[83.8,901.5,82.5,899.8,73.8,881.5,68.7,877.9,66.4,873.8], malla({ h: 1.7 })]]); cambia(664, 8738, 4, [[[66.4,873.8,61.1,863.2], malla({ h: 1.7 })]]);
  { const i = M.findIndex(m => m[1][0] == 1152 && m[1][1] == 10847); if (i >= 0) { const p = M[i][1]; M.splice(i, 1, ['p', p.slice(0, 4)], ['q', p.slice(2, 6), { k: 'muro', m: 'mamp', c: '#d8cbb0', h: 1 }], ['q', p.slice(4, 10), { k: 'muro', m: 'ladrillo', c: '#f0b094', h: 1 }], ['p', p.slice(8)]); } }

  // calle Ferial al salir hacia los olivares: tapia baja de piedra, no muro encalado (foto aérea)
  { const baja = { k: 'muro', m: 'mamp', c: '#cfc2aa', h: 1.05, s: 3 }, m = M.find(m => m[1][0] == 2443 && m[1][1] == -2681), R = (m, a, b) => m[1].slice(a, b).map(v => v/10);
    for (const [x, z] of [[1246, -3018], [2334, -2628]]) { const m = M.find(m => m[1][0] == x && m[1][1] == z); if (m) cambia(x, z, m[1].length, [[R(m), baja]]); }
    if (m) cambia(2443, -2681, m[1].length, [[R(m, 0, 6)], [R(m, 4), baja]]); }
  // solar de tierra al final de la calle San Sebastián
  if (OROPESA.parque) OROPESA.parque.suelos.push(['asfalto', '#aaa397', 1.1, [[2860,5000,2935,5180,2975,5320,3075,5560,3215,5890,3260,6060,3330,6380,3350,6530,3260,6530,3140,6130,3010,5740,2900,5440,2850,5230]]], /* orilla del Camino del Alacrán */ ['tierra', '#d6d0c6', 1.2, [[3440,-2900,3640,-2880,3720,-2790,4180,-3020,4260,-2720,4190,-2690,3700,-2510,3560,-2440,3480,-2650]]], /* explanada de la calle Ferial */ ['tierra', '#cbb48a', 1.2, [[2980,-6200,3400,-6270,3520,-5900,3220,-5650,3350,-5450,3300,-4700,3160,-4700,3180,-5200,3080,-5600,3000,-5900]]]);

  // fachadas de las tres casas que sobraban en el Camino del Alacrán (repaso.js)
  for (let i = FACHADAS.length; i--;) if (/^~(2149|2181|2192)_/.test(FACHADAS[i].r)) FACHADAS.splice(i, 1);

  /* --- fachadas --- */
  const F = (r, o) => { const q = FACHADAS.find(q => q.r == r); if (!q) return console.warn('fachada', r); if (o.c) { q.b = [o.m || 'cal', o.c]; q.a = [o.ma || o.m || 'cal', o.ca || o.c]; } if (o.z !== undefined) { if (o.z) q.z = o.z; else delete q.z; } if (o.v) q.v = o.v(q.v); return q; };
  const faja = (...Y) => Y.map(y => ({ t: 'b', y, h: .22, c: '#e2a78c', d: .05, mt: 'ladrillo' })), banda = (r, o) => { const q = F(r, o); if (q) q.v = [...faja(2.95, ...(q.n > 1 ? [3.75] : [])), ...q.v.filter(v => v.t != 'b')]; };
  const enLad = v => v.map(q => 'vp'.includes(q.t) ? { ...q, m: 'ladrillo' } : q), ZP = (c, h = 1.05) => ['mamp', c, h];
  F('4609910', { m: 'visto', c: '#ffe0d2', z: null }); // en obras: ladrillo sin enfoscar
  for (const r of ['~1308_5', '~1308_2', '~1308_4']) banda(r, { c: '#cfc7b3', z: ['liso', '#a7a298', .6], v: v => v.map(q => q.t == 'v' ? { ...q, m: 'ladrillo', arco: 1, g: 1 } : q) });
  for (const r of ['4609912', '~1363_0', '4609912b', '4609912c']) F(r, { c: '#eceded', z: ZP('#f6ecdc', .95), v: enLad });
  for (const r of ['~1419_4', '~1419_3', '4607303', '4607303b']) F(r, { c: '#f1e9d6', z: ZP('#b98f80'), v: enLad });
  for (const r of ['4508836', '4508836b']) F(r, { c: '#efe6c6', z: ZP('#f0e2c4'), v: enLad });
  for (const r of ['4508872', '~2706_0']) F(r, { c: '#d3ccb8' });
  for (const r of ['~2002_7', '~2028_3', '~2028_4', '~2049_7', '~2049_0', '~2064_2', '~2067_19', '~2067_0', '~2067_2', '~2067_3', '~2067_4', '~2161_18', '~2161_20', '~2161_1', '~2161_2', '~2161_3', '~2161_6', '~2161_7']) banda(r, { c: '#ebb98a', z: null });
  for (const r of ['4407213', '4407213b', '~2099_12', '~2099_13', '4407213c', '4407213d']) banda(r, { c: '#f0bd80', z: ZP('#ffffff', .8) });
  for (const r of ['~2319_10', '~2319_8', '~2319_5']) F(r, { m: 'mamp', c: '#f0dcb4', z: null, v: enLad });
  F('~2319_10', { v: () => [{ t: 'g', x: .4, w: 3.4, h: 2.6, c: '#6b3d2c' }] });
  F('~2319_6', { m: 'mamp', c: '#f0dcb4', z: null, v: () => [{ t: 'v', x: .16, y: 1.15, w: .95, h: 1.2, c: '#4a2e22', m: 'ladrillo' }, { t: 'hu', x: .42, x2: .95, y: .95, y2: 3 }] });
  for (const r of ['4506142', '4506142b']) F(r, { c: '#efe5c6', z: ZP('#cfc6b6'), v: v => [...v.filter(q => !(q.y > 3.55)), { t: 'hu', x: .05, x2: .95, y: 3.75, y2: 5.9 }] });
  for (const r of ['~2400_8', '~2400_9', '~2411_2', '~2411_3']) banda(r, { c: '#efc898', z: ZP('#f6dfb6') });
  F('~2434_2', { c: '#c0b9ab', z: null, v: () => [] });
  F('4506133b', { c: '#efe3bd', v: v => v }); F('4506133', { c: '#efe3bd', v: v => [...v.filter(q => q.t != 'e'), { t: 'g', x: .6, w: 3.6, h: 2.9, c: '#33363a' }, { t: 'r', x: .5, y: 3.05, w: 5.2, h: .8, s: 'ALUMINIOS|JV SERRANO', f: '#f6f7f8', c: '#24508c', g: 'CARPINTERÍA|DE ALUMINIO' }] });
  for (const r of ['4506132', '4506132b', '4506132c']) F(r, { c: '#ffdf96', v: enLad });
  F('~2596_2', { c: '#ead9ac', z: null, v: () => [] });
  F('4506121', { v: v => v.filter(q => q.t != 'r') });
  for (const r of ['~2598_11', '~2598_5', '~2598_1', '~2598_2', '~2598_4']) F(r, { c: '#f3ecd4', z: ZP('#efe4cc'), v: v => enLad(v.filter(q => q.t != 'b')) });
  F('~2588_4', { c: '#eef1f2', z: null, v: () => [{ t: 'g', x: .1, w: 2.6, h: 2.9, c: '#7b4a34' }, { t: 'v', x: .3, y: 1.6, w: .7, h: .9, c: '#3a3c40', g: 1 }, { t: 'v', x: .5, y: 1.5, w: 1, h: 1.1, c: '#3a3c40', g: 1 }, { t: 'g', x: .85, w: 3, h: 2.9, c: '#7b4a34' }, { t: 'r', x: .5, y: 2.95, w: 7, h: .75, s: 'KITCHEN', f: '#2f62ad', c: '#ffffff', g: 'COCINAS' }] });
  for (const [r, X] of [['4506153', [.4, .6]], ['4506153b', [.06, .375, .5, .75]]]) F(r, { c: '#e9e5cd', v: v => [...X.map(x => ({ t: 'pi', x, w: .5, mt: 'ladrillo' })), ...v.map(q => q.t == 'g' ? { ...q, c: '#7a3d2e' } : q)] });
  F('~2614_1', { c: '#efede7', z: null, v: v => v.map(q => ({ ...q, c: '#6e5442' })) });
  F('~2620_3', { c: '#f0eee8', ma: 'visto', ca: '#e8bfac', z: null, v: v => v.map(q => q.t == 'm' ? { t: 'v', x: q.x, y: 3.88, w: 1.6, h: 2.1, c: '#eceae4', p: '#ecebe6' } : q) });
  // medianeras de ladrillo que dan a los solares: el lado de la casa que empieza en ese punto
  const casa = (x, z) => { for (const q of OROPESA.casas) for (let p = q[4], i = 0; i < p.length; i += 2) if (Math.abs(p[i]/10-x) < 1 && Math.abs(p[i+1]/10-z) < 1) return [q, i]; };
  const lienzo = (q, i, id, o) => { const p = q[4], j = (i+2)%p.length, m = [p[i]/10, p[i+1]/10, p[j]/10, p[j+1]/10]; FACHADAS.push({ r: id, m, ...o, v: o.v ? o.v(Math.hypot(m[2]-m[0], m[3]-m[1])) : [] }); };
  for (const [x, z, id] of [[213.9, 781.4, 'oz1'], [220.7, 689, 'oz2']]) { const c = casa(x, z); c ? lienzo(...c, id, { n: 1, b: ['visto', '#ffe8dc'], a: ['visto', '#ffe8dc'], H: 3.95 }) : console.warn('medianera', id); }
  { const c = OROPESA.casas.find(c => c[1] == 3 && c[4][0] == 394.7 && c[4][1] == 8798.1); if (c) c[1] = 1; } // el patinillo de detrás no asoma por encima del tejado
  { const c = casa(39.47, 879.81); if (c) lienzo(...c, 'oz3', { n: 2, b: ['visto', '#ffd9c6'], a: ['visto', '#ffd9c6'] }); }
  // instituto Alonso de Orozco: ladrillo visto, tres plantas de ventanas blancas y el rótulo de azulejo junto a la entrada
  { const c = casa(276, 790); if (c) { const [q] = c, p = q[4]; for (let i = 0; i < p.length; i += 2) lienzo(q, i, 'ies' + i, { n: 3, b: ['visto', '#ffe6d8'], a: ['visto', '#ffe6d8'], v: L => { const v = [], n = Math.floor((L-1.5)/2.7); for (let k = 0; k < n; k++) for (const y of [1, 4.1, 7.2]) v.push({ t: 'v', x: (.75+(k+.5)*(L-1.5)/n)/L, y, w: 1.05, h: 1.5, c: '#eceae4', m: 'no', ...(y < 2 ? { g: 1 } : {}) }); return v; } }); } else console.warn('instituto'); }

  /* --- mobiliario --- */
  const trazos = re => OROPESA.calles.filter(c => re.test(c[0])).map(c => { const p = []; for (let i = 0; i < c[1].length; i += 2) p.push([c[1][i]/10, c[1][i+1]/10, Math.min(c[2][i/2]/10, 7)]); return p; }), calle = trazos(/Alonso de Orozco/), ferial = trazos(/^Calle Ferial$/);
  const eje = (x, z, C = calle) => { let b = null; for (const p of C) for (let i = 1; i < p.length; i++) { const [a, c] = p[i-1], u = p[i][0]-a, v = p[i][1]-c, l = u*u+v*v || 1, t = Math.max(0, Math.min(1, ((x-a)*u+(z-c)*v)/l)), X = a+u*t, Z = c+v*t, D = Math.hypot(x-X, z-Z), L = Math.sqrt(l); if (!b || D < b.d) b = { d: D, x: X, z: Z, tx: u/L, tz: v/L, w: p[i][2] }; } return b; };
  const LIGUSTROS = [[350.7,279],[331.5,328],[324,345],[307,381],[299,398],[365.6,263.6],[329.5,359],[322,375],[309,403],[241.5,534.9],[232.6,552],[232,568],[234.7,608],[236.7,639],[234.6,690],[234.2,712],[233.5,733],[225.5,797]];
  // calle Ferial: árboles de la acera sur y de la plazoleta, puestos sobre la foto aérea
  const FERIAL = [[307,-203],[317.9,-208.3],[332.5,-217.6],[341,-219],[364.8,-229.9],[374.8,-234.5],[389.5,-242.2],[401.8,-245.3],[424,-254.5],[434.9,-258.4],[461,-268.4],[472.6,-273.8],[485.3,-282.4],[553.3,-304.7],[581.4,-314.4],[637.7,-333.8],[670.7,-345.5],[695,-354.2],[722,-364],[750,-371.7]], PLAZOLETA = [[391.8,-276.8],[401,-283],[411.8,-292],[416.4,-272],[392,-266],[404,-269],[415,-264.5],[411.8,-280],[385.6,-261.4]].filter(([x, z]) => !OROPESA.arboles.some(a => Math.hypot(a[0]/10-x, a[1]/10-z) < 4.5));
  const FAROLES = [[339,303],[336,341],[319,350],[301,394],[312,398],[284,425],[293,434],[258,508],[238,540],[235,586],[236.5,620],[235.5,650],[235,672],[234.5,702],[233,722],[231.5,757],[228,783],[218,820],[209,846],[198,873],[186,893],[174,912],[166,938],[157,956]];
  const CUBOS = [[244.4,496,'am'],[245.4,494,'am'],[219.5,538.8,'ve'],[222,644,'ve'],[219,748,'az'],[218.8,750.4,'ig'],[218.4,752.8,'ma'],[218,755.2,'am'],[217.6,757.6,'ve']];
  const PASOS = [[249.5,506],[199,856]]; // pasos de cebra azules, elevados

  const dibuja = ({ muro, det, luz, halos, topes, lamina, copa, G, libre, cercaDe }) => {
    /* --- arco de ladrillo que cruza la calle de la Iglesia junto a La Botica (foto de fachada del Catastro, 4212401) --- */
    { const x0 = -278.5, z0 = -98.8, y0 = alto(x0, z0), W = 2.75, D = 3.3, T = 6.5, L = '#f2cfae', S = '#cfa184', N = 10, a = 2.35, yy = x => 2.35+1.35*Math.sqrt(Math.max(0, 1-(x/a)**2));
      muro.en(x0, y0, z0, 1.686); const X = [-W, ...Array.from({ length: N+1 }, (_, i) => -a+i*2*a/N), W], Y = x => Math.abs(x) >= a-1e-6 ? 2.35 : yy(x);
      muro.con('ladrillo', () => { for (const s of [-1,1]) for (let i = 1; i < X.length; i++) { const [p, q] = [X[i-1], X[i]]; muro.cara([[p,Y(p),s*D],[q,Y(q),s*D],[q,T,s*D],[p,T,s*D]], L, [(p+q)/2,T-1,0]); }
        for (let i = 2; i < X.length-1; i++) { const [p, q] = [X[i-1], X[i]]; muro.cara([[p,Y(p),-D],[q,Y(q),-D],[q,Y(q),D],[p,Y(p),D]], S, [(p+q)/2,9,0]); } });
      for (const s of [-1,1]) { det.en(x0, y0, z0, 1.686+(s < 0 ? Math.PI : 0)); muro.en(x0, y0, z0, 1.686+(s < 0 ? Math.PI : 0)); muro.frente(0, 4.5, D, 1.15, 1.35, .05, '#6a4a34'); muro.frente(0, 4.6, D+.05, .95, 1.15, .02, '#2b2622'); for (let i = -2; i <= 2; i++) det.palo(i*.2, 4.55, D+.14, .035, 1.25, .035, '#26231f');
        muro.con('teja', () => muro.cara([[-W,T-.05,D+.45],[W,T-.05,D+.45],[W,T+1.15,0],[-W,T+1.15,0]], '#e2b79c', [0,0,0])); muro.caja(0, T-.16, D+.2, W*2, .14, .5, '#7a4a32'); }
      muro.en(0, 0, 0, 0); det.en(0, 0, 0, 0); }
    // fuera de la zona de carrera y sin meterse en la tapia
    const aparta = (x, z, r, C) => { const e = eje(x, z, C), l = Math.hypot(x-e.x, z-e.z) || 1, u = (x-e.x)/l, v = (z-e.z)/l; for (let k = 0; k < 14; k++) { const a = x+u*k*.2, b = z+v*k*.2; if (l+k*.2 > e.w-.75 && libre(a, b) > r+.12) return cercaDe(a, b, r*.7) ? null : [a, b, e]; } return null; };
    const arbolitos = (L, C) => { for (const [X, Z] of L) { const p = C ? aparta(X, Z, .3, C) : libre(X, Z) > .5 ? [X, Z] : null; if (!p) continue; const [x, z] = p, k = Math.abs(X*7+Z*3)%1*.3; topes.push([x, z, .3]); muro.en(x, alto(x, z), z, X); muro.tubo(0, -.2, 0, .15, .1, 2.6, 6, '#8b7c66'); copa(0, 3.6+k, 0, 1.35+k, '#5c7a48', 17); copa(.3, 4.1+k, .2, .9+k, '#6a8a52', 11); } };
    // depósito de agua del sur: el redondo y la tapa del cuadrado
    if (OROPESA.casas.some(c => c[4][0] == -7252 || c[4][0] == -7128)) { const x = -655.5, z = 922.3, y = alto(x, z); topes.push([x, z, 13.4]); muro.en(x, y, z); muro.con('cal', () => muro.tubo(0, -2, 0, 13.2, 13.2, 6, 40, '#ddd8cc')); muro.tubo(0, 4, 0, 13.5, 13.5, .3, 40, '#efece2'); muro.tubo(0, 4.3, 0, 12.9, 12.9, .06, 40, '#b9b1a6');
      const E = [[-665.6,943],[-632.5,945],[-633.8,992.5],[-666.9,991]], h = Math.max(...E.map(e => alto(...e)))+2.3; muro.en(0, 0, 0); muro.con('mamp', () => muro.cara(E.map(([a, b]) => [a, h, b]), '#b09468', [-650, h-5, 967])); }
    // porterías del campo de fútbol
    if (OROPESA.casas.some(c => c[4][0] == 9375 && c[4][1] == -5250)) for (const [x, z] of [[887.6,-602.5],[815.5,-478.2]]) { const r = -0.529, y = alto(x, z); muro.en(x, y, z, r); for (const s of [-1,1]) { muro.tubo(s*5.4, -.2, 0, .1, .1, 3.8, 7, '#f2f1ec'); topes.push([x+Math.cos(r)*s*5.4, z-Math.sin(r)*s*5.4, .2]); } muro.caja(0, 3.5, 0, 11, .18, .18, '#f2f1ec'); }
    if (ferial.length) { arbolitos(FERIAL, ferial); arbolitos(PLAZOLETA); }
    if (!OROPESA.calles.some(c => /Alonso de Orozco/.test(c[0]) && c[1].some((v, i) => i%2 && v > 5000 && v < 9000))) return; // hay mapas recortados que no llegan hasta aquí
    const N = '#17191b';
    for (const [X, Z] of FAROLES) { const p = aparta(X, Z, .3); if (!p) continue; const [x, z, e] = p, y = alto(x, z); topes.push([x, z, .3]); muro.en(x, y, z, .3); muro.tubo(0, -.2, 0, .26, .2, .55, 8, N); muro.tubo(0, .3, 0, .17, .1, .8, 8, N); muro.tubo(0, 1.05, 0, .16, .16, .12, 8, N); muro.tubo(0, 1.1, 0, .075, .055, 3.4, 7, N);
      muro.tubo(0, 4.45, 0, .1, .16, .1, 4, N); muro.tubo(0, 4.55, 0, .13, .27, .62, 4, '#dfe0d6'); muro.tubo(0, 5.17, 0, .36, .1, .26, 4, N); muro.tubo(0, 5.42, 0, .07, 0, .2, 4, N); luz.en(x, y, z, .3); luz.tubo(0, 4.54, 0, .15, .29, .64, 4, '#ffdf9a'); halos.push([x, y+4.85, z]); }
    arbolitos(LIGUSTROS, calle);
    const TONO = { am: ['#e8bf1c', '#d8ab10'], ve: ['#b9ab7c', '#3f9150'], az: ['#5f83a6', '#567898'], ma: ['#b9ab7c', '#5a3a2c'], ig: ['#1f7a58', '#1f7a58'] };
    for (const [X, Z, t] of CUBOS) { const p = aparta(X, Z, .55); if (!p) continue; const [x, z, e] = p, [c, k] = TONO[t]; topes.push([x, z, .7]); muro.en(x, alto(x, z), z, Math.atan2(e.tx, e.tz)+Math.PI/2);
      if (t == 'ig') { muro.tubo(0, .05, 0, .72, .66, 1.05, 10, c); muro.tubo(0, 1.1, 0, .66, .25, .7, 10, c); muro.caja(0, 1.2, .55, .3, .22, .12, '#14352a'); continue; }
      muro.bisel(0, .1, 0, 1.75, 1.15, 1.1, c, .08); const R = [[-.58, 1.24], [-.42, 1.55], [0, 1.68], [.42, 1.55], [.58, 1.24]]; for (let i = 1; i < 5; i++) muro.cara([[-.9,R[i-1][1],R[i-1][0]],[.9,R[i-1][1],R[i-1][0]],[.9,R[i][1],R[i][0]],[-.9,R[i][1],R[i][0]]], k, [0,.6,0]); for (const s of [-.9,.9]) muro.cara(R.map(q => [s, q[1], q[0]]), k, [0,1.3,0]); for (const s of [-.75,.75]) muro.caja(s, .35, .56, .1, .4, .03, '#f1efe8'); muro.caja(0, .5, .56, .26, .34, .02, '#e8ebee'); }
    // señales de paso y de badén, STOP y postes
    const poste = (x, z, r, f) => { if (libre(x, z) < .3) return; topes.push([x, z, .15]); muro.en(x, alto(x, z), z, r); muro.tubo(0, -.1, 0, .045, .045, 2.9, 6, '#9a9da0'); f(); }, badén = () => { muro.cara([[-.45,2.65,.06],[.45,2.65,.06],[0,3.42,.06]], '#c2202a', [0,2.9,-1]); muro.cara([[-.29,2.75,.075],[.29,2.75,.075],[0,3.23,.075]], '#f4f4f0', [0,2.9,-1]); muro.caja(0, 2.8, .075, .3, .08, .02, '#1b1b1d'); muro.caja(0, 1.85, .05, .66, .66, .04, '#1f55a8'); muro.cara([[-.24,1.94,.08],[.24,1.94,.08],[0,2.42,.08]], '#f4f4f0', [0,2.1,-1]); muro.caja(0, 2.02, .085, .08, .26, .02, '#1b1b1d'); };
    for (const [X, Z] of PASOS) { const e = eje(X, Z); for (const s of [-1, 1]) for (let k = 5.6; k < 8; k += .2) { const x = e.x-e.tz*s*k+e.tx*s*2.4, z = e.z+e.tx*s*k+e.tz*s*2.4; if (libre(x, z) < .35 || cercaDe(x, z, .3)) continue; poste(x, z, Math.atan2(e.tx*s, e.tz*s), badén); break; } }
    // torre de la luz, de celosía
    const torre = (x, z, h, r) => { if (libre(x, z) < .6) return; const y = alto(x, z), H = '#8b9194'; topes.push([x, z, .5]); muro.en(x, y, z, r); for (const a of [-1,1]) for (const b of [-1,1]) muro.cara([[a*.42,-.3,b*.42],[a*.42+.09,-.3,b*.42],[a*.2+.07,h,b*.2],[a*.2,h,b*.2]], H, [0,h/2,0]); for (let i = 0; i < h/.9; i++) { const Y = i*.9, w = .42-(.22*Y/h); for (const s of [-1,1]) { muro.cara([[-w,Y,s*w],[-w+.07,Y,s*w],[w,Y+.9,s*w],[w-.07,Y+.9,s*w]], H, [0,Y,0]); muro.cara([[s*w,Y,-w],[s*w,Y,-w+.07],[s*w,Y+.9,w],[s*w,Y+.9,w-.07]], H, [0,Y,0]); } } muro.caja(0, h-.1, 0, 3.4, .12, .14, H); for (const s of [-1.5,0,1.5]) muro.tubo(s, h, 0, .07, .07, .35, 6, '#7a3a2c'); };
    // los dos torreones de Juego de la Bola: ochavado de ladrillo y cuadrado encalado, sobre el tejado (fotos y plano del Catastro)
    const torreon = (x, z, r, R, n, y1, y2, mt, c) => { const y = alto(x, z), k = Math.PI/n; muro.en(x, y, z, r); muro.con(mt, () => muro.tubo(0, y1, 0, R, R, y2-y1, n, c)); muro.con('teja', () => muro.tubo(0, y2, 0, R+.55, .05, R*.36, n, '#e6c4a8')); muro.tubo(0, y2-.12, 0, R+.5, R+.5, .12, n, '#8a6248');
      for (let i = 0; i < n; i++) { if (n == 8 && i%2) continue; const a = 2*k*i+k, ap = R*Math.cos(k), t = Math.PI/2-a, dx = Math.cos(a)*ap, dz = Math.sin(a)*ap, co = Math.cos(r), si = Math.sin(r); muro.en(x+dx*co+dz*si, y, z-dx*si+dz*co, r+t); if (n == 4) muro.con('ladrillo', () => muro.caja(0, y2-2.1, .02, 1.7, 1.5, .1, '#e0aa90')); else muro.con('ladrillo', () => muro.caja(0, y2-2.15, .02, 2, 1.65, .1, '#f6dcc4')); muro.caja(0, y2-1.95, .06, 1.2, 1.2, .08, '#3a302a'); muro.caja(0, y2-1.95, .09, .07, 1.2, .06, '#a8742c'); } };
    torreon(268, 370, .2, 4.6, 8, 4, 10.4, 'ladrillo', '#f0d2b8'); torreon(283.5, 402, .53, 5.2, 4, 3.5, 9.4, 'cal', '#dcd4c2');
    torre(263.5, 496.2, 11, .5); torre(188.6, 891, 11, .3);
    // almacén viejo de piedra: ventanas cegadas con ladrillo
    for (const t of [.25, .5, .75]) { const x = 223.9-5.5*t, z = 543.4+15.5*t; muro.en(x, alto(x, z), z, Math.atan2(-15.5, -5.5)); for (const s of [-1,1]) muro.con('visto', () => muro.caja(0, 1.3, s*.13, 1.3, 1.9, .1, '#d9a48c')); }
    // instituto: rótulo de azulejo, banderas y pinos de la entrada
    { const pone = (x, z, r, y, w, h) => { const m = lamina(TEX.letrero('INSTITUTO DE|EDUCACIÓN SECUNDARIA|ALONSO DE OROZCO', { w: 512, h: 240, p: 40, f: '#f3f3ee', b: '#4a78b8', t: '#26262a' }), x, alto(x, z)+y, z, w, h, r); m.material.side = THREE.DoubleSide; }; { const a = [251.2, 837.7], b = [276, 789.7], L = Math.hypot(b[0]-a[0], b[1]-a[1]), u = (b[0]-a[0])/L, v = (b[1]-a[1])/L; pone(a[0]+u*8+v*.45, a[1]+v*8-u*.45, Math.atan2(v, -u), 3.5, 6.6, 3.1); }
      for (const [x, z, c] of [[222, 822, ['#b8202a','#e8b82a','#b8202a']], [221, 825, ['#7c1f2c','#7c1f2c','#f2f0ec']], [220, 828, ['#24489a','#24489a','#24489a']]]) { muro.en(x, alto(x, z), z, 1.2); muro.tubo(0, 0, 0, .06, .045, 6.6, 6, '#e6e6e4'); c.forEach((k, i) => muro.caja(.7, 5.2+[0,.27,.8][i], 0, 1.3, i == 1 ? .53 : .27, .03, k)); }
      for (const [x, z, e] of [[233, 789, 1.25], [231, 800, 1.1], [227, 812, 1.15], [212, 851, .7]]) { const y = alto(x, z), h = 4.6*e; topes.push([x, z, .5]); muro.en(x, y, z, x); muro.tubo(0, -.3, 0, .34*e, .2*e, h, 7, '#7a5f4c'); for (const [a, b, c, r] of [[0,0,0,2.3],[1.7,-.3,.5,1.7],[-1.6,-.2,-.4,1.8],[.2,-.2,1.6,1.6],[-.2,.1,-1.6,1.6],[.3,1,.1,1.5]]) copa(a*e, h+(1+b)*e, c*e, r*e, '#55703f', 17); } }
    // terraza de madera y cristal del restaurante
    { const a = [173.5,889.1], b = [168,905.6], L = Math.hypot(b[0]-a[0], b[1]-a[1]), r = Math.atan2(-(b[1]-a[1]), b[0]-a[0]), x = (a[0]+b[0])/2, z = (a[1]+b[1])/2, W = '#7a4526'; muro.en(x, alto(x, z), z, r); const q = muro.v([0,0,1]), s = Math.hypot(q[0]-161, q[2]-899) < Math.hypot(x-161, z-899) ? 1 : -1; // s: hacia la casa
      for (let i = 0; i <= 6; i++) muro.caja(-L/2+.15+i*(L-.3)/6, .95, 0, .18, 1.75, .18, W); muro.con('cristal', () => { for (const k of [0,1,2,4,5]) { const u = -L/2+.24+k*(L-.3)/6, w = (L-.3)/6-.18; for (const S of [-1,1]) muro.cara([[u,1,S*.03],[u+w,1,S*.03],[u+w,2.55,S*.03],[u,2.55,S*.03]], '#c9d6de', [u,1.8,-S], [[.01,0],[.24,0],[.24,1],[.01,1]]); } }); muro.caja(0, 2.62, 0, L+.3, .2, .26, W);
      muro.cara([[-L/2-.2,2.72,-s*.9],[L/2+.2,2.72,-s*.9],[L/2+.2,3.35,s*6.4],[-L/2-.2,3.35,s*6.4]], '#8a5231', [0,0,0]); muro.cara([[-L/2-.2,2.69,-s*.9],[L/2+.2,2.69,-s*.9],[L/2+.2,3.32,s*6.4],[-L/2-.2,3.32,s*6.4]], '#5e3820', [0,6,0]); muro.caja(0, 2.62, -s*.92, L+.5, .22, .12, W); for (let i = 0; i <= 7; i++) muro.caja(-L/2+i*L/7, 2.6, -s*.45, .1, .12, 1, W);
      const c = muro.v([0, 3.02, -s*1.02]); muro.caja(0, 2.8, -s*.95, 2.9, .62, .08, '#8a4a2a'); const m = lamina(TEX.letrero('DÁVIRO', { w: 384, h: 84, p: 56, f: '#8a4a2a', b: '#8a4a2a', t: '#f3e2bd' }), ...muro.v([0, 3.11, -s*1.01]), 2.8, .56, r+(s > 0 ? Math.PI : 0)); m.material.side = THREE.DoubleSide; }
    // isleta de la entrada: césped, mural de «Oropesa, villa monumental», STOP y poste de hormigón
    { const T = [[91.6,951.5],[97.2,979.6],[108.6,980.4]], P = (a, b) => { const x = T[0][0]*(1-a)+(T[1][0]*(1-b)+T[2][0]*b)*a, z = T[0][1]*(1-a)+(T[1][1]*(1-b)+T[2][1]*b)*a; return [x, alto(x, z)+.16, z]; }; muro.en(100, 0, 975, 0); const q = muro.o; muro.o = [0,0,0,1,0]; for (let i = 0; i < 7; i++) for (let j = 0; j < 3; j++) muro.cara([P(i/7,j/3),P((i+1)/7,j/3),P((i+1)/7,(j+1)/3),P(i/7,(j+1)/3)], '#5b733c', [100,-99,970]); muro.o = q;
      for (const [a, b] of [[T[0],T[1]],[T[1],T[2]],[T[2],T[0]]]) { const L = Math.hypot(b[0]-a[0], b[1]-a[1]), n = Math.ceil(L/2.4); for (let i = 0; i < n; i++) { const x = a[0]+(b[0]-a[0])*(i+.5)/n, z = a[1]+(b[1]-a[1])*(i+.5)/n; muro.en(x, alto(x, z), z, Math.atan2(-(b[1]-a[1]), b[0]-a[0])); muro.caja(0, -.1, 0, L/n+.02, .3, .24, '#b9b4a8'); } }
      const x = 100.6, z = 973.5, r = .62, y = alto(x, z), PI = '#d6c7a4'; muro.en(x, y, z, r); muro.con('sillar', () => { muro.caja(0, -.5, 0, 6, 1.4, 1, PI); for (const s of [-1,1]) muro.caja(s*2.45, .9, 0, .75, 3, .8, PI); muro.caja(0, .9, -.2, 4.3, 2.9, .4, PI); for (const [a, h] of [[-2.45,.35],[-1.5,.15],[-.6,.45],[.4,.2],[1.3,.6],[2.45,1.3]]) muro.caja(a, 3.75, 0, .82, h, .75, PI); }); muro.frente(0, 1.1, 0, 4.1, 2.35, .06, '#3a5fa5'); lamina(OROZCO.mural(), ...muro.v([0, 2.27, .1]), 3.9, 2.1, r); for (const k of [-2.2,-.8,.8,2.2]) topes.push([x+Math.cos(r)*k, z-Math.sin(r)*k, .8]);
      muro.en(96.6, alto(96.6, 964), 964, .2); muro.caja(0, -.3, 0, .42, 9.2, .3, '#cfc9ba'); topes.push([96.6, 964, .35]);
      poste(98, 978.4, .9, () => { muro.geo(new THREE.CylinderGeometry(.48,.48,.05,8), '#f2f2ee', 0, 2.9, .05, Math.PI/2, Math.PI/8); muro.geo(new THREE.CylinderGeometry(.44,.44,.06,8), '#c2202a', 0, 2.9, .055, Math.PI/2, Math.PI/8); lamina(TEX.letrero('STOP', { w: 128, h: 64, p: 44, f: '#c2202a', b: '#c2202a', t: '#fff' }), ...muro.v([0, 2.9, .1]), .72, .3, .9); });
      // Camino de Guadalupe: arco de acero oxidado junto a la acera
      { const x = 113.4, z = 1009.8, r = .35, A = '#5a3226'; muro.en(x, alto(x, z), z, r); for (const s of [-1,1]) muro.caja(s*.8, -.2, 0, .3, 2.7, .12, A); muro.caja(0, 2.3, 0, 1.9, .8, .12, A); lamina(TEX.letrero('CAMINO DE|GUADALUPE', { w: 256, h: 104, p: 38, f: '#5a3226', b: '#5a3226', t: '#efe6d8' }), ...muro.v([0, 2.7, .09]), 1.8, .72, r); topes.push([x, z, .7]); } }
    // el bordillo amarillo delante del instituto y hasta la carretera va pintado en el suelo (pueblo.js)
    // esquina del tanatorio: letras en la pared blanca, toldo del aparcamiento y farola nueva
    { const x = 26.4, z = 887.3; const m = lamina(TEX.letrero('TANATORIO', { w: 512, h: 96, p: 72, f: '#f3f1ea', b: '#f3f1ea', t: '#7d9fb0' }), x, alto(x, z)+7.9, z, 9.4, 1.7, .963); m.material.side = THREE.DoubleSide; }
    { const x = 69.5, z = 853.2, r = .5; muro.en(x, alto(x, z), z, r); for (const a of [-5,0,5]) for (const b of [-2.4,2.4]) muro.caja(a, -.2, b, .2, 3, .2, '#eceae4'); for (let i = 0; i < 20; i++) muro.caja(-4.75+i*.5, 2.8+(i%10 < 5 ? i%5 : 4-i%5)*.02, 0, .5, .05, 5.1, i%2 ? '#f0dc8c' : '#f7f1d8'); for (const a of [-5,5]) for (const b of [-2.4,2.4]) { const c = Math.cos(r), s = Math.sin(r), X = x+a*c+b*s, Z = z-a*s+b*c; if (libre(X, Z) > .4) topes.push([X, Z, .2]); } }
    { const x = 60.4, z = 897; if (libre(x, z) > .3) { topes.push([x, z, .2]); muro.en(x, alto(x, z), z, -.45); muro.tubo(0, -.2, 0, .1, .07, 6.6, 7, '#9aa0a4'); for (const s of [-1,1]) { muro.caja(s*.8, 6.2, 0, 1.5, .07, .08, '#9aa0a4'); muro.caja(s*1.5, 6.14, 0, .8, .09, .3, '#5f666b'); luz.en(x, alto(x, z), z, -.45); luz.caja(s*1.5, 6.1, 0, .7, .04, .24, '#ffe2a6'); } halos.push([x, alto(x, z)+6, z]); } }
  };
  let lienzoMural = null;
  const mural = () => { if (lienzoMural) return lienzoMural; const c = document.createElement('canvas'); c.width = 512; c.height = 276; const x = c.getContext('2d'); x.fillStyle = '#f4efe0'; x.fillRect(0, 0, 512, 276); x.strokeStyle = '#d9b27a'; x.lineWidth = 12; x.strokeRect(6, 6, 500, 264); x.strokeStyle = 'rgba(120,110,90,.25)'; x.lineWidth = 1; for (let i = 1; i < 8; i++) { x.beginPath(); x.moveTo(i*64, 12); x.lineTo(i*64, 264); x.stroke(); } for (let i = 1; i < 4; i++) { x.beginPath(); x.moveTo(12, i*69); x.lineTo(500, i*69); x.stroke(); }
    x.fillStyle = '#c98b3c'; x.fillRect(64, 96, 52, 140); x.fillStyle = '#a86c2a'; for (const X of [58, 82, 106]) x.fillRect(X, 82, 16, 18); x.fillRect(80, 196, 20, 40); x.fillRect(84, 122, 12, 22); x.fillStyle = '#4f8a3c'; x.beginPath(); x.ellipse(40, 214, 16, 26, 0, 0, 7); x.fill(); x.fillRect(28, 234, 116, 8); // torre y olivo, dibujo propio
    x.fillStyle = '#24407e'; x.textAlign = 'center'; x.font = '700 66px Georgia,serif'; x.fillText('OROPESA', 318, 112, 320); x.font = 'italic 700 38px Georgia,serif'; x.fillText('Villa Monumental', 318, 168, 320); lienzoMural = new THREE.CanvasTexture(c); lienzoMural.encoding = THREE.sRGBEncoding; lienzoMural.anisotropy = 4; return lienzoMural; };
  // colores del suelo: pasos azules y bordillo amarillo. capa/pon son los de pueblo.js
  const suelo = (capa, pon, color, calles) => { const T = calles.filter(t => /Alonso de Orozco/.test(t.nombre)); if (!T.some(t => t.some(q => q.z > 500 && q.z < 900))) return; const cerca = (x, z) => { let b = null, m = 1e9; for (const t of T) for (const q of t) { const D = Math.hypot(q.x-x, q.z-z); if (D < m) { m = D; b = q; } } return b; };
    const cinta = (q, l, a, L, w, c) => { const C = capa('liso', 5.4, q.x, q.z), v = [[a,l],[a+L,l],[a+L,l+w],[a,l+w]].map(([s, t]) => pon(C, q.x+q.tx*s-q.tz*t, q.z+q.tz*s+q.tx*t, .074, c)); C.I.push(v[0],v[2],v[1],v[0],v[3],v[2]); };
    const AZ = color('#4182c8').clone(), BL = color('#ecebe6').clone(), AM = color('#e3b23c').clone();
    for (const [x, z] of PASOS) { const q = cerca(x, z), W = q.w-1.1; for (let l = -W, i = 0; l < W-.3; l += .55, i++) cinta(q, l, -2, 4, .55, i%2 ? BL : AZ); }
    // entrada por la carretera: baldosa roja y blanca en la acera de levante y raya discontinua en el centro
    { const cerca2 = OROPESA.casas.map(c => c[4]).filter(p => p.some((v, i) => i%2 == 0 && v > 300 && v < 1700 && p[i+1] > 8300 && p[i+1] < 10300)), dentro = (x, z) => cerca2.some(p => { let d = false; for (let i = 0, j = p.length-2; i < p.length; j = i, i += 2) { const a = p[i]/10, b = p[i+1]/10, c = p[j]/10, e = p[j+1]/10; if (b > z != e > z && x < (c-a)*(z-b)/(e-b)+a) d = !d; } return d; });
      const RO = color('#bb756d').clone(), CL = color('#dcd8cf').clone(), RA = color('#ffffff').clone(); for (const t of calles) { const car = /^Carretera de Oropesa$/.test(t.nombre), pen = /Peñitas/.test(t.nombre); if (!car && !pen) continue; let D = 0;
      for (let i = 1; i < t.length; i++) { const p = t[i-1], q = t[i], L = Math.hypot(q.x-p.x, q.z-p.z), n = Math.max(1, Math.round(L/1)); if (car && q.z > 787 && q.z < 1090) for (let k = 0; k < n; k++, D++) if (D%4 < 2) cinta({ x: p.x+(q.x-p.x)*k/n, z: p.z+(q.z-p.z)*k/n, tx: p.tx, tz: p.tz }, -.08, 0, L/n+.02, .16, RA);
        if (car ? q.z > 902 || q.z < 855 : q.z > 1000) continue; for (let k = 0; k < n; k++) { const x = p.x+(q.x-p.x)*k/n, z = p.z+(q.z-p.z)*k/n, e = (q.w < 2.7 ? q.w-.12 : q.w-Math.min(1.15, q.w*.24))+.35; for (let j = 0; j < 7; j++) { const l = e+(j+1)*.62; if (dentro(x+p.tz*l, z-p.tx*l)) break; cinta({ x, z, tx: p.tx, tz: p.tz }, -l, 0, L/n+.02, .62, (Math.round(p.i ?? i)*n+k+j)%2 ? RO : CL); } } } } }
    for (const t of T) for (let i = 1; i < t.length; i++) { const p = t[i-1], q = t[i]; if (q.z < 770 || q.z > 975 || q.x < 130) continue; const an = q => q.w < 2.7 ? q.w-.12 : q.w-Math.min(1.15, q.w*.24), C = capa('liso', 5.2, q.x, q.z), s = q.tz > 0 ? -1 : 1, v = [[p,-.17],[p,.17],[q,.17],[q,-.17]].map(([k, o]) => { const l = s*an(k)+o; return pon(C, k.x-k.tz*l, k.z+k.tx*l, .06, AM); }); C.I.push(v[0],v[1],v[2],v[0],v[2],v[3]); } };
  return { dibuja, suelo, mural };
})();
