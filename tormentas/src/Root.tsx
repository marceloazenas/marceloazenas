import React from "react";
import { Composition } from "remotion";
import { Reel, DURACION, FPS, Portada } from "./Video";

export const Root: React.FC = () => (
  <>
    <Composition id="Portada" component={Portada} durationInFrames={1} fps={FPS} width={1080} height={1920} />
    <Composition id="Reel" component={Reel} durationInFrames={Math.round(DURACION * FPS)} fps={FPS} width={1080} height={1920} />
  </>
);
