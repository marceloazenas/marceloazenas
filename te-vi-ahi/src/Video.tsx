import React from "react";
import { AbsoluteFill, Audio, staticFile, useCurrentFrame, random, delayRender, continueRender } from "remotion";
import { FRASES, ESC, FPS, DURACION } from "./data";
import {
  W, H, lerp, POSES, mezcla, caminar, Persona, FiguraLuz, Lluvia, Chispas, Estrellas, Rayo, Camara,
} from "./parts";

const SANS = "Montserrat";
const SERIF = "Cormorant Garamond";
const cargar = (fam: string, file: string, style: string, weight: string) => {
  const h = delayRender(`fuente ${fam}`);
  const ff = new FontFace(fam, `url(${staticFile(file)}) format("woff2")`, { style, weight });
  ff.load().then((x) => { document.fonts.add(x); continueRender(h); }).catch((e) => { console.error(e); continueRender(h); });
};
cargar(SANS, "fonts/Montserrat.woff2", "normal", "800");
cargar(SERIF, "fonts/CormorantGaramond.woff2", "italic", "600");

// Opacidad de una escena con fundido de entrada/salida
const ventana = (t: number, [a, b]: readonly [number, number], fi = 0.35, fo = 0.35) =>
  Math.min(lerp(t, [a - fi, a], [0, 1], false), lerp(t, [b - fo, b], [1, 0], false));

// =============== 1. Noche: "No me des la espalda, Señor. ¿Puedes verme?" ===============
const Noche: React.FC<{ t: number; f: number }> = ({ t, f }) => {
  const pose = t < 1.6 ? POSES.rezar
    : t < 4.4 ? mezcla(POSES.rezar, POSES.alcanzar, lerp(t, [1.6, 2.3], [0, 1]))
      : mezcla(POSES.alcanzar, POSES.rezar, lerp(t, [4.4, 5.3], [0, 1]));
  // zoom lento hacia la persona, luego se aleja de golpe en "¿Puedes verme?"
  const s = t < 5.8 ? lerp(t, [0, 5.8], [1.0, 1.18], false) : lerp(t, [5.8, 7.0], [1.18, 0.36]);
  const fy = t < 5.8 ? 1150 : lerp(t, [5.8, 7.0], [1150, 1240]);
  const anillo = lerp(t, [6.3, 6.8], [0, 1]);
  const luzX = 840 + lerp(t, [0, 4.5], [0, 60], false);
  return (
    <AbsoluteFill>
      <svg width={W} height={H}>
        <defs>
          <linearGradient id="cieloN" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#04060d" /><stop offset="0.45" stopColor="#0d1630" /><stop offset="0.62" stopColor="#1f2c52" />
          </linearGradient>
        </defs>
        <Camara fx={520} fy={fy} s={s}>
          <rect x={-3000} y={-4000} width={7000} height={5700} fill="url(#cieloN)" />
          <g transform="translate(0 0)"><Estrellas frame={f} opacity={0.7} /></g>
          <circle cx={230} cy={520} r={70} fill="#dfe6ff" opacity={0.85} />
          <circle cx={230} cy={520} r={190} fill="#9fb4ff" opacity={0.08} />
          {/* montañas lejanas */}
          <path d="M -3000 1200 L -1500 980 L -700 1150 L 100 1010 L 700 1120 L 1300 960 L 2200 1140 L 4000 1000 L 4000 5000 L -3000 5000 Z" fill="#141c36" />
          {/* figura que se aleja (lo que teme la persona) */}
          <FiguraLuz id="lejos" x={luzX} y={1135 - lerp(t, [0, 4.5], [0, 30], false) + Math.sin(f / 5) * 2}
            s={lerp(t, [0, 4.5], [0.3, 0.17], false)} opacity={lerp(t, [0, 0.2, 3.2, 4.6], [0.9, 1, 0.55, 0], false)} brillo={0.8} />
          {/* colina */}
          <path d="M -3000 1500 Q -600 1280 400 1335 Q 900 1360 1500 1300 Q 2600 1240 4000 1450 L 4000 5000 L -3000 5000 Z" fill="#070a14" />
          <Persona pose={pose} x={470} y={1338} s={1.3} />
          {/* "¿Puedes verme?": un anillo marca lo pequeño que es */}
          <circle cx={490} cy={1240} r={lerp(anillo, [0, 1], [900, 230], false)} fill="none" stroke="#bcd3ff"
            strokeWidth={6 / s} opacity={anillo * 0.9} />
        </Camara>
        <Lluvia frame={f} n={150} angulo={10} opacity={0.45} />
      </svg>
    </AbsoluteFill>
  );
};

// =============== 2. Tormenta: "Cuando estabas en tu peor momento" ===============
const Tormenta: React.FC<{ t: number; f: number }> = ({ t, f }) => {
  const flash1 = lerp(t, [8.74, 8.8, 9.25], [0, 1, 0], false);
  const flash2 = lerp(t, [9.55, 9.6, 9.9], [0, 0.7, 0], false);
  const flash = Math.max(flash1, flash2);
  const s = lerp(t, [7.4, 10.5], [1.0, 1.2], false);
  return (
    <AbsoluteFill>
      <svg width={W} height={H}>
        <defs>
          <linearGradient id="cieloT" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#020308" /><stop offset="0.6" stopColor="#10162a" /><stop offset="1" stopColor="#05070d" />
          </linearGradient>
          <radialGradient id="contraluz"><stop offset="0" stopColor="#4a5f99" stopOpacity="0.7" /><stop offset="1" stopColor="#4a5f99" stopOpacity="0" /></radialGradient>
          <filter id="nubeB"><feGaussianBlur stdDeviation="40" /></filter>
        </defs>
        <rect width={W} height={H} fill="url(#cieloT)" />
        <g filter="url(#nubeB)">
          {Array.from({ length: 7 }).map((_, i) => (
            <ellipse key={i} cx={((i * 260 + f * (2 + i * 0.4)) % 1700) - 300} cy={220 + (i % 3) * 140} rx={320} ry={130}
              fill={i % 2 ? "#232b44" : "#1a2036"} />
          ))}
        </g>
        <Rayo x={290} opacity={flash1} seed="a" />
        <Rayo x={830} opacity={flash2} seed="b" />
        <Camara fx={540} fy={1180} s={s}>
          <rect x={-800} y={1300} width={2700} height={1400} fill="#04050a" />
          <ellipse cx={540} cy={1190} rx={300} ry={230} fill="url(#contraluz)" />
          <ellipse cx={560} cy={1318} rx={260} ry={22} fill="#2a3556" opacity={0.35 + flash * 0.5} />
          <Persona pose={POSES.abrazado} x={520} y={1302} s={1.7} temblor={Math.sin(f * 1.7) * 2.2} />
        </Camara>
        <Lluvia frame={f} n={230} angulo={22} vel={1.5} opacity={0.6} seed="t" />
        <rect width={W} height={H} fill="#dbe6ff" opacity={flash * 0.55} />
      </svg>
    </AbsoluteFill>
  );
};

// =============== 3. Banco: "y estabas solo" -> "ese día no te di la espalda" ===============
export const Banco: React.FC<{ t: number; f: number }> = ({ t, f }) => {
  const parpadeo = t > 12.3 && t < 13.3 ? (random(`fl${Math.floor(f / 2)}`) > 0.45 ? 1 : 0.15) : 1;
  const lampara = (t < 12.3 ? 1 : t < 13.3 ? parpadeo : lerp(t, [13.3, 13.5], [1, 0.12])) * 1;
  const calor = lerp(t, [14.3, 16.5], [0, 1]);
  const lamparaFinal = Math.max(lampara, lerp(t, [16.8, 18.0], [0, 1]));
  const cam = t < 16.4 ? lerp(t, [10.5, 16.4], [1.0, 1.08], false) : lerp(t, [16.4, 21.5], [1.08, 1.32]);
  const fx = t < 16.4 ? 560 : lerp(t, [16.4, 21.5], [560, 640]);
  const fy = t < 16.4 ? 1150 : lerp(t, [16.4, 21.5], [1150, 1140]);
  const pose = mezcla(POSES.banco, POSES.bancoAlza, lerp(t, [16.3, 17.4], [0, 1]));
  const lluvia = lerp(t, [14.3, 17.0], [0.4, 0], false);
  // gente que se va
  const gente = [
    { x0: 250, dir: -1, pose: POSES.pie, d: 0 },
    { x0: 820, dir: 1, pose: POSES.pie, d: 0.15 },
    { x0: 960, dir: 1, pose: POSES.pie, d: 0.3 },
  ];
  const lampColor = calor > 0.5 ? "#ffd27a" : "#cfe0ff";
  return (
    <AbsoluteFill>
      <svg width={W} height={H}>
        <defs>
          <linearGradient id="cieloB" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#060a16" /><stop offset="0.7" stopColor="#141c33" />
          </linearGradient>
          <linearGradient id="cono" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor={lampColor} stopOpacity="0.55" /><stop offset="1" stopColor={lampColor} stopOpacity="0" />
          </linearGradient>
          <radialGradient id="niebla"><stop offset="0" stopColor="#3a4f86" stopOpacity="0.75" /><stop offset="1" stopColor="#3a4f86" stopOpacity="0" /></radialGradient>
          <radialGradient id="calor" cx="70%" cy="55%" r="65%">
            <stop offset="0" stopColor="#ffd98a" stopOpacity="0.75" /><stop offset="1" stopColor="#ffb35c" stopOpacity="0" />
          </radialGradient>
        </defs>
        <Camara fx={fx} fy={fy} s={cam}>
          <rect x={-800} y={-600} width={2700} height={2000} fill="url(#cieloB)" />
          {/* ciudad al fondo */}
          {Array.from({ length: 12 }).map((_, i) => {
            const bx = -300 + i * 150, bh = 300 + random(`b${i}`) * 420;
            return (
              <g key={i}>
                <rect x={bx} y={1250 - bh} width={140} height={bh} fill="#0c1222" />
                {Array.from({ length: 6 }).map((__, j) => random(`w${i}${j}`) > 0.6 ? (
                  <rect key={j} x={bx + 20 + (j % 3) * 38} y={1250 - bh + 40 + Math.floor(j / 3) * 70} width={18} height={26}
                    fill="#ffcf7a" opacity={0.25 * lerp(t, [11.0, 12.0], [1, 0.3], false) + 0.4 * calor} />
                ) : null)}
              </g>
            );
          })}
          <ellipse cx={560} cy={1120} rx={520} ry={330} fill="url(#niebla)" />
          <rect x={-800} y={1250} width={2700} height={1200} fill="#05070e" />
          <ellipse cx={330} cy={1300} rx={330} ry={40} fill={lampColor} opacity={0.22 * lamparaFinal} />
          <rect width={W * 3} x={-W} y={-600} height={3200} fill="url(#calor)" opacity={calor} />
          {/* farola */}
          <polygon points="300,700 100,1330 520,1330" fill="url(#cono)" opacity={lamparaFinal * 1.4} />
          <rect x={292} y={690} width={16} height={640} fill="#0a0d18" />
          <rect x={268} y={676} width={64} height={22} rx={8} fill="#0a0d18" />
          <circle cx={300} cy={704} r={14} fill={lampColor} opacity={0.3 + 0.7 * lamparaFinal} />
          <circle cx={300} cy={704} r={60} fill={lampColor} opacity={0.15 * lamparaFinal} />
          {/* banco */}
          <rect x={430} y={1160} width={330} height={18} rx={6} fill="#0b0f1d" />
          <rect x={440} y={1068} width={310} height={14} rx={6} fill="#0b0f1d" />
          <rect x={450} y={1170} width={14} height={160} fill="#0b0f1d" />
          <rect x={726} y={1170} width={14} height={160} fill="#0b0f1d" />
          {/* gente que se va en "solo" */}
          {gente.map((g, i) => {
            const k = lerp(t, [10.9 + g.d, 12.0 + g.d], [0, 1], false);
            return (
              <Persona key={i} pose={caminar(g.pose, f / 3 + i, k > 0 ? 1 : 0)} x={g.x0 + g.dir * k * 330} y={1330}
                s={1.15} flip={g.dir < 0} opacity={lerp(t, [10.5, 10.8, 11.6 + g.d, 12.2 + g.d], [0, 0.85, 0.85, 0], false)} color="#1b2238" />
            );
          })}
          {/* la luz llega: no le da la espalda */}
          <g transform="translate(1520 0) scale(-1 1)">
            <FiguraLuz id="cerca" x={800} y={1330} s={0.82} opacity={lerp(t, [14.35, 15.3], [0, 1])}
              brazo={lerp(t, [15.5, 16.3], [0, 1])} brillo={0.8 + 0.2 * Math.sin(f / 10)} />
          </g>
          <Persona pose={pose} x={545} y={1330} s={1.3} />
        </Camara>
        <Lluvia frame={f} n={140} angulo={8} opacity={lluvia} seed="b" />
        <Chispas frame={f} n={60} opacity={lerp(t, [16.0, 17.5], [0, 1])} seed="b" />
      </svg>
    </AbsoluteFill>
  );
};

// =============== 4. "Te vi ahí." ===============
const TeVi: React.FC<{ t: number; f: number }> = ({ t, f }) => {
  const haz = lerp(t, [21.6, 22.2], [0, 1]);
  const anillo = lerp(t, [22.0, 22.6], [0, 1]);
  const estallido = lerp(t, [22.4, 23.0], [0, 1]);
  const s = lerp(t, [21.5, 24.6], [1.0, 1.25], false);
  return (
    <AbsoluteFill style={{ background: "#020308" }}>
      <svg width={W} height={H}>
        <defs>
          <linearGradient id="haz" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#fff3cf" stopOpacity="0.9" /><stop offset="1" stopColor="#ffd27a" stopOpacity="0.15" />
          </linearGradient>
          <radialGradient id="halo"><stop offset="0" stopColor="#fff4d6" stopOpacity="0.9" /><stop offset="1" stopColor="#ffc25c" stopOpacity="0" /></radialGradient>
        </defs>
        <Camara fx={540} fy={1150} s={s}>
          <polygon points="470,-400 610,-400 800,1340 280,1340" fill="url(#haz)" opacity={haz} />
          <ellipse cx={540} cy={1338} rx={260 + 40 * estallido} ry={34} fill="#ffe2a0" opacity={0.6 * haz} />
          <circle cx={540} cy={1180} r={420} fill="url(#halo)" opacity={estallido * 0.8} />
          <circle cx={540} cy={1170} r={lerp(anillo, [0, 1], [1000, 250], false)} fill="none" stroke="#ffd98a" strokeWidth={6}
            opacity={anillo} />
          <Persona pose={POSES.pieMira} x={540} y={1338} s={1.35} />
        </Camara>
        <Chispas frame={f} n={50} opacity={haz} seed="v" cy={1100} area={0.7} />
        <rect width={W} height={H} fill="#fff8e8" opacity={lerp(t, [23.7, 24.5], [0, 1], false)} />
      </svg>
    </AbsoluteFill>
  );
};

// =============== 5. Amanecer (final musical) ===============
const Texto: React.FC<{ t: number; desde: number; hasta: number; lineas: string[]; y: number; size: number; color?: string; sub?: string }> = ({
  t, desde, hasta, lineas, y, size, color = "#fff", sub,
}) => {
  const words = lineas.map((l) => l.split(" "));
  let idx = 0;
  const op = lerp(t, [hasta - 0.6, hasta], [1, 0], false);
  return (
    <div style={{ position: "absolute", top: y, width: W, textAlign: "center", opacity: op, fontFamily: SERIF, fontStyle: "italic",
      fontWeight: 600, fontSize: size, lineHeight: 1.05, color, textShadow: "0 4px 30px rgba(60,20,40,0.55)" }}>
      {words.map((ws, li) => (
        <div key={li}>
          {ws.map((w, wi) => {
            const k = lerp(t, [desde + idx * 0.28, desde + idx * 0.28 + 0.55], [0, 1]);
            idx++;
            return (
              <span key={wi} style={{ display: "inline-block", margin: "0 12px", opacity: k,
                transform: `translateY(${(1 - k) * 40}px)`, filter: `blur(${(1 - k) * 8}px)` }}>{w}</span>
            );
          })}
        </div>
      ))}
      {sub ? (
        <div style={{ fontFamily: SANS, fontStyle: "normal", fontWeight: 800, fontSize: 38, letterSpacing: 6, marginTop: 30,
          opacity: lerp(t, [desde + idx * 0.28 + 0.3, desde + idx * 0.28 + 0.9], [0, 1]) }}>{sub}</div>
      ) : null}
    </div>
  );
};

const Amanecer: React.FC<{ t: number; f: number }> = ({ t, f }) => {
  const k = lerp(t, [24.6, 36], [0, 1], false);
  const mix = (a: number[], b: number[]) => `rgb(${a.map((v, i) => Math.round(v + (b[i] - v) * k)).join(",")})`;
  const top = mix([38, 26, 70], [104, 150, 214]);
  const mid = mix([196, 92, 110], [255, 190, 150]);
  const bot = mix([255, 150, 90], [255, 226, 160]);
  const solY = lerp(t, [24.6, 40], [1430, 1080], false);
  const s = lerp(t, [24.6, 45], [1.12, 1.0], false);
  const caminando = lerp(t, [27, 43], [0, 1], false);
  const px = 420 + caminando * 90;
  return (
    <AbsoluteFill>
      <svg width={W} height={H}>
        <defs>
          <linearGradient id="cieloA" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor={top} /><stop offset="0.55" stopColor={mid} /><stop offset="0.75" stopColor={bot} />
          </linearGradient>
          <radialGradient id="sol"><stop offset="0" stopColor="#fffbe8" /><stop offset="0.25" stopColor="#ffe9a8" stopOpacity="0.9" /><stop offset="1" stopColor="#ffb56b" stopOpacity="0" /></radialGradient>
        </defs>
        <Camara fx={540} fy={1100} s={s}>
          <rect x={-400} y={-400} width={W + 800} height={H + 800} fill="url(#cieloA)" />
          <circle cx={720} cy={solY} r={520} fill="url(#sol)" />
          <circle cx={720} cy={solY} r={95} fill="#fffbea" />
          {/* pájaros */}
          {Array.from({ length: 5 }).map((_, i) => {
            const bx = lerp(t, [27 + i * 0.4, 41 + i * 0.4], [-150, 1250], false) - i * 40;
            const by = 840 + i * 30 + Math.sin(f / 9 + i) * 10;
            const a = Math.sin(f / 3 + i) * 14;
            return <path key={i} d={`M ${bx - 22} ${by - a} Q ${bx - 10} ${by - 6} ${bx} ${by} Q ${bx + 10} ${by - 6} ${bx + 22} ${by - a}`}
              stroke="#3b2240" strokeWidth={5} fill="none" strokeLinecap="round" />;
          })}
          <path d="M -400 1330 Q 200 1210 700 1290 Q 1100 1350 1500 1250 L 1500 2400 L -400 2400 Z" fill="#7a4a6a" opacity={0.75} />
          <path d="M -400 1440 Q 300 1360 640 1400 Q 1000 1440 1500 1380 L 1500 2400 L -400 2400 Z" fill="#2a1830" />
          <g transform={`translate(${px + 170} 0)`}>
            <FiguraLuz id="final" x={0} y={1408} s={0.62} brillo={0.7 + 0.3 * Math.sin(f / 12)} />
          </g>
          <Persona pose={caminar(POSES.pieMira, f / 4, caminando > 0 && caminando < 1 ? 0.55 : 0)} x={px} y={1402} s={0.95} color="#1c0f22" />
        </Camara>
        <Chispas frame={f} n={45} opacity={0.7} seed="a" />
      </svg>
      <Texto t={t} desde={25.5} hasta={31.4} lineas={["Nunca estuviste", "solo."]} y={330} size={128} />
      <Texto t={t} desde={32.0} hasta={38.4} lineas={["«No te desampararé,", "ni te dejaré.»"]} y={330} size={104} sub="HEBREOS 13:5" />
      <Texto t={t} desde={39.0} hasta={45.2} lineas={["Él te vio", "ahí."]} y={360} size={140} />
      <AbsoluteFill style={{ background: "#000", opacity: lerp(t, [44.1, 45], [0, 1], false) }} />
    </AbsoluteFill>
  );
};

// =============== Subtítulos palabra a palabra ===============
const Subtitulos: React.FC<{ t: number }> = ({ t }) => {
  const fr = FRASES.find((x) => t >= x.desde && t < x.hasta);
  if (!fr) return null;
  const op = Math.min(lerp(t, [fr.desde, fr.desde + 0.12], [0, 1], false), lerp(t, [fr.hasta - 0.3, fr.hasta], [1, 0], false));
  const acento = fr.quien === "dios" ? "#ffcf6b" : "#a9d4ff";
  return (
    <div style={{ position: "absolute", top: 1490, width: W, padding: "0 70px", boxSizing: "border-box", textAlign: "center",
      fontFamily: SANS, fontWeight: 800, fontSize: 70, lineHeight: 1.18, color: "#fff", opacity: op,
      textShadow: "0 3px 0 rgba(0,0,0,0.6), 0 0 28px rgba(0,0,0,0.85)" }}>
      {fr.palabras.map((p, i) => {
        const k = lerp(t, [p.t - 0.04, p.t + 0.12], [0, 1], false);
        const pop = 1 + 0.18 * lerp(t, [p.t, p.t + 0.08, p.t + 0.28], [0, 1, 0], false);
        return (
          <span key={i} style={{ display: "inline-block", margin: "0 13px", opacity: k,
            transform: `translateY(${(1 - k) * 22}px) scale(${pop})`, color: p.k ? acento : "#fff" }}>{p.w}</span>
        );
      })}
    </div>
  );
};

export const Reel: React.FC = () => {
  const f = useCurrentFrame();
  const t = f / FPS;
  const scenes: [readonly [number, number], React.FC<{ t: number; f: number }>, number, number][] = [
    [ESC.noche, Noche, 0.01, 0.3],
    [ESC.tormenta, Tormenta, 0.15, 0.3],
    [ESC.banco, Banco, 0.3, 0.3],
    [ESC.teVi, TeVi, 0.25, 0.05],
    [ESC.amanecer, Amanecer, 0.05, 0.05],
  ];
  return (
    <AbsoluteFill style={{ background: "#000" }}>
      <Audio src={staticFile("audio.mp3")} />
      {scenes.map(([win, C, fi, fo], i) => {
        const o = ventana(t, win, fi, fo);
        if (o <= 0) return null;
        return <AbsoluteFill key={i} style={{ opacity: o }}><C t={t} f={f} /></AbsoluteFill>;
      })}
      {/* entrada del amanecer desde el blanco */}
      <AbsoluteFill style={{ background: "#fff8e8", opacity: lerp(t, [24.5, 24.6, 25.6], [0, 1, 0], false), pointerEvents: "none" }} />
      <Subtitulos t={t} />
      {/* firma pequeña arriba durante todo el video */}
      <div style={{ position: "absolute", top: 190, width: W, textAlign: "center", fontFamily: SERIF, fontStyle: "italic",
        fontWeight: 600, fontSize: 44, color: "#fff", letterSpacing: 1,
        opacity: 0.6 * lerp(t, [0.2, 0.8, 38.4, 39.0], [0, 1, 1, 0], false), textShadow: "0 2px 14px rgba(0,0,0,0.7)" }}>
        Misión Esperanza
      </div>
      {/* firma final */}
      <div style={{ position: "absolute", top: 1560, width: W, textAlign: "center", color: "#fff",
        opacity: Math.min(lerp(t, [41.2, 42.0], [0, 1]), lerp(t, [44.1, 45], [1, 0], false)) }}>
        <div style={{ width: lerp(t, [41.2, 42.2], [0, 220]), height: 3, background: "#ffd98a", margin: "0 auto 26px" }} />
        <div style={{ fontFamily: SERIF, fontStyle: "italic", fontWeight: 600, fontSize: 92, textShadow: "0 4px 24px rgba(0,0,0,0.6)" }}>
          Misión Esperanza
        </div>
        <div style={{ fontFamily: SANS, fontWeight: 800, fontSize: 44, marginTop: 14, letterSpacing: 1, color: "#ffe2a0",
          textShadow: "0 3px 16px rgba(0,0,0,0.6)" }}>
          @lamisiondelroto
        </div>
      </div>
    </AbsoluteFill>
  );
};

export const DURACION_FRAMES = Math.round(DURACION * FPS);

// =============== Portada ===============
export const Portada: React.FC = () => {
  const t = 18.2;
  const f = Math.round(t * FPS);
  return (
    <AbsoluteFill style={{ background: "#000" }}>
      <AbsoluteFill style={{ transform: "translateY(360px) scale(1.42)", transformOrigin: "50% 50%" }}>
        <Banco t={t} f={f} />
      </AbsoluteFill>
      <AbsoluteFill style={{ background: "linear-gradient(180deg, rgba(10,8,20,0.75) 0%, rgba(10,8,20,0.15) 38%, rgba(10,8,20,0) 55%)" }} />
      <div style={{ position: "absolute", top: 250, width: W, textAlign: "center", color: "#fff" }}>
        <div style={{ fontFamily: SANS, fontWeight: 800, fontSize: 46, letterSpacing: 4, color: "#ffe2a0",
          textShadow: "0 3px 16px rgba(0,0,0,0.7)" }}>CUANDO ESTABAS SOLO...</div>
        <div style={{ fontFamily: SERIF, fontStyle: "italic", fontWeight: 600, fontSize: 230, lineHeight: 1, marginTop: 20,
          textShadow: "0 6px 40px rgba(0,0,0,0.65)" }}>Te vi ahí.</div>
        <div style={{ width: 200, height: 3, background: "#ffd98a", margin: "34px auto 22px" }} />
        <div style={{ fontFamily: SERIF, fontStyle: "italic", fontWeight: 600, fontSize: 54, opacity: 0.9,
          textShadow: "0 3px 16px rgba(0,0,0,0.7)" }}>Misión Esperanza</div>
      </div>
    </AbsoluteFill>
  );
};
