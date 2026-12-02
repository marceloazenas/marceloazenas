"""Sincroniza el reel con la voz grabada.

Uso: python3 -I scripts/alinear.py AUDIO [--modelo RUTA_FASTER_WHISPER]
- Normaliza el volumen y deja public/voz.mp3
- Transcribe con faster-whisper (tiempos por palabra)
- Asigna un tiempo a cada palabra del guion (src/guion.json) y escribe src/tiempos.json
- Avisa de frases que no coinciden con lo grabado
"""
import argparse, difflib, json, pathlib, re, subprocess, unicodedata, wave
import numpy as np

root = pathlib.Path(__file__).resolve().parent.parent
ap = argparse.ArgumentParser()
ap.add_argument('audio')
ap.add_argument('--modelo', required=True)
a = ap.parse_args()

def clean(w):
    w = unicodedata.normalize('NFD', w.lower().replace('*', ''))
    return re.sub(r'[^a-z0-9ñ]', '', ''.join(c for c in w if unicodedata.category(c) != 'Mn'))

voz = root / 'public/voz.mp3'
wav = root / 'out/voz16k.wav'
wav.parent.mkdir(exist_ok=True)
subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', a.audio, '-af', 'loudnorm=I=-14:TP=-1.5:LRA=11', '-ar', '44100', '-b:a', '192k', str(voz)], check=True)
subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', str(voz), '-ac', '1', '-ar', '16000', str(wav)], check=True)
w = wave.open(str(wav)); dur = w.getnframes() / 16000
audio = np.frombuffer(w.readframes(w.getnframes()), dtype=np.int16).astype(np.float32) / 32768

from faster_whisper import WhisperModel
guion = json.loads((root / 'src/guion.json').read_text())
prompt = ' '.join(f['texto'].replace('*', '') for f in guion)
m = WhisperModel(a.modelo, device='cpu', compute_type='int8')
segs, _ = m.transcribe(audio, language='es', word_timestamps=True, initial_prompt=prompt)
heard = [(x.word.strip(), x.start, x.end) for s in segs for x in s.words]
print('Transcripción:', ' '.join(h[0] for h in heard))

script = [(i, wd) for i, f in enumerate(guion) for wd in f['texto'].split()]
A, B = [clean(wd) for _, wd in script], [clean(h[0]) for h in heard]
times = [None] * len(script)
for tag, i1, i2, j1, j2 in difflib.SequenceMatcher(None, A, B, autojunk=False).get_opcodes():
    if tag == 'equal' or (tag == 'replace' and i2 - i1 == j2 - j1):
        for k in range(i2 - i1):
            times[i1 + k] = (heard[j1 + k][1], heard[j1 + k][2])
    elif tag == 'replace' and j2 > j1:  # reparte el tramo oído entre las palabras del guion
        s0, e0 = heard[j1][1], heard[j2 - 1][2]
        n = i2 - i1
        for k in range(n):
            times[i1 + k] = (s0 + (e0 - s0) * k / n, s0 + (e0 - s0) * (k + 1) / n)
# palabras sin tiempo: interpolar entre vecinas
for k in range(len(times)):
    if times[k] is None:
        prev = next((times[j][1] for j in range(k - 1, -1, -1) if times[j]), 0.0)
        nxt = next((times[j][0] for j in range(k + 1, len(times)) if times[j]), dur)
        times[k] = (prev, max(prev + 0.05, min(nxt, prev + 0.3)))

frases = [[] for _ in guion]
for (i, wd), (s, e) in zip(script, times):
    frases[i].append({'w': wd, 's': round(s, 3), 'e': round(e, 3)})
for i, f in enumerate(guion):
    ref = clean(f['texto']); got = clean(' '.join(h[0] for h in heard if frases[i][0]['s'] - 0.05 <= h[1] <= frases[i][-1]['e'] + 0.05))
    r = difflib.SequenceMatcher(None, ref, got).ratio()
    print(f"{'AVISO ' if r < 0.8 else ''}{i + 1:2d}. {frases[i][0]['s']:6.2f}s coincide {r:.0%}  {f['texto'][:60]}")
fin = max(dur, frases[-1][-1]['e']) + 1.0
(root / 'src/tiempos.json').write_text(json.dumps({'voz': 'voz.mp3', 'duracion': round(fin, 2), 'frases': frases}, ensure_ascii=False, indent=1))
print(f'OK: src/tiempos.json ({fin:.1f} s)')
