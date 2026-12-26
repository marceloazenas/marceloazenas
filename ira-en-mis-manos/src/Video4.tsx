import React from "react";
import { AbsoluteFill, Audio, staticFile, useCurrentFrame, random } from "remotion";
import { W, H, lerp, POSES, mezcla, Persona, FiguraLuz, Lluvia, Estrellas, Pose } from "./parts";
import { Biblia, RelojArena, CORAZON } from "./extra";
import { SANS, SERIF, mixC, Grande, Fondo, Halo, PP, FPS } from "./Video";
import { frase, trocear, Subtitulos, Cierre, Marca } from "./subs";

export const DURACION4 = 73.0;
type Esc = React.FC<{ t: number; f: number }>;

const trozos = trocear([
  frase(2.95, "No@0.92 le@1.72 *abras@1.90 tu@2.18 *puerta.@2.44"),
  frase(4.9, "No@2.95 le@3.1 abras@3.25 la@3.45 *basura@3.55 del@3.72 *mundo.@3.86"),
  frase(10.2, "No@5.40 permitas@5.74 que@6.28 *ensucien@6.44 tu@7.02 *corazón@7.12 limpio@7.52 y@8.78 *puro.@8.94"),
  frase(13.8, "*Aléjate@10.88 de@11.56 los@11.76 que@11.86 te@12.04 hacen@12.18 *daño.@12.46"),
  frase(17.0, "Deja@14.10 *atrás@14.78 las@15.16 amistades@15.56 *falsas.@16.24"),
  frase(21.2, "Ya@17.20 no@17.88 *frecuentes@18.16 a@18.86 los@19.08 que@19.22 te@19.38 hacen@19.50 daño.@19.78"),
  frase(23.2, "No@21.42 los@21.76 *busques.@21.94"),
  frase(27.3, "*Júntate@23.58 con@24.26 amistades@24.56 que@25.08 *sumen@25.34 a@25.92 tu@26.06 desarrollo.@26.22"),
  frase(29.7, "Gente@27.52 que@28.20 lea@28.54 mi@28.98 *palabra.@29.06"),
  frase(34.3, "Gente@29.88 que@30.3 *escudriñe@30.56 mis@31.40 *escrituras.@31.60"),
  frase(38.6, "Recuerda@34.64 que@35.42 el@35.58 *hierro@35.80 con@36.32 *hierro@36.48 se@37.18 *afila.@37.38"),
  frase(43.4, "No@38.91 *regales@39.30 tu@40.00 *tiempo@40.16 a@40.56 quien@40.72 no@40.96 lo@41.24 merece.@41.46"),
  frase(48.4, "*Cierra@43.85 tu@44.24 *oído@44.48 al@45.02 consejo@45.20 de@45.74 los@45.88 *necios.@45.96"),
  frase(54.5, "Se@48.70 lee@49.48 en@49.80 *Proverbios@50.30 que@51.16 el@51.54 *necio@51.82 cree@52.28 que@52.58 va@53.00 por@53.20 buen@53.50 camino,@53.78"),
  frase(57.6, "mas@54.75 el@55.14 *sabio@55.34 *obedece@55.78 el@56.52 consejo.@56.72"),
  frase(61.5, "*Espera@57.76 en@58.54 mi@58.68 *voluntad.@58.84"),
  frase(63.6, "Sé@61.72 que@62.28 es@62.64 *difícil,@62.92"),
  frase(69.2, "pero@63.68 es@64.72 *necesario@64.94 para@65.54 que@65.94 se@66.14 *cumpla@66.30 en@66.84 ti@67.00 lo@67.24 que@67.46 te@67.66 he@67.82 *prometido.@68.00"),
]);

const Suelo: React.FC<{ c: string; y?: number }> = ({ c, y = 1360 }) => (
  <path d={`M -100 ${y} Q 540 ${y - 70} 1200 ${y} L 1200 2400 L -100 2400 Z`} fill={c} />
);
const walk = (fase: number): Pose => {
  const a = Math.sin(fase);
  return { ...POSES.pie, lKnee: [8 + a * 16, -78], lFoot: [a * 40, 0], rKnee: [-8 - a * 16, -78], rFoot: [-a * 40, 0], lHand: [14 - a * 26, -140], rHand: [-12 + a * 26, -140] };
};
const Humo: React.FC<{ f: number; x: number; y: number; w: number; h: number; o: number; c?: string; seed: string }> = ({ f, x, y, w, h, o, c = "#1a1418", seed }) => (
  <g opacity={o}>
    <defs><filter id={`hm${seed}`} x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="22" /></filter></defs>
    <g filter={`url(#hm${seed})`}>
      {Array.from({ length: 14 }).map((_, i) => (
        <circle key={i} cx={x + random(`${seed}x${i}`) * w + Math.sin(f / 12 + i) * 20} cy={y + random(`${seed}y${i}`) * h + Math.cos(f / 14 + i) * 16} r={50 + random(`${seed}r${i}`) * 60} fill={c} />
      ))}
    </g>
  </g>
);

// A. No le abras tu puerta a la basura del mundo
const SA: Esc = ({ t, f }) => {
  const cierra = lerp(t, [1.9, 2.7], [0, 1]);
  const ang = (1 - cierra) * 70;
  return (
    <AbsoluteFill>
      <svg width={W} height={H}>
        <rect width={W} height={H} fill="#e8d6b8" />
        {/* interior cálido */}
        <Halo id="hA" x={300} y={900} r={700} o={0.8} />
        <rect x={0} y={1360} width={W} height={600} fill="#6a4a34" />
        {/* marco de la puerta, al fondo lo de fuera */}
        <rect x={560} y={560} width={360} height={800} fill="#16121a" />
        <Humo f={f} x={560} y={560} w={360} h={800} o={1} c="#2a2228" seed="a" />
        {Array.from({ length: 7 }).map((_, i) => (
          <rect key={i} x={590 + random(`bx${i}`) * 280} y={1220 + random(`by${i}`) * 120} width={30 + random(`bw${i}`) * 40} height={20 + random(`bh${i}`) * 30}
            fill={["#4a3a2a", "#3a4a3a", "#5a2a2a"][i % 3]} transform={`rotate(${random(`br${i}`) * 60 - 30} 700 1300)`} />
        ))}
        {/* humo que intenta entrar */}
        <Humo f={f} x={420 - 120 * (1 - cierra)} y={900} w={200} h={400} o={lerp(t, [0.4, 1.2], [0, 0.8]) * (1 - cierra)} c="#3a3036" seed="b" />
        {/* hoja de la puerta (perspectiva) */}
        <path d={`M 560 560 L ${560 + 360 * Math.cos((ang * Math.PI) / 180)} ${560 - 60 * Math.sin((ang * Math.PI) / 180)} L ${560 + 360 * Math.cos((ang * Math.PI) / 180)} ${1360 + 60 * Math.sin((ang * Math.PI) / 180)} L 560 1360 Z`}
          fill="#7a4e32" stroke="#3a2418" strokeWidth={8} />
        <rect x={540} y={540} width={400} height={20} fill="#3a2418" />
        <rect x={540} y={540} width={20} height={820} fill="#3a2418" /><rect x={920} y={540} width={20} height={820} fill="#3a2418" />
        <Persona pose={mezcla(POSES.pie, { ...POSES.pie, lElbow: [60, -220], lHand: [120, -230] }, lerp(t, [1.3, 1.9], [0, 1]) * (1 - cierra * 0.5))} x={330} y={1360} s={1.15} color="#1a120e" />
      </svg>
    </AbsoluteFill>
  );
};

// B. No permitas que ensucien tu corazón limpio y puro
const SB: Esc = ({ t, f }) => {
  const escudo = lerp(t, [8.6, 9.3], [0, 1]);
  return (
    <AbsoluteFill>
      <svg width={W} height={H}>
        <Fondo id="fB" top="#0c0c16" mid="#1e1c2c" bot="#2a2636" />
        <Halo id="hB" x={540} y={860} r={460} c="#fff6e0" o={0.7} />
        <g transform={`translate(540 860) scale(${0.6 + 0.02 * Math.sin(f / 5)})`}>
          <path d={CORAZON} fill="#fffaf0" style={{ filter: "drop-shadow(0 0 30px #fff3d0)" }} />
        </g>
        {/* manchas que se acercan y rebotan */}
        {Array.from({ length: 10 }).map((_, i) => {
          const a = (i / 10) * Math.PI * 2;
          const k = lerp(t, [5.6 + (i % 4) * 0.3, 8.8], [0, 1], false);
          const r = escudo > 0 ? 300 + escudo * 500 : 700 - k * 400;
          return <circle key={i} cx={540 + Math.cos(a) * r} cy={860 + Math.sin(a) * r * 0.9} r={34} fill="#2a2024" opacity={lerp(t, [5.4, 6.0], [0, 1]) * (1 - escudo * 0.8)} />;
        })}
        <circle cx={540} cy={860} r={280} fill="none" stroke="#ffd36e" strokeWidth={8} opacity={escudo} style={{ filter: "drop-shadow(0 0 16px #ffcf6b)" }} />
        <circle cx={540} cy={860} r={280} fill="#ffe3a0" opacity={0.12 * escudo} />
      </svg>
    </AbsoluteFill>
  );
};

// C. Aléjate de los que te hacen daño; deja atrás las amistades falsas
const Mascara: React.FC<{ x: number; y: number; o: number; cae: number }> = ({ x, y, o, cae }) => (
  <g transform={`translate(${x} ${y + cae * 220}) rotate(${cae * 40})`} opacity={o * (1 - cae * 0.6)}>
    <ellipse cx={0} cy={0} rx={34} ry={40} fill="#f4f0e8" />
    <circle cx={-12} cy={-8} r={5} fill="#222" /><circle cx={12} cy={-8} r={5} fill="#222" />
    <path d="M -16 12 Q 0 26 16 12" stroke="#222" strokeWidth={4} fill="none" />
  </g>
);
const SC: Esc = ({ t, f }) => {
  const aleja = lerp(t, [10.9, 16.9], [0, 1], false);
  const cae = lerp(t, [16.2, 16.9], [0, 1]);
  const grupo = [[620, 1.0], [740, 0.95], [860, 1.02]];
  return (
    <AbsoluteFill>
      <svg width={W} height={H}>
        <Fondo id="fC" top="#1a1424" mid="#3a2a3a" bot="#5a3a40" />
        <Halo id="hC" x={60} y={1050} r={520} o={0.3 + 0.6 * aleja} />
        <Suelo c="#0c080c" />
        {grupo.map(([x, s], i) => {
          const hx = x + 4 * s, hy = 1350 - 300 * s;
          return (
            <g key={i}>
              <Persona pose={i === 1 ? PP.señalar : POSES.pie} x={x} y={1350} s={s} flip color="#1e141c" />
              <circle cx={hx - 10} cy={hy - 6} r={5} fill="#d03040" opacity={cae} /><circle cx={hx + 10} cy={hy - 6} r={5} fill="#d03040" opacity={cae} />
              <Mascara x={hx} y={hy} o={1} cae={cae} />
            </g>
          );
        })}
        <Persona pose={walk(t * 4)} x={lerp(aleja, [0, 1], [460, 160])} y={1350} s={1.1} flip color="#05040a" />
      </svg>
    </AbsoluteFill>
  );
};

// D. Ya no frecuentes a los que te hacen daño. No los busques. (bifurcación)
const SD: Esc = ({ t, f }) => {
  const gira = lerp(t, [18.0, 19.0], [0, 1]);
  const camina = lerp(t, [19.0, 23.0], [0, 1], false);
  const apaga = lerp(t, [21.8, 22.6], [0, 1]);
  return (
    <AbsoluteFill>
      <svg width={W} height={H}>
        <Fondo id="fD" top="#141428" mid="#3a3450" bot="#6a5060" />
        <circle cx={860} cy={900} r={90} fill="#fff0c8" />
        <Halo id="hD" x={860} y={900} r={460} o={0.8} />
        <Humo f={f} x={0} y={760} w={360} h={260} o={1 - apaga} c="#0c0a10" seed="d" />
        <rect x={0} y={1000} width={W} height={960} fill="#0e0c12" />
        <path d="M 440 1960 L 520 1000 L 560 1000 L 640 1960 Z" fill="#2a2630" />
        <path d="M 520 1180 L 100 1000 L 160 1000 L 560 1180 Z" fill="#1a141a" opacity={1 - apaga} />
        <path d="M 560 1180 L 820 1000 L 880 1000 L 600 1180 Z" fill={mixC([42, 38, 48], [255, 214, 120], gira)} style={{ filter: gira > 0.5 ? "drop-shadow(0 0 10px #ffcf6b)" : undefined }} />
        <Persona pose={camina > 0 ? walk(t * 4) : POSES.pie} x={lerp(camina, [0, 1], [540, 700])} y={lerp(camina, [0, 1], [1500, 1230])} s={lerp(camina, [0, 1], [1.0, 0.6])} flip={gira < 0.5} color="#05040a" />
      </svg>
    </AbsoluteFill>
  );
};

// E. Júntate con amistades que sumen; gente que lea mi palabra
const SE: Esc = ({ t, f }) => {
  const llegan = lerp(t, [24.4, 25.6], [0, 1]);
  const biblia = lerp(t, [28.4, 29.2], [0, 1]);
  const xs = [200, 360, 720, 880];
  return (
    <AbsoluteFill>
      <svg width={W} height={H}>
        <Fondo id="fE" top="#1a1020" mid="#4a2a2a" bot="#8a5030" />
        <Halo id="hE" x={540} y={1180} r={560} o={0.5 + 0.5 * biblia} />
        <rect x={0} y={1360} width={W} height={600} fill="#120a0a" />
        <g opacity={biblia}><Biblia x={540} y={1300} s={0.45} f={f} luz={biblia} /></g>
        {xs.map((x, i) => (
          <Persona key={i} pose={PP.sentadoAlza} x={x} y={1362} s={1.0} flip={x > 540} color="#070406" opacity={i === 0 ? 1 : llegan} />
        ))}
      </svg>
    </AbsoluteFill>
  );
};

// F. Gente que escudriñe mis escrituras
const SF: Esc = ({ t, f }) => {
  const lupa = lerp(t, [30.4, 31.6], [0, 1]);
  const lx = lerp(t, [30.4, 34.3], [380, 700], false), ly = 980 + Math.sin(t * 2) * 30;
  return (
    <AbsoluteFill>
      <svg width={W} height={H}>
        <Fondo id="fF" top="#140c10" mid="#3a2218" bot="#5a3420" />
        <Biblia x={540} y={1120} s={1.4} f={f} luz={0.6 + 0.4 * lupa} />
        <g opacity={lupa} transform={`translate(${lx} ${ly})`}>
          <circle r={110} fill="#fff6d8" opacity={0.3} stroke="#d8b46a" strokeWidth={14} />
          <line x1={78} y1={78} x2={200} y2={200} stroke="#3a2418" strokeWidth={28} strokeLinecap="round" />
        </g>
      </svg>
    </AbsoluteFill>
  );
};

// G. El hierro con hierro se afila (Proverbios 27:17)
const SG: Esc = ({ t, f }) => {
  const choques = [35.8, 36.48, 37.38];
  const brillo = lerp(t, [35.8, 37.6], [0, 1]);
  const ult = Math.max(-1, ...choques.filter((c) => t >= c));
  const d = ult < 0 ? 9 : t - ult;
  const sep = 120 * (1 - Math.exp(-d * 4));
  const Hoja = ({ lado }: { lado: number }) => (
    <g transform={`translate(${540 + lado * (20 + sep)} 1000) rotate(${lado * 35 + (lado > 0 ? 180 : 0)}) scale(0.7 ${lado})`}>
      <path d="M 0 -20 L 520 -12 L 580 0 L 520 12 L 0 20 Z" fill={mixC([110, 110, 120], [240, 240, 250], brillo)} stroke="#2a2a30" strokeWidth={3} />
      <line x1={10} y1={0} x2={540} y2={0} stroke="#fff" strokeWidth={3} opacity={brillo} />
      <rect x={-30} y={-46} width={30} height={92} rx={6} fill="#3a2a1a" />
      <rect x={-170} y={-14} width={140} height={28} rx={10} fill="#2a1a12" />
    </g>
  );
  return (
    <AbsoluteFill>
      <svg width={W} height={H}>
        <Fondo id="fG" top="#0c0c12" mid="#1e1e28" bot="#2a2a34" />
        <Halo id="hG" x={540} y={900} r={420} c="#cfe0ff" o={0.3 + 0.5 * brillo} />
        <Hoja lado={-1} /><Hoja lado={1} />
        {choques.map((c, ci) => t >= c && t < c + 0.6 ? Array.from({ length: 16 }).map((_, i) => {
          const a = random(`s${ci}${i}`) * Math.PI * 2, v = 300 + random(`v${ci}${i}`) * 500, k = t - c;
          return <circle key={`${ci}${i}`} cx={540 + Math.cos(a) * v * k} cy={850 + Math.sin(a) * v * k + 500 * k * k} r={5} fill="#ffe7a0" opacity={1 - k / 0.6} />;
        }) : null)}
      </svg>
      <Grande t={t} desde={36.6} hasta={38.7} lineas={[]} y={1240} size={10} sub="PROVERBIOS 27:17" />
    </AbsoluteFill>
  );
};

// H. No regales tu tiempo a quien no lo merece
const SH: Esc = ({ t, f }) => {
  const k = lerp(t, [38.6, 43.4], [0.1, 0.75], false);
  const recupera = lerp(t, [41.4, 42.4], [0, 1]);
  return (
    <AbsoluteFill>
      <svg width={W} height={H}>
        <Fondo id="fH" top="#100c18" mid="#2a2234" bot="#3a2a3a" />
        <Halo id="hH" x={400} y={980} r={420} o={0.3 + 0.6 * recupera} />
        <Suelo c="#0a080c" />
        {/* arena que se escapa hacia una sombra */}
        {Array.from({ length: 24 }).map((_, i) => {
          const p = ((f * 0.02 + i / 24) % 1);
          return <circle key={i} cx={460 + p * 380} cy={1060 - Math.sin(p * Math.PI) * 120} r={6} fill="#ffcf6b" opacity={(1 - recupera) * 0.9} />;
        })}
        <Persona pose={{ ...POSES.pie, lElbow: [-40, -220], lHand: [-80, -250] }} x={880} y={1350} s={1.05} flip color="#241a22" opacity={1 - recupera * 0.8} />
        <RelojArena x={400} y={1020} s={0.6} k={k} f={f} />
        <Persona pose={mezcla(POSES.pie, PP.sostener, recupera)} x={240} y={1350} s={1.1} color="#05040a" />
      </svg>
    </AbsoluteFill>
  );
};

// I. Cierra tu oído al consejo de los necios
const SI: Esc = ({ t, f }) => {
  const cierra = lerp(t, [43.9, 44.6], [0, 1]);
  const s = 1.25, X = 540, Y = 1350;
  const oidos: Pose = { ...POSES.pie, lElbow: [56, -250], lHand: [32, -300], rElbow: [-50, -250], rHand: [-26, -300] };
  return (
    <AbsoluteFill>
      <svg width={W} height={H}>
        <Fondo id="fI" top="#16121a" mid="#2c2430" bot="#3a3038" />
        <Halo id="hI" x={540} y={980} r={360} o={cierra * 0.7} />
        {Array.from({ length: 7 }).map((_, i) => {
          const a = (i / 7) * Math.PI * 2 + 0.3;
          const r = 340 + cierra * 500;
          const x = X + Math.cos(a) * r, y = 900 + Math.sin(a) * r * 0.7;
          return (
            <g key={i} transform={`translate(${x} ${y})`} opacity={lerp(t, [43.4 + i * 0.1, 43.8 + i * 0.1], [0, 1]) * (1 - cierra * 0.85)}>
              <path d="M -90 -50 Q -90 -80 -60 -80 L 60 -80 Q 90 -80 90 -50 L 90 20 Q 90 50 60 50 L -20 50 L -50 80 L -40 50 L -60 50 Q -90 50 -90 20 Z" fill="#3a3038" stroke="#5a4a50" strokeWidth={4} />
              <path d={`M -60 -20 q 15 -20 30 0 t 30 0 t 30 0 t 30 0`} stroke="#8a2a30" strokeWidth={6} fill="none" />
            </g>
          );
        })}
        <Suelo c="#0c0a0e" />
        <Persona pose={mezcla(POSES.pie, oidos, cierra)} x={X} y={Y} s={s} color="#05040a" />
      </svg>
    </AbsoluteFill>
  );
};

// J. El necio cree que va por buen camino; el sabio obedece el consejo (Proverbios 12:15)
const SJ: Esc = ({ t, f }) => {
  const necio = lerp(t, [51.8, 54.0], [0, 1]);
  const sabio = lerp(t, [55.3, 56.6], [0, 1]);
  const xN = lerp(necio, [0, 1], [430, 820]);
  return (
    <AbsoluteFill>
      <svg width={W} height={H}>
        <Fondo id="fJ" top="#1e2a4a" mid="#8a7a8a" bot="#d8a878" />
        <Halo id="hJ" x={200} y={700} r={500} o={0.3 + 0.6 * sabio} />
        {/* acantilado a la derecha */}
        <path d="M -100 1360 L 860 1360 L 900 1960 L -100 1960 Z" fill="#160f12" />
        <path d="M 860 1360 L 880 1500 L 870 1600 L 900 1960" stroke="#0a0608" strokeWidth={8} fill="none" />
        {/* el necio camina seguro hacia el borde */}
        <Persona pose={walk(t * 4.5)} x={xN} y={1360} s={0.95} color="#2a1c22" opacity={lerp(t, [48.8, 49.4], [0, 1])} />
        {/* el sabio se detiene y escucha la luz */}
        <g opacity={lerp(t, [54.6, 55.3], [0, 1])}>
          <FiguraLuz id="jJ" x={120} y={1362} s={0.62} brazo={0.4 * sabio} />
          <Persona pose={mezcla(POSES.pie, POSES.pieMira, sabio)} x={280} y={1360} s={1.05} flip color="#05040a" />
        </g>
      </svg>
      <Grande t={t} desde={50.3} hasta={54.4} lineas={[]} y={520} size={10} sub="PROVERBIOS 12:15" />
    </AbsoluteFill>
  );
};

// K. Espera en mi voluntad
const SK: Esc = ({ t, f }) => {
  const k = lerp(t, [57.8, 61.4], [0, 1]);
  return (
    <AbsoluteFill>
      <svg width={W} height={H}>
        <Fondo id="fK" top="#1a1a3a" mid="#5a4a6a" bot="#c08a70" />
        <Estrellas frame={f} opacity={0.5} />
        <Suelo c="#120c0e" />
        {/* semilla que brota mientras espera */}
        <g transform="translate(700 1330)">
          <ellipse cx={0} cy={8} rx={60} ry={14} fill="#2a1a12" />
          <path d={`M 0 0 Q -6 ${-60 * k} 0 ${-140 * k}`} stroke="#4a8a3a" strokeWidth={8} fill="none" />
          <ellipse cx={-26 * k} cy={-110 * k} rx={30 * k} ry={14 * k} fill="#5aa040" transform={`rotate(-30 ${-26 * k} ${-110 * k})`} />
          <ellipse cx={26 * k} cy={-90 * k} rx={30 * k} ry={14 * k} fill="#5aa040" transform={`rotate(30 ${26 * k} ${-90 * k})`} />
        </g>
        <Persona pose={PP.sentadoAlza} x={420} y={1345} s={1.15} color="#05040a" />
      </svg>
    </AbsoluteFill>
  );
};

// L. Sé que es difícil... para que se cumpla lo que te he prometido (arcoíris)
const SL: Esc = ({ t, f }) => {
  const sol = lerp(t, [63.6, 65.2], [0, 1]);
  const arco = lerp(t, [67.8, 69.0], [0, 1]);
  const cols = ["#e84a4a", "#f09a3a", "#f0d84a", "#5ab04a", "#4a8ad8", "#7a5ac8"];
  return (
    <AbsoluteFill>
      <svg width={W} height={H}>
        <Fondo id="fL" top={mixC([20, 22, 36], [90, 140, 200], sol)} mid={mixC([40, 40, 56], [200, 200, 210], sol)} bot={mixC([52, 50, 64], [250, 220, 170], sol)} />
        <Lluvia frame={f} n={180} angulo={10} vel={1.3} opacity={0.6 * (1 - sol)} />
        <circle cx={860} cy={500} r={90} fill="#fff4cc" opacity={sol} />
        <g opacity={arco * 0.75}>
          {cols.map((c, i) => (
            <path key={i} d={`M ${60 + i * 26} 1360 A ${480 - i * 26} ${560 - i * 26} 0 0 1 ${1020 - i * 26} 1360`} fill="none" stroke={c} strokeWidth={28}
              strokeDasharray="2000" strokeDashoffset={2000 * (1 - arco)} />
          ))}
        </g>
        <Suelo c={mixC([10, 10, 14], [70, 110, 60], sol)} />
        <Persona pose={mezcla(PP.cabizbajo, POSES.pieMira, sol)} x={540} y={1350} s={1.1} color="#05040a" />
      </svg>
      <Cierre t={t} a={69.4} fin={73.0} parte="PARTE 4" />
    </AbsoluteFill>
  );
};

const ESCENAS: [number, number, Esc][] = [
  [0, 4.9, SA], [4.9, 10.2, SB], [10.2, 17.0, SC], [17.0, 23.2, SD], [23.2, 29.7, SE], [29.7, 34.4, SF],
  [34.4, 38.6, SG], [38.6, 43.4, SH], [43.4, 48.4, SI], [48.4, 57.6, SJ], [57.6, 61.5, SK], [61.5, 73.0, SL],
];

export const Reel4: React.FC = () => {
  const f = useCurrentFrame();
  const t = f / FPS;
  return (
    <AbsoluteFill style={{ background: "#000" }}>
      <Audio src={staticFile("audio4.mp3")} />
      {ESCENAS.map(([a, b, C], i) => {
        const fi = i === 0 ? 0.01 : 0.25;
        const o = Math.min(lerp(t, [a - fi, a], [0, 1], false), i === ESCENAS.length - 1 ? 1 : lerp(t, [b, b + 0.25], [1, 0], false));
        if (o <= 0) return null;
        return <AbsoluteFill key={i} style={{ opacity: o }}><C t={t} f={f} /></AbsoluteFill>;
      })}
      <Subtitulos t={t} trozos={trozos} />
      <Marca t={t} hasta={69.2} />
    </AbsoluteFill>
  );
};

export const Portada4: React.FC = () => {
  const t = 16.7, f = Math.round(t * FPS);
  return (
    <AbsoluteFill style={{ background: "#1a1424" }}>
      <AbsoluteFill style={{ transform: "translateY(230px) scale(1.15)" }}><SC t={t} f={f} /></AbsoluteFill>
      <AbsoluteFill style={{ background: "linear-gradient(180deg, rgba(16,10,20,0.9) 0%, rgba(16,10,20,0.55) 28%, rgba(16,10,20,0) 46%)" }} />
      <div style={{ position: "absolute", top: 230, width: W, textAlign: "center", color: "#fff" }}>
        <div style={{ fontFamily: SANS, fontWeight: 800, fontSize: 44, letterSpacing: 6, color: "#ffe2a0", textShadow: "0 3px 16px rgba(0,0,0,0.7)" }}>PARTE 4</div>
        <div style={{ fontFamily: SERIF, fontStyle: "italic", fontWeight: 600, fontSize: 132, lineHeight: 1.0, marginTop: 20, textShadow: "0 6px 40px rgba(0,0,0,0.7)" }}>
          Aléjate de quien<br />te hace daño.</div>
        <div style={{ width: 200, height: 3, background: "#ffd98a", margin: "34px auto 22px" }} />
        <div style={{ fontFamily: SERIF, fontStyle: "italic", fontWeight: 600, fontSize: 54, opacity: 0.92, textShadow: "0 3px 16px rgba(0,0,0,0.7)" }}>Misión Esperanza</div>
      </div>
    </AbsoluteFill>
  );
};
