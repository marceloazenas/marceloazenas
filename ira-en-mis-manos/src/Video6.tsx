import React from "react";
import { AbsoluteFill, Audio, staticFile, useCurrentFrame, random } from "remotion";
import { W, H, lerp, POSES, mezcla, Persona, FiguraLuz, Estrellas, Pose } from "./parts";
import { Puerta, CORAZON } from "./extra";
import { SANS, SERIF, mixC, Grande, Fondo, Halo, PP, FPS } from "./Video";
import { frase, trocear, Subtitulos, Cierre, Marca } from "./subs";

export const DURACION6 = 70.0;
type Esc = React.FC<{ t: number; f: number }>;

const trozos = trocear([
  frase(4.3, "En@0.20 estos@1.24 tiempos@1.50 muchos@2.28 se@2.94 han@3.34 *perdido.@3.54"),
  frase(7.3, "Han@4.34 *corrompido@5.38 su@6.24 *corazón.@6.48"),
  frase(12.5, "Han@7.98 decidido@9.02 llevarse@9.66 por@10.18 los@10.36 *placeres@10.58 *terrenales.@11.22"),
  frase(17.7, "Han@12.82 elegido@13.86 lo@14.60 *fácil@14.84 sobre@15.24 lo@15.88 *necesario.@16.10"),
  frase(21.2, "Vivir@18.50 sin@19.54 mí@19.74 es@20.04 *tentador,@20.40"),
  frase(26.6, "pero@21.26 vivir@22.30 *conmigo@22.66 es@23.34 de@24.40 *bendición.@24.76"),
  frase(30.5, "Como@27.24 te@28.04 dije@28.26 en@28.64 aquella@28.98 ocasión,@29.52"),
  frase(34.4, "la@30.58 vida@31.38 del@31.74 *creyente@31.92 no@32.50 es@32.74 *sencilla.@32.98"),
  frase(37.2, "Muchos@34.62 se@35.42 *alejarán.@35.58"),
  frase(39.3, "Muchos@37.42 se@38.22 *irán.@38.40"),
  frase(42.6, "Pero@39.46 esto@40.26 es@40.66 *necesario.@40.92"),
  frase(46.4, "El@43.16 mundo@43.96 te@44.24 *cerrará@44.68 sus@45.50 *puertas,@45.72"),
  frase(49.8, "pero@46.56 yo@47.36 *abriré@47.68 *otras.@48.60"),
  frase(54.6, "Puertas@50.28 por@51.08 las@51.42 que@51.66 *nunca@51.88 habías@52.26 *cruzado.@53.08"),
  frase(57.6, "Puertas@55.22 de@56.14 *bendición.@56.48"),
  frase(60.2, "Puertas@57.78 de@58.70 *oportunidad.@59.04"),
  frase(64.0, "Pues@60.46 lo@61.38 que@61.60 yo@61.86 he@62.10 *prometido@62.48 en@63.20 tu@63.42 vida,@63.58"),
  frase(66.4, "lo@64.04 *cumpliré.@64.96"),
]);

const Suelo: React.FC<{ c: string; y?: number }> = ({ c, y = 1360 }) => (
  <path d={`M -100 ${y} Q 540 ${y - 70} 1200 ${y} L 1200 2400 L -100 2400 Z`} fill={c} />
);
const walk = (fase: number): Pose => {
  const a = Math.sin(fase);
  return { ...POSES.pie, lKnee: [8 + a * 16, -78], lFoot: [a * 40, 0], rKnee: [-8 - a * 16, -78], rFoot: [-a * 40, 0], lHand: [14 - a * 26, -140], rHand: [-12 + a * 26, -140] };
};
const Niebla: React.FC<{ f: number; o: number; c?: string; id: string }> = ({ f, o, c = "#3a3440", id }) => (
  <g opacity={o}>
    <defs><filter id={id} x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="50" /></filter></defs>
    <g filter={`url(#${id})`}>
      {Array.from({ length: 8 }).map((_, i) => (
        <ellipse key={i} cx={(i * 180 + f * 0.8) % 1500 - 200} cy={1100 + (i % 3) * 90} rx={300} ry={90} fill={c} />
      ))}
    </g>
  </g>
);

// A. Muchos se han perdido; han corrompido su corazón
const SA: Esc = ({ t, f }) => {
  const osc = lerp(t, [5.4, 6.8], [0, 1]);
  const gente = [[140, 0.8, 0], [300, 0.9, 1], [470, 0.75, 2], [640, 0.95, 3], [800, 0.8, 4], [950, 0.85, 5]];
  return (
    <AbsoluteFill>
      <svg width={W} height={H}>
        <Fondo id="fA" top="#16141c" mid="#3a3640" bot="#4a4448" />
        <Niebla f={f} o={0.7} id="nA" />
        <Suelo c="#121014" />
        {gente.map(([x, s, i]) => {
          const dir = i % 2 ? 1 : -1, xx = x + Math.sin(t * 0.8 + i) * 60;
          return (
            <g key={i}>
              <Persona pose={walk(t * 3 + i)} x={xx} y={1350} s={s} flip={Math.cos(t * 0.8 + i) * dir < 0} color="#0c0a0e" />
              <path d={CORAZON} transform={`translate(${xx} ${1350 - 210 * s}) scale(${0.11 * s})`} fill={mixC([230, 70, 80], [30, 26, 30], osc)} stroke="#6a5a60" strokeWidth={14} style={{ filter: `drop-shadow(0 0 ${12 * (1 - osc)}px #ff5a6a)` }} />
            </g>
          );
        })}
      </svg>
    </AbsoluteFill>
  );
};

// B. Llevarse por los placeres terrenales
const SB: Esc = ({ t, f }) => {
  const atrae = lerp(t, [9.6, 11.8], [0, 1]);
  return (
    <AbsoluteFill>
      <svg width={W} height={H}>
        <Fondo id="fB" top="#120818" mid="#2a1030" bot="#3a1430" />
        <Halo id="hB" x={860} y={900} r={480} c="#ff4aa8" o={0.6} />
        {/* luces y monedas que deslumbran */}
        {Array.from({ length: 30 }).map((_, i) => {
          const x = 700 + random(`px${i}`) * 360, y = 600 + random(`py${i}`) * 600;
          return <circle key={i} cx={x} cy={y + Math.sin(f / 8 + i) * 12} r={6 + random(`pr${i}`) * 14}
            fill={i % 3 ? "#ffd36e" : i % 2 ? "#ff5ab0" : "#7af0ff"} opacity={0.5 + 0.5 * Math.sin(f / 4 + i)} />;
        })}
        <Suelo c="#0c060c" />
        {[[180, 0], [330, 0.2], [460, 0.4]].map(([x, d], i) => (
          <Persona key={i} pose={walk(t * 4 + i)} x={x + lerp(atrae, [0, 1], [0, 300]) - d * 100 * atrae} y={1350} s={0.95} color="#0a050a" />
        ))}
      </svg>
    </AbsoluteFill>
  );
};

// C. Lo fácil sobre lo necesario (camino ancho y camino angosto)
const SC: Esc = ({ t, f }) => {
  const elige = lerp(t, [14.6, 16.4], [0, 1]);
  return (
    <AbsoluteFill>
      <svg width={W} height={H}>
        <Fondo id="fC" top="#1a1e34" mid="#5a5470" bot="#9a7a7a" />
        {/* angosto, hacia arriba y con luz */}
        <circle cx={280} cy={560} r={70} fill="#fff0c8" />
        <Halo id="hC" x={280} y={560} r={320} o={0.8} />
        <path d="M -100 1960 L -100 900 L 280 620 L 720 1960 Z" fill="#2a2430" />
        <path d="M 250 1960 L 270 640 L 290 640 L 330 1960 Z" fill="#c8a868" opacity={0.9} />
        {/* ancho, cuesta abajo hacia la oscuridad */}
        <path d="M 1180 1960 L 1180 1240 L 900 1280 L 380 1960 Z" fill="#141018" />
        <path d="M 520 1960 L 960 1300 L 1180 1300 L 1180 1960 Z" fill="#3a3038" />
        {Array.from({ length: 7 }).map((_, i) => (
          <Persona key={i} pose={walk(t * 4 + i)} x={lerp(elige, [0, 1], [640, 1000]) + i * 50 - 60} y={1700 - i * 50 - elige * 200} s={0.75 - i * 0.04} color="#0a080c" />
        ))}
        <Persona pose={walk(t * 3)} x={290} y={1600 - elige * 300} s={0.85 - elige * 0.2} color="#05040a" />
      </svg>
      <Grande t={t} desde={15.4} hasta={17.7} lineas={[]} y={430} size={10} sub="MATEO 7:13-14" />
    </AbsoluteFill>
  );
};

// D. Vivir sin mí es tentador, pero conmigo es bendición
const SD: Esc = ({ t, f }) => {
  const tienta = lerp(t, [19.0, 20.6], [0, 1]);
  const con = lerp(t, [22.4, 23.4], [0, 1]);
  const bend = lerp(t, [24.6, 25.6], [0, 1]);
  return (
    <AbsoluteFill>
      <svg width={W} height={H}>
        <Fondo id="fD" top={mixC([20, 10, 20], [80, 120, 190], con)} mid={mixC([50, 20, 40], [210, 190, 190], con)} bot={mixC([70, 30, 40], [250, 210, 150], con)} />
        {/* la tentación: una fruta brillante */}
        <g opacity={1 - con} transform={`translate(780 ${1000 - tienta * 40})`}>
          <circle r={70 + tienta * 10} fill="#d02a3a" style={{ filter: `drop-shadow(0 0 ${20 * tienta}px #ff4a5a)` }} />
          <path d="M 0 -70 q 10 -40 40 -50" stroke="#3a2a1a" strokeWidth={8} fill="none" />
          <ellipse cx={30} cy={-100} rx={28} ry={12} fill="#3a7a3a" transform="rotate(-20 30 -100)" />
        </g>
        <Halo id="hD" x={540} y={900} r={600} o={bend} />
        {Array.from({ length: 30 }).map((_, i) => (
          <circle key={i} cx={240 + random(`bx${i}`) * 600} cy={(random(`by${i}`) * 1300 + f * 5) % 1300} r={4 + random(`br${i}`) * 4} fill="#ffe29a" opacity={bend} />
        ))}
        <Suelo c={mixC([12, 6, 10], [70, 110, 60], con)} />
        {Array.from({ length: 10 }).map((_, i) => {
          const k = Math.max(0, Math.min(1, bend * 1.6 - i * 0.05));
          return (
            <g key={i} transform={`translate(${120 + i * 90} ${1340 + (i % 3) * 14})`} opacity={k}>
              <line x1={0} y1={0} x2={0} y2={-50 * k} stroke="#3f7a3a" strokeWidth={5} />
              <circle cx={0} cy={-50 * k} r={10 * k} fill={i % 2 ? "#ffd36e" : "#ff9aa8"} />
            </g>
          );
        })}
        <Persona pose={con > 0.5 ? PP.brazos : { ...POSES.pie, lElbow: [60, -220], lHand: [130, -240] }} x={460} y={1345} s={1.15} color="#05040a" />
        <FiguraLuz id="jD" x={260} y={1350} s={0.7} opacity={con} />
      </svg>
    </AbsoluteFill>
  );
};

// E. La vida del creyente no es sencilla (subida empinada)
const SE: Esc = ({ t, f }) => {
  const k = lerp(t, [27.0, 34.2], [0, 1], false);
  const x = 200 + k * 520, y = 1640 - k * 560;
  return (
    <AbsoluteFill>
      <svg width={W} height={H}>
        <Fondo id="fE" top="#1a2440" mid="#6a6a80" bot="#a8908a" />
        {Array.from({ length: 10 }).map((_, i) => {
          const xx = ((f * 18 + random(`ex${i}`) * 1600) % 1500) - 200, yy = 400 + random(`ey${i}`) * 700;
          return <path key={i} d={`M ${xx} ${yy} q 80 -20 160 0 t 160 0`} stroke="#c8d0e0" strokeWidth={4} fill="none" opacity={0.3} />;
        })}
        <path d="M -100 1960 L -100 1700 L 900 1000 L 1180 1080 L 1180 1960 Z" fill="#1a141a" />
        <path d="M 900 1000 L 960 960 L 1000 1000" fill="#ffffff" opacity={0.8} />
        <g transform={`translate(${x} ${y}) rotate(-12)`}>
          <Persona pose={{ ...walk(t * 3.4), head: [26, -294], neck: [16, -258] }} x={0} y={0} s={1.0} color="#05040a" />
          <rect x={-56} y={-262} width={44} height={90} rx={12} fill="#05040a" />
        </g>
      </svg>
    </AbsoluteFill>
  );
};

// F. Muchos se alejarán, muchos se irán, pero es necesario (la poda — Juan 15:2)
const SF: Esc = ({ t, f }) => {
  const van1 = lerp(t, [35.4, 37.2], [0, 1]);
  const van2 = lerp(t, [38.2, 39.6], [0, 1]);
  const poda = lerp(t, [40.6, 41.4], [0, 1]);
  const brota = lerp(t, [41.4, 42.6], [0, 1]);
  return (
    <AbsoluteFill>
      <svg width={W} height={H}>
        <Fondo id="fF" top="#1c1a30" mid="#5a4a5a" bot="#b88060" />
        <Suelo c="#120c0e" />
        <g opacity={1 - poda}>
          <Persona pose={walk(t * 4)} x={700 + van1 * 600} y={1350} s={1.0} color="#20161c" />
          <Persona pose={walk(t * 4 + 1)} x={360 - van2 * 600} y={1350} s={0.95} flip color="#20161c" />
          <Persona pose={PP.cabizbajo} x={540} y={1350} s={1.1} color="#05040a" />
        </g>
        {/* la vid podada que vuelve a brotar */}
        <g opacity={poda} transform="translate(540 1350)">
          <path d="M 0 0 C -20 -150 30 -260 0 -420" stroke="#3a2418" strokeWidth={26} fill="none" strokeLinecap="round" />
          {[[-1, -200], [1, -280], [-1, -360]].map(([d, y], i) => (
            <g key={i}>
              <line x1={0} y1={y} x2={d * lerp(poda, [0, 1], [200, 60])} y2={y - 40} stroke="#3a2418" strokeWidth={14} strokeLinecap="round" />
              <g transform={`translate(${d * 60} ${y - 40})`} opacity={brota}>
                <path d={`M 0 0 q ${d * 60 * brota} -40 ${d * 130 * brota} -20`} stroke="#4a8a3a" strokeWidth={8} fill="none" />
                <ellipse cx={d * 110 * brota} cy={-30} rx={30 * brota} ry={16 * brota} fill="#5aa040" />
                {[0, 1, 2, 3].map((g) => <circle key={g} cx={d * (70 + (g % 2) * 18) * brota} cy={10 + Math.floor(g / 2) * 22} r={12 * brota} fill="#6a3a8a" />)}
              </g>
            </g>
          ))}
        </g>
      </svg>
      <Grande t={t} desde={41.0} hasta={42.7} lineas={[]} y={560} size={10} sub="JUAN 15:2" />
    </AbsoluteFill>
  );
};

// G. El mundo te cerrará sus puertas, pero yo abriré otras
const SG: Esc = ({ t, f }) => {
  const cierres = [44.68, 45.1, 45.72];
  const abre = lerp(t, [47.6, 48.8], [0, 1]);
  return (
    <AbsoluteFill>
      <svg width={W} height={H}>
        <Fondo id="fG" top="#100c18" mid="#241c2c" bot="#30243a" />
        <Halo id="hG" x={540} y={760} r={420 + 200 * abre} o={abre} />
        <Suelo c="#0c080e" y={1380} />
        {[220, 860].map((x, i) => (
          <Puerta key={i} x={x} y={1290} s={0.85} abre={1 - lerp(t, [cierres[i], cierres[i] + 0.2], [0, 1])} oscura id={`g${i}`} />
        ))}
        <Puerta x={540} y={1230} s={1.15} abre={abre * 0.95 + (1 - lerp(t, [cierres[2], cierres[2] + 0.2], [0, 1])) * (1 - abre) * 0.9} oscura={abre < 0.05} id="gc" />
        <Persona pose={POSES.pieMira} x={540} y={1530} s={0.95} color="#05040a" />
      </svg>
    </AbsoluteFill>
  );
};

// H. Puertas que nunca habías cruzado, de bendición, de oportunidad (Apocalipsis 3:8)
const SH: Esc = ({ t, f }) => {
  const k = lerp(t, [50.0, 60.0], [0, 1], false);
  const ab = [51.9, 53.1, 56.5, 59.1];
  return (
    <AbsoluteFill>
      <svg width={W} height={H}>
        <Fondo id="fH" top="#1a1428" mid="#4a3048" bot="#7a4a4a" />
        <rect x={0} y={1300} width={W} height={700} fill="#140c10" />
        {/* pasillo de puertas en perspectiva */}
        {ab.map((a, i) => {
          const lado = i % 2 ? 1 : -1, prof = i * 0.22;
          const x = 540 + lado * (330 - i * 60), y = 1300 - i * 60, s = 1.0 - prof;
          return <Puerta key={i} x={x} y={y} s={s} abre={lerp(t, [a, a + 0.6], [0, 1])} id={`h${i}`} />;
        })}
        <Persona pose={walk(t * 4)} x={540} y={1600 - k * 200} s={1.1 - k * 0.3} color="#05040a" />
      </svg>
      <Grande t={t} desde={57.8} hasta={60.2} lineas={[]} y={560} size={10} sub="APOCALIPSIS 3:8" />
    </AbsoluteFill>
  );
};

// I. Lo que he prometido en tu vida, lo cumpliré (estrellas de la promesa)
const SI: Esc = ({ t, f }) => {
  const k = lerp(t, [60.4, 63.0], [0, 1]);
  const cumple = lerp(t, [64.9, 65.8], [0, 1]);
  return (
    <AbsoluteFill>
      <svg width={W} height={H}>
        <Fondo id="fI" top="#04060f" mid="#101a3a" bot="#24305a" />
        <Estrellas frame={f} n={260} opacity={0.4 + 0.6 * k} />
        {Array.from({ length: 70 }).map((_, i) => (
          <circle key={i} cx={random(`ix${i}`) * W} cy={random(`iy${i}`) * 1200} r={2 + random(`ir${i}`) * 4} fill="#ffe7a0"
            opacity={k * (0.5 + 0.5 * Math.sin(f / 6 + i))} />
        ))}
        <Halo id="hI" x={540} y={600} r={300 + 400 * cumple} o={cumple * 0.8} />
        <Suelo c="#06070e" />
        <Persona pose={mezcla(POSES.pieMira, { ...POSES.pie, head: [-14, -306] }, k)} x={540} y={1350} s={1.1} color="#020306" />
      </svg>
      <Grande t={t} desde={64.6} hasta={66.6} lineas={[]} y={430} size={10} sub="NÚMEROS 23:19" />
      <Cierre t={t} a={66.4} fin={70.0} parte="PARTE 6" />
    </AbsoluteFill>
  );
};

const ESCENAS: [number, number, Esc][] = [
  [0, 7.3, SA], [7.3, 12.5, SB], [12.5, 17.7, SC], [17.7, 26.6, SD], [26.6, 34.4, SE], [34.4, 42.7, SF],
  [42.7, 49.8, SG], [49.8, 60.2, SH], [60.2, 70.0, SI],
];

export const Reel6: React.FC = () => {
  const f = useCurrentFrame();
  const t = f / FPS;
  return (
    <AbsoluteFill style={{ background: "#000" }}>
      <Audio src={staticFile("audio6.mp3")} />
      {ESCENAS.map(([a, b, C], i) => {
        const fi = i === 0 ? 0.01 : 0.25;
        const o = Math.min(lerp(t, [a - fi, a], [0, 1], false), i === ESCENAS.length - 1 ? 1 : lerp(t, [b, b + 0.25], [1, 0], false));
        if (o <= 0) return null;
        return <AbsoluteFill key={i} style={{ opacity: o }}><C t={t} f={f} /></AbsoluteFill>;
      })}
      <Subtitulos t={t} trozos={trozos} />
      <Marca t={t} hasta={66.2} />
    </AbsoluteFill>
  );
};

export const Portada6: React.FC = () => {
  const t = 49.2, f = Math.round(t * FPS);
  return (
    <AbsoluteFill style={{ background: "#100c18" }}>
      <AbsoluteFill style={{ transform: "translateY(160px) scale(1.15)" }}><SG t={t} f={f} /></AbsoluteFill>
      <AbsoluteFill style={{ background: "linear-gradient(180deg, rgba(16,12,24,0.9) 0%, rgba(16,12,24,0.55) 26%, rgba(16,12,24,0) 42%)" }} />
      <div style={{ position: "absolute", top: 250, width: W, textAlign: "center", color: "#fff" }}>
        <div style={{ fontFamily: SANS, fontWeight: 800, fontSize: 44, letterSpacing: 6, color: "#ffe2a0", textShadow: "0 3px 16px rgba(0,0,0,0.7)" }}>PARTE 6</div>
        <div style={{ fontFamily: SERIF, fontStyle: "italic", fontWeight: 600, fontSize: 140, lineHeight: 1.0, marginTop: 20, textShadow: "0 6px 40px rgba(0,0,0,0.7)" }}>
          Dios abrirá<br />otras puertas.</div>
        <div style={{ width: 200, height: 3, background: "#ffd98a", margin: "30px auto 18px" }} />
        <div style={{ fontFamily: SERIF, fontStyle: "italic", fontWeight: 600, fontSize: 54, opacity: 0.92, textShadow: "0 3px 16px rgba(0,0,0,0.7)" }}>Misión Esperanza</div>
      </div>
    </AbsoluteFill>
  );
};
