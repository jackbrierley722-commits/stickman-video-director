# Beat-synced edit of the user's own gameplay screen recordings, cut to the user's own audio clip (120 BPM).
# 4:3 output like the reference; subtitle strip cropped out; wanted-style stars (generic), punch-ins, flashes, grade.
import subprocess, glob, numpy as np
from PIL import Image, ImageDraw, ImageFont, ImageFilter
U = '/root/.claude/uploads/ae974540-b8b9-541e-a35b-6086da936f6f/'
W, H, FPS = 1440, 1080, 30
ORDER = ['fb5ebc69', '9a12f5e4', '0b347e31', 'eb278c0c', '89682db1', 'c90ee1e5', '4f679f97', '5f8f6014', 'aca562da', '0f1f0815', 'f25093c9', '4bc1920e', '2a53eeba']
CLIP = [glob.glob(U + o + '*')[0] for o in ORDER]
AUDIO = glob.glob(U + '565578f0*')[0]
B = lambda k: 0.79 + 0.5 * k  # beat grid
# (clip, source start, timeline start, timeline end)
SEG = [(0, 0.5, 0.0, B(2)), (3, 0.3, B(2), B(4)), (1, 0.6, B(4), B(6)), (2, 0.8, B(6), B(8)), (0, 3.5, B(8), B(10)), (4, 1.0, B(10), B(12)),
       (5, 0.5, B(12), B(13)), (4, 5.0, B(13), B(14)), (5, 2.5, B(14), B(16)), (6, 0.6, B(16), B(18)), (6, 1.6, B(18), B(20)),
       (7, 0.3, B(20), B(22)), (7, 2.5, B(22), B(23)), (7, 4.0, B(23), B(24)), (8, 0.4, B(24), B(26)), (9, 1.0, B(26), B(28)),
       (9, 4.0, B(28), B(29)), (9, 6.0, B(29), B(30)), (10, 0.4, B(30), B(32)), (9, 8.0, B(32), B(34)), (11, 0.4, B(34), B(36)),
       (12, 0.3, B(36), B(38)), (11, 1.6, B(38), B(40)), (9, 9.3, B(40), B(42))]
END0 = B(42); DUR = END0 + 2.5
STARS = [B(10), B(16), B(20), B(26), B(32), B(38)]  # a star gets added on each of these hits
FLASH = [B(16), B(20), B(26), B(38)]
SHAKE = [(B(16), B(20)), (B(26), B(27))]
TEXT = [('ONE LAST JOB', B(8), B(10)), ('NO WAY OUT', B(26), B(28))]
FONT = lambda s: ImageFont.truetype('/usr/share/fonts/opentype/inter/Inter-ExtraBold.otf', s)
def ease(x): x = min(1, max(0, x)); return x * x * (3 - 2 * x)
def frames(path, start, n):
    """Decode n frames of a clip at 30fps, cropped to a 4:3 window above the subtitle strip, scaled to W x H."""
    vf = 'fps=30,crop=iw*0.6:ih*0.82:iw*0.2:ih*0.02,scale=%d:%d:flags=lanczos' % (W, H)
    p = subprocess.run(['ffmpeg', '-loglevel', 'error', '-ss', str(start), '-i', path, '-frames:v', str(n), '-vf', vf, '-f', 'rawvideo', '-pix_fmt', 'rgb24', '-'], capture_output=True)
    a = np.frombuffer(p.stdout, np.uint8); k = len(a) // (W * H * 3); a = a[:k * W * H * 3].reshape(k, H, W, 3)
    if k < n: a = np.concatenate([a, np.repeat(a[-1:], n - k, 0)]) if k else np.zeros((n, H, W, 3), np.uint8)
    return a
def grade(img):
    a = img.astype(np.float32) / 255; m = a.mean()
    if m < 0.22: a = a ** (0.55 + 0.45 * m / 0.22)  # lift very dark night shots
    a = np.clip((a - 0.5) * 1.18 + 0.5, 0, 1)  # contrast
    lum = a.mean(2, keepdims=True); a = a + (0.5 - lum) * np.array([-0.04, 0.0, 0.05]) * 0.8  # teal shadows / warm highlights
    a = lum + (a - lum) * 1.12  # saturation
    return np.clip(a * 255, 0, 255).astype(np.uint8)
def star(d, cx, cy, r, fill, outline):
    pts = [(cx + (r if i % 2 == 0 else r * 0.45) * np.sin(i * np.pi / 5), cy - (r if i % 2 == 0 else r * 0.45) * np.cos(i * np.pi / 5)) for i in range(10)]
    d.polygon(pts, fill=fill, outline=outline, width=3)
VIG = None
def overlay(img, t):
    global VIG
    if VIG is None:
        yy, xx = np.mgrid[0:H, 0:W]; d = np.hypot((xx - W / 2) / (W / 2), (yy - H / 2) / (H / 2)); VIG = np.clip(1.15 - 0.45 * d ** 2, 0.45, 1)[..., None]
    a = (img.astype(np.float32) * VIG).astype(np.uint8); im = Image.fromarray(a).convert('RGBA'); d = ImageDraw.Draw(im)
    # wanted-style stars, top right (generic shapes)
    n = sum(1 for s in STARS if t >= s)
    for i in range(6):
        cx = W - 60 - (5 - i) * 62; cy = 58; lit = i < n; pop = 0
        if lit:
            st = STARS[i]; pop = max(0, 1 - (t - st) / 0.25); blink = int((t - st) * 8) % 2 == 0 and t - st < 1.0
            star(d, cx, cy, 24 + 10 * pop, (255, 255, 255, 255) if blink else (255, 230, 120, 255), (20, 20, 20, 255))
        else: star(d, cx, cy, 24, (40, 40, 40, 140), (200, 200, 200, 160))
    # text hits
    for txt, a0, a1 in TEXT:
        if a0 <= t < a1:
            k = ease((t - a0) / 0.18); f = FONT(int(118 * (1.25 - 0.25 * k)))
            tw = d.textlength(txt, font=f); x, y = (W - tw) / 2, H * 0.46
            jit = 6 if (t - a0) < 0.2 or int(t * 20) % 9 == 0 else 0
            d.text((x + jit, y), txt, font=f, fill=(255, 40, 40, int(170 * k)), stroke_width=0)
            d.text((x - jit, y), txt, font=f, fill=(40, 220, 255, int(170 * k)))
            d.text((x, y), txt, font=f, fill=(255, 255, 255, int(255 * k)), stroke_width=8, stroke_fill=(0, 0, 0, int(230 * k)))
    out = np.asarray(im.convert('RGB')).astype(np.float32)
    for fl in FLASH:
        if fl <= t < fl + 0.22: out = out + (255 - out) * (1 - (t - fl) / 0.22) * 0.85
    g = np.random.default_rng(int(t * 1000)).normal(0, 6, (H // 4, W // 4, 1)).repeat(4, 0).repeat(4, 1)  # grain
    return np.clip(out + g, 0, 255).astype(np.uint8)
def endcard(t):
    k = t - END0; im = Image.new('RGB', (W, H), (8, 8, 12)); d = ImageDraw.Draw(im)
    for i, (txt, sz, yy) in enumerate([('MADE BY', 70, H * 0.40), ('DECISION POINT', 120, H * 0.50)]):
        a = ease((k - 0.15 * i) / 0.25); f = FONT(sz); tw = d.textlength(txt, font=f); jit = 5 if int(t * 24) % 7 == 0 else 0
        col = tuple(int(c * a) for c in (255, 255, 255)); d.text(((W - tw) / 2 + jit, yy), txt, font=f, fill=col, stroke_width=4, stroke_fill=(0, 0, 0))
    return overlay(np.asarray(im), t)
enc = subprocess.Popen(['ffmpeg', '-y', '-loglevel', 'error', '-f', 'rawvideo', '-pix_fmt', 'rgb24', '-s', f'{W}x{H}', '-r', str(FPS), '-i', '-',
                        '-ss', '0', '-t', str(DUR), '-i', AUDIO, '-map', '0:v', '-map', '1:a', '-af', f'afade=t=out:st={DUR - 1.2}:d=1.2',
                        '-c:v', 'libx264', '-preset', 'medium', '-crf', '17', '-pix_fmt', 'yuv420p', '-c:a', 'aac', '-b:a', '192k', '-shortest', '-movflags', '+faststart', 'gameplay-edit.mp4'], stdin=subprocess.PIPE)
fi = 0
for (ci, s0, a, b) in SEG:
    n = int(round(b * FPS)) - int(round(a * FPS)); fr = frames(CLIP[ci], s0, n)
    for j in range(n):
        t = (fi) / FPS; img = fr[j]; lt = j / FPS
        z = 1.0 + 0.14 * (1 - ease(lt / 0.22)) + 0.04 * (j / max(1, n))  # punch-in on the cut, then slow push
        sx = sy = 0
        for s, e in SHAKE:
            if s <= t < e: amp = 18 * (1 - (t - s) / (e - s)); sx, sy = amp * np.sin(t * 90), amp * np.cos(t * 77)
        cw, ch = W / z, H / z; x0, y0 = (W - cw) / 2 + sx, (H - ch) / 2 + sy
        im = Image.fromarray(img).resize((W, H), Image.BILINEAR, box=(max(0, x0), max(0, y0), min(W, x0 + cw), min(H, y0 + ch)))
        enc.stdin.write(overlay(grade(np.asarray(im)), t).tobytes()); fi += 1
while fi / FPS < DUR:
    enc.stdin.write(endcard(fi / FPS).tobytes()); fi += 1
enc.stdin.close(); enc.wait(); print('done', fi, 'frames', round(DUR, 2), 's')
