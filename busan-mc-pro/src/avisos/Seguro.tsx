// Arte publicitario: seguro antirrobo para llanta de auxilio. Feed 4:5 y vertical 9:16.
import React from 'react';
import {AbsoluteFill, Img, staticFile} from 'remotion';
import {MessageCircle, MapPin, Check, ShieldCheck, Zap} from 'lucide-react';
import {loadFont} from '@remotion/google-fonts/BarlowCondensed';
import {loadFont as loadM} from '@remotion/google-fonts/Montserrat';

const {fontFamily: F} = loadFont('normal', {weights: ['600', '700', '800', '900'], subsets: ['latin']});
const {fontFamily: M} = loadM('normal', {weights: ['500', '600', '700'], subsets: ['latin']});
const C = {noche: '#0A1A4F', azul: '#1D3FA8', rey: '#2350D8', amarillo: '#FFC814', plata: '#C9D3EA', blanco: '#FFFFFF', oscuro: '#050D2E'};

const BENEF = [
  ['A medida', 'de tu camioneta'],
  ['Con el logo', 'de tu marca'],
  ['Tuercas', 'de seguridad'],
  ['Instalación', 'incluida'],
];

const Foto: React.FC<{src: string; w: number; h: number; pos?: string; style?: React.CSSProperties}> = ({src, w, h, pos = '50% 50%', style}) => (
  <div style={{width: w, height: h, borderRadius: 26, overflow: 'hidden', border: `6px solid ${C.blanco}`, boxShadow: '0 24px 50px rgba(0,0,0,.55)', ...style}}>
    <Img src={staticFile(src)} style={{width: '100%', height: '100%', objectFit: 'cover', objectPosition: pos}} />
  </div>
);

// Sello sin precio
const Precio: React.FC<{s: number}> = ({s}) => (
  <div style={{width: 300 * s, height: 300 * s, borderRadius: '50%', background: C.amarillo, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center',
    transform: 'rotate(-8deg)', boxShadow: `0 0 0 ${10 * s}px rgba(255,200,20,.25), 0 20px 40px rgba(0,0,0,.5)`, fontFamily: F, color: C.noche, textAlign: 'center'}}>
    <div style={{fontWeight: 800, fontSize: 40 * s, letterSpacing: 3 * s, lineHeight: 1}}>HECHO</div>
    <div style={{fontWeight: 900, fontSize: 82 * s, lineHeight: 0.95}}>A MEDIDA</div>
    <div style={{fontWeight: 700, fontSize: 28 * s, letterSpacing: 1, lineHeight: 1.1, marginTop: 6 * s}}>instalación<br />incluida</div>
  </div>
);

const Lista: React.FC<{tam: number; gap: number; items?: string[][]}> = ({tam, gap, items = BENEF}) => (
  <div style={{display: 'flex', flexDirection: 'column', gap}}>
    {items.map(([a, b], i) => (
      <div key={i} style={{display: 'flex', alignItems: 'center', gap: 16}}>
        <div style={{width: tam * 1.05, height: tam * 1.05, borderRadius: '50%', background: C.amarillo, display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0}}>
          <Check size={tam * 0.7} color={C.noche} strokeWidth={4} />
        </div>
        <div style={{fontFamily: F, fontSize: tam, lineHeight: 1.05, color: C.blanco}}>
          <span style={{fontWeight: 800}}>{a}</span> <span style={{fontWeight: 600, color: C.plata}}>{b}</span>
        </div>
      </div>
    ))}
  </div>
);

const Pie: React.FC<{alto: number}> = ({alto}) => (
  <div style={{position: 'absolute', left: 0, right: 0, bottom: 0, height: alto, background: C.blanco, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 44, fontFamily: M}}>
    <div style={{display: 'flex', alignItems: 'center', gap: 12}}>
      <div style={{width: 62, height: 62, borderRadius: '50%', background: '#25D366', display: 'flex', alignItems: 'center', justifyContent: 'center'}}><MessageCircle size={38} color={C.blanco} /></div>
      <div style={{fontWeight: 700, fontSize: 40, color: C.noche}}>76029651</div>
    </div>
    <div style={{width: 3, height: 54, background: C.plata}} />
    <div style={{display: 'flex', alignItems: 'center', gap: 10}}>
      <MapPin size={40} color={C.rey} />
      <div style={{fontWeight: 600, fontSize: 28, color: C.noche, lineHeight: 1.2}}>7mo Anillo, casi Av. Alemana<br /><span style={{color: C.rey}}>Santa Cruz</span></div>
    </div>
  </div>
);

const Titulo: React.FC<{s: number}> = ({s}) => (
  <div style={{fontFamily: F, textAlign: 'center', lineHeight: 0.95}}>
    <div style={{fontWeight: 800, fontSize: 78 * s, color: C.blanco}}>¿TU LLANTA DE AUXILIO</div>
    <div style={{fontWeight: 900, fontSize: 132 * s, color: C.amarillo, textShadow: '0 8px 0 rgba(0,0,0,.3)'}}>ESTÁ SEGURA?</div>
  </div>
);

const Fondo: React.FC = () => (
  <>
    <AbsoluteFill style={{background: `radial-gradient(ellipse at 50% 40%, ${C.azul} 0%, ${C.noche} 55%, ${C.oscuro} 100%)`}} />
    <AbsoluteFill style={{opacity: 0.08, backgroundImage: `repeating-linear-gradient(135deg, ${C.blanco} 0 2px, transparent 2px 26px)`}} />
  </>
);

const Cabeza: React.FC<{pill?: string; Ic?: React.FC<any>}> = ({pill = 'FABRICACIÓN PROPIA', Ic = ShieldCheck}) => (
  <div style={{position: 'absolute', top: 44, left: 60, right: 60, display: 'flex', alignItems: 'center', justifyContent: 'space-between'}}>
    <Img src={staticFile('marca/busan_logo_tagline_blanco.png')} style={{height: 96}} />
    <div style={{display: 'flex', alignItems: 'center', gap: 10, border: `3px solid ${C.amarillo}`, borderRadius: 999, padding: '8px 22px', fontFamily: F, fontWeight: 800, fontSize: 30, letterSpacing: 2, color: C.amarillo}}>
      <Ic size={32} color={C.amarillo} /> {pill}
    </div>
  </div>
);

export const SeguroFeed: React.FC = () => (
  <AbsoluteFill style={{background: C.noche}}>
    <Fondo />
    <Cabeza />
    <div style={{position: 'absolute', top: 170, left: 0, right: 0}}><Titulo s={0.92} /></div>
    <div style={{position: 'absolute', top: 395, left: 0, right: 0, textAlign: 'center', fontFamily: M, fontWeight: 600, fontSize: 29, color: C.plata}}>
      Seguro antirrobo para llanta de auxilio · <b style={{color: C.blanco}}>hecho en nuestra tornería</b>
    </div>
    <Foto src="fotos/seguro/s1.jpg" w={430} h={560} pos="50% 45%" style={{position: 'absolute', top: 470, left: 60, transform: 'rotate(-3deg)'}} />
    <Foto src="fotos/seguro/s3.jpg" w={330} h={250} pos="55% 50%" style={{position: 'absolute', top: 870, left: 300, transform: 'rotate(4deg)'}} />
    <div style={{position: 'absolute', top: 500, left: 560}}><Lista tam={46} gap={20} /></div>
    <div style={{position: 'absolute', top: 905, left: 720}}><Precio s={0.95} /></div>
    <Pie alto={120} />
  </AbsoluteFill>
);

export const SeguroVertical: React.FC = () => (
  <AbsoluteFill style={{background: C.noche}}>
    <Fondo />
    <div style={{position: 'absolute', top: 100, left: 0, right: 0}}><Cabeza /></div>
    <div style={{position: 'absolute', top: 290, left: 0, right: 0}}><Titulo s={1.1} /></div>
    <div style={{position: 'absolute', top: 555, left: 80, right: 80, textAlign: 'center', fontFamily: M, fontWeight: 600, fontSize: 36, lineHeight: 1.35, color: C.plata}}>
      Seguro antirrobo para llanta de auxilio,<br /><b style={{color: C.blanco}}>hecho a medida en nuestra tornería</b>
    </div>
    <Foto src="fotos/seguro/s1.jpg" w={520} h={700} pos="50% 45%" style={{position: 'absolute', top: 690, left: 70, transform: 'rotate(-3deg)'}} />
    <Foto src="fotos/seguro/s5.jpg" w={420} h={320} pos="45% 45%" style={{position: 'absolute', top: 700, left: 600, transform: 'rotate(4deg)'}} />
    <Foto src="fotos/seguro/s3.jpg" w={420} h={320} pos="55% 50%" style={{position: 'absolute', top: 1060, left: 590, transform: 'rotate(-2deg)'}} />
    <div style={{position: 'absolute', top: 1450, left: 90}}><Lista tam={44} gap={14} /></div>
    <div style={{position: 'absolute', top: 1400, left: 700}}><Precio s={1} /></div>
    <Pie alto={150} />
  </AbsoluteFill>
);

// ---- Versión BYD SHARK ----
const BENEF_SHARK = [
  ['A medida', 'de tu Shark'],
  ['Con el logo', 'SHARK grabado'],
  ['Tuercas', 'de seguridad'],
  ['Instalación', 'incluida'],
];

const TituloShark: React.FC<{s: number}> = ({s}) => (
  <div style={{fontFamily: F, textAlign: 'center', lineHeight: 0.95}}>
    <div style={{fontWeight: 800, fontSize: 70 * s, color: C.blanco}}>PROTEGÉ LA LLANTA DE AUXILIO</div>
    <div style={{fontWeight: 900, fontSize: 124 * s, color: C.amarillo, textShadow: '0 8px 0 rgba(0,0,0,.3)'}}>DE TU BYD SHARK</div>
  </div>
);

const Nota: React.FC<{style?: React.CSSProperties}> = ({style}) => (
  <div style={{position: 'absolute', fontFamily: M, fontWeight: 500, fontSize: 18, color: C.blanco, background: 'rgba(5,13,46,.7)', padding: '3px 10px', borderRadius: 6, ...style}}>Imagen referencial</div>
);

export const SharkFeed: React.FC = () => (
  <AbsoluteFill style={{background: C.noche}}>
    <Fondo />
    <Cabeza />
    <div style={{position: 'absolute', top: 165, left: 0, right: 0}}><TituloShark s={0.9} /></div>
    <div style={{position: 'absolute', top: 375, left: 0, right: 0, textAlign: 'center', fontFamily: M, fontWeight: 600, fontSize: 29, color: C.plata}}>
      Seguro antirrobo a medida · <b style={{color: C.blanco}}>hecho en nuestra tornería</b>
    </div>
    <Foto src="fotos/seguro/shark_auto.jpg" w={960} h={430} pos="60% 52%" style={{position: 'absolute', top: 435, left: 60}} />
    <div style={{position: 'absolute', top: 895, left: 50, transform: 'rotate(-3deg)'}}>
      <Foto src="fotos/seguro/s7_shark.jpg" w={430} h={270} pos="48% 50%" />
      <Nota style={{right: 14, bottom: 12}} />
    </div>
    <div style={{position: 'absolute', top: 905, left: 525}}><Lista tam={40} gap={14} items={BENEF_SHARK} /></div>
    <div style={{position: 'absolute', top: 640, left: 50}}><Precio s={0.76} /></div>
    <Pie alto={120} />
  </AbsoluteFill>
);

export const SharkVertical: React.FC = () => (
  <AbsoluteFill style={{background: C.noche}}>
    <Fondo />
    <div style={{position: 'absolute', top: 100, left: 0, right: 0}}><Cabeza /></div>
    <div style={{position: 'absolute', top: 285, left: 0, right: 0}}><TituloShark s={1.02} /></div>
    <div style={{position: 'absolute', top: 535, left: 80, right: 80, textAlign: 'center', fontFamily: M, fontWeight: 600, fontSize: 34, lineHeight: 1.35, color: C.plata}}>
      Seguro antirrobo para llanta de auxilio,<br /><b style={{color: C.blanco}}>hecho a medida en nuestra tornería</b>
    </div>
    <Foto src="fotos/seguro/shark_auto.jpg" w={960} h={560} pos="60% 52%" style={{position: 'absolute', top: 660, left: 60}} />
    <div style={{position: 'absolute', top: 1170, left: 60, transform: 'rotate(-3deg)'}}>
      <Foto src="fotos/seguro/s7_shark.jpg" w={470} h={300} pos="48% 50%" />
      <Nota style={{right: 14, bottom: 12}} />
    </div>
    <div style={{position: 'absolute', top: 1180, left: 555, transform: 'rotate(3deg)'}}>
      <Foto src="fotos/seguro/s6_byd_shark.jpg" w={465} h={300} pos="50% 42%" />
      <Nota style={{right: 14, bottom: 12}} />
    </div>
    <div style={{position: 'absolute', top: 1530, left: 90}}><Lista tam={42} gap={12} items={BENEF_SHARK} /></div>
    <div style={{position: 'absolute', top: 1505, left: 715}}><Precio s={0.92} /></div>
    <Pie alto={150} />
  </AbsoluteFill>
);

// ---- Versión "para cualquier marca" con la Shark como foto principal ----
const BENEF_MARCAS = [
  ['Para cualquier', 'marca y modelo'],
  ['Con el logo', 'de tu marca'],
  ['Tuercas', 'de seguridad'],
  ['Instalación', 'incluida'],
];

const Galeria: React.FC<{w: number; h: number; gap: number}> = ({w, h, gap}) => {
  const fotos: [string, string, string | null, boolean][] = [
    ['fotos/seguro/shark_antes.jpg', '50% 50%', 'SIN SEGURO', false],
    ['fotos/seguro/shark_despues.jpg', '50% 50%', 'CON SEGURO', true],
    ['fotos/seguro/s1.jpg', '50% 45%', null, false],
    ['fotos/seguro/s3.jpg', '55% 50%', null, false],
  ];
  return (
    <div style={{display: 'flex', gap}}>
      {fotos.map(([src, pos, tag, ref], i) => (
        <div key={i} style={{position: 'relative', transform: `rotate(${[-2, 2, -2, 2][i]}deg)`}}>
          <Foto src={src} w={w} h={h} pos={pos} style={{borderWidth: 5, borderRadius: 20}} />
          {tag && (
            <div style={{position: 'absolute', top: -14, left: '50%', transform: 'translateX(-50%)', whiteSpace: 'nowrap',
              fontFamily: F, fontWeight: 800, fontSize: 24, letterSpacing: 1, padding: '3px 14px', borderRadius: 999,
              background: i === 0 ? '#D93A3A' : C.amarillo, color: i === 0 ? C.blanco : C.noche, boxShadow: '0 4px 10px rgba(0,0,0,.35)'}}>{tag}</div>
          )}
          {ref && <Nota style={{left: 10, bottom: 10, fontSize: 15}} />}
        </div>
      ))}
      <div style={{position: 'absolute', left: w + gap / 2 - 22, top: h / 2 - 22, width: 44, height: 44, borderRadius: 22, background: C.amarillo,
        color: C.noche, fontFamily: F, fontWeight: 900, fontSize: 32, display: 'flex', alignItems: 'center', justifyContent: 'center',
        boxShadow: '0 4px 10px rgba(0,0,0,.4)', zIndex: 5}}>➜</div>
    </div>
  );
};

export const MarcasFeed: React.FC = () => (
  <AbsoluteFill style={{background: C.noche}}>
    <Fondo />
    <Cabeza />
    <div style={{position: 'absolute', top: 150, left: 0, right: 0}}><Titulo s={0.84} /></div>
    <div style={{position: 'absolute', top: 350, left: 0, right: 0, textAlign: 'center', fontFamily: M, fontWeight: 600, fontSize: 29, color: C.plata}}>
      Seguro antirrobo a medida <b style={{color: C.amarillo}}>para cualquier marca</b>
    </div>
    <Foto src="fotos/seguro/shark_auto.jpg" w={960} h={370} pos="60% 50%" style={{position: 'absolute', top: 408, left: 60}} />
    <div style={{position: 'absolute', top: 800, left: 58}}><Galeria w={225} h={190} gap={20} /></div>
    <div style={{position: 'absolute', top: 1022, left: 70}}><Lista tam={37} gap={10} items={BENEF_MARCAS} /></div>
    <div style={{position: 'absolute', top: 990, left: 790}}><Precio s={0.74} /></div>
    <Pie alto={110} />
  </AbsoluteFill>
);

export const MarcasVertical: React.FC = () => (
  <AbsoluteFill style={{background: C.noche}}>
    <Fondo />
    <div style={{position: 'absolute', top: 100, left: 0, right: 0}}><Cabeza /></div>
    <div style={{position: 'absolute', top: 280, left: 0, right: 0}}><Titulo s={1.05} /></div>
    <div style={{position: 'absolute', top: 535, left: 70, right: 70, textAlign: 'center', fontFamily: M, fontWeight: 600, fontSize: 34, lineHeight: 1.35, color: C.plata}}>
      Seguro antirrobo a medida <b style={{color: C.amarillo}}>para cualquier marca</b>,<br /><b style={{color: C.blanco}}>hecho en nuestra tornería</b>
    </div>
    <Foto src="fotos/seguro/shark_auto.jpg" w={960} h={500} pos="60% 50%" style={{position: 'absolute', top: 650, left: 60}} />
    <div style={{position: 'absolute', top: 1190, left: 58}}><Galeria w={225} h={250} gap={20} /></div>
    <div style={{position: 'absolute', top: 1500, left: 80}}><Lista tam={42} gap={12} items={BENEF_MARCAS} /></div>
    <div style={{position: 'absolute', top: 1480, left: 715}}><Precio s={0.92} /></div>
    <Pie alto={150} />
  </AbsoluteFill>
);

// ---- Instalación de cargadores para autos eléctricos ----
const BENEF_EV = [
  ['Circuito', 'exclusivo'],
  ['Protecciones', 'eléctricas'],
  ['Puesta', 'a tierra'],
  ['Cable', 'a la medida'],
  ['Norma', 'NB 777'],
];

const TituloEV: React.FC<{s: number}> = ({s}) => (
  <div style={{fontFamily: F, textAlign: 'center', lineHeight: 0.95}}>
    <div style={{fontWeight: 800, fontSize: 76 * s, color: C.blanco}}>CARGÁ TU AUTO ELÉCTRICO</div>
    <div style={{fontWeight: 900, fontSize: 132 * s, color: C.amarillo, textShadow: '0 8px 0 rgba(0,0,0,.3)'}}>EN CASA, SEGURO</div>
  </div>
);

const Sello7: React.FC<{s: number}> = ({s}) => (
  <div style={{width: 300 * s, height: 300 * s, borderRadius: '50%', background: C.amarillo, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center',
    transform: 'rotate(-8deg)', boxShadow: `0 0 0 ${10 * s}px rgba(255,200,20,.25), 0 20px 40px rgba(0,0,0,.5)`, fontFamily: F, color: C.noche}}>
    <Zap size={54 * s} color={C.noche} fill={C.noche} />
    <div style={{fontWeight: 900, fontSize: 104 * s, lineHeight: 0.9}}>7 kW</div>
    <div style={{fontWeight: 700, fontSize: 28 * s, lineHeight: 1.1, textAlign: 'center'}}>carga completa<br />en unas 6 horas</div>
  </div>
);

export const CargadorFeed: React.FC = () => (
  <AbsoluteFill style={{background: C.noche}}>
    <Fondo />
    <Cabeza pill="INSTALACIÓN PROFESIONAL" Ic={Zap} />
    <div style={{position: 'absolute', top: 165, left: 0, right: 0}}><TituloEV s={0.9} /></div>
    <div style={{position: 'absolute', top: 385, left: 0, right: 0, textAlign: 'center', fontFamily: M, fontWeight: 600, fontSize: 29, color: C.plata}}>
      Instalamos tu cargador de pared <b style={{color: C.blanco}}>con todas las protecciones</b>
    </div>
    <Foto src="fotos/ev/e6.jpg" w={470} h={560} pos="55% 45%" style={{position: 'absolute', top: 460, left: 60, transform: 'rotate(-3deg)'}} />
    <Foto src="fotos/ev/e12.jpg" w={320} h={270} pos="45% 45%" style={{position: 'absolute', top: 880, left: 330, transform: 'rotate(4deg)'}} />
    <div style={{position: 'absolute', top: 490, left: 600}}><Lista tam={46} gap={16} items={BENEF_EV} /></div>
    <div style={{position: 'absolute', top: 890, left: 720}}><Sello7 s={0.92} /></div>
    <Pie alto={120} />
  </AbsoluteFill>
);

export const CargadorVertical: React.FC = () => (
  <AbsoluteFill style={{background: C.noche}}>
    <Fondo />
    <div style={{position: 'absolute', top: 100, left: 0, right: 0}}><Cabeza pill="INSTALACIÓN PROFESIONAL" Ic={Zap} /></div>
    <div style={{position: 'absolute', top: 290, left: 0, right: 0}}><TituloEV s={1.05} /></div>
    <div style={{position: 'absolute', top: 545, left: 80, right: 80, textAlign: 'center', fontFamily: M, fontWeight: 600, fontSize: 36, lineHeight: 1.35, color: C.plata}}>
      Instalamos el cargador de tu auto eléctrico<br /><b style={{color: C.blanco}}>con todas las protecciones</b>
    </div>
    <Foto src="fotos/ev/e6.jpg" w={520} h={700} pos="55% 45%" style={{position: 'absolute', top: 690, left: 70, transform: 'rotate(-3deg)'}} />
    <Foto src="fotos/ev/e12.jpg" w={420} h={320} pos="45% 45%" style={{position: 'absolute', top: 700, left: 600, transform: 'rotate(4deg)'}} />
    <Foto src="fotos/ev/e2.jpg" w={420} h={320} pos="50% 55%" style={{position: 'absolute', top: 1060, left: 590, transform: 'rotate(-2deg)'}} />
    <div style={{position: 'absolute', top: 1440, left: 90}}><Lista tam={42} gap={10} items={BENEF_EV} /></div>
    <div style={{position: 'absolute', top: 1420, left: 700}}><Sello7 s={1} /></div>
    <Pie alto={150} />
  </AbsoluteFill>
);

// ---- Versión con modelos de camionetas ----
const BENEF_MOD = [['Cualquier', 'marca y modelo'], ['Logo de tu', 'marca grabado'], ['Tuercas', 'de seguridad'], ['Instalación', 'incluida']];

const Camionetas: React.FC<{w: number}> = ({w}) => {
  const k = w / 1080;
  const Cam: React.FC<{src: string; x: number; y: number; ancho: number; z: number}> = ({src, x, y, ancho, z}) => (
    <div style={{position: 'absolute', left: x * k, top: y * k, width: ancho * k, zIndex: z}}>
      <div style={{position: 'absolute', left: '8%', right: '8%', bottom: -6 * k, height: 40 * k, borderRadius: '50%', background: 'rgba(0,0,0,.55)', filter: `blur(${10 * k}px)`}} />
      <Img src={staticFile(src)} style={{position: 'relative', width: '100%'}} />
    </div>
  );
  return (
    <div style={{position: 'relative', width: w, height: 440 * k}}>
      <div style={{position: 'absolute', left: 140 * k, right: 140 * k, top: 120 * k, height: 260 * k, borderRadius: '50%', background: `radial-gradient(ellipse, ${C.rey}cc 0%, transparent 70%)`}} />
      <Cam src="fotos/seguro2/frontier.png" x={10} y={30} ancho={390} z={1} />
      <Cam src="fotos/seguro2/hilux.png" x={690} y={20} ancho={380} z={1} />
      <Cam src="fotos/seguro2/l200.png" x={330} y={0} ancho={420} z={1} />
      <Cam src="fotos/seguro2/shark.png" x={0} y={150} ancho={560} z={2} />
      <Cam src="fotos/seguro2/ranger.png" x={520} y={130} ancho={560} z={2} />
    </div>
  );
};

const Marcas: React.FC<{tam: number}> = ({tam}) => (
  <div style={{display: 'flex', justifyContent: 'center', gap: 12, fontFamily: F, fontWeight: 800, fontSize: tam, color: C.blanco}}>
    {['TOYOTA', 'NISSAN', 'FORD', 'BYD', 'MITSUBISHI', 'Y MÁS'].map((m, i) => (
      <div key={m} style={{padding: '2px 16px', borderRadius: 999, border: `2px solid ${i === 5 ? C.amarillo : C.plata}`, color: i === 5 ? C.amarillo : C.blanco, letterSpacing: 1}}>{m}</div>
    ))}
  </div>
);

const Productos: React.FC<{lado: number; alto: number; gap: number}> = ({lado, alto, gap}) => (
  <div style={{display: 'flex', justifyContent: 'center', gap}}>
    {[['p_set.jpg', '50% 50%'], ['p_ranger.jpg', '50% 50%'], ['p_frontier1.jpg', '50% 50%'], ['p_frontier2.jpg', '40% 40%']].map(([f, pos], i) => (
      <Foto key={f} src={`fotos/seguro2/${f}`} w={lado} h={alto} pos={pos} style={{transform: `rotate(${[-2, 2, -2, 2][i]}deg)`, borderWidth: 5}} />
    ))}
  </div>
);

const Lista2: React.FC<{tam: number}> = ({tam}) => (
  <div style={{display: 'grid', gridTemplateColumns: '1fr 1fr', gap: `${tam * 0.35}px ${tam}px`}}>
    {BENEF_MOD.map(([a, b]) => (
      <div key={a} style={{display: 'flex', alignItems: 'center', gap: 12}}>
        <div style={{width: tam, height: tam, borderRadius: '50%', background: C.amarillo, display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0}}><Check size={tam * 0.68} color={C.noche} strokeWidth={4} /></div>
        <div style={{fontFamily: F, fontSize: tam, lineHeight: 1, color: C.blanco, whiteSpace: 'nowrap'}}><b style={{fontWeight: 800}}>{a}</b> <span style={{fontWeight: 600, color: C.plata}}>{b}</span></div>
      </div>
    ))}
  </div>
);

export const ModelosFeed: React.FC = () => (
  <AbsoluteFill style={{background: C.noche}}>
    <Fondo />
    <Cabeza />
    <div style={{position: 'absolute', top: 150, left: 0, right: 0}}><Titulo s={0.82} /></div>
    <div style={{position: 'absolute', top: 345, left: 0, right: 0, textAlign: 'center', fontFamily: M, fontWeight: 600, fontSize: 30, color: C.plata}}>
      Seguro antirrobo <b style={{color: C.amarillo}}>a medida para tu camioneta</b>
    </div>
    <div style={{position: 'absolute', top: 395, left: 0}}><Camionetas w={1080} /></div>
    <div style={{position: 'absolute', top: 838, left: 0, right: 0}}><Marcas tam={26} /></div>
    <div style={{position: 'absolute', top: 895, left: 0, right: 0}}><Productos lado={228} alto={200} gap={22} /></div>
    <div style={{position: 'absolute', top: 1120, left: 110}}><Lista2 tam={40} /></div>
    <Pie alto={110} />
  </AbsoluteFill>
);

export const ModelosVertical: React.FC = () => (
  <AbsoluteFill style={{background: C.noche}}>
    <Fondo />
    <div style={{position: 'absolute', top: 100, left: 0, right: 0}}><Cabeza /></div>
    <div style={{position: 'absolute', top: 280, left: 0, right: 0}}><Titulo s={1.05} /></div>
    <div style={{position: 'absolute', top: 540, left: 0, right: 0, textAlign: 'center', fontFamily: M, fontWeight: 600, fontSize: 38, color: C.plata}}>
      Seguro antirrobo <b style={{color: C.amarillo}}>a medida para tu camioneta</b>
    </div>
    <div style={{position: 'absolute', top: 620, left: 0}}><Camionetas w={1080} /></div>
    <div style={{position: 'absolute', top: 1080, left: 0, right: 0}}><Marcas tam={30} /></div>
    <div style={{position: 'absolute', top: 1160, left: 0, right: 0}}><Productos lado={228} alto={320} gap={22} /></div>
    <div style={{position: 'absolute', top: 1560, left: 0, right: 0, display: 'flex', justifyContent: 'center'}}><Lista2 tam={46} /></div>
    <Pie alto={150} />
  </AbsoluteFill>
);

// ---- Hilux y BYD Shark con su seguro ----
const Duo: React.FC<{x: number; y: number; auto: string; anchoAuto: number; foto: string; marca: string; modelo: string; d: number; referencial?: boolean}> = ({x, y, auto, anchoAuto, foto, marca, modelo, d, referencial}) => (
  <div style={{position: 'absolute', left: x, top: y, width: 500, display: 'flex', flexDirection: 'column', alignItems: 'center'}}>
    <div style={{position: 'relative', width: anchoAuto, height: 300, display: 'flex', alignItems: 'flex-end'}}>
      <div style={{position: 'absolute', left: '8%', right: '8%', bottom: -6, height: 40, borderRadius: '50%', background: 'rgba(0,0,0,.6)', filter: 'blur(10px)'}} />
      <Img src={staticFile(auto)} style={{position: 'relative', width: '100%'}} />
    </div>
    <div style={{position: 'relative', marginTop: -40, width: d, height: d, borderRadius: '50%', overflow: 'hidden', border: `8px solid ${C.amarillo}`, boxShadow: `0 0 0 8px rgba(255,200,20,.2), 0 24px 50px rgba(0,0,0,.6)`, zIndex: 3}}>
      <Img src={staticFile(foto)} style={{width: '100%', height: '100%', objectFit: 'cover'}} />
      {referencial && <div style={{position: "absolute", left: 0, right: 0, bottom: d * 0.07, textAlign: 'center'}}><span style={{fontFamily: M, fontWeight: 500, fontSize: 16, color: C.blanco, background: 'rgba(5,13,46,.75)', padding: '2px 10px', borderRadius: 6}}>Imagen referencial</span></div>}
    </div>
    <div style={{marginTop: 18, fontFamily: F, textAlign: 'center', lineHeight: 1}}>
      <div style={{fontWeight: 700, fontSize: 30, letterSpacing: 4, color: C.plata}}>{marca}</div>
      <div style={{fontWeight: 900, fontSize: 62, color: C.blanco}}>{modelo}</div>
    </div>
  </div>
);

const TituloDuo: React.FC<{s: number}> = ({s}) => (
  <div style={{fontFamily: F, textAlign: 'center', lineHeight: 0.95}}>
    <div style={{fontWeight: 800, fontSize: 74 * s, color: C.blanco}}>TU SEGURO ANTIRROBO</div>
    <div style={{fontWeight: 900, fontSize: 118 * s, color: C.amarillo, textShadow: '0 8px 0 rgba(0,0,0,.3)'}}>CON TU MARCA</div>
  </div>
);

export const DuoFeed: React.FC = () => (
  <AbsoluteFill style={{background: C.noche}}>
    <Fondo />
    <Cabeza />
    <div style={{position: 'absolute', top: 150, left: 0, right: 0}}><TituloDuo s={0.88} /></div>
    <div style={{position: 'absolute', top: 345, left: 0, right: 0, textAlign: 'center', fontFamily: M, fontWeight: 600, fontSize: 29, color: C.plata}}>
      Hecho a medida para tu llanta de auxilio · <b style={{color: C.blanco}}>en nuestra tornería</b>
    </div>
    <Duo x={30} y={370} auto="fotos/seguro2/hilux.png" anchoAuto={470} foto="fotos/seguro2/p_hilux_r.jpg" marca="TOYOTA" modelo="HILUX" d={330} />
    <Duo x={550} y={370} auto="fotos/seguro2/shark.png" anchoAuto={490} foto="fotos/seguro2/p_shark.jpg" marca="BYD" modelo="SHARK" d={330} referencial />
    <div style={{position: 'absolute', top: 1095, left: 0, right: 0, display: 'flex', justifyContent: 'center'}}><Lista2 tam={40} /></div>
    <Pie alto={110} />
  </AbsoluteFill>
);

export const DuoVertical: React.FC = () => (
  <AbsoluteFill style={{background: C.noche}}>
    <Fondo />
    <div style={{position: 'absolute', top: 100, left: 0, right: 0}}><Cabeza /></div>
    <div style={{position: 'absolute', top: 280, left: 0, right: 0}}><TituloDuo s={1.05} /></div>
    <div style={{position: 'absolute', top: 525, left: 60, right: 60, textAlign: 'center', fontFamily: M, fontWeight: 600, fontSize: 36, lineHeight: 1.35, color: C.plata}}>
      Hecho a medida para tu llanta de auxilio,<br /><b style={{color: C.blanco}}>en nuestra tornería</b>
    </div>
    <Duo x={30} y={640} auto="fotos/seguro2/hilux.png" anchoAuto={500} foto="fotos/seguro2/p_hilux_r.jpg" marca="TOYOTA" modelo="HILUX" d={450} />
    <Duo x={550} y={640} auto="fotos/seguro2/shark.png" anchoAuto={510} foto="fotos/seguro2/p_shark.jpg" marca="BYD" modelo="SHARK" d={450} referencial />
    <div style={{position: 'absolute', top: 1530, left: 0, right: 0, display: 'flex', justifyContent: 'center'}}><Lista2 tam={46} /></div>
    <Pie alto={150} />
  </AbsoluteFill>
);
