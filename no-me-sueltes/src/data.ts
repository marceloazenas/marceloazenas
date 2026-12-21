// Tiempos sacados de la transcripción palabra a palabra del audio.
// quien: "jesus" (dorado) o "pedro" (azul claro). k = palabra clave.
export type Palabra = { w: string; t: number; k?: boolean };
export type Frase = { quien: "jesus" | "pedro"; desde: number; hasta: number; palabras: Palabra[] };

const fr = (quien: Frase["quien"], hasta: number, s: string): Frase => {
  const palabras = s.split(" ").map((x) => {
    const [w, t] = x.split("@");
    const k = w.startsWith("*");
    return { w: w.replace("*", "").replace(/_/g, " "), t: Number(t), ...(k ? { k } : {}) };
  });
  return { quien, desde: palabras[0].t, hasta, palabras };
};

export const FRASES: Frase[] = [
  fr("jesus", 2.5, "¿Por@0.3 qué@0.66 crees@0.82 que@1.26 les@1.40 pongo@1.52 *pruebas?@1.90"),
  fr("pedro", 3.9, "¡No@2.7 lo@2.96 *sé!@3.14"),
  fr("jesus", 6.95, "Porque@4.2 *demuestran@4.50 la@5.24 *autenticidad@5.36 de@6.16 tu@6.28 *fe.@6.42"),
  fr("jesus", 8.95, "Te@7.3 *fortalecen.@7.60"),
  fr("jesus", 11.6, "Esto@9.25 está@9.56 *fortaleciéndote.@10.00"),
  fr("jesus", 14.6, "Mantén@12.45 tus@12.84 *ojos@12.98 en@13.28 *mí.@13.52"),
  fr("pedro", 19.7, "¿Me@18.6 *hundo?@19.00"),
  fr("pedro", 21.5, "¡Señor,@19.9 *sálvame!@20.34 ¡Me@20.80 *hundo!@20.88"),
  fr("jesus", 39.95, "Solo@37.7 mantén@38.12 tus@38.66 *ojos@38.82 en@39.10 *mí.@39.36"),
  fr("pedro", 41.6, "¡Lo@40.22 *prometo!@40.52"),
  fr("pedro", 49.9, "Por@46.6 favor,@47.08 por@47.44 favor,@47.74 por@48.14 favor,@48.56 nunca@48.94 me@49.18 *sueltes.@49.32"),
  fr("pedro", 50.6, "Lo@49.94 *siento.@50.12"),
  fr("pedro", 52.65, "No@50.8 me@51.08 *sueltes,@51.24 por@51.86 favor.@52.06"),
  fr("pedro", 55.1, "No@52.85 me@53.18 *sueltes,@53.34 *Señor.@54.06"),
  fr("pedro", 57.8, "Lo@55.5 *siento,@55.90 por@56.52 favor.@56.80"),
  fr("pedro", 60.6, "No@58.4 me@58.78 *sueltes.@59.00"),
  fr("pedro", 63.2, "Por@61.1 favor,@61.80 *no.@62.52"),
];

export const DURACION = 66.5;
export const FPS = 30;
