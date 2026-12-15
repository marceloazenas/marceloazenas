// «Aprendé con BUSAN» #1: ¿Hay que calentar el motor 10 minutos?
// Todo ilustrado con SVG propio sobre un escenario azul BUSAN; cada elemento entra con su palabra.
import React from 'react';
import {AbsoluteFill, Img, OffthreadVideo, Sequence, staticFile, useCurrentFrame} from 'remotion';
import {TriangleAlert, KeyRound, Cog, Check, X, Share2, Snowflake, Cpu} from 'lucide-react';
import {fontFamily, FPS, C, cl, lin, suave, sp, Escenario, Esc, Etiqueta, Humo, Rueda, Auto, AutoViejo, Termometro, Gota, Motor, Billete, Mecanico, Cierre, nrm, Cabecera, Subtitulos, Sonido, Sfx} from './comun';
import pal from '../voz/a1.json';
import {reloj} from '../util';

export const DUR_A1 = 55.6;
const w = reloj(pal);

// Momentos clave (todos salen de la voz)
const T = {
  abuelo: w('tu', 2) - 0.05, carbu: w('esos') - 0.05, inye: w('pero') - 0.05, sensor: w('unos') - 0.05, curioso: w('y', 3) - 0.05,
  frio: w('mientras') - 0.05, lava: w('y', 4) - 0.05, plata: w('o') - 0.05, correcto: w('lo', 2) - 0.1, maneja: w('y', 6) - 0.05,
  senal: w('y', 7) - 0.05, busan: w('en', 3) - 0.05, manda: w('mandaselo') - 0.05, fin: 52.6,
};

/* ------------------------------ Escenas ------------------------------ */

const S1: React.FC<{t: number}> = ({t}) => {
  const seg = Math.floor(lin(t, w('diez'), w('caliente') + 0.4, 0, 600));
  const mm = String(Math.floor(seg / 60)).padStart(2, '0'), ss = String(seg % 60).padStart(2, '0');
  const pr = sp(t, 0.15), pc = sp(t, w('diez') - 0.1);
  const vib = Math.sin(t * 50) * 1.5;
  return (
    <>
      <div style={{position: 'absolute', left: 0, right: 0, top: 640, display: 'flex', justifyContent: 'center', transform: `scale(${pc})`}}>
        <div style={{fontFamily, fontWeight: 900, fontSize: 190, color: C.amarillo, background: C.oscuro, border: `8px solid ${C.amarillo}`, borderRadius: 40, padding: '0 50px', letterSpacing: 6,
          textShadow: `0 0 30px ${C.amarillo}`, boxShadow: `0 0 60px ${C.amarillo}55`, fontVariantNumeric: 'tabular-nums'}}>{mm}:{ss}</div>
      </div>
      <svg width={1080} height={1920} style={{position: 'absolute'}}>
        <g transform={`translate(${240 - (1 - pr) * 700} ${1100 + vib})`}><Auto /></g>
        <Humo t={t} x={250} y={1330} desde={0.3} esc={1.3} />
      </svg>
      <Etiqueta t={t} t0={w('caliente')} x={540} y={1530} texto="¿Para que caliente?" color={C.rey} tam={54} />
    </>
  );
};

const S2: React.FC<{t: number}> = ({t}) => {
  const p = sp(t, T.abuelo + 0.05), ok = sp(t, w('razon'), 9);
  return (
    <>
      <svg width={1080} height={1920} style={{position: 'absolute'}}>
        <g transform={`translate(${240 + (1 - p) * 700} 1040) scale(1)`}><AutoViejo /></g>
      </svg>
      <Etiqueta t={t} t0={w('abuelo')} x={540} y={760} texto="El auto del abuelo" tam={58} />
      <div style={{position: 'absolute', left: 760, top: 860, width: 150, height: 150, borderRadius: 999, background: C.verde, display: 'flex', alignItems: 'center', justifyContent: 'center',
        transform: `scale(${ok}) rotate(${(1 - ok) * -90}deg)`, boxShadow: `0 0 40px ${C.verde}`}}><Check size={110} color={C.blanco} strokeWidth={4} /></div>
    </>
  );
};

const S3: React.FC<{t: number}> = ({t}) => {
  const fr = sp(t, w('frio')), ah = t >= w('ahogaban') ? 1 : 0, es = sp(t, w('esperar'));
  const sh = ah && t < w('esperar') ? Math.sin(t * 70) * 6 : 0;
  const mariposa = 30 + Math.sin(t * 2) * 25;
  return (
    <>
      <svg width={1080} height={1920} style={{position: 'absolute'}}>
        <g transform={`translate(${340 + sh} 760)`}>
          <ellipse cx={200} cy={40} rx={230} ry={60} fill={C.acero} />
          <ellipse cx={200} cy={28} rx={200} ry={44} fill="#9AA6C2" />
          <rect x={60} y={80} width={280} height={420} rx={30} fill="#A9B3CB" />
          <path d="M120 90 L280 90 L240 290 L280 490 L120 490 L160 290 Z" fill="#2B3557" />
          <g transform={`translate(200 380) rotate(${mariposa})`}><rect x={-62} y={-6} width={124} height={12} rx={6} fill={C.amarillo} /></g>
          <rect x={-90} y={220} width={150} height={170} rx={20} fill="#8C97B4" />
          <rect x={-70} y={300} width={110} height={70} rx={10} fill="#E6A93A" opacity={0.85} />
          <rect x={130} y={500} width={140} height={60} rx={10} fill="#6E7A99" />
        </g>
        {ah ? <Humo t={t} x={540} y={1330} n={7} color="#3B3F4A" desde={w('ahogaban')} dir={1} esc={1.5} /> : null}
      </svg>
      <Etiqueta t={t} t0={w('carburador')} x={540} y={680} texto="Carburador" tam={60} />
      {fr > 0 && [0, 1, 2, 3, 4, 5].map((i) => (
        <div key={i} style={{position: 'absolute', left: 120 + i * 160, top: 560 + ((t * 120 + i * 140) % 900), opacity: fr * 0.85, transform: `rotate(${t * 40 + i * 30}deg) scale(${fr})`}}>
          <Snowflake size={70 + (i % 3) * 20} color="#BFE6FF" strokeWidth={2.5} />
        </div>
      ))}
      {es > 0 && <div style={{position: 'absolute', left: 0, right: 0, top: 1430, display: 'flex', justifyContent: 'center'}}>
        <div style={{transform: `scale(${es})`, fontFamily, fontWeight: 900, fontSize: 64, color: C.noche, background: C.amarillo, padding: '4px 30px', borderRadius: 16}}>Había que esperar ⏳</div>
      </div>}
    </>
  );
};

const S4: React.FC<{t: number}> = ({t}) => {
  const spray = sp(t, w('inyeccion'), 14);
  const ch = sp(t, w('electronica'));
  return (
    <>
      <svg width={1080} height={1920} style={{position: 'absolute'}}>
        <g transform="translate(200 870)"><Motor t={t} spray={spray} /></g>
      </svg>
      <Etiqueta t={t} t0={w('inyeccion')} x={540} y={700} texto="Inyección electrónica" tam={60} />
      <div style={{position: 'absolute', left: 430, top: 1420, transform: `scale(${ch})`, display: 'flex', alignItems: 'center', gap: 14, background: C.oscuro, border: `4px solid ${C.amarillo}`, borderRadius: 22, padding: '10px 26px'}}>
        <Cpu size={80} color={C.amarillo} strokeWidth={2} />
        <div style={{fontFamily, fontWeight: 900, fontSize: 58, color: C.blanco}}>ECU</div>
      </div>
    </>
  );
};

const S5: React.FC<{t: number}> = ({t}) => {
  const a = sp(t, w('sensores')), tf = lin(t, w('temperatura'), w('temperatura') + 0.8, 0.15, 0.7);
  const b = sp(t, w('ajustan') - 0.2), c = sp(t, w('combustible', 1));
  const flujo1 = lin(t, w('temperatura') + 0.3, w('ajustan'), 0, 1), flujo2 = lin(t, w('ajustan'), w('combustible', 1), 0, 1);
  const ins = sp(t, w('instante'), 8);
  const gs = 0.6 + 0.4 * Math.abs(Math.sin((t - w('combustible', 1)) * 4));
  const nodo = (x: number, p: number, el: React.ReactNode, txt: string) => (
    <div style={{position: 'absolute', left: x - 140, top: 840, width: 280, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 20, transform: `scale(${p})`}}>
      <div style={{width: 230, height: 230, borderRadius: 40, background: C.oscuro, border: `6px solid ${C.plata}`, display: 'flex', alignItems: 'center', justifyContent: 'center', boxShadow: `0 0 40px ${C.rey}`}}>{el}</div>
      <div style={{fontFamily, fontWeight: 800, fontSize: 52, color: C.blanco}}>{txt}</div>
    </div>
  );
  return (
    <>
      <svg width={1080} height={1920} style={{position: 'absolute'}}>
        <line x1={300} y1={955} x2={300 + 180 * flujo1} y2={955} stroke={C.amarillo} strokeWidth={12} strokeDasharray="24 16" strokeDashoffset={-t * 120} />
        <line x1={660} y1={955} x2={660 + 120 * flujo2} y2={955} stroke={C.amarillo} strokeWidth={12} strokeDasharray="24 16" strokeDashoffset={-t * 120} />
      </svg>
      {nodo(200, a, <svg width={200} height={200}><g transform="translate(100 18) scale(0.6)"><Termometro x={0} y={0} nivel={tf} alto={150} /></g></svg>, 'Sensor')}
      {nodo(540, b, <Cpu size={150} color={C.amarillo} strokeWidth={1.8} />, 'Computadora')}
      {nodo(880, c, <svg width={200} height={200}><Gota x={100} y={112} s={gs} /></svg>, 'Combustible')}
      <div style={{position: 'absolute', left: 0, right: 0, top: 1260, display: 'flex', justifyContent: 'center'}}>
        <div style={{transform: `scale(${ins})`, fontFamily, fontWeight: 900, fontSize: 80, color: C.noche, background: C.amarillo, padding: '0 40px', borderRadius: 20, boxShadow: `0 0 50px ${C.amarillo}aa`}}>⚡ AL INSTANTE</div>
      </div>
    </>
  );
};

const S6: React.FC<{t: number}> = ({t}) => {
  const q = sp(t, w('curioso'), 8);
  const pa = sp(t, w('parado')), an = sp(t, w('andando') - 0.15);
  const n1 = lin(t, w('parado') + 0.2, T.frio, 0.08, 0.32);
  const n2 = suave(t, w('andando'), w('andando') + 0.9, 0.08, 0.86);
  const lado = (x: number, p: number, nivel: number, txt: string, col: string) => (
    <g transform={`translate(${x} ${800 + (1 - p) * 500})`} opacity={p}>
      <Termometro x={0} y={0} nivel={nivel} alto={460} color={col} />
    </g>
  );
  return (
    <>
      {t < w('parado') && <div style={{position: 'absolute', left: 0, right: 0, top: 760, textAlign: 'center', transform: `scale(${q}) rotate(${(1 - q) * 20}deg)`, fontFamily, fontWeight: 900, fontSize: 420, color: C.amarillo, textShadow: `0 0 60px ${C.amarillo}88`}}>?</div>}
      <svg width={1080} height={1920} style={{position: 'absolute'}}>
        {lado(300, pa, n1, 'PARADO', '#E58A3A')}
        {lado(780, an, n2, 'ANDANDO', C.rojo)}
      </svg>
      <Etiqueta t={t} t0={w('parado')} x={300} y={1450} texto="PARADO 🐢" tam={58} color={C.rey} />
      <Etiqueta t={t} t0={w('andando') - 0.1} x={780} y={1450} texto="ANDANDO 🚗" tam={58} />
    </>
  );
};

const S7: React.FC<{t: number}> = ({t}) => {
  const ang = suave(t, w('gasta'), w('combustible', 2) + 0.7, 70, -55);
  const g = sp(t, T.frio + 0.05);
  return (
    <>
      <svg width={1080} height={1920} style={{position: 'absolute'}}>
        <g transform={`translate(540 1150) scale(${g})`}>
          <path d="M-330 0 A330 330 0 0 1 330 0" fill="none" stroke="#1A2550" strokeWidth={70} />
          <path d="M-330 0 A330 330 0 0 1 -233 -233" fill="none" stroke={C.rojo} strokeWidth={70} />
          <circle r={360} fill="none" stroke={C.plata} strokeWidth={6} strokeDasharray="4 1000" />
          <text x={-290} y={80} fontFamily={fontFamily} fontWeight={900} fontSize={80} fill={C.rojo}>E</text>
          <text x={250} y={80} fontFamily={fontFamily} fontWeight={900} fontSize={80} fill={C.blanco}>F</text>
          <g transform={`rotate(${-ang})`}>
            <rect x={-10} y={-300} width={20} height={300} rx={10} fill={C.amarillo} transform="rotate(90)" />
          </g>
          <circle r={44} fill={C.amarillo} />
          <text y={-130} textAnchor="middle" fontFamily={fontFamily} fontWeight={900} fontSize={70} fill={C.blanco}>⛽</text>
        </g>
        {[0, 1, 2].map((i) => {
          const q = ((t - w('gasta')) * 1.2 + i / 3) % 1;
          return t > w('gasta') ? <Gota key={i} x={420 + i * 120} y={1220 + q * 260} s={0.7} color="#FFB347" /> : null;
        })}
      </svg>
      <Etiqueta t={t} t0={w('frio', 2)} x={540} y={720} texto="Motor frío ❄️" color={C.rey} tam={58} />
      <Etiqueta t={t} t0={w('mas', 2)} x={540} y={1540} texto="+ combustible" tam={64} />
    </>
  );
};

const S8: React.FC<{t: number}> = ({t}) => {
  const ciclo = Math.sin(t * 7);
  const py = 1080 + ciclo * 110;
  const lav = lin(t, w('lava'), w('aceite') + 0.6, 0, 1);
  const gas = t > w('gasolina');
  return (
    <>
      <svg width={1080} height={1920} style={{position: 'absolute'}}>
        <rect x={250} y={640} width={90} height={760} fill="#6E7A99" />
        <rect x={740} y={640} width={90} height={760} fill="#6E7A99" />
        <rect x={250} y={600} width={580} height={60} rx={10} fill="#5B6785" />
        <rect x={510} y={540} width={60} height={90} rx={10} fill={C.plata} />
        {/* película de aceite: se lava de arriba hacia abajo */}
        <rect x={340} y={660 + 700 * lav} width={22} height={700 * (1 - lav)} fill="#E6A93A" />
        <rect x={718} y={660 + 700 * lav} width={22} height={700 * (1 - lav)} fill="#E6A93A" />
        <rect x={362} y={py} width={356} height={150} rx={14} fill={C.plata} />
        {[20, 46, 72].map((k) => <rect key={k} x={362} y={py + k} width={356} height={8} fill={C.acero} />)}
        <rect x={510} y={py + 140} width={60} height={300} rx={20} fill={C.acero} />
        {gas && Array.from({length: 10}).map((_, i) => {
          const q = ((t - w('gasolina')) * 1.4 + i / 10) % 1;
          const lado = i % 2 ? 1 : -1;
          return <Gota key={i} x={540 + lado * (40 + q * 160)} y={680 + q * 380} s={0.32} color="#FF8FB1" />;
        })}
      </svg>
      <Etiqueta t={t} t0={w('gasolina')} x={540} y={500} texto="Gasolina" color={C.rojo} tam={56} />
      <Etiqueta t={t} t0={w('aceite')} x={210} y={1180} texto="Aceite" tam={52} />
      <Etiqueta t={t} t0={w('cilindro')} x={540} y={1500} texto="Cilindro" color={C.rey} tam={56} />
    </>
  );
};

const S9: React.FC<{t: number}> = ({t}) => {
  const r = sp(t, w('diez', 2) - 0.1), pl = w('plata');
  const des = sp(t, w('desgastar'), 9);
  return (
    <>
      <div style={{position: 'absolute', left: 0, right: 0, top: 600, display: 'flex', justifyContent: 'center', transform: `scale(${r})`}}>
        <div style={{position: 'relative', fontFamily, fontWeight: 900, fontSize: 150, color: C.amarillo, background: C.oscuro, border: `7px solid ${C.amarillo}`, borderRadius: 34, padding: '0 40px'}}>
          10:00
          <div style={{position: 'absolute', left: -20, right: -20, top: '50%', height: 16, background: C.rojo, transform: `rotate(-12deg) scaleX(${sp(t, w('parado', 2))})`, borderRadius: 8}} />
        </div>
      </div>
      <svg width={1080} height={1920} style={{position: 'absolute'}}>
        <rect x={60} y={1150} width={260} height={70} rx={20} fill={C.acero} />
        <rect x={300} y={1140} width={40} height={90} rx={10} fill="#5B6785" />
        {t > pl - 0.3 && Array.from({length: 8}).map((_, i) => {
          const q = ((t - pl + 0.3) * 0.9 + i / 8) % 1;
          return <Billete key={i} x={360 + q * 700} y={1185 - q * 300 + Math.sin(q * 9 + i) * 70} r={q * 360 * (i % 2 ? 1 : -1)} s={0.9 - q * 0.3} />;
        })}
      </svg>
      <div style={{position: 'absolute', left: 700, top: 1300, transform: `scale(${des}) rotate(${t * 30}deg)`, filter: `drop-shadow(0 0 30px ${C.rojo})`}}>
        <Cog size={230} color={C.rojo} strokeWidth={2} />
      </div>
      <Etiqueta t={t} t0={w('plata')} x={330} y={1440} texto="Gastás plata 💸" tam={58} />
      <Etiqueta t={t} t0={w('desgastar')} x={815} y={1590} texto="Desgaste" color={C.rojo} tam={52} />
    </>
  );
};

const S10: React.FC<{t: number}> = ({t}) => {
  const ok = sp(t, w('correcto'), 9), key = sp(t, w('prendelo'));
  const giro = suave(t, w('prendelo') + 0.1, w('prendelo') + 0.5, 0, 90);
  const cr = sp(t, w('treinta') - 0.15);
  const arc = suave(t, w('treinta'), w('minuto') + 0.3, 0.5, 1);
  const seg = Math.round(arc * 60);
  const R = 200, L = 2 * Math.PI * R;
  return (
    <>
      <div style={{position: 'absolute', left: 0, right: 0, top: 620, display: 'flex', justifyContent: 'center', transform: `scale(${ok})`}}>
        <div style={{display: 'flex', alignItems: 'center', gap: 16, fontFamily, fontWeight: 900, fontSize: 80, color: C.blanco, background: C.verde, padding: '4px 36px 4px 20px', borderRadius: 22, boxShadow: `0 0 50px ${C.verde}99`}}>
          <Check size={80} color={C.blanco} strokeWidth={4} />LO CORRECTO
        </div>
      </div>
      <div style={{position: 'absolute', left: 110, top: 980, transform: `scale(${key}) rotate(${giro}deg)`}}><KeyRound size={220} color={C.amarillo} strokeWidth={1.8} /></div>
      <svg width={1080} height={1920} style={{position: 'absolute'}}>
        <g transform={`translate(700 1110) scale(${cr})`}>
          <rect x={-30} y={-R - 60} width={60} height={50} rx={10} fill={C.plata} />
          <circle r={R} fill={C.oscuro} stroke="#1A2550" strokeWidth={34} />
          <circle r={R} fill="none" stroke={C.verde} strokeWidth={34} strokeDasharray={`${L * arc} ${L}`} transform="rotate(-90)" strokeLinecap="round" />
          <text y={40} textAnchor="middle" fontFamily={fontFamily} fontWeight={900} fontSize={130} fill={C.blanco}>{seg >= 60 ? '1:00' : `0:${String(seg).padStart(2, '0')}`}</text>
        </g>
      </svg>
      <Etiqueta t={t} t0={w('minuto') + 0.1} x={700} y={1420} texto="30 s a 1 min" tam={60} />
    </>
  );
};

const S11: React.FC<{t: number}> = ({t}) => {
  const tac = sp(t, w('manejando') - 0.1);
  const red = t >= w('acelerar') && t < w('primeros');
  const val = red ? 2.1 + Math.sin(t * 30) * 0.08 : 2 + Math.sin(t * 3) * 0.35;
  const ang = -120 + (val / 8) * 240;
  const vel = (t - T.maneja) * 500;
  const arco = (a0: number, a1: number, col: string) => {
    const p = (v: number) => { const a = ((-120 + (v / 8) * 240) - 90) * Math.PI / 180; return [Math.cos(a) * 250, Math.sin(a) * 250]; };
    const [x0, y0] = p(a0), [x1, y1] = p(a1);
    return <path d={`M${x0} ${y0} A250 250 0 0 1 ${x1} ${y1}`} stroke={col} strokeWidth={46} fill="none" />;
  };
  return (
    <>
      <svg width={1080} height={1920} style={{position: 'absolute'}}>
        <g transform={`translate(540 900) scale(${tac})`}>
          <circle r={300} fill={C.oscuro} stroke={C.plata} strokeWidth={8} />
          {arco(0, 0.9, '#1A2550')}{arco(1, 3, C.verde)}{arco(3, 6, '#1A2550')}
          <g opacity={red ? 0.5 + 0.5 * Math.abs(Math.sin(t * 12)) : 0.7}>{arco(6, 8, C.rojo)}</g>
          {[0, 1, 2, 3, 4, 5, 6, 7, 8].map((v) => { const a = ((-120 + (v / 8) * 240) - 90) * Math.PI / 180; return <text key={v} x={Math.cos(a) * 180} y={Math.sin(a) * 180 + 16} textAnchor="middle" fontFamily={fontFamily} fontWeight={800} fontSize={44} fill={C.blanco}>{v}</text>; })}
          <g transform={`rotate(${ang})`}><rect x={-9} y={-230} width={18} height={240} rx={9} fill={C.amarillo} /></g>
          <circle r={34} fill={C.amarillo} />
          <text y={120} textAnchor="middle" fontFamily={fontFamily} fontWeight={700} fontSize={36} fill={C.plata}>x1000 rpm</text>
        </g>
        <rect x={0} y={1440} width={1080} height={110} fill="#20283F" />
        {Array.from({length: 8}).map((_, i) => <rect key={i} x={((i * 220 - vel) % 1760 + 1760) % 1760 - 220} y={1488} width={120} height={14} rx={7} fill={C.amarillo} />)}
        <g transform="translate(330 1222) scale(0.7)"><Auto giro={vel * 0.8} /></g>
      </svg>
      <Etiqueta t={t} t0={w('suave')} x={540} y={600} texto="Suave ✅" color={C.verde} tam={62} />
      {t >= w('acelerar') && <div style={{position: 'absolute', left: 760, top: 560, transform: `scale(${sp(t, w('acelerar'), 9)})`, width: 130, height: 130, borderRadius: 999, background: C.rojo, display: 'flex', alignItems: 'center', justifyContent: 'center'}}><X size={90} color={C.blanco} strokeWidth={4} /></div>}
      <Etiqueta t={t} t0={w('primeros')} x={540} y={1610} texto="Primeros minutos" tam={52} />
    </>
  );
};

const S12: React.FC<{t: number}> = ({t}) => {
  const tarda = t >= w('tarda') && t < w('humo');
  const al = sp(t, w('senal'), 8);
  const nf = sp(t, w('frio', 3));
  return (
    <>
      <svg width={1080} height={1920} style={{position: 'absolute'}}>
        <g transform="translate(200 900)" opacity={t >= w('senal') ? 0.5 : 1}><Motor t={t} spray={0} temblor={tarda ? 1 : 0} /></g>
        {t >= w('humo') && <Humo t={t} x={540} y={900} n={7} color="#8A93A6" desde={w('humo')} dir={1} esc={1.6} />}
      </svg>
      <Etiqueta t={t} t0={w('tarda')} x={540} y={720} texto="Tarda en arrancar" color={C.rey} tam={56} />
      <Etiqueta t={t} t0={w('humo')} x={540} y={1500} texto="Tira humo" color={C.rojo} tam={56} />
      {t >= w('frio', 3) && t < w('senal') && (
        <div style={{position: 'absolute', left: 760, top: 560, transform: `scale(${nf})`, opacity: 0.95}}>
          <Snowflake size={150} color="#BFE6FF" /><div style={{position: 'absolute', left: -10, top: 66, width: 170, height: 16, background: C.rojo, transform: 'rotate(-40deg)', borderRadius: 8}} />
        </div>
      )}
      {al > 0 && <div style={{position: 'absolute', left: 0, right: 0, top: 860, display: 'flex', flexDirection: 'column', alignItems: 'center', transform: `scale(${al})`}}>
        <TriangleAlert size={360} color={C.amarillo} fill={C.noche} strokeWidth={1.6} style={{filter: `drop-shadow(0 0 40px ${C.amarillo})`}} />
        <div style={{fontFamily, fontWeight: 900, fontSize: 90, color: C.noche, background: C.amarillo, padding: '0 40px', borderRadius: 18, marginTop: -10}}>ES UNA SEÑAL</div>
      </div>}
    </>
  );
};

const S13: React.FC<{t: number}> = ({t}) => {
  const c = sp(t, w('revisamos'));
  return (
    <>
      <AbsoluteFill style={{overflow: 'hidden'}}>
        <Sequence from={Math.round(T.busan * FPS)} layout="none">
          <OffthreadVideo src={staticFile('clips/g1081.mp4')} muted style={{width: '100%', height: '100%', objectFit: 'cover', transform: `scale(${1.05 + (t - T.busan) * 0.04})`, filter: 'contrast(1.1) saturate(1.15)'}} />
        </Sequence>
      </AbsoluteFill>
      <AbsoluteFill style={{background: 'linear-gradient(180deg, rgba(10,26,79,.85) 0%, transparent 32%, transparent 62%, rgba(10,26,79,.85) 100%)'}} />
      <div style={{position: 'absolute', left: 0, right: 0, top: 1330, display: 'flex', justifyContent: 'center', transform: `scale(${c})`}}>
        <div style={{fontFamily, fontWeight: 900, fontSize: 76, color: C.noche, background: C.amarillo, padding: '0 40px', borderRadius: 18}}>Revisión de motor</div>
      </div>
    </>
  );
};

const S14: React.FC<{t: number}> = ({t}) => {
  const m = sp(t, T.manda + 0.05), ph = sp(t, w('amigo') - 0.1);
  const burbuja = sp(t, w('calienta', 2));
  const env = t > w('minutos', 4) ? sp(t, w('minutos', 4), 9) : 0;
  const brazo = Math.sin(t * 5) * 0.3;
  return (
    <>
      <svg width={1080} height={1920} style={{position: 'absolute'}}>
        <g transform={`translate(${300 - (1 - m) * 600} 920) scale(1.05)`}><Mecanico t={t} brazo={brazo} /></g>
      </svg>
      <div style={{position: 'absolute', left: 600, top: 930, width: 330, height: 560, borderRadius: 50, background: '#111A3A', border: `10px solid ${C.plata}`, transform: `scale(${ph}) rotate(${(1 - ph) * 20}deg)`, overflow: 'hidden', boxShadow: `0 20px 60px rgba(0,0,0,.6)`}}>
        <div style={{background: C.rey, padding: '18px 20px', fontFamily, fontWeight: 800, fontSize: 40, color: C.blanco, display: 'flex', alignItems: 'center', gap: 10}}>
          <div style={{width: 50, height: 50, borderRadius: 99, background: C.amarillo, color: C.noche, display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 900}}>A</div>Amigo
        </div>
        <div style={{margin: 20, padding: 16, borderRadius: 20, background: '#24305E', transform: `scale(${burbuja})`, transformOrigin: 'left top'}}>
          <svg width={250} height={130} viewBox="0 0 640 320"><Auto /></svg>
          <div style={{fontFamily, fontWeight: 800, fontSize: 36, color: C.amarillo, textAlign: 'center'}}>⏱️ 10:00 🥶</div>
        </div>
        <div style={{position: 'absolute', right: 20, bottom: 24, width: 100, height: 100, borderRadius: 99, background: C.verde, display: 'flex', alignItems: 'center', justifyContent: 'center',
          transform: `scale(${1 + 0.12 * Math.abs(Math.sin(t * 6))})`, boxShadow: `0 0 30px ${C.verde}`}}><Share2 size={56} color={C.blanco} /></div>
      </div>
      {env > 0 && <div style={{position: 'absolute', left: 0, right: 0, top: 690, display: 'flex', justifyContent: 'center', transform: `scale(${env})`}}>
        <div style={{fontFamily, fontWeight: 900, fontSize: 70, color: C.noche, background: C.amarillo, padding: '0 36px', borderRadius: 18}}>¡Mandáselo! 📲</div>
      </div>}
    </>
  );
};

/* ------------------------------ Cierre ------------------------------ */
const CLAVE = ['caliente', 'abuelo', 'razon', 'carburador', 'frio', 'ahogaban', 'inyeccion', 'electronica', 'sensores', 'temperatura', 'instante', 'curioso', 'lento', 'andando',
  'combustible', 'gasolina', 'lava', 'aceite', 'plata', 'desgastar', 'correcto', 'treinta', 'minuto', 'suave', 'fuerte', 'humo', 'senal', 'busan', 'amigo', 'diez'];

/* ------------------------------ Sonido ------------------------------ */

const SFX: [number, Sfx, number][] = [
  [0.1, 'whoosh', 0.35], [w('diez') - 0.1, 'impact', 0.3], ...[0, 1, 2, 3, 4, 5].map((i): [number, Sfx, number] => [w('diez') + i * 0.35, 'tick', 0.25]), [w('caliente'), 'pop', 0.3],
  [T.abuelo, 'whoosh', 0.35], [w('abuelo'), 'pop', 0.3], [w('razon'), 'ding', 0.4],
  [T.carbu, 'whoosh', 0.35], [w('carburador'), 'pop', 0.3], [w('frio'), 'riser', 0.2], [w('ahogaban'), 'impact', 0.3], [w('esperar'), 'pop', 0.3],
  [T.inye, 'whoosh', 0.35], [w('inyeccion'), 'pop', 0.3], [w('electronica'), 'ding', 0.35],
  [T.sensor, 'whoosh', 0.35], [w('sensores'), 'pop', 0.3], [w('ajustan') - 0.2, 'pop', 0.3], [w('combustible'), 'pop', 0.3], [w('instante'), 'impact', 0.35],
  [w('curioso'), 'pop', 0.35], [w('parado'), 'pop', 0.3], [w('andando') - 0.15, 'riser', 0.25],
  [T.frio, 'whoosh', 0.35], [w('mas', 2), 'pop', 0.3],
  [T.lava, 'whoosh', 0.35], [w('gasolina'), 'pop', 0.3], [w('aceite'), 'pop', 0.3], [w('cilindro'), 'pop', 0.3],
  [T.plata, 'whoosh', 0.35], [w('diez', 2), 'pop', 0.3], [w('parado', 2), 'impact', 0.3], [w('plata'), 'ding', 0.3], [w('desgastar'), 'impact', 0.35],
  [T.correcto, 'whoosh', 0.35], [w('correcto'), 'ding', 0.45], [w('prendelo'), 'pop', 0.3], [w('treinta'), 'tick', 0.3], [w('minuto') + 0.1, 'ding', 0.35],
  [T.maneja, 'whoosh', 0.35], [w('suave'), 'ding', 0.35], [w('acelerar'), 'impact', 0.3], [w('primeros'), 'pop', 0.3],
  [T.senal, 'whoosh', 0.35], [w('tarda'), 'pop', 0.3], [w('humo'), 'pop', 0.3], [w('senal'), 'impact', 0.45],
  [T.busan, 'whoosh', 0.4], [w('revisamos'), 'ding', 0.35],
  [T.manda, 'whoosh', 0.35], [w('amigo') - 0.1, 'pop', 0.3], [w('calienta', 2), 'pop', 0.3], [w('minutos', 4), 'ding', 0.4],
  [T.fin, 'whoosh', 0.4], [T.fin + 0.2, 'impact', 0.4], [T.fin + 0.7, 'pop', 0.3],
];

/* ------------------------------ Composición ------------------------------ */

export const Calentar: React.FC = () => {
  const f = useCurrentFrame();
  const t = f / FPS;
  return (
    <AbsoluteFill style={{background: C.noche}}>
      <Escenario t={t} />
      <Esc t={t} a={0} b={T.abuelo}><S1 t={t} /></Esc>
      <Esc t={t} a={T.abuelo} b={T.carbu}><S2 t={t} /></Esc>
      <Esc t={t} a={T.carbu} b={T.inye}><S3 t={t} /></Esc>
      <Esc t={t} a={T.inye} b={T.sensor}><S4 t={t} /></Esc>
      <Esc t={t} a={T.sensor} b={T.curioso}><S5 t={t} /></Esc>
      <Esc t={t} a={T.curioso} b={T.frio}><S6 t={t} /></Esc>
      <Esc t={t} a={T.frio} b={T.lava}><S7 t={t} /></Esc>
      <Esc t={t} a={T.lava} b={T.plata}><S8 t={t} /></Esc>
      <Esc t={t} a={T.plata} b={T.correcto}><S9 t={t} /></Esc>
      <Esc t={t} a={T.correcto} b={T.maneja}><S10 t={t} /></Esc>
      <Esc t={t} a={T.maneja} b={T.senal}><S11 t={t} /></Esc>
      <Esc t={t} a={T.senal} b={T.busan}><S12 t={t} /></Esc>
      <Esc t={t} a={T.busan} b={T.manda}><S13 t={t} /></Esc>
      <Esc t={t} a={T.manda} b={T.fin + 0.3}><S14 t={t} /></Esc>
      <Cabecera t={t} fin={T.fin} />
      <Subtitulos t={t} pal={pal} clave={CLAVE} fin={T.fin} />
      <Cierre t={t} fin={T.fin} />
      <Sonido voz="vozA1.mp3" sfx={SFX} />
    </AbsoluteFill>
  );
};

/* ------------------------------ Portada ------------------------------ */

export const PortadaCalentar: React.FC = () => (
  <AbsoluteFill style={{background: C.noche, fontFamily}}>
    <Escenario t={1} />
    <div style={{position: 'absolute', top: 150, left: 0, right: 0, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 14}}>
      <Img src={staticFile('marca/busan_logo_blanco.png')} style={{height: 110}} />
      <div style={{fontWeight: 800, fontSize: 38, letterSpacing: 6, color: C.noche, background: C.amarillo, padding: '2px 22px', borderRadius: 10}}>APRENDÉ CON BUSAN</div>
    </div>
    <div style={{position: 'absolute', top: 560, left: 0, right: 0, textAlign: 'center', fontWeight: 900, fontSize: 150, lineHeight: 0.98, color: C.blanco, textShadow: '0 10px 0 rgba(0,0,0,.45)'}}>
      ¿CALENTAR<br />EL MOTOR<br /><span style={{color: C.noche, background: C.amarillo, padding: '0 30px', borderRadius: 24}}>10 MINUTOS?</span>
    </div>
    <svg width={1080} height={1920} style={{position: 'absolute'}}>
      <g transform="translate(240 1180)"><Auto /></g>
      <Humo t={1.2} x={250} y={1410} esc={1.3} />
    </svg>
    <div style={{position: 'absolute', left: 700, top: 1100, transform: 'rotate(-12deg)', fontWeight: 900, fontSize: 96, color: C.rojo, border: `10px solid ${C.rojo}`, borderRadius: 20, padding: '0 26px', background: 'rgba(5,13,46,.75)'}}>¿MITO?</div>
  </AbsoluteFill>
);
