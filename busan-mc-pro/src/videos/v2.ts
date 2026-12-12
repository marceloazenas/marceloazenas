// Video 2 · TORNERÍA Y MAESTRANZA: si el repuesto no existe, lo fabricamos.
import type {Video} from '../tipos';
import pal from '../voz/v2.json';
import {reloj} from '../util';
const w = reloj(pal);

export const v2: Video = {
  id: 'Torneria',
  duracion: 29.0,
  voz: 'voz2',
  palabras: pal,
  serie: 'Montacargas · 02 Tornería',
  clave: ['repuesto', 'consigue', 'busan', 'fabricamos', 'taller', 'torneria', 'maestranza', 'ejes', 'medida', 'torno', 'tamano', 'fresamos', 'ajustamos', 'recuperamos', 'mazas', 'tambores', 'mastil', 'trabajar', 'importacion', 'maquinaria', 'pesada'],
  escenas: [
    {desde: 0, hasta: 2.9, medio: {clip: '8157', off: 9, zoom: [1.05, 1.2]}, sinSubtitulos: true, transicion: 'nada',
      titular: {lineas: '¿El repuesto / *no se consigue*?', ts: [w('repuesto'), w('no')], y: 600}},
    {desde: 2.9, hasta: 4.9, medio: {clip: '7975', off: 0, zoom: [1.0, 1.08]}, sinSubtitulos: true, transicion: 'franjas',
      capas: [{k: 'marco', t: w('busan'), x: 230, y: 560, w: 790, h: 690}, {k: 'sello', t: w('fabricamos'), texto: 'Lo fabricamos', y: 1380}]},
    {desde: 4.9, hasta: 6.0, medio: {clip: '7981', off: 0},
      capas: [{k: 'chip', t: w('taller'), y: 1110, texto: 'Taller propio', icono: 'factory', amarillo: true}]},
    {desde: 6.0, hasta: 7.5, medio: {clip: '7976', off: 0},
      capas: [{k: 'chip', t: w('torneria'), y: 1110, texto: 'Tornería y maestranza', icono: 'hammer'}]},
    {desde: 7.5, hasta: 9.75, medio: {clip: '7978', off: 0, zoom: [1.0, 1.1]}, seccion: '01 · Torno', transicion: 'barrido',
      capas: [{k: 'nota', t: w('ejes'), x: 600, y: 820, lx: 560, ly: 620, texto: 'Eje'}, {k: 'chip', t: w('medida'), y: 1110, texto: 'A medida', icono: 'ruler', amarillo: true}]},
    {desde: 9.75, hasta: 11.55, medio: {clip: '7979', off: 1.4},
      capas: [{k: 'marco', t: w('torno'), x: 80, y: 760, w: 920, h: 640, texto: 'Torno de gran tamaño'}]},
    {desde: 11.55, hasta: 12.9, medio: {clip: '7980', off: 0}, seccion: '02 · Fresado',
      capas: [{k: 'nota', t: w('fresamos'), x: 560, y: 1000, lx: 620, ly: 760, texto: 'Fresadora'}]},
    {desde: 12.9, hasta: 14.75, medio: {clip: '7977', off: 0.3},
      capas: [{k: 'escaneo', t: 12.95, hasta: 14.3}, {k: 'chip', t: w('recuperamos'), y: 1110, texto: 'Recuperamos componentes', icono: 'wrench', amarillo: true}]},
    {desde: 14.75, hasta: 16.05, seccion: '03 · Recuperación', transicion: 'barrido',
      split: [{clip: '8175', off: 1, rotulo: 'Mazas'}, {clip: '8792', off: 2, rotulo: 'Tambores'}]},
    {desde: 16.05, hasta: 17.4, medio: {clip: '8149', off: 7, zoom: [1.05, 1.2]},
      capas: [{k: 'nota', t: w('piezas', 2), x: 540, y: 1150, lx: 560, ly: 900, texto: 'Piezas del mástil'}]},
    {desde: 17.4, hasta: 19.15, medio: {clip: '7933', off: 6.5}, transicion: 'franjas'},
    {desde: 19.15, hasta: 21.0, grafico: true, sinSubtitulos: true,
      titular: {lineas: 'Sin depender de / una *importación*', ts: [w('sin'), w('una')], y: 700, icono: 'clock', tIcono: w('sin'), tam: 110}},
    {desde: 21.0, hasta: 23.44, medio: {clip: '8787', off: 0.5},
      capas: [{k: 'chip', t: w('montacargas', 2), y: 990, texto: 'Montacargas', icono: 'forklift', amarillo: true}, {k: 'chip', t: w('maquinaria'), y: 1120, texto: 'Maquinaria pesada', icono: 'truck'}]},
  ],
  cierre: {t: 23.44, pregunta: ['¿Necesitás', 'una pieza?'], tPalabra: w('torno', 2), palabra: 'Torno', remate: 'y contanos qué pieza necesitás',
    tWa: 25.0, tLogo: 25.9, fondo: {clip: '7978', off: 1}},
  sonidos: [{t: 23.84, s: 'ding'}, {t: 25.0, s: 'pop'}, {t: 25.9, s: 'whoosh'}],
  portada: {etiqueta: 'Tornería y maestranza', l1: 'Si no existe', l2: 'lo fabricamos', fondo: {clip: '7978', off: 2}},
};
