import React from "react";
import { Composition, registerRoot } from "remotion";
import { T20Restaurants, T20RESTAURANTS_DURATION_SEC } from "./videos/T20Restaurants";
const Root: React.FC = () => (
  <Composition id="T20-Restaurants" component={T20Restaurants} durationInFrames={Math.round(T20RESTAURANTS_DURATION_SEC * 30)} fps={30} width={1920} height={1080} />
);
registerRoot(Root);
