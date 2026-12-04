#!/usr/bin/env python3
"""Assemble la voix du R57 : corps (pauses plafonnées à 0,28 s) + marque + appel à l'action, 0,5 s entre les morceaux."""
import re, subprocess, numpy as np, soundfile as sf
def sil(f):
    o = subprocess.run(['ffmpeg','-hide_banner','-i',f,'-af','silencedetect=n=-38dB:d=0.12','-f','null','-'],capture_output=True,text=True).stderr
    return list(zip([float(x) for x in re.findall(r'silence_start: ([\d.]+)',o)],[float(x) for x in re.findall(r'silence_end: ([\d.]+)',o)]))
def load(f, maxp=0.28):
    x, sr = sf.read(f); s = sil(f); keep = []; cur = 0
    for a, b in s:
        if b - a > maxp:   # pause plafonnée à maxp (on retire le surplus au milieu)
            m = (a + b) / 2; r = (b - a - maxp) / 2; keep.append((cur, m - r)); cur = m + r
    keep.append((cur, len(x) / sr))
    y = np.concatenate([x[int(a*sr):int(b*sr)] for a, b in keep])
    nz = np.where(np.abs(y) > 0.01)[0]; y = y[max(0, nz[0]-int(0.05*sr)):nz[-1]+int(0.1*sr)]
    return y, sr
a, sr = load('audio/r57a_raw.wav'); b, _ = load('audio/r57b_raw.wav'); c, _ = load('audio/r57c_raw.wav')
z = np.zeros(int(0.5*sr)); lead = np.zeros(int(0.1*sr))
v = np.concatenate([lead, a, z, b, z, c, np.zeros(int(0.3*sr))])
sf.write('audio/r57_raw.wav', v, sr); print('corps', len(a)/sr, 'marque', len(b)/sr, 'cta', len(c)/sr, 'total', len(v)/sr, 'marque à', (len(lead)+len(a)+len(z))/sr, 'cta à', (len(lead)+len(a)+2*len(z)+len(b))/sr)
# Après atempo 1,05 (audio/r57.wav), la phrase « Une page par service. » a été retirée à la main (26,27 → 27,53 s) pour rester vers 48 s.
