// Montaje del video "Montacargas sistema por sistema" para BUSAN.
// Tiempos en segundos sobre la voz de Sebastián (public/voz.mp3).
// Coordenadas en píxeles del video final (1080×1920).

export const DURACION = 46.5;

/** Qué clip se ve en cada tramo. `off` = segundo del clip desde el que arranca. */
export const montaje: {clip: string; desde: number; hasta: number; off: number; zoom?: number}[] = [
  {clip: 'm14', desde: 0, hasta: 1.55, off: 0.2, zoom: 1.12}, // CAT de frente: gancho
  {clip: 'm10', desde: 1.55, hasta: 3.75, off: 0.5}, // montacargas desarmado: "parado"
  {clip: 'm05', desde: 3.75, hasta: 5.2, off: 0.6},
  {clip: 'm13', desde: 5.2, hasta: 6.8, off: 0.5},
  {clip: 'm06', desde: 6.8, hasta: 8.2, off: 0.3}, // 01 motor
  {clip: 'm09', desde: 8.2, hasta: 9.42, off: 0.0}, // cilindros
  {clip: 'm16', desde: 9.42, hasta: 10.4, off: 0.1}, // culata
  {clip: 'm01', desde: 10.4, hasta: 11.3, off: 0.1}, // empaquetaduras
  {clip: 'm08', desde: 11.3, hasta: 13.1, off: 0.3}, // reparación
  {clip: 'm03', desde: 13.1, hasta: 14.9, off: 0.5}, // 02 aceite
  {clip: 'm07', desde: 14.9, hasta: 18.75, off: 0.3}, // horómetro
  {clip: 'm02', desde: 18.75, hasta: 24.12, off: 0.5}, // 03 frenos
  {clip: 'm18', desde: 24.12, hasta: 25.7, off: 0.2}, // 04 mástil
  {clip: 'm20', desde: 25.7, hasta: 29.76, off: 2.4}, // cadenas, poleas, cilindros
  {clip: 'm15', desde: 29.76, hasta: 33.3, off: 0.2}, // 05 eléctrico
  {clip: 'm22', desde: 33.3, hasta: 34.65, off: 0.2}, // batería de tracción
  {clip: 'm19', desde: 34.65, hasta: 35.4, off: 0.2}, // cableado
  {clip: 'm12', desde: 35.4, hasta: 36.4, off: 0.2}, // controlador
  {clip: 'm21', desde: 36.4, hasta: 37.1, off: 0.5}, // combustión
  {clip: 'm17', desde: 37.1, hasta: 38.3, off: 0.5}, // eléctrico
  {clip: 'm23', desde: 38.3, hasta: 40.0, off: 0.5}, // listo
  {clip: 'm18', desde: 40.0, hasta: DURACION, off: 1.5}, // fondo del cierre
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

export const resaltes: Resalte[] = [
  {k: 'lista', t: 5.16, hasta: 6.8},

  {k: 'seccion', t: 6.84, hasta: 13.1, n: '01', titulo: 'Motor', icono: 'engine'},
  {k: 'aro', t: 8.76, hasta: 9.42, x: 281, y: 790, r: 230, x2: 497, y2: 790, t2: 9.5, label: 'Cilindros'},
  {k: 'caja', t: 9.44, hasta: 10.4, x: 190, y: 560, w: 520, h: 520, label: 'Culata'},
  {k: 'flecha', t: 10.4, hasta: 11.3, x: 430, y: 780, lx: 560, ly: 470, label: 'Empaquetaduras'},
  {k: 'chip', t: 10.96, hasta: 13.1, y: 1060, label: 'Reparación de motor', icono: 'wrench'},

  {k: 'seccion', t: 13.12, hasta: 18.75, n: '02', titulo: 'Aceite', icono: 'oil'},
  {k: 'chip', t: 15.12, hasta: 18.75, y: 520, label: 'Se cambia por horas', icono: 'clock'},
  {k: 'zoom', t: 17.0, hasta: 18.75, x: 411, y: 1080, s: 1.28},
  {k: 'aro', t: 17.12, hasta: 18.75, x: 411, y: 1080, r: 175, label: 'Horómetro', dy: -1},

  {k: 'seccion', t: 18.75, hasta: 24.12, n: '03', titulo: 'Frenos', icono: 'disc'},
  {k: 'flecha', t: 20.76, hasta: 24.12, x: 190, y: 980, lx: 300, ly: 720, label: 'Tambor'},
  {k: 'aro', t: 21.2, hasta: 24.12, x: 651, y: 960, r: 125, label: 'Zapatas', dy: -1},
  {k: 'chip', t: 22.08, hasta: 24.12, y: 520, label: 'Frenar con carga = seguridad', icono: 'shield', color: 'magenta'},

  {k: 'seccion', t: 24.12, hasta: 29.76, n: '04', titulo: 'Mástil', icono: 'mast'},
  {k: 'flecha', t: 25.73, hasta: 29.76, x: 515, y: 640, lx: 760, ly: 520, label: 'Cadenas'},
  {k: 'aro', t: 26.4, hasta: 29.76, x: 282, y: 125, r: 105, x2: 372, y2: 335, t2: 29.6, label: 'Poleas', lx: 230, ly: 560},
  {k: 'flecha', t: 26.8, hasta: 29.76, x: 543, y: 1180, lx: 330, ly: 960, label: 'Cilindros hidráulicos'},

  {k: 'seccion', t: 29.76, hasta: 36.4, n: '05', titulo: 'Eléctrico', icono: 'zap'},
  {k: 'chip', t: 32.4, hasta: 33.3, y: 760, label: 'Montacargas eléctricos', icono: 'battery'},
  {k: 'caja', t: 33.44, hasta: 34.65, x: 420, y: 790, w: 580, h: 440, label: 'Batería de tracción'},
  {k: 'aro', t: 34.72, hasta: 35.4, x: 370, y: 650, r: 200, label: 'Cableado', dy: 1},
  {k: 'chip', t: 35.44, hasta: 36.4, y: 700, label: 'Controlador', icono: 'cpu'},

  {k: 'chip', t: 36.48, hasta: 37.1, y: 560, label: 'A combustión', icono: 'fuel'},
  {k: 'chip', t: 37.12, hasta: 38.3, y: 560, label: 'Eléctrico', icono: 'zap'},
  {k: 'chip', t: 38.32, hasta: 40.0, y: 560, label: 'Listo para trabajar', icono: 'check', color: 'cyan'},
];

/** Efecto de sonido de cada tipo de resalte. */
export const sonidoDe: Record<Resalte['k'], Sfx | null> = {
  seccion: 'whoosh', aro: 'pop', caja: 'tick', flecha: 'pop', chip: 'ding', zoom: null, lista: null,
};

/** Efectos sueltos que no dependen de un resalte. */
export const sonidosExtra: {t: number; s: Sfx; v?: number}[] = [
  {t: 0.0, s: 'impact', v: 0.5},
  {t: 0.8, s: 'impact', v: 0.45}, // PARADO
  {t: 1.64, s: 'impact', v: 0.5}, // PLATA PERDIDA
  {t: 4.2, s: 'pop'}, // BUSAN
  ...[0, 1, 2, 3, 4].map((i) => ({t: 5.25 + i * 0.22, s: 'tick' as Sfx})), // lista
  {t: 39.0, s: 'riser', v: 0.35},
  {t: 40.0, s: 'impact', v: 0.4},
  {t: 42.04, s: 'ding'}, // FLOTA
  {t: 44.4, s: 'whoosh'},
];

/** Palabras que salen resaltadas en los subtítulos. */
export const clave = [
  'busan', 'sistema', 'motor', 'cilindros', 'culata', 'empaquetaduras', 'aceite', 'horas', 'horometro',
  'frenos', 'tambores', 'zapatas', 'seguridad', 'mastil', 'cadenas', 'poleas', 'hidraulicos', 'electricidad',
  'electronica', 'bateria', 'traccion', 'cableado', 'controlador', 'combustion', 'electrico', 'listo',
];

export const WHATSAPP = '76029651';
