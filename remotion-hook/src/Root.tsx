import React from 'react';
import {Composition} from 'remotion';
import {HookTitle, hookTitleSchemaDefaults, totalFrames} from './HookTitle';

export const RemotionRoot: React.FC = () => (
  <Composition
    id="HookTitle"
    component={HookTitle}
    durationInFrames={totalFrames(hookTitleSchemaDefaults.scenes)}
    fps={30}
    width={1080}
    height={1920}
    defaultProps={hookTitleSchemaDefaults}
    calculateMetadata={({props}) => ({durationInFrames: totalFrames(props.scenes)})}
  />
);
