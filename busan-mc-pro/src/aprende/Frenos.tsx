// «Aprendé con BUSAN» #2: ¿Por qué vibra el freno? (no es que el disco se tuerza)
import React from 'react';
import {AbsoluteFill, Img, OffthreadVideo, Sequence, staticFile, useCurrentFrame} from 'remotion';
import {Check, X, Share2, Flame, Ruler} from 'lucide-react';
import {fontFamily, FPS, C, lin, suave, sp, Escenario, Esc, Etiqueta, Mecanico, Cierre, Cabecera, Subtitulos, Sonido, Sfx} from './comun';
import pal from '../voz/a2.json';
import {reloj} from '../util';

export const DUR_A2 = 58.3;
const w = reloj(pal);
const T = {
  mito: w('todos') - 0.1, calor: w('lo') - 0.1, perfil: w('con') - 0.1, siente: w('y', 3) - 0.1, tuercas: w('otra') - 0.1,
  sol: w('solucion') - 0.3, torno: w('si') - 0.1, minimo: w('si', 2) - 0.1, busan: w('busan') - 0.2, clip2: w('discos') - 0.1,
  manda: w('mandaselo') - 0.1, fin: 55.1,
};

/* ------------------------------ Dibujos ------------------------------ */

const Volante: React.FC<{temblor: number; t: number}> = ({temblor, t}) => {
  const r = Math.sin(t * 55) * 4 * temblor, dx = Math.sin(t * 47) * 6 * temblor;
  return (
    <g transform={`translate(${dx} 0) rotate(${r})`}>
      <circle r={250} fill="none" stroke="#1E2440" strokeWidth={56} />
      <circle r={250} fill="none" stroke="#2C3557" strokeWidth={36} />
      <path d="M-230 -20 L-80 -20 Q0 -60 80 -20 L230 -20 L230 30 L60 50 L30 230 L-30 230 L-60 50 L-230 30 Z" fill="#2C3557" />
      <circle r={78} fill="#1E2440" stroke={C.plata} strokeWidth={6} />
      <text y={14} textAnchor="middle" fontFamily={fontFamily} fontWeight={900} fontSize={40} fill={C.amarillo}>BUSAN</text>
    </g>
  );
};

const Pedal: React.FC<{temblor: number; t: number}> = ({temblor, t}) => {
  const dy = Math.sin(t * 60) * 7 * temblor;
  return (
    <g>
      <rect x={-14} y={-260} width={28} height={220} rx={12} fill={C.acero} transform="rotate(-12 0 -40)" />
      <g transform={`translate(0 ${dy})`}>
        <rect x={-90} y={-60} width={180} height={150} rx={26} fill="#2C3557" stroke={C.plata} strokeWidth={6} />
        {[-30, 0, 30].map((k) => <rect key={k} x={-64} y={k - 4} width={128} height={10} rx={5} fill="#1E2440" />)}
      </g>
    </g>
  );
};

const Vibra: React.FC<{x: number; y: number; t: number; p: number; r?: number}> = ({x, y, t, p, r = 300}) => (
  <g transform={`translate(${x} ${y})`} opacity={p}>
    {[0, 1, 2].map((i) => {
      const q = ((t * 2.2 + i / 3) % 1);
      return <g key={i} opacity={1 - q}>
        <path d={`M${-r - q * 60} -60 q-20 30 0 60 q20 30 0 60`} stroke={C.amarillo} strokeWidth={10} fill="none" strokeLinecap="round" />
        <path d={`M${r + q * 60} -60 q20 30 0 60 q-20 30 0 60`} stroke={C.amarillo} strokeWidth={10} fill="none" strokeLinecap="round" />
      </g>;
    })}
  </g>
);

// Disco de freno de frente, con pinza arriba
const Disco: React.FC<{giro: number; calor: number; manchas: number; pinza?: boolean}> = ({giro, calor, manchas, pinza = true}) => (
  <g>
    <defs>
      <radialGradient id="calor"><stop offset="40%" stopColor="#FF7A1A" stopOpacity={0} /><stop offset="80%" stopColor="#FF5A1A" stopOpacity={0.85} /><stop offset="100%" stopColor="#FFB000" stopOpacity={0.9} /></radialGradient>
    </defs>
    <circle r={300} fill="#9AA6C2" />
    <circle r={300} fill="url(#calor)" opacity={calor} />
    <circle r={300} fill="none" stroke="#C9D2E6" strokeWidth={6} />
    <g transform={`rotate(${giro})`}>
      {Array.from({length: 24}).map((_, i) => <circle key={i} cx={0} cy={-240} r={9} fill="#5B6785" transform={`rotate(${i * 15})`} />)}
      {[20, 95, 160, 230, 300].map((a, i) => (
        <ellipse key={a} cx={0} cy={-205} rx={46 + (i % 2) * 18} ry={26} fill="#3B4258" opacity={0.85 * manchas} transform={`rotate(${a})`} />
      ))}
    </g>
    <circle r={150} fill="#6E7A99" />
    <g transform={`rotate(${giro})`}>
      <circle r={60} fill="#4A5572" />
      {[0, 72, 144, 216, 288].map((a) => <circle key={a} cx={0} cy={-100} r={18} fill="#2C3557" transform={`rotate(${a})`} />)}
    </g>
    {pinza && <g>
      <path d="M-170 -330 Q0 -400 170 -330 L150 -210 Q0 -260 -150 -210 Z" fill={C.amarillo} stroke="#C99600" strokeWidth={6} />
      <text y={-285} textAnchor="middle" fontFamily={fontFamily} fontWeight={900} fontSize={42} fill={C.noche}>BUSAN</text>
    </g>}
  </g>
);

// Perfil del disco: banda con espesor que varía (ondas)
const Perfil: React.FC<{amp: number; fase: number; ancho?: number}> = ({amp, fase, ancho = 900}) => {
  const top: string[] = [], bot: string[] = [];
  for (let i = 0; i <= 60; i++) {
    const x = -ancho / 2 + (ancho * i) / 60;
    const e = 70 + amp * Math.sin(i / 60 * Math.PI * 4 + fase);
    top.push(`${x} ${-e}`); bot.unshift(`${x} ${e}`);
  }
  return <path d={`M${top.join(' L')} L${bot.join(' L')} Z`} fill="#9AA6C2" stroke="#C9D2E6" strokeWidth={5} />;
};

const espesor = (amp: number, fase: number, x: number, ancho = 900) => 70 + amp * Math.sin(((x + ancho / 2) / ancho) * Math.PI * 4 + fase);

const Pastilla: React.FC<{y: number; arriba: boolean; color?: string}> = ({y, arriba, color = '#3B4258'}) => (
  <g transform={`translate(0 ${y})`}>
    <rect x={-70} y={arriba ? -64 : 0} width={140} height={64} rx={10} fill={color} />
    <rect x={-90} y={arriba ? -94 : 54} width={180} height={40} rx={10} fill={C.amarillo} />
  </g>
);

const RuedaTuercas: React.FC<{t: number; aprietes: number[]; activos: number}> = ({t, aprietes, activos}) => (
  <g>
    <circle r={330} fill="#14182A" />
    <circle r={230} fill={C.plata} />
    <circle r={70} fill={C.acero} />
    {[0, 72, 144, 216, 288].map((a, i) => {
      const k = aprietes[i] * (i < activos ? 1 : 0);
      const col = k > 0.75 ? C.rojo : k > 0.35 ? C.amarillo : C.verde;
      return (
        <g key={a} transform={`rotate(${a}) translate(0 -150)`}>
          <polygon points="0,-34 30,-17 30,17 0,34 -30,17 -30,-17" fill="#5B6785" stroke={i < activos ? col : '#3A4462'} strokeWidth={10} transform={`rotate(${i < activos ? t * 40 * (1 - k) : 0})`} />
        </g>
      );
    })}
  </g>
);

const Pistola: React.FC<{t: number; on: boolean}> = ({t, on}) => {
  const vib = on ? Math.sin(t * 80) * 4 : 0;
  return (
    <g transform={`translate(${vib} 0)`}>
      <rect x={0} y={-50} width={260} height={100} rx={30} fill={C.rey} />
      <rect x={-90} y={-22} width={100} height={44} rx={10} fill={C.acero} />
      <rect x={150} y={30} width={70} height={170} rx={24} fill={C.noche} />
      <rect x={110} y={40} width={30} height={60} rx={10} fill={C.amarillo} />
    </g>
  );
};

const Micrometro: React.FC<{lectura: string; cierre: number}> = ({lectura, cierre}) => (
  <g>
    <path d="M-260 -120 L-260 120 Q-260 200 -180 200 L180 200 Q240 200 240 140 L240 60 L190 60 L190 140 L-200 140 L-200 -120 Z" fill={C.amarillo} stroke="#C99600" strokeWidth={6} />
    <rect x={-200 + 0} y={-150} width={60} height={60} rx={8} fill={C.plata} transform={`translate(${-10 + (1 - cierre) * -40} 0)`} />
    <rect x={-80} y={-140} width={330} height={40} rx={10} fill={C.plata} transform={`translate(${(1 - cierre) * 60} 0)`} />
    <rect x={250} y={-160} width={120} height={80} rx={14} fill={C.acero} transform={`translate(${(1 - cierre) * 60} 0)`} />
    <rect x={-150} y={20} width={260} height={90} rx={12} fill={C.oscuro} stroke={C.plata} strokeWidth={4} />
    <text x={-20} y={84} textAnchor="middle" fontFamily={fontFamily} fontWeight={900} fontSize={60} fill="#7CFFB2">{lectura}</text>
  </g>
);

/* ------------------------------ Escenas ------------------------------ */

const S1: React.FC<{t: number}> = ({t}) => {
  const v = sp(t, 0.1), p = sp(t, w('pedal') - 0.1), fr = t >= w('frenas');
  const tem = t >= w('tiembla') ? 1 : 0.3;
  return (
    <>
      <svg width={1080} height={1920} style={{position: 'absolute'}}>
        <g transform={`translate(540 880) scale(${v})`}><Volante t={t} temblor={tem} /></g>
        <Vibra x={540} y={850} t={t} p={tem > 0.5 ? 1 : 0} />
        <g transform={`translate(540 ${1330 + (1 - p) * 400}) scale(0.95)`}><Pedal t={t} temblor={tem} /></g>
      </svg>
      {fr && <div style={{position: 'absolute', left: 120, top: 1180, width: 120, height: 120, borderRadius: 999, background: C.rojo, boxShadow: `0 0 ${40 + 30 * Math.abs(Math.sin(t * 8))}px ${C.rojo}`, transform: `scale(${sp(t, w('frenas'), 8)})`,
        display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily, fontWeight: 900, fontSize: 44, color: C.blanco}}>(!)</div>}
      <Etiqueta t={t} t0={w('tiembla')} x={540} y={1580} texto="¿Tiembla al frenar?" tam={60} />
    </>
  );
};

const S2: React.FC<{t: number}> = ({t}) => {
  const tor = w('torcio'), nun = w('nunca');
  const glob = sp(t, T.mito + 0.05);
  const bam = t < nun ? Math.sin(t * 6) * 18 * lin(t, tor, tor + 0.3) : suave(t, nun, nun + 0.6, Math.sin(nun * 6) * 18, 0);
  const sello = sp(t, w('tuerce'), 8);
  return (
    <>
      <div style={{position: 'absolute', left: 140, right: 140, top: 640, transform: `scale(${glob})`, transformOrigin: '20% 100%'}}>
        <div style={{position: 'relative', background: C.blanco, borderRadius: 40, padding: '24px 34px', fontFamily, fontWeight: 800, fontSize: 64, color: C.noche, textAlign: 'center'}}>
          «Se te torció el disco»
          <div style={{position: 'absolute', left: 120, bottom: -40, width: 0, height: 0, borderLeft: '30px solid transparent', borderRight: '30px solid transparent', borderTop: `44px solid ${C.blanco}`}} />
        </div>
      </div>
      <svg width={1080} height={1920} style={{position: 'absolute'}}>
        <g transform={`translate(540 1180) scale(0.72) rotate(${bam * 0.3}) scale(1 ${1 - Math.abs(bam) / 60})`}><Disco giro={t * 200} calor={0} manchas={0} pinza={false} /></g>
      </svg>
      {sello > 0 && <div style={{position: 'absolute', left: 0, right: 0, top: 1080, display: 'flex', justifyContent: 'center'}}>
        <div style={{transform: `scale(${2 - sello}) rotate(-10deg)`, opacity: Math.min(1, sello * 1.5), fontFamily, fontWeight: 900, fontSize: 150, color: C.rojo, border: `12px solid ${C.rojo}`, borderRadius: 26, padding: '0 34px', background: 'rgba(5,13,46,.8)'}}>¡MITO!</div>
      </div>}
      <Etiqueta t={t} t0={w('nunca')} x={540} y={1530} texto="Casi nunca se tuerce" color={C.rey} tam={58} />
    </>
  );
};

const S3: React.FC<{t: number}> = ({t}) => {
  const fu = w('fuerte'), cal = suave(t, fu, w('muchisimo') + 0.5, 0, 1) * lin(t, w('pastilla') + 0.4, w('despareja') + 0.6, 1, 0.35);
  const man = suave(t, w('material'), w('despareja') + 0.3, 0, 1);
  const vel = t < fu ? 260 : 260 - lin(t, fu, fu + 1.2, 0, 160);
  const giro = (t - T.calor) * vel;
  return (
    <>
      <svg width={1080} height={1920} style={{position: 'absolute'}}>
        <g transform="translate(540 1110) scale(0.95)"><Disco giro={giro} calor={cal} manchas={man} /></g>
      </svg>
      {t >= fu && <div style={{position: 'absolute', left: 760, top: 640, transform: `scale(${sp(t, fu)})`, filter: `drop-shadow(0 0 30px #FF7A1A)`}}><Flame size={150} color="#FF8A2A" fill="#FFB000" strokeWidth={1.5} /></div>}
      <Etiqueta t={t} t0={w('calienta')} x={300} y={700} texto="Mucho calor" color={C.rojo} tam={56} />
      <Etiqueta t={t} t0={w('pastilla')} x={540} y={760} texto="Pastilla" tam={54} />
      <Etiqueta t={t} t0={w('material')} x={540} y={1520} texto="Material pegado desparejo" color={C.rey} tam={54} />
    </>
  );
};

const S4: React.FC<{t: number}> = ({t}) => {
  const amp = suave(t, w('gruesas') - 0.3, w('finas'), 4, 30);
  const vuelta = w('vuelta');
  const fase = t < vuelta ? 0 : (t - vuelta) * 5;
  const pastillas = t >= vuelta - 0.3;
  const eTop = espesor(amp, fase, 0);
  const lupa = sp(t, w('centesimas') - 0.1);
  const choque = t >= w('choca') ? Math.max(0, Math.sin((t - w('choca')) * 5 * 2)) : 0;
  return (
    <>
      <svg width={1080} height={1920} style={{position: 'absolute'}}>
        <g transform="translate(540 1080)">
          <Perfil amp={amp} fase={fase} />
          {pastillas && <>
            <Pastilla y={-eTop - 2} arriba />
            <Pastilla y={eTop + 2} arriba={false} />
            {choque > 0.85 && <g>{[-1, 1].map((s) => <circle key={s} cx={0} cy={s * (eTop + 10)} r={60} fill="none" stroke={C.amarillo} strokeWidth={8} opacity={0.8} />)}</g>}
          </>}
        </g>
      </svg>
      {t >= w('gruesas') && t < vuelta && <>
        <Etiqueta t={t} t0={w('gruesas')} x={260} y={900} texto="Más gruesa" tam={50} />
        <Etiqueta t={t} t0={w('finas')} x={760} y={900} texto="Más fina" color={C.rey} tam={50} />
      </>}
      {t < vuelta && <div style={{position: 'absolute', left: 0, right: 0, top: 1320, display: 'flex', justifyContent: 'center', transform: `scale(${lupa})`}}>
        <div style={{display: 'flex', alignItems: 'center', gap: 14, fontFamily, fontWeight: 900, fontSize: 64, color: C.noche, background: C.amarillo, padding: '4px 34px', borderRadius: 18}}>
          <Ruler size={64} color={C.noche} strokeWidth={2.4} />Centésimas de mm
        </div>
      </div>}
      <Etiqueta t={t} t0={vuelta} x={540} y={1400} texto="A cada vuelta… ¡tac, tac, tac!" color={C.rojo} tam={56} />
      <div style={{position: 'absolute', left: 0, right: 0, textAlign: 'center', top: 1250, fontFamily, fontWeight: 700, fontSize: 40, color: C.plata, opacity: lin(t, w('gruesas'), w('gruesas') + 0.4) * 0.8}}>Dibujo exagerado para que se vea</div>
    </>
  );
};

const S5: React.FC<{t: number}> = ({t}) => {
  const v = sp(t, w('pedal', 2) - 0.2), vo = sp(t, w('volante', 2) - 0.2);
  return (
    <>
      <svg width={1080} height={1920} style={{position: 'absolute'}}>
        <g transform={`translate(300 ${1060 + (1 - v) * 400})`}><Pedal t={t} temblor={1} /></g>
        <Vibra x={300} y={1060} t={t} p={v} r={150} />
        <g transform={`translate(780 1000) scale(${0.62 * vo})`}><Volante t={t} temblor={1} /></g>
        <Vibra x={780} y={980} t={t} p={vo} r={200} />
      </svg>
      <Etiqueta t={t} t0={w('vibracion')} x={540} y={700} texto="Vibración" color={C.rojo} tam={64} />
      <Etiqueta t={t} t0={w('pedal', 2)} x={300} y={1330} texto="Pedal" tam={54} />
      <Etiqueta t={t} t0={w('volante', 2)} x={780} y={1330} texto="Volante" tam={54} />
    </>
  );
};

const S6: React.FC<{t: number}> = ({t}) => {
  const ru = sp(t, T.tuercas + 0.05), pi = sp(t, w('pistola') - 0.2);
  const activos = Math.floor(lin(t, w('pistola'), w('torque') + 0.3, 0, 5.99));
  const ap = [0.95, 0.2, 0.6, 1, 0.4];
  const des = w('desparejas');
  return (
    <>
      <svg width={1080} height={1920} style={{position: 'absolute'}}>
        <g transform={`translate(470 1080) scale(${0.95 * ru})`}><RuedaTuercas t={t} aprietes={ap} activos={activos} /></g>
        <g transform={`translate(${760 + (1 - pi) * 500} 860) rotate(-25)`}><Pistola t={t} on={t >= w('pistola') && t < w('todas')} /></g>
      </svg>
      <Etiqueta t={t} t0={w('tuercas')} x={540} y={700} texto="Tuercas de la rueda" tam={56} />
      {t >= w('torque') && <div style={{position: 'absolute', left: 0, right: 0, top: 1460, display: 'flex', justifyContent: 'center', transform: `scale(${sp(t, w('torque'), 9)})`}}>
        <div style={{display: 'flex', alignItems: 'center', gap: 10, fontFamily, fontWeight: 900, fontSize: 60, color: C.blanco, background: C.rojo, padding: '4px 34px', borderRadius: 18}}>
          <X size={60} color={C.blanco} strokeWidth={4} />Sin torque
        </div>
      </div>}
      {t >= des && <div style={{position: 'absolute', left: 0, right: 0, top: 1580, display: 'flex', justifyContent: 'center', gap: 26, fontFamily, fontWeight: 800, fontSize: 38, color: C.blanco, opacity: lin(t, des, des + 0.3)}}>
        <span style={{color: C.verde}}>● flojas</span><span style={{color: C.amarillo}}>● medio</span><span style={{color: C.rojo}}>● muy duras</span>
      </div>}
    </>
  );
};

const S7: React.FC<{t: number}> = ({t}) => {
  const ok = sp(t, w('solucion'), 9), mi = sp(t, w('medir') - 0.15);
  const cierre = suave(t, w('medir'), w('disco', 4) + 0.3, 0, 1);
  const lect = cierre < 1 ? (28 - cierre * 3.5).toFixed(2) : '24,50';
  return (
    <>
      <div style={{position: 'absolute', left: 0, right: 0, top: 640, display: 'flex', justifyContent: 'center', transform: `scale(${ok})`}}>
        <div style={{display: 'flex', alignItems: 'center', gap: 16, fontFamily, fontWeight: 900, fontSize: 80, color: C.blanco, background: C.verde, padding: '4px 36px 4px 20px', borderRadius: 22, boxShadow: `0 0 50px ${C.verde}99`}}>
          <Check size={80} color={C.blanco} strokeWidth={4} />LA SOLUCIÓN
        </div>
      </div>
      <svg width={1080} height={1920} style={{position: 'absolute'}}>
        <g transform={`translate(560 1130) scale(${mi})`}>
          <rect x={-150} y={-260} width={150} height={260} rx={6} fill="#9AA6C2" stroke="#C9D2E6" strokeWidth={5} transform="translate(-60 30)" />
          <Micrometro lectura={`${String(lect).replace('.', ',')} mm`} cierre={cierre} />
        </g>
      </svg>
      <Etiqueta t={t} t0={w('primero')} x={540} y={830} texto="1. Medir el disco" color={C.rey} tam={56} />
    </>
  );
};

const S8: React.FC<{t: number}> = ({t}) => {
  const es = w('espesor'), rec = w('rectifica');
  const avance = suave(t, w('saca'), w('parejo') + 0.2, 0, 1);
  const tor = sp(t, rec - 0.2);
  const giro = t * 600;
  return (
    <>
      <svg width={1080} height={1920} style={{position: 'absolute'}}>
        <g transform={`translate(540 1080) scale(${tor})`}>
          <rect x={-470} y={300} width={940} height={70} rx={20} fill={C.acero} />
          <rect x={-470} y={-220} width={200} height={520} rx={26} fill="#2E8C83" />
          <rect x={-270} y={-30} width={240} height={60} fill={C.plata} />
          <path d={(() => {
            const yc = -300 + avance * 600; const L: string[] = [], R: string[] = [];
            for (let i = 0; i <= 60; i++) {
              const y = -300 + i * 10;
              const onda = Math.sin(y / 60 + giro / 90);
              L.push(`${-40 - 14 * onda} ${y}`);
              R.unshift(`${40 + (y < yc ? 0 : 14) * onda * (y < yc ? 0 : 1)} ${y}`);
            }
            return `M${L.join(' L')} L${R.join(' L')} Z`;
          })()} fill="#9AA6C2" stroke="#C9D2E6" strokeWidth={4} />
          <g transform={`translate(0 ${-300 + avance * 600})`}>
            <polygon points="56,0 140,-22 140,22" fill={C.amarillo} />
            <rect x={140} y={-28} width={240} height={56} rx={10} fill="#2E8C83" />
          </g>
          {t >= w('saca') && t < w('parejo') + 0.2 && Array.from({length: 8}).map((_, i) => {
            const q = ((t * 2.5 + i / 8) % 1);
            const y0 = -300 + avance * 600;
            return <path key={i} d={`M${60 + q * 160} ${y0 + (i % 2 ? -1 : 1) * q * 110} q 14 -18 28 0 q 14 18 28 0`} stroke="#E8EEF9" strokeWidth={6} fill="none" opacity={1 - q} />;
          })}
        </g>
      </svg>
      <Etiqueta t={t} t0={es} x={540} y={700} texto="¿Tiene espesor? ✅" color={C.verde} tam={56} />
      <Etiqueta t={t} t0={w('torno')} x={540} y={1500} texto="Rectificado en torno" tam={60} />
      {t >= w('parejo') && <div style={{position: 'absolute', left: 760, top: 820, width: 140, height: 140, borderRadius: 999, background: C.verde, display: 'flex', alignItems: 'center', justifyContent: 'center',
        transform: `scale(${sp(t, w('parejo'), 9)})`, boxShadow: `0 0 40px ${C.verde}`}}><Check size={96} color={C.blanco} strokeWidth={4} /></div>}
      {t >= w('capa') && <Etiqueta t={t} t0={w('capa')} x={540} y={1600} texto="Una capa finita" color={C.rey} tam={46} />}
    </>
  );
};

const S9: React.FC<{t: number}> = ({t}) => {
  const bar = sp(t, T.minimo + 0.05);
  const baja = suave(t, w('debajo') - 0.2, w('minimo') + 0.2, 0.75, 0.38);
  const cambia = sp(t, w('cambia'), 10);
  const nuevas = sp(t, w('pastillas') - 0.1, 10);
  const H = 520;
  return (
    <>
      <svg width={1080} height={1920} style={{position: 'absolute'}}>
        <g transform={`translate(330 ${1360}) scale(${bar})`}>
          <rect x={-90} y={-H} width={180} height={H} rx={14} fill="#1A2550" stroke={C.plata} strokeWidth={6} />
          <rect x={-72} y={-H * baja} width={144} height={H * baja} rx={8} fill={baja < 0.5 ? C.rojo : '#9AA6C2'} />
          <line x1={-130} x2={130} y1={-H * 0.5} y2={-H * 0.5} stroke={C.amarillo} strokeWidth={8} strokeDasharray="20 12" />
          <text x={150} y={-H * 0.5 + 16} fontFamily={fontFamily} fontWeight={900} fontSize={46} fill={C.amarillo}>MÍN</text>
        </g>
        {cambia > 0 && <g transform={`translate(${780 + (1 - cambia) * 400} 1060) scale(0.5)`}>
          <circle r={300} fill="#C9D2E6" /><circle r={150} fill="#8C97B4" /><circle r={60} fill="#6E7A99" />
        </g>}
        {nuevas > 0 && <g transform={`translate(780 1420) scale(${nuevas})`}>
          <rect x={-170} y={-40} width={150} height={80} rx={14} fill="#3B4258" /><rect x={-180} y={-60} width={170} height={26} rx={8} fill={C.amarillo} />
          <rect x={20} y={-40} width={150} height={80} rx={14} fill="#3B4258" /><rect x={10} y={-60} width={170} height={26} rx={8} fill={C.amarillo} />
        </g>}
      </svg>
      <Etiqueta t={t} t0={w('minimo') - 0.1} x={330} y={700} texto="Debajo del mínimo" color={C.rojo} tam={54} />
      {cambia > 0 && <Etiqueta t={t} t0={w('cambia')} x={780} y={850} texto="Disco nuevo" color={C.verde} tam={54} />}
      {nuevas > 0 && <Etiqueta t={t} t0={w('pastillas')} x={780} y={1560} texto="Pastillas nuevas ✨" tam={54} />}
    </>
  );
};

const S10: React.FC<{t: number}> = ({t}) => {
  const c = sp(t, w('torneria'));
  const z = (a: number) => `scale(${1.04 + (t - a) * 0.04})`;
  return (
    <>
      <AbsoluteFill style={{overflow: 'hidden'}}>
        {t < T.clip2 ? (
          <Sequence from={Math.round(T.busan * FPS)} layout="none">
            <OffthreadVideo src={staticFile('clips/7975.mp4')} muted style={{width: '100%', height: '100%', objectFit: 'cover', transform: z(T.busan), filter: 'contrast(1.1) saturate(1.15)'}} />
          </Sequence>
        ) : (
          <Sequence from={Math.round(T.clip2 * FPS)} layout="none">
            <OffthreadVideo src={staticFile('clips/7977.mp4')} startFrom={9} muted style={{width: '100%', height: '100%', objectFit: 'cover', transform: z(T.clip2), filter: 'contrast(1.1) saturate(1.15)'}} />
          </Sequence>
        )}
      </AbsoluteFill>
      <AbsoluteFill style={{background: 'linear-gradient(180deg, rgba(10,26,79,.85) 0%, transparent 32%, transparent 62%, rgba(10,26,79,.85) 100%)'}} />
      <div style={{position: 'absolute', left: 0, right: 0, top: 1330, display: 'flex', justifyContent: 'center', transform: `scale(${c})`}}>
        <div style={{fontFamily, fontWeight: 900, fontSize: 76, color: C.noche, background: C.amarillo, padding: '0 40px', borderRadius: 18}}>Tornería propia</div>
      </div>
    </>
  );
};

const S11: React.FC<{t: number}> = ({t}) => {
  const m = sp(t, T.manda + 0.05), ph = sp(t, w('amigo') - 0.1);
  const burbuja = sp(t, w('volante', 3) - 0.1);
  const nomas = sp(t, w('asi'), 9);
  return (
    <>
      <svg width={1080} height={1920} style={{position: 'absolute'}}>
        <g transform={`translate(${300 - (1 - m) * 600} 920) scale(1.05)`}><Mecanico t={t} brazo={Math.sin(t * 5) * 0.3} /></g>
      </svg>
      <div style={{position: 'absolute', left: 600, top: 930, width: 330, height: 560, borderRadius: 50, background: '#111A3A', border: `10px solid ${C.plata}`, transform: `scale(${ph}) rotate(${(1 - ph) * 20}deg)`, overflow: 'hidden', boxShadow: '0 20px 60px rgba(0,0,0,.6)'}}>
        <div style={{background: C.rey, padding: '18px 20px', fontFamily, fontWeight: 800, fontSize: 40, color: C.blanco, display: 'flex', alignItems: 'center', gap: 10}}>
          <div style={{width: 50, height: 50, borderRadius: 99, background: C.amarillo, color: C.noche, display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 900}}>A</div>Amigo
        </div>
        <div style={{margin: 20, padding: 12, borderRadius: 20, background: '#24305E', transform: `scale(${burbuja})`, transformOrigin: 'left top', display: 'flex', flexDirection: 'column', alignItems: 'center'}}>
          <svg width={180} height={180} viewBox="-300 -300 600 600"><circle r={290} fill="#8FA4E8" /><Volante t={t} temblor={1} /></svg>
          <div style={{fontFamily, fontWeight: 800, fontSize: 34, color: C.amarillo, textAlign: 'center', transform: `scale(${nomas})`}}>«Así nomás es» 🤷</div>
        </div>
        <div style={{position: 'absolute', right: 20, bottom: 24, width: 100, height: 100, borderRadius: 99, background: C.verde, display: 'flex', alignItems: 'center', justifyContent: 'center',
          transform: `scale(${1 + 0.12 * Math.abs(Math.sin(t * 6))})`, boxShadow: `0 0 30px ${C.verde}`}}><Share2 size={56} color={C.blanco} /></div>
      </div>
      <div style={{position: 'absolute', left: 0, right: 0, top: 690, display: 'flex', justifyContent: 'center', transform: `scale(${sp(t, w('mandaselo'), 9)})`}}>
        <div style={{fontFamily, fontWeight: 900, fontSize: 70, color: C.noche, background: C.amarillo, padding: '0 36px', borderRadius: 18}}>¡Mandáselo! 📲</div>
      </div>
    </>
  );
};

/* ------------------------------ Sonido y composición ------------------------------ */

const CLAVE = ['tiembla', 'frenas', 'torcio', 'nunca', 'tuerce', 'fuerte', 'muchisimo', 'pastilla', 'material', 'despareja', 'gruesas', 'finas', 'centesimas', 'milimetro', 'choca',
  'vibracion', 'pistola', 'torque', 'desparejas', 'solucion', 'medir', 'espesor', 'rectifica', 'torno', 'parejo', 'minimo', 'cambia', 'pastillas', 'nuevas', 'busan', 'torneria', 'amigo', 'temblando'];

const SFX: [number, Sfx, number][] = [
  [0.1, 'whoosh', 0.35], [w('tiembla'), 'riser', 0.25], [w('frenas'), 'impact', 0.3],
  [T.mito, 'whoosh', 0.35], [w('dicen'), 'pop', 0.3], [w('tuerce'), 'impact', 0.45], [w('nunca'), 'pop', 0.25],
  [T.calor, 'whoosh', 0.35], [w('fuerte'), 'riser', 0.3], [w('pastilla'), 'pop', 0.3], [w('material'), 'pop', 0.3],
  [T.perfil, 'whoosh', 0.35], [w('gruesas'), 'pop', 0.3], [w('finas'), 'pop', 0.3], [w('centesimas'), 'ding', 0.35],
  ...[0, 1, 2, 3, 4].map((i): [number, Sfx, number] => [w('choca') + i * 0.31, 'tick', 0.35]),
  [T.siente, 'whoosh', 0.35], [w('vibracion'), 'impact', 0.3], [w('pedal', 2), 'pop', 0.3], [w('volante', 2), 'pop', 0.3],
  [T.tuercas, 'whoosh', 0.35], [w('tuercas'), 'pop', 0.3], [w('pistola'), 'riser', 0.3], [w('torque'), 'impact', 0.35], [w('desparejas'), 'pop', 0.3],
  [T.sol, 'whoosh', 0.35], [w('solucion'), 'ding', 0.45], [w('medir'), 'pop', 0.3], [w('disco', 4) + 0.3, 'tick', 0.35],
  [T.torno, 'whoosh', 0.35], [w('espesor'), 'ding', 0.3], [w('rectifica'), 'riser', 0.3], [w('parejo'), 'ding', 0.4],
  [T.minimo, 'whoosh', 0.35], [w('minimo'), 'impact', 0.3], [w('cambia'), 'pop', 0.3], [w('pastillas'), 'ding', 0.35],
  [T.busan, 'whoosh', 0.4], [T.clip2, 'whoosh', 0.3], [w('torneria'), 'ding', 0.35],
  [T.manda, 'whoosh', 0.35], [w('amigo'), 'pop', 0.3], [w('asi'), 'pop', 0.3],
  [T.fin, 'whoosh', 0.4], [T.fin + 0.2, 'impact', 0.4], [T.fin + 0.7, 'pop', 0.3],
];

export const Frenos: React.FC = () => {
  const t = useCurrentFrame() / FPS;
  return (
    <AbsoluteFill style={{background: C.noche}}>
      <Escenario t={t} />
      <Esc t={t} a={0} b={T.mito}><S1 t={t} /></Esc>
      <Esc t={t} a={T.mito} b={T.calor}><S2 t={t} /></Esc>
      <Esc t={t} a={T.calor} b={T.perfil}><S3 t={t} /></Esc>
      <Esc t={t} a={T.perfil} b={T.siente}><S4 t={t} /></Esc>
      <Esc t={t} a={T.siente} b={T.tuercas}><S5 t={t} /></Esc>
      <Esc t={t} a={T.tuercas} b={T.sol}><S6 t={t} /></Esc>
      <Esc t={t} a={T.sol} b={T.torno}><S7 t={t} /></Esc>
      <Esc t={t} a={T.torno} b={T.minimo}><S8 t={t} /></Esc>
      <Esc t={t} a={T.minimo} b={T.busan}><S9 t={t} /></Esc>
      <Esc t={t} a={T.busan} b={T.manda}><S10 t={t} /></Esc>
      <Esc t={t} a={T.manda} b={T.fin + 0.3}><S11 t={t} /></Esc>
      <Cabecera t={t} fin={T.fin} />
      <Subtitulos t={t} pal={pal} clave={CLAVE} fin={T.fin} />
      <Cierre t={t} fin={T.fin} />
      <Sonido voz="vozA2.mp3" sfx={SFX} />
    </AbsoluteFill>
  );
};

export const PortadaFrenos: React.FC = () => (
  <AbsoluteFill style={{background: C.noche, fontFamily}}>
    <Escenario t={1} />
    <div style={{position: 'absolute', top: 150, left: 0, right: 0, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 14}}>
      <Img src={staticFile('marca/busan_logo_blanco.png')} style={{height: 110}} />
      <div style={{fontWeight: 800, fontSize: 38, letterSpacing: 6, color: C.noche, background: C.amarillo, padding: '2px 22px', borderRadius: 10}}>APRENDÉ CON BUSAN</div>
    </div>
    <div style={{position: 'absolute', top: 540, left: 0, right: 0, textAlign: 'center', fontWeight: 900, fontSize: 150, lineHeight: 0.98, color: C.blanco, textShadow: '0 10px 0 rgba(0,0,0,.45)'}}>
      ¿POR QUÉ<br /><span style={{color: C.noche, background: C.amarillo, padding: '0 30px', borderRadius: 24}}>VIBRA</span><br />TU FRENO?
    </div>
    <svg width={1080} height={1920} style={{position: 'absolute'}}>
      <g transform="translate(540 1330) scale(0.8)"><Disco giro={10} calor={0.5} manchas={1} /></g>
      <Vibra x={540} y={1330} t={0.2} p={1} r={290} />
    </svg>
    <div style={{position: 'absolute', left: 0, right: 0, margin: '0 auto', width: 'fit-content', top: 1640, transform: 'rotate(-6deg)', whiteSpace: 'nowrap', fontWeight: 900, fontSize: 84, color: C.rojo, border: `10px solid ${C.rojo}`, borderRadius: 20, padding: '0 24px', background: 'rgba(5,13,46,.8)'}}>¿DISCO TORCIDO?</div>
  </AbsoluteFill>
);
