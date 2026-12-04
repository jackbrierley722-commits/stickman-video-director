// ---------- captions ----------
const NUMW = {};
const CAPS = []; CL.forEach(c0 => { let cur = []; const flush = () => { if (cur.length) CAPS.push({ a: cur[0].a, b: cur[cur.length - 1].b, t: cur.map(w => w.w).join(' ') }); cur = []; };
  c0.words.forEach(w0 => { const w = Object.assign({}, w0, { w: NUMW[w0.w.toLowerCase()] || w0.w }); const prev = cur[cur.length - 1]; if (cur.length && (/^option$/i.test(w.w) || cur.length >= 3 || w.a - prev.b > 0.25 || w.a - prev.a > 0.6 || /[.,!?]$/.test(prev.w))) flush(); cur.push(w); }); flush(); });
CAPS.forEach((c, i) => { const nx = CAPS[i + 1]; c.b = nx ? Math.min(nx.a, c.b + 0.3) : c.b + 0.6; });
function caption(c) { octx.save(); octx.font = '600 50px CapFont'; octx.textAlign = 'center'; octx.textBaseline = 'middle'; octx.lineJoin = 'round'; octx.lineWidth = 12; octx.strokeStyle = '#111'; octx.strokeText(c.t, 360, 1050); octx.fillStyle = '#ffe04a'; octx.fillText(c.t, 360, 1050); octx.restore(); }
function txt(s_, x, y, size, col, font = 'Russo', align = 'center') { octx.font = `${size}px ${font}`; octx.fillStyle = col; octx.textAlign = align; octx.textBaseline = 'middle'; octx.fillText(s_, x, y); }
function big(s_, y, size, col, a = 1) { if (a <= 0) return; octx.save(); octx.globalAlpha = Math.min(1, a); const sc = a < 1 ? 1 + (1 - a) * 0.35 : 1; octx.translate(360, y); octx.scale(sc, sc); octx.font = `${size}px Russo`; octx.textAlign = 'center'; octx.textBaseline = 'middle'; octx.lineJoin = 'round'; octx.lineWidth = size * 0.22; octx.strokeStyle = '#111'; octx.strokeText(s_, 0, 0); octx.fillStyle = col; octx.fillText(s_, 0, 0); octx.restore(); }
function dline(p, q, col, a, dash = [18, 12], w = 8) { const A = scr(...p), B_ = scr(...q); if (A[2] > 1 || B_[2] > 1) return; octx.save(); octx.globalAlpha = a; octx.strokeStyle = col; octx.lineWidth = w; octx.lineCap = 'round'; octx.setLineDash(dash); octx.lineDashOffset = -performance.now() / 40;
  octx.beginPath(); octx.moveTo(A[0], A[1]); octx.lineTo(B_[0], B_[1]); octx.stroke(); octx.setLineDash([]); octx.fillStyle = col; const ang = Math.atan2(B_[1] - A[1], B_[0] - A[0]); octx.translate(B_[0], B_[1]); octx.rotate(ang); octx.beginPath(); octx.moveTo(6, 0); octx.lineTo(-18, -13); octx.lineTo(-18, 13); octx.fill(); octx.restore(); }
function mark(x, y, z, good, a) { const [sx, sy, sz] = scr(x, y, z); if (sz > 1) return; octx.save(); octx.globalAlpha = a; octx.fillStyle = good ? '#2ab85a' : '#e8302a'; octx.beginPath(); octx.arc(sx, sy, 40, 0, 7); octx.fill(); octx.strokeStyle = '#fff'; octx.lineWidth = 9; octx.lineCap = 'round'; octx.beginPath();
  if (good) { octx.moveTo(sx - 16, sy); octx.lineTo(sx - 4, sy + 13); octx.lineTo(sx + 18, sy - 13); } else { octx.moveTo(sx - 14, sy - 14); octx.lineTo(sx + 14, sy + 14); octx.moveTo(sx + 14, sy - 14); octx.lineTo(sx - 14, sy + 14); } octx.stroke(); octx.restore(); }
window.initFootball = async function () {
  await Promise.all(['600 44px CapFont', '44px Russo'].map(f => document.fonts.load(f)));
  GLOW = ctex(64, 64, (c, w, h) => { const gr = c.createRadialGradient(32, 32, 0, 32, 32, 32); gr.addColorStop(0, 'rgba(255,255,255,1)'); gr.addColorStop(0.3, 'rgba(255,255,255,0.5)'); gr.addColorStop(1, 'rgba(255,255,255,0)'); c.fillStyle = gr; c.fillRect(0, 0, w, h); });
  glc = document.createElement('canvas'); glc.width = RW; glc.height = RH;
  renderer = new T3.WebGLRenderer({ canvas: glc, antialias: true, preserveDrawingBuffer: true }); renderer.setPixelRatio(1); renderer.setSize(RW, RH, false); renderer.outputColorSpace = T3.SRGBColorSpace; renderer.toneMapping = T3.ACESFilmicToneMapping; renderer.toneMappingExposure = 1.0; renderer.shadowMap.enabled = true; renderer.shadowMap.type = T3.PCFSoftShadowMap;
  scene = new T3.Scene(); camera = new T3.PerspectiveCamera(62, RW / RH, 0.03, 2000); scene.add(camera);
  build(); toonify(scene); out = document.getElementById('c'); octx = out.getContext('2d');
};
window.DURATION = TM.total;
window.renderFrame = function (T) { const loop = T >= E.loop; const ci = loop ? 0 : CLI(T); shot(T); renderer.render(scene, camera);
  octx.globalCompositeOperation = 'source-over'; octx.globalAlpha = 1; octx.filter = 'contrast(1.05) saturate(1.12)'; octx.drawImage(glc, 0, 0, W, H); octx.filter = 'none';
  const vg = octx.createRadialGradient(360, 640, 440, 360, 640, 900); vg.addColorStop(0, 'rgba(0,0,0,0)'); vg.addColorStop(1, 'rgba(0,0,0,0.3)'); octx.fillStyle = vg; octx.fillRect(0, 0, W, H);
  const WN = [WIN.x, 1.9, -3.4];
  if ((ci === 0 || loop) && T > 0.9) { dline(bedPoint([0, 0.9, -0.8]), WN, '#e8302a', prog(T, 0.9, 1.3)); mark(WIN.x, 2.8, -3.3, false, prog(T, 1.2, 1.5)); }
  if (ci === 1 && T > E.solid + 0.6) mark(...bedPoint([0, 1.5, -1.0]), true, prog(T, E.solid + 0.6, E.solid + 0.8));
  if (ci === 2 && T > E.press - 0.2) { const a = prog(T, E.press - 0.2, E.press + 0.1); for (const z of [-2.6, -1.6, -0.6]) dline([BEAMX, 2.85, z], [BEAMX, 1.0 + 0.15 * S(performance.now() / 120 + z), z], '#e8302a', a, [8, 8], 6); mark(BEAMX, 3.5, -1.6, false, prog(T, E.beam - 0.1, E.beam + 0.1)); }
  if (ci === 3 && T > E.balance - 0.1) mark(...bedPoint([0, 1.6, -0.6]), true, prog(T, E.balance - 0.1, E.balance + 0.1));
  if (ci === 4 && T < E.away) mark(...bedPoint([0.35, 1.2, -0.75]), false, prog(T, E.phone - 0.1, E.phone + 0.1));
  if (ci === 6 && T > E.pushed + 0.6) { dline(bedPoint([0, 0.9, -0.8]), WN, '#e8302a', prog(T, E.pushed + 0.6, E.pushed + 0.9)); mark(...bedPoint([0, 1.4, 0]), false, prog(T, E.pushed + 0.8, E.pushed + 1.0)); }
  if (ci === 0 || loop) { big('NEVER', 400, 84, '#e8302a', loop ? 1 : prog(T, 0, 0.15)); big('BED UNDER A WINDOW', 480, 42, '#fff', loop ? 1 : prog(T, 0.8, 1.0)); }
  if (ci === 1) { if (T < E.solid) big('ENERGY ESCAPES', 400, 50, '#c8a8ff', prog(T, E.c1, E.c1 + 0.15)); else big('SOLID WALL BEHIND YOU', 400, 42, '#2ab85a', prog(T, E.solid, E.solid + 0.15)); }
  if (ci === 2 && T > E.beam - 0.1) big('NO BEAM ABOVE', 400, 56, '#e8302a', prog(T, E.beam - 0.1, E.beam + 0.1));
  if (ci === 3) { if (T > E.each - 0.1) big('ONE EACH SIDE', 400, 54, '#fff', prog(T, E.each - 0.1, E.each + 0.1)); if (T > E.balance - 0.1) big('BALANCE', 470, 60, '#2ab85a', prog(T, E.balance - 0.1, E.balance + 0.1)); }
  if (ci === 4) big('PHONE AWAY FROM PILLOW', 400, 40, '#8ac8ff', prog(T, E.phone - 0.1, E.phone + 0.1));
  if (ci === 5 && T > E.perfect - 0.1) big('PERFECT BALANCE', 400, 56, '#2ab85a', prog(T, E.perfect - 0.1, E.perfect + 0.1));
  if (ci === 6 && T > E.pushed - 0.1) big('UNDER THE WINDOW', 400, 54, '#e8302a', prog(T, E.pushed - 0.1, E.pushed + 0.1));
  if (ci === 7 && !loop) big('SEND THIS', 400, 64, '#ffd23a', prog(T, E.c7, E.c7 + 0.15));
  const cap = CAPS.find(c => T >= c.a && T < c.b); if (cap && !loop) caption(cap); };
})();
