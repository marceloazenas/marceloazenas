import React from "react";
import { random } from "remotion";
import { Pose, POSES, mezcla } from "./parts";

// ---------- Poses nuevas ----------
const base = POSES.pie;
export const P: Record<string, Pose> = {
  correrA: {
    head: [34, -286], neck: [22, -252], hip: [0, -148], lKnee: [52, -92], lFoot: [36, -4], rKnee: [-28, -82], rFoot: [-76, -34],
    lElbow: [-14, -200], lHand: [16, -168], rElbow: [52, -212], rHand: [84, -240],
  },
  empujar: {
    head: [74, -258], neck: [52, -230], hip: [0, -140], lKnee: [-14, -70], lFoot: [-70, 0], rKnee: [30, -76], rFoot: [12, 0],
    lElbow: [96, -226], lHand: [138, -234], rElbow: [92, -214], rHand: [134, -218],
  },
  sostener: { ...base, head: [10, -300], lElbow: [34, -200], lHand: [74, -218], rElbow: [30, -196], rHand: [70, -212] },
  abrazarOrbe: { ...base, head: [16, -294], lElbow: [36, -192], lHand: [34, -232], rElbow: [32, -188], rHand: [28, -228] },
  descanso: {
    head: [-24, -168], neck: [-30, -128], hip: [0, -22], lKnee: [70, -42], lFoot: [142, -6], rKnee: [64, -62], rFoot: [122, -6],
    lElbow: [2, -62], lHand: [44, -42], rElbow: [-8, -64], rHand: [34, -46],
  },
  brazosArriba: { ...base, head: [2, -306], lElbow: [42, -332], lHand: [74, -404], rElbow: [-38, -332], rHand: [-70, -404] },
  tirar: {
    head: [-44, -266], neck: [-32, -232], hip: [-12, -130], lKnee: [30, -70], lFoot: [42, 0], rKnee: [10, -64], rFoot: [-30, 0],
    lElbow: [30, -150], lHand: [74, -112], rElbow: [26, -144], rHand: [70, -106],
  },
};
// correr: mezcla la pose con su espejo (piernas y brazos cambiados)
const espejo = (p: Pose): Pose => ({
  ...p, lKnee: p.rKnee, lFoot: p.rFoot, rKnee: p.lKnee, rFoot: p.lFoot, lElbow: p.rElbow, lHand: p.rHand, rElbow: p.lElbow, rHand: p.lHand,
});
export const correr = (fase: number) => mezcla(P.correrA, espejo(P.correrA), (Math.sin(fase) + 1) / 2);

// ---------- Orbe de luz ----------
export const Orbe: React.FC<{ x: number; y: number; r?: number; o?: number; id: string; pulso?: number }> = ({ x, y, r = 40, o = 1, id, pulso = 0 }) => (
  <g opacity={o}>
    <defs>
      <radialGradient id={`orb${id}`}><stop offset="0" stopColor="#fff" /><stop offset="0.35" stopColor="#ffe9a8" /><stop offset="1" stopColor="#ffb85c" stopOpacity="0" /></radialGradient>
    </defs>
    <circle cx={x} cy={y} r={r * (4 + pulso)} fill={`url(#orb${id})`} opacity={0.45} />
    <circle cx={x} cy={y} r={r * 1.6} fill={`url(#orb${id})`} />
    <circle cx={x} cy={y} r={r * 0.55} fill="#fffdf2" />
  </g>
);

// ---------- Biblia abierta ----------
export const Biblia: React.FC<{ x: number; y: number; s?: number; f: number; luz?: number }> = ({ x, y, s = 1, f, luz = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <defs>
      <radialGradient id="bibG"><stop offset="0" stopColor="#fff6d8" stopOpacity="0.95" /><stop offset="1" stopColor="#ffc46b" stopOpacity="0" /></radialGradient>
    </defs>
    <g opacity={luz}>
      {Array.from({ length: 14 }).map((_, i) => {
        const a = (i / 14) * Math.PI - Math.PI + Math.sin(f / 40 + i) * 0.04;
        const l = 900 + random(`ray${i}`) * 400;
        return <polygon key={i} points={`0,-60 ${Math.cos(a - 0.05) * l},${Math.sin(a - 0.05) * l - 60} ${Math.cos(a + 0.05) * l},${Math.sin(a + 0.05) * l - 60}`}
          fill="#ffe7a8" opacity={0.16 + 0.08 * Math.sin(f / 9 + i)} />;
      })}
      <circle cx={0} cy={-60} r={420} fill="url(#bibG)" />
    </g>
    {/* tapas */}
    <path d="M -330 30 Q -170 -10 0 40 Q 170 -10 330 30 L 340 70 Q 170 30 0 80 Q -170 30 -340 70 Z" fill="#3b1d14" />
    {/* páginas */}
    <path d="M -310 20 Q -160 -40 -8 10 L -8 -170 Q -160 -220 -310 -160 Z" fill="#fbf1dc" />
    <path d="M 310 20 Q 160 -40 8 10 L 8 -170 Q 160 -220 310 -160 Z" fill="#f4e6c6" />
    {Array.from({ length: 9 }).map((_, i) => (
      <g key={i} stroke="#b8a27c" strokeWidth={5} strokeLinecap="round" opacity={0.7}>
        <line x1={-280} y1={-150 + i * 18 + 4} x2={-40} y2={-160 + i * 18 + 22} />
        <line x1={40} y1={-160 + i * 18 + 22} x2={280} y2={-150 + i * 18 + 4} />
      </g>
    ))}
    <path d="M 0 10 L 0 140" stroke="#a3271f" strokeWidth={10} />
  </g>
);

// ---------- Corazón con kintsugi ----------
export const CORAZON = "M 0 170 C -40 120 -250 20 -250 -110 C -250 -210 -150 -260 -80 -240 C -40 -228 -12 -200 0 -170 C 12 -200 40 -228 80 -240 C 150 -260 250 -210 250 -110 C 250 20 40 120 0 170 Z";
export const GRIETAS = [
  "M 0 -170 L -22 -120 L 18 -70 L -14 -20 L 26 30 L -10 80 L 0 170",
  "M -14 -20 L -80 -10 L -130 -50 L -190 -40",
  "M 18 -70 L 80 -90 L 140 -60",
  "M 26 30 L 90 60 L 120 40",
];
export const Corazon: React.FC<{ x: number; y: number; s?: number; oro: number; brillo: number; apertura: number }> = ({ x, y, s = 1, oro, brillo, apertura }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <defs>
      <radialGradient id="corG"><stop offset="0" stopColor="#ffe3a0" stopOpacity="0.9" /><stop offset="1" stopColor="#ffb35c" stopOpacity="0" /></radialGradient>
    </defs>
    <circle cx={0} cy={-30} r={430} fill="url(#corG)" opacity={brillo} />
    {/* dos mitades separadas por la grieta principal */}
    <clipPath id="izq"><path d={`M -400 -400 L 0 -400 ${GRIETAS[0].replace("M 0 -170", "L 0 -170")} L 0 400 L -400 400 Z`} /></clipPath>
    <clipPath id="der"><path d={`M 400 -400 L 0 -400 ${GRIETAS[0].replace("M 0 -170", "L 0 -170")} L 0 400 L 400 400 Z`} /></clipPath>
    <g clipPath="url(#izq)" transform={`translate(${-apertura * 30} 0) rotate(${-apertura * 4})`}>
      <path d={CORAZON} fill="#6b2a3a" stroke="#2a0f18" strokeWidth={8} />
    </g>
    <g clipPath="url(#der)" transform={`translate(${apertura * 30} 0) rotate(${apertura * 4})`}>
      <path d={CORAZON} fill="#7a3144" stroke="#2a0f18" strokeWidth={8} />
    </g>
    {GRIETAS.map((d, i) => (
      <g key={i}>
        <path d={d} fill="none" stroke="#1a070d" strokeWidth={10} strokeLinejoin="round" opacity={1 - oro} />
        <path d={d} fill="none" stroke="#ffd36e" strokeWidth={14} strokeLinejoin="round" strokeLinecap="round"
          pathLength={1} strokeDasharray={1} strokeDashoffset={1 - oro} />
        <path d={d} fill="none" stroke="#fff6d4" strokeWidth={4} strokeLinejoin="round" strokeLinecap="round"
          pathLength={1} strokeDasharray={1} strokeDashoffset={1 - oro} />
      </g>
    ))}
  </g>
);

// ---------- Reloj ----------
export const Reloj: React.FC<{ x: number; y: number; s?: number; min: number; hora: number; brillo?: number }> = ({ x, y, s = 1, min, hora, brillo = 0 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <circle r={330 + brillo * 40} fill="#ffd98a" opacity={0.25 * brillo} />
    <circle r={300} fill="#f8efd9" stroke="#2b1c14" strokeWidth={22} />
    {Array.from({ length: 12 }).map((_, i) => (
      <line key={i} x1={0} y1={-250} x2={0} y2={i % 3 === 0 ? -205 : -225} stroke="#2b1c14" strokeWidth={i % 3 === 0 ? 14 : 8}
        transform={`rotate(${i * 30})`} strokeLinecap="round" />
    ))}
    <line x1={0} y1={20} x2={0} y2={-150} stroke="#2b1c14" strokeWidth={22} strokeLinecap="round" transform={`rotate(${hora})`} />
    <line x1={0} y1={30} x2={0} y2={-225} stroke="#b8862b" strokeWidth={12} strokeLinecap="round" transform={`rotate(${min})`} />
    <circle r={18} fill="#2b1c14" />
  </g>
);

// ---------- Reloj de arena ----------
export const RelojArena: React.FC<{ x: number; y: number; s?: number; k: number; f: number }> = ({ x, y, s = 1, k, f }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <rect x={-120} y={-230} width={240} height={22} rx={8} fill="#5a3a22" />
    <rect x={-120} y={208} width={240} height={22} rx={8} fill="#5a3a22" />
    <path d="M -95 -208 L 95 -208 L 12 0 L 95 208 L -95 208 L -12 0 Z" fill="#dfe8f2" opacity={0.25} stroke="#e8eef5" strokeWidth={5} />
    <path d={`M ${-95 * (1 - k)} ${-208 + 208 * k} L ${95 * (1 - k)} ${-208 + 208 * k} L 10 -4 L -10 -4 Z`} fill="#ffcf6b" />
    <path d={`M -95 208 L 95 208 L ${95 - 60 * k} ${208 - 120 * k} L ${-95 + 60 * k} ${208 - 120 * k} Z`} fill="#ffcf6b" />
    {k < 0.98 ? <line x1={0} y1={0} x2={0} y2={208 - 120 * k} stroke="#ffcf6b" strokeWidth={5} strokeDasharray="10 8" strokeDashoffset={-f * 3} /> : null}
  </g>
);

// ---------- Árbol / raíces (fractal) ----------
type Rama = { x1: number; y1: number; x2: number; y2: number; w: number; d: number };
const ramas = (seed: string, dir: 1 | -1, prof: number) => {
  const out: Rama[] = [];
  const go = (x: number, y: number, a: number, l: number, w: number, d: number, id: string) => {
    const x2 = x + Math.cos(a) * l, y2 = y + Math.sin(a) * l * dir;
    out.push({ x1: x, y1: y, x2, y2, w, d });
    if (d >= prof) return;
    const n = 2 + (random(`${seed}${id}n`) > 0.6 ? 1 : 0);
    for (let i = 0; i < n; i++) {
      const da = (i - (n - 1) / 2) * (0.5 + random(`${seed}${id}${i}a`) * 0.3);
      go(x2, y2, a + da, l * (0.68 + random(`${seed}${id}${i}l`) * 0.12), w * 0.66, d + 1, `${id}${i}`);
    }
  };
  go(0, 0, -Math.PI / 2, 1, 1, 0, "r");
  return out;
};
const CACHE: Record<string, Rama[]> = {};
export const Arbol: React.FC<{ x: number; y: number; alto: number; k: number; color?: string; hojas?: number; raiz?: boolean; seed?: string; grosor?: number; glow?: boolean }> = ({
  x, y, alto, k, color = "#2a1a14", hojas = 1, raiz = false, seed = "a", grosor = 46, glow = false,
}) => {
  const key = `${seed}${raiz}`;
  const rs = (CACHE[key] = CACHE[key] || ramas(seed, raiz ? -1 : 1, 6));
  const L = alto / 2.6;
  return (
    <g transform={`translate(${x} ${y})`}>
      {rs.map((r, i) => {
        const e = Math.max(0, Math.min(1, k * 7 - r.d));
        if (e <= 0) return null;
        const X2 = r.x1 + (r.x2 - r.x1) * e, Y2 = r.y1 + (r.y2 - r.y1) * e;
        return <line key={i} x1={r.x1 * L} y1={r.y1 * L} x2={X2 * L} y2={Y2 * L} stroke={color} strokeWidth={Math.max(3, grosor * r.w)}
          strokeLinecap="round" style={glow ? { filter: "drop-shadow(0 0 10px #ffd36e)" } : undefined} />;
      })}
      {!raiz && hojas > 0
        ? rs.filter((r) => r.d >= 5).map((r, i) => (
          <circle key={`h${i}`} cx={r.x2 * L} cy={r.y2 * L} r={18 + random(`hj${seed}${i}`) * 26} fill={glow ? "#ffd36e" : "#2f5a3a"}
            opacity={hojas * Math.max(0, Math.min(1, k * 7 - 6)) * (glow ? 0.75 : 0.9)} />
        ))
        : null}
    </g>
  );
};

// ---------- Puerta ----------
export const Puerta: React.FC<{ x: number; y: number; s?: number; abre: number; oscura?: boolean; id: string }> = ({ x, y, s = 1, abre, oscura, id }) => {
  const w = 180, h = 340;
  const panel = w * Math.cos((abre * Math.PI) / 2.2);
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <defs>
        <linearGradient id={`pl${id}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#fff6d6" /><stop offset="1" stopColor="#ffc35e" />
        </linearGradient>
      </defs>
      {!oscura ? <polygon points={`${-w / 2},0 ${w / 2},0 ${w * 1.4},${160} ${-w * 1.4},${160}`} fill="#ffd98a" opacity={0.35 * abre} /> : null}
      <rect x={-w / 2 - 16} y={-h - 16} width={w + 32} height={h + 16} fill="#1d1420" />
      <rect x={-w / 2} y={-h} width={w} height={h} fill={oscura ? "#0b0710" : `url(#pl${id})`} />
      <rect x={-w / 2} y={-h} width={Math.max(4, panel)} height={h} fill={oscura ? "#3a2433" : "#6b4630"} stroke="#24161a" strokeWidth={4} />
      {panel > 30 ? <circle cx={-w / 2 + panel - 22} cy={-h / 2} r={8} fill="#d7b46a" /> : null}
    </g>
  );
};

// ---------- Paloma ----------
export const Paloma: React.FC<{ x: number; y: number; s?: number; f: number }> = ({ x, y, s = 1, f }) => {
  const a = Math.sin(f / 3) * 40;
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <ellipse cx={0} cy={0} rx={46} ry={20} fill="#fffaf0" />
      <circle cx={42} cy={-10} r={15} fill="#fffaf0" />
      <path d="M 55 -10 L 72 -6 L 55 -2 Z" fill="#e8a84a" />
      <path d={`M -10 -6 Q -30 ${-50 - a} -80 ${-30 - a * 1.4} Q -40 -10 -10 0 Z`} fill="#fffaf0" />
      <path d="M -40 0 L -80 -12 L -76 12 Z" fill="#fffaf0" />
    </g>
  );
};

// ---------- Llama ----------
export const Llama: React.FC<{ x: number; y: number; s: number; f: number }> = ({ x, y, s, f }) => {
  const w = Math.sin(f / 2.5) * 6;
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <circle cx={0} cy={-40} r={90} fill="#ffc35e" opacity={0.25} />
      <path d={`M 0 0 C -40 0 -46 -40 -26 -70 C -14 -90 ${-6 + w} -110 ${w} -140 C ${12 + w} -110 30 -96 36 -70 C 50 -36 34 0 0 0 Z`} fill="#ff9a3c" />
      <path d={`M 0 0 C -20 0 -24 -24 -12 -44 C -4 -58 ${w / 2} -70 ${w / 2} -84 C ${8 + w / 2} -66 18 -54 20 -40 C 26 -18 16 0 0 0 Z`} fill="#fff1b8" />
    </g>
  );
};
