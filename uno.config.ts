// Define the steps for the color ramps.
const steps = [50, 100, 200, 300, 400, 500, 600, 700, 800, 900, 950] as const;

// Generate a color string based on a given name.
function color(name: string) {
    return `rgb(from var(--color-${name}) r g b / <alpha-value>)`;
}

// Generate a color ramp object based on a given name.
function ramp(name: string) {
    return {
        DEFAULT: color(name),
        ...Object.fromEntries(
            steps.map(step => [step, color(`${name}-${step}`)]),
        )
    };
}

// Export the configuration object for the `paperer` theme.
export default {
    // Define shortcuts.
    shortcuts: {
        "bg-main": "bg-canvas",
        "text-main": "text-ink",
        "card-plain": "shadow-none bg-transparent p-0",
        "card-fit": "self-center",
        "card-fit-auto-width": "self-center justify-self-center w-fit max-w-full"
    },

    // Define the theme configuration.
    theme: {
        // Colors.
        colors: {
            // `LaTeX` colors (i.e., the fixed name is adaptive to the dark mode).
            darkdarkblue: ramp("darkdarkblue"),
            darkblue: ramp("darkblue"),
            darkgreen: ramp("darkgreen"),
            darkred: ramp("darkred"),
            darkorange: ramp("darkorange"),
            darkyellow: ramp("darkyellow"),
            lightblue: ramp("lightblue"),
            rose: ramp("rose"),
            gray: ramp("gray"),

            // Fixed colors.
            white: color("white"),
            black: color("black"),
            lightyellow: color("lightyellow"),

            // Adaptive colors for slide roles.
            canvas: color("canvas"),
            surface: color("surface"),
            ink: color("ink"),
            muted: color("muted"),
            line: color("line"),
            highlight: color("highlight"),
            header: color("header")
        }
    },

    // Define rules for custom utilities.
    rules: [
        // Define a rule for shadow levels.
        [
            /^shadow-([1-5])$/,
            ([, level]) => ({
                "box-shadow": `var(--shadow-${level})`
            })
        ],

        // Define a rule for filter shadow levels.
        [
            /^filter-shadow-(none|[1-5])$/,
            ([, level]) => ({
                "filter": level === "none" ? "none" : `var(--shadow-${level}-filter)`
            })
        ]
    ]
}
