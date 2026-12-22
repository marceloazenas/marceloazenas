import React from "react";
import { AbsoluteFill, Audio, staticFile, useCurrentFrame, random, delayRender, continueRender } from "remotion";
import { W, H, lerp, POSES, Pose, mezcla, Persona, FiguraLuz, Lluvia, Chispas, Estrellas } from "./parts";
import { Orbe } from "./extra";

export const FPS = 30;
export const DURACION = 58.5;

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

// ---------- Subtítulos (tiempos de la transcripción; *palabra = clave) ----------
type Pal = { w: string; t: number; k?: boolean };
const frase = (hasta: number, s: string) => {
  const ps: Pal[] = s.split(" ").map((x) => {
    const [w, t] = x.split("@");
    return { w: w.replace(/^\*/, ""), t: Number(t), ...(w.startsWith("*") ? { k: true } : {}) };
  });
  return { desde: ps[0].t, hasta, ps };
};
const FRASES = [
  frase(3.3, "Yo@0.0 *sé@0.42 lo@0.68 que@0.92 sucedió@1.04 aquel@1.58 *día,@1.90"),
  frase(5.9, "*vi@3.5 lo@3.86 que@4.20 *pasó.@4.34"),
  frase(9.3, "Deja@6.8 la@7.20 *ira@7.40 en@7.68 mis@7.80 *manos,@8.02"),
  frase(12.6, "deja@9.5 que@9.86 yo@10.06 haga@10.20 mi@10.44 *justicia.@10.64"),
  frase(21.6, "Los@13.10 que@13.62 te@13.78 hicieron@13.88 *daño@14.30 verán@14.66 mi@14.98 *bendición@15.12 sobre@15.68 ti,@15.90 verán@17.6 cómo@18.08 te@18.28 *bendigo@18.46 aún@19.00 en@19.30 medio@19.54 de@19.90 la@20.04 *escasez.@20.16"),
  frase(29.6, "Porque@21.94 yo@22.46 *honro@22.80 a@23.98 los@24.14 que@24.34 me@24.52 *honran,@24.66 yo@26.3 *amo@26.66 a@27.02 los@27.20 que@27.38 me@27.58 *aman.@27.72"),
  frase(36.9, "Yo@30.00 *cuido@30.62 a@31.10 todos@31.24 mis@31.48 *hijos,@31.82 pues@32.9 son@33.36 mi@33.68 más@34.10 *bella@34.42 *creación.@34.76"),
  frase(41.5, "No@37.37 *temas,@37.72 que@38.48 lo@38.98 malo@39.14 ya@39.70 *pasó.@40.02"),
  frase(47.8, "No@41.89 te@42.24 *angusties,@42.42 porque@43.24 yo@44.04 estoy@44.26 *aquí@44.54 para@44.82 *calmar@45.22 tu@45.70 dolor.@45.88"),
  frase(55.0, "Nada@48.24 ni@48.94 *nadie@49.24 te@49.66 hará@49.92 daño,@50.26 pues@51.4 te@51.82 *cubro@51.98 con@52.50 mi@52.70 preciosa@52.92 *sangre.@53.58"),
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

const Grande: React.FC<{ t: number; desde: number; hasta: number; lineas: string[]; y: number; size: number; sub?: string }> = ({
  t, desde, hasta, lineas, y, size, sub,
}) => {
  const o = Math.min(lerp(t, [desde, desde + 0.5], [0, 1]), lerp(t, [hasta - 0.4, hasta], [1, 0], false));
  return (
    <div style={{ position: "absolute", top: y, width: W, textAlign: "center", fontFamily: SERIF, fontStyle: "italic", fontWeight: 600,
      fontSize: size, lineHeight: 1.05, color: "#fff", opacity: o, transform: `translateY(${(1 - o) * 30}px)`, textShadow: "0 5px 30px rgba(0,0,0,0.6)" }}>
      {lineas.map((l, i) => <div key={i}>{l}</div>)}
      {sub ? <div style={{ fontFamily: SANS, fontStyle: "normal", fontSize: 36, letterSpacing: 6, marginTop: 22, color: "#ffe2a0" }}>{sub}</div> : null}
    </div>
  );
};

const Fondo: React.FC<{ top: string; mid: string; bot: string; id: string }> = ({ top, mid, bot, id }) => (
  <>
    <defs><linearGradient id={id} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor={top} /><stop offset="0.55" stopColor={mid} /><stop offset="0.7" stopColor={bot} /></linearGradient></defs>
    <rect width={W} height={H} fill={`url(#${id})`} />
  </>
);
const Halo: React.FC<{ x: number; y: number; r: number; c?: string; o?: number; id: string }> = ({ x, y, r, c = "#ffd98a", o = 1, id }) => (
  <>
    <defs><radialGradient id={id}><stop offset="0" stopColor={c} stopOpacity="0.8" /><stop offset="1" stopColor={c} stopOpacity="0" /></radialGradient></defs>
    <circle cx={x} cy={y} r={r} fill={`url(#${id})`} opacity={o} />
  </>
);

const PP: Record<string, Pose> = {
  cabizbajo: { ...POSES.pie, head: [16, -284] },
  señalar: { ...POSES.pie, lElbow: [56, -230], lHand: [120, -236] },
  ofrecer: { ...POSES.pie, head: [10, -300], lElbow: [46, -250], lHand: [70, -320], rElbow: [40, -246], rHand: [64, -314] },
  sostener: { ...POSES.pie, head: [12, -292], lElbow: [36, -200], lHand: [72, -214], rElbow: [32, -196], rHand: [68, -208] },
  adorar: { ...POSES.rezar, head: [14, -238], lElbow: [44, -270], lHand: [70, -340], rElbow: [36, -266], rHand: [60, -336] },
  manosCara: {
    head: [40, -150], neck: [16, -150], hip: [-20, -30], lKnee: [50, -90], lFoot: [80, -4], rKnee: [44, -84], rFoot: [70, -4],
    lElbow: [56, -70], lHand: [52, -140], rElbow: [50, -66], rHand: [46, -136],
  },
  sentadoAlza: {
    head: [20, -196], neck: [10, -158], hip: [-20, -30], lKnee: [50, -90], lFoot: [80, -4], rKnee: [44, -84], rFoot: [70, -4],
    lElbow: [30, -100], lHand: [60, -86], rElbow: [26, -96], rHand: [56, -82],
  },
  brazos: { ...POSES.pie, head: [2, -306], lElbow: [42, -332], lHand: [74, -404], rElbow: [-38, -332], rHand: [-70, -404] },
};

// ================= 1. Yo sé lo que sucedió aquel día (recuerdo) =================
const S1: Esc = ({ t, f }) => {
  const recuerdo = lerp(t, [0, 3.3], [1, 0.6], false);
  const luz = lerp(t, [3.4, 4.2], [0, 1]);
  return (
    <AbsoluteFill>
      <svg width={W} height={H}>
        <Fondo id="f1" top="#1b1a22" mid="#3a3640" bot="#4a4348" />
        <rect x={0} y={1320} width={W} height={600} fill="#121014" />
        {[[700, 0.1], [830, 0.4], [960, 0.7]].map(([x, d], i) => (
          <Persona key={i} pose={PP.señalar} x={x} y={1320} s={1.0} flip color="#2a242c" opacity={lerp(t, [d, d + 0.4], [0, 1]) * recuerdo} />
        ))}
        <Persona pose={PP.cabizbajo} x={360} y={1320} s={1.15} color="#06050a" />
        {/* Dios lo vio */}
        <Halo id="h1" x={360} y={1000} r={360} o={luz * 0.8} />
        <g transform="translate(0 0)" opacity={luz}>
          <FiguraLuz id="j1" x={120} y={1320} s={0.6} brillo={0.7} />
        </g>
      </svg>
      {/* aspecto de recuerdo: viñeta sepia */}
      <AbsoluteFill style={{ background: "radial-gradient(circle at 50% 55%, rgba(0,0,0,0) 40%, rgba(20,12,6,0.85) 100%)", mixBlendMode: "multiply" }} />
      <AbsoluteFill style={{ background: "#7a5a3a", opacity: 0.18 * (1 - luz), mixBlendMode: "color" }} />
    </AbsoluteFill>
  );
};

// ================= 2. Deja la ira en mis manos / mi justicia =================
const Balanza: React.FC<{ x: number; y: number; s: number; o: number; f: number }> = ({ x, y, s, o, f }) => {
  const a = Math.sin(f / 20) * 3;
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`} opacity={o} style={{ filter: "drop-shadow(0 0 16px #ffcf6b)" }} stroke="#ffd36e" fill="none" strokeWidth={10} strokeLinecap="round">
      <line x1={0} y1={-200} x2={0} y2={160} />
      <line x1={-90} y1={160} x2={90} y2={160} />
      <g transform={`rotate(${a})`}>
        <line x1={-200} y1={-160} x2={200} y2={-160} />
        <path d="M -200 -160 L -260 -40 M -200 -160 L -140 -40 M -270 -40 Q -200 20 -130 -40 Z" />
        <path d="M 200 -160 L 140 -40 M 200 -160 L 260 -40 M 130 -40 Q 200 20 270 -40 Z" />
      </g>
      <circle cx={0} cy={-210} r={16} fill="#ffd36e" />
    </g>
  );
};
const S2: Esc = ({ t, f }) => {
  const ofrece = lerp(t, [7.4, 8.1], [0, 1]);
  const sube = lerp(t, [8.1, 9.4], [0, 1]);
  const oro = lerp(t, [8.6, 9.4], [0, 1]);
  const just = lerp(t, [10.5, 11.2], [0, 1]);
  const hx = 520 + 70 * 1.2, hy = 1360 - 320 * 1.2;
  const base = (1360 - 214 * 1.2) + ((hy - 30) - (1360 - 214 * 1.2)) * ofrece;
  const ox = hx, oy = base + (520 - base) * sube;
  return (
    <AbsoluteFill>
      <svg width={W} height={H}>
        <Fondo id="f2" top="#0d0a18" mid="#2a1630" bot="#3a1a24" />
        <Halo id="h2" x={560} y={300} r={520} o={0.4 + 0.6 * sube} />
        <rect x={0} y={1360} width={W} height={600} fill="#0a0609" />
        <Persona pose={mezcla(PP.sostener, PP.ofrecer, ofrece)} x={520} y={1360} s={1.2} color="#050308" />
        {/* la ira: brasa roja que se vuelve oro en sus manos */}
        <g opacity={1 - just * 0.9}>
          <circle cx={ox} cy={oy} r={70 + Math.sin(f / 3) * 6} fill={mixC([255, 60, 40], [255, 220, 140], oro)} opacity={0.3} />
          <circle cx={ox} cy={oy} r={30} fill={mixC([255, 70, 40], [255, 240, 190], oro)} />
        </g>
        <Balanza x={540} y={640} s={1.1} o={just} f={f} />
      </svg>
      <Grande t={t} desde={10.9} hasta={13.0} lineas={[]} y={830} size={10} sub="ROMANOS 12:19" />
    </AbsoluteFill>
  );
};

// ================= 3. Verán mi bendición... aún en la escasez =================
const S3: Esc = ({ t, f }) => {
  const bend = lerp(t, [15.0, 16.0], [0, 1]);
  const flores = lerp(t, [18.4, 20.6], [0, 1]);
  return (
    <AbsoluteFill>
      <svg width={W} height={H}>
        <Fondo id="f3" top="#5a3a2a" mid="#b9774a" bot="#d9a46a" />
        <circle cx={760} cy={620} r={110} fill="#ffe6b0" opacity={0.8} />
        <rect x={0} y={1320} width={W} height={600} fill="#8a5a36" />
        {/* tierra agrietada (escasez) */}
        {Array.from({ length: 14 }).map((_, i) => {
          const x = random(`gx${i}`) * W, y = 1350 + random(`gy${i}`) * 300;
          return <path key={i} d={`M ${x} ${y} l ${30 + random(`a${i}`) * 40} ${10} l ${20} ${-18} l ${30} ${12}`} stroke="#5a3820" strokeWidth={4} fill="none" />;
        })}
        {/* los que le hicieron daño miran desde lejos */}
        {[[120, 0], [220, 0.2], [880, 0.1], [980, 0.3]].map(([x, d], i) => (
          <Persona key={i} pose={POSES.pie} x={x} y={1320} s={0.8} flip={x > 540} color="#4a2e22" opacity={lerp(t, [13.2 + d, 13.8 + d], [0, 0.9])} />
        ))}
        {/* lluvia de bendición */}
        <g opacity={bend}>
          <polygon points="470,0 610,0 700,1320 380,1320" fill="#fff0c0" opacity={0.25} />
          {Array.from({ length: 40 }).map((_, i) => {
            const y = ((random(`by${i}`) * 1320 + f * (6 + random(`bv${i}`) * 4)) % 1320);
            return <circle key={i} cx={420 + random(`bx${i}`) * 240} cy={y} r={4 + random(`br${i}`) * 4} fill="#ffe29a" />;
          })}
        </g>
        {/* brota vida alrededor */}
        {Array.from({ length: 12 }).map((_, i) => {
          const x = 300 + i * 45 + (i % 2) * 10, k = Math.max(0, Math.min(1, flores * 1.6 - i * 0.05));
          return (
            <g key={i} transform={`translate(${x} ${1330 + (i % 3) * 18})`} opacity={k}>
              <line x1={0} y1={0} x2={0} y2={-50 * k} stroke="#3f7a3a" strokeWidth={5} />
              <circle cx={0} cy={-50 * k} r={10 * k} fill={i % 2 ? "#ffd36e" : "#ff9aa8"} />
            </g>
          );
        })}
        <Persona pose={mezcla(POSES.pie, PP.brazos, lerp(t, [18.4, 19.2], [0, 1]))} x={540} y={1330} s={1.15} color="#1a0f0c" />
      </svg>
    </AbsoluteFill>
  );
};

// ================= 4. Yo honro a los que me honran, amo a los que me aman =================
const S4: Esc = ({ t, f }) => {
  const honra = lerp(t, [22.8, 23.6], [0, 1]);
  const amo = lerp(t, [26.6, 27.3], [0, 1]);
  return (
    <AbsoluteFill>
      <svg width={W} height={H}>
        <Fondo id="f4" top="#1a1638" mid="#4a3a6a" bot="#a8708a" />
        <Estrellas frame={f} opacity={0.7} />
        <Halo id="h4" x={540} y={260} r={600} o={honra} />
        <polygon points="480,-50 600,-50 640,1360 440,1360" fill="#fff0c0" opacity={0.22 * honra} />
        <path d="M -100 1360 Q 540 1300 1200 1360 L 1200 2400 L -100 2400 Z" fill="#140c1a" />
        <Persona pose={PP.adorar} x={520} y={1350} s={1.25} color="#050308" />
        {/* corona de luz */}
        <g transform={`translate(${520 + 14 * 1.25} ${1350 - 238 * 1.25 - 60})`} opacity={honra} style={{ filter: "drop-shadow(0 0 12px #ffcf6b)" }}>
          <path d="M -40 10 L -40 -20 L -20 0 L 0 -30 L 20 0 L 40 -20 L 40 10 Z" fill="#ffd36e" />
        </g>
        <path d="M 0 70 C -20 50 -100 10 -100 -45 C -100 -85 -60 -105 -32 -97 C -16 -92 -5 -80 0 -68 C 5 -80 16 -92 32 -97 C 60 -105 100 -85 100 -45 C 100 10 20 50 0 70 Z"
          fill="#ffcf6b" transform={`translate(540 560) scale(${amo * (1.2 + 0.06 * Math.sin(f / 5))})`} opacity={amo} style={{ filter: "drop-shadow(0 0 24px #ffcf6b)" }} />
      </svg>
    </AbsoluteFill>
  );
};

// ================= 5. Yo cuido a todos mis hijos, mi más bella creación =================
const S5: Esc = ({ t, f }) => {
  const cuida = lerp(t, [30.5, 31.5], [0, 1]);
  const crea = lerp(t, [33.4, 35.2], [0, 1]);
  const gente = [[160, 1, 0.8], [260, 0, 0.6], [340, 1, 0.9], [470, 0, 0.75], [560, 1, 0.55], [650, 0, 0.85], [760, 1, 0.65], [860, 0, 0.9], [950, 1, 0.7]];
  return (
    <AbsoluteFill>
      <svg width={W} height={H}>
        <Fondo id="f5" top="#050816" mid="#16224a" bot="#2c3a6a" />
        <Estrellas frame={f} n={140} opacity={1} />
        {/* la creación: galaxia que se enciende */}
        <g transform={`translate(540 560) rotate(${f * 0.2})`} opacity={crea}>
          {Array.from({ length: 160 }).map((_, i) => {
            const a = i * 0.35, r = 10 + i * 2.4;
            return <circle key={i} cx={Math.cos(a) * r} cy={Math.sin(a) * r * 0.55} r={2 + random(`gs${i}`) * 3} fill={i % 3 ? "#cfe0ff" : "#ffe29a"} opacity={0.9 - i / 220} />;
          })}
        </g>
        <path d="M -100 1360 Q 540 1270 1200 1360 L 1200 2400 L -100 2400 Z" fill="#0a0d1c" />
        {/* manto de luz que cubre a todos */}
        <path d={`M 60 1360 Q 540 ${1360 - 700 * cuida} 1020 1360`} fill="#ffe3a0" opacity={0.18 * cuida} />
        <path d={`M 60 1360 Q 540 ${1360 - 700 * cuida} 1020 1360`} fill="none" stroke="#ffd36e" strokeWidth={6} opacity={cuida} style={{ filter: "drop-shadow(0 0 12px #ffcf6b)" }} />
        {gente.map(([x, fl, s], i) => (
          <Persona key={i} pose={POSES.pieMira} x={x} y={1345} s={s} flip={!!fl} color="#03040a" opacity={lerp(t, [31.2 + i * 0.07, 31.6 + i * 0.07], [0, 1])} />
        ))}
      </svg>
    </AbsoluteFill>
  );
};

// ================= 6. No temas, lo malo ya pasó =================
const S6: Esc = ({ t, f }) => {
  const pasa = lerp(t, [38.4, 40.4], [0, 1]);
  return (
    <AbsoluteFill>
      <svg width={W} height={H}>
        <defs><filter id="nb6"><feGaussianBlur stdDeviation="45" /></filter></defs>
        <Fondo id="f6" top={mixC([20, 24, 40], [110, 160, 220], pasa)} mid={mixC([40, 44, 60], [190, 210, 230], pasa)} bot={mixC([60, 60, 72], [255, 224, 170], pasa)} />
        <circle cx={540} cy={760} r={130} fill="#fff4cf" opacity={pasa} />
        <Halo id="h6" x={540} y={760} r={520} o={pasa} />
        <g filter="url(#nb6)">
          {Array.from({ length: 8 }).map((_, i) => {
            const lado = i % 2 ? 1 : -1;
            return <ellipse key={i} cx={540 + lado * (120 + i * 30) + lado * pasa * 900} cy={500 + (i % 4) * 170} rx={380} ry={170} fill={i % 3 ? "#262a38" : "#1c1f2a"} />;
          })}
        </g>
        <Lluvia frame={f} n={140} angulo={12} vel={1.2} opacity={0.5 * (1 - pasa)} />
        <path d="M -100 1360 Q 540 1290 1200 1360 L 1200 2400 L -100 2400 Z" fill={mixC([16, 16, 22], [70, 110, 60], pasa)} />
        <Persona pose={mezcla(PP.cabizbajo, POSES.pieMira, pasa)} x={540} y={1345} s={1.2} color="#07060a" />
      </svg>
    </AbsoluteFill>
  );
};

// ================= 7. No te angusties, yo estoy aquí =================
const S7: Esc = ({ t, f }) => {
  const llega = lerp(t, [43.9, 44.8], [0, 1]);
  const calma = lerp(t, [45.2, 46.2], [0, 1]);
  return (
    <AbsoluteFill>
      <svg width={W} height={H}>
        <Fondo id="f7" top={mixC([10, 12, 24], [40, 34, 60], calma)} mid={mixC([24, 28, 46], [120, 80, 90], calma)} bot={mixC([30, 30, 50], [200, 140, 110], calma)} />
        <Halo id="h7" x={640} y={1150} r={460} o={llega} />
        <rect x={0} y={1360} width={W} height={600} fill="#08070c" />
        <g transform="translate(1500 0) scale(-1 1)">
          <FiguraLuz id="j7" x={760} y={1362} s={0.78} opacity={llega} brazo={0.42 * lerp(t, [44.6, 45.4], [0, 1])} />
        </g>
        <Persona pose={mezcla(PP.manosCara, PP.sentadoAlza, calma)} x={500} y={1362} s={1.25} color="#040308"
          temblor={(1 - calma) * Math.sin(f * 1.5) * 2} />
      </svg>
    </AbsoluteFill>
  );
};

// ================= 8. Nada ni nadie te hará daño: te cubro =================
const S8: Esc = ({ t, f }) => {
  const escudo = lerp(t, [51.9, 52.6], [0, 1]);
  const sangre = lerp(t, [53.5, 54.2], [0, 1]);
  return (
    <AbsoluteFill>
      <svg width={W} height={H}>
        <Fondo id="f8" top="#0b0710" mid="#2a1420" bot="#4a2028" />
        {/* cruz en la colina, al fondo */}
        <g opacity={0.35 + 0.65 * sangre} style={{ filter: `drop-shadow(0 0 ${20 * sangre}px #ff8a6a)` }}>
          <rect x={530} y={360} width={22} height={420} fill="#120a0e" />
          <rect x={450} y={450} width={182} height={20} fill="#120a0e" />
        </g>
        <Halo id="h8" x={541} y={560} r={420} c="#ff9a7a" o={sangre * 0.8} />
        <path d="M -100 1360 Q 540 1290 1200 1360 L 1200 2400 L -100 2400 Z" fill="#0c070a" />
        {/* flechas oscuras que rebotan en el escudo */}
        {Array.from({ length: 6 }).map((_, i) => {
          const lado = i % 2 ? 1 : -1;
          const k = ((t - 48.2 + i * 0.6) % 2.2) / 2.2;
          const lim = escudo > 0.5 ? 0.62 : 0.9;
          const kk = Math.min(k, lim);
          const x = 540 + lado * (620 - kk * 600), y = 820 + i * 70 + kk * 120;
          const rebote = escudo > 0.5 && k > lim ? (k - lim) * 3 : 0;
          return t > 48.2 ? (
            <g key={i} transform={`translate(${x + lado * rebote * 200} ${y - rebote * 260}) rotate(${lado > 0 ? 180 : 0})`} opacity={1 - rebote}>
              <line x1={-90} y1={0} x2={0} y2={0} stroke="#8a4a5a" strokeWidth={10} />
              <path d="M 6 0 L -24 -16 L -24 16 Z" fill="#8a4a5a" />
            </g>
          ) : null;
        })}
        <path d={`M 290 1362 A 250 ${330 * escudo} 0 0 1 790 1362`} fill="#ffe3a0" opacity={0.2 * escudo} />
        <path d={`M 290 1362 A 250 ${330 * escudo} 0 0 1 790 1362`} fill="none" stroke="#ffd36e" strokeWidth={7} opacity={escudo} style={{ filter: "drop-shadow(0 0 14px #ffcf6b)" }} />
        <Persona pose={mezcla(PP.cabizbajo, POSES.pieMira, escudo)} x={540} y={1350} s={1.1} color="#050308" />
      </svg>
      {/* cierre de la parte 1 */}
      <Grande t={t} desde={54.6} hasta={58.6} lineas={["Continuará…"]} y={330} size={110} sub="PARTE 1" />
      <div style={{ position: "absolute", top: 1560, width: W, textAlign: "center", color: "#fff",
        opacity: Math.min(lerp(t, [55.2, 55.9], [0, 1]), lerp(t, [57.9, 58.5], [1, 0], false)) }}>
        <div style={{ width: lerp(t, [55.2, 56.1], [0, 220]), height: 3, background: "#ffd98a", margin: "0 auto 26px" }} />
        <div style={{ fontFamily: SERIF, fontStyle: "italic", fontWeight: 600, fontSize: 92, textShadow: "0 4px 24px rgba(0,0,0,0.6)" }}>Misión Esperanza</div>
        <div style={{ fontFamily: SANS, fontWeight: 800, fontSize: 44, marginTop: 14, letterSpacing: 1, color: "#ffe2a0", textShadow: "0 3px 16px rgba(0,0,0,0.6)" }}>@lamisiondelroto</div>
      </div>
      <AbsoluteFill style={{ background: "#000", opacity: lerp(t, [57.9, 58.5], [0, 1], false) }} />
    </AbsoluteFill>
  );
};

const ESCENAS: [number, number, Esc][] = [
  [0, 5.9, S1],
  [5.9, 12.8, S2],
  [12.8, 21.7, S3],
  [21.7, 29.7, S4],
  [29.7, 36.9, S5],
  [36.9, 41.6, S6],
  [41.6, 47.9, S7],
  [47.9, 58.5, S8],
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
        fontWeight: 600, fontSize: 44, color: "#fff", opacity: 0.6 * lerp(t, [0.2, 0.8, 54.0, 54.5], [0, 1, 1, 0], false),
        textShadow: "0 2px 14px rgba(0,0,0,0.7)" }}>Misión Esperanza</div>
    </AbsoluteFill>
  );
};

export const DURACION_FRAMES = Math.round(DURACION * FPS);

// =============== Portada ===============
export const Portada: React.FC = () => {
  const t = 8.45;
  const f = Math.round(t * FPS);
  return (
    <AbsoluteFill style={{ background: "#0d0a18" }}>
      <AbsoluteFill style={{ transform: "translateY(250px) scale(1.32)", transformOrigin: "50% 50%" }}>
        <S2 t={t} f={f} />
      </AbsoluteFill>
      <AbsoluteFill style={{ background: "linear-gradient(180deg, rgba(10,6,16,0.9) 0%, rgba(10,6,16,0.6) 28%, rgba(10,6,16,0) 48%)" }} />
      <div style={{ position: "absolute", top: 230, width: W, textAlign: "center", color: "#fff" }}>
        <div style={{ fontFamily: SANS, fontWeight: 800, fontSize: 44, letterSpacing: 6, color: "#ffe2a0", textShadow: "0 3px 16px rgba(0,0,0,0.7)" }}>PARTE 1</div>
        <div style={{ fontFamily: SERIF, fontStyle: "italic", fontWeight: 600, fontSize: 150, lineHeight: 1.0, marginTop: 20,
          textShadow: "0 6px 40px rgba(0,0,0,0.7)" }}>Deja la ira<br />en mis manos.</div>
        <div style={{ width: 200, height: 3, background: "#ffd98a", margin: "34px auto 22px" }} />
        <div style={{ fontFamily: SERIF, fontStyle: "italic", fontWeight: 600, fontSize: 54, opacity: 0.92, textShadow: "0 3px 16px rgba(0,0,0,0.7)" }}>Misión Esperanza</div>
      </div>
    </AbsoluteFill>
  );
};

export { SANS, SERIF, mixC, Grande, Fondo, Halo, PP };
