import { Video } from "@remotion/media";
import React from "react";
import { AbsoluteFill, interpolate, Sequence, useCurrentFrame, useVideoConfig } from "remotion";
import type { Chapter } from "../chapters";
import { useSegmentLength } from "../segment";
import { FADE_FRAMES, SANS } from "../brand";

type Props = {
  readonly src: string | null;
  readonly trimBeforeS: number;
  readonly label: string;
  readonly muted?: boolean;
  readonly filter?: string;
  readonly objectPosition?: string;
  readonly tone?: "dark" | "light" | "warm";
  readonly cutaways?: Chapter["cutaways"];
};

// The speech itself, or a clearly marked stand-in while the file isn't uploaded yet.
export const Footage: React.FC<Props> = ({
  src,
  trimBeforeS,
  label,
  muted = false,
  filter,
  objectPosition = "center",
  tone = "dark",
  cutaways = [],
}) => {
  const { fps } = useVideoConfig();
  const durationInFrames = useSegmentLength();

  if (src === null) {
    return <Placeholder label={label} tone={tone} filter={filter} />;
  }

  const style = { width: "100%", height: "100%", filter, objectPosition };
  return (
    <AbsoluteFill>
      <Video
        src={src}
        trimBefore={Math.round(trimBeforeS * fps)}
        muted={muted}
        objectFit="cover"
        volume={(f) =>
          interpolate(f, [durationInFrames - FADE_FRAMES, durationInFrames], [1, 0], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
          })
        }
        style={style}
      />
      {/* Picture-only inserts: the voice above keeps playing underneath. */}
      {cutaways.map((cut, i) => (
        <Sequence
          key={i}
          name={`Cutaway ${i + 1}`}
          from={Math.round(cut.at * fps)}
          durationInFrames={Math.round(cut.duration * fps)}
        >
          <Video
            src={src}
            trimBefore={Math.round(cut.from * fps)}
            muted
            objectFit="cover"
            style={{ ...style, objectPosition: cut.position ?? objectPosition }}
          />
        </Sequence>
      ))}
    </AbsoluteFill>
  );
};

const TONES = {
  dark: ["#2a2a2a", "#0c0c0c", "rgba(255,255,255,0.32)"],
  light: ["#d9d6cf", "#b9b5ad", "rgba(0,0,0,0.35)"],
  warm: ["#c98a52", "#5a2f2a", "rgba(255,240,225,0.5)"],
} as const;

const Placeholder: React.FC<{ label: string; tone: keyof typeof TONES; filter?: string }> = ({
  label,
  tone,
  filter,
}) => {
  const frame = useCurrentFrame();
  const [a, b, ink] = TONES[tone];
  // Slow drift so previews don't read as frozen.
  const x = 50 + Math.sin(frame / 90) * 18;
  const y = 40 + Math.cos(frame / 110) * 12;
  return (
    <AbsoluteFill
      style={{
        background: `radial-gradient(circle at ${x}% ${y}%, ${a} 0%, ${b} 75%)`,
        filter,
        alignItems: "flex-start",
        justifyContent: "flex-end",
        padding: 28,
      }}
    >
      <div
        style={{
          fontFamily: SANS,
          fontSize: 18,
          fontWeight: 600,
          letterSpacing: "0.2em",
          textTransform: "uppercase",
          color: ink,
          lineHeight: 1.6,
        }}
      >
        Placeholder: {label}
      </div>
    </AbsoluteFill>
  );
};
