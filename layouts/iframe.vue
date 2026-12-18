<script setup lang="ts">
    // Imports.
    import { computed, type CSSProperties } from "vue";
    import BaseLayout from "./base.vue";

    // Import `paperer` composables.
    import { useForwardedSlots } from "../composables/useForwardedSlots";

    // Import `paperer` types.
    import type { AreaClasses } from "../types/appearance";
    import type { IframeLayoutProps } from "../types/props";

    // Forward undeclared props explicitly.
    defineOptions({ inheritAttrs: false });

    // Define props.
    const props = withDefaults(defineProps<IframeLayoutProps>(), {
        iframeScale: 1,
        iframeCard: "c2",
        iframeTitle: "Embedded Web Page"
    });

    // Normalize target card area (`"c1"` or `"c2"`).
    const targetCard = computed<"c1" | "c2">(() =>
        props.iframeCard === "c1" ? "c1" : "c2"
    );

    // Map target area token to its corresponding `BaseLayout` slot name.
    const iframeSlotName = computed<"card-1" | "card-2">(() =>
        targetCard.value === "c1" ? "card-1" : "card-2"
    );

    // Forward only provided slots, excluding `default` and the iframe card slot.
    const forwardedSlots = useForwardedSlots(() => [
        iframeSlotName.value,
        "default"
    ]);

    // Guard against nonsensical scale values.
    const normalizedScale = computed(() => {
        // Get the scale.
        const value = Number(props.iframeScale);

        // Return a safe scale value.
        return Number.isFinite(value) && value > 0 ? value : 1;
    });

    // Inverse stage size that compensates for `--iframe-scale`.
    const scaleInvertPercent = computed(
        () => `${(1 / normalizedScale.value) * 100}%`
    );

    // Custom `CSS` properties for stage size and iframe zoom.
    const viewportStyle = computed<CSSProperties>(() => ({
        "--iframe-scale": normalizedScale.value,
        "--iframe-stage-size": scaleInvertPercent.value
    }));

    // Prepend `@layer components` `card-flush` to the iframe for clean user overrides.
    const mergedAreaClasses = computed<AreaClasses>(() => ({
        ...props.areaClasses,
        [targetCard.value]: ["card-flush", props.areaClasses?.[targetCard.value]]
    }));
</script>


<template>
    <BaseLayout v-bind="$attrs" :area-classes="mergedAreaClasses">
        <!-- Forward all non-iframe slots (i.e., `heading-*`, `card-*`, and `overlay`). -->
        <template v-for="name in forwardedSlots" #[name]>
            <slot :name="name" />
        </template>

        <!-- Render the scaled iframe inside the selected card. -->
        <template #[iframeSlotName]>
            <div class="iframe-viewport" :style="viewportStyle">
                <div class="iframe-stage">
                    <iframe
                        class="iframe-frame"
                        :src="props.iframeUrl"
                        :title="props.iframeTitle"
                    />
                </div>
            </div>
        </template>
    </BaseLayout>
</template>


<style scoped>
    /* Clip the inverse-scaled stage to the card's inner box. */
    .iframe-viewport {
        position: relative;
        flex: 1;
        min-height: 0;
        width: 100%;
        height: 100%;
        overflow: hidden;
    }

    /* Ensure `scale < 1` does not expand the card. */
    .iframe-stage {
        position: absolute;
        inset-block-start: 0;
        inset-inline-start: 0;
        width: var(--iframe-stage-size);
        height: var(--iframe-stage-size);
    }

    /* Iframe scaling. */
    .iframe-frame {
        display: block;
        border: 0;
        width: calc(100% * var(--slidev-slide-scale, 1));
        height: calc(100% * var(--slidev-slide-scale, 1));
        transform: scale(calc(var(--iframe-scale) / var(--slidev-slide-scale, 1)));
        transform-origin: top left;
    }
</style>
