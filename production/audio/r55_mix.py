#!/usr/bin/env python3
"""Mixage du réel 55 : kalimba + nappe douce et basse ronde en ré majeur, 96 bpm, battement feutré (différent du glockenspiel du R54,
de la guitare du R53, du piano électrique du R52, du marimba du R51). Bruitages : épingles de carte, tampon « absente », frappe au clavier,
rature, onglet, services qui s'ajoutent, coches, traits vers les pages, brouillard, œil barré. Sons 100 % synthétiques."""
import numpy as np
from scipy.io import wavfile
from scipy.signal import butter, sosfilt, resample_poly
SR = 48000; DUR = 47.6; N = int(SR * DUR); rng = np.random.default_rng(55)
buf = np.zeros((N, 2)); tt = lambda d: np.arange(int(SR * d)) / SR
filt = lambda x, kind, f, o=2: sosfilt(butter(o, f, btype=kind, fs=SR, output='sos'), x)
note = lambda m: 440 * 2 ** ((m - 69) / 12)
def place(x, t0, g=1.0, pan=0.0):
    i = int(t0 * SR)
    if i < 0 or i >= N: return
    x = x[:N - i]; buf[i:i + len(x), 0] += x * g * np.sqrt((1 - pan) / 2) * 1.414; buf[i:i + len(x), 1] += x * g * np.sqrt((1 + pan) / 2) * 1.414
def ep(m, d, g=0.05):   # piano électrique (FM simple, trémolo léger)
    t = tt(d); f = note(m); mod = np.sin(2 * np.pi * f * t) * 1.2 * np.exp(-t * 3)
    x = np.sin(2 * np.pi * f * t + mod) * np.exp(-t * 1.6) * np.minimum(1, t / 0.005) * (1 + 0.12 * np.sin(2 * np.pi * 5 * t))
    rel = np.minimum(1, np.maximum(0, (d - t) / 0.15)); return x * rel * g
def bass(m, d):
    t = tt(d); x = np.sin(2 * np.pi * note(m) * t) + 0.25 * np.sin(4 * np.pi * note(m) * t)
    return x * np.exp(-t * 3) * np.minimum(1, t / 0.008) * 0.11
def kick():
    t = tt(0.25); f = 50 + 90 * np.exp(-t * 35); return np.sin(2 * np.pi * np.cumsum(f) / SR) * np.exp(-t * 14) * 0.32
def hat(g=0.05):
    t = tt(0.05); return filt(rng.standard_normal(len(t)), 'high', 7000) * np.exp(-t * 110) * g
def key():
    t = tt(0.04); return filt(rng.standard_normal(len(t)), 'band', [2000, 6000]) * np.exp(-t * 160) * 0.25
def click():
    t = tt(0.08); return filt(rng.standard_normal(len(t)), 'band', [1500, 5000]) * np.exp(-t * 90) * 0.35 + np.sin(2 * np.pi * 900 * t) * np.exp(-t * 60) * 0.2
def pop(f=600):
    t = tt(0.12); fr = f * (1 + 1.2 * np.exp(-t * 60)); return np.sin(2 * np.pi * np.cumsum(fr) / SR) * np.exp(-t * 34) * 0.4
def ding(f=1320, d=1.0, g=0.28):
    t = tt(d); return (np.sin(2 * np.pi * f * t) + 0.4 * np.sin(2 * np.pi * f * 2.01 * t)) * np.exp(-t * 5) * np.minimum(1, t / 0.002) * g
def low_bip():
    t = tt(0.35); return np.sin(2 * np.pi * 180 * t) * np.exp(-t * 7) * np.minimum(1, t / 0.005) * 0.3
def whoosh(d=0.5):
    t = tt(d); n = rng.standard_normal(len(t)); out = np.zeros(len(t)); K = 20
    for k in range(K):
        a = int(k * len(t) / K); b = int((k + 1) * len(t) / K); fc = 500 + 4000 * (k + .5) / K; out[a:b] = filt(n, 'band', [fc * .7, fc * 1.4])[a:b]
    return out * np.sin(np.pi * t / d) ** 2 * 0.3
def thump():
    t = tt(0.2); return filt(rng.standard_normal(len(t)), 'low', 400) * np.exp(-t * 25) * 0.6 + np.sin(2 * np.pi * 90 * t) * np.exp(-t * 20) * 0.3

def pluck(m, d, g=0.05):   # Karplus-Strong
    f = note(m); n = int(SR * d); p = max(2, int(SR / f)); buf0 = rng.uniform(-1, 1, p); out = np.zeros(n)
    for i in range(n):
        out[i] = buf0[i % p]; buf0[i % p] = 0.5 * (buf0[i % p] + buf0[(i + 1) % p]) * 0.996
    return filt(out, 'low', 4500) * g * np.minimum(1, np.arange(n) / 30)
def clap(g=0.12):
    t = tt(0.15); n = filt(rng.standard_normal(len(t)), 'band', [900, 3500])
    e = np.exp(-t * 40) + 0.6 * np.exp(-np.maximum(0, t - 0.012) * 60) * (t > 0.012); return n * e * g
def scribble(d=0.25):
    t = tt(d); return filt(rng.standard_normal(len(t)), 'band', [2500, 7000]) * (0.6 + 0.4 * np.sin(2 * np.pi * 22 * t)) * np.sin(np.pi * t / d) * 0.18
_pc = {}
def pl(m, d, g):
    k = (m, round(d, 2))
    if k not in _pc: _pc[k] = pluck(m, d, 1.0)
    return _pc[k] * g
# --- musique : D – Bm – G – A, 96 bpm ; kalimba en croches, nappe douce, basse ronde ; s'étoffe pendant la méthode ---
def kal(m, d=1.2, g=0.05):
    t = tt(d); f = note(m); x = np.sin(2*np.pi*f*t) + 0.25*np.sin(2*np.pi*f*5.95*t)*np.exp(-t*25) + 0.1*np.sin(2*np.pi*f*3.0*t)*np.exp(-t*8)
    return x * np.exp(-t*3.2) * np.minimum(1, t/0.003) * g
def pad(ms, d, g=0.018):
    t = tt(d); x = sum(np.sin(2*np.pi*note(m)*t*(1+dt)) for m in ms for dt in (-0.002, 0.002))
    env = np.minimum(1, t/0.6) * np.minimum(1, np.maximum(0, (d-t)/0.6)); return filt(x, 'low', 1500) * env * g
def rbass(m, d=0.6, g=0.12):
    t = tt(d); f = note(m); x = np.sin(2*np.pi*f*t) + 0.2*np.sin(4*np.pi*f*t)
    return x * np.exp(-t*3.5) * np.minimum(1, t/0.01) * g
def tick(g=0.03):
    t = tt(0.03); return filt(rng.standard_normal(len(t)), 'band', [3000, 8000]) * np.exp(-t*200) * g
CH = [(38, [62, 66, 69, 74]), (35, [62, 66, 71, 74]), (31, [62, 67, 71, 74]), (33, [61, 64, 69, 73])]
BEAT = 60 / 96; BAR = BEAT * 4; END = 37.4
for k in range(int(END / BAR) + 1):
    t0 = k * BAR; b, ms = CH[k % 4]; dense = 1.0 if 6.3 <= t0 < 34.3 else 0.5
    if t0 < END: place(pad(ms, min(BAR + 0.5, END - t0 + 0.3)), t0, 1, 0)
    for j, off in enumerate([0, 2.5]):
        tj = t0 + off * BEAT
        if tj < END: place(rbass(b + 12 * 0), tj, 1.0)
    for j in range(8):
        tj = t0 + j * BEAT / 2
        if tj < END and (dense == 1 or j % 2 == 0): place(kal(ms[[0, 2, 1, 3, 2, 1, 3, 0][j]] + 12, 1.1, 0.02 + 0.012 * dense), tj, 1, -0.35 + 0.18 * (j % 4))
        if tj < END and dense == 1: place(tick(), tj + BEAT / 4, 1, 0.4)
    for j in (0, 2):
        tj = t0 + j * BEAT
        if tj < END and dense == 1: place(kick(), tj, 0.35)
for i, m in enumerate([62, 66, 69, 74, 78]): place(kal(m + 12, 2.5, 0.07), 37.5 + i * 0.08, 1, -0.3 + 0.15 * i)   # accord de fin
place(pad([62, 66, 69, 74], 9.5, 0.014), 37.5, 1)
# --- bruitages calés sur l'image ---
for i, x in enumerate((0.05, 0.12, 0.19)): place(pop(700 + 120 * i), x, 0.4)   # épingles
place(thump(), 0.2, 0.7); place(low_bip(), 0.25, 0.35)                          # « absente »
place(pop(620), 2.98, 0.45); place(pop(760), 4.05, 0.5); place(ding(1760, 0.5, 0.08), 4.1); place(pop(680), 4.9, 0.45)
place(whoosh(0.5), 6.2, 0.4)
for k in range(10): place(key(), 6.55 + k * 0.075, 0.6, 0.2)                    # « Votre Entreprise »
place(scribble(0.3), 7.45, 1.0); place(low_bip(), 7.6, 0.3)
place(click(), 8.2, 0.5)
for k in range(16): place(key(), 9.7 + k * 0.072, 0.6, 0.2)                     # « dépannage de compresseur »
for k in range(4): place(key(), 11.1 + k * 0.07, 0.6, 0.2)
place(pop(640), 10.0, 0.45); place(pop(760), 11.1, 0.45)
place(whoosh(0.5), 11.7, 0.4); place(thump(), 12.7, 0.6); place(low_bip(), 12.75, 0.35); place(pop(500), 13.2, 0.4)
place(whoosh(0.5), 14.3, 0.4); place(click(), 15.3, 0.7); place(ding(1320, 0.4, 0.08), 15.32)
for a in (16.75, 17.5, 18.2, 18.9): place(pop(560 + 60 * (a > 17) + 60 * (a > 18) + 60 * (a > 18.5)), a, 0.5); place(click(), a + 0.35, 0.5); place(ding(1760, 0.4, 0.06), a + 0.37)
place(thump(), 18.6, 0.35)
place(pop(420), 20.0, 0.4); place(scribble(0.3), 20.3, 1.0)                    # jargon rayé
place(whoosh(0.5), 20.9, 0.4); place(pop(700), 21.0, 0.45)
for k in range(12): place(key(), 22.6 + k * 0.06, 0.5, 0.2)
for k in range(8): place(key(), 23.3 + k * 0.07, 0.5, 0.2)
place(whoosh(0.5), 24.2, 0.4)
for i in range(3): place(whoosh(0.3), 24.7 + i * 0.55, 0.25); place(pop(600 + 80 * i), 24.95 + i * 0.55, 0.45)
place(ding(2093, 0.8, 0.14), 26.2)
place(whoosh(0.5), 27.65, 0.4); place(pop(520), 28.2, 0.4); place(thump(), 29.9, 0.5)
for i in range(3): place(pop(600 + 70 * i), 31.15 + i * 0.12, 0.35)
place(whoosh(1.0), 32.0, 0.35); place(low_bip(), 32.25, 0.35)                  # brouillard
place(thump(), 33.45, 0.5); place(low_bip(), 33.5, 0.3)                        # œil barré
place(whoosh(0.6), 34.3, 0.45); place(ding(1568, 1.0, 0.12), 36.0)
place(whoosh(0.6), 37.4, 0.5); place(ding(1175, 1.4, 0.24), 43.45)
# --- voix + mixage ---
sr, v = wavfile.read('audio/r55.wav'); v = v.astype(np.float64) / 32768
if v.ndim > 1: v = v.mean(1)
v = resample_poly(v, SR, sr); v = v / (np.abs(v).max() + 1e-9) * 0.9
env = np.sqrt(np.convolve(np.pad(v, (0, max(0, N - len(v))))[:N] ** 2, np.ones(int(SR * 0.25)) / int(SR * 0.25), 'same'))
duck = 1 - 0.55 * np.minimum(1, env / 0.06)
buf *= 0.9; buf *= duck[:, None]
buf[:len(v), 0] += v[:N]; buf[:len(v), 1] += v[:N]
fade = int(SR * 0.6); buf[-fade:] *= np.linspace(1, 0, fade)[:, None]
buf = buf / max(1.0, np.abs(buf).max() / 0.97)
wavfile.write('audio/r55_mix.wav', SR, (buf * 32767).astype(np.int16)); print('ok', round(len(buf) / SR, 2))
