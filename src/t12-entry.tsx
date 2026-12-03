import React from "react";
import { Composition, registerRoot } from "remotion";
import { T12Pizza, T12PIZZA_DURATION_SEC } from "./videos/T12Pizza";
const Root: React.FC = () => (
  <Composition id="T12-Pizza" component={T12Pizza} durationInFrames={Math.round(T12PIZZA_DURATION_SEC * 30)} fps={30} width={1920} height={1080} />
);
registerRoot(Root);
