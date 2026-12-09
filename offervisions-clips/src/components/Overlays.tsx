import React from "react";
import { interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import { FADE_FRAMES, HOOK_SECONDS, SAFE, SANS } from "../brand";

const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;

// Hook text is on screen from frame 0, so it is also the thumbnail.
// It hands its spot to the chapter tag: hook out, then tag in.
export const Hook: React.FC<{
  readonly text: string;
  readonly top: number;
  readonly style: React.CSSProperties;
}> = ({ text, top, style }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const out = HOOK_SECONDS * fps;
  const opacity = interpolate(frame, [out - FADE_FRAMES, out], [1, 0], clamp);
  if (opacity === 0) return null;
  return (
    <div
      style={{
        position: "absolute",
        top,
        left: SAFE.side,
        right: SAFE.side,
        textAlign: "center",
        opacity,
        textWrap: "balance",
        ...style,
      }}
    >
      {text}
    </div>
  );
};

export const ChapterTag: React.FC<{
  readonly chapter: number;
  readonly title: string;
  readonly top: number;
  readonly color: string;
  readonly accent: string;
  readonly series?: string;
}> = ({ chapter, title, top, color, accent, series }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  // Two different texts in one spot look broken mid-crossfade, so the tag
  // waits until the hook is gone, then fades in.
  const start = HOOK_SECONDS * fps;
  const opacity = interpolate(frame, [start, start + 10], [0, 1], clamp);
  return (
    <div
      style={{
        position: "absolute",
        top,
        left: SAFE.side,
        right: SAFE.side,
        textAlign: "center",
        fontFamily: SANS,
        fontSize: 24,
        fontWeight: 600,
        letterSpacing: "0.14em",
        textTransform: "uppercase",
        color,
        opacity,
      }}
    >
      <span style={{ color: accent }}>
        {series ?? (chapter === 0 ? "Intro" : `Chapter ${chapter}`)}
      </span>
      <span style={{ opacity: 0.5 }}>{"  ·  "}</span>
      {title}
    </div>
  );
};

// Speaker, event and year: always on screen while the speech plays.
export const Credit: React.FC<{
  readonly speaker: string;
  readonly event: string;
  readonly year: number;
  readonly color: string;
  readonly top?: number;
  readonly lowercase?: boolean;
}> = ({ speaker, event, year, color, top, lowercase }) => {
  return (
    <div
      style={{
        position: "absolute",
        left: SAFE.side,
        right: SAFE.side,
        ...(top === undefined ? { bottom: SAFE.bottom + 20 } : { top }),
        textAlign: "center",
        fontFamily: SANS,
        fontSize: 22,
        lineHeight: 1.45,
        letterSpacing: lowercase ? "0.02em" : "0.12em",
        textTransform: lowercase ? "lowercase" : "uppercase",
        color,
        opacity: 0.78,
      }}
    >
      <div style={{ fontWeight: lowercase ? 400 : 700 }}>{speaker}</div>
      <div style={{ fontWeight: lowercase ? 300 : 400 }}>
        {event} {year}
      </div>
    </div>
  );
};
