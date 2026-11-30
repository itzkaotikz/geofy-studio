#!/usr/bin/env python3
"""SFX-Spur für Geofy-Wissensvideos: Whoosh bei Szenenstarts, Pop bei Schlüsselwörtern.
Usage: python3 sfx.py out/<name>.json out/sfx_<x>.wav"""
import sys, json, wave, numpy as np
SR = 48000
meta = json.load(open(sys.argv[1]))
total = meta['total'] + 1.0
buf = np.zeros(int(total * SR))
rng = np.random.default_rng(7)

def whoosh(d=0.55):
    n = int(d * SR); x = rng.standard_normal(n)
    # band-sweep: simple one-pole lowpass with rising cutoff
    y = np.zeros(n); a = 0.0
    for i in range(n):
        c = 0.02 + 0.25 * (i / n); a += c * (x[i] - a); y[i] = a
    env = np.sin(np.pi * np.linspace(0, 1, n)) ** 2
    return y * env / (np.abs(y).max() + 1e-9) * 0.6

def pop(d=0.09):
    n = int(d * SR); t = np.arange(n) / SR
    f = 900 * np.exp(-t * 25) + 380
    ph = 2 * np.pi * np.cumsum(f) / SR
    return np.sin(ph) * np.exp(-t * 45) * 0.55

W, Pp = whoosh(), pop()
def add(sig, t):
    i = int(max(0, t) * SR); j = min(len(buf), i + len(sig)); buf[i:j] += sig[:j - i]
# Seit 2026-11-30 (Feedback Efkan): Effekte leiser und seltener.
# Pops nur noch für Kernaussagen: höchstens 2 pro Szene, mindestens 2,5 s Abstand,
# nicht direkt an einem Whoosh. Lautstärke Pop 0,55 -> 0,30, Whoosh 0,6 -> 0,45.
POP_VOL, WH_VOL, SW_VOL = 0.30 / 0.55, 0.45 / 0.6, 0.45 / 0.6
POP_GAP, POP_MAX, SW_GAP = 2.5, 2, 3.0
whooshes = [sc['start'] - 0.25 for k, sc in enumerate(meta['scenes']) if k > 0]
for t in whooshes: add(W * WH_VOL, t)
starts = [sc['start'] for sc in meta['scenes']] + [1e9]
def scene_of(t): return max(i for i, s in enumerate(starts[:-1]) if s <= t + 1e-6) if t >= starts[0] else 0
last_pop, per_scene, last_sw = -1e9, {}, -1e9
for ev in sorted(meta['events'], key=lambda e: e['t']):
    t = ev['t']
    if ev.get('kind') == 'pop':
        k = scene_of(t)
        if t - last_pop < POP_GAP or per_scene.get(k, 0) >= POP_MAX: continue
        if any(abs(t - w) < 0.6 for w in whooshes): continue
        add(Pp * POP_VOL, t); last_pop = t; per_scene[k] = per_scene.get(k, 0) + 1; NP = globals().get('NP', 0) + 1; globals()['NP'] = NP
    if ev.get('kind') == 'swish':
        if t - last_sw < SW_GAP or any(abs(t - 0.2 - w) < 1.0 for w in whooshes): continue
        add(W * 0.7 * SW_VOL, t - 0.2); last_sw = t
buf = np.clip(buf, -1, 1)
with wave.open(sys.argv[2], 'wb') as w:
    w.setnchannels(1); w.setsampwidth(2); w.setframerate(SR)
    w.writeframes((buf * 32767).astype(np.int16).tobytes())
print('ok', len(meta['scenes']), 'scenes', len(meta['events']), 'events,', globals().get('NP', 0), 'pops gesetzt')
