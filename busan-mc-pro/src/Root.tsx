import React from 'react';
import {Composition, Still} from 'remotion';
import {Pro, PortadaPro} from './Pro';
import {v1} from './videos/v1';
import {v2} from './videos/v2';
import {v3} from './videos/v3';
import {v4} from './videos/v4';
import {v5} from './videos/v5';
import {v6} from './videos/v6';
import {Calentar, PortadaCalentar, DUR_A1} from './aprende/Calentar';
import {Frenos, PortadaFrenos, DUR_A2} from './aprende/Frenos';
import {Cargador, PortadaCargador, DUR_A3} from './aprende/Cargador';
import {Aviso, AVISOS} from './avisos/Aviso';
import {AnioNuevoFeed, AnioNuevoHistoria, AnioNuevoVideo, DUR_AN} from './avisos/AnioNuevo';
import {SeguroFeed, SeguroVertical, SharkFeed, SharkVertical, MarcasFeed, MarcasVertical, CargadorFeed, CargadorVertical, ModelosFeed, ModelosVertical, DuoFeed, DuoVertical} from './avisos/Seguro';
import {Navidad, PortadaNavidad, DUR_N} from './navidad/Navidad';

const VIDEOS = [v1, v2, v3, v4, v5, v6];

export const Root: React.FC = () => (
  <>
    {VIDEOS.map((v) => (
      <React.Fragment key={v.id}>
        <Composition id={v.id} component={Pro} defaultProps={{v}} durationInFrames={Math.ceil(v.duracion * 30)} fps={30} width={1080} height={1920} />
        <Still id={`${v.id}-portada`} component={PortadaPro} defaultProps={{v}} width={1080} height={1920} />
      </React.Fragment>
    ))}
    <Composition id="Aprende1" component={Calentar} durationInFrames={Math.ceil(DUR_A1 * 30)} fps={30} width={1080} height={1920} />
    <Still id="Aprende1-portada" component={PortadaCalentar} width={1080} height={1920} />
    <Composition id="Aprende2" component={Frenos} durationInFrames={Math.ceil(DUR_A2 * 30)} fps={30} width={1080} height={1920} />
    <Still id="Aprende2-portada" component={PortadaFrenos} width={1080} height={1920} />
    <Composition id="Aprende3" component={Cargador} durationInFrames={Math.ceil(DUR_A3 * 30)} fps={30} width={1080} height={1920} />
    <Still id="Aprende3-portada" component={PortadaCargador} width={1080} height={1920} />
    <Composition id="Navidad" component={Navidad} durationInFrames={Math.ceil(DUR_N * 30)} fps={30} width={1080} height={1920} />
      <Still id="Navidad-portada" component={PortadaNavidad} width={1080} height={1920} />
      <Still id="Seguro-feed" component={SeguroFeed} width={1080} height={1350} />
      <Still id="Seguro-vertical" component={SeguroVertical} width={1080} height={1920} />
      <Still id="Shark-feed" component={SharkFeed} width={1080} height={1350} />
      <Still id="Shark-vertical" component={SharkVertical} width={1080} height={1920} />
      <Still id="Marcas-feed" component={MarcasFeed} width={1080} height={1350} />
      <Still id="Marcas-vertical" component={MarcasVertical} width={1080} height={1920} />
      <Still id="Cargador-feed" component={CargadorFeed} width={1080} height={1350} />
      <Still id="Cargador-vertical" component={CargadorVertical} width={1080} height={1920} />
      <Still id="Modelos-feed" component={ModelosFeed} width={1080} height={1350} />
      <Still id="Modelos-vertical" component={ModelosVertical} width={1080} height={1920} />
      <Still id="Duo-feed" component={DuoFeed} width={1080} height={1350} />
      <Still id="Duo-vertical" component={DuoVertical} width={1080} height={1920} />
      <Composition id="AnioNuevo" component={AnioNuevoVideo} durationInFrames={Math.ceil(DUR_AN * 30)} fps={30} width={1080} height={1920} />
      <Still id="AnioNuevo-feed" component={AnioNuevoFeed} width={1080} height={1350} />
      <Still id="AnioNuevo-historia" component={AnioNuevoHistoria} width={1080} height={1920} />
      {AVISOS.map((a) => <Still key={a.id} id={a.id} component={Aviso} defaultProps={a.p} width={1080} height={a.p.alto} />)}
  </>
);
