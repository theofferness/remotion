// Transcribes speech files into word-timed captions for the clips.
//   npm run transcribe                 every speech without a transcript yet
//   npm run transcribe -- 00-intro     one chapter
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
import { existsSync, mkdirSync, readdirSync, writeFileSync } from "node:fs";
import path from "node:path";

const WHISPER_DIR = path.resolve("whisper");
const VERSION = "1.7.6";
// Good accuracy on speeches. WHISPER_MODEL=small.en npm run transcribe for speed.
const MODEL = process.env.WHISPER_MODEL ?? "medium.en";

const speechesDir = path.resolve("public/speeches");
const captionsDir = path.resolve("public/captions");
mkdirSync(captionsDir, { recursive: true });

const only = process.argv[2];
const ids = readdirSync(speechesDir)
  .filter((f) => /\.(mp4|mov)$/i.test(f))
  .map((f) => ({ id: f.replace(/\.(mp4|mov)$/i, ""), file: path.join(speechesDir, f) }))
  .filter(({ id }) => (only ? id === only : !existsSync(path.join(captionsDir, `${id}.json`))));

if (ids.length === 0) {
  console.log("Nothing to transcribe. Put speeches in public/speeches/<id>.mp4");
  process.exit(0);
}

await installWhisperCpp({ to: WHISPER_DIR, version: VERSION });
await downloadWhisperModel({ folder: WHISPER_DIR, model: MODEL });

for (const { id, file } of ids) {
  console.log(`Transcribing ${id}...`);
  const wav = path.join(WHISPER_DIR, `${id}.wav`);
  // whisper.cpp wants 16 kHz mono WAV. Uses the ffmpeg that ships with Remotion.
  execFileSync("npx", ["remotion", "ffmpeg", "-y", "-i", file, "-ar", "16000", "-ac", "1", wav], {
    stdio: "ignore",
  });
  const output = await transcribe({
    inputPath: wav,
    whisperPath: WHISPER_DIR,
    whisperCppVersion: VERSION,
    model: MODEL,
    tokenLevelTimestamps: true,
    splitOnWord: true,
  });
  const { captions } = toCaptions({ whisperCppOutput: output });
  writeFileSync(path.join(captionsDir, `${id}.json`), JSON.stringify(captions, null, 1));
  console.log(`  -> public/captions/${id}.json (${captions.length} words)`);
}
