// Import `paperer` types.
import type { AreaClasses, ClassValue } from "./appearance";
import type { GridAreaRow, ColumnsInput, CardAlign, GridArea } from "./grid";
import type { RevealConfig } from "./reveal";
import type { Corner, Direction } from "./position";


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


// The props for progressive area visibility.
export interface RevealProps {
    // Progressive area visibility (e.g., { c1: [[1, 12], 20], h2: 12 }).
    reveal?: Partial<Record<GridArea, RevealConfig>>;
}


// #region Component Properties.

// Define the props for `SlideMain` component.
export interface SlideMainProps extends GridProps, RevealProps, AppearanceProps {}


// Define the props for the `SlideGridPopover` component.
export interface SlideGridPopoverProps extends SlideMainProps {
    // Popover appearance and geometry.
    effect?: string;
    width?: string;
    height?: string;
}


// Define the props for the `SlidePopover` component.
export interface SlidePopoverProps {
    // Backdrop effect applied to underlying slide content.
    effect?: string;

    // Optional explicit popover width (e.g., "60%", "36rem").
    width?: string;

    // Optional classes applied to `.popover-card` for clean overrides.
    cardClass?: ClassValue;
}


// Define the props for the `SlideCallout` component.
export interface SlideCalloutProps {
    // Direction of the callout pointer tail.
    tail?: Direction | "none";

    // Whether to gently float along the tail axis to draw attention.
    float?: boolean;
}


// Define the props for the `SlideSource` component.
export interface SlideSourceProps {
    // Target corner of the containing area.
    corner?: Corner;

    // Optional edge offsets (i.e., numbers in `px` or `CSS` length strings).
    top?: string | number;
    bottom?: string | number;
    right?: string | number;
    left?: string | number;

    // Optional hyperlink `URL`.
    url?: string;

    // Optional plain-text fallback for the default slot.
    text?: string;
}


// Define the props for the `SlideFooter` component.
export interface SlideFooterProps {
    // Email.
    email?: string;

    // Logo.
    logo?: string;

    // Logo alt text.
    logoAlt?: string;
}


// Define the props for the `SlideHeader` component.
export interface SlideHeaderProps {
    // Slide title.
    slideTitle?: string;

    // Slide subtitle.
    slideSubtitle?: string | null;
}


// Define the props for the `SlideCanvas` component.
export interface SlideCanvasProps {
    // Initial zoom factor.
    initialScale?: number;

    // Initial horizontal offset in unscaled slide pixels.
    initialX?: number;

    // Initial vertical offset in unscaled slide pixels.
    initialY?: number;

    // Minimum allowed zoom factor.
    minScale?: number;

    // Maximum allowed zoom factor.
    maxScale?: number;
}


// Define the props for the `Pulse` component.
export interface PulseProps {
    // Pulse animation duration in seconds.
    duration?: number;

    // Maximum scale factor during the pulse animation.
    scale?: number;

    // CSS animation timing function.
    easing?: string;
}

// #endregion


// #region Layout Properties.

// Define the props for the `base` layout.
export interface BaseLayoutProps extends SlideMainProps {
    // Header title.
    slideTitle?: string;

    // Header subtitle.
    slideSubtitle?: string | null;

    // Footer email.
    email?: string;
}


// Define the props for the `intro` layout.
export interface IntroLayoutProps {
    // Background image prop.
    background?: string;

    // Logo image prop.
    logo?: string;

    // Logo alt text prop.
    logoAlt?: string;
}


// Define the props for the `cover` layout.
export interface CoverLayoutProps {
    // Background image prop.
    background?: string;
}


// Define the props for the `iframe` layout.
export interface IframeLayoutProps {
    // `URL` to embed in the iframe.
    iframeUrl: string;

    // Iframe zoom factor.
    iframeScale?: number | string;

    // Target card area for the iframe (i.e., `"c1"` or `"c2"`).
    iframeCard?: "c1" | "c2";

    // Accessible title attribute for the `<iframe>` element.
    iframeTitle?: string;

    // Intercepted from `base.vue` to prepend `card-flush` on the iframe card.
    areaClasses?: AreaClasses;
}

// #endregion
