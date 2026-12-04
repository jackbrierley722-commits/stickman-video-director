
// ---------- timing ----------
const E = { thirty: AT(0, 'thirty'), nobel: AT(0, 'nobel'), c1: CL[1].start, y62: AT(1, '1962'), green: AT(1, 'green'), but: AT(1, 'but'), gan: AT(1, 'gallium'), c2: CL[2].start, crystals: AT(2, 'crystals'), cracked: AT(2, 'cracked'),
  c3: CL[3].start, gave: AT(3, 'gave'), eng: AT(3, 'one'), rebuilt: AT(3, 'rebuilt'), y93: AT(3, '1993'), glowed: AT(3, 'glowed'), c4: CL[4].start, white: AT(4, 'white'), bulbs: AT(4, 'led'), screens: AT(4, 'phone'),
  c5: CL[5].start, prize: AT(5, 'nobel'), bonus: AT(5, 'bonus'), about: AT(5, 'about') };
E.loop = TM.total - 0.4;
function quake() { return 0; }
function led(col) { const g = new T3.Group(); add(g, Cy(0.09, 0.09, 0.16, 18), new T3.MeshStandardMaterial({ color: col, transparent: true, opacity: 0.85, roughness: 0.15, emissive: col, emissiveIntensity: 0 }), 0, 0.12, 0); add(g, Sp(0.09, 18, 10, 0, PI * 2, 0, PI / 2), new T3.MeshStandardMaterial({ color: col, transparent: true, opacity: 0.85, roughness: 0.15, emissive: col, emissiveIntensity: 0 }), 0, 0.2, 0);
  for (const x of [-0.035, 0.035]) add(g, Bx(0.012, 0.16, 0.012), SM('#c8c8cc', { metalness: 0.8 }), x, -0.03, 0); g.userData.glow = spr(g, GLOW, col, 0.9, 0, 0.2, 0, 0); g.userData.light = new T3.PointLight(col, 0, 3, 1.5); g.userData.light.position.set(0, 0.3, 0.1); g.add(g.userData.light); return g; }
function setLed(g, on) { g.children.slice(0, 2).forEach(m => m.material.emissiveIntensity = 2.2 * on); g.userData.glow.material.opacity = 0.9 * on; g.userData.light.intensity = 6 * on; }
function build() {
  R.hemi = new T3.HemisphereLight('#c8d4e8', '#3a3430', 0.9); scene.add(R.hemi); R.sun = new T3.DirectionalLight('#fff0dc', 1.2); R.sun.position.set(3, 8, 6); R.sun.castShadow = true; R.sun.shadow.mapSize.set(2048, 2048); const sc = R.sun.shadow.camera; sc.left = sc.bottom = -8; sc.right = sc.top = 8; R.sun.shadow.radius = 4; scene.add(R.sun); scene.add(R.sun.target);
  scene.background = new T3.Color('#1a1e28'); scene.fog = new T3.Fog('#1a1e28', 12, 40);
  const G = R.G = new T3.Group(); scene.add(G);
  // lab: floor, back wall, bench
  add(G, Bx(30, 0.2, 30), SM('#3a3e48', { roughness: 0.8 }), 0, -0.1, 0); add(G, Bx(30, 8, 0.2), SM('#2a3040'), 0, 4, -4); for (let i = 0; i < 6; i++) add(G, Bx(1.6, 0.05, 0.4), BM('#e8f0ff'), -5 + i * 2, 5, -3.7, false);
  add(G, Bx(4.4, 0.12, 1.6), SM('#e8e4dc', { roughness: 0.5 }), 0, 1.0, 0); for (const [x, z] of [[-2, -0.6], [2, -0.6], [-2, 0.6], [2, 0.6]]) add(G, Bx(0.1, 1.0, 0.1), SM('#5a5e68'), x, 0.5, z);
  // circuit board with three LED sockets
  R.board = add(G, Bx(1.4, 0.04, 0.7), SM('#1e6a3a', { roughness: 0.6 }), 0, 1.08, 0.1); for (let i = 0; i < 6; i++) add(G, Bx(1.2, 0.005, 0.015), SM('#d8b84a', { metalness: 0.7 }), 0, 1.105, -0.15 + i * 0.1, false);
  R.leds = ['#ff2a2a', '#2aff5a', '#2a6aff'].map((c, i) => { const g = led(c); g.position.set(-0.4 + i * 0.4, 1.12, 0.1); G.add(g); return g; });
  R.hook = led('#2a6aff'); R.hook.position.set(0, 1.12, 1.2); R.hook.scale.setScalar(1.6); G.add(R.hook);
  // gallium nitride crystal: hexagonal prism that cracks into pieces
  R.crystal = new T3.Group(); R.crystal.position.set(0.9, 1.06, 0.3); G.add(R.crystal); R.shards = [];
  for (let k = 0; k < 6; k++) { const piece = new T3.Mesh(new T3.CylinderGeometry(0.16, 0.16, 0.42, 6, 1, false, k * PI / 3, PI / 3), new T3.MeshStandardMaterial({ color: '#d8c8f0', roughness: 0.2, metalness: 0.1, transparent: true, opacity: 0.9 })); piece.position.y = 0.21; piece.castShadow = true; R.crystal.add(piece); piece.userData.a = k * PI / 3 + PI / 6; R.shards.push(piece); }
  // big companies (dark office blocks whose lights go out)
  R.offices = new T3.Group(); R.offices.position.set(30, 0, 0); G.add(R.offices); R.offWin = [];
  for (let b = 0; b < 3; b++) { const x = -3 + b * 3, h = 4 + b * 1.5; add(R.offices, Bx(2.2, h, 2), SM('#4a5060'), x, h / 2, 0); for (let r = 0; r < Math.floor(h / 0.8); r++) for (let c = 0; c < 3; c++) R.offWin.push(add(R.offices, Bx(0.4, 0.35, 0.02), BM('#ffe8a0'), x - 0.65 + c * 0.65, 0.6 + r * 0.8, 1.01, false)); }
  add(R.offices, Bx(20, 0.2, 20), SM('#2a2e36'), 0, -0.1, 0);
  // the engineer's homemade machine
  R.machine = new T3.Group(); R.machine.position.set(-1.0, 0, -2.0); G.add(R.machine); add(R.machine, Bx(1.4, 1.6, 1.0), SM('#9aa0a8', { metalness: 0.6, roughness: 0.35 }), 0, 0.8, 0); R.mwin = add(R.machine, Cy(0.28, 0.28, 0.05, 20), new T3.MeshStandardMaterial({ color: '#2a3040', emissive: '#2a6aff', emissiveIntensity: 0 }), 0, 1.0, 0.51); R.mwin.rotation.x = PI / 2;
  for (const [x, y] of [[-0.9, 1.3], [0.9, 0.6], [0.2, 1.8]]) { const p = add(R.machine, Cy(0.06, 0.06, 1.2, 10), SM('#c87a3a', { metalness: 0.7 }), x, y, 0); p.rotation.z = PI / 2 * (x ? 0.6 : 0); } R.mlight = new T3.PointLight('#3a7aff', 0, 9, 1.2); R.mlight.position.set(-1.0, 1.4, -1.0); G.add(R.mlight);
  R.eng = human({ top: '#f4f4f4', bot: '#2a2e3a', hair: '#141010', skin: '#e0b088' }); G.add(R.eng); for (const sx of [-1, 1]) { const g = add(R.eng.userData.head, new T3.TorusGeometry(0.045, 0.009, 6, 16), SM('#1a1a1a'), sx * 0.055, 0.02, 0.13); } add(R.eng.userData.head, Bx(0.03, 0.008, 0.01), SM('#1a1a1a'), 0, 0.02, 0.135);
  R.wrench = add(G, Bx(0.05, 0.3, 0.03), SM('#c8c8cc', { metalness: 0.8 }), 0, -5, 0);
  // RGB beams -> white, LED bulb + phone
  R.beams = ['#ff3a3a', '#3aff6a', '#3a7aff'].map((c, i) => { const s = spr(G, GLOW, c, 1.4, 0, -5, 0, 0); return s; }); R.whiteGlow = spr(G, GLOW, '#ffffff', 2.4, 0, -5, 0, 0);
  R.bulb = new T3.Group(); G.add(R.bulb); add(R.bulb, Sp(0.28, 20, 14), new T3.MeshStandardMaterial({ color: '#fffaf0', emissive: '#fff4d8', emissiveIntensity: 0, transparent: true, opacity: 0.9 }), 0, 0.42, 0); add(R.bulb, Cy(0.13, 0.11, 0.22, 16), SM('#c8c8cc', { metalness: 0.7 }), 0, 0.1, 0); R.bulbGlow = spr(R.bulb, GLOW, '#fff4d8', 1.6, 0, 0.42, 0, 0);
  R.phone = new T3.Group(); G.add(R.phone); add(R.phone, Bx(0.36, 0.72, 0.04), SM('#1a1c22'), 0, 0, 0); R.screen = add(R.phone, Bx(0.32, 0.66, 0.005), new T3.MeshStandardMaterial({ color: '#000000', emissive: '#ffffff', emissiveIntensity: 0, map: ctex(64, 128, c => { const g = c.createLinearGradient(0, 0, 64, 128); g.addColorStop(0, '#ff4a6a'); g.addColorStop(0.5, '#4aff9a'); g.addColorStop(1, '#4a7aff'); c.fillStyle = g; c.fillRect(0, 0, 64, 128); }), emissiveMap: null }), 0, 0, 0.023, false);
  R.screen.material.emissiveMap = R.screen.material.map;
  // gold medal (generic) + envelope
  R.medal = new T3.Group(); G.add(R.medal); add(R.medal, Cy(0.35, 0.35, 0.05, 32), SM('#f0c040', { metalness: 0.3, roughness: 0.35, emissive: '#6a4a00', emissiveIntensity: 0.6 }), 0, 0, 0).rotation.x = PI / 2; add(R.medal, Cy(0.26, 0.26, 0.06, 32), SM('#e0a820', { metalness: 0.3, roughness: 0.4, emissive: '#5a3a00', emissiveIntensity: 0.6 }), 0, 0, 0).rotation.x = PI / 2; add(R.medal, Bx(0.16, 0.6, 0.01), SM('#2a4ab8'), 0, 0.55, -0.02);
  R.env = new T3.Group(); G.add(R.env); add(R.env, Bx(0.9, 0.55, 0.02), SM('#f0e4c8'), 0, 0, 0); R.flap = new T3.Group(); R.flap.position.set(0, 0.275, 0.012); R.env.add(R.flap); add(R.flap, new T3.ConeGeometry(0.64, 0.34, 4), SM('#e4d4b0'), 0, -0.17, 0).rotation.set(PI, PI / 4, 0); R.flap.children[0].scale.z = 0.02;
  R.note = add(R.env, Bx(0.7, 0.4, 0.01), new T3.MeshStandardMaterial({ map: ctex(140, 80, c => { c.fillStyle = '#e8f0d8'; c.fillRect(0, 0, 140, 80); c.strokeStyle = '#4a7a4a'; c.lineWidth = 4; c.strokeRect(4, 4, 132, 72); c.fillStyle = '#2a5a2a'; c.font = 'bold 34px Russo'; c.textAlign = 'center'; c.fillText('$180', 70, 52); }) }), 0, 0, 0.0, false);
}
// ---------- shots ----------
const SH = [
  [0, (k, T) => TR(k, [0, 1.45, 1.75], [0.5, 1.9, 2.8], [0, 1.4, 1.2], [0, 1.25, 0.8])],
  [E.c1, (k, T) => TR(k, [0.3, 2.0, 1.9], [0, 1.9, 1.6], [0, 1.1, 0.1], [0.1, 1.1, 0.1])],
  [E.gan - 0.15, (k, T) => TR(k, [1.4, 1.5, 1.3], [1.3, 1.45, 1.1], [0.9, 1.25, 0.3], [0.9, 1.25, 0.3])],
  [E.c2, (k, T) => TR(k, [1.3, 1.5, 1.2], [1.2, 1.45, 1.0], [0.9, 1.25, 0.3], [0.9, 1.25, 0.3])],
  [E.c3, (k, T) => TR(k, [30, 3, 12], [30, 3.5, 11], [30, 3, 0], [30, 3, 0])],
  [E.eng - 0.1, (k, T) => TR(k, [1.6, 1.8, 1.4], [1.2, 1.7, 0.9], [-1.0, 1.1, -2.0], [-1.0, 1.1, -2.0])],
  [E.glowed - 0.2, (k, T) => TR(k, [0.6, 1.6, 0.4], [0.3, 1.5, 0.0], [-1.0, 1.0, -1.5], [-1.0, 1.0, -1.5])],
  [E.c4, (k, T) => TR(k, [0, 1.6, 3.0], [0, 1.6, 2.7], [0, 1.6, 0], [0, 1.6, 0])],
  [E.bulbs - 0.1, (k, T) => TR(k, [0, 1.6, 3.0], [0, 1.6, 2.6], [0, 1.6, 0], [0, 1.6, 0])],
  [E.c5, (k, T) => TR(k, [0, 1.6, 2.2], [0, 1.6, 1.8], [0, 1.6, 0], [0, 1.6, 0])],
  [E.bonus - 0.1, (k, T) => TR(k, [0.2, 1.7, 2.4], [0.1, 1.6, 2.0], [0, 1.4, 0], [0, 1.4, 0])],
  [E.loop, (k, T) => look([0, 1.45, 1.75], [0, 1.4, 1.2])],
];
const shotAt = T => { let i = 0; for (let j = 0; j < SH.length; j++) if (T >= SH[j][0]) i = j; return i; };
function anim(T) { const loop = T >= E.loop, ci = loop ? 0 : CLI(T); const e = R.eng, eu = e.userData; rest(e);
  // hook: one big blue LED glowing
  R.hook.visible = ci === 0 || loop; setLed(R.hook, ci === 0 || loop ? 0.6 + 0.4 * Math.abs(S(T * 3)) : 0);
  R.medal.visible = (ci === 0 && T > E.nobel - 0.1) || ci === 5 && T < E.bonus - 0.1; if (ci === 0) { R.medal.position.set(0.45, 1.6, 1.0); R.medal.scale.setScalar(0.4 * ease(prog(T, E.nobel - 0.1, E.nobel + 0.2))); R.medal.rotation.y = T * 2; }
  if (ci === 5) { R.medal.position.set(0, 1.55, 0); R.medal.scale.setScalar(ease(prog(T, E.c5, E.c5 + 0.4))); R.medal.rotation.y = 0.4 * S(T * 1.5); }
  // the board: red 1962, then green, blue slot stays dark
  const on1 = ci === 1 ? prog(T, E.y62 - 0.1, E.y62 + 0.2) : 0, on2 = ci === 1 ? prog(T, E.green - 0.1, E.green + 0.2) : 0; setLed(R.leds[0], ci >= 1 && ci <= 2 ? (ci === 1 ? on1 : 1) : ci === 4 ? 1 : 0); setLed(R.leds[1], ci >= 1 && ci <= 2 ? (ci === 1 ? on2 : 1) : ci === 4 ? 1 : 0);
  setLed(R.leds[2], ci === 3 && T > E.glowed ? 1 : ci === 4 ? 1 : 0); R.leds[0].visible = R.leds[1].visible = !loop && ci >= 1 && ci <= 4; R.leds[2].visible = !loop && (ci === 3 || ci === 4);
  // crystal grows, then cracks apart
  R.crystal.visible = (ci === 1 && T > E.gan - 0.2) || ci === 2; const grow = ci === 1 ? ease(prog(T, E.gan - 0.2, E.gan + 0.6)) : 1; R.crystal.scale.set(1, Math.max(0.01, grow), 1);
  const crack = ci === 2 ? ease(prog(T, E.cracked - 0.1, E.cracked + 0.5)) : 0; R.shards.forEach((p, i) => { p.position.set(Math.cos(p.userData.a) * 0.25 * crack, 0.21 - 0.12 * crack * (i % 2), Math.sin(p.userData.a) * 0.25 * crack); p.rotation.set(0.6 * crack * (i % 2 ? 1 : -1), 0, 0.5 * crack * (i % 3 - 1)); p.material.color.set(crack > 0.5 ? '#a898c0' : '#d8c8f0'); });
  // offices go dark
  R.offWin.forEach((w, i) => { const off = ci === 3 && T > E.gave - 0.2 + (i % 7) * 0.05; w.material.color.set(off ? '#2a2e38' : '#ffe8a0'); });
  // the engineer and his machine
  e.visible = ci === 3 && T > E.eng - 0.1; e.position.set(-0.2, 0, -1.1); e.rotation.y = -2.4; R.wrench.visible = e.visible && T < E.glowed;
  if (e.visible) { eu.armR.rotation.set(-1.6 + 0.4 * S(T * 9), 0, 0); eu.armR.userData.e.rotation.x = -0.5; face(e, 'neutral', T); if (T > E.glowed - 0.05) { e.rotation.y = -0.8; eu.armL.rotation.set(-2.8, 0, -0.4); eu.armR.rotation.set(-2.8, 0, 0.4); face(e, 'grin', T); } e.updateMatrixWorld(true); const h = eu.armR.userData.h.getWorldPosition(new T3.Vector3()); R.wrench.position.copy(h); R.wrench.rotation.set(0, 0, 0.6 * S(T * 9)); }
  const blue = ci === 3 ? prog(T, E.glowed - 0.1, E.glowed + 0.3) : 0; R.mwin.material.emissiveIntensity = 3 * blue; R.mlight.intensity = 40 * blue;
  // RGB -> white
  const bm = ci === 4 ? 1 : 0, mk = ci === 4 ? ease(prog(T, E.c4 + 0.3, E.white)) : 0; R.beams.forEach((b, i) => { const a = -PI / 2 + i * 2 * PI / 3; b.position.set(Math.cos(a) * 0.9 * (1 - mk), 1.6 + Math.sin(a) * 0.9 * (1 - mk), 0); b.material.opacity = bm * (1 - 0.6 * prog(T, E.white, E.white + 0.4)); }); R.whiteGlow.position.set(0, 1.6, 0); R.whiteGlow.material.opacity = ci === 4 && T < E.bulbs - 0.1 ? prog(T, E.white - 0.2, E.white + 0.2) : 0;
  R.bulb.visible = ci === 4 && T > E.bulbs - 0.1; R.bulb.position.set(-0.5, 1.2, 0); R.bulb.children[0].material.emissiveIntensity = 1.4; R.bulbGlow.material.opacity = 0.8;
  R.phone.visible = ci === 4 && T > E.screens - 0.1; R.phone.position.set(0.5, 1.6, 0); R.phone.rotation.y = -0.3; R.screen.material.emissiveIntensity = 1.2;
  // the $180 envelope
  R.env.visible = ci === 5 && T > E.bonus - 0.1; R.env.position.set(0, 1.4, 0); const op = prog(T, E.about - 0.3, E.about + 0.2); R.flap.rotation.x = -PI * 0.9 * op; R.note.position.y = 0.35 * op; R.note.position.z = 0.02;
  // engineer reacts to the bonus
  if (ci === 5 && T > E.bonus - 0.1) { e.visible = true; e.position.set(-0.9, 0, -0.2); e.rotation.y = 0.5; face(e, T > E.about ? 'shock' : 'neutral', T); }
}
function shot(T) { const si = shotAt(T), sh = SH[si], t0 = sh[0], t1 = si + 1 < SH.length ? SH[si + 1][0] : TM.total; camera.fov = 50; camera.updateProjectionMatrix(); anim(T); sh[1](prog(T, t0, t1), T); return { si, t0 }; }
