// Montaje del video "Mantenimiento general" para BUSAN.
// Tiempos en segundos sobre la voz de Sebastián (public/voz.mp3, toma 1).
// Coordenadas en píxeles del video final (1080×1920).

export const DURACION = 49.8;

/** Fin del gancho (sin subtítulos antes) e inicio del cierre (CTA). */
export const FIN_GANCHO = 3.3;
export const INICIO_CIERRE = 42.73;

/** Qué clip se ve en cada tramo. `off` = segundo del clip desde el que arranca. */
export const montaje: {clip: string; desde: number; hasta: number; off: number; zoom?: number}[] = [
  {clip: 'g1099', desde: 0, hasta: 1.2, off: 5.0, zoom: 1.1}, // llegando al taller
  {clip: 'g1094', desde: 1.2, hasta: 3.3, off: 0.5}, // vehículos en el taller
  {clip: 'g1095', desde: 3.3, hasta: 6.4, off: 0.5}, // BUSAN por fuera: todo en un solo lugar
  {clip: 'g1088', desde: 6.4, hasta: 8.6, off: 0.5}, // 01 inspección en elevador
  {clip: 'g1089', desde: 8.6, hasta: 10.3, off: 0.8}, // revisamos por debajo
  {clip: 'g1092', desde: 10.3, hasta: 12.0, off: 0.2}, // lista de control
  {clip: 'g1103', desde: 12.0, hasta: 13.65, off: 0.2}, // 02 frenos: disco
  {clip: 'g1090', desde: 13.65, hasta: 15.0, off: 0.7}, // tambor y zapatas
  {clip: 'g1091', desde: 15.0, hasta: 16.9, off: 5.0}, // frena seguro
  {clip: 'g1091', desde: 16.9, hasta: 19.2, off: 0.0}, // 03 tren trasero
  {clip: 'g1091', desde: 19.2, hasta: 22.2, off: 2.0}, // diferencial y ballestas
  {clip: 'g1081', desde: 22.2, hasta: 24.1, off: 0.5}, // 04 aire acondicionado
  {clip: 'g1079', desde: 24.1, hasta: 25.4, off: 0.5}, // manómetros
  {clip: 'g1102', desde: 25.4, hasta: 26.4, off: 0.5}, // recarga
  {clip: 'g1101', desde: 26.4, hasta: 28.0, off: 0.5}, // equipo especializado
  {clip: 'a2', desde: 28.0, hasta: 30.6, off: 0.0}, // 05 alineado y balanceo (carpeta "Nuevos mantenimientos general")
  {clip: 'a1', desde: 30.6, hasta: 32.9, off: 0.6}, // equipo de alineación en la rueda
  {clip: 'a4', desde: 32.9, hasta: 34.9, off: 1.5}, // ajuste en la rueda
  {clip: 'a3', desde: 34.9, hasta: 37.9, off: 0.0}, // va derecho, sin vibraciones
  {clip: 'g1094', desde: 37.9, hasta: 39.2, off: 3.0}, // mantenimiento general
  {clip: 'g1104', desde: 39.2, hasta: 40.7, off: 0.15}, // autos, camionetas
  {clip: 'g1096', desde: 40.7, hasta: INICIO_CIERRE, off: 3.45}, // vehículos corporativos
  {clip: 'g1095', desde: INICIO_CIERRE, hasta: DURACION, off: 1.0}, // fondo del cierre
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
export const PUNTOS: [string, string][] = [
  ['search', 'Inspección en elevador'], ['disc', 'Frenos'], ['wrench', 'Tren trasero y suspensión'], ['snow', 'Aire acondicionado'], ['align', 'Alineado y balanceo'],
];

export const resaltes: Resalte[] = [
  {k: 'lista', t: 4.6, hasta: 6.45},

  {k: 'seccion', t: 6.48, hasta: 12.0, n: '01', titulo: 'Inspección', icono: 'search'},
  {k: 'chip', t: 8.64, hasta: 10.3, y: 1080, label: 'Todo por debajo', icono: 'lift'},
  {k: 'chip', t: 10.64, hasta: 12.0, y: 560, label: 'Lista de control', icono: 'clipboard'},

  {k: 'seccion', t: 12.08, hasta: 16.9, n: '02', titulo: 'Frenos', icono: 'disc'},
  {k: 'aro', t: 13.0, hasta: 13.65, x: 130, y: 720, r: 110, label: 'Disco', dy: 1},
  {k: 'aro', t: 13.66, hasta: 15.0, x: 630, y: 930, r: 330, label: 'Tambor', dy: -1},
  {k: 'flecha', t: 14.08, hasta: 15.0, x: 880, y: 1000, lx: 820, ly: 1180, label: 'Zapatas'},
  {k: 'chip', t: 15.76, hasta: 16.9, y: 560, label: 'Frena seguro', icono: 'shield'},

  {k: 'seccion', t: 16.92, hasta: 22.2, n: '03', titulo: 'Tren trasero y suspensión', icono: 'wrench'},
  {k: 'aro', t: 19.24, hasta: 19.9, x: 450, y: 900, r: 240, label: 'Diferencial', dy: -1},
  {k: 'flecha', t: 19.9, hasta: 22.2, x: 720, y: 520, lx: 400, ly: 760, label: 'Ballestas'},
  {k: 'chip', t: 20.56, hasta: 22.2, y: 1100, label: 'Sin fugas ni juego', icono: 'check', color: 'cyan'},

  {k: 'seccion', t: 22.2, hasta: 28.0, n: '04', titulo: 'Aire acondicionado', icono: 'snow'},
  {k: 'aro', t: 24.64, hasta: 25.4, x: 840, y: 200, r: 130, label: 'Presiones', dy: 1},
  {k: 'chip', t: 25.4, hasta: 26.4, y: 560, label: 'Recarga de gas', icono: 'snow'},
  {k: 'aro', t: 26.52, hasta: 28.0, x: 620, y: 780, r: 190, label: 'Equipo especializado', dy: -1},

  {k: 'seccion', t: 27.88, hasta: 37.9, n: '05', titulo: 'Alineado y balanceo', icono: 'align'},
  {k: 'flecha', t: 31.4, hasta: 32.9, x: 880, y: 880, lx: 470, ly: 680, label: 'Equipo de alineación'},
  {k: 'chip', t: 33.05, hasta: 34.9, y: 560, label: 'Balanceo de llantas', icono: 'align'},
  {k: 'chip', t: 35.61, hasta: 36.4, y: 560, label: 'Va derecho', icono: 'check'},
  {k: 'chip', t: 36.41, hasta: 37.9, y: 560, label: 'Sin vibraciones', icono: 'check', color: 'cyan'},

  {k: 'chip', t: 39.26, hasta: 39.9, y: 560, label: 'Autos', icono: 'car'},
  {k: 'chip', t: 39.9, hasta: 40.7, y: 560, label: 'Camionetas', icono: 'truck'},
  {k: 'chip', t: 40.78, hasta: INICIO_CIERRE, y: 560, label: 'Vehículos corporativos', icono: 'truck', color: 'cyan'},
];

/** Efecto de sonido de cada tipo de resalte. */
export const sonidoDe: Record<Resalte['k'], Sfx | null> = {
  seccion: 'whoosh', aro: 'pop', caja: 'tick', flecha: 'pop', chip: 'ding', zoom: null, lista: null,
};

/** Efectos sueltos que no dependen de un resalte. */
export const sonidosExtra: {t: number; s: Sfx; v?: number}[] = [
  {t: 0.0, s: 'impact', v: 0.5},
  {t: 1.24, s: 'impact', v: 0.4},
  {t: 2.52, s: 'impact', v: 0.45},
  {t: 3.52, s: 'pop'}, // BUSAN
  ...[0, 1, 2, 3, 4].map((i) => ({t: 4.7 + i * 0.23, s: 'tick' as Sfx})), // lista
  {t: 41.93, s: 'riser', v: 0.35},
  {t: INICIO_CIERRE, s: 'impact', v: 0.4},
  {t: 45.1, s: 'ding'}, // REVISIÓN
  {t: 46.54, s: 'whoosh'},
];

/** Palabras que salen resaltadas en los subtítulos. */
export const clave = [
  'busan', 'lugar', 'inspeccion', 'elevador', 'debajo', 'lista', 'control', 'frenos', 'tambores', 'zapatas', 'discos',
  'seguro', 'tren', 'trasero', 'suspension', 'diferencial', 'ballestas', 'fugas', 'juego', 'aire', 'acondicionado',
  'presiones', 'recargamos', 'gas', 'especializado', 'alineado', 'balanceo', 'rueda', 'alineacion', 'balanceamos', 'llantas', 'derecho', 'vibraciones', 'autos', 'camionetas', 'vehiculos', 'corporativos',
];

export const WHATSAPP = '76029651';

/** Textos del gancho y del cierre. */
export const GANCHO = {l1: '¿Cuándo fue', l2: 'la última vez?', l3: 'Revisión completa', t2: 1.24, t3: 2.52, icono: 'clipboard'};
export const CIERRE = {pregunta1: '¿Hace cuánto no', pregunta2: 'revisás el tuyo?', palabra: 'REVISIÓN', remate: 'y te agendamos', icono: 'calendar', tFlota: 45.1, tWa: 45.94, tLogo: 46.54};
export const PORTADA = {etiqueta: 'Mantenimiento general', l1: 'Revisión', l2: 'completa'};
