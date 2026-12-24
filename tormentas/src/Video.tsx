import React from "react";
import { AbsoluteFill, Audio, staticFile, useCurrentFrame, random } from "remotion";
import { W, H, lerp, POSES, mezcla, Persona, FiguraLuz, Lluvia, Rayo, Estrellas } from "./parts";
import { Arbol, Corazon, CORAZON } from "./extra";
import { SANS, SERIF, mixC, Grande, Fondo, Halo, PP, FPS } from "./base";

export { FPS };
export const DURACION = 48.0;
type Esc = React.FC<{ t: number; f: number }>;

// ---------- Subtítulos ----------
type Pal = { w: string; t: number; k?: boolean };
const frase = (hasta: number, s: string) => {
  const ps: Pal[] = s.split(" ").map((x) => {
    const [w, t] = x.split("@");
    return { w: w.replace(/^\*/, ""), t: Number(t), ...(w.startsWith("*") ? { k: true } : {}) };
  });
  return { desde: ps[0].t, hasta, ps };
};
const FRASES = [
  frase(2.4, "El@0.0 *Señor@0.46 dice:@0.70 «Yo@0.96 *permití@1.08 que@1.72 te@1.84 pase,@1.96"),
  frase(6.1, "porque@2.42 eso@2.80 *forjó@3.02 tu@3.54 *fe,@3.68 *forjó@4.14 tu@5.24 *carácter.@5.40"),
  frase(8.6, "Experimentaste@6.14 *gracia.@7.94"),
  frase(13.4, "Tuviste@8.70 que@8.96 decir:@9.08 “Señor,@9.22 *ayúdame”,@9.56 y@10.60 *clamar@10.86 como@11.38 un@11.66 *niño@11.82 otra@12.14 vez».@12.30"),
  frase(17.4, "Las@13.72 *tormentas@14.24 siempre@14.76 nos@15.08 hacen@15.42 *mejores@15.66 personas.@15.90"),
  frase(21.85, "Muéstrame@17.74 a@18.26 alguien@18.38 que@18.66 *nunca@18.84 pasó@19.00 por@19.38 *tormenta@19.60 y@20.24 yo@20.26 te@20.42 mostraré@20.52 gente@21.10 *pequeña.@21.38"),
  frase(30.3, "Corazones@22.14 *encogidos,@23.98 faltos@24.80 de@25.92 *amor,@25.96 apegados@26.44 a@27.52 la@27.68 *ley@27.72 y@27.98 despegados@28.84 de@29.36 la@29.52 *gracia.@29.56"),
  frase(36.2, "Pero@30.54 muéstrame@31.06 a@31.50 alguien@31.58 que@31.72 *pasó@31.88 por@32.16 una@32.40 *tormenta,@32.54 y@33.04 no@33.06 necesariamente@33.14 una@33.66 *enfermedad,@33.96 una@34.54 *crisis.@34.98"),
  frase(43.6, "Aquel@36.38 que@36.90 tuvo@36.98 *tormentas@37.20 en@37.90 el@38.00 *matrimonio@38.10 sabe@38.82 *aconsejar,@39.12 sabe@40.06 *ayudar,@41.40 te@42.04 *entiende.@42.20"),
];
const trozos = FRASES.map((fr) => {
  const out: { desde: number; hasta: number; ps: Pal[] }[] = [];
  let cur: Pal[] = [];
  fr.ps.forEach((p, i) => {
    cur.push(p);
    const fin = /[,.:]$|”,$/.test(p.w) && cur.length >= 3;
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
const Nubes: React.FC<{ f: number; o?: number; c?: string; dx?: number }> = ({ f, o = 1, c = "#151826", dx = 0 }) => (
  <g opacity={o}>
    <defs><filter id="bN"><feGaussianBlur stdDeviation="38" /></filter></defs>
    <g filter="url(#bN)">
      {Array.from({ length: 9 }).map((_, i) => (
        <ellipse key={i} cx={(i * 160 + f * 0.6 + dx) % 1500 - 200} cy={250 + (i % 3) * 140} rx={300} ry={130} fill={c} />
      ))}
    </g>
  </g>
);
const Destello: React.FC<{ t: number; at: number[] }> = ({ t, at }) => {
  const o = Math.max(0, ...at.map((a) => lerp(t, [a, a + 0.05, a + 0.35], [0, 0.55, 0], false)));
  return <rect width={W} height={H} fill="#e8eeff" opacity={o} />;
};

// ================= 1. El Señor dice: yo permití que te pase =================
const S1: Esc = ({ t, f }) => {
  const luz = lerp(t, [0.4, 1.3], [0, 1]);
  return (
    <AbsoluteFill>
      <svg width={W} height={H}>
        <Fondo id="f1" top="#0a0c16" mid="#1e2436" bot="#2c3244" />
        <polygon points="470,-50 610,-50 660,1360 420,1360" fill="#fff0c0" opacity={0.2 * luz} />
        <Nubes f={f} />
        <Rayo x={260} opacity={lerp(t, [1.1, 1.15, 1.5], [0, 1, 0], false)} seed="r1" />
        <Lluvia frame={f} n={200} angulo={18} vel={1.5} opacity={0.6} />
        <Suelo c="#090a10" />
        <Persona pose={PP.cabizbajo} x={540} y={1350} s={1.15} color="#04050a" />
      </svg>
      <Destello t={t} at={[1.1]} />
    </AbsoluteFill>
  );
};

// ================= 2. Eso forjó tu fe, forjó tu carácter =================
const S2: Esc = ({ t, f }) => {
  const golpes = [3.02, 4.14, 5.40];
  const ultimo = Math.max(-1, ...golpes.filter((g) => t >= g));
  const desde = ultimo < 0 ? 99 : t - ultimo;
  const arriba = golpes.some((g) => t > g - 0.45 && t < g);
  const ang = arriba ? -55 : lerp(desde, [0, 0.4], [0, -20]);
  const forma = lerp(t, [2.6, 5.9], [0, 1]);
  const calor = 0.5 + 0.5 * Math.exp(-desde * 2);
  return (
    <AbsoluteFill>
      <svg width={W} height={H}>
        <Fondo id="f2" top="#0c0608" mid="#2a1210" bot="#3a1a12" />
        <Halo id="h2" x={540} y={1000} r={460} c="#ff9a4a" o={0.5 + 0.4 * calor} />
        {/* yunque */}
        <path d="M 330 1060 L 760 1060 Q 760 1110 700 1120 L 620 1130 L 640 1260 L 700 1300 L 380 1300 L 440 1260 L 460 1130 L 360 1110 Z" fill="#0d0a0c" />
        <rect x={0} y={1300} width={W} height={700} fill="#090607" />
        {/* metal al rojo que toma forma de corazón */}
        <g transform="translate(545 1010)">
          <rect x={-150 * (1 - forma)} y={-22} width={300 * (1 - forma)} height={44} rx={10} fill={mixC([255, 120, 40], [255, 220, 120], calor)} opacity={1 - forma} />
          <path d={CORAZON} transform={`scale(${0.32 * forma})`} fill={mixC([255, 110, 40], [255, 215, 120], forma)} style={{ filter: `drop-shadow(0 0 ${14 * calor}px #ffb060)` }} />
        </g>
        {/* chispas en cada golpe */}
        {golpes.map((g, gi) => t >= g && t < g + 0.7 ? Array.from({ length: 18 }).map((_, i) => {
          const a = random(`a${gi}${i}`) * Math.PI - Math.PI, v = 300 + random(`v${gi}${i}`) * 400, k = t - g;
          return <circle key={`${gi}-${i}`} cx={545 + Math.cos(a) * v * k} cy={1000 + Math.sin(a) * v * k + 600 * k * k} r={5} fill="#ffd27a" opacity={1 - k / 0.7} />;
        }) : null)}
        {/* martillo (la mano de Dios forjando) */}
        <g transform={`translate(830 1000) rotate(${ang})`}>
          <rect x={-300} y={-14} width={300} height={28} rx={8} fill="#2a1c16" />
          <rect x={-330} y={-60} width={80} height={120} rx={10} fill="#4a3a36" />
        </g>
      </svg>
    </AbsoluteFill>
  );
};

// ================= 3. Experimentaste gracia =================
const S3: Esc = ({ t, f }) => {
  const g = lerp(t, [7.8, 8.6], [0, 1]);
  return (
    <AbsoluteFill>
      <svg width={W} height={H}>
        <Fondo id="f3" top={mixC([14, 16, 30], [60, 70, 120], g)} mid={mixC([30, 34, 52], [170, 140, 150], g)} bot={mixC([40, 44, 60], [240, 200, 150], g)} />
        <Nubes f={f} o={1 - g * 0.8} />
        <Lluvia frame={f} n={160} angulo={10} vel={1.3} opacity={0.5 * (1 - g)} />
        <polygon points="460,-50 620,-50 740,1360 340,1360" fill="#fff0c0" opacity={0.08 + 0.3 * g} />
        {Array.from({ length: 45 }).map((_, i) => {
          const y = (random(`gy${i}`) * 1360 + f * (4 + random(`gv${i}`) * 3)) % 1360;
          return <circle key={i} cx={380 + random(`gx${i}`) * 320} cy={y} r={3 + random(`gr${i}`) * 4} fill="#ffe29a" opacity={0.2 + 0.8 * g} />;
        })}
        <Suelo c={mixC([10, 10, 16], [40, 34, 40], g)} />
        <Persona pose={mezcla(POSES.rezar, PP.adorar, g)} x={520} y={1352} s={1.25} color="#05040a" />
      </svg>
    </AbsoluteFill>
  );
};

// ================= 4. "Señor, ayúdame" — clamar como un niño =================
const S4: Esc = ({ t, f }) => {
  const nino = lerp(t, [11.4, 12.4], [0, 1]);
  const llega = lerp(t, [9.6, 10.6], [0, 1]);
  return (
    <AbsoluteFill>
      <svg width={W} height={H}>
        <Fondo id="f4" top="#0c0e1e" mid="#2a2a48" bot="#4a3a54" />
        <Estrellas frame={f} opacity={0.6} />
        <Halo id="h4" x={720} y={980} r={520} o={llega} />
        <Suelo c="#08080e" />
        <g transform="translate(1440 0) scale(-1 1)">
          <FiguraLuz id="j4" x={720} y={1352} s={0.95} opacity={llega} brazo={0.55 * llega} />
        </g>
        {/* adulto de rodillas que se vuelve niño con los brazos en alto */}
        <Persona pose={mezcla(POSES.alcanzar, { ...PP.brazos, head: [0, -300] }, nino)} x={430} y={1352} s={lerp(nino, [0, 1], [1.2, 0.72])} color="#04040a" />
      </svg>
    </AbsoluteFill>
  );
};

// ================= 5. Las tormentas siempre nos hacen mejores personas =================
const S5: Esc = ({ t, f }) => {
  const crece = lerp(t, [13.6, 16.6], [0.35, 1]);
  const sol = lerp(t, [15.6, 16.6], [0, 1]);
  return (
    <AbsoluteFill>
      <svg width={W} height={H}>
        <Fondo id="f5" top={mixC([12, 14, 26], [90, 130, 190], sol)} mid={mixC([30, 34, 50], [200, 200, 210], sol)} bot={mixC([40, 42, 56], [240, 210, 160], sol)} />
        <Nubes f={f} o={1 - sol} />
        <Rayo x={820} opacity={lerp(t, [14.2, 14.25, 14.6], [0, 1, 0], false)} seed="r5" />
        <Lluvia frame={f} n={200} angulo={22} vel={1.5} opacity={0.6 * (1 - sol)} />
        <rect x={0} y={1300} width={W} height={700} fill="#0c0a0a" />
        <g transform={`rotate(${(1 - sol) * Math.sin(f / 5) * 3} 540 1300)`}>
          <Arbol x={540} y={1300} alto={900 * crece} k={1} hojas={sol} seed="t5" glow={sol > 0.5} color="#120c0a" />
        </g>
        <g opacity={lerp(t, [14.6, 15.8], [0, 1])}>
          <Arbol x={540} y={1300} alto={420 * crece} k={1} raiz seed="t5r" color="#3a2a1e" grosor={30} />
        </g>
      </svg>
      <Destello t={t} at={[14.2]} />
    </AbsoluteFill>
  );
};

// ================= 6. Alguien que nunca pasó por tormenta: gente pequeña =================
const S6: Esc = ({ t, f }) => {
  const peq = lerp(t, [20.9, 21.8], [0, 1]);
  return (
    <AbsoluteFill>
      <svg width={W} height={H}>
        <Fondo id="f6" top="#9ac0e0" mid="#d8e4ea" bot="#e8dcc0" />
        <circle cx={820} cy={420} r={90} fill="#fff4cc" />
        <Suelo c="#9aa88a" />
        {/* cúpula de cristal: vida sin tormentas */}
        <path d="M 290 1340 A 250 330 0 0 1 790 1340 Z" fill="#ffffff" opacity={0.18} />
        <path d="M 290 1340 A 250 330 0 0 1 790 1340" fill="none" stroke="#ffffff" strokeWidth={6} opacity={0.8} />
        <ellipse cx={460} cy={1130} rx={20} ry={70} fill="#fff" opacity={0.4} transform="rotate(-25 460 1130)" />
        <Persona pose={POSES.pie} x={540} y={1340} s={lerp(peq, [0, 1], [1.0, 0.45])} color="#2a2a30" />
      </svg>
    </AbsoluteFill>
  );
};

// ================= 7. Corazones encogidos, faltos de amor, apegados a la ley... =================
const Tablas: React.FC<{ x: number; y: number; s: number; o: number }> = ({ x, y, s, o }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} opacity={o}>
    {[-1, 1].map((d) => (
      <g key={d} transform={`translate(${d * 92} 0)`}>
        <path d="M -85 120 L -85 -70 A 85 85 0 0 1 85 -70 L 85 120 Z" fill="#6a6a72" stroke="#3a3a40" strokeWidth={6} />
        {[0, 1, 2, 3, 4].map((i) => <line key={i} x1={-55} y1={-50 + i * 36} x2={55} y2={-50 + i * 36} stroke="#44444a" strokeWidth={6} />)}
      </g>
    ))}
  </g>
);
const S7: Esc = ({ t, f }) => {
  const encoge = lerp(t, [22.4, 24.6], [1, 0.4]);
  const amor = lerp(t, [25.8, 26.4], [0, 1]);
  const ley = lerp(t, [26.6, 27.8], [0, 1]);
  const despega = lerp(t, [28.8, 30.2], [0, 1]);
  return (
    <AbsoluteFill>
      <svg width={W} height={H}>
        <Fondo id="f7" top="#2a2a30" mid="#4a4a52" bot="#5a5a60" />
        {/* corazón que se encoge y pierde color */}
        <g opacity={1 - ley} transform={`translate(540 820) scale(${encoge})`}>
          <path d={CORAZON} fill={mixC([200, 60, 70], [90, 90, 96], amor)} />
          <path d={CORAZON} fill="none" stroke="#2a2a30" strokeWidth={10} />
        </g>
        <Suelo c="#1a1a1e" />
        <Tablas x={620} y={1170} s={0.9} o={ley} />
        <Persona pose={{ ...POSES.pie, lElbow: [40, -210], lHand: [80, -200], head: [20, -290] }} x={440} y={1350} s={1.05} color="#0c0c10" opacity={ley} />
        {/* la gracia se aleja */}
        <g opacity={ley} transform={`translate(${300 - despega * 380} ${560 - despega * 200})`}>
          <circle r={70} fill="#ffd98a" opacity={0.25} />
          <circle r={30} fill="#ffe7b0" style={{ filter: "drop-shadow(0 0 20px #ffcf6b)" }} />
        </g>
      </svg>
    </AbsoluteFill>
  );
};

// ================= 8. Alguien que pasó por una tormenta: enfermedad, crisis =================
const S8: Esc = ({ t, f }) => {
  const enf = lerp(t, [33.9, 34.4], [0, 1]) * (1 - lerp(t, [34.6, 34.9], [0, 1]));
  const cri = lerp(t, [34.9, 35.4], [0, 1]);
  const fase = t * 4;
  const ecg = Array.from({ length: 60 }).map((_, i) => {
    const x = i * 18, k = (i + f) % 30;
    const y = k === 10 ? -120 : k === 11 ? 90 : k === 12 ? -30 : 0;
    return `${i ? "L" : "M"} ${x} ${y}`;
  }).join(" ");
  return (
    <AbsoluteFill>
      <svg width={W} height={H}>
        <Fondo id="f8" top="#0a0b14" mid="#1e2232" bot="#2a2e40" />
        <Nubes f={f} />
        <Rayo x={720} opacity={lerp(t, [32.5, 32.55, 32.9], [0, 1, 0], false)} seed="r8" />
        <Lluvia frame={f} n={220} angulo={24} vel={1.6} opacity={0.6} />
        <g transform="translate(0 760)" opacity={enf}>
          <path d={ecg} stroke="#6affb0" strokeWidth={7} fill="none" style={{ filter: "drop-shadow(0 0 10px #6affb0)" }} />
        </g>
        <Suelo c="#08090e" />
        {/* grieta de crisis */}
        <path d="M 120 1330 L 260 1400 L 220 1480 L 380 1560 L 340 1700" stroke="#000" strokeWidth={14 * cri} fill="none" />
        <path d="M 980 1330 L 860 1420 L 920 1520 L 780 1640" stroke="#000" strokeWidth={14 * cri} fill="none" />
        <Persona pose={{ ...POSES.pie, head: [-14, -290], lKnee: [8 + Math.sin(fase) * 16, -96], lFoot: [Math.sin(fase) * 40, 0], rKnee: [-8 - Math.sin(fase) * 16, -96], rFoot: [-Math.sin(fase) * 40, 0] }}
          x={lerp(t, [30.3, 36.2], [360, 640], false)} y={1345} s={1.1} color="#04050a" />
      </svg>
      <Destello t={t} at={[32.5]} />
    </AbsoluteFill>
  );
};

// ================= 9. Tormentas en el matrimonio: sabe aconsejar, ayudar, te entiende =================
const S9: Esc = ({ t, f }) => {
  const calma = lerp(t, [36.4, 38.4], [0, 1]);
  const ayuda = lerp(t, [38.8, 40.0], [0, 1]);
  const entiende = lerp(t, [42.0, 42.9], [0, 1]);
  const pareja = 1 - lerp(t, [38.6, 39.2], [0, 1]);
  return (
    <AbsoluteFill>
      <svg width={W} height={H}>
        <Fondo id="f9" top={mixC([20, 22, 40], [60, 60, 110], calma)} mid={mixC([40, 40, 60], [200, 130, 110], calma)} bot={mixC([50, 50, 66], [255, 190, 120], calma)} />
        <circle cx={540} cy={1120} r={150} fill="#fff0c8" opacity={calma} />
        <Halo id="h9" x={540} y={1120} r={560} o={calma} />
        <Nubes f={f} o={1 - calma} dx={calma * 900} />
        <Suelo c="#0a0709" />
        {/* la pareja que pasó la tormenta, de la mano */}
        <g opacity={pareja}>
          <Persona pose={{ ...POSES.pie, lElbow: [30, -180], lHand: [60, -150] }} x={460} y={1350} s={1.12} color="#05040a" />
          <Persona pose={{ ...POSES.pie, lElbow: [30, -180], lHand: [60, -150] }} x={620} y={1350} s={1.02} flip color="#05040a" />
        </g>
        {/* ahora ayuda a otro que está en su tormenta */}
        <g opacity={ayuda}>
          <Persona pose={PP.manosCara} x={640} y={1362} s={1.15} color="#07060a" />
          <Persona pose={{ ...POSES.pie, head: [16, -290], lElbow: [60, -220], lHand: [118, -200] }} x={430} y={1350} s={1.15} color="#05040a" />
        </g>
        {/* dos corazones de oro: el que entiende y el que es entendido */}
        <g opacity={entiende}>
          <Corazon x={470} y={1350 - 210 * 1.15} s={0.12} oro={1} brillo={1} apertura={0} />
          <Corazon x={690} y={1362 - 110 * 1.15} s={0.1} oro={1} brillo={1} apertura={0} />
        </g>
      </svg>
    </AbsoluteFill>
  );
};

// ================= 10. Cierre =================
const S10: Esc = ({ t, f }) => (
  <AbsoluteFill>
    <svg width={W} height={H}>
      <Fondo id="f10" top="#1a1430" mid="#6a3a4a" bot="#c07a5a" />
      <Halo id="h10" x={540} y={860} r={620} o={0.8} />
      <g transform={`translate(540 760) scale(${0.55 + 0.02 * Math.sin(f / 6)})`}>
        <Corazon x={0} y={0} s={1} oro={1} brillo={1} apertura={0} />
      </g>
    </svg>
    <Grande t={t} desde={43.2} hasta={48.1} lineas={["Tu tormenta", "te está forjando."]} y={300} size={110} />
    <div style={{ position: "absolute", top: 1440, width: W, textAlign: "center", color: "#fff",
      opacity: Math.min(lerp(t, [44.2, 44.9], [0, 1]), lerp(t, [47.4, 48.0], [1, 0], false)) }}>
      <div style={{ width: lerp(t, [44.2, 45.1], [0, 220]), height: 3, background: "#ffd98a", margin: "0 auto 26px" }} />
      <div style={{ fontFamily: SERIF, fontStyle: "italic", fontWeight: 600, fontSize: 92, textShadow: "0 4px 24px rgba(0,0,0,0.6)" }}>Misión Esperanza</div>
      <div style={{ fontFamily: SANS, fontWeight: 800, fontSize: 44, marginTop: 14, letterSpacing: 1, color: "#ffe2a0", textShadow: "0 3px 16px rgba(0,0,0,0.6)" }}>@lamisiondelroto</div>
    </div>
    <AbsoluteFill style={{ background: "#000", opacity: lerp(t, [47.4, 48.0], [0, 1], false) }} />
  </AbsoluteFill>
);

const ESCENAS: [number, number, Esc][] = [
  [0, 2.4, S1],
  [2.4, 6.0, S2],
  [6.0, 8.6, S3],
  [8.6, 13.5, S4],
  [13.5, 17.5, S5],
  [17.5, 21.9, S6],
  [21.9, 30.3, S7],
  [30.3, 36.2, S8],
  [36.2, 43.1, S9],
  [43.1, 48.0, S10],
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
        fontWeight: 600, fontSize: 44, color: "#fff", opacity: 0.6 * lerp(t, [0.2, 0.8, 42.8, 43.3], [0, 1, 1, 0], false),
        textShadow: "0 2px 14px rgba(0,0,0,0.7)" }}>Misión Esperanza</div>
    </AbsoluteFill>
  );
};

export const Portada: React.FC = () => {
  const t = 5.68, f = Math.round(t * FPS);
  return (
    <AbsoluteFill style={{ background: "#0c0608" }}>
      <AbsoluteFill style={{ transform: "translateY(260px) scale(1.25)" }}><S2 t={t} f={f} /></AbsoluteFill>
      <AbsoluteFill style={{ background: "linear-gradient(180deg, rgba(12,6,8,0.9) 0%, rgba(12,6,8,0.55) 30%, rgba(12,6,8,0) 48%)" }} />
      <div style={{ position: "absolute", top: 240, width: W, textAlign: "center", color: "#fff" }}>
        <div style={{ fontFamily: SERIF, fontStyle: "italic", fontWeight: 600, fontSize: 132, lineHeight: 1.0, textShadow: "0 6px 40px rgba(0,0,0,0.7)" }}>
          Dios permitió<br />tu tormenta.</div>
        <div style={{ fontFamily: SANS, fontWeight: 800, fontSize: 46, marginTop: 30, color: "#ffe2a0", letterSpacing: 2, textShadow: "0 3px 16px rgba(0,0,0,0.7)" }}>
          Esto es lo que estaba haciendo</div>
        <div style={{ width: 200, height: 3, background: "#ffd98a", margin: "34px auto 22px" }} />
        <div style={{ fontFamily: SERIF, fontStyle: "italic", fontWeight: 600, fontSize: 54, opacity: 0.92, textShadow: "0 3px 16px rgba(0,0,0,0.7)" }}>Misión Esperanza</div>
      </div>
    </AbsoluteFill>
  );
};
