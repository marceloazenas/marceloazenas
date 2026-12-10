import React from 'react';
import {Composition, Still} from 'remotion';
import {Chapa, Portada, DURACION} from './Chapa';

export const Root: React.FC = () => (
  <>
    <Composition id="Chapa" component={Chapa} durationInFrames={Math.ceil(DURACION * 30)} fps={30} width={1080} height={1920} />
    <Still id="Portada" component={Portada} width={1080} height={1920} />
  </>
);
