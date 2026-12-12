// Video 6 · SEÑALES: 5 señales de que tu montacargas necesita un overhaul (cuenta regresiva problema → solución).
import type {Video, Escena} from '../tipos';
import pal from '../voz/v6.json';
import {reloj} from '../util';
const w = reloj(pal);
const PROB = 'Problema', SOL = 'Solución BUSAN';
const carta = (desde: number, hasta: number, clip: string, off: number, n: number, texto: string, t: number): Escena =>
  ({desde, hasta, medio: {clip, off, zoom: [1.1, 1.2]}, transicion: 'franjas', sinSubtitulos: true, seccion: `Señal ${n}`,
    paso: {n, texto, t, etiqueta: 'Señal', alerta: true}});

export const v6: Video = {
  id: 'Senales',
  duracion: 35.4,
  voz: 'voz6',
  palabras: pal,
  serie: 'Montacargas · 06 Señales',
  clave: ['avisando', 'overhaul', 'senales', 'cadenas', 'mastil', 'oxido', 'desarmamos', 'reparamos', 'fugas', 'cilindros', 'reacondicionamos', 'motor', 'sucio', 'fuerza', 'pieza',
    'frenos', 'mazas', 'gastados', 'recuperamos', 'torneria', 'electrico', 'arranca', 'controlador', 'baterias', 'sola', 'pare'],
  escenas: [
    {desde: 0, hasta: 3.2, medio: {clip: '1245', off: 0, zoom: [1.12, 1.02]}, sinSubtitulos: true, transicion: 'nada',
      titular: {lineas: '¿Tu montacargas / te está *avisando*?', ts: [0.15, w('avisando')], y: 580}},
    {desde: 3.2, hasta: 5.22, grafico: true, sinSubtitulos: true, transicion: 'flash',
      titular: {lineas: '*5 señales* / de que necesita / un overhaul', ts: [w('cinco'), w('cinco') + 0.3, w('cinco') + 0.6], y: 640, icono: 'alert', tIcono: w('mira'), tam: 120}},

    carta(5.22, 5.96, '8154', 0, 5, 'Óxido en el mástil', w('cinco', 2)),
    {desde: 5.96, hasta: 7.94, medio: {clip: '8154', off: 4, zoom: [1.05, 1.18]},
      capas: [{k: 'nota', t: w('cadenas'), x: 700, y: 1050, lx: 640, ly: 700, texto: 'Cadenas'}, {k: 'aro', t: w('oxido'), x: 360, y: 900, r: 150}]},
    {desde: 7.94, hasta: 10.02, transicion: 'barrido', split: [{clip: '8154', off: 8, rotulo: PROB}, {clip: '8148', off: 0, rotulo: SOL}],
      capas: [{k: 'chip', t: w('desarmamos'), y: 1120, texto: 'Desarme y reparación', icono: 'wrench', amarillo: true}]},

    carta(10.02, 10.74, '8789', 0, 4, 'Fugas hidráulicas', w('cuatro')),
    {desde: 10.74, hasta: 12.2, medio: {clip: '8789', off: 1, zoom: [1.05, 1.15]},
      capas: [{k: 'nota', t: w('fugas'), x: 520, y: 1000, lx: 560, ly: 760, texto: 'Fugas'}]},
    {desde: 12.2, hasta: 13.85, transicion: 'barrido', split: [{clip: '8789', off: 2, rotulo: PROB}, {clip: '1252', off: 2, rotulo: SOL}],
      capas: [{k: 'chip', t: w('reacondicionamos'), y: 1120, texto: 'Cilindros reacondicionados', icono: 'fluid', amarillo: true}]},

    carta(13.85, 14.5, '7955', 0, 3, 'Motor sin fuerza', w('tres')),
    {desde: 14.5, hasta: 16.6, medio: {clip: '7971', off: 0, zoom: [1.05, 1.15]},
      capas: [{k: 'chip', t: w('sucio'), y: 990, texto: 'Sucio', icono: 'alert'}, {k: 'chip', t: w('pierde'), y: 1110, texto: 'Pierde fuerza', icono: 'gauge'}]},
    {desde: 16.6, hasta: 18.85, transicion: 'barrido', split: [{clip: '7955', off: 2, rotulo: PROB}, {clip: '8162', off: 1, rotulo: SOL}],
      capas: [{k: 'chip', t: w('pieza'), y: 1120, texto: 'Pieza por pieza', icono: 'search', amarillo: true}]},

    carta(18.85, 19.46, '8790', 0, 2, 'Frenos gastados', w('dos')),
    {desde: 19.46, hasta: 21.22, medio: {clip: '8790', off: 2, zoom: [1.05, 1.15]},
      capas: [{k: 'aro', t: w('mazas'), x: 540, y: 880, r: 180, texto: 'Mazas'}]},
    {desde: 21.22, hasta: 22.94, transicion: 'barrido', split: [{clip: '8790', off: 5, rotulo: PROB}, {clip: '7977', off: 0, rotulo: SOL}],
      capas: [{k: 'chip', t: w('torneria'), y: 1120, texto: 'Tornería propia', icono: 'hammer', amarillo: true}]},

    carta(22.94, 23.5, '8183', 0, 1, 'No arranca', w('uno')),
    {desde: 23.5, hasta: 25.26, medio: {clip: '8183', off: 1, zoom: [1.08, 1.18]},
      capas: [{k: 'chip', t: w('electrico'), y: 990, texto: 'Montacargas eléctrico', icono: 'battery'}, {k: 'chip', t: w('arranca'), y: 1110, texto: 'No arranca', icono: 'alert'}]},
    {desde: 25.26, hasta: 27.7, transicion: 'barrido', split: [{clip: '8183', off: 2.5, rotulo: PROB}, {clip: '8180', off: 2, rotulo: SOL}],
      capas: [{k: 'chip', t: w('controlador'), y: 1120, texto: 'Controlador y baterías', icono: 'cpu', amarillo: true}]},

    {desde: 27.7, hasta: 30.44, medio: {clip: '8157', off: 0, zoom: [1.02, 1.12]}, sinSubtitulos: true, transicion: 'franjas', seccion: 'Prevención',
      titular: {lineas: 'Si notaste una / no esperes a / que *se pare*', ts: [w('notaste'), w('esperes'), w('se')], y: 600, tam: 120}},
  ],
  cierre: {t: 30.44, pregunta: ['¿Notaste alguna', 'de estas señales?'], tPalabra: w('revision'), palabra: 'Revisión', remate: 'y te contactamos',
    tWa: 31.7, tLogo: 32.4, fondo: {clip: '8152', off: 3}},
  sonidos: [{t: w('revision'), s: 'ding'}, {t: 31.7, s: 'pop'}, {t: 32.4, s: 'whoosh'}],
  portada: {etiqueta: '¿Necesita overhaul?', l1: '5 señales', l2: 'de alerta', fondo: {clip: '8154', off: 4}},
};
