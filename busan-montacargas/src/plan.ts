// Montaje del video "Montacargas sistema por sistema" para BUSAN.
// Tiempos en segundos sobre la voz de Sebastián (public/voz.mp3).
// Coordenadas en píxeles del video final (1080×1920).

export const DURACION = 51.6;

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
  // 05 eléctrico: tomas y fotos nuevas (carpetas "Nuevas montacargas" y "Fotos montacargas")
  {clip: 'p1', desde: 29.62, hasta: 32.42, off: 0.0}, // montacargas eléctrico completo
  {clip: 'e04', desde: 32.42, hasta: 34.82, off: 0.3}, // batería de tracción
  {clip: 'p4', desde: 34.82, hasta: 36.1, off: 0.2}, // multímetro: celda por celda
  {clip: 'e03', desde: 36.1, hasta: 37.4, off: 0.3}, // conexiones
  {clip: 'e01', desde: 37.4, hasta: 38.4, off: 0.8}, // cableado
  {clip: 'e02', desde: 38.4, hasta: 39.6, off: 0.3}, // controlador
  {clip: 'e05', desde: 39.6, hasta: 40.7, off: 0.6}, // reparación de placa
  {clip: 'm21', desde: 40.7, hasta: 41.42, off: 0.5}, // combustión
  {clip: 'p2', desde: 41.42, hasta: 42.6, off: 0.2}, // eléctrico
  {clip: 'p5', desde: 42.6, hasta: 44.4, off: 0.2}, // tablero con batería cargada: listo
  {clip: 'm18', desde: 44.4, hasta: DURACION, off: 1.5}, // fondo del cierre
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

  {k: 'seccion', t: 29.66, hasta: 40.7, n: '05', titulo: 'Eléctrico', icono: 'zap'},
  {k: 'chip', t: 32.62, hasta: 33.6, y: 1060, label: 'Montacargas eléctricos', icono: 'battery'},
  {k: 'caja', t: 33.7, hasta: 34.82, x: 110, y: 530, w: 940, h: 560, label: 'Batería de tracción'},
  {k: 'aro', t: 34.86, hasta: 36.1, x: 615, y: 1095, r: 190, label: 'Celda por celda', dy: -1},
  {k: 'flecha', t: 36.6, hasta: 37.4, x: 660, y: 740, lx: 330, ly: 520, label: 'Conexiones'},
  {k: 'chip', t: 37.58, hasta: 38.4, y: 1060, label: 'Cableado', icono: 'zap'},
  {k: 'aro', t: 39.14, hasta: 39.6, x: 690, y: 760, r: 200, label: 'Controlador', dy: 1},
  {k: 'chip', t: 39.62, hasta: 40.7, y: 560, label: 'Reparación a nivel de placa', icono: 'cpu'},

  {k: 'chip', t: 40.82, hasta: 41.42, y: 560, label: 'A combustión', icono: 'fuel'},
  {k: 'chip', t: 41.44, hasta: 42.6, y: 560, label: 'Eléctrico', icono: 'zap'},
  {k: 'aro', t: 42.62, hasta: 44.4, x: 640, y: 905, r: 230, label: 'Batería cargada · Listo para trabajar', dy: -1},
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
  {t: 43.4, s: 'riser', v: 0.35},
  {t: 44.4, s: 'impact', v: 0.4},
  {t: 46.66, s: 'ding'}, // MONTACARGAS
  {t: 48.9, s: 'whoosh'},
];

/** Palabras que salen resaltadas en los subtítulos. */
export const clave = [
  'busan', 'sistema', 'motor', 'cilindros', 'culata', 'empaquetaduras', 'aceite', 'horas', 'horometro',
  'frenos', 'tambores', 'zapatas', 'seguridad', 'mastil', 'cadenas', 'poleas', 'hidraulicos', 'electricidad',
  'electronica', 'bateria', 'traccion', 'celda', 'conexiones', 'cableado', 'controlador', 'placa', 'combustion', 'electrico', 'listo',
];

export const WHATSAPP = '76029651';
