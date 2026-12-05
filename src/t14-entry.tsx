import React from "react";
import { Composition, registerRoot } from "remotion";
import { T14RedLobster, T14REDLOBSTER_DURATION_SEC } from "./videos/T14RedLobster";
const Root: React.FC = () => (
  <Composition id="T14-RedLobster" component={T14RedLobster} durationInFrames={Math.round(T14REDLOBSTER_DURATION_SEC * 30)} fps={30} width={1920} height={1080} />
);
registerRoot(Root);
