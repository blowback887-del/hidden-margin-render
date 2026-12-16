import React from "react";
import { Composition, registerRoot } from "remotion";
import { T22Health, T22HEALTH_DURATION_SEC } from "./videos/T22Health";
const Root: React.FC = () => (
  <Composition id="T22-Health" component={T22Health} durationInFrames={Math.round(T22HEALTH_DURATION_SEC * 30)} fps={30} width={1920} height={1080} />
);
registerRoot(Root);
