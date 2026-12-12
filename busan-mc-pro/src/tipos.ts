// Tipos del formato "BUSAN Pro" (videos de especialidades en montacargas).
// Un video es una lista de escenas, una por frase de la voz. Los tiempos se dan en segundos;
// `t(palabra)` (ver tiempo.ts) los saca de la voz para que todo entre justo cuando se nombra.

export type Sfx = 'whoosh' | 'pop' | 'ding' | 'impact' | 'tick' | 'riser';

/** Un trozo de video o una foto. `off` = segundo del clip desde el que arranca. */
export type Medio = {
  clip?: string; // public/clips/<clip>.mp4
  foto?: string; // public/fotos/<foto>.jpg
  off?: number;
  zoom?: [number, number]; // escala al inicio y al final de la escena
  x?: number; // punto de anclaje del zoom (0–100 %)
  y?: number;
  velocidad?: number; // playbackRate
  filtro?: string;
};

/** Elementos animados encima de la escena. Cada uno entra en `t` (segundos absolutos). */
export type Capa =
  | {k: 'nota'; t: number; x: number; y: number; lx: number; ly: number; texto: string} // línea técnica con punto y etiqueta
  | {k: 'aro'; t: number; x: number; y: number; r: number; texto?: string}
  | {k: 'marco'; t: number; x: number; y: number; w: number; h: number; texto?: string} // esquinas de enfoque
  | {k: 'chip'; t: number; y: number; texto: string; icono?: string; amarillo?: boolean}
  | {k: 'sello'; t: number; texto: string; y?: number} // sello rotado tipo "APROBADO"
  | {k: 'escaneo'; t: number; hasta?: number}; // barra de escaneo que recorre la imagen

export type Escena = {
  desde: number;
  hasta: number;
  /** Fondo: un medio, dos medios apilados (split) o un fondo gráfico tipo plano técnico. */
  medio?: Medio;
  split?: [Medio & {rotulo?: string}, Medio & {rotulo?: string}];
  grafico?: boolean;
  /** Texto grande (cinético). Líneas separadas por "/", palabras clave entre *asteriscos*. Cada línea entra en su tiempo. */
  titular?: {lineas: string; ts?: number[]; y?: number; tam?: number; icono?: string; tIcono?: number};
  /** Lista que se va marcando. */
  lista?: {items: string[]; ts: number[]; titulo?: string};
  capas?: Capa[];
  transicion?: 'franjas' | 'flash' | 'barrido' | 'nada';
  /** Rótulo de sección arriba a la izquierda (p. ej. "01 · DIAGNÓSTICO"). */
  seccion?: string;
  /** Tarjeta de paso: número gigante con contorno y nombre del paso (entra en t). */
  paso?: {n: number; texto: string; t: number; etiqueta?: string; alerta?: boolean};
  sinSubtitulos?: boolean;
};

export type Cierre = {
  t: number; // empieza el cierre
  pregunta: [string, string];
  tPalabra: number;
  palabra: string;
  remate: string;
  tWa: number;
  tLogo: number;
  fondo: Medio;
};

export type Video = {
  id: string;
  duracion: number;
  voz: string; // public/<voz>.mp3
  palabras: {text: string; start: number; end: number}[];
  escenas: Escena[];
  cierre: Cierre;
  clave: string[];
  sonidos: {t: number; s: Sfx; v?: number}[];
  serie: string; // texto del HUD, p. ej. "ESPECIALIDAD 01 · OVERHAUL"
  /** Nombres de los pasos: barra segmentada bajo el logo que marca el paso actual. */
  pasos?: string[];
  portada: {etiqueta: string; l1: string; l2: string; fondo: Medio};
};
