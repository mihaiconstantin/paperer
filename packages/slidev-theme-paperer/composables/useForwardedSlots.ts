// Imports.
import { computed, onBeforeUpdate, shallowRef, toValue, useSlots, type MaybeRefOrGetter } from "vue";


// Composable for resolving forwarded slot names.
export function useForwardedSlots(excluded: MaybeRefOrGetter<readonly string[]> = []) {
    // Get the active slots.
    const slots = useSlots();

    // Track the active slot names reactively since `slots` is not reactive.
    const slotNames = shallowRef<string[]>(Object.keys(slots));

    // Before each component update.
    onBeforeUpdate(() => {
        // Get the next list of active slot names.
        const next = Object.keys(slots);

        // Get the previous list of active slot names.
        const prev = slotNames.value;

        // If the next list differs from the previous list.
        if (next.length !== prev.length || next.some((name, i) => name !== prev[i])) {
            // Update the active slot names.
            slotNames.value = next;
        }
    });

    // Derive the forwarded slot names by filtering out excluded slots.
    const forwardedSlots = computed<string[]>(() => {
        // Resolve the excluded slot names.
        const excludedSlots = toValue(excluded);

        // Filter out excluded slots.
        return slotNames.value.filter(
            (name) => !excludedSlots.includes(name)
        );
    });

    // Return the reactive slot names.
    return forwardedSlots;
}
