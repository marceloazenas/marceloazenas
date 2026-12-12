// Video 3 · CONTROL FINAL: así se revisa un montacargas antes de entregarlo.
import type {Video} from '../tipos';
import pal from '../voz/v3.json';
import {reloj} from '../util';
const w = reloj(pal);

export const v3: Video = {
  id: 'ControlFinal',
  duracion: 29.4,
  voz: 'voz3',
  palabras: pal,
  serie: 'Montacargas · 03 Control final',
  clave: ['entregarlo', 'mastil', 'subida', 'bajada', 'inclinacion', 'cilindros', 'cadenas', 'mangueras', 'fugas', 'horquillas', 'niveladas', 'tablero', 'luces', 'controles', 'manejo', 'elevacion', 'busan', 'asi'],
  escenas: [
    {desde: 0, hasta: 3.1, medio: {clip: '7907', off: 0, zoom: [1.12, 1.02]}, sinSubtitulos: true, transicion: 'nada',
      titular: {lineas: 'Control / *final*', ts: [w('revisamos'), w('entregarlo')], y: 600, tam: 170},
      capas: [{k: 'escaneo', t: 0.2, hasta: 2.9}]},
    {desde: 3.1, hasta: 7.1, medio: {clip: '7909', off: 0}, seccion: '01 · Mástil', transicion: 'franjas',
      lista: {items: ['Subida', 'Bajada', 'Inclinación'], ts: [w('subida'), w('bajada'), w('inclinacion')]}},
    {desde: 7.1, hasta: 8.0, medio: {clip: '7910', off: 2.5, zoom: [1.1, 1.2]},
      capas: [{k: 'nota', t: w('cilindros'), x: 560, y: 1000, lx: 520, ly: 760, texto: 'Cilindros'}]},
    {desde: 8.0, hasta: 10.3, medio: {clip: '7940', off: 0},
      capas: [{k: 'nota', t: w('cadenas'), x: 380, y: 1000, lx: 320, ly: 720, texto: 'Cadenas'}, {k: 'nota', t: w('mangueras'), x: 720, y: 950, lx: 640, ly: 820, texto: 'Mangueras'},
        {k: 'sello', t: w('sin'), texto: 'Sin fugas', y: 1060}]},
    {desde: 10.3, hasta: 12.9, medio: {clip: '7943', off: 0}, seccion: '02 · Horquillas', transicion: 'barrido',
      capas: [{k: 'marco', t: w('horquillas'), x: 60, y: 900, w: 960, h: 720, texto: 'Horquillas'}, {k: 'chip', t: w('niveladas'), y: 1110, texto: 'Bien niveladas', icono: 'ruler', amarillo: true}]},
    {desde: 12.9, hasta: 13.65, medio: {clip: '7915', off: 0, zoom: [1.1, 1.2]}, seccion: '03 · Controles',
      capas: [{k: 'aro', t: w('tablero'), x: 480, y: 820, r: 230, texto: 'Tablero'}]},
    {desde: 13.65, hasta: 14.85, medio: {clip: '7926', off: 2},
      capas: [{k: 'nota', t: w('luces'), x: 600, y: 760, lx: 560, ly: 1080, texto: 'Luces'}]},
    {desde: 14.85, hasta: 16.05, medio: {clip: '7927', off: 0, zoom: [1.05, 1.15]},
      capas: [{k: 'sello', t: w('funcionando'), texto: 'Funcionando', y: 1050}]},
    {desde: 16.05, hasta: 17.6, medio: {clip: '7931', off: 0.5}, seccion: '04 · Prueba', transicion: 'franjas',
      capas: [{k: 'chip', t: w('manejo'), y: 1110, texto: 'Prueba de manejo', icono: 'forklift', amarillo: true}]},
    {desde: 17.6, hasta: 18.9, medio: {clip: '7930', off: 0}},
    {desde: 18.9, hasta: 20.45, medio: {clip: '7938', off: 2},
      capas: [{k: 'chip', t: w('elevacion'), y: 1110, texto: 'Prueba de elevación', icono: 'mast', amarillo: true}]},
    {desde: 20.45, hasta: 22.5, medio: {foto: 'f54', zoom: [1.0, 1.12]}, transicion: 'flash',
      capas: [{k: 'sello', t: w('sale'), texto: 'Aprobado', y: 1000}]},
    {desde: 22.5, hasta: 24.16, medio: {clip: '7919', off: 0}, sinSubtitulos: true,
      titular: {lineas: '¿Tu montacargas / *así*?', ts: [w('tu'), w('asi', 2)], y: 600}},
  ],
  cierre: {t: 24.16, pregunta: ['¿Lo querés', 'así de listo?'], tPalabra: w('montacargas', 3), palabra: 'Montacargas', remate: 'y te contactamos',
    tWa: 26.0, tLogo: 26.8, fondo: {clip: '7926', off: 0}},
  sonidos: [{t: 24.72, s: 'ding'}, {t: 26.0, s: 'pop'}, {t: 26.8, s: 'whoosh'}],
  portada: {etiqueta: 'Control antes de entregar', l1: 'Así sale', l2: 'de BUSAN', fondo: {clip: '7922', off: 0.5}},
};
