// Video 5 · ARMADO: el overhaul paso a paso del Yale que llegó sin ruedas.
import type {Video} from '../tipos';
import pal from '../voz/v5.json';
import {reloj} from '../util';
const w = reloj(pal);

export const v5: Video = {
  id: 'Armado',
  duracion: 43.4,
  voz: 'voz5',
  palabras: pal,
  serie: 'Montacargas · 05 Armado',
  pasos: ['Maestranza', 'Hidráulica', 'Acabados', 'Motor', 'Mástil', 'Montaje'],
  clave: ['ruedas', 'desarmado', 'armado', 'paso', 'maestranza', 'cortamos', 'soldamos', 'reforzamos', 'hidraulica', 'reacondicionamos', 'cilindros', 'acabados', 'prepara', 'fondea', 'pinta',
    'motor', 'radiador', 'conexiones', 'mastil', 'grua', 'portico', 'toneladas', 'cadenas', 'techo', 'protector', 'pintura', 'protege', 'entrega', 'overhaul', 'profesional'],
  escenas: [
    {desde: 0, hasta: 2.55, medio: {clip: '8172', off: 0, zoom: [1.15, 1.05]}, sinSubtitulos: true, transicion: 'nada',
      titular: {lineas: 'Así / *llegó*', ts: [0.1, 0.5], y: 560, tam: 190}},
    {desde: 2.55, hasta: 4.42, medio: {clip: '8173', off: 3.2, zoom: [1.1, 1.25]}, sinSubtitulos: true, transicion: 'flash',
      capas: [{k: 'chip', t: w('ruedas'), y: 990, texto: 'Sin ruedas', icono: 'alert'}, {k: 'chip', t: w('desarmado'), y: 1110, texto: 'Desarmado', icono: 'wrench', amarillo: true}]},
    {desde: 4.42, hasta: 5.9, transicion: 'barrido', sinSubtitulos: true,
      split: [{clip: '8172', off: 2, rotulo: 'Antes'}, {clip: '1225', off: 0, rotulo: 'Hoy'}]},
    {desde: 5.9, hasta: 7.32, medio: {clip: '1214', off: 0.6, zoom: [1.02, 1.12]}, sinSubtitulos: true,
      titular: {lineas: 'Su armado / *paso a paso*', ts: [5.92, w('paso')], y: 600}},

    {desde: 7.32, hasta: 9.0, medio: {clip: '1248', off: 0}, transicion: 'franjas', seccion: 'Paso 1 · Maestranza', sinSubtitulos: true,
      paso: {n: 1, texto: 'Maestranza', t: w('uno')}},
    {desde: 9.0, hasta: 10.5, medio: {clip: '1247', off: 1.5, zoom: [1.05, 1.15]},
      capas: [{k: 'chip', t: w('cortamos'), y: 990, texto: 'Corte', icono: 'drill'}, {k: 'chip', t: w('soldamos'), y: 1110, texto: 'Soldadura', icono: 'flame', amarillo: true}]},
    {desde: 10.5, hasta: 12.35, medio: {clip: '1251', off: 0.5, zoom: [1.05, 1.15]},
      capas: [{k: 'marco', t: w('reforzamos'), x: 300, y: 620, w: 640, h: 560, texto: 'Refuerzo'}]},

    {desde: 12.35, hasta: 13.85, medio: {clip: '1252', off: 0}, transicion: 'franjas', seccion: 'Paso 2 · Hidráulica', sinSubtitulos: true,
      paso: {n: 2, texto: 'Hidráulica', t: w('dos')}},
    {desde: 13.85, hasta: 15.78, medio: {clip: '1252', off: 2.3},
      capas: [{k: 'nota', t: w('cilindros'), x: 360, y: 1520, lx: 520, ly: 1130, texto: 'Cilindro'}]},

    {desde: 15.78, hasta: 17.4, medio: {clip: '1232', off: 0}, transicion: 'franjas', seccion: 'Paso 3 · Acabados', sinSubtitulos: true,
      paso: {n: 3, texto: 'Acabados', t: w('tres')}},
    {desde: 17.4, hasta: 19.5, medio: {clip: '1231', off: 0.5},
      lista: {items: ['Preparación', 'Fondo'], ts: [w('prepara'), w('fondea')]}},
    {desde: 19.5, hasta: 20.58, medio: {clip: '1235', off: 0.5},
      capas: [{k: 'chip', t: w('pinta'), y: 1110, texto: 'Pintura', icono: 'brush', amarillo: true}]},

    {desde: 20.58, hasta: 21.4, medio: {clip: '1216', off: 0}, transicion: 'franjas', seccion: 'Paso 4 · Motor', sinSubtitulos: true,
      paso: {n: 4, texto: 'Motor', t: w('cuatro')}},
    {desde: 21.4, hasta: 24.38, transicion: 'barrido',
      split: [{clip: '1222', off: 3, rotulo: 'Motor'}, {clip: '1220', off: 0, rotulo: 'Radiador'}],
      capas: [{k: 'chip', t: w('conexiones'), y: 890, texto: 'Conexiones', icono: 'zap', amarillo: true}]},

    {desde: 24.38, hasta: 25.25, medio: {clip: '1219', off: 0}, transicion: 'franjas', seccion: 'Paso 5 · Mástil', sinSubtitulos: true,
      paso: {n: 5, texto: 'Mástil', t: w('cinco')}},
    {desde: 25.25, hasta: 26.2, medio: {clip: '1217', off: 1},
      capas: [{k: 'nota', t: w('mastil'), x: 640, y: 900, lx: 560, ly: 1120, texto: 'Mástil'}]},
    {desde: 26.2, hasta: 28.6, medio: {clip: '1227', off: 0.5, zoom: [1.0, 1.1]},
      capas: [{k: 'marco', t: w('grua'), x: 120, y: 780, w: 840, h: 220, texto: 'Grúa pórtico'}, {k: 'chip', t: w('cinco', 2), y: 1110, texto: 'Capacidad 5 toneladas', icono: 'mast', amarillo: true}]},

    {desde: 28.6, hasta: 29.4, medio: {clip: '1215', off: 0}, transicion: 'franjas', seccion: 'Paso 6 · Montaje', sinSubtitulos: true,
      paso: {n: 6, texto: 'Montaje', t: w('seis')}},
    {desde: 29.4, hasta: 30.05, medio: {clip: '1218', off: 1.5},
      capas: [{k: 'nota', t: w('cadenas'), x: 560, y: 900, lx: 600, ly: 1120, texto: 'Cadenas'}]},
    {desde: 30.05, hasta: 31.15, medio: {clip: '1215', off: 6},
      capas: [{k: 'nota', t: w('techo'), x: 560, y: 760, lx: 520, ly: 1120, texto: 'Techo protector'}]},
    {desde: 31.15, hasta: 31.95, medio: {clip: '1221', off: 0, zoom: [1.0, 1.08]},
      capas: [{k: 'aro', t: w('ruedas', 2), x: 540, y: 860, r: 220, texto: 'Ruedas'}]},
    {desde: 31.95, hasta: 34.6, medio: {clip: '1223', off: 0.5},
      capas: [{k: 'escaneo', t: 32.1, hasta: 33.5}, {k: 'chip', t: w('protege'), y: 1110, texto: 'Pintura protegida', icono: 'shield', amarillo: true}]},

    {desde: 34.6, hasta: 36.5, medio: {clip: '1214', off: 6}, sinSubtitulos: true, transicion: 'flash',
      titular: {lineas: 'Overhaul / *profesional*', ts: [w('overhaul'), w('profesional')], y: 600}},
    {desde: 36.5, hasta: 38.08, medio: {clip: '1245', off: 0.5}, sinSubtitulos: true,
      titular: {lineas: '¿Tenés uno / *así*?', ts: [w('tenes'), w('asi', 2)], y: 600}},
  ],
  cierre: {t: 38.08, pregunta: ['¿Querés recuperar', 'tu montacargas?'], tPalabra: w('armado', 2), palabra: 'Armado', remate: 'y te contactamos',
    tWa: 39.7, tLogo: 40.5, fondo: {clip: '1225', off: 0}},
  sonidos: [{t: 38.72, s: 'ding'}, {t: 39.7, s: 'pop'}, {t: 40.5, s: 'whoosh'}],
  portada: {etiqueta: 'Overhaul paso a paso', l1: 'Así lo', l2: 'armamos', fondo: {clip: '1227', off: 1}},
};
