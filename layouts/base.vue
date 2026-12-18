<script setup lang="ts">
    // Imports.
    import SlideHeader from "../components/SlideHeader.vue";
    import SlideMain from "../components/SlideMain.vue";
    import SlideFooter from "../components/SlideFooter.vue";

    // Import `paperer` composables.
    import { useForwardedSlots } from "../composables/useForwardedSlots";

    // Import `paperer` types.
    import type { BaseLayoutProps } from "../types/props";

    // Define props.
    const props = defineProps<BaseLayoutProps>();

    // Filter slots forwarded to `SlideMain`.
    const mainSlots = useForwardedSlots([
        "title", "subtitle", "background", "overlay", "default"
    ]);
</script>


<template>
    <div class="slidev-layout layout-base">
        <!-- Optional out-of-flow background. -->
        <div v-if="$slots.background" class="slide-background">
            <slot name="background" />
        </div>

        <!-- Header. -->
        <SlideHeader
            :slide-title="props.slideTitle"
            :slide-subtitle="props.slideSubtitle"
        >
            <template v-if="$slots.title" #title>
                <slot name="title" />
            </template>

            <template v-if="$slots.subtitle" #subtitle>
                <slot name="subtitle" />
            </template>
        </SlideHeader>

        <!-- Main content. -->
        <SlideMain
            :areas="props.areas"
            :reveal="props.reveal"
            :columns="props.columns"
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

        <!-- Footer. -->
        <SlideFooter :email="props.email" />

        <!-- Optional out-of-flow overlay. -->
        <div v-if="$slots.overlay" class="slide-overlay">
            <slot name="overlay" />
        </div>
    </div>
</template>


<style scoped>
    /* Component defaults (i.e., layered to allow overriding). */
    @layer components {
        /* Base layout. */
        .layout-base {
            @apply font-300;

            /* Define the grid. */
            display: grid;
            grid-template-rows: auto minmax(0, 1fr) auto;
            row-gap: var(--paperer-slide-row-gap);
        }
    }

    /* Layout geometry that competes with unlayered slide styles. */
    .layout-base {
        /* Override the normalized slide padding. */
        padding-top: var(--paperer-base-padding-top);
        padding-bottom: var(--paperer-base-padding-bottom);

        /* Define the slide height. */
        height: 100%;
    }
</style>
