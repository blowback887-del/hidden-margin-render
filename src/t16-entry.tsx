import React from "react";
import { Composition, registerRoot } from "remotion";
import { T16Walmart, T16WALMART_DURATION_SEC } from "./videos/T16Walmart";
const Root: React.FC = () => (
  <Composition id="T16-Walmart" component={T16Walmart} durationInFrames={Math.round(T16WALMART_DURATION_SEC * 30)} fps={30} width={1920} height={1080} />
);
registerRoot(Root);
