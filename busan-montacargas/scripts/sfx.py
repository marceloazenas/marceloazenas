"""Genera efectos de sonido sintéticos en public/sfx (wav 44.1 kHz)."""
import numpy as np, wave, pathlib
SR = 44100
out = pathlib.Path(__file__).resolve().parent.parent / 'public/sfx'
rng = np.random.default_rng(7)
def save(name, x):
    x = x / (np.abs(x).max() + 1e-9) * 0.9
    with wave.open(str(out / f'{name}.wav'), 'w') as w:
        w.setnchannels(1); w.setsampwidth(2); w.setframerate(SR)
        w.writeframes((x * 32767).astype(np.int16).tobytes())
def t(d): return np.arange(int(SR * d)) / SR
def lowpass(x, a):  # filtro de un polo, a en (0,1) variable o escalar
    y = np.zeros_like(x); acc = 0.0
    a = np.broadcast_to(a, x.shape)
    for i in range(len(x)):
        acc += a[i] * (x[i] - acc); y[i] = acc
    return y
# whoosh: ruido con barrido de filtro y envolvente en campana
d = t(0.45); n = rng.standard_normal(len(d))
sweep = 0.02 + 0.25 * np.sin(np.pi * d / d[-1]) ** 2
wh = lowpass(n, sweep) * np.sin(np.pi * d / d[-1]) ** 1.5
save('whoosh', wh)
# pop: blip corto con subida de tono
d = t(0.09); f = 500 + 900 * d / d[-1]
save('pop', np.sin(2 * np.pi * np.cumsum(f) / SR) * np.exp(-d * 40))
# ding: campana (armónicos inarmónicos) con caída
d = t(0.9)
ding = sum(a * np.sin(2 * np.pi * fr * d) for fr, a in [(1320, 1), (2640, .4), (3960, .2), (1980, .25)]) * np.exp(-d * 6)
save('ding', ding)
# impacto: golpe grave + ruido
d = t(0.7)
boom = np.sin(2 * np.pi * (55 + 60 * np.exp(-d * 18)) * d) * np.exp(-d * 5) + 0.35 * lowpass(rng.standard_normal(len(d)), 0.08) * np.exp(-d * 14)
save('impact', boom)
# tic: clic seco
d = t(0.03)
save('tick', rng.standard_normal(len(d)) * np.exp(-d * 300) + np.sin(2 * np.pi * 2500 * d) * np.exp(-d * 200))
# riser corto para el CTA
d = t(1.0); f = 200 + 900 * (d / d[-1]) ** 2
save('riser', (np.sin(2 * np.pi * np.cumsum(f) / SR) * 0.4 + 0.6 * lowpass(rng.standard_normal(len(d)), 0.05 + 0.3 * d / d[-1])) * (d / d[-1]) ** 2)
print('ok', sorted(p.name for p in out.iterdir()))
