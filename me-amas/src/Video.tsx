import React from "react";
import { AbsoluteFill, Audio, staticFile, useCurrentFrame, random, delayRender, continueRender } from "remotion";
import { W, H, lerp, POSES, Pose, mezcla, caminar, Persona, FiguraLuz, Lluvia, Chispas, Estrellas } from "./parts";
import { Llama } from "./extra";

export const FPS = 30;
export const DURACION = 57.5;

const SANS = "Montserrat";
const SERIF = "Cormorant Garamond";
const cargar = (fam: string, file: string, style: string, weight: string) => {
  const h = delayRender(`fuente ${fam}`);
  const ff = new FontFace(fam, `url(${staticFile(file)}) format("woff2")`, { style, weight });
  ff.load().then((x) => { document.fonts.add(x); continueRender(h); }).catch((e) => { console.error(e); continueRender(h); });
};
cargar(SANS, "fonts/Montserrat.woff2", "normal", "800");
cargar(SERIF, "fonts/CormorantGaramond.woff2", "italic", "600");

type Esc = React.FC<{ t: number; f: number }>;
const mixC = (a: number[], b: number[], k: number) => `rgb(${a.map((v, i) => Math.round(v + (b[i] - v) * k)).join(",")})`;

// ---------- Subtítulos: tiempos de la transcripción de la voz ----------
// *palabra = clave (azul, voz de Pedro), ^palabra = palabras de Jesús (dorado)
type Pal = { w: string; t: number; c?: "k" | "j" };
const frase = (hasta: number, s: string) => {
  const ps: Pal[] = s.split(" ").map((x) => {
    const [w, t] = x.split("@");
    const c = w.startsWith("*") ? "k" : w.startsWith("^") ? "j" : undefined;
    return { w: w.replace(/^[*^]/, ""), t: Number(t), ...(c ? { c } : {}) } as Pal;
  });
  return { desde: ps[0].t, hasta, ps };
};
const FRASES = [
  frase(5.9, "Lo@0.3 *negué@0.86 *tres@1.30 *veces,@1.50 la@2.08 misma@2.60 noche@2.84 que@3.16 le@3.42 *prometí@3.54 que@4.16 *nunca@4.28 lo@4.52 dejaría.@4.70"),
  frase(9.8, "Escuché@6.45 al@6.90 *gallo@7.00 cantar@7.30 y@7.76 *lloré@7.94 como@8.32 nunca.@8.50"),
  frase(15.2, "Pensé@10.7 que@11.12 todo@11.24 había@11.48 *terminado,@11.76 que@12.52 ya@13.12 no@13.36 *servía@13.62 para@14.06 *nada.@14.22"),
  frase(18.6, "Volví@15.6 a@16.06 lo@16.12 único@16.24 que@16.48 sabía@16.76 hacer:@17.10 *pescar.@17.36"),
  frase(23.3, "Y@18.95 una@19.42 *mañana@19.72 en@20.10 la@20.34 orilla@20.42 había@20.86 un@21.36 *fuego@21.66 encendido.@21.94"),
  frase(25.4, "Era@23.7 ^Él.@24.14"),
  frase(29.0, "No@25.8 me@26.22 *reclamó@26.38 *nada,@26.88 solo@27.36 me@27.62 preguntó:@27.80"),
  frase(36.4, "*Tres@31.95 *veces@32.36 me@32.60 lo@32.72 preguntó,@32.82 una@33.36 por@34.12 cada@34.30 vez@34.54 que@34.80 lo@34.98 *negué.@35.06"),
  frase(40.2, "«Señor,@36.75 tú@37.26 lo@37.36 sabes@37.46 *todo,@37.70 tú@38.28 sabes@38.68 que@38.90 te@39.04 *amo.»@39.18"),
  frase(43.5, "Y@40.45 me@40.82 dijo:@40.96 ^«Apacienta@41.18 ^mis@41.84 ^ovejas.»@41.94"),
  frase(47.5, "No@43.8 me@44.14 *descartó,@44.28 me@44.92 *devolvió@45.28 mi@45.72 *lugar.@45.84"),
  frase(49.6, "Si@47.75 hoy@48.12 sientes@48.28 que@48.72 le@48.88 *fallaste...@48.98"),
  frase(55.3, "Escribe@53.1 *AMÉN@53.46 si@53.78 lo@53.96 crees.@54.06"),
];
const trozos = FRASES.map((fr) => {
  const out: { desde: number; hasta: number; ps: Pal[] }[] = [];
  let cur: Pal[] = [];
  fr.ps.forEach((p, i) => {
    cur.push(p);
    const fin = /[,.:]$/.test(p.w) && cur.length >= 3;
    if (cur.length >= 6 || fin || i === fr.ps.length - 1) { out.push({ desde: cur[0].t, hasta: 0, ps: cur }); cur = []; }
  });
  out.forEach((c, i) => (c.hasta = i + 1 < out.length ? out[i + 1].desde : fr.hasta));
  out[0].desde = fr.desde;
  return out;
}).flat();

const Subtitulos: React.FC<{ t: number }> = ({ t }) => {
  const c = trozos.find((x) => t >= x.desde - 0.02 && t < x.hasta);
  if (!c) return null;
  const op = lerp(t, [c.hasta - 0.15, c.hasta], [1, 0], false);
  return (
    <div style={{ position: "absolute", top: 1500, width: W, padding: "0 70px", boxSizing: "border-box", textAlign: "center",
      fontFamily: SANS, fontWeight: 800, fontSize: 68, lineHeight: 1.18, color: "#fff", opacity: op,
      textShadow: "0 3px 0 rgba(0,0,0,0.6), 0 0 28px rgba(0,0,0,0.85)" }}>
      {c.ps.map((p, i) => {
        const k = lerp(t, [p.t - 0.04, p.t + 0.12], [0, 1], false);
        const pop = 1 + 0.16 * lerp(t, [p.t, p.t + 0.08, p.t + 0.28], [0, 1, 0], false);
        return (
          <span key={i} style={{ display: "inline-block", margin: "0 16px", opacity: k,
            transform: `translateY(${(1 - k) * 22}px) scale(${pop})`, color: p.c === "j" ? "#ffcf6b" : p.c === "k" ? "#a9d4ff" : "#fff" }}>{p.w}</span>
        );
      })}
    </div>
  );
};

const Grande: React.FC<{ t: number; desde: number; hasta: number; lineas: string[]; y: number; size: number; color?: string; sub?: string }> = ({
  t, desde, hasta, lineas, y, size, color = "#fff", sub,
}) => {
  const o = Math.min(lerp(t, [desde, desde + 0.5], [0, 1]), lerp(t, [hasta - 0.4, hasta], [1, 0], false));
  let idx = 0;
  return (
    <div style={{ position: "absolute", top: y, width: W, textAlign: "center", fontFamily: SERIF, fontStyle: "italic", fontWeight: 600,
      fontSize: size, lineHeight: 1.05, color, opacity: o, textShadow: "0 5px 30px rgba(0,0,0,0.6)" }}>
      {lineas.map((l, li) => (
        <div key={li}>
          {l.split(" ").map((w, wi) => {
            const k = lerp(t, [desde + idx * 0.22, desde + idx * 0.22 + 0.45], [0, 1]);
            idx++;
            return <span key={wi} style={{ display: "inline-block", margin: "0 12px", opacity: k, transform: `translateY(${(1 - k) * 34}px)`,
              filter: `blur(${(1 - k) * 7}px)` }}>{w}</span>;
          })}
        </div>
      ))}
      {sub ? <div style={{ fontFamily: SANS, fontStyle: "normal", fontSize: 36, letterSpacing: 6, marginTop: 24, color: "#ffe2a0" }}>{sub}</div> : null}
    </div>
  );
};

// ---------- Elementos ----------
const Fogata: React.FC<{ x: number; y: number; s?: number; f: number; k?: number }> = ({ x, y, s = 1, f, k = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <defs><radialGradient id="fogG"><stop offset="0" stopColor="#ffb24d" stopOpacity="0.55" /><stop offset="1" stopColor="#ffb24d" stopOpacity="0" /></radialGradient></defs>
    <circle cx={0} cy={-60} r={300} fill="url(#fogG)" opacity={k * (0.85 + 0.15 * Math.sin(f / 3))} />
    <line x1={-70} y1={0} x2={60} y2={-24} stroke="#2a160c" strokeWidth={22} strokeLinecap="round" />
    <line x1={70} y1={0} x2={-60} y2={-24} stroke="#341c10" strokeWidth={22} strokeLinecap="round" />
    {k > 0 ? <Llama x={0} y={-14} s={1.1 * k} f={f} /> : null}
    {k > 0 ? <Llama x={-26} y={-10} s={0.65 * k} f={f + 9} /> : null}
    {k > 0 ? <Llama x={28} y={-10} s={0.7 * k} f={f + 17} /> : null}
  </g>
);

const Gallo: React.FC<{ x: number; y: number; s?: number; canta: number }> = ({ x, y, s = 1, canta }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} fill="#06070d">
    <ellipse cx={0} cy={0} rx={70} ry={52} />
    <path d="M -50 -20 Q -150 -120 -110 20 Q -90 -40 -60 10 Z" />
    <path d="M -60 -10 Q -170 -60 -140 60 Q -110 0 -70 20 Z" />
    <path d={`M 40 -30 L 60 -${100 + canta * 10} L 80 -30 Z`} />
    <circle cx={66} cy={-110 - canta * 12} r={28} />
    <path d={`M 56 -142 Q 66 -170 76 -142 Q 86 -168 92 -136`} fill="#a3271f" transform={`translate(0 ${-canta * 12})`} />
    <path d={`M 92 ${-116 - canta * 12} L ${120 + canta * 10} ${-108 - canta * 18} L 92 ${-102 - canta * 12} Z`} fill="#d79a2a" />
    <line x1={-10} y1={48} x2={-16} y2={110} stroke="#06070d" strokeWidth={8} />
    <line x1={14} y1={48} x2={20} y2={110} stroke="#06070d" strokeWidth={8} />
  </g>
);

// Cántaro: se rompe (grieta/apertura) y se repara con oro (kintsugi)
const CANT = "M -70 -200 L 70 -200 L 60 -170 Q 160 -120 170 0 Q 165 140 90 200 L -90 200 Q -165 140 -170 0 Q -160 -120 -60 -170 Z";
const GA = "M -60 -170 L -20 -90 L -60 -20 L -10 60 L -40 200";
const GB = "M 60 -170 L 30 -60 L 90 20 L 50 120 L 90 200";
const Cantaro: React.FC<{ x: number; y: number; s?: number; grieta: number; apertura: number; oro: number; brillo?: number }> = ({
  x, y, s = 1, grieta, apertura, oro, brillo = 0,
}) => {
  const piezas = [
    { clip: "M -300 -300 L -60 -300 L -60 -170 L -20 -90 L -60 -20 L -10 60 L -40 200 L -40 300 L -300 300 Z", dx: -60, r: -14 },
    { clip: "M -60 -300 L 60 -300 L 60 -170 L 30 -60 L 90 20 L 50 120 L 90 200 L 90 300 L -40 300 L -40 200 L -10 60 L -60 -20 L -20 -90 L -60 -170 Z", dx: 0, r: 4 },
    { clip: "M 300 -300 L 60 -300 L 60 -170 L 30 -60 L 90 20 L 50 120 L 90 200 L 90 300 L 300 300 Z", dx: 70, r: 16 },
  ];
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <defs>
        <linearGradient id="barro" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#b4694a" /><stop offset="1" stopColor="#6e3622" /></linearGradient>
        <radialGradient id="canG"><stop offset="0" stopColor="#ffe3a0" stopOpacity="0.85" /><stop offset="1" stopColor="#ffb35c" stopOpacity="0" /></radialGradient>
      </defs>
      <circle r={380} fill="url(#canG)" opacity={brillo} />
      {piezas.map((p, i) => (
        <g key={i} transform={`translate(${p.dx * apertura} ${apertura * (i === 1 ? 30 : 60)}) rotate(${p.r * apertura})`}>
          <clipPath id={`pz${i}`}><path d={p.clip} /></clipPath>
          <g clipPath={`url(#pz${i})`}>
            <path d={CANT} fill="url(#barro)" stroke="#3a1a10" strokeWidth={8} />
            <path d="M -150 -40 Q 0 -10 150 -40" stroke="#e7a77c" strokeWidth={10} fill="none" opacity={0.5} />
          </g>
        </g>
      ))}
      {[GA, GB].map((d, i) => (
        <g key={i} opacity={1 - apertura}>
          <path d={d} fill="none" stroke="#1d0a05" strokeWidth={8} strokeLinejoin="round" pathLength={1} strokeDasharray={1} strokeDashoffset={1 - grieta} opacity={1 - oro} />
          <path d={d} fill="none" stroke="#ffd36e" strokeWidth={14} strokeLinejoin="round" strokeLinecap="round" pathLength={1}
            strokeDasharray={1} strokeDashoffset={1 - oro} style={{ filter: "drop-shadow(0 0 10px #ffcf6b)" }} />
        </g>
      ))}
    </g>
  );
};

const Oveja: React.FC<{ x: number; y: number; s?: number; f: number; i: number; o?: number }> = ({ x, y, s = 1, f, i, o = 1 }) => {
  const b = Math.sin(f / 10 + i) * 4;
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`} opacity={o}>
      <line x1={-30} y1={20} x2={-30} y2={70} stroke="#1c1418" strokeWidth={10} />
      <line x1={30} y1={20} x2={30} y2={70} stroke="#1c1418" strokeWidth={10} />
      {[-40, -14, 14, 40].map((cx, j) => <circle key={j} cx={cx} cy={-4 + (j % 2) * 8} r={36} fill="#f6f1e6" />)}
      <ellipse cx={0} cy={8} rx={66} ry={40} fill="#f6f1e6" />
      <ellipse cx={74} cy={-6 + b} rx={24} ry={32} fill="#1c1418" />
    </g>
  );
};

const Barca: React.FC<{ x: number; y: number; s?: number; f: number }> = ({ x, y, s = 1, f }) => (
  <g transform={`translate(${x} ${y + Math.sin(f / 12) * 6}) rotate(${Math.sin(f / 15) * 1.5}) scale(${s})`}>
    <line x1={20} y1={-40} x2={20} y2={-460} stroke="#120c0a" strokeWidth={14} />
    <path d="M -360 -60 L 380 -60 Q 340 60 200 80 L -230 80 Q -340 50 -360 -60 Z" fill="#1a110c" />
  </g>
);

const Mar: React.FC<{ f: number; y: number; col: string; amp?: number; seed?: number }> = ({ f, y, col, amp = 14, seed = 1 }) => {
  let d = "M -100 2400";
  for (let x = -100; x <= W + 100; x += 20) d += ` L ${x} ${(y + amp * Math.sin(x / 120 + f * 0.05 + seed) + amp * 0.5 * Math.sin(x / 50 - f * 0.07)).toFixed(1)}`;
  return <path d={`${d} L ${W + 100} 2400 Z`} fill={col} />;
};

const Fondo: React.FC<{ top: string; mid: string; bot: string; id: string }> = ({ top, mid, bot, id }) => (
  <>
    <defs><linearGradient id={id} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor={top} /><stop offset="0.55" stopColor={mid} /><stop offset="0.7" stopColor={bot} /></linearGradient></defs>
    <rect width={W} height={H} fill={`url(#${id})`} />
  </>
);

const PP: Record<string, Pose> = {
  calentar: { ...POSES.pie, head: [12, -296], lElbow: [44, -190], lHand: [84, -168], rElbow: [40, -186], rHand: [80, -162] },
  señalar: { ...POSES.pie, lElbow: [56, -230], lHand: [120, -236] },
  red: { ...POSES.pie, head: [8, -300], lElbow: [60, -280], lHand: [120, -330], rElbow: [50, -270], rHand: [110, -322] },
  sentado: {
    head: [24, -186], neck: [8, -150], hip: [-14, -40], lKnee: [70, -70], lFoot: [120, -4], rKnee: [64, -64], rFoot: [110, -4],
    lElbow: [40, -110], lHand: [80, -92], rElbow: [36, -106], rHand: [76, -88],
  },
  arrodillado: { ...POSES.rezar, head: [24, -230], lElbow: [30, -150], lHand: [20, -178], rElbow: [26, -148], rHand: [16, -176] },
  cayado: { ...POSES.pie, head: [8, -300], lElbow: [40, -210], lHand: [60, -180] },
};

// ================= 1. Lo negué tres veces =================
const S1: Esc = ({ t, f }) => {
  const da = lerp(t, [2.5, 3.1], [0, 1]);
  return (
    <AbsoluteFill>
      <svg width={W} height={H}>
        <Fondo id="f1" top="#05060d" mid="#141a2e" bot="#221d2a" />
        <rect x={0} y={560} width={W} height={760} fill="#100d16" />
        {[0, 1, 2, 3].map((i) => <rect key={i} x={40 + i * 270} y={600} width={150} height={720} fill="#0b0910" />)}
        <rect x={0} y={1320} width={W} height={600} fill="#07060a" />
        <Fogata x={560} y={1330} s={1.3} f={f} />
        <Persona pose={mezcla(PP.calentar, POSES.pie, da)} x={430 - da * 60} y={1330} s={1.15} flip={da > 0.5} color="#020205" />
        {[[760, 0.3], [880, 0.85], [990, 1.35]].map(([x, d], i) => (
          <Persona key={i} pose={PP.señalar} x={x} y={1330} s={0.95} flip color="#120d14"
            opacity={lerp(t, [d, d + 0.35], [0, 1])} />
        ))}
        {[0, 1, 2].map((i) => {
          const k = lerp(t, [0.9 + i * 0.3, 1.2 + i * 0.3], [0, 1]);
          return <text key={i} x={330 + i * 210} y={480} fontFamily={SANS} fontWeight={800} fontSize={150} fill="#a9d4ff" textAnchor="middle"
            opacity={k * lerp(t, [4.6, 5.8], [1, 0.2], false)} transform={`translate(0 ${(1 - k) * 30})`}>✕</text>;
        })}
      </svg>
    </AbsoluteFill>
  );
};

// ================= 2. Gallo / lloré =================
const S2: Esc = ({ t, f }) => {
  const canta = lerp(t, [7.0, 7.15, 7.7], [0, 1, 0], false);
  const llora = lerp(t, [7.8, 8.3], [0, 1]);
  return (
    <AbsoluteFill>
      <svg width={W} height={H}>
        <Fondo id="f2" top="#0a0d22" mid="#3a2c4a" bot="#7a4e5a" />
        <circle cx={300} cy={620} r={170} fill="#e9dcc8" opacity={0.9} />
        <rect x={0} y={760} width={560} height={50} fill="#08060b" />
        <Gallo x={300} y={705} s={1.0} canta={canta} />
        {[0, 1, 2].map((i) => {
          const k = lerp(t, [7.0 + i * 0.15, 7.8 + i * 0.15], [0, 1], false);
          return <path key={i} d={`M ${430 + k * 120} ${480 - k * 40} q ${30 + k * 30} ${60} 0 ${120 + k * 40}`} stroke="#fff" strokeWidth={8}
            fill="none" opacity={(1 - k) * (k > 0 ? 0.8 : 0)} transform={`translate(${i * 30} 0)`} strokeLinecap="round" />;
        })}
        <rect x={0} y={1360} width={W} height={600} fill="#07050a" />
        <Persona pose={mezcla(POSES.pie, PP.arrodillado, llora)} x={620} y={1360} s={1.2} color="#020205" temblor={llora * Math.sin(f * 1.4) * 2} />
        {Array.from({ length: 6 }).map((_, i) => {
          const k = ((t - 8.0 + i * 0.25) % 1.5) / 1.5;
          return t > 8.0 ? <path key={i} d="M 0 0 Q -8 14 0 20 Q 8 14 0 0 Z" fill="#a9d4ff"
            transform={`translate(${650 + (i % 2) * 18} ${1080 + k * 260}) scale(1.6)`} opacity={(1 - k) * 0.9} /> : null;
        })}
      </svg>
    </AbsoluteFill>
  );
};

// ================= 3. Ya no servía para nada (cántaro roto) =================
const S3: Esc = ({ t, f }) => (
  <AbsoluteFill style={{ background: "radial-gradient(circle at 50% 55%, #23202c 0%, #08070b 70%)" }}>
    <svg width={W} height={H}>
      <Lluvia frame={f} n={110} angulo={8} vel={1} opacity={0.3} />
      <Cantaro x={720} y={1110} s={0.95} grieta={lerp(t, [11.7, 12.4], [0, 1])} apertura={lerp(t, [13.55, 14.1], [0, 1])} oro={0} />
      <rect x={0} y={1320} width={W} height={600} fill="#060508" />
      <Persona pose={POSES.abrazado} x={300} y={1322} s={1.45} color="#020205" />
    </svg>
  </AbsoluteFill>
);

// ================= 4. Volví a pescar =================
const S4: Esc = ({ t, f }) => {
  const lanza = lerp(t, [17.2, 17.8], [0, 1]);
  return (
    <AbsoluteFill>
      <svg width={W} height={H}>
        <Fondo id="f4" top="#04060f" mid="#101a33" bot="#1d2a48" />
        <Estrellas frame={f} opacity={0.7} />
        <Mar f={f} y={1180} col="#0b1426" />
        <Barca x={480} y={1200} s={1.05} f={f} />
        <Persona pose={mezcla(POSES.pie, PP.red, lerp(t, [16.6, 17.2], [0, 1]))} x={420} y={1140} s={1.0} color="#020205" />
        <g opacity={lanza}>
          <path d={`M 540 830 Q ${700 + lanza * 120} ${900} ${760 + lanza * 160} ${1180}`} stroke="#c9b48a" strokeWidth={4} fill="none" />
          {Array.from({ length: 6 }).map((_, i) => (
            <line key={i} x1={560 + i * 30} y1={860 + i * 10} x2={720 + lanza * 140 + i * 12} y2={1200} stroke="#c9b48a" strokeWidth={3} opacity={0.6} />
          ))}
          {Array.from({ length: 6 }).map((_, i) => (
            <line key={`h${i}`} x1={580 + i * 22} y1={920 + i * 48} x2={700 + i * 32 + lanza * 100} y2={940 + i * 48} stroke="#c9b48a" strokeWidth={3} opacity={0.5} />
          ))}
        </g>
        <Mar f={f} y={1250} col="#060c19" amp={18} seed={3} />
      </svg>
    </AbsoluteFill>
  );
};

// ================= 5. Una mañana, un fuego en la orilla =================
const S5: Esc = ({ t, f }) => {
  const k = lerp(t, [18.5, 23.3], [0, 1], false);
  const fuego = lerp(t, [21.5, 22.2], [0, 1]);
  const s = lerp(t, [18.5, 23.3], [1.0, 1.22], false);
  return (
    <AbsoluteFill>
      <svg width={W} height={H}>
        <Fondo id="f5" top={mixC([20, 24, 60], [70, 90, 150], k)} mid={mixC([90, 60, 100], [240, 160, 130], k)} bot={mixC([160, 100, 110], [255, 205, 150], k)} />
        <circle cx={760} cy={1120 - k * 90} r={80} fill="#fff1c8" opacity={0.6 + 0.4 * k} />
        <g transform={`translate(600 1300) scale(${s}) translate(-600 -1300)`}>
          <Mar f={f} y={1150} col={mixC([20, 30, 60], [80, 110, 160], k)} amp={10} />
          <Barca x={250} y={1150} s={0.45} f={f} />
          <path d="M -100 1300 Q 500 1240 1200 1280 L 1200 2400 L -100 2400 Z" fill="#c9a77e" />
          <path d="M -100 1380 Q 500 1330 1200 1370 L 1200 2400 L -100 2400 Z" fill="#8a6a4e" />
          <Fogata x={620} y={1320} s={1.0} f={f} k={fuego} />
        </g>
        <Chispas frame={f} n={30} opacity={fuego * 0.6} seed="s5" cy={1100} area={0.4} />
      </svg>
    </AbsoluteFill>
  );
};

// ================= 6-7. Era Él / no me reclamó nada =================
const S6: Esc = ({ t, f }) => {
  const aparece = lerp(t, [23.5, 24.3], [0, 1]);
  const pedroEntra = lerp(t, [25.4, 27.0], [0, 1]);
  return (
    <AbsoluteFill>
      <svg width={W} height={H}>
        <Fondo id="f6" top="#4a6aa6" mid="#f0a98a" bot="#ffd3a0" />
        <Mar f={f} y={1150} col="#5c7fb0" amp={10} />
        <path d="M -100 1300 Q 500 1240 1200 1280 L 1200 2400 L -100 2400 Z" fill="#c9a77e" />
        <path d="M -100 1380 Q 500 1330 1200 1370 L 1200 2400 L -100 2400 Z" fill="#8a6a4e" />
        <Fogata x={540} y={1340} s={1.0} f={f} />
        <FiguraLuz id="j6" x={760} y={1340} s={0.75} opacity={aparece} brillo={0.6 + 0.4 * aparece} />
        <Persona pose={pedroEntra < 1 ? caminar(POSES.pie, f / 5, pedroEntra > 0 ? 0.7 : 0) : PP.sentado}
          x={-80 + pedroEntra * 400} y={1345} s={1.0} color="#1a1014" opacity={lerp(t, [25.3, 25.6], [0, 1])} />
      </svg>
    </AbsoluteFill>
  );
};

// ================= 8. ¿Pedro, me amas? =================
const S8: Esc = ({ t, f }) => (
  <AbsoluteFill>
    <svg width={W} height={H}>
      <Fondo id="f8" top="#3a4f86" mid="#e89a80" bot="#ffcf9a" />
      <Mar f={f} y={1150} col="#5c7fb0" amp={10} />
      <path d="M -100 1300 Q 500 1240 1200 1280 L 1200 2400 L -100 2400 Z" fill="#c9a77e" />
      <path d="M -100 1380 Q 500 1330 1200 1370 L 1200 2400 L -100 2400 Z" fill="#8a6a4e" />
      <Fogata x={540} y={1340} s={1.0} f={f} />
      <g transform="translate(1520 0) scale(-1 1)">
        <FiguraLuz id="j8" x={760} y={1340} s={0.75} brazo={lerp(t, [29.2, 30.0], [0, 0.35])} />
      </g>
      <Persona pose={PP.sentado} x={320} y={1345} s={1.0} color="#1a1014" />
    </svg>
    <Grande t={t} desde={29.15} hasta={31.7} lineas={["«Pedro,", "¿me amas?»"]} y={330} size={160} color="#fff3d0" />
  </AbsoluteFill>
);

// ================= 9. Tres veces: una por cada vez que lo negué =================
const S9: Esc = ({ t, f }) => (
  <AbsoluteFill style={{ background: "radial-gradient(circle at 50% 45%, #2b2236 0%, #0a080e 70%)" }}>
    <svg width={W} height={H}>
      <Chispas frame={f} n={30} opacity={0.5} seed="s9" />
      {[0, 1, 2].map((i) => {
        const x = 230 + i * 310;
        const aparece = lerp(t, [31.9 + i * 0.45, 32.2 + i * 0.45], [0, 1]);
        const cambia = lerp(t, [33.4 + i * 0.65, 33.8 + i * 0.65], [0, 1]);
        return (
          <g key={i} transform={`translate(${x} 900)`} opacity={aparece}>
            <text y={60} fontFamily={SANS} fontWeight={800} fontSize={200} fill="#a9d4ff" textAnchor="middle" opacity={1 - cambia}>✕</text>
            <g transform={`scale(${0.2 + 0.8 * cambia})`} opacity={cambia} style={{ filter: "drop-shadow(0 0 20px #ffcf6b)" }}>
              <path d="M 0 70 C -20 50 -100 10 -100 -45 C -100 -85 -60 -105 -32 -97 C -16 -92 -5 -80 0 -68 C 5 -80 16 -92 32 -97 C 60 -105 100 -85 100 -45 C 100 10 20 50 0 70 Z" fill="#ffcf6b" />
            </g>
          </g>
        );
      })}
    </svg>
  </AbsoluteFill>
);

// ================= 10. Tú sabes que te amo =================
const S10: Esc = ({ t, f }) => {
  const amo = lerp(t, [39.0, 39.6], [0, 1]);
  return (
    <AbsoluteFill>
      <svg width={W} height={H}>
        <Fondo id="f10" top="#4a6aa6" mid="#f2b08a" bot="#ffd9a6" />
        <Mar f={f} y={1150} col="#6a8cbc" amp={8} />
        <path d="M -100 1300 Q 500 1240 1200 1280 L 1200 2400 L -100 2400 Z" fill="#c9a77e" />
        <path d="M -100 1380 Q 500 1330 1200 1370 L 1200 2400 L -100 2400 Z" fill="#8a6a4e" />
        <Fogata x={260} y={1340} s={0.9} f={f} />
        <circle cx={600} cy={1090} r={200 + amo * 120} fill="#ffe2a0" opacity={amo * 0.35} />
        <g transform="translate(1440 0) scale(-1 1)">
          <FiguraLuz id="j10" x={720} y={1345} s={0.85} brazo={0.55} brillo={0.8 + amo * 0.4} />
        </g>
        <Persona pose={PP.arrodillado} x={540} y={1345} s={1.15} color="#1a1014" />
        <path d="M 0 22 C -8 16 -30 4 -30 -12 C -30 -24 -18 -30 -10 -28 C -5 -26 -2 -22 0 -18 C 2 -22 5 -26 10 -28 C 18 -30 30 -24 30 -12 C 30 4 8 16 0 22 Z"
          fill="#ffcf6b" transform={`translate(570 1150) scale(${0.6 + amo * 0.9})`} opacity={amo} style={{ filter: "drop-shadow(0 0 12px #ffcf6b)" }} />
      </svg>
    </AbsoluteFill>
  );
};

// ================= 11. Apacienta mis ovejas =================
const S11: Esc = ({ t, f }) => (
  <AbsoluteFill>
    <svg width={W} height={H}>
      <Fondo id="f11" top="#6f9ed6" mid="#bcd5e8" bot="#f6e2bd" />
      <circle cx={820} cy={560} r={90} fill="#fff6d8" />
      <path d="M -100 1150 Q 400 1040 1200 1120 L 1200 2400 L -100 2400 Z" fill="#8fae6e" />
      <path d="M -100 1300 Q 500 1230 1200 1290 L 1200 2400 L -100 2400 Z" fill="#5f8448" />
      {[[620, 1200, 0.55], [820, 1180, 0.5], [720, 1290, 0.7], [930, 1300, 0.65], [520, 1330, 0.75]].map(([x, y, s], i) => (
        <Oveja key={i} x={x} y={y} s={s} f={f} i={i} o={lerp(t, [41.2 + i * 0.18, 41.6 + i * 0.18], [0, 1])} />
      ))}
      <Persona pose={PP.cayado} x={300} y={1350} s={1.15} color="#1c1418" />
      <path d="M 370 1350 L 370 1010 Q 370 950 410 960 Q 440 970 430 1010" stroke="#4a2e1a" strokeWidth={12} fill="none" strokeLinecap="round" />
    </svg>
  </AbsoluteFill>
);

// ================= 12. No me descartó (cántaro reparado con oro) =================
const S12: Esc = ({ t, f }) => (
  <AbsoluteFill style={{ background: "radial-gradient(circle at 50% 50%, #3a2a24 0%, #0c0807 70%)" }}>
    <svg width={W} height={H}>
      <Chispas frame={f} n={40} opacity={lerp(t, [45.3, 46.0], [0.2, 1])} seed="s12" />
      <Cantaro x={540} y={960} s={1.35 + 0.03 * Math.sin(f / 10)} grieta={1} apertura={lerp(t, [43.5, 44.3, 45.0], [1, 1, 0])}
        oro={lerp(t, [45.2, 46.2], [0, 1])} brillo={lerp(t, [45.6, 46.6], [0, 1])} />
    </svg>
  </AbsoluteFill>
);

// ================= 13. Él no ha terminado contigo + AMÉN + firma =================
const S13: Esc = ({ t, f }) => {
  const k = lerp(t, [47.3, 55], [0, 1], false);
  const px = 380 + lerp(t, [47.5, 57], [0, 120], false);
  return (
    <AbsoluteFill>
      <svg width={W} height={H}>
        <defs><radialGradient id="sol13"><stop offset="0" stopColor="#fffbe8" /><stop offset="0.25" stopColor="#ffe9a8" stopOpacity="0.9" /><stop offset="1" stopColor="#ffb56b" stopOpacity="0" /></radialGradient></defs>
        <Fondo id="f13" top={mixC([50, 40, 90], [110, 150, 210], k)} mid={mixC([220, 110, 110], [255, 190, 150], k)} bot={mixC([255, 160, 90], [255, 228, 165], k)} />
        <circle cx={700} cy={lerp(t, [47.3, 55], [1400, 1120], false)} r={520} fill="url(#sol13)" />
        <circle cx={700} cy={lerp(t, [47.3, 55], [1400, 1120], false)} r={95} fill="#fffbea" />
        <path d="M -100 1360 Q 540 1290 1200 1360 L 1200 2400 L -100 2400 Z" fill="#2a1830" />
        <g transform={`translate(${px + 170} 0)`}><FiguraLuz id="j13" x={0} y={1352} s={0.62} /></g>
        <Persona pose={caminar(POSES.pieMira, f / 4, 0.5)} x={px} y={1348} s={0.95} color="#1c0f22" />
      </svg>
      <Chispas2 f={f} />
      <Grande t={t} desde={49.65} hasta={52.9} lineas={["Él no ha terminado", "contigo."]} y={360} size={118} />
      <Grande t={t} desde={53.0} hasta={57.6} lineas={["Juan 21:15-17"]} y={400} size={90} />
      <div style={{ position: "absolute", top: 1560, width: W, textAlign: "center", color: "#fff",
        opacity: Math.min(lerp(t, [55.3, 56.0], [0, 1]), lerp(t, [56.9, 57.5], [1, 0], false)) }}>
        <div style={{ width: lerp(t, [55.3, 56.2], [0, 220]), height: 3, background: "#ffd98a", margin: "0 auto 26px" }} />
        <div style={{ fontFamily: SERIF, fontStyle: "italic", fontWeight: 600, fontSize: 92, textShadow: "0 4px 24px rgba(0,0,0,0.6)" }}>Misión Esperanza</div>
        <div style={{ fontFamily: SANS, fontWeight: 800, fontSize: 44, marginTop: 14, letterSpacing: 1, color: "#ffe2a0", textShadow: "0 3px 16px rgba(0,0,0,0.6)" }}>@lamisiondelroto</div>
      </div>
      <AbsoluteFill style={{ background: "#000", opacity: lerp(t, [56.9, 57.5], [0, 1], false) }} />
    </AbsoluteFill>
  );
};
const Chispas2: React.FC<{ f: number }> = ({ f }) => (
  <svg width={W} height={H} style={{ position: "absolute" }}><Chispas frame={f} n={45} opacity={0.7} seed="s13" /></svg>
);

const ESCENAS: [number, number, Esc][] = [
  [0, 5.95, S1],
  [5.95, 9.9, S2],
  [9.9, 15.1, S3],
  [15.1, 18.5, S4],
  [18.5, 23.3, S5],
  [23.3, 28.9, S6],
  [28.9, 31.75, S8],
  [31.75, 36.35, S9],
  [36.35, 40.15, S10],
  [40.15, 43.45, S11],
  [43.45, 47.35, S12],
  [47.35, 57.5, S13],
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
      <Subtitulos t={t} />
      <div style={{ position: "absolute", top: 190, width: W, textAlign: "center", fontFamily: SERIF, fontStyle: "italic",
        fontWeight: 600, fontSize: 44, color: "#fff", opacity: 0.6 * lerp(t, [0.2, 0.8, 49.0, 49.5], [0, 1, 1, 0], false),
        textShadow: "0 2px 14px rgba(0,0,0,0.7)" }}>Misión Esperanza</div>
    </AbsoluteFill>
  );
};

export const DURACION_FRAMES = Math.round(DURACION * FPS);
