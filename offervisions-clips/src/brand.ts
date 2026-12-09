import { loadFont } from "@remotion/fonts";
import { Easing, staticFile } from "remotion";

// Fonts are bundled in public/fonts (variable files), so renders never depend
// on a network fetch. Inter Tight for captions, Instrument Serif for look D.
// Swap the files and names here if you pick different fonts.
export const SANS = "Inter Tight";
export const SANS_ITALIC = "Inter Tight";
export const SERIF = "Instrument Serif";

const fonts = [
  { family: SANS, url: "fonts/InterTight.woff2", style: "normal" },
  { family: SANS, url: "fonts/InterTight-Italic.woff2", style: "italic" },
  { family: SERIF, url: "fonts/InstrumentSerif-Italic.woff2", style: "italic" },
] as const;
for (const f of fonts) {
  loadFont({
    family: f.family,
    url: staticFile(f.url),
    style: f.style,
    weight: f.family === SERIF ? "400" : "100 900",
    format: "woff2",
  });
}

export const WIDTH = 1080;
export const HEIGHT = 1920;
export const FPS = 30;

export const BLACK = "#000000";
export const WHITE = "#FFFFFF";
export const PAPER = "#FAFAF7"; // Look D background
export const INK = "#111111"; // Look D text

// Part colors: the only accent in the whole series.
// ASSUMPTION: 4 Parts of 6 chapters (one per quarter). Change here once confirmed.
export const PARTS: Record<number, { label: string; color: string }> = {
  1: { label: "Part 1", color: "#F2B33D" },
  2: { label: "Part 2", color: "#7CB7F2" },
  3: { label: "Part 3", color: "#F0806A" },
  4: { label: "Part 4", color: "#8FD3A0" },
};

export const partForChapter = (chapter: number): number => {
  if (chapter <= 6) return 1;
  if (chapter <= 12) return 2;
  if (chapter <= 18) return 3;
  return 4;
};

// Fixed segment lengths, in seconds.
export const HOOK_SECONDS = 2.6; // hook text sits over the opening of the speech
export const COMMENTARY_SECONDS = 3.6;
export const END_CARD_SECONDS = 3.6;
export const FADE_FRAMES = 8;

// One easing family for the whole series: a strong ease-out.
export const EASE_OUT = Easing.bezier(0.16, 1, 0.3, 1);

// TikTok / Reels / Shorts UI covers the bottom ~22% and the right edge.
export const SAFE = { top: 220, bottom: 440, side: 90 };

export const SHOW_LINE = "Live Mondays 11 AM, Big Bang Radio";
export const SUBTITLE = "A year of growth, one chapter at a time";
export const CTA_LINE = "Listen on Spotify \u00b7 link in bio";
export const SLOGAN = "Be open. Be visionary.";
export const WELLBEING_LINE = "If you're struggling, call or text 988.";
