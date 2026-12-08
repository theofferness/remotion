import React from "react";
import { AbsoluteFill, Img, interpolate, useCurrentFrame } from "remotion";
import { useSegmentLength } from "../segment";
import {
  BLACK,
  EASE_OUT,
  FADE_FRAMES,
  INK,
  PAPER,
  SANS,
  SAFE,
  SHOW_LINE,
  SUBTITLE,
  CTA_LINE,
  WELLBEING_LINE,
  WHITE,
} from "../brand";

const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;

const rise = (frame: number, start: number, dur: number, dist: number) => {
  const t = interpolate(frame, [start, start + dur], [0, 1], {
    ...clamp,
    easing: EASE_OUT,
  });
  return { opacity: t, translate: `0 ${(1 - t) * dist}px` };
};

// Lucie's one line, connecting the speech to the chapter.
// Label and line enter as one beat, then leave together before the end card.
export const Commentary: React.FC<{
  readonly text: string;
  readonly label: string;
  readonly accent: string;
  readonly light: boolean;
}> = ({ text, label, accent, light }) => {
  const frame = useCurrentFrame();
  const durationInFrames = useSegmentLength();
  const out = interpolate(
    frame,
    [durationInFrames - FADE_FRAMES, durationInFrames],
    [1, 0],
    clamp,
  );
  const enter = rise(frame, 2, 16, 14);
  return (
    <AbsoluteFill
      style={{
        backgroundColor: light ? PAPER : BLACK,
        alignItems: "center",
        justifyContent: "center",
        padding: `0 ${SAFE.side + 20}px`,
      }}
    >
      <div
        style={{
          ...enter,
          opacity: enter.opacity * out,
          textAlign: "center",
          marginTop: -80,
        }}
      >
        <div
          style={{
            fontFamily: SANS,
            fontSize: 24,
            fontWeight: 600,
            letterSpacing: "0.14em",
            textTransform: "uppercase",
            color: light ? INK : accent,
            marginBottom: 36,
          }}
        >
          {label}
        </div>
        <div
          style={{
            fontFamily: SANS,
            fontSize: 62,
            fontWeight: 600,
            letterSpacing: "-0.025em",
            lineHeight: 1.15,
            color: light ? INK : WHITE,
            textWrap: "balance",
          }}
        >
          {text}
        </div>
      </div>
    </AbsoluteFill>
  );
};

// Always black with the white logo, so every clip in the feed ends the same way.
// Logo and subtitle are one lockup; the chapter and the call to action follow.
export const EndCard: React.FC<{
  readonly chapterLine: string | null;
  readonly accent: string;
  readonly sensitive: boolean;
  readonly logoSrc: string | null;
}> = ({ chapterLine, accent, sensitive, logoSrc }) => {
  const frame = useCurrentFrame();
  const logoT = interpolate(frame, [0, 18], [0, 1], {
    ...clamp,
    easing: EASE_OUT,
  });
  const fade = (start: number, to = 1) =>
    interpolate(frame, [start, start + 14], [0, to], clamp);
  return (
    <AbsoluteFill
      style={{
        backgroundColor: BLACK,
        alignItems: "center",
        justifyContent: "center",
      }}
    >
      <div style={{ textAlign: "center", marginTop: -120, padding: "0 90px" }}>
        <div style={{ opacity: logoT, scale: String(0.96 + 0.04 * logoT) }}>
          {logoSrc ? (
            <Img src={logoSrc} style={{ width: 520, height: "auto" }} />
          ) : (
            <div
              style={{
                fontFamily: SANS,
                fontSize: 76,
                fontWeight: 800,
                letterSpacing: "0.16em",
                color: WHITE,
                marginRight: "-0.16em",
              }}
            >
              OFFERVISIONS
            </div>
          )}
        </div>
        <div
          style={{
            opacity: fade(4, 0.75),
            marginTop: 18,
            fontFamily: SANS,
            fontSize: 28,
            fontWeight: 400,
            letterSpacing: "0.01em",
            color: WHITE,
          }}
        >
          {SUBTITLE}
        </div>
        {chapterLine ? (
          <div
            style={{
              ...rise(frame, 7, 16, 8),
              marginTop: 64,
              fontFamily: SANS,
              fontSize: 42,
              fontWeight: 700,
              letterSpacing: "-0.01em",
              lineHeight: 1.15,
              color: accent,
              textWrap: "balance",
            }}
          >
            {chapterLine}
          </div>
        ) : null}
        <div
          style={{
            ...rise(frame, 11, 16, 6),
            marginTop: chapterLine ? 20 : 64,
            fontFamily: SANS,
            fontSize: 34,
            fontWeight: 600,
            color: WHITE,
          }}
        >
          {CTA_LINE}
        </div>
        <div
          style={{
            opacity: fade(14, 0.6),
            marginTop: 14,
            fontFamily: SANS,
            fontSize: 24,
            fontWeight: 400,
            color: WHITE,
          }}
        >
          {SHOW_LINE}
        </div>
        {sensitive ? (
          <div
            style={{
              opacity: fade(17, 0.7),
              marginTop: 56,
              fontFamily: SANS,
              fontSize: 24,
              fontWeight: 400,
              color: WHITE,
            }}
          >
            {WELLBEING_LINE}
          </div>
        ) : null}
      </div>
    </AbsoluteFill>
  );
};
