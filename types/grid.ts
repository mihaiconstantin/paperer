// Valid grid area.
export type GridArea = "h1" | "h2" | "c1" | "c2";

// A row in the grid (e.g., `"h1 h2"` or `"c1 c2"`).
export type GridAreaRow = string;

// Valid grid slot.
export type GridSlot = "heading-1" | "heading-2" | "card-1" | "card-2";

// Allowed column width specifications.
export type ColumnsInput = string | Array<string | number>;

// Allowed card alignment specifications.
export type CardAlign = "left" | "center" | "right";
