#!/usr/bin/env python3
"""Mixage du réel 56 : marimba + basse ronde en sol majeur, 100 bpm, shaker et claps légers (différent de la kalimba du R55,
du glockenspiel du R54, de la guitare du R53). Bruitages : interrupteur, courbe qui plonge, ratures, post-it, pièces, frappe au clavier,
coches, enveloppe. Sons 100 % synthétiques."""
import numpy as np
from scipy.io import wavfile
from scipy.signal import butter, sosfilt, resample_poly
SR = 48000; DUR = 44.4; N = int(SR * DUR); rng = np.random.default_rng(56)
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
CH = [(43, [67, 71, 74]), (40, [64, 67, 71]), (36, [60, 64, 67]), (38, [62, 66, 69])]
BEAT = 60 / 100; BAR = BEAT * 4; END = 35.8
for k in range(int(END / BAR) + 1):
    t0 = k * BAR; b, ms = CH[k % 4]; dense = 1.0 if 7.4 <= t0 < 28.0 else 0.55
    for off in (0, 1.5, 2.5):
        tj = t0 + off * BEAT
        if tj < END: place(rbass(b), tj, 1.0 if off == 0 else 0.7)
    for j in range(8):
        tj = t0 + j * BEAT / 2
        if tj < END and (dense == 1 or j % 2 == 0): place(mar(ms[[0, 1, 2, 1, 2, 0, 1, 2][j]] + 12, 0.8, 0.022 + 0.012 * dense), tj, 1, -0.3 + 0.15 * (j % 4))
        if tj < END and dense == 1: place(shaker(), tj + BEAT / 4, 1, 0.35)
    for j in (0, 2):
        tj = t0 + j * BEAT
        if tj < END and dense == 1: place(kick(), tj, 0.3)
    if dense == 1 and t0 + 3 * BEAT < END: place(clap(0.08), t0 + BEAT, 1); place(clap(0.08), t0 + 3 * BEAT, 1)
for i, m in enumerate([67, 71, 74, 79, 83]): place(mar(m + 12, 1.8, 0.07), 35.9 + i * 0.07, 1, -0.3 + 0.15 * i)
place(pad([67, 71, 74], 8.5, 0.014), 35.9, 1)
# --- bruitages calés sur l'image ---
place(click(), 0.05, 0.7); place(sweep_down(0.7), 0.05, 0.6); place(low_bip(), 0.2, 0.35)
for i, a in enumerate((1.0, 1.5, 2.0, 2.5)): place(pop(600 + 70 * i), a, 0.4)
place(pop(760), 2.9, 0.35)
place(whoosh(0.5), 4.2, 0.4)
for a in (4.5, 4.85, 5.15, 5.45): place(tick(0.12), a, 1, 0.2)
for i in range(4): place(scribble(0.22), 5.55 + i * 0.09, 0.9)
place(slap(), 6.05, 0.9)
place(whoosh(0.5), 7.4, 0.4); place(pop(520), 7.5, 0.4); place(ding(1320, 0.5, 0.08), 9.1)
for k in range(4): place(coin(), 10.15 + k * 0.28, 1, -0.2)
for k in range(5): place(pop(700 + 40 * k), 10.0 + k * 0.28 + 0.3, 0.3, 0.3)
place(click(), 11.4, 0.7); place(low_bip(), 11.45, 0.4)
place(whoosh(0.5), 12.55, 0.4); place(pop(520), 12.6, 0.4)
for k in range(15): place(key(), 12.9 + k * 0.073, 0.6, 0.2)
for i in range(3): place(pop(620 + 80 * i), 14.75 + i * 0.12, 0.4)
place(ding(1760, 0.6, 0.12), 15.6); place(ding(2093, 0.9, 0.08), 16.85); place(whoosh(0.4), 16.8, 0.25)
place(whoosh(0.5), 18.0, 0.4); place(pop(520), 18.1, 0.4); place(low_bip(), 19.0, 0.3)
place(ding(1320, 0.5, 0.08), 20.5)
for a in (22.0, 22.95, 23.6): place(pop(640), a, 0.45); place(click(), a + 0.1, 0.3)
place(ding(1568, 1.0, 0.16), 24.3); place(clap(0.1), 24.32)
place(whoosh(0.5), 25.15, 0.4); place(pop(520), 25.2, 0.4); place(whoosh(0.8), 25.4, 0.25)
place(whoosh(0.4), 26.5, 0.35); place(pop(820), 26.9, 0.4)
for i in range(4): place(tick(0.1), 26.7 + i * 0.15, 1)
place(ding(1760, 0.6, 0.1), 27.5)
place(whoosh(0.6), 28.0, 0.45); place(pop(560), 28.1, 0.4)
place(click(), 30.55, 0.8); place(thump(), 30.6, 0.5)
place(sweep_down(1.1), 31.45, 0.8); place(low_bip(), 32.4, 0.35)
place(whoosh(0.5), 33.85, 0.4); place(thump(), 34.5, 0.5); place(low_bip(), 34.55, 0.35)
place(whoosh(0.6), 35.8, 0.5); place(ding(1175, 1.4, 0.24), 40.7)
# --- voix + mixage ---
sr, v = wavfile.read('audio/r56.wav'); v = v.astype(np.float64) / 32768
if v.ndim > 1: v = v.mean(1)
v = resample_poly(v, SR, sr); v = v / (np.abs(v).max() + 1e-9) * 0.9
env = np.sqrt(np.convolve(np.pad(v, (0, max(0, N - len(v))))[:N] ** 2, np.ones(int(SR * 0.25)) / int(SR * 0.25), 'same'))
duck = 1 - 0.55 * np.minimum(1, env / 0.06)
buf *= 0.9; buf *= duck[:, None]
buf[:len(v), 0] += v[:N]; buf[:len(v), 1] += v[:N]
fade = int(SR * 0.6); buf[-fade:] *= np.linspace(1, 0, fade)[:, None]
buf = buf / max(1.0, np.abs(buf).max() / 0.97)
wavfile.write('audio/r56_mix.wav', SR, (buf * 32767).astype(np.int16)); print('ok', round(len(buf) / SR, 2))
