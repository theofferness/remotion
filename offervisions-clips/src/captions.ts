import type { Caption } from "@remotion/captions";
import { createTikTokStyleCaptions, type TikTokPage } from "@remotion/captions";

// Stand-in word timings, used only until a real transcript exists for a clip.
// Spreads the words at a natural speaking pace (~2.5 words/s) from 0.3s on.
export const sampleCaptions = (text: string, speechMs: number): Caption[] => {
  const words = text.split(/\s+/).filter(Boolean);
  const startMs = 300;
  const spanMs = Math.min(speechMs - 1200, (words.length / 2.5) * 1000);
  const per = spanMs / Math.max(1, words.length);
  return words.map((w, i) => ({
    text: (i === 0 ? "" : " ") + w,
    startMs: Math.round(startMs + i * per),
    endMs: Math.round(startMs + (i + 1) * per),
    timestampMs: null,
    confidence: null,
  }));
};

// Real transcripts cover the whole speech file. Keep the cut window and
// shift it so 0 = the first frame of the clip.
export const windowCaptions = (
  all: Caption[],
  clipStartS: number,
  clipEndS: number,
): Caption[] => {
  const a = clipStartS * 1000;
  const b = clipEndS * 1000;
  return all
    .filter((c) => c.endMs > a && c.startMs < b)
    .map((c) => ({ ...c, startMs: c.startMs - a, endMs: c.endMs - a }));
};

// How long each look keeps words together on screen.
export const pagesFor = (captions: Caption[], combineMs: number): TikTokPage[] =>
  createTikTokStyleCaptions({ captions, combineTokensWithinMilliseconds: combineMs })
    .pages;

export const clean = (s: string) =>
  s.toLowerCase().replace(/[^a-z0-9'’-]/g, "").replace(/’/g, "'");

export const isKeyword = (token: string, keyword: string) => {
  const t = clean(token);
  const k = clean(keyword);
  return t.length > 0 && (t === k || t.startsWith(k));
};

export const activePage = (pages: TikTokPage[], ms: number) => {
  for (let i = pages.length - 1; i >= 0; i--) {
    const p = pages[i];
    if (ms >= p.startMs) {
      // Hold the last page a little after the voice stops, never forever.
      const end = p.startMs + p.durationMs;
      const next = pages[i + 1]?.startMs ?? Infinity;
      if (ms < Math.min(next, end + 600)) return p;
      return null;
    }
  }
  return null;
};
