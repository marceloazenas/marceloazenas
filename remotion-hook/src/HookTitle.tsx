import React from 'react';
import {
  AbsoluteFill,
  Easing,
  interpolate,
  OffthreadVideo,
  spring,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from 'remotion';
import {linearTiming, TransitionSeries} from '@remotion/transitions';
import {wipe} from '@remotion/transitions/wipe';
import {slide} from '@remotion/transitions/slide';
import {loadFont} from '@remotion/google-fonts/Inter';

const {fontFamily} = loadFont('normal', {weights: ['700', '900'], subsets: ['latin']});

export type Scene = {
  id: string;
  /** Duración visible en frames (sin contar el solape de la transición). */
  frames: number;
  /** Colores del fondo provisional [claro, oscuro]. */
  colors: [string, string];
  /** Clip real dentro de /public (opcional). Si existe, sustituye al fondo provisional. */
  src?: string;
};

export type HookTitleProps = {
  kicker: string;
  highlight: string;
  line2: string;
  scenes: Scene[];
};

const TRANSITION = 8;

export const hookTitleSchemaDefaults: HookTitleProps = {
  kicker: 'GTA 6 details',
  highlight: 'nobody',
  line2: 'noticed',
  scenes: [
    {id: 's011-vice-highway', frames: 30, colors: ['#ff8a00', '#b31200']},
    {id: 's027-sunset-dock', frames: 60, colors: ['#7b5cff', '#1a06b8']},
    {id: 's012-muscle-beach', frames: 68, colors: ['#11a37a', '#04261b']},
    {id: 's001-stilt-house', frames: 52, colors: ['#1d6bff', '#0018a8']},
  ],
};

export const totalFrames = (scenes: Scene[]) => scenes.reduce((a, s) => a + s.frames, 0);

/* ---------- Fondos ---------- */

const Placeholder: React.FC<{colors: [string, string]; seed: number}> = ({colors, seed}) => {
  const frame = useCurrentFrame();
  const t = frame / 30;
  const x = 50 + Math.sin(t * 0.9 + seed) * 22;
  const y = 35 + Math.cos(t * 0.7 + seed * 2) * 18;
  const x2 = 50 - Math.sin(t * 0.6 + seed) * 30;
  return (
    <AbsoluteFill
      style={{
        background: `radial-gradient(circle at ${x}% ${y}%, ${colors[0]} 0%, transparent 55%),
          radial-gradient(circle at ${x2}% 85%, ${colors[0]}aa 0%, transparent 50%),
          linear-gradient(160deg, ${colors[1]} 0%, ${colors[0]} 100%)`,
      }}
    >
      <AbsoluteFill
        style={{
          backgroundImage:
            'linear-gradient(rgba(255,255,255,.06) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,.06) 1px, transparent 1px)',
          backgroundSize: '72px 72px',
          transform: `translateY(${(frame * 0.6) % 72}px)`,
        }}
      />
    </AbsoluteFill>
  );
};

const SceneBg: React.FC<{scene: Scene; index: number}> = ({scene, index}) => {
  const frame = useCurrentFrame();
  const {durationInFrames} = useVideoConfig();
  // Ken Burns suave en cada escena.
  const scale = interpolate(frame, [0, durationInFrames], [1.08, 1], {extrapolateRight: 'clamp'});
  return (
    <AbsoluteFill style={{transform: `scale(${scale})`}}>
      {scene.src ? (
        <OffthreadVideo src={staticFile(scene.src)} muted style={{width: '100%', height: '100%', objectFit: 'cover'}} />
      ) : (
        <Placeholder colors={scene.colors} seed={index * 1.7} />
      )}
      {/* Viñeta superior para que el título siempre se lea */}
      <AbsoluteFill style={{background: 'linear-gradient(180deg, rgba(0,0,0,.35) 0%, transparent 40%)'}} />
    </AbsoluteFill>
  );
};

/* ---------- Título ---------- */

const Title: React.FC<HookTitleProps> = ({kicker, highlight, line2, scenes}) => {
  const frame = useCurrentFrame();
  const {fps, durationInFrames} = useVideoConfig();

  const pop = (delay: number, damping = 11) =>
    spring({frame: frame - delay, fps, config: {damping, stiffness: 170, mass: 0.7}});

  const kickerIn = pop(0);
  const l1 = pop(4);
  const l2 = pop(9);

  // Barrido del degradado en "nobody".
  const sweep = interpolate(frame, [10, 24], [0, 100], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: Easing.out(Easing.cubic),
  });

  // Golpe de escala en cada corte de escena.
  let acc = 0;
  let punch = 0;
  scenes.slice(0, -1).forEach((s) => {
    acc += s.frames;
    const d = frame - acc + TRANSITION / 2;
    if (d >= 0 && d < 12) punch = Math.max(punch, Math.sin((d / 12) * Math.PI) * 0.06);
  });

  const float = Math.sin(frame / 14) * 6;
  const glow = 0.45 + Math.sin(frame / 8) * 0.2;

  // Salida al final.
  const out = interpolate(frame, [durationInFrames - 10, durationInFrames], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: Easing.in(Easing.cubic),
  });

  const box: React.CSSProperties = {
    background: '#fbf7ee',
    color: '#0b0b0b',
    borderRadius: 14,
    padding: '0 28px',
    lineHeight: 1.05,
    boxShadow: '0 18px 40px rgba(0,0,0,.35)',
  };

  return (
    <AbsoluteFill
      style={{
        alignItems: 'center',
        top: 170,
        fontFamily,
        transform: `translateY(${float - out * 80}px) scale(${1 + punch})`,
        opacity: 1 - out,
      }}
    >
      <div style={{display: 'flex', flexDirection: 'column', alignItems: 'center'}}>
        <div
          style={{
            ...box,
            fontSize: 60,
            fontWeight: 700,
            padding: '6px 22px',
            borderRadius: 10,
            transform: `translateY(${(1 - kickerIn) * 40}px) rotate(${(1 - kickerIn) * -8}deg) scale(${kickerIn})`,
            marginBottom: -8,
            zIndex: 2,
          }}
        >
          {kicker}
        </div>
        <div
          style={{
            ...box,
            fontSize: 185,
            fontWeight: 900,
            letterSpacing: -4,
            transform: `translateX(${(1 - l1) * -700}px) rotate(${(1 - l1) * -6}deg)`,
            backgroundImage: `linear-gradient(90deg, #ff4fa3, #ffb347)`,
            backgroundSize: `${sweep}% 100%`,
            backgroundRepeat: 'no-repeat',
            backgroundColor: '#fbf7ee',
            boxShadow: `0 18px 40px rgba(0,0,0,.35), 0 0 ${60 * glow}px rgba(255,90,160,${glow})`,
          }}
        >
          {highlight}
        </div>
        <div
          style={{
            ...box,
            fontSize: 185,
            fontWeight: 900,
            letterSpacing: -4,
            transform: `translateX(${(1 - l2) * 700}px) rotate(${(1 - l2) * 6}deg)`,
          }}
        >
          {line2}
        </div>
      </div>
    </AbsoluteFill>
  );
};

/* ---------- Composición ---------- */

export const HookTitle: React.FC<HookTitleProps> = (props) => {
  const presentations = [
    wipe({direction: 'from-left'}),
    slide({direction: 'from-bottom'}),
    wipe({direction: 'from-top-right'}),
  ];
  return (
    <AbsoluteFill style={{backgroundColor: '#000'}}>
      <TransitionSeries>
        {props.scenes.flatMap((scene, i) => {
          const isLast = i === props.scenes.length - 1;
          // Cada escena se alarga lo que solapa con la transición siguiente, así la duración total no cambia.
          const dur = scene.frames + (isLast ? 0 : TRANSITION);
          const seq = (
            <TransitionSeries.Sequence key={scene.id} durationInFrames={dur}>
              <SceneBg scene={scene} index={i} />
            </TransitionSeries.Sequence>
          );
          if (isLast) return [seq];
          return [
            seq,
            <TransitionSeries.Transition
              key={`${scene.id}-t`}
              presentation={presentations[i % presentations.length]}
              timing={linearTiming({durationInFrames: TRANSITION})}
            />,
          ];
        })}
      </TransitionSeries>
      <Title {...props} />
    </AbsoluteFill>
  );
};
