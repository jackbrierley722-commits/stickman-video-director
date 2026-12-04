// ---------- captions only: small white, 2-3 words, mid-frame (house style) ----------
const TAGS = {};
const CAPS = []; CL.forEach((c0, ci) => { const who = TAGS[ci]; let cur = []; const flush = () => { if (cur.length) CAPS.push({ a: cur[0].a, b: cur[cur.length - 1].b, t: cur.map(w => w.w).join(' '), who }); cur = []; };
  c0.words.forEach(w0 => { const w = Object.assign({}, w0, { w: /^fucking$/i.test(w0.w) ? 'f***ing' : w0.w }); const prev = cur[cur.length - 1]; if (cur.length && (cur.length >= 3 || w.a - prev.b > 0.25 || w.a - prev.a > 0.6 || /[.,!?]$/.test(prev.w))) flush(); cur.push(w); }); flush(); });
CAPS.forEach((c, i) => { const nx = CAPS[i + 1]; c.b = nx ? Math.min(nx.a, c.b + 0.3) : c.b + 0.6; });
function caption(c) { octx.save(); octx.font = '600 46px CapFont'; octx.textAlign = 'center'; octx.textBaseline = 'middle'; octx.lineJoin = 'round'; octx.lineWidth = 9; octx.strokeStyle = 'rgba(0,0,0,0.9)'; if (c.who) { octx.font = '600 24px CapFont'; octx.strokeText(c.who[0], 360, 856); octx.fillStyle = c.who[1]; octx.fillText(c.who[0], 360, 856); octx.font = '600 46px CapFont'; } octx.strokeText(c.t, 360, 900); octx.fillStyle = c.who ? c.who[1] : '#ffffff'; octx.fillText(c.t, 360, 900); octx.restore(); }
function rules(T) { const k = ease(prog(T, E.c9 + 0.2, E.c9 + 0.45)); if (k <= 0) return; octx.save(); octx.globalAlpha = k; octx.fillStyle = 'rgba(250,246,236,0.97)'; octx.beginPath(); octx.roundRect(120, 190, 480, 230, 20); octx.fill(); octx.strokeStyle = '#111'; octx.lineWidth = 6; octx.stroke(); octx.fillStyle = '#111'; octx.font = '40px Russo'; octx.textAlign = 'center'; octx.textBaseline = 'middle'; octx.fillText('THE RULES', 360, 235);
  octx.font = '600 30px CapFont'; octx.textAlign = 'left'; octx.fillStyle = '#c82a2a'; octx.fillText('✗  your leg touches his', 160, 300); if (T > AT(9, 'your') - 0.1) { octx.fillStyle = '#2a9a4a'; octx.fillText('✓  his hand on your thigh', 160, 360); } octx.restore(); }
function big(s_, y, size, col, a = 1, shake = 0) { if (a <= 0) return; octx.save(); octx.globalAlpha = Math.min(1, a); const sc = a < 1 ? 1 + (1 - a) * 0.4 : 1; octx.translate(360 + shake * (Math.random() - 0.5) * 10, y + shake * (Math.random() - 0.5) * 10); octx.scale(sc, sc); octx.font = `${size}px Russo`; octx.textAlign = 'center'; octx.textBaseline = 'middle'; octx.lineJoin = 'round'; octx.lineWidth = size * 0.22; octx.strokeStyle = '#111'; octx.strokeText(s_, 0, 0); octx.fillStyle = col; octx.fillText(s_, 0, 0); octx.restore(); }
function ring(T, wp) { const v = wp.clone().project(camera); const x = (v.x + 1) / 2 * W, y = (1 - v.y) / 2 * H; const r = 70 + 8 * S(T * 8); octx.save(); octx.strokeStyle = '#ff3a3a'; octx.lineWidth = 7; octx.beginPath(); octx.arc(x, y, r, 0, PI * 2); octx.stroke(); octx.restore(); }
function rr(x, y, w, h, r, fill) { octx.fillStyle = fill; octx.beginPath(); octx.roundRect(x, y, w, h, r); octx.fill(); }
function chat(T, ci) { const show = ci === 0 ? prog(T, 0.15, 0.45) : ci === 5 ? prog(T, E.buzz, E.buzz + 0.3) : ci === 6 ? prog(T, E.voice - 0.2, E.voice + 0.1) : 1; if (show <= 0) return; octx.save(); octx.globalAlpha = show; if (ci >= 6) { octx.translate(330, 420); octx.scale(0.62, 0.62); octx.translate(-170, -330); } const x = 170, y = 330 + (1 - show) * 60, w = 380, h = 560;
  rr(x - 12, y - 12, w + 24, h + 24, 46, '#141418'); rr(x, y, w, h, 36, '#ece5dd'); rr(x, y, w, 96, 36, '#1f6a5a'); octx.fillRect(x, y + 50, w, 46);
  octx.fillStyle = '#d8e0dc'; octx.beginPath(); octx.arc(x + 46, y + 48, 24, 0, 7); octx.fill(); octx.fillStyle = '#fff'; octx.font = '600 28px CapFont'; octx.textAlign = 'left'; octx.textBaseline = 'middle'; octx.fillText('the boys', x + 84, y + 34);
  const members = ci >= 5 && (ci > 5 || T > E.joined - 0.1) ? '2 members' : '1 member'; octx.font = '20px CapFont'; octx.fillStyle = '#cfe8e0'; octx.fillText(members, x + 84, y + 66);
  const msg = (txt, yy, mine, a = 1) => { octx.globalAlpha = show * a; octx.font = '24px CapFont'; const tw = octx.measureText(txt).width + 36; rr(mine ? x + w - tw - 16 : x + 16, yy, tw, 50, 14, mine ? '#d9fdd3' : '#ffffff'); octx.fillStyle = '#1a1a1a'; octx.fillText(txt, (mine ? x + w - tw - 16 : x + 16) + 18, yy + 26); octx.globalAlpha = show; };
  msg('lads?', y + 130, true); msg('hello??', y + 196, true); msg('anyone up for footy', y + 262, true, ci === 0 ? prog(T, 2.2, 2.5) : 1);
  if (ci >= 5 && (ci > 5 || T > E.joined - 0.1)) { rr(x + 90, y + 340, 200, 38, 12, '#fdf3c8'); octx.font = '20px CapFont'; octx.fillStyle = '#5a5030'; octx.textAlign = 'center'; octx.fillText('Grandad joined', x + 190, y + 360); octx.textAlign = 'left'; }
  if (ci >= 6 && (ci > 6 || T > E.voice - 0.1)) { rr(x + 16, y + 400, 270, 64, 16, '#ffffff'); octx.fillStyle = '#1f6a5a'; octx.beginPath(); octx.moveTo(x + 40, y + 416); octx.lineTo(x + 40, y + 448); octx.lineTo(x + 64, y + 432); octx.fill();
    for (let i = 0; i < 26; i++) { const hh = 6 + 18 * Math.abs(Math.sin(i * 1.7)); octx.fillRect(x + 78 + i * 6, y + 432 - hh / 2, 3, hh); } octx.fillStyle = '#6a6a6a'; octx.font = '18px CapFont'; octx.fillText('4:47', x + 238, y + 452); octx.fillStyle = '#1f6a5a'; octx.font = '600 16px CapFont'; octx.fillText('Grandad', x + 30, y + 394 + 0); }
  octx.restore(); }
function book(T) { const a = prog(T, E.c1 + 0.6, E.c1 + 0.9); octx.save(); octx.globalAlpha = a; octx.translate(360, 560); octx.rotate(-0.04); rr(-190, -250, 380, 500, 10, '#fbf7ea'); octx.fillStyle = '#c83a3a'; octx.fillRect(-190, -250, 380, 64);
  octx.fillStyle = '#fff'; octx.font = '30px Russo'; octx.textAlign = 'center'; octx.textBaseline = 'middle'; octx.fillText('APPOINTMENTS', 0, -218); octx.textAlign = 'left'; octx.font = '26px CapFont';
  ['9:00', '9:30', '10:00', '10:30', '11:00', '11:30', '12:00', '12:30'].forEach((tm, i) => { const yy = -160 + i * 50; octx.strokeStyle = '#d8d0b8'; octx.beginPath(); octx.moveTo(-170, yy + 22); octx.lineTo(170, yy + 22); octx.stroke(); octx.fillStyle = '#6a6a6a'; octx.fillText(tm, -165, yy); if (T > E.yours - 0.3 + i * 0.06) { octx.fillStyle = '#1a3a8a'; octx.font = 'italic 28px CapFont'; octx.fillText('You', -40, yy); octx.font = '26px CapFont'; } }); octx.restore(); }
window.initFootball = async function () {
  await Promise.all(['600 44px CapFont', '44px Russo'].map(f => document.fonts.load(f)));
  GLOW = ctex(64, 64, (c, w, h) => { const gr = c.createRadialGradient(32, 32, 0, 32, 32, 32); gr.addColorStop(0, 'rgba(255,255,255,1)'); gr.addColorStop(0.3, 'rgba(255,255,255,0.5)'); gr.addColorStop(1, 'rgba(255,255,255,0)'); c.fillStyle = gr; c.fillRect(0, 0, w, h); });
  glc = document.createElement('canvas'); glc.width = RW; glc.height = RH;
  renderer = new T3.WebGLRenderer({ canvas: glc, antialias: true, preserveDrawingBuffer: true }); renderer.setPixelRatio(1); renderer.setSize(RW, RH, false); renderer.outputColorSpace = T3.SRGBColorSpace; renderer.toneMapping = T3.ACESFilmicToneMapping; renderer.toneMappingExposure = 1.15; renderer.shadowMap.enabled = true; renderer.shadowMap.type = T3.PCFSoftShadowMap;
  scene = new T3.Scene(); scene.background = new T3.Color('#c8c0a8'); camera = new T3.PerspectiveCamera(60, RW / RH, 0.03, 200); scene.add(camera);
  build(); out = document.getElementById('c'); octx = out.getContext('2d');
};
window.DURATION = TM.total;
window.renderFrame = function (T) { const loop = T >= E.loop; const ci = loop ? 0 : CLI(T); shot(T); renderer.render(scene, camera);
  octx.imageSmoothingEnabled = true; octx.globalCompositeOperation = 'source-over'; octx.globalAlpha = 1; octx.filter = 'contrast(1.06) saturate(0.92)'; octx.drawImage(glc, 0, 0, W, H); octx.filter = 'none'; octx.imageSmoothingEnabled = true;
  const vg = octx.createRadialGradient(360, 640, 420, 360, 640, 900); vg.addColorStop(0, 'rgba(0,0,0,0)'); vg.addColorStop(1, 'rgba(0,0,0,0.32)'); octx.fillStyle = vg; octx.fillRect(0, 0, W, H);
  if (ci === 0 || ci === 5 || ci === 6 || ci === 7) chat(T, ci);
  if (ci === 1 && T > E.c1 + 0.6) book(T);
  if (ci === 7) big("COMMENT WHAT YOU'D DO FIRST", 330, 36, '#fff', prog(T, E.c7, E.c7 + 0.2));
  const cap = CAPS.find(c => T >= c.a && T < c.b); if (cap && !loop) caption(cap); };
})();
