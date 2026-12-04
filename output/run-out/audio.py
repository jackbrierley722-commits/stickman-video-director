# Can you run out?: SFX + bouncy original music bed (generated here), under the narration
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
def whoosh(at, amp=0.08, dur=0.4): n = int(dur * SR); x = np.arange(n) / SR; add(at, (nz(dur, 4) - nz(dur, 30)) * np.sin(np.pi * x / dur) ** 2 * amp)
def blip(at, f, a=0.04): tone(at, 0.2, f, a, 10); tone(at, 0.1, f * 2, a * 0.35, 16)
def pop(at, a=0.05): n = int(0.1 * SR); add(at, np.sin(2 * np.pi * np.cumsum(np.linspace(300, 1100, n)) / SR) * env(n, 0.001, 22) * a)
def beep(at, f=1200, dur=0.15, a=0.035): n = int(dur * SR); x = np.arange(n) / SR; add(at, np.sign(np.sin(2 * np.pi * f * x)) * np.clip(1 - x / dur, 0, 1) * a)
# hook: gauge ticks down 10 times
g0 = wt(0, 'goon'); [blip(g0 + k * 0.14, 1400 - k * 70, 0.03) for k in range(10)]; whoosh(wt(0, 'can') - 0.15, 0.08, 0.35)
# factory: machine clanks + hum, counter ticks
c1 = CL[1]['start']; f1 = CL[3]['start']; whoosh(c1 - 0.15, 0.1, 0.4)
for tb in np.arange(c1, CL[6]['start'] + 1.1, 0.5): thump(tb, 0.12, 120, 30); thump(tb + 0.25, 0.06, 240, 45)
for tb in np.arange(wt(1, 'fifteen'), CL[2]['start'], 0.08): tone(tb, 0.03, 2400, 0.006, 60)
tone(wt(2, 'million'), 0.9, 1568, 0.035, 3); tone(wt(2, 'million') + 0.08, 0.9, 2093, 0.025, 3)  # ding
for tb in np.arange(CL[2]['start'], CL[3]['start'], 0.1): tone(tb, 0.02, 3000, 0.008, 80)  # clock spinning
# ten rounds: squirt out of the pipe, each weaker
r0 = wt(3, 'rounds') - 0.1; r1 = wt(3, 'empty')
for k in range(10): tr = r0 + (r1 - r0) * k / 10; n = int(0.3 * SR); x = np.arange(n) / SR; add(tr, (nz(0.3, 3) - nz(0.3, 20)) * np.exp(-x * 9) * (0.09 - k * 0.007)); pop(tr, 0.05 - k * 0.004)
for tb in np.arange(wt(3, 'by') - 0.2, CL[4]['start'] + 1.0, 0.3): beep(tb, 1100, 0.12, 0.025)  # low-tank alarm
# stop: snore; overtime klaxon; refill bubbling rising
s4 = wt(4, 'stop'); thump(s4 + 0.2, 0.2, 70, 12)
for k in range(2): n = int(0.6 * SR); x = np.arange(n) / SR; add(s4 + 0.4 + k * 0.6, ma(rng.normal(0, 1, n), 40) * 6 * np.sin(np.pi * x / 0.6) ** 2 * (0.6 + 0.4 * np.sin(2 * np.pi * 28 * x)) * 0.04)
ov = wt(4, 'overtime'); [add(ov - 0.2 + k * 0.35, np.sign(np.sin(2 * np.pi * np.cumsum(np.linspace(440, 660, int(0.3 * SR))) / SR)) * env(int(0.3 * SR), 0.01, 3) * 0.025) for k in range(2)]
fl = wt(4, 'full'); n = int((fl - ov) * SR); x = np.arange(n) / SR
add(ov, np.sin(2 * np.pi * np.cumsum(200 + 500 * x / x[-1]) / SR) * 0.02 * (0.5 + 0.5 * np.sign(np.sin(2 * np.pi * 9 * x))))
[pop(ov + k * 0.11, 0.03) for k in range(int((fl - ov) / 0.11))]
for d in range(3): blip(wt(4, 'two') - 0.1 + d * 0.45, 880 + d * 220, 0.035)
[tone(fl + k * 0.07, 1.0, f, 0.03, 3) for k, f in enumerate([784, 988, 1175, 1568])]  # full!
# outro: wrist crack + boing, cheer chime
w5 = wt(5, 'wrist'); n = int(0.08 * SR); add(w5 + 0.05, nz(0.08, 1) * env(n, 0.001, 40) * 0.1); n = int(0.4 * SR); x = np.arange(n) / SR; add(w5 + 0.15, np.sin(2 * np.pi * np.cumsum(260 + 300 * np.exp(-x * 9) * (1 + 0.3 * np.sin(x * 70))) / SR) * env(n, 0.002, 6) * 0.05)
[tone(wt(5, 'factory') + k * 0.08, 0.6, f, 0.03, 5) for k, f in enumerate([1047, 1319, 1568])]
whoosh(CL[6]['start'] - 0.1, 0.06, 0.4)
# music: bouncy bass + plucks (original)
mf = lambda m: 440 * 2 ** ((m - 69) / 12); mus = np.zeros(N); beat = 0.5; prog_ = [[48, 52, 55, 60], [45, 48, 52, 57], [41, 45, 48, 53], [43, 47, 50, 55]]
for k, tb in enumerate(np.arange(0, D, beat / 2)):
    ch = prog_[(k // 8) % 4]; i0 = int(tb * SR)
    if k % 2 == 0: n = min(N - i0, int(0.22 * SR)); xx = np.arange(n) / SR; mus[i0:i0 + n] += np.sin(2 * np.pi * mf(ch[0] - 12) * xx) * np.exp(-xx * 9) * 0.12
    m = ch[(k * 3) % 4] + 12; n = min(N - i0, int(0.25 * SR)); xx = np.arange(n) / SR; mus[i0:i0 + n] += (np.sin(2 * np.pi * mf(m) * xx) + 0.25 * np.sign(np.sin(2 * np.pi * mf(m) * xx))) * np.exp(-xx * 14) * 0.05
mus *= np.interp(t, [0, 0.4, D - 1.0, D], [0, 1, 1, 0])
vo, vsr = sf.read('vo.wav')
if vo.ndim > 1: vo = vo.mean(1)
vo = np.interp(np.arange(N) / SR, np.arange(len(vo)) / vsr, vo, right=0)
e = ma(np.abs(vo), 4000); duck = 1 - 0.55 * np.clip(e / (e.max() * 0.25), 0, 1); pk = lambda y: np.percentile(np.abs(y), 99.9)
bus = out * duck; bus *= min(1, 0.5 * pk(vo * 1.6) / pk(bus)); mus *= 0.1 * pk(vo * 1.6) / max(pk(mus), 1e-9); mus *= duck
mix = np.tanh((bus + mus + vo * 1.6) * 1.05) * 0.9; mix *= np.interp(t, [0, 0.02, D - 0.03, D], [0, 1, 1, 0])
sf.write('mix.wav', np.stack([mix, mix], 1), SR, subtype='PCM_16'); print('mix ok', round(D, 2))
