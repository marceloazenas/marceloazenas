// Piezas comunes de la serie «Aprendé con BUSAN»: escenario, dibujos, subtítulos, cabecera, cierre y sonido.
import React from 'react';
import {AbsoluteFill, Audio, Img, Sequence, interpolate, spring, staticFile, Easing} from 'remotion';
import {MessageCircle} from 'lucide-react';
import {loadFont} from '@remotion/google-fonts/BarlowCondensed';
export const {fontFamily} = loadFont('normal', {weights: ['600', '700', '800', '900'], subsets: ['latin']});
export const FPS = 30;
export const C = {noche: '#0A1A4F', azul: '#1D3FA8', rey: '#2350D8', amarillo: '#FFC814', plata: '#D5DCEB', blanco: '#FFFFFF', rojo: '#E5484D', verde: '#2FBF71', acero: '#7C8AA8', oscuro: '#050D2E'};
export const cl = {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'} as const;
export const lin = (t: number, a: number, b: number, o0 = 0, o1 = 1) => interpolate(t, [a, b], [o0, o1], cl);
export const suave = (t: number, a: number, b: number, o0 = 0, o1 = 1) => interpolate(t, [a, b], [o0, o1], {...cl, easing: Easing.inOut(Easing.cubic)});
export const sp = (t: number, t0: number, d = 11) => (t < t0 ? 0 : spring({frame: (t - t0) * FPS, fps: FPS, config: {damping: d, stiffness: 190, mass: 0.6}}));

/* ------------------------------ Escenario ------------------------------ */

export const Escenario: React.FC<{t: number}> = ({t}) => {
  const haz = (x: number, ang: number, col: string, k: number) => {
    const a = ang + Math.sin(t * 0.7 + k) * 5;
    return <div key={k} style={{position: 'absolute', left: x - 260, top: -100, width: 520, height: 1900, transformOrigin: '50% 0', transform: `rotate(${a}deg)`,
      background: `linear-gradient(180deg, ${col}55 0%, ${col}18 55%, transparent 85%)`, clipPath: 'polygon(42% 0, 58% 0, 100% 100%, 0 100%)', filter: 'blur(6px)'}} />;
  };
  return (
    <AbsoluteFill style={{background: `radial-gradient(ellipse at 50% 55%, ${C.azul} 0%, ${C.noche} 55%, ${C.oscuro} 100%)`, overflow: 'hidden'}}>
      {haz(180, -16, C.rey, 0)}{haz(540, 0, C.amarillo, 1)}{haz(900, 16, C.rey, 2)}{haz(330, -6, C.plata, 3)}{haz(750, 7, C.plata, 4)}
      <div style={{position: 'absolute', left: 90, top: 1380, width: 900, height: 170, borderRadius: '50%', background: `radial-gradient(ellipse, ${C.rey}aa 0%, ${C.rey}33 45%, transparent 70%)`}} />
    </AbsoluteFill>
  );
};

// Entrada y salida de cada escena
export const Esc: React.FC<{t: number; a: number; b: number; children: React.ReactNode}> = ({t, a, b, children}) => {
  if (t < a - 0.01 || t >= b) return null;
  const p = sp(t, a, 14);
  const o = lin(t, b - 0.18, b, 1, 0);
  return <AbsoluteFill style={{opacity: Math.min(1, p * 1.6) * o, transform: `scale(${0.86 + 0.14 * p}) translateY(${(1 - p) * 60}px)`}}>{children}</AbsoluteFill>;
};

export const Etiqueta: React.FC<{t: number; t0: number; x: number; y: number; texto: string; color?: string; tam?: number}> = ({t, t0, x, y, texto, color = C.amarillo, tam = 46}) => {
  const p = sp(t, t0, 10);
  if (p <= 0) return null;
  return (
    <div style={{position: 'absolute', left: x, top: y, transform: `translate(-50%, -50%) scale(${p})`, fontFamily, fontWeight: 800, fontSize: tam, color: color === C.amarillo ? C.noche : C.blanco,
      background: color, padding: '4px 22px', borderRadius: 14, whiteSpace: 'nowrap', boxShadow: `0 6px 24px rgba(0,0,0,.45), 0 0 26px ${color}66`, border: `3px solid ${C.blanco}cc`}}>{texto}</div>
  );
};

export const Humo: React.FC<{t: number; x: number; y: number; n?: number; color?: string; desde?: number; dir?: number; esc?: number}> = ({t, x, y, n = 6, color = '#B9C2D6', desde = -99, dir = -1, esc = 1}) => (
  <>
    {Array.from({length: n}).map((_, i) => {
      const per = 1.6, q = ((t - desde) / per + i / n) % 1;
      if (t < desde) return null;
      const r = (20 + q * 60) * esc;
      return <circle key={i} cx={x + dir * q * 160 * esc} cy={y - q * 120 * esc + Math.sin(i * 2 + t * 3) * 8} r={r} fill={color} opacity={(1 - q) * 0.55} />;
    })}
  </>
);

/* ------------------------------ Dibujos ------------------------------ */

export const Rueda: React.FC<{x: number; y: number; r: number; giro: number}> = ({x, y, r, giro}) => (
  <g transform={`translate(${x} ${y})`}>
    <circle r={r} fill="#14182A" />
    <circle r={r * 0.62} fill={C.plata} />
    <g transform={`rotate(${giro})`}>{[0, 72, 144, 216, 288].map((a) => <rect key={a} x={-5} y={-r * 0.58} width={10} height={r * 0.5} rx={4} fill={C.acero} transform={`rotate(${a})`} />)}</g>
    <circle r={r * 0.18} fill={C.acero} />
  </g>
);

// Auto moderno de perfil (600x300)
export const Auto: React.FC<{giro?: number; color?: string; luces?: number}> = ({giro = 0, color = C.rey, luces = 1}) => (
  <g>
    <ellipse cx={310} cy={290} rx={290} ry={18} fill="rgba(0,0,0,.35)" />
    <path d="M30 230 L40 175 Q50 150 90 145 L170 138 L245 82 Q262 70 290 70 L410 70 Q440 70 462 90 L520 140 L572 152 Q600 160 600 190 L600 232 Q600 246 586 246 L44 246 Q30 246 30 230 Z" fill={color} />
    <path d="M190 140 L255 92 Q266 84 284 84 L345 84 L345 140 Z" fill="#9CC3FF" opacity={0.9} />
    <path d="M360 140 L360 84 L405 84 Q428 84 446 100 L492 140 Z" fill="#9CC3FF" opacity={0.9} />
    <rect x={40} y={176} width={560} height={8} fill="rgba(255,255,255,.18)" />
    <rect x={566} y={168} width={30} height={20} rx={6} fill={C.amarillo} opacity={0.6 + 0.4 * luces} />
    <rect x={32} y={168} width={20} height={18} rx={5} fill={C.rojo} />
    <rect x={14} y={226} width={34} height={12} rx={5} fill={C.acero} />
    <Rueda x={150} y={246} r={50} giro={giro} />
    <Rueda x={470} y={246} r={50} giro={giro} />
  </g>
);

// Auto antiguo (600x300)
export const AutoViejo: React.FC = () => (
  <g>
    <ellipse cx={300} cy={290} rx={290} ry={18} fill="rgba(0,0,0,.35)" />
    <path d="M20 240 L20 190 Q20 165 60 160 L150 155 L200 95 Q210 82 235 82 L390 82 Q412 82 424 98 L470 155 L560 162 Q590 166 590 195 L590 240 Z" fill="#E8B84A" />
    <path d="M215 150 L245 100 L320 100 L320 150 Z" fill="#BFE1F2" />
    <path d="M335 150 L335 100 L405 100 L440 150 Z" fill="#BFE1F2" />
    <path d="M40 160 Q100 120 175 160 Z M420 160 Q490 120 565 160 Z" fill="#C9962F" />
    <rect x={8} y={232} width={596} height={18} rx={9} fill={C.plata} />
    <circle cx={572} cy={190} r={16} fill="#FFF3B0" stroke={C.plata} strokeWidth={5} />
    <rect x={250} y={196} width={110} height={36} rx={6} fill={C.blanco} stroke={C.noche} strokeWidth={4} />
    <text x={305} y={224} textAnchor="middle" fontFamily={fontFamily} fontWeight={900} fontSize={30} fill={C.noche}>1985</text>
    <Rueda x={115} y={250} r={44} giro={0} />
    <Rueda x={485} y={250} r={44} giro={0} />
  </g>
);

export const Termometro: React.FC<{x: number; y: number; nivel: number; alto?: number; color?: string}> = ({x, y, nivel, alto = 520, color = C.rojo}) => (
  <g transform={`translate(${x} ${y})`}>
    <rect x={-42} y={0} width={84} height={alto} rx={42} fill="#1A2550" stroke={C.plata} strokeWidth={8} />
    <circle cx={0} cy={alto + 40} r={78} fill="#1A2550" stroke={C.plata} strokeWidth={8} />
    <rect x={-22} y={alto - (alto - 30) * nivel} width={44} height={(alto - 30) * nivel + 60} rx={22} fill={color} />
    <circle cx={0} cy={alto + 40} r={56} fill={color} />
    {[0.2, 0.4, 0.6, 0.8].map((k) => <rect key={k} x={46} y={alto - (alto - 30) * k} width={30} height={6} rx={3} fill={C.plata} />)}
  </g>
);

export const Gota: React.FC<{x: number; y: number; s: number; color?: string}> = ({x, y, s, color = '#7FD3FF'}) => (
  <path transform={`translate(${x} ${y}) scale(${s})`} d="M0 -60 C 25 -25 42 0 42 22 A 42 42 0 0 1 -42 22 C -42 0 -25 -25 0 -60 Z" fill={color} stroke={C.blanco} strokeWidth={4 / Math.max(0.2, s)} />
);

export const Motor: React.FC<{t: number; spray: number; temblor?: number}> = ({t, spray, temblor = 0}) => {
  const dx = Math.sin(t * 60) * temblor * 8;
  return (
    <g transform={`translate(${dx} 0)`}>
      <rect x={60} y={190} width={560} height={300} rx={36} fill="#5B6785" />
      <rect x={90} y={220} width={500} height={240} rx={24} fill="#4A5572" />
      {[0, 1, 2, 3].map((i) => <circle key={i} cx={165 + i * 117} cy={340} r={44} fill="#3A4462" stroke="#6E7A99" strokeWidth={6} />)}
      <rect x={40} y={120} width={600} height={90} rx={28} fill={C.rey} />
      <text x={340} y={180} textAnchor="middle" fontFamily={fontFamily} fontWeight={900} fontSize={46} fill={C.blanco} letterSpacing={6}>BUSAN</text>
      {[0, 1, 2, 3].map((i) => {
        const x = 165 + i * 117;
        const pulso = 0.6 + 0.4 * Math.abs(Math.sin(t * 9 + i * 1.3));
        return (
          <g key={i}>
            <rect x={x - 16} y={30} width={32} height={100} rx={10} fill={C.plata} />
            <rect x={x - 22} y={44} width={44} height={22} rx={6} fill={C.amarillo} />
            <path d={`M${x - 6} 0 L${x + 6} 0 L${x + 50} ${-110 * spray} L${x - 50} ${-110 * spray} Z`} fill="#9FE3FF" opacity={0.75 * spray * pulso} />
          </g>
        );
      })}
    </g>
  );
};

export const Billete: React.FC<{x: number; y: number; r: number; s?: number}> = ({x, y, r, s = 1}) => (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}>
    <rect x={-80} y={-42} width={160} height={84} rx={10} fill="#3DBE7A" stroke="#1F7A4A" strokeWidth={6} />
    <circle r={26} fill="#2A9A5E" />
    <text y={12} textAnchor="middle" fontFamily={fontFamily} fontWeight={900} fontSize={34} fill={C.blanco}>Bs</text>
  </g>
);

export const Mecanico: React.FC<{t: number; brazo: number}> = ({t, brazo}) => {
  const resp = Math.sin(t * 2.4) * 4;
  return (
    <g transform={`translate(0 ${resp})`}>
      <rect x={-70} y={330} width={56} height={190} rx={22} fill={C.noche} />
      <rect x={14} y={330} width={56} height={190} rx={22} fill={C.noche} />
      <ellipse cx={-48} cy={524} rx={46} ry={20} fill="#111" />
      <ellipse cx={48} cy={524} rx={46} ry={20} fill="#111" />
      <rect x={-105} y={120} width={210} height={250} rx={60} fill={C.rey} />
      <rect x={-105} y={250} width={210} height={20} fill={C.amarillo} />
      <rect x={-40} y={150} width={80} height={50} rx={10} fill={C.blanco} />
      <text x={0} y={186} textAnchor="middle" fontFamily={fontFamily} fontWeight={900} fontSize={30} fill={C.rey}>BUSAN</text>
      <rect x={-150} y={140} width={50} height={170} rx={24} fill={C.rey} transform="rotate(10 -125 150)" />
      <g transform={`rotate(${-90 + brazo * 20} 120 150)`}>
        <rect x={100} y={140} width={50} height={180} rx={24} fill={C.rey} />
        <circle cx={125} cy={330} r={30} fill="#C98B62" />
      </g>
      <rect x={-22} y={70} width={44} height={60} fill="#B27650" />
      <circle cx={0} cy={30} r={78} fill="#C98B62" />
      <circle cx={-26} cy={30} r={11} fill="#1A1A1A" />
      <circle cx={26} cy={30} r={11} fill="#1A1A1A" />
      <path d="M-26 62 Q0 82 26 62" stroke="#1A1A1A" strokeWidth={7} fill="none" strokeLinecap="round" />
      <path d="M-82 10 Q-80 -66 0 -66 Q80 -66 82 10 Z" fill={C.noche} />
      <rect x={-6} y={-6} width={130} height={22} rx={11} fill={C.amarillo} />
      <text x={0} y={-18} textAnchor="middle" fontFamily={fontFamily} fontWeight={900} fontSize={40} fill={C.amarillo}>B</text>
    </g>
  );
};


export const Cierre: React.FC<{t: number; fin: number}> = ({t, fin}) => {
  if (t < fin) return null;
  const o = lin(t, fin, fin + 0.3), lg = sp(t, fin + 0.2, 10), wa = sp(t, fin + 0.7), sg = sp(t, fin + 1.1);
  return (
    <AbsoluteFill style={{opacity: o}}>
      <AbsoluteFill style={{background: `radial-gradient(ellipse at 50% 45%, ${C.azul} 0%, ${C.noche} 60%, ${C.oscuro} 100%)`}} />
      <AbsoluteFill style={{alignItems: 'center', justifyContent: 'center', gap: 50, fontFamily}}>
        <Img src={staticFile('marca/busan_logo_tagline_blanco.png')} style={{height: 300, transform: `scale(${lg})`}} />
        <div style={{transform: `scale(${sg})`, fontWeight: 900, fontSize: 74, color: C.noche, background: C.amarillo, padding: '0 40px', borderRadius: 18}}>APRENDÉ CON BUSAN</div>
        <div style={{transform: `scale(${wa})`, display: 'flex', alignItems: 'center', gap: 16, background: C.rey, padding: '16px 40px', borderRadius: 999, border: `4px solid ${C.amarillo}`, boxShadow: `0 0 40px ${C.rey}`}}>
          <MessageCircle size={60} color={C.blanco} />
          <div style={{fontSize: 62, fontWeight: 900, color: C.blanco}}>WhatsApp 76029651</div>
        </div>
        <div style={{transform: `scale(${sg})`, fontWeight: 700, fontSize: 50, color: C.plata}}>Seguinos para más datos de taller</div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};

export const nrm = (s: string) => s.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/[^a-z0-9]/g, '');

export const Cabecera: React.FC<{t: number; fin: number; tag?: string}> = ({t, fin, tag = 'APRENDÉ CON BUSAN'}) => {
  const p = sp(t, 0.1, 14);
  const o = lin(t, fin - 0.2, fin, 1, 0);
  return (
    <div style={{position: 'absolute', top: 120, left: 0, right: 0, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 12, opacity: o, transform: `translateY(${(1 - p) * -80}px)`}}>
      <Img src={staticFile('marca/busan_logo_blanco.png')} style={{height: 82, filter: 'drop-shadow(0 4px 14px rgba(0,0,0,.7))'}} />
      <div style={{fontFamily, fontWeight: 800, fontSize: 30, letterSpacing: 5, color: C.noche, background: C.amarillo, padding: '2px 18px', borderRadius: 8}}>{tag}</div>
    </div>
  );
};

type Pal = {text: string; start: number; end: number}[];
export const Subtitulos: React.FC<{t: number; pal: Pal; clave: string[]; fin: number; top?: number}> = ({t, pal, clave, fin, top = 300}) => {
  const grupos = React.useMemo(() => {
    const out: {w: string; s: number; k: boolean}[][] = [];
    let cur: {w: string; s: number; k: boolean}[] = [];
    pal.forEach((p, i) => {
      cur.push({w: p.text, s: p.start, k: clave.includes(nrm(p.text))});
      if (/[.:;?!…]$/.test(p.text) || (/,$/.test(p.text) && cur.length >= 2) || cur.length >= 5 || i === pal.length - 1) { out.push(cur); cur = []; }
    });
    return out;
  }, [pal, clave]);
  if (t >= fin) return null;
  const i = grupos.findIndex((g, k) => t >= g[0].s - 0.08 && t < (grupos[k + 1]?.[0].s ?? 99) - 0.08);
  if (i < 0) return null;
  const g = grupos[i];
  const ent = sp(t, g[0].s - 0.08, 15);
  return (
    <div style={{position: 'absolute', left: 70, right: 70, top, height: 220, display: 'flex', flexWrap: 'wrap', justifyContent: 'center', alignContent: 'center', gap: '6px 18px',
      fontFamily, fontWeight: 800, fontSize: 70, lineHeight: 1.15, transform: `translateY(${(1 - ent) * 20}px)`, opacity: Math.min(1, ent * 2)}}>
      {g.map((x, k) => {
        const dicha = t >= x.s - 0.03;
        const pk = sp(t, x.s - 0.03, 12);
        return (
          <span key={k} style={{position: 'relative', isolation: 'isolate', color: x.k && dicha ? C.noche : C.blanco, opacity: dicha ? 1 : 0.38, padding: x.k ? '0 10px' : 0,
            textShadow: x.k && dicha ? 'none' : '0 4px 12px rgba(0,0,0,.8)'}}>
            {x.k && dicha && <span style={{position: 'absolute', inset: '4px 0', background: C.amarillo, borderRadius: 10, transform: `scaleX(${pk})`, transformOrigin: 'left', zIndex: -1}} />}
            <span style={{position: 'relative'}}>{x.w.replace(/[¿?]/g, (m) => m).replace(/[.,:;…]+$/, '')}</span>
          </span>
        );
      })}
    </div>
  );
};

export type Sfx = 'pop' | 'whoosh' | 'ding' | 'impact' | 'tick' | 'riser';
export const Sonido: React.FC<{voz: string; sfx: [number, Sfx, number][]}> = ({voz, sfx}) => (
  <>
    <Audio src={staticFile(voz)} />
    {sfx.map(([s, n, v], i) => (
      <Sequence key={i} from={Math.max(0, Math.round(s * FPS))} durationInFrames={36} name={`sfx ${n}`}>
        <Audio src={staticFile(`sfx/${n}.wav`)} volume={v} />
      </Sequence>
    ))}
  </>
);
