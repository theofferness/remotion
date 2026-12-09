import { Composition, Folder } from "remotion";
import { FPS, HEIGHT, WIDTH } from "./brand";
import { CHAPTERS } from "./chapters";
import { REELS } from "./reels";
import { STORIES } from "./stories";
import { calculateMetadata, SpeechClip } from "./SpeechClip";

// One composition per chapter, generated from src/chapters.ts.
// Edit a chapter's text, look or cut points there, not here.
export const RemotionRoot: React.FC = () => {
  return (
    <>
      <Folder name="Speech-clips-2027">
        {CHAPTERS.map((c) => (
          <Composition
            key={c.id}
            id={c.id}
            component={SpeechClip}
            durationInFrames={30 * FPS}
            fps={FPS}
            width={WIDTH}
            height={HEIGHT}
            defaultProps={{ chapterId: c.id }}
            calculateMetadata={calculateMetadata}
          />
        ))}
      </Folder>
      <Folder name="Viral-voices">
        {REELS.map((c) => (
          <Composition
            key={c.id}
            id={c.id}
            component={SpeechClip}
            durationInFrames={30 * FPS}
            fps={FPS}
            width={WIDTH}
            height={HEIGHT}
            defaultProps={{ chapterId: c.id }}
            calculateMetadata={calculateMetadata}
          />
        ))}
      </Folder>
      <Folder name="Story-style">
        {STORIES.map((c) => (
          <Composition
            key={c.id}
            id={c.id}
            component={SpeechClip}
            durationInFrames={30 * FPS}
            fps={FPS}
            width={WIDTH}
            height={HEIGHT}
            defaultProps={{ chapterId: c.id }}
            calculateMetadata={calculateMetadata}
          />
        ))}
      </Folder>
    </>
  );
};
