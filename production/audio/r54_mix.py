#!/usr/bin/env python3
"""Mixage du réel 54 : glockenspiel et basse pizzicato en mi mineur, 104 bpm, shaker léger (différent de la guitare du R53,
du piano électrique du R52, du marimba du R51 et de la nappe du R50). Bruitages : notification mail, rature, cases de l'agenda,
réponse envoyée, enveloppes, frappe au téléphone, coches, briques qui s'empilent, tampon, poussière. Sons 100 % synthétiques."""
import numpy as np
from scipy.io import wavfile
from scipy.signal import butter, sosfilt, resample_poly
SR = 48000; DUR = 52.9; N = int(SR * DUR); rng = np.random.default_rng(54)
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
# --- musique : Em – C – G – D, 104 bpm ; glockenspiel en croches, basse pizzicato ; s'étoffe pendant la méthode ---
def glock(m, d=0.9, g=0.04):
    t = tt(d); f = note(m); x = np.sin(2*np.pi*f*t) + 0.35*np.sin(2*np.pi*f*2.76*t)*np.exp(-t*9) + 0.15*np.sin(2*np.pi*f*5.4*t)*np.exp(-t*18)
    return x * np.exp(-t*4.5) * np.minimum(1, t/0.002) * g
def pizz(m, d=0.5, g=0.14):
    t = tt(d); f = note(m); x = np.sin(2*np.pi*f*t) + 0.5*np.sin(4*np.pi*f*t)*np.exp(-t*12) + 0.2*np.sin(6*np.pi*f*t)*np.exp(-t*20)
    return filt(x, 'low', 1800) * np.exp(-t*7) * np.minimum(1, t/0.004) * g
def shaker(g=0.025):
    t = tt(0.07); return filt(rng.standard_normal(len(t)), 'band', [5000, 11000]) * np.sin(np.pi*t/0.07)**2 * g
CH = [(40, [64, 67, 71, 76]), (36, [64, 67, 72, 76]), (43, [62, 67, 71, 74]), (38, [62, 66, 69, 74])]
BEAT = 60 / 104; BAR = BEAT * 4
for k in range(int(44.5 / BAR) + 1):
    t0 = k * BAR; b, ms = CH[k % 4]; dense = 1.0 if 10.9 <= t0 < 41.0 else 0.6
    for j, off in enumerate([0, 1.5, 2, 3]):
        tj = t0 + off * BEAT
        if tj < 44.4: place(pizz(b if j % 2 == 0 else b + 7), tj, 0.9, 0)
    for j in range(8):
        tj = t0 + j * BEAT / 2
        if tj < 44.4 and (dense == 1 or j % 2 == 0): place(glock(ms[[0, 2, 1, 3, 2, 1, 0, 2][j]] + 12, 0.9, 0.022 + 0.01 * dense), tj, 1, -0.3 + 0.15 * (j % 4))
        if tj < 44.4 and dense == 1: place(shaker(), tj + BEAT / 4, 1, 0.35)
    for j in (0, 2):
        tj = t0 + j * BEAT
        if tj < 44.4 and dense == 1: place(kick(), tj, 0.45)
for i, m in enumerate([64, 67, 71, 76, 79]): place(glock(m + 12, 2.5, 0.06), 44.6 + i * 0.07, 1, -0.3 + 0.15 * i)   # accord de fin
# --- bruitages calés sur l'image ---
place(ding(1480, 0.5, 0.14), 0.05); place(ding(1975, 0.5, 0.1), 0.15)     # notification mail
place(click(), 3.66, 0.5); place(scribble(0.3), 4.3, 1.0)                  # « un grand chantier » rayé
place(pop(700), 5.0, 0.6)                                                  # « une routine »
place(whoosh(0.5), 5.3, 0.4)
for tt0 in (6.18, 7.27, 8.14): place(pop(560 + 90 * (tt0 > 7) + 90 * (tt0 > 8)), tt0, 0.55)   # colonnes de l'agenda
place(whoosh(0.5), 8.8, 0.4); place(low_bip(), 9.3, 0.5)                   # le site décroche
place(thump(), 10.2, 0.5)
place(whoosh(0.5), 10.85, 0.4)
place(ding(1480, 0.5, 0.12), 12.95); place(ding(1975, 0.5, 0.08), 13.05)  # demande reçue
place(whoosh(0.4), 14.3, 0.4); place(click(), 15.0, 0.7); place(ding(1760, 0.6, 0.1), 15.05)   # réponse envoyée + coche
place(whoosh(0.5), 15.85, 0.4); place(whoosh(0.7), 16.1, 0.3)
place(ding(2093, 0.8, 0.18), 17.95); place(low_bip(), 18.2, 0.35); place(pop(720), 18.75, 0.5)
place(whoosh(0.5), 19.7, 0.4)
for k in range(22): place(key(), 20.9 + k * 0.078, 0.6, 0.2)                # frappe au téléphone
place(click(), 22.65, 0.8); place(whoosh(0.4), 22.7, 0.3)
place(thump(), 23.05, 0.5)
place(whoosh(0.5), 23.85, 0.4)
for q in (23.98, 25.78, 26.79): place(pop(520), q, 0.4); place(click(), q + 0.75, 0.6); place(ding(1760, 0.4, 0.07), q + 0.78)
place(whoosh(0.5), 27.75, 0.4)
place(pop(600), 28.65, 0.45); place(pop(680), 29.55, 0.45)
for b in (30.5, 32.35, 33.45): place(thump(), b + 0.3, 0.55); place(pop(420), b + 0.3, 0.3)   # briques posées
place(whoosh(0.5), 34.4, 0.4)
place(whoosh(1.0), 36.6, 0.35); place(thump(), 37.8, 0.4)
for i in range(7): place(click(), 38.6 + i * 0.2, 0.35, 0.3)               # pile de demandes
place(thump(), 40.0, 0.9); place(thump(), 40.05, 0.5)                      # tampon
place(whoosh(0.6), 41.2, 0.45)
for i, c in enumerate((41.5, 41.85, 42.2)): place(ding(1568 + 196 * i, 0.5, 0.1), c)
place(ding(2093, 1.2, 0.18), 42.4)
place(whoosh(0.6), 44.5, 0.5); place(ding(1175, 1.4, 0.24), 49.35)
# --- voix + mixage ---
sr, v = wavfile.read('audio/r54.wav'); v = v.astype(np.float64) / 32768
if v.ndim > 1: v = v.mean(1)
v = resample_poly(v, SR, sr); v = v / (np.abs(v).max() + 1e-9) * 0.9
env = np.sqrt(np.convolve(np.pad(v, (0, max(0, N - len(v))))[:N] ** 2, np.ones(int(SR * 0.25)) / int(SR * 0.25), 'same'))
duck = 1 - 0.55 * np.minimum(1, env / 0.06)
buf *= 0.9; buf *= duck[:, None]
buf[:len(v), 0] += v[:N]; buf[:len(v), 1] += v[:N]
fade = int(SR * 0.6); buf[-fade:] *= np.linspace(1, 0, fade)[:, None]
buf = buf / max(1.0, np.abs(buf).max() / 0.97)
wavfile.write('audio/r54_mix.wav', SR, (buf * 32767).astype(np.int16)); print('ok', round(len(buf) / SR, 2))
