#!/usr/bin/env python3
"""Mixage du réel 57 : nappe synthé + basse pulsée en croches + cloches douces en fa majeur, 98 bpm (différent du marimba du R56,
de la kalimba du R55). Bruitages : apparitions, pas du robot, barrière qui tombe, « bonk », déclic, scan, frappe au clavier, dings.
Sons 100 % synthétiques."""
import numpy as np
from scipy.io import wavfile
from scipy.signal import butter, sosfilt, resample_poly
SR = 48000; DUR = 48.25; N = int(SR * DUR); rng = np.random.default_rng(57)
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
# --- musique : G – Em – C – D, 100 bpm ; marimba en croches, basse ronde, shaker léger ; s'étoffe pendant les 4 problèmes ---
def mar(m, d=0.9, g=0.05):
    t = tt(d); f = note(m); x = np.sin(2*np.pi*f*t) + 0.35*np.sin(2*np.pi*f*4.0*t)*np.exp(-t*30) + 0.15*np.sin(2*np.pi*f*10*t)*np.exp(-t*60)
    return x * np.exp(-t*5) * np.minimum(1, t/0.002) * g
def rbass(m, d=0.6, g=0.12):
    t = tt(d); f = note(m); x = np.sin(2*np.pi*f*t) + 0.2*np.sin(4*np.pi*f*t)
    return x * np.exp(-t*3.2) * np.minimum(1, t/0.01) * g
def shaker(g=0.025):
    t = tt(0.07); return filt(rng.standard_normal(len(t)), 'band', [4000, 10000]) * np.sin(np.pi*t/0.07)**2 * g
def coin():
    t = tt(0.35); return (np.sin(2*np.pi*2400*t) + 0.6*np.sin(2*np.pi*3150*t)) * np.exp(-t*12) * 0.12
def sweep_down(d=1.0):
    t = tt(d); f = 600 * np.exp(-t*2.5) + 60; return np.sin(2*np.pi*np.cumsum(f)/SR) * np.sin(np.pi*t/d) * 0.22
def slap():
    t = tt(0.12); return filt(rng.standard_normal(len(t)), 'band', [300, 2500]) * np.exp(-t*45) * 0.5
def pad(ms, d, g=0.018):
    t = tt(d); x = sum(np.sin(2*np.pi*note(m)*t*(1+dt)) for m in ms for dt in (-0.002, 0.002))
    env = np.minimum(1, t/0.6) * np.minimum(1, np.maximum(0, (d-t)/0.6)); return filt(x, 'low', 1500) * env * g
def tick(g=0.03):
    t = tt(0.03); return filt(rng.standard_normal(len(t)), 'band', [3000, 8000]) * np.exp(-t*200) * g

def bell(m, d=1.2, g=0.03):
    t = tt(d); f = note(m); x = np.sin(2*np.pi*f*t) + 0.5*np.sin(2*np.pi*f*2.76*t)*np.exp(-t*6) + 0.25*np.sin(2*np.pi*f*5.4*t)*np.exp(-t*12)
    return x * np.exp(-t*3.2) * np.minimum(1, t/0.003) * g
def pbass(m, d=0.28, g=0.07):
    t = tt(d); f = note(m); x = sum(np.sin(2*np.pi*f*k*t)/k for k in range(1, 7))
    return filt(x, 'low', 700) * np.exp(-t*7) * np.minimum(1, t/0.004) * g
def step():
    t = tt(0.09); return filt(rng.standard_normal(len(t)), 'band', [800, 2500]) * np.exp(-t*70) * 0.18 + np.sin(2*np.pi*220*t)*np.exp(-t*50)*0.08
def boing():
    t = tt(0.5); f = 160 + 120*np.exp(-t*8)*np.cos(2*np.pi*9*t); return np.sin(2*np.pi*np.cumsum(f)/SR) * np.exp(-t*6) * 0.35
def rise(d=1.0):
    t = tt(d); f = 300 * np.exp(t*2.2); return np.sin(2*np.pi*np.cumsum(f)/SR) * np.sin(np.pi*t/d)**2 * 0.07 + whoosh(d)[:len(t)]*0.5
CH = [(41, [65, 69, 72]), (38, [62, 65, 69]), (34, [58, 62, 65]), (36, [60, 64, 67])]
BEAT = 60 / 98; BAR = BEAT * 4; END = 38.4
for k in range(int(END / BAR) + 1):
    t0 = k * BAR; b, ms = CH[k % 4]; dense = 1.0 if 11.4 <= t0 < 35.6 else 0.5
    if t0 < END: place(pad(ms, min(BAR + 0.6, END - t0 + 0.6), 0.016), t0, 1)
    for j in range(8):
        tj = t0 + j * BEAT / 2
        if tj < END: place(pbass(b + (12 if j % 4 == 3 else 0), 0.28, 0.05 + 0.025 * dense), tj, 1)
        if tj < END and (j % 2 == 0 or dense == 1): place(bell(ms[[0, 2, 1, 2, 0, 1, 2, 1][j]] + 12, 1.0, 0.012 + 0.008 * dense), tj, 1, -0.35 + 0.1 * (j % 8))
        if tj < END and dense == 1: place(tick(0.02), tj + BEAT / 4, 1, 0.3)
    if dense == 1:
        for j in (0, 2):
            if t0 + j * BEAT < END: place(kick(), t0 + j * BEAT, 0.22)
for i, m in enumerate([65, 69, 72, 77, 81]): place(bell(m + 12, 2.2, 0.06), 38.5 + i * 0.08, 1, -0.3 + 0.15 * i)
place(pad([65, 69, 72], 9.5, 0.013), 38.5, 1)
# --- bruitages ---
place(pop(620), 0.05, 0.35); place(low_bip(), 0.15, 0.3)
place(pop(560), 4.1, 0.35); place(ding(2093, 0.7, 0.07), 6.45)
for i in range(3): place(pop(640 + 90 * i), 7.55 + i * 0.3, 0.38)
place(whoosh(0.5), 8.85, 0.3); place(pop(520), 9.3, 0.35)
place(whoosh(0.5), 11.4, 0.4)
for k in range(7): place(step(), 11.7 + k * 0.45, 0.9, -0.2 + 0.05 * k)
place(thump(), 15.45, 0.6); place(click(), 15.5, 0.5); place(boing(), 15.65, 0.8)
place(pop(380), 17.0, 0.4); place(low_bip(), 18.6, 0.35)
place(click(), 21.3, 0.6); place(ding(1568, 0.9, 0.14), 21.45)
for k in range(2): place(step(), 21.7 + k * 0.25, 0.8, 0.2)
place(whoosh(0.5), 22.15, 0.4); place(scribble(0.35), 22.9, 0.8)
for a in (23.3, 25.17, 25.8): place(pop(700), a, 0.4); place(click(), a + 0.08, 0.25)
place(rise(1.1), 26.5, 0.5); place(ding(1760, 0.7, 0.1), 27.2)
place(whoosh(0.6), 28.0, 0.4); place(pop(560), 28.3, 0.35)
for k in range(24): place(key(), 31.55 + k * 0.077, 0.55, 0.2)
place(rise(1.0), 33.5, 0.45)
for a in (34.0, 34.25): place(low_bip(), a, 0.3)
place(thump(), 34.6, 0.5)
place(whoosh(0.5), 35.65, 0.4); place(ding(1320, 0.8, 0.12), 36.55); place(ding(1760, 0.9, 0.12), 37.35)
place(whoosh(0.6), 38.4, 0.5); place(ding(1175, 1.4, 0.22), 44.65)
# --- voix + mixage ---
sr, v = wavfile.read('audio/r57.wav'); v = v.astype(np.float64) / 32768
if v.ndim > 1: v = v.mean(1)
v = resample_poly(v, SR, sr); v = v / (np.abs(v).max() + 1e-9) * 0.9
env = np.sqrt(np.convolve(np.pad(v, (0, max(0, N - len(v))))[:N] ** 2, np.ones(int(SR * 0.25)) / int(SR * 0.25), 'same'))
duck = 1 - 0.55 * np.minimum(1, env / 0.06)
buf *= 0.9; buf *= duck[:, None]
buf[:len(v), 0] += v[:N]; buf[:len(v), 1] += v[:N]
fade = int(SR * 0.6); buf[-fade:] *= np.linspace(1, 0, fade)[:, None]
buf = buf / max(1.0, np.abs(buf).max() / 0.97)
wavfile.write('audio/r57_mix.wav', SR, (buf * 32767).astype(np.int16)); print('ok', round(len(buf) / SR, 2))
