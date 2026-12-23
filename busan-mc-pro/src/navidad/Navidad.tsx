import React from 'react';
import {AbsoluteFill, Audio, Img, OffthreadVideo, Sequence, staticFile, useCurrentFrame, random, interpolate} from 'remotion';
import {Wrench, PaintRoller, Cpu, Cog, Flame, Smile, HeartHandshake, Crosshair, ShieldCheck, CalendarCheck, Users, Heart, HeartPulse, Route, MessageCircle, Star, Sparkles} from 'lucide-react';
import {fontFamily, FPS, C, lin, suave, sp, Cabecera, Subtitulos, Sfx} from '../aprende/comun';
import pal from '../voz/n1.json';

export const DUR_N = 38.5;
const ORO = '#F2C14E';

type Plano = {src: string; a: number; b: number; desde?: number; vel?: number; chip?: string; icono?: React.FC<{size?: number; color?: string}>; tc?: number};
const w = (txt: string, n = 1) => {
  let k = 0;
  for (const p of pal) if (p.text.toLowerCase().replace(/[.,]/g, '') === txt && ++k === n) return p.start;
  throw new Error('palabra ' + txt);
};

const PLANOS: Plano[] = [
  {src: 'clips/nav/g1095.mp4', a: 0, b: w('pasó')},
  {src: 'clips/nav/a2.mp4', a: w('pasó'), b: w('mecánicos'), chip: 'Nuestro equipo', icono: Users, tc: w('equipo')},
  {src: 'clips/personal/p4505.mp4', a: w('mecánicos'), b: w('chapistas'), desde: 1.2, chip: 'Mecánica', icono: Wrench},
  {src: 'clips/nav/k1111.mp4', a: w('chapistas'), b: w('técnicos'), chip: 'Chapa y pintura', icono: PaintRoller},
  {src: 'clips/8180.mp4', a: w('técnicos'), b: w('torneros'), desde: 1, chip: 'Electrónica', icono: Cpu},
  {src: 'clips/7977.mp4', a: w('torneros'), b: w('soldadores'), desde: 0.3, chip: 'Tornería', icono: Cog},
  {src: 'clips/1246.mp4', a: w('soldadores'), b: w('y', 2), desde: 0.5, chip: 'Maestranza', icono: Flame},
  {src: 'clips/nav/k1107.mp4', a: w('y', 2), b: w('gente'), chip: 'Atención al cliente', icono: Smile, tc: w('reciben')},
  {src: 'clips/8160.mp4', a: w('gente'), b: w('precisión'), desde: 2, chip: 'Dedicación', icono: HeartHandshake, tc: w('dedicación')},
  {src: 'clips/8143.mp4', a: w('precisión'), b: w('compromiso'), desde: 1, chip: 'Precisión', icono: Crosshair},
  {src: 'clips/nav/c11.mp4', a: w('compromiso'), b: w('todos'), chip: 'Compromiso', icono: ShieldCheck},
  {src: 'clips/7931.mp4', a: w('todos'), b: w('hoy') - 0.1, desde: 1, chip: 'Todos los días', icono: CalendarCheck},
  {src: 'clips/personal/p7512.mp4', a: w('hoy') - 0.1, b: w('se', 1), chip: 'Equipo BUSAN', icono: Users, tc: w('equipo', 2)},
  {src: 'clips/personal/p7505.mp4', a: w('se', 1), b: w('y', 4), desde: 1.2, chip: '¡A celebrar!', icono: Sparkles, tc: w('celebrar')},
  {src: 'clips/personal/p7508.mp4', a: w('y', 4), b: w('nuestros'), desde: 0.5, chip: '¡Gracias!', icono: Heart, tc: w('agradecerles')},
  {src: 'clips/personal/p7509.mp4', a: w('nuestros'), b: w('desde') - 0.15},
];
const T_TARJ = w('desde') - 0.15;
const T_CIERRE = w('busan', 3) - 0.1;

const Brillos: React.FC<{t: number; n: number; fuerza?: number}> = ({t, n, fuerza = 1}) => (
  <AbsoluteFill style={{pointerEvents: 'none'}}>
    {new Array(n).fill(0).map((_, i) => {
      const x = random('bx' + i) * 1080;
      const vel = 40 + random('bv' + i) * 70;
      const fase = random('bf' + i) * 1920;
      const y = 1980 - ((t * vel + fase) % 2060);
      const r = 4 + random('br' + i) * 12;
      const tw = 0.45 + 0.55 * Math.abs(Math.sin(t * (1 + random('bt' + i) * 2) + i));
      const oro = random('bc' + i) > 0.35;
      return <div key={i} style={{position: 'absolute', left: x + Math.sin(t + i) * 18, top: y, width: r, height: r, borderRadius: '50%', background: oro ? ORO : '#FFFFFF',
        opacity: tw * 0.75 * fuerza, boxShadow: `0 0 ${r * 2.2}px ${oro ? ORO : '#FFFFFF'}`, filter: r > 12 ? 'blur(2px)' : 'none'}} />;
    })}
  </AbsoluteFill>
);

const Chip: React.FC<{t: number; t0: number; texto: string; Icono: React.FC<{size?: number; color?: string}>}> = ({t, t0, texto, Icono}) => {
  const p = sp(t, t0, 12);
  return (
    <div style={{position: 'absolute', top: 300, left: 0, right: 0, display: 'flex', justifyContent: 'center', transform: `scale(${p})`, opacity: Math.min(1, p * 2)}}>
      <div style={{display: 'flex', alignItems: 'center', gap: 16, background: C.amarillo, color: C.noche, padding: '8px 34px 8px 22px', borderRadius: 999, fontFamily, fontWeight: 900, fontSize: 58,
        boxShadow: '0 10px 30px rgba(0,0,0,.45)'}}>
        <Icono size={54} color={C.noche} />{texto}
      </div>
    </div>
  );
};

const Tomas: React.FC<{t: number}> = ({t}) => (
  <AbsoluteFill>
    {PLANOS.map((p, i) => {
      const fin = (PLANOS[i + 1]?.a ?? p.b) + 0.25;
      const o = i === 0 ? 1 : lin(t, p.a, p.a + 0.22);
      const z = 1.04 + (t - p.a) * 0.035;
      return (
        <Sequence key={i} from={Math.round(p.a * FPS)} durationInFrames={Math.round((fin - p.a) * FPS)} layout="none">
          <AbsoluteFill style={{opacity: o}}>
            <OffthreadVideo src={staticFile(p.src)} muted startFrom={Math.round((p.desde ?? 0) * FPS)} playbackRate={p.vel ?? 1}
              style={{width: '100%', height: '100%', objectFit: 'cover', transform: `scale(${z})`, filter: 'contrast(1.06) saturate(1.12) brightness(1.03)'}} />
          </AbsoluteFill>
        </Sequence>
      );
    })}
    <AbsoluteFill style={{background: 'linear-gradient(180deg, rgba(10,26,79,.88) 0%, rgba(10,26,79,.25) 24%, transparent 40%, transparent 58%, rgba(10,26,79,.75) 80%, rgba(5,13,46,.92) 100%)'}} />
    {PLANOS.map((p, i) => p.chip && t >= p.a && t < p.b + 0.05 ? <Chip key={i} t={t} t0={p.tc ?? p.a + 0.05} texto={p.chip} Icono={p.icono!} /> : null)}
  </AbsoluteFill>
);

const Tarjeta: React.FC<{t: number}> = ({t}) => {
  if (t < T_TARJ || t > T_CIERRE + 0.4) return null;
  const o = lin(t, T_TARJ, T_TARJ + 0.4) * lin(t, T_CIERRE, T_CIERRE + 0.35, 1, 0);
  const t0 = sp(t, T_TARJ + 0.15, 12), td = sp(t, w('desde'), 12), t1 = sp(t, w('feliz') - 0.1, 10), t2 = sp(t, w('navidad') - 0.05, 9), t3 = sp(t, w('próspero') - 0.1, 12), t4 = sp(t, w('año', 2) + 0.25, 10);
  const items: [string, React.FC<{size?: number; color?: string}>, number][] = [['Salud', HeartPulse, w('salud')], ['Trabajo', Wrench, w('trabajo')], ['Buenos caminos', Route, w('buenos')]];
  const giro = (t - T_TARJ) * 25;
  return (
    <AbsoluteFill style={{opacity: o}}>
      <Img src={staticFile('fotos/nav/f2.jpg')} style={{width: '100%', height: '100%', objectFit: 'cover', filter: 'blur(7px) brightness(.85) saturate(1.2)', transform: `scale(${1.12 + (t - T_TARJ) * 0.01})`}} />
      <AbsoluteFill style={{background: `radial-gradient(ellipse at 50% 46%, rgba(35,80,216,.45) 0%, rgba(10,26,79,.78) 55%, rgba(5,13,46,.95) 100%)`}} />
      <Brillos t={t} n={46} fuerza={1.1} />
      <AbsoluteFill style={{alignItems: 'center', fontFamily}}>
        <div style={{position: 'absolute', top: 440, display: 'flex', gap: 26, alignItems: 'center', opacity: t0, transform: `scale(${0.6 + 0.4 * t0})`}}>
          <div style={{width: 130, height: 4, background: `linear-gradient(90deg, transparent, ${ORO})`}} />
          <div style={{transform: `rotate(${giro}deg)`}}><Star size={70} color={ORO} fill={ORO} /></div>
          <div style={{width: 130, height: 4, background: `linear-gradient(270deg, transparent, ${ORO})`}} />
        </div>
        <div style={{position: 'absolute', top: 545, fontWeight: 700, fontSize: 54, color: C.plata, opacity: td, transform: `translateY(${(1 - td) * 30}px)`}}>Desde BUSAN les deseamos</div>
        <div style={{position: 'absolute', top: 625, fontWeight: 800, fontSize: 96, color: C.blanco, letterSpacing: 4, opacity: t1, transform: `translateY(${(1 - t1) * 40}px)`}}>¡FELIZ</div>
        <div style={{position: 'absolute', top: 715, fontWeight: 900, fontSize: 210, lineHeight: 1, color: C.amarillo, letterSpacing: 2, transform: `scale(${t2})`,
          textShadow: `0 0 50px rgba(255,200,20,.55), 0 10px 0 ${C.noche}`}}>NAVIDAD!</div>
        <div style={{position: 'absolute', top: 960, fontWeight: 700, fontSize: 64, color: C.plata, opacity: t3, transform: `translateY(${(1 - t3) * 30}px)`}}>y un próspero</div>
        <div style={{position: 'absolute', top: 1040, display: 'flex', alignItems: 'center', gap: 22, transform: `scale(${t4})`}}>
          <div style={{fontWeight: 900, fontSize: 104, color: C.blanco}}>AÑO NUEVO</div>
          <div style={{fontWeight: 900, fontSize: 104, color: C.noche, background: C.amarillo, padding: '0 22px', borderRadius: 18}}>2027</div>
        </div>
        <div style={{position: 'absolute', top: 1240, display: 'flex', flexDirection: 'column', gap: 22, alignItems: 'center'}}>
          {items.map(([txt, Ic, t0], i) => {
            const p = sp(t, t0 - 0.05, 12);
            return (
              <div key={i} style={{display: 'flex', alignItems: 'center', gap: 18, padding: '10px 36px 10px 20px', borderRadius: 999, background: 'rgba(255,255,255,.1)', border: `3px solid ${ORO}`,
                transform: `translateX(${(1 - p) * (i % 2 ? 300 : -300)}px)`, opacity: p}}>
                <Ic size={56} color={C.amarillo} />
                <span style={{fontWeight: 800, fontSize: 60, color: C.blanco}}>{txt}</span>
              </div>
            );
          })}
        </div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};

const Cierre: React.FC<{t: number}> = ({t}) => {
  if (t < T_CIERRE) return null;
  const o = lin(t, T_CIERRE, T_CIERRE + 0.35), lg = sp(t, T_CIERRE + 0.2, 10), s1 = sp(t, T_CIERRE + 0.6, 12), s2 = sp(t, T_CIERRE + 1.0, 12);
  const z = 1.08 - (t - T_CIERRE) * 0.012;
  return (
    <AbsoluteFill style={{opacity: o, background: C.oscuro}}>
      <div style={{position: 'absolute', left: 0, top: -140, width: 1080, height: 1440, overflow: 'hidden'}}>
        <Img src={staticFile('fotos/nav/f4.jpg')} style={{width: '100%', height: '100%', objectFit: 'cover', transform: `scale(${z})`, filter: 'saturate(1.1) contrast(1.05)'}} />
      </div>
      <AbsoluteFill style={{background: `linear-gradient(180deg, rgba(10,26,79,.75) 0%, rgba(10,26,79,0) 14%, rgba(10,26,79,0) 40%, rgba(10,26,79,.85) 52%, ${C.noche} 60%, ${C.oscuro} 100%)`}} />
      <Brillos t={t} n={30} fuerza={0.8} />
      <AbsoluteFill style={{alignItems: 'center', fontFamily}}>
        <div style={{position: 'absolute', top: 985, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 32}}>
          <Img src={staticFile('marca/busan_logo_blanco.png')} style={{height: 86, transform: `scale(${lg})`}} />
          <div style={{transform: `scale(${lg})`, fontWeight: 900, fontSize: 100, color: C.noche, background: C.amarillo, padding: '0 44px', borderRadius: 20, boxShadow: '0 0 50px rgba(255,200,20,.4)'}}>¡FELICES FIESTAS!</div>
          <div style={{transform: `scale(${s1})`, fontWeight: 700, fontSize: 56, color: C.blanco}}>les desea todo el equipo BUSAN</div>
          <div style={{transform: `scale(${s1})`, fontWeight: 800, fontSize: 40, letterSpacing: 6, color: C.plata}}>TODO EN UN SOLO LUGAR</div>
          <div style={{transform: `scale(${s2})`, display: 'flex', alignItems: 'center', gap: 16, background: C.rey, padding: '14px 38px', borderRadius: 999, border: `4px solid ${C.amarillo}`}}>
            <MessageCircle size={54} color={C.blanco} />
            <div style={{fontSize: 56, fontWeight: 900, color: C.blanco}}>WhatsApp 76029651</div>
          </div>
        </div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};

const CLAVE = ['equipo', 'mecanicos', 'chapistas', 'electronica', 'torneros', 'soldadores', 'sonrisa', 'dedicacion', 'precision', 'compromiso', 'celebrar', 'clientes', 'confianza'];

const SFX: [number, Sfx, number][] = [
  ...PLANOS.slice(1).map((p) => [p.a - 0.05, 'whoosh', 0.18] as [number, Sfx, number]),
  ...PLANOS.filter((p) => p.chip).map((p) => [(p.tc ?? p.a + 0.05), 'pop', 0.3] as [number, Sfx, number]),
  [T_TARJ - 0.6, 'riser', 0.3],
  [w('navidad') - 0.05, 'ding', 0.45],
  [w('año', 2) + 0.25, 'ding', 0.35],
  [w('salud'), 'pop', 0.3], [w('trabajo'), 'pop', 0.3], [w('buenos'), 'pop', 0.3],
  [T_CIERRE + 0.1, 'impact', 0.35],
];

export const Navidad: React.FC = () => {
  const t = useCurrentFrame() / FPS;
  return (
    <AbsoluteFill style={{background: C.oscuro}}>
      <Tomas t={t} />
      <Brillos t={t} n={t > w('hoy') - 0.1 ? 26 : 12} fuerza={t > w('hoy') - 0.1 ? 0.9 : 0.55} />
      <Subtitulos t={t} pal={pal} clave={CLAVE} fin={T_TARJ} top={1290} />
      <Tarjeta t={t} />
      <Cierre t={t} />
      <Cabecera t={t} fin={T_CIERRE} tag="FELICES FIESTAS" />
      <Audio src={staticFile('vozN1.mp3')} />
      <Audio src={staticFile('musicaN.mp3')} volume={(f) => interpolate(f / FPS, [0, 0.6, T_CIERRE - 0.3, T_CIERRE + 0.4, DUR_N - 1.6, DUR_N], [0, 0.13, 0.13, 0.42, 0.42, 0], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'})} />
      {SFX.map(([s, n, v], i) => (
        <Sequence key={i} from={Math.max(0, Math.round(s * FPS))} durationInFrames={36} name={`sfx ${n}`}>
          <Audio src={staticFile(`sfx/${n}.wav`)} volume={v} />
        </Sequence>
      ))}
    </AbsoluteFill>
  );
};

export const PortadaNavidad: React.FC = () => (
  <AbsoluteFill style={{background: C.oscuro, fontFamily}}>
    <Img src={staticFile('fotos/nav/f4.jpg')} style={{width: '100%', height: '100%', objectFit: 'cover', filter: 'brightness(.9) saturate(1.1)'}} />
    <AbsoluteFill style={{background: 'linear-gradient(180deg, rgba(10,26,79,.92) 0%, rgba(10,26,79,.3) 30%, transparent 45%, rgba(10,26,79,.5) 62%, rgba(5,13,46,.96) 85%)'}} />
    <Brillos t={3} n={40} fuerza={1} />
    <div style={{position: 'absolute', top: 120, left: 0, right: 0, display: 'flex', justifyContent: 'center'}}>
      <Img src={staticFile('marca/busan_logo_blanco.png')} style={{height: 100}} />
    </div>
    <div style={{position: 'absolute', top: 1230, left: 0, right: 0, display: 'flex', flexDirection: 'column', alignItems: 'center'}}>
      <div style={{fontWeight: 800, fontSize: 90, color: C.blanco, letterSpacing: 4}}>¡FELIZ</div>
      <div style={{fontWeight: 900, fontSize: 200, lineHeight: 1, color: C.amarillo, textShadow: '0 0 50px rgba(255,200,20,.5)'}}>NAVIDAD!</div>
      <div style={{marginTop: 24, fontWeight: 900, fontSize: 60, color: C.noche, background: C.amarillo, padding: '0 30px', borderRadius: 14}}>Y PRÓSPERO 2027</div>
    </div>
  </AbsoluteFill>
);
