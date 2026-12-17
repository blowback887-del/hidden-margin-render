import React from "react";
import { Composition, registerRoot } from "remotion";
import { T23McD, T23MCD_DURATION_SEC } from "./videos/T23McD";
const Root: React.FC = () => (
  <Composition id="T23-McD" component={T23McD} durationInFrames={Math.round(T23MCD_DURATION_SEC * 30)} fps={30} width={1920} height={1080} />
);
registerRoot(Root);
