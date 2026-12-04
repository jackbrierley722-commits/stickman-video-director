// Beat your bro to school (the bike). Stylised-realistic 3D: PBR, soft shadows, env lighting, real proportions.
(() => {
const T3 = THREE; const W = 720, H = 1280, RW = 720, RH = 1280;
const TM = window.TIMING, CL = TM.clips; const S = Math.sin, C = Math.cos, PI = Math.PI;
const clamp = (v, a = 0, b = 1) => Math.max(a, Math.min(b, v)), lerp = (a, b, t) => a + (b - a) * t, ease = t => { t = clamp(t); return t * t * (3 - 2 * t); }, prog = (t, a, b) => clamp((t - a) / (b - a));
function rng(seed) { let s = seed >>> 0; return () => { s = (s * 1664525 + 1013904223) >>> 0; return s / 4294967296; }; }
function AT(ci, word, n = 0) { let k = 0; for (const w of CL[ci].words) if (w.w.toLowerCase().replace(/[^a-z0-9']/g, '') === word) { if (k === n) return w.a; k++; } return CL[ci].start; }
function CLI(T) { let ci = CL.findIndex(c => T >= c.start && T < c.start + c.dur); return ci < 0 ? CL.length - 1 : ci; }
let renderer, scene, camera, out, octx, small, sctx, glc, GRAIN, GLOW, FIRE, SMOKE, SNAP, cubeRT, cubeCam;
const SM = (c, o = {}) => new T3.MeshStandardMaterial(Object.assign({ color: c, roughness: 0.6, metalness: 0 }, o));
const BM = (c, o = {}) => new T3.MeshBasicMaterial(Object.assign({ color: c, toneMapped: false }, o));
function add(p, geo, mat, x = 0, y = 0, z = 0, sh = true) { const m = new T3.Mesh(geo, mat); m.position.set(x, y, z); m.castShadow = sh; m.receiveShadow = true; p.add(m); return m; }
const Bx = (w, h, d) => new T3.BoxGeometry(w, h, d), Cy = (a, b, h, n = 20) => new T3.CylinderGeometry(a, b, h, n), Sp = (r, a = 24, b = 18) => new T3.SphereGeometry(r, a, b), Cap = (r, l, s = 12) => new T3.CapsuleGeometry(r, l, 6, s);
function RB(w, h, d, r = 0.04) { const s = new T3.Shape(); const x = -w / 2, y = -h / 2; s.moveTo(x + r, y); s.lineTo(x + w - r, y); s.quadraticCurveTo(x + w, y, x + w, y + r); s.lineTo(x + w, y + h - r); s.quadraticCurveTo(x + w, y + h, x + w - r, y + h); s.lineTo(x + r, y + h); s.quadraticCurveTo(x, y + h, x, y + h - r); s.lineTo(x, y + r); s.quadraticCurveTo(x, y, x + r, y); const g = new T3.ExtrudeGeometry(s, { depth: d - r * 1.2, bevelEnabled: true, bevelThickness: r * 0.6, bevelSize: r * 0.6, bevelSegments: 4, curveSegments: 6 }); g.translate(0, 0, -(d - r * 1.2) / 2); return g; }
function ctex(w, h, draw) { const c = document.createElement('canvas'); c.width = w; c.height = h; const g = c.getContext('2d'); draw(g, w, h); const t = new T3.CanvasTexture(c); t.colorSpace = T3.SRGBColorSpace; t.anisotropy = 8; t.userData = { g, c }; return t; }
function spr(p, tex, col, size, x, y, z, op, blend = T3.AdditiveBlending) { const s = new T3.Sprite(new T3.SpriteMaterial({ map: tex, color: col, transparent: true, opacity: op, blending: blend, depthWrite: false })); s.scale.set(size, size, 1); s.position.set(x, y, z); p.add(s); return s; }
function look(p, l) { camera.position.set(p[0], p[1], p[2]); camera.lookAt(l[0], l[1], l[2]); }
const L3 = (a, b, k) => [lerp(a[0], b[0], k), lerp(a[1], b[1], k), lerp(a[2], b[2], k)];
const TR = (k, a, b, la, lb) => look(L3(a, b, ease(k)), L3(la, lb, ease(k)));
function noiseTex(w, h, base, spots, seed, rep) { const t = ctex(w, h, (c) => { c.fillStyle = base; c.fillRect(0, 0, w, h); const r = rng(seed); for (const [col, n, sz] of spots) { c.fillStyle = col; for (let i = 0; i < n; i++) c.fillRect(r() * w, r() * h, sz * (0.5 + r()), sz * (0.5 + r())); } }); t.wrapS = t.wrapT = T3.RepeatWrapping; if (rep) t.repeat.set(rep[0], rep[1]); return t; }
function brickTex(col, seed) { const t = ctex(256, 256, (c, w, h) => { c.fillStyle = '#8a8070'; c.fillRect(0, 0, w, h); const r = rng(seed); for (let y = 0; y < h; y += 16) for (let x = ((y / 16) % 2) * 16 - 16; x < w; x += 32) { const v = (r() - 0.5) * 30; c.fillStyle = `rgb(${parseInt(col.slice(1, 3), 16) + v},${parseInt(col.slice(3, 5), 16) + v * 0.6},${parseInt(col.slice(5, 7), 16) + v * 0.5})`; c.fillRect(x + 1, y + 1, 30, 14); } }); t.wrapS = t.wrapT = T3.RepeatWrapping; return t; }
function buildSky() { const st = ctex(16, 512, (c, w, h) => { const g = c.createLinearGradient(0, 0, 0, h); g.addColorStop(0, '#3a6aa8'); g.addColorStop(0.42, '#9ac0e0'); g.addColorStop(0.5, '#dfe8ec'); g.addColorStop(0.53, '#c8c8c0'); g.addColorStop(1, '#8a8a80'); c.fillStyle = g; c.fillRect(0, 0, w, h); });
  R.sky = add(scene, Sp(2500, 32, 16), new T3.MeshBasicMaterial({ map: st, side: T3.BackSide, fog: false, toneMapped: false }), 0, 0, 0, false); R.sky.castShadow = R.sky.receiveShadow = false;
  const clouds = ctex(1024, 256, (c, w, h) => { c.clearRect(0, 0, w, h); const r = rng(40); for (let i = 0; i < 60; i++) { const x = r() * w, y = 60 + r() * 120, rr = 20 + r() * 50; const g = c.createRadialGradient(x, y, 0, x, y, rr); g.addColorStop(0, 'rgba(255,255,255,0.7)'); g.addColorStop(1, 'rgba(255,255,255,0)'); c.fillStyle = g; c.fillRect(x - rr, y - rr, rr * 2, rr * 2); } });
  const cl = add(scene, new T3.CylinderGeometry(2200, 2200, 900, 32, 1, true), new T3.MeshBasicMaterial({ map: clouds, transparent: true, side: T3.BackSide, fog: false, depthWrite: false, toneMapped: false }), 0, 380, 0, false); cl.castShadow = false;
  R.sun = new T3.DirectionalLight('#fff0d8', 2.6); R.sun.position.set(60, 90, 40); R.sun.castShadow = true; R.sun.shadow.mapSize.set(2048, 2048); const sc = R.sun.shadow.camera; sc.left = sc.bottom = -30; sc.right = sc.top = 30; sc.near = 1; sc.far = 300; R.sun.shadow.bias = -0.0004; scene.add(R.sun); scene.add(R.sun.target);
  R.hemi = new T3.HemisphereLight('#bcd4f0', '#5a5a50', 0.9); scene.add(R.hemi); }
function sunAt(x, y, z) { R.sun.target.position.set(x, y, z); R.sun.position.set(x + 60, y + 90, z + 40); }
const R = {};

// ---------- people (stylised realistic) ----------
function human(o = {}) { const g = new T3.Group(); const skin = SM(o.skin || '#d8a888', { roughness: 0.55 }), top = SM(o.top || '#3a4a6a', { roughness: 0.8 }), bot = SM(o.bot || '#2a2e3a', { roughness: 0.85 }), hairM = SM(o.hair || '#2a1a10', { roughness: 0.75 }), lip = SM(o.lip || '#b06a5a', { roughness: 0.5 });
  const fem = !!o.fem; const up = new T3.Group(); up.position.y = 0.95; g.add(up);
  const prof = (fem ? [[0.13, -0.08], [0.155, 0.0], [0.14, 0.14], [0.13, 0.24], [0.155, 0.36], [0.16, 0.45], [0.14, 0.53], [0.06, 0.58]] : [[0.14, -0.08], [0.16, 0.0], [0.15, 0.14], [0.16, 0.26], [0.185, 0.38], [0.195, 0.47], [0.165, 0.55], [0.06, 0.6]]).map(([r_, y]) => new T3.Vector2(r_, y));
  const torso = add(up, new T3.LatheGeometry(prof, 28), top, 0, 0, 0); torso.scale.z = 0.66; add(up, Sp(0.155), bot, 0, -0.05, 0).scale.set(1, 0.7, 0.72);
  if (o.shirt) add(up, Bx(0.07, 0.42, 0.01), SM(o.shirt), 0, 0.33, 0.118, false); if (o.collar !== false) add(up, new T3.TorusGeometry(0.065, 0.022, 8, 20), top, 0, 0.6, 0.0).rotation.x = PI / 2;
  add(up, Cy(0.048, 0.055, 0.12), skin, 0, 0.63, 0.0);
  const head = new T3.Group(); head.position.set(0, 0.76, 0.0); up.add(head); add(head, Sp(0.1, 32, 24), skin, 0, 0.02, -0.005).scale.set(0.9, 1.1, 1.0); add(head, Sp(0.083, 28, 20), skin, 0, -0.042, 0.016).scale.set(0.86, 0.82, 0.92);
  const nose = add(head, Cap(0.013, 0.028, 10), skin, 0, -0.004, 0.094); nose.rotation.x = 0.35;
  for (const sx of [-1, 1]) { add(head, Sp(0.017, 16, 12), SM('#f4f0ea', { roughness: 0.15 }), sx * 0.034, 0.017, 0.074).scale.set(1, 0.75, 0.6); add(head, new T3.CircleGeometry(0.0085, 16), SM(o.eye || '#4a3020', { roughness: 0.1 }), sx * 0.034, 0.017, 0.0848, false); add(head, new T3.CircleGeometry(0.0042, 12), SM('#0a0a0a', { roughness: 0.05 }), sx * 0.034, 0.017, 0.0852, false);
    const br = add(head, Cap(0.0045, 0.026, 6), hairM, sx * 0.035, 0.04, 0.083, false); br.rotation.z = PI / 2 + sx * 0.12; br.userData.sx = sx; (g.userData.brows = g.userData.brows || []).push(br); add(head, Sp(0.022, 12, 10), skin, sx * 0.093, 0.004, -0.004).scale.set(0.4, 1, 0.65); }
  const mouth = new T3.Group(); mouth.position.set(0, -0.046, 0.083); head.add(mouth); add(mouth, Cap(0.0062, 0.022, 8), lip, 0, 0.004, 0, false).rotation.z = PI / 2; const ll = add(mouth, Cap(0.0068, 0.018, 8), lip, 0, -0.008, -0.001, false); ll.rotation.z = PI / 2;
  if (o.beard) add(head, Sp(0.084, 24, 16, 0, PI * 2, PI * 0.45, PI * 0.55), SM(o.beard, { roughness: 1 }), 0, -0.035, 0.016).scale.set(0.9, 0.95, 0.95);
  // hair
  const hc = add(head, new T3.SphereGeometry(0.107, 32, 18, 0, PI * 2, 0, PI * (fem ? 0.6 : 0.5)), hairM, 0, 0.026, -0.012); hc.scale.set(0.95, 1.08, 1.06); hc.rotation.x = -0.18;
  if (fem) { add(head, Cap(0.095, 0.2, 16), hairM, 0, -0.1, -0.05).scale.set(1.1, 1, 0.55); for (const sx of [-1, 1]) add(head, Cap(0.03, 0.17, 10), hairM, sx * 0.088, -0.07, 0.02); }
  else { for (let k = 0; k < 7; k++) { const a = -0.9 + k * 0.3; add(head, Sp(0.032, 12, 10), hairM, Math.sin(a) * 0.085, 0.085 + Math.cos(a) * 0.01, 0.055 + Math.cos(a) * 0.01).scale.set(1, 0.7, 0.8); } for (const sx of [-1, 1]) add(head, Cap(0.014, 0.045, 6), hairM, sx * 0.093, 0.01, 0.025); }
  if (o.cap) { add(head, Sp(0.112, 24, 12, 0, PI * 2, 0, PI * 0.5), SM(o.cap), 0, 0.035, -0.006).scale.set(0.98, 0.9, 1.05); add(head, Cy(0.08, 0.09, 0.012), SM(o.cap), 0, 0.045, 0.1).scale.z = 0.7; }
  const arm = (sx) => { const s_ = new T3.Group(); s_.position.set(sx * 0.185, 0.5, 0); up.add(s_); add(s_, Sp(0.055), top, 0, 0, 0); add(s_, Cap(0.048, 0.22), top, 0, -0.14, 0); const e = new T3.Group(); e.position.y = -0.29; s_.add(e); add(e, Sp(0.043), top, 0, 0, 0); add(e, Cap(0.04, 0.2), o.short ? skin : top, 0, -0.12, 0); const hnd = new T3.Group(); hnd.position.y = -0.26; e.add(hnd); add(hnd, Cap(0.03, 0.045, 10), skin, 0, -0.03, 0).scale.set(1.15, 1, 0.55); add(hnd, Cap(0.012, 0.03, 6), skin, sx * -0.022, -0.02, 0.012).rotation.z = sx * 0.6; s_.userData.e = e; s_.userData.h = hnd; return s_; };
  const leg = (sx) => { const h = new T3.Group(); h.position.set(sx * 0.085, 0.92, 0); g.add(h); add(h, Cap(0.068, 0.34), bot, 0, -0.22, 0); const k = new T3.Group(); k.position.y = -0.45; h.add(k); add(k, Sp(0.058), bot, 0, 0, 0); add(k, Cap(0.053, 0.34), bot, 0, -0.21, 0); const sh = add(k, Cap(0.048, 0.15), SM(o.shoe || '#1a1a1e', { roughness: 0.45 }), 0, -0.43, 0.05); sh.rotation.x = PI / 2; sh.scale.set(1.05, 1, 0.65); h.userData.k = k; return h; };
  g.userData = { brows: g.userData.brows, up, head, mouth, armL: arm(-1), armR: arm(1), legL: leg(-1), legR: leg(1) }; return g; }
function rest(p) { const u = p.userData; for (const k of ['armL', 'armR', 'legL', 'legR']) { u[k].rotation.set(0, 0, 0); (u[k].userData.e || u[k].userData.k).rotation.set(0, 0, 0); } u.up.rotation.set(0, 0, 0); u.head.rotation.set(0, 0, 0); u.mouth.scale.set(1, 1, 1); u.armL.rotation.z = 0.08; u.armR.rotation.z = -0.08; }
function seatPose(p, seatTop) { rest(p); const u = p.userData; for (const l of [u.legL, u.legR]) { l.rotation.x = -PI / 2 + 0.05; l.userData.k.rotation.x = PI / 2 - 0.05; } u.up.rotation.x = -0.08; p.position.y = seatTop + 0.06 - 0.92; u.armL.rotation.x = -0.55; u.armR.rotation.x = -0.55; u.armL.userData.e.rotation.x = -0.5; u.armR.userData.e.rotation.x = -0.5; }
function walkPose(p, ph, a = 1) { rest(p); const u = p.userData, s = S(ph); u.legL.rotation.x = s * 0.5 * a; u.legR.rotation.x = -s * 0.5 * a; u.legL.userData.k.rotation.x = Math.max(0, -s) * 0.7 * a; u.legR.userData.k.rotation.x = Math.max(0, s) * 0.7 * a; u.armL.rotation.x = -s * 0.4 * a; u.armR.rotation.x = s * 0.4 * a; u.armL.userData.e.rotation.x = -0.25; u.armR.userData.e.rotation.x = -0.25; }
const talk = (p, T, on) => { p.userData.mouth.scale.y = on ? 1 + Math.abs(S(T * 14)) * 1.8 : 1; };

// ---------- helpers ----------
function rod(p, a, b, r, mat, sh = true) { const A = new T3.Vector3(...a), B = new T3.Vector3(...b); const L = A.distanceTo(B); const m = add(p, Cy(r, r, L, 12), mat, 0, 0, 0, sh); m.position.copy(A).lerp(B, 0.5); m.quaternion.setFromUnitVectors(new T3.Vector3(0, 1, 0), B.clone().sub(A).normalize()); return m; }
function wheelR(r, o = {}) { const w = new T3.Group(); const rub = SM(o.tyreCol || '#1c1c1e', { roughness: 0.85 }); const rimM = o.rimM || SM('#c8ccd2', { metalness: 0.9, roughness: 0.25 });
  w.userData.tyre = add(w, new T3.TorusGeometry(r, o.tyre || 0.028, 14, 48), rub, 0, 0, 0); add(w, new T3.TorusGeometry(r - (o.tyre || 0.028) - 0.008, o.rim || 0.012, 8, 48), rimM, 0, 0, 0);
  const n = o.spokes || 24, sm = o.spokeM || SM('#d8dce0', { metalness: 0.9, roughness: 0.3 }); for (let i = 0; i < n; i++) { const a = i / n * 2 * PI; rod(w, [0, 0, (i % 2 ? 0.02 : -0.02)], [C(a) * (r - 0.04), S(a) * (r - 0.04), 0], o.spokeR || 0.0035, sm, false); }
  add(w, Cy(0.03, 0.03, 0.09, 14), SM('#9aa0a6', { metalness: 0.8, roughness: 0.3 }), 0, 0, 0).rotation.x = PI / 2; return w; }
function crankR(p, x, y, len = 0.16) { const c = new T3.Group(); c.position.set(x, y, 0); p.add(c); const m = SM('#7a7e84', { metalness: 0.8, roughness: 0.35 }); for (const s of [-1, 1]) { const arm = new T3.Group(); arm.rotation.z = s > 0 ? 0 : PI; c.add(arm); rod(arm, [0, 0, 0.07 * s], [0, -len, 0.07 * s], 0.012, m); add(arm, RB(0.09, 0.025, 0.07, 0.008), SM('#2a2a2a', { roughness: 0.7 }), 0, -len, 0.11 * s); } return c; }
const WOOD = () => SM('#8a5a32', { roughness: 0.7, map: noiseTex(64, 256, '#8a5a32', [['rgba(60,30,10,0.25)', 300, 2], ['rgba(255,220,180,0.06)', 200, 2]], 5, [1, 1]) });
const IRON = () => SM('#2c2c2e', { metalness: 0.7, roughness: 0.45 });
const LEATHER = () => SM('#5a3420', { roughness: 0.55 });
// ---------- street ----------
function houseR(p, x, z, brick, door, seed) { const g = new T3.Group(); g.position.set(x, 0, z); p.add(g); const bt = brickTex(brick, seed); bt.repeat.set(3, 2);
  add(g, Bx(7.6, 6.2, 7), SM('#ffffff', { map: bt, roughness: 0.9 }), 0, 3.1, 0); const roof = add(g, new T3.CylinderGeometry(0.01, 5.4, 2.6, 4, 1), SM('#4a4e56', { roughness: 0.75 }), 0, 7.5, 0); roof.rotation.y = PI / 4; roof.scale.z = 0.95;
  const glass = SM('#9ab4c8', { metalness: 0.3, roughness: 0.05, envMapIntensity: 1.4 }); const frm = SM('#f2f0ea', { roughness: 0.5 });
  for (const [wx, wy] of [[-2.2, 1.7], [2.2, 1.7], [-2.2, 4.5], [0, 4.5], [2.2, 4.5]]) { add(g, RB(1.3, 1.5, 0.12, 0.03), frm, wx, wy, 3.52); add(g, Bx(1.1, 1.3, 0.05), glass, wx, wy, 3.6); add(g, Bx(1.1, 0.04, 0.06), frm, wx, wy, 3.63); }
  add(g, RB(1.2, 2.3, 0.12, 0.03), SM(door, { roughness: 0.4 }), 0, 1.15, 3.54); add(g, Sp(0.05), SM('#c8a040', { metalness: 1, roughness: 0.3 }), 0.4, 1.1, 3.62);
  add(g, Bx(7.8, 0.25, 0.3), SM('#e8e4dc'), 0, 6.2, 3.55); return g; }
function treeR(p, x, z, s, seed) { const r = rng(seed); add(p, Cy(0.1 * s, 0.16 * s, 2.6 * s, 10), SM('#5a4030', { roughness: 1 }), x, 1.3 * s, z); const col = ['#3a6a2a', '#4a7a32', '#2e5a26', '#5a8a3a'][Math.floor(r() * 4)]; for (let k = 0; k < 6; k++) add(p, Sp((0.9 + r() * 0.6) * s, 16, 12), SM(col, { roughness: 0.95 }), x + (r() - 0.5) * 1.4 * s, (2.8 + r() * 1.4) * s, z + (r() - 0.5) * 1.4 * s); }
function hedge(p, x, z, w) { for (let i = 0; i < w / 0.7; i++) add(p, Sp(0.45, 12, 8), SM(i % 2 ? '#3a5a2a' : '#456a30', { roughness: 1 }), x - w / 2 + i * 0.7, 0.4, z).scale.set(1, 0.9, 0.8); }
function lamp(p, x, z) { const m = SM('#2a2c30', { metalness: 0.7, roughness: 0.4 }); add(p, Cy(0.05, 0.08, 4.5, 10), m, x, 2.25, z); rod(p, [x, 4.4, z], [x, 4.6, z + 0.8], 0.04, m); add(p, RB(0.35, 0.12, 0.5, 0.04), SM('#e8e8e0', { emissive: '#fff4d0', emissiveIntensity: 0.2 }), x, 4.55, z + 0.95); }
const CARCOL = ['#c83a2a', '#e8e8ec', '#2a2a30', '#3a5a8a', '#8a8a90', '#d8c8a0'];
function carR(p, x, z, seed) { const r = rng(seed); const g = new T3.Group(); g.position.set(x, 0, z); g.rotation.y = PI / 2; p.add(g); const paint = SM(CARCOL[Math.floor(r() * 6)], { metalness: 0.6, roughness: 0.28 }); add(g, RB(1.8, 0.7, 4.3, 0.15), paint, 0, 0.6, 0); add(g, RB(1.6, 0.6, 2.3, 0.2), paint, 0, 1.15, -0.2); add(g, RB(1.62, 0.45, 2.1, 0.15), SM('#1a2430', { metalness: 0.4, roughness: 0.08 }), 0, 1.18, -0.2); for (const [wx, wz] of [[-0.85, 1.4], [0.85, 1.4], [-0.85, -1.4], [0.85, -1.4]]) add(g, Cy(0.33, 0.33, 0.22, 18), SM('#151515', { roughness: 0.7 }), wx, 0.33, wz).rotation.z = PI / 2; return g; }

function face(p, kind, T) { const u = p.userData; u.mouth.scale.set(1, 1, 1); u.brows.forEach(b => { b.rotation.z = PI / 2 + b.userData.sx * 0.12; b.position.y = 0.04; });
  if (kind === 'angry') u.brows.forEach(b => { b.rotation.z = PI / 2 - b.userData.sx * 0.45; b.position.y = 0.034; });
  if (kind === 'shock') { u.mouth.scale.set(0.8, 3.2, 1); u.brows.forEach(b => b.position.y = 0.05); }
  if (kind === 'grin') u.mouth.scale.set(1.5, 1.4, 1);
  if (kind === 'smug') { u.mouth.scale.set(1.3, 1, 1); u.brows.forEach(b => { b.rotation.z = PI / 2 + b.userData.sx * 0.12 + (b.userData.sx > 0 ? 0.3 : 0); b.position.y = b.userData.sx > 0 ? 0.048 : 0.038; }); }
  if (kind === 'yell') { u.mouth.scale.set(1.2, 2.6 + Math.abs(S(T * 18)), 1); u.brows.forEach(b => { b.rotation.z = PI / 2 - b.userData.sx * 0.4; }); } }
// ---------- Can you run out? ----------  (toon look; bedroom at the origin, the "factory" at x = 40)
const E = { goon: AT(0, 'goon'), can: AT(0, 'can'), run: AT(0, 'run'),
  c1: CL[1].start, fact: AT(1, 'factory'), fifteen: AT(1, 'fifteen'), second: AT(1, 'second'),
  c2: CL[2].start, million: AT(2, 'million'), never: AT(2, 'never'),
  c3: CL[3].start, rounds: AT(3, 'rounds'), fewer: AT(3, 'fewer'), by: AT(3, 'by'), empty: AT(3, 'empty'),
  c4: CL[4].start, stop: AT(4, 'stop'), fac4: AT(4, 'factory'), overtime: AT(4, 'overtime'), two: AT(4, 'two'), full: AT(4, 'full'),
  c5: CL[5].start, no: AT(5, 'no'), wrist: AT(5, 'wrist'), fac5: AT(5, 'factory'), c6: CL[6].start };
const FX = 40; // factory offset
E.r0 = E.rounds - 0.1; E.r1 = E.empty; const ROUND = T => Math.floor(clamp((T - E.r0) / (E.r1 - E.r0), 0, 0.9999) * 10); // 0..9 during clip 3
function tankLevel(T) {
  if (T < E.r0) return 1;
  if (T < E.c4) { const u = clamp((T - E.r0) / (E.r1 - E.r0)) * 10; const k = Math.floor(u), f = u - k; return Math.max(0.05, 1 - 0.095 * (k + ease(clamp(f / 0.5)))); }
  if (T < E.overtime - 0.2) return 0.05;
  return lerp(0.05, 1, ease(prog(T, E.overtime - 0.2, E.full)));
}
function swimmer(capCol = '#f4c430') { const g = new T3.Group(); const body = SM('#f6f2ea', { roughness: 0.4 }), ink = new T3.MeshBasicMaterial({ color: '#141414' });
  add(g, Sp(0.16, 20, 16), body, 0, 0, 0).scale.set(0.95, 0.85, 1.2);
  for (const sx of [-1, 1]) { add(g, Sp(0.05, 12, 10), SM('#ffffff', { roughness: 0.2 }), sx * 0.065, 0.04, 0.15).scale.set(1, 1.15, 0.6); add(g, Sp(0.024, 10, 8), ink, sx * 0.065, 0.04, 0.183, false); }
  add(g, Bx(0.07, 0.012, 0.01), ink, 0, -0.045, 0.19, false);
  const hat = new T3.Group(); hat.position.set(0, 0.09, 0.0); g.add(hat); add(hat, Sp(0.13, 18, 10, 0, PI * 2, 0, PI / 2), SM(capCol, { roughness: 0.4 }), 0, 0, 0); add(hat, Cy(0.16, 0.16, 0.02, 20), SM(capCol, { roughness: 0.4 }), 0, 0.0, 0.03).scale.z = 1.1;
  const tail = []; for (let k = 0; k < 9; k++) tail.push(add(g, Sp(0.05 - k * 0.004, 10, 8), body, 0, 0, -0.2 - k * 0.07));
  g.userData.tail = tail; g.userData.hat = hat; return g; }
function wiggle(s, T, sp = 14, amp = 1) { s.userData.tail.forEach((m, k) => { m.position.x = S(T * sp - k * 0.8 + s.userData.ph) * 0.022 * k * amp; }); }
function boardTex(w, h) { return ctex(w, h, () => {}); }
function drawBoard(t, lines) { const { g, c } = t.userData; g.fillStyle = '#10161e'; g.fillRect(0, 0, c.width, c.height); g.strokeStyle = '#f4c430'; g.lineWidth = 10; g.strokeRect(6, 6, c.width - 12, c.height - 12);
  g.textAlign = 'center'; g.textBaseline = 'middle'; lines.forEach(([s_, y, sz, col]) => { g.font = `${sz}px Russo`; g.fillStyle = col; g.shadowColor = col; g.shadowBlur = 18; g.fillText(s_, c.width / 2, y); }); g.shadowBlur = 0; t.needsUpdate = true; }
function build() {
  R.hemi = new T3.HemisphereLight('#c8d4f0', '#4a4048', 1.0); scene.add(R.hemi); R.sun = new T3.DirectionalLight('#fff0dc', 1.6); R.sun.castShadow = true; R.sun.shadow.mapSize.set(2048, 2048); const sc = R.sun.shadow.camera; sc.left = sc.bottom = -9; sc.right = sc.top = 9; sc.near = 1; sc.far = 60; R.sun.shadow.bias = -0.0005; scene.add(R.sun); scene.add(R.sun.target);
  scene.background = new T3.Color('#141a26');
  // ===== bedroom (night) =====
  const B = R.B = new T3.Group(); scene.add(B);
  add(B, Bx(8, 0.2, 8), SM('#8a6a4a', { map: noiseTex(256, 256, '#8a6a4a', [['rgba(60,35,15,0.25)', 400, 3]], 3, [3, 3]) }), 0, -0.1, 0);
  add(B, Bx(8, 4, 0.2), SM('#4a5a86'), 0, 2, -2.6); add(B, Bx(0.2, 4, 8), SM('#42507a'), -3.2, 2, 0); add(B, Bx(0.2, 4, 8), SM('#42507a'), 3.2, 2, 0);
  add(B, Bx(1.6, 1.3, 0.06), BM('#1a2a5a'), 1.6, 2.3, -2.48); add(B, Sp(0.14, 12, 10), BM('#f4f0d8'), 1.2, 2.6, -2.44); add(B, Bx(1.7, 0.08, 0.1), SM('#e8e4dc'), 1.6, 1.62, -2.45);
  // poster + shelf
  add(B, Bx(0.9, 1.2, 0.03), SM('#d84a3a'), -1.8, 2.4, -2.48); add(B, Bx(0.6, 0.5, 0.04), SM('#f4c430'), -1.8, 2.5, -2.46);
  // bed
  add(B, Bx(2.2, 0.35, 3.0), SM('#5a3a22'), 0, 0.18, -0.9); add(B, Bx(2.1, 0.22, 2.9), SM('#f0ece4'), 0, 0.46, -0.9); add(B, Bx(2.15, 0.08, 2.0), SM('#3a6ad8'), 0, 0.6, -0.45);
  add(B, Bx(0.8, 0.16, 0.45), SM('#ffffff'), -0.5, 0.64, -2.1); add(B, Bx(0.8, 0.16, 0.45), SM('#ffffff'), 0.5, 0.64, -2.1); add(B, Bx(2.2, 1.0, 0.12), SM('#5a3a22'), 0, 0.85, -2.42);
  add(B, Bx(0.6, 0.55, 0.5), SM('#6a4a2a'), 1.55, 0.28, -2.0); R.lampL = new T3.PointLight('#ffc888', 3, 6, 1.6); R.lampL.position.set(1.55, 1.1, -2.0); B.add(R.lampL); add(B, Cy(0.12, 0.18, 0.25, 14), SM('#f4e4c4', { emissive: '#ffd8a0', emissiveIntensity: 0.6 }), 1.55, 0.8, -2.0);
  R.guy = human({ top: '#2a2e3a', bot: '#3a4a6a', hair: '#2a1a10', skin: '#e8b890', shoe: '#f4f4f4', short: true }); B.add(R.guy);
  R.phone = new T3.Group(); add(R.phone, Bx(0.09, 0.17, 0.012), SM('#141418'), 0, 0, 0); R.phScr = add(R.phone, Bx(0.08, 0.155, 0.003), BM('#9ad0ff'), 0, 0, 0.0075, false);
  R.guy.userData.armR.userData.h.add(R.phone); R.phone.position.set(0, -0.07, 0.03); R.phone.rotation.set(-PI / 2 + 0.3, 0, 0);
  R.phL = new T3.PointLight('#9ad0ff', 2.5, 2.2, 1.5); scene.add(R.phL);
  R.ice = add(R.guy.userData.armR.userData.e, Bx(0.13, 0.1, 0.13), SM('#6ab8ff', { roughness: 0.2 }), 0, -0.22, 0); R.ice.visible = false;
  // ===== factory =====
  const F = R.F = new T3.Group(); F.position.x = FX; scene.add(F);
  add(F, Bx(22, 0.2, 16), SM('#5a6068', { map: noiseTex(256, 256, '#5a6068', [['rgba(255,255,255,0.05)', 300, 3], ['rgba(0,0,0,0.12)', 300, 3]], 7, [4, 4]) }), 0, -0.1, 0);
  add(F, Bx(22, 7, 0.3), SM('#8a9ab0'), 0, 3.5, -5); for (let i = 0; i < 5; i++) add(F, Bx(1.8, 1.2, 0.05), BM('#bcd8f0'), -7 + i * 3.5, 5.6, -4.82);
  // conveyor
  add(F, Bx(8.6, 0.12, 1.0), SM('#2a2c30', { roughness: 0.7 }), 0, 0.8, 0); for (const z of [-0.55, 0.55]) add(F, Bx(8.8, 0.16, 0.1), SM('#f4c430'), 0, 0.88, z);
  for (let i = 0; i < 9; i++) { add(F, Bx(0.1, 0.8, 0.1), SM('#4a4e56', { metalness: 0.5 }), -4 + i, 0.4, -0.45); add(F, Bx(0.1, 0.8, 0.1), SM('#4a4e56', { metalness: 0.5 }), -4 + i, 0.4, 0.45); }
  R.belt = []; for (let i = 0; i < 22; i++) R.belt.push(add(F, Bx(0.06, 0.02, 0.96), SM('#3a3c42'), 0, 0.87, 0, false));
  // the "maker" machine
  add(F, RB(1.8, 2.4, 1.8, 0.15), SM('#3a6ad8', { roughness: 0.4 }), -5.2, 1.2, 0); add(F, Cy(0.45, 0.45, 0.2, 24), SM('#1a1c22'), -4.3, 1.05, 0).rotation.z = PI / 2;
  R.gears = []; for (const [y, z, r] of [[1.9, 0.92, 0.35], [1.4, 0.92, 0.22]]) { const g = add(F, Cy(r, r, 0.08, 10), SM('#c8ccd2', { metalness: 0.7, roughness: 0.3 }), -5.4 + (r < 0.3 ? 0.5 : 0), y, z); g.rotation.x = PI / 2; R.gears.push(g); }
  add(F, Cy(0.18, 0.18, 2.4, 14), SM('#9aa0a8', { metalness: 0.6 }), -5.6, 3.6, 0); add(F, Cy(0.3, 0.2, 0.4, 14), SM('#2a2c30'), -5.6, 4.9, 0);
  R.puffs = []; for (let i = 0; i < 6; i++) R.puffs.push(spr(F, GLOW, '#e8ecf0', 0.8, -5.6, 5.2, 0, 0, T3.NormalBlending));
  // tank
  R.tank = new T3.Group(); R.tank.position.set(5.6, 0, 0); F.add(R.tank); add(R.tank, Cy(1.15, 1.25, 0.5, 28), SM('#4a4e56', { metalness: 0.5 }), 0, 0.25, 0);
  R.liquid = add(R.tank, Cy(0.98, 0.98, 1, 28), new T3.MeshStandardMaterial({ color: '#7ac8ff', roughness: 0.25, emissive: '#3a8ad8', emissiveIntensity: 0.35 }), 0, 0.5, 0);
  add(R.tank, Cy(1.05, 1.05, 2.7, 28, 1, true), new T3.MeshStandardMaterial({ color: '#cfe8ff', transparent: true, opacity: 0.22, roughness: 0.05, side: T3.DoubleSide, depthWrite: false }), 0, 1.85, 0).castShadow = false;
  add(R.tank, new T3.TorusGeometry(1.06, 0.06, 8, 32), SM('#c8ccd2', { metalness: 0.7 }), 0, 3.2, 0).rotation.x = PI / 2; add(R.tank, new T3.TorusGeometry(1.06, 0.06, 8, 32), SM('#c8ccd2', { metalness: 0.7 }), 0, 0.5, 0).rotation.x = PI / 2;
  R.beacon = add(R.tank, Sp(0.18, 14, 10), new T3.MeshStandardMaterial({ color: '#ff3a2a', emissive: '#ff2a1a', emissiveIntensity: 0 }), 0, 3.35, 0); R.beaconL = new T3.PointLight('#ff3a2a', 0, 9, 1.4); R.beaconL.position.set(0, 3.6, 0.6); R.tank.add(R.beaconL);
  R.tankSw = []; for (let i = 0; i < 7; i++) { const s = swimmer('#f4c430'); s.scale.setScalar(0.8); s.userData.ph = i * 1.3; R.tank.add(s); R.tankSw.push(s); }
  R.tankPlate = add(R.tank, Bx(1.2, 0.36, 0.04), new T3.MeshBasicMaterial({ map: ctex(240, 72, (c, w, h) => { c.fillStyle = '#f4c430'; c.fillRect(0, 0, w, h); c.fillStyle = '#141414'; c.font = '48px Russo'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText('TANK', w / 2, h / 2 + 2); }), toneMapped: false }), 0, 0.25, 1.22, false);
  // drain pipe (to the right) + chute from the belt
  add(F, Cy(0.16, 0.16, 1.6, 14), SM('#9aa0a8', { metalness: 0.6 }), 7.3, 0.6, 0).rotation.z = PI / 2; add(F, Cy(0.22, 0.22, 0.2, 14), SM('#2a2c30'), 8.1, 0.6, 0).rotation.z = PI / 2;
  const ch = add(F, Bx(1.0, 0.08, 1.0), SM('#9aa0a8', { metalness: 0.6 }), 4.6, 2.2, 0); ch.rotation.z = -0.5;
  // wall: counter board, clock, neon sign
  R.board = boardTex(768, 300); add(F, new T3.PlaneGeometry(4.8, 1.9), new T3.MeshBasicMaterial({ map: R.board, toneMapped: false }), 0, 3.5, -4.83, false); R.boardS = '';
  R.clock = new T3.Group(); R.clock.position.set(-3.6, 3.7, -4.8); F.add(R.clock); add(R.clock, Cy(0.7, 0.7, 0.08, 32), SM('#ffffff'), 0, 0, 0).rotation.x = PI / 2; add(R.clock, new T3.TorusGeometry(0.7, 0.06, 8, 32), SM('#2a2c30'), 0, 0, 0.04);
  R.hH = new T3.Group(); R.hH.position.z = 0.06; R.clock.add(R.hH); add(R.hH, Bx(0.07, 0.38, 0.02), SM('#141414'), 0, 0.17, 0); R.hM = new T3.Group(); R.hM.position.z = 0.08; R.clock.add(R.hM); add(R.hM, Bx(0.05, 0.58, 0.02), SM('#d83a2a'), 0, 0.27, 0);
  R.neon = add(F, new T3.PlaneGeometry(2.2, 0.8), new T3.MeshBasicMaterial({ map: ctex(440, 160, (c, w, h) => { c.fillStyle = '#10141c'; c.fillRect(0, 0, w, h); c.font = '72px Russo'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.shadowColor = '#ff4aa8'; c.shadowBlur = 24; c.fillStyle = '#ff8ad0'; c.fillText('OPEN 24/7', w / 2, h / 2 + 4); }), toneMapped: false }), 3.6, 3.7, -4.83, false);
  // workers on the belt
  R.sw = []; for (let i = 0; i < 12; i++) { const s = swimmer(i % 3 === 0 ? '#ff8a2a' : '#f4c430'); s.userData.ph = i * 2.1; F.add(s); R.sw.push(s); }
  R.out = []; for (let i = 0; i < 24; i++) { const s = swimmer(); s.scale.setScalar(0.75); s.userData.ph = i; F.add(s); R.out.push(s); }
  R.fL = new T3.PointLight('#fff0d0', 30, 22, 1.2); R.fL.position.set(0, 6, 3); F.add(R.fL); R.ovL = new T3.PointLight('#ff8a2a', 0, 18, 1.2); R.ovL.position.set(-3, 4, 2); F.add(R.ovL);
  toonify(scene);
}
// ---------- shots ----------
const BED = (a, b, la, lb) => (k) => TR(k, a, b, la, lb);
const FAC = (a, b, la, lb) => (k) => TR(k, [a[0] + FX, a[1], a[2]], [b[0] + FX, b[1], b[2]], [la[0] + FX, la[1], la[2]], [lb[0] + FX, lb[1], lb[2]]);
const SH = [
  [0, BED([0.4, 1.5, 3.6], [0.2, 1.4, 2.6], [0, 1.1, 0.2], [0, 1.2, 0.3]), 'B'],
  [E.can - 0.1, BED([0.35, 1.5, 1.45], [0.3, 1.5, 1.2], [0, 1.6, 0.35], [0, 1.6, 0.35]), 'B'],
  [E.c1, FAC([-7.2, 2.8, 5.2], [-6.4, 2.5, 4.4], [2.0, 1.4, -0.6], [2.4, 1.3, -0.6]), 'F'],
  [E.fifteen - 0.15, FAC([0, 3.3, 3.2], [0, 3.4, 2.6], [0, 3.4, -4.8], [0, 3.4, -4.8]), 'F'],
  [E.c2, FAC([-1.5, 1.3, 2.6], [1.5, 1.3, 2.6], [-1.0, 1.0, 0], [2.0, 1.0, 0]), 'F'],
  [E.never - 0.1, FAC([-0.4, 3.2, 4.4], [0.4, 3.3, 3.9], [0, 3.6, -4.8], [0, 3.6, -4.8]), 'F'],
  [E.c3, FAC([6.6, 2.2, 7.4], [6.6, 2.0, 6.6], [6.4, 1.6, 0], [6.6, 1.4, 0]), 'F'],
  [E.fewer - 0.1, FAC([8.6, 1.3, 3.4], [8.4, 1.2, 3.0], [8.6, 0.6, 0], [8.6, 0.6, 0]), 'F'],
  [E.by - 0.1, FAC([5.6, 1.9, 6.6], [5.6, 1.7, 5.6], [5.6, 1.5, 0], [5.6, 1.3, 0]), 'F'],
  [E.c4, BED([1.6, 1.8, 2.6], [1.4, 2.0, 2.2], [0, 0.7, -0.8], [0, 0.6, -1.0]), 'B'],
  [E.fac4 - 0.1, FAC([0, 2.8, 9.0], [0, 2.5, 7.0], [0, 1.6, 0], [0, 1.6, 0]), 'F'],
  [E.two - 0.1, FAC([5.6, 2.2, 4.6], [5.6, 2.4, 4.0], [5.6, 1.8, 0], [5.6, 2.0, 0]), 'F'],
  [E.c5, FAC([-2.0, 2.0, 7.5], [2.0, 2.0, 7.5], [0, 1.6, 0], [2, 1.6, 0]), 'F'],
  [E.wrist - 0.15, BED([0.5, 1.4, 1.9], [0.4, 1.4, 1.6], [0, 1.25, 0.2], [0, 1.3, 0.25]), 'B'],
  [E.fac5 - 0.1, FAC([0, 1.6, 3.2], [0, 1.5, 2.6], [0, 1.1, 0], [0, 1.1, 0]), 'F'],
  [E.c6, FAC([0, 2.4, 6.0], [0, 2.8, 8.5], [0, 1.4, 0], [0, 1.6, 0]), 'F'],
];
const shotAt = T => { let i = 0; for (let j = 0; j < SH.length; j++) if (T >= SH[j][0]) i = j; return i; };
function anim(T) { const ci = CLI(T); const g = R.guy, u = g.userData; const si = shotAt(T), loc = SH[si][2];
  R.B.visible = loc === 'B'; R.F.visible = loc === 'F'; R.phL.visible = loc === 'B';
  scene.background.set(loc === 'B' ? '#141a26' : '#8a9ab0'); R.hemi.intensity = loc === 'B' ? 0.55 : 1.1;
  if (loc === 'B') { R.sun.intensity = 0.5; R.sun.color.set('#9ab0ff'); sunAt(0, 0, 0); } else { R.sun.intensity = 1.8; R.sun.color.set('#fff0dc'); sunAt(FX, 0, 0); }
  // ----- the guy -----
  g.rotation.set(0, 0, 0); seatPose(g, 0.55); g.position.set(0, g.position.y, 0.3); u.head.rotation.x = 0.35; R.phone.visible = true; R.ice.visible = false; face(g, 'neutral', T);
  u.armR.rotation.set(-1.05, 0, -0.25); u.armR.userData.e.rotation.x = -1.25; u.armL.rotation.set(-0.7, 0, 0.35); u.armL.userData.e.rotation.x = -1.0;
  if (ci === 0) { face(g, T > E.can - 0.1 ? 'shock' : 'neutral', T); u.armR.rotation.z = -0.25 + 0.06 * S(T * 20) * (T > E.goon ? 1 : 0); }
  if (ci === 4 && T > E.stop + 0.15) { // stops: phone away, lies flat and sleeps
    rest(g); g.rotation.set(-PI / 2, 0, 0); g.position.set(0, 0.62 + 0.15, -0.25); R.phone.visible = false; face(g, 'grin', T); u.mouth.scale.set(0.6, 0.6, 1); u.armL.rotation.z = 0.25; u.armR.rotation.z = -0.25; }
  if (ci === 5) { R.phone.visible = false; R.ice.visible = T > E.wrist + 0.3; u.head.rotation.x = 0.15; face(g, 'angry', T);
    u.armR.rotation.set(-1.4, 0, -0.1); u.armR.userData.e.rotation.set(-0.9, 0, 0); const sh = T > E.wrist ? 0.25 * S(T * 30) * (1 - prog(T, E.wrist + 0.3, E.wrist + 0.6)) : 0; u.armR.userData.h.rotation.set(0.5 + sh, 0, sh);
    u.armL.rotation.set(-1.2, 0, 0.55); u.armL.userData.e.rotation.set(-1.3, 0, 0); }
  g.updateMatrixWorld(true); R.phone.getWorldPosition(R.phL.position); R.phL.position.z += 0.25; R.phL.position.y += 0.1; R.phL.intensity = R.phone.visible ? 0.9 : 0;
  // ----- factory -----
  const over = ci === 4 && T > E.overtime - 0.2 || (ci === 4 && T > E.fac4 - 0.1 && T > E.overtime - 0.2);
  const sp = ci === 2 ? 1.6 : over ? 3.0 : ci >= 5 ? 1.4 : 1.0; const bt = T * sp; // belt speed
  R.belt.forEach((b, i) => { b.position.x = -4.2 + ((bt * 1.2 + i * 0.4) % 8.6); });
  R.gears.forEach((g_, i) => g_.rotation.y = bt * (i ? -6 : 4));
  R.puffs.forEach((p, i) => { const k = ((T * (over ? 1.6 : 0.8) + i / 6) % 1); p.position.set(-5.6 + 0.3 * S(i * 3 + T), 5.2 + k * 2.2, 0); p.scale.setScalar(0.6 + k * 1.4); p.material.opacity = 0.6 * (1 - k); });
  const happy = ci >= 5;
  R.sw.forEach((s, i) => { const x = -4.0 + ((bt * 1.2 + i * 0.75) % 9.0); s.visible = x < 4.4; s.position.set(x, 1.04 + (happy ? Math.abs(S(T * 7 + i)) * 0.25 : 0), 0); s.rotation.set(0, PI / 2, 0); wiggle(s, T, over ? 26 : 14); if (happy) s.rotation.y = PI / 2 + 0.6 * S(T * 5 + i); });
  if (ci === 5 && T > E.fac5 - 0.1 || ci === 6) R.sw.forEach((s, i) => { s.rotation.y = 0.2 * S(T * 4 + i); }); // turn to camera and cheer
  const lv = tankLevel(T); R.liquid.scale.y = Math.max(0.02, lv * 2.6); R.liquid.position.y = 0.5 + lv * 1.3;
  R.tankSw.forEach((s, i) => { const a = i / 7 * PI * 2 + T * 0.6; s.visible = i < Math.round(lv * 7); s.position.set(Math.cos(a) * 0.55, 0.7 + ((i * 0.37) % 1) * lv * 2.3, Math.sin(a) * 0.55); s.rotation.set(0, -a, 0.3 * S(T * 3 + i)); wiggle(s, T, 10); });
  const low = (ci === 3 && T > E.by - 0.2) || (ci === 4 && T < E.overtime); const bl = low ? (S(T * 14) > 0 ? 1 : 0) : 0; R.beacon.material.emissiveIntensity = 3 * bl; R.beaconL.intensity = 40 * bl;
  R.ovL.intensity = over ? 25 * (0.5 + 0.5 * S(T * 10)) : 0; R.fL.color.set(over ? '#ffd0a0' : '#fff0d0');
  // drain: each round shoots out fewer swimmers
  R.out.forEach(s => s.visible = false);
  if (ci === 3) { for (let r = Math.max(0, ROUND(T) - 1); r <= ROUND(T); r++) { const tr = lerp(E.r0, E.r1, r / 10), cnt = Math.max(1, 11 - r); for (let j = 0; j < cnt; j++) { const s = R.out[(r % 2) * 12 + j]; const p = (T - tr - j * 0.025) / 0.55; if (p < 0 || p > 1) continue; s.visible = true; const zz = ((j * 0.37) % 1 - 0.5) * 1.4;
    s.position.set(8.2 + p * 2.6, 0.6 + p * 1.6 - p * p * 2.0, zz * p); s.rotation.set(-0.6 + p * 1.6, PI / 2 + zz * 0.5, 0); wiggle(s, T, 30); } } }
  // board + clock
  let str, lines;
  if (ci <= 1) { const n = Math.max(0, Math.floor((T - E.fifteen + 0.2) * 1500)); str = n.toLocaleString('en-US'); lines = [['SPERM MADE', 62, 44, '#f4c430'], [str, 170, 120, '#7affb0'], ['+1,500 EVERY SECOND', 258, 36, '#9ad0ff']]; }
  else if (ci === 2) { const n = Math.floor(lerp(1500 * 3, 130000000, ease(prog(T, E.c2, E.million)))); str = n.toLocaleString('en-US'); lines = [['TODAY', 62, 44, '#f4c430'], [str, 170, n > 9999999 ? 80 : 110, '#7affb0'], ['NEVER STOPS', 258, 36, '#9ad0ff']]; }
  else if (ci === 3 || (ci === 4 && T < E.overtime)) { str = 'LOW' + Math.floor(T * 2) % 2; lines = [['TANK LEVEL', 62, 44, '#f4c430'], [Math.round(lv * 100) + '%', 170, 120, lv < 0.3 ? '#ff5a4a' : '#7affb0'], ['ROUND ' + (ROUND(T) + 1) + ' / 10', 258, 36, '#9ad0ff']]; }
  else { str = 'R' + Math.round(lv * 100); lines = [['REFILLING', 62, 44, '#f4c430'], [Math.round(lv * 100) + '%', 170, 120, '#7affb0'], ['OVERTIME', 258, 36, '#ff9a4a']]; }
  if (str !== R.boardS) { drawBoard(R.board, lines); R.boardS = str; }
  const clk = ci === 2 ? (T - E.c2) * 6 : T * 0.1; R.hM.rotation.z = -clk * 2 * PI; R.hH.rotation.z = -clk * PI / 6;
  R.neon.material.color.setScalar(ci === 2 && T > E.never ? (S(T * 20) > -0.3 ? 1 : 0.3) : 0.85);
}
function shot(T) { const si = shotAt(T), sh = SH[si], t0 = sh[0], t1 = si + 1 < SH.length ? SH[si + 1][0] : TM.total; camera.fov = 50; camera.updateProjectionMatrix(); anim(T); sh[1](prog(T, t0, t1), T); return { si, t0 }; }

// ===================== CEL-SHADED TOON LOOK (ink outlines, 2-tone shading, cartoon people) =====================
// cartoon person with the same rig/API as human(): up, head, mouth, brows, armL/R (.userData.e/.h), legL/R (.userData.k)
function human(o = {}) { const g = new T3.Group(); const skin = SM(o.skin || '#e8b890'), top = SM(o.top || '#3a6ad8'), bot = SM(o.bot || '#2a2e3a'), hairM = SM(o.hair || '#4a2e1a'), shoe = SM(o.shoe || '#f4f4f4'), ink = new T3.MeshBasicMaterial({ color: '#141414' });
  const up = new T3.Group(); up.position.y = 0.95; g.add(up);
  add(up, Cap(0.17, 0.36, 14), top, 0, 0.3, 0).scale.z = 0.72; add(up, Sp(0.17, 16, 12), bot, 0, -0.02, 0).scale.set(1, 0.65, 0.75); add(up, Cy(0.05, 0.055, 0.1, 10), skin, 0, 0.62, 0);
  const head = new T3.Group(); head.position.set(0, 0.8, 0); up.add(head); const hs = add(head, Sp(0.15, 24, 18), skin, 0, 0, 0); hs.scale.set(0.92, 1.05, 0.95);
  for (const sx of [-1, 1]) add(head, Sp(0.03, 10, 8), skin, sx * 0.138, -0.005, 0).scale.set(0.5, 1, 0.8);
  const hairCap = add(head, new T3.SphereGeometry(0.158, 24, 14, 0, PI * 2, 0, PI * 0.46), hairM, 0, 0.012, -0.01); hairCap.rotation.x = -0.25; add(head, Sp(0.07, 10, 8), hairM, 0.05, 0.12, 0.06).scale.set(1.4, 0.6, 1);
  const brows = []; for (const sx of [-1, 1]) { add(head, Sp(0.019, 10, 8), ink, sx * 0.05, 0.012, 0.135, false).scale.set(1, 1.3, 0.5); const br = add(head, Bx(0.016, 0.06, 0.012), ink, sx * 0.052, 0.045, 0.134, false); br.rotation.z = PI / 2 - sx * 0.12; br.userData.sx = -sx; brows.push(br); }
  add(head, Sp(0.022, 10, 8), skin, 0, -0.018, 0.142).scale.set(0.8, 0.8, 0.9); // nose
  const mouth = new T3.Group(); mouth.position.set(0, -0.06, 0.132); head.add(mouth); add(mouth, Bx(0.05, 0.01, 0.006), ink, 0, 0, 0, false);
  const arm = (sx) => { const s_ = new T3.Group(); s_.position.set(sx * 0.2, 0.5, 0); up.add(s_); add(s_, Sp(0.06), top, 0, 0, 0); add(s_, Cap(0.05, 0.2, 10), o.short ? top : top, 0, -0.13, 0); const e = new T3.Group(); e.position.y = -0.28; s_.add(e); add(e, Cap(0.045, 0.2, 10), o.short ? skin : top, 0, -0.12, 0); const h = new T3.Group(); h.position.y = -0.27; e.add(h); add(h, Sp(0.05, 12, 10), skin, 0, -0.02, 0).scale.set(0.9, 1.1, 0.7); s_.userData.e = e; s_.userData.h = h; return s_; };
  const leg = (sx) => { const hp = new T3.Group(); hp.position.set(sx * 0.09, 0.92, 0); g.add(hp); add(hp, Cap(0.072, 0.32, 10), bot, 0, -0.22, 0); const k = new T3.Group(); k.position.y = -0.45; hp.add(k); add(k, Cap(0.058, 0.32, 10), o.short ? skin : bot, 0, -0.2, 0); const sh = add(k, Cap(0.055, 0.12, 8), shoe, 0, -0.42, 0.05); sh.rotation.x = PI / 2; sh.scale.set(1.1, 1, 0.7); hp.userData.k = k; return hp; };
  g.userData = { up, head, mouth, brows, armL: arm(-1), armR: arm(1), legL: leg(-1), legR: leg(1) }; return g; }
// golden-hour sky and a low warm sun
function goldenHour() { const st = ctex(16, 512, (c, w, h) => { const gr = c.createLinearGradient(0, 0, 0, h); gr.addColorStop(0, '#4a7ac8'); gr.addColorStop(0.32, '#8ab8e0'); gr.addColorStop(0.45, '#f4c8a0'); gr.addColorStop(0.5, '#ff9a6a'); gr.addColorStop(0.52, '#e8a878'); gr.addColorStop(1, '#c89a78'); c.fillStyle = gr; c.fillRect(0, 0, w, h); }); R.sky.material.map = st; R.sky.material.needsUpdate = true;
  R.sun.color.set('#ffd0a0'); R.hemi.color.set('#ffd8b8'); R.hemi.groundColor.set('#8a6a58'); }
function sunAt(x, y, z) { R.sun.target.position.set(x, y, z); R.sun.position.set(x - 50, y + 30, z - 60); }
// convert every lit material to a 2-step toon material and give solid meshes an ink outline (screen-space width)
let GRAD, INK;
function toonify(root) { GRAD = ctex(4, 1, (c) => { c.fillStyle = '#5a5a5a'; c.fillRect(0, 0, 2, 1); c.fillStyle = '#ffffff'; c.fillRect(2, 0, 2, 1); }); GRAD.minFilter = GRAD.magFilter = T3.NearestFilter; GRAD.colorSpace = T3.NoColorSpace;
  INK = new T3.ShaderMaterial({ uniforms: { uT: { value: 0.0065 } }, side: T3.BackSide, vertexShader: 'uniform float uT; void main(){ vec4 c = projectionMatrix * modelViewMatrix * vec4(position,1.0); vec3 n = normalize(normalMatrix * normal); vec2 o = normalize((projectionMatrix * vec4(n,0.0)).xy + 1e-6); c.xy += o * uT * c.w; gl_Position = c; }', fragmentShader: 'void main(){ gl_FragColor = vec4(0.07,0.06,0.08,1.0); }' });
  const cache = new Map(); const meshes = []; root.traverse(m => { if (m.isMesh && m.material && m.material.isMeshStandardMaterial) meshes.push(m); });
  meshes.forEach(m => { const sm = m.material; let tm = cache.get(sm); if (!tm) { tm = new T3.MeshToonMaterial({ color: sm.color, map: sm.map || null, gradientMap: GRAD, transparent: sm.transparent, opacity: sm.opacity, side: sm.side, emissive: sm.emissive, emissiveIntensity: sm.emissiveIntensity }); cache.set(sm, tm); } m.material = tm;
    m.geometry.computeBoundingSphere(); const r = m.geometry.boundingSphere ? m.geometry.boundingSphere.radius * Math.max(m.scale.x, m.scale.y, m.scale.z) : 0; if (r > 0 && r < 30 && !sm.transparent) { const ol = new T3.Mesh(m.geometry, INK); ol.castShadow = false; ol.receiveShadow = false; ol.renderOrder = -1; m.add(ol); } }); }
// ---------- captions + overlays ----------
const CAPS = []; CL.forEach(c0 => { let cur = []; const flush = () => { if (cur.length) CAPS.push({ a: cur[0].a, b: cur[cur.length - 1].b, t: cur.map(w => w.w).join(' ') }); cur = []; };
  c0.words.forEach(w => { const prev = cur[cur.length - 1]; if (cur.length && (cur.length >= 3 || w.a - prev.b > 0.25 || w.a - prev.a > 0.6 || /[.,!?]$/.test(prev.w))) flush(); cur.push(w); }); flush(); });
CAPS.forEach((c, i) => { const nx = CAPS[i + 1]; c.b = nx ? Math.min(nx.a, c.b + 0.3) : c.b + 0.6; });
function caption(c) { octx.save(); octx.font = '600 50px CapFont'; octx.textAlign = 'center'; octx.textBaseline = 'middle'; octx.lineJoin = 'round'; octx.lineWidth = 12; octx.strokeStyle = '#111'; octx.strokeText(c.t, 360, 1050); octx.fillStyle = '#ffe04a'; octx.fillText(c.t, 360, 1050); octx.restore(); }
function card(text, y, a, col = '#ffd23a', size = 62) { if (a <= 0) return; octx.save(); octx.globalAlpha = Math.min(1, a); const sc = a < 1 ? 1.4 - 0.4 * a : 1; octx.translate(360, y); octx.rotate(-0.06); octx.scale(sc, sc); octx.font = size + 'px Russo'; octx.textAlign = 'center'; octx.textBaseline = 'middle'; octx.lineJoin = 'round';
  octx.lineWidth = size * 0.28; octx.strokeStyle = '#5a2a0a'; octx.strokeText(text, 0, 4); octx.lineWidth = size * 0.14; octx.strokeStyle = '#fff4d0'; octx.strokeText(text, 0, 0); octx.fillStyle = col; octx.fillText(text, 0, 0); octx.restore(); }
function tag(text, x, y, a, col = '#ffffff') { if (a <= 0) return; octx.save(); octx.globalAlpha = Math.min(1, a); octx.font = '40px Russo'; const w = octx.measureText(text).width + 36; octx.fillStyle = '#141414'; octx.beginPath(); octx.roundRect(x - w / 2, y - 30, w, 60, 14); octx.fill();
  octx.beginPath(); octx.moveTo(x - 14, y + 29); octx.lineTo(x + 14, y + 29); octx.lineTo(x, y + 50); octx.fill(); octx.fillStyle = col; octx.textAlign = 'center'; octx.textBaseline = 'middle'; octx.fillText(text, x, y + 2); octx.restore(); }
function gauge(v, x, y, a) { if (a <= 0) return; octx.save(); octx.globalAlpha = a; octx.translate(x, y); octx.fillStyle = 'rgba(20,20,20,0.85)'; octx.beginPath(); octx.arc(0, 0, 120, PI, 0); octx.lineTo(120, 30); octx.lineTo(-120, 30); octx.closePath(); octx.fill();
  for (let i = 0; i < 20; i++) { const a0 = PI + i / 20 * PI; octx.strokeStyle = i < 5 ? '#ff4a3a' : '#7affb0'; octx.lineWidth = 12; octx.beginPath(); octx.arc(0, 0, 96, a0 + 0.02, a0 + PI / 20 - 0.02); octx.stroke(); }
  octx.font = '34px Russo'; octx.fillStyle = '#ff4a3a'; octx.textAlign = 'center'; octx.fillText('E', -88, 14); octx.fillStyle = '#7affb0'; octx.fillText('F', 88, 14);
  const ang = PI + v * PI; octx.strokeStyle = '#ffffff'; octx.lineWidth = 8; octx.lineCap = 'round'; octx.beginPath(); octx.moveTo(0, 0); octx.lineTo(Math.cos(ang) * 82, Math.sin(ang) * 82); octx.stroke(); octx.fillStyle = '#f4c430'; octx.beginPath(); octx.arc(0, 0, 12, 0, PI * 2); octx.fill(); octx.restore(); }
function battery(pc, x, y, a) { if (a <= 0) return; octx.save(); octx.globalAlpha = a; octx.translate(x, y); octx.fillStyle = 'rgba(20,20,20,0.85)'; octx.beginPath(); octx.roundRect(-150, -55, 300, 110, 20); octx.fill(); octx.strokeStyle = '#fff'; octx.lineWidth = 6; octx.strokeRect(-130, -30, 150, 60); octx.fillStyle = '#fff'; octx.fillRect(20, -12, 10, 24);
  octx.fillStyle = S(Date.now() * 0) + pc < 5 ? '#ff4a3a' : '#7affb0'; octx.fillRect(-124, -24, 138 * pc / 100, 48); octx.font = '40px Russo'; octx.fillStyle = '#ff4a3a'; octx.textAlign = 'left'; octx.textBaseline = 'middle'; octx.fillText(pc + '%', 46, 2); octx.restore(); }
window.initFootball = async function () {
  await Promise.all(['600 44px CapFont', '44px Russo'].map(f => document.fonts.load(f)));
  GLOW = ctex(64, 64, (c, w, h) => { const gr = c.createRadialGradient(32, 32, 0, 32, 32, 32); gr.addColorStop(0, 'rgba(255,255,255,1)'); gr.addColorStop(0.3, 'rgba(255,255,255,0.5)'); gr.addColorStop(1, 'rgba(255,255,255,0)'); c.fillStyle = gr; c.fillRect(0, 0, w, h); });
  glc = document.createElement('canvas'); glc.width = RW; glc.height = RH;
  renderer = new T3.WebGLRenderer({ canvas: glc, antialias: true, preserveDrawingBuffer: true }); renderer.setPixelRatio(1); renderer.setSize(RW, RH, false); renderer.outputColorSpace = T3.SRGBColorSpace; renderer.toneMapping = T3.ACESFilmicToneMapping; renderer.toneMappingExposure = 1.0; renderer.shadowMap.enabled = true; renderer.shadowMap.type = T3.PCFSoftShadowMap;
  scene = new T3.Scene(); camera = new T3.PerspectiveCamera(50, RW / RH, 0.03, 300); scene.add(camera);
  build(); out = document.getElementById('c'); octx = out.getContext('2d');
};
window.DURATION = TM.total;
window.renderFrame = function (T) { const ci = CLI(T); shot(T); renderer.render(scene, camera);
  octx.globalCompositeOperation = 'source-over'; octx.globalAlpha = 1; octx.filter = 'contrast(1.05) saturate(1.15)'; octx.drawImage(glc, 0, 0, W, H); octx.filter = 'none';
  const vg = octx.createRadialGradient(360, 640, 440, 360, 640, 900); vg.addColorStop(0, 'rgba(0,0,0,0)'); vg.addColorStop(1, 'rgba(0,0,0,0.3)'); octx.fillStyle = vg; octx.fillRect(0, 0, W, H);
  if (ci === 0) { const n = Math.min(10, Math.max(0, Math.floor((T - E.goon) / 0.14) + 1)); gauge(1 - n / 10 * 0.95, 360, 175, prog(T, 0.05, 0.2)); if (T > E.goon && T < E.can - 0.1) card(n + 'x TODAY', 285, prog(T, E.goon, E.goon + 0.12), '#ff8a5a', 50);
    if (T > E.can - 0.1) card('CAN YOU RUN OUT?', 285, prog(T, E.can - 0.1, E.can + 0.1), '#ffd23a', 58); if (T < E.can - 0.1) tag('YOU', 330, 700, prog(T, 0.1, 0.3)); }
  if (ci === 1) { if (T < E.fifteen - 0.15) tag('YOUR FACTORY', 360, 330, prog(T, E.fact - 0.1, E.fact + 0.1), '#f4c430'); else card('1,500 / SECOND', 880, prog(T, E.fifteen - 0.1, E.fifteen + 0.1), '#7affb0', 60); if (T < E.fifteen - 0.15 && T > E.fact + 0.6) tag('WORKERS', 330, 640, prog(T, E.fact + 0.6, E.fact + 0.8), '#ffffff'); }
  if (ci === 2) { if (T > E.million - 0.1 && T < E.never - 0.1) card('100 MILLION+ A DAY', 880, prog(T, E.million - 0.1, E.million + 0.1), '#7affb0', 48); }
  if (ci === 3) { card('ROUND ' + (ROUND(T) + 1), 250, T > E.r0 ? 1 : 0, '#ff8a5a', 66); gauge(tankLevel(T), 360, 400, prog(T, E.r0, E.r0 + 0.2)); if (T > E.fewer - 0.1 && T < E.by - 0.1) card('FEWER SWIMMERS', 820, prog(T, E.fewer - 0.1, E.fewer + 0.1), '#ffffff', 52); if (T > E.empty - 0.1) card('ALMOST EMPTY', 820, prog(T, E.empty - 0.1, E.empty + 0.1), '#ff5a4a', 62); }
  if (ci === 4) { if (T < E.fac4 - 0.1 && T > E.stop) card('Z z z', 300, prog(T, E.stop + 0.3, E.stop + 0.5), '#9ad0ff', 64);
    if (T > E.overtime - 0.1 && T < E.two - 0.1) card('OVERTIME', 880, prog(T, E.overtime - 0.1, E.overtime + 0.1), '#ff9a4a', 74);
    if (T > E.two - 0.1) { const d = 1 + Math.min(2, Math.floor((T - E.two + 0.1) / 0.45)); card('DAY ' + d, 260, 1, '#ffffff', 70); gauge(tankLevel(T), 360, 420, 1); }
    if (T > E.full - 0.05) card('BACK TO FULL', 820, prog(T, E.full - 0.05, E.full + 0.12), '#7affb0', 60); }
  if (ci === 5) { if (T < E.wrist - 0.15) card("YOU CAN'T RUN OUT", 880, prog(T, E.no - 0.1, E.no + 0.1), '#7affb0', 52); else if (T < E.fac5 - 0.1) { battery(T > E.wrist + 0.2 ? 1 : 12, 360, 300, prog(T, E.wrist - 0.1, E.wrist + 0.1)); card('WRIST', 410, prog(T, E.wrist - 0.1, E.wrist + 0.1), '#ff5a4a', 50); } else card('FACTORY: FINE', 880, prog(T, E.fac5 - 0.1, E.fac5 + 0.1), '#7affb0', 60); }
  if (ci === 6) card('FOLLOW FOR MORE', 880, prog(T, E.c6, E.c6 + 0.15), '#ffd23a', 54);
  const cap = CAPS.find(c => T >= c.a && T < c.b); if (cap) caption(cap); };
})();
