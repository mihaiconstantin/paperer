// Imports.
import { defineAppSetup } from "@slidev/types";
import { GRID_SERVICE_KEY, REVEAL_SERVICE_KEY } from "../composables/keys";
import { GridService } from "../services/GridService";
import { RevealService } from "../services/RevealService";


// Configure the `Vue` application.
export default defineAppSetup(({ app }) => {
    // Register the grid service.
    app.provide(GRID_SERVICE_KEY, new GridService());

    // Register the reveal service.
    app.provide(REVEAL_SERVICE_KEY, new RevealService());
});
