import React from "react";
import { Composition } from "remotion";
import { Portfolio, TOTAL } from "./Portfolio";
import { FPS } from "./theme";

export const Root: React.FC = () => (
  <Composition
    id="Portfolio"
    component={Portfolio}
    durationInFrames={TOTAL}
    fps={FPS}
    width={1920}
    height={1080}
  />
);
