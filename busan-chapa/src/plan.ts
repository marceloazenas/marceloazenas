// Montaje del video "Chapa y pintura paso a paso" para BUSAN.
// Tiempos en segundos sobre la voz de Sebastián (public/voz.mp3, toma 1).
// Coordenadas en píxeles del video final (1080×1920).

export const DURACION = 41.5;

/** Fin del gancho (sin subtítulos antes) e inicio del cierre (CTA). */
export const FIN_GANCHO = 3.15;
export const INICIO_CIERRE = 34.75;

/** Qué clip se ve en cada tramo. `off` = segundo del clip desde el que arranca. */
export const montaje: {clip: string; desde: number; hasta: number; off: number; zoom?: number}[] = [
  {clip: 'k1040', desde: 0, hasta: 1.25, off: 0.3, zoom: 1.12}, // SUV chocado
  {clip: 'k1041', desde: 1.25, hasta: 3.15, off: 0.3}, // el golpe de cerca
  {clip: 'k1048', desde: 3.15, hasta: 5.4, off: 0.5}, // en BUSAN, en proceso
  {clip: 'k1035', desde: 5.4, hasta: 8.25, off: 0.2}, // paso a paso / 01 diagnóstico
  {clip: 'k1036', desde: 8.25, hasta: 9.35, off: 0.5}, // evaluamos el daño
  {clip: 'k1037', desde: 9.35, hasta: 11.5, off: 0.2}, // piezas desmontadas
  {clip: 'k1038', desde: 11.5, hasta: 13.3, off: 0.3}, // 02 chapa
  {clip: 'k1038', desde: 13.3, hasta: 16.1, off: 2.3}, // paragolpes reparado
  {clip: 'k1042', desde: 16.1, hasta: 18.1, off: 0.3}, // 03 masilla
  {clip: 'k1043', desde: 18.1, hasta: 19.8, off: 0.5}, // masilla en guardafango
  {clip: 'k1108', desde: 19.8, hasta: 21.0, off: 1.5}, // lijado a mano
  {clip: 'k1111', desde: 21.0, hasta: 22.0, off: 0.3},
  {clip: 'k1047', desde: 22.0, hasta: 24.1, off: 0.5}, // 04 fondo
  {clip: 'k1055', desde: 24.1, hasta: 25.6, off: 2.0}, // fondo en puertas
  {clip: 'k1110', desde: 25.6, hasta: 26.6, off: 0.0}, // enmascarado
  {clip: 'k1054', desde: 26.6, hasta: 27.65, off: 1.0},
  {clip: 'k1109', desde: 27.65, hasta: 31.5, off: 0.0}, // 05 pintura
  {clip: 'k1046', desde: 31.5, hasta: 32.7, off: 0.5}, // autos
  {clip: 'k1055', desde: 32.7, hasta: 33.8, off: 5.0}, // camionetas
  {clip: 'k1105', desde: 33.8, hasta: INICIO_CIERRE, off: 1.0}, // maquinaria
  {clip: 'k1043', desde: INICIO_CIERRE, hasta: DURACION, off: 2.0}, // fondo del cierre
];

export type Sfx = 'whoosh' | 'pop' | 'ding' | 'impact' | 'tick' | 'riser';

export type Resalte =
  | {k: 'seccion'; t: number; hasta: number; n: string; titulo: string; icono: string}
  | {k: 'aro'; t: number; hasta: number; x: number; y: number; r: number; x2?: number; y2?: number; t2?: number; label: string; dy?: number; lx?: number; ly?: number}
  | {k: 'caja'; t: number; hasta: number; x: number; y: number; w: number; h: number; label: string}
  | {k: 'flecha'; t: number; hasta: number; x: number; y: number; lx: number; ly: number; label: string}
  | {k: 'chip'; t: number; hasta: number; y: number; label: string; icono: string; color?: 'cyan' | 'magenta'}
  | {k: 'zoom'; t: number; hasta: number; x: number; y: number; s: number}
  | {k: 'lista'; t: number; hasta: number};

/** Los 5 pasos que aparecen en la lista y la portada. */
export const PUNTOS: [string, string][] = [
  ['scan', 'Diagnóstico'], ['hammer', 'Chapa'], ['brush', 'Masilla y lijado'], ['layers', 'Fondo y enmascarado'], ['spray', 'Pintura'],
];

export const resaltes: Resalte[] = [
  {k: 'lista', t: 4.7, hasta: 6.62},

  {k: 'seccion', t: 6.64, hasta: 11.5, n: '01', titulo: 'Diagnóstico', icono: 'scan'},
  {k: 'aro', t: 8.8, hasta: 9.35, x: 680, y: 1110, r: 130, label: 'Daño', dy: -1},
  {k: 'flecha', t: 9.36, hasta: 11.5, x: 500, y: 1050, lx: 700, ly: 720, label: 'Pieza desmontada'},

  {k: 'seccion', t: 11.6, hasta: 16.1, n: '02', titulo: 'Chapa', icono: 'hammer'},
  {k: 'chip', t: 13.36, hasta: 16.1, y: 560, label: 'Reparamos, no reemplazamos', icono: 'wrench'},

  {k: 'seccion', t: 16.19, hasta: 22.0, n: '03', titulo: 'Masilla y lijado', icono: 'brush'},
  {k: 'aro', t: 16.84, hasta: 18.1, x: 360, y: 1060, r: 140, label: 'Masilla', dy: -1},
  {k: 'aro', t: 18.12, hasta: 19.8, x: 820, y: 645, r: 150, x2: 650, y2: 645, t2: 19.4, label: 'Imperfección', dy: 1},
  {k: 'chip', t: 19.84, hasta: 22.0, y: 560, label: 'Lijado a mano', icono: 'hand'},

  {k: 'seccion', t: 22.04, hasta: 27.65, n: '04', titulo: 'Fondo y enmascarado', icono: 'layers'},
  {k: 'aro', t: 24.64, hasta: 25.6, x: 620, y: 930, r: 120, label: 'Fondo', dy: -1},
  {k: 'chip', t: 25.68, hasta: 26.6, y: 560, label: 'Papel protector', icono: 'shield'},
  {k: 'flecha', t: 26.6, hasta: 27.65, x: 820, y: 990, lx: 560, ly: 760, label: 'Cinta y papel'},

  {k: 'seccion', t: 27.68, hasta: 32.3, n: '05', titulo: 'Pintura', icono: 'spray'},
  {k: 'chip', t: 29.28, hasta: 30.8, y: 560, label: 'Color + barniz', icono: 'spray'},
  {k: 'chip', t: 30.8, hasta: 32.3, y: 560, label: 'Acabado brillante', icono: 'sparkles', color: 'cyan'},

  {k: 'chip', t: 32.32, hasta: 32.7, y: 560, label: 'Autos', icono: 'car'},
  {k: 'chip', t: 32.72, hasta: 33.8, y: 560, label: 'Camionetas', icono: 'truck'},
  {k: 'chip', t: 33.84, hasta: INICIO_CIERRE, y: 560, label: 'Maquinaria', icono: 'forklift'},
];

/** Efecto de sonido de cada tipo de resalte. */
export const sonidoDe: Record<Resalte['k'], Sfx | null> = {
  seccion: 'whoosh', aro: 'pop', caja: 'tick', flecha: 'pop', chip: 'ding', zoom: null, lista: null,
};

/** Efectos sueltos que no dependen de un resalte. */
export const sonidosExtra: {t: number; s: Sfx; v?: number}[] = [
  {t: 0.0, s: 'impact', v: 0.55}, // golpe
  {t: 0.72, s: 'impact', v: 0.45},
  {t: 2.16, s: 'impact', v: 0.45},
  {t: 3.28, s: 'pop'}, // BUSAN
  ...[0, 1, 2, 3, 4].map((i) => ({t: 4.8 + i * 0.23, s: 'tick' as Sfx})), // lista
  {t: 33.9, s: 'riser', v: 0.35},
  {t: INICIO_CIERRE, s: 'impact', v: 0.4},
  {t: 36.64, s: 'ding'}, // CHAPA
  {t: 38.2, s: 'whoosh'},
];

/** Palabras que salen resaltadas en los subtítulos. */
export const clave = [
  'busan', 'nuevo', 'diagnostico', 'dano', 'desmontamos', 'chapa', 'paragolpes', 'paneles', 'masilla', 'lijado',
  'imperfeccion', 'lijamos', 'mano', 'lisa', 'fondo', 'enmascarado', 'papel', 'pintura', 'color', 'barniz',
  'brillante', 'autos', 'camionetas', 'maquinaria',
];

export const WHATSAPP = '76029651';

/** Textos del gancho y del cierre. */
export const GANCHO = {l1: '¿Un golpe en', l2: 'tu vehículo?', l3: 'No es para siempre', t2: 0.72, t3: 2.16, icono: 'sparkles'};
export const CIERRE = {pregunta1: '¿Tu vehículo tiene', pregunta2: 'un golpe?', palabra: 'CHAPA', remate: 'y te pasamos tu cotización', icono: 'car', tFlota: 36.64, tWa: 37.4, tLogo: 38.2};
export const PORTADA = {etiqueta: 'Chapa y pintura', l1: 'Como nuevo', l2: 'paso a paso'};
