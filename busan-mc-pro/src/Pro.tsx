import React from 'react';
import {AbsoluteFill, Audio, Easing, Img, OffthreadVideo, Sequence, interpolate, spring, staticFile, useCurrentFrame} from 'remotion';
import {
  Check, Cog, Wrench, Hammer, Ruler, Gauge, ShieldCheck, Clock, Forklift, MessageCircle, Zap, Flame, Settings,
  ArrowUpToLine, Droplets, Paintbrush, Search, CircleDollarSign, TriangleAlert, Truck, Factory, Drill, Cpu, BatteryCharging,
} from 'lucide-react';
import {loadFont} from '@remotion/google-fonts/BarlowCondensed';
import type {Capa, Escena, Medio, Video} from './tipos';

const FPS = 30;
const {fontFamily} = loadFont('italic', {weights: ['600', '700', '800', '900'], subsets: ['latin']});
loadFont('normal', {weights: ['600', '700', '800', '900'], subsets: ['latin']});

// Paleta BUSAN: azul marino, azul rey y amarillo.
export const C = {noche: '#0A1A4F', azul: '#1D3FA8', rey: '#2350D8', amarillo: '#FFC814', plata: '#D5DCEB', blanco: '#FFFFFF'};

const F = (s: number) => Math.round(s * FPS);
const clamp = {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'} as const;
const ease = (f: number, a: number, b: number, o0 = 0, o1 = 1) => interpolate(f, [a, b], [o0, o1], {...clamp, easing: Easing.out(Easing.cubic)});
const pop = (f: number, from: number, damping = 12) => spring({frame: f - from, fps: FPS, config: {damping, stiffness: 200, mass: 0.6}});
const norm = (w: string) => w.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/[^a-z0-9]/g, '');

export const ICONOS: Record<string, React.FC<{size?: number; color?: string; strokeWidth?: number}>> = {
  check: Check, cog: Cog, wrench: Wrench, hammer: Hammer, ruler: Ruler, gauge: Gauge, shield: ShieldCheck, clock: Clock,
  forklift: Forklift, zap: Zap, flame: Flame, settings: Settings, mast: ArrowUpToLine, fluid: Droplets, brush: Paintbrush,
  search: Search, money: CircleDollarSign, alert: TriangleAlert, truck: Truck, factory: Factory, drill: Drill, cpu: Cpu, battery: BatteryCharging,
};

/* ---------------- Fondo: video, foto, split y plano técnico ---------------- */

const Plano: React.FC = () => {
  const f = useCurrentFrame();
  const o = (f * 1.5) % 120;
  return (
    <AbsoluteFill style={{background: `radial-gradient(circle at 50% 40%, ${C.azul} 0%, ${C.noche} 70%)`}}>
      <AbsoluteFill style={{
        backgroundImage: `linear-gradient(${C.plata}18 2px, transparent 2px), linear-gradient(90deg, ${C.plata}18 2px, transparent 2px), linear-gradient(${C.plata}0c 1px, transparent 1px), linear-gradient(90deg, ${C.plata}0c 1px, transparent 1px)`,
        backgroundSize: '120px 120px, 120px 120px, 24px 24px, 24px 24px', backgroundPosition: `0 ${o}px, 0 ${o}px, 0 ${o}px, 0 ${o}px`,
      }} />
    </AbsoluteFill>
  );
};

const MedioV: React.FC<{m: Medio; dur: number; h?: number}> = ({m, dur, h = 1920}) => {
  const f = useCurrentFrame();
  const [z0, z1] = m.zoom ?? [1.04, 1.12];
  const s = interpolate(f, [0, dur], [z0, z1], clamp);
  const st: React.CSSProperties = {width: '100%', height: '100%', objectFit: 'cover', filter: m.filtro ?? 'contrast(1.1) saturate(1.15)'};
  return (
    <AbsoluteFill style={{overflow: 'hidden', height: h}}>
      <AbsoluteFill style={{transform: `scale(${s})`, transformOrigin: `${m.x ?? 50}% ${m.y ?? 50}%`}}>
        {m.clip ? <OffthreadVideo src={staticFile(`clips/${m.clip}.mp4`)} startFrom={F(m.off ?? 0)} playbackRate={m.velocidad ?? 1} muted style={st} />
          : <Img src={staticFile(`fotos/${m.foto}.jpg`)} style={st} />}
      </AbsoluteFill>
    </AbsoluteFill>
  );
};

const Rotulo: React.FC<{texto: string; p: number; top: number}> = ({texto, p, top}) => (
  <div style={{position: 'absolute', top, left: 50, transform: `translateX(${(1 - p) * -400}px)`, opacity: p, fontFamily, fontWeight: 900, fontSize: 54, color: C.noche, background: C.amarillo, padding: '4px 22px', textTransform: 'uppercase', clipPath: 'polygon(0 0, 100% 0, 94% 100%, 0 100%)', paddingRight: 40}}>{texto}</div>
);

const Split: React.FC<{e: Escena; dur: number}> = ({e, dur}) => {
  const f = useCurrentFrame();
  const [a, b] = e.split!;
  const p1 = ease(f, 0, 10), p2 = ease(f, 5, 15);
  const linea = ease(f, 0, 12);
  return (
    <AbsoluteFill>
      <div style={{position: 'absolute', top: 0, left: 0, width: 1080, height: 960, overflow: 'hidden', transform: `translateY(${(1 - p1) * -200}px)`}}>
        <MedioV m={a} dur={dur} h={960} />
      </div>
      <div style={{position: 'absolute', top: 960, left: 0, width: 1080, height: 960, overflow: 'hidden', transform: `translateY(${(1 - p2) * 200}px)`}}>
        <MedioV m={b} dur={dur} h={960} />
      </div>
      <div style={{position: 'absolute', top: 952, left: 540 - 540 * linea, width: 1080 * linea, height: 16, background: C.amarillo, boxShadow: `0 0 30px ${C.amarillo}`}} />
      {a.rotulo && <Rotulo texto={a.rotulo} p={pop(f, 8)} top={830} />}
      {b.rotulo && <Rotulo texto={b.rotulo} p={pop(f, 12)} top={1000} />}
    </AbsoluteFill>
  );
};

/* ---------------- Transiciones ---------------- */

const Transicion: React.FC<{tipo: Escena['transicion']}> = ({tipo}) => {
  const f = useCurrentFrame();
  if (!tipo || tipo === 'nada') return null;
  if (tipo === 'flash') return <AbsoluteFill style={{background: '#fff', opacity: interpolate(f, [0, 4], [0.6, 0], clamp)}} />;
  if (tipo === 'barrido') {
    const x = interpolate(f, [0, 7], [0, 1400], {...clamp, easing: Easing.in(Easing.quad)});
    return <div style={{position: 'absolute', top: -200, left: -300 + x, width: 260, height: 2400, background: C.amarillo, transform: 'rotate(12deg)', boxShadow: `0 0 80px ${C.amarillo}`, opacity: f < 8 ? 1 : 0}} />;
  }
  // franjas: cortina de franjas de seguridad que cruza la pantalla
  const k = interpolate(f, [0, 12], [0, 1], {...clamp, easing: Easing.inOut(Easing.cubic)});
  if (k >= 1) return null;
  const x = interpolate(k, [0, 1], [-1300, 1300]);
  return (
    <div style={{position: 'absolute', top: -300, left: x, width: 1300, height: 2600, transform: 'rotate(-14deg)',
      background: `repeating-linear-gradient(45deg, ${C.amarillo} 0 70px, ${C.noche} 70px 140px)`, boxShadow: '0 0 60px rgba(0,0,0,.6)'}} />
  );
};

/* ---------------- Titular cinético ---------------- */

const Palabras: React.FC<{linea: string; tam: number}> = ({linea, tam}) => {
  const partes = linea.split(/(\*[^*]+\*)/).filter(Boolean);
  return (
    <>
      {partes.map((p, i) => p.startsWith('*')
        ? <span key={i} style={{color: C.noche, background: C.amarillo, padding: '0 18px', margin: '0 6px', boxShadow: `0 0 40px ${C.amarillo}aa`, display: 'inline-block', transform: 'skewX(-6deg)'}}>{p.slice(1, -1)}</span>
        : <span key={i} style={{color: C.blanco, WebkitTextStroke: `${Math.round(tam / 26)}px ${C.noche}`, paintOrder: 'stroke fill'}}>{p}</span>)}
    </>
  );
};

const Titular: React.FC<{e: Escena}> = ({e}) => {
  const f = useCurrentFrame();
  const T = e.titular!;
  const lineas = T.lineas.split('/').map((s) => s.trim());
  const largo = Math.max(...lineas.map((l) => l.replace(/\*/g, '').length));
  const tam = T.tam ?? Math.min(150, Math.floor(1500 / Math.max(largo, 6)));
  const Ic = T.icono ? ICONOS[T.icono] : null;
  return (
    <div style={{position: 'absolute', top: T.y ?? 520, left: 40, right: 40, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 14, fontFamily, fontWeight: 900, textTransform: 'uppercase', lineHeight: 1.02}}>
      {Ic && (() => {
        const p = pop(f, F((T.tIcono ?? e.desde) - e.desde), 10);
        return <div style={{width: 150, height: 150, borderRadius: 34, background: C.amarillo, display: 'grid', placeItems: 'center', transform: `scale(${p}) rotate(${(1 - p) * 40}deg)`, boxShadow: `0 0 50px ${C.amarillo}99`, marginBottom: 10}}><Ic size={92} color={C.noche} strokeWidth={2.4} /></div>;
      })()}
      {lineas.map((l, i) => {
        const t0 = F((T.ts?.[i] ?? e.desde + i * 0.35) - e.desde);
        const p = pop(f, t0, 11);
        const blur = interpolate(f - t0, [0, 5], [12, 0], clamp);
        return (
          <div key={i} style={{fontSize: tam, textAlign: 'center', whiteSpace: 'nowrap', textShadow: '0 10px 30px rgba(0,0,0,.6)',
            transform: `scale(${interpolate(p, [0, 1], [1.8, 1])})`, opacity: Math.min(1, p * 2), filter: `blur(${blur}px)`}}>
            <Palabras linea={l} tam={tam} />
          </div>
        );
      })}
    </div>
  );
};

/* ---------------- Lista que se marca ---------------- */

const Lista: React.FC<{e: Escena}> = ({e}) => {
  const f = useCurrentFrame();
  const L = e.lista!;
  return (
    <div style={{position: 'absolute', top: 540, left: 70, right: 70, fontFamily, textTransform: 'uppercase'}}>
      {L.titulo && <div style={{fontSize: 64, fontWeight: 900, color: C.amarillo, marginBottom: 26, opacity: ease(f, 0, 8), letterSpacing: 2}}>{L.titulo}</div>}
      <div style={{display: 'flex', flexDirection: 'column', gap: 20}}>
        {L.items.map((it, i) => {
          const t0 = F(L.ts[i] - e.desde);
          const p = pop(f, t0, 13);
          const chk = pop(f, t0 + 5, 9);
          return (
            <div key={i} style={{display: 'flex', alignItems: 'center', gap: 24, transform: `translateX(${(1 - p) * 700}px)`, opacity: Math.min(1, p * 1.5)}}>
              <div style={{width: 96, height: 96, borderRadius: 20, border: `6px solid ${C.amarillo}`, background: `rgba(10,26,79,.85)`, display: 'grid', placeItems: 'center', flexShrink: 0}}>
                <div style={{transform: `scale(${chk})`}}><Check size={70} color={C.amarillo} strokeWidth={4} /></div>
              </div>
              <div style={{fontSize: Math.min(72, Math.floor(1500 / it.length)), fontWeight: 900, color: C.blanco, background: 'rgba(10,26,79,.85)', padding: '8px 26px', borderLeft: `8px solid ${C.amarillo}`, whiteSpace: 'nowrap'}}>{it}</div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

/* ---------------- Capas técnicas ---------------- */

const Tag: React.FC<{texto: string; p: number}> = ({texto, p}) => (
  <div style={{fontFamily, fontWeight: 900, fontSize: Math.min(56, Math.floor(1500 / texto.length)), color: C.blanco, textTransform: 'uppercase', whiteSpace: 'nowrap',
    background: 'rgba(10,26,79,.92)', borderLeft: `10px solid ${C.amarillo}`, padding: '8px 22px 8px 18px', boxShadow: '0 10px 30px rgba(0,0,0,.5)',
    transform: `scaleX(${p})`, transformOrigin: 'left center', opacity: Math.min(1, p * 2)}}>{texto}</div>
);

const CapaV: React.FC<{c: Capa; e: Escena}> = ({c, e}) => {
  const f = useCurrentFrame();
  const a = F(c.t - e.desde);
  if (f < a) return null;
  const d = ease(f, a, a + 10);
  const p = pop(f, a + 4, 14);
  switch (c.k) {
    case 'nota': {
      const mx = c.lx, my = c.ly;
      const ex = c.x + (mx - c.x) * d, ey = c.y + (my - c.y) * d;
      return (
        <AbsoluteFill>
          <svg width={1080} height={1920} style={{position: 'absolute', filter: `drop-shadow(0 0 8px ${C.amarillo})`}}>
            <circle cx={c.x} cy={c.y} r={16} fill={C.amarillo} />
            <circle cx={c.x} cy={c.y} r={16 + 26 * (((f - a) % 24) / 24)} fill="none" stroke={C.amarillo} strokeWidth={4} opacity={1 - ((f - a) % 24) / 24} />
            <line x1={c.x} y1={c.y} x2={ex} y2={ey} stroke={C.amarillo} strokeWidth={6} />
          </svg>
          <div style={{position: 'absolute', left: c.lx < c.x ? undefined : c.lx, right: c.lx < c.x ? 1080 - c.lx : undefined, top: c.ly, transform: 'translateY(-50%)'}}>
            <Tag texto={c.texto} p={p} />
          </div>
        </AbsoluteFill>
      );
    }
    case 'aro': {
      return (
        <AbsoluteFill>
          <svg width={1080} height={1920} style={{position: 'absolute', filter: `drop-shadow(0 0 12px ${C.amarillo})`}}>
            <circle cx={c.x} cy={c.y} r={c.r} fill="none" stroke={C.amarillo} strokeWidth={9} pathLength={1} strokeDasharray="1" strokeDashoffset={1 - d} transform={`rotate(-90 ${c.x} ${c.y})`} />
            {[0, 90, 180, 270].map((g) => <line key={g} x1={c.x} y1={c.y - c.r - 30} x2={c.x} y2={c.y - c.r - 6} stroke={C.blanco} strokeWidth={5} opacity={d} transform={`rotate(${g + (f - a) * 1.5} ${c.x} ${c.y})`} />)}
          </svg>
          {c.texto && <div style={{position: 'absolute', left: c.x - c.r, top: c.y + c.r + 24}}><Tag texto={c.texto} p={p} /></div>}
        </AbsoluteFill>
      );
    }
    case 'marco': {
      const L = 80 * d, g = (1 - d) * 30;
      const x0 = c.x - g, y0 = c.y - g, x1 = c.x + c.w + g, y1 = c.y + c.h + g;
      return (
        <AbsoluteFill>
          <svg width={1080} height={1920} style={{position: 'absolute', filter: `drop-shadow(0 0 10px ${C.amarillo})`}}>
            {[[x0, y0, 1, 1], [x1, y0, -1, 1], [x0, y1, 1, -1], [x1, y1, -1, -1]].map(([x, y, sx, sy], i) => (
              <path key={i} d={`M ${x + sx * L} ${y} L ${x} ${y} L ${x} ${y + sy * L}`} stroke={C.amarillo} strokeWidth={10} fill="none" />
            ))}
          </svg>
          {c.texto && <div style={{position: 'absolute', left: c.x, top: c.y - 80}}><Tag texto={c.texto} p={p} /></div>}
        </AbsoluteFill>
      );
    }
    case 'chip': {
      const Ic = c.icono ? ICONOS[c.icono] : null;
      const pp = pop(f, a, 10);
      return (
        <div style={{position: 'absolute', top: c.y, left: 0, right: 0, display: 'flex', justifyContent: 'center'}}>
          <div style={{display: 'flex', alignItems: 'center', gap: 16, fontFamily, fontWeight: 900, fontSize: Math.min(60, Math.floor(1600 / c.texto.length)), textTransform: 'uppercase', whiteSpace: 'nowrap',
            color: c.amarillo ? C.noche : C.blanco, background: c.amarillo ? C.amarillo : C.rey, padding: '14px 34px', borderRadius: 999, border: `4px solid ${C.amarillo}`,
            boxShadow: `0 0 30px ${C.amarillo}66`, transform: `translateY(${(1 - pp) * 50}px) scale(${0.6 + pp * 0.4})`, opacity: Math.min(1, pp * 1.5)}}>
            {Ic && <Ic size={54} color={c.amarillo ? C.noche : C.blanco} strokeWidth={2.6} />}{c.texto}
          </div>
        </div>
      );
    }
    case 'sello': {
      const pp = pop(f, a, 8);
      return (
        <div style={{position: 'absolute', top: c.y ?? 700, left: 0, right: 0, display: 'flex', justifyContent: 'center'}}>
          <div style={{fontFamily, fontWeight: 900, fontSize: 120, color: C.amarillo, border: `12px solid ${C.amarillo}`, borderRadius: 24, padding: '0 40px', textTransform: 'uppercase',
            transform: `rotate(-10deg) scale(${interpolate(pp, [0, 1], [2.4, 1])})`, opacity: Math.min(1, pp * 2), textShadow: `0 0 30px ${C.noche}`, background: 'rgba(10,26,79,.55)', boxShadow: `0 0 40px ${C.amarillo}88`}}>{c.texto}</div>
        </div>
      );
    }
    case 'escaneo': {
      const fin = c.hasta ? F(c.hasta - e.desde) : a + 40;
      const y = interpolate(f, [a, fin], [200, 1700], clamp);
      const o = f > fin ? 0 : 1;
      return (
        <AbsoluteFill style={{opacity: o}}>
          <div style={{position: 'absolute', left: 0, right: 0, top: y - 160, height: 160, background: `linear-gradient(180deg, transparent, ${C.amarillo}44)`}} />
          <div style={{position: 'absolute', left: 0, right: 0, top: y, height: 6, background: C.amarillo, boxShadow: `0 0 30px ${C.amarillo}`}} />
        </AbsoluteFill>
      );
    }
  }
};


/* ---------------- Tarjeta de paso (número gigante) ---------------- */

const PasoV: React.FC<{e: Escena; total?: number}> = ({e, total}) => {
  const f = useCurrentFrame();
  const P = e.paso!;
  const a = F(P.t - e.desde);
  const p = pop(f, a, 13), q = pop(f, a + 4, 12);
  const x = interpolate(p, [0, 1], [700, 0]);
  return (
    <AbsoluteFill style={{fontFamily, textTransform: 'uppercase'}}>
      <AbsoluteFill style={{background: 'rgba(10,26,79,.55)', opacity: ease(f, a - 2, a + 6)}} />
      <div style={{position: 'absolute', top: 520, left: 0, right: 0, textAlign: 'center', fontSize: 46, fontWeight: 900, color: C.blanco, letterSpacing: 14, opacity: q}}>
        {P.etiqueta ?? 'Paso'} {P.n}{total && !P.etiqueta ? ` de ${total}` : ''}
      </div>
      <div style={{position: 'absolute', top: 560, left: 0, right: 0, textAlign: 'center', fontSize: 520, fontWeight: 900, lineHeight: 1, color: 'transparent',
        WebkitTextStroke: `10px ${C.amarillo}`, transform: `translateX(${x}px)`, opacity: Math.min(1, p * 2), filter: `drop-shadow(0 0 30px ${C.amarillo}88)`}}>
        {String(P.n).padStart(2, '0')}
      </div>
      <div style={{position: 'absolute', top: 1110, left: 0, right: 0, display: 'flex', justifyContent: 'center'}}>
        <div style={{fontSize: Math.min(110, Math.floor(1700 / P.texto.length)), fontWeight: 900, color: P.alerta ? C.amarillo : C.noche, background: P.alerta ? C.noche : C.amarillo, border: P.alerta ? `6px solid ${C.amarillo}` : 'none', padding: '4px 40px', transform: `scaleX(${q}) skewX(-6deg)`, boxShadow: `0 0 40px ${C.amarillo}88`}}>{P.texto}</div>
      </div>
    </AbsoluteFill>
  );
};

/* ---------------- Escena ---------------- */

const EscenaV: React.FC<{e: Escena; total?: number}> = ({e, total}) => {
  const dur = F(e.hasta) - F(e.desde);
  return (
    <AbsoluteFill>
      {e.grafico && <Plano />}
      {e.medio && <MedioV m={e.medio} dur={dur} />}
      {e.split && <Split e={e} dur={dur} />}
      {(e.medio || e.split) && <AbsoluteFill style={{background: 'linear-gradient(180deg, rgba(10,26,79,.55) 0%, transparent 24%, transparent 55%, rgba(10,26,79,.8) 82%, rgba(10,26,79,.4) 100%)'}} />}
      {e.titular && e.medio && <AbsoluteFill style={{background: 'rgba(10,26,79,.35)'}} />}
      {e.capas?.map((c, i) => <CapaV key={i} c={c} e={e} />)}
      {e.titular && <Titular e={e} />}
      {e.lista && <Lista e={e} />}
      {e.paso && <PasoV e={e} total={total} />}
      <Transicion tipo={e.transicion ?? 'flash'} />
    </AbsoluteFill>
  );
};

/* ---------------- HUD: logo, serie, sección y barra de progreso ---------------- */

const Hud: React.FC<{v: Video}> = ({v}) => {
  const f = useCurrentFrame();
  const fin = F(v.cierre.t);
  const o = interpolate(f, [fin - 6, fin + 6], [1, 0], clamp);
  const p = pop(f, 2, 14);
  const prog = Math.min(1, f / fin);
  const esc = v.escenas.find((e) => f >= F(e.desde) && f < F(e.hasta));
  const sec = [...v.escenas].reverse().find((e) => e.seccion && F(e.desde) <= f)?.seccion;
  const secE = [...v.escenas].reverse().find((e) => e.seccion && F(e.desde) <= f);
  const ps = secE ? pop(f, F(secE.desde) + 6, 14) : 0;
  return (
    <AbsoluteFill style={{opacity: o, fontFamily}}>
      <div style={{position: 'absolute', top: 200, left: 0, right: 0, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 8}}>
        <Img src={staticFile('marca/busan_logo_blanco.png')} style={{height: 108, filter: 'drop-shadow(0 4px 14px rgba(0,0,0,.7))', transform: `scale(${p})`}} />
        {!v.pasos && <div style={{width: 340, height: 6, background: 'rgba(255,255,255,.25)', borderRadius: 3, overflow: 'hidden'}}>
          <div style={{width: `${prog * 100}%`, height: '100%', background: C.amarillo}} />
        </div>}
        {v.pasos && (() => {
          const cur = [...v.escenas].reverse().find((e) => e.paso && F(e.paso.t) <= f)?.paso?.n ?? 0;
          return (
            <div style={{display: 'flex', gap: 8, marginTop: 4}}>
              {v.pasos.map((nm, i) => (
                <div key={i} style={{width: 74, height: 12, borderRadius: 3, background: i + 1 < cur ? C.amarillo : i + 1 === cur ? C.blanco : 'rgba(255,255,255,.25)',
                  boxShadow: i + 1 === cur ? `0 0 14px ${C.blanco}` : 'none'}} />
              ))}
            </div>
          );
        })()}
        <div style={{fontSize: 30, fontWeight: 800, color: C.blanco, letterSpacing: 4, textTransform: 'uppercase', textShadow: '0 2px 8px rgba(0,0,0,.8)', opacity: esc?.grafico ? 0.9 : 1}}>{v.serie}</div>
      </div>
      {sec && (
        <div style={{position: 'absolute', top: 420, left: 0, transform: `translateX(${(1 - ps) * -500}px)`, fontWeight: 900, fontSize: 44, color: C.noche, background: C.amarillo, padding: '6px 34px 6px 50px', textTransform: 'uppercase', clipPath: 'polygon(0 0, 100% 0, 92% 100%, 0 100%)'}}>{sec}</div>
      )}
    </AbsoluteFill>
  );
};

/* ---------------- Subtítulos (palabra a palabra) ---------------- */

const Subtitulos: React.FC<{v: Video}> = ({v}) => {
  const f = useCurrentFrame();
  const t = f / FPS;
  const grupos = React.useMemo(() => {
    const toks = v.palabras.map((p) => ({w: p.text, s: p.start, e: p.end, key: v.clave.some((k) => norm(p.text).startsWith(k))}));
    const out: typeof toks[] = [];
    let cur: typeof toks = [];
    toks.forEach((tk, i) => {
      cur.push(tk);
      if (/[,.:;?!]$/.test(tk.w) || cur.length >= 3 || i === toks.length - 1) { out.push(cur); cur = []; }
    });
    return out.filter((g) => {
      const e = v.escenas.find((x) => g[0].s >= x.desde - 0.05 && g[0].s < x.hasta);
      return g[0].s < v.cierre.t && !(e?.sinSubtitulos);
    });
  }, [v]);
  const i = grupos.findIndex((g, k) => t >= g[0].s - 0.05 && t < (grupos[k + 1]?.[0].s ?? 999) - 0.05 && t <= g[g.length - 1].e + 0.45);
  if (i < 0) return null;
  if (v.escenas.find((x) => t >= x.desde && t < x.hasta)?.sinSubtitulos) return null;
  const g = grupos[i];
  return (
    <div style={{position: 'absolute', left: 60, right: 150, top: 1300, display: 'flex', justifyContent: 'center', flexWrap: 'wrap', fontFamily, fontWeight: 900, fontSize: 88, textTransform: 'uppercase', lineHeight: 1.1}}>
      {g.map((w, k) => {
        const a = F(w.s - 0.04);
        if (f < a) return null;
        const p = pop(f, a, 13);
        return (
          <span key={k} style={{display: 'inline-block', margin: '0 12px', position: 'relative', color: w.key ? C.amarillo : C.blanco,
            WebkitTextStroke: '4px rgba(5,12,40,.95)', paintOrder: 'stroke fill', textShadow: '0 6px 0 rgba(0,0,0,.55)',
            transform: `translateY(${(1 - p) * 26}px) scale(${0.7 + p * 0.3})`, opacity: Math.min(1, p * 2)}}>
            {w.w.replace(/[.,:;]+$/, '')}
            {w.key && <span style={{position: 'absolute', left: 0, right: 0, bottom: -4, height: 10, background: C.amarillo, transform: `scaleX(${p})`, transformOrigin: 'left', borderRadius: 4}} />}
          </span>
        );
      })}
    </div>
  );
};

/* ---------------- Cierre ---------------- */

const CierreV: React.FC<{v: Video}> = ({v}) => {
  const f = useCurrentFrame();
  const K = v.cierre;
  const a = F(K.t);
  if (f < a) return null;
  const dur = F(v.duracion) - a;
  const q = pop(f, a + 3), w = pop(f, F(K.tPalabra), 8), wa = pop(f, F(K.tWa)), lg = pop(f, F(K.tLogo), 11);
  const glow = 0.6 + Math.sin(f / 5) * 0.4;
  const tam = Math.min(170, Math.floor(1700 / K.palabra.length));
  return (
    <AbsoluteFill style={{fontFamily}}>
      <Sequence from={a}><MedioV m={K.fondo} dur={dur} /></Sequence>
      <AbsoluteFill style={{background: 'rgba(10,26,79,.82)'}} />
      <AbsoluteFill style={{opacity: 0.6}}><Plano /></AbsoluteFill>
      <AbsoluteFill style={{background: `repeating-linear-gradient(45deg, ${C.amarillo} 0 40px, ${C.noche} 40px 80px)`, height: 60, top: 0, opacity: ease(f, a, a + 10)}} />
      <AbsoluteFill style={{background: `repeating-linear-gradient(45deg, ${C.amarillo} 0 40px, ${C.noche} 40px 80px)`, height: 60, top: 1860, opacity: ease(f, a, a + 10)}} />
      <AbsoluteFill style={{alignItems: 'center', top: 400, gap: 34}}>
        <div style={{display: 'flex', alignItems: 'center', gap: 20, transform: `scale(${q})`, opacity: Math.min(1, q * 1.5)}}>
          <Forklift size={110} color={C.amarillo} strokeWidth={2} />
          <div style={{fontSize: 70, fontWeight: 900, color: C.blanco, textTransform: 'uppercase', lineHeight: 1.04}}>{K.pregunta[0]}<br /><span style={{color: C.amarillo}}>{K.pregunta[1]}</span></div>
        </div>
        <div style={{transform: `scale(${w})`, opacity: Math.min(1, w * 1.5), textAlign: 'center'}}>
          <div style={{fontSize: 54, fontWeight: 800, color: C.plata, display: 'flex', alignItems: 'center', gap: 14, justifyContent: 'center'}}><MessageCircle size={54} color={C.plata} />Comentá</div>
          <div style={{marginTop: 10, fontSize: tam, fontWeight: 900, color: C.noche, background: C.amarillo, padding: '0 46px', borderRadius: 24, boxShadow: `0 0 ${60 * glow}px ${C.amarillo}`, letterSpacing: 3, textTransform: 'uppercase'}}>{K.palabra}</div>
          <div style={{marginTop: 18, fontSize: 48, fontWeight: 700, color: C.blanco}}>{K.remate}</div>
        </div>
        <div style={{transform: `scale(${wa})`, opacity: Math.min(1, wa * 1.5), display: 'flex', alignItems: 'center', gap: 16, background: C.rey, padding: '16px 36px', borderRadius: 999, boxShadow: `0 0 40px ${C.rey}99`, border: `3px solid ${C.amarillo}`}}>
          <MessageCircle size={56} color={C.blanco} />
          <div style={{fontSize: 56, fontWeight: 900, color: C.blanco}}>WhatsApp 76029651</div>
        </div>
        <div style={{transform: `scale(${lg})`, opacity: Math.min(1, lg * 1.5), marginTop: 4}}>
          <Img src={staticFile('marca/busan_logo_tagline_blanco.png')} style={{height: 210}} />
        </div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};

/* ---------------- Sonido ---------------- */

const Sonidos: React.FC<{v: Video}> = ({v}) => {
  const auto = v.escenas.flatMap((e) => [
    ...(e.transicion === 'franjas' ? [{t: e.desde, s: 'whoosh' as const, v: 0.4}] : []),
    ...(e.titular ? (e.titular.ts ?? [e.desde]).map((t) => ({t, s: 'impact' as const, v: 0.28})) : []),
    ...(e.paso ? [{t: e.paso.t, s: 'impact' as const, v: 0.4}, {t: e.paso.t - 0.15, s: 'whoosh' as const, v: 0.3}] : []),
    ...(e.lista ? e.lista.ts.map((t) => ({t: t + 5 / FPS, s: 'tick' as const, v: 0.45})) : []),
    ...(e.capas ?? []).map((c) => ({t: c.t, s: (c.k === 'sello' ? 'impact' : c.k === 'chip' ? 'ding' : c.k === 'escaneo' ? 'riser' : 'pop') as 'pop', v: 0.32})),
  ]);
  const ev = [...auto, ...v.sonidos.map((x) => ({t: x.t, s: x.s, v: x.v ?? 0.35}))];
  return (
    <>
      <Audio src={staticFile(`${v.voz}.mp3`)} />
      {ev.map((e, i) => (
        <Sequence key={i} from={F(e.t)} durationInFrames={F(1.2)} name={`sfx ${e.s}`}>
          <Audio src={staticFile(`sfx/${e.s}.wav`)} volume={e.v} />
        </Sequence>
      ))}
    </>
  );
};

/* ---------------- Composición ---------------- */

export const Pro: React.FC<{v: Video}> = ({v}) => (
  <AbsoluteFill style={{background: C.noche, fontStyle: 'italic'}}>
    {v.escenas.map((e, i) => (
      <Sequence key={i} from={F(e.desde)} durationInFrames={Math.max(1, F(e.hasta) - F(e.desde))} name={`${i} ${e.seccion ?? ''}`}>
        <EscenaV e={e} total={v.pasos?.length} />
      </Sequence>
    ))}
    <Subtitulos v={v} />
    <Hud v={v} />
    <CierreV v={v} />
    <Sonidos v={v} />
  </AbsoluteFill>
);

/* ---------------- Portada ---------------- */

export const PortadaPro: React.FC<{v: Video}> = ({v}) => {
  const P = v.portada;
  return (
    <AbsoluteFill style={{background: C.noche, fontFamily, fontStyle: 'italic'}}>
      {P.fondo.clip ? <OffthreadVideo src={staticFile(`clips/${P.fondo.clip}.mp4`)} startFrom={F(P.fondo.off ?? 0)} muted style={{width: '100%', height: '100%', objectFit: 'cover', filter: 'contrast(1.12) saturate(1.15)'}} />
        : <Img src={staticFile(`fotos/${P.fondo.foto}.jpg`)} style={{width: '100%', height: '100%', objectFit: 'cover', filter: 'contrast(1.12) saturate(1.15)'}} />}
      <AbsoluteFill style={{background: 'linear-gradient(180deg, rgba(10,26,79,.75) 0%, rgba(10,26,79,.2) 38%, rgba(10,26,79,.2) 55%, rgba(10,26,79,.9) 100%)'}} />
      <AbsoluteFill style={{background: `repeating-linear-gradient(45deg, ${C.amarillo} 0 40px, ${C.noche} 40px 80px)`, height: 50, top: 1870}} />
      <div style={{position: 'absolute', top: 205, left: 0, right: 0, display: 'flex', justifyContent: 'center'}}>
        <Img src={staticFile('marca/busan_logo_blanco.png')} style={{height: 130}} />
      </div>
      <AbsoluteFill style={{alignItems: 'center', justifyContent: 'center', top: 160}}>
        <div style={{fontSize: 64, fontWeight: 900, color: C.noche, background: C.amarillo, padding: '6px 30px', textTransform: 'uppercase', clipPath: 'polygon(3% 0, 100% 0, 97% 100%, 0 100%)'}}>{P.etiqueta}</div>
        <div style={{marginTop: 24, textAlign: 'center', fontSize: Math.min(170, Math.floor(1700 / Math.max(P.l1.length, P.l2.length, 6))), fontWeight: 900, color: C.blanco, textTransform: 'uppercase', lineHeight: 1, WebkitTextStroke: `6px ${C.noche}`, paintOrder: 'stroke fill', textShadow: '0 10px 0 rgba(0,0,0,.5)'}}>
          {P.l1}<br /><span style={{color: C.amarillo}}>{P.l2}</span>
        </div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};
