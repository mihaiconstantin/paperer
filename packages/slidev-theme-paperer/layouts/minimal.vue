<script setup lang="ts">
    // Imports.
    import SlideMain from "../components/SlideMain.vue";

    // Import `paperer` composables.
    import { useForwardedSlots } from "../composables/useForwardedSlots";

    // Import `paperer` types.
    import type { SlideMainProps } from "../types/props";

    // Define props forwarded to `SlideMain`.
    const props = defineProps<SlideMainProps>();

    // Filter slots forwarded to `SlideMain`.
    const mainSlots = useForwardedSlots([
        "background", "overlay", "default"
    ]);
</script>


<template>
    <div class="slidev-layout layout-minimal">
        <!-- Optional out-of-flow background. -->
        <div v-if="$slots.background" class="slide-background">
            <slot name="background" />
        </div>

        <!-- Main content. -->
        <SlideMain v-bind="props">
            <template v-for="name in mainSlots" #[name]>
                <slot :name="name" />
            </template>
        </SlideMain>

        <!-- Optional out-of-flow overlay. -->
        <div v-if="$slots.overlay" class="slide-overlay">
            <slot name="overlay" />
        </div>
    </div>
</template>


<style scoped>
    /* Component defaults (i.e., layered to allow overriding). */
    @layer components {
        /* Minimal layout. */
        .layout-minimal {
            @apply font-300;

            /* Define the grid. */
            display: grid;
            grid-template-rows: minmax(0, 1fr);
        }
    }

    /* Layout geometry that competes with unlayered slide styles. */
    .layout-minimal {
        /* Override the normalized slide padding. */
        padding-block: var(--paperer-minimal-padding-block);

        /* Define the slide height. */
        height: 100%;
    }
</style>
