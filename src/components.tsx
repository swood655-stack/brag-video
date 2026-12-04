import React from "react";
import {
  AbsoluteFill,
  Easing,
  Img,
  interpolate,
  staticFile,
  useCurrentFrame,
} from "remotion";
import { EASE, theme } from "./theme";

const ease = Easing.bezier(...EASE);

/* ------------------------------------------------------------------ */
/* Background                                                          */
/* ------------------------------------------------------------------ */
export const Background: React.FC = () => (
  <AbsoluteFill
    style={{
      background: `radial-gradient(1200px 800px at 78% 30%, rgba(46,211,160,0.07), transparent 60%),
                   radial-gradient(1000px 700px at 10% 90%, rgba(80,110,180,0.10), transparent 60%),
                   ${theme.bg}`,
    }}
  />
);

/* ------------------------------------------------------------------ */
/* Fade + gentle rise for text                                         */
/* ------------------------------------------------------------------ */
export const Reveal: React.FC<{
  delay?: number;
  out?: number; // frame at which to fade out (optional)
  children: React.ReactNode;
  style?: React.CSSProperties;
}> = ({ delay = 0, out, children, style }) => {
  const f = useCurrentFrame();
  const inP = interpolate(f, [delay, delay + 18], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: ease,
  });
  const outP =
    out === undefined
      ? 1
      : interpolate(f, [out, out + 12], [1, 0], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
          easing: ease,
        });
  return (
    <div
      style={{
        opacity: inP * outP,
        transform: `translateY(${(1 - inP) * 14}px)`,
        ...style,
      }}
    >
      {children}
    </div>
  );
};

/* ------------------------------------------------------------------ */
/* Caption block: eyebrow / title / subtitle                           */
/* ------------------------------------------------------------------ */
export const Caption: React.FC<{
  eyebrow?: string;
  title: React.ReactNode;
  sub?: React.ReactNode;
  delay?: number;
  out?: number;
  titleSize?: number;
}> = ({ eyebrow, title, sub, delay = 6, out, titleSize = 54 }) => (
  <div style={{ fontFamily: theme.font }}>
    {eyebrow && (
      <Reveal delay={delay} out={out}>
        <div
          style={{
            color: theme.accent,
            fontSize: 20,
            fontWeight: 600,
            letterSpacing: 2.4,
            textTransform: "uppercase",
            marginBottom: 22,
          }}
        >
          {eyebrow}
        </div>
      </Reveal>
    )}
    <Reveal delay={delay + 6} out={out}>
      <div
        style={{
          color: theme.text,
          fontSize: titleSize,
          fontWeight: 700,
          lineHeight: 1.12,
          letterSpacing: -1.2,
        }}
      >
        {title}
      </div>
    </Reveal>
    {sub && (
      <Reveal delay={delay + 14} out={out}>
        <div
          style={{
            color: theme.muted,
            fontSize: 28,
            fontWeight: 400,
            lineHeight: 1.4,
            marginTop: 24,
          }}
        >
          {sub}
        </div>
      </Reveal>
    )}
  </div>
);

/* ------------------------------------------------------------------ */
/* "Live" pill                                                         */
/* ------------------------------------------------------------------ */
export const LivePill: React.FC<{ url: string; delay?: number }> = ({
  url,
  delay = 30,
}) => (
  <Reveal delay={delay}>
    <div
      style={{
        display: "inline-flex",
        alignItems: "center",
        gap: 12,
        marginTop: 40,
        padding: "12px 20px",
        borderRadius: 999,
        border: `1px solid ${theme.line}`,
        background: "rgba(255,255,255,0.03)",
        fontFamily: theme.font,
        fontSize: 20,
        color: theme.text,
      }}
    >
      <span
        style={{
          width: 9,
          height: 9,
          borderRadius: 9,
          background: theme.accent,
          boxShadow: `0 0 12px ${theme.accent}`,
        }}
      />
      <span style={{ color: theme.muted }}>Live at</span>
      <span style={{ fontWeight: 500 }}>{url}</span>
    </div>
  </Reveal>
);

/* ------------------------------------------------------------------ */
/* Camera: slow zoom / pan over a screenshot                           */
/* keyframes: frame, focal point (0..1 of image), scale (>=1)          */
/* ------------------------------------------------------------------ */
export type Key = { f: number; x: number; y: number; s: number };

const sample = (keys: Key[], frame: number) => {
  if (frame <= keys[0].f) return keys[0];
  for (let i = 0; i < keys.length - 1; i++) {
    const a = keys[i];
    const b = keys[i + 1];
    if (frame <= b.f) {
      const t = ease((frame - a.f) / (b.f - a.f));
      return {
        f: frame,
        x: a.x + (b.x - a.x) * t,
        y: a.y + (b.y - a.y) * t,
        s: a.s + (b.s - a.s) * t,
      };
    }
  }
  return keys[keys.length - 1];
};

export const Camera: React.FC<{
  src: string;
  keys: Key[];
  w: number;
  h: number;
  opacity?: number;
}> = ({ src, keys, w, h, opacity = 1 }) => {
  const frame = useCurrentFrame();
  const { x, y, s } = sample(keys, frame);
  const sw = w * s;
  const sh = h * s;
  const tx = Math.min(0, Math.max(w - sw, w / 2 - x * sw));
  const ty = Math.min(0, Math.max(h - sh, h / 2 - y * sh));
  return (
    <div
      style={{
        position: "absolute",
        inset: 0,
        overflow: "hidden",
        opacity,
      }}
    >
      <Img
        src={staticFile(`screenshots/${src}`)}
        style={{
          position: "absolute",
          width: sw,
          height: sh,
          left: 0,
          top: 0,
          transform: `translate(${tx}px, ${ty}px)`,
        }}
      />
    </div>
  );
};

/* ------------------------------------------------------------------ */
/* Browser frame                                                       */
/* ------------------------------------------------------------------ */
export const BAR = 46;

export const BrowserFrame: React.FC<{
  url: string;
  w: number;
  h: number; // content height (16:9 of w)
  children: React.ReactNode;
  delay?: number;
}> = ({ url, w, h, children, delay = 0 }) => {
  const f = useCurrentFrame();
  const p = interpolate(f, [delay, delay + 24], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: ease,
  });
  return (
    <div
      style={{
        width: w,
        height: h + BAR,
        borderRadius: 16,
        overflow: "hidden",
        background: theme.panel,
        border: "1px solid rgba(255,255,255,0.10)",
        boxShadow:
          "0 40px 80px rgba(0,0,0,0.45), 0 12px 24px rgba(0,0,0,0.30)",
        opacity: p,
        transform: `translateY(${(1 - p) * 24}px) scale(${0.985 + 0.015 * p})`,
      }}
    >
      <div
        style={{
          height: BAR,
          display: "flex",
          alignItems: "center",
          padding: "0 18px",
          gap: 8,
          background: "#18223A",
          borderBottom: "1px solid rgba(255,255,255,0.06)",
        }}
      >
        {[0, 1, 2].map((i) => (
          <span
            key={i}
            style={{
              width: 12,
              height: 12,
              borderRadius: 12,
              background: "rgba(255,255,255,0.16)",
            }}
          />
        ))}
        <div
          style={{
            marginLeft: 18,
            flex: 1,
            maxWidth: w * 0.62,
            height: 28,
            borderRadius: 8,
            background: "rgba(255,255,255,0.06)",
            display: "flex",
            alignItems: "center",
            padding: "0 14px",
            gap: 8,
            fontFamily: theme.font,
            fontSize: 15,
            color: theme.muted,
            whiteSpace: "nowrap",
            overflow: "hidden",
          }}
        >
          <svg width="11" height="13" viewBox="0 0 11 13" fill="none">
            <rect x="0.5" y="5.5" width="10" height="7" rx="1.5" stroke="#93A0B8" />
            <path d="M2.5 5.5V3.8a3 3 0 0 1 6 0v1.7" stroke="#93A0B8" />
          </svg>
          {url}
        </div>
      </div>
      <div style={{ position: "relative", width: w, height: h }}>{children}</div>
    </div>
  );
};

/* ------------------------------------------------------------------ */
/* Standard feature layout: caption on the left, browser on the right  */
/* ------------------------------------------------------------------ */
export const FRAME_W = 1120;
export const FRAME_H = Math.round((FRAME_W * 9) / 16);

export const FeatureLayout: React.FC<{
  left: React.ReactNode;
  url: string;
  children: React.ReactNode;
}> = ({ left, url, children }) => (
  <AbsoluteFill>
    <Background />
    <div
      style={{
        position: "absolute",
        left: 120,
        top: 0,
        bottom: 0,
        width: 540,
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
      }}
    >
      {left}
    </div>
    <div
      style={{
        position: "absolute",
        right: 100,
        top: (1080 - FRAME_H - BAR) / 2,
      }}
    >
      <BrowserFrame url={url} w={FRAME_W} h={FRAME_H} delay={2}>
        {children}
      </BrowserFrame>
    </div>
  </AbsoluteFill>
);
