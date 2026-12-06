import React from "react";
import { Composition, registerRoot } from "remotion";
import { T15Tipping, T15TIPPING_DURATION_SEC } from "./videos/T15Tipping";
const Root: React.FC = () => (
  <Composition id="T15-Tipping" component={T15Tipping} durationInFrames={Math.round(T15TIPPING_DURATION_SEC * 30)} fps={30} width={1920} height={1080} />
);
registerRoot(Root);
