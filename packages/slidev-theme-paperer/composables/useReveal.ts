// Imports.
import { computed, inject, onUnmounted, useId, watch, type Ref } from "vue";
import { useSlideContext } from "@slidev/client";
import { REVEAL_SERVICE_KEY } from "./keys";
import { RevealService } from "../services/RevealService";

// Import `paperer` types.
import type { GridArea } from "../types/grid";
import type { RevealRangeMap } from "../types/reveal";
import type { RevealProps } from "../types/props";


// Composable for resolving reactive area reveal state.
export function useReveal(props: RevealProps, areas: Readonly<Ref<readonly GridArea[]>>) {
    // Inject the reveal service with lazy fallback.
    const revealService = inject(REVEAL_SERVICE_KEY, () => new RevealService(), true);

    // Get the current `Slidev` click state and context.
    const { $clicks, $clicksContext } = useSlideContext();

    // Normalize the `reveal` frontmatter mapping into ranges per area.
    const revealRanges = computed<RevealRangeMap>(() => {
        // Resolve the normalized ranges for all areas.
        return revealService.resolveRanges(props.reveal);
    });

    // Compute the highest finite transition click required by active areas.
    const maxClick = computed<number>(() => {
        // Calculate the maximum click across rendered areas only.
        return revealService.getMaxClick(areas.value, revealRanges.value);
    });

    // Create a unique registration key so multiple instances never collide.
    const registrationId = `paperer-reveal-${useId()}`;

    // Track whether the reveal click bounds are registered.
    let isRegistered = false;

    // Watch...
    watch(
        // ...the maximum click required by active areas.
        maxClick,

        // Reactively synchronize the reveal click bounds with `Slidev`.
        (max) => {
            // If the `Slidev` click context is unavailable.
            if (!$clicksContext) {
                // Return early.
                return;
            }

            // If the maximum click is greater than zero.
            if (max > 0) {
                // Register the reveal click bounds.
                $clicksContext.register(registrationId, { delta: 0, max });

                // Mark the registration.
                isRegistered = true;
            }

            // Otherwise, if the reveal click bounds are currently registered.
            else if (isRegistered) {
                // Unregister.
                $clicksContext.unregister(registrationId);

                // Mark the registration as removed.
                isRegistered = false;
            }
        },

        // Run the watcher immediately.
        { immediate: true }
    );

    // Clean up reveal click bounds on unmount.
    onUnmounted(() => {
        // If the reveal click bounds are currently registered.
        if (isRegistered) {
            // Attempt to unregister the reveal click bounds.
            $clicksContext?.unregister(registrationId);

            // Mark the registration as removed.
            isRegistered = false;
        }
    });

    // Resolve `Slidev`-compatible visibility classes for a single area.
    const getAreaClasses = (area: GridArea, click: number): Record<string, boolean> | undefined => {
        // Get the normalized visibility ranges for the area.
        const ranges = revealRanges.value[area];

        // If the area is always visible.
        if (revealService.isAlwaysVisible(ranges)) {
            // Omit visibility classes.
            return undefined;
        }

        // Otherwise, get the visibility state at the current click.
        const state = revealService.getVisibilityState(ranges, click);

        // Map the visibility state to `Slidev` click classes.
        return {
            "slidev-vclick-target": true,
            "slidev-vclick-hidden": !state.visible,
            "slidev-vclick-current": state.current,
            "slidev-vclick-prior": state.prior
        };
    };

    // Derive `Slidev`-compatible visibility classes per grid area.
    const areaRevealClasses = computed<Record<GridArea, Record<string, boolean> | undefined>>(() => {
        // If the `Slidev` click context is unavailable.
        if (!$clicksContext) {
            // Keep all areas visible by default.
            return {
                h1: undefined,
                h2: undefined,
                c1: undefined,
                c2: undefined
            };
        }

        // Otherwise, get the current slide-local click index.
        const click = $clicks.value;

        // Evaluate visibility classes for each area.
        return {
            h1: getAreaClasses("h1", click),
            h2: getAreaClasses("h2", click),
            c1: getAreaClasses("c1", click),
            c2: getAreaClasses("c2", click)
        };
    });

    // Return the reactive reveal bindings.
    return {
        areaRevealClasses
    };
}
