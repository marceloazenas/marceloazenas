// Post de felicitación de Año Nuevo 2027 para los clientes. Feed 4:5 e historia 9:16.
import React from 'react';
import {AbsoluteFill, Img, staticFile, random, useCurrentFrame, interpolate, spring, Audio} from 'remotion';
import {MessageCircle} from 'lucide-react';
import {loadFont} from '@remotion/google-fonts/BarlowCondensed';
import {loadFont as loadM} from '@remotion/google-fonts/Montserrat';

const {fontFamily: F} = loadFont('normal', {weights: ['600', '700', '800', '900'], subsets: ['latin']});
const {fontFamily: M} = loadM('normal', {weights: ['500', '600', '700'], subsets: ['latin']});
const C = {noche: '#0A1A4F', azul: '#1D3FA8', rey: '#2350D8', amarillo: '#FFC814', oro: '#F2C14E', plata: '#D5DCEB', blanco: '#FFFFFF', oscuro: '#050D2E'};
const ORO = `linear-gradient(180deg, #FFF1B8 0%, ${C.oro} 45%, #C98F1E 100%)`;

const Brillos: React.FC<{alto: number; n: number; desde: number}> = ({alto, n, desde}) => (
  <>
    {Array.from({length: n}).map((_, i) => {
      const x = random(`x${i}`) * 1080, y = desde + random(`y${i}`) * (alto - desde), r = 2 + random(`r${i}`) * 7;
      const dorado = random(`c${i}`) > 0.35;
      return <div key={i} style={{position: 'absolute', left: x, top: y, width: r * 2, height: r * 2, borderRadius: '50%', background: dorado ? C.oro : C.blanco,
        opacity: 0.25 + random(`o${i}`) * 0.6, boxShadow: `0 0 ${r * 3}px ${dorado ? C.oro : C.blanco}`}} />;
    })}
  </>
);

// Destellos tipo fuego artificial
const Fuego: React.FC<{x: number; y: number; r: number; color: string}> = ({x, y, r, color}) => (
  <svg width={r * 2} height={r * 2} style={{position: 'absolute', left: x - r, top: y - r, opacity: 0.85}}>
    {Array.from({length: 18}).map((_, i) => {
      const a = (i / 18) * Math.PI * 2, l = r * (0.55 + 0.45 * random(`f${x}${i}`));
      return <line key={i} x1={r + Math.cos(a) * r * 0.18} y1={r + Math.sin(a) * r * 0.18} x2={r + Math.cos(a) * l} y2={r + Math.sin(a) * l} stroke={color} strokeWidth={3} strokeLinecap="round" />;
    })}
    <circle cx={r} cy={r} r={5} fill={C.blanco} />
  </svg>
);

const Texto: React.FC<{s: number}> = ({s}) => (
  <div style={{display: 'flex', flexDirection: 'column', alignItems: 'center', textAlign: 'center'}}>
    <div style={{fontFamily: F, fontWeight: 800, fontSize: 70 * s, letterSpacing: 6 * s, color: C.blanco, lineHeight: 1}}>¡FELIZ AÑO NUEVO!</div>
    <div style={{fontFamily: F, fontWeight: 900, fontSize: 250 * s, lineHeight: 0.92, background: ORO, WebkitBackgroundClip: 'text', color: 'transparent',
      filter: 'drop-shadow(0 8px 0 rgba(0,0,0,.35)) drop-shadow(0 0 30px rgba(242,193,78,.45))'}}>2027</div>
    <div style={{width: 520 * s, height: 3, background: `linear-gradient(90deg, transparent, ${C.oro}, transparent)`, margin: `${14 * s}px 0`}} />
    <div style={{fontFamily: M, fontWeight: 500, fontSize: 31 * s, lineHeight: 1.45, color: C.plata, maxWidth: 900 * s}}>
      Gracias por confiar en nosotros durante este 2026.<br />
      Les deseamos un nuevo año lleno de <b style={{color: C.blanco}}>salud</b>, <b style={{color: C.blanco}}>trabajo</b> y <b style={{color: C.blanco}}>buenos caminos</b>.
    </div>
    <div style={{fontFamily: F, fontWeight: 700, fontSize: 36 * s, letterSpacing: 3 * s, color: C.oro, marginTop: 18 * s}}>— Todo el equipo BUSAN —</div>
  </div>
);

const Pie: React.FC<{s: number}> = ({s}) => (
  <div style={{display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 30 * s}}>
    <Img src={staticFile('marca/busan_logo_tagline_blanco.png')} style={{height: 92 * s}} />
    <div style={{width: 2, height: 70 * s, background: `${C.oro}88`}} />
    <div style={{display: 'flex', alignItems: 'center', gap: 12 * s, fontFamily: M, fontWeight: 700, fontSize: 32 * s, color: C.blanco}}>
      <div style={{width: 52 * s, height: 52 * s, borderRadius: '50%', background: '#25D366', display: 'flex', alignItems: 'center', justifyContent: 'center'}}><MessageCircle size={30 * s} color={C.blanco} /></div>
      76029651
    </div>
  </div>
);

const Base: React.FC<{alto: number; fotoAlto: number; children: React.ReactNode}> = ({alto, fotoAlto, children}) => (
  <AbsoluteFill style={{background: `radial-gradient(ellipse at 50% 70%, ${C.azul} 0%, ${C.noche} 50%, ${C.oscuro} 100%)`, overflow: 'hidden'}}>
    <div style={{position: 'absolute', left: 0, right: 0, top: 0, height: fotoAlto}}>
      <Img src={staticFile('fotos/nav/f4.jpg')} style={{width: '100%', height: '100%', objectFit: 'cover', objectPosition: '50% 58%',
        WebkitMaskImage: 'linear-gradient(180deg, #000 0%, #000 55%, rgba(0,0,0,.5) 78%, transparent 100%)'}} />
    </div>
    <Brillos alto={alto} n={70} desde={fotoAlto * 0.62} />
    {children}
  </AbsoluteFill>
);

export const AnioNuevoFeed: React.FC = () => (
  <Base alto={1350} fotoAlto={640}>
    <Fuego x={150} y={800} r={95} color={C.oro} />
    <Fuego x={935} y={760} r={75} color={C.blanco} />
    <Fuego x={985} y={900} r={45} color={C.oro} />
    <div style={{position: 'absolute', top: 560, left: 0, right: 0}}><Texto s={1.05} /></div>
    <div style={{position: 'absolute', bottom: 44, left: 0, right: 0}}><Pie s={1} /></div>
  </Base>
);

export const AnioNuevoHistoria: React.FC = () => (
  <Base alto={1920} fotoAlto={900}>
    <Fuego x={140} y={1110} r={110} color={C.oro} />
    <Fuego x={945} y={1060} r={85} color={C.blanco} />
    <Fuego x={990} y={1220} r={50} color={C.oro} />
    <div style={{position: 'absolute', top: 820, left: 0, right: 0}}><Texto s={1.25} /></div>
    <div style={{position: 'absolute', bottom: 210, left: 0, right: 0}}><Pie s={1.1} /></div>
  </Base>
);

/* ------------------------------ Video con cuenta regresiva ------------------------------ */

export const DUR_AN = 26.5;
const FPSV = 30;
const T0 = 5.0;
const cl = {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'} as const;
const li = (t: number, a: number, b: number, o0 = 0, o1 = 1) => interpolate(t, [a, b], [o0, o1], cl);
const sp = (t: number, t0: number, d = 12) => (t < t0 ? 0 : spring({frame: (t - t0) * FPSV, fps: FPSV, config: {damping: d, stiffness: 180, mass: 0.6}}));

const Estrellas: React.FC<{t: number}> = ({t}) => (
  <>
    {Array.from({length: 90}).map((_, i) => {
      const x = random(`ex${i}`) * 1080, y = random(`ey${i}`) * 1920, r = 1 + random(`er${i}`) * 2.5;
      const tw = 0.35 + 0.65 * Math.abs(Math.sin(t * (1 + random(`es${i}`) * 2) + i));
      return <div key={i} style={{position: 'absolute', left: x, top: y, width: r * 2, height: r * 2, borderRadius: '50%', background: C.blanco, opacity: tw * 0.8}} />;
    })}
  </>
);

// Fuego artificial animado: partículas que salen del centro y caen
const Estallido: React.FC<{t: number; t0: number; x: number; y: number; r: number; color: string; n?: number}> = ({t, t0, x, y, r, color, n = 36}) => {
  const e = t - t0;
  if (e < 0 || e > 2.2) return null;
  const p = 1 - Math.pow(1 - Math.min(1, e / 0.9), 3);
  const o = li(e, 0.9, 2.2, 1, 0) * (t0 > T0 + 0.5 ? 0.75 : 1);
  return (
    <svg width={1080} height={1920} style={{position: 'absolute', left: 0, top: 0}}>
      {e < 0.25 && <circle cx={x} cy={y} r={r * 0.35 * (e / 0.25)} fill={C.blanco} opacity={1 - e / 0.25} />}
      {Array.from({length: n}).map((_, i) => {
        const a = (i / n) * Math.PI * 2 + random(`a${t0}${i}`) * 0.2, l = r * (0.7 + 0.3 * random(`l${t0}${i}`));
        const px = x + Math.cos(a) * l * p, py = y + Math.sin(a) * l * p + 90 * e * e;
        const tx = x + Math.cos(a) * l * Math.max(0, p - 0.18), ty = y + Math.sin(a) * l * Math.max(0, p - 0.18) + 90 * e * e;
        return (
          <g key={i} opacity={o * (0.6 + 0.4 * Math.abs(Math.sin(e * 20 + i)))}>
            <line x1={tx} y1={ty} x2={px} y2={py} stroke={color} strokeWidth={4} strokeLinecap="round" />
            <circle cx={px} cy={py} r={4.5} fill={C.blanco} />
          </g>
        );
      })}
    </svg>
  );
};

const FUEGOS: [number, number, number, number, string][] = (() => {
  const out: [number, number, number, number, string][] = [[T0, 540, 980, 420, C.oro], [T0 + 0.15, 230, 700, 260, C.blanco], [T0 + 0.3, 860, 760, 280, C.oro]];
  let tt = T0 + 1.0;
  let i = 0;
  while (tt < DUR_AN - 1.5) {
    const lado = i % 2 === 0;
    const arriba = i % 3 !== 2;
    out.push([tt, lado ? 130 + random(`fx${i}`) * 250 : 700 + random(`fx${i}`) * 250, arriba ? 130 + random(`fy${i}`) * 300 : 1560 + random(`fy${i}`) * 140, arriba ? 120 + random(`fr${i}`) * 70 : 100 + random(`fr${i}`) * 50, random(`fc${i}`) > 0.5 ? C.oro : i % 3 ? C.blanco : '#7FB2FF']);
    tt += 0.55 + random(`ft${i}`) * 0.9; i++;
  }
  return out;
})();

const Cuenta: React.FC<{t: number}> = ({t}) => {
  if (t >= T0) return null;
  const k = Math.floor(t), n = 5 - k, f = t - k;
  const s = 1.6 - 0.6 * (1 - Math.pow(1 - Math.min(1, f / 0.35), 3));
  const o = li(f, 0.75, 1, 1, 0) * li(f, 0, 0.08);
  return (
    <AbsoluteFill style={{alignItems: 'center', justifyContent: 'center'}}>
      <svg width={700} height={700} style={{position: 'absolute', left: 190, top: 610}}>
        <circle cx={350} cy={350} r={300} fill="none" stroke="rgba(255,255,255,.12)" strokeWidth={14} />
        <circle cx={350} cy={350} r={300} fill="none" stroke={C.oro} strokeWidth={14} strokeLinecap="round"
          strokeDasharray={2 * Math.PI * 300} strokeDashoffset={2 * Math.PI * 300 * (1 - f)} transform="rotate(-90 350 350)" />
      </svg>
      <div style={{position: 'absolute', top: 640, left: 0, right: 0, height: 640, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: F, fontWeight: 900, fontSize: 470,
        lineHeight: 1, background: ORO, WebkitBackgroundClip: 'text', color: 'transparent', transform: `scale(${s})`, opacity: o, filter: 'drop-shadow(0 0 40px rgba(242,193,78,.5))'}}>{n}</div>
      <div style={{position: 'absolute', top: 1400, left: 0, right: 0, textAlign: 'center', fontFamily: F, fontWeight: 700, fontSize: 52, letterSpacing: 8, color: C.plata, opacity: li(t, 0.2, 0.6)}}>
        DESPIDIENDO EL 2026
      </div>
      <Img src={staticFile('marca/busan_logo_blanco.png')} style={{position: 'absolute', top: 200, height: 110, opacity: li(t, 0, 0.5)}} />
    </AbsoluteFill>
  );
};

export const AnioNuevoVideo: React.FC = () => {
  const t = useCurrentFrame() / FPSV;
  const flash = li(t, T0, T0 + 0.05) * li(t, T0 + 0.05, T0 + 0.3, 1, 0);
  const foto = li(t, T0 + 0.8, T0 + 2.2);
  const tit = sp(t, T0 + 0.25, 10), num = sp(t, T0 + 0.55, 9);
  const m1 = sp(t, T0 + 3.2, 14), m2 = sp(t, T0 + 4.6, 14), firma = sp(t, T0 + 6.4, 12), pie = sp(t, T0 + 8.2, 12);
  const zoom = li(t, T0 + 0.8, DUR_AN, 1.12, 1.0);
  const brillo = 0.5 + 0.5 * Math.sin(t * 3);
  return (
    <AbsoluteFill style={{background: `radial-gradient(ellipse at 50% 60%, ${C.azul} 0%, ${C.noche} 50%, ${C.oscuro} 100%)`, overflow: 'hidden'}}>
      <Estrellas t={t} />
      {/* foto del equipo */}
      <div style={{position: 'absolute', left: 0, right: 0, top: 0, height: 900, opacity: foto, overflow: 'hidden'}}>
        <Img src={staticFile('fotos/nav/f4.jpg')} style={{width: '100%', height: '100%', objectFit: 'cover', objectPosition: '50% 58%', transform: `scale(${zoom})`,
          WebkitMaskImage: 'linear-gradient(180deg, #000 0%, #000 55%, rgba(0,0,0,.5) 78%, transparent 100%)'}} />
      </div>
      {FUEGOS.map(([t0, x, y, r, c], i) => <Estallido key={i} t={t} t0={t0} x={x} y={y} r={r} color={c} />)}
      <Cuenta t={t} />
      {t >= T0 && (
        <div style={{position: 'absolute', top: 820, left: 0, right: 0, display: 'flex', flexDirection: 'column', alignItems: 'center', textAlign: 'center'}}>
          <div style={{fontFamily: F, fontWeight: 800, fontSize: 88, letterSpacing: 8, color: C.blanco, lineHeight: 1, transform: `scale(${tit})`, opacity: Math.min(1, tit * 2)}}>¡FELIZ AÑO NUEVO!</div>
          <div style={{fontFamily: F, fontWeight: 900, fontSize: 320, lineHeight: 0.92, background: ORO, WebkitBackgroundClip: 'text', color: 'transparent', transform: `scale(${num})`,
            filter: `drop-shadow(0 10px 0 rgba(0,0,0,.35)) drop-shadow(0 0 ${30 + 25 * brillo}px rgba(242,193,78,.55))`}}>2027</div>
          <div style={{width: 650 * m1, height: 3, background: `linear-gradient(90deg, transparent, ${C.oro}, transparent)`, margin: '18px 0'}} />
          <div style={{fontFamily: M, fontWeight: 500, fontSize: 38, lineHeight: 1.45, color: C.plata, maxWidth: 980}}>
            <div style={{opacity: m1, transform: `translateY(${(1 - m1) * 30}px)`}}>Gracias por confiar en nosotros durante este 2026.</div>
            <div style={{opacity: m2, transform: `translateY(${(1 - m2) * 30}px)`}}>Les deseamos un nuevo año lleno de <b style={{color: C.blanco}}>salud</b>, <b style={{color: C.blanco}}>trabajo</b> y <b style={{color: C.blanco}}>buenos caminos</b>.</div>
          </div>
          <div style={{fontFamily: F, fontWeight: 700, fontSize: 44, letterSpacing: 4, color: C.oro, marginTop: 24, opacity: firma, transform: `scale(${0.8 + 0.2 * firma})`}}>— Todo el equipo BUSAN —</div>
        </div>
      )}
      {t >= T0 && <div style={{position: 'absolute', bottom: 210, left: 0, right: 0, opacity: pie, transform: `translateY(${(1 - pie) * 40}px)`}}><Pie s={1.1} /></div>}
      <AbsoluteFill style={{background: C.blanco, opacity: flash * 0.6, pointerEvents: 'none'}} />
      <Audio src={staticFile('musicaAN.mp3')} volume={(f) => interpolate(f / FPSV, [DUR_AN - 1.2, DUR_AN], [1, 0], cl)} />
    </AbsoluteFill>
  );
};
