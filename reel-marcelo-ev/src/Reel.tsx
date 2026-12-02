import React from 'react';
import {AbsoluteFill, Audio, Sequence, interpolate, staticFile, useCurrentFrame, useVideoConfig} from 'remotion';
import {Zap} from 'lucide-react';
import guion from './guion.json';
import tiempos from './tiempos.json';
import {C, FraseCtx, Word, ease, fontFamily} from './lib';
import {Escenas} from './escenas';

export const FPS = 30;

/* ---------- Fondo ---------- */
const Fondo: React.FC = () => {
  const f = useCurrentFrame();
  const t = f / FPS;
  return (
    <AbsoluteFill style={{background: C.noche}}>
      <AbsoluteFill
        style={{
          background: `radial-gradient(circle at ${30 + Math.sin(t * 0.5) * 15}% ${25 + Math.cos(t * 0.4) * 8}%, ${C.azul}66 0%, transparent 45%),
            radial-gradient(circle at ${75 + Math.cos(t * 0.35) * 12}% ${80 + Math.sin(t * 0.45) * 8}%, ${C.magenta}40 0%, transparent 42%)`,
        }}
      />
      {/* Cuadrícula en perspectiva */}
      <AbsoluteFill style={{perspective: 900, overflow: 'hidden'}}>
        <div
          style={{
            position: 'absolute', left: -600, right: -600, top: 1150, height: 1400,
            transform: 'rotateX(68deg)', transformOrigin: 'top',
            backgroundImage: `linear-gradient(${C.cyan}38 2px, transparent 2px), linear-gradient(90deg, ${C.cyan}38 2px, transparent 2px)`,
            backgroundSize: '110px 110px', backgroundPosition: `0 ${(f * 3) % 110}px`,
            maskImage: 'linear-gradient(180deg, transparent 0%, #000 35%)', WebkitMaskImage: 'linear-gradient(180deg, transparent 0%, #000 35%)',
          }}
        />
      </AbsoluteFill>
      <AbsoluteFill style={{background: 'radial-gradient(ellipse at center, transparent 55%, rgba(0,0,0,.55) 100%)'}} />
    </AbsoluteFill>
  );
};

/* ---------- Marca fija arriba ---------- */
export const Marca: React.FC<{size?: number}> = ({size = 34}) => (
  <div style={{display: 'flex', alignItems: 'center', gap: size * 0.35, fontFamily, color: C.blanco, fontWeight: 800, fontSize: size, letterSpacing: size * 0.08}}>
    <div style={{width: size * 1.5, height: size * 1.5, borderRadius: size * 0.4, background: `linear-gradient(135deg, ${C.cyan}, ${C.azul})`, display: 'grid', placeItems: 'center', boxShadow: `0 0 ${size * 0.8}px ${C.cyan}88`}}>
      <Zap size={size} color={C.noche} fill={C.noche} strokeWidth={2.5} />
    </div>
    <div style={{lineHeight: 1.05}}>
      MARCELO AUTOS
      <div style={{color: C.cyan, fontSize: size * 0.72, letterSpacing: size * 0.22}}>ELÉCTRICOS</div>
    </div>
  </div>
);

/* ---------- Subtítulos ---------- */
type Tok = {w: string; s: number; e: number; key: boolean};
const tokens = (words: Word[]): Tok[] => {
  let inside = false;
  return words.map((x) => {
    const starts = x.w.startsWith('*');
    if (starts) inside = true;
    const key = inside;
    if (x.w.replace(/[.,:;!?¿¡]+$/, '').endsWith('*')) inside = false;
    return {...x, w: x.w.replace(/\*/g, ''), key};
  });
};
const chunks = (toks: Tok[]) => {
  const out: Tok[][] = [];
  let cur: Tok[] = [];
  toks.forEach((t, i) => {
    cur.push(t);
    const next = toks[i + 1];
    const brk = /[,.:;?!]$/.test(t.w) || cur.length >= 3 || (next && next.key !== t.key && cur.length >= 2);
    if (brk || !next) { out.push(cur); cur = []; }
  });
  return out;
};

const Subtitulos: React.FC = () => {
  const f = useCurrentFrame();
  const t = f / FPS;
  const all = guion.flatMap((g, i) => (g.sinSubs ? [] : chunks(tokens(tiempos.frases[i] as Word[]))));
  const idx = all.findIndex((c, i) => t >= c[0].s - 0.05 && (i + 1 >= all.length ? t <= c[c.length - 1].e + 0.4 : t < all[i + 1][0].s - 0.05 && t <= c[c.length - 1].e + 0.6));
  if (idx < 0) return null;
  const c = all[idx];
  const inF = Math.round((c[0].s - 0.05) * FPS);
  const pop = ease(f, inF, inF + 5);
  return (
    <div style={{position: 'absolute', left: 70, right: 70, top: 1345, display: 'flex', justifyContent: 'center', flexWrap: 'wrap', gap: '6px 20px', fontFamily, fontWeight: 900, fontSize: 76, textTransform: 'uppercase', transform: `translateY(${(1 - pop) * 24}px) scale(${0.92 + pop * 0.08})`, opacity: pop}}>
      {c.map((w, i) => {
        const on = t >= w.s - 0.03;
        return (
          <span key={i} style={{
            color: w.key ? C.noche : on ? C.blanco : C.plata + '99',
            background: w.key ? (on ? C.cyan : C.cyan + '55') : 'transparent',
            padding: w.key ? '0 14px' : 0, borderRadius: 14,
            textShadow: w.key ? 'none' : '0 4px 0 rgba(0,0,0,.55), 0 0 18px rgba(0,0,0,.6)',
            boxShadow: w.key && on ? `0 0 30px ${C.cyan}99` : 'none',
            transform: `scale(${on && t < w.e ? 1.06 : 1})`, display: 'inline-block',
          }}>{w.w}</span>
        );
      })}
    </div>
  );
};

/* ---------- Escenas ---------- */
const ventanas = () =>
  tiempos.frases.map((ws, i) => {
    const from = i === 0 ? 0 : Math.round((ws[0].s - 0.12) * FPS);
    const next = tiempos.frases[i + 1];
    const to = next ? Math.round((next[0].s - 0.12) * FPS) : Math.ceil(tiempos.duracion * FPS);
    return {from, dur: to - from};
  });

const Entrada: React.FC<{children: React.ReactNode}> = ({children}) => {
  const f = useCurrentFrame();
  const {durationInFrames} = useVideoConfig();
  const a = ease(f, 0, 7);
  const out = interpolate(f, [durationInFrames - 4, durationInFrames], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
  return (
    <AbsoluteFill style={{opacity: a * (1 - out * 0.6), transform: `translateY(${(1 - a) * 70}px) scale(${0.94 + a * 0.06 + out * 0.04})`, filter: `blur(${(1 - a) * 10 + out * 6}px)`}}>
      {children}
    </AbsoluteFill>
  );
};

export const Reel: React.FC = () => {
  const v = ventanas();
  return (
    <AbsoluteFill style={{fontFamily, color: C.blanco}}>
      <Fondo />
      {guion.map((g, i) => {
        const Comp = (Escenas as Record<string, React.FC>)[g.escena];
        return (
          <Sequence key={i} from={v[i].from} durationInFrames={v[i].dur} name={`${i + 1}. ${g.escena}`}>
            <FraseCtx.Provider value={{words: tiempos.frases[i] as Word[], start: v[i].from / FPS}}>
              <Entrada><Comp /></Entrada>
            </FraseCtx.Provider>
          </Sequence>
        );
      })}
      <div style={{position: 'absolute', top: 96, width: '100%', display: 'flex', justifyContent: 'center'}}><Marca /></div>
      <Subtitulos />
      {tiempos.voz ? <Audio src={staticFile(tiempos.voz)} /> : null}
    </AbsoluteFill>
  );
};

export const Portada: React.FC = () => (
  <AbsoluteFill style={{fontFamily, color: C.blanco}}>
    <Fondo />
    <div style={{position: 'absolute', top: 96, width: '100%', display: 'flex', justifyContent: 'center'}}><Marca /></div>
    <Escenas.PortadaTitulo />
  </AbsoluteFill>
);
