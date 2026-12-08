import { Audio } from "@remotion/media";
import type { Caption } from "@remotion/captions";
import React from "react";
import {
  AbsoluteFill,
  type CalculateMetadataFunction,
  getStaticFiles,
  interpolate,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import {
  BLACK,
  COMMENTARY_SECONDS,
  END_CARD_SECONDS,
  FADE_FRAMES,
  FPS,
  PAPER,
  PARTS,
  partForChapter,
} from "./brand";
import { sampleCaptions, windowCaptions } from "./captions";
import { CHAPTERS, type Chapter } from "./chapters";
import { REELS } from "./reels";
import { STORIES } from "./stories";
import { LOOKS } from "./looks/Looks";
import { Commentary, EndCard } from "./scenes/Outro";
import { Segment, useSegmentLength } from "./segment";

export type SpeechClipProps = {
  readonly chapterId: string;
  // Everything below is filled in by calculateMetadata from public/.
  readonly src?: string | null;
  readonly brollSrc?: string | null;
  readonly logoSrc?: string | null;
  readonly musicSrc?: string | null;
  readonly captions?: Caption[];
  readonly transcriptFound?: boolean;
};

const getChapter = (id: string): Chapter => {
  const c = [...CHAPTERS, ...REELS, ...STORIES].find((x) => x.id === id);
  if (!c) throw new Error(`Unknown chapter ${id}`);
  return c;
};

const speechFrames = (c: Chapter) =>
  Math.round((c.clipEnd - c.clipStart) * FPS);

// Drop files into public/ with these names and the clip picks them up:
//   speeches/<id>.mp4        the speech (full file, cut with clipStart/clipEnd)
//   captions/<id>.json       Caption[] for the whole file (npm run transcribe)
//   broll/<id>.mp4 or broll/look-E.mp4   warm b-roll for look E
//   brand/logo-white.png     end card logo
//   music/look-<A..E>.mp3    royalty-free bed for that look (optional)
export const calculateMetadata: CalculateMetadataFunction<
  SpeechClipProps
> = async ({ props }) => {
  const c = getChapter(props.chapterId);
  const files = new Set(getStaticFiles().map((f) => f.name));
  const pick = (...names: string[]) => {
    const n = names.find((x) => files.has(x));
    return n ? staticFile(n) : null;
  };

  const speechMs = (c.clipEnd - c.clipStart) * 1000;
  let captions = sampleCaptions(c.sample, speechMs);
  let transcriptFound = false;
  const file = c.source ?? c.id;
  const captionsSrc = pick(`captions/${file}.json`);
  if (captionsSrc) {
    const all = (await (await fetch(captionsSrc)).json()) as Caption[];
    captions = windowCaptions(all, c.clipStart, c.clipEnd).filter(
      (w) =>
        !(c.hideCaptions ?? []).some(
          (h) =>
            w.startMs >= h.at * 1000 && w.startMs < (h.at + h.duration) * 1000,
        ),
    );
    transcriptFound = true;
  }

  return {
    durationInFrames:
      speechFrames(c) +
      Math.round((COMMENTARY_SECONDS + END_CARD_SECONDS) * FPS),
    props: {
      ...props,
      src: pick(`speeches/${file}.mp4`, `speeches/${file}.mov`),
      brollSrc: pick(`broll/${c.id}.mp4`, "broll/look-E.mp4"),
      logoSrc: pick("brand/logo-white.png", "brand/logo-white.svg"),
      musicSrc: pick(`music/look-${c.look}.mp3`),
      captions,
      transcriptFound,
    },
  };
};

export const SpeechClip: React.FC<SpeechClipProps> = ({
  chapterId,
  src = null,
  brollSrc = null,
  logoSrc = null,
  musicSrc = null,
  captions = [],
}) => {
  const c = getChapter(chapterId);
  const { fps } = useVideoConfig();
  const part = partForChapter(Math.max(1, c.chapter));
  const accent = c.accent ?? PARTS[part].color;
  const Look = LOOKS[c.look];
  const speech = speechFrames(c);
  const commentary = Math.round(COMMENTARY_SECONDS * fps);
  const end = Math.round(END_CARD_SECONDS * fps);
  const light = c.look === "D";
  const label = c.series
    ? `${c.series} · ${c.title}`
    : c.chapter === 0
      ? c.title
      : `Chapter ${c.chapter} · ${c.title}`;
  // End card: the chapter this video belongs to (its own, or the one a reel links to).
  const linked =
    c.chapter >= 0
      ? c
      : (CHAPTERS.find((x) => x.chapter === c.relatedChapter) ?? null);
  const chapterLine = linked
    ? linked.chapter === 0
      ? `Introduction: ${linked.title}`
      : `Chapter ${linked.chapter}: ${linked.title}`
    : null;
  const chapterAccent = linked
    ? PARTS[partForChapter(Math.max(1, linked.chapter))].color
    : accent;

  return (
    <AbsoluteFill style={{ backgroundColor: BLACK }}>
      <Segment name="Speech" durationInFrames={speech}>
        <Look
          c={c}
          accent={accent}
          captions={captions}
          src={src}
          brollSrc={brollSrc}
        />
        <FadeOut color={light ? PAPER : BLACK} />
      </Segment>
      <Segment name="Commentary" from={speech} durationInFrames={commentary}>
        <Commentary
          text={c.commentary}
          label={label}
          accent={accent}
          light={light}
        />
      </Segment>
      <Segment
        name="End card"
        from={speech + commentary}
        durationInFrames={end}
      >
        <EndCard
          chapterLine={chapterLine}
          accent={chapterAccent}
          sensitive={c.sensitive}
          logoSrc={logoSrc}
        />
      </Segment>
      {musicSrc ? <Music src={musicSrc} /> : null}
    </AbsoluteFill>
  );
};

const FadeOut: React.FC<{ color: string }> = ({ color }) => {
  const frame = useCurrentFrame();
  const durationInFrames = useSegmentLength();
  const o = interpolate(
    frame,
    [durationInFrames - FADE_FRAMES, durationInFrames],
    [0, 1],
    {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    },
  );
  return o > 0 ? (
    <AbsoluteFill style={{ backgroundColor: color, opacity: o }} />
  ) : null;
};

const Music: React.FC<{ src: string }> = ({ src }) => {
  const { fps, durationInFrames } = useVideoConfig();
  return (
    <Audio
      src={src}
      loop
      volume={(f) =>
        interpolate(
          f,
          [0, fps * 0.5, durationInFrames - fps, durationInFrames],
          [0, 0.12, 0.12, 0],
          {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
          },
        )
      }
    />
  );
};
