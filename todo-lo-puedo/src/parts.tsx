import React from "react";
import { interpolate, random, Easing } from "remotion";

export const W = 1080;
export const H = 1920;

export const lerp = (t: number, a: number[], b: number[], ease = true) =>
  interpolate(t, a, b, {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: ease ? Easing.inOut(Easing.cubic) : undefined,
  });

// ---------- Poses (articulaciones; pies en y=0, mirando a la derecha) ----------
export type Pose = Record<
  "head" | "neck" | "hip" | "lKnee" | "lFoot" | "rKnee" | "rFoot" | "lElbow" | "lHand" | "rElbow" | "rHand",
  [number, number]
>;

export const POSES: Record<string, Pose> = {
  rezar: {
    head: [22, -232], neck: [6, -196], hip: [-18, -102], lKnee: [8, -12], lFoot: [-92, 0],
    rKnee: [18, -10], rFoot: [-80, 0], lElbow: [38, -150], lHand: [52, -196], rElbow: [42, -152], rHand: [56, -198],
  },
  alcanzar: {
    head: [26, -236], neck: [8, -198], hip: [-18, -102], lKnee: [8, -12], lFoot: [-92, 0],
    rKnee: [18, -10], rFoot: [-80, 0], lElbow: [36, -150], lHand: [50, -190], rElbow: [60, -238], rHand: [110, -292],
  },
  abrazado: {
    head: [30, -128], neck: [2, -126], hip: [-40, -24], lKnee: [40, -102], lFoot: [66, -4],
    rKnee: [34, -96], rFoot: [56, -4], lElbow: [8, -66], lHand: [48, -82], rElbow: [14, -72], rHand: [44, -88],
  },
  banco: {
    head: [62, -186], neck: [30, -206], hip: [-14, -122], lKnee: [58, -124], lFoot: [62, -4],
    rKnee: [54, -118], rFoot: [52, -4], lElbow: [62, -132], lHand: [74, -172], rElbow: [56, -128], rHand: [68, -168],
  },
  bancoAlza: {
    head: [26, -262], neck: [10, -226], hip: [-14, -122], lKnee: [58, -124], lFoot: [62, -4],
    rKnee: [54, -118], rFoot: [52, -4], lElbow: [34, -150], lHand: [62, -132], rElbow: [30, -152], rHand: [58, -136],
  },
  pie: {
    head: [4, -300], neck: [0, -262], hip: [0, -150], lKnee: [6, -76], lFoot: [2, 0],
    rKnee: [-6, -76], rFoot: [-8, 0], lElbow: [12, -196], lHand: [14, -140], rElbow: [-10, -196], rHand: [-12, -140],
  },
  pieMira: {
    head: [10, -302], neck: [2, -264], hip: [0, -150], lKnee: [6, -76], lFoot: [2, 0],
    rKnee: [-6, -76], rFoot: [-8, 0], lElbow: [22, -200], lHand: [30, -146], rElbow: [-6, -198], rHand: [-4, -142],
  },
};

export const mezcla = (a: Pose, b: Pose, t: number): Pose => {
  const o = {} as Pose;
  (Object.keys(a) as (keyof Pose)[]).forEach((k) => {
    o[k] = [a[k][0] + (b[k][0] - a[k][0]) * t, a[k][1] + (b[k][1] - a[k][1]) * t];
  });
  return o;
};

export const caminar = (base: Pose, fase: number, amp = 1): Pose => {
  const s = Math.sin(fase) * amp;
  const p = { ...base };
  p.lFoot = [base.lFoot[0] + 34 * s, base.lFoot[1] - Math.max(0, s) * 10];
  p.rFoot = [base.rFoot[0] - 34 * s, base.rFoot[1] - Math.max(0, -s) * 10];
  p.lKnee = [base.lKnee[0] + 20 * s, base.lKnee[1]];
  p.rKnee = [base.rKnee[0] - 20 * s, base.rKnee[1]];
  p.lHand = [base.lHand[0] - 20 * s, base.lHand[1]];
  p.rHand = [base.rHand[0] + 20 * s, base.rHand[1]];
  return p;
};

export const Persona: React.FC<{
  pose: Pose; x: number; y: number; s?: number; color?: string; flip?: boolean; opacity?: number; temblor?: number;
}> = ({ pose: p, x, y, s = 1, color = "#05070d", flip, opacity = 1, temblor = 0 }) => {
  const L = (a: [number, number], b: [number, number], c: [number, number], w: number) => (
    <path d={`M ${a[0]} ${a[1]} L ${b[0]} ${b[1]} L ${c[0]} ${c[1]}`} stroke={color} strokeWidth={w}
      strokeLinecap="round" strokeLinejoin="round" fill="none" />
  );
  const hx = (p.head[0] - p.neck[0]) * 0.25;
  return (
    <g transform={`translate(${x + temblor} ${y}) scale(${flip ? -s : s} ${s})`} opacity={opacity}>
      {L(p.hip, p.rKnee, p.rFoot, 30)}
      {L(p.neck, p.rElbow, p.rHand, 22)}
      <path d={`M ${p.neck[0]} ${p.neck[1] + 8} L ${p.hip[0]} ${p.hip[1]}`} stroke={color} strokeWidth={56} strokeLinecap="round" />
      {L(p.hip, p.lKnee, p.lFoot, 32)}
      {L(p.neck, p.lElbow, p.lHand, 23)}
      <circle cx={p.head[0]} cy={p.head[1]} r={30} fill={color} />
      <path d={`M ${p.neck[0]} ${p.neck[1]} L ${p.head[0] - hx} ${p.head[1] + 10}`} stroke={color} strokeWidth={22} strokeLinecap="round" />
    </g>
  );
};

// ---------- Figura de luz ----------
export const FiguraLuz: React.FC<{
  x: number; y: number; s?: number; opacity?: number; brazo?: number; brillo?: number; id: string;
}> = ({ x, y, s = 1, opacity = 1, brazo = 0, brillo = 1, id }) => {
  // brazo 0 = caído, 1 = extendido hacia la derecha-abajo (mano en el hombro)
  const hand: [number, number] = [36 + 120 * brazo, -150 - 130 * brazo];
  const elbow: [number, number] = [50 + 50 * brazo, -230 - 50 * brazo];
  const cuerpo = (
    <>
      <path d="M -52 -372 Q -88 -180 -132 0 L 132 0 Q 88 -180 52 -372 Q 0 -392 -52 -372 Z" />
      <circle cx={0} cy={-418} r={44} />
      <path d={`M 40 -360 L ${elbow[0]} ${elbow[1]} L ${hand[0]} ${hand[1]}`} strokeWidth={30} strokeLinecap="round"
        strokeLinejoin="round" fill="none" stroke={`url(#luzG${id})`} />
    </>
  );
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`} opacity={opacity}>
      <defs>
        <radialGradient id={`luzG${id}`} cx="50%" cy="35%" r="70%">
          <stop offset="0%" stopColor="#ffffff" />
          <stop offset="55%" stopColor="#fff1c4" />
          <stop offset="100%" stopColor="#ffc76a" />
        </radialGradient>
        <filter id={`blur${id}`} x="-200%" y="-200%" width="500%" height="500%">
          <feGaussianBlur stdDeviation={40} />
        </filter>
      </defs>
      <ellipse cx={0} cy={-260} rx={340} ry={420} fill="#ffd98a" opacity={0.22 * brillo} filter={`url(#blur${id})`} />
      <g fill="#ffe3a3" stroke="#ffe3a3" filter={`url(#blur${id})`} opacity={0.9 * brillo}>{cuerpo}</g>
      <g fill={`url(#luzG${id})`}>{cuerpo}</g>
    </g>
  );
};

// ---------- Lluvia / partículas ----------
export const Lluvia: React.FC<{
  frame: number; n?: number; angulo?: number; vel?: number; color?: string; opacity?: number; largo?: number; seed?: string;
}> = ({ frame, n = 140, angulo = 12, vel = 1, color = "#9fb4d9", opacity = 0.5, largo = 70, seed = "r" }) => {
  const dx = Math.tan((angulo * Math.PI) / 180);
  return (
    <g opacity={opacity}>
      {Array.from({ length: n }).map((_, i) => {
        const x0 = random(`${seed}x${i}`) * (W + 400) - 200;
        const sp = (38 + random(`${seed}s${i}`) * 30) * vel;
        const y = ((random(`${seed}y${i}`) * (H + 200) + frame * sp) % (H + 200)) - 100;
        const x = x0 - (y + 100) * dx;
        const l = largo * (0.6 + random(`${seed}l${i}`) * 0.8);
        return <line key={i} x1={x} y1={y} x2={x + l * dx} y2={y - l} stroke={color} strokeWidth={2.5} strokeLinecap="round" />;
      })}
    </g>
  );
};

export const Chispas: React.FC<{ frame: number; n?: number; opacity?: number; seed?: string; cx?: number; cy?: number; area?: number }> = ({
  frame, n = 70, opacity = 1, seed = "p", cx = W / 2, cy = H / 2, area = 1,
}) => (
  <g opacity={opacity}>
    {Array.from({ length: n }).map((_, i) => {
      const sp = 1.2 + random(`${seed}v${i}`) * 2.8;
      const x = cx + (random(`${seed}x${i}`) - 0.5) * W * 1.3 * area + Math.sin(frame / 25 + i) * 18;
      const y = cy + H * 0.6 * area - ((random(`${seed}y${i}`) * H * 1.2 * area + frame * sp) % (H * 1.2 * area));
      const r = 2 + random(`${seed}r${i}`) * 5;
      const tw = 0.5 + 0.5 * Math.sin(frame / 7 + i * 3);
      return <circle key={i} cx={x} cy={y} r={r} fill="#ffe2a0" opacity={0.35 + 0.65 * tw} />;
    })}
  </g>
);

export const Estrellas: React.FC<{ frame: number; n?: number; opacity?: number }> = ({ frame, n = 90, opacity = 1 }) => (
  <g opacity={opacity}>
    {Array.from({ length: n }).map((_, i) => (
      <circle key={i} cx={random(`ex${i}`) * W * 1.6 - W * 0.3} cy={random(`ey${i}`) * H * 0.7 - 200}
        r={1 + random(`er${i}`) * 2.4} fill="#fff" opacity={0.3 + 0.7 * (0.5 + 0.5 * Math.sin(frame / 9 + i))} />
    ))}
  </g>
);

export const Rayo: React.FC<{ x: number; opacity: number; seed: string }> = ({ x, opacity, seed }) => {
  let px = x, py = -50;
  const pts: string[] = [`${px},${py}`];
  for (let i = 0; i < 9; i++) {
    px += (random(`${seed}${i}`) - 0.5) * 160;
    py += 70 + random(`${seed}h${i}`) * 50;
    pts.push(`${px},${py}`);
  }
  return (
    <g opacity={opacity}>
      <polyline points={pts.join(" ")} fill="none" stroke="#cfe0ff" strokeWidth={26} opacity={0.35} strokeLinejoin="round" />
      <polyline points={pts.join(" ")} fill="none" stroke="#ffffff" strokeWidth={7} strokeLinejoin="round" />
    </g>
  );
};

// Cámara: pone el punto (fx, fy) del mundo en (cx, cy) de pantalla con zoom s.
export const Camara: React.FC<{ fx: number; fy: number; s: number; cx?: number; cy?: number; children: React.ReactNode }> = ({
  fx, fy, s, cx = W / 2, cy = H / 2, children,
}) => <g transform={`translate(${cx} ${cy}) scale(${s}) translate(${-fx} ${-fy})`}>{children}</g>;
