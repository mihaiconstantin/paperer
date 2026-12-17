// Import `paperer` types.
import type { AreaClasses, ClassValue } from "./appearance";


// The props for customizing area appearance.
export interface AppearanceProps {
    // Optional classes applied to all headings (i.e., overriding styles).
    headingClass?: ClassValue;

    // Optional classes applied to all cards (i.e., overriding styles).
    cardClass?: ClassValue;

    // Optional per-area classes (e.g., { h1: "bg-darkgreen", c1: "rounded-lg" }).
    areaClasses?: AreaClasses;
}
