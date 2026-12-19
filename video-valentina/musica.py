"""Vals nostalgico original (piano, cuerdas y glockenspiel) sintetizado con numpy.

Uso: python3 musica.py duracion_segundos salida.wav
Melodia y armonia compuestas para este proyecto (no es una pieza existente).
"""
import sys
import wave

import numpy as np

SR = 44100
BPM = 100
BEAT = 60 / BPM
BAR = 3 * BEAT

ACORDES = {  # bajo, notas del acorde (MIDI)
    "F": (41, [65, 69, 72]), "Am": (45, [64, 69, 72]), "Dm": (38, [62, 65, 69]),
    "Bb": (46, [62, 65, 70]), "F/C": (36, [65, 69, 72]), "Gm": (43, [62, 67, 70]),
    "C7": (36, [64, 67, 70]), "C": (36, [64, 67, 72]),
}
A_ACORDES = ["F", "Am", "Dm", "Bb", "F/C", "Gm", "C7", "F"]
A_MELO = [[(69, 1.5), (67, .5), (65, 1)], [(64, 1), (69, 1), (72, 1)], [(74, 2), (72, 1)],
          [(70, 1), (69, 1), (67, 1)], [(69, 1.5), (72, .5), (77, 1)], [(74, 1), (70, 1), (67, 1)],
          [(64, 1), (67, 1), (70, 1)], [(69, 3)]]
B_ACORDES = ["Bb", "C", "Am", "Dm", "Gm", "C", "F", "C7"]
B_MELO = [[(74, 1.5), (72, .5), (70, 1)], [(72, 1), (76, 1), (79, 1)], [(76, 2), (72, 1)],
          [(77, 1), (76, 1), (74, 1)], [(70, 1.5), (74, .5), (79, 1)], [(77, 1), (76, 1), (72, 1)],
          [(72, 1), (69, 1), (65, 1)], [(67, 2), (64, 1)]]


def hz(m):
    return 440.0 * 2 ** ((m - 69) / 12)


def piano(m, dur, vel):
    f = hz(m)
    n = int((dur + 1.8) * SR)
    t = np.arange(n) / SR
    s = np.zeros(n)
    for k in range(1, 9):
        fk = f * k * (1 + 0.0004 * k * k)
        if fk > SR / 2.2:
            break
        decay = 1.2 + 0.9 * k + f / 400
        s += (1 / k ** 1.4) * np.sin(2 * np.pi * fk * t) * np.exp(-decay * t)
    s *= np.minimum(1, t / 0.004)
    # apagar suave al soltar
    rel = np.clip(1 - (t - dur) / 0.6, 0, 1) ** 2
    return vel * s * np.where(t > dur, rel, 1)


def glock(m, vel):
    f = hz(m + 12)
    t = np.arange(int(2.0 * SR)) / SR
    s = np.sin(2 * np.pi * f * t) * np.exp(-3 * t) + 0.3 * np.sin(2 * np.pi * f * 2.76 * t) * np.exp(-9 * t)
    return vel * s * np.minimum(1, t / 0.002)


def cuerdas(notas, dur, vel):
    n = int((dur + 0.8) * SR)
    t = np.arange(n) / SR
    s = np.zeros(n)
    for m in notas:
        f = hz(m)
        vib = 1 + 0.003 * np.sin(2 * np.pi * 5.2 * t)
        for k in range(1, 6):
            s += (0.5 / k ** 1.8) * np.sin(2 * np.pi * f * k * vib * t + k)
    env = np.minimum(1, t / 0.5) * np.clip(1 - (t - dur) / 0.8, 0, 1)
    return vel * s * env


def agregar(pista, sonido, inicio):
    i = int(inicio * SR)
    if i >= len(pista):
        return
    fin = min(len(pista), i + len(sonido))
    pista[i:fin] += sonido[: fin - i]


def reverb(x, segundos=2.2, mezcla=0.28):
    rng = np.random.default_rng(7)
    n = int(segundos * SR)
    ir = rng.standard_normal(n) * np.exp(-np.arange(n) / SR * 3.2)
    ir[:int(0.02 * SR)] = 0
    size = 1 << int(np.ceil(np.log2(len(x) + n)))
    wet = np.fft.irfft(np.fft.rfft(x, size) * np.fft.rfft(ir, size), size)[: len(x)]
    wet /= np.max(np.abs(wet)) + 1e-9
    return (1 - mezcla) * x / (np.max(np.abs(x)) + 1e-9) + mezcla * wet


def main():
    duracion = float(sys.argv[1])
    salida = sys.argv[2]
    total = duracion + 3
    L = np.zeros(int(total * SR))
    R = np.zeros_like(L)

    # Estructura: intro (4 compases) y luego A B A B... con variaciones.
    secciones = [("intro", ["F", "Dm", "Bb", "C7"], None)]
    vuelta = 0
    while 4 * BAR + len(secciones[1:]) * 8 * BAR < total:
        par = (A_ACORDES, A_MELO) if len(secciones) % 2 == 1 else (B_ACORDES, B_MELO)
        secciones.append((vuelta, *par))
        vuelta += 1

    t0 = 0.0
    for idx, (nombre, acordes, melo) in enumerate(secciones):
        for b, ac in enumerate(acordes):
            tb = t0 + b * BAR
            bajo, notas = ACORDES[ac]
            agregar(L, piano(bajo, BEAT * 1.6, 0.55), tb)
            agregar(R, piano(bajo, BEAT * 1.6, 0.45), tb)
            for beat in (1, 2):
                for m in notas:
                    agregar(L, piano(m - 12, BEAT * 0.8, 0.13), tb + beat * BEAT)
                    agregar(R, piano(m - 12, BEAT * 0.8, 0.16), tb + beat * BEAT)
            if nombre != "intro" and nombre >= 1:
                c = cuerdas(notas, BAR, 0.05 + 0.015 * min(nombre, 3))
                agregar(L, c * 0.9, tb)
                agregar(R, c, tb)
            if melo is not None:
                tm = tb
                for m, d in melo[b]:
                    v = 0.42 + 0.06 * (d >= 1.5)
                    agregar(L, piano(m, d * BEAT * 0.95, v * 0.95), tm)
                    agregar(R, piano(m, d * BEAT * 0.95, v), tm)
                    if nombre != "intro" and nombre % 2 == 0 and nombre >= 2:
                        agregar(L, glock(m, 0.10), tm)
                        agregar(R, glock(m, 0.12), tm)
                    tm += d * BEAT
            else:  # intro: caja de musica con arpegio
                for j, m in enumerate(notas + [notas[1]]):
                    agregar(L, glock(m, 0.09), tb + j * BEAT * 0.75)
                    agregar(R, glock(m, 0.11), tb + j * BEAT * 0.75)
        t0 += len(acordes) * BAR

    mix = np.stack([reverb(L), reverb(R)], axis=1)
    n = int(duracion * SR)
    mix = mix[:n]
    fade_in, fade_out = int(0.5 * SR), int(4.5 * SR)
    mix[:fade_in] *= np.linspace(0, 1, fade_in)[:, None]
    mix[-fade_out:] *= (np.linspace(1, 0, fade_out) ** 1.5)[:, None]
    mix *= 0.85 / np.max(np.abs(mix))
    with wave.open(salida, "wb") as w:
        w.setnchannels(2)
        w.setsampwidth(2)
        w.setframerate(SR)
        w.writeframes((mix * 32767).astype("<i2").tobytes())
    print(f"Musica: {salida} ({duracion:.1f} s)")


if __name__ == "__main__":
    main()
