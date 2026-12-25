import React from "react";
import { AbsoluteFill, Audio, staticFile, useCurrentFrame, random } from "remotion";
import { W, H, lerp, POSES, mezcla, Persona, FiguraLuz, Estrellas, Pose } from "./parts";
import { Paloma, CORAZON } from "./extra";
import { SANS, SERIF, mixC, Grande, Fondo, Halo, PP, FPS } from "./Video";
import { frase, trocear, Subtitulos, Cierre, Marca } from "./subs";

export const DURACION3 = 82.0;
type Esc = React.FC<{ t: number; f: number }>;

const trozos = trocear([
  frase(2.8, "*Levanta@0.68 tu@1.48 mirada@1.56 al@2.06 *cielo.@2.22"),
  frase(6.0, "Te@2.90 *sacaré@3.68 de@4.20 esta@4.50 situación.@4.82"),
  frase(10.5, "Te@6.36 mostraré@6.76 el@7.44 *camino@7.72 por@8.14 el@8.52 cual@8.70 debes@8.96 *andar.@9.52"),
  frase(16.6, "Te@10.86 *saciaré@11.38 y@12.10 pondré@12.32 sobre@12.72 tu@13.00 *mesa@13.24 mi@13.64 *bendición@14.32 y@15.02 *provisión.@15.30"),
  frase(22.2, "Pues@17.22 si@17.62 en@17.82 mí@18.02 *confías,@18.12 nada@19.02 te@20.00 hará@20.34 *falta.@20.80"),
  frase(28.2, "No@22.86 habrá@23.58 ni@24.12 un@24.24 solo@24.44 *momento@24.76 en@25.18 el@25.44 que@25.66 yo@25.78 me@26.06 *aparte@26.28 de@26.90 tu@27.02 *lado.@27.08"),
  frase(31.2, "*Siempre@28.68 estaré@29.40 para@30.00 ti.@30.20"),
  frase(34.4, "Serás@31.56 *libre,@32.28 amada@32.82 *hija.@33.52"),
  frase(38.6, "Serás@34.74 *libre,@35.46 amado@35.96 *hijo.@36.84"),
  frase(41.8, "Sigue@39.42 bajo@40.14 mi@40.56 *sombra,@40.92"),
  frase(45.8, "bajo@42.16 la@42.52 sombra@42.70 de@43.22 tu@43.34 *Dios@43.44 *omnipotente.@43.84"),
  frase(51.0, "*Arrepiéntete@46.68 de@47.40 todos@47.68 tus@47.94 pecados@48.28 y@48.94 dame@49.44 un@49.78 *corazón@50.02 *puro,@50.46"),
  frase(53.4, "seguro@51.20 y@51.34 *sincero.@51.64"),
  frase(57.0, "Déjame@54.60 que@55.40 *lave@55.62 tus@55.92 ropas.@56.06"),
  frase(60.0, "Te@57.22 vestiré@58.02 de@58.58 *blanco.@58.80"),
  frase(63.6, "*Romperé@60.40 todas@61.20 las@61.46 *cadenas@61.80 que@62.32 te@62.50 ataban.@62.66"),
  frase(68.0, "Todo@63.96 pensamiento@64.36 de@65.34 opresión@65.58 *se@66.22 *va.@66.78"),
  frase(74.8, "Los@69.14 espíritus@69.54 de@70.28 maldad@70.40 que@70.82 te@70.98 atormentaban@71.14 *se@72.00 *van@72.70 en@72.96 estos@73.38 momentos.@73.88"),
  frase(77.4, "Te@75.30 *declaro@75.70 *libre.@76.54"),
]);

const Suelo: React.FC<{ c: string; y?: number }> = ({ c, y = 1360 }) => (
  <path d={`M -100 ${y} Q 540 ${y - 70} 1200 ${y} L 1200 2400 L -100 2400 Z`} fill={c} />
);
const walk = (fase: number): Pose => {
  const a = Math.sin(fase);
  return { ...POSES.pie, lKnee: [8 + a * 16, -78], lFoot: [a * 40, 0], rKnee: [-8 - a * 16, -78], rFoot: [-a * 40, 0], lHand: [14 - a * 26, -140], rHand: [-12 + a * 26, -140] };
};
// falda para la silueta femenina
const Falda: React.FC<{ x: number; y: number; s: number; c: string; o?: number }> = ({ x, y, s, c, o = 1 }) => (
  <path d="M -30 -170 L 30 -170 L 62 -66 L -62 -66 Z" transform={`translate(${x} ${y}) scale(${s})`} fill={c} opacity={o} />
);

// A. Levanta tu mirada al cielo
const SA: Esc = ({ t, f }) => {
  const mira = lerp(t, [0.8, 2.3], [0, 1]);
  return (
    <AbsoluteFill>
      <svg width={W} height={H}>
        <Fondo id="fA" top={mixC([12, 14, 30], [70, 100, 170], mira)} mid={mixC([30, 30, 50], [170, 150, 170], mira)} bot={mixC([40, 40, 60], [240, 200, 160], mira)} />
        <Estrellas frame={f} opacity={1 - mira * 0.6} />
        <polygon points="470,-50 610,-50 640,1360 440,1360" fill="#fff0c0" opacity={0.3 * mira} />
        <Halo id="hA" x={540} y={140} r={600} o={mira} />
        <Suelo c="#08080e" />
        <Persona pose={mezcla(PP.cabizbajo, { ...POSES.pie, head: [-14, -306] }, mira)} x={540} y={1350} s={1.2} color="#04040a" />
      </svg>
    </AbsoluteFill>
  );
};

// B. Te sacaré de esta situación (pozo)
const SB: Esc = ({ t, f }) => {
  const mano = lerp(t, [3.3, 4.0], [0, 1]);
  const sube = lerp(t, [4.0, 5.6], [0, 1]);
  return (
    <AbsoluteFill>
      <svg width={W} height={H}>
        <Fondo id="fB" top="#2a3050" mid="#6a6a88" bot="#8a8aa0" />
        <Halo id="hB" x={540} y={500} r={520} o={0.4 + 0.6 * mano} />
        {/* pozo */}
        <rect x={0} y={860} width={W} height={1100} fill="#0a0a10" />
        <rect x={330} y={860} width={420} height={1100} fill="#2a2a44" />
        <path d="M 330 860 L 330 1960 M 750 860 L 750 1960" stroke="#16161e" strokeWidth={20} />
        {/* mano de luz que baja */}
        <g opacity={mano} transform={`translate(0 ${lerp(mano, [0, 1], [-200, 0]) - sube * 380})`} style={{ filter: "drop-shadow(0 0 16px #ffcf6b)" }}>
          <rect x={555} y={300} width={50} height={560} rx={25} fill="#ffe3a0" />
          <ellipse cx={580} cy={870} rx={46} ry={56} fill="#fff1c8" />
        </g>
        <Persona pose={{ ...POSES.pie, lElbow: [20, -300], lHand: [30, -380], head: [-6, -296] }} x={560} y={1500 - sube * 380} s={1.05} color="#05040a" />
      </svg>
    </AbsoluteFill>
  );
};

// C. Te mostraré el camino
const SC: Esc = ({ t, f }) => {
  const k = lerp(t, [6.8, 9.6], [0, 1]);
  return (
    <AbsoluteFill>
      <svg width={W} height={H}>
        <Fondo id="fC" top="#101430" mid="#3a3a5a" bot="#7a5a6a" />
        <Estrellas frame={f} opacity={0.7} />
        <circle cx={540} cy={920} r={90} fill="#fff0c8" opacity={0.3 + 0.7 * k} />
        <Halo id="hC" x={540} y={920} r={400} o={k} />
        <rect x={0} y={960} width={W} height={1000} fill="#0c0b12" />
        {Array.from({ length: 12 }).map((_, i) => {
          const d = 1 - i / 12, y = 960 + Math.pow(d, 1.8) * 560, w = 30 + d * d * 260;
          const on = lerp(k, [i / 12, i / 12 + 0.12], [0, 1]);
          return <ellipse key={i} cx={540 + Math.sin(i * 0.7) * 60 * d} cy={y} rx={w * 0.5} ry={w * 0.12} fill={mixC([30, 28, 36], [255, 214, 120], on)}
            style={{ filter: on > 0.5 ? "drop-shadow(0 0 10px #ffcf6b)" : undefined }} />;
        }).reverse()}
        <Persona pose={walk(t * 4)} x={540 - 30} y={1500 - k * 120} s={1.0 - k * 0.25} color="#05040a" />
      </svg>
    </AbsoluteFill>
  );
};

// D. Te saciaré: mesa con bendición y provisión
const SD: Esc = ({ t, f }) => {
  const mesa = lerp(t, [12.9, 13.6], [0, 1]);
  const pan = lerp(t, [14.2, 14.8], [0, 1]);
  const copa = lerp(t, [15.2, 15.8], [0, 1]);
  return (
    <AbsoluteFill>
      <svg width={W} height={H}>
        <Fondo id="fD" top="#1a0e14" mid="#4a2a22" bot="#7a4a2a" />
        <Halo id="hD" x={540} y={900} r={620} o={0.3 + 0.6 * mesa} />
        <polygon points="470,-50 610,-50 720,1050 360,1050" fill="#fff0c0" opacity={0.25 * mesa} />
        <rect x={0} y={1360} width={W} height={600} fill="#0c0707" />
        <g opacity={mesa} transform={`translate(0 ${(1 - mesa) * 40})`}>
          <rect x={180} y={1040} width={720} height={40} rx={8} fill="#3a2214" />
          <path d="M 200 1080 L 880 1080 L 860 1150 L 220 1150 Z" fill="#f0e8d8" />
          <rect x={230} y={1150} width={34} height={210} fill="#2a1810" />
          <rect x={816} y={1150} width={34} height={210} fill="#2a1810" />
        </g>
        <g opacity={pan} style={{ filter: "drop-shadow(0 0 14px #ffcf6b)" }}>
          <ellipse cx={420} cy={1010} rx={120} ry={44} fill="#c8843a" />
          <path d="M 330 1000 Q 420 950 510 1000" stroke="#8a5420" strokeWidth={6} fill="none" />
          {[0, 1, 2].map((i) => <circle key={i} cx={640 + i * 40} cy={1018 - (i % 2) * 18} r={22} fill={["#b03a4a", "#7a2a6a", "#d07a2a"][i]} />)}
        </g>
        <g opacity={copa} transform="translate(780 1040)" style={{ filter: "drop-shadow(0 0 16px #ffcf6b)" }}>
          <path d="M -40 -130 L 40 -130 Q 40 -70 6 -60 L 6 -14 L 30 0 L -30 0 L -6 -14 L -6 -60 Q -40 -70 -40 -130 Z" fill="#ffd36e" />
        </g>
        <Persona pose={PP.sentadoAlza} x={130} y={1362} s={1.1} color="#060406" opacity={mesa} />
      </svg>
    </AbsoluteFill>
  );
};

// E. Si en mí confías, nada te hará falta (Salmo 23)
const SE: Esc = ({ t, f }) => {
  const k = lerp(t, [16.8, 18.4], [0, 1]);
  return (
    <AbsoluteFill>
      <svg width={W} height={H}>
        <Fondo id="fE" top="#6aa0d8" mid="#cfe0e8" bot="#f0e0b0" />
        <circle cx={820} cy={460} r={100} fill="#fff4cc" />
        <path d="M -100 1200 Q 400 1080 1200 1200 L 1200 2400 L -100 2400 Z" fill="#7aa860" />
        <path d="M -100 1330 Q 540 1260 1200 1330 L 1200 2400 L -100 2400 Z" fill="#5a8a48" />
        <path d={`M -100 1260 Q 300 ${1230 + Math.sin(f / 10) * 6} 600 1270 T 1200 1250 L 1200 1300 Q 800 1320 400 1300 T -100 1300 Z`} fill="#8ac0e0" opacity={0.85} />
        {[[760, 1210], [880, 1230], [960, 1200]].map(([x, y], i) => (
          <g key={i} transform={`translate(${x} ${y})`} opacity={k}>
            <ellipse cx={0} cy={0} rx={34} ry={22} fill="#fbf6ea" /><circle cx={30} cy={-8} r={11} fill="#222" />
          </g>
        ))}
        <Persona pose={mezcla(PP.cabizbajo, PP.sentadoAlza, k)} x={360} y={1340} s={1.1} color="#1a2018" />
      </svg>
      <Grande t={t} desde={19.4} hasta={22.4} lineas={[]} y={640} size={10} sub="SALMO 23:1" />
    </AbsoluteFill>
  );
};

// F. No me apartaré de tu lado — día y noche, siempre
const SF: Esc = ({ t, f }) => {
  const ciclo = lerp(t, [22.4, 31.0], [0, 1], false);
  const noche = 0.5 - 0.5 * Math.cos(ciclo * Math.PI * 2);
  const ang = ciclo * Math.PI * 2;
  return (
    <AbsoluteFill>
      <svg width={W} height={H}>
        <Fondo id="fF" top={mixC([110, 160, 220], [8, 10, 26], noche)} mid={mixC([220, 210, 200], [30, 30, 60], noche)} bot={mixC([250, 210, 150], [50, 40, 70], noche)} />
        <Estrellas frame={f} opacity={noche} />
        <circle cx={540 - Math.sin(ang) * 420} cy={700 - Math.cos(ang) * 380} r={80} fill="#fff4cc" />
        <circle cx={540 + Math.sin(ang) * 420} cy={700 + Math.cos(ang) * 380} r={60} fill="#e8eeff" opacity={noche} />
        <Suelo c={mixC([60, 70, 50], [8, 8, 14], noche)} />
        <Persona pose={walk(t * 4)} x={440} y={1350} s={1.1} color="#05040a" />
        <FiguraLuz id="jF" x={640} y={1352} s={0.72} brillo={0.6 + 0.4 * noche} />
      </svg>
    </AbsoluteFill>
  );
};

// G. Serás libre, amada hija / amado hijo — jaula que se abre
const Jaula: React.FC<{ x: number; y: number; abre: number }> = ({ x, y, abre }) => (
  <g transform={`translate(${x} ${y})`} stroke="#d8b46a" strokeWidth={6} fill="none">
    <path d="M -230 0 L -230 -420 Q 0 -560 230 -420 L 230 0 Z" />
    {[-150, -75, 0, 75, 150].map((bx) => <line key={bx} x1={bx} y1={-30} x2={bx} y2={-470 + Math.abs(bx) * 0.5} />)}
    <g transform={`rotate(${-100 * abre} 230 -40)`}><rect x={130} y={-300} width={100} height={260} /></g>
  </g>
);
const SG: Esc = ({ t, f }) => {
  const ella = lerp(t, [32.2, 33.0], [0, 1]);
  const el = lerp(t, [35.4, 36.2], [0, 1]);
  const libre1 = lerp(t, [33.3, 34.6], [0, 1]);
  const libre2 = lerp(t, [36.8, 38.2], [0, 1]);
  return (
    <AbsoluteFill>
      <svg width={W} height={H}>
        <Fondo id="fG" top="#3a5a9a" mid="#c8a8b0" bot="#f0c890" />
        <Halo id="hG" x={540} y={900} r={600} o={0.6} />
        <Suelo c="#1a1214" />
        <Jaula x={300} y={1340} abre={ella} />
        <Jaula x={780} y={1340} abre={el} />
        {/* hija */}
        <g transform={`translate(${lerp(libre1, [0, 1], [300, 250])} 0)`}>
          <Persona pose={mezcla(POSES.pie, PP.brazos, libre1)} x={0} y={1340} s={0.9} color="#0a0608" />
          <Falda x={0} y={1340} s={0.9} c="#0a0608" />
        </g>
        <Persona pose={mezcla(POSES.pie, PP.brazos, libre2)} x={lerp(libre2, [0, 1], [780, 830])} y={1340} s={0.95} color="#0a0608" />
        {[libre1, libre2].map((l, j) => Array.from({ length: 4 }).map((_, i) => (
          <g key={`${j}${i}`} opacity={l}><Paloma x={(j ? 780 : 300) + (i - 1.5) * 90 + l * 120} y={900 - l * (300 + i * 60)} s={0.6} f={f + i * 5} /></g>
        )))}
      </svg>
    </AbsoluteFill>
  );
};

// H. Bajo mi sombra — alas de luz (Salmo 91)
const SH: Esc = ({ t, f }) => {
  const alas = lerp(t, [40.0, 41.6], [0, 1]);
  const omni = lerp(t, [43.4, 44.6], [0, 1]);
  const Ala = ({ lado }: { lado: number }) => (
    <g transform={`scale(${lado} 1)`}>
      {Array.from({ length: 9 }).map((_, i) => {
        const a = -8 - i * 9 - 14 * (1 - alas), L = 520 - i * 38;
        return <ellipse key={i} cx={L / 2} cy={0} rx={L / 2} ry={34 - i * 1.5} fill="#fff1c8" opacity={0.3 + i * 0.05} transform={`rotate(${a})`} />;
      })}
    </g>
  );
  return (
    <AbsoluteFill>
      <svg width={W} height={H}>
        <Fondo id="fH" top="#0c0a1e" mid="#2a2244" bot="#4a3254" />
        <Estrellas frame={f} opacity={0.8} />
        <Halo id="hH" x={540} y={900} r={460 + 200 * omni} o={0.3 + 0.7 * alas} />
        <g transform="translate(540 1050)" opacity={alas} style={{ filter: "drop-shadow(0 0 24px #ffcf6b)" }}>
          <Ala lado={1} /><Ala lado={-1} />
        </g>
        <Suelo c="#08070c" />
        <Persona pose={PP.cabizbajo} x={540} y={1350} s={1.05} color="#05040a" />
      </svg>
      <Grande t={t} desde={43.6} hasta={45.9} lineas={[]} y={430} size={10} sub="SALMO 91:1" />
    </AbsoluteFill>
  );
};

// I. Arrepiéntete... corazón puro, seguro y sincero
const SI: Esc = ({ t, f }) => {
  const limpio = lerp(t, [49.8, 51.8], [0, 1]);
  return (
    <AbsoluteFill>
      <svg width={W} height={H}>
        <Fondo id="fI" top="#0c0a12" mid="#261c24" bot="#3a2a2e" />
        <Halo id="hI" x={540} y={760} r={500} o={limpio} />
        <polygon points="470,-50 610,-50 680,1360 400,1360" fill="#fff0c0" opacity={0.25 * limpio} />
        <g transform={`translate(540 760) scale(${0.55 + 0.03 * Math.sin(f / 5) * limpio})`}>
          <path d={CORAZON} fill={mixC([40, 30, 34], [255, 250, 240], limpio)} style={{ filter: `drop-shadow(0 0 ${30 * limpio}px #fff3d0)` }} />
          {Array.from({ length: 8 }).map((_, i) => (
            <circle key={i} cx={-160 + random(`m${i}`) * 320} cy={-180 + random(`n${i}`) * 260} r={20 + random(`o${i}`) * 26} fill="#0c0a0e" opacity={(1 - limpio) * 0.9} />
          ))}
        </g>
        <Suelo c="#08070a" />
        <Persona pose={POSES.rezar} x={520} y={1352} s={1.2} color="#05040a" />
      </svg>
    </AbsoluteFill>
  );
};

// J. Déjame lavar tus ropas, te vestiré de blanco
const SJ: Esc = ({ t, f }) => {
  const agua = lerp(t, [55.4, 57.0], [0, 1]);
  const blanco = lerp(t, [58.4, 59.4], [0, 1]);
  return (
    <AbsoluteFill>
      <svg width={W} height={H}>
        <Fondo id="fJ" top={mixC([20, 26, 50], [50, 80, 140], blanco)} mid={mixC([50, 60, 90], [120, 140, 190], blanco)} bot={mixC([70, 80, 100], [190, 170, 170], blanco)} />
        <Halo id="hJ" x={540} y={1000} r={560} c="#ffffff" o={blanco} />
        {Array.from({ length: 50 }).map((_, i) => {
          const y = (random(`wy${i}`) * 1300 + f * 9) % 1300;
          return <line key={i} x1={400 + random(`wx${i}`) * 280} y1={y} x2={400 + random(`wx${i}`) * 280} y2={y + 26} stroke="#bfe2ff" strokeWidth={4} opacity={agua * (1 - blanco)} />;
        })}
        <Suelo c={mixC([10, 12, 20], [40, 44, 60], blanco)} />
        <g style={{ filter: blanco > 0.3 ? `drop-shadow(0 0 ${24 * blanco}px #ffffff)` : undefined }}>
          <Persona pose={mezcla(PP.cabizbajo, PP.ofrecer, blanco)} x={540} y={1350} s={1.2} color={mixC([5, 4, 10], [250, 248, 240], blanco)} />
          <path d="M -50 -260 L 50 -260 L 80 0 L -80 0 Z" transform="translate(540 1350) scale(1.2)" fill="#faf8f0" opacity={blanco} />
        </g>
      </svg>
    </AbsoluteFill>
  );
};

// K. Romperé las cadenas; el pensamiento de opresión se va
const SK: Esc = ({ t, f }) => {
  const rompe = lerp(t, [60.4, 61.0], [0, 1]);
  const va = lerp(t, [66.0, 67.2], [0, 1]);
  const s = 1.2, X = 540, Y = 1350;
  const manos = mezcla({ ...POSES.pie, lElbow: [30, -190], lHand: [16, -150], rElbow: [-26, -190], rHand: [-10, -150], head: [8, -290] }, PP.brazos, rompe);
  return (
    <AbsoluteFill>
      <svg width={W} height={H}>
        <defs><filter id="bK" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="30" /></filter></defs>
        <Fondo id="fK" top={mixC([16, 14, 22], [50, 60, 120], va)} mid={mixC([40, 32, 44], [200, 150, 150], va)} bot={mixC([50, 40, 52], [255, 200, 140], va)} />
        <Halo id="hK" x={540} y={760} r={500} o={rompe} />
        {/* nube de opresión sobre la cabeza */}
        <g filter="url(#bK)" opacity={1 - va} transform={`translate(${va * 500} ${-va * 300})`}>
          {[0, 1, 2, 3].map((i) => <ellipse key={i} cx={460 + i * 60} cy={850 - (i % 2) * 40} rx={140} ry={80} fill="#0a080c" />)}
        </g>
        <Suelo c="#09070a" />
        <Persona pose={manos} x={X} y={Y} s={s} color="#05040a" />
        {/* cadenas: eslabones unidos que estallan */}
        {Array.from({ length: 8 }).map((_, i) => {
          const a = (i / 8) * Math.PI * 2, d = rompe * (200 + (i % 3) * 80);
          const cx = X + 4 * s + Math.cos(a) * d, cy = Y - 150 * s + Math.sin(a) * d + rompe * rompe * 300;
          return <ellipse key={i} cx={cx + (rompe ? 0 : (i - 3.5) * 28)} cy={cy} rx={26} ry={16} stroke="#a8a8b2" strokeWidth={9} fill="none"
            transform={`rotate(${i * 40 + rompe * 200} ${cx} ${cy})`} opacity={1 - lerp(t, [61.6, 62.6], [0, 1])} />;
        })}
        {rompe > 0 && rompe < 1 ? <circle cx={X} cy={Y - 150 * s} r={200 * rompe} fill="#fff3d0" opacity={1 - rompe} /> : null}
      </svg>
    </AbsoluteFill>
  );
};

// L. Los espíritus de maldad se van — te declaro libre
const SL: Esc = ({ t, f }) => {
  const huyen = lerp(t, [71.8, 73.6], [0, 1]);
  const libre = lerp(t, [75.6, 76.8], [0, 1]);
  return (
    <AbsoluteFill>
      <svg width={W} height={H}>
        <defs><filter id="bL" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="14" /></filter></defs>
        <Fondo id="fL" top={mixC([10, 8, 16], [80, 120, 200], libre)} mid={mixC([30, 20, 34], [230, 200, 190], libre)} bot={mixC([40, 26, 40], [255, 220, 150], libre)} />
        <Halo id="hL" x={540} y={980} r={360 + 500 * libre} o={0.3 + 0.7 * huyen} />
        {Array.from({ length: 7 }).map((_, i) => {
          const a = (i / 7) * Math.PI * 2 + f / 40;
          const r = 300 + huyen * 900;
          const x = 540 + Math.cos(a) * r, y = 1000 + Math.sin(a) * r * 0.6;
          return (
            <g key={i} transform={`translate(${x} ${y})`} opacity={(1 - huyen) * lerp(t, [67.6, 68.6], [0, 1])}>
              <path d="M -40 40 Q -50 -60 0 -70 Q 50 -60 40 40 Q 20 20 0 40 Q -20 20 -40 40 Z" fill="#120a14" filter="url(#bL)" />
              <circle cx={-14} cy={-36} r={5} fill="#c03040" /><circle cx={14} cy={-36} r={5} fill="#c03040" />
            </g>
          );
        })}
        <Suelo c={mixC([8, 6, 10], [70, 100, 60], libre)} />
        <Persona pose={mezcla(POSES.pie, PP.brazos, libre)} x={540} y={1350} s={1.2} color="#05040a" />
      </svg>
      <Grande t={t} desde={76.0} hasta={78.6} lineas={["Te declaro", "libre."]} y={380} size={140} />
      <Cierre t={t} a={78.4} fin={82.0} parte="PARTE 3" />
    </AbsoluteFill>
  );
};

const ESCENAS: [number, number, Esc][] = [
  [0, 2.8, SA], [2.8, 6.0, SB], [6.0, 10.4, SC], [10.4, 16.6, SD], [16.6, 22.3, SE], [22.3, 31.2, SF],
  [31.2, 38.6, SG], [38.6, 45.8, SH], [45.8, 53.6, SI], [53.6, 59.9, SJ], [59.9, 67.6, SK], [67.6, 82.0, SL],
];

export const Reel3: React.FC = () => {
  const f = useCurrentFrame();
  const t = f / FPS;
  return (
    <AbsoluteFill style={{ background: "#000" }}>
      <Audio src={staticFile("audio3.mp3")} />
      {ESCENAS.map(([a, b, C], i) => {
        const fi = i === 0 ? 0.01 : 0.25;
        const o = Math.min(lerp(t, [a - fi, a], [0, 1], false), i === ESCENAS.length - 1 ? 1 : lerp(t, [b, b + 0.25], [1, 0], false));
        if (o <= 0) return null;
        return <AbsoluteFill key={i} style={{ opacity: o }}><C t={t} f={f} /></AbsoluteFill>;
      })}
      <Subtitulos t={t} trozos={trozos} />
      <Marca t={t} hasta={76.0} />
    </AbsoluteFill>
  );
};

export const Portada3: React.FC = () => {
  const t = 61.5, f = Math.round(t * FPS);
  return (
    <AbsoluteFill style={{ background: "#100c14" }}>
      <AbsoluteFill style={{ transform: "translateY(200px) scale(1.15)" }}><SK t={t} f={f} /></AbsoluteFill>
      <AbsoluteFill style={{ background: "linear-gradient(180deg, rgba(12,8,16,0.9) 0%, rgba(12,8,16,0.55) 28%, rgba(12,8,16,0) 46%)" }} />
      <div style={{ position: "absolute", top: 230, width: W, textAlign: "center", color: "#fff" }}>
        <div style={{ fontFamily: SANS, fontWeight: 800, fontSize: 44, letterSpacing: 6, color: "#ffe2a0", textShadow: "0 3px 16px rgba(0,0,0,0.7)" }}>PARTE 3</div>
        <div style={{ fontFamily: SERIF, fontStyle: "italic", fontWeight: 600, fontSize: 150, lineHeight: 1.0, marginTop: 20, textShadow: "0 6px 40px rgba(0,0,0,0.7)" }}>
          Te declaro<br />libre.</div>
        <div style={{ width: 200, height: 3, background: "#ffd98a", margin: "34px auto 22px" }} />
        <div style={{ fontFamily: SERIF, fontStyle: "italic", fontWeight: 600, fontSize: 54, opacity: 0.92, textShadow: "0 3px 16px rgba(0,0,0,0.7)" }}>Misión Esperanza</div>
      </div>
    </AbsoluteFill>
  );
};
