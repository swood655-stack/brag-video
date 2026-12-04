import { continueRender, delayRender, staticFile } from "remotion";

// Inter (variable), bundled locally in public/fonts so renders never depend on the network.
const fontFamily = "Inter";
if (typeof document !== "undefined") {
  const handle = delayRender("Loading Inter");
  const face = new FontFace(
    fontFamily,
    `url(${staticFile("fonts/inter-latin-wght-normal.woff2")}) format("woff2")`,
    { weight: "100 900" }
  );
  face
    .load()
    .then((f) => {
      document.fonts.add(f);
      continueRender(handle);
    })
    .catch((e) => {
      console.error(e);
      continueRender(handle);
    });
}

export const theme = {
  font: fontFamily,
  bg: "#0B1220",
  bgDeep: "#070C17",
  panel: "#121B2E",
  line: "rgba(255,255,255,0.08)",
  text: "#F4F6FA",
  muted: "#93A0B8",
  accent: "#2ED3A0",
};

export const FPS = 30;
export const TRANSITION = 15; // frames of cross-fade between scenes

// Smooth, unhurried easing used for every move in the film.
export const EASE = [0.45, 0, 0.2, 1] as const;
