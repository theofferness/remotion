import { Video } from "@remotion/media";
import React from "react";
import {
  AbsoluteFill,
  Img,
  interpolate,
  Sequence,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import type { Chapter } from "../chapters";
import { useSegmentLength } from "../segment";
import { FADE_FRAMES, SANS } from "../brand";

// Speech footage is 16:9 (all TED and conference recordings are).
const SRC_ASPECT = 16 / 9;

type Box = { readonly w: number; readonly h: number };

type Props = {
  readonly src: string | null;
  readonly trimBeforeS: number;
  readonly label: string;
  readonly box: Box;
  readonly muted?: boolean;
  readonly filter?: string;
  readonly tone?: "dark" | "light" | "warm";
  // Where the speaker usually stands, 0 = left edge, 1 = right edge.
  readonly focusX?: number;
  readonly zooms?: Chapter["zooms"];
  readonly stills?: Chapter["stills"];
  readonly stillPrefix?: string;
  // Extra framing for collage tiles: scale on top of the current framing, and a
  // vertical nudge (fraction of the frame).
  readonly view?: { scale: number; dy: number };
  // Source picture shape (width / height).
  readonly aspect?: number;
  readonly broll?: Chapter["broll"];
};

// Places a 16:9 picture in the box, scaled by z and centred on (x, y) of the
// source frame, without ever showing an empty edge.
const place = (
  box: Box,
  z: number,
  x: number,
  y: number,
  aspect: number = SRC_ASPECT,
) => {
  const fitW = box.w / box.h > aspect ? box.w : box.h * aspect;
  const w = fitW * z;
  const h = (fitW / aspect) * z;
  const left = Math.min(0, Math.max(box.w - w, box.w / 2 - x * w));
  const top = Math.min(0, Math.max(box.h - h, box.h / 2 - y * h));
  return { position: "absolute" as const, left, top, width: w, height: h };
};

// The speech itself, or a clearly marked stand-in while the file isn't uploaded yet.
// The picture always shows the moment the words are spoken: wide shots get a
// punch-in (zoom on the live footage), never a shot from another moment.
export const Footage: React.FC<Props> = ({
  src,
  trimBeforeS,
  label,
  box,
  muted = false,
  filter,
  tone = "dark",
  focusX = 0.5,
  zooms = [],
  stills = [],
  stillPrefix,
  view = { scale: 1, dy: 0 },
  aspect = SRC_ASPECT,
  broll = [],
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const durationInFrames = useSegmentLength();

  if (src === null) {
    return <Placeholder label={label} tone={tone} filter={filter} />;
  }

  const t = frame / fps;
  const zoom = zooms.find((z) => t >= z.at && t < z.at + z.duration);
  const z = (zoom ? zoom.scale : 1) * view.scale;
  const x = zoom ? zoom.x : focusX;
  const y = (zoom ? zoom.y : 0.5) + view.dy;

  return (
    <AbsoluteFill style={{ overflow: "hidden" }}>
      <Video
        src={src}
        trimBefore={Math.round(trimBeforeS * fps)}
        muted={muted}
        objectFit="fill"
        volume={(f) =>
          interpolate(
            f,
            [durationInFrames - FADE_FRAMES, durationInFrames],
            [1, 0],
            {
              extrapolateLeft: "clamp",
              extrapolateRight: "clamp",
            },
          )
        }
        style={{ ...place(box, z, x, y, aspect), filter }}
      />
      {/* Stock footage under the voice (no speaker on screen, so nothing to sync). */}
      {broll.map((b, i) => (
        <Sequence
          key={`b${i}`}
          name={`B-roll ${i + 1}`}
          from={Math.round(b.at * fps)}
          durationInFrames={Math.round(b.duration * fps)}
        >
          <Video
            src={staticFile(`broll/${b.file}`)}
            trimBefore={Math.round((b.from ?? 1) * fps)}
            muted
            objectFit="fill"
            style={{ ...place(box, 1, 0.5, 0.5, SRC_ASPECT), filter }}
          />
        </Sequence>
      ))}
      {/* Stills cover slides (no speaker on camera): a frozen frame with a slow push-in. */}
      {stillPrefix
        ? stills.map((s, i) => (
            <Sequence
              key={i}
              name={`Still ${i + 1}`}
              from={Math.round(s.at * fps)}
              durationInFrames={Math.round(s.duration * fps)}
            >
              <Still
                src={staticFile(`stills/${stillPrefix}-${s.from}.jpg`)}
                box={box}
                x={s.x}
                scale={view.scale}
                aspect={aspect}
                filter={filter}
              />
            </Sequence>
          ))
        : null}
    </AbsoluteFill>
  );
};

const Still: React.FC<{
  src: string;
  box: Box;
  x: number;
  scale: number;
  aspect: number;
  filter?: string;
}> = ({ src, box, x, scale, aspect, filter }) => {
  const frame = useCurrentFrame();
  const len = useVideoConfig().durationInFrames;
  const push = interpolate(frame, [0, len], [1, 1.06]);
  return (
    <Img
      src={src}
      style={{ ...place(box, scale * push, x, 0.45, aspect), filter }}
    />
  );
};

const TONES = {
  dark: ["#2a2a2a", "#0c0c0c", "rgba(255,255,255,0.32)"],
  light: ["#d9d6cf", "#b9b5ad", "rgba(0,0,0,0.35)"],
  warm: ["#c98a52", "#5a2f2a", "rgba(255,240,225,0.5)"],
} as const;

const Placeholder: React.FC<{
  label: string;
  tone: keyof typeof TONES;
  filter?: string;
}> = ({ label, tone, filter }) => {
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
