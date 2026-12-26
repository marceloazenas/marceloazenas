import React from "react";
import { AbsoluteFill, Audio, staticFile, useCurrentFrame, random } from "remotion";
import { W, H, lerp, POSES, mezcla, Persona, FiguraLuz, Lluvia, Estrellas, Pose } from "./parts";
import { Arbol, Reloj, RelojArena, Biblia, CORAZON } from "./extra";
import { SANS, SERIF, mixC, Grande, Fondo, Halo, PP, FPS } from "./Video";
import { frase, trocear, Subtitulos, Cierre, Marca } from "./subs";

export const DURACION5 = 61.0;
type Esc = React.FC<{ t: number; f: number }>;

const trozos = trocear([
  frase(2.7, "Sé@0.90 *paciente.@1.64"),
  frase(5.9, "No@2.78 te@3.52 *afanes@3.70 por@4.32 el@4.56 *mañana.@4.70"),
  frase(8.6, "No@6.15 te@6.52 *desesperes.@6.88"),
  frase(13.6, "Lo@8.90 que@9.64 tenga@9.80 que@10.06 pasar@10.24 *sucederá@10.62 a@11.64 su@11.88 debido@12.04 *tiempo.@12.40"),
  frase(19.4, "Ya@14.29 sabes@14.66 que@15.12 mis@15.36 *tiempos@15.50 son@16.12 *perfectos.@16.84"),
  frase(23.3, "No@20.19 tomes@20.56 a@21.30 la@21.40 *ligera@21.54 mis@22.00 *palabras.@22.20"),
  frase(31.4, "*Guárdalas@23.70 en@24.46 tu@24.62 *corazón@24.76 para@25.12 que@26.20 en@26.48 el@26.74 día@26.92 de@27.18 *angustia@27.40 sean@27.96 de@28.82 *consuelo@29.08 y@29.86 *soporte.@29.92"),
  frase(35.0, "Te@32.10 lo@32.86 digo@33.02 nuevamente:@33.34"),
  frase(37.9, "Yo@35.22 estoy@35.98 *contigo.@36.50"),
  frase(40.7, "Yo@38.10 soy@38.86 tu@39.44 *ayudador,@39.78"),
  frase(45.8, "el@40.72 que@41.48 te@41.60 *extiende@41.82 su@42.46 *mano@42.70 cuando@43.08 todos@43.50 te@43.92 *abandonan.@44.20"),
  frase(48.15, "El@46.00 que@46.76 *levanta@46.86 al@47.50 *caído.@47.60"),
  frase(51.6, "El@48.18 que@48.94 *sana@49.04 al@49.34 *enfermo.@49.78"),
  frase(57.0, "Lo@52.30 hice@52.80 *antes@53.32 y@53.90 lo@54.30 *volveré@54.42 a@55.08 hacer@55.16 *nuevamente.@55.56"),
]);

const Suelo: React.FC<{ c: string; y?: number }> = ({ c, y = 1360 }) => (
  <path d={`M -100 ${y} Q 540 ${y - 70} 1200 ${y} L 1200 2400 L -100 2400 Z`} fill={c} />
);
const walk = (fase: number): Pose => {
  const a = Math.sin(fase);
  return { ...POSES.pie, lKnee: [8 + a * 16, -78], lFoot: [a * 40, 0], rKnee: [-8 - a * 16, -78], rFoot: [-a * 40, 0], lHand: [14 - a * 26, -140], rHand: [-12 + a * 26, -140] };
};
const TENDIDO: Pose = {
  head: [-150, -40], neck: [-118, -36], hip: [0, -30], lKnee: [76, -28], lFoot: [150, -20], rKnee: [74, -24], rFoot: [148, -16],
  lElbow: [-70, -24], lHand: [-20, -20], rElbow: [-74, -20], rHand: [-24, -16],
};

// A. Sé paciente
const SA: Esc = ({ t, f }) => (
  <AbsoluteFill>
    <svg width={W} height={H}>
      <Fondo id="fA" top="#1a1838" mid="#5a4a6a" bot="#c88a6a" />
      <Halo id="hA" x={660} y={1000} r={420} o={0.6} />
      <Suelo c="#120c10" />
      <RelojArena x={700} y={1110} s={0.9} k={lerp(t, [0, 2.7], [0.2, 0.4])} f={f} />
      <Persona pose={PP.sentadoAlza} x={330} y={1345} s={1.15} color="#05040a" />
    </svg>
  </AbsoluteFill>
);

// B. No te afanes por el mañana, no te desesperes (Mateo 6:34)
const SB: Esc = ({ t, f }) => {
  const calma = lerp(t, [6.9, 7.9], [0, 1]);
  const pasea = Math.sin(t * 2.4);
  return (
    <AbsoluteFill>
      <svg width={W} height={H}>
        <Fondo id="fB" top={mixC([30, 20, 30], [20, 24, 50], calma)} mid={mixC([70, 40, 50], [70, 70, 110], calma)} bot={mixC([90, 50, 60], [180, 140, 140], calma)} />
        {/* hojas de calendario que vuelan */}
        {Array.from({ length: 12 }).map((_, i) => {
          const p = (f * 0.012 + random(`cp${i}`)) % 1;
          const x = 100 + random(`cx${i}`) * 880 + Math.sin(f / 10 + i) * 40, y = 1300 - p * 1200;
          return (
            <g key={i} transform={`translate(${x} ${y}) rotate(${(f * 3 + i * 40) % 360})`} opacity={(1 - calma) * 0.9}>
              <rect x={-40} y={-50} width={80} height={100} fill="#f4ece0" /><rect x={-40} y={-50} width={80} height={24} fill="#c04040" />
              <text x={0} y={30} textAnchor="middle" fontFamily={SANS} fontWeight={800} fontSize={40} fill="#333">{(i * 7) % 28 + 1}</text>
            </g>
          );
        })}
        <Suelo c="#0e0a0e" />
        <Persona pose={calma > 0.5 ? PP.sentadoAlza : { ...walk(t * 6), lElbow: [40, -250], lHand: [16, -300], rElbow: [-36, -250], rHand: [-12, -300] }}
          x={540 + pasea * 200 * (1 - calma)} y={1350} s={1.15} flip={Math.cos(t * 2.4) < 0} color="#05040a" />
      </svg>
      <Grande t={t} desde={4.9} hasta={8.7} lineas={[]} y={560} size={10} sub="MATEO 6:34" />
    </AbsoluteFill>
  );
};

// C. Sucederá a su debido tiempo (estaciones del árbol)
const SC: Esc = ({ t, f }) => {
  const k = lerp(t, [8.8, 13.0], [0, 1]);
  return (
    <AbsoluteFill>
      <svg width={W} height={H}>
        <Fondo id="fC" top={mixC([140, 160, 190], [90, 150, 220], k)} mid={mixC([200, 200, 210], [210, 225, 235], k)} bot={mixC([220, 210, 200], [250, 230, 180], k)} />
        <circle cx={850} cy={lerp(k, [0, 1], [900, 420])} r={90} fill="#fff4cc" />
        <rect x={0} y={1300} width={W} height={700} fill={mixC([120, 110, 100], [80, 130, 70], k)} />
        <Arbol x={540} y={1300} alto={880} k={1} hojas={k} seed="c5" color="#2a1a14" glow={false} />
        {k > 0.75 ? Array.from({ length: 14 }).map((_, i) => (
          <circle key={i} cx={360 + random(`fx${i}`) * 360} cy={560 + random(`fy${i}`) * 260} r={16 * lerp(k, [0.75, 1], [0, 1])} fill="#e04a3a" />
        )) : null}
      </svg>
    </AbsoluteFill>
  );
};

// D. Mis tiempos son perfectos (Eclesiastés 3:11)
const SD: Esc = ({ t, f }) => {
  const k = lerp(t, [14.3, 16.9], [0, 1]);
  const br = lerp(t, [16.8, 17.6], [0, 1]);
  return (
    <AbsoluteFill>
      <svg width={W} height={H}>
        <Fondo id="fD" top="#100c1c" mid="#2c2238" bot="#4a3040" />
        <Estrellas frame={f} opacity={0.7} />
        <Reloj x={540} y={860} s={1.1} min={lerp(k, [0, 1], [-200, 360])} hora={lerp(k, [0, 1], [200, 360])} brillo={br} />
      </svg>
      <Grande t={t} desde={17.2} hasta={19.5} lineas={[]} y={1290} size={10} sub="ECLESIASTÉS 3:11" />
    </AbsoluteFill>
  );
};

// E. No tomes a la ligera mis palabras
const SE: Esc = ({ t, f }) => {
  const atrapa = lerp(t, [21.9, 22.6], [0, 1]);
  const px = lerp(t, [19.6, 22.4], [1000, 640]), py = lerp(t, [19.6, 22.4], [700, 1040]) + Math.sin(f / 5) * 30 * (1 - atrapa);
  return (
    <AbsoluteFill>
      <svg width={W} height={H}>
        <Fondo id="fE" top="#2a3050" mid="#6a6a84" bot="#9a8a8a" />
        {Array.from({ length: 10 }).map((_, i) => {
          const x = ((f * 14 + random(`wx${i}`) * 1600) % 1500) - 200, y = 400 + random(`wy${i}`) * 800;
          return <path key={i} d={`M ${x} ${y} q 80 -20 160 0 t 160 0`} stroke="#c8d0e0" strokeWidth={4} fill="none" opacity={0.3} />;
        })}
        <Suelo c="#14121a" />
        <g transform={`translate(${px} ${py}) rotate(${(1 - atrapa) * Math.sin(f / 4) * 30})`} style={{ filter: "drop-shadow(0 0 16px #ffcf6b)" }}>
          <rect x={-60} y={-80} width={120} height={160} fill="#fbf1dc" />
          {[0, 1, 2, 3, 4].map((i) => <line key={i} x1={-40} y1={-50 + i * 24} x2={40} y2={-50 + i * 24} stroke="#c8a060" strokeWidth={5} />)}
        </g>
        <Persona pose={mezcla(POSES.pie, { ...POSES.pie, lElbow: [60, -240], lHand: [110, -260], rElbow: [50, -230], rHand: [100, -250] }, lerp(t, [21.0, 21.9], [0, 1]))} x={500} y={1350} s={1.15} color="#05040a" />
      </svg>
    </AbsoluteFill>
  );
};

// F. Guárdalas en tu corazón... en el día de angustia (Salmo 119:11)
const SF: Esc = ({ t, f }) => {
  const guarda = lerp(t, [23.8, 25.8], [0, 1]);
  const tormenta = lerp(t, [26.8, 27.6], [0, 1]);
  const consuelo = lerp(t, [29.0, 30.0], [0, 1]);
  const cx = 540 + 6 * 1.25, cy = 1350 - 210 * 1.25;
  return (
    <AbsoluteFill>
      <svg width={W} height={H}>
        <Fondo id="fF" top={mixC([30, 24, 40], [12, 14, 24], tormenta)} mid={mixC([80, 60, 70], [30, 32, 44], tormenta)} bot={mixC([130, 90, 80], [40, 40, 54], tormenta)} />
        <Lluvia frame={f} n={200} angulo={20} vel={1.5} opacity={0.6 * tormenta} />
        {/* letras de luz que entran al corazón */}
        {Array.from({ length: 16 }).map((_, i) => {
          const p = Math.min(1, Math.max(0, guarda * 1.6 - i * 0.04));
          const sx = 200 + random(`lx${i}`) * 680, sy = 380 + random(`ly${i}`) * 300;
          return <text key={i} x={sx + (cx - sx) * p} y={sy + (cy - sy) * p} fontFamily={SERIF} fontStyle="italic" fontSize={46} fill="#ffe7a8" opacity={(1 - p) * 0.95}
            textAnchor="middle">{["amor", "paz", "fe", "vida", "luz", "gracia", "verdad", "esperanza"][i % 8]}</text>;
        })}
        <Halo id="hF" x={cx} y={cy} r={160 + 280 * consuelo} o={0.4 * guarda + 0.6 * consuelo} />
        <Suelo c="#0a080c" />
        <Persona pose={mezcla(POSES.pieMira, PP.cabizbajo, tormenta * (1 - consuelo))} x={540} y={1350} s={1.25} color="#04040a" />
        <path d={CORAZON} transform={`translate(${cx} ${cy}) scale(${0.11 * (1 + 0.08 * Math.sin(f / 4))})`} fill="#ffcf6b" opacity={guarda} style={{ filter: "drop-shadow(0 0 14px #ffcf6b)" }} />
      </svg>
      <Grande t={t} desde={29.2} hasta={31.5} lineas={[]} y={560} size={10} sub="SALMO 119:11" />
    </AbsoluteFill>
  );
};

// G. Te lo digo nuevamente: yo estoy contigo
const SG: Esc = ({ t, f }) => {
  const llega = lerp(t, [33.0, 34.2], [0, 1]);
  const mano = lerp(t, [35.8, 36.6], [0, 1]);
  return (
    <AbsoluteFill>
      <svg width={W} height={H}>
        <Fondo id="fG" top="#0e0c1e" mid="#2a2440" bot="#5a3a4a" />
        <Estrellas frame={f} opacity={0.6} />
        <Halo id="hG" x={620} y={1080} r={480} o={llega} />
        <Suelo c="#08070c" />
        <g transform="translate(1460 0) scale(-1 1)">
          <FiguraLuz id="jG" x={760} y={1352} s={0.8} opacity={llega} brazo={0.42 * mano} />
        </g>
        <Persona pose={mezcla(PP.manosCara, PP.sentadoAlza, mano)} x={480} y={1362} s={1.25} color="#040308" />
      </svg>
    </AbsoluteFill>
  );
};

// H. Yo soy tu ayudador: te extiende su mano cuando todos te abandonan
const SH: Esc = ({ t, f }) => {
  const van = lerp(t, [43.2, 45.0], [0, 1]);
  const mano = lerp(t, [41.8, 43.0], [0, 1]);
  return (
    <AbsoluteFill>
      <svg width={W} height={H}>
        <Fondo id="fH" top="#14101e" mid="#3a2a3a" bot="#6a4040" />
        <Halo id="hH" x={540} y={300} r={520} o={0.3 + 0.7 * mano} />
        <polygon points="480,-50 600,-50 660,1100 420,1100" fill="#fff0c0" opacity={0.25 * mano} />
        <g opacity={mano} transform={`translate(0 ${(1 - mano) * -300})`} style={{ filter: "drop-shadow(0 0 16px #ffcf6b)" }}>
          <rect x={515} y={0} width={54} height={880} rx={27} fill="#ffe3a0" />
          <ellipse cx={542} cy={900} rx={50} ry={62} fill="#fff1c8" />
        </g>
        <Suelo c="#0c080c" />
        {[[700, 0.95], [800, 1.0], [890, 0.9], [200, 0.95]].map(([x, s], i) => (
          <Persona key={i} pose={walk(t * 4 + i)} x={x + (x > 540 ? 1 : -1) * van * 500} y={1350} s={s} flip={x < 540} color="#241820" opacity={1 - van * 0.6} />
        ))}
        <Persona pose={mezcla(PP.cabizbajo, { ...POSES.pie, lElbow: [30, -310], lHand: [40, -400], head: [-8, -304] }, mano)} x={520} y={1350} s={1.15} color="#05040a" />
      </svg>
    </AbsoluteFill>
  );
};

// I. El que levanta al caído
const SI: Esc = ({ t, f }) => {
  const sube = lerp(t, [46.8, 47.9], [0, 1]);
  const s = 1.15;
  return (
    <AbsoluteFill>
      <svg width={W} height={H}>
        <Fondo id="fI" top="#1a1430" mid="#6a4a5a" bot="#d89a6a" />
        <Halo id="hI" x={700} y={1050} r={500} o={0.8} />
        <Suelo c="#100a0c" />
        <g transform="translate(1520 0) scale(-1 1)">
          <FiguraLuz id="jI" x={760} y={1352} s={0.8} brazo={0.3 + 0.3 * sube} />
        </g>
        <Persona pose={mezcla(TENDIDO, { ...POSES.pie, lElbow: [50, -230], lHand: [110, -250] }, sube)} x={lerp(sube, [0, 1], [470, 540])} y={1352} s={s} color="#05040a" />
      </svg>
    </AbsoluteFill>
  );
};

// J. El que sana al enfermo
const SJ: Esc = ({ t, f }) => {
  const toca = lerp(t, [48.9, 49.6], [0, 1]);
  const sana = lerp(t, [49.8, 51.2], [0, 1]);
  return (
    <AbsoluteFill>
      <svg width={W} height={H}>
        <Fondo id="fJ" top="#141824" mid="#2a3040" bot="#3a3e4a" />
        <Halo id="hJ" x={540} y={1100} r={300 + 300 * sana} o={toca} />
        <rect x={0} y={1360} width={W} height={600} fill="#0c0e14" />
        {/* cama */}
        <rect x={220} y={1180} width={640} height={50} rx={10} fill="#e8eef4" opacity={0.85} />
        <rect x={220} y={1230} width={20} height={130} fill="#3a4050" /><rect x={840} y={1230} width={20} height={130} fill="#3a4050" />
        <rect x={210} y={1080} width={20} height={280} fill="#3a4050" />
        <Persona pose={mezcla(TENDIDO, PP.sentadoAlza, sana)} x={lerp(sana, [0, 1], [500, 520])} y={1180} s={1.0} color="#05040a" />
        <g opacity={toca * (1 - sana * 0.3)} style={{ filter: "drop-shadow(0 0 16px #ffcf6b)" }}>
          <rect x={410} y={0} width={44} height={lerp(toca, [0, 1], [300, 1060])} rx={22} fill="#ffe3a0" />
        </g>
        {Array.from({ length: 18 }).map((_, i) => (
          <circle key={i} cx={360 + random(`sx${i}`) * 360} cy={1160 - ((f * 3 + random(`sy${i}`) * 400) % 400)} r={4} fill="#ffe7a0" opacity={sana} />
        ))}
      </svg>
    </AbsoluteFill>
  );
};

// K. Lo hice antes y lo volveré a hacer (piedras de memoria) — Hebreos 13:8
const SK: Esc = ({ t, f }) => {
  const k = lerp(t, [52.3, 55.6], [0, 1]);
  const nueva = lerp(t, [55.5, 56.4], [0, 1]);
  return (
    <AbsoluteFill>
      <svg width={W} height={H}>
        <Fondo id="fK" top="#1a1a3a" mid="#6a5a7a" bot="#e0a070" />
        <circle cx={540} cy={1000} r={110} fill="#fff4cc" />
        <Halo id="hK" x={540} y={1000} r={500} o={0.7} />
        <rect x={0} y={1040} width={W} height={920} fill="#140e12" />
        {Array.from({ length: 6 }).map((_, i) => {
          const y = 1640 - i * 100, x = 150 + i * 110, s = 1.4 - i * 0.17;
          const on = i < 5 ? lerp(k, [i / 5, i / 5 + 0.15], [0, 1]) : nueva;
          return (
            <g key={i} transform={`translate(${x} ${y}) scale(${s})`} style={{ filter: on > 0.5 ? "drop-shadow(0 0 14px #ffcf6b)" : undefined }}>
              <path d="M -40 0 L -32 -60 L 0 -80 L 34 -56 L 40 0 Z" fill={mixC([40, 34, 40], [255, 214, 120], on)} />
            </g>
          );
        })}
        <Persona pose={POSES.pieMira} x={860} y={1420} s={0.9} color="#05040a" />
      </svg>
      <Grande t={t} desde={55.0} hasta={57.4} lineas={[]} y={640} size={10} sub="HEBREOS 13:8" />
      <Cierre t={t} a={57.2} fin={61.0} parte="PARTE 5" />
    </AbsoluteFill>
  );
};

const ESCENAS: [number, number, Esc][] = [
  [0, 2.7, SA], [2.7, 8.6, SB], [8.6, 13.6, SC], [13.6, 19.5, SD], [19.5, 23.3, SE], [23.3, 31.5, SF],
  [31.5, 37.9, SG], [37.9, 45.8, SH], [45.8, 48.15, SI], [48.15, 51.7, SJ], [51.7, 61.0, SK],
];

export const Reel5: React.FC = () => {
  const f = useCurrentFrame();
  const t = f / FPS;
  return (
    <AbsoluteFill style={{ background: "#000" }}>
      <Audio src={staticFile("audio5.mp3")} />
      {ESCENAS.map(([a, b, C], i) => {
        const fi = i === 0 ? 0.01 : 0.25;
        const o = Math.min(lerp(t, [a - fi, a], [0, 1], false), i === ESCENAS.length - 1 ? 1 : lerp(t, [b, b + 0.25], [1, 0], false));
        if (o <= 0) return null;
        return <AbsoluteFill key={i} style={{ opacity: o }}><C t={t} f={f} /></AbsoluteFill>;
      })}
      <Subtitulos t={t} trozos={trozos} />
      <Marca t={t} hasta={57.0} />
    </AbsoluteFill>
  );
};

export const Portada5: React.FC = () => {
  const t = 18.0, f = Math.round(t * FPS);
  return (
    <AbsoluteFill style={{ background: "#100c1c" }}>
      <AbsoluteFill style={{ transform: "translateY(300px) scale(1.0)" }}><SD t={t} f={f} /></AbsoluteFill>
      <AbsoluteFill style={{ background: "linear-gradient(180deg, rgba(16,12,28,0.9) 0%, rgba(16,12,28,0.55) 26%, rgba(16,12,28,0) 42%)" }} />
      <div style={{ position: "absolute", top: 200, width: W, textAlign: "center", color: "#fff" }}>
        <div style={{ fontFamily: SANS, fontWeight: 800, fontSize: 44, letterSpacing: 6, color: "#ffe2a0", textShadow: "0 3px 16px rgba(0,0,0,0.7)" }}>PARTE 5</div>
        <div style={{ fontFamily: SERIF, fontStyle: "italic", fontWeight: 600, fontSize: 136, lineHeight: 1.0, marginTop: 20, textShadow: "0 6px 40px rgba(0,0,0,0.7)" }}>
          Sus tiempos<br />son perfectos.</div>
        <div style={{ width: 200, height: 3, background: "#ffd98a", margin: "30px auto 18px" }} />
        <div style={{ fontFamily: SERIF, fontStyle: "italic", fontWeight: 600, fontSize: 54, opacity: 0.92, textShadow: "0 3px 16px rgba(0,0,0,0.7)" }}>Misión Esperanza</div>
      </div>
    </AbsoluteFill>
  );
};
