import React from 'react';
import {AbsoluteFill, useCurrentFrame, useVideoConfig} from 'remotion';
import {
  BatteryCharging, Bookmark, Car, Check, ChevronRight, Clock, Leaf, MapPin, Menu, Mic, Navigation,
  Plug, Search, Settings, Share2, Shield, Snowflake, User, Users, Zap, MessageCircle, Route,
} from 'lucide-react';
import {C, Rich, Tap, ease, fontFamily, useAt, usePop} from './lib';

/* ---------- piezas comunes ---------- */

const Centro: React.FC<{children: React.ReactNode; top?: number}> = ({children, top = 250}) => (
  <AbsoluteFill style={{top, height: 1300 - top, alignItems: 'center', justifyContent: 'center'}}>{children}</AbsoluteFill>
);

const Titulo: React.FC<{lineas: string[]; size?: number; at?: number[]; color?: string}> = ({lineas, size = 120, at = [], color}) => {
  const pop = usePop();
  return (
    <div style={{textAlign: 'center', fontWeight: 900, fontSize: size, lineHeight: 1.08, textTransform: 'uppercase', letterSpacing: -1}}>
      {lineas.map((l, i) => {
        const p = pop(at[i] ?? i * 4);
        return (
          <div key={i} style={{transform: `translateY(${(1 - p) * 60}px) scale(${0.7 + p * 0.3})`, opacity: Math.min(1, p * 1.5), margin: '10px 0'}}>
            <Rich t={l} color={color} />
          </div>
        );
      })}
    </div>
  );
};

const Chip: React.FC<{children: React.ReactNode; color?: string; ink?: string; size?: number; p?: number}> = ({children, color = C.magenta, ink = C.blanco, size = 44, p = 1}) => (
  <div style={{display: 'inline-flex', alignItems: 'center', gap: 14, background: color, color: ink, fontWeight: 800, fontSize: size, padding: `${size * 0.3}px ${size * 0.6}px`, borderRadius: 999, boxShadow: `0 0 40px ${color}88`, transform: `scale(${p})`, opacity: Math.min(1, p * 1.5)}}>
    {children}
  </div>
);

const W = 560, H = 1000;
const Telefono: React.FC<{children: React.ReactNode; tilt?: boolean}> = ({children, tilt = true}) => {
  const f = useCurrentFrame();
  return (
    <div style={{width: W + 28, height: H + 28, borderRadius: 78, background: '#0b0f18', padding: 14, boxShadow: `0 40px 80px rgba(0,0,0,.6), 0 0 0 3px ${C.plata}55, 0 0 70px ${C.azul}55`, transform: tilt ? `rotate(${Math.sin(f / 40) * 1.2}deg) translateY(${Math.sin(f / 25) * 6}px)` : undefined}}>
      <div style={{position: 'relative', width: W, height: H, borderRadius: 64, overflow: 'hidden', background: '#F4F6FA', color: '#1b2333', fontFamily}}>
        <div style={{position: 'absolute', top: 16, left: W / 2 - 70, width: 140, height: 38, borderRadius: 20, background: '#0b0f18', zIndex: 10}} />
        {children}
      </div>
    </div>
  );
};

const Fila: React.FC<{icon: React.ReactNode; t: string; sub?: string; on?: number; right?: React.ReactNode}> = ({icon, t, sub, on = 0, right}) => (
  <div style={{display: 'flex', alignItems: 'center', gap: 22, padding: '20px 30px', background: `rgba(0,229,255,${on * 0.22})`, borderLeft: `8px solid rgba(2,132,199,${on})`}}>
    <div style={{color: '#5b6577'}}>{icon}</div>
    <div style={{flex: 1}}>
      <div style={{fontSize: 30, fontWeight: 700}}>{t}</div>
      {sub ? <div style={{fontSize: 22, color: '#6b7486', marginTop: 4}}>{sub}</div> : null}
    </div>
    {right ?? <ChevronRight size={30} color="#9aa3b2" />}
  </div>
);

/** Mapa estilizado con calles. */
const Mapa: React.FC<{children?: React.ReactNode; w?: number; h?: number}> = ({children, w = 900, h = 900}) => (
  <div style={{position: 'relative', width: w, height: h, borderRadius: 48, overflow: 'hidden', background: '#0d1d3a', boxShadow: `0 30px 70px rgba(0,0,0,.55), 0 0 0 3px ${C.azul}`}}>
    <svg width={w} height={h} style={{position: 'absolute'}}>
      {Array.from({length: 14}).map((_, i) => (
        <line key={'h' + i} x1={0} y1={i * 70 + 20} x2={w} y2={i * 70 + 20 + (i % 3) * 30} stroke="#1c3560" strokeWidth={i % 4 === 0 ? 14 : 6} />
      ))}
      {Array.from({length: 14}).map((_, i) => (
        <line key={'v' + i} x1={i * 75 + 10} y1={0} x2={i * 75 + 10 - (i % 2) * 40} y2={h} stroke="#1c3560" strokeWidth={i % 5 === 0 ? 14 : 6} />
      ))}
      <path d={`M ${w * 0.62} 0 C ${w * 0.5} ${h * 0.3}, ${w * 0.95} ${h * 0.5}, ${w * 0.75} ${h}`} stroke="#123a6b" strokeWidth={60} fill="none" />
    </svg>
    {children}
  </div>
);

const Pin: React.FC<{x: number; y: number; p: number; color?: string; icon?: React.ReactNode}> = ({x, y, p, color = C.cyan, icon}) => (
  <div style={{position: 'absolute', left: x - 40, top: y - 92, width: 80, height: 92, transform: `scale(${p}) translateY(${(1 - p) * -40}px)`, transformOrigin: 'bottom center', opacity: Math.min(1, p * 2)}}>
    <div style={{width: 80, height: 80, borderRadius: '50% 50% 50% 0', transform: 'rotate(-45deg)', background: color, boxShadow: `0 0 30px ${color}`, display: 'grid', placeItems: 'center'}}>
      <div style={{transform: 'rotate(45deg)', display: 'grid'}}>{icon ?? <Zap size={40} color={C.noche} fill={C.noche} />}</div>
    </div>
  </div>
);

/* ---------- 1. Gancho ---------- */
const Gancho: React.FC = () => {
  const at = useAt();
  const pop = usePop();
  const f = useCurrentFrame();
  const swap = at('estas');
  const fase2 = ease(f, swap - 4, swap + 4);
  const pin = pop(at('google'), 8);
  return (
    <Centro top={230}>
      <div style={{position: 'absolute', opacity: 1 - fase2, transform: `scale(${1 - fase2 * 0.2})`}}>
        <Titulo size={100} lineas={['¿Tienes un auto', '*eléctrico*', 'en Bolivia?']} at={[0, at('electrico'), at('bolivia')]} />
        <div style={{display: 'flex', height: 22, width: 420, margin: '30px auto 0', borderRadius: 11, overflow: 'hidden', transform: `scaleX(${ease(f, at('bolivia'), at('bolivia') + 8)})`}}>
          <div style={{flex: 1, background: '#D52B1E'}} /><div style={{flex: 1, background: '#F9E300'}} /><div style={{flex: 1, background: '#007934'}} />
        </div>
      </div>
      <div style={{position: 'absolute', opacity: fase2, transform: `scale(${0.8 + fase2 * 0.2})`, textAlign: 'center'}}>
        <div style={{transform: `translateY(${(1 - pin) * -200}px) scale(${pin})`, marginBottom: 20, display: 'flex', justifyContent: 'center'}}>
          <MapPin size={190} color={C.magenta} fill={C.magenta + '33'} strokeWidth={2} style={{filter: `drop-shadow(0 0 30px ${C.magenta})`}} />
        </div>
        <Titulo size={104} lineas={['Estás usando', 'mal', '*Google Maps*']} at={[swap, at('mal'), at('google')]} color={C.magenta} />
      </div>
    </Centro>
  );
};

/* ---------- 2. Ajuste ---------- */
const Ajuste: React.FC = () => {
  const at = useAt();
  const f = useCurrentFrame();
  const pop = usePop();
  const on = ease(f, at('electrico'), at('electrico') + 6);
  const card = pop(at('ajuste'));
  return (
    <Centro>
      <div style={{display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 60}}>
        <Settings size={200} color={C.cyan} strokeWidth={1.6} style={{transform: `rotate(${f * 3}deg)`, filter: `drop-shadow(0 0 30px ${C.cyan}88)`}} />
        <div style={{transform: `scale(${card})`, display: 'flex', alignItems: 'center', gap: 40, background: '#0f2244', border: `3px solid ${C.azul}`, borderRadius: 40, padding: '40px 50px'}}>
          <div style={{position: 'relative'}}>
            <Car size={110} color={C.blanco} strokeWidth={1.6} />
            <Zap size={60} color={C.cyan} fill={C.cyan} style={{position: 'absolute', right: -24, top: -18, transform: `scale(${on})`}} />
          </div>
          <div style={{fontSize: 52, fontWeight: 800}}>Auto<br /><span style={{color: on > 0.5 ? C.cyan : C.plata}}>{on > 0.5 ? 'eléctrico' : '¿?'}</span></div>
          <div style={{width: 150, height: 84, borderRadius: 42, background: on > 0.5 ? C.cyan : '#334155', position: 'relative', boxShadow: on > 0.5 ? `0 0 40px ${C.cyan}` : 'none'}}>
            <div style={{position: 'absolute', top: 8, left: 8 + on * 66, width: 68, height: 68, borderRadius: '50%', background: C.blanco}} />
          </div>
        </div>
        <div style={{opacity: ease(f, at('maps'), at('maps') + 6), fontSize: 46, fontWeight: 700, color: C.plata}}>Google Maps lo <span style={{color: C.cyan}}>tiene</span>, pero viene apagado</div>
      </div>
    </Centro>
  );
};

/* ---------- 3. Perfil → Configuración ---------- */
const Perfil: React.FC = () => {
  const at = useAt();
  const f = useCurrentFrame();
  const tFoto = at('foto'), tConf = at('configuracion');
  const sheet = ease(f, tFoto + 6, tFoto + 14);
  const sel = ease(f, tConf, tConf + 5);
  const items: [React.ReactNode, string][] = [
    [<User size={32} />, 'Tu perfil'], [<Clock size={32} />, 'Tu cronología'], [<Users size={32} />, 'Compartir ubicación'],
    [<Shield size={32} />, 'Tus datos en Maps'], [<Settings size={32} />, 'Configuración'], [<MessageCircle size={32} />, 'Ayuda y comentarios'],
  ];
  return (
    <Centro>
      <Telefono>
        <Mapa w={W} h={H} />
        <div style={{position: 'absolute', top: 80, left: 24, right: 24, height: 86, borderRadius: 43, background: '#fff', display: 'flex', alignItems: 'center', gap: 16, padding: '0 14px 0 26px', boxShadow: '0 6px 20px rgba(0,0,0,.25)'}}>
          <Search size={30} color="#5b6577" /><div style={{flex: 1, fontSize: 28, color: '#6b7486'}}>Busca aquí</div><Mic size={30} color="#5b6577" />
          <div style={{width: 60, height: 60, borderRadius: '50%', background: `linear-gradient(135deg, ${C.magenta}, ${C.azul})`, display: 'grid', placeItems: 'center', color: '#fff', fontWeight: 800, fontSize: 28}}>M</div>
        </div>
        <Tap x={W - 54} y={123} at={tFoto} />
        <div style={{position: 'absolute', left: 0, right: 0, bottom: 0, height: H - 170, background: '#fff', borderRadius: '40px 40px 0 0', transform: `translateY(${(1 - sheet) * 100}%)`, paddingTop: 30}}>
          <div style={{display: 'flex', alignItems: 'center', gap: 20, padding: '10px 30px 26px', borderBottom: '2px solid #e5e9f0'}}>
            <div style={{width: 76, height: 76, borderRadius: '50%', background: `linear-gradient(135deg, ${C.magenta}, ${C.azul})`, display: 'grid', placeItems: 'center', color: '#fff', fontWeight: 800, fontSize: 34}}>M</div>
            <div><div style={{fontSize: 30, fontWeight: 800}}>Tu cuenta</div><div style={{fontSize: 22, color: '#6b7486'}}>Administrar tu cuenta</div></div>
          </div>
          {items.map(([ic, t], i) => <Fila key={i} icon={ic} t={t} on={i === 4 ? sel : 0} right={<span />} />)}
        </div>
        <Tap x={160} y={170 + 30 + 116 + 4 * 84 + 40} at={tConf} />
      </Telefono>
    </Centro>
  );
};

/* ---------- 4. Tus vehículos → Eléctrico ---------- */
const Motor: React.FC = () => {
  const at = useAt();
  const f = useCurrentFrame();
  const pop = usePop();
  const tVeh = at('vehiculos'), tElec = at('electrico');
  const pantalla2 = ease(f, tVeh + 6, tVeh + 13);
  const sel = pop(tElec, 9);
  const motores = ['Gasolina', 'Diésel', 'Híbrido', 'Eléctrico'];
  return (
    <Centro>
      <Telefono>
        <div style={{position: 'absolute', inset: 0, paddingTop: 80, transform: `translateX(${-pantalla2 * 100}%)`}}>
          <div style={{fontSize: 40, fontWeight: 800, padding: '10px 30px 24px'}}>Configuración</div>
          <Fila icon={<Navigation size={32} />} t="Navegación" sub="Voz, rutas y avisos" />
          <Fila icon={<Car size={32} />} t="Tus vehículos" sub="Tipo de motor y avatar" on={ease(f, tVeh, tVeh + 4)} />
          <Fila icon={<MapPin size={32} />} t="Ubicación y privacidad" />
          <Fila icon={<Share2 size={32} />} t="Mapas sin conexión" />
          <Fila icon={<Shield size={32} />} t="Acerca de y términos" />
        </div>
        <Tap x={180} y={80 + 90 + 96 + 50} at={tVeh} />
        <div style={{position: 'absolute', inset: 0, paddingTop: 80, background: '#F4F6FA', transform: `translateX(${(1 - pantalla2) * 100}%)`}}>
          <div style={{fontSize: 40, fontWeight: 800, padding: '10px 30px 10px'}}>Tus vehículos</div>
          <div style={{fontSize: 28, fontWeight: 700, color: '#6b7486', padding: '20px 30px'}}>Tipo de motor</div>
          <div style={{display: 'flex', flexWrap: 'wrap', gap: 18, padding: '0 30px'}}>
            {motores.map((m, i) => {
              const on = i === 3 ? sel : 0;
              return (
                <div key={m} style={{fontSize: 32, fontWeight: 700, padding: '18px 30px', borderRadius: 999, border: `3px solid ${on > 0.5 ? C.azul : '#c9d1dc'}`, background: on > 0.5 ? C.cyan : '#fff', transform: `scale(${1 + (i === 3 ? Math.sin(Math.min(1, sel) * Math.PI) * 0.12 : 0)})`, display: 'flex', alignItems: 'center', gap: 10}}>
                  {i === 3 && on > 0.5 ? <Check size={30} strokeWidth={3.5} /> : null}{m}
                </div>
              );
            })}
          </div>
          <div style={{margin: '50px 30px 0', padding: 30, borderRadius: 28, background: '#fff', display: 'flex', alignItems: 'center', gap: 24, opacity: sel}}>
            <BatteryCharging size={60} color={C.azul} />
            <div style={{fontSize: 27, fontWeight: 600, lineHeight: 1.3}}>Maps tendrá en cuenta la <b>carga</b> al planificar tus rutas</div>
          </div>
        </div>
        <Tap x={W - 150} y={80 + 60 + 70 + 100 + 60} at={tElec} />
      </Telefono>
    </Centro>
  );
};

/* ---------- 5. Tipo de enchufe ---------- */
const Enchufe: React.FC = () => {
  const at = useAt();
  const f = useCurrentFrame();
  const pop = usePop();
  const tE = at('enchufe');
  const plugs = ['CCS (Combo 2)', 'GB/T', 'Tipo 2', 'CHAdeMO', 'Tomacorriente'];
  const badge = pop(at('sirven'));
  return (
    <Centro>
      <div style={{position: 'relative'}}>
        <Telefono>
          <div style={{paddingTop: 80}}>
            <div style={{fontSize: 38, fontWeight: 800, padding: '10px 30px 6px'}}>Tipos de enchufe</div>
            <div style={{fontSize: 24, color: '#6b7486', padding: '0 30px 20px'}}>Elige los que usa tu auto</div>
            {plugs.map((p, i) => {
              const on = ease(f, tE + i * 5, tE + i * 5 + 4) * (i < 2 ? 1 : 0);
              return (
                <Fila key={p} icon={<Plug size={34} />} t={p} on={on * 0.6} right={
                  <div style={{width: 46, height: 46, borderRadius: 10, border: `3px solid ${on > 0.5 ? C.azul : '#9aa3b2'}`, background: on > 0.5 ? C.azul : '#fff', display: 'grid', placeItems: 'center'}}>
                    {on > 0.5 ? <Check size={32} color="#fff" strokeWidth={4} /> : null}
                  </div>
                } />
              );
            })}
            <div style={{margin: '30px', fontSize: 23, color: '#6b7486', lineHeight: 1.35}}>¿No sabes cuál es el tuyo? Mira la tapa de carga o el manual.</div>
          </div>
          <Tap x={W - 60} y={80 + 140 + 50} at={tE} />
          <Tap x={W - 60} y={80 + 140 + 50 + 96} at={tE + 5} />
        </Telefono>
        <div style={{position: 'absolute', bottom: -30, left: -40, right: -40, display: 'flex', justifyContent: 'center'}}>
          <Chip p={badge}><Zap size={44} fill={C.blanco} />Solo cargadores que te sirven</Chip>
        </div>
      </div>
    </Centro>
  );
};

/* ---------- 6. Ruta eficiente (hojita) ---------- */
const RUTA = 'M 120 820 C 200 640, 120 520, 330 470 S 520 300, 600 260 S 760 120, 800 80';
const Ruta: React.FC = () => {
  const at = useAt();
  const f = useCurrentFrame();
  const pop = usePop();
  const draw = ease(f, at('ruta') - 4, at('ruta') + 18);
  const leaf = pop(at('hojita'), 8);
  const bat = pop(at('batería'));
  return (
    <Centro>
      <div style={{position: 'relative'}}>
        <Mapa>
          <svg width={900} height={900} style={{position: 'absolute'}}>
            <path d={RUTA} stroke={C.cyan} strokeWidth={22} fill="none" strokeLinecap="round" pathLength={1} strokeDasharray="1" strokeDashoffset={1 - draw} style={{filter: `drop-shadow(0 0 14px ${C.cyan})`}} />
          </svg>
          <Pin x={120} y={830} p={1} color={C.blanco} icon={<Car size={40} color={C.noche} />} />
          <Pin x={800} y={90} p={draw > 0.95 ? 1 : 0} color={C.magenta} icon={<MapPin size={40} color={C.blanco} />} />
          <div style={{position: 'absolute', left: 360, top: 360, transform: `scale(${leaf}) rotate(${(1 - leaf) * -40}deg)`, display: 'flex', alignItems: 'center', gap: 14, background: '#0fa968', color: '#fff', fontWeight: 800, fontSize: 40, padding: '16px 28px', borderRadius: 999, boxShadow: '0 0 40px #0fa968aa'}}>
            <Leaf size={46} fill="#fff" />Ruta eficiente
          </div>
        </Mapa>
        <div style={{position: 'absolute', bottom: -40, left: 0, right: 0, display: 'flex', justifyContent: 'center'}}>
          <Chip p={bat} color={C.cyan} ink={C.noche}><BatteryCharging size={46} />Ahorra más batería</Chip>
        </div>
      </div>
    </Centro>
  );
};

/* ---------- 7. Puntos de carga en el camino ---------- */
const Cargadores: React.FC = () => {
  const at = useAt();
  const pop = usePop();
  const t0 = at('puntos');
  const pins = [[250, 590], [450, 420], [640, 250]];
  const camino = pop(at('camino'));
  return (
    <Centro>
      <div style={{position: 'relative'}}>
        <Mapa>
          <svg width={900} height={900} style={{position: 'absolute'}}>
            <path d={RUTA} stroke={C.cyan} strokeWidth={22} fill="none" strokeLinecap="round" style={{filter: `drop-shadow(0 0 14px ${C.cyan})`}} />
          </svg>
          <Pin x={120} y={830} p={1} color={C.blanco} icon={<Car size={40} color={C.noche} />} />
          <Pin x={800} y={90} p={1} color={C.magenta} icon={<MapPin size={40} color={C.blanco} />} />
          {pins.map(([x, y], i) => <Pin key={i} x={x} y={y} p={pop(t0 + i * 6, 8)} />)}
        </Mapa>
        <div style={{position: 'absolute', bottom: -40, left: 0, right: 0, display: 'flex', justifyContent: 'center'}}>
          <Chip p={camino}><Zap size={44} fill={C.blanco} />Cargadores en tu ruta</Chip>
        </div>
      </div>
    </Centro>
  );
};

/* ---------- 8. Pocos cargadores en Bolivia ---------- */
const Pocos: React.FC = () => {
  const at = useAt();
  const f = useCurrentFrame();
  const pop = usePop();
  const viaje = pop(at('viajes'));
  return (
    <Centro>
      <div style={{display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 40}}>
        <Titulo size={118} lineas={['Pocos', '*cargadores*']} at={[at('pocos'), at('cargadores')]} />
        <div style={{position: 'relative', width: 900, height: 330, overflow: 'hidden', borderRadius: 30}}>
          <svg width={900} height={330} style={{position: 'absolute'}}>
            <path d="M 300 330 L 440 40 L 460 40 L 600 330 Z" fill="#14284d" />
            {Array.from({length: 6}).map((_, i) => {
              const y = ((i * 60 + f * 6) % 330);
              const k = y / 330;
              return <rect key={i} x={448 - k * 6} y={y} width={4 + k * 12} height={20 + k * 30} fill={C.plata} opacity={0.3 + k * 0.7} />;
            })}
          </svg>
          <div style={{position: 'absolute', left: 430, top: 6, transform: 'scale(.6)', transformOrigin: 'top left'}}><Pin x={20} y={92} p={pop(at('cargadores'), 8)} /></div>
          <div style={{position: 'absolute', right: 40, top: 40, fontSize: 34, fontWeight: 700, color: C.plata, opacity: ease(f, at('clave'), at('clave') + 6)}}>próximo cargador:<br /><span style={{color: C.magenta, fontSize: 46, fontWeight: 900}}>¿dónde?</span></div>
        </div>
        <Chip p={viaje} color={C.cyan} ink={C.noche}><Route size={46} />Clave en viajes largos</Chip>
      </div>
    </Centro>
  );
};

/* ---------- 9. La Paz → Cochabamba ---------- */
const Viaje: React.FC = () => {
  const at = useAt();
  const f = useCurrentFrame();
  const pop = usePop();
  const lp = pop(at('paz')), cb = pop(at('cochabamba'));
  const draw = ease(f, at('cochabamba'), at('cochabamba') + 16);
  const carga = pop(at('cargar'), 8);
  const antes = pop(at('antes'));
  const D = 'M 170 200 C 330 260, 260 520, 470 560 S 700 700, 760 800';
  return (
    <Centro top={240}>
      <div style={{position: 'relative', width: 920, height: 1000}}>
        <svg width={920} height={1000} style={{position: 'absolute'}}>
          <path d={D} stroke={C.azul} strokeWidth={14} fill="none" strokeLinecap="round" strokeDasharray="4 26" opacity={0.6} />
          <path d={D} stroke={C.cyan} strokeWidth={16} fill="none" strokeLinecap="round" pathLength={1} strokeDasharray="1" strokeDashoffset={1 - draw} style={{filter: `drop-shadow(0 0 12px ${C.cyan})`}} />
        </svg>
        {[[170, 200, 'La Paz', lp, -1], [760, 800, 'Cochabamba', cb, 1]].map(([x, y, n, p, side]) => (
          <div key={n as string} style={{position: 'absolute', left: (x as number) - 32, top: (y as number) - 32, transform: `scale(${p})`}}>
            <div style={{width: 64, height: 64, borderRadius: '50%', background: C.magenta, border: `8px solid ${C.blanco}`, boxShadow: `0 0 30px ${C.magenta}`}} />
            <div style={{position: 'absolute', top: (side as number) < 0 ? -84 : 76, left: (side as number) < 0 ? -10 : -330, width: 400, textAlign: (side as number) < 0 ? 'left' : 'right', fontSize: 58, fontWeight: 900}}>{n}</div>
          </div>
        ))}
        <div style={{position: 'absolute', left: 470 - 40, top: 560 - 50}}><Pin x={40} y={50} p={carga} /></div>
        <div style={{position: 'absolute', left: 520, top: 430, fontSize: 40, fontWeight: 800, color: C.cyan, opacity: carga}}>parada de carga</div>
        <div style={{position: 'absolute', left: 60, top: 640, fontSize: 44, fontWeight: 800, color: C.plata, opacity: ease(f, at('cochabamba') + 10, at('cochabamba') + 18)}}>≈ 380 km</div>
        <div style={{position: 'absolute', left: 0, right: 0, top: 900, display: 'flex', justifyContent: 'center'}}>
          <Chip p={antes}><Check size={46} strokeWidth={3.5} />Planificado antes de salir</Chip>
        </div>
      </div>
    </Centro>
  );
};

/* ---------- 10. Waze ---------- */
const Waze: React.FC = () => {
  const at = useAt();
  const f = useCurrentFrame();
  const pop = usePop();
  const tag = pop(0);
  const w = pop(at('waze'), 9);
  return (
    <Centro>
      <div style={{display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 50}}>
        <Chip p={tag} color={C.magenta}>★ DATO EXTRA</Chip>
        <Titulo size={104} lineas={['También en']} at={[at('tambien')]} />
        <div style={{transform: `scale(${w}) rotate(${(1 - w) * 20}deg)`, display: 'flex', alignItems: 'center', gap: 34, background: '#0f2244', border: `4px solid ${C.cyan}`, borderRadius: 50, padding: '36px 60px', boxShadow: `0 0 60px ${C.cyan}66`}}>
          <Navigation size={110} color={C.cyan} fill={C.cyan + '44'} style={{transform: `rotate(${Math.sin(f / 8) * 8}deg)`}} />
          <div style={{fontSize: 130, fontWeight: 900}}>Waze</div>
        </div>
        <div style={{fontSize: 44, fontWeight: 700, color: C.plata, opacity: ease(f, at('configurar'), at('configurar') + 6)}}>Mismo ajuste: vehículo <span style={{color: C.cyan}}>eléctrico</span></div>
      </div>
    </Centro>
  );
};

/* ---------- 11. CTA ---------- */
const Cta: React.FC = () => {
  const at = useAt();
  const f = useCurrentFrame();
  const pop = usePop();
  const save = pop(at('guarda'), 9);
  const tSig = at('siguenos');
  const marca = pop(at('marcelo'));
  const press = Math.sin(ease(f, tSig + 2, tSig + 10) * Math.PI);
  const seguido = f > tSig + 8;
  return (
    <Centro top={230}>
      <div style={{display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 50}}>
        <div style={{transform: `scale(${save})`, display: 'flex', alignItems: 'center', gap: 30}}>
          <Bookmark size={150} color={C.cyan} fill={save > 0.9 ? C.cyan : 'none'} strokeWidth={2} style={{filter: `drop-shadow(0 0 30px ${C.cyan})`}} />
          <div style={{fontSize: 110, fontWeight: 900, textTransform: 'uppercase', lineHeight: 1}}>Guarda<br /><span style={{color: C.cyan}}>este tip</span></div>
        </div>
        <div style={{transform: `scale(${marca})`, opacity: marca, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 40, background: '#0f2244', borderRadius: 50, padding: '50px 60px', border: `3px solid ${C.azul}`}}>
          <MarcaGrande />
          <div style={{transform: `scale(${1 - press * 0.1})`, background: seguido ? C.plata : C.magenta, color: seguido ? C.noche : C.blanco, fontWeight: 900, fontSize: 52, padding: '22px 80px', borderRadius: 999, boxShadow: seguido ? 'none' : `0 0 40px ${C.magenta}`}}>
            {seguido ? 'Siguiendo ✓' : 'Seguir'}
          </div>
        </div>
        <div style={{fontSize: 42, fontWeight: 700, color: C.plata, opacity: ease(f, at('tips'), at('tips') + 6)}}>Más tips de autos eléctricos en Bolivia</div>
      </div>
    </Centro>
  );
};

const MarcaGrande: React.FC = () => (
  <div style={{display: 'flex', alignItems: 'center', gap: 26, fontFamily, fontWeight: 900}}>
    <div style={{width: 120, height: 120, borderRadius: 32, background: `linear-gradient(135deg, ${C.cyan}, ${C.azul})`, display: 'grid', placeItems: 'center', boxShadow: `0 0 50px ${C.cyan}99`}}>
      <Zap size={76} color={C.noche} fill={C.noche} />
    </div>
    <div style={{fontSize: 62, lineHeight: 1.02, letterSpacing: 2}}>MARCELO AUTOS<div style={{color: C.cyan, fontSize: 46, letterSpacing: 9}}>ELÉCTRICOS</div></div>
  </div>
);

/* ---------- Portada ---------- */
const PortadaTitulo: React.FC = () => (
  <AbsoluteFill style={{alignItems: 'center', justifyContent: 'center', fontFamily, top: 0}}>
    <div style={{display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 30, marginTop: -60}}>
      <Chip color={C.cyan} ink={C.noche} size={50}><Zap size={50} fill={C.noche} />AUTOS ELÉCTRICOS · BOLIVIA</Chip>
      <MapPin size={220} color={C.magenta} fill={C.magenta + '33'} strokeWidth={2} style={{filter: `drop-shadow(0 0 40px ${C.magenta})`}} />
      <div style={{textAlign: 'center', fontWeight: 900, fontSize: 150, lineHeight: 1.04, textTransform: 'uppercase', color: C.blanco}}>
        Estás<br />usando mal<br /><Rich t="*Google Maps*" color={C.magenta} ink={C.blanco} />
      </div>
      <div style={{fontSize: 46, fontWeight: 700, color: C.plata, marginTop: 10}}>El ajuste que todo eléctrico necesita</div>
    </div>
  </AbsoluteFill>
);

export const Escenas = {Gancho, Ajuste, Perfil, Motor, Enchufe, Ruta, Cargadores, Pocos, Viaje, Waze, Cta, PortadaTitulo};
