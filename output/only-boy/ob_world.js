
// ---------- timing ----------
const E = { only: AT(0, 'only'), c1: CL[1].start, yours: AT(1, 'yours'), every1: AT(1, 'every'), c2: CL[2].start, goal: AT(2, 'goal'), defence: AT(2, 'defence'), front: AT(2, 'front'), c3: CL[3].start, spider: AT(3, 'spider'),
  c4: CL[4].start, jar: AT(4, 'jar'), c5: CL[5].start, buzz: AT(5, 'buzzes'), joined: AT(5, 'joined'), c6: CL[6].start, grandad: AT(6, 'grandad'), voice: AT(6, 'voice'), c7: CL[7].start };
E.loop = 1e9;
const BR = [60, 0, 0], PITCH = [120, 0, 0], ST = [180, 0, 0];  // bedroom at origin, barber, pitch, street
const B3 = (x, y, z) => [BR[0] + x, BR[1] + y, BR[2] + z], P3 = (x, y, z) => [PITCH[0] + x, PITCH[1] + y, PITCH[2] + z], S3 = (x, y, z) => [ST[0] + x, ST[1] + y, ST[2] + z];
const FLAT = c => FS(c);
function build() {
  R.sun = new T3.DirectionalLight('#fff4e0', 1.7); R.sun.castShadow = true; R.sun.shadow.mapSize.set(2048, 2048); const sc = R.sun.shadow.camera; sc.left = sc.bottom = -12; sc.right = sc.top = 12; sc.near = 1; sc.far = 60; scene.add(R.sun); scene.add(R.sun.target);
  R.hemi = new T3.HemisphereLight('#eef2fa', '#8a8070', 1.8); scene.add(R.hemi); scene.background = new T3.Color('#bfe0f2');
  // ---- bedroom (origin) ----
  const H = R.H = new T3.Group(); scene.add(H); add(H, Bx(8, 0.1, 8), FLAT('#c8a07a'), 0, -0.05, 0); add(H, Bx(8, 3.2, 0.1), FLAT('#a8c8d8'), 0, 1.6, -4); add(H, Bx(0.1, 3.2, 8), FLAT('#98b8c8'), -4, 1.6, 0);
  add(H, Bx(1.6, 1.1, 0.06), FLAT('#e8f4ff'), 1.2, 1.9, -3.94); add(H, Bx(2.2, 0.45, 1.5), FLAT('#3a5a8a'), -2.4, 0.25, -2.6); add(H, Bx(2.2, 0.14, 1.5), FLAT('#f4f0e8'), -2.4, 0.55, -2.6); add(H, Bx(0.6, 0.14, 0.4), FLAT('#ffffff'), -3.2, 0.68, -2.6);
  add(H, Bx(1.6, 0.06, 0.8), FLAT('#8a6a4a'), 1.6, 0.75, -1.0); for (const [x, z] of [[0.9, -1.3], [2.3, -1.3], [0.9, -0.7], [2.3, -0.7]]) add(H, Bx(0.06, 0.75, 0.06), FLAT('#6a4a32'), x, 0.37, z);
  add(H, Bx(1.0, 1.3, 0.04), FLAT('#e85a4a'), -1.0, 1.9, -3.94);  // poster
  R.phone = add(H, Bx(0.14, 0.02, 0.26), FLAT('#1a1c22'), 1.4, 0.79, -1.0); R.phoneLight = spr(H, GLOW, '#9ad0ff', 0.6, 1.4, 0.82, -1.0, 0);
  // ---- barber's ----
  const Bb = R.Bb = new T3.Group(); Bb.position.set(...BR); scene.add(Bb); add(Bb, Bx(10, 0.1, 8), FLAT('#e8e4dc'), 0, -0.05, 0); for (let i = 0; i < 10; i++) for (let j = 0; j < 8; j++) if ((i + j) % 2) add(Bb, Bx(1, 0.005, 1), FLAT('#2a2a2e'), -4.5 + i, 0.003, -3.5 + j, false);
  add(Bb, Bx(10, 3.2, 0.1), FLAT('#f0e0c8'), 0, 1.6, -4); R.chairs = []; for (let i = 0; i < 4; i++) { const c = new T3.Group(); c.position.set(-3 + i * 2, 0, -2.6); Bb.add(c); add(c, Bx(0.7, 0.12, 0.7), FLAT('#c83a3a'), 0, 0.55, 0); add(c, Bx(0.7, 0.8, 0.12), FLAT('#c83a3a'), 0, 0.95, -0.32); add(c, Cy(0.08, 0.2, 0.5, 8), FLAT('#c8c8cc'), 0, 0.25, 0); add(Bb, Bx(1.0, 1.2, 0.05), FLAT('#cfe8f4'), -3 + i * 2, 1.9, -3.9); R.chairs.push(c); }
  add(Bb, Bx(0.12, 1.6, 0.12), FLAT('#e83a3a'), 4.6, 1.6, -3.7); add(Bb, Bx(0.13, 0.3, 0.13), FLAT('#ffffff'), 4.6, 1.9, -3.7);
  // ---- the pitch ----
  const P = R.P = new T3.Group(); P.position.set(...PITCH); scene.add(P); add(P, Bx(60, 0.1, 40), FLAT('#5aa84a'), 0, -0.05, 0); for (let i = 0; i < 12; i++) add(P, Bx(4, 0.005, 40), FLAT(i % 2 ? '#5aa84a' : '#62b452'), -22 + i * 4, 0.003, 0, false);
  add(P, Bx(0.12, 0.01, 24), FLAT('#ffffff'), 0, 0.01, 0, false); const goal = (x) => { const g = new T3.Group(); g.position.set(x, 0, 0); P.add(g); add(g, Cy(0.06, 0.06, 2.2, 8), FLAT('#ffffff'), 0, 1.1, -3); add(g, Cy(0.06, 0.06, 2.2, 8), FLAT('#ffffff'), 0, 1.1, 3); const bar = add(g, Cy(0.06, 0.06, 6, 8), FLAT('#ffffff'), 0, 2.2, 0); bar.rotation.x = PI / 2; }; goal(-16); goal(16);
  R.ball = add(P, new T3.SphereGeometry(0.16, 12, 9), FLAT('#f4f4f4'), 0, 0.16, 0);
  // ---- the street (queue at your door) ----
  const S = R.S = new T3.Group(); S.position.set(...ST); scene.add(S); add(S, Bx(60, 0.1, 30), FLAT('#8a8a86'), 0, -0.05, 0); add(S, Bx(60, 0.12, 3), FLAT('#c8c4b8'), 0, 0.0, 2);
  for (let i = 0; i < 8; i++) { const hc = ['#e8c8a8', '#c8d8e8', '#f0e0b0', '#d8c8e0'][i % 4]; add(S, Bx(5.6, 5, 4), FLAT(hc), -20 + i * 6, 2.5, -2.5); add(S, Bx(1.0, 1.8, 0.06), FLAT('#3a5a8a'), -20 + i * 6, 0.9, -0.48); add(S, Bx(1.2, 1.0, 0.06), FLAT('#e8f4ff'), -21.6 + i * 6, 2.8, -0.48); add(S, Bx(1.2, 1.0, 0.06), FLAT('#e8f4ff'), -18.4 + i * 6, 2.8, -0.48); }
  // ---- people ----
  R.you = person({ top: '#4a7ad8', bot: '#2a2e3a', hair: '#3a2416' }); scene.add(R.you);
  R.barber = person({ top: '#2a2a2e', bot: '#2a2a2e', hair: '#b85a2a' }); boxM(R.barber.userData.up, 0.46, 0.5, 0.02, FLAT('#e8e0d0'), 0, 0.25, 0.14, false); scene.add(R.barber);
  R.team = []; for (let i = 0; i < 10; i++) { const p = person({ top: '#e84a6a', bot: '#ffffff', hair: ['#3a2416', '#c89a5a', '#141010', '#8a4a1a'][i % 4] }); scene.add(p); R.team.push(p); }
  R.queue = []; for (let i = 0; i < 14; i++) { const p = person({ top: ['#c86a4a', '#4a8aa8', '#8a8a5a', '#a84a8a', '#4a6a4a', '#d8a83a'][i % 6], bot: ['#3a3a44', '#5a4a3a'][i % 2], hair: ['#3a2416', '#c89a5a', '#141010', '#8a4a1a', '#a8a8a8'][i % 5] }); scene.add(p); const cup = new T3.Group(); add(cup, Cy(0.07, 0.06, 0.14, 10), new T3.MeshStandardMaterial({ color: '#cfe8f0', transparent: true, opacity: 0.5 }), 0, 0, 0); add(cup, new T3.SphereGeometry(0.03, 6, 5), FLAT('#141414'), 0, -0.02, 0); const jar = new T3.Group(); add(jar, Cy(0.08, 0.08, 0.18, 12), new T3.MeshStandardMaterial({ color: '#e8d8a0', transparent: true, opacity: 0.8 }), 0, 0, 0); add(jar, Cy(0.085, 0.085, 0.04, 12), FLAT('#c83a2a'), 0, 0.11, 0); scene.add(cup); scene.add(jar); p.userData.cup = cup; p.userData.jar = jar; R.queue.push(p); }
  R.grandad = person({ top: '#7a6a5a', bot: '#4a4a52', hair: '#d8d8d8', cap: '#5a5a4a', glasses: true }); scene.add(R.grandad); R.gphone = add(scene, Bx(0.14, 0.26, 0.02), FLAT('#1a1c22'), 0, -9, 0);
}
// ---------- shots ----------
const SH = [
  [0, (k, T) => TR(k, [0.2, 1.9, 2.4], [0.9, 1.6, 0.6], [-1.0, 0.8, -1.6], [1.3, 0.85, -1.0])],
  [E.c1, (k, T) => TR(k, B3(0, 1.8, 4.5), B3(0.8, 1.7, 3.8), B3(0, 1.0, -2.6), B3(0.6, 1.0, -2.6))],
  [E.c2, (k, T) => TR(k, P3(-6, 6, 18), P3(-4, 5, 16), P3(-2, 0.5, 0), P3(0, 0.5, 0))],
  [E.goal - 0.1, (k, T) => { const y = R.you.position; look([y.x + 2.5, 1.6, y.z + 4.5], [y.x, 0.9, y.z]); }],
  [E.c3, (k, T) => TR(k, S3(-24, 2.2, 6.5), S3(-25, 2.6, 7.5), S3(-12, 1.0, 1.0), S3(-6, 1.0, 1.0))],
  [E.c4, (k, T) => TR(k, S3(-18, 1.6, 4.0), S3(-18.2, 1.5, 3.6), S3(-20, 1.1, 0.8), S3(-20, 1.1, 0.8))],
  [E.c5, (k, T) => TR(k, [2.2, 1.4, 0.4], [1.7, 1.3, -0.4], [1.4, 0.8, -1.0], [1.4, 0.8, -1.0])],
  [E.c6, (k, T) => TR(k, [0.6, 1.7, 2.6], [0.4, 1.6, 2.2], [0.2, 1.4, 0], [0.2, 1.4, 0])],
  [E.c7, (k, T) => TR(k, [0.2, 2.0, 3.6], [0.2, 2.3, 4.4], [-0.6, 1.0, -1.2], [-0.6, 1.0, -1.2])],
];
const shotAt = T => { let i = 0; for (let j = 0; j < SH.length; j++) if (T >= SH[j][0]) i = j; return i; };
function anim(T) { const ci = CLI(T), you = R.you, u = you.userData; stillP(you); faceP(you, 'n'); you.visible = true; you.rotation.set(0, 0, 0);
  [R.barber, R.grandad, ...R.team, ...R.queue].forEach(p => { stillP(p); p.visible = false; p.rotation.set(0, 0, 0); }); R.queue.forEach(p => { p.userData.cup.visible = false; p.userData.jar.visible = false; }); R.gphone.visible = false; R.phoneLight.material.opacity = 0; R.phone.visible = true;
  // morning, sat on the bed staring at the chat
  if (ci === 0 || ci === 7) { seatP(you, 0.62); you.position.set(-1.6, you.position.y, -2.1); you.rotation.y = 0.3; u.armR.rotation.set(-1.2, 0, 0.2); u.armR.userData.e.rotation.x = -0.9; faceP(you, ci === 0 && T > E.only ? 'd' : 'n'); R.phone.visible = false; }
  // the barber: every slot is you
  if (ci === 1) { you.position.set(...B3(-1.0, 0, -1.4)); you.rotation.y = 0; faceP(you, T > E.yours ? 'd' : 'n'); const b = R.barber; b.visible = true; b.position.set(...B3(0.9, 0, -1.8)); b.rotation.y = -0.6; b.userData.armR.rotation.set(-1.6 + 0.3 * S(T * 5), 0, 0); faceP(b, 'n'); }
  // sunday league: you are the whole team
  if (ci === 2) { R.team.forEach((p, i) => { p.visible = true; p.position.set(...P3(3 + (i % 4) * 3, 0, -8 + Math.floor(i / 4) * 5 + (i % 2))); p.rotation.y = -PI / 2; faceP(p, 'n'); });
    const spot = T < E.goal - 0.1 ? P3(-6, 0, 0) : T < E.defence - 0.1 ? P3(-15, 0, 0) : T < E.front - 0.1 ? P3(-9, 0, 2) : P3(1.5, 0, 0); const prev = T < E.defence - 0.1 ? P3(-6, 0, 0) : T < E.front - 0.1 ? P3(-15, 0, 0) : P3(-9, 0, 2);
    const tk = T < E.goal - 0.1 ? 1 : ease(prog(T, (T < E.defence - 0.1 ? E.goal : T < E.front - 0.1 ? E.defence : E.front) - 0.1, (T < E.defence - 0.1 ? E.goal : T < E.front - 0.1 ? E.defence : E.front) + 0.25)); you.position.set(lerp(prev[0], spot[0], tk), 0, lerp(prev[2], spot[2], tk)); you.rotation.y = PI / 2; if (tk < 1) walkP(you, T * 16, 1.5); faceP(you, T > E.goal - 0.1 ? 'a' : 'n');
    if (T > E.goal - 0.1 && T < E.defence - 0.1) { u.armL.rotation.set(-2.8, 0, -0.4); u.armR.rotation.set(-2.8, 0, 0.4); } R.ball.position.set(5 * S(T * 0.8), 0.16, 1.5 * C(T)); }
  // the queue: every spider in the country, then every jar
  if (ci === 3 || ci === 4) { you.position.set(...S3(-20, 0, 0.2)); you.rotation.y = 0.9; faceP(you, 'd'); R.queue.forEach((p, i) => { p.visible = true; p.position.set(...S3(-18.6 + i * 1.3, 0, 1.0 + (i % 2) * 0.3)); p.rotation.y = -PI / 2; faceP(p, i % 3 ? 'n' : 'a'); p.userData.armR.rotation.set(-1.4, 0, 0); p.updateMatrixWorld(true);
      const h = p.userData.armR.userData.e.localToWorld(new T3.Vector3(0, -0.34, 0)); const it = ci === 3 ? p.userData.cup : p.userData.jar; it.visible = true; it.position.copy(h).add(new T3.Vector3(0, 0.1, 0)); });
    if (ci === 4) { u.armL.rotation.set(-0.3, 0, -0.6); u.armR.rotation.set(-0.3, 0, 0.6); } }
  // the buzz, and grandad's voice note
  if (ci === 5) { R.phoneLight.material.opacity = T > E.buzz ? 0.9 : 0; R.phone.position.x = 1.4 + (T > E.buzz && T < E.buzz + 0.9 ? 0.015 * S(T * 90) : 0); you.visible = false; }
  if (ci === 6) { const g = R.grandad; g.visible = true; g.position.set(0.2, 0, 0); g.rotation.y = 0.2; faceP(g, T > E.voice ? 'o' : 'n'); g.userData.armR.rotation.set(-1.9, 0, -0.2); g.userData.armR.userData.e.rotation.x = 0; g.updateMatrixWorld(true); R.gphone.visible = true; const h = g.userData.armR.userData.e.localToWorld(new T3.Vector3(0, -0.36, 0.05)); R.gphone.position.copy(h); R.gphone.rotation.set(-0.2, 0.2, 0); you.visible = false; }
}
function shot(T) { const si = shotAt(T), sh = SH[si], t0 = sh[0], t1 = si + 1 < SH.length ? SH[si + 1][0] : TM.total; camera.fov = 55; camera.updateProjectionMatrix(); anim(T); sh[1](prog(T, t0, t1), T);
  const c = camera.position; R.sun.position.set(c.x - 8, 14, c.z + 6); R.sun.target.position.set(c.x, 0, c.z - 4); R.sun.target.updateMatrixWorld(); return { si, t0 }; }
