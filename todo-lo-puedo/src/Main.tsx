import React from "react";
import { AbsoluteFill, Audio, staticFile, useCurrentFrame, random } from "remotion";
import { W, H, lerp, POSES, mezcla, Persona, FiguraLuz, Lluvia, Estrellas, Pose } from "./parts";
import { Biblia, Arbol, Paloma, Llama } from "./extra";
import { SANS, SERIF, mixC, Grande, Fondo, Halo, PP, FPS } from "./Video";
import { frase, trocear, Subtitulos, Marca } from "./subs";

export { FPS };
export const DURACION = 69.5;
type Esc = React.FC<{ t: number; f: number }>;

const trozos = trocear([
  frase(1.54, "*Filipenses@0.0 4:13@0.6 dice:@1.18"),
  frase(5.0, "«Todo@1.54 lo@2.48 *puedo@2.78 en@3.06 *Cristo@3.24 que@3.52 me@3.82 *fortalece».@3.96"),
  frase(9.2, "Solía@5.18 creer@5.74 que@6.12 este@6.22 versículo@6.34 era@6.80 un@7.00 *cheque@7.12 en@7.40 *blanco@7.52 para@7.80 el@8.00 *éxito.@8.16"),
  frase(12.5, "Hasta@9.28 que@9.84 entendí@10.04 que@10.50 *Pablo@10.68 no@10.92 lo@11.18 escribió@11.26 desde@11.70 un@11.90 *podio.@12.10"),
  frase(18.2, "Lo@12.50 escribió@12.98 desde@14.24 una@14.42 *celda,@14.64 con@15.16 *hambre,@15.44 con@15.90 *frío,@16.56 con@17.06 *incertidumbre.@17.52"),
  frase(22.0, "Y@18.4 aún@19.28 así@19.44 dijo:@19.60 «todo@20.06 lo@20.92 *puedo».@21.18"),
  frase(24.6, "No@22.12 porque@22.68 le@22.92 sobraran@23.10 *recursos,@23.46"),
  frase(28.2, "sino@24.74 porque@25.30 descubrió@25.52 una@26.02 *fuente@26.18 que@26.52 no@26.70 depende@26.80 de@27.06 las@27.36 *circunstancias.@27.46"),
  frase(31.6, "El@28.4 verdadero@29.06 *poder@29.58 no@29.86 está@30.08 en@30.28 cambiar@30.42 la@30.70 *situación.@30.90"),
  frase(34.8, "Está@31.72 en@32.20 no@32.50 dejar@32.64 que@32.90 la@33.10 situación@33.20 te@33.48 *cambie@33.76 a@34.06 *ti.@34.16"),
  frase(38.8, "Este@34.98 versículo@35.46 no@35.94 te@36.18 pide@36.28 que@36.64 te@36.78 *esmeres@36.88 un@37.30 poco@37.42 más.@37.56"),
  frase(41.8, "Te@39.04 recuerda@39.52 que@39.98 no@40.08 tienes@40.22 que@40.38 hacerlo@40.54 *solo,@40.80"),
  frase(46.2, "que@42.00 en@42.48 medio@42.60 del@42.80 *caos@42.96 hay@43.38 una@43.92 *paz@44.08 que@44.34 no@44.56 se@44.68 *negocia,@44.80"),
  frase(48.42, "que@46.46 tu@46.94 *valor@47.10 no@47.32 está@47.60 en@47.80 lo@47.92 que@48.02 produces,@48.14"),
  frase(51.6, "sino@48.6 en@49.26 quien@49.34 te@49.52 *sostiene@49.72 mientras@50.12 lo@50.50 vives.@50.74"),
  frase(54.6, "No@51.90 se@52.38 trata@52.54 de@52.78 ser@53.04 *invencible.@53.18"),
  frase(58.8, "Se@54.80 trata@55.28 de@55.52 estar@55.74 *conectado@55.90 a@56.52 la@56.64 *fuente@56.74 que@57.02 nunca@57.26 se@57.44 *seca.@57.68"),
  frase(61.1, "No@59.0 necesitas@59.36 tenerlo@59.88 todo@60.32 *resuelto.@60.48"),
  frase(65.4, "Solo@61.2 necesitas@62.26 recordar@62.88 *quién@63.38 *camina@63.70 *contigo.@64.16"),
]);

const Suelo: React.FC<{ c: string; y?: number }> = ({ c, y = 1360 }) => (
  <path d={`M -100 ${y} Q 540 ${y - 70} 1200 ${y} L 1200 2400 L -100 2400 Z`} fill={c} />
);
const walk = (fase: number): Pose => {
  const a = Math.sin(fase);
  return { ...POSES.pie, lKnee: [8 + a * 16, -78], lFoot: [a * 40, 0], rKnee: [-8 - a * 16, -78], rFoot: [-a * 40, 0], lHand: [14 - a * 26, -140], rHand: [-12 + a * 26, -140] };
};
const ESCRIBE: Pose = {
  head: [30, -200], neck: [10, -170], hip: [-20, -92], lKnee: [50, -92], lFoot: [60, -4], rKnee: [46, -88], rFoot: [52, -4],
  lElbow: [44, -120], lHand: [86, -112], rElbow: [38, -116], rHand: [80, -106],
};
const EMPUJA: Pose = {
  head: [70, -250], neck: [46, -224], hip: [-20, -130], lKnee: [10, -70], lFoot: [-60, 0], rKnee: [-30, -60], rFoot: [-110, 0],
  lElbow: [90, -210], lHand: [130, -220], rElbow: [86, -200], rHand: [126, -206],
};

// 1. Filipenses 4:13
const S1: Esc = ({ t, f }) => (
  <AbsoluteFill>
    <svg width={W} height={H}>
      <Fondo id="f1" top="#140c10" mid="#3a2218" bot="#5a3420" />
      <Biblia x={540} y={1160} s={1.3} f={f} luz={lerp(t, [0.2, 2.0], [0.2, 1])} />
    </svg>
    <Grande t={t} desde={0.2} hasta={4.8} lineas={["Filipenses 4:13"]} y={420} size={120} />
  </AbsoluteFill>
);

// 2. Cheque en blanco para el éxito
const S2: Esc = ({ t, f }) => {
  const k = lerp(t, [5.6, 8.4], [0, 1]);
  return (
    <AbsoluteFill>
      <svg width={W} height={H}>
        <Fondo id="f2" top="#0e1a2a" mid="#1e3a4a" bot="#2a4a5a" />
        <Halo id="h2" x={540} y={760} r={460} c="#9affd0" o={0.4 + 0.3 * k} />
        <g transform={`translate(540 ${780 + Math.sin(f / 12) * 14}) rotate(${-6 + Math.sin(f / 20) * 3})`}>
          <rect x={-330} y={-150} width={660} height={300} rx={14} fill="#eaf4ea" stroke="#5a8a6a" strokeWidth={8} />
          <text x={-290} y={-80} fontFamily={SANS} fontWeight={800} fontSize={40} fill="#3a6a4a">CHEQUE</text>
          <text x={290} y={-80} textAnchor="end" fontFamily={SANS} fontWeight={800} fontSize={44} fill="#3a6a4a">$ ∞</text>
          <line x1={-290} y1={20} x2={290} y2={20} stroke="#8ab09a" strokeWidth={5} />
          <text x={-290} y={10} fontFamily={SERIF} fontStyle="italic" fontSize={52} fill="#2a4a3a">Éxito garantizado</text>
          <line x1={60} y1={100} x2={290} y2={100} stroke="#8ab09a" strokeWidth={5} />
        </g>
        {Array.from({ length: 16 }).map((_, i) => (
          <text key={i} x={100 + random(`cx${i}`) * 880} y={(random(`cy${i}`) * 1300 + f * 4) % 1300} fontFamily={SANS} fontWeight={800} fontSize={50} fill="#ffd36e" opacity={0.6 * k}>$</text>
        ))}
        <Suelo c="#08121a" />
        <Persona pose={{ ...POSES.pie, lElbow: [60, -260], lHand: [110, -330] }} x={340} y={1350} s={1.1} color="#04080c" />
      </svg>
    </AbsoluteFill>
  );
};

// 3. Pablo no lo escribió desde un podio
const S3: Esc = ({ t, f }) => {
  const apaga = lerp(t, [11.9, 12.5], [0, 1]);
  return (
    <AbsoluteFill>
      <svg width={W} height={H}>
        <Fondo id="f3" top="#0a0810" mid="#1a1420" bot="#2a1e28" />
        <polygon points="480,-50 600,-50 760,1300 320,1300" fill="#fff4d8" opacity={0.3 * (1 - apaga)} />
        <Halo id="h3" x={540} y={1050} r={360} o={1 - apaga} />
        <path d="M 400 1300 L 680 1300 L 650 1080 L 430 1080 Z" fill="#3a2a22" opacity={1 - apaga * 0.6} />
        <Persona pose={PP.brazos} x={540} y={1080} s={0.9} color="#05040a" opacity={1 - apaga} />
        <rect x={0} y={1300} width={W} height={700} fill="#06050a" />
        {Array.from({ length: 12 }).map((_, i) => (
          <circle key={i} cx={60 + i * 88} cy={1440 + (i % 2) * 30} r={32} fill="#0e0c12" />
        ))}
        {/* tachado: no fue así */}
        <g opacity={apaga} stroke="#d04050" strokeWidth={18} strokeLinecap="round">
          <line x1={330} y1={850} x2={750} y2={1300} /><line x1={750} y1={850} x2={330} y2={1300} />
        </g>
      </svg>
    </AbsoluteFill>
  );
};

// 4/5. Desde una celda: hambre, frío, incertidumbre... y aún así dijo "todo lo puedo"
const Celda: Esc = ({ t, f }) => {
  const frio = lerp(t, [16.5, 17.2], [0, 1]);
  const fe = lerp(t, [19.9, 21.3], [0, 1]);
  const sale = lerp(t, [21.6, 22.4], [0, 1]);
  const s = 1.25;
  return (
    <AbsoluteFill>
      <svg width={W} height={H}>
        <rect width={W} height={H} fill="#151218" />
        {/* muro de piedra */}
        {Array.from({ length: 60 }).map((_, i) => {
          const r = Math.floor(i / 6), c = i % 6;
          return <rect key={i} x={c * 190 - (r % 2) * 95} y={r * 120} width={180} height={110} rx={10} fill="#221c24" />;
        })}
        {/* ventanita con barrotes */}
        <rect x={620} y={320} width={240} height={200} fill={mixC([30, 40, 70], [255, 230, 170], fe)} />
        {[0, 1, 2, 3].map((i) => <rect key={i} x={640 + i * 60} y={320} width={14} height={200} fill="#0a080c" />)}
        <polygon points={`620,520 860,520 ${700 + 200},1360 ${400},1360`} fill="#fff0c0" opacity={0.18 * fe} />
        <Halo id="hc" x={420} y={1140} r={260 + 380 * fe} o={0.4 + 0.6 * fe} />
        <rect x={0} y={1360} width={W} height={600} fill="#0c0a0e" />
        {/* plato vacío, cadena */}
        <ellipse cx={760} cy={1370} rx={60} ry={14} fill="#4a4048" />
        <path d="M 120 1000 q 30 200 100 340" stroke="#4a4450" strokeWidth={8} fill="none" strokeDasharray="20 10" />
        <Llama x={600} y={1330} s={0.5 + 0.5 * fe} f={f} />
        <Persona pose={fe > 0.5 ? mezcla(ESCRIBE, { ...ESCRIBE, lElbow: [40, -240], lHand: [70, -320], head: [20, -214] }, sale) : ESCRIBE} x={380} y={1362} s={s} color="#050408" />
        {/* pergamino */}
        <rect x={380 + (sale > 0.5 ? 60 : 95) * s} y={1362 - (sale > 0.5 ? 340 : 118) * s} width={70} height={46} rx={6} fill="#f2e4c4" style={{ filter: fe > 0.4 ? "drop-shadow(0 0 12px #ffcf6b)" : undefined }} />
        {/* vaho de frío */}
        {Array.from({ length: 4 }).map((_, i) => {
          const p = ((f / 40 + i / 4) % 1);
          return <circle key={i} cx={380 + 60 * s + p * 70} cy={1362 - 200 * s - p * 40} r={10 + p * 20} fill="#cfd8e8" opacity={frio * (1 - fe) * (1 - p) * 0.6} />;
        })}
        {Array.from({ length: 30 }).map((_, i) => (
          <circle key={i} cx={630 + random(`sx${i}`) * 220} cy={330 + ((random(`sy${i}`) * 900 + f * 2) % 900)} r={3} fill="#fff" opacity={frio * (1 - fe) * 0.7} />
        ))}
      </svg>
    </AbsoluteFill>
  );
};

// 6. Una fuente que no depende de las circunstancias
const S6: Esc = ({ t, f }) => {
  const k = lerp(t, [25.9, 27.0], [0, 1]);
  return (
    <AbsoluteFill>
      <svg width={W} height={H}>
        <Fondo id="f6" top="#d89a5a" mid="#e8b878" bot="#f0d098" />
        <circle cx={820} cy={420} r={110} fill="#fff6d0" />
        <rect x={0} y={1200} width={W} height={760} fill="#c89a5a" />
        {Array.from({ length: 12 }).map((_, i) => {
          const x = random(`gx${i}`) * W, y = 1260 + random(`gy${i}`) * 500;
          return <path key={i} d={`M ${x} ${y} l 40 10 l 20 -18 l 30 12`} stroke="#8a6a3a" strokeWidth={4} fill="none" />;
        })}
        <path d="M 260 1220 Q 300 960 540 920 Q 780 960 820 1220 Z" fill="#6a4a32" />
        <path d={`M 540 1000 Q 520 ${1100} 500 1220 L 580 1220 Q 560 1100 540 1000`} fill="#8ad0f0" opacity={k} style={{ filter: "drop-shadow(0 0 16px #bfe8ff)" }} />
        <path d={`M 300 1300 Q 540 ${1260} 780 1300 Q 540 ${1340 + 120 * k} 300 1300`} fill="#7ac0e0" opacity={k} />
        {Array.from({ length: 10 }).map((_, i) => {
          const p = ((f / 25 + i / 10) % 1);
          return <circle key={i} cx={540 + (i % 2 ? 1 : -1) * p * 120} cy={1000 - Math.sin(p * Math.PI) * 120 + p * 220} r={7} fill="#dff4ff" opacity={k * (1 - p)} />;
        })}
        {Array.from({ length: 6 }).map((_, i) => (
          <g key={i} transform={`translate(${330 + i * 85} 1300)`} opacity={lerp(t, [27.0 + i * 0.1, 27.6 + i * 0.1], [0, 1])}>
            <line x1={0} y1={0} x2={0} y2={-50} stroke="#3f8a3a" strokeWidth={6} /><ellipse cx={10} cy={-46} rx={16} ry={8} fill="#4aa040" />
          </g>
        ))}
      </svg>
    </AbsoluteFill>
  );
};

// 7. El poder no está en cambiar la situación, sino en que no te cambie (faro en la tormenta)
const S7: Esc = ({ t, f }) => {
  const luz = lerp(t, [31.7, 32.6], [0, 1]);
  const haz = Math.sin(f / 18);
  return (
    <AbsoluteFill>
      <svg width={W} height={H}>
        <Fondo id="f7" top="#0a0e18" mid="#1a2436" bot="#26344a" />
        <Lluvia frame={f} n={240} angulo={25} vel={1.7} opacity={0.6} />
        <polygon points={`560,780 ${560 + 900 * Math.cos(haz)},${640 + 200 * Math.sin(haz * 2)} ${560 + 900 * Math.cos(haz)},${920 + 200 * Math.sin(haz * 2)}`} fill="#fff0c0" opacity={0.15 + 0.35 * luz} />
        {/* faro firme */}
        <path d="M 500 1300 L 520 820 L 600 820 L 620 1300 Z" fill="#e8e4dc" />
        {[0, 1, 2].map((i) => <path key={i} d={`M ${505 + i * 3} ${1180 - i * 140} L ${615 - i * 3} ${1180 - i * 140} L ${612 - i * 3} ${1120 - i * 140} L ${508 + i * 3} ${1120 - i * 140} Z`} fill="#c03a3a" />)}
        <rect x={510} y={740} width={100} height={80} fill={mixC([120, 110, 90], [255, 240, 180], luz)} style={{ filter: luz > 0.4 ? "drop-shadow(0 0 30px #ffe3a0)" : undefined }} />
        <path d="M 500 740 L 560 690 L 620 740 Z" fill="#2a2a30" />
        <path d="M 400 1320 L 450 1260 L 690 1250 L 740 1320 Z" fill="#141418" />
        {/* olas que golpean */}
        {Array.from({ length: 3 }).map((_, i) => {
          const p = ((t * 0.6 + i / 3) % 1);
          return <path key={i} d={`M ${-100 + p * 500} 1330 q 80 ${-120 - 60 * Math.sin(p * Math.PI)} 200 0`} fill="#cfe0f0" opacity={0.7 * (1 - p)} />;
        })}
        <rect x={0} y={1320} width={W} height={700} fill="#0e1a2a" />
        <path d={`M 0 1320 ${Array.from({ length: 12 }).map((_, i) => `Q ${i * 95 + 45} ${1290 + Math.sin(f / 6 + i) * 20} ${(i + 1) * 95} 1320`).join(" ")}`} fill="#1a2a40" />
      </svg>
    </AbsoluteFill>
  );
};

// 8. No te pide que te esmeres más; no tienes que hacerlo solo
const S8: Esc = ({ t, f }) => {
  const ayuda = lerp(t, [40.2, 41.0], [0, 1]);
  const avance = lerp(t, [35.0, 41.2], [0, 0.12], false) + lerp(t, [40.6, 41.4], [0, 0.25]);
  const bx = 420 + avance * 600, by = 1460 - avance * 400;
  return (
    <AbsoluteFill>
      <svg width={W} height={H}>
        <Fondo id="f8" top="#1e1a34" mid="#6a5068" bot="#c08a6a" />
        <Halo id="h8" x={bx} y={by - 200} r={420} o={ayuda} />
        <path d="M -100 1960 L -100 1600 L 1180 900 L 1180 1960 Z" fill="#1a1216" />
        <g transform={`translate(${bx} ${by})`}>
          <ellipse cx={120} cy={-130} rx={150} ry={130} fill="#3a3038" transform="rotate(-25 120 -130)" />
          <g transform="rotate(-28)">
            <Persona pose={EMPUJA} x={-110} y={0} s={1.0} color="#05040a" temblor={(1 - ayuda) * Math.sin(f * 1.3) * 2} />
          </g>
        </g>
        <g opacity={ayuda} transform={`translate(${bx - 40} ${by - 70}) rotate(-28)`}>
          <FiguraLuz id="j8" x={-60} y={60} s={0.6} brazo={0.9} />
        </g>
      </svg>
    </AbsoluteFill>
  );
};

// 9. En medio del caos hay una paz que no se negocia
const S9: Esc = ({ t, f }) => {
  const paz = lerp(t, [43.9, 45.0], [0, 1]);
  return (
    <AbsoluteFill>
      <svg width={W} height={H}>
        <rect width={W} height={H} fill="#140e18" />
        {Array.from({ length: 26 }).map((_, i) => {
          const r = 220 + i * 26, a = f * (0.02 + (i % 5) * 0.01) * (i % 2 ? 1 : -1) + i;
          return <ellipse key={i} cx={540} cy={1000} rx={r} ry={r * 0.6} fill="none" stroke={["#c03a4a", "#6a3a8a", "#3a5a9a", "#c07a2a"][i % 4]} strokeWidth={6}
            strokeDasharray={`${80 + i * 10} ${60 + i * 6}`} transform={`rotate(${a * 30} 540 1000)`} opacity={0.6} />;
        })}
        <circle cx={540} cy={1000} r={200 + 40 * paz} fill="#fff4d8" opacity={0.12 + 0.2 * paz} />
        <Halo id="h9" x={540} y={1000} r={360} o={0.4 + 0.6 * paz} />
        <Persona pose={mezcla(PP.cabizbajo, { ...POSES.pie, head: [0, -304] }, paz)} x={540} y={1150} s={1.0} color="#05040a" />
        <g opacity={paz}><Paloma x={640} y={780} s={1.0} f={f} /></g>
      </svg>
    </AbsoluteFill>
  );
};

// 10. Tu valor no está en lo que produces, sino en quien te sostiene
const S10: Esc = ({ t, f }) => {
  const sostiene = lerp(t, [49.4, 50.4], [0, 1]);
  const cajas = 1 - lerp(t, [48.4, 49.4], [0, 1]);
  return (
    <AbsoluteFill>
      <svg width={W} height={H}>
        <Fondo id="f10" top={mixC([40, 40, 50], [30, 26, 60], sostiene)} mid={mixC([80, 80, 90], [120, 80, 110], sostiene)} bot={mixC([100, 100, 110], [230, 160, 120], sostiene)} />
        <g opacity={cajas}>
          {Array.from({ length: 18 }).map((_, i) => (
            <rect key={i} x={120 + (i % 6) * 140} y={1300 - Math.floor(i / 6) * 110 - 100} width={120} height={100} fill="#5a4a3a" stroke="#3a2a22" strokeWidth={4} opacity={lerp(t, [46.5 + i * 0.08, 46.8 + i * 0.08], [0, 1])} />
          ))}
        </g>
        <Halo id="h10" x={540} y={1050} r={560} o={sostiene} />
        {/* manos de luz que sostienen */}
        <g opacity={sostiene} style={{ filter: "drop-shadow(0 0 24px #ffcf6b)" }}>
          <path d="M 180 1150 C 200 1330 420 1400 540 1400 C 660 1400 880 1330 900 1150 C 820 1230 680 1270 540 1270 C 400 1270 260 1230 180 1150 Z" fill="#ffe7b0" />
          {[-1, 1].map((d) => [0, 1, 2, 3].map((i) => (
            <rect key={`${d}${i}`} x={540 + d * (300 + i * 26) - 20} y={1050 + i * 20} width={40} height={120} rx={20} fill="#ffe7b0" transform={`rotate(${d * (-20 + i * 8)} ${540 + d * (300 + i * 26)} ${1170})`} />
          )))}
        </g>
        <Persona pose={sostiene > 0.5 ? PP.sentadoAlza : PP.cabizbajo} x={510} y={sostiene > 0.5 ? 1290 : 1360} s={1.05} color="#05040a" />
        <rect x={0} y={1360} width={W} height={600} fill="#0e0a0e" opacity={1 - sostiene} />
      </svg>
    </AbsoluteFill>
  );
};

// 11. No se trata de ser invencible, sino de estar conectado a la fuente (Salmo 1:3)
const S11: Esc = ({ t, f }) => {
  const k = lerp(t, [55.8, 57.8], [0, 1]);
  return (
    <AbsoluteFill>
      <svg width={W} height={H}>
        <Fondo id="f11" top="#5a8ac0" mid="#c8d8e0" bot="#f0e0b0" />
        <rect x={0} y={1200} width={W} height={760} fill="#6a9a50" />
        <path d={`M 700 1960 Q 760 1600 880 1200 L 1080 1200 L 1080 1960 Z`} fill="#6ab0e0" />
        <path d={`M 760 1960 Q 820 1600 920 1200`} stroke="#bfe8ff" strokeWidth={8} fill="none" opacity={0.6 + 0.4 * Math.sin(f / 6)} />
        <Arbol x={420} y={1200} alto={640} k={1} hojas={1} seed="s11" color="#2a1a12" glow={k > 0.6} />
        <g opacity={0.3 + 0.7 * k}>
          <Arbol x={420} y={1200} alto={480} k={1} raiz seed="s11r" color="#5a3a22" grosor={30} />
        </g>
        {Array.from({ length: 14 }).map((_, i) => {
          const p = ((f / 40 + i / 14) % 1);
          return <circle key={i} cx={820 - p * 360} cy={1500 - p * 280 + Math.sin(p * 6 + i) * 20} r={6} fill="#dff4ff" opacity={k * Math.sin(p * Math.PI)} style={{ filter: "drop-shadow(0 0 6px #bfe8ff)" }} />;
        })}
      </svg>
      <Grande t={t} desde={56.6} hasta={58.8} lineas={[]} y={1270} size={10} sub="SALMO 1:3 · JUAN 15:5" />
    </AbsoluteFill>
  );
};

// 12. No necesitas tenerlo todo resuelto; solo recordar quién camina contigo
const S12: Esc = ({ t, f }) => {
  const k = lerp(t, [58.8, 65.4], [0, 1], false);
  const junto = lerp(t, [63.4, 64.4], [0, 1]);
  return (
    <AbsoluteFill>
      <svg width={W} height={H}>
        <Fondo id="f12" top="#2a3a6a" mid="#d8a88a" bot="#ffd090" />
        <circle cx={540} cy={1080} r={150} fill="#fff4cc" />
        <Halo id="h12" x={540} y={1080} r={640} o={0.9} />
        <rect x={0} y={1120} width={W} height={840} fill="#1a1216" />
        <path d="M 420 1960 L 530 1120 L 550 1120 L 660 1960 Z" fill="#7a5a4a" />
        {/* signos de interrogación que se desvanecen */}
        {Array.from({ length: 6 }).map((_, i) => (
          <text key={i} x={200 + i * 140} y={700 + (i % 2) * 120 - k * 200} fontFamily={SERIF} fontSize={90} fill="#fff" opacity={0.5 * (1 - lerp(t, [60.0, 61.2], [0, 1]))}>?</text>
        ))}
        <Persona pose={walk(t * 4)} x={500} y={1620 - k * 260} s={1.05 - k * 0.35} color="#05040a" />
        <g opacity={junto}><FiguraLuz id="j12" x={610} y={1622 - k * 260} s={(1.05 - k * 0.35) * 0.62} /></g>
      </svg>
      <Grande t={t} desde={65.4} hasta={69.6} lineas={["Todo lo puedo", "en Cristo."]} y={330} size={120} sub="FILIPENSES 4:13" />
      <div style={{ position: "absolute", top: 1500, width: W, textAlign: "center", color: "#fff",
        opacity: Math.min(lerp(t, [65.8, 66.5], [0, 1]), lerp(t, [68.9, 69.5], [1, 0], false)) }}>
        <div style={{ width: lerp(t, [65.8, 66.7], [0, 220]), height: 3, background: "#ffd98a", margin: "0 auto 26px" }} />
        <div style={{ fontFamily: SERIF, fontStyle: "italic", fontWeight: 600, fontSize: 92, textShadow: "0 4px 24px rgba(0,0,0,0.6)" }}>Misión Esperanza</div>
        <div style={{ fontFamily: SANS, fontWeight: 800, fontSize: 44, marginTop: 14, letterSpacing: 1, color: "#ffe2a0", textShadow: "0 3px 16px rgba(0,0,0,0.6)" }}>@lamisiondelroto</div>
      </div>
      <AbsoluteFill style={{ background: "#000", opacity: lerp(t, [68.9, 69.5], [0, 1], false) }} />
    </AbsoluteFill>
  );
};

const ESCENAS: [number, number, Esc][] = [
  [0, 4.8, S1], [4.8, 9.1, S2], [9.1, 12.6, S3], [12.6, 24.6, Celda], [24.6, 28.3, S6], [28.3, 34.7, S7],
  [34.7, 41.6, S8], [41.6, 46.3, S9], [46.3, 51.7, S10], [51.7, 58.8, S11], [58.8, 69.5, S12],
];

export const Reel: React.FC = () => {
  const f = useCurrentFrame();
  const t = f / FPS;
  return (
    <AbsoluteFill style={{ background: "#000" }}>
      <Audio src={staticFile("audio.mp3")} />
      {ESCENAS.map(([a, b, C], i) => {
        const fi = i === 0 ? 0.01 : 0.25;
        const o = Math.min(lerp(t, [a - fi, a], [0, 1], false), i === ESCENAS.length - 1 ? 1 : lerp(t, [b, b + 0.25], [1, 0], false));
        if (o <= 0) return null;
        return <AbsoluteFill key={i} style={{ opacity: o }}><C t={t} f={f} /></AbsoluteFill>;
      })}
      <Subtitulos t={t} trozos={trozos} />
      <Marca t={t} hasta={65.2} />
    </AbsoluteFill>
  );
};

export const Portada: React.FC = () => {
  const t = 21.4, f = Math.round(t * FPS);
  return (
    <AbsoluteFill style={{ background: "#151218" }}>
      <AbsoluteFill style={{ transform: "translateY(180px) scale(1.12)" }}><Celda t={t} f={f} /></AbsoluteFill>
      <AbsoluteFill style={{ background: "linear-gradient(180deg, rgba(14,10,16,0.92) 0%, rgba(14,10,16,0.6) 28%, rgba(14,10,16,0) 46%)" }} />
      <div style={{ position: "absolute", top: 230, width: W, textAlign: "center", color: "#fff" }}>
        <div style={{ fontFamily: SERIF, fontStyle: "italic", fontWeight: 600, fontSize: 128, lineHeight: 1.0, textShadow: "0 6px 40px rgba(0,0,0,0.7)" }}>
          Pablo lo escribió<br />desde una celda.</div>
        <div style={{ fontFamily: SANS, fontWeight: 800, fontSize: 44, marginTop: 28, color: "#ffe2a0", letterSpacing: 2, textShadow: "0 3px 16px rgba(0,0,0,0.7)" }}>
          FILIPENSES 4:13</div>
        <div style={{ width: 200, height: 3, background: "#ffd98a", margin: "30px auto 18px" }} />
        <div style={{ fontFamily: SERIF, fontStyle: "italic", fontWeight: 600, fontSize: 54, opacity: 0.92, textShadow: "0 3px 16px rgba(0,0,0,0.7)" }}>Misión Esperanza</div>
      </div>
    </AbsoluteFill>
  );
};
