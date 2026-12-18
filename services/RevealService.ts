// Import `paperer` types.
import type { GridArea } from "../types/grid";
import type { RevealConfig, RevealRange, RevealRangeMap, RevealSegment } from "../types/reveal";


// The visibility state of a grid area at a given click index.
type VisibilityState = {
    visible: boolean;
    current: boolean;
    prior: boolean;
};

// Class to provide reveal functionality for slide components.
export class RevealService {
    // Check whether a value is a numeric `[enter, leave]` range.
    private isRange(value: unknown): boolean {
        // Define the predicate.
        const isRange: boolean =
            // Is an array.
            Array.isArray(value) &&

            // Has exactly two elements.
            value.length === 2 &&

            // With both elements being numbers.
            typeof value[0] === "number" &&
            typeof value[1] === "number";

        // Return the predicate.
        return isRange;
    }

    // Parse a single reveal segment (i.e., `n` or `[enter, leave]`) into a half-open range.
    private parseSegment(area: GridArea, segment: RevealSegment): RevealRange | null {
        // If the segment is a number.
        if (typeof segment === "number") {
            // If the segment number is a non-negative integer.
            if (Number.isInteger(segment) && segment >= 0) {
                // Return the half-open range `[n, Infinity)`.
                return [segment, Infinity];
            }

            // Otherwise, warn about invalid segment numbers.
            console.warn(
                `Invalid \`reveal\` segment \`${segment}\` for area \`${area}\`: expected a non-negative integer.`
            );

            // Return `null` for invalid segments.
            return null;
        }

        // If the segment is a range.
        if (this.isRange(segment)) {
            // Destructure the segment range into individual entry and exit clicks.
            const [enter, leave] = segment;

            // Determine whether the entry click is valid.
            const isValidEnter = Number.isInteger(enter) && enter >= 0;

            // Determine whether the exit click is valid.
            const isValidLeave = (Number.isInteger(leave) || leave === Infinity) && leave > enter;

            // If both entry and exit clicks are valid.
            if (isValidEnter && isValidLeave) {
                // Return the half-open range `[enter, leave)`.
                return [enter, leave];
            }

            // Otherwise, warn about invalid segment ranges.
            console.warn(
                `Invalid \`reveal\` segment \`[${enter}, ${leave}]\` for area \`${area}\`: expected integers with \`0 <= enter < leave\`.`
            );

            // Return `null` for invalid segments.
            return null;
        }

        // Warn on unsupported segment shapes.
        console.warn(
            `Invalid \`reveal\` segment \`${String(segment)}\` for area \`${area}\`.`
        );

        // Return `null` for unsupported segments.
        return null;
    }

    // Sort and merge overlapping or adjacent visibility ranges.
    private mergeRanges(ranges: RevealRange[]): RevealRange[] {
        // Sort by entry click, then by exit click.
        const sorted = [...ranges].sort((a, b) => a[0] - b[0] || a[1] - b[1]);

        // Seed the merged list with a copy of the first range.
        const merged: RevealRange[] = [[sorted[0][0], sorted[0][1]]];

        // For each subsequent range.
        for (let i = 1; i < sorted.length; i++) {
            // Destructure the entry and exit clicks of the current range.
            const [enter, leave] = sorted[i];

            // Get the last merged range.
            const previous = merged[merged.length - 1];

            // If the current range overlaps or is adjacent to the last merged range.
            if (enter <= previous[1]) {
                // Merge the current range into the last merged range.
                previous[1] = Math.max(previous[1], leave);
            } else {
                // Otherwise, add the current range as a new merged range.
                merged.push([enter, leave]);
            }
        }

        // Return the sorted and merged ranges.
        return merged;
    }

    // Parse a single area's reveal configuration into normalized ranges.
    private parseArea(area: GridArea, value: RevealConfig | undefined | null): RevealRange[] {
        // If no reveal configuration is provided.
        if (value === undefined || value === null) {
            // Keep the area visible throughout the slide.
            return [[0, Infinity]];
        }

        // Prepare storage for the reveal segments.
        let segments: RevealSegment[];

        // If the value is an array of segments, but not a single range.
        if (Array.isArray(value) && !this.isRange(value)) {
            // Use the provided segments directly.
            segments = value;
        } else {
            // Wrap the individual segment in an array.
            segments = [value as RevealSegment];
        }

        // Prepare storage for the parsed ranges.
        const parsedRanges: RevealRange[] = [];

        // For each segment.
        for (const segment of segments) {
            // Parse the segment into a half-open range.
            const range = this.parseSegment(area, segment);

            // If the range is valid.
            if (range) {
                // Add it to the parsed ranges.
                parsedRanges.push(range);
            }
        }

        // If the configuration is empty or entirely invalid.
        if (parsedRanges.length === 0) {
            // Keep the area visible throughout the slide.
            return [[0, Infinity]];
        }

        // Sort and merge overlapping or adjacent ranges.
        const ranges: RevealRange[] = this.mergeRanges(parsedRanges);

        // Return the normalized ranges for the area.
        return ranges;
    }

    // `Reveal` service constructor.
    constructor() { }

    // Normalize a `reveal` frontmatter mapping into sorted, disjoint ranges per area.
    public resolveRanges(input?: Partial<Record<GridArea, RevealConfig>> | null): RevealRangeMap {
        // Determine whether a provided configuration has an unsupported shape.
        const isInvalid =
            input !== undefined &&
            input !== null &&
            (typeof input !== "object" || Array.isArray(input));

        // If the provided configuration is invalid.
        if (isInvalid) {
            // Warn about the unsupported configuration shape.
            console.warn(
                "Invalid `reveal` configuration: expected an object mapping grid areas to `reveal` segments."
            );
        }

        // Default to an empty mapping when no valid configuration is provided.
        const mapping: Partial<Record<GridArea, RevealConfig>> = isInvalid ? {} : (input ?? {});

        // Return the normalized ranges for each area.
        return {
            h1: this.parseArea("h1", mapping.h1),
            h2: this.parseArea("h2", mapping.h2),
            c1: this.parseArea("c1", mapping.c1),
            c2: this.parseArea("c2", mapping.c2)
        };
    }

    // Determine whether the ranges keep an area visible throughout the slide.
    public isAlwaysVisible(ranges: readonly RevealRange[]): boolean {
        // If the ranges are not exactly one range (i.e., `[0, Infinity)`).
        if (ranges.length !== 1) {
            // Indicate that the area is not always visible.
            return false;
        }

        // Otherwise, extract the entry and exit clicks.
        const [enter, leave] = ranges[0];

        // Check whether visibility starts at click zero and never ends.
        const always = enter === 0 && leave === Infinity;

        // Indicate that the area is always visible.
        return always;
    }

    // Compute the highest finite transition click across the active areas.
    public getMaxClick(areas: readonly GridArea[], ranges: RevealRangeMap): number {
        // Initialize the maximum click.
        let max = 0;

        // For each area.
        for (const area of areas) {
            // For each visibility range of the area.
            for (const [enter, leave] of ranges[area]) {
                // Determine the transition click (i.e., the exit click if finite, otherwise the entry click).
                const transition = Number.isFinite(leave) ? leave : enter;

                // If the transition click is greater than the current maximum.
                if (transition > max) {
                    // Update the maximum click.
                    max = transition;
                }
            }
        }

        // Return the click.
        return max;
    }

    // Evaluate an area's visibility state at a given click index.
    public getVisibilityState(ranges: readonly RevealRange[], click: number): VisibilityState {
        // Find the first range that contains the click (i.e., they are sorted and disjoint).
        const activeRange = ranges.find(
            ([enter, leave]) => click >= enter && click < leave
        );

        // If no range contains `click`.
        if (!activeRange) {
            // Indicate that the area is not visible, current, or prior.
            return {
                // The area is not visible since the click is outside all ranges.
                visible: false,

                // The area is not current since it is not visible.
                current: false,

                // The area is not prior since it is not visible.
                prior: false
            };
        }

        // Otherwise, unpack the entry click of the active range.
        const [enter] = activeRange;

        // Return the visibility state.
        return {
            // The area is visible if the click is within the active range.
            visible: true,

            // The area is current if the click is exactly at the entry click.
            current: enter > 0 && click === enter,

            // The area is prior if the click is after the entry click.
            prior: enter > 0 && click > enter
        };
    }
}
