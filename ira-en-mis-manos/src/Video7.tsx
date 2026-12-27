import React from "react";
import { AbsoluteFill, Audio, staticFile, useCurrentFrame, random } from "remotion";
import { W, H, lerp, POSES, mezcla, Persona, FiguraLuz, Estrellas, Pose } from "./parts";
import { CORAZON } from "./extra";
import { SANS, SERIF, mixC, Grande, Fondo, Halo, PP, FPS } from "./Video";
import { frase, trocear, Subtitulos, Cierre, Marca } from "./subs";

export const DURACION7 = 36.4;
type Esc = React.FC<{ t: number; f: number }>;

const trozos = trocear([
  frase(5.3, "Recuerda@0.64 que@1.56 el@1.80 que@2.04 *siembra@2.20 *oración@2.68 *cosecha@3.30 *respuestas.@4.28"),
  frase(8.58, "Yo@5.84 te@6.74 *escucho,@6.88 amada@7.64 *hija.@8.12"),
  frase(11.3, "Te@8.6 *escucho,@9.38 amado@10.08 *hijo.@10.60"),
  frase(16.2, "Cada@11.54 *palabra@12.46 que@12.92 sale@13.26 de@13.48 tus@13.68 labios@13.86 las@14.42 recibo@14.94 con@15.72 *amor.@15.98"),
  frase(19.7, "Me@16.3 gusta@16.86 *escucharte,@18.0"),
  frase(21.3, "saber@19.80 de@20.48 *ti,@20.62"),
  frase(24.6, "cómo@21.50 te@22.18 fue@22.34 en@22.64 tu@22.82 *día@22.96 a@23.22 *día,@23.44"),
  frase(28.0, "que@24.86 me@25.54 *cuentes@25.70 tus@26.24 *problemas.@26.52"),
  frase(32.6, "Yo@28.36 *siempre@29.04 estaré@29.38 *aquí@30.04 para@30.34 un@30.80 *consejo.@31.08"),
]);

const Suelo: React.FC<{ c: string; y?: number }> = ({ c, y = 1360 }) => (
  <path d={`M -100 ${y} Q 540 ${y - 70} 1200 ${y} L 1200 2400 L -100 2400 Z`} fill={c} />
);
const walk = (fase: number): Pose => {
  const a = Math.sin(fase);
  return { ...POSES.pie, lKnee: [8 + a * 16, -78], lFoot: [a * 40, 0], rKnee: [-8 - a * 16, -78], rFoot: [-a * 40, 0], lHand: [14 - a * 26, -140], rHand: [-12 + a * 26, -140] };
};
const Falda: React.FC<{ x: number; y: number; s: number; c: string; o?: number }> = ({ x, y, s, c, o = 1 }) => (
  <path d="M -30 -170 L 30 -170 L 62 -66 L -62 -66 Z" transform={`translate(${x} ${y}) scale(${s})`} fill={c} opacity={o} />
);
const SENTADO_HABLA: Pose = {
  head: [16, -214], neck: [8, -176], hip: [-14, -100], lKnee: [50, -100], lFoot: [56, -4], rKnee: [46, -96], rFoot: [48, -4],
  lElbow: [40, -130], lHand: [80, -160], rElbow: [30, -126], rHand: [56, -110],
};

// A. El que siembra oración cosecha respuestas
const SA: Esc = ({ t, f }) => {
  const siembra = lerp(t, [2.0, 3.2], [0, 1]);
  const cosecha = lerp(t, [3.3, 4.8], [0, 1]);
  return (
    <AbsoluteFill>
      <svg width={W} height={H}>
        <Fondo id="fA" top="#2a2040" mid="#a06a5a" bot="#e8b070" />
        <circle cx={860} cy={1100} r={110} fill="#fff0c8" />
        <Halo id="hA" x={860} y={1100} r={500} o={0.7} />
        <rect x={0} y={1300} width={W} height={700} fill="#3a2418" />
        {[0, 1, 2].map((r) => <path key={r} d={`M 0 ${1360 + r * 70} Q 540 ${1340 + r * 70} 1080 ${1360 + r * 70}`} stroke="#2a180e" strokeWidth={10} fill="none" />)}
        {/* semillas de luz que caen de sus manos */}
        {Array.from({ length: 10 }).map((_, i) => {
          const p = Math.max(0, Math.min(1, siembra * 1.6 - i * 0.06));
          return <circle key={i} cx={300 + i * 70} cy={lerp(p, [0, 1], [1050, 1340 + (i % 3) * 30])} r={9} fill="#ffe29a" opacity={p > 0 && cosecha < 0.3 ? 1 : 0} />;
        })}
        {/* trigo dorado que crece */}
        {Array.from({ length: 22 }).map((_, i) => {
          const x = 120 + i * 40, h = (160 + random(`wh${i}`) * 120) * cosecha;
          return (
            <g key={i} transform={`translate(${x} ${1350 + (i % 3) * 20}) rotate(${Math.sin(f / 15 + i) * 4})`}>
              <line x1={0} y1={0} x2={0} y2={-h} stroke="#c8a040" strokeWidth={5} />
              <ellipse cx={0} cy={-h - 20 * cosecha} rx={10 * cosecha} ry={28 * cosecha} fill="#ffd36e" style={{ filter: "drop-shadow(0 0 6px #ffcf6b)" }} />
            </g>
          );
        })}
        <Persona pose={POSES.rezar} x={200} y={1330} s={1.05} color="#0a0608" />
      </svg>
    </AbsoluteFill>
  );
};

// B. Yo te escucho, amada hija / amado hijo (Jeremías 33:3)
const Ondas: React.FC<{ x: number; y: number; f: number; o: number }> = ({ x, y, f, o }) => (
  <g opacity={o}>
    {[0, 1, 2, 3].map((i) => {
      const p = ((f / 30 + i / 4) % 1);
      return <path key={i} d={`M ${x - 80 - p * 80} ${y - p * 500} Q ${x} ${y - 40 - p * 560} ${x + 80 + p * 80} ${y - p * 500}`} stroke="#ffe3a0" strokeWidth={6} fill="none" opacity={1 - p} />;
    })}
  </g>
);
const SB: Esc = ({ t, f }) => {
  const ella = lerp(t, [6.8, 7.6], [0, 1]);
  const el = lerp(t, [9.3, 10.1], [0, 1]);
  return (
    <AbsoluteFill>
      <svg width={W} height={H}>
        <Fondo id="fB" top="#0c0e24" mid="#2a2a4a" bot="#4a3a5a" />
        <Estrellas frame={f} opacity={0.8} />
        <Halo id="hB" x={540} y={180} r={600} o={0.3 + 0.35 * ella + 0.35 * el} />
        <Suelo c="#08080e" />
        <Persona pose={POSES.rezar} x={300} y={1350} s={1.05} color="#05040a" />
        <Falda x={300} y={1350} s={1.05} c="#05040a" o={0} />
        <Ondas x={330} y={1100} f={f} o={ella} />
        <Persona pose={POSES.rezar} x={760} y={1350} s={1.1} color="#05040a" />
        <Ondas x={790} y={1090} f={f + 12} o={el} />
      </svg>
      <Grande t={t} desde={9.0} hasta={11.3} lineas={[]} y={560} size={10} sub="JEREMÍAS 33:3" />
    </AbsoluteFill>
  );
};

// C. Cada palabra que sale de tus labios la recibo con amor
const SC: Esc = ({ t, f }) => {
  const k = lerp(t, [12.4, 15.2], [0, 1]);
  const amor = lerp(t, [15.9, 16.4], [0, 1]);
  const bx = 600, by = 1350 - 232 * 1.2;
  return (
    <AbsoluteFill>
      <svg width={W} height={H}>
        <Fondo id="fC" top="#140c20" mid="#3a2240" bot="#5a3040" />
        <Halo id="hC" x={540} y={500} r={300 + 200 * amor} o={0.4 + 0.6 * k} />
        <path d={CORAZON} transform={`translate(540 500) scale(${0.35 + 0.1 * k + 0.04 * Math.sin(f / 5)})`} fill="#ffcf6b" opacity={0.4 + 0.6 * k} style={{ filter: "drop-shadow(0 0 30px #ffcf6b)" }} />
        {Array.from({ length: 7 }).map((_, i) => {
          const p = ((t - 11.6) * 0.3 + i / 7) % 1;
          const x = bx + (540 - bx) * p + Math.sin(p * 5 + i * 2) * 200 * Math.sin(p * Math.PI), y = by + (560 - by) * p;
          return t > 11.6 ? <text key={i} x={x} y={y} textAnchor="middle" fontFamily={SERIF} fontStyle="italic" fontSize={56} fill="#ffe7a8" opacity={Math.sin(p * Math.PI)}>
            {["gracias", "ayúdame", "Padre", "te amo", "perdón", "guíame", "Señor"][i % 7]}</text> : null;
        })}
        <Suelo c="#0a060a" />
        <Persona pose={{ ...POSES.rezar, head: [28, -240] }} x={570} y={1350} s={1.2} color="#05040a" />
      </svg>
    </AbsoluteFill>
  );
};

// D. Me gusta escucharte, saber de ti (sentados como amigos)
const SD: Esc = ({ t, f }) => {
  const habla = Math.sin(f / 3) > 0 ? 1 : 0;
  return (
    <AbsoluteFill>
      <svg width={W} height={H}>
        <Fondo id="fD" top="#2a2a5a" mid="#c08a8a" bot="#f0c080" />
        <circle cx={540} cy={1120} r={130} fill="#fff2c8" />
        <Halo id="hD" x={600} y={1100} r={520} o={0.8} />
        <rect x={0} y={1360} width={W} height={600} fill="#1a1014" />
        {/* banco */}
        <rect x={250} y={1250} width={560} height={26} rx={6} fill="#2a1a12" />
        <rect x={280} y={1276} width={20} height={84} fill="#2a1a12" /><rect x={760} y={1276} width={20} height={84} fill="#2a1a12" />
        <Persona pose={{ ...SENTADO_HABLA, lHand: [80, -160 - habla * 14] }} x={400} y={1360} s={1.1} color="#05040a" />
        <g transform="translate(1340 0) scale(-1 1)">
          <FiguraLuz id="jD" x={680} y={1362} s={0.62} brazo={0.15} />
        </g>
        {/* corazoncitos de cariño */}
        {[0, 1, 2].map((i) => {
          const p = ((f / 50 + i / 3) % 1);
          return <path key={i} d={CORAZON} transform={`translate(${560 + i * 20} ${1000 - p * 300}) scale(0.06)`} fill="#ffcf6b" opacity={Math.sin(p * Math.PI) * lerp(t, [18.0, 18.8], [0, 1])} />;
        })}
      </svg>
    </AbsoluteFill>
  );
};

// E. Cómo te fue en tu día a día, que me cuentes tus problemas
const SE: Esc = ({ t, f }) => {
  const dia = lerp(t, [21.3, 24.6], [0, 1]);
  const noche = lerp(t, [24.2, 25.0], [0, 1]);
  const entrega = lerp(t, [26.0, 27.4], [0, 1]);
  const ang = dia * Math.PI;
  return (
    <AbsoluteFill>
      <svg width={W} height={H}>
        <Fondo id="fE" top={mixC([110, 160, 220], [10, 12, 30], noche)} mid={mixC([220, 210, 200], [30, 30, 60], noche)} bot={mixC([250, 200, 140], [50, 40, 70], noche)} />
        <Estrellas frame={f} opacity={noche} />
        <circle cx={540 - Math.cos(ang) * 440} cy={1000 - Math.sin(ang) * 600} r={80} fill="#fff4cc" opacity={1 - noche} />
        <circle cx={820} cy={420} r={60} fill="#e8eeff" opacity={noche} />
        <Suelo c={mixC([60, 70, 50], [10, 8, 14], noche)} />
        {noche < 0.5 ? (
          <Persona pose={walk(t * 4)} x={lerp(dia, [0, 1], [180, 700])} y={1350} s={1.05} color="#05040a" />
        ) : (
          <g>
            <Halo id="hE" x={760} y={1100} r={360} o={noche} />
            <Persona pose={mezcla(PP.sentadoAlza, { ...PP.sentadoAlza, lElbow: [60, -130], lHand: [130, -150] }, entrega)} x={460} y={1362} s={1.15} color="#05040a" />
            <g transform="translate(1520 0) scale(-1 1)">
              <FiguraLuz id="jE" x={760} y={1362} s={0.72} brazo={0.3 * entrega} />
            </g>
            {/* piedras oscuras (problemas) que pasan a sus manos y se vuelven luz */}
            {[0, 1, 2].map((i) => {
              const p = Math.max(0, Math.min(1, entrega * 1.5 - i * 0.2));
              return <circle key={i} cx={lerp(p, [0, 1], [580, 700]) + i * 18} cy={1190 - i * 16 - Math.sin(p * Math.PI) * 60} r={18} fill={mixC([30, 26, 30], [255, 220, 140], p)} />;
            })}
          </g>
        )}
      </svg>
    </AbsoluteFill>
  );
};

// F. Yo siempre estaré aquí para un consejo (Salmo 32:8)
const SF: Esc = ({ t, f }) => {
  const senala = lerp(t, [30.0, 30.8], [0, 1]);
  const camino = lerp(t, [30.8, 32.4], [0, 1]);
  return (
    <AbsoluteFill>
      <svg width={W} height={H}>
        <Fondo id="fF" top="#1a1838" mid="#6a5a7a" bot="#e8a870" />
        <circle cx={860} cy={980} r={90} fill="#fff4cc" />
        <Halo id="hF" x={860} y={980} r={420} o={0.6 + 0.4 * camino} />
        <rect x={0} y={1020} width={W} height={940} fill="#140e12" />
        {Array.from({ length: 9 }).map((_, i) => {
          const d = i / 9, y = 1380 - d * 350, x = 480 + d * 380, w = 120 - d * 90;
          const on = lerp(camino, [d, d + 0.15], [0, 1]);
          return <ellipse key={i} cx={x} cy={y} rx={w / 2} ry={w / 8} fill={mixC([40, 34, 40], [255, 214, 120], on)} />;
        })}
        <FiguraLuz id="jF" x={200} y={1420} s={0.72} brazo={0.55 * senala} />
        <Persona pose={POSES.pieMira} x={400} y={1420} s={1.05} color="#05040a" />
      </svg>
      <Grande t={t} desde={30.8} hasta={32.7} lineas={[]} y={560} size={10} sub="SALMO 32:8" />
      <Cierre t={t} a={32.6} fin={36.4} parte="PARTE 7" />
    </AbsoluteFill>
  );
};

const ESCENAS: [number, number, Esc][] = [
  [0, 5.3, SA], [5.3, 11.3, SB], [11.3, 16.2, SC], [16.2, 21.3, SD], [21.3, 28.0, SE], [28.0, 36.4, SF],
];

export const Reel7: React.FC = () => {
  const f = useCurrentFrame();
  const t = f / FPS;
  return (
    <AbsoluteFill style={{ background: "#000" }}>
      <Audio src={staticFile("audio7.mp3")} />
      {ESCENAS.map(([a, b, C], i) => {
        const fi = i === 0 ? 0.01 : 0.25;
        const o = Math.min(lerp(t, [a - fi, a], [0, 1], false), i === ESCENAS.length - 1 ? 1 : lerp(t, [b, b + 0.25], [1, 0], false));
        if (o <= 0) return null;
        return <AbsoluteFill key={i} style={{ opacity: o }}><C t={t} f={f} /></AbsoluteFill>;
      })}
      <Subtitulos t={t} trozos={trozos} />
      <Marca t={t} hasta={32.4} />
    </AbsoluteFill>
  );
};

export const Portada7: React.FC = () => {
  const t = 18.6, f = Math.round(t * FPS);
  return (
    <AbsoluteFill style={{ background: "#2a2a5a" }}>
      <AbsoluteFill style={{ transform: "translateY(140px) scale(1.15)" }}><SD t={t} f={f} /></AbsoluteFill>
      <AbsoluteFill style={{ background: "linear-gradient(180deg, rgba(20,18,44,0.9) 0%, rgba(20,18,44,0.55) 26%, rgba(20,18,44,0) 42%)" }} />
      <div style={{ position: "absolute", top: 250, width: W, textAlign: "center", color: "#fff" }}>
        <div style={{ fontFamily: SANS, fontWeight: 800, fontSize: 44, letterSpacing: 6, color: "#ffe2a0", textShadow: "0 3px 16px rgba(0,0,0,0.7)" }}>PARTE 7</div>
        <div style={{ fontFamily: SERIF, fontStyle: "italic", fontWeight: 600, fontSize: 140, lineHeight: 1.0, marginTop: 20, textShadow: "0 6px 40px rgba(0,0,0,0.7)" }}>
          Me gusta<br />escucharte.</div>
        <div style={{ width: 200, height: 3, background: "#ffd98a", margin: "30px auto 18px" }} />
        <div style={{ fontFamily: SERIF, fontStyle: "italic", fontWeight: 600, fontSize: 54, opacity: 0.92, textShadow: "0 3px 16px rgba(0,0,0,0.7)" }}>Misión Esperanza</div>
      </div>
    </AbsoluteFill>
  );
};
