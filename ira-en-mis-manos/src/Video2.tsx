import React from "react";
import { AbsoluteFill, Audio, staticFile, useCurrentFrame, random } from "remotion";
import { W, H, lerp, POSES, mezcla, Persona, FiguraLuz, Lluvia, Estrellas } from "./parts";
import { Corazon, Paloma } from "./extra";
import { SANS, SERIF, mixC, Grande, Fondo, Halo, PP, FPS } from "./Video";

export const DURACION2 = 72.0;
type Esc = React.FC<{ t: number; f: number }>;

// ---------- Subtítulos (tiempos relativos al inicio de la Parte 2) ----------
type Pal = { w: string; t: number; k?: boolean };
const frase = (hasta: number, s: string) => {
  const ps: Pal[] = s.split(" ").map((x) => {
    const [w, t] = x.split("@");
    return { w: w.replace(/^\*/, ""), t: Number(t), ...(w.startsWith("*") ? { k: true } : {}) };
  });
  return { desde: ps[0].t, hasta, ps };
};
const FRASES = [
  frase(2.95, "El@0.50 *malvado@1.20 quiere@1.70 *intimidarte,@1.94"),
  frase(7.3, "usando@2.95 a@3.6 *personas@4.40 que@4.72 *amas@5.08 para@5.50 hacerte@5.70 daño.@6.22"),
  frase(13.6, "Pero@7.52 tienes@8.20 que@8.54 ser@8.90 *fuerte,@9.16 tienes@10.7 que@11.20 *resistir.@11.64"),
  frase(18.4, "No@14.34 *dejaré@14.68 que@15.20 te@15.34 lastimen@15.46 como@15.96 lo@16.20 hicieron@16.38 aquella@16.74 vez.@17.18"),
  frase(25.4, "Yo@18.92 estoy@19.26 *cuidando@19.60 tu@20.14 *corazón@20.28 en@20.64 estos@21.04 momentos,@21.30 pues@22.12 *habito@23.10 en@24.02 *él.@24.34"),
  frase(32.4, "Por@26.04 lo@26.38 tanto,@26.58 *créeme@27.16 cuando@28.62 te@29.00 digo@29.22 que@29.52 todo@29.72 lo@29.96 malo@30.22 ya@30.72 *pasó.@30.88"),
  frase(36.9, "Déjame@33.28 *consolarte@33.96 en@34.64 este@34.92 momento@35.20 de@35.60 dolor.@35.90"),
  frase(40.6, "Déjame@37.36 hacer@38.04 mi@38.48 *obra@39.00 en@39.38 *ti.@39.68"),
  frase(44.9, "No@41.36 vivas@41.70 tu@42.34 día@42.52 a@43.00 día@43.16 *desanimado.@43.48"),
  frase(50.4, "No@45.32 dejes@46.00 que@46.38 los@46.56 sentimientos@46.70 de@47.30 *dolor@47.58 e@47.88 *ira@48.22 te@48.78 *consuman.@48.92"),
  frase(53.5, "Llénate@51.24 de@51.92 mi@52.14 *presencia.@52.20"),
  frase(56.6, "Llénate@54.10 de@54.78 mi@55.00 *paz.@55.10"),
  frase(61.3, "Mira@57.20 que@57.88 te@58.06 mando@58.18 que@58.66 te@58.74 *esfuerces@58.90 y@59.58 seas@59.82 *valiente.@60.20"),
  frase(63.9, "No@61.60 *temas,@62.28 ni@62.96 *desmayes.@63.14"),
  frase(67.9, "Que@63.94 yo@64.64 soy@64.88 tu@65.48 *Dios@65.78 que@66.16 te@66.50 *sostiene.@66.64"),
];
const trozos = FRASES.map((fr) => {
  const out: { desde: number; hasta: number; ps: Pal[] }[] = [];
  let cur: Pal[] = [];
  fr.ps.forEach((p, i) => {
    cur.push(p);
    const fin = /[,.]$/.test(p.w) && cur.length >= 3;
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
            transform: `translateY(${(1 - k) * 22}px) scale(${pop})`, color: p.k ? "#ffcf6b" : "#fff" }}>{p.w}</span>
        );
      })}
    </div>
  );
};

const Suelo: React.FC<{ c: string; y?: number }> = ({ c, y = 1360 }) => (
  <path d={`M -100 ${y} Q 540 ${y - 70} 1200 ${y} L 1200 2400 L -100 2400 Z`} fill={c} />
);

// ================= A. El malvado quiere intimidarte, usando a personas que amas =================
const SA: Esc = ({ t, f }) => {
  const sombra = lerp(t, [0.6, 2.4], [0, 1]);
  const hilos = lerp(t, [4.3, 5.2], [0, 1]);
  const dano = lerp(t, [6.1, 6.6], [0, 1]);
  const ojo = 0.6 + 0.4 * Math.sin(f / 4);
  const seres = [[700, 0.95], [840, 0.8]];
  return (
    <AbsoluteFill>
      <svg width={W} height={H}>
        <defs><filter id="bA"><feGaussianBlur stdDeviation="30" /></filter></defs>
        <Fondo id="fA" top="#07050a" mid="#1a1220" bot="#2a1a22" />
        {/* sombra que crece detrás */}
        <g opacity={sombra} transform={`translate(540 ${900 - 120 * sombra}) scale(${0.7 + 0.5 * sombra})`}>
          <ellipse cx={0} cy={0} rx={520} ry={640} fill="#000" filter="url(#bA)" opacity={0.9} />
          <circle cx={-110} cy={-180} r={22} fill="#c0303a" opacity={ojo} style={{ filter: "drop-shadow(0 0 14px #ff3040)" }} />
          <circle cx={110} cy={-180} r={22} fill="#c0303a" opacity={ojo} style={{ filter: "drop-shadow(0 0 14px #ff3040)" }} />
        </g>
        <Suelo c="#0b070c" />
        {/* hilos de títere hacia las personas queridas */}
        {seres.map(([x, s], i) => (
          <line key={i} x1={540 + (i ? 110 : -110) * 1} y1={700} x2={x + 10} y2={1360 - 310 * s}
            stroke="#8a2030" strokeWidth={3} strokeDasharray={`${600 * hilos} 600`} opacity={0.9} />
        ))}
        {seres.map(([x, s], i) => (
          <Persona key={i} pose={mezcla(POSES.pie, PP.señalar, dano)} x={x} y={1350} s={s} flip color="#2c1c26" />
        ))}
        <Persona pose={mezcla(POSES.pie, PP.cabizbajo, dano)} x={330} y={1350} s={1.15} color="#050308" temblor={dano * Math.sin(f * 1.4) * 2} />
      </svg>
    </AbsoluteFill>
  );
};

// ================= B. Tienes que ser fuerte, resistir =================
const SB: Esc = ({ t, f }) => {
  const firme = lerp(t, [8.9, 9.6], [0, 1]);
  const resiste = lerp(t, [11.5, 12.4], [0, 1]);
  const viento = Math.sin(f / 6);
  return (
    <AbsoluteFill>
      <svg width={W} height={H}>
        <Fondo id="fB" top="#0e1220" mid="#283246" bot="#3c4658" />
        <Lluvia frame={f} n={220} angulo={28} vel={1.6} opacity={0.6} />
        {/* ráfagas de viento */}
        {Array.from({ length: 10 }).map((_, i) => {
          const x = ((f * 26 + random(`vx${i}`) * 2000) % 1600) - 300, y = 500 + random(`vy${i}`) * 800;
          return <path key={i} d={`M ${x} ${y} q 80 -20 160 0 t 160 0`} stroke="#9aa8c0" strokeWidth={4} fill="none" opacity={0.35} />;
        })}
        {/* roca donde se planta */}
        <path d="M 300 1370 L 360 1270 L 720 1250 L 790 1370 Z" fill="#14161e" />
        <Suelo c="#0c0e14" y={1380} />
        {/* árbol que se dobla pero no se quiebra */}
        <g transform={`translate(880 1380) rotate(${-18 + viento * 4})`}>
          <path d="M 0 0 Q -10 -220 -40 -420" stroke="#0a0b10" strokeWidth={22} fill="none" strokeLinecap="round" />
          <ellipse cx={-60} cy={-440} rx={110} ry={70} fill="#0d1210" />
        </g>
        <Persona pose={mezcla({ ...POSES.pie, head: [-22, -296], neck: [-12, -262] }, { ...PP.brazos, head: [-8, -306] }, resiste)} x={520} y={1262 - firme * 0} s={1.15} color="#04050a" />
        <Halo id="hB" x={540} y={1050} r={300 + 80 * resiste} o={firme * 0.5 + resiste * 0.4} />
      </svg>
    </AbsoluteFill>
  );
};

// ================= C. No dejaré que te lastimen como aquella vez =================
const SC: Esc = ({ t, f }) => {
  const entra = lerp(t, [14.5, 15.4], [0, 1]);
  const vez = lerp(t, [16.4, 17.4], [0, 1]);
  return (
    <AbsoluteFill>
      <svg width={W} height={H}>
        <Fondo id="fC" top="#0b0710" mid="#22161e" bot="#3a2226" />
        <Halo id="hC" x={560} y={1080} r={520} o={entra} />
        <Suelo c="#0b070a" />
        {/* sombras que avanzan y retroceden */}
        {[[860, 0], [960, 0.2], [1040, 0.35]].map(([x, d], i) => (
          <Persona key={i} pose={PP.señalar} x={x + 260 * vez + 60 * (1 - lerp(t, [13.6 + d, 14.4 + d], [0, 1]))} y={1350} s={1.0} flip color="#2a1a24"
            opacity={lerp(t, [13.6 + d, 14.2 + d], [0, 1]) * (1 - vez * 0.8)} />
        ))}
        <Persona pose={mezcla(PP.cabizbajo, POSES.pieMira, entra)} x={300} y={1350} s={1.1} color="#050308" />
        <FiguraLuz id="jC" x={lerp(t, [14.5, 15.4], [760, 560])} y={1352} s={0.85} opacity={entra} brazo={0.5 * entra} />
      </svg>
    </AbsoluteFill>
  );
};

// ================= D. Estoy cuidando tu corazón, habito en él =================
const SD: Esc = ({ t, f }) => {
  const zoom = lerp(t, [18.4, 21.5], [1, 1.6]);
  const cuida = lerp(t, [19.6, 20.6], [0, 1]);
  const habita = lerp(t, [23.1, 24.5], [0, 1]);
  const pulso = 1 + 0.05 * Math.sin(f / 4);
  const cx = 540 + 6 * 1.3, cy = 1350 - 210 * 1.3;
  return (
    <AbsoluteFill>
      <svg width={W} height={H}>
        <Fondo id="fD" top="#070814" mid="#141a34" bot="#202648" />
        <Estrellas frame={f} opacity={0.6} />
        <g transform={`translate(${cx} ${cy}) scale(${zoom}) translate(${-cx} ${-cy})`}>
          <Halo id="hD" x={cx} y={cy} r={420} o={0.3 * cuida + 0.7 * habita} />
          <Suelo c="#080a14" />
          <Persona pose={POSES.pieMira} x={540} y={1350} s={1.3} color="#03040a" />
          <path d="M 0 70 C -20 50 -100 10 -100 -45 C -100 -85 -60 -105 -32 -97 C -16 -92 -5 -80 0 -68 C 5 -80 16 -92 32 -97 C 60 -105 100 -85 100 -45 C 100 10 20 50 0 70 Z"
            fill={mixC([200, 60, 70], [255, 214, 120], habita)} transform={`translate(${cx} ${cy}) scale(${0.32 * pulso * (0.4 + 0.6 * cuida)})`}
            opacity={cuida} style={{ filter: `drop-shadow(0 0 ${10 + 20 * habita}px #ffcf6b)` }} />
          {/* manos de luz que lo rodean */}
          <path d={`M ${cx - 70} ${cy + 40} q -30 -60 10 -110`} stroke="#ffe3a0" strokeWidth={6} fill="none" strokeLinecap="round" opacity={cuida} />
          <path d={`M ${cx + 70} ${cy + 40} q 30 -60 -10 -110`} stroke="#ffe3a0" strokeWidth={6} fill="none" strokeLinecap="round" opacity={cuida} />
          {/* paloma diminuta dentro: habita */}
          <g opacity={habita}><circle cx={cx} cy={cy - 6} r={6} fill="#fff" /></g>
        </g>
      </svg>
    </AbsoluteFill>
  );
};

// ================= E. Créeme: todo lo malo ya pasó (deja el camino oscuro atrás) =================
const SE: Esc = ({ t, f }) => {
  const k = lerp(t, [25.4, 32.6], [0, 1], false);
  const pasa = lerp(t, [30.7, 31.6], [0, 1]);
  const fase = t * 4.2;
  return (
    <AbsoluteFill>
      <svg width={W} height={H}>
        <defs>
          <linearGradient id="fE" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0" stopColor="#0a0a12" /><stop offset={0.55 - 0.3 * pasa} stopColor="#2a2a3a" /><stop offset="1" stopColor={mixC([90, 70, 80], [255, 210, 140], pasa)} />
          </linearGradient>
        </defs>
        <rect width={W} height={H} fill="url(#fE)" />
        <defs><filter id="bE"><feGaussianBlur stdDeviation="40" /></filter></defs>
        <circle cx={1000} cy={1080} r={150} fill="#fff0c8" opacity={0.3 + 0.7 * pasa} />
        <Halo id="hE" x={1000} y={1080} r={560} o={0.3 + 0.7 * pasa} />
        {/* nubes oscuras quedándose atrás */}
        {Array.from({ length: 5 }).map((_, i) => (
          <ellipse key={i} cx={100 + (i % 3) * 160 - k * 260} cy={420 + i * 120} rx={320} ry={130} fill="#0e0e16" opacity={0.8} filter="url(#bE)" />
        ))}
        <Lluvia frame={f} n={70} angulo={8} vel={1.2} opacity={0.4} />
        <rect x={0} y={1350} width={W} height={600} fill="#0b0a10" />
        <rect x={0} y={1350} width={W} height={600} fill={mixC([20, 18, 24], [90, 70, 50], pasa)} opacity={0.6} />
        <Persona pose={{ ...POSES.pie, ...walk(fase) }} x={300 + k * 340} y={1350} s={1.1} color="#050408" />
      </svg>
    </AbsoluteFill>
  );
};
function walk(fase: number) {
  const a = Math.sin(fase), b = Math.cos(fase);
  return { lKnee: [8 + a * 16, -96] as [number, number], lFoot: [a * 40, 0] as [number, number], rKnee: [-8 - a * 16, -96] as [number, number], rFoot: [-a * 40, 0] as [number, number],
    lHand: [10 - a * 26, -150 + Math.abs(b) * 4] as [number, number], rHand: [-10 + a * 26, -150] as [number, number] };
}

// ================= F. Déjame consolarte / hacer mi obra en ti =================
const SF: Esc = ({ t, f }) => {
  const abrazo = lerp(t, [33.9, 35.0], [0, 1]);
  const obra = lerp(t, [37.4, 39.8], [0, 1]);
  const corazon = lerp(t, [37.0, 37.6], [0, 1]);
  return (
    <AbsoluteFill>
      <svg width={W} height={H}>
        <Fondo id="fF" top="#120c18" mid="#3a2632" bot="#5a3a3a" />
        <Halo id="hF" x={540} y={900} r={620} o={0.3 + 0.5 * abrazo} />
        <Suelo c="#0c080c" />
        <g opacity={1 - corazon}>
          <Persona pose={mezcla(PP.manosCara, PP.sentadoAlza, abrazo)} x={470} y={1362} s={1.25} color="#040308" />
          <g transform="translate(1310 0) scale(-1 1)">
            <FiguraLuz id="jF" x={700} y={1364} s={0.78} opacity={lerp(t, [32.8, 33.6], [0, 1])} brazo={0.45 * abrazo} />
          </g>
        </g>
        {/* su obra: el corazón roto se repara con oro */}
        <g opacity={corazon}>
          <Corazon x={540} y={820} s={1.15} oro={obra} brillo={obra} apertura={1 - lerp(t, [37.6, 38.8], [0, 1])} />
        </g>
      </svg>
    </AbsoluteFill>
  );
};

// ================= G. No vivas desanimado: que el dolor y la ira no te consuman =================
const SG: Esc = ({ t, f }) => {
  const humo = lerp(t, [45.3, 48.9], [0, 1]);
  const corta = lerp(t, [49.0, 50.2], [0, 1]);
  const gris = 1 - corta;
  return (
    <AbsoluteFill>
      <svg width={W} height={H}>
        <defs><filter id="bG"><feGaussianBlur stdDeviation="18" /></filter></defs>
        <Fondo id="fG" top={mixC([40, 40, 44], [30, 30, 54], corta)} mid={mixC([70, 70, 74], [90, 70, 110], corta)} bot={mixC([86, 86, 90], [200, 150, 120], corta)} />
        <Lluvia frame={f} n={60} angulo={0} vel={0.7} opacity={0.35 * gris} />
        <Suelo c="#141416" />
        {/* humo/llamas rojas que suben (ira) y se apagan */}
        <g filter="url(#bG)" opacity={humo * (1 - corta)}>
          {Array.from({ length: 16 }).map((_, i) => {
            const x = 300 + random(`hx${i}`) * 480, base = 1380;
            const y = base - ((f * 3 + random(`hy${i}`) * 300) % 300) - 60 * humo;
            return <circle key={i} cx={x + Math.sin(f / 8 + i) * 20} cy={y - humo * 280} r={70 + random(`hr${i}`) * 70} fill={i % 3 ? "#6a1a1a" : "#c84a20"} opacity={0.85} />;
          })}
        </g>
        <Halo id="hG" x={540} y={1000} r={420} o={corta} />
        <Persona pose={mezcla(PP.manosCara, PP.sentadoAlza, corta)} x={500} y={1362} s={1.3} color="#060508" />
      </svg>
      <AbsoluteFill style={{ background: "#808080", mixBlendMode: "saturation", opacity: 0.85 * gris * (1 - 0.85 * humo) * lerp(t, [40.6, 41.4], [0, 1]) }} />
    </AbsoluteFill>
  );
};

// ================= H. Llénate de mi presencia, de mi paz =================
const SH: Esc = ({ t, f }) => {
  const llena = lerp(t, [51.2, 53.2], [0, 1]);
  const paz = lerp(t, [54.6, 55.6], [0, 1]);
  const s = 1.35, x = 540, y = 1360;
  return (
    <AbsoluteFill>
      <svg width={W} height={H}>
        <defs>
          <clipPath id="cH"><rect x={0} y={y - 460 * llena} width={W} height={500} /></clipPath>
        </defs>
        <Fondo id="fH" top={mixC([20, 22, 50], [120, 170, 220], paz)} mid={mixC([60, 50, 90], [200, 220, 235], paz)} bot={mixC([120, 80, 100], [250, 230, 190], paz)} />
        <polygon points="470,-50 610,-50 680,1360 400,1360" fill="#fff0c0" opacity={0.3 * llena} />
        <Suelo c={mixC([14, 12, 20], [80, 120, 70], paz)} />
        <Persona pose={PP.brazos} x={x} y={y} s={s} color="#05040a" />
        <g clipPath="url(#cH)" style={{ filter: "drop-shadow(0 0 18px #ffcf6b)" }}>
          <Persona pose={PP.brazos} x={x} y={y} s={s} color="#ffd98a" />
        </g>
        <g opacity={paz}><Paloma x={lerp(t, [54.6, 56.4], [880, 640])} y={lerp(t, [54.6, 56.4], [420, 760])} s={1.2} f={f} /></g>
      </svg>
    </AbsoluteFill>
  );
};

// ================= I. Esfuérzate y sé valiente... yo soy tu Dios que te sostiene =================
const SI: Esc = ({ t, f }) => {
  const sube = lerp(t, [56.6, 60.2], [0, 1]);
  const valiente = lerp(t, [60.2, 60.9], [0, 1]);
  const mano = lerp(t, [64.6, 66.8], [0, 1]);
  const cam = lerp(t, [63.9, 66.8], [0, 1]);
  return (
    <AbsoluteFill>
      <svg width={W} height={H}>
        <Fondo id="fI" top="#1a2a5a" mid="#d98a5a" bot="#ffc070" />
        <circle cx={540} cy={1080} r={180} fill="#fff2c8" />
        <Halo id="hI" x={540} y={1080} r={700} o={0.9} />
        <g transform={`translate(540 960) scale(${1 - 0.35 * cam}) translate(-540 -960) translate(0 ${-260 * cam})`}>
          {/* montaña */}
          <path d="M -200 1920 L 540 1080 L 1280 1920 Z" fill="#1a1016" />
          {/* Dios lo sostiene: la montaña se llena de luz dorada */}
          <g opacity={mano}>
            {Array.from({ length: 9 }).map((_, i) => {
              const a = (-80 + i * 20) * Math.PI / 180;
              return <line key={i} x1={540} y1={1090} x2={540 + Math.sin(a) * 900} y2={1090 - Math.cos(a) * 900} stroke="#fff0c0" strokeWidth={26} opacity={0.22} />;
            })}
            <path d="M -200 1920 L 540 1080 L 1280 1920" fill="none" stroke="#ffd36e" strokeWidth={10} style={{ filter: "drop-shadow(0 0 20px #ffcf6b)" }} />
            <path d="M 540 1080 L 470 1300 L 560 1460 L 500 1700 M 470 1300 L 360 1420 M 560 1460 L 700 1560" fill="none" stroke="#ffd36e" strokeWidth={7} style={{ filter: "drop-shadow(0 0 10px #ffcf6b)" }} />
          </g>
          <Persona pose={mezcla({ ...POSES.pie, ...walk(t * 4) }, PP.brazos, valiente)} x={lerp(sube, [0, 1], [330, 540])} y={lerp(sube, [0, 1], [1320, 1090])} s={0.9} color="#05040a" />
        </g>
      </svg>
      <Grande t={t} desde={65.8} hasta={68.6} lineas={[]} y={560} size={10} sub="JOSUÉ 1:9 · ISAÍAS 41:10" />
      <Grande t={t} desde={68.0} hasta={72.1} lineas={["Continuará…"]} y={330} size={110} sub="PARTE 2" />
      <div style={{ position: "absolute", top: 1560, width: W, textAlign: "center", color: "#fff",
        opacity: Math.min(lerp(t, [68.4, 69.1], [0, 1]), lerp(t, [71.4, 72.0], [1, 0], false)) }}>
        <div style={{ width: lerp(t, [68.4, 69.3], [0, 220]), height: 3, background: "#ffd98a", margin: "0 auto 26px" }} />
        <div style={{ fontFamily: SERIF, fontStyle: "italic", fontWeight: 600, fontSize: 92, textShadow: "0 4px 24px rgba(0,0,0,0.6)" }}>Misión Esperanza</div>
        <div style={{ fontFamily: SANS, fontWeight: 800, fontSize: 44, marginTop: 14, letterSpacing: 1, color: "#ffe2a0", textShadow: "0 3px 16px rgba(0,0,0,0.6)" }}>@lamisiondelroto</div>
      </div>
      <AbsoluteFill style={{ background: "#000", opacity: lerp(t, [71.4, 72.0], [0, 1], false) }} />
    </AbsoluteFill>
  );
};

const ESCENAS: [number, number, Esc][] = [
  [0, 7.2, SA],
  [7.2, 13.6, SB],
  [13.6, 18.4, SC],
  [18.4, 25.5, SD],
  [25.5, 32.6, SE],
  [32.6, 40.6, SF],
  [40.6, 50.6, SG],
  [50.6, 56.5, SH],
  [56.5, 72.0, SI],
];

export const Reel2: React.FC = () => {
  const f = useCurrentFrame();
  const t = f / FPS;
  return (
    <AbsoluteFill style={{ background: "#000" }}>
      <Audio src={staticFile("audio2.mp3")} />
      {ESCENAS.map(([a, b, C], i) => {
        const fi = i === 0 ? 0.01 : 0.25;
        const o = Math.min(lerp(t, [a - fi, a], [0, 1], false), i === ESCENAS.length - 1 ? 1 : lerp(t, [b, b + 0.25], [1, 0], false));
        if (o <= 0) return null;
        return <AbsoluteFill key={i} style={{ opacity: o }}><C t={t} f={f} /></AbsoluteFill>;
      })}
      <Subtitulos t={t} />
      <div style={{ position: "absolute", top: 190, width: W, textAlign: "center", fontFamily: SERIF, fontStyle: "italic",
        fontWeight: 600, fontSize: 44, color: "#fff", opacity: 0.6 * lerp(t, [0.2, 0.8, 67.4, 67.9], [0, 1, 1, 0], false),
        textShadow: "0 2px 14px rgba(0,0,0,0.7)" }}>Misión Esperanza</div>
    </AbsoluteFill>
  );
};

// Portada Parte 2: subiendo valiente a la cima
export const Portada2: React.FC = () => {
  const t = 61.0, f = Math.round(t * FPS);
  return (
    <AbsoluteFill style={{ background: "#1a2a5a" }}>
      <AbsoluteFill style={{ transform: "translateY(120px) scale(1.1)" }}><SI t={t} f={f} /></AbsoluteFill>
      <AbsoluteFill style={{ background: "linear-gradient(180deg, rgba(10,12,30,0.85) 0%, rgba(10,12,30,0.5) 28%, rgba(10,12,30,0) 46%)" }} />
      <div style={{ position: "absolute", top: 230, width: W, textAlign: "center", color: "#fff" }}>
        <div style={{ fontFamily: SANS, fontWeight: 800, fontSize: 44, letterSpacing: 6, color: "#ffe2a0", textShadow: "0 3px 16px rgba(0,0,0,0.7)" }}>PARTE 2</div>
        <div style={{ fontFamily: SERIF, fontStyle: "italic", fontWeight: 600, fontSize: 140, lineHeight: 1.0, marginTop: 20, textShadow: "0 6px 40px rgba(0,0,0,0.7)" }}>
          Esfuérzate<br />y sé valiente.</div>
        <div style={{ width: 200, height: 3, background: "#ffd98a", margin: "34px auto 22px" }} />
        <div style={{ fontFamily: SERIF, fontStyle: "italic", fontWeight: 600, fontSize: 54, opacity: 0.92, textShadow: "0 3px 16px rgba(0,0,0,0.7)" }}>Misión Esperanza</div>
      </div>
    </AbsoluteFill>
  );
};
