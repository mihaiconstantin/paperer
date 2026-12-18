// Import types.
import type { InjectionKey } from "vue";
import type { GridService } from "../services/GridService";
import type { RevealService } from "../services/RevealService";


// Injection key for the `GridService` instance.
export const GRID_SERVICE_KEY: InjectionKey<GridService> = Symbol("GridService");

// Injection key for the `RevealService` instance.
export const REVEAL_SERVICE_KEY: InjectionKey<RevealService> = Symbol("RevealService");
