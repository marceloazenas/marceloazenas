// Montaje del video "Mantenimiento preventivo de camiones" para BUSAN.
// Tiempos en segundos sobre la voz de Sebastián (public/voz.mp3, toma 2).
// Coordenadas en píxeles del video final (1080×1920).

export const DURACION = 47.6;

/** Fin del gancho (sin subtítulos antes) e inicio del cierre (CTA). */
export const FIN_GANCHO = 3.45;
export const INICIO_CIERRE = 39.75;

/** Qué clip se ve en cada tramo. `off` = segundo del clip desde el que arranca. */
export const montaje: {clip: string; desde: number; hasta: number; off: number; zoom?: number}[] = [
  {clip: 'c07', desde: 0, hasta: 1.4, off: 0.3, zoom: 1.12}, // camión de frente: "si tu camión se para"
  {clip: 'c02', desde: 1.4, hasta: 3.45, off: 0.3}, // cabina levantada: "tu negocio también se para"
  {clip: 'c04', desde: 3.45, hasta: 5.3, off: 3.2}, // el mecánico BUSAN llega al camión
  {clip: 'c10', desde: 5.3, hasta: 7.75, off: 5.0}, // punto por punto (lista)
  {clip: 'c12', desde: 7.75, hasta: 9.3, off: 0.5}, // 01 aceite
  {clip: 'c12', desde: 9.3, hasta: 13.4, off: 5.6}, // varilla
  {clip: 'c03', desde: 13.4, hasta: 15.4, off: 1.2}, // 02 motor
  {clip: 'c09', desde: 15.4, hasta: 16.45, off: 0.4}, // turbo
  {clip: 'c15', desde: 16.45, hasta: 17.3, off: 0.4}, // bomba inyectora
  {clip: 'c06', desde: 17.3, hasta: 19.55, off: 0.2}, // filtro de aire
  {clip: 'c05', desde: 19.55, hasta: 21.5, off: 0.8}, // fuerza y consumo
  {clip: 'c16', desde: 21.5, hasta: 25.6, off: 0.3}, // 03 fluidos
  {clip: 'c13', desde: 25.6, hasta: 27.7, off: 2.5}, // 04 eléctrico
  {clip: 'c18', desde: 27.7, hasta: 30.4, off: 1.0}, // baterías y bornes
  {clip: 'c11', desde: 30.4, hasta: 32.15, off: 0.4}, // arranque
  {clip: 'c19', desde: 32.15, hasta: 34.0, off: 3.5}, // 05 prueba final
  {clip: 'c14', desde: 34.0, hasta: 35.3, off: 0.3}, // tablero
  {clip: 'c08', desde: 35.3, hasta: 37.1, off: 2.8}, // prueba
  {clip: 'c17', desde: 37.1, hasta: INICIO_CIERRE, off: 0.5}, // listo
  {clip: 'c07', desde: INICIO_CIERRE, hasta: DURACION, off: 2.0}, // fondo del cierre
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

/** Los 5 puntos que aparecen en la lista y la portada. */
export const PUNTOS: [string, string][] = [['oil', 'Aceite'], ['engine', 'Motor'], ['fluid', 'Fluidos'], ['zap', 'Eléctrico'], ['check', 'Prueba final']];

export const resaltes: Resalte[] = [
  {k: 'lista', t: 5.36, hasta: 7.75},

  {k: 'seccion', t: 7.8, hasta: 13.4, n: '01', titulo: 'Aceite', icono: 'oil'},
  {k: 'aro', t: 10.32, hasta: 13.4, x: 450, y: 1020, r: 150, x2: 510, y2: 990, t2: 12.3, label: 'Varilla de aceite'},
  {k: 'chip', t: 11.68, hasta: 13.4, y: 560, label: 'Sin aceite = motor fundido', icono: 'alert', color: 'magenta'},

  {k: 'seccion', t: 13.52, hasta: 21.5, n: '02', titulo: 'Motor', icono: 'engine'},
  {k: 'aro', t: 15.68, hasta: 16.45, x: 540, y: 1050, r: 190, label: 'Turbo'},
  {k: 'flecha', t: 16.48, hasta: 17.3, x: 600, y: 1180, lx: 660, ly: 820, label: 'Bomba inyectora'},
  {k: 'aro', t: 17.36, hasta: 19.0, x: 510, y: 660, r: 190, label: 'Filtro de aire', dy: 1},
  {k: 'chip', t: 19.04, hasta: 21.5, y: 560, label: 'Más fuerza, menos consumo', icono: 'fuel'},

  {k: 'seccion', t: 21.55, hasta: 25.6, n: '03', titulo: 'Fluidos', icono: 'fluid'},
  {k: 'aro', t: 23.84, hasta: 25.6, x: 570, y: 960, r: 130, label: 'Nivel del depósito', dy: -1},

  {k: 'seccion', t: 25.64, hasta: 32.15, n: '04', titulo: 'Eléctrico', icono: 'zap'},
  {k: 'caja', t: 27.76, hasta: 28.34, x: 150, y: 880, w: 680, h: 300, label: 'Baterías'},
  {k: 'aro', t: 28.36, hasta: 30.4, x: 330, y: 930, r: 110, label: 'Bornes', dy: -1},
  {k: 'chip', t: 30.72, hasta: 32.15, y: 560, label: 'Arranca siempre', icono: 'battery'},

  {k: 'seccion', t: 32.2, hasta: 37.1, n: '05', titulo: 'Prueba final', icono: 'check'},
  {k: 'chip', t: 34.64, hasta: 35.3, y: 560, label: 'Tablero', icono: 'gauge'},
  {k: 'chip', t: 35.36, hasta: 37.1, y: 560, label: 'Probado antes de entregar', icono: 'check'},

  {k: 'chip', t: 38.08, hasta: INICIO_CIERRE, y: 560, label: 'Listo para seguir trabajando', icono: 'truck', color: 'cyan'},
];

/** Efecto de sonido de cada tipo de resalte. */
export const sonidoDe: Record<Resalte['k'], Sfx | null> = {
  seccion: 'whoosh', aro: 'pop', caja: 'tick', flecha: 'pop', chip: 'ding', zoom: null, lista: null,
};

/** Efectos sueltos que no dependen de un resalte. */
export const sonidosExtra: {t: number; s: Sfx; v?: number}[] = [
  {t: 0.0, s: 'impact', v: 0.5},
  {t: 0.88, s: 'impact', v: 0.45}, // SE PARA
  {t: 2.8, s: 'impact', v: 0.5}, // NEGOCIO SE PARA
  {t: 3.96, s: 'pop'}, // BUSAN
  ...[0, 1, 2, 3, 4].map((i) => ({t: 5.45 + i * 0.23, s: 'tick' as Sfx})), // lista
  {t: 38.9, s: 'riser', v: 0.35},
  {t: INICIO_CIERRE, s: 'impact', v: 0.4},
  {t: 41.9, s: 'ding'}, // VEHÍCULOS CORPORATIVOS
  {t: 44.2, s: 'whoosh'},
];

/** Palabras que salen resaltadas en los subtítulos. */
export const clave = [
  'busan', 'mantenimiento', 'preventivo', 'aceite', 'varilla', 'motor', 'funde', 'turbo', 'bomba', 'inyectora', 'filtro',
  'aire', 'fuerza', 'combustible', 'fluidos', 'deposito', 'electrica', 'baterias', 'bornes', 'arranque', 'prueba',
  'tablero', 'probamos', 'listo',
];

export const WHATSAPP = '76029651';

/** Textos del gancho y del cierre. */
export const GANCHO = {l1: '¿Tu camión', l2: 'se para?', l3: 'Tu negocio también', t2: 0.88, t3: 2.8};
export const CIERRE = {pregunta1: '¿Tu empresa tiene', pregunta2: 'camiones?', tFlota: 41.9, tWa: 43.6, tLogo: 44.2};
export const PORTADA = {etiqueta: 'Camiones', l1: 'Mantenimiento', l2: 'preventivo', l3: 'punto por punto'};
