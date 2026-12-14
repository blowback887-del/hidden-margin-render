import React from "react";
import { Composition, registerRoot } from "remotion";
import { T21Fee, T21FEE_DURATION_SEC } from "./videos/T21Fee";
const Root: React.FC = () => (
  <Composition id="T21-Fee" component={T21Fee} durationInFrames={Math.round(T21FEE_DURATION_SEC * 30)} fps={30} width={1920} height={1080} />
);
registerRoot(Root);
