<script setup lang="ts">
    // Import `paperer` types.
    import type { SlidePopoverProps } from "../types/props";

    // Define props.
    const props = withDefaults(defineProps<SlidePopoverProps>(), {
        effect: "blur-darken",
        width: "auto"
    });
</script>


<template>
    <div class="slide-popover" :data-effect="props.effect">
        <div class="popover-card" :class="props.cardClass">
            <slot />
        </div>
    </div>
</template>


<style scoped>
    /* Component defaults (i.e., layered to allow overriding). */
    @layer components {
        /* Default card styling (i.e., layered to prioritize `cardClass` classes). */
        .popover-card {
            @apply shadow-4 bg-canvas dark:bg-surface;

            width: v-bind("props.width");
            max-width: 100%;

            padding: var(--paperer-popover-padding);
            border-radius: var(--paperer-card-border-radius);
            font-size: var(--paperer-card-font-size, inherit);
            line-height: var(--paperer-card-line-height, inherit);
        }
    }

    /* Enable pointer interaction only on visible popover cards. */
    .slide-popover:not(.slidev-vclick-hidden) .popover-card {
        pointer-events: auto;
    }
</style>
