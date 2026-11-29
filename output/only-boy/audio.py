# Only boy left: SFX + low music bed, under the narration
import json, numpy as np, soundfile as sf
SR = 44100
TM = json.load(open('timing.json')); CL = TM['clips']; D = TM['total']; N = int(SR * D); t = np.arange(N) / SR; rng = np.random.default_rng(11)
def wt(ci, word, n=0):
    k = 0
    for w in CL[ci]['words']:
        if ''.join(ch for ch in w['w'].lower() if ch.isalnum() or ch == "'") == word:
            if k == n: return w['a'], w['b']
            k += 1
    return CL[ci]['start'], CL[ci]['start'] + 0.3
def ma(x, k):
    c = np.cumsum(np.insert(x, 0, 0)); y = (c[k:] - c[:-k]) / k; return np.concatenate([y, np.full(k - 1, y[-1])])
out = np.zeros(N)
def add(at, y, g=1.0):
    i = int(at * SR)
    if i < 0: y = y[-i:]; i = 0
    if i < N: out[i:i + len(y)] += g * y[:N - i]
def env(n, a=0.005, d=4.0):
    x = np.arange(n) / SR; e = np.exp(-x * d); k = max(1, int(a * SR)); e[:k] *= np.linspace(0, 1, k); return e
def nz(dur, k=1): return ma(rng.normal(0, 1, int(dur * SR)), k)
def tone(at, dur, f, amp, d=6): n = int(dur * SR); x = np.arange(n) / SR; add(at, np.sin(2 * np.pi * f * x) * env(n, 0.002, d) * amp)
def thump(at, amp=0.5, f=50, d=18): n = int(0.35 * SR); x = np.arange(n) / SR; add(at, amp * np.sin(2 * np.pi * f * x * (1 - 0.3 * x)) * np.exp(-x * d))
def whoosh(at, amp=0.08, dur=0.4):
    n = int(dur * SR); x = np.arange(n) / SR; y = ma(rng.normal(0, 1, n), 6) - ma(rng.normal(0, 1, n), 30); add(at, y * np.sin(np.pi * x / dur) ** 2 * amp)
def bell(at, amp=0.04): tone(at, 0.5, 2200, amp, 6); tone(at + 0.12, 0.6, 2200, amp, 6)
def rattle(a, b, amp=0.05):
    for k in range(int((b - a) / 0.05)): add(a + k * 0.05, nz(0.03, 1) * env(int(0.03 * SR), 0.001, 80) * amp * (0.6 + 0.4 * rng.random()))
def creak(at, dur=1.0, f0=200, amp=0.06): m = int(dur * SR); x = np.arange(m) / SR; add(at, ma(np.sign(np.sin(2 * np.pi * np.cumsum(f0 + 60 * np.sin(x * 5)) / SR)), 6) * np.hanning(m) * amp)
S0 = [c['start'] for c in CL]
def ping(at, f=1400): tone(at, 0.15, f, 0.025, 14); tone(at + 0.07, 0.2, f * 1.5, 0.02, 12)
for k, tt in enumerate([0.6, 1.4, 2.3]): ping(tt, 1100)  # your messages, unanswered
tone(3.2, 0.6, 330, 0.015, 3)  # silence sting
yo = wt(1, 'yours')[0]; [add(S0[1] + 0.4 + k * 0.22, (nz(0.05, 1)) * env(int(0.05 * SR), 0.001, 60) * 0.05) for k in range(8)]; bell(S0[1] + 0.1, 0.03)  # scissors + shop bell
[tone(yo - 0.2 + k * 0.06, 0.05, 1800, 0.01, 40) for k in range(8)]  # pen scribbles
tone(S0[2] + 0.2, 0.6, 2900, 0.02, 2)  # ref whistle
for tt in (wt(2, 'goal')[0], wt(2, 'defence')[0], wt(2, 'front')[0]): whoosh(tt - 0.1, 0.06, 0.35); [thump(tt - 0.05 + k * 0.1, 0.12, 120, 35) for k in range(3)]
[add(S0[3] + k * 0.3, nz(0.12, 1) * env(int(0.12 * SR), 0.003, 25) * 0.015) for k in range(8)]  # spider skitters
bell(S0[3] + 0.2, 0.02); bell(S0[3] + 1.2, 0.02)  # doorbell, again
jr = wt(4, 'jar')[0]; n = int(0.5 * SR); x = np.arange(n) / SR; add(jr, np.sin(2 * np.pi * np.cumsum(500 + 300 * np.sin(x * 30)) / SR) * env(n, 0.01, 6) * 0.03)  # lid squeak
bz = wt(5, 'buzzes')[0]; [add(bz + k * 0.3, np.sign(np.sin(2 * np.pi * 170 * np.arange(int(0.18 * SR)) / SR)) * 0.03) for k in range(3)]; ping(wt(5, 'joined')[0], 1600)
vn = wt(6, 'voice')[0]; n = int(1.8 * SR); x = np.arange(n) / SR; add(vn, ma(np.sin(2 * np.pi * np.cumsum(120 + 40 * np.sin(x * 9) + 30 * np.sin(x * 23)) / SR) * (0.5 + 0.5 * np.abs(np.sin(x * 7))), 8) * np.hanning(n) * 0.04)  # grandad rambling
# ---------- low awkward-bouncy music bed ----------
BPM = 100; beat = 60 / BPM; mus = np.zeros(N); mf = lambda m: 440 * 2 ** ((m - 69) / 12)
def note(at, f, dur, amp):
    n = int(dur * SR); x = np.arange(n) / SR; y = (np.sin(2 * np.pi * f * x) + 0.4 * np.sin(4 * np.pi * f * x)) * np.exp(-x * 7); i = int(at * SR)
    if i < N: mus[i:i + n] += amp * y[:N - i]
seq = [(45, 69), (45, 72), (43, 71), (41, 69)]; tb = 0.0; k = 0
while tb < D: r_, m_ = seq[(k // 4) % 4]; note(tb, mf(r_), beat * 0.8, 0.35); note(tb + beat / 2, mf(m_ + (k % 2) * 3), beat * 0.4, 0.12); tb += beat; k += 1
mus *= np.interp(t, [0, 0.5, D - 1.0, D], [0, 1, 1, 0])
out *= np.interp(t, [0, 0.02, D - 0.03, D], [0, 1, 1, 0])
vo, vsr = sf.read('vo.wav')
if vo.ndim > 1: vo = vo.mean(1)
vo = np.interp(np.arange(N) / SR, np.arange(len(vo)) / vsr, vo, right=0)
e = ma(np.abs(vo), 4000); duck = 1 - 0.55 * np.clip(e / (e.max() * 0.25), 0, 1)
bus = out * duck; pk = lambda y: np.percentile(np.abs(y), 99.9); mus *= 0.1 * pk(vo * 1.6) / max(pk(mus), 1e-9); mus *= (1 - 0.5 * np.clip(e / (e.max() * 0.25), 0, 1))
bus *= min(1, 0.5 * pk(vo * 1.6) / pk(bus))  # SFX at least 6 dB under the narration
mix = np.tanh((bus + mus + vo * 1.6) * 1.05) * 0.9
sf.write('mix.wav', np.stack([mix, mix], 1), SR, subtype='PCM_16'); print('mix ok', round(D, 2))
