# Blue LED: SFX + curious synth music bed (original, generated here), under the narration
import json, numpy as np, soundfile as sf
SR = 44100; TM = json.load(open('timing.json')); CL = TM['clips']; D = TM['total']; N = int(SR * D); t = np.arange(N) / SR; rng = np.random.default_rng(8)
def wt(ci, word, n=0):
    k = 0
    for w in CL[ci]['words']:
        if ''.join(ch for ch in w['w'].lower() if ch.isalnum() or ch == "'") == word:
            if k == n: return w['a']
            k += 1
    return CL[ci]['start']
def ma(x, k): c = np.cumsum(np.insert(x, 0, 0)); y = (c[k:] - c[:-k]) / k; return np.concatenate([y, np.full(k - 1, y[-1])])
out = np.zeros(N)
def add(at, y, g=1.0):
    i = int(at * SR)
    if 0 <= i < N: out[i:i + len(y)] += g * y[:N - i]
def env(n, a=0.005, d=4.0): x = np.arange(n) / SR; e = np.exp(-x * d); k = max(1, int(a * SR)); e[:k] *= np.linspace(0, 1, k); return e
def tone(at, dur, f, amp, d=6): n = int(dur * SR); x = np.arange(n) / SR; add(at, np.sin(2 * np.pi * f * x) * env(n, 0.002, d) * amp)
def thump(at, amp=0.5, f=50, d=18): n = int(0.35 * SR); x = np.arange(n) / SR; add(at, amp * np.sin(2 * np.pi * f * x * (1 - 0.3 * x)) * np.exp(-x * d))
def nz(dur, k=1): return ma(rng.normal(0, 1, int(dur * SR)), k)
def buzz(at): n = int(0.35 * SR); x = np.arange(n) / SR; add(at, np.sign(np.sin(2 * np.pi * 140 * x)) * env(n, 0.005, 6) * 0.04)
def chime(at): [tone(at + k * 0.08, 0.6, f, 0.04, 5) for k, f in enumerate([784, 988, 1319])]
def boing(at): n = int(0.35 * SR); x = np.arange(n) / SR; add(at, np.sin(2 * np.pi * np.cumsum(300 + 400 * np.exp(-x * 9) * (1 + 0.3 * np.sin(x * 80))) / SR) * env(n, 0.002, 7) * 0.05)
def whoosh(at, amp=0.08, dur=0.4): n = int(dur * SR); x = np.arange(n) / SR; add(at, (nz(dur, 4) - nz(dur, 30)) * np.sin(np.pi * x / dur) ** 2 * amp)
def blip(at, f): tone(at, 0.25, f, 0.04, 9); tone(at, 0.12, f * 2, 0.015, 14)
out += np.sin(2 * np.pi * 100 * t) * 0.004 + (ma(rng.normal(0, 1, N), 80)) * 0.03  # lab hum
blip(0.3, 660)
blip(wt(1, '1962'), 440); blip(wt(1, 'green'), 554); tone(wt(1, 'but') + 0.2, 0.5, 220, 0.03, 5)  # red on, green on, blue: nothing
ga = wt(1, 'gallium'); [tone(ga + k * 0.06, 0.3, 1800 + 300 * k, 0.008, 10) for k in range(8)]  # crystal grows
ck = wt(2, 'cracked'); n = int(0.35 * SR); add(ck, nz(0.35, 1) * env(n, 0.001, 12) * 0.12); thump(ck, 0.4, 90, 20)
gv = wt(3, 'gave'); [thump(gv - 0.1 + k * 0.12, 0.12, 160, 40) for k in range(6)]  # office lights clunk off
rb = wt(3, 'rebuilt'); [thump(rb + k * 0.25, 0.2, 300, 45) for k in range(6)]  # wrench clanks
gl = wt(3, 'glowed'); n = int((gl - rb) * SR); x = np.arange(n) / SR; add(rb, np.sin(2 * np.pi * np.cumsum(80 + 260 * x / x[-1]) / SR) * 0.03 * np.clip(x, 0, 1))  # machine winds up
whoosh(gl - 0.2, 0.1, 0.6); [tone(gl + k * 0.03, 2.2, f, 0.03, 1.3) for k, f in enumerate([523, 659, 784, 1047])]  # blue!
wh = wt(4, 'white'); [tone(wh - 0.3 + k * 0.1, 1.6, f, 0.025, 1.5) for k, f in enumerate([392, 494, 587, 784])]
tone(wt(4, 'led'), 0.4, 1320, 0.02, 8); tone(wt(4, 'phone'), 0.4, 1568, 0.02, 8)
tone(CL[5]['start'] + 0.2, 1.4, 1760, 0.03, 2.5); tone(CL[5]['start'] + 0.25, 1.4, 2637, 0.015, 2.5)  # medal ding
bo = wt(5, 'bonus'); n = int(0.4 * SR); add(bo, (nz(0.4, 2) - nz(0.4, 8)) * np.hanning(n) * 0.05)  # envelope
ab = wt(5, 'about'); [add(ab + 0.3 + k * 0.4, np.sign(np.sin(2 * np.pi * np.cumsum(np.linspace(f, f * (0.92 if k < 3 else 0.8), int((0.35 if k < 3 else 1.0) * SR))) / SR)) * env(int((0.35 if k < 3 else 1.0) * SR), 0.01, 2.5) * 0.02) for k, f in enumerate([392, 370, 349, 330])]  # sad trombone
# music: curious synth arpeggio over a soft pad (original)
mf = lambda m: 440 * 2 ** ((m - 69) / 12); mus = np.zeros(N); beat = 60 / 100; chords = [[57, 60, 64, 69], [53, 57, 60, 65], [55, 59, 62, 67], [52, 55, 59, 64]]
for k, tb in enumerate(np.arange(0, D, beat / 2)):
    ch = chords[(k // 8) % 4]; m = ch[k % 4] + 12; i0 = int(tb * SR); n = min(N - i0, int(0.35 * SR)); xx = np.arange(n) / SR
    mus[i0:i0 + n] += np.sin(2 * np.pi * mf(m) * xx) * np.exp(-xx * 8) * 0.07 + np.sign(np.sin(2 * np.pi * mf(m) * xx)) * np.exp(-xx * 14) * 0.01
mus += sum(np.sin(2 * np.pi * mf(m) * t) for m in [45, 52]) * 0.02
mus *= np.interp(t, [0, 0.6, D - 1.2, D], [0, 1, 1, 0])
vo, vsr = sf.read('vo.wav')
if vo.ndim > 1: vo = vo.mean(1)
vo = np.interp(np.arange(N) / SR, np.arange(len(vo)) / vsr, vo, right=0)
e = ma(np.abs(vo), 4000); duck = 1 - 0.55 * np.clip(e / (e.max() * 0.25), 0, 1); pk = lambda y: np.percentile(np.abs(y), 99.9)
bus = out * duck; bus *= min(1, 0.5 * pk(vo * 1.6) / pk(bus)); mus *= 0.1 * pk(vo * 1.6) / max(pk(mus), 1e-9); mus *= duck
mix = np.tanh((bus + mus + vo * 1.6) * 1.05) * 0.9; mix *= np.interp(t, [0, 0.02, D - 0.03, D], [0, 1, 1, 0])
sf.write('mix.wav', np.stack([mix, mix], 1), SR, subtype='PCM_16'); print('mix ok', round(D, 2))
