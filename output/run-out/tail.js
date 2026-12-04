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
