import type { TikTokPage } from "@remotion/captions";
import React from "react";
import { interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import { EASE_OUT, SAFE, SANS, SANS_ITALIC, SERIF } from "../brand";
import { activePage, isKeyword } from "../captions";

const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;

const usePage = (pages: TikTokPage[]) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const ms = (frame / fps) * 1000;
  const page = activePage(pages, ms);
  // Frames since this page appeared, for its entrance.
  const age = page ? frame - Math.round((page.startMs / 1000) * fps) : 0;
  return { page, age, ms, fps };
};

const Box: React.FC<{
  top: number;
  children: React.ReactNode;
  style?: React.CSSProperties;
}> = ({ top, children, style }) => (
  <div
    style={{
      position: "absolute",
      top,
      left: SAFE.side,
      right: SAFE.side,
      transform: "translateY(-50%)",
      display: "flex",
      flexWrap: "wrap",
      justifyContent: "center",
      alignItems: "baseline",
      textAlign: "center",
      ...style,
    }}
  >
    {children}
  </div>
);

// Look A and E: one short phrase at a time, small and quiet.
export const PhraseCaptions: React.FC<{
  readonly pages: TikTokPage[];
  readonly top: number;
  readonly style: React.CSSProperties;
  readonly lowercase?: boolean;
}> = ({ pages, top, style, lowercase }) => {
  const { page, age } = usePage(pages);
  if (!page) return null;
  const t = interpolate(age, [0, 6], [0, 1], { ...clamp, easing: EASE_OUT });
  return (
    <Box
      top={top}
      style={{ opacity: t, translate: `0 ${(1 - t) * 8}px`, ...style }}
    >
      <span style={{ textWrap: "balance", maxWidth: 820 }}>
        {lowercase ? page.text.trim().toLowerCase() : page.text.trim()}
      </span>
    </Box>
  );
};

// Look B: one to three big bold words; the keyword turns italic in the Part color.
export const BigWords: React.FC<{
  readonly pages: TikTokPage[];
  readonly top: number;
  readonly keyword: string;
  readonly accent: string;
}> = ({ pages, top, keyword, accent }) => {
  const { page, age } = usePage(pages);
  if (!page) return null;
  const t = interpolate(age, [0, 5], [0, 1], { ...clamp, easing: EASE_OUT });
  return (
    <Box
      top={top}
      style={{
        opacity: t,
        scale: String(0.94 + 0.06 * t),
        fontFamily: SANS,
        fontSize: 104,
        fontWeight: 800,
        letterSpacing: "-0.035em",
        lineHeight: 1.02,
        color: "#fff",
        textShadow: "0 4px 30px rgba(0,0,0,0.45)",
        columnGap: "0.24em",
      }}
    >
      {page.tokens.map((tok, i) => {
        const key = isKeyword(tok.text, keyword);
        return (
          <span
            key={i}
            style={
              key
                ? {
                    fontFamily: SANS_ITALIC,
                    fontStyle: "italic",
                    color: accent,
                  }
                : undefined
            }
          >
            {tok.text.trim()}
          </span>
        );
      })}
    </Box>
  );
};

// Look C: heavy words stacked 2 to 4 lines, each landing on its own syllable.
export const StackedWords: React.FC<{
  readonly pages: TikTokPage[];
  readonly top: number;
  readonly keyword: string;
  readonly accent: string;
}> = ({ pages, top, keyword, accent }) => {
  const { page, ms, fps } = usePage(pages);
  if (!page) return null;

  // Two short words share a line; long words get their own.
  const lines: (typeof page.tokens)[] = [];
  for (const tok of page.tokens) {
    const last = lines[lines.length - 1];
    const len = last ? last.map((x) => x.text.trim()).join(" ").length : 0;
    if (last && last.length < 2 && len + tok.text.trim().length < 11)
      last.push(tok);
    else lines.push([tok]);
  }

  return (
    <Box
      top={top}
      style={{
        flexDirection: "column",
        alignItems: "center",
        fontFamily: SANS,
        fontSize: 128,
        fontWeight: 900,
        letterSpacing: "-0.02em",
        lineHeight: 0.96,
        textTransform: "uppercase",
        color: "#fff",
        textShadow: "0 6px 34px rgba(0,0,0,0.5)",
      }}
    >
      {lines.map((line, li) => (
        <div key={li} style={{ display: "flex", columnGap: "0.22em" }}>
          {line.map((tok, i) => {
            const age = ((ms - tok.fromMs) / 1000) * fps;
            const t = interpolate(age, [0, 4], [0, 1], {
              ...clamp,
              easing: EASE_OUT,
            });
            return (
              <span
                key={i}
                style={{
                  opacity: t,
                  scale: String(0.86 + 0.14 * t),
                  color: isKeyword(tok.text, keyword) ? accent : undefined,
                  display: "inline-block",
                }}
              >
                {tok.text.trim()}
              </span>
            );
          })}
        </div>
      ))}
    </Box>
  );
};

// Look D: clean sans phrase with the keyword set in a large serif italic.
export const EditorialWords: React.FC<{
  readonly pages: TikTokPage[];
  readonly top: number;
  readonly keyword: string;
  readonly accent: string;
}> = ({ pages, top, keyword, accent }) => {
  const { page, age } = usePage(pages);
  if (!page) return null;
  const t = interpolate(age, [0, 6], [0, 1], { ...clamp, easing: EASE_OUT });
  return (
    <Box
      top={top}
      style={{
        opacity: t,
        translate: `0 ${(1 - t) * 10}px`,
        fontFamily: SANS,
        fontSize: 64,
        fontWeight: 700,
        letterSpacing: "-0.025em",
        lineHeight: 1.08,
        color: "#fff",
        textShadow: "0 4px 26px rgba(0,0,0,0.45)",
        columnGap: "0.24em",
        padding: "0 40px",
      }}
    >
      {page.tokens.map((tok, i) =>
        isKeyword(tok.text, keyword) ? (
          <span
            key={i}
            style={{
              fontFamily: SERIF,
              fontStyle: "italic",
              fontWeight: 400,
              fontSize: 118,
              letterSpacing: "-0.01em",
              color: accent,
            }}
          >
            {tok.text.trim()}
          </span>
        ) : (
          <span key={i}>{tok.text.trim()}</span>
        ),
      )}
    </Box>
  );
};
