// Imports.
import { defineKatexSetup } from "@slidev/types";

// Configure KaTeX.
export default defineKatexSetup(() => {
    return {
        // Define macros.
        macros: {
            // Adaptive colors macro.
            "\\col": "\\htmlClass{math-#1}{#2}"
        },

        // Allow CSS classes in equations.
        trust: (context) => context.command === "\\htmlClass",

        // Allow KaTeX HTML extensions.
        strict: "ignore"
    };
});
