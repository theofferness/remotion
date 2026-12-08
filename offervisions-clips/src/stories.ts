import { CHAPTERS, type Chapter } from "./chapters";

// "Story" versions of chapter clips (look F): the same cut and transcript as the
// chapter, with calm stock footage under the in-between lines. The speaker is on
// screen, in sync, for the opening and the key line. Stock footage: Mixkit
// (free license, no attribution required), files in public/broll/.

const story = (
  chapterId: string,
  id: string,
  broll: NonNullable<Chapter["broll"]>,
): Chapter => {
  const base = CHAPTERS.find((c) => c.id === chapterId);
  if (!base) throw new Error(`Unknown chapter ${chapterId}`);
  return { ...base, id, source: base.id, look: "F", broll };
};

export const STORIES: Chapter[] = [
  story("17-lonely-in-a-crowd", "s17-lonely-in-a-crowd", [
    // "…will report that they're lonely."
    { at: 6.89, duration: 1.85, file: "mk-4840.mp4", from: 2 },
    // "So the second big lesson… the number of friends you have,"
    { at: 15.42, duration: 5.28, file: "mk-37008.mp4", from: 3 },
    // "and it's not whether or not you're in a committed relationship,"
    { at: 20.7, duration: 3.5, file: "mk-4764.mp4", from: 1 },
  ]),
  story("22-the-gift-of-gratitude", "s22-the-gift-of-gratitude", [
    // "…lots of misfortune, misfortune that we ourselves would not want to have,"
    { at: 3.41, duration: 7.31, file: "mk-18312.mp4", from: 2 },
    // "and they are deeply happy."
    { at: 10.72, duration: 2.63, file: "mk-46049.mp4", from: 4 },
    // "They radiate happiness."
    { at: 13.35, duration: 1.68, file: "mk-1709.mp4", from: 6 },
  ]),
  story("08-the-art-of-rest", "s08-the-art-of-rest", [
    // "And in an age of distraction, nothing is so luxurious as paying attention."
    { at: 5.96, duration: 6.85, file: "mk-568.mp4", from: 2 },
    // "And in an age of constant movement,"
    { at: 12.81, duration: 2.61, file: "mk-26108.mp4", from: 1 },
    // "nothing is so urgent as sitting still."
    { at: 15.42, duration: 3.2, file: "mk-5002.mp4", from: 3 },
  ]),
];
