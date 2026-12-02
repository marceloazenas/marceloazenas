import React, {createContext, useContext} from 'react';
import {Easing, interpolate, spring, useCurrentFrame, useVideoConfig} from 'remotion';
import {loadFont} from '@remotion/google-fonts/Montserrat';

export const {fontFamily} = loadFont('normal', {weights: ['500', '700', '800', '900'], subsets: ['latin']});

// Paleta de la marca
export const C = {
  noche: '#071329',
  plata: '#CBD5E1',
  azul: '#0284C7',
  cyan: '#00E5FF',
  magenta: '#FF2A85',
  blanco: '#F5F8FC',
};

export type Word = {w: string; s: number; e: number};

export const clean = (w: string) =>
  w.replace(/\*/g, '').toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/[^a-z0-9ñ]/g, '');

/** Contexto de la frase: sus palabras con tiempos relativos al inicio de la escena (en frames). */
export const FraseCtx = createContext<{words: Word[]; start: number}>({words: [], start: 0});

/** Frame (relativo a la escena) en que se dice la palabra que empieza por `key`. */
export const useAt = () => {
  const {words, start} = useContext(FraseCtx);
  const {fps} = useVideoConfig();
  return (key: string, n = 0) => {
    const k = clean(key);
    const hits = words.filter((w) => clean(w.w).startsWith(k));
    const w = hits[n] ?? hits[0];
    if (!w) throw new Error(`Palabra "${key}" no está en: ${words.map((x) => x.w).join(' ')}`);
    return Math.round((w.s - start) * fps);
  };
};

/** Muelle de entrada que arranca en el frame `from`. */
export const usePop = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  return (from: number, damping = 12) => spring({frame: frame - from, fps, config: {damping, stiffness: 180, mass: 0.6}});
};

export const ease = (frame: number, a: number, b: number, from = 0, to = 1) =>
  interpolate(frame, [a, b], [from, to], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: Easing.out(Easing.cubic)});

/** Texto con *palabras clave* en caja de color. */
export const Rich: React.FC<{t: string; color?: string; ink?: string}> = ({t, color = C.cyan, ink = C.noche}) => (
  <>
    {t.split(/(\*[^*]+\*)/).map((p, i) =>
      p.startsWith('*') ? (
        <span key={i} style={{background: color, color: ink, padding: '0 .18em', borderRadius: '.14em', boxDecorationBreak: 'clone', WebkitBoxDecorationBreak: 'clone'}}>
          {p.slice(1, -1)}
        </span>
      ) : (
        <span key={i}>{p}</span>
      ),
    )}
  </>
);

/** Onda de toque de dedo en (x,y) a partir de `at`. */
export const Tap: React.FC<{x: number; y: number; at: number}> = ({x, y, at}) => {
  const frame = useCurrentFrame();
  const d = frame - at;
  if (d < -8 || d > 22) return null;
  const finger = ease(frame, at - 8, at, 0, 1);
  const r = ease(frame, at, at + 16, 0, 1);
  return (
    <div style={{position: 'absolute', left: x, top: y, pointerEvents: 'none'}}>
      <div style={{position: 'absolute', width: 140 * r + 40, height: 140 * r + 40, left: -(140 * r + 40) / 2, top: -(140 * r + 40) / 2, borderRadius: '50%', border: `6px solid ${C.cyan}`, opacity: d < 0 ? 0 : 1 - r}} />
      <div style={{position: 'absolute', width: 56, height: 56, left: -28, top: -28, borderRadius: '50%', background: 'rgba(255,255,255,.85)', boxShadow: `0 0 0 6px ${C.magenta}`, opacity: finger * (d > 12 ? 1 - (d - 12) / 10 : 1), transform: `scale(${d < 0 ? 1.3 - finger * 0.3 : 1})`}} />
    </div>
  );
};
