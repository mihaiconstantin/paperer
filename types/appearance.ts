// Import types.
import type { GridArea } from "./grid";


// Allowed `Vue` class binding shapes.
export type ClassValue = string | (ClassValue | false | null | undefined)[] | Record<string, boolean>;

// Per-area `class` overrides.
export type AreaClasses = Partial<Record<GridArea, ClassValue>>;
