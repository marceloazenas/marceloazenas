// Tiempo (s) en que la voz dice una palabra: w('motor') o w('el', 2) para la 2.ª vez.
type P = {text: string; start: number; end: number}[];
const n = (s: string) => s.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/[^a-z0-9]/g, '');
export const reloj = (pal: P) => (palabra: string, vez = 1) => {
  let k = 0;
  for (const p of pal) if (n(p.text) === n(palabra) && ++k === vez) return p.start;
  throw new Error(`Palabra no encontrada: ${palabra} (${vez})`);
};
