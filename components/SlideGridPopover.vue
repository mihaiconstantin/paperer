<script setup lang="ts">
    // Imports.
    import SlideMain from "./SlideMain.vue";

    // Import `paperer` composables.
    import { useForwardedSlots } from "../composables/useForwardedSlots";

    // Import `paperer` types.
    import type { SlideGridPopoverProps } from "../types/props";

    // Define props.
    const props = withDefaults(defineProps<SlideGridPopoverProps>(), {
        effect: "blur-darken",
        width: "100%",
        height: "85%"
    });

    // Filter slots forwarded to `SlideMain`.
    const mainSlots = useForwardedSlots(["default"]);
</script>


<template>
    <div class="slide-popover" :data-effect="props.effect">
        <SlideMain
            class="grid-popover-main"
            :areas="props.areas"
            :columns="props.columns"
            :reveal="props.reveal"
            :card-width="props.cardWidth"
            :card-align="props.cardAlign"
            :heading-class="props.headingClass"
            :card-class="props.cardClass"
            :area-classes="props.areaClasses"
        >
            <template v-for="name in mainSlots" #[name]>
                <slot :name="name" />
            </template>
        </SlideMain>
    </div>
</template>


<style scoped>
    /* Component defaults (i.e., layered to allow overriding). */
    @layer components {
        /* Grid popover geometry. */
        .slide-popover > .grid-popover-main {
            width: v-bind("props.width");
            height: v-bind("props.height");
            max-width: 100%;
            max-height: 100%;
            min-width: 0;

            /* Avoid duplicating the horizontal popover inset. */
            padding-inline: 0;
        }
    }

    /* Enable pointer interaction only on visible popover areas. */
    .slide-popover:not(.slidev-vclick-hidden) > .grid-popover-main > :deep(:is(.heading, .card):not(.slidev-vclick-hidden)) {
        pointer-events: auto;
    }
</style>
