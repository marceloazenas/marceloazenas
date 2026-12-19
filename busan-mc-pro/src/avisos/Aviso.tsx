// Comunicados institucionales de días sin atención. Formato feed 4:5 y vertical 9:16.
import React from 'react';
import {AbsoluteFill, Img, staticFile} from 'remotion';
import {MessageCircle} from 'lucide-react';
import {loadFont} from '@remotion/google-fonts/Montserrat';

const {fontFamily} = loadFont('normal', {weights: ['400', '500', '600', '700', '800'], subsets: ['latin']});
const C = {noche: '#0A1A4F', rey: '#1D3FA8', amarillo: '#FFC814', plata: '#C9D3EA', blanco: '#FFFFFF'};

export type AvisoP = {fecha: string; vuelta: string; saludo: string; alto: number};

export const Aviso: React.FC<AvisoP> = ({fecha, vuelta, saludo, alto}) => {
  const v = alto > 1500;
  const foto = v ? 720 : 470;
  return (
    <AbsoluteFill style={{background: C.noche, fontFamily}}>
      {/* Foto del taller */}
      <div style={{position: 'absolute', top: 0, left: 0, width: 1080, height: foto, overflow: 'hidden'}}>
        <Img src={staticFile('fotos/fachada.jpg')} style={{width: '100%', height: '100%', objectFit: 'cover', objectPosition: '50% 60%', filter: 'saturate(0.85)'}} />
        <AbsoluteFill style={{background: `linear-gradient(180deg, ${C.noche}cc 0%, ${C.noche}66 40%, ${C.noche}aa 75%, ${C.noche} 100%)`}} />
        <AbsoluteFill style={{alignItems: 'center', justifyContent: 'center', paddingBottom: v ? 60 : 30}}>
          <Img src={staticFile('marca/busan_logo_tagline_blanco.png')} style={{height: v ? 250 : 200, filter: 'drop-shadow(0 6px 20px rgba(0,0,0,.5))'}} />
        </AbsoluteFill>
      </div>
      <div style={{position: 'absolute', top: foto, left: 0, width: 1080, height: 10, background: C.amarillo}} />

      {/* Cuerpo del comunicado */}
      <div style={{position: 'absolute', top: foto + (v ? 110 : 64), left: 110, right: 110, display: 'flex', flexDirection: 'column', alignItems: 'center', textAlign: 'center'}}>
        <div style={{fontWeight: 700, fontSize: v ? 36 : 30, letterSpacing: v ? 14 : 12, color: C.amarillo}}>COMUNICADO</div>
        <div style={{marginTop: v ? 40 : 26, fontWeight: 800, fontSize: v ? 76 : 64, lineHeight: 1.1, color: C.blanco}}>{fecha}</div>
        <div style={{marginTop: v ? 44 : 28, width: 120, height: 6, background: C.amarillo, borderRadius: 3}} />
        <div style={{marginTop: v ? 44 : 28, fontWeight: 400, fontSize: v ? 40 : 33, lineHeight: 1.5, color: C.plata}}>
          Informamos a nuestros clientes que en esta fecha <b style={{color: C.blanco, fontWeight: 700}}>no habrá atención</b> en nuestras instalaciones.
          Reanudamos nuestras actividades el <b style={{color: C.blanco, fontWeight: 700}}>{vuelta}</b> en horario habitual.
        </div>
        <div style={{marginTop: v ? 44 : 26, fontWeight: 500, fontStyle: 'italic', fontSize: v ? 38 : 31, lineHeight: 1.4, color: C.blanco}}>
          Agradecemos su comprensión y le deseamos {saludo}.
        </div>
      </div>

      {/* Pie */}
      <div style={{position: 'absolute', bottom: 0, left: 0, width: 1080, height: v ? 210 : 130, background: C.blanco, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 50}}>
        <div style={{display: 'flex', alignItems: 'center', gap: 14}}>
          <MessageCircle size={v ? 46 : 38} color={C.rey} strokeWidth={2.4} />
          <div style={{fontWeight: 800, fontSize: v ? 42 : 34, color: C.noche}}>76029651</div>
        </div>
        <div style={{width: 3, height: v ? 60 : 46, background: C.amarillo}} />
        <div style={{fontWeight: 600, fontSize: v ? 34 : 28, color: C.noche, letterSpacing: 2}}>SANTA CRUZ · BOLIVIA</div>
      </div>
    </AbsoluteFill>
  );
};

const D26 = {fecha: 'Sábado 26 de diciembre', vuelta: 'lunes 28 de diciembre', saludo: 'unas felices fiestas'};
const E02 = {fecha: 'Sábado 2 de enero', vuelta: 'lunes 4 de enero', saludo: 'un próspero Año Nuevo'};
export const AVISOS = [
  {id: 'Aviso-26dic-feed', p: {...D26, alto: 1350}}, {id: 'Aviso-26dic-vertical', p: {...D26, alto: 1920}},
  {id: 'Aviso-02ene-feed', p: {...E02, alto: 1350}}, {id: 'Aviso-02ene-vertical', p: {...E02, alto: 1920}},
];
