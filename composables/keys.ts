// Import types.
import type { InjectionKey } from "vue";
import type { GridService } from "../services/GridService";


// Injection key for the `GridService` instance.
export const GRID_SERVICE_KEY: InjectionKey<GridService> = Symbol("GridService");
