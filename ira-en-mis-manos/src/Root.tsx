import React from "react";
import { Composition } from "remotion";
import { Reel, DURACION_FRAMES, FPS, Portada } from "./Video";
import { Reel2, DURACION2, Portada2 } from "./Video2";

export const Root: React.FC = () => (
  <>
    <Composition id="Portada" component={Portada} durationInFrames={1} fps={FPS} width={1080} height={1920} />
    <Composition id="Reel" component={Reel} durationInFrames={DURACION_FRAMES} fps={FPS} width={1080} height={1920} />
    <Composition id="Portada2" component={Portada2} durationInFrames={1} fps={FPS} width={1080} height={1920} />
    <Composition id="Reel2" component={Reel2} durationInFrames={Math.round(DURACION2 * FPS)} fps={FPS} width={1080} height={1920} />
  </>
);
