# Offervisions speech clips 2027

Templates for the 25 speech clips in the "Speech Clips Plan 2027". Each chapter
is its own 1080×1920 composition. Its look, hook, commentary line, credit and
end card all come from `src/chapters.ts`.

## Clip structure

| Segment | Length | What's on screen |
| --- | --- | --- |
| Speech | `clipEnd - clipStart` (aim for 14–38 s) | The look's footage treatment and burned-in captions. The hook sits over the first 2.6 s (it's also the thumbnail), then hands its place to the chapter tag. Speaker, event and year stay on screen throughout. |
| Commentary | 3.6 s | Lucie's one line, with the chapter label |
| End card | 3 s | Logo, "Part X, Chapter Y" in the Part color, "Mondays 11 AM, Big Bang Radio", plus the 988 line on sensitive chapters |

Total length is 20–45 s. The speech audio fades out over the last 8 frames before the commentary.

## The five looks (`src/looks/Looks.tsx`)

- **A. Dark cinematic:** full-bleed B&W footage at 60% brightness with a vignette. One small phrase at a time.
- **B. Rounded card:** the speaker in a rounded card on black, with one to three big bold words. When the keyword is spoken, it turns italic and takes the Part color.
- **C. Stacked captions:** full-screen footage. Heavy uppercase words stacked 2 to 4 lines, each popping in on its own word timing. The keyword is in the Part color.
- **D. Clean editorial:** a white page with a rounded clip that opens into a 2×2 collage mid-clip. The keyword is set in a large serif italic.
- **E. Soft and warm:** a warm 16:9 band (b-roll if provided, otherwise the speech with a warm grade) and thin lowercase captions.

## Making a clip

1. **Get the speech.** TED and TEDx talks hosted on ted.com have official downloads (chapter 3 came from there). Other speeches come from the official channel.
2. **Add the speech.** Put the full speech at `public/speeches/<id>.mp4`. The id is the chapter id in `src/chapters.ts`, for example `00-intro.mp4`. Use a clean download from the official channel, never a re-upload with someone else's captions on it.
3. **Transcribe it.** Run `npm run transcribe`, which writes `public/captions/<id>.json` with timings for every word. The first run downloads whisper.cpp and the model into `./whisper`. Use that full transcript only to *find* your moment: on long talks its timings can drift by several seconds. Once you've picked a cut, run `npm run transcribe -- <id> --window <start> <end>` (seconds, a few seconds wider than the cut) to re-transcribe just that stretch with the accurate model. If a word is misheard, edit its `text` in the JSON, then scrub the clip in Studio to check sync.
4. **Set the cut.** In `src/chapters.ts`, set `clipStart` and `clipEnd` (in seconds within the speech file) and rewrite `hook`, `commentary` and `keyword`. If the speech shows a slide or a wide shot, add a `cutaway` (picture from another moment while the voice keeps playing). Chapter 3 has an example.
5. **Preview it** with `npm run dev`, which opens Remotion Studio.
6. **Render it.** `npm run render-all -- 00` renders a single chapter, and `npm run render-all` renders every chapter that has a speech file. Files go to `out/<id>.mp4`.
7. **Post it.** `npm run post-sheet` writes `posts/post-sheet.csv` and `.md`, with the Day +2 date (Day +4 as backup) and the caption for each clip. The caption includes the credit, the original channel and the 988 line on sensitive chapters.

Until a speech file exists, a chapter renders with a marked placeholder and stand-in captions (the `sample` text in `chapters.ts`, which is not a checked transcript).

## Optional files

| File | Effect |
| --- | --- |
| `public/brand/logo-white.png` (or `.svg`) | Replaces the text wordmark on the end card |
| `public/broll/<id>.mp4` or `public/broll/look-E.mp4` | Warm b-roll under the voice in look E |
| `public/music/look-<A..E>.mp3` | Royalty-free bed at 12% volume for that look. Leave empty for voice only. |

## Brand settings (`src/brand.ts`)

- Part colors. The current split (4 Parts of 6 chapters) is an assumption and needs confirming.
- Fonts: Inter Tight and Instrument Serif, bundled in `public/fonts`.
- Segment lengths, safe zones (bottom 440 px and sides kept clear for the TikTok/Reels UI), show line and wellbeing line.
