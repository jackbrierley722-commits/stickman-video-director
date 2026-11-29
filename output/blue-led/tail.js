// ---------- captions ----------
const NUMW = {};
const CAPS = []; CL.forEach(c0 => { let cur = []; const flush = () => { if (cur.length) CAPS.push({ a: cur[0].a, b: cur[cur.length - 1].b, t: cur.map(w => w.w).join(' ') }); cur = []; };
  c0.words.forEach(w0 => { const w = Object.assign({}, w0, { w: NUMW[w0.w.toLowerCase()] || w0.w }); const prev = cur[cur.length - 1]; if (cur.length && (/^option$/i.test(w.w) || cur.length >= 3 || w.a - prev.b > 0.25 || w.a - prev.a > 0.6 || /[.,!?]$/.test(prev.w))) flush(); cur.push(w); }); flush(); });
CAPS.forEach((c, i) => { const nx = CAPS[i + 1]; c.b = nx ? Math.min(nx.a, c.b + 0.3) : c.b + 0.6; });
function caption(c) { octx.save(); octx.font = '600 50px CapFont'; octx.textAlign = 'center'; octx.textBaseline = 'middle'; octx.lineJoin = 'round'; octx.lineWidth = 12; octx.strokeStyle = '#111'; octx.strokeText(c.t, 360, 1050); octx.fillStyle = '#ffe04a'; octx.fillText(c.t, 360, 1050); octx.restore(); }
function txt(s_, x, y, size, col, font = 'Russo', align = 'center') { octx.font = `${size}px ${font}`; octx.fillStyle = col; octx.textAlign = align; octx.textBaseline = 'middle'; octx.fillText(s_, x, y); }
function big(s_, y, size, col, a = 1) { if (a <= 0) return; octx.save(); octx.globalAlpha = Math.min(1, a); const sc = a < 1 ? 1 + (1 - a) * 0.35 : 1; octx.translate(360, y); octx.scale(sc, sc); octx.font = `${size}px Russo`; octx.textAlign = 'center'; octx.textBaseline = 'middle'; octx.lineJoin = 'round'; octx.lineWidth = size * 0.22; octx.strokeStyle = '#111'; octx.strokeText(s_, 0, 0); octx.fillStyle = col; octx.fillText(s_, 0, 0); octx.restore(); }
function card(text, y, a, col = '#ffd23a', size = 62) { if (a <= 0) return; octx.save(); octx.globalAlpha = Math.min(1, a); const sc = a < 1 ? 1.4 - 0.4 * a : 1; octx.translate(360, y); octx.rotate(-0.06); octx.scale(sc, sc); octx.font = size + 'px Russo'; octx.textAlign = 'center'; octx.textBaseline = 'middle'; octx.lineJoin = 'round';
  octx.lineWidth = size * 0.28; octx.strokeStyle = '#5a2a0a'; octx.strokeText(text, 0, 4); octx.lineWidth = size * 0.14; octx.strokeStyle = '#fff4d0'; octx.strokeText(text, 0, 0); octx.fillStyle = col; octx.fillText(text, 0, 0); octx.restore(); }
window.initFootball = async function () {
  await Promise.all(['600 44px CapFont', '44px Russo'].map(f => document.fonts.load(f)));
  GLOW = ctex(64, 64, (c, w, h) => { const gr = c.createRadialGradient(32, 32, 0, 32, 32, 32); gr.addColorStop(0, 'rgba(255,255,255,1)'); gr.addColorStop(0.3, 'rgba(255,255,255,0.5)'); gr.addColorStop(1, 'rgba(255,255,255,0)'); c.fillStyle = gr; c.fillRect(0, 0, w, h); });
  glc = document.createElement('canvas'); glc.width = RW; glc.height = RH;
  renderer = new T3.WebGLRenderer({ canvas: glc, antialias: true, preserveDrawingBuffer: true }); renderer.setPixelRatio(1); renderer.setSize(RW, RH, false); renderer.outputColorSpace = T3.SRGBColorSpace; renderer.toneMapping = T3.ACESFilmicToneMapping; renderer.toneMappingExposure = 1.0; renderer.shadowMap.enabled = true; renderer.shadowMap.type = T3.PCFSoftShadowMap;
  scene = new T3.Scene(); camera = new T3.PerspectiveCamera(62, RW / RH, 0.03, 2000); scene.add(camera);
  build(); out = document.getElementById('c'); octx = out.getContext('2d');
};
window.DURATION = TM.total;
window.renderFrame = function (T) { const loop = T >= E.loop; const ci = loop ? 0 : CLI(T); shot(T); renderer.render(scene, camera);
  octx.globalCompositeOperation = 'source-over'; octx.globalAlpha = 1; octx.filter = 'contrast(1.05) saturate(1.12)'; octx.drawImage(glc, 0, 0, W, H); octx.filter = 'none';
  const vg = octx.createRadialGradient(360, 640, 440, 360, 640, 900); vg.addColorStop(0, 'rgba(0,0,0,0)'); vg.addColorStop(1, 'rgba(0,0,0,0.3)'); octx.fillStyle = vg; octx.fillRect(0, 0, W, H);
  if (ci === 0 || loop) { card('NEVER UNDERESTIMATE', 300, loop ? 1 : prog(T, 0, 0.15), '#7ab0ff', 46); card('A BLUE LIGHT', 370, loop ? 1 : prog(T, 0.9, 1.1), '#3a8aff', 60); if (!loop && T > E.thirty - 0.1) card('30 YEARS + A NOBEL PRIZE', 460, prog(T, E.thirty - 0.1, E.thirty + 0.1), '#ffd23a', 36); }
  if (ci === 1) { if (T > E.y62 - 0.1) card('RED: 1962', 300, prog(T, E.y62 - 0.1, E.y62 + 0.1), '#ff5a5a', 52); if (T > E.green - 0.1) card('GREEN: NEXT', 370, prog(T, E.green - 0.1, E.green + 0.1), '#5aff7a', 52); if (T > E.but - 0.1) card('BLUE: ???', 440, prog(T, E.but - 0.1, E.but + 0.1), '#5a8aff', 52); }
  if (ci === 2) { card('GALLIUM NITRIDE', 300, prog(T, E.c2, E.c2 + 0.15), '#c8b8f0', 50); if (T > E.cracked - 0.1) card('CRACKED', 380, prog(T, E.cracked - 0.1, E.cracked + 0.1), '#ff5a3a', 60); }
  if (ci === 3) { if (T < E.eng - 0.1) card('BIG COMPANIES: GAVE UP', 300, prog(T, E.gave - 0.2, E.gave), '#ff8a5a', 40); else if (T < E.y93 - 0.1) card('ONE ENGINEER', 300, prog(T, E.eng - 0.1, E.eng + 0.1), '#ffd23a', 52); else card('1993', 300, prog(T, E.y93 - 0.1, E.y93 + 0.1), '#3a8aff', 90); }
  if (ci === 3 && T > E.glowed - 0.05) { octx.fillStyle = `rgba(40,100,255,${0.35 * (1 - prog(T, E.glowed, E.glowed + 0.6))})`; octx.fillRect(0, 0, W, H); }
  if (ci === 4) { if (T > E.white - 0.1 && T < E.bulbs - 0.1) card('= WHITE LIGHT', 300, prog(T, E.white - 0.1, E.white + 0.1), '#ffffff', 56); if (T > E.bulbs - 0.1) card('LED BULBS + SCREENS', 300, prog(T, E.bulbs - 0.1, E.bulbs + 0.1), '#ffd23a', 44); }
  if (ci === 5) { if (T < E.bonus - 0.1) card('NOBEL PRIZE', 300, prog(T, E.c5, E.c5 + 0.15), '#ffd23a', 60); else { card('HIS BONUS', 300, prog(T, E.bonus - 0.1, E.bonus + 0.1), '#ffffff', 56); if (T > E.about) card('ABOUT $180', 380, prog(T, E.about, E.about + 0.15), '#7aff7a', 60); } }
  const cap = CAPS.find(c => T >= c.a && T < c.b); if (cap && !loop) caption(cap); };
})();
