import React from "react";
import { AbsoluteFill, Audio, staticFile, useCurrentFrame, random, delayRender, continueRender } from "remotion";
import { FRASES, FPS, DURACION } from "./data";
import { W, H, lerp, POSES, mezcla, Persona, FiguraLuz, Chispas, Estrellas, Camara } from "./parts";
import { P, correr, Orbe, Biblia, Corazon, Reloj, RelojArena, Arbol, Puerta, Paloma, Llama } from "./extra";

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

const Cielo: React.FC<{ id: string; top: string; mid: string; bot: string; y?: number; h?: number }> = ({ id, top, mid, bot, y = -600, h = 3200 }) => (
  <>
    <defs>
      <linearGradient id={id} x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stopColor={top} /><stop offset="0.5" stopColor={mid} /><stop offset="0.68" stopColor={bot} />
      </linearGradient>
    </defs>
    <rect x={-1500} y={y} width={4000} height={h} fill={`url(#${id})`} />
  </>
);

const TituloSerif: React.FC<{ t: number; desde: number; hasta: number; texto: string; y: number; size: number; color?: string }> = ({
  t, desde, hasta, texto, y, size, color = "#fff",
}) => {
  const k = lerp(t, [desde, desde + 0.5], [0, 1]);
  const o = Math.min(k, lerp(t, [hasta - 0.4, hasta], [1, 0], false));
  return (
    <div style={{ position: "absolute", top: y, width: W, textAlign: "center", fontFamily: SERIF, fontStyle: "italic", fontWeight: 600,
      fontSize: size, lineHeight: 1.05, color, opacity: o, transform: `translateY(${(1 - k) * 40}px)`, filter: `blur(${(1 - k) * 8}px)`,
      textShadow: "0 5px 30px rgba(0,0,0,0.55)" }}>{texto}</div>
  );
};

// ================= 1. Biblia: "La palabra de Dios dice hoy, Romanos 8:28" =================
const S1Biblia: Esc = ({ t, f }) => (
  <AbsoluteFill>
    <svg width={W} height={H}>
      <Camara fx={540} fy={1000} s={lerp(t, [0, 3.3], [1.0, 1.1], false)}>
        <Cielo id="c1" top="#0b1330" mid="#3a3560" bot="#e98a4a" y={-600} h={2100} />
        <rect x={-800} y={1020} width={2700} height={300} fill="#1b2340" />
        {Array.from({ length: 10 }).map((_, i) => (
          <line key={i} x1={-200 + ((i * 210 + f * 2) % 1500)} y1={1050 + i * 24} x2={-80 + ((i * 210 + f * 2) % 1500)} y2={1050 + i * 24}
            stroke="#f5b27a" strokeWidth={4} opacity={0.35} strokeLinecap="round" />
        ))}
        <rect x={-800} y={1300} width={2700} height={1400} fill="#120d12" />
        <Biblia x={540} y={1330} s={1.35} f={f} luz={lerp(t, [0.1, 1.4], [0.15, 1])} />
      </Camara>
      <Chispas frame={f} n={50} opacity={0.8} seed="s1" cy={1000} />
    </svg>
    <TituloSerif t={t} desde={1.75} hasta={3.5} texto="Romanos 8:28" y={520} size={170} />
  </AbsoluteFill>
);

// ================= 2. Perseguir =================
const S2Persigue: Esc = ({ t, f }) => {
  const prisa = lerp(t, [6.5, 6.9], [0, 1]);
  const fase = f / 2.4 + Math.max(0, t - 6.6) * 30 * (1 / 1.3 - 1 / 2.4);
  const avance = t * 260 + Math.max(0, t - 6.6) * 300;
  const orbX = lerp(t, [3.3, 8.0], [740, 880], false);
  const orbR = lerp(t, [3.3, 8.0], [46, 26], false);
  return (
    <AbsoluteFill>
      <svg width={W} height={H}>
        <Cielo id="c2" top="#2a2150" mid="#a2526a" bot="#f2a35c" />
        <circle cx={760} cy={1120} r={130} fill="#ffd9a0" opacity={0.5} />
        {[0, 1, 2].map((capa) => {
          const vel = [0.15, 0.4, 1][capa];
          const col = ["#7b3f5f", "#4a2645", "#1d1220"][capa];
          const y0 = [1180, 1300, 1420][capa];
          const off = -((avance * vel) % 800);
          let d = `M ${off - 800} 2000`;
          for (let x = off - 800; x <= W + 800; x += 200) d += ` L ${x} ${y0 - 40 * Math.sin((x - off) / 127 + capa) - 30 * Math.sin((x - off) / 61)}`;
          d += ` L ${W + 800} 2000 Z`;
          return <path key={capa} d={d} fill={col} />;
        })}
        <Orbe id="o2" x={orbX} y={1040 + Math.sin(f / 8) * 18} r={orbR} />
        {/* líneas de velocidad cuando se desespera */}
        {Array.from({ length: 12 }).map((_, i) => {
          const y = 1100 + random(`sl${i}`) * 300;
          const x = W - ((f * 60 + random(`sx${i}`) * 1200) % 1400);
          return <line key={i} x1={x} y1={y} x2={x + 160} y2={y} stroke="#fff" strokeWidth={4} opacity={0.5 * prisa} strokeLinecap="round" />;
        })}
        <Persona pose={correr(fase)} x={340} y={1418 - Math.abs(Math.sin(fase)) * 14} s={1.15} color="#0c0710" />
      </svg>
    </AbsoluteFill>
  );
};

// ================= 3. Forzar, rogar, miedo =================
const S3Forzar: Esc = ({ t, f }) => {
  const fase = t < 9.62 ? 0 : t < 11.25 ? 1 : 2;
  const empuje = t > 8.9 && t < 9.6 ? Math.sin(f * 1.9) * 4 : 0;
  const sombra = lerp(t, [11.3, 12.4], [0, 1]);
  const palabras: [string, number, number][] = [["FORZARLO", 9.0, 11.95], ["ROGARLO", 9.66, 12.1], ["MIEDO A PERDERLO", 11.36, 12.25]];
  return (
    <AbsoluteFill style={{ background: "#0a0810" }}>
      <svg width={W} height={H}>
        <defs>
          <radialGradient id="foco3" cx="50%" cy="62%" r="55%"><stop offset="0" stopColor="#3a3150" /><stop offset="1" stopColor="#0a0810" /></radialGradient>
          <radialGradient id="som3"><stop offset="0.55" stopColor="#000" stopOpacity="0" /><stop offset="1" stopColor="#000" stopOpacity="0.95" /></radialGradient>
        </defs>
        <rect width={W} height={H} fill="url(#foco3)" />
        <rect x={0} y={1440} width={W} height={480} fill="#060509" />
        <g transform={`translate(${empuje} 0)`}>
          <Puerta id="p3" x={820} y={1440} s={1.45} abre={0} oscura />
        </g>
        {fase === 0 ? <Persona pose={P.empujar} x={560} y={1440} s={1.3} /> : null}
        {fase === 1 ? <Persona pose={POSES.rezar} x={590} y={1440} s={1.3} /> : null}
        {fase === 2 ? (
          <>
            <Persona pose={P.abrazarOrbe} x={500} y={1440} s={1.3} temblor={Math.sin(f * 1.6) * 2} />
            <Orbe id="o3" x={544} y={1140} r={22} o={0.6 + 0.4 * random(`fl${Math.floor(f / 2)}`)} />
          </>
        ) : null}
        <rect width={W} height={H} fill="url(#som3)" opacity={sombra} />
      </svg>
      <div style={{ position: "absolute", top: 300, width: W, textAlign: "center", fontFamily: SANS, fontWeight: 800, color: "#fff" }}>
        {palabras.map(([w, a, tach], i) => {
          const k = lerp(t, [a - 0.05, a + 0.2], [0, 1]);
          const x = lerp(t, [tach, tach + 0.25], [0, 1]);
          return (
            <div key={i} style={{ position: "relative", display: "table", margin: "0 auto 26px", fontSize: i === 2 ? 72 : 96,
              opacity: k * (1 - 0.35 * x), transform: `scale(${0.8 + 0.2 * k})`, letterSpacing: 3, textShadow: "0 4px 24px rgba(0,0,0,0.7)" }}>
              {w}
              <div style={{ position: "absolute", left: -10, top: "52%", height: 10, borderRadius: 5, background: "#ffcf6b", width: `calc(${x * 100}% + 20px)` }} />
            </div>
          );
        })}
      </div>
    </AbsoluteFill>
  );
};

// ================= 4. Llega con paz + permanece =================
const S4Paz: Esc = ({ t, f }) => {
  const c = lerp(t, [15.5, 17.3], [0, 2], false); // dos ciclos día-noche
  const noche = (1 - Math.cos(2 * Math.PI * c)) / 2;
  const top = mixC([60, 90, 150], [10, 14, 40], noche);
  const mid = mixC([240, 170, 140], [30, 34, 80], noche);
  const bot = mixC([255, 210, 150], [40, 50, 100], noche);
  const solA = 2 * Math.PI * c;
  const bajar = lerp(t, [13.0, 14.7], [0, 1]);
  const handX = 540 + 72 * 1.25, handY = 1430 - 215 * 1.25;
  return (
    <AbsoluteFill>
      <svg width={W} height={H}>
        <Cielo id="c4" top={top} mid={mid} bot={bot} />
        <Estrellas frame={f} opacity={noche} />
        {c > 0 ? (
          <>
            <circle cx={540 + Math.sin(solA) * 420} cy={1000 - Math.cos(solA) * 500} r={70} fill="#fff4cf" opacity={1 - noche} />
            <circle cx={540 - Math.sin(solA) * 420} cy={1000 + Math.cos(solA) * 500} r={50} fill="#e8eeff" opacity={noche} />
          </>
        ) : <circle cx={780} cy={980} r={90} fill="#fff1c8" opacity={0.9} />}
        <rect x={0} y={1080} width={W} height={300} fill={mixC([70, 90, 140], [12, 16, 40], noche)} />
        {Array.from({ length: 12 }).map((_, i) => (
          <line key={i} x1={((i * 170 + f * 1.5) % 1300) - 150} y1={1100 + i * 22} x2={((i * 170 + f * 1.5) % 1300) - 40} y2={1100 + i * 22}
            stroke="#ffe0b0" strokeWidth={4} opacity={0.35 * (1 - noche)} strokeLinecap="round" />
        ))}
        <rect x={0} y={1380} width={W} height={600} fill={mixC([60, 44, 50], [8, 8, 16], noche)} />
        <Paloma x={lerp(t, [12.8, 15.2], [-120, 1250], false)} y={700 + Math.sin(f / 10) * 30} s={1.1} f={f} />
        <Persona pose={P.sostener} x={540} y={1430} s={1.25} color="#0d0910" />
        <Orbe id="o4" x={lerp(bajar, [0, 1], [700, handX], false)} y={lerp(bajar, [0, 1], [260, handY - 30], false)} r={34}
          pulso={0.5 + 0.5 * Math.sin(f / 6)} />
      </svg>
    </AbsoluteFill>
  );
};

// ================= 5. Corazón: "se acomoda sin romperte" =================
const S5Corazon: Esc = ({ t, f }) => (
  <AbsoluteFill style={{ background: "radial-gradient(circle at 50% 45%, #3b1a2a 0%, #120810 70%)" }}>
    <svg width={W} height={H}>
      <Chispas frame={f} n={40} opacity={lerp(t, [19.0, 19.6], [0.2, 1])} seed="s5" />
      <Corazon x={540} y={880 + Math.sin(f / 14) * 8} s={1.45 + 0.04 * Math.sin(f / 9) * lerp(t, [19.2, 19.6], [0, 1])}
        apertura={lerp(t, [17.6, 18.3, 18.95], [1, 1, 0])} oro={lerp(t, [18.7, 19.7], [0, 1])} brillo={lerp(t, [19.1, 19.9], [0, 1])} />
    </svg>
  </AbsoluteFill>
);

// ================= 6. Confía y descansa =================
const S6Descansa: Esc = ({ t, f }) => (
  <AbsoluteFill>
    <svg width={W} height={H}>
      <Camara fx={540} fy={1150} s={lerp(t, [20.2, 22.2], [1.0, 1.1], false)}>
        <Cielo id="c6" top="#0b1026" mid="#27305a" bot="#6a5a7a" />
        <Estrellas frame={f} opacity={0.8} />
        <circle cx={800} cy={520} r={60} fill="#f2f0dc" />
        <rect x={-800} y={1420} width={2700} height={900} fill="#0a0c14" />
        <Arbol x={330} y={1430} alto={1050} k={1} color="#06070c" hojas={1} seed="d6" grosor={70} />
        <FiguraLuz id="f6" x={790} y={1425} s={0.7} opacity={lerp(t, [20.4, 21.2], [0, 0.95])} brillo={0.7} />
        <Persona pose={P.descanso} x={400} y={1428} s={1.3} color="#05060b" />
      </Camara>
      {Array.from({ length: 22 }).map((_, i) => (
        <circle key={i} cx={random(`ff${i}`) * W + Math.sin(f / 20 + i) * 30} cy={900 + random(`fy${i}`) * 700 + Math.cos(f / 25 + i) * 20}
          r={4} fill="#ffe58a" opacity={0.4 + 0.6 * Math.max(0, Math.sin(f / 8 + i * 2))} />
      ))}
    </svg>
  </AbsoluteFill>
);

// ================= 7. Respuesta inmediata: afirma tu fe =================
const S7Fe: Esc = ({ t, f }) => {
  const hx = 540 + 54 * 1.3, hy = 1460 - 197 * 1.3;
  const sube = lerp(t, [22.85, 23.2], [0, 1], false);
  const baja = lerp(t, [23.4, 23.6], [0, 1], false);
  const flash = lerp(t, [23.5, 23.6, 24.0], [0, 1, 0], false);
  const llama = t < 23.55 ? 0 : lerp(t, [23.55, 24.0, 24.95, 25.25], [0.3, 0.6, 0.7, 1.5]);
  return (
    <AbsoluteFill style={{ background: "#070a18" }}>
      <svg width={W} height={H}>
        <defs>
          <radialGradient id="luz7"><stop offset="0" stopColor="#46588f" stopOpacity="0.8" /><stop offset="1" stopColor="#46588f" stopOpacity="0" /></radialGradient>
          <linearGradient id="col7" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#fff6d6" stopOpacity="0.1" /><stop offset="1" stopColor="#fff6d6" stopOpacity="0.9" /></linearGradient>
        </defs>
        <Estrellas frame={f} opacity={0.6} />
        <ellipse cx={560} cy={1250} rx={360} ry={330} fill="url(#luz7)" />
        <rect x={0} y={1460} width={W} height={460} fill="#03040a" />
        {sube > 0 && sube < 1 ? <Orbe id="o7" x={hx} y={lerp(sube, [0, 1], [hy, -80], false)} r={16} /> : null}
        <polygon points={`${hx - 40},-50 ${hx + 40},-50 ${hx + 70},${-50 + (hy + 50) * baja} ${hx - 70},${-50 + (hy + 50) * baja}`}
          fill="url(#col7)" opacity={baja * lerp(t, [24.2, 25.2], [1, 0.25], false)} />
        <Persona pose={POSES.rezar} x={540} y={1460} s={1.3} />
        {llama > 0 ? <Llama x={hx} y={hy - 4} s={llama} f={f} /> : null}
      </svg>
      <AbsoluteFill style={{ background: "#fff8e6", opacity: flash * 0.7 }} />
    </AbsoluteFill>
  );
};

// ================= 8. Si parece tardar: formando tu carácter =================
const S8Tardar: Esc = ({ t, f }) => (
  <AbsoluteFill>
    <svg width={W} height={H}>
      <Cielo id="c8" top="#4f7fb8" mid="#a9c3dc" bot="#f3dcb5" />
      <path d="M -100 1320 Q 300 1250 700 1300 Q 1000 1340 1200 1290 L 1200 2000 L -100 2000 Z" fill="#7c8f6a" />
      <rect x={-100} y={1430} width={1300} height={600} fill="#3e4a32" />
      <RelojArena x={210} y={520} s={0.62} k={lerp(t, [25.4, 28.4], [0.05, 0.95], false)} f={f} />
      <g transform={`rotate(${Math.sin(f / 12) * 1.5} 720 1440)`}>
        <Arbol x={720} y={1440} alto={lerp(t, [26.5, 28.4], [200, 560])} k={lerp(t, [26.3, 28.3], [0.15, 1])} color="#3a2a1e" seed="t8" grosor={40} />
      </g>
      <Persona pose={POSES.pieMira} x={300} y={1440} s={1.05} color="#1b1a22" />
    </svg>
  </AbsoluteFill>
);

// ================= 9. Silencio: obrando en lo invisible, algo mayor =================
const S9Silencio: Esc = ({ t, f }) => {
  const fy = t < 30.7 ? 1000 : t < 32.7 ? lerp(t, [30.7, 31.4], [1000, 1700]) : lerp(t, [32.6, 33.3], [1700, 1000]);
  const s = lerp(t, [33.8, 35.0], [1, 0.62]);
  const fyF = t > 33.8 ? lerp(t, [33.8, 35.0], [1000, 880]) : fy;
  const oro = lerp(t, [33.8, 34.6], [0, 1]);
  const burbuja = Math.min(lerp(t, [32.95, 33.3], [0, 1]), lerp(t, [34.5, 35.0], [1, 0.35], false));
  return (
    <AbsoluteFill>
      <svg width={W} height={H}>
        <Camara fx={540} fy={fyF} s={s}>
          <Cielo id="c9" top={mixC([10, 14, 32], [40, 30, 70], oro)} mid={mixC([30, 40, 70], [200, 120, 110], oro)} bot={mixC([60, 70, 100], [255, 200, 140], oro)} y={-2200} h={3500} />
          <rect x={-1500} y={1250} width={4000} height={60} fill="#e8eef8" />
          <rect x={-1500} y={1300} width={4000} height={1600} fill="#1e140f" />
          {Array.from({ length: 30 }).map((_, i) => (
            <circle key={i} cx={random(`pb${i}`) * 2400 - 700} cy={1380 + random(`pby${i}`) * 1400} r={6 + random(`pbr${i}`) * 14} fill="#2c1e16" />
          ))}
          <Arbol x={620} y={1270} alto={1000} k={lerp(t, [31.0, 32.7], [0, 1])} raiz color="#ffcf6b" seed="r9" grosor={22} glow />
          <Arbol x={620} y={1255} alto={1700} k={lerp(t, [33.8, 35.1], [0, 1])} color="#5a3a1e" seed="g9" grosor={90} glow />
          <Persona pose={POSES.pieMira} x={300} y={1252} s={0.95} color="#0c0a12" />
          {/* lo que imaginas: un brote pequeño */}
          <g opacity={burbuja} transform="translate(150 800)">
            <circle cx={120} cy={0} r={95} fill="#fff" />
            <circle cx={60} cy={130} r={16} fill="#fff" />
            <circle cx={36} cy={168} r={9} fill="#fff" />
            <path d="M 120 50 L 120 0 M 120 15 Q 90 -10 80 -30 M 120 5 Q 150 -20 160 -40" stroke="#4c7a3a" strokeWidth={9} fill="none" strokeLinecap="round" />
          </g>
        </Camara>
        {Array.from({ length: 80 }).map((_, i) => {
          const sp = 1 + random(`sn${i}`) * 1.5;
          const y = ((random(`sny${i}`) * H + f * sp * 3) % H);
          const x = random(`snx${i}`) * W + Math.sin(f / 20 + i) * 20;
          return <circle key={i} cx={x} cy={y} r={3 + random(`snr${i}`) * 4} fill={oro > 0.5 ? "#ffe29a" : "#ffffff"} opacity={0.75} />;
        })}
      </svg>
    </AbsoluteFill>
  );
};

// ================= 10. El tiempo de Dios + adelantar el milagro =================
const S10Reloj: Esc = ({ t, f }) => {
  const giro = lerp(t, [35.5, 37.0], [1, 0]);
  const min0 = -giro * 360 * 5;
  const pull = lerp(t, [39.8, 41.0], [0, 1]);
  const snap = lerp(t, [41.85, 42.05], [0, 1], false);
  const minA = min0 + 28 * pull * (1 - snap) + (snap > 0 ? Math.sin(snap * Math.PI * 3) * 6 * (1 - snap) : 0);
  const pulso = lerp(t, [37.0, 37.15, 37.9], [0, 1, 0.5], false);
  const cx = 540, cy = 780, s = 1.0;
  const a = (minA * Math.PI) / 180;
  const tip = [cx + Math.sin(a) * 225 * s, cy - Math.cos(a) * 225 * s];
  const pers = t > 38.9;
  const cae = lerp(t, [41.95, 42.3], [0, 1]);
  const pose = mezcla(mezcla(POSES.pieMira, P.tirar, lerp(t, [39.6, 39.9], [0, 1])), POSES.abrazado, cae);
  const px = 800, py = 1560, ps = 1.0;
  const mano = [px + pose.lHand[0] * ps, py + pose.lHand[1] * ps];
  return (
    <AbsoluteFill>
      <svg width={W} height={H}>
        <Cielo id="c10" top="#3a3a78" mid="#e3897a" bot="#ffd6a0" />
        <circle cx={cx} cy={cy} r={360 + pulso * 140} fill="none" stroke="#ffe3a0" strokeWidth={8} opacity={pulso} />
        <Reloj x={cx} y={cy} s={s} min={minA} hora={min0 / 12} brillo={lerp(t, [37.0, 37.5], [0, 1])} />
        <path d="M -100 1500 Q 400 1440 1200 1520 L 1200 2000 L -100 2000 Z" fill="#2a1a28" />
        {pers ? (
          <g opacity={lerp(t, [38.9, 39.3], [0, 1])}>
            {t < 41.95 ? <path d={`M ${tip[0]} ${tip[1]} Q ${(tip[0] + mano[0]) / 2} ${(tip[1] + mano[1]) / 2 + 80 * (1 - pull)} ${mano[0]} ${mano[1]}`}
              stroke="#c9a56a" strokeWidth={6} fill="none" /> : null}
            <Persona pose={pose} x={px} y={py} s={ps} color="#140b14" />
          </g>
        ) : null}
      </svg>
    </AbsoluteFill>
  );
};

// ================= 11. Alineando personas, abriendo puertas, cerrando =================
const S11Puertas: Esc = ({ t, f }) => {
  const gris = lerp(t, [44.6, 45.6], [1, 0]);
  const calor = lerp(t, [44.7, 46.0], [0, 1]);
  const fx = lerp(t, [44.7, 51.6], [500, 580]);
  const gente = [380, 520, 660, 800];
  const portazo = lerp(t, [49.25, 49.45], [0, 1], false);
  const tiembla = t > 49.45 && t < 49.8 ? Math.sin(f * 3) * 6 : 0;
  return (
    <AbsoluteFill>
      <svg width={W} height={H}>
        <defs>
          <radialGradient id="cal11" cx="60%" cy="55%" r="60%"><stop offset="0" stopColor="#ffd98a" stopOpacity="0.7" /><stop offset="1" stopColor="#ffb35c" stopOpacity="0" /></radialGradient>
        </defs>
        <Camara fx={fx} fy={1150} s={1.0}>
          <Cielo id="c11" top="#2a2440" mid="#5a4a6a" bot="#9a7a7a" />
          <rect x={-800} y={-600} width={2700} height={3000} fill="url(#cal11)" opacity={calor} />
          <rect x={-800} y={1320} width={2700} height={900} fill="#1c1420" />
          <path d={`M 120 1480 L 1150 1360`} stroke="#ffd36e" strokeWidth={6} strokeDasharray="18 16" pathLength={1}
            opacity={lerp(t, [46.6, 47.3], [0, 0.9])} />
          <Puerta id="d1" x={540} y={1320} s={0.75} abre={lerp(t, [47.6, 48.2], [0, 1])} />
          <Puerta id="d2" x={750} y={1320} s={0.75} abre={lerp(t, [48.1, 48.7], [0, 1])} />
          <g transform={`translate(${tiembla} 0)`}>
            <Puerta id="d3" x={960} y={1320} s={0.75} abre={0.55 * (1 - portazo)} oscura />
            {t > 49.5 ? (
              <g transform="translate(960 1180)" opacity={lerp(t, [49.5, 49.8], [0, 1])}>
                <rect x={-34} y={-10} width={68} height={56} rx={8} fill="#ffcf6b" />
                <path d="M -20 -10 L -20 -32 Q 0 -58 20 -32 L 20 -10" stroke="#ffcf6b" strokeWidth={10} fill="none" />
              </g>
            ) : null}
          </g>
          {gente.map((x, i) => {
            const k = lerp(t, [46.2 + i * 0.15, 46.9 + i * 0.15], [0, 1]);
            const desde = i % 2 ? 1400 : -300;
            return <Persona key={i} pose={POSES.pie} x={desde + (x - desde) * k} y={1470 - i * 30} s={0.72} color="#2a1d2c"
              opacity={k} />;
          })}
          <rect x={70} y={1388} width={230} height={14} rx={6} fill="#0c0810" />
          <rect x={80} y={1400} width={12} height={90} fill="#0c0810" />
          <rect x={276} y={1400} width={12} height={90} fill="#0c0810" />
          <Persona pose={mezcla(POSES.banco, POSES.bancoAlza, lerp(t, [44.8, 45.6], [0, 1]))} x={160} y={1490} s={0.82} color="#0b070e" />
        </Camara>
        <Chispas frame={f} n={40} opacity={calor * 0.8} seed="s11" />
      </svg>
      <AbsoluteFill style={{ backdropFilter: `grayscale(${gris})`, background: `rgba(40,40,50,${0.25 * gris})` }} />
    </AbsoluteFill>
  );
};

// ================= 12. Gracias, Dios + Amén + firma =================
const S12Gracias: Esc = ({ t, f }) => {
  const k = lerp(t, [51.6, 56], [0, 1], false);
  const brazos = lerp(t, [52.4, 53.4], [0, 1]);
  return (
    <AbsoluteFill>
      <svg width={W} height={H}>
        <defs>
          <radialGradient id="sol12"><stop offset="0" stopColor="#fffbe8" /><stop offset="0.25" stopColor="#ffe9a8" stopOpacity="0.9" /><stop offset="1" stopColor="#ffb56b" stopOpacity="0" /></radialGradient>
        </defs>
        <Camara fx={540} fy={1100} s={lerp(t, [51.6, 59.5], [1.12, 1.0], false)}>
          <Cielo id="c12" top={mixC([50, 40, 90], [110, 150, 210], k)} mid={mixC([220, 110, 110], [255, 190, 150], k)} bot={mixC([255, 160, 90], [255, 228, 165], k)} />
          <circle cx={540} cy={lerp(t, [51.6, 57], [1420, 1150], false)} r={560} fill="url(#sol12)" />
          <circle cx={540} cy={lerp(t, [51.6, 57], [1420, 1150], false)} r={100} fill="#fffbea" />
          <path d="M -400 1380 Q 540 1300 1500 1380 L 1500 2400 L -400 2400 Z" fill="#2a1830" />
          <Persona pose={mezcla(POSES.pie, P.brazosArriba, brazos)} x={540} y={1360} s={1.1} color="#1c0f22" />
        </Camara>
        <Chispas frame={f} n={60} opacity={0.8} seed="s12" />
      </svg>
      <TituloSerif t={t} desde={53.4} hasta={56.4} texto="Gracias, Dios" y={330} size={150} />
      <TituloSerif t={t} desde={54.6} hasta={56.4} texto="por todo lo bueno." y={500} size={92} />
      <TituloSerif t={t} desde={56.5} hasta={59.6} texto="Amén." y={400} size={190} />
      <div style={{ position: "absolute", top: 1560, width: W, textAlign: "center", color: "#fff",
        opacity: Math.min(lerp(t, [57.0, 57.7], [0, 1]), lerp(t, [58.8, 59.5], [1, 0], false)) }}>
        <div style={{ width: lerp(t, [57.0, 58.0], [0, 220]), height: 3, background: "#ffd98a", margin: "0 auto 26px" }} />
        <div style={{ fontFamily: SERIF, fontStyle: "italic", fontWeight: 600, fontSize: 92, textShadow: "0 4px 24px rgba(0,0,0,0.6)" }}>Misión Esperanza</div>
        <div style={{ fontFamily: SANS, fontWeight: 800, fontSize: 44, marginTop: 14, letterSpacing: 1, color: "#ffe2a0",
          textShadow: "0 3px 16px rgba(0,0,0,0.6)" }}>@lamisiondelroto</div>
      </div>
      <AbsoluteFill style={{ background: "#000", opacity: lerp(t, [58.9, 59.5], [0, 1], false) }} />
    </AbsoluteFill>
  );
};

// ================= Subtítulos (por trozos de hasta 6 palabras) =================
const trozos = FRASES.map((fr) => {
  const out: { desde: number; hasta: number; ps: typeof fr.palabras }[] = [];
  let cur: typeof fr.palabras = [];
  fr.palabras.forEach((p, i) => {
    cur.push(p);
    const fin = /[,.]$/.test(p.w) && cur.length >= 3;
    if (cur.length >= 6 || fin || i === fr.palabras.length - 1) { out.push({ desde: cur[0].t, hasta: 0, ps: cur }); cur = []; }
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

const ESCENAS: [number, number, Esc][] = [
  [0, 3.3, S1Biblia],
  [3.3, 8.05, S2Persigue],
  [8.05, 12.8, S3Forzar],
  [12.8, 17.42, S4Paz],
  [17.42, 20.25, S5Corazon],
  [20.25, 22.15, S6Descansa],
  [22.15, 25.35, S7Fe],
  [25.35, 28.6, S8Tardar],
  [28.6, 35.55, S9Silencio],
  [35.55, 42.6, S10Reloj],
  [42.6, 51.65, S11Puertas],
  [51.65, 59.5, S12Gracias],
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
        fontWeight: 600, fontSize: 44, color: "#fff", opacity: 0.6 * lerp(t, [0.2, 0.8, 52.8, 53.3], [0, 1, 1, 0], false),
        textShadow: "0 2px 14px rgba(0,0,0,0.7)" }}>Misión Esperanza</div>
    </AbsoluteFill>
  );
};

export const DURACION_FRAMES = Math.round(DURACION * FPS);

// =============== Portada ===============
export const Portada: React.FC = () => {
  const t = 35.4;
  const f = Math.round(t * FPS);
  return (
    <AbsoluteFill style={{ background: "#000" }}>
      <S9Silencio t={t} f={f} />
      <AbsoluteFill style={{ background: "linear-gradient(180deg, rgba(20,10,20,0.82) 0%, rgba(20,10,20,0.55) 30%, rgba(20,10,20,0) 50%)" }} />
      <div style={{ position: "absolute", top: 240, width: W, textAlign: "center", color: "#fff" }}>
        <div style={{ fontFamily: SANS, fontWeight: 800, fontSize: 44, letterSpacing: 6, color: "#ffe2a0",
          textShadow: "0 3px 16px rgba(0,0,0,0.7)" }}>ROMANOS 8:28</div>
        <div style={{ fontFamily: SERIF, fontStyle: "italic", fontWeight: 600, fontSize: 150, lineHeight: 1.0, marginTop: 24,
          textShadow: "0 6px 40px rgba(0,0,0,0.7)" }}>El tiempo de Dios<br />no falla.</div>
        <div style={{ width: 200, height: 3, background: "#ffd98a", margin: "34px auto 22px" }} />
        <div style={{ fontFamily: SERIF, fontStyle: "italic", fontWeight: 600, fontSize: 54, opacity: 0.92,
          textShadow: "0 3px 16px rgba(0,0,0,0.7)" }}>Misión Esperanza</div>
      </div>
    </AbsoluteFill>
  );
};
