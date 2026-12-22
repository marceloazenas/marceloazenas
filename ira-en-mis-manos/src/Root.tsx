import React from "react";
import { Composition } from "remotion";
import { Reel, DURACION_FRAMES, FPS } from "./Video";

export const Root: React.FC = () => (
  <Composition id="Reel" component={Reel} durationInFrames={DURACION_FRAMES} fps={FPS} width={1080} height={1920} />
);
