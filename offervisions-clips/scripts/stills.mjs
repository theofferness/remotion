// Extracts the still frames listed under `stills` in src/chapters.ts
// to public/stills/<id>-<from>.jpg (skips ones that already exist).
//   npm run stills
import { execFileSync } from "node:child_process";
import { existsSync, mkdirSync } from "node:fs";
import { CHAPTERS } from "../src/chapters.ts";

mkdirSync("public/stills", { recursive: true });
for (const c of CHAPTERS) {
  for (const s of c.stills ?? []) {
    const out = `public/stills/${c.id}-${s.from}.jpg`;
    const src = `public/speeches/${c.id}.mp4`;
    if (existsSync(out) || !existsSync(src)) continue;
    execFileSync("npx", ["remotion", "ffmpeg", "-y", "-ss", String(s.from), "-i", src, "-frames:v", "1", "-q:v", "2", out], { stdio: "ignore" });
    console.log(`  -> ${out}`);
  }
}
