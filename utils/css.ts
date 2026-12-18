// Normalize numeric offsets to `px` and trim `CSS` length strings.
export const normalizeOffset = (value?: string | number): string | undefined => {
    // If a numeric offset is provided.
    if (typeof value === "number") {
        // Accept only finite numbers.
        return Number.isFinite(value) ? `${value}px` : undefined;
    }

    // Otherwise, trim the string or `undefined`.
    return value?.trim() || undefined;
};


// Split a `CSS` track list on whitespace outside of parentheses.
export const splitTrackList = (input: string): string[] => {
    // Initialize the parsed tracks.
    const result: string[] = [];

    // initialize the current track.
    let current = "";

    // Set the depth of nested parentheses to zero.
    let depth = 0;

    // Trim leading and trailing whitespace.
    input = input.trim();

    // Iterate over each character in the trimmed input.
    for (const ch of input) {
        // If the character is an opening parenthesis.
        if (ch === "(") {
            // Increase the depth of nested parentheses in `CSS` track lists.
            depth++;

            // Preserve the opening parenthesis in the current track.
            current += ch;
        }

        // Otherwise, if the character is a closing parenthesis.
        else if (ch === ")") {
            // Decrease the depth without allowing negative values.
            depth = Math.max(0, depth - 1);

            // Preserve the closing parenthesis in the current track.
            current += ch;
        }

        // Otherwise, if the character is whitespace and the depth is zero.
        else if (/\s/.test(ch) && depth === 0) {
            // If the current track is not empty.
            if (current) {
                // Add the current track.
                result.push(current);

                // Reset the current track.
                current = "";
            }
        }

        // Otherwise.
        else {
            // Preserve all other characters in the current track.
            current += ch;
        }
    }

    // If the current track is not empty.
    if (current) {
        // Add it.
        result.push(current);
    }

    // Return the parsed tracks.
    return result;
};
