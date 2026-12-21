import React from "react";
import { AbsoluteFill, Audio, staticFile, useCurrentFrame, random, delayRender, continueRender } from "remotion";
import { FRASES, FPS, DURACION } from "./data";
import { W, H, lerp, POSES, Pose, mezcla, caminar, Persona, FiguraLuz, Lluvia, Chispas, Estrellas, Rayo } from "./parts";
import { Llama } from "./extra";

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

// ---------- Poses de Pedro ----------
const base = POSES.pie;
const PP: Record<string, Pose> = {
  equilibrio: { ...base, lElbow: [52, -222], lHand: [104, -206], rElbow: [-48, -222], rHand: [-100, -206] },
  mira: { ...base, head: [14, -298] },
  miraAbajo: { ...base, head: [22, -284], lElbow: [52, -222], lHand: [104, -206], rElbow: [-48, -222], rHand: [-100, -206] },
  pide: { ...base, head: [14, -300], lElbow: [44, -320], lHand: [86, -390], rElbow: [-46, -230], rHand: [-96, -220] },
  hundido: { ...base, head: [6, -298], lElbow: [30, -340], lHand: [50, -420], rElbow: [-30, -336], rHand: [-46, -414],
    lKnee: [24, -80], lFoot: [10, 0], rKnee: [-20, -70], rFoot: [-40, -10] },
  sostenido: { ...base, head: [12, -300], lElbow: [50, -250], lHand: [96, -262], rElbow: [-8, -196], rHand: [-10, -142] },
  rendido: {
    head: [62, -172], neck: [40, -178], hip: [-18, -100], lKnee: [8, -12], lFoot: [-92, 0], rKnee: [18, -10], rFoot: [-80, 0],
    lElbow: [72, -118], lHand: [112, -138], rElbow: [66, -114], rHand: [106, -132],
  },
};

// ---------- Mar ----------
const Ola: React.FC<{ f: number; y: number; amp: number; col: string; seed: number; vel?: number; len?: number; op?: number }> = ({
  f, y, amp, col, seed, vel = 1, len = 1, op = 1,
}) => {
  let d = "M -100 2400";
  for (let x = -100; x <= W + 100; x += 20) {
    const yy = y + amp * (Math.sin(x / (140 * len) + f * 0.05 * vel + seed) * 0.6 + Math.sin(x / (63 * len) - f * 0.08 * vel + seed * 2) * 0.4);
    d += ` L ${x} ${yy.toFixed(1)}`;
  }
  return <path d={`${d} L ${W + 100} 2400 Z`} fill={col} opacity={op} />;
};

const Contra: React.FC<{ x: number; y?: number }> = ({ x, y = 1080 }) => (
  <>
    <defs><radialGradient id={`contra${x}`}><stop offset="0" stopColor="#5874b8" stopOpacity="0.6" /><stop offset="1" stopColor="#5874b8" stopOpacity="0" /></radialGradient></defs>
    <ellipse cx={x} cy={y} rx={240} ry={320} fill={`url(#contra${x})`} />
  </>
);

const CieloTormenta: React.FC<{ f: number; calma?: number; id: string }> = ({ f, calma = 0, id }) => (
  <>
    <defs>
      <linearGradient id={id} x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stopColor={mixC([4, 8, 18], [8, 14, 36], calma)} />
        <stop offset="0.6" stopColor={mixC([18, 32, 58], [40, 52, 96], calma)} />
      </linearGradient>
      <filter id={`nb${id}`}><feGaussianBlur stdDeviation="45" /></filter>
    </defs>
    <rect width={W} height={H} fill={`url(#${id})`} />
    <g filter={`url(#nb${id})`} opacity={1 - calma * 0.8}>
      {Array.from({ length: 7 }).map((_, i) => (
        <ellipse key={i} cx={((i * 260 + f * (1.5 + i * 0.3)) % 1700) - 300} cy={200 + (i % 3) * 150} rx={330} ry={130} fill={i % 2 ? "#1d2a44" : "#142036"} />
      ))}
    </g>
  </>
);

const MarFondo: React.FC<{ f: number; amp?: number; y?: number }> = ({ f, amp = 1, y = 1180 }) => (
  <>
    <Ola f={f} y={y - 40} amp={22 * amp} col="#0f1b31" seed={1} vel={0.7} len={1.6} />
    <Ola f={f} y={y + 20} amp={32 * amp} col="#0b1528" seed={2} vel={1} len={1.2} />
  </>
);
const MarFrente: React.FC<{ f: number; amp?: number; y?: number }> = ({ f, amp = 1, y = 1180 }) => (
  <>
    <Ola f={f} y={y + 95} amp={30 * amp} col="#08101f" seed={3} vel={1.3} op={0.96} />
    <Ola f={f} y={y + 220} amp={40 * amp} col="#050a15" seed={4} vel={1.6} len={0.9} />
  </>
);

// Ondas en el agua al pisar
const Ondas: React.FC<{ x: number; y: number; t: number; cada?: number }> = ({ x, y, t, cada = 0.55 }) => (
  <g>
    {[0, 1, 2].map((i) => {
      const k = ((t / cada + i / 3) % 1);
      return <ellipse key={i} cx={x} cy={y + 6} rx={30 + k * 160} ry={6 + k * 20} fill="none" stroke="#9fc4ff" strokeWidth={3} opacity={(1 - k) * 0.6} />;
    })}
  </g>
);

const Mirada: React.FC<{ a: [number, number]; b: [number, number]; k: number; rota?: number; f: number }> = ({ a, b, k, rota = 0, f }) => {
  const x2 = a[0] + (b[0] - a[0]) * k, y2 = a[1] + (b[1] - a[1]) * k;
  return (
    <line x1={a[0]} y1={a[1]} x2={x2} y2={y2} stroke="#ffd36e" strokeWidth={5} strokeDasharray="14 12" strokeDashoffset={-f * 2}
      opacity={k > 0 ? 0.9 * (1 - rota) : 0} strokeLinecap="round" style={{ filter: "drop-shadow(0 0 8px #ffcf6b)" }} />
  );
};

// ================= A. Diálogo en la tormenta =================
const SA: Esc = ({ t, f }) => (
  <AbsoluteFill>
    <svg width={W} height={H}>
      <CieloTormenta f={f} id="ca" />
      <Contra x={330} />
      <MarFondo f={f} />
      <FiguraLuz id="ja" x={760} y={1215} s={0.85} brillo={0.85 + 0.15 * Math.sin(f / 10)} />
      <g transform={`rotate(${Math.sin(f / 9) * 3} 320 1210)`}>
        <Persona pose={PP.equilibrio} x={320} y={1210} s={1.05} color="#03060d" />
      </g>
      <MarFrente f={f} />
      <Lluvia frame={f} n={170} angulo={16} vel={1.3} opacity={0.5} />
    </svg>
  </AbsoluteFill>
);

// ================= B. El oro probado en el fuego =================
const SB: Esc = ({ t, f }) => {
  const pureza = lerp(t, [4.4, 6.5], [0, 1]);
  const brillo = lerp(t, [6.4, 6.7, 7.1], [0, 1, 0.6], false);
  return (
    <AbsoluteFill style={{ background: "radial-gradient(circle at 50% 62%, #3a1a0c 0%, #0a0504 65%)" }}>
      <svg width={W} height={H}>
        <defs>
          <radialGradient id="oro"><stop offset="0" stopColor="#fff6c8" /><stop offset="0.5" stopColor="#ffc944" /><stop offset="1" stopColor="#c27a12" /></radialGradient>
        </defs>
        {Array.from({ length: 7 }).map((_, i) => (
          <Llama key={i} x={300 + i * 80} y={1500 + (i % 2) * 20} s={1.5 + random(`ll${i}`) * 0.9 + Math.sin(f / 4 + i) * 0.15} f={f + i * 7} />
        ))}
        <circle cx={540} cy={1120} r={420} fill="#ffb347" opacity={0.12 + 0.25 * pureza} />
        <path d="M 330 1080 L 750 1080 L 700 1380 Q 540 1420 380 1380 Z" fill="#2b2b30" stroke="#121214" strokeWidth={10} />
        <ellipse cx={540} cy={1085} rx={210} ry={44} fill="url(#oro)" />
        {Array.from({ length: 14 }).map((_, i) => (
          <circle key={i} cx={360 + random(`im${i}`) * 360} cy={1068 + random(`imy${i}`) * 34 + Math.sin(f / 6 + i) * 3} r={5 + random(`imr${i}`) * 9}
            fill="#3a2a1a" opacity={Math.max(0, 1 - pureza * 1.4 + random(`imo${i}`) * 0.3)} />
        ))}
        <ellipse cx={lerp(t, [6.35, 6.9], [330, 750])} cy={1080} rx={40} ry={30} fill="#fffbe6" opacity={brillo * 0.9} />
        <Chispas frame={f} n={40} opacity={0.5 + 0.5 * pureza} seed="ch" cy={900} area={0.6} />
      </svg>
    </AbsoluteFill>
  );
};

// ================= C. Te fortalecen =================
const SC: Esc = ({ t, f }) => {
  const aura = lerp(t, [7.55, 8.3], [0, 1]);
  const paso = lerp(t, [9.3, 11.6], [0, 1], false);
  const px = 320 + paso * 120;
  const ola = lerp(t, [9.9, 10.4, 11.2], [0, 1, 0], false);
  const pose = paso > 0 && paso < 1 ? caminar(PP.mira, f / 5, 0.6) : PP.equilibrio;
  return (
    <AbsoluteFill>
      <svg width={W} height={H}>
        <defs><filter id="aur"><feGaussianBlur stdDeviation="14" /></filter></defs>
        <CieloTormenta f={f} id="cc" />
        <Contra x={380} />
        <MarFondo f={f} amp={1 + ola * 2.5} />
        <FiguraLuz id="jc" x={780} y={1215} s={0.85} />
        <g filter="url(#aur)" opacity={aura * (0.75 + 0.25 * Math.sin(f / 5))}>
          <Persona pose={pose} x={px} y={1210} s={1.12} color="#ffcf6b" />
        </g>
        <Persona pose={pose} x={px} y={1210} s={1.05} color="#03060d" />
        {paso > 0 ? <Ondas x={px} y={1210} t={t} /> : null}
        <MarFrente f={f} />
        <Lluvia frame={f} n={170} angulo={16} vel={1.3} opacity={0.5} />
      </svg>
    </AbsoluteFill>
  );
};

// ================= D. Mantén tus ojos en mí =================
const SD: Esc = ({ t, f }) => {
  const px = lerp(t, [11.6, 17.0], [440, 560], false);
  const viento = lerp(t, [16.0, 17.2], [0, 1]);
  const duda = lerp(t, [16.9, 17.3], [0, 1]);
  const pose = mezcla(caminar(PP.mira, f / 5, 0.6), PP.miraAbajo, duda);
  const s = 1.05;
  return (
    <AbsoluteFill>
      <svg width={W} height={H}>
        <defs>
          <radialGradient id="vig"><stop offset="0.35" stopColor="#000" stopOpacity="0" /><stop offset="1" stopColor="#000" stopOpacity="0.85" /></radialGradient>
        </defs>
        <CieloTormenta f={f} id="cd" />
        <Contra x={500} />
        <MarFondo f={f} amp={1 + viento * 1.8} />
        <FiguraLuz id="jd" x={820} y={1215} s={0.85} />
        <Persona pose={pose} x={px} y={1210} s={s} color="#03060d" />
        <Ondas x={px} y={1210} t={t} />
        <Mirada a={[px + pose.head[0] * s + 20, 1210 + pose.head[1] * s]} b={[820, 1215 - 418 * 0.85]} k={lerp(t, [12.95, 13.6], [0, 1])} rota={duda} f={f} />
        <MarFrente f={f} amp={1 + viento * 2} />
        <rect width={W} height={H} fill="url(#vig)" opacity={lerp(t, [13.0, 14.0], [0, 1]) * (1 - viento * 0.5)} />
        <Lluvia frame={f} n={170 + Math.round(viento * 80)} angulo={16 + viento * 18} vel={1.3 + viento} opacity={0.4 + viento * 0.3} />
      </svg>
    </AbsoluteFill>
  );
};

// ================= E. ¿Me hundo? ¡Señor, sálvame! =================
const SE: Esc = ({ t, f }) => {
  const baja = lerp(t, [18.3, 22.6], [0, 300]);
  const flash = Math.max(lerp(t, [20.3, 20.36, 20.8], [0, 1, 0], false), lerp(t, [21.6, 21.65, 21.95], [0, 0.6, 0], false));
  const pose = mezcla(PP.miraAbajo, PP.pide, lerp(t, [19.8, 20.4], [0, 1]));
  return (
    <AbsoluteFill>
      <svg width={W} height={H}>
        <CieloTormenta f={f} id="ce" />
        <Rayo x={300} opacity={flash} seed="e1" />
        <Contra x={560} />
        <MarFondo f={f} amp={2.8} />
        <FiguraLuz id="je" x={820} y={1215} s={0.85} brazo={lerp(t, [21.4, 22.6], [0, 0.8])} />
        <Persona pose={pose} x={560} y={1210 + baja} s={1.05} color="#03060d" temblor={Math.sin(f * 1.5) * 2} />
        <MarFrente f={f} amp={3} />
        <Lluvia frame={f} n={260} angulo={34} vel={2.2} opacity={0.65} />
        <rect width={W} height={H} fill="#dbe6ff" opacity={flash * 0.5} />
      </svg>
    </AbsoluteFill>
  );
};

// ================= F. Bajo el agua: la mano que rescata =================
const SF: Esc = ({ t, f }) => {
  const caida = lerp(t, [23.2, 30.0], [620, 1060], false);
  const sube = lerp(t, [32.0, 36.2], [0, 1]);
  const py = caida - sube * 1250;
  const rot = Math.sin(f / 30) * 8 * (1 - sube);
  const manoK = lerp(t, [29.3, 31.3], [0, 1]);
  const agarre = lerp(t, [31.2, 31.4, 32.2], [0, 1, 0.3], false);
  const s = 1.0;
  const mano: [number, number] = [540 + 50 * s, py - 420 * s];
  const tip: [number, number] = [mano[0] + 30, -100 + (mano[1] + 100) * manoK];
  const salida = lerp(t, [35.7, 36.3, 37.4], [0, 1, 0], false);
  return (
    <AbsoluteFill>
      <svg width={W} height={H}>
        <defs>
          <linearGradient id="agua" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor={mixC([28, 66, 110], [60, 110, 160], sube)} /><stop offset="1" stopColor="#01030a" />
          </linearGradient>
          <linearGradient id="rayoAgua" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#bfe0ff" stopOpacity="0.35" /><stop offset="1" stopColor="#bfe0ff" stopOpacity="0" /></linearGradient>
          <radialGradient id="flashG"><stop offset="0" stopColor="#fff6d8" stopOpacity="0.95" /><stop offset="1" stopColor="#ffd98a" stopOpacity="0" /></radialGradient>
          <linearGradient id="brazoLuz" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#fff3cc" /><stop offset="1" stopColor="#ffd27a" /></linearGradient>
        </defs>
        <rect width={W} height={H} fill="url(#agua)" />
        {Array.from({ length: 6 }).map((_, i) => {
          const x = 120 + i * 170 + Math.sin(f / 40 + i) * 40;
          return <polygon key={i} points={`${x},0 ${x + 60},0 ${x + 200},${H} ${x + 40},${H}`} fill="url(#rayoAgua)" opacity={0.5 + 0.5 * Math.sin(f / 20 + i)} />;
        })}
        {/* superficie */}
        <path d={`M 0 ${120 + Math.sin(f / 8) * 6} Q 270 ${100 + Math.sin(f / 7) * 10} 540 ${120} T 1080 ${120 + Math.sin(f / 9) * 8} L 1080 0 L 0 0 Z`} fill="#6c9ccf" opacity={0.5} />
        {/* burbujas */}
        {Array.from({ length: 50 }).map((_, i) => {
          const sp = 2 + random(`bu${i}`) * 4 + sube * 6;
          const y = H - ((random(`buy${i}`) * H + f * sp) % H);
          const x = random(`bux${i}`) * W + Math.sin(f / 10 + i) * 14;
          return <circle key={i} cx={x} cy={y} r={3 + random(`bur${i}`) * 9} fill="none" stroke="#cfe6ff" strokeWidth={2} opacity={0.55} />;
        })}
        {Array.from({ length: 12 }).map((_, i) => (
          <circle key={`p${i}`} cx={540 + Math.sin(i * 2 + f / 6) * 30} cy={py - 300 - ((f * 4 + i * 40) % 400)} r={4 + (i % 3) * 3} fill="#e6f2ff" opacity={0.6} />
        ))}
        {/* brazo de luz que baja */}
        {manoK > 0 ? (
          <g style={{ filter: "drop-shadow(0 0 22px #ffd36e)" }}>
            <line x1={tip[0] + 120} y1={-120} x2={tip[0]} y2={tip[1]} stroke="url(#brazoLuz)" strokeWidth={46} strokeLinecap="round" />
            <circle cx={tip[0]} cy={tip[1]} r={34} fill="#fff6d8" />
          </g>
        ) : null}
        <circle cx={mano[0]} cy={mano[1]} r={120 + agarre * 260} fill="url(#flashG)" opacity={agarre} />
        <g transform={`rotate(${rot} 540 ${py - 150})`}>
          <Persona pose={PP.hundido} x={540} y={py} s={s} color="#02040a" />
        </g>
      </svg>
      <AbsoluteFill style={{ background: "#e8f2ff", opacity: salida }} />
    </AbsoluteFill>
  );
};

// ================= G. Solo mantén tus ojos en mí / Lo prometo =================
const SG: Esc = ({ t, f }) => {
  const asiente = t > 40.3 && t < 41.0 ? Math.sin((t - 40.3) * 18) * 6 : 0;
  const pose = { ...PP.sostenido, head: [PP.sostenido.head[0] + 4, PP.sostenido.head[1] + asiente] as [number, number] };
  return (
    <AbsoluteFill>
      <svg width={W} height={H}>
        <CieloTormenta f={f} id="cg" calma={0.2} />
        <MarFondo f={f} amp={1.2} />
        <FiguraLuz id="jg" x={690} y={1215} s={0.9} brazo={0.45} />
        <Persona pose={pose} x={500} y={1212} s={1.05} color="#03060d" />
        <Mirada a={[500 + pose.head[0] * 1.05 + 20, 1212 + pose.head[1] * 1.05]} b={[690, 1215 - 418 * 0.9]} k={lerp(t, [38.8, 39.4], [0, 1])} f={f} />
        <MarFrente f={f} amp={1.2} />
        <Lluvia frame={f} n={110} angulo={12} vel={1.1} opacity={0.35} />
      </svg>
    </AbsoluteFill>
  );
};

// ================= H. Vuelven a la barca =================
const Barca: React.FC<{ x: number; y: number; s?: number; f: number }> = ({ x, y, s = 1, f }) => (
  <g transform={`translate(${x} ${y + Math.sin(f / 12) * 8}) rotate(${Math.sin(f / 15) * 2}) scale(${s})`}>
    <line x1={20} y1={-40} x2={20} y2={-520} stroke="#120c0a" strokeWidth={14} />
    <path d="M 26 -500 Q 160 -330 30 -140 Z" fill="#2c2a2e" opacity={0.7} />
    <path d="M -360 -60 L 380 -60 Q 340 60 200 80 L -230 80 Q -340 50 -360 -60 Z" fill="#1a110c" />
    <path d="M -360 -60 L 380 -60" stroke="#3a2618" strokeWidth={8} />
  </g>
);
const SH: Esc = ({ t, f }) => {
  const k = lerp(t, [41.7, 46.3], [0, 1], false);
  const px = 300 + k * 260;
  return (
    <AbsoluteFill>
      <svg width={W} height={H}>
        <CieloTormenta f={f} id="ch" calma={0.35} />
        <MarFondo f={f} amp={0.9} />
        <Barca x={930} y={1210} s={1.0} f={f} />
        {[0, 1, 2].map((i) => (
          <Persona key={i} pose={{ ...PP.pide, lHand: [70 + i * 6, -360], lElbow: [40, -300] } as Pose} x={760 + i * 120} y={1160} s={0.7} color="#0b0810" flip />
        ))}
        <FiguraLuz id="jh" x={px + 170} y={1215} s={0.85} brazo={0.4} />
        <Persona pose={caminar(PP.sostenido, f / 5, 0.6)} x={px} y={1212} s={1.0} color="#03060d" />
        <Ondas x={px} y={1212} t={t} />
        <MarFrente f={f} amp={0.9} />
        <Lluvia frame={f} n={90} angulo={10} vel={1} opacity={0.3} />
      </svg>
    </AbsoluteFill>
  );
};

// ================= I. Las manos: "nunca me sueltes" =================
const SI: Esc = ({ t, f }) => {
  const tiembla = Math.sin(f * 1.6) * 3;
  const pulso = lerp(t, [49.3, 49.5, 50.4], [0, 1, 0.3], false);
  const entra = lerp(t, [46.3, 47.3], [0, 1]);
  const dy = (1 - entra) * 500;
  const borde = "#6f8fd6";
  return (
    <AbsoluteFill style={{ background: "radial-gradient(circle at 52% 52%, #24365e 0%, #070b16 70%)" }}>
      <svg width={W} height={H}>
        <defs>
          <linearGradient id="brL" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#ffd27a" /><stop offset="0.5" stopColor="#fff6d8" /><stop offset="1" stopColor="#ffcf6b" /></linearGradient>
          <radialGradient id="glI"><stop offset="0" stopColor="#ffd98a" stopOpacity="0.7" /><stop offset="1" stopColor="#ffd98a" stopOpacity="0" /></radialGradient>
        </defs>
        <Lluvia frame={f} n={90} angulo={10} vel={1} opacity={0.25} />
        <circle cx={560} cy={990} r={420 + pulso * 120} fill="url(#glI)" opacity={0.5 + pulso * 0.5} />
        {/* brazo de Pedro, desde abajo */}
        <g transform={`translate(${tiembla} ${dy})`}>
          <rect x={495} y={880} width={150} height={1300} rx={70} fill="#04060c" stroke={borde} strokeWidth={4} />
        </g>
        {/* brazo de luz, desde arriba */}
        <g transform={`translate(0 ${-dy})`} style={{ filter: "drop-shadow(0 0 24px #ffd36e)" }}>
          <rect x={480} y={-200} width={150} height={1330} rx={70} fill="url(#brL)" />
        </g>
        {/* dedos de Pedro agarrando la muñeca de luz */}
        <g transform={`translate(${tiembla} ${dy})`}>
          {[0, 1, 2, 3].map((i) => (
            <rect key={i} x={458} y={812 + i * 34} width={196} height={30} rx={15} fill="#04060c" stroke={borde} strokeWidth={3} />
          ))}
          <rect x={612} y={790} width={44} height={110} rx={22} fill="#04060c" stroke={borde} strokeWidth={3} />
        </g>
        {/* dedos de luz agarrando la muñeca de Pedro */}
        <g transform={`translate(0 ${-dy})`} style={{ filter: "drop-shadow(0 0 14px #ffd36e)" }}>
          {[0, 1, 2, 3].map((i) => (
            <rect key={i} x={478} y={1040 + i * 36} width={206} height={32} rx={16} fill="#fff0c4" />
          ))}
          <rect x={470} y={1020} width={46} height={120} rx={23} fill="#ffe6a8" />
        </g>
      </svg>
    </AbsoluteFill>
  );
};

// ================= J. En la barca: "no me sueltes, Señor" =================
const SJ: Esc = ({ t, f }) => {
  const calma = lerp(t, [50.6, 58.0], [0.3, 1]);
  const amanece = lerp(t, [59.0, 64.0], [0, 1]);
  const s = lerp(t, [50.6, 64], [1.0, 1.16], false);
  const sollozo = Math.sin(f / 5) * 3 * (1 - lerp(t, [60, 63], [0, 1]));
  const pose = { ...PP.rendido, head: [PP.rendido.head[0], PP.rendido.head[1] + sollozo] as [number, number] };
  return (
    <AbsoluteFill>
      <svg width={W} height={H}>
        <CieloTormenta f={f} id="cj" calma={calma} />
        <rect width={W} height={H} fill="#ffb878" opacity={amanece * 0.25} />
        <Estrellas frame={f} opacity={lerp(t, [55, 58], [0, 0.8])} />
        <circle cx={850} cy={800} r={56} fill="#eef0ff" opacity={lerp(t, [56.5, 58.5], [0, 0.95])} />
        <circle cx={850} cy={800} r={180} fill="#a9b8ff" opacity={lerp(t, [56.5, 58.5], [0, 0.12])} />
        <g transform={`translate(540 1150) scale(${s}) translate(-540 -1150)`}>
          <MarFondo f={f} amp={1 - calma * 0.75} y={1260} />
          <Barca x={540} y={1440} s={1.25} f={0} />
          <g transform={`translate(0 ${Math.sin(0) * 8})`}>
            <g transform="translate(1408 0) scale(-1 1)">
              <FiguraLuz id="jj" x={704} y={1412} s={0.85} brazo={0.62} brillo={0.85 + 0.15 * Math.sin(f / 12) + amanece * 0.3} />
            </g>
            <Persona pose={pose} x={540} y={1384} s={1.2} color="#03060d" />
          </g>
          <path d="M -40 1380 L 1120 1380 Q 1080 1500 900 1540 L 180 1540 Q 0 1500 -40 1380 Z" fill="#1a110c" />
          <MarFrente f={f} amp={1 - calma * 0.75} y={1300} />
        </g>
        <Lluvia frame={f} n={120} angulo={10} vel={1} opacity={0.4 * (1 - lerp(t, [50.6, 55.5], [0, 1]))} />
        <Chispas frame={f} n={40} opacity={amanece} seed="cj" />
      </svg>
      <div style={{ position: "absolute", top: 330, width: W, padding: "0 80px", boxSizing: "border-box", textAlign: "center", color: "#fff",
        fontFamily: SERIF, fontStyle: "italic", fontWeight: 600, fontSize: 92, lineHeight: 1.08, textShadow: "0 5px 30px rgba(0,0,0,0.6)",
        opacity: Math.min(lerp(t, [63.2, 64.0], [0, 1]), lerp(t, [65.8, 66.5], [1, 0], false)) }}>
        «Al momento Jesús,<br />extendiendo la mano,<br />asió de él.»
        <div style={{ fontFamily: SANS, fontStyle: "normal", fontSize: 38, letterSpacing: 6, marginTop: 26, color: "#ffe2a0" }}>MATEO 14:31</div>
      </div>
      <div style={{ position: "absolute", top: 1560, width: W, textAlign: "center", color: "#fff",
        opacity: Math.min(lerp(t, [64.2, 64.9], [0, 1]), lerp(t, [65.8, 66.5], [1, 0], false)) }}>
        <div style={{ width: lerp(t, [64.2, 65.1], [0, 220]), height: 3, background: "#ffd98a", margin: "0 auto 26px" }} />
        <div style={{ fontFamily: SERIF, fontStyle: "italic", fontWeight: 600, fontSize: 92, textShadow: "0 4px 24px rgba(0,0,0,0.6)" }}>Misión Esperanza</div>
        <div style={{ fontFamily: SANS, fontWeight: 800, fontSize: 44, marginTop: 14, letterSpacing: 1, color: "#ffe2a0",
          textShadow: "0 3px 16px rgba(0,0,0,0.6)" }}>@lamisiondelroto</div>
      </div>
      <AbsoluteFill style={{ background: "#000", opacity: lerp(t, [65.9, 66.5], [0, 1], false) }} />
    </AbsoluteFill>
  );
};

// ================= Subtítulos =================
const trozos = FRASES.map((fr) => {
  const out: { quien: string; desde: number; hasta: number; ps: typeof fr.palabras }[] = [];
  let cur: typeof fr.palabras = [];
  fr.palabras.forEach((p, i) => {
    cur.push(p);
    const fin = /[,.!?]$/.test(p.w) && cur.length >= 6;
    if (cur.length >= 6 || fin || i === fr.palabras.length - 1) { out.push({ quien: fr.quien, desde: cur[0].t, hasta: 0, ps: cur }); cur = []; }
  });
  out.forEach((c, i) => (c.hasta = i + 1 < out.length ? out[i + 1].desde : fr.hasta));
  out[0].desde = fr.desde;
  return out;
}).flat();

const Subtitulos: React.FC<{ t: number }> = ({ t }) => {
  const c = trozos.find((x) => t >= x.desde - 0.02 && t < x.hasta);
  if (!c) return null;
  const op = lerp(t, [c.hasta - 0.15, c.hasta], [1, 0], false);
  const acento = c.quien === "jesus" ? "#ffcf6b" : "#a9d4ff";
  return (
    <div style={{ position: "absolute", top: 1500, width: W, padding: "0 70px", boxSizing: "border-box", textAlign: "center",
      fontFamily: SANS, fontWeight: 800, fontSize: 68, lineHeight: 1.18, color: "#fff", opacity: op,
      textShadow: "0 3px 0 rgba(0,0,0,0.6), 0 0 28px rgba(0,0,0,0.85)" }}>
      {c.ps.map((p, i) => {
        const k = lerp(t, [p.t - 0.04, p.t + 0.12], [0, 1], false);
        const pop = 1 + 0.16 * lerp(t, [p.t, p.t + 0.08, p.t + 0.28], [0, 1, 0], false);
        return (
          <span key={i} style={{ display: "inline-block", margin: "0 16px", opacity: k,
            transform: `translateY(${(1 - k) * 22}px) scale(${pop})`, color: p.k ? acento : "#fff" }}>{p.w}</span>
        );
      })}
    </div>
  );
};

const ESCENAS: [number, number, Esc][] = [
  [0, 3.75, SA],
  [3.75, 7.05, SB],
  [7.05, 11.6, SC],
  [11.6, 17.4, SD],
  [17.4, 23.2, SE],
  [23.2, 37.4, SF],
  [37.4, 41.7, SG],
  [41.7, 46.35, SH],
  [46.35, 50.6, SI],
  [50.6, 66.5, SJ],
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
        fontWeight: 600, fontSize: 44, color: "#fff", opacity: 0.6 * lerp(t, [0.2, 0.8, 62.6, 63.1], [0, 1, 1, 0], false),
        textShadow: "0 2px 14px rgba(0,0,0,0.7)" }}>Misión Esperanza</div>
    </AbsoluteFill>
  );
};

export const DURACION_FRAMES = Math.round(DURACION * FPS);
