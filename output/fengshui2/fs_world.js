
// ---------- timing ----------
const E = { here: AT(0, "here's"), c1: CL[1].start, solid: AT(1, 'solid'), drifts: AT(1, 'drifts'), c2: CL[2].start, beam: AT(2, 'beam'), press: AT(2, 'press'), c3: CL[3].start, each: AT(3, 'each'), balance: AT(3, 'balance'),
  c4: CL[4].start, phone: AT(4, 'phone'), away: AT(4, 'away'), c5: CL[5].start, perfect: AT(5, 'perfect'), c6: CL[6].start, wake: AT(6, 'wake'), cat: AT(6, 'cat'), pushed: AT(6, 'pushed'), c7: CL[7].start };
E.loop = TM.total - 0.4;
const DOOR = [3.45, 1.8];                       // door in the right wall (x, z)
const WIN = { x: -0.6, z: -2.4, ry: 0 }, WALL = { x: 1.9, z: -2.4, ry: 0 }, BEAMX = -0.6;
function build() {
  R.hemi = new T3.HemisphereLight('#fff4e4', '#8a7a6a', 1.3); scene.add(R.hemi); R.sun = new T3.DirectionalLight('#fff0dc', 1.9); R.sun.position.set(4, 10, 7); R.sun.castShadow = true; R.sun.shadow.mapSize.set(2048, 2048); const sc = R.sun.shadow.camera; sc.left = sc.bottom = -7; sc.right = sc.top = 7; scene.add(R.sun); scene.add(R.sun.target);
  scene.background = new T3.Color('#e8dccc');
  const G = R.G = new T3.Group(); scene.add(G); const floor = SM('#c89a6a'), wall = SM('#e8ddc8'), wall2 = SM('#ddd0b8'), trim = SM('#f4f0e8');
  add(G, Bx(7, 0.2, 7), floor, 0, -0.1, 0); for (let i = 0; i < 9; i++) add(G, Bx(7, 0.005, 0.03), SM('#a87a4a'), 0, 0.002, -3.3 + i * 0.8, false);
  add(G, Bx(7, 3.2, 0.15), wall, 0, 1.6, -3.5); add(G, Bx(0.15, 3.2, 7), wall2, -3.5, 1.6, 0); add(G, Bx(0.15, 3.2, 3.9), wall2, 3.5, 1.6, -1.55); add(G, Bx(0.15, 3.2, 1.6), wall2, 3.5, 1.6, 2.7); add(G, Bx(0.15, 1.0, 1.5), wall2, 3.5, 2.7, DOOR[1]);
  add(G, Bx(1.6, 1.2, 0.06), SM('#bfe0f4'), -0.6, 1.9, -3.42); add(G, Bx(1.7, 0.08, 0.1), trim, -0.6, 1.28, -3.4);  // window
  R.door = new T3.Group(); R.door.position.set(3.45, 0, DOOR[1] - 0.7); G.add(R.door); add(R.door, Bx(0.06, 2.15, 1.4), SM('#8a5a32'), 0, 1.07, 0.7); add(R.door, Sp(0.05, 10, 8), SM('#d8b84a'), -0.06, 1.0, 1.25);
  add(G, Bx(2.4, 0.03, 1.8), SM('#7a9ac8'), 0.6, 0.015, 0.4);  // rug
  // the bed (head at local -z)
  const B = R.bed = new T3.Group(); G.add(B); add(B, Bx(1.6, 0.35, 2.2), SM('#6a4a32'), 0, 0.2, 0); add(B, Bx(1.5, 0.22, 2.1), SM('#f4f0ea'), 0, 0.48, 0); add(B, Bx(1.6, 0.9, 0.12), SM('#6a4a32'), 0, 0.55, -1.08); add(B, Bx(0.9, 0.12, 0.4), SM('#ffffff'), 0, 0.64, -0.8); R.duvet = add(B, Bx(1.52, 0.1, 1.3), SM('#e88a6a'), 0, 0.62, 0.35);
  R.junk = []; [['#b88a5a', -0.4], ['#5a8ac8', 0.15], ['#c84a4a', 0.55]].forEach(([c, z], i) => { const j = add(B, Bx(0.5, 0.28, 0.45), SM(c), (i - 1) * 0.5, 0.14, z + 0.2); j.userData.p = j.position.clone(); R.junk.push(j); });
  // free-standing mirror
  const M = R.mirror = new T3.Group(); G.add(M); add(M, Bx(0.85, 1.75, 0.08), SM('#c8a060'), 0, 1.05, 0); add(M, Bx(0.72, 1.6, 0.03), SM('#cfe8f8', { roughness: 0.05, metalness: 0.6 }), 0, 1.05, 0.05); for (const sx of [-1, 1]) add(M, Bx(0.08, 0.5, 0.5), SM('#c8a060'), sx * 0.35, 0.18, 0);
  // plant
  const P = R.plant = new T3.Group(); G.add(P); add(P, Cy(0.28, 0.22, 0.5, 14), SM('#e8e4dc'), 0, 0.25, 0); for (let k = 0; k < 9; k++) { const l = add(P, Sp(0.2, 10, 8), SM(k % 2 ? '#3a8a3a' : '#4aa04a'), S(k * 2.3) * 0.18, 0.7 + (k % 4) * 0.16, C(k * 2.3) * 0.18); l.scale.set(0.6, 1.5, 0.5); }
  R.dresser = add(G, Bx(0.9, 0.7, 0.6), SM('#8a6a4a'), -2.8, 0.35, -3.05);  // dresser
  // ceiling beam over the window spot (the room has no ceiling, so it spans wall to wall up high)
  R.beam = add(G, Bx(0.4, 0.35, 7), SM('#7a5a3a'), BEAMX, 3.05, 0);
  // bedside tables (children of the bed) with lamps, and the phone
  R.tables = [-1, 1].map(sx => { const g = new T3.Group(); g.position.set(sx * 1.15, 0, -0.75); R.bed.add(g); add(g, Bx(0.5, 0.55, 0.45), SM('#8a6a4a'), 0, 0.28, 0); add(g, Cy(0.05, 0.08, 0.25, 10), SM('#e8e0d0'), 0, 0.68, 0); const sh = add(g, Cy(0.12, 0.2, 0.22, 14, 1, true), SM('#f4e8c8', { side: T3.DoubleSide, emissive: '#ffd890', emissiveIntensity: 0 }), 0, 0.88, 0); g.userData.shade = sh; return g; });
  R.phone = new T3.Group(); G.add(R.phone); add(R.phone, Bx(0.14, 0.02, 0.28), SM('#1a1c22'), 0, 0, 0); R.phoneGlow = add(R.phone, Bx(0.12, 0.005, 0.25), BM('#8ac8ff'), 0, 0.013, 0, false);
  R.leak = []; for (let i = 0; i < 18; i++) R.leak.push(spr(G, GLOW, '#c8a8ff', 0.3, 0, -5, 0, 0));
  // you
  R.you = human({ top: '#3a8a6a', bot: '#2a2e3a', hair: '#3a2416', skin: '#e4b08a' }); G.add(R.you);
  // the cat (original): ginger, white socks
  const cat = R.cat = new T3.Group(); G.add(cat); const fur = SM('#e8963a'), wh = SM('#fff4e8'); const body = add(cat, Sp(0.26, 14, 10), fur, 0, 0.2, 0); body.scale.set(1, 0.7, 1.7);
  const hd = R.catHead = new T3.Group(); hd.position.set(0, 0.32, -0.45); cat.add(hd); add(hd, Sp(0.17, 14, 10), fur, 0, 0, 0); for (const sx of [-1, 1]) { const e = add(hd, new T3.ConeGeometry(0.07, 0.14, 4), fur, sx * 0.1, 0.15, 0); e.rotation.z = -sx * 0.25; add(hd, Sp(0.025, 8, 6), SM('#2a2420'), sx * 0.06, 0.03, -0.15, false); }
  R.catLegs = []; for (const [x, z] of [[-0.12, -0.3], [0.12, -0.3], [-0.12, 0.3], [0.12, 0.3]]) { const l = new T3.Group(); l.position.set(x, 0.12, z); cat.add(l); add(l, Cap(0.045, 0.16, 8), fur, 0, -0.08, 0); add(l, Sp(0.05, 8, 6), wh, 0, -0.16, 0); R.catLegs.push(l); }
  const tail = R.catTail = new T3.Group(); tail.position.set(0, 0.25, 0.42); cat.add(tail); add(tail, Cap(0.04, 0.45, 8), fur, 0, 0.18, 0.1).rotation.x = 0.6;
  // chi sparkles
  R.chi = []; for (let i = 0; i < 40; i++) R.chi.push(spr(G, GLOW, i % 2 ? '#ffe08a' : '#9af0c8', 0.22, 0, -5, 0, 0));
}
// ---------- shots ----------
const OV = [[4.4, 6.8, 8.0], [0.2, 0.6, -0.8]];
const SH = [
  [0, (k, T) => TR(k, [0.9, 2.6, 0.6], [2.2, 4.2, 3.6], [-0.6, 0.8, -2.6], [-0.2, 0.9, -2.0])],
  [E.c1, (k, T) => TR(k, OV[0], [4.2, 6.6, 7.6], OV[1], OV[1])],
  [E.c2, (k, T) => TR(k, [2.4, 1.6, 2.4], [2.6, 1.4, 2.8], [BEAMX, 2.6, -1.2], [BEAMX, 2.2, -1.6])],
  [E.c3, (k, T) => TR(k, [3.0, 2.5, 0.9], [2.8, 2.3, 0.5], [1.9, 0.7, -2.4], [1.9, 0.7, -2.6])],
  [E.c4, (k, T) => TR(k, [2.6, 1.9, -1.0], [2.4, 1.8, -1.2], [1.9, 0.7, -3.0], [1.9, 0.7, -3.0])],
  [E.away + 0.1, (k, T) => TR(k, [1.0, 2.6, 0.8], [0.6, 2.4, 0.4], [-1.4, 0.6, -2.8], [-2.6, 0.7, -3.0])],
  [E.c5, (k, T) => TR(k, [4.0, 6.0, 7.2], [4.6, 7.0, 8.2], OV[1], OV[1])],
  [E.c6, (k, T) => TR(k, [3.2, 2.2, 0.4], [3.0, 2.0, 0.2], [1.9, 0.8, -2.4], [1.7, 0.8, -2.4])],
  [E.cat - 0.1, (k, T) => TR(k, [3.6, 4.0, 3.8], [3.2, 4.4, 4.2], [0.6, 0.6, -2.2], [-0.2, 0.6, -2.2])],
  [E.c7, (k, T) => TR(k, [4.2, 6.2, 7.4], [4.8, 7.2, 8.6], OV[1], OV[1])],
  [E.loop, (k, T) => look([0.9, 2.6, 0.6], [-0.6, 0.8, -2.6])],
];
const shotAt = T => { let i = 0; for (let j = 0; j < SH.length; j++) if (T >= SH[j][0]) i = j; return i; };
function bedPose(T) { const loop = T >= E.loop, ci = loop ? 0 : CLI(T); let k;
  if (ci === 0 || loop) k = 0; else if (ci === 1) k = ease(prog(T, E.solid - 0.1, E.solid + 0.9)); else if (ci < 6) k = 1; else if (ci === 6) k = 1 - ease(prog(T, E.pushed - 0.1, E.c7 - 0.3)); else k = 0;
  return { x: lerp(WIN.x, WALL.x, k), z: WIN.z, ry: 0 }; }
function lying(you, bp) { const m = new T3.Matrix4().makeBasis(new T3.Vector3(1, 0, 0), new T3.Vector3(0, 0, -1), new T3.Vector3(0, 1, 0)); you.quaternion.setFromRotationMatrix(m); you.position.set(bp.x, 0.6, bp.z + 0.95); }
function anim(T) { const loop = T >= E.loop, ci = loop ? 0 : CLI(T); const you = R.you, u = you.userData; rest(you); face(you, 'neutral', T);
  const bp = bedPose(T); R.bed.position.set(bp.x, 0, bp.z); R.bed.rotation.y = 0; R.duvet.visible = true; R.junk.forEach(j => j.visible = false); R.mirror.visible = false; R.door.rotation.y = 0;
  // in bed for the hook and the wake-up; standing otherwise
  if (ci === 0 || loop || ci === 6 || ci === 7) { lying(you, bp); R.duvet.visible = false; u.armL.rotation.set(0, 0, -0.15); u.armR.rotation.set(0, 0, 0.15); if (ci >= 6 && T > E.cat) face(you, 'shock', T); }
  else if (ci === 5) { you.rotation.set(0, 0.3, 0); you.position.set(0.4, 0, 0.6); u.armL.rotation.set(0, 0, -0.5); u.armR.rotation.set(0, 0, 0.5); u.armL.userData.e.rotation.x = -1.4; u.armR.userData.e.rotation.x = -1.4; face(you, 'smug', T); }
  else { you.rotation.set(0, -0.6, 0); you.position.set(ci === 2 ? 2.6 : 0.4, 0, ci === 2 ? 1.2 : 0.4); }
  // energy leaking out of the window behind your head
  const leaking = (ci === 0 || loop) || (ci === 1 && T < E.solid + 0.2) || (ci === 6 && T > E.pushed + 0.5) || ci === 7;
  R.leak.forEach((s, i) => { const ph = (T * 0.45 + i / 18) % 1; s.position.set(WIN.x + 0.6 * S(i * 1.7) * (1 - ph), 0.9 + ph * 1.2, WIN.z - 0.4 - ph * 1.6); s.material.opacity = leaking ? 0.8 * S(PI * ph) : 0; });
  // beam visible from clip 2 (it was always there, now we point at it)
  R.beam.visible = ci >= 2 && !loop;
  // bedside tables: one at first, the second pops in on "each side"; lamps light on "balance"
  const t2 = ci === 3 ? ease(prog(T, E.each - 0.1, E.each + 0.3)) : ci > 3 && !loop ? 1 : 0; R.tables[0].visible = true; R.tables[1].scale.setScalar(Math.max(0.001, t2)); R.tables[1].visible = t2 > 0.01;
  const lamp = ci === 3 ? prog(T, E.balance - 0.1, E.balance + 0.2) : ci > 3 && !loop ? 1 : 0; R.tables.forEach(g => g.userData.shade.material.emissiveIntensity = 0.9 * lamp);
  // phone: glowing on the pillow, then off to the dresser
  const pk = ci === 4 ? ease(prog(T, E.away - 0.1, E.away + 0.6)) : ci > 4 && !loop ? 1 : 0; const pp = [bp.x + 0.35, 0.72, bp.z - 0.75]; R.phone.position.set(lerp(pp[0], -2.8, pk), lerp(pp[1], 0.72, pk) + 0.8 * S(PI * pk), lerp(pp[2], -3.05, pk)); R.phone.rotation.y = pk * 3; R.phone.visible = !loop && ci >= 4; R.phoneGlow.material.color.set(pk > 0.95 ? '#2a3a4a' : '#8ac8ff');
  R.plant.visible = !loop && ci >= 5; R.plant.position.set(-3.0, 0, 1.6); R.plant.scale.setScalar(1);
  // the cat: pushes the whole bed back under the window
  const cat = R.cat; cat.visible = !loop && ci >= 6 && T > E.cat - 0.2; R.catTail.rotation.z = 0.3 * S(T * 3); R.catLegs.forEach(l => l.rotation.x = 0);
  if (cat.visible) { if (ci === 6) { cat.position.set(bp.x + 1.05, 0, bp.z + 0.4); cat.rotation.set(0, -PI / 2, 0); if (T > E.pushed - 0.1 && T < E.c7 - 0.3) R.catLegs.forEach((l, i) => l.rotation.x = 0.7 * S(T * 14 + i * PI)); }
    else { cat.position.set(bp.x + 0.3, 0.72, bp.z + 0.6); cat.rotation.set(0, -0.8, 0); } }
  const on = ci === 5 && !loop; R.chi.forEach((s, i) => { const ph = (T * 0.25 + i / 40) % 1; const a = ph * PI * 3 + i; const rr = 2.6 * (1 - ph * 0.5); s.position.set(lerp(DOOR[0], 0, ph) + Math.cos(a) * rr * ph, 0.4 + ph * 1.6 + 0.3 * S(i), lerp(DOOR[1], 0, ph) + Math.sin(a) * rr * ph); s.material.opacity = on ? 0.9 * S(PI * ph) : 0; });
}
function shot(T) { const si = shotAt(T), sh = SH[si], t0 = sh[0], t1 = si + 1 < SH.length ? SH[si + 1][0] : TM.total; camera.fov = 58; camera.updateProjectionMatrix(); anim(T); sh[1](prog(T, t0, t1), T); return { si, t0 }; }
// diagram helpers (2D overlay)
function scr(x, y, z) { const v = new T3.Vector3(x, y, z).project(camera); return [(v.x + 1) / 2 * W, (1 - v.y) / 2 * H, v.z]; }
function bedPoint(local) { const b = R.bed; b.updateMatrixWorld(true); const v = b.localToWorld(new T3.Vector3(...local)); return [v.x, v.y, v.z]; }
