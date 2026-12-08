// Builds the posting sheet: date, file, and the caption text for every clip.
//   npm run post-sheet  ->  posts/post-sheet.csv and posts/post-sheet.md
// Chapter clips get a posting date (Day +2 after the episode, Day +4 as backup).
// Viral Voices reels have no fixed date: post them between chapter clips.
import { mkdirSync, writeFileSync } from "node:fs";
import { CHAPTERS } from "../src/chapters.ts";
import { REELS } from "../src/reels.ts";

const WELLBEING =
  "If you're struggling, you're not alone. Call or text 988 (Suicide & Crisis Lifeline) any time.";
const CTA = "Listen on Spotify, link in bio 🎧 Live Mondays 11 AM on Big Bang Radio.";
const SLOGAN = "Be open. Be visionary.";

const addDays = (iso, n) => {
  const d = new Date(`${iso}T12:00:00Z`);
  d.setUTCDate(d.getUTCDate() + n);
  return d.toISOString().slice(0, 10);
};
const cap = (s) => `${s.charAt(0).toUpperCase()}${s.slice(1)}`;
const chapterName = (c) =>
  c.chapter === 0 ? `the Introduction (${c.title})` : `Chapter ${c.chapter}: ${c.title}`;

const caption = (c, linked) =>
  [
    cap(c.hook),
    linked
      ? `This is what ${chapterName(linked)} is about. ${CTA}`
      : `More on Offervisions. ${CTA}`,
    `🎤 ${c.speaker}, ${c.event} ${c.year}. Original video: ${c.channel}.`,
    ...(c.sensitive ? [WELLBEING] : []),
    SLOGAN,
  ].join("\n\n");

const rows = [
  ...CHAPTERS.map((c) => ({
    post: addDays(c.airDate, 2),
    alt: addDays(c.airDate, 4),
    episode: c.airDate,
    file: `out/${c.id}.mp4`,
    look: c.look,
    caption: caption(c, c),
  })),
  ...REELS.map((r) => {
    const linked = CHAPTERS.find((c) => c.chapter === r.relatedChapter);
    return {
      post: linked ? `around ${linked.airDate}` : "any time",
      alt: "",
      episode: linked ? linked.airDate : "",
      file: `out/${r.id}.mp4`,
      look: r.look,
      caption: caption(r, linked),
    };
  }),
];

mkdirSync("posts", { recursive: true });
const esc = (s) => `"${String(s).replace(/"/g, '""')}"`;
writeFileSync(
  "posts/post-sheet.csv",
  ["Post,Backup,Episode,File,Look,Caption"]
    .concat(rows.map((r) => [r.post, r.alt, r.episode, r.file, r.look, r.caption].map(esc).join(",")))
    .join("\n") + "\n",
);
writeFileSync(
  "posts/post-sheet.md",
  "# Offervisions clips: posting sheet\n\n" +
    rows
      .map(
        (r) =>
          `## ${r.post}${r.alt ? ` (backup ${r.alt})` : ""} · ${r.file} · Look ${r.look}\n\n${r.caption}\n`,
      )
      .join("\n"),
);
console.log(`Wrote ${rows.length} posts to posts/post-sheet.csv and posts/post-sheet.md`);
