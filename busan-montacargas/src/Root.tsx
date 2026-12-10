import React from 'react';
import {Composition, Still} from 'remotion';
import {Montacargas, Portada, DURACION} from './Montacargas';

export const Root: React.FC = () => (
  <>
    <Composition id="Montacargas" component={Montacargas} durationInFrames={Math.ceil(DURACION * 30)} fps={30} width={1080} height={1920} />
    <Still id="Portada" component={Portada} width={1080} height={1920} />
  </>
);
