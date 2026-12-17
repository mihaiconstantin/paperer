// Import `paperer` types.
import type { AreaClasses, ClassValue } from "./appearance";
import type { GridAreaRow, ColumnsInput, CardAlign } from "./grid";


// The props for customizing area appearance.
export interface AppearanceProps {
    // Optional classes applied to all headings (i.e., overriding styles).
    headingClass?: ClassValue;

    // Optional classes applied to all cards (i.e., overriding styles).
    cardClass?: ClassValue;

    // Optional per-area classes (e.g., { h1: "bg-darkgreen", c1: "rounded-lg" }).
    areaClasses?: AreaClasses;
}


// The props for the grid-based components.
export interface GridProps {
    // `CSS` `grid-template-areas` rows (e.g., ["h1 c2", "c1 c2"]).
    areas?: GridAreaRow[];

    // Column widths (e.g., "2fr 1fr", "35% 65%", or [2, 1]).
    columns?: ColumnsInput;

    // Card width (e.g., "60%", "36rem"). By default, cards stretch to fill their track.
    cardWidth?: string;

    // Card horizontal alignment when `cardWidth` is set ("left", "center", or "right").
    cardAlign?: CardAlign;
}
