import React from "react";
import { AbsoluteFill, interpolate, useCurrentFrame, Easing } from "remotion";
import { TransitionSeries, linearTiming } from "@remotion/transitions";
import { fade } from "@remotion/transitions/fade";
import {
  Background,
  Camera,
  Caption,
  FeatureLayout,
  FRAME_H,
  FRAME_W,
  LivePill,
  Reveal,
} from "./components";
import { EASE, TRANSITION, theme } from "./theme";

const CM_URL = "chequemate-two.vercel.app";
const RM_URL = "reelmatch-fwtxbg5alw7zqb6bsy8ifg.streamlit.app";
const ease = Easing.bezier(...EASE);

/* Cross-fade helper for two shots inside one frame */
const useXfade = (at: number, len = 18) => {
  const f = useCurrentFrame();
  return interpolate(f, [at, at + len], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: ease,
  });
};

/* 1 ─ Opening ──────────────────────────────────────────────────────── */
const Opening: React.FC = () => {
  const f = useCurrentFrame();
  const line = interpolate(f, [20, 50], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: ease,
  });
  return (
    <AbsoluteFill>
      <Background />
      <AbsoluteFill
        style={{
          justifyContent: "center",
          paddingLeft: 160,
          fontFamily: theme.font,
        }}
      >
        <Reveal delay={6}>
          <div
            style={{
              color: theme.text,
              fontSize: 128,
              fontWeight: 700,
              letterSpacing: -3.5,
              lineHeight: 1,
            }}
          >
            Sam Woods
          </div>
        </Reveal>
        <div
          style={{
            width: 120 * line,
            height: 4,
            borderRadius: 4,
            background: theme.accent,
            margin: "40px 0 36px",
          }}
        />
        <Reveal delay={22}>
          <div style={{ color: theme.muted, fontSize: 34, fontWeight: 500 }}>
            BBA, General Management · Mount Royal University
          </div>
        </Reveal>
        <Reveal delay={60}>
          <div
            style={{
              color: theme.text,
              fontSize: 52,
              fontWeight: 600,
              letterSpacing: -1,
              marginTop: 64,
            }}
          >
            I build working finance tools{" "}
            <span style={{ color: theme.accent }}>with AI.</span>
          </div>
        </Reveal>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};

/* 2 ─ Chequemate title ─────────────────────────────────────────────── */
const ChequemateTitle: React.FC = () => (
  <FeatureLayout
    url={CM_URL + "/dashboard"}
    left={
      <>
        <Caption
          eyebrow="Project 01"
          title="Chequemate"
          sub="A budget built around your paycheque"
          titleSize={84}
        />
        <LivePill url={CM_URL} delay={34} />
      </>
    }
  >
    <Camera
      src="cm2_dash_top.png"
      w={FRAME_W}
      h={FRAME_H}
      keys={[
        { f: 0, x: 0.5, y: 0.5, s: 1.0 },
        { f: 165, x: 0.5, y: 0.45, s: 1.08 },
      ]}
    />
  </FeatureLayout>
);

/* 3 ─ Left until payday ────────────────────────────────────────────── */
const LeftUntilPayday: React.FC = () => (
  <FeatureLayout
    url={CM_URL + "/dashboard"}
    left={
      <Caption
        eyebrow="Chequemate"
        title="What's left until payday"
        sub="Cash flow, in one number"
      />
    }
  >
    <Camera
      src="cm2_dash_top.png"
      w={FRAME_W}
      h={FRAME_H}
      keys={[
        { f: 0, x: 0.5, y: 0.45, s: 1.08 },
        { f: 75, x: 0.42, y: 0.35, s: 2.15 },
        { f: 240, x: 0.42, y: 0.36, s: 2.25 },
      ]}
    />
  </FeatureLayout>
);

/* 4 ─ Paycheque calendar → 3-paycheque month (one continuous move) ── */
const Budgets: React.FC = () => {
  const SWITCH = 190;
  return (
    <FeatureLayout
      url={CM_URL + "/dashboard"}
      left={
        <div style={{ position: "relative", height: 420 }}>
          <div style={{ position: "absolute", top: 60, left: 0, right: 0 }}>
            <Caption
              eyebrow="Chequemate"
              title="Budgets that adjust to 2 or 3 paycheques a month"
              out={SWITCH - 14}
            />
          </div>
          <div style={{ position: "absolute", top: 60, left: 0, right: 0 }}>
            <Caption
              eyebrow="Chequemate"
              title="Extra-cheque month? Save the difference."
              delay={SWITCH}
            />
          </div>
        </div>
      }
    >
      <Camera
        src="cm2_dash_top.png"
        w={FRAME_W}
        h={FRAME_H}
        keys={[
          { f: 0, x: 0.6, y: 0.4, s: 1.3 },
          { f: 70, x: 0.81, y: 0.4, s: 2.0 },
          { f: SWITCH - 20, x: 0.81, y: 0.4, s: 2.08 },
          { f: SWITCH + 45, x: 0.42, y: 0.655, s: 2.2 },
          { f: 390, x: 0.42, y: 0.655, s: 2.3 },
        ]}
      />
    </FeatureLayout>
  );
};

/* 5 ─ "Can I afford this?" ─────────────────────────────────────────── */
const Chat: React.FC = () => {
  const SWITCH = 140;
  const x = useXfade(SWITCH);
  return (
    <FeatureLayout
      url={CM_URL + "/ask"}
      left={
        <Caption
          eyebrow="Chequemate"
          title="“Can I afford this?”"
          sub="Answered 24/7, using your real numbers"
        />
      }
    >
      <Camera
        src="cm2_chat_concert.png"
        w={FRAME_W}
        h={FRAME_H}
        keys={[
          { f: 0, x: 0.42, y: 0.5, s: 1.25 },
          { f: 60, x: 0.405, y: 0.8, s: 2.3 },
          { f: SWITCH + 20, x: 0.405, y: 0.8, s: 2.36 },
        ]}
      />
      <Camera
        src="cm2_chat_laptop.png"
        w={FRAME_W}
        h={FRAME_H}
        opacity={x}
        keys={[
          { f: SWITCH, x: 0.405, y: 0.8, s: 2.3 },
          { f: 270, x: 0.405, y: 0.8, s: 2.4 },
        ]}
      />
    </FeatureLayout>
  );
};

/* 6 ─ Six agents → live Bank of Canada data ────────────────────────── */
const Agents: React.FC = () => {
  const SWITCH = 160;
  const x = useXfade(SWITCH);
  return (
    <FeatureLayout
      url={x < 0.5 ? CM_URL + "/ask" : CM_URL + "/learn"}
      left={
        <Caption
          eyebrow="Under the hood"
          title="Six AI agents. Live Bank of Canada data."
          sub="The math runs in code, so the numbers are right."
        />
      }
    >
      <Camera
        src="cm2_chat_concert.png"
        w={FRAME_W}
        h={FRAME_H}
        keys={[
          { f: 0, x: 0.8, y: 0.4, s: 1.6 },
          { f: 40, x: 0.8, y: 0.33, s: 2.6 },
          { f: SWITCH - 15, x: 0.8, y: 0.79, s: 2.6 },
        ]}
      />
      <Camera
        src="cm2_learn.png"
        w={FRAME_W}
        h={FRAME_H}
        opacity={x}
        keys={[
          { f: SWITCH, x: 0.565, y: 0.24, s: 1.3 },
          { f: 270, x: 0.565, y: 0.24, s: 1.42 },
        ]}
      />
    </FeatureLayout>
  );
};

/* 7 ─ ReelMatch title ──────────────────────────────────────────────── */
const ReelMatchTitle: React.FC = () => (
  <FeatureLayout
    url={RM_URL}
    left={
      <>
        <Caption
          eyebrow="Project 02"
          title="ReelMatch"
          sub="Movie recommendations built on the TMDB API"
          titleSize={84}
        />
      </>
    }
  >
    <Camera
      src="rm_home.png"
      w={FRAME_W}
      h={FRAME_H}
      keys={[
        { f: 0, x: 0.5, y: 0.5, s: 1.0 },
        { f: 150, x: 0.64, y: 0.6, s: 1.32 },
      ]}
    />
  </FeatureLayout>
);

/* 8 ─ Similar movies ───────────────────────────────────────────────── */
const Similar: React.FC = () => (
  <FeatureLayout
    url={RM_URL}
    left={
      <Caption eyebrow="ReelMatch" title="Ranked matches, each with a reason" />
    }
  >
    <Camera
      src="rm_similar_darkknight.png"
      w={FRAME_W}
      h={FRAME_H}
      keys={[
        { f: 0, x: 0.55, y: 0.35, s: 1.1 },
        { f: 55, x: 0.43, y: 0.37, s: 1.9 },
        { f: 165, x: 0.43, y: 0.375, s: 2.0 },
      ]}
    />
  </FeatureLayout>
);

/* 9 ─ Ask ReelMatch ────────────────────────────────────────────────── */
const Ask: React.FC = () => (
  <FeatureLayout
    url={RM_URL}
    left={
      <Caption
        eyebrow="ReelMatch"
        title="Search in plain English"
        sub="New tools, shipped fast"
      />
    }
  >
    <Camera
      src="rm_ask_top.png"
      w={FRAME_W}
      h={FRAME_H}
      keys={[
        { f: 0, x: 0.45, y: 0.3, s: 1.2 },
        { f: 55, x: 0.42, y: 0.4, s: 1.85 },
        { f: 165, x: 0.43, y: 0.45, s: 1.95 },
      ]}
    />
  </FeatureLayout>
);

/* 10 ─ Why it matters ──────────────────────────────────────────────── */
const WhyItMatters: React.FC = () => {
  const items = ["Faster analysis", "Less manual work", "A fresh perspective"];
  return (
    <AbsoluteFill>
      <Background />
      <AbsoluteFill
        style={{
          justifyContent: "center",
          paddingLeft: 160,
          fontFamily: theme.font,
        }}
      >
        <Caption
          eyebrow="Why it matters for a bank"
          title="What I'd bring to the desk"
          titleSize={72}
        />
        <div style={{ marginTop: 56 }}>
          {items.map((t, i) => (
            <Reveal key={t} delay={40 + i * 22}>
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: 28,
                  padding: "22px 0",
                  borderTop: i === 0 ? `1px solid ${theme.line}` : undefined,
                  borderBottom: `1px solid ${theme.line}`,
                  width: 900,
                }}
              >
                <span
                  style={{
                    color: theme.accent,
                    fontSize: 22,
                    fontWeight: 600,
                    width: 40,
                  }}
                >
                  0{i + 1}
                </span>
                <span
                  style={{ color: theme.text, fontSize: 44, fontWeight: 600 }}
                >
                  {t}
                </span>
              </div>
            </Reveal>
          ))}
        </div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};

/* 11 ─ End card ────────────────────────────────────────────────────── */
const EndCard: React.FC = () => {
  const f = useCurrentFrame();
  const line = interpolate(f, [14, 44], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: ease,
  });
  return (
    <AbsoluteFill>
      <Background />
      <AbsoluteFill
        style={{
          justifyContent: "center",
          alignItems: "center",
          fontFamily: theme.font,
          textAlign: "center",
        }}
      >
        <Reveal delay={4}>
          <div
            style={{
              color: theme.text,
              fontSize: 112,
              fontWeight: 700,
              letterSpacing: -3,
            }}
          >
            Sam Woods
          </div>
        </Reveal>
        <Reveal delay={12}>
          <div
            style={{
              color: theme.muted,
              fontSize: 30,
              fontWeight: 500,
              marginTop: 18,
            }}
          >
            BBA, General Management · Mount Royal University
          </div>
        </Reveal>
        <div
          style={{
            width: 120 * line,
            height: 4,
            borderRadius: 4,
            background: theme.accent,
            margin: "48px 0",
          }}
        />
        <Reveal delay={30}>
          <div style={{ color: theme.text, fontSize: 36, fontWeight: 500 }}>
            samwoods163@gmail.com
          </div>
        </Reveal>
        <Reveal delay={38}>
          <div
            style={{
              color: theme.text,
              fontSize: 36,
              fontWeight: 500,
              marginTop: 18,
            }}
          >
            linkedin.com/in/sam-woods-78a896313
          </div>
        </Reveal>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};

/* ─ Timeline ───────────────────────────────────────────────────────── */
export const SCENES: [React.FC, number][] = [
  [Opening, 210],
  [ChequemateTitle, 165],
  [LeftUntilPayday, 240],
  [Budgets, 390],
  [Chat, 270],
  [Agents, 270],
  [ReelMatchTitle, 150],
  [Similar, 165],
  [Ask, 165],
  [WhyItMatters, 240],
  [EndCard, 255],
];

export const TOTAL =
  SCENES.reduce((a, [, d]) => a + d, 0) - (SCENES.length - 1) * TRANSITION;

export const Portfolio: React.FC = () => (
  <AbsoluteFill style={{ background: theme.bg }}>
    <TransitionSeries>
      {SCENES.flatMap(([Scene, dur], i) => {
        const items = [
          <TransitionSeries.Sequence key={`s${i}`} durationInFrames={dur}>
            <Scene />
          </TransitionSeries.Sequence>,
        ];
        if (i < SCENES.length - 1)
          items.push(
            <TransitionSeries.Transition
              key={`t${i}`}
              presentation={fade()}
              timing={linearTiming({ durationInFrames: TRANSITION })}
            />
          );
        return items;
      })}
    </TransitionSeries>
  </AbsoluteFill>
);
