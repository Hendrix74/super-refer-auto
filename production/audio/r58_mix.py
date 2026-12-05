#!/usr/bin/env python3
"""Mixage du réel 58 : vibraphone + claps + basse ronde en do majeur, 108 bpm (différent du R57 en fa majeur).
Bruitages : tic-tac du chrono, tap sans effet, défilement, porte qui claque à chaque « il repart », aiguille qui tombe, coches, ding.
Sons 100 % synthétiques."""
import numpy as np
from scipy.io import wavfile
from scipy.signal import butter, sosfilt, resample_poly
SR = 48000; DUR = 31.0; N = int(SR * DUR); rng = np.random.default_rng(58)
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

# --- instrumentsdef mar(m, d=0.9, g=0.05):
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

def vib(m, d=1.4, g=0.03):   # vibraphone : sinus + partiel 4x, trémolo
    t = tt(d); f = note(m); x = np.sin(2*np.pi*f*t) + 0.2*np.sin(2*np.pi*f*4*t)*np.exp(-t*8)
    return x * np.exp(-t*2.2) * (1 + 0.25*np.sin(2*np.pi*5.5*t)) * np.minimum(1, t/0.003) * g
def door():
    t = tt(0.35); return filt(rng.standard_normal(len(t)), 'low', 900) * np.exp(-t*18) * 0.5 + np.sin(2*np.pi*70*t)*np.exp(-t*14)*0.35
def tictac(g=0.12):
    t = tt(0.03); return np.sin(2*np.pi*2600*t) * np.exp(-t*220) * g
CH = [(36, [60, 64, 67, 71]), (33, [57, 60, 64, 67]), (29, [53, 57, 60, 64]), (31, [55, 59, 62, 65])]
BEAT = 60 / 108; BAR = BEAT * 4; END = 21.3
for k in range(int(END / BAR) + 1):
    t0 = k * BAR; b, ms = CH[k % 4]; dense = 1.0 if 8.1 <= t0 < 18.4 else 0.6
    place(pad(ms[:3], min(BAR + 0.5, END - t0 + 0.5), 0.012), t0, 1)
    for j, step_ in enumerate([0, 1.5, 2, 3, 3.5]):
        tj = t0 + step_ * BEAT
        if tj < END: place(vib(ms[[0, 2, 1, 3, 2][j]] + 12, 1.2, 0.022 + 0.01 * dense), tj, 1, -0.3 + 0.15 * j)
    for j in range(4):
        tj = t0 + j * BEAT
        if tj < END: place(rbass(b if j % 2 == 0 else b + 7, 0.45, 0.09), tj, 1)
        if tj < END and j in (1, 3): place(clap(0.07 + 0.04 * dense), tj, 1, 0.1)
        if tj < END and j in (0, 2) and dense == 1: place(kick(), tj, 0.2)
        if tj < END: place(shaker(0.018), tj + BEAT / 2, 1, 0.35)
for i, m in enumerate([72, 76, 79, 84]): place(vib(m, 2.2, 0.06), 21.4 + i * 0.09, 1, -0.3 + 0.2 * i)
place(pad([60, 64, 67], 9.0, 0.012), 21.4, 1)
# --- bruitages ---
for k in range(14): place(tictac(), 0.0 + k * 0.2, 1, 0.3)
place(whoosh(0.5), 0.9, 0.3); place(pop(560), 0.05, 0.3)
place(whoosh(0.4), 2.75, 0.35); place(scribble(0.35), 3.35, 0.9); place(low_bip(), 3.6, 0.3)
place(pop(620), 4.2, 0.35); place(rise(0.8), 4.45, 0.4); place(ding(1760, 0.6, 0.09), 5.0)
place(whoosh(0.5), 5.5, 0.35); place(bell(84, 1.2, 0.05), 5.7)
for k in range(9): place(tictac(0.1), 8.15 + k * 0.2, 1, 0.3)
for a in (9.3, 12.17, 14.78): place(door(), a + 0.1, 0.8); place(low_bip(), a, 0.25); place(pop(420), a + 0.05, 0.3)
for a in (10.4, 11.1): place(click(), a, 0.6)
place(low_bip(), 11.35, 0.3)
place(whoosh(0.8), 13.15, 0.25)
for k in range(10): place(tick(0.05), 13.15 + k * 0.17, 1)
place(whoosh(0.5), 15.35, 0.35); place(pop(600), 15.45, 0.3)
place(sweep_down(1.1), 16.5, 0.7); place(thump(), 17.6, 0.45); place(low_bip(), 17.65, 0.3)
place(whoosh(0.5), 18.4, 0.35)
for i, a in enumerate((18.7, 19.05, 19.4)): place(ding(1320 + 220 * i, 0.6, 0.1), a)
place(coin(), 19.95, 1.0); place(click(), 20.3, 0.5)
place(whoosh(0.6), 21.3, 0.45); place(ding(1175, 1.4, 0.22), 26.0)
# --- voix + mixage ---
sr, v = wavfile.read('audio/r58.wav'); v = v.astype(np.float64) / 32768

if v.ndim > 1: v = v.mean(1)
v = resample_poly(v, SR, sr); v = v / (np.abs(v).max() + 1e-9) * 0.9
env = np.sqrt(np.convolve(np.pad(v, (0, max(0, N - len(v))))[:N] ** 2, np.ones(int(SR * 0.25)) / int(SR * 0.25), 'same'))
duck = 1 - 0.55 * np.minimum(1, env / 0.06)
buf *= 0.9; buf *= duck[:, None]
buf[:len(v), 0] += v[:N]; buf[:len(v), 1] += v[:N]
fade = int(SR * 0.6); buf[-fade:] *= np.linspace(1, 0, fade)[:, None]
buf = buf / max(1.0, np.abs(buf).max() / 0.97)
wavfile.write('audio/r58_mix.wav', SR, (buf * 32767).astype(np.int16)); print('ok', round(len(buf) / SR, 2))
