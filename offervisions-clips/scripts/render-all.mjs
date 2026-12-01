// Renders every chapter whose speech file is in public/speeches/ to out/<id>.mp4.
//   npm run render-all             all ready chapters
//   npm run render-all -- 03 07    only ids starting with these prefixes
import { execFileSync } from "node:child_process";
import { existsSync, readdirSync } from "node:fs";

const prefixes = process.argv.slice(2);
const ready = readdirSync("public/speeches")
  .filter((f) => /\.(mp4|mov)$/i.test(f))
  .map((f) => f.replace(/\.(mp4|mov)$/i, ""))
  .filter((id) => prefixes.length === 0 || prefixes.some((p) => id.startsWith(p)))
  .sort();

if (ready.length === 0) console.log("No speech files in public/speeches yet.");
for (const id of ready) {
  if (!existsSync(`public/captions/${id}.json`)) {
    console.log(`! ${id}: no transcript yet, captions will be the stand-in text. Run npm run transcribe first.`);
  }
  console.log(`Rendering ${id}...`);
  execFileSync("npx", ["remotion", "render", id, `out/${id}.mp4`, "--crf=18"], { stdio: "inherit" });
}
