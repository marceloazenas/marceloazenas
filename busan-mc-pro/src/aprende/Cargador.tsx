// «Aprendé con BUSAN» #3: cómo cargar tu auto eléctrico en casa (portátil vs. cargador de pared, 5 pasos de instalación)
import React from 'react';
import {AbsoluteFill, Img, OffthreadVideo, Sequence, staticFile, useCurrentFrame} from 'remotion';
import {Plug, Zap, Car, House, Moon, Check, X, ShowerHead, AirVent, ShieldCheck, Bookmark, Share2, UserPlus, HardHat, Lightbulb, Flame, Cable, Clock, User} from 'lucide-react';
import {fontFamily, FPS, C, lin, suave, sp, Escenario, Esc, Etiqueta, Cierre, Cabecera, Subtitulos, Sonido, Sfx} from './comun';
import pal from '../voz/ev1.json';
import {reloj} from '../util';

export const DUR_A3 = 110;
const w = reloj(pal);
const T = {
  formas: w('hay') - 0.1, port: w('el') - 0.1, toma: w('conectalo') - 0.1, calor: w('si') - 0.1, noche: w('sirve') - 0.1,
  pared: w('cargador', 2) - 0.3, carga: w('carga') - 0.1, pasos: w('por') - 0.1, p1: w('paso') - 0.1, p2: w('paso', 2) - 0.1,
  p3: w('paso', 3) - 0.1, p4: w('paso', 4) - 0.1, p5: w('paso', 5) - 0.1, din: w('comparte') - 0.9, norma: w('siempre') - 0.1,
  cta: w('guarda') - 0.1, fin: 106.9,
};
const VERDE = '#2FBF71';
const ARENA = '#7A5A3A';

/* ------------------------------ Piezas ------------------------------ */

const Foto: React.FC<{t: number; a: number; src: string; x: number; y: number; ancho: number; alto: number; z0?: number; z1?: number; ox?: string; dur?: number; rot?: number}> =
  ({t, a, src, x, y, ancho, alto, z0 = 1.04, z1 = 1.16, ox = '50% 50%', dur = 6, rot = 0}) => (
    <div style={{position: 'absolute', left: x, top: y, width: ancho, height: alto, borderRadius: 34, overflow: 'hidden', border: `8px solid ${C.blanco}`,
      boxShadow: '0 30px 70px rgba(0,0,0,.6)', transform: `rotate(${rot}deg)`}}>
      <Img src={staticFile(src)} style={{width: '100%', height: '100%', objectFit: 'cover', transformOrigin: ox, transform: `scale(${lin(t, a, a + dur, z0, z1)})`}} />
    </div>
  );

const Paso: React.FC<{t: number; a: number; n: number; titulo: string}> = ({t, a, n, titulo}) => {
  const p = sp(t, a + 0.05, 12);
  return (
    <div style={{position: 'absolute', top: 560, left: 0, right: 0, display: 'flex', justifyContent: 'center', transform: `scale(${p})`}}>
      <div style={{display: 'flex', alignItems: 'center', gap: 18, fontFamily, background: C.noche, border: `4px solid ${C.amarillo}`, borderRadius: 999, padding: '8px 34px 8px 10px', boxShadow: '0 10px 30px rgba(0,0,0,.5)'}}>
        <div style={{width: 76, height: 76, borderRadius: 38, background: C.amarillo, color: C.noche, fontWeight: 900, fontSize: 56, display: 'flex', alignItems: 'center', justifyContent: 'center'}}>{n}</div>
        <div style={{fontWeight: 900, fontSize: 58, color: C.blanco, letterSpacing: 1}}>{titulo}</div>
      </div>
    </div>
  );
};

const Icono: React.FC<{t: number; t0: number; x: number; y: number; Ic: React.FC<any>; tam?: number; fondo?: string; color?: string; tachar?: number; ok?: number; texto?: string}> =
  ({t, t0, x, y, Ic, tam = 220, fondo = C.rey, color = C.blanco, tachar = 999, ok = 999, texto}) => {
    const p = sp(t, t0, 10);
    if (p <= 0) return null;
    const px = sp(t, tachar, 9), pk = sp(t, ok, 9);
    return (
      <div style={{position: 'absolute', left: x - tam / 2, top: y - tam / 2, width: tam, transform: `scale(${p})`, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 14}}>
        <div style={{position: 'relative', width: tam, height: tam, borderRadius: tam * 0.26, background: fondo, display: 'flex', alignItems: 'center', justifyContent: 'center',
          border: `5px solid ${C.blanco}`, boxShadow: '0 16px 40px rgba(0,0,0,.5)', filter: px > 0.5 ? 'saturate(.4)' : 'none'}}>
          <Ic size={tam * 0.58} color={color} strokeWidth={2.2} />
          {px > 0 && <div style={{position: 'absolute', right: -24, top: -24, width: 90, height: 90, borderRadius: 45, background: C.rojo, border: `5px solid ${C.blanco}`, display: 'flex', alignItems: 'center', justifyContent: 'center', transform: `scale(${px})`}}><X size={60} color={C.blanco} strokeWidth={4} /></div>}
          {pk > 0 && <div style={{position: 'absolute', right: -24, top: -24, width: 90, height: 90, borderRadius: 45, background: VERDE, border: `5px solid ${C.blanco}`, display: 'flex', alignItems: 'center', justifyContent: 'center', transform: `scale(${pk})`}}><Check size={60} color={C.blanco} strokeWidth={4} /></div>}
        </div>
        {texto && <div style={{fontFamily, fontWeight: 800, fontSize: 46, color: C.blanco, textAlign: 'center', lineHeight: 1, whiteSpace: 'nowrap', textShadow: '0 4px 12px rgba(0,0,0,.8)'}}>{texto}</div>}
      </div>
    );
  };

// Marca sobre una foto: anillo que late + etiqueta
const Marca: React.FC<{t: number; t0: number; x: number; y: number; lx: number; ly: number; texto: string; color?: string; tam?: number}> = ({t, t0, x, y, lx, ly, texto, color = C.amarillo, tam = 42}) => {
  const p = sp(t, t0, 10);
  if (p <= 0) return null;
  const pulso = 1 + 0.12 * Math.sin((t - t0) * 8);
  return (
    <>
      <svg width={1080} height={1920} style={{position: 'absolute', left: 0, top: 0}}>
        <line x1={x} y1={y} x2={x + (lx - x) * p} y2={y + (ly - y) * p} stroke={color} strokeWidth={6} strokeLinecap="round" />
        <circle cx={x} cy={y} r={46 * p * pulso} fill="none" stroke={color} strokeWidth={8} />
        <circle cx={x} cy={y} r={10 * p} fill={color} />
      </svg>
      <Etiqueta t={t} t0={t0 + 0.12} x={lx} y={ly} texto={texto} color={color} tam={tam} />
    </>
  );
};

const Medidor: React.FC<{x: number; y: number; r: number; valor: number; max: number; txt: string; unidad: string; color?: string}> = ({x, y, r, valor, max, txt, unidad, color = C.amarillo}) => {
  const ang = (v: number) => Math.PI * (1 - v / max);
  const pt = (v: number, rr: number) => [x + Math.cos(ang(v)) * rr, y - Math.sin(ang(v)) * rr];
  const [ex, ey] = pt(Math.max(0.001, valor), r);
  const [nx, ny] = pt(valor, r - 40);
  return (
    <svg width={1080} height={1920} style={{position: 'absolute', left: 0, top: 0}}>
      <path d={`M${x - r} ${y} A ${r} ${r} 0 0 1 ${x + r} ${y}`} stroke="#1A2550" strokeWidth={46} fill="none" strokeLinecap="round" />
      <path d={`M${x - r} ${y} A ${r} ${r} 0 0 1 ${ex} ${ey}`} stroke={color} strokeWidth={46} fill="none" strokeLinecap="round" />
      <line x1={x} y1={y} x2={nx} y2={ny} stroke={C.blanco} strokeWidth={12} strokeLinecap="round" />
      <circle cx={x} cy={y} r={24} fill={C.blanco} />
      <text x={x} y={y + 110} textAnchor="middle" fontFamily={fontFamily} fontWeight={900} fontSize={120} fill={C.blanco}>{txt}</text>
      <text x={x} y={y + 170} textAnchor="middle" fontFamily={fontFamily} fontWeight={800} fontSize={50} fill={C.plata}>{unidad}</text>
    </svg>
  );
};

const Bateria: React.FC<{x: number; y: number; ancho: number; alto: number; nivel: number; color?: string}> = ({x, y, ancho, alto, nivel, color = VERDE}) => (
  <svg width={1080} height={1920} style={{position: 'absolute', left: 0, top: 0}}>
    <rect x={x} y={y} width={ancho} height={alto} rx={30} fill="#1A2550" stroke={C.blanco} strokeWidth={10} />
    <rect x={x + ancho + 6} y={y + alto * 0.3} width={30} height={alto * 0.4} rx={8} fill={C.blanco} />
    <rect x={x + 18} y={y + 18} width={Math.max(0, (ancho - 36) * nivel)} height={alto - 36} rx={16} fill={color} />
    <text x={x + ancho / 2} y={y + alto / 2 + 30} textAnchor="middle" fontFamily={fontFamily} fontWeight={900} fontSize={86} fill={C.blanco} style={{filter: 'drop-shadow(0 3px 6px rgba(0,0,0,.6))'}}>{Math.round(nivel * 100)}%</text>
  </svg>
);

// Cargador portátil dibujado
const Portatil: React.FC<{t: number}> = ({t}) => (
  <svg width={1080} height={1920} style={{position: 'absolute', left: 0, top: 0}}>
    <path d="M300 1000 C 200 1000 180 1180 330 1200 C 480 1220 520 1330 640 1300" stroke="#20253F" strokeWidth={26} fill="none" strokeLinecap="round" />
    <path d="M760 1000 C 860 1000 900 1180 800 1280" stroke="#20253F" strokeWidth={26} fill="none" strokeLinecap="round" />
    <rect x={380} y={880} width={320} height={220} rx={50} fill="#E8ECF4" stroke={C.blanco} strokeWidth={6} />
    <rect x={430} y={920} width={220} height={90} rx={18} fill="#0E1736" />
    <rect x={455} y={950} width={170 * (0.5 + 0.5 * Math.abs(Math.sin(t * 2)))} height={30} rx={8} fill={VERDE} />
    <circle cx={540} cy={1055} r={18} fill={VERDE} />
    <rect x={230} y={970} width={80} height={60} rx={14} fill="#2A3150" />
    <rect x={200} y={985} width={34} height={10} rx={4} fill={C.plata} /><rect x={200} y={1005} width={34} height={10} rx={4} fill={C.plata} />
    <g transform="translate(800 1290) rotate(20)"><rect x={-40} y={0} width={80} height={130} rx={30} fill="#2A3150" /><circle cx={0} cy={140} r={36} fill="#1A1F36" stroke={C.plata} strokeWidth={6} /></g>
  </svg>
);

// Regleta tachada (dibujo)
const Regleta: React.FC = () => (
  <svg width={160} height={160} viewBox="0 0 160 160"><rect x={14} y={58} width={132} height={46} rx={14} fill="none" stroke={C.blanco} strokeWidth={8} />
    {[42, 80, 118].map((cx) => <circle key={cx} cx={cx} cy={81} r={10} fill={C.blanco} />)}<path d="M14 81 C -10 81 0 130 30 140" stroke={C.blanco} strokeWidth={8} fill="none" /></svg>
);

/* ------------------------------ Escenas ------------------------------ */

const S1: React.FC<{t: number}> = ({t}) => (
  <>
    <Foto t={t} a={0} src="fotos/ev/e8.jpg" x={110} y={580} ancho={860} alto={860} z0={1.25} z1={1.05} ox="60% 45%" dur={2.4} />
    <Icono t={t} t0={w('cargar')} x={190} y={1470} Ic={Car} tam={170} fondo={C.amarillo} color={C.noche} />
    <Icono t={t} t0={w('casa')} x={890} y={1470} Ic={House} tam={170} fondo={C.amarillo} color={C.noche} />
  </>
);

const S2: React.FC<{t: number}> = ({t}) => {
  const sello = sp(t, w('enchufar'), 9);
  return (
    <>
      <Icono t={t} t0={w('dos')} x={300} y={900} Ic={Plug} tam={300} texto="1 · PORTÁTIL" />
      <Icono t={t} t0={w('formas')} x={780} y={900} Ic={Zap} tam={300} fondo={C.amarillo} color={C.noche} texto="2 · DE PARED" />
      {sello > 0 && <div style={{position: 'absolute', left: 0, right: 0, margin: '0 auto', width: 'fit-content', top: 1300, transform: `rotate(-7deg) scale(${2 - sello})`, opacity: Math.min(1, sello * 1.5),
        fontFamily, fontWeight: 900, fontSize: 84, color: C.rojo, border: `10px solid ${C.rojo}`, borderRadius: 20, padding: '0 28px', background: 'rgba(5,13,46,.85)', whiteSpace: 'nowrap'}}>
        <span style={{textDecoration: `line-through ${C.rojo} 10px`}}>ENCHUFAR Y LISTO</span></div>}
    </>
  );
};

const S3: React.FC<{t: number}> = ({t}) => {
  const k = suave(t, w('hasta'), w('kilovatios') + 0.3);
  return (
    <>
      <div style={{position: 'absolute', top: 560, left: 0, right: 0, textAlign: 'center', fontFamily, fontWeight: 900, fontSize: 64, color: C.amarillo, transform: `scale(${sp(t, T.port + 0.1)})`}}>CARGADOR PORTÁTIL</div>
      <div style={{position: 'absolute', inset: 0, transform: `translateY(${-170}px) scale(${0.9 * sp(t, w('portatil'), 12)})`}}><Portatil t={t} /></div>
      <Etiqueta t={t} t0={w('auto')} x={540} y={1180} texto="Viene con el auto" color={C.rey} tam={46} />
      <Medidor x={540} y={1460} r={190} valor={3.6 * k} max={7.4} txt={(3.6 * k).toFixed(1).replace('.', ',')} unidad="kW máx." />
      <Etiqueta t={t} t0={w('amperios')} x={850} y={1380} texto="≈16 A" tam={54} />
    </>
  );
};

const S4: React.FC<{t: number}> = ({t}) => (
  <>
    <div style={{position: 'absolute', left: 290, top: 600, width: 500, height: 500, borderRadius: 250, overflow: 'hidden', border: `10px solid ${C.blanco}`, boxShadow: '0 20px 60px rgba(0,0,0,.6)', transform: `scale(${sp(t, T.toma + 0.05, 12)})`}}>
      <Img src={staticFile('fotos/ev/e7.jpg')} style={{position: 'absolute', width: 1528 * 0.72, left: -367 * 0.72 + 250, top: -1370 * 0.72 + 250}} />
    </div>
    <Etiqueta t={t} t0={w('buen')} x={540} y={1140} texto="Toma en buen estado" color={C.rey} tam={46} />
    <Etiqueta t={t} t0={w('tierra')} x={540} y={1215} texto="✓ Con conexión a tierra" color={VERDE} tam={46} />
    <Icono t={t} t0={w('extensiones') - 0.15} x={320} y={1450} Ic={Cable} tam={190} fondo="#3A4466" tachar={w('extensiones') + 0.15} texto="Extensiones" />
    <Icono t={t} t0={w('regletas') - 0.15} x={760} y={1450} Ic={() => <Regleta />} tam={190} fondo="#3A4466" tachar={w('regletas') + 0.15} texto="Regletas" />
  </>
);

const S5: React.FC<{t: number}> = ({t}) => {
  const c = suave(t, w('calienta') - 0.2, w('calienta') + 0.8);
  return (
    <>
      <div style={{position: 'absolute', left: 340, top: 720, width: 400, height: 400, borderRadius: 100, background: `rgb(${Math.round(35 + 194 * c)},${Math.round(80 - 8 * c)},${Math.round(216 - 139 * c)})`,
        display: 'flex', alignItems: 'center', justifyContent: 'center', border: `6px solid ${C.blanco}`, transform: `scale(${sp(t, T.calor + 0.05)}) rotate(${Math.sin(t * 40) * 2 * c}deg)`, boxShadow: `0 0 ${80 * c}px #FF7A1A`}}>
        <Plug size={240} color={C.blanco} strokeWidth={2} />
      </div>
      {[0, 1, 2].map((i) => {
        const q = ((t * 0.9 + i / 3) % 1);
        return <div key={i} style={{position: 'absolute', left: 430 + i * 80, top: 700 - q * 180, opacity: c * (1 - q)}}><Flame size={80} color="#FF9A3C" /></div>;
      })}
      <Etiqueta t={t} t0={w('para', 1)} x={540} y={1330} texto="¡PARA Y REVISA!" color={C.rojo} tam={76} />
    </>
  );
};

const S6: React.FC<{t: number}> = ({t}) => {
  const n = suave(t, w('dolphin'), w('100') + 0.4);
  return (
    <>
      <Icono t={t} t0={T.noche + 0.05} x={300} y={760} Ic={Moon} tam={210} fondo="#1B2A6B" color={C.amarillo} texto="De noche" />
      <Icono t={t} t0={w('emergencias')} x={780} y={760} Ic={Zap} tam={210} fondo={C.rojo} texto="Emergencias" />
      {t > w('dolphin') - 0.15 && <div style={{position: 'absolute', inset: 0, transform: `scale(${sp(t, w('dolphin') - 0.15, 12)})`, transformOrigin: '540px 1280px'}}>
        <div style={{position: 'absolute', top: 1060, left: 0, right: 0, textAlign: 'center', fontFamily, fontWeight: 800, fontSize: 50, color: C.plata}}>BYD Dolphin Mini · portátil</div>
        <Bateria x={190} y={1150} ancho={660} alto={220} nivel={n} />
        <div style={{position: 'absolute', top: 1410, left: 0, right: 0, display: 'flex', justifyContent: 'center', gap: 16, alignItems: 'center', fontFamily, fontWeight: 900, fontSize: 80, color: C.amarillo}}>
          <Clock size={76} color={C.amarillo} /> ≈ {Math.round(11 * n)} h
        </div>
      </div>}
    </>
  );
};

const S7: React.FC<{t: number}> = ({t}) => (
  <>
    <Foto t={t} a={T.pared} src="fotos/ev/e10.jpg" x={230} y={580} ancho={620} alto={1000} z0={1.15} z1={1.02} ox="50% 30%" dur={4.6} />
    <Etiqueta t={t} t0={w('7')} x={540} y={1250} texto="7 kW" tam={110} />
    <Etiqueta t={t} t0={w('dia')} x={540} y={1390} texto="Para el día a día" color={C.rey} tam={56} />
  </>
);

const S8: React.FC<{t: number}> = ({t}) => (
  <>
    <div style={{position: 'absolute', left: 250, top: 580, width: 580, height: 1030, borderRadius: 34, overflow: 'hidden', border: `8px solid ${C.blanco}`, boxShadow: '0 30px 70px rgba(0,0,0,.6)'}}>
      <Sequence from={Math.round(T.carga * FPS)} layout="none"><OffthreadVideo src={staticFile('clips/ev/carga.mp4')} muted style={{width: '100%', height: '100%', objectFit: 'cover'}} /></Sequence>
    </div>
    <Etiqueta t={t} t0={w('6')} x={250} y={760} texto="≈ 6 h" tam={84} />
    <Etiqueta t={t} t0={w('32')} x={830} y={1380} texto="32 A" color={C.rojo} tam={84} />
    <Etiqueta t={t} t0={w('durante')} x={830} y={1480} texto="durante horas" color={C.rey} tam={46} />
  </>
);

const PASOS = ['Circuito exclusivo', 'Revisar el medidor', 'Protecciones', 'Puesta a tierra', 'Cable según distancia'];
const S9: React.FC<{t: number}> = ({t}) => (
  <div style={{position: 'absolute', top: 600, left: 120, right: 120, display: 'flex', flexDirection: 'column', gap: 26}}>
    {PASOS.map((p, i) => {
      const q = sp(t, w('instalacion') + i * 0.32, 11);
      return (
        <div key={i} style={{display: 'flex', alignItems: 'center', gap: 26, opacity: Math.min(1, q * 1.5), transform: `translateX(${(1 - q) * -200}px)`, fontFamily}}>
          <div style={{width: 110, height: 110, borderRadius: 26, background: C.amarillo, color: C.noche, fontWeight: 900, fontSize: 78, display: 'flex', alignItems: 'center', justifyContent: 'center', boxShadow: '0 8px 24px rgba(0,0,0,.5)'}}>{i + 1}</div>
          <div style={{fontWeight: 800, fontSize: 64, color: C.blanco, textShadow: '0 4px 12px rgba(0,0,0,.7)'}}>{p}</div>
        </div>
      );
    })}
  </div>
);

// Paso 1: circuito exclusivo
const S10: React.FC<{t: number}> = ({t}) => {
  const lp = suave(t, w('sale'), w('cargador', 3) + 0.3);
  const L = 760;
  return (
    <>
      <Paso t={t} a={T.p1} n={1} titulo="CIRCUITO EXCLUSIVO" />
      <svg width={1080} height={1920} style={{position: 'absolute', left: 0, top: 0}}>
        <rect x={110} y={760} width={230} height={290} rx={24} fill="#E8ECF4" stroke={C.blanco} strokeWidth={6} />
        {[0, 1, 2, 3].map((i) => <rect key={i} x={140 + i * 46} y={830} width={34} height={90} rx={6} fill={i === 3 ? C.amarillo : '#5B6785'} />)}
        <text x={225} y={1010} textAnchor="middle" fontFamily={fontFamily} fontWeight={800} fontSize={40} fill={C.noche}>TABLERO</text>
        <path d={`M340 880 L 740 880`} stroke="#1A2550" strokeWidth={26} strokeLinecap="round" />
        <path d={`M340 880 L ${340 + 400 * lp} 880`} stroke={C.amarillo} strokeWidth={26} strokeLinecap="round" style={{filter: `drop-shadow(0 0 16px ${C.amarillo})`}} />
        {lp > 0 && lp < 1 && <circle cx={340 + 400 * lp} cy={880} r={22} fill={C.blanco} />}
        <rect x={740} y={740} width={220} height={300} rx={40} fill="#C9D0DE" stroke={C.blanco} strokeWidth={6} />
        <rect x={770} y={780} width={160} height={190} rx={24} fill="#0E1736" />
        <rect x={790} y={800} width={120} height={14} rx={6} fill={lp >= 1 ? VERDE : '#24305A'} />
        <text x={850} y={900} textAnchor="middle" fontFamily={fontFamily} fontWeight={900} fontSize={56} fill={C.amarillo}>7 kW</text>
      </svg>
      <Etiqueta t={t} t0={w('solo')} x={540} y={L + 330} texto="Solo para el cargador" tam={50} />
      <Icono t={t} t0={w('ducha') - 0.15} x={330} y={1420} Ic={ShowerHead} tam={190} fondo="#3A4466" tachar={w('ducha') + 0.15} texto="Ducha eléctrica" />
      <Icono t={t} t0={w('aire') - 0.15} x={750} y={1420} Ic={AirVent} tam={190} fondo="#3A4466" tachar={w('aire') + 0.2} texto="Aire acondicionado" />
    </>
  );
};

// Paso 2: medidor
const S11: React.FC<{t: number}> = ({t}) => {
  const ex = suave(t, w('extra') - 0.3, w('extra') + 0.4);
  const sube = suave(t, w('aumentar'), w('potencia') + 0.4);
  const lim = 0.68 + 0.22 * sube;
  const casa = 0.48, carg = 0.34 * ex;
  const sobre = casa + carg > lim;
  const H = 560, X = 380, Y = 780, A = 320;
  return (
    <>
      <Paso t={t} a={T.p2} n={2} titulo="REVISA TU MEDIDOR" />
      <svg width={1080} height={1920} style={{position: 'absolute', left: 0, top: 0}}>
        <rect x={X - 20} y={Y - 20} width={A + 40} height={H + 40} rx={30} fill="#1A2550" stroke={C.plata} strokeWidth={6} />
        <rect x={X} y={Y + H * (1 - casa)} width={A} height={H * casa} rx={12} fill={C.rey} />
        <rect x={X} y={Y + H * (1 - casa - carg)} width={A} height={H * carg} rx={12} fill={sobre ? C.rojo : C.amarillo} />
        <line x1={X - 60} x2={X + A + 60} y1={Y + H * (1 - lim)} y2={Y + H * (1 - lim)} stroke={C.blanco} strokeWidth={8} strokeDasharray="22 14" />
        <text x={X + A + 70} y={Y + H * (1 - lim) + 14} fontFamily={fontFamily} fontWeight={800} fontSize={40} fill={C.blanco}>LÍMITE</text>
        <text x={X + A / 2} y={Y + H * (1 - casa / 2) + 16} textAnchor="middle" fontFamily={fontFamily} fontWeight={800} fontSize={46} fill={C.blanco}>Tu casa</text>
        {carg > 0.08 && <text x={X + A / 2} y={Y + H * (1 - casa - carg / 2) + 16} textAnchor="middle" fontFamily={fontFamily} fontWeight={900} fontSize={46} fill={sobre ? C.blanco : C.noche}>+ Cargador</text>}
      </svg>
      <div style={{position: 'absolute', top: 1430, left: 0, right: 0, display: 'flex', justifyContent: 'center', gap: 24}}>
        {['CRE', 'DELAPAZ', 'ELFEC'].map((d) => {
          const q = sp(t, w(d.toLowerCase()), 10);
          return <div key={d} style={{transform: `scale(${q})`, fontFamily, fontWeight: 900, fontSize: 56, color: C.noche, background: C.amarillo, padding: '6px 28px', borderRadius: 16, border: `4px solid ${C.blanco}`}}>{d}</div>;
        })}
      </div>
    </>
  );
};

// Paso 3: protecciones (foto real del tablero)
const S12: React.FC<{t: number}> = ({t}) => {
  const k = 780 / 1528, X = 150, Y = 680;
  const P = (x: number, y: number) => [X + x * k, Y + y * k];
  const [ax, ay] = P(300, 690), [bx, by] = P(450, 700), [cx, cy] = P(660, 700);
  return (
    <>
      <Paso t={t} a={T.p3} n={3} titulo="PROTECCIONES" />
      <Foto t={t} a={T.p3} src="fotos/ev/e12.jpg" x={X} y={Y} ancho={780} alto={780} z0={1} z1={1} dur={10} />
      <Marca t={t} t0={w('termomagnetico')} x={ax} y={ay} lx={260} ly={1530} texto="Termomagnético" />
      <Etiqueta t={t} t0={w('fabricante')} x={260} y={1600} texto="amperaje del fabricante" color={C.rey} tam={34} />
      <Marca t={t} t0={w('diferencial')} x={bx} y={by} lx={540} ly={1680} texto="Diferencial 30 mA tipo A" color={VERDE} />
      <Marca t={t} t0={w('sobretensiones')} x={cx} y={cy} lx={830} ly={1530} texto="Sobretensiones" color={C.rojo} />
    </>
  );
};

// Paso 4: puesta a tierra
const S13: React.FC<{t: number}> = ({t}) => {
  const baja = suave(t, w('tierra', 2), w('tierra', 3) + 0.4);
  const falla = t >= w('funcionar') - 0.2 && t < w('importante') - 0.4;
  const prot = sp(t, w('protege'), 10);
  return (
    <>
      <Paso t={t} a={T.p4} n={4} titulo="PUESTA A TIERRA" />
      <svg width={1080} height={1920} style={{position: 'absolute', left: 0, top: 0}}>
        <rect x={0} y={1300} width={1080} height={420} fill={ARENA} opacity={0.85} />
        {Array.from({length: 26}).map((_, i) => <circle key={i} cx={(i * 137) % 1080} cy={1340 + ((i * 71) % 360)} r={6} fill="#5E4329" />)}
        <rect x={180} y={760} width={240} height={330} rx={40} fill="#C9D0DE" stroke={C.blanco} strokeWidth={6} />
        <rect x={210} y={800} width={180} height={200} rx={24} fill="#0E1736" />
        {falla ? <text x={300} y={930} textAnchor="middle" fontFamily={fontFamily} fontWeight={900} fontSize={110} fill={C.rojo}>✕</text>
          : <text x={300} y={925} textAnchor="middle" fontFamily={fontFamily} fontWeight={900} fontSize={64} fill={VERDE}>OK</text>}
        <path d={`M300 1090 L300 ${1090 + 480 * baja}`} stroke="#3BAF4A" strokeWidth={18} strokeDasharray="34 22" />
        <path d={`M300 1090 L300 ${1090 + 480 * baja}`} stroke="#F2D21B" strokeWidth={18} strokeDasharray="22 34" strokeDashoffset={-34} />
        {baja > 0.95 && <g transform="translate(300 1590)"><rect x={-14} y={0} width={28} height={110} fill={C.plata} />
          {[0, 1, 2].map((i) => <rect key={i} x={-90 + i * 30} y={-20 + i * 28} width={180 - i * 60} height={12} rx={6} fill={C.blanco} />)}</g>}
      </svg>
      {falla && <Etiqueta t={t} t0={w('funcionar') - 0.2} x={300} y={700} texto="Sin tierra: no carga" color={C.rojo} tam={44} />}
      {prot > 0 && <div style={{position: 'absolute', left: 560, top: 780, width: 380, height: 420, transform: `scale(${prot})`, display: 'flex', alignItems: 'center', justifyContent: 'center'}}>
        <ShieldCheck size={380} color={VERDE} strokeWidth={1.6} />
        <div style={{position: 'absolute'}}><User size={150} color={C.blanco} /></div>
      </div>}
      {prot > 0 && <Etiqueta t={t} t0={w('protege') + 0.2} x={750} y={1240} texto="Te protege a ti" color={VERDE} tam={54} />}
    </>
  );
};

// Paso 5: cable según distancia
const S14: React.FC<{t: number}> = ({t}) => {
  const reg = suave(t, w('distancia') - 0.2, w('distancia') + 0.8);
  const b6 = suave(t, w('pierde'), w('pierde') + 1.2), b10 = suave(t, w('apenas'), w('apenas') + 0.9);
  const Fila: React.FC<{y: number; mm: number; r: number; p: number; pct: number; col: string; t0: number}> = ({y, mm, r, p, pct, col, t0}) => {
    const q = sp(t, t0, 11);
    return (
      <div style={{position: 'absolute', left: 90, top: y, display: 'flex', alignItems: 'center', gap: 30, opacity: Math.min(1, q * 1.5), transform: `translateX(${(1 - q) * -120}px)`, fontFamily}}>
        <svg width={200} height={200}><circle cx={100} cy={100} r={92} fill="#20253F" /><circle cx={100} cy={100} r={r} fill="#D98B4A" stroke="#F2B47A" strokeWidth={4} /></svg>
        <div style={{display: 'flex', flexDirection: 'column', gap: 10}}>
          <div style={{fontWeight: 900, fontSize: 60, color: C.blanco}}>{mm} mm²</div>
          <div style={{display: 'flex', alignItems: 'center', gap: 18}}>
            <div style={{width: 120 * pct * p, height: 52, borderRadius: 12, background: col}} />
            <div style={{fontWeight: 900, fontSize: 56, color: col}}>{p > 0.05 ? `≈${Math.round(pct * p)} %` : ''}</div>
          </div>
          <div style={{fontWeight: 700, fontSize: 34, color: C.plata}}>pérdida de tensión</div>
        </div>
      </div>
    );
  };
  return (
    <>
      <Paso t={t} a={T.p5} n={5} titulo="CABLE SEGÚN DISTANCIA" />
      <svg width={1080} height={1920} style={{position: 'absolute', left: 0, top: 0}}>
        <line x1={120} x2={120 + 840 * reg} y1={760} y2={760} stroke={C.amarillo} strokeWidth={10} />
        <circle cx={120} cy={760} r={14} fill={C.amarillo} />
        {reg > 0.98 && <circle cx={960} cy={760} r={14} fill={C.amarillo} />}
        {[0, 10, 20, 30, 40, 50].map((m, i) => (i / 5 <= reg ? <g key={m}><line x1={120 + i * 168} x2={120 + i * 168} y1={740} y2={780} stroke={C.blanco} strokeWidth={5} /><text x={120 + i * 168} y={830} textAnchor="middle" fontFamily={fontFamily} fontWeight={800} fontSize={36} fill={C.plata}>{m} m</text></g> : null))}
      </svg>
      <Etiqueta t={t} t0={w('metros')} x={540} y={900} texto="32 A · 50 m" tam={56} />
      <Fila y={1000} mm={6} r={44} p={b6} pct={5} col="#FF8A3C" t0={w('cable', 2) - 0.1} />
      <Fila y={1280} mm={10} r={60} p={b10} pct={3} col={VERDE} t0={w('uno') - 0.1} />
    </>
  );
};

// Gestión dinámica de carga
const S15: React.FC<{t: number}> = ({t}) => {
  const d = suave(t, w('ducha', 2) - 0.2, w('ducha', 2) + 0.7);
  const casa = 0.3 + 0.38 * d, carg = 0.6 - 0.36 * d;
  const H = 560, X = 560, Y = 860, A = 300;
  const foco = 0.75 + 0.25 * Math.sin(t * 6);
  return (
    <>
      <Etiqueta t={t} t0={w('gestion')} x={540} y={620} texto="GESTIÓN DINÁMICA DE CARGA" tam={56} />
      <Icono t={t} t0={T.din + 0.1} x={290} y={880} Ic={House} tam={230} fondo={C.rey} />
      <Icono t={t} t0={w('ducha', 2) - 0.2} x={290} y={1170} Ic={ShowerHead} tam={150} fondo="#3A4466" />
      {t > w('oscuras') - 0.3 && <div style={{position: 'absolute', left: 215, top: 1310, transform: `scale(${sp(t, w('oscuras') - 0.3)})`, filter: `drop-shadow(0 0 ${30 * foco}px ${C.amarillo})`}}><Lightbulb size={150} color={C.amarillo} fill={C.amarillo} /></div>}
      {t > w('usa') - 0.1 && <svg width={1080} height={1920} style={{position: 'absolute', left: 0, top: 0, opacity: lin(t, w('usa') - 0.1, w('usa') + 0.3)}}>
        <rect x={X - 20} y={Y - 20} width={A + 40} height={H + 40} rx={30} fill="#1A2550" stroke={C.plata} strokeWidth={6} />
        <rect x={X} y={Y + H * (1 - casa)} width={A} height={H * casa} rx={12} fill={C.rey} />
        <rect x={X} y={Y + H * (1 - casa - carg)} width={A} height={H * carg} rx={12} fill={C.amarillo} />
        <line x1={X - 40} x2={X + A + 40} y1={Y + H * 0.08} y2={Y + H * 0.08} stroke={C.blanco} strokeWidth={8} strokeDasharray="22 14" />
        <text x={X + A / 2} y={Y + H * (1 - casa / 2) + 16} textAnchor="middle" fontFamily={fontFamily} fontWeight={800} fontSize={44} fill={C.blanco}>Casa</text>
        <text x={X + A / 2} y={Y + H * (1 - casa - carg / 2) + 16} textAnchor="middle" fontFamily={fontFamily} fontWeight={900} fontSize={44} fill={C.noche}>Cargador</text>
        <text x={X + A / 2} y={Y + H * 0.08 - 20} textAnchor="middle" fontFamily={fontFamily} fontWeight={800} fontSize={36} fill={C.blanco}>LÍMITE</text>
      </svg>}
    </>
  );
};

const S16: React.FC<{t: number}> = ({t}) => {
  const st = sp(t, w('nb'), 9);
  return (
    <>
      <Foto t={t} a={T.norma} src="fotos/ev/e9.jpg" x={150} y={600} ancho={780} alto={900} z0={1.2} z1={1.02} ox="25% 70%" dur={6} />
      <Etiqueta t={t} t0={w('electricista')} x={540} y={1530} texto="👷 Electricista certificado" color={C.rey} tam={54} />
      {st > 0 && <div style={{position: 'absolute', left: 640, top: 640, transform: `rotate(-10deg) scale(${2.2 - 1.2 * st})`, opacity: Math.min(1, st * 1.5), fontFamily, fontWeight: 900, fontSize: 96, color: C.amarillo,
        border: `10px solid ${C.amarillo}`, borderRadius: 22, padding: '0 26px', background: 'rgba(5,13,46,.85)', whiteSpace: 'nowrap', lineHeight: 1.1, textAlign: 'center'}}>NB 777<div style={{fontSize: 34, color: C.blanco}}>NORMA BOLIVIANA</div></div>}
    </>
  );
};

const S17: React.FC<{t: number}> = ({t}) => (
  <>
    <Icono t={t} t0={w('guarda')} x={200} y={950} Ic={Bookmark} tam={210} fondo={C.amarillo} color={C.noche} texto="Guarda" />
    <Icono t={t} t0={w('compartelo')} x={540} y={950} Ic={Share2} tam={210} fondo={C.amarillo} color={C.noche} texto="Comparte" />
    <Icono t={t} t0={w('siguenos')} x={880} y={950} Ic={UserPlus} tam={210} fondo={C.amarillo} color={C.noche} texto="Síguenos" />
    <Icono t={t} t0={w('comprar') - 0.1} x={540} y={1400} Ic={Car} tam={170} fondo={C.rey} />
  </>
);

/* ------------------------------ Composición ------------------------------ */

const CLAVE = ['casa', 'portatil', 'emergencia', '36', 'tierra', 'extensiones', 'regletas', 'calienta', 'noche', 'pared', 'dia', 'exclusivo', 'ducha', 'medidor', 'distribuidora',
  'protecciones', 'termomagnetico', 'diferencial', 'sobretensiones', 'distancia', 'dinamica', 'certificado', 'nb', '777', 'guarda'];

const ESC = [
  [0, T.formas, S1], [T.formas, T.port, S2], [T.port, T.toma, S3], [T.toma, T.calor, S4], [T.calor, T.noche, S5], [T.noche, T.pared, S6], [T.pared, T.carga, S7],
  [T.carga, T.pasos, S8], [T.pasos, T.p1, S9], [T.p1, T.p2, S10], [T.p2, T.p3, S11], [T.p3, T.p4, S12], [T.p4, T.p5, S13], [T.p5, T.din, S14], [T.din, T.norma, S15],
  [T.norma, T.cta, S16], [T.cta, T.fin + 0.3, S17],
] as [number, number, React.FC<{t: number}>][];

const SFX: [number, Sfx, number][] = [
  [0.1, 'whoosh', 0.35], [w('casa'), 'pop', 0.3],
  ...ESC.slice(1).map(([a]): [number, Sfx, number] => [a, 'whoosh', 0.32]),
  [w('formas'), 'pop', 0.3], [w('enchufar'), 'impact', 0.4], [w('kilovatios'), 'ding', 0.3], [w('amperios'), 'pop', 0.3],
  [w('tierra'), 'ding', 0.3], [w('extensiones') + 0.15, 'impact', 0.3], [w('regletas') + 0.15, 'impact', 0.3],
  [w('calienta') - 0.2, 'riser', 0.3], [w('para', 1), 'impact', 0.4], [w('dolphin'), 'riser', 0.25], [w('100'), 'ding', 0.35],
  [w('7'), 'impact', 0.35], [w('dia'), 'pop', 0.3], [w('6'), 'pop', 0.3], [w('32'), 'impact', 0.35],
  ...[0, 1, 2, 3, 4].map((i): [number, Sfx, number] => [w('instalacion') + i * 0.32, 'tick', 0.35]),
  [w('sale'), 'riser', 0.25], [w('cargador', 3), 'ding', 0.3], [w('ducha') + 0.15, 'impact', 0.3], [w('aire') + 0.2, 'impact', 0.3],
  [w('extra'), 'impact', 0.3], [w('cre'), 'pop', 0.3], [w('delapaz'), 'pop', 0.3], [w('elfec'), 'pop', 0.3], [w('potencia'), 'ding', 0.3],
  [w('termomagnetico'), 'pop', 0.35], [w('diferencial'), 'pop', 0.35], [w('sobretensiones'), 'pop', 0.35],
  [w('funcionar') - 0.2, 'impact', 0.3], [w('protege'), 'ding', 0.4],
  [w('distancia') - 0.2, 'riser', 0.25], [w('pierde'), 'pop', 0.3], [w('apenas'), 'ding', 0.35],
  [w('gestion'), 'pop', 0.3], [w('ducha', 2), 'riser', 0.25], [w('oscuras'), 'ding', 0.35],
  [w('electricista'), 'pop', 0.3], [w('nb'), 'impact', 0.4],
  [w('guarda'), 'pop', 0.3], [w('compartelo'), 'pop', 0.3], [w('siguenos'), 'pop', 0.3], [T.fin, 'impact', 0.4],
];

export const Cargador: React.FC = () => {
  const t = useCurrentFrame() / FPS;
  return (
    <AbsoluteFill style={{background: C.noche}}>
      <Escenario t={t} />
      {ESC.map(([a, b, S], i) => <Esc key={i} t={t} a={a} b={b}><S t={t} /></Esc>)}
      <Cabecera t={t} fin={T.fin} />
      <Subtitulos t={t} pal={pal} clave={CLAVE} fin={T.fin} />
      <Cierre t={t} fin={T.fin} />
      <Sonido voz="vozEV.mp3" sfx={SFX} />
    </AbsoluteFill>
  );
};

export const PortadaCargador: React.FC = () => (
  <AbsoluteFill style={{background: C.noche, fontFamily}}>
    <Escenario t={1} />
    <div style={{position: 'absolute', top: 150, left: 0, right: 0, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 14}}>
      <Img src={staticFile('marca/busan_logo_blanco.png')} style={{height: 110}} />
      <div style={{fontWeight: 800, fontSize: 38, letterSpacing: 6, color: C.noche, background: C.amarillo, padding: '2px 22px', borderRadius: 10}}>APRENDÉ CON BUSAN</div>
    </div>
    <div style={{position: 'absolute', top: 470, left: 0, right: 0, textAlign: 'center', fontWeight: 900, fontSize: 132, lineHeight: 0.98, color: C.blanco, textShadow: '0 10px 0 rgba(0,0,0,.45)'}}>
      ¿CÓMO CARGAR<br />TU <span style={{color: C.noche, background: C.amarillo, padding: '0 26px', borderRadius: 24}}>ELÉCTRICO</span><br />EN CASA?
    </div>
    <div style={{position: 'absolute', left: 190, top: 960, width: 700, height: 700, borderRadius: 40, overflow: 'hidden', border: `10px solid ${C.blanco}`, boxShadow: '0 30px 70px rgba(0,0,0,.6)'}}>
      <Img src={staticFile('fotos/ev/e6.jpg')} style={{width: '100%', height: '100%', objectFit: 'cover'}} />
    </div>
    <div style={{position: 'absolute', left: 0, right: 0, margin: '0 auto', width: 'fit-content', top: 1600, transform: 'rotate(-5deg)', whiteSpace: 'nowrap', fontWeight: 900, fontSize: 80, color: C.noche, background: C.amarillo, borderRadius: 20, padding: '0 30px', border: `6px solid ${C.blanco}`}}>5 PASOS CLAVE</div>
  </AbsoluteFill>
);
