// Imports.
import { computed, inject, onBeforeUpdate, readonly, shallowRef, type Slots } from "vue";
import { GRID_SERVICE_KEY } from "./keys";
import { GridService } from "../services/GridService";

// Import `paperer` types.
import type { GridArea, GridAreaRow, GridSlot } from "../types/grid";
import type { GridProps } from "../types/props";


// Map grid area tokens to their corresponding slot names.
export const AREA_SLOTS: Record<GridArea, GridSlot> = {
    h1: "heading-1",
    h2: "heading-2",
    c1: "card-1",
    c2: "card-2"
};

// Read present grid areas from the non-reactive `slots` object.
function getAvailableAreas(slots: Slots): GridArea[] {
    //  Get the list of all grid areas.
    const areas: GridArea[] = Object.keys(AREA_SLOTS) as GridArea[];

    // Filter the areas...
    const availableAreas: GridArea[] = areas.filter(
        // ...and retain only areas with active slots.
        (area: GridArea): boolean => {
            // Get the corresponding slot name for the area.
            const slotName: GridSlot = AREA_SLOTS[area];

            // Return if the slot is present and active.
            return Boolean(slots[slotName]);
        }
    );

    // Return the list of available areas.
    return availableAreas;
}

// Composable for resolving reactive grid layout state.
export function useGrid(props: GridProps & Required<Pick<GridProps, "columns" | "cardAlign">>, slots: Slots) {
    // Inject the grid service with lazy fallback.
    const gridService = inject(GRID_SERVICE_KEY, () => new GridService(), true);

    // Track present slots reactively since the `slots` object is not reactive.
    const availableAreasRef = shallowRef<GridArea[]>(getAvailableAreas(slots));

    // Update the reactive list of present areas before each update.
    onBeforeUpdate(() => {
        // Get the next list of present areas.
        const next = getAvailableAreas(slots);

        // Get the previous list of present areas.
        const prev = availableAreasRef.value;

        // If the next list differs from the previous list.
        if (next.length !== prev.length || next.some((area, i) => area !== prev[i])) {
            // Update the reactive list of present areas.
            availableAreasRef.value = next;
        }
    });

    // Resolve `grid-template-areas` area rows.
    const resolvedAreas = computed<GridAreaRow[]>(() => {
        // Resolve the areas based on the provided frontmatter.
        const providedAreas: GridAreaRow[] = props.areas ?? [];

        // Resolve the areas.
        return gridService.resolveAreas(providedAreas, availableAreasRef.value);
    });

    // Derive the `CSS` `grid-template-areas` string from the resolved area rows.
    const gridTemplateAreas = computed<string>(() => {
        // Format the resolved areas into a valid `CSS` string.
        return gridService.getGridTemplateAreas(resolvedAreas.value);
    });

    // Derive the `CSS` `grid-template-rows` string from the resolved area rows.
    const gridTemplateRows = computed<string>(() => {
        // Format the resolved areas into a valid `CSS` string.
        return gridService.getGridTemplateRows(resolvedAreas.value);
    });

    // Derive the `CSS` `grid-template-columns` string.
    const gridTemplateColumns = computed<string>(() => {
        // Provide the valid `CSS` string.
        return gridService.getGridTemplateColumns(resolvedAreas.value, props.columns);
    });

    // Derive the `CSS` card `width` string.
    const cardWidth = computed<string>(() => {
        // Provide the valid `CSS` string.
        return gridService.getCardWidth(props.cardWidth);
    });

    // Derive the `CSS` card `justify-self` string.
    const cardJustifySelf = computed<string>(() => {
        // Provide the valid `CSS` string.
        return gridService.getCardJustifySelf(props.cardWidth, props.cardAlign);
    });

    // Return the reactive grid state.
    return {
        availableAreas: readonly(availableAreasRef),
        gridTemplateAreas,
        gridTemplateRows,
        gridTemplateColumns,
        cardWidth,
        cardJustifySelf
    };
}
