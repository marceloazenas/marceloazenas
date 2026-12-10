import React from 'react';
import {
  AbsoluteFill, Audio, Easing, Img, OffthreadVideo, Sequence, interpolate, spring, staticFile, useCurrentFrame,
} from 'remotion';
import {
  ArrowUpToLine, Banknote, BatteryCharging, CircleCheck, Clock, Cog, Cpu, Disc3, Droplet, Forklift, Fuel,
  MessageCircle, Shield, Wrench, Zap, Droplets, Gauge, TriangleAlert, Truck,
  ScanSearch, Hammer, Paintbrush, Layers, SprayCan, Sparkles, Car, Hand,
  Search, Snowflake, ClipboardCheck, ArrowUpFromLine, CalendarCheck, Crosshair,
} from 'lucide-react';
import {loadFont} from '@remotion/google-fonts/BarlowCondensed';
import palabras from './palabras.json';
import {CIERRE, DURACION, FIN_GANCHO, GANCHO, INICIO_CIERRE, PORTADA, PUNTOS, Resalte, WHATSAPP, clave, montaje, resaltes, sonidoDe, sonidosExtra} from './plan';

export {DURACION};
const FPS = 30;
const {fontFamily} = loadFont('italic', {weights: ['700', '800', '900'], subsets: ['latin']});
loadFont('normal', {weights: ['700', '800', '900'], subsets: ['latin']});

// Paleta BUSAN (banner "Maestranza Industrial"): azul rey, amarillo y azul marino.
// `cyan` = acento principal (amarillo BUSAN), `magenta` = acento secundario (azul rey).
const C = {noche: '#0A1A4F', plata: '#D5DCEB', azul: '#1D3FA8', cyan: '#FFC814', magenta: '#2350D8', blanco: '#FFFFFF'};

const F = (s: number) => Math.round(s * FPS);
const clamp = {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'} as const;
const ease = (f: number, a: number, b: number, o0 = 0, o1 = 1) => interpolate(f, [a, b], [o0, o1], {...clamp, easing: Easing.out(Easing.cubic)});
const pop = (f: number, from: number, damping = 12) => spring({frame: f - from, fps: FPS, config: {damping, stiffness: 190, mass: 0.6}});
const norm = (w: string) => w.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/[^a-z0-9]/g, '');

const ICONOS: Record<string, React.FC<{size?: number; color?: string; strokeWidth?: number}>> = {
  engine: Cog, oil: Droplet, disc: Disc3, mast: ArrowUpToLine, zap: Zap, wrench: Wrench, clock: Clock, shield: Shield,
  battery: BatteryCharging, cpu: Cpu, fuel: Fuel, check: CircleCheck, forklift: Forklift,
  fluid: Droplets, gauge: Gauge, alert: TriangleAlert, truck: Truck,
  scan: ScanSearch, hammer: Hammer, brush: Paintbrush, layers: Layers, spray: SprayCan, sparkles: Sparkles, car: Car, hand: Hand,
  search: Search, snow: Snowflake, clipboard: ClipboardCheck, lift: ArrowUpFromLine, calendar: CalendarCheck, align: Crosshair,
};

/* ---------------- Video ---------------- */

const Zoom: React.FC<{children: React.ReactNode}> = ({children}) => {
  const f = useCurrentFrame();
  let s = 1, ox = 540, oy = 960;
  for (const r of resaltes) {
    if (r.k !== 'zoom') continue;
    const a = F(r.t), b = F(r.hasta);
    if (f >= a - 2 && f <= b) {
      s = ease(f, a, a + 12, 1, r.s);
      ox = r.x; oy = r.y;
    }
  }
  return <AbsoluteFill style={{transform: `scale(${s})`, transformOrigin: `${ox}px ${oy}px`}}>{children}</AbsoluteFill>;
};

const Tramo: React.FC<{clip: string; off: number; dur: number; zoom?: number}> = ({clip, off, dur, zoom = 1.06}) => {
  const f = useCurrentFrame();
  const s = interpolate(f, [0, dur], [1, zoom], clamp);
  const flash = interpolate(f, [0, 3], [0.35, 0], clamp);
  return (
    <AbsoluteFill>
      <AbsoluteFill style={{transform: `scale(${s})`}}>
        <OffthreadVideo src={staticFile(`clips/${clip}.mp4`)} startFrom={F(off)} muted style={{width: '100%', height: '100%', objectFit: 'cover', filter: 'contrast(1.08) saturate(1.12)'}} />
      </AbsoluteFill>
      <AbsoluteFill style={{background: '#fff', opacity: flash}} />
    </AbsoluteFill>
  );
};

const Video: React.FC = () => (
  <Zoom>
    {montaje.map((m, i) => (
      <Sequence key={i} from={F(m.desde)} durationInFrames={F(m.hasta) - F(m.desde)} name={m.clip}>
        <Tramo clip={m.clip} off={m.off} dur={F(m.hasta) - F(m.desde)} zoom={m.zoom} />
      </Sequence>
    ))}
  </Zoom>
);

/* ---------------- Piezas gráficas ---------------- */

const Etiqueta: React.FC<{texto: string; p: number; color?: string; size?: number}> = ({texto, p, color = C.cyan, size = 58}) => (
  <div style={{
    display: 'inline-block', whiteSpace: 'nowrap', fontFamily, fontWeight: 900, fontSize: size, textTransform: 'uppercase', letterSpacing: 1,
    color: C.blanco, background: 'rgba(10,26,79,.88)', border: `4px solid ${color}`, borderRadius: 16, padding: '8px 22px',
    boxShadow: `0 0 28px ${color}88, 0 10px 30px rgba(0,0,0,.5)`, transform: `scale(${p})`, opacity: Math.min(1, p * 1.6),
  }}>{texto}</div>
);

const salida = (f: number, hasta: number) => interpolate(f, [F(hasta) - 5, F(hasta)], [1, 0], clamp);

const Aro: React.FC<{r: Extract<Resalte, {k: 'aro'}>}> = ({r}) => {
  const f = useCurrentFrame();
  const a = F(r.t);
  const k = r.t2 ? interpolate(f, [a, F(r.t2)], [0, 1], clamp) : 0;
  const x = r.x + ((r.x2 ?? r.x) - r.x) * k, y = r.y + ((r.y2 ?? r.y) - r.y) * k;
  const draw = ease(f, a, a + 10);
  const pulse = 1 + Math.sin((f - a) / 5) * 0.025;
  const p = pop(f, a + 4);
  const o = salida(f, r.hasta);
  const dy = r.dy ?? -1;
  const fijo = r.lx !== undefined && r.ly !== undefined;
  const lx = fijo ? r.lx! : dy === 0 ? x + r.r + 30 : x;
  const ly = fijo ? r.ly! : dy === 0 ? y : dy < 0 ? y - r.r - 70 : y + r.r + 70;
  return (
    <AbsoluteFill style={{opacity: o}}>
      <svg width={1080} height={1920} style={{position: 'absolute'}}>
        <circle cx={x} cy={y} r={r.r * pulse} fill="none" stroke={C.cyan} strokeWidth={9} pathLength={1} strokeDasharray="1" strokeDashoffset={1 - draw}
          style={{filter: `drop-shadow(0 0 14px ${C.cyan})`}} transform={`rotate(-90 ${x} ${y})`} />
        {fijo && <line x1={lx} y1={ly - 30} x2={x} y2={y + r.r} stroke={C.cyan} strokeWidth={5} opacity={draw} />}
        <circle cx={x} cy={y} r={r.r * pulse + 18} fill="none" stroke={C.blanco} strokeWidth={2} opacity={0.5 * draw} strokeDasharray="10 14" />
      </svg>
      <div style={{position: 'absolute', left: lx, top: ly, transform: dy === 0 && !fijo ? 'translate(0, -50%)' : 'translate(-50%, -50%)', transformOrigin: 'left center'}}><Etiqueta texto={r.label} p={p} /></div>
    </AbsoluteFill>
  );
};

const Caja: React.FC<{r: Extract<Resalte, {k: 'caja'}>}> = ({r}) => {
  const f = useCurrentFrame();
  const a = F(r.t);
  const g = ease(f, a, a + 8);
  const p = pop(f, a + 3);
  const L = 70 * g;
  const o = salida(f, r.hasta);
  const esq = (sx: number, sy: number) => {
    const x = sx < 0 ? r.x : r.x + r.w, y = sy < 0 ? r.y : r.y + r.h;
    return <path d={`M ${x - sx * -L} ${y} L ${x} ${y} L ${x} ${y - sy * -L}`} stroke={C.cyan} strokeWidth={10} fill="none" strokeLinecap="round" />;
  };
  const inset = (1 - g) * 40;
  return (
    <AbsoluteFill style={{opacity: o}}>
      <svg width={1080} height={1920} style={{position: 'absolute', filter: `drop-shadow(0 0 12px ${C.cyan})`, transform: `scale(${1 + inset / 1000})`, transformOrigin: `${r.x + r.w / 2}px ${r.y + r.h / 2}px`}}>
        {esq(-1, -1)}{esq(1, -1)}{esq(-1, 1)}{esq(1, 1)}
        <rect x={r.x} y={r.y} width={r.w} height={r.h} fill={C.cyan} opacity={0.08 * g} />
      </svg>
      <div style={{position: 'absolute', left: r.x + r.w / 2, top: r.y - 60, transform: 'translate(-50%, -50%)'}}><Etiqueta texto={r.label} p={p} /></div>
    </AbsoluteFill>
  );
};

const Flecha: React.FC<{r: Extract<Resalte, {k: 'flecha'}>}> = ({r}) => {
  const f = useCurrentFrame();
  const a = F(r.t);
  const p = pop(f, a);
  const d = ease(f, a + 3, a + 12);
  const o = salida(f, r.hasta);
  const ex = r.lx + (r.x - r.lx) * d, ey = r.ly + (r.y - r.ly) * d;
  return (
    <AbsoluteFill style={{opacity: o}}>
      <svg width={1080} height={1920} style={{position: 'absolute', filter: `drop-shadow(0 0 10px ${C.cyan})`}}>
        <line x1={r.lx} y1={r.ly} x2={ex} y2={ey} stroke={C.cyan} strokeWidth={7} strokeLinecap="round" />
        <circle cx={r.x} cy={r.y} r={22 * d} fill={C.cyan} />
        <circle cx={r.x} cy={r.y} r={22 + 30 * ((f - a) % 20) / 20} fill="none" stroke={C.cyan} strokeWidth={4} opacity={d * (1 - ((f - a) % 20) / 20)} />
      </svg>
      <div style={{position: 'absolute', left: r.lx, top: r.ly, transform: 'translate(-50%, -50%)'}}><Etiqueta texto={r.label} p={p} /></div>
    </AbsoluteFill>
  );
};

const Chip: React.FC<{r: Extract<Resalte, {k: 'chip'}>}> = ({r}) => {
  const f = useCurrentFrame();
  const a = F(r.t);
  const p = pop(f, a, 10);
  const o = salida(f, r.hasta);
  const col = r.color === 'magenta' ? C.magenta : C.azul;
  const Ic = ICONOS[r.icono] ?? Zap;
  return (
    <div style={{position: 'absolute', top: r.y, left: 0, right: 0, display: 'flex', justifyContent: 'center', opacity: o}}>
      <div style={{
        display: 'flex', alignItems: 'center', gap: 18, fontFamily, fontWeight: 900, fontSize: Math.min(58, Math.floor(1700 / r.label.length)), whiteSpace: 'nowrap', textTransform: 'uppercase', color: C.blanco,
        background: col, border: `4px solid ${C.cyan}`, padding: '14px 36px', borderRadius: 999, boxShadow: `0 0 24px ${C.cyan}66, 0 12px 30px rgba(0,0,0,.45)`,
        transform: `translateY(${(1 - p) * 40}px) scale(${0.6 + p * 0.4})`, opacity: Math.min(1, p * 1.5), maxWidth: 900,
      }}>
        <Ic size={54} color={C.blanco} strokeWidth={2.6} />{r.label}
      </div>
    </div>
  );
};

/** Número de sección: grande al entrar, luego se queda como etiqueta en la esquina. */
const Seccion: React.FC<{r: Extract<Resalte, {k: 'seccion'}>}> = ({r}) => {
  const f = useCurrentFrame();
  const a = F(r.t);
  const p = pop(f, a, 13);
  const toCorner = ease(f, a + 24, a + 34);
  const o = salida(f, r.hasta);
  const Ic = ICONOS[r.icono] ?? Zap;
  // posición: centro (540, 760) → esquina (60, 380)
  const x = interpolate(toCorner, [0, 1], [540, 70]);
  const y = interpolate(toCorner, [0, 1], [760, 400]);
  const s = interpolate(toCorner, [0, 1], [1, 0.5]);
  const tx = interpolate(toCorner, [0, 1], [-50, 0]);
  return (
    <div style={{position: 'absolute', left: x, top: y, transform: `translate(${tx}%, -50%) scale(${s * (0.5 + p * 0.5)})`, transformOrigin: 'left center', opacity: o * Math.min(1, p * 1.5)}}>
      <div style={{display: 'flex', alignItems: 'center', gap: 22, fontFamily, background: 'rgba(10,26,79,.9)', border: `5px solid ${C.cyan}`, borderRadius: 30, padding: '16px 36px 16px 20px', boxShadow: `0 0 50px ${C.cyan}77`}}>
        <div style={{fontSize: 130, fontWeight: 900, color: C.cyan, lineHeight: 1, textShadow: `0 0 30px ${C.cyan}`}}>{r.n}</div>
        <div style={{width: 5, alignSelf: 'stretch', background: C.cyan + '66', borderRadius: 3}} />
        <Ic size={84} color={C.blanco} strokeWidth={2.2} />
        <div style={{fontSize: Math.min(96, Math.floor(1300 / r.titulo.length)), fontWeight: 900, color: C.blanco, textTransform: 'uppercase', whiteSpace: 'nowrap'}}>{r.titulo}</div>
      </div>
    </div>
  );
};

/** Los 5 sistemas apareciendo con un tic. */
const Lista: React.FC<{r: Extract<Resalte, {k: 'lista'}>}> = ({r}) => {
  const f = useCurrentFrame();
  const a = F(r.t);
  const items = PUNTOS;
  const o = salida(f, r.hasta);
  return (
    <div style={{position: 'absolute', top: 620, left: 60, right: 60, display: 'flex', flexDirection: 'column', gap: 18, opacity: o}}>
      {items.map(([ic, t], i) => {
        const p = pop(f, a + 3 + i * 7, 12);
        const Ic = ICONOS[ic];
        return (
          <div key={t} style={{display: 'flex', alignItems: 'center', gap: 22, transform: `translateX(${(1 - p) * -500}px)`, opacity: Math.min(1, p * 1.4)}}>
            <div style={{width: 86, height: 86, borderRadius: 22, background: C.cyan, display: 'grid', placeItems: 'center', boxShadow: `0 0 30px ${C.cyan}`}}>
              <Ic size={52} color={C.noche} strokeWidth={2.6} />
            </div>
            <div style={{fontFamily, fontWeight: 900, fontSize: 62, color: C.blanco, textTransform: 'uppercase', background: 'rgba(10,26,79,.82)', padding: '6px 24px', borderRadius: 14}}>
              <span style={{color: C.cyan, marginRight: 16}}>0{i + 1}</span>{t}
            </div>
          </div>
        );
      })}
    </div>
  );
};

const Resaltes: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <>
      {resaltes.map((r, i) => {
        if (f < F(r.t) - 1 || f > F(r.hasta)) return null;
        switch (r.k) {
          case 'aro': return <Aro key={i} r={r} />;
          case 'caja': return <Caja key={i} r={r} />;
          case 'flecha': return <Flecha key={i} r={r} />;
          case 'chip': return <Chip key={i} r={r} />;
          case 'seccion': return <Seccion key={i} r={r} />;
          case 'lista': return <Lista key={i} r={r} />;
          default: return null;
        }
      })}
    </>
  );
};

/* ---------------- Gancho y cierre ---------------- */

const Gancho: React.FC = () => {
  const f = useCurrentFrame();
  const GIcon = ICONOS[GANCHO.icono] ?? TriangleAlert;
  if (f > F(FIN_GANCHO + 0.05)) return null;
  const p1 = pop(f, 0, 11), p2 = pop(f, F(GANCHO.t2), 9), p3 = pop(f, F(GANCHO.t3), 8);
  const shake = f >= F(GANCHO.t3) && f < F(GANCHO.t3) + 8 ? Math.sin(f * 3) * 10 : 0;
  const o = interpolate(f, [F(FIN_GANCHO - 0.15), F(FIN_GANCHO + 0.05)], [1, 0], clamp);
  return (
    <AbsoluteFill style={{opacity: o, fontFamily, alignItems: 'center', top: 430, transform: `translateX(${shake}px)`}}>
      <div style={{fontSize: 104, fontWeight: 900, color: C.blanco, textTransform: 'uppercase', textShadow: '0 6px 0 rgba(0,0,0,.6), 0 0 30px rgba(0,0,0,.7)', transform: `scale(${p1})`, lineHeight: 1}}>{GANCHO.l1}</div>
      <div style={{marginTop: 14, fontSize: 132, fontWeight: 900, color: C.blanco, textTransform: 'uppercase', background: C.magenta, padding: '4px 34px', borderRadius: 18, boxShadow: `0 0 50px ${C.magenta}`, transform: `scale(${p2}) rotate(${(1 - p2) * -8}deg)`, lineHeight: 1.05}}>{GANCHO.l2}</div>
      <div style={{marginTop: 50, display: 'flex', alignItems: 'center', gap: 20, transform: `scale(${p3}) rotate(-3deg)`, opacity: Math.min(1, p3 * 2)}}>
        <GIcon size={110} color={C.cyan} strokeWidth={2} style={{filter: `drop-shadow(0 0 20px ${C.cyan})`}} />
        <div style={{fontSize: 78, fontWeight: 900, color: C.noche, background: C.cyan, padding: '6px 28px', borderRadius: 16, textTransform: 'uppercase', boxShadow: `0 0 40px ${C.cyan}`}}>{GANCHO.l3}</div>
      </div>
    </AbsoluteFill>
  );
};

const Cierre: React.FC = () => {
  const f = useCurrentFrame();
  const CIcon = ICONOS[CIERRE.icono] ?? Truck;
  const a = F(INICIO_CIERRE);
  if (f < a) return null;
  const dim = ease(f, a, a + 10);
  const q = pop(f, a + 2), flota = pop(f, F(CIERRE.tFlota), 8), wa = pop(f, F(CIERRE.tWa)), logo = pop(f, F(CIERRE.tLogo), 11);
  const glow = 0.6 + Math.sin(f / 5) * 0.4;
  return (
    <AbsoluteFill style={{fontFamily}}>
      <AbsoluteFill style={{background: `rgba(10,26,79,${0.78 * dim})`, backdropFilter: `blur(${8 * dim}px)`}} />
      <AbsoluteFill style={{alignItems: 'center', top: 430, gap: 34}}>
        <div style={{display: 'flex', alignItems: 'center', gap: 18, transform: `scale(${q})`, opacity: Math.min(1, q * 1.5)}}>
          <CIcon size={96} color={C.cyan} strokeWidth={2} />
          <div style={{fontSize: 64, fontWeight: 900, color: C.blanco, textTransform: 'uppercase', lineHeight: 1.05}}>{CIERRE.pregunta1}<br /><span style={{color: C.cyan}}>{CIERRE.pregunta2}</span></div>
        </div>
        <div style={{transform: `scale(${flota})`, opacity: Math.min(1, flota * 1.5), textAlign: 'center'}}>
          <div style={{fontSize: 52, fontWeight: 800, color: C.plata, display: 'flex', alignItems: 'center', gap: 14, justifyContent: 'center'}}><MessageCircle size={52} color={C.plata} />Comentá</div>
          <div style={{marginTop: 10, fontSize: 170, fontWeight: 900, color: C.noche, background: C.cyan, padding: '0 50px', borderRadius: 28, boxShadow: `0 0 ${60 * glow}px ${C.cyan}`, letterSpacing: 6}}>{CIERRE.palabra}</div>
          <div style={{marginTop: 18, fontSize: 46, fontWeight: 700, color: C.blanco}}>{CIERRE.remate}</div>
        </div>
        <div style={{transform: `scale(${wa})`, opacity: Math.min(1, wa * 1.5), display: 'flex', alignItems: 'center', gap: 16, background: C.magenta, padding: '16px 36px', borderRadius: 999, boxShadow: `0 0 40px ${C.magenta}99`}}>
          <MessageCircle size={56} color={C.blanco} fill={C.blanco + '33'} />
          <div style={{fontSize: 56, fontWeight: 900, color: C.blanco}}>WhatsApp {WHATSAPP}</div>
        </div>
        <div style={{transform: `scale(${logo})`, opacity: Math.min(1, logo * 1.5), marginTop: 6}}>
          <Img src={staticFile('marca/busan_logo_tagline_blanco.png')} style={{height: 210}} />
        </div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};

/* ---------------- Subtítulos ---------------- */

type Tok = {w: string; s: number; e: number; key: boolean};
const grupos: Tok[][] = (() => {
  const toks: Tok[] = palabras.map((p) => ({w: p.text, s: p.start, e: p.end, key: clave.some((k) => norm(p.text).startsWith(k))}));
  const out: Tok[][] = [];
  let cur: Tok[] = [];
  toks.forEach((t, i) => {
    cur.push(t);
    const brk = /[,.:;?!]$/.test(t.w) || cur.length >= 3;
    if (brk || i === toks.length - 1) { out.push(cur); cur = []; }
  });
  return out.filter((g) => g[0].s >= FIN_GANCHO && g[0].s < INICIO_CIERRE);
})();

const Subtitulos: React.FC = () => {
  const f = useCurrentFrame();
  const t = f / FPS;
  const i = grupos.findIndex((g, k) => t >= g[0].s - 0.05 && t < (grupos[k + 1]?.[0].s ?? g[g.length - 1].e + 0.4) - 0.05 && t <= g[g.length - 1].e + 0.5);
  if (i < 0) return null;
  const g = grupos[i];
  const a = F(g[0].s - 0.05);
  const p = ease(f, a, a + 4);
  return (
    <div style={{position: 'absolute', left: 70, right: 150, top: 1290, display: 'flex', justifyContent: 'center', flexWrap: 'wrap', gap: '6px 0px', fontFamily, fontWeight: 900, fontSize: 84, textTransform: 'uppercase', transform: `translateY(${(1 - p) * 20}px) scale(${0.94 + p * 0.06})`, opacity: p}}>
      {g.map((w, k) => {
        const on = t >= w.s - 0.03;
        return (
          <span key={k} style={{
            display: 'inline-block', margin: '0 11px', color: w.key ? C.noche : on ? C.blanco : C.plata + 'aa',
            background: w.key ? (on ? C.cyan : C.cyan + '55') : 'transparent', padding: w.key ? '0 14px' : 0, borderRadius: 12,
            WebkitTextStroke: w.key ? undefined : '3px rgba(0,0,0,.85)', paintOrder: 'stroke fill',
            textShadow: w.key ? 'none' : '0 5px 0 rgba(0,0,0,.6)', boxShadow: w.key && on ? `0 0 26px ${C.cyan}aa` : 'none',
            transform: `scale(${on && t < w.e ? 1.07 : 1})`,
          }}>{w.w.replace(/[.,:;]+$/, '')}</span>
        );
      })}
    </div>
  );
};

/* ---------------- Marca (zona segura) ---------------- */

const Logo: React.FC = () => {
  const f = useCurrentFrame();
  const p = pop(f, 2, 14);
  const o = interpolate(f, [F(INICIO_CIERRE - 0.2), F(INICIO_CIERRE + 0.2)], [1, 0], clamp); // en el cierre el logo va grande
  return (
    <div style={{position: 'absolute', top: 205, left: 0, right: 0, display: 'flex', justifyContent: 'center', opacity: o * Math.min(1, p * 1.5)}}>
      <Img src={staticFile('marca/busan_logo_blanco.png')} style={{height: 118, filter: 'drop-shadow(0 4px 14px rgba(0,0,0,.65))', transform: `scale(${p})`}} />
    </div>
  );
};

/* ---------------- Sonido ---------------- */

const Sonidos: React.FC = () => {
  const ev = [
    ...resaltes.flatMap((r) => (sonidoDe[r.k] ? [{t: r.t, s: sonidoDe[r.k]!, v: 0.35}] : [])),
    ...sonidosExtra.map((x) => ({t: x.t, s: x.s, v: x.v ?? 0.35})),
  ];
  return (
    <>
      <Audio src={staticFile('voz.mp3')} />
      {ev.map((e, i) => (
        <Sequence key={i} from={F(e.t)} durationInFrames={F(1.2)} name={`sfx ${e.s}`}>
          <Audio src={staticFile(`sfx/${e.s}.wav`)} volume={e.v} />
        </Sequence>
      ))}
    </>
  );
};

/* ---------------- Composición ---------------- */

export const General: React.FC = () => (
  <AbsoluteFill style={{background: C.noche, fontStyle: 'italic'}}>
    <Video />
    {/* Viñeta y degradados para que textos y logo se lean siempre */}
    <AbsoluteFill style={{background: 'linear-gradient(180deg, rgba(10,26,79,.55) 0%, transparent 22%, transparent 58%, rgba(10,26,79,.75) 80%, rgba(10,26,79,.35) 100%)'}} />
    <Gancho />
    <Resaltes />
    <Subtitulos />
    <Cierre />
    <Logo />
    <Sonidos />
  </AbsoluteFill>
);

/* ---------------- Portada ---------------- */

export const Portada: React.FC = () => (
  <AbsoluteFill style={{background: C.noche, fontFamily, fontStyle: 'italic'}}>
    <Img src={staticFile('portada_fondo.png')} style={{width: '100%', height: '100%', objectFit: 'cover', filter: 'contrast(1.08) saturate(1.1)'}} />
    <AbsoluteFill style={{background: 'linear-gradient(180deg, rgba(10,26,79,.7) 0%, rgba(10,26,79,.25) 40%, rgba(10,26,79,.85) 100%)'}} />
    <div style={{position: 'absolute', top: 205, left: 0, right: 0, display: 'flex', justifyContent: 'center'}}>
      <Img src={staticFile('marca/busan_logo_blanco.png')} style={{height: 130}} />
    </div>
    <AbsoluteFill style={{alignItems: 'center', justifyContent: 'center', top: 120}}>
      <div style={{fontSize: 70, fontWeight: 900, color: C.noche, background: C.cyan, padding: '6px 30px', borderRadius: 14, textTransform: 'uppercase', boxShadow: `0 0 40px ${C.cyan}`}}>{PORTADA.etiqueta}</div>
      <div style={{marginTop: 26, textAlign: 'center', fontSize: 150, fontWeight: 900, color: C.blanco, textTransform: 'uppercase', lineHeight: 1, textShadow: '0 8px 0 rgba(0,0,0,.5)'}}>
        {PORTADA.l1}<br /><span style={{color: C.cyan}}>{PORTADA.l2}</span>
      </div>
      <div style={{marginTop: 30, display: 'flex', gap: 18}}>
        {PUNTOS.map(([k]) => {
          const Ic = ICONOS[k];
          return <div key={k} style={{width: 110, height: 110, borderRadius: 26, background: C.cyan, display: 'grid', placeItems: 'center', boxShadow: `0 0 30px ${C.cyan}`}}><Ic size={66} color={C.noche} strokeWidth={2.4} /></div>;
        })}
      </div>
    </AbsoluteFill>
  </AbsoluteFill>
);
