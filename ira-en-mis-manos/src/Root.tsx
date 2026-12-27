import React from "react";
import { Composition } from "remotion";
import { Reel, DURACION_FRAMES, FPS, Portada } from "./Video";
import { Reel2, DURACION2, Portada2 } from "./Video2";
import { Reel3, DURACION3, Portada3 } from "./Video3";
import { Reel4, DURACION4, Portada4 } from "./Video4";
import { Reel5, DURACION5, Portada5 } from "./Video5";
import { Reel6, DURACION6, Portada6 } from "./Video6";
import { Reel7, DURACION7, Portada7 } from "./Video7";

export const Root: React.FC = () => (
  <>
    <Composition id="Portada" component={Portada} durationInFrames={1} fps={FPS} width={1080} height={1920} />
    <Composition id="Reel" component={Reel} durationInFrames={DURACION_FRAMES} fps={FPS} width={1080} height={1920} />
    <Composition id="Portada2" component={Portada2} durationInFrames={1} fps={FPS} width={1080} height={1920} />
    <Composition id="Reel2" component={Reel2} durationInFrames={Math.round(DURACION2 * FPS)} fps={FPS} width={1080} height={1920} />
    <Composition id="Portada3" component={Portada3} durationInFrames={1} fps={FPS} width={1080} height={1920} />
    <Composition id="Reel3" component={Reel3} durationInFrames={Math.round(DURACION3 * FPS)} fps={FPS} width={1080} height={1920} />
    <Composition id="Portada4" component={Portada4} durationInFrames={1} fps={FPS} width={1080} height={1920} />
    <Composition id="Reel4" component={Reel4} durationInFrames={Math.round(DURACION4 * FPS)} fps={FPS} width={1080} height={1920} />
    <Composition id="Portada5" component={Portada5} durationInFrames={1} fps={FPS} width={1080} height={1920} />
    <Composition id="Reel5" component={Reel5} durationInFrames={Math.round(DURACION5 * FPS)} fps={FPS} width={1080} height={1920} />
    <Composition id="Portada6" component={Portada6} durationInFrames={1} fps={FPS} width={1080} height={1920} />
    <Composition id="Reel6" component={Reel6} durationInFrames={Math.round(DURACION6 * FPS)} fps={FPS} width={1080} height={1920} />
    <Composition id="Portada7" component={Portada7} durationInFrames={1} fps={FPS} width={1080} height={1920} />
    <Composition id="Reel7" component={Reel7} durationInFrames={Math.round(DURACION7 * FPS)} fps={FPS} width={1080} height={1920} />
  </>
);
