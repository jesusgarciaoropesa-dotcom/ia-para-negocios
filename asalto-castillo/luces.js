// Luces baratas para todos los materiales: linterna, fogonazo y hasta cuatro luces cercanas (farolas, fuego, explosiones), y materiales de cajas, sacos y paja.
// Se calculan en el sombreador con la posición vista desde la cámara: no añaden luces de Three.js ni pases de dibujo.
const FOCOS = { uFo: { value: new THREE.Vector4(0, 0, 0, 0) }, uPl: { value: [0, 1, 2, 3].map(() => new THREE.Vector4()) }, uPc: { value: [0, 1, 2, 3].map(() => new THREE.Vector3()) }, uAo: { value: null }, uAoR: { value: new THREE.Vector4(0, 0, 1, 1) }, uAoH: { value: new THREE.Vector3(0, 1, 0) }, uCw: { value: new THREE.Matrix4() } };
let sinLuces = false; try { sinLuces = !!JSON.parse(localStorage.getItem('asalto-llano') || '0'); } catch (e) {} // algún móvil no pudo con los efectos: se queda con los de antes
if (sinLuces) DETALLE.relieve = false; else { const C = THREE.ShaderChunk, fin = c => '\n#ifdef USE_FOG\n'+c+'\n#endif\n';
  C.fog_pars_vertex += fin('varying vec3 vVp;'); C.fog_vertex += fin('vVp=mvPosition.xyz;'); C.fog_pars_fragment += fin('varying vec3 vVp;uniform vec4 uFo;uniform vec4 uPl[4];uniform vec3 uPc[4];\n#ifndef SINAO\nuniform sampler2D uAo;uniform vec4 uAoR;uniform vec3 uAoH;uniform mat4 uCw;\n#endif');
  // sombra de contacto: al pie de muros, coches y cajas entra menos luz del cielo. Sale de un plano de distancias que se calcula al montar el mapa
  C.tonemapping_fragment = fin(`#ifndef SINAO
if(uAoH.z>0.){vec4 aw=uCw*vec4(vVp,1.);vec2 au=(aw.xz-uAoR.xy)*uAoR.zw;if(au.x>0.&&au.y>0.&&au.x<1.&&au.y<1.){vec2 at=texture2D(uAo,au).rg;float ah=max(0.,abs(aw.y-uAoH.x-at.g*uAoH.y)-.12);gl_FragColor.rgb*=1.-uAoH.z*(.6*exp(-at.r*2.2-ah*.75)+.4*exp(-at.r*9.-ah*3.));}}
#endif
if(uFo.w>.5){float lr=length(vVp);vec3 lv=vVp/max(lr,.001);
#if defined(PHONG)||defined(STANDARD)
vec3 ln=normal;
#elif __VERSION__>=300
vec3 ln=normalize(cross(dFdx(vVp),dFdy(vVp)));
#else
vec3 ln=-lv;
#endif
float cs=max(dot(ln,-lv),0.);float co=-lv.z;vec3 lz=vec3(1.,.94,.8)*uFo.x*(smoothstep(.875,.975,co)+.5*smoothstep(.72,.9,co))*(.3+.7*cs)/(1.+lr*lr*.008);lz+=vec3(1.,.74,.42)*uFo.y*(.35+.65*cs)/(1.+lr*lr*.09);
for(int i=0;i<4;i++){vec3 d=uPl[i].xyz-vVp;float q=dot(d,d);lz+=uPc[i]*(.25+.75*max(dot(ln,d*inversesqrt(q+.01)),0.))*max(0.,1.-q*uPl[i].w)/(1.+q*.05);}
gl_FragColor.rgb+=diffuseColor.rgb*lz;}`)+C.tonemapping_fragment;
  if (typeof LUZ != 'undefined') Object.assign(LUZ, FOCOS); THREE.Material.prototype.onBeforeCompile = function (s) { Object.assign(s.uniforms, FOCOS); if (!this.isMeshPhongMaterial && !this.isMeshLambertMaterial && !this.isMeshStandardMaterial) s.fragmentShader = '#define SINAO\n'+s.fragmentShader; }; }
const LUCES = (() => { const V = new THREE.Vector3(), fijas = [], breves = []; let linterna = 0, fog = 0;
  return { fijas, breves, pon: v => { linterna = v; }, fogonazo: v => { fog = Math.max(fog, v); }, breve: (x, y, z, r, c, k, t) => { breves.push({ x, y, z, r, c, k, t, T: t }); if (breves.length > 12) breves.shift(); },
    paso(cam, dt, farolas, noche) { fog *= Math.exp(-dt*26); for (let i = breves.length; i--;) if ((breves[i].t -= dt) <= 0) breves.splice(i, 1); const P = cam.position, L = []; const mete = (o, m) => { const d = Math.hypot(o.x-P.x, o.z-P.z), k = o.k*m*Math.max(0, Math.min(1, (46+o.r-d)/14)); if (k > .01) L.push([k*o.r/(4+d), o, k]); };
      for (const o of breves) mete(o, o.t/o.T); for (const o of fijas) if (o.k > 0) mete(o, 1); if (noche && farolas) for (const h of farolas) { const d = Math.abs(h[0]-P.x)+Math.abs(h[2]-P.z); if (d < 60) mete({ x: h[0], y: h[1], z: h[2], r: 13, c: [1, .7, .34], k: 1.5 }, 1); }
      L.sort((a, b) => b[0]-a[0]); for (let i = 0; i < 4; i++) { const q = L[i], u = FOCOS.uPl.value[i], c = FOCOS.uPc.value[i]; if (!q) { u.set(0, 0, 1e4, 1); c.set(0, 0, 0); continue; } const o = q[1]; V.set(o.x, o.y, o.z).applyMatrix4(cam.matrixWorldInverse); u.set(V.x, V.y, V.z, 1/(o.r*o.r)); c.set(o.c[0]*q[2], o.c[1]*q[2], o.c[2]*q[2]); }
      FOCOS.uFo.value.set(linterna, fog, 0, linterna > 0 || fog > .02 || L.length ? 1 : 0); return fog; } }; })();
/* ---- madera, arpillera y paja ---- */
const ENSERES = (() => { const mk = (n, f) => { const c = document.createElement('canvas'); c.width = c.height = n; f(c.getContext('2d'), n); return c; }, tex = (c, col) => { const t = new THREE.CanvasTexture(c); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.anisotropy = 4; if (col) t.encoding = THREE.sRGBEncoding; return t; }; let q = 77; const rn = (a = 1, b = 0) => { q = q*16807 % 2147483647; return b+(a-b)*q/2147483647; };
  const bulto = (c, k) => { const n = c.width, d = c.getContext('2d').getImageData(0, 0, n, n).data, o = mk(n, () => {}), g = o.getContext('2d'), I = g.createImageData(n, n), h = (i, j) => d[(((j+n) % n)*n+(i+n) % n)*4]/255; for (let j = 0; j < n; j++) for (let i = 0; i < n; i++) { const x = (h(i-1, j)-h(i+1, j))*k, y = (h(i, j+1)-h(i, j-1))*k, l = Math.hypot(x, y, 1); I.data.set([128+x/l*127, 128+y/l*127, 128+127/l, 255], (j*n+i)*4); } g.putImageData(I, 0, 0); return o; };
  const D = { madera: [256, 1.3, 2.4, (g, n) => { g.fillStyle = '#efeae2'; g.fillRect(0, 0, n, n); for (let t = 0; t < 4; t++) { const y0 = t*n/4; g.fillStyle = `rgba(${rn(90, 40)|0},${rn(60, 30)|0},20,${rn(.18, .03)})`; g.fillRect(0, y0, n, n/4); for (let i = 0; i < 26; i++) { const y = y0+rn(n/4), a = rn(5, 1); g.strokeStyle = `rgba(60,38,18,${rn(.24, .05)})`; g.lineWidth = rn(1.6, .4); g.beginPath(); g.moveTo(0, y); g.bezierCurveTo(n*.3, y+a, n*.6, y-a, n, y); g.stroke(); } for (let i = 0; i < 2; i++) { const x = rn(n), y = y0+n/8+rn(12, -12); g.fillStyle = 'rgba(50,28,12,.6)'; g.beginPath(); g.ellipse(x, y, rn(7, 3), rn(4, 2), 0, 0, 7); g.fill(); } g.fillStyle = 'rgba(25,15,7,.7)'; g.fillRect(0, y0, n, 3); } }],
    saco: [128, .55, 1.6, (g, n) => { g.fillStyle = '#cfc9bd'; g.fillRect(0, 0, n, n); for (let j = 0; j < n; j += 4) for (let i = 0; i < n; i += 4) { const a = ((i+j)/4) % 2; g.fillStyle = `rgba(${a ? '255,250,235' : '60,46,28'},${rn(.42, .16)})`; g.fillRect(i, j, 3.4, 3.4); } for (let i = 0; i < 14; i++) { g.fillStyle = `rgba(70,52,30,${rn(.24, .05)})`; g.beginPath(); g.arc(rn(n), rn(n), rn(18, 5), 0, 7); g.fill(); } }],
    paja: [256, 1.4, 2.6, (g, n) => { g.fillStyle = '#a49a80'; g.fillRect(0, 0, n, n); for (let i = 0; i < 1500; i++) { const x = rn(n), y = rn(n), a = rn(.6, -.6)+(rn() < .2 ? 1.2 : 0), l = rn(30, 9), k = rn(255, 120)|0; g.strokeStyle = `rgba(${k},${k*.93|0},${k*.7|0},.75)`; g.lineWidth = rn(2, .7); for (const dx of [0, -n, n]) { g.beginPath(); g.moveTo(x+dx, y); g.lineTo(x+dx+Math.cos(a)*l, y+Math.sin(a)*l); g.stroke(); } } }] };
  const M = {}, chica = !!window.TEX_CHICA; for (const k in D) METROS[k] = D[k][1];
  const mat = mt => { if (M[mt]) return M[mt]; const d = D[mt]; if (!d) return M[mt] = new THREE.MeshLambertMaterial({ vertexColors: true }); const c = mk(chica ? d[0]/2 : d[0], (g, n) => { g.scale(n/d[0], n/d[0]); d[3](g, d[0]); }), o = { vertexColors: true, map: tex(c, true) }; return M[mt] = chica ? new THREE.MeshLambertMaterial(o) : new THREE.MeshPhongMaterial({ ...o, normalMap: tex(bulto(c, d[2])), specular: 0x100e0a, shininess: 9 }); };
  return { mat }; })();
