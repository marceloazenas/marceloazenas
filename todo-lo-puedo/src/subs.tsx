import React from "react";
import { AbsoluteFill } from "remotion";
import { W, lerp } from "./parts";
import { SANS, SERIF, Grande } from "./Video";

// Subtítulos palabra por palabra. "*palabra" = clave (dorada).
type Pal = { w: string; t: number; k?: boolean };
export const frase = (hasta: number, s: string) => {
  const ps: Pal[] = s.split(" ").map((x) => {
    const [w, t] = x.split("@");
    return { w: w.replace(/^\*/, ""), t: Number(t), ...(w.startsWith("*") ? { k: true } : {}) };
  });
  return { desde: ps[0].t, hasta, ps };
};
export const trocear = (FRASES: ReturnType<typeof frase>[]) =>
  FRASES.map((fr) => {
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

export const Subtitulos: React.FC<{ t: number; trozos: ReturnType<typeof trocear> }> = ({ t, trozos }) => {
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

export const Cierre: React.FC<{ t: number; a: number; fin: number; parte: string }> = ({ t, a, fin, parte }) => (
  <>
    <Grande t={t} desde={a} hasta={fin + 0.1} lineas={["Continuará…"]} y={330} size={110} sub={parte} />
    <div style={{ position: "absolute", top: 1560, width: W, textAlign: "center", color: "#fff",
      opacity: Math.min(lerp(t, [a + 0.4, a + 1.1], [0, 1]), lerp(t, [fin - 0.6, fin], [1, 0], false)) }}>
      <div style={{ width: lerp(t, [a + 0.4, a + 1.3], [0, 220]), height: 3, background: "#ffd98a", margin: "0 auto 26px" }} />
      <div style={{ fontFamily: SERIF, fontStyle: "italic", fontWeight: 600, fontSize: 92, textShadow: "0 4px 24px rgba(0,0,0,0.6)" }}>Misión Esperanza</div>
      <div style={{ fontFamily: SANS, fontWeight: 800, fontSize: 44, marginTop: 14, letterSpacing: 1, color: "#ffe2a0", textShadow: "0 3px 16px rgba(0,0,0,0.6)" }}>@lamisiondelroto</div>
    </div>
    <AbsoluteFill style={{ background: "#000", opacity: lerp(t, [fin - 0.6, fin], [0, 1], false) }} />
  </>
);

export const Marca: React.FC<{ t: number; hasta: number }> = ({ t, hasta }) => (
  <div style={{ position: "absolute", top: 190, width: W, textAlign: "center", fontFamily: SERIF, fontStyle: "italic",
    fontWeight: 600, fontSize: 44, color: "#fff", opacity: 0.6 * lerp(t, [0.2, 0.8, hasta - 0.5, hasta], [0, 1, 1, 0], false),
    textShadow: "0 2px 14px rgba(0,0,0,0.7)" }}>Misión Esperanza</div>
);
