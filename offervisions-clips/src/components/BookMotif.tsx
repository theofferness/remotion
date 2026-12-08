import React from "react";
import { interpolate, useCurrentFrame } from "remotion";
import { EASE_OUT } from "../brand";
import { useSegmentLength } from "../segment";

const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;

// Thin-line open book in the season color. It opens as the clip starts and
// closes as the speech ends, the same motif as the talking-head reels.
// One element, one motion: the pages unfold from the spine.
export const BookMotif: React.FC<{
  readonly color: string;
  readonly left: number;
  readonly top: number;
  readonly width?: number;
}> = ({ color, left, top, width = 170 }) => {
  const frame = useCurrentFrame();
  const len = useSegmentLength();
  const open = interpolate(frame, [4, 26], [0, 1], {
    ...clamp,
    easing: EASE_OUT,
  });
  const close = interpolate(frame, [len - 22, len - 6], [1, 0], {
    ...clamp,
    easing: EASE_OUT,
  });
  const t = Math.min(open, close);
  // Spine line draws first, pages follow it outward.
  const spine =
    interpolate(frame, [0, 10], [0, 1], clamp) * (close > 0 ? 1 : 0);
  const h = width * 0.62;
  const page = (side: 1 | -1) =>
    `M ${width / 2} ${h * 0.92}
     C ${width / 2 - side * width * 0.16} ${h * 0.8}, ${width / 2 - side * width * 0.36} ${h * 0.8}, ${width / 2 - side * width * 0.48} ${h * 0.86}
     L ${width / 2 - side * width * 0.48} ${h * 0.14}
     C ${width / 2 - side * width * 0.36} ${h * 0.08}, ${width / 2 - side * width * 0.16} ${h * 0.08}, ${width / 2} ${h * 0.2}`;
  return (
    <svg
      width={width}
      height={h}
      viewBox={`0 0 ${width} ${h}`}
      style={{ position: "absolute", left, top, overflow: "visible" }}
    >
      <g
        fill="none"
        stroke={color}
        strokeWidth={3}
        strokeLinecap="round"
        strokeLinejoin="round"
        style={{ filter: "drop-shadow(0 2px 8px rgba(0,0,0,0.45))" }}
      >
        <line
          x1={width / 2}
          y1={h * 0.2}
          x2={width / 2}
          y2={h * 0.92}
          opacity={spine}
        />
        {[1, -1].map((side) => (
          <path
            key={side}
            d={page(side as 1 | -1)}
            opacity={t > 0.02 ? 1 : 0}
            style={{
              transformOrigin: `${width / 2}px ${h / 2}px`,
              transform: `scaleX(${t})`,
            }}
          />
        ))}
      </g>
    </svg>
  );
};
