// Video 4 · ELECTRÓNICA: reparamos la placa, no solo cambiamos piezas.
import type {Video} from '../tipos';
import pal from '../voz/v4.json';
import {reloj} from '../util';
const w = reloj(pal);

export const v4: Video = {
  id: 'Electronica',
  duracion: 29.0,
  voz: 'voz4',
  palabras: pal,
  serie: 'Montacargas · 04 Electrónica',
  clave: ['electrico', 'arranca', 'placa', 'busan', 'piezas', 'reparamos', 'electronica', 'diagnosticamos', 'controlador', 'tarjeta', 'soldamos', 'reemplazamos', 'componentes', 'cableado', 'conexion', 'transpaletas', 'apiladores', 'probamos', 'operativo'],
  escenas: [
    {desde: 0, hasta: 2.3, medio: {clip: '8183', off: 0, zoom: [1.1, 1.2]}, sinSubtitulos: true, transicion: 'nada',
      titular: {lineas: '¿Tu eléctrico / *no arranca*?', ts: [w('montacargas'), w('no')], y: 600}},
    {desde: 2.3, hasta: 4.5, medio: {clip: '8146', off: 0, zoom: [1.0, 1.12]}, transicion: 'flash',
      capas: [{k: 'escaneo', t: 2.35, hasta: 3.7}, {k: 'aro', t: w('placa'), x: 520, y: 830, r: 220, texto: 'La placa'}]},
    {desde: 4.5, hasta: 6.95, medio: {clip: '7972', off: 0.5},
      capas: [{k: 'chip', t: w('solo'), y: 1110, texto: 'No solo cambiamos piezas', icono: 'alert'}]},
    {desde: 6.95, hasta: 8.8, grafico: true, sinSubtitulos: true, transicion: 'franjas',
      titular: {lineas: 'Reparamos la / *electrónica*', ts: [w('reparamos'), w('electronica')], y: 700, icono: 'cpu', tIcono: w('reparamos')}},
    {desde: 8.8, hasta: 11.95, medio: {clip: '8144', off: 0, zoom: [1.0, 1.1]}, seccion: '01 · Diagnóstico',
      capas: [{k: 'marco', t: w('controlador'), x: 60, y: 620, w: 760, h: 760, texto: 'Controlador'}, {k: 'chip', t: w('tarjeta'), y: 1110, texto: 'Tarjeta de control', icono: 'cpu', amarillo: true}]},
    {desde: 11.95, hasta: 13.7, medio: {clip: '8143', off: 0.5, zoom: [1.1, 1.2]}, seccion: '02 · Reparación', transicion: 'barrido',
      capas: [{k: 'nota', t: w('soldamos'), x: 500, y: 760, lx: 560, ly: 1060, texto: 'Soldadura'}]},
    {desde: 13.7, hasta: 15.45, medio: {clip: '8145', off: 2},
      capas: [{k: 'aro', t: w('componentes'), x: 560, y: 900, r: 200}, {k: 'chip', t: w('nivel'), y: 1160, texto: 'A nivel de placa', icono: 'search', amarillo: true}]},
    {desde: 15.45, hasta: 16.9, medio: {clip: '8181', off: 1}, seccion: '03 · Cableado',
      capas: [{k: 'nota', t: w('cableado'), x: 600, y: 820, lx: 560, ly: 1080, texto: 'Cableado'}]},
    {desde: 16.9, hasta: 18.0, medio: {clip: '8182', off: 3.5},
      capas: [{k: 'nota', t: w('conexion'), x: 700, y: 1000, lx: 420, ly: 760, texto: 'Conexiones'}]},
    {desde: 18.0, hasta: 21.3, transicion: 'barrido', seccion: '04 · Equipos eléctricos',
      split: [{foto: 'f16', rotulo: 'Transpaletas', zoom: [1.0, 1.1]}, {foto: 'f22', rotulo: 'Apiladores', zoom: [1.0, 1.1]}]},
    {desde: 21.3, hasta: 23.92, medio: {clip: '7929', off: 0}, transicion: 'franjas',
      capas: [{k: 'sello', t: w('operativo'), texto: 'Operativo', y: 1000}]},
  ],
  cierre: {t: 23.92, pregunta: ['¿Tu equipo', 'eléctrico falla?'], tPalabra: w('electrico', 2), palabra: 'Eléctrico', remate: 'y te ayudamos con tu equipo',
    tWa: 25.8, tLogo: 26.6, fondo: {clip: '8146', off: 0}},
  sonidos: [{t: 24.32, s: 'ding'}, {t: 25.8, s: 'pop'}, {t: 26.6, s: 'whoosh'}],
  portada: {etiqueta: 'Electrónica de montacargas', l1: 'Reparamos', l2: 'la placa', fondo: {clip: '8146', off: 1}},
};
