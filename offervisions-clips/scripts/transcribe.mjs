// Transcribes speech files into word-timed captions for the clips.
//   npm run transcribe                 every speech without a transcript yet
//   npm run transcribe -- 00-intro     one chapter
//   npm run transcribe -- 00-intro --window 812 850
//        re-transcribes just that stretch (seconds) with the accurate model and
//        swaps it into the existing JSON. Use it on the cut you picked.
// Writes public/captions/<id>.json (Caption[] for the whole file). Fix any
// misheard word by editing that JSON; timings stay intact.
// First run downloads whisper.cpp and the model into ./whisper (one time).
import {
  downloadWhisperModel,
  installWhisperCpp,
  toCaptions,
  transcribe,
} from "@remotion/install-whisper-cpp";
import { execFileSync } from "node:child_process";
import { existsSync, mkdirSync, readdirSync, readFileSync, writeFileSync } from "node:fs";
import path from "node:path";

const WHISPER_DIR = path.resolve("whisper");
const VERSION = "1.7.6";
// Good accuracy on speeches. WHISPER_MODEL=small.en npm run transcribe for speed.
const MODEL = process.env.WHISPER_MODEL ?? "medium.en";

const speechesDir = path.resolve("public/speeches");
const captionsDir = path.resolve("public/captions");
mkdirSync(captionsDir, { recursive: true });

const only = process.argv[2];
const wi = process.argv.indexOf("--window");
const win = wi > 0 ? [Number(process.argv[wi + 1]), Number(process.argv[wi + 2])] : null;
const ids = readdirSync(speechesDir)
  .filter((f) => /\.(mp4|mov)$/i.test(f))
  .map((f) => ({ id: f.replace(/\.(mp4|mov)$/i, ""), file: path.join(speechesDir, f) }))
  .filter(({ id }) => (only ? id === only : !existsSync(path.join(captionsDir, `${id}.json`))));
const model = win ? process.env.WHISPER_MODEL ?? "medium.en" : MODEL;

if (ids.length === 0) {
  console.log("Nothing to transcribe. Put speeches in public/speeches/<id>.mp4");
  process.exit(0);
}

await installWhisperCpp({ to: WHISPER_DIR, version: VERSION });
await downloadWhisperModel({ folder: WHISPER_DIR, model });

for (const { id, file } of ids) {
  console.log(`Transcribing ${id}...`);
  const wav = path.join(WHISPER_DIR, `${id}.wav`);
  // whisper.cpp wants 16 kHz mono WAV. Uses the ffmpeg that ships with Remotion.
  const pad = 1.5;
  const from = win ? Math.max(0, win[0] - pad) : 0;
  const cut = win ? ["-ss", String(from), "-t", String(win[1] - win[0] + 2 * pad)] : [];
  execFileSync("npx", ["remotion", "ffmpeg", "-y", ...cut, "-i", file, "-ar", "16000", "-ac", "1", wav], {
    stdio: "ignore",
  });
  const output = await transcribe({
    inputPath: wav,
    whisperPath: WHISPER_DIR,
    whisperCppVersion: VERSION,
    model,
    tokenLevelTimestamps: true,
    splitOnWord: true,
  });
  let { captions } = toCaptions({ whisperCppOutput: output });
  const out = path.join(captionsDir, `${id}.json`);
  if (win) {
    const shift = Math.round(from * 1000);
    const a = win[0] * 1000;
    const b = win[1] * 1000;
    const fresh = captions
      .map((c) => ({
        ...c,
        startMs: c.startMs + shift,
        endMs: c.endMs + shift,
        timestampMs: c.timestampMs === null ? null : c.timestampMs + shift,
      }))
      .filter((c) => c.startMs >= a && c.startMs < b);
    const old = existsSync(out) ? JSON.parse(readFileSync(out, "utf8")) : [];
    captions = [
      ...old.filter((c) => c.startMs < a),
      ...fresh,
      ...old.filter((c) => c.startMs >= b),
    ];
  }
  writeFileSync(out, JSON.stringify(captions, null, 1));
  console.log(`  -> public/captions/${id}.json (${captions.length} words)`);
}
