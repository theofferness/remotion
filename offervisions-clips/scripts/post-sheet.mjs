// Builds the posting sheet: date, file, and the caption text for every clip.
//   npm run post-sheet  ->  posts/post-sheet.csv and posts/post-sheet.md
import { mkdirSync, writeFileSync } from "node:fs";
import { CHAPTERS } from "../src/chapters.ts";

const WELLBEING =
  "If you're struggling, you're not alone. Call or text 988 (Suicide & Crisis Lifeline) any time.";

const addDays = (iso, n) => {
  const d = new Date(`${iso}T12:00:00Z`);
  d.setUTCDate(d.getUTCDate() + n);
  return d.toISOString().slice(0, 10);
};
const part = (n) => (n <= 6 ? 1 : n <= 12 ? 2 : n <= 18 ? 3 : 4);

const rows = CHAPTERS.map((c) => {
  const label = c.chapter === 0 ? "Intro" : `Part ${part(c.chapter)}, Chapter ${c.chapter}`;
  const caption = [
    `${c.hook.charAt(0).toUpperCase()}${c.hook.slice(1)}`,
    `${label}: ${c.title}. Full episode Mondays 11 AM on Big Bang Radio.`,
    `Speech: ${c.speaker}, ${c.event} ${c.year}. Original video: ${c.channel}.`,
    ...(c.sensitive ? [WELLBEING] : []),
  ].join("\n\n");
  return {
    post: addDays(c.airDate, 2),
    alt: addDays(c.airDate, 4),
    episode: c.airDate,
    file: `out/${c.id}.mp4`,
    look: c.look,
    caption,
  };
});

mkdirSync("posts", { recursive: true });
const esc = (s) => `"${String(s).replace(/"/g, '""')}"`;
writeFileSync(
  "posts/post-sheet.csv",
  ["Post (Day +2),Backup (Day +4),Episode,File,Look,Caption"]
    .concat(rows.map((r) => [r.post, r.alt, r.episode, r.file, r.look, r.caption].map(esc).join(",")))
    .join("\n") + "\n",
);
writeFileSync(
  "posts/post-sheet.md",
  "# Offervisions speech clips: posting sheet\n\n" +
    rows
      .map(
        (r) =>
          `## ${r.post} (backup ${r.alt}) · ${r.file} · Look ${r.look}\n\nEpisode ${r.episode}\n\n${r.caption}\n`,
      )
      .join("\n"),
);
console.log(`Wrote ${rows.length} posts to posts/post-sheet.csv and posts/post-sheet.md`);
