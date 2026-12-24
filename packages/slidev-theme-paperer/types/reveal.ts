// Import types.
import type { GridArea } from "./grid";


// A half-open visibility interval `[enter, leave)`.
export type RevealRange = [number, number];

// A reveal click or visibility interval.
export type RevealSegment = number | RevealRange;

// The reveal configuration for an individual grid area.
export type RevealConfig = RevealSegment | RevealSegment[];

// The normalized visibility ranges for all grid areas.
export type RevealRangeMap = Record<GridArea, RevealRange[]>;
