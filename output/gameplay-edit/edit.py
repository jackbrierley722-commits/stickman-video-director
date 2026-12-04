# v2: beat-synced edit of the user's own gameplay clips, cut to the user's audio clip (120 BPM). 4:3 like the reference.
# No text. Glowing white stars filling right-to-left (ends on 5), centre wanted-level popup with clicks, a blur-dissolve into a
# cartoon look and back, cinematic bars sliding in, smooth whip / zoom / light-leak transitions, speed ramps, sparse SFX.
import subprocess, glob, os, numpy as np
from PIL import Image, ImageDraw, ImageFilter, ImageEnhance
U = '/root/.claude/uploads/ae974540-b8b9-541e-a35b-6086da936f6f/'
W, H, FPS, SR = 1440, 1080, 30, 44100
ORDER = ['fb5ebc69', '9a12f5e4', '0b347e31', 'eb278c0c', '89682db1', 'c90ee1e5', '4f679f97', '5f8f6014', 'aca562da', '0f1f0815', 'f25093c9', '4bc1920e', '2a53eeba']
CLIP = [glob.glob(U + o + '*')[0] for o in ORDER]
AUDIO = glob.glob(U + '565578f0*')[0]
B = lambda k: 0.79 + 0.5 * k
# (clip, src start, t0, t1, transition INTO this segment, speed ramp, cartoon)
SEG = [(0, 0.5, 0.0, B(2), None, 0, 0), (3, 0.3, B(2), B(4), 'whip', 0, 0), (1, 0.6, B(4), B(6), 'cut', 0, 0), (2, 0.8, B(6), B(8), 'zoom', 1, 0),
       (0, 3.5, B(8), B(10), 'whip', 0, 0), (4, 1.0, B(10), B(12), 'leak', 0, 0), (5, 0.5, B(12), B(13), 'cut', 0, 0), (4, 5.0, B(13), B(14), 'cut', 0, 0),
       (5, 2.5, B(14), B(16), 'whip', 0, 0), (6, 0.6, B(16), B(18), 'flash', 0, 0), (6, 1.6, B(18), B(20), 'cut', 0, 0),
       (0, 2.3, B(20), B(22), 'toon', 0, 1), (7, 2.5, B(22), B(23), 'zoom', 0, 0), (7, 4.0, B(23), B(24), 'cut', 1, 0), (8, 0.4, B(24), B(26), 'whip', 0, 0),
       (9, 1.0, B(26), B(28), 'flash', 0, 0), (9, 4.0, B(28), B(29), 'cut', 0, 0), (9, 6.0, B(29), B(30), 'cut', 0, 0), (10, 0.4, B(30), B(32), 'zoom', 1, 0),
       (9, 8.0, B(32), B(34), 'whip', 0, 0), (11, 0.4, B(34), B(36), 'leak', 0, 0), (12, 0.3, B(36), B(38), 'flash', 0, 0), (11, 1.6, B(38), B(40), 'whip', 1, 0),
       (9, 9.3, B(40), B(43), 'zoom', 0, 0)]
DUR = B(43)
STARS = [B(10), B(16), B(20), B(26), B(32)]          # HUD stars, filled right to left, ends on 5
POP = [B(20) + 0.35 + 0.25 * k for k in range(3)]    # centre wanted popup over the cartoon shot, one click per star
POP_END = B(22) - 0.1
BARS = [(B(10), B(16)), (B(20), B(24)), (B(38), DUR + 1)]
SIREN = [(B(20) - 0.3, B(26)), (B(32), B(38))]
BOOM = [B(16), B(36)]
X = 6  # extra frames decoded past each segment, used to blend transitions
def ease(x): x = min(1, max(0, x)); return x * x * (3 - 2 * x)
DURS = {}
def frames(path, start, n):
    if path not in DURS: DURS[path] = float(subprocess.run(['ffprobe', '-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', path], capture_output=True, text=True).stdout)
    start = max(0, min(start, DURS[path] - 0.65 - n / FPS))  # the last ~0.5s of each screen recording shows the phone's control centre
    vf = 'fps=30,crop=iw*0.6:ih*0.82:iw*0.2:ih*0.02,scale=%d:%d:flags=lanczos' % (W, H)
    p = subprocess.run(['ffmpeg', '-loglevel', 'error', '-ss', str(start), '-i', path, '-frames:v', str(n), '-vf', vf, '-f', 'rawvideo', '-pix_fmt', 'rgb24', '-'], capture_output=True)
    a = np.frombuffer(p.stdout, np.uint8); k = len(a) // (W * H * 3); a = a[:k * W * H * 3].reshape(k, H, W, 3)
    if k < n: a = np.concatenate([a, np.repeat(a[-1:], n - k, 0)]) if k else np.zeros((n, H, W, 3), np.uint8)
    return a
def grade(a):
    a = a.astype(np.float32) / 255; m = a.mean()
    if m < 0.22: a = a ** (0.55 + 0.45 * m / 0.22)
    a = np.clip((a - 0.5) * 1.18 + 0.5, 0, 1); lum = a.mean(2, keepdims=True)
    a = a + (0.5 - lum) * np.array([-0.04, 0.0, 0.05]) * 0.8; a = lum + (a - lum) * 1.12
    return np.clip(a * 255, 0, 255)
def cartoon(img):
    """Cel / comic look: smoothed colour, luminance quantised into soft bands, ink outlines, dusk-pink grade."""
    im = Image.fromarray(img).resize((480, 360), Image.BILINEAR)
    for _ in range(3): im = im.filter(ImageFilter.MedianFilter(5))
    a = np.asarray(im.resize((W, H), Image.BICUBIC).filter(ImageFilter.GaussianBlur(2))).astype(np.float32) / 255
    L = a.mean(2, keepdims=True) + 1e-3; Lb = np.clip(L * 1.5, 0, 1)
    q = np.floor(Lb * 5) / 5; fr = Lb * 5 - np.floor(Lb * 5); Lq = q + 0.2 * np.clip((fr - 0.8) / 0.2, 0, 1) + 0.12
    c = np.clip(a / L * Lq, 0, 1.2); lum = c.mean(2, keepdims=True); c = lum + (c - lum) * 1.5 * np.clip(L * 5 - 0.15, 0, 1)
    c = c * (0.85 + 0.15 * lum) + np.array([0.32, 0.12, 0.42]) * (1 - lum) * 0.35 + np.array([0.12, 0.04, -0.06]) * lum
    g = Image.fromarray(img).convert('L').resize((720, 540)).filter(ImageFilter.GaussianBlur(2.0))
    e = np.asarray(g.filter(ImageFilter.FIND_EDGES)).astype(np.float32)
    ink = np.asarray(Image.fromarray((np.clip((e - 8) / 10, 0, 1) * 255).astype(np.uint8)).filter(ImageFilter.MaxFilter(3)).resize((W, H), Image.BICUBIC)).astype(np.float32)[..., None] / 255
    return np.clip(c * (1 - 0.92 * ink), 0, 1) * 255
def mblur(a, k):  # horizontal motion blur
    k = int(k)
    if k < 2: return a
    c = np.cumsum(np.pad(a, ((0, 0), (k, k), (0, 0)), mode='edge'), 1); return (c[:, 2 * k:2 * k + W] - c[:, :W]) / (2 * k)
def zblur(a, s):  # radial zoom blur
    if s < 0.01: return a
    im = Image.fromarray(np.clip(a, 0, 255).astype(np.uint8)); acc = a.copy()
    for i in range(1, 6):
        z = 1 + s * i / 5; cw, ch = W / z, H / z; acc += np.asarray(im.resize((W, H), Image.BILINEAR, box=((W - cw) / 2, (H - ch) / 2, (W + cw) / 2, (H + ch) / 2)))
    return acc / 6
def gblur(a, r): return np.asarray(Image.fromarray(np.clip(a, 0, 255).astype(np.uint8)).filter(ImageFilter.GaussianBlur(r))).astype(np.float32) if r > 0.3 else a
def star_pts(cx, cy, r): return [(cx + (r if i % 2 == 0 else r * 0.42) * np.sin(i * np.pi / 5), cy - (r if i % 2 == 0 else r * 0.42) * np.cos(i * np.pi / 5)) for i in range(10)]
YY, XX = np.mgrid[0:H, 0:W]
VIG = np.clip(1.15 - 0.45 * np.hypot((XX - W / 2) / (W / 2), (YY - H / 2) / (H / 2)) ** 2, 0.45, 1)[..., None]
TOPG = np.clip(1 - YY / (H * 0.16), 0, 1)[..., None] ** 1.6
LEAK = np.clip(1 - np.hypot((XX - W * 0.15) / (W * 0.7), (YY - H * 0.5) / (H * 0.9)), 0, 1)[..., None]
def hud(out, t):
    n = sum(1 for s in STARS if t >= s)
    if n >= 2:  # police light glow on the top edge, red/blue alternating with the beat
        ph = int((t - 0.79) * 4) % 2; col = np.array([255, 30, 40]) if ph == 0 else np.array([40, 70, 255])
        out = out + (col - out) * TOPG * (0.22 + 0.06 * min(n, 5))
    lay = Image.new('RGBA', (W, H), (0, 0, 0, 0)); d = ImageDraw.Draw(lay); glow = Image.new('L', (W, H), 0); g = ImageDraw.Draw(glow)
    for slot in range(6):  # slot 0 = rightmost; stars fill from the right
        cx, cy = W - 52 - slot * 58, 50
        if slot < n:
            st = STARS[slot]; pop = max(0, 1 - (t - st) / 0.2); flick = (t - st) < 0.8 and int((t - st) * 10) % 2 == 1
            r = 23 + 12 * pop; d.polygon(star_pts(cx, cy, r), fill=(255, 255, 255, 140 if flick else 255))
            g.polygon(star_pts(cx, cy, r * 1.25), fill=255 if not flick else 120)
        else:
            d.polygon(star_pts(cx, cy, 23), fill=(255, 255, 255, 45))
    if POP[0] - 0.05 <= t < POP_END + 0.25:  # centre wanted-level popup (stars only)
        fade = 1 - ease((t - POP_END) / 0.25)
        for i, pt in enumerate(POP):
            if t < pt: continue
            cx = W / 2 + (i - 1) * 150; cy = H * 0.42; pop = max(0, 1 - (t - pt) / 0.15); r = 58 * (1 + 0.5 * pop)
            d.polygon(star_pts(cx, cy, r), fill=(255, 255, 255, int(255 * fade))); g.polygon(star_pts(cx, cy, r * 1.3), fill=int(255 * fade))
    gl = np.asarray(glow.filter(ImageFilter.GaussianBlur(10))).astype(np.float32)[..., None] / 255
    out = out + (255 - out) * gl * 0.85
    la = np.asarray(lay).astype(np.float32); al = la[..., 3:] / 255
    return out * (1 - al) + la[..., :3] * al
def finish(out, t, fx):
    out = out * VIG
    for a0, a1 in BARS:  # cinematic bars slide in / out
        k = ease((t - a0) / 0.35) * (1 - ease((t - a1) / 0.35)) if t >= a0 else 0
        if k > 0: bh = int(H * 0.11 * k); out[:bh] = 0; out[H - bh:] = 0
    out = hud(out, t)
    kind, u = fx
    if kind == 'flash': out = out + (255 - out) * (1 - u) ** 2 * 0.9
    if kind == 'leak': out = out + (np.array([255, 150, 60]) - out * 0.3) * LEAK * np.sin(np.pi * min(1, u)) * 0.7
    if t > DUR - 0.5: out = out * max(0, (DUR - t) / 0.5)
    g = np.random.default_rng(int(t * 1000)).normal(0, 6, (H // 4, W // 4, 1)).repeat(4, 0).repeat(4, 1)
    return np.clip(out + g, 0, 255).astype(np.uint8)
def zoomcrop(a, z, sx=0, sy=0):
    if abs(z - 1) < 1e-3 and not sx and not sy: return a
    cw, ch = W / z, H / z; x0, y0 = (W - cw) / 2 + sx, (H - ch) / 2 + sy
    return np.asarray(Image.fromarray(np.clip(a, 0, 255).astype(np.uint8)).resize((W, H), Image.BILINEAR, box=(max(0, x0), max(0, y0), min(W, x0 + cw), min(H, y0 + ch)))).astype(np.float32)
# ---------- video ----------
tmpv = 'video_tmp.mp4'
enc = subprocess.Popen(['ffmpeg', '-y', '-loglevel', 'error', '-f', 'rawvideo', '-pix_fmt', 'rgb24', '-s', f'{W}x{H}', '-r', str(FPS), '-i', '-',
                        '-c:v', 'libx264', '-preset', 'medium', '-crf', '17', '-pix_fmt', 'yuv420p', tmpv], stdin=subprocess.PIPE)
prev_ext = None; fi = 0; T = 4  # transition length in frames
for si, (ci, s0, a, b, tin, ramp, toon) in enumerate(SEG):
    n = int(round(b * FPS)) - int(round(a * FPS)); nsrc = int(n * 1.35) if ramp else n
    raw = frames(CLIP[ci], s0, nsrc + X)
    idx = (np.arange(n) / n) ** 0.62 * nsrc if ramp else np.arange(n)  # speed ramp: fast in, slow out
    ext = raw[nsrc:nsrc + X]
    tout = SEG[si + 1][4] if si + 1 < len(SEG) else None
    for j in range(n):
        t = fi / FPS; img = grade(raw[int(idx[j])])
        if toon: img = cartoon(img.astype(np.uint8))
        fx = (None, 1)
        if tin in ('whip', 'zoom') and j < T and prev_ext is not None:  # blend from the previous shot's continuation
            w = (j + 1) / (T + 1); img = grade(prev_ext[j]) * (1 - w) + img * w
            img = mblur(img, 60 * (1 - j / T)) if tin == 'whip' else zblur(img, 0.25 * (1 - j / T))
        if tin == 'toon' and j < 10 and prev_ext is not None:  # blur-dissolve from the real shot into the cartoon look
            w = ease((j + 1) / 10); pj = min(j, X - 1); img = gblur(grade(prev_ext[pj]) * (1 - w) + img * w, 12 * (1 - w))
        if tin == 'flash' and j < 9: fx = ('flash', j / 9)
        if tin == 'leak' and j < 14: fx = ('leak', j / 14)
        if tout in ('whip', 'zoom') and j >= n - T:  # blur ramps up into the next cut
            k = (j - (n - T) + 1) / T; img = mblur(img, 60 * k) if tout == 'whip' else zblur(img, 0.25 * k)
        if tout == 'toon' and j >= n - 8: img = gblur(img, 12 * (j - (n - 8) + 1) / 8)
        lt = j / FPS; z = 1.0 + 0.035 * (j / n)
        if tin in ('cut', 'flash', 'leak'): z += 0.12 * (1 - ease(lt / 0.22))
        sx = sy = 0
        if tin == 'flash' and lt < 0.6: amp = 16 * (1 - lt / 0.6); sx, sy = amp * np.sin(t * 90), amp * np.cos(t * 77)
        img = zoomcrop(img, z, sx, sy)
        enc.stdin.write(finish(img, t, fx).tobytes()); fi += 1
    prev_ext = ext
enc.stdin.close(); enc.wait()
# ---------- audio: user's track + sparse SFX ----------
p = subprocess.run(['ffmpeg', '-loglevel', 'error', '-i', AUDIO, '-vn', '-ac', '2', '-ar', str(SR), '-f', 'f32le', '-'], capture_output=True)
mus = np.frombuffer(p.stdout, np.float32).reshape(-1, 2).astype(np.float64); N = int(DUR * SR)
mus = mus[:N] if len(mus) >= N else np.pad(mus, ((0, N - len(mus)), (0, 0)))
sfx = np.zeros((N, 2)); rng = np.random.default_rng(5); tt = np.arange(N) / SR
def add(at, y, g=1.0):
    i = int(at * SR)
    if i >= N: return
    y = y[:N - i] * g; sfx[i:i + len(y)] += y[:, None]
def lp(x, k): c = np.cumsum(np.insert(x, 0, 0)); y = (c[k:] - c[:-k]) / k; return np.concatenate([y, np.zeros(k - 1)])
def click(at, g):
    n = int(0.09 * SR); x = np.arange(n) / SR
    add(at, np.sin(2 * np.pi * 2400 * x) * np.exp(-x * 90) * 0.6 + rng.normal(0, 1, n) * np.exp(-x * 160) * 0.35 + np.sin(2 * np.pi * 120 * x) * np.exp(-x * 40) * 0.5, g)
for s in STARS: click(s, 0.4)
for s in POP: click(s, 0.55)
for at, g in zip(BOOM, [0.55, 0.35]):  # explosion: low thump + rumble
    n = int(2.2 * SR); x = np.arange(n) / SR
    add(at, np.sin(2 * np.pi * 48 * x * (1 - 0.25 * x)) * np.exp(-x * 4) * 0.9 + lp(rng.normal(0, 1, n), 30) * 6 * np.exp(-x * 2.2) * 0.35, g)
for a0, a1 in SIREN:  # distant wailing siren, slowly panning
    i0, i1 = int(a0 * SR), min(N, int(a1 * SR)); x = np.arange(i1 - i0) / SR
    f = 950 + 380 * np.sin(2 * np.pi * x / 1.6); ph = 2 * np.pi * np.cumsum(f) / SR
    y = (np.sin(ph) + 0.3 * np.sin(2 * ph)) * np.interp(x, [0, 0.6, x[-1] - 0.6, x[-1]], [0, 1, 1, 0]) * 0.07
    pan = 0.6 * np.sin(2 * np.pi * x / 5); sfx[i0:i1, 0] += y * (1 - pan); sfx[i0:i1, 1] += y * (1 + pan)
for sg in SEG:  # soft whooshes on the smooth transitions
    if sg[4] in ('whip', 'zoom', 'toon'):
        n = int(0.35 * SR); x = np.arange(n) / SR; add(sg[2] - 0.2, (lp(rng.normal(0, 1, n), 4) - lp(rng.normal(0, 1, n), 25)) * np.sin(np.pi * x / 0.35) ** 2, 0.12)
mix = mus + sfx; mix *= np.interp(tt, [0, DUR - 1.0, DUR], [1, 1, 0])[:, None]; mix = np.tanh(mix) * 0.98
mix.astype(np.float32).tofile('mix.f32')
subprocess.run(['ffmpeg', '-y', '-loglevel', 'error', '-i', tmpv, '-f', 'f32le', '-ar', str(SR), '-ac', '2', '-i', 'mix.f32', '-map', '0:v', '-map', '1:a',
                '-c:v', 'copy', '-c:a', 'aac', '-b:a', '192k', '-shortest', '-movflags', '+faststart', 'gameplay-edit.mp4'], check=True)
os.remove(tmpv); os.remove('mix.f32'); print('done', fi, 'frames', round(DUR, 2), 's')
