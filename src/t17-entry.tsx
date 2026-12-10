import React from "react";
import { Composition, registerRoot } from "remotion";
import { T17Restaurants, T17RESTAURANTS_DURATION_SEC } from "./videos/T17Restaurants";
const Root: React.FC = () => (
  <Composition id="T17-Restaurants" component={T17Restaurants} durationInFrames={Math.round(T17RESTAURANTS_DURATION_SEC * 30)} fps={30} width={1920} height={1080} />
);
registerRoot(Root);
