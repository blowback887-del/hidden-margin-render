import React from "react";
import { Composition, registerRoot } from "remotion";
import { T18Cars, T18CARS_DURATION_SEC } from "./videos/T18Cars";
const Root: React.FC = () => (
  <Composition id="T18-Cars" component={T18Cars} durationInFrames={Math.round(T18CARS_DURATION_SEC * 30)} fps={30} width={1920} height={1080} />
);
registerRoot(Root);
