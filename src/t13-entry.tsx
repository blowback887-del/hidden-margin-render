import React from "react";
import { Composition, registerRoot } from "remotion";
import { T13Subway, T13SUBWAY_DURATION_SEC } from "./videos/T13Subway";
const Root: React.FC = () => (
  <Composition id="T13-Subway" component={T13Subway} durationInFrames={Math.round(T13SUBWAY_DURATION_SEC * 30)} fps={30} width={1920} height={1080} />
);
registerRoot(Root);
