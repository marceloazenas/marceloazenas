import React from 'react';
import {Composition, Still} from 'remotion';
import {Reel, Portada, FPS} from './Reel';
import tiempos from './tiempos.json';

export const Root: React.FC = () => (
  <>
    <Composition id="Reel" component={Reel} durationInFrames={Math.ceil(tiempos.duracion * FPS)} fps={FPS} width={1080} height={1920} />
    <Still id="Portada" component={Portada} width={1080} height={1920} />
  </>
);
