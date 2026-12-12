import React from "react";
import { Composition, registerRoot } from "remotion";
import { T19KFC, T19KFC_DURATION_SEC } from "./videos/T19KFC";
const Root: React.FC = () => (
  <Composition id="T19-KFC" component={T19KFC} durationInFrames={Math.round(T19KFC_DURATION_SEC * 30)} fps={30} width={1920} height={1080} />
);
registerRoot(Root);
