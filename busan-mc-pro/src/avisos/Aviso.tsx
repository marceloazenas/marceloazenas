// Avisos de días sin atención (fin de año). Formato feed 4:5 y vertical 9:16.
import React from 'react';
import {AbsoluteFill, Img, staticFile} from 'remotion';
import {MessageCircle, CalendarX2} from 'lucide-react';
import {fontFamily, C, Escenario} from '../aprende/comun';

export type AvisoP = {diaSemana: string; dia: string; mes: string; saludo: string; emoji: string; vuelta: string; alto: number};

const Chispas: React.FC<{alto: number}> = ({alto}) => (
  <svg width={1080} height={alto} style={{position: 'absolute'}}>
    {Array.from({length: 26}).map((_, i) => {
      const x = (i * 397) % 1080, y = (i * 211) % alto, r = 3 + (i % 4) * 2;
      return <circle key={i} cx={x} cy={y} r={r} fill={i % 3 ? C.amarillo : C.blanco} opacity={0.25 + (i % 5) * 0.1} />;
    })}
  </svg>
);

export const Aviso: React.FC<AvisoP> = ({diaSemana, dia, mes, saludo, emoji, vuelta, alto}) => {
  const v = alto > 1500; // vertical
  return (
    <AbsoluteFill style={{background: C.noche, fontFamily}}>
      <Escenario t={1} />
      <Chispas alto={alto} />
      <AbsoluteFill style={{alignItems: 'center', justifyContent: 'center', gap: v ? 54 : 34, paddingTop: v ? 60 : 0}}>
        <Img src={staticFile('marca/busan_logo_blanco.png')} style={{height: v ? 130 : 105, filter: 'drop-shadow(0 4px 14px rgba(0,0,0,.6))'}} />
        <div style={{fontWeight: 900, fontSize: v ? 64 : 56, letterSpacing: 4, color: C.noche, background: C.amarillo, padding: '2px 32px', borderRadius: 14, textTransform: 'uppercase'}}>Aviso importante</div>
        {/* Hoja de calendario */}
        <div style={{width: v ? 520 : 440, borderRadius: 40, overflow: 'hidden', background: C.blanco, boxShadow: `0 30px 80px rgba(0,0,0,.55), 0 0 60px ${C.rey}88`, transform: 'rotate(-3deg)', position: 'relative'}}>
          <div style={{background: C.rojo, color: C.blanco, textAlign: 'center', fontWeight: 900, fontSize: v ? 70 : 60, padding: '10px 0', letterSpacing: 6, textTransform: 'uppercase'}}>{mes}</div>
          <div style={{textAlign: 'center', fontWeight: 900, fontSize: v ? 300 : 250, lineHeight: 1, color: C.noche, padding: '14px 0 0'}}>{dia}</div>
          <div style={{textAlign: 'center', fontWeight: 800, fontSize: v ? 62 : 54, color: C.rey, paddingBottom: 22, textTransform: 'uppercase', letterSpacing: 3}}>{diaSemana}</div>
          <div style={{position: 'absolute', right: 22, top: v ? 110 : 96, width: v ? 120 : 100, height: v ? 120 : 100, borderRadius: 999, background: C.rojo, display: 'flex', alignItems: 'center', justifyContent: 'center', boxShadow: '0 6px 20px rgba(0,0,0,.35)'}}>
            <CalendarX2 size={v ? 70 : 58} color={C.blanco} strokeWidth={2.4} />
          </div>
        </div>
        <div style={{textAlign: 'center', fontWeight: 900, fontSize: v ? 128 : 112, lineHeight: 0.98, color: C.blanco, textTransform: 'uppercase', textShadow: '0 8px 0 rgba(0,0,0,.45)'}}>
          No<br /><span style={{color: C.amarillo}}>atenderemos</span>
        </div>
        <div style={{textAlign: 'center', fontWeight: 700, fontSize: v ? 52 : 44, color: C.plata, lineHeight: 1.2}}>
          Volvemos a atenderte el<br /><span style={{color: C.blanco, fontWeight: 900}}>{vuelta}</span>
        </div>
        <div style={{display: 'flex', gap: 20, alignItems: 'center', flexDirection: v ? 'column' : 'row'}}>
          <div style={{fontWeight: 900, fontSize: v ? 60 : 48, color: C.noche, background: C.amarillo, padding: '4px 30px', borderRadius: 16}}>{saludo} {emoji}</div>
          <div style={{display: 'flex', alignItems: 'center', gap: 12, background: C.rey, padding: '8px 28px', borderRadius: 999, border: `3px solid ${C.amarillo}`}}>
            <MessageCircle size={v ? 46 : 38} color={C.blanco} />
            <div style={{fontSize: v ? 46 : 38, fontWeight: 900, color: C.blanco}}>WhatsApp 76029651</div>
          </div>
        </div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};

const D26 = {diaSemana: 'Sábado', dia: '26', mes: 'Diciembre', saludo: '¡Felices fiestas!', emoji: '🎄', vuelta: 'lunes 28 de diciembre'};
const E02 = {diaSemana: 'Sábado', dia: '2', mes: 'Enero', saludo: '¡Feliz Año Nuevo!', emoji: '🎆', vuelta: 'lunes 4 de enero'};
export const AVISOS = [
  {id: 'Aviso-26dic-feed', p: {...D26, alto: 1350}}, {id: 'Aviso-26dic-vertical', p: {...D26, alto: 1920}},
  {id: 'Aviso-02ene-feed', p: {...E02, alto: 1350}}, {id: 'Aviso-02ene-vertical', p: {...E02, alto: 1920}},
];
