// Video 1 · OVERHAUL: de parado a operativo.
import type {Video} from '../tipos';
import pal from '../voz/v1.json';
import {reloj} from '../util';
const w = reloj(pal);

export const v1: Video = {
  id: 'Overhaul',
  duracion: 30.6,
  voz: 'voz1',
  palabras: pal,
  serie: 'Montacargas · 01 Overhaul',
  clave: ['parado', 'perdido', 'busan', 'overhaul', 'grua', 'portico', 'chasis', 'motor', 'componente', 'mastil', 'cadenas', 'hidraulica', 'frenos', 'mazas', 'rodaje', 'pintura', 'prueba', 'trabajar', 'nuevo'],
  escenas: [
    {desde: 0, hasta: 3.05, medio: {clip: '8152', off: 0, zoom: [1.1, 1.2]}, sinSubtitulos: true, transicion: 'nada',
      titular: {lineas: '¿Tu montacargas / *parado*?', ts: [0.1, w('parado')], y: 560},
      capas: [{k: 'sello', t: w('perdido'), texto: '¿Perdido?', y: 1150}]},
    {desde: 3.05, hasta: 3.9, medio: {clip: '8154', off: 6, zoom: [1.15, 1.3]}, sinSubtitulos: true, transicion: 'flash',
      titular: {lineas: '*Esperá*', ts: [w('espera')], y: 760, tam: 190}},
    {desde: 3.9, hasta: 7.1, grafico: true, sinSubtitulos: true, transicion: 'franjas',
      titular: {lineas: 'Lo recuperamos / con un / *overhaul* / *completo*', ts: [w('recuperamos'), w('con'), w('overhaul'), w('completo')], y: 640, icono: 'cog', tIcono: w('busan'), tam: 120}},
    {desde: 7.1, hasta: 10.05, transicion: 'barrido', seccion: '01 · Desmontaje',
      split: [{clip: '8172', off: 0, rotulo: 'Desarme'}, {clip: '8173', off: 0, rotulo: 'Grúa pórtico'}]},
    {desde: 10.05, hasta: 11.4, medio: {clip: '8171', off: 0.5}, seccion: '02 · Inspección',
      capas: [{k: 'marco', t: w('chasis'), x: 200, y: 700, w: 680, h: 560, texto: 'Chasis'}]},
    {desde: 11.4, hasta: 13.45, medio: {clip: '8160', off: 0.3},
      capas: [{k: 'nota', t: w('motor'), x: 420, y: 1060, lx: 560, ly: 900, texto: 'Motor'}, {k: 'chip', t: w('cada'), y: 1110, texto: 'Cada componente', icono: 'search', amarillo: true}]},
    {desde: 13.45, hasta: 14.7, medio: {clip: '8148', off: 0.2}, seccion: '03 · Reparación',
      capas: [{k: 'nota', t: w('mastil'), x: 430, y: 1080, lx: 560, ly: 880, texto: 'Mástil'}]},
    {desde: 14.7, hasta: 16.42, medio: {clip: '8148', off: 7.5, zoom: [1.05, 1.15]},
      capas: [{k: 'nota', t: w('cadenas'), x: 500, y: 1120, lx: 600, ly: 900, texto: 'Cadenas'}, {k: 'chip', t: w('hidraulica'), y: 1110, texto: 'Hidráulica', icono: 'fluid'}]},
    {desde: 16.42, hasta: 19.65, transicion: 'barrido',
      split: [{clip: '8150', off: 0, rotulo: 'Frenos'}, {clip: '8176', off: 0.5, rotulo: 'Mazas'}],
      capas: [{k: 'chip', t: w('tren'), y: 890, texto: 'Tren de rodaje', icono: 'settings', amarillo: true}]},
    {desde: 19.65, hasta: 22.42, medio: {clip: '7922', off: 0.3, zoom: [1.02, 1.12]}, seccion: '04 · Entrega', transicion: 'franjas',
      lista: {items: ['Pintura', 'Prueba de funcionamiento'], ts: [w('pintura'), w('prueba')]}},
    {desde: 22.42, hasta: 24.0, medio: {clip: '7932', off: 8}, sinSubtitulos: true,
      titular: {lineas: 'Vuelve a / *trabajar*', ts: [w('vuelve'), w('trabajar')], y: 600}},
    {desde: 24.0, hasta: 25.45, medio: {clip: '7938', off: 4},
      capas: [{k: 'chip', t: w('pensar'), y: 1110, texto: 'Antes de comprar uno nuevo', icono: 'money', amarillo: true}]},
  ],
  cierre: {t: 25.45, pregunta: ['¿Montacargas', 'deteriorado?'], tPalabra: w('overhaul'), palabra: 'Overhaul', remate: 'y te asesoramos',
    tWa: 26.9, tLogo: 27.6, fondo: {clip: '7922', off: 10}},
  sonidos: [{t: 26.08, s: 'ding'}, {t: 26.9, s: 'pop'}, {t: 27.6, s: 'whoosh'}],
  portada: {etiqueta: 'Overhaul de montacargas', l1: 'De parado', l2: 'a operativo', fondo: {clip: '8152', off: 0}},
};
