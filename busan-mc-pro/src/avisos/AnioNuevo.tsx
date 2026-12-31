// Post de felicitación de Año Nuevo 2027 para los clientes. Feed 4:5 e historia 9:16.
import React from 'react';
import {AbsoluteFill, Img, staticFile, random} from 'remotion';
import {MessageCircle} from 'lucide-react';
import {loadFont} from '@remotion/google-fonts/BarlowCondensed';
import {loadFont as loadM} from '@remotion/google-fonts/Montserrat';

const {fontFamily: F} = loadFont('normal', {weights: ['600', '700', '800', '900'], subsets: ['latin']});
const {fontFamily: M} = loadM('normal', {weights: ['500', '600', '700'], subsets: ['latin']});
const C = {noche: '#0A1A4F', azul: '#1D3FA8', rey: '#2350D8', amarillo: '#FFC814', oro: '#F2C14E', plata: '#D5DCEB', blanco: '#FFFFFF', oscuro: '#050D2E'};
const ORO = `linear-gradient(180deg, #FFF1B8 0%, ${C.oro} 45%, #C98F1E 100%)`;

const Brillos: React.FC<{alto: number; n: number; desde: number}> = ({alto, n, desde}) => (
  <>
    {Array.from({length: n}).map((_, i) => {
      const x = random(`x${i}`) * 1080, y = desde + random(`y${i}`) * (alto - desde), r = 2 + random(`r${i}`) * 7;
      const dorado = random(`c${i}`) > 0.35;
      return <div key={i} style={{position: 'absolute', left: x, top: y, width: r * 2, height: r * 2, borderRadius: '50%', background: dorado ? C.oro : C.blanco,
        opacity: 0.25 + random(`o${i}`) * 0.6, boxShadow: `0 0 ${r * 3}px ${dorado ? C.oro : C.blanco}`}} />;
    })}
  </>
);

// Destellos tipo fuego artificial
const Fuego: React.FC<{x: number; y: number; r: number; color: string}> = ({x, y, r, color}) => (
  <svg width={r * 2} height={r * 2} style={{position: 'absolute', left: x - r, top: y - r, opacity: 0.85}}>
    {Array.from({length: 18}).map((_, i) => {
      const a = (i / 18) * Math.PI * 2, l = r * (0.55 + 0.45 * random(`f${x}${i}`));
      return <line key={i} x1={r + Math.cos(a) * r * 0.18} y1={r + Math.sin(a) * r * 0.18} x2={r + Math.cos(a) * l} y2={r + Math.sin(a) * l} stroke={color} strokeWidth={3} strokeLinecap="round" />;
    })}
    <circle cx={r} cy={r} r={5} fill={C.blanco} />
  </svg>
);

const Texto: React.FC<{s: number}> = ({s}) => (
  <div style={{display: 'flex', flexDirection: 'column', alignItems: 'center', textAlign: 'center'}}>
    <div style={{fontFamily: F, fontWeight: 800, fontSize: 70 * s, letterSpacing: 6 * s, color: C.blanco, lineHeight: 1}}>¡FELIZ AÑO NUEVO!</div>
    <div style={{fontFamily: F, fontWeight: 900, fontSize: 250 * s, lineHeight: 0.92, background: ORO, WebkitBackgroundClip: 'text', color: 'transparent',
      filter: 'drop-shadow(0 8px 0 rgba(0,0,0,.35)) drop-shadow(0 0 30px rgba(242,193,78,.45))'}}>2027</div>
    <div style={{width: 520 * s, height: 3, background: `linear-gradient(90deg, transparent, ${C.oro}, transparent)`, margin: `${14 * s}px 0`}} />
    <div style={{fontFamily: M, fontWeight: 500, fontSize: 31 * s, lineHeight: 1.45, color: C.plata, maxWidth: 900 * s}}>
      Gracias por confiar en nosotros durante este 2026.<br />
      Les deseamos un nuevo año lleno de <b style={{color: C.blanco}}>salud</b>, <b style={{color: C.blanco}}>trabajo</b> y <b style={{color: C.blanco}}>buenos caminos</b>.
    </div>
    <div style={{fontFamily: F, fontWeight: 700, fontSize: 36 * s, letterSpacing: 3 * s, color: C.oro, marginTop: 18 * s}}>— Todo el equipo BUSAN —</div>
  </div>
);

const Pie: React.FC<{s: number}> = ({s}) => (
  <div style={{display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 30 * s}}>
    <Img src={staticFile('marca/busan_logo_tagline_blanco.png')} style={{height: 92 * s}} />
    <div style={{width: 2, height: 70 * s, background: `${C.oro}88`}} />
    <div style={{display: 'flex', alignItems: 'center', gap: 12 * s, fontFamily: M, fontWeight: 700, fontSize: 32 * s, color: C.blanco}}>
      <div style={{width: 52 * s, height: 52 * s, borderRadius: '50%', background: '#25D366', display: 'flex', alignItems: 'center', justifyContent: 'center'}}><MessageCircle size={30 * s} color={C.blanco} /></div>
      76029651
    </div>
  </div>
);

const Base: React.FC<{alto: number; fotoAlto: number; children: React.ReactNode}> = ({alto, fotoAlto, children}) => (
  <AbsoluteFill style={{background: `radial-gradient(ellipse at 50% 70%, ${C.azul} 0%, ${C.noche} 50%, ${C.oscuro} 100%)`, overflow: 'hidden'}}>
    <div style={{position: 'absolute', left: 0, right: 0, top: 0, height: fotoAlto}}>
      <Img src={staticFile('fotos/nav/f4.jpg')} style={{width: '100%', height: '100%', objectFit: 'cover', objectPosition: '50% 58%',
        WebkitMaskImage: 'linear-gradient(180deg, #000 0%, #000 55%, rgba(0,0,0,.5) 78%, transparent 100%)'}} />
    </div>
    <Brillos alto={alto} n={70} desde={fotoAlto * 0.62} />
    {children}
  </AbsoluteFill>
);

export const AnioNuevoFeed: React.FC = () => (
  <Base alto={1350} fotoAlto={640}>
    <Fuego x={150} y={800} r={95} color={C.oro} />
    <Fuego x={935} y={760} r={75} color={C.blanco} />
    <Fuego x={985} y={900} r={45} color={C.oro} />
    <div style={{position: 'absolute', top: 560, left: 0, right: 0}}><Texto s={1.05} /></div>
    <div style={{position: 'absolute', bottom: 44, left: 0, right: 0}}><Pie s={1} /></div>
  </Base>
);

export const AnioNuevoHistoria: React.FC = () => (
  <Base alto={1920} fotoAlto={900}>
    <Fuego x={140} y={1110} r={110} color={C.oro} />
    <Fuego x={945} y={1060} r={85} color={C.blanco} />
    <Fuego x={990} y={1220} r={50} color={C.oro} />
    <div style={{position: 'absolute', top: 820, left: 0, right: 0}}><Texto s={1.25} /></div>
    <div style={{position: 'absolute', bottom: 210, left: 0, right: 0}}><Pie s={1.1} /></div>
  </Base>
);
