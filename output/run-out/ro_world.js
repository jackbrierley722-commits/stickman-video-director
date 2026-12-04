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
