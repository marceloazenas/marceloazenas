// Tiempos (segundos) sacados de la transcripción palabra a palabra del audio original.
// k = palabra clave (se resalta). quien: "persona" (la oración) o "dios" (la respuesta).
export type Palabra = { w: string; t: number; k?: boolean };
export type Frase = { quien: "persona" | "dios"; desde: number; hasta: number; palabras: Palabra[] };

export const FRASES: Frase[] = [
  {
    quien: "persona", desde: 0, hasta: 4.8,
    palabras: [
      { w: "No", t: 0.0 }, { w: "me", t: 0.14 }, { w: "des", t: 0.32 }, { w: "la", t: 0.5 },
      { w: "espalda,", t: 0.62, k: true }, { w: "Señor.", t: 1.08, k: true },
    ],
  },
  {
    quien: "persona", desde: 5.9, hasta: 7.3,
    palabras: [{ w: "¿Puedes", t: 6.0 }, { w: "verme?", t: 6.5, k: true }],
  },
  {
    quien: "dios", desde: 7.55, hasta: 10.4,
    palabras: [
      { w: "Cuando", t: 7.6 }, { w: "estabas", t: 7.98 }, { w: "en", t: 8.5 }, { w: "tu", t: 8.62 },
      { w: "peor", t: 8.76, k: true }, { w: "momento", t: 9.02, k: true },
    ],
  },
  {
    quien: "dios", desde: 10.75, hasta: 13.6,
    palabras: [{ w: "y", t: 10.8 }, { w: "estabas", t: 11.12 }, { w: "solo...", t: 11.68, k: true }],
  },
  {
    quien: "dios", desde: 14.3, hasta: 18.6,
    palabras: [
      { w: "ese", t: 14.35 }, { w: "día", t: 14.76 }, { w: "no", t: 15.08, k: true }, { w: "te", t: 15.4 },
      { w: "di", t: 15.58 }, { w: "la", t: 15.74 }, { w: "espalda.", t: 15.9, k: true },
    ],
  },
  {
    quien: "dios", desde: 21.6, hasta: 24.2,
    palabras: [{ w: "Te", t: 21.7 }, { w: "vi", t: 22.08, k: true }, { w: "ahí.", t: 22.38, k: true }],
  },
];

// Escenas (segundos)
export const ESC = {
  noche: [0, 7.4],      // oración bajo la lluvia + "¿puedes verme?"
  tormenta: [7.4, 10.5], // peor momento
  banco: [10.5, 21.5],   // solo -> no te di la espalda
  teVi: [21.5, 24.6],    // te vi ahí
  amanecer: [24.6, 45],  // final musical
} as const;

export const DURACION = 45;
export const FPS = 30;
