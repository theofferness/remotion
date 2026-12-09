import type { Caption } from "@remotion/captions";
import type { TikTokPage } from "@remotion/captions";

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
  // A word belongs to the clip if it starts inside the cut (small tolerance for
  // a word whose first sound sits right on the cut point).
  return (
    all
      .filter((c) => c.startMs >= a - 120 && c.startMs < b)
      // Drop stage notes such as "(Laughter)" and "(Applause)".
      .filter((c) => !/^\s*[([].*[)\]]\s*$/.test(c.text))
      .map((c) => ({ ...c, startMs: c.startMs - a, endMs: c.endMs - a }))
  );
};

// Groups words into on-screen phrases the way a person would cut them:
// break after punctuation, at a pause, or when the phrase gets too long.
export const phrasePages = (
  captions: Caption[],
  {
    maxMs,
    maxWords,
    minWords = 2,
  }: { maxMs: number; maxWords: number; minWords?: number },
): TikTokPage[] => {
  const pages: TikTokPage[] = [];
  let cur: Caption[] = [];
  const flush = () => {
    if (cur.length === 0) return;
    const first = cur[0];
    const last = cur[cur.length - 1];
    pages.push({
      text: cur.map((c) => c.text).join(""),
      startMs: first.startMs,
      durationMs: last.endMs - first.startMs,
      tokens: cur.map((c) => ({
        text: c.text,
        fromMs: c.startMs,
        toMs: c.endMs,
      })),
    });
    cur = [];
  };
  captions.forEach((c, i) => {
    cur.push(c);
    const next = captions[i + 1];
    const punct = /[,.?!;:—]["”']?$/.test(c.text.trim());
    const pause = next ? next.startMs - c.endMs > 250 : true;
    const long = c.endMs - cur[0].startMs >= maxMs || cur.length >= maxWords;
    if (
      ((punct || pause) && cur.length >= minWords) ||
      long ||
      (punct && pause)
    )
      flush();
  });
  flush();
  return pages;
};

export const clean = (s: string) =>
  s
    .toLowerCase()
    .replace(/[^a-z0-9'’-]/g, "")
    .replace(/’/g, "'");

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
