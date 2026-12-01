import React, { createContext, useContext } from "react";
import { Sequence } from "remotion";

// useVideoConfig().durationInFrames is the whole clip, even inside a <Sequence>.
// Fades and timings inside a segment need the segment's own length.
const SegmentLength = createContext<number | null>(null);

export const useSegmentLength = () => {
  const n = useContext(SegmentLength);
  if (n === null)
    throw new Error("useSegmentLength() must be used inside <Segment>");
  return n;
};

export const Segment: React.FC<{
  readonly name: string;
  readonly from?: number;
  readonly durationInFrames: number;
  readonly children: React.ReactNode;
}> = ({ name, from = 0, durationInFrames, children }) => (
  <Sequence name={name} from={from} durationInFrames={durationInFrames}>
    <SegmentLength.Provider value={durationInFrames}>
      {children}
    </SegmentLength.Provider>
  </Sequence>
);
