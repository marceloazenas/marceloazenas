"""Genera src/tiempos.json con tiempos estimados (sin voz): ~2,7 palabras/s."""
import json, pathlib, re
root = pathlib.Path(__file__).resolve().parent.parent
guion = json.loads((root / 'src/guion.json').read_text())
t, out = 0.3, []
for f in guion:
    words = []
    for w in f['texto'].split():
        d = 0.22 + 0.035 * len(re.sub(r'\W', '', w))
        if w.rstrip('*')[-1:] in ',:': d += 0.18
        words.append({'w': w, 's': round(t, 3), 'e': round(t + d, 3)})
        t += d
    t += 0.35
    out.append(words)
(root / 'src/tiempos.json').write_text(json.dumps({'voz': None, 'duracion': round(t + 0.6, 2), 'frases': out}, ensure_ascii=False, indent=1))
print('duración', round(t + 0.6, 2), 's')
