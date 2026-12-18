import React from "react";
import { Composition, registerRoot } from "remotion";
import { T24Tips, T24TIPS_DURATION_SEC } from "./videos/T24Tips";
const Root: React.FC = () => (
  <Composition id="T24-Tips" component={T24Tips} durationInFrames={Math.round(T24TIPS_DURATION_SEC * 30)} fps={30} width={1920} height={1080} />
);
registerRoot(Root);
