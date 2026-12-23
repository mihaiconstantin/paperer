// Import types.
import type { CardAlign, ColumnsInput, GridArea, GridAreaRow } from "../types/grid";

// Import helpers.
import { splitTrackList } from "../utils/css";


// Class to provide grid functionality for slide components.
export class GridService {
    // Count the columns in a grid area row.
    private countColumns(row: GridAreaRow): number {
        // Compute and return the number of columns.
        return row.split(/\s+/).filter(Boolean).length;
    }

    // Validate the grid geometry.
    private validateAreas(areas: GridAreaRow[]): boolean {
        // If there are no areas.
        if (!areas.length) {
            // Skip the validation.
            return true;
        }

        // Determine the expected number of columns.
        const columnCount = this.countColumns(areas[0]);

        // For each row in the areas.
        for (const row of areas) {
            // Count the columns in the current row.
            const rowColumnCount = this.countColumns(row);

            // Ensure all rows contain the same number of columns.
            if (rowColumnCount !== columnCount) {
                console.warn(
                    `Invalid grid area row \`${row}\`: expected ${columnCount} columns, received ${rowColumnCount}.`
                );

                // Return worrisome.
                return false;
            }
        }

        // Return happily if geometry is valid.
        return true;
    }

    // Parse explicitly provided areas.
    private parseAreas(providedAreas: GridAreaRow[]): GridAreaRow[] {
        // Parse the areas.
        const parsedAreas: GridAreaRow[] = providedAreas
        // Filter out non-string rows.
            .filter(
                (row) => typeof row === "string"
            )
            // Trim each row and remove any surrounding quotes.
            .map(
                (row) => row.trim().replace(/^["']|["']$/g, "").trim()
            )
            // Filter out empty rows.
            .filter(
                (row) => Boolean(row)
            );

        // Return the parsed areas.
        return parsedAreas;
    }

    // Infer areas (e.g., from slots) to produce a sensible default layout.
    private inferAreas(availableAreas: GridArea[]): GridAreaRow[] {
        // Define the areas output.
        const inferredAreas: GridAreaRow[] = [];

        // Define the flags.
        const hasHeading1 = availableAreas.includes("h1");
        const hasHeading2 = availableAreas.includes("h2");
        const hasCard1 = availableAreas.includes("c1");
        const hasCard2 = availableAreas.includes("c2");

        // Determine if the layout is two-column.
        // const isTwoColumn = hasHeading2 || hasCard2;
        const isTwoColumn = (hasHeading1 || hasCard1) && (hasHeading2 || hasCard2);

        // If either heading slot is used on the slide.
        if (hasHeading1 || hasHeading2) {
            // If both heading slots are used.
            if (hasHeading1 && hasHeading2) {
                // Update the inferred areas.
                inferredAreas.push("h1 h2");
            }

            // Otherwise, if only the first heading slot is used.
            else if (hasHeading1) {
                // If the layout is two-column.
                if (isTwoColumn) {
                    // Update the inferred areas.
                    inferredAreas.push("h1 .");

                // Otherwise, if the layout is single-column.
                } else {
                    // Update the inferred areas.
                    inferredAreas.push("h1");
                }
            }

            // Lastly, if only the second heading slot is used.
            else {
                // If the layout is two-column.
                if (isTwoColumn) {
                    // Update the inferred areas.
                    inferredAreas.push(". h2");
                }

                // Otherwise, if the layout is single-column.
                else {
                    // Update the inferred areas.
                    inferredAreas.push("h2");
                }
            }
        }


        // If either card slot is used on the slide.
        if (hasCard1 || hasCard2) {
            // If both card slots are used.
            if (hasCard1 && hasCard2) {
                // Update the inferred areas.
                inferredAreas.push("c1 c2");
            }

            // Otherwise, if only the first card slot is used.
            else if (hasCard1) {
                // If the layout is two-column.
                if (isTwoColumn) {
                    // Update the inferred areas.
                    inferredAreas.push("c1 .");
                }
                // Otherwise, if the layout is single-column.
                else {
                    // Update the inferred areas.
                    inferredAreas.push("c1");
                }
            }

            // Lastly, if only the second card slot is used.
            else {
                // If the layout is two-column.
                if (isTwoColumn) {
                    // Update the inferred areas.
                    inferredAreas.push(". c2");
                }

                // Otherwise, if the layout is single-column.
                else {
                    // Update the inferred areas.
                    inferredAreas.push("c2");
                }
            }
        }

        // Return the inferred areas.
        return inferredAreas;
    }

    // Constructor.
    constructor() { }

    // Resolve the grid areas.
    public resolveAreas(providedAreas: GridAreaRow[], availableAreas: GridArea[]): GridAreaRow[] {
        // If areas are provided.
        if (providedAreas.length) {
            // Parse the provided areas.
            const parsedAreas = this.parseAreas(providedAreas);

            // Return the parsed areas if nonempty and valid.
            if (parsedAreas.length && this.validateAreas(parsedAreas)) {
                // Provide it.
                return parsedAreas;
            }
        }

        // Otherwise, infer the sensible default and provide.
        return this.inferAreas(availableAreas);
    }

    // Format areas into a `CSS` valid `grid-template-areas` string.
    public getGridTemplateAreas(areas: GridAreaRow[]): string {
        // If there are no areas.
        if (!areas.length) {
            // Return a valid `none` `CSS` value.
            return "none";
        }

        // Otherwise, map the areas into a valid `CSS` string.
        const output: string = areas.map((row) => `"${row}"`).join(" ");

        // Return the formatted string.
        return output;
    }

    // Format areas into a `CSS` valid `grid-template-rows` string.
    public getGridTemplateRows(areas: GridAreaRow[]): string {
        // If there are no areas.
        if (!areas.length) {
            // Return a valid `CSS` value.
            return "minmax(0, 1fr)";
        }

        // Otherwise, map each area row to a height.
        const output: string = areas.map(
            (row) => {
                // Split the row into its individual areas tokens.
                const tokens = row.trim().split(/\s+/);

                // If the row contains a heading area (e.g., `h1` or `h2`).
                const hasHeading = tokens.some(
                    (token) => token === "h1" || token === "h2"
                );

                // Fix the height if heading, or stretch if card-only.
                return hasHeading
                    ? "var(--paperer-heading-row-height)"
                    : "minmax(0, 1fr)";
            }
        ).join(" ");

        // Return the formatted string.
        return output;
    }

    // Format areas into a `CSS` valid `grid-template-columns` string.
    public getGridTemplateColumns(areas: GridAreaRow[], columns: ColumnsInput): string {
        // Count the columns based on the first resolved area row or fix to `1`.
        const columnCount = areas.length ? this.countColumns(areas[0]) : 1;

        // If there is only one column.
        if (columnCount === 1) {
            // Return a single column track.
            return "minmax(0, 1fr)";
        }

        // Otherwise, normalize the `columns` input into an array of strings.
        const tracks = (
            Array.isArray(columns)
                // If the `columns` input is an array, map each track to a trimmed string.
                ? columns.map((track) => String(track).trim())

                // Otherwise, if the `columns` input is a string, split it into tracks.
                : splitTrackList(columns)

        // Filter out any empty tracks.
        ).filter(Boolean);

        // If there are no tracks.
        if (!tracks.length) {
            // Create equal columns based on the number of columns.
            const output: string = Array(columnCount).fill("minmax(0, 1fr)").join(" ");

            // Return the formatted string.
            return output;
        }

        // Otherwise, process the parsed tracks into a valid `CSS` string.
        const output = tracks
            .map((track) => {
                // If the track is already a `CSS` function.
                if (/^(?:minmax|repeat|fit-content)\(/i.test(track)) {
                    // Return it as-is.
                    return track;
                }

                // Otherwise, if the track is a number, append `fr` to it.
                const value = /^\d+(\.\d+)?$/.test(track) ? `${track}fr` : track;

                // Prepare the track as a `CSS` `minmax()` function.
                const minmaxTrack = `minmax(0, ${value})`;

                // Return the track.
                return minmaxTrack;
            })
            .join(" ");

        // Return the formatted string.
        return output;
    }

    // Format the card width into a `CSS` valid string.
    public getCardWidth(cardWidth: string | undefined): string {
        // Return the `CSS` string.
        return cardWidth || "auto";
    }

    // Format the card horizontal alignment into a `CSS` valid `justify-self` string.
    public getCardJustifySelf(cardWidth: string | undefined, cardAlign: CardAlign): string {
        // If no card width is specified.
        if (!cardWidth) {
            // Stretch the card to fill its track.
            return "stretch";
        }

        // Otherwise, map user-friendly alignments to `CSS` `justify-self` values.
        const alignments: Record<CardAlign, string> = {
            left: "start",
            center: "center",
            right: "end"
        };

        // Return the mapped value with  a fallback to `center`.
        return alignments[cardAlign] || "center";
    }
}
