import { Audio, Video } from "@remotion/media";
import type { Caption } from "@remotion/captions";
import React, { useMemo } from "react";
import {
  AbsoluteFill,
  interpolate,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { BLACK, FADE_FRAMES, INK, PAPER, SANS, SERIF, WHITE } from "../brand";
import { phrasePages } from "../captions";
import type { Chapter } from "../chapters";
import {
  BigWords,
  EditorialWords,
  PhraseCaptions,
  StackedWords,
} from "../components/Captions";
import { BookMotif } from "../components/BookMotif";
import { Footage } from "../components/Footage";
import { useSegmentLength } from "../segment";
import { ChapterTag, Credit, Hook } from "../components/Overlays";

export type LookProps = {
  readonly c: Chapter;
  readonly accent: string;
  readonly captions: Caption[];
  readonly src: string | null;
  readonly brollSrc: string | null;
};

const TAG_TOP = 300;

// How each chapter's footage is framed: crop focus, punch-ins on wide shots,
// stills over slides. All of it stays on the live moment.
const framing = (c: Chapter) => ({
  focusX: c.focus ?? 0.5,
  zooms: c.zooms,
  stills: c.stills,
  stillPrefix: c.id,
  aspect: c.aspect,
  broll: c.broll,
});
const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;

// A. Dark cinematic: darkened black and white, one small phrase at a time.
export const LookA: React.FC<LookProps> = ({ c, accent, captions, src }) => {
  const pages = useMemo(
    () => phrasePages(captions, { maxMs: 2400, maxWords: 7 }),
    [captions],
  );
  return (
    <AbsoluteFill style={{ backgroundColor: BLACK }}>
      <Footage
        src={src}
        trimBeforeS={c.clipStart}
        label={c.speaker}
        {...framing(c)}
        box={{ w: 1080, h: 1920 }}
        filter="grayscale(1) brightness(0.6) contrast(1.12)"
      />
      <AbsoluteFill
        style={{
          background:
            "radial-gradient(ellipse at 50% 45%, rgba(0,0,0,0) 35%, rgba(0,0,0,0.75) 100%)",
        }}
      />
      <Hook
        text={c.hook}
        top={TAG_TOP}
        style={{
          fontFamily: SANS,
          fontSize: 56,
          fontWeight: 700,
          letterSpacing: "-0.02em",
          color: WHITE,
        }}
      />
      <ChapterTag
        chapter={c.chapter}
        series={c.series}
        title={c.title}
        top={TAG_TOP}
        color={WHITE}
        accent={accent}
      />
      <PhraseCaptions
        pages={pages}
        top={960}
        style={{
          fontFamily: SANS,
          fontSize: 42,
          fontWeight: 500,
          letterSpacing: "-0.01em",
          lineHeight: 1.25,
          color: WHITE,
          textShadow: "0 2px 18px rgba(0,0,0,0.6)",
        }}
      />
      <Credit speaker={c.speaker} event={c.event} year={c.year} color={WHITE} />
    </AbsoluteFill>
  );
};

// B. Rounded card: speaker in a rounded box on black, big bold words over it.
export const LookB: React.FC<LookProps> = ({ c, accent, captions, src }) => {
  const pages = useMemo(
    () => phrasePages(captions, { maxMs: 900, maxWords: 3, minWords: 1 }),
    [captions],
  );
  const card = { left: 70, top: 480, width: 940, height: 880 };
  return (
    <AbsoluteFill style={{ backgroundColor: BLACK }}>
      <div
        style={{
          position: "absolute",
          ...card,
          borderRadius: 56,
          overflow: "hidden",
          backgroundColor: "#111",
        }}
      >
        <Footage
          src={src}
          trimBeforeS={c.clipStart}
          label={c.speaker}
          {...framing(c)}
          box={{ w: card.width, h: card.height }}
          filter="brightness(0.82)"
        />
      </div>
      <Hook
        text={c.hook}
        top={TAG_TOP}
        style={{
          fontFamily: SANS,
          fontSize: 52,
          fontWeight: 700,
          letterSpacing: "-0.025em",
          color: WHITE,
        }}
      />
      <ChapterTag
        chapter={c.chapter}
        series={c.series}
        title={c.title}
        top={TAG_TOP}
        color={WHITE}
        accent={accent}
      />
      <BigWords
        pages={pages}
        top={card.top + card.height / 2}
        keyword={c.keyword}
        accent={accent}
      />
      <Credit
        speaker={c.speaker}
        event={c.event}
        year={c.year}
        color={WHITE}
        top={card.top + card.height + 44}
      />
    </AbsoluteFill>
  );
};

// C. Stacked captions: full-screen footage, heavy words synced to the voice.
export const LookC: React.FC<LookProps> = ({ c, accent, captions, src }) => {
  const pages = useMemo(
    () => phrasePages(captions, { maxMs: 1500, maxWords: 4 }),
    [captions],
  );
  return (
    <AbsoluteFill style={{ backgroundColor: BLACK }}>
      <Footage
        src={src}
        trimBeforeS={c.clipStart}
        label={c.speaker}
        {...framing(c)}
        box={{ w: 1080, h: 1920 }}
        filter="brightness(0.7) saturate(0.9)"
      />
      <AbsoluteFill
        style={{
          background:
            "linear-gradient(180deg, rgba(0,0,0,0.55) 0%, rgba(0,0,0,0) 28%, rgba(0,0,0,0) 62%, rgba(0,0,0,0.6) 100%)",
        }}
      />
      <Hook
        text={c.hook}
        top={TAG_TOP}
        style={{
          fontFamily: SANS,
          fontSize: 54,
          fontWeight: 800,
          letterSpacing: "-0.025em",
          color: WHITE,
        }}
      />
      <ChapterTag
        chapter={c.chapter}
        series={c.series}
        title={c.title}
        top={TAG_TOP}
        color={WHITE}
        accent={accent}
      />
      <StackedWords
        pages={pages}
        top={980}
        keyword={c.keyword}
        accent={accent}
      />
      <Credit speaker={c.speaker} event={c.event} year={c.year} color={WHITE} />
    </AbsoluteFill>
  );
};

// D. Clean editorial: white page, rounded clips, a serif italic keyword.
export const LookD: React.FC<LookProps> = ({ c, accent, captions, src }) => {
  const pages = useMemo(
    () => phrasePages(captions, { maxMs: 2000, maxWords: 5 }),
    [captions],
  );
  const box = { left: 130, top: 470, width: 820, height: 900 };
  return (
    <AbsoluteFill style={{ backgroundColor: PAPER }}>
      <div style={{ position: "absolute", ...box }}>
        <EditorialFrame c={c} src={src} box={box} />
        <EditorialWords
          pages={pages}
          top={box.height / 2}
          keyword={c.keyword}
          accent={accent}
        />
      </div>
      <Hook
        text={c.hook}
        top={TAG_TOP - 10}
        style={{
          fontFamily: SERIF,
          fontStyle: "italic",
          fontSize: 66,
          lineHeight: 1.05,
          color: INK,
        }}
      />
      <ChapterTag
        chapter={c.chapter}
        series={c.series}
        title={c.title}
        top={TAG_TOP}
        color={INK}
        accent={INK}
      />
      <Credit
        speaker={c.speaker}
        event={c.event}
        year={c.year}
        color={INK}
        top={box.top + box.height + 30}
      />
    </AbsoluteFill>
  );
};

// The single card and the 2x2 collage are one object: they crossfade in the same box.
// The main clip stays mounted the whole time, so the voice never cuts.
const EditorialFrame: React.FC<{
  c: Chapter;
  src: string | null;
  box: { width: number; height: number };
}> = ({ c, src, box }) => {
  const frame = useCurrentFrame();
  const durationInFrames = useSegmentLength();
  const inAt = Math.round(durationInFrames * 0.38);
  const outAt = Math.round(durationInFrames * 0.6);
  const grid = interpolate(
    frame,
    [inAt, inAt + 10, outAt, outAt + 10],
    [0, 1, 1, 0],
    clamp,
  );
  const gap = 20;
  const tw = (box.width - gap) / 2;
  const th = (box.height - gap) / 2;
  // Four crops of the same live moment (never other moments, so lips stay in sync).
  const tiles = [
    { x: 0, y: 0, view: { scale: 1.9, dy: -0.12 } },
    { x: tw + gap, y: 0, view: { scale: 1, dy: 0 } },
    { x: 0, y: th + gap, view: { scale: 1.3, dy: 0.08 } },
    { x: tw + gap, y: th + gap, view: { scale: 1.6, dy: 0.02 } },
  ];
  return (
    <>
      <div
        style={{
          position: "absolute",
          inset: 0,
          borderRadius: 44,
          overflow: "hidden",
          opacity: 1 - grid,
        }}
      >
        <Footage
          src={src}
          trimBeforeS={c.clipStart}
          label={c.speaker}
          {...framing(c)}
          box={{ w: box.width, h: box.height }}
          tone="light"
        />
      </div>
      {grid > 0
        ? tiles.map((t, i) => (
            <div
              key={i}
              style={{
                position: "absolute",
                left: t.x,
                top: t.y,
                width: tw,
                height: th,
                borderRadius: 28,
                overflow: "hidden",
                opacity: grid,
              }}
            >
              <Footage
                src={src}
                trimBeforeS={c.clipStart}
                label={`${c.speaker} ${i + 1}`}
                muted
                {...framing(c)}
                box={{ w: tw, h: th }}
                view={t.view}
                tone="light"
              />
            </div>
          ))
        : null}
    </>
  );
};

// E. Soft and warm: warm b-roll under the voice, thin lowercase captions.
export const LookE: React.FC<LookProps> = ({
  c,
  accent,
  captions,
  src,
  brollSrc,
}) => {
  const pages = useMemo(
    () => phrasePages(captions, { maxMs: 2600, maxWords: 7 }),
    [captions],
  );
  const { fps } = useVideoConfig();
  const durationInFrames = useSegmentLength();
  const band = { left: 0, top: 620, width: 1080, height: 608 };
  const warm = "sepia(0.35) saturate(1.15) brightness(0.82)";
  return (
    <AbsoluteFill style={{ backgroundColor: BLACK }}>
      <div style={{ position: "absolute", ...band, overflow: "hidden" }}>
        {brollSrc ? (
          <>
            <Video
              src={brollSrc}
              muted
              loop
              objectFit="cover"
              style={{ width: "100%", height: "100%", filter: warm }}
            />
            {src ? (
              <Audio
                src={src}
                trimBefore={Math.round(c.clipStart * fps)}
                volume={(f) =>
                  interpolate(
                    f,
                    [durationInFrames - FADE_FRAMES, durationInFrames],
                    [1, 0],
                    clamp,
                  )
                }
              />
            ) : null}
          </>
        ) : (
          <Footage
            src={src}
            trimBeforeS={c.clipStart}
            label={c.speaker}
            {...framing(c)}
            box={{ w: band.width, h: band.height }}
            filter={warm}
            tone="warm"
          />
        )}
      </div>
      <Hook
        text={c.hook}
        top={TAG_TOP}
        style={{
          fontFamily: SANS,
          fontSize: 46,
          fontWeight: 300,
          letterSpacing: "0.005em",
          color: WHITE,
          textTransform: "lowercase",
        }}
      />
      <ChapterTag
        chapter={c.chapter}
        series={c.series}
        title={c.title}
        top={TAG_TOP}
        color={WHITE}
        accent={accent}
      />
      <PhraseCaptions
        pages={pages}
        top={band.top + band.height / 2}
        lowercase
        style={{
          fontFamily: SANS,
          fontSize: 40,
          fontWeight: 300,
          letterSpacing: "0.01em",
          lineHeight: 1.3,
          color: WHITE,
          textShadow: "0 2px 20px rgba(0,0,0,0.55)",
        }}
      />
      <Credit
        speaker={c.speaker}
        event={c.event}
        year={c.year}
        color={WHITE}
        top={band.top + band.height + 60}
        lowercase
      />
    </AbsoluteFill>
  );
};

// F. Story: the speaker and calm stock footage under the voice, small warm-yellow
// captions, and the thin-line book that opens and closes with the clip.
export const LookF: React.FC<LookProps> = ({ c, accent, captions, src }) => {
  const pages = useMemo(
    () => phrasePages(captions, { maxMs: 2000, maxWords: 6 }),
    [captions],
  );
  return (
    <AbsoluteFill style={{ backgroundColor: BLACK }}>
      <Footage
        src={src}
        trimBeforeS={c.clipStart}
        label={c.speaker}
        {...framing(c)}
        box={{ w: 1080, h: 1920 }}
        filter="saturate(0.92) contrast(1.04) brightness(0.88) sepia(0.08)"
      />
      <AbsoluteFill
        style={{
          background:
            "radial-gradient(ellipse at 50% 45%, rgba(0,0,0,0) 45%, rgba(0,0,0,0.55) 100%)",
        }}
      />
      <Hook
        text={c.hook}
        top={TAG_TOP}
        style={{
          fontFamily: SANS,
          fontSize: 50,
          fontWeight: 600,
          letterSpacing: "-0.02em",
          color: WHITE,
          textShadow: "0 2px 18px rgba(0,0,0,0.5)",
        }}
      />
      <ChapterTag
        chapter={c.chapter}
        series={c.series}
        title={c.title}
        top={TAG_TOP}
        color={WHITE}
        accent={accent}
      />
      <PhraseCaptions
        pages={pages}
        top={1010}
        style={{
          fontFamily: SANS,
          fontSize: 48,
          fontWeight: 500,
          letterSpacing: "-0.01em",
          lineHeight: 1.2,
          color: "#F6D66E",
          textShadow: "0 2px 14px rgba(0,0,0,0.65)",
        }}
      />
      <BookMotif color={accent} left={455} top={1150} />
      <Credit speaker={c.speaker} event={c.event} year={c.year} color={WHITE} />
    </AbsoluteFill>
  );
};

export const LOOKS = {
  A: LookA,
  B: LookB,
  C: LookC,
  D: LookD,
  E: LookE,
  F: LookF,
} as const;
