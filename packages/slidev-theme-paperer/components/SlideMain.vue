<script setup lang="ts">
    // Imports.
    import { useSlots } from "vue";

    // Import `paperer` types.
    import type { SlideMainProps } from "../types/props";

    // Import `paperer` composables.
    import { useGrid } from "../composables/useGrid";
    import { useReveal } from "../composables/useReveal";

    // Get active slots.
    const slots = useSlots();

    // Define props.
    const props = withDefaults(defineProps<SlideMainProps>(), {
        columns: "1fr 1fr",
        cardAlign: "center"
    });

    // Resolve reactive grid and layout bindings.
    const {
        availableAreas,
        gridTemplateAreas,
        gridTemplateRows,
        gridTemplateColumns,
        cardWidth,
        cardJustifySelf
    } = useGrid(props, slots);

    // Resolve reactive reveal bindings.
    const { areaRevealClasses } = useReveal(props, availableAreas);
</script>


<template>
    <main class="main">
        <!-- Heading 1. -->
        <div
            v-if="$slots['heading-1']"
            class="heading area-h1"
            :class="[areaRevealClasses.h1, props.headingClass, props.areaClasses?.h1]"
        >
            <slot name="heading-1">Heading 1...</slot>
        </div>

        <!-- Heading 2. -->
        <div
            v-if="$slots['heading-2']"
            class="heading area-h2"
            :class="[areaRevealClasses.h2, props.headingClass, props.areaClasses?.h2]"
        >
            <slot name="heading-2">Heading 2...</slot>
        </div>

        <!-- Card 1. -->
        <article
            v-if="$slots['card-1']"
            class="card area-c1"
            :class="[areaRevealClasses.c1, props.cardClass, props.areaClasses?.c1]"
        >
            <slot name="card-1">Card 1...</slot>
        </article>

        <!-- Card 2. -->
        <article
            v-if="$slots['card-2']"
            class="card area-c2"
            :class="[areaRevealClasses.c2, props.cardClass, props.areaClasses?.c2]"
        >
            <slot name="card-2">Card 2...</slot>
        </article>
    </main>
</template>


<style scoped>
    /* Component defaults (i.e., layered to allow overriding). */
    @layer components {
        /* Main content layout. */
        .main {
            display: grid;
            grid-template-areas: v-bind(gridTemplateAreas);
            grid-template-rows: v-bind(gridTemplateRows);
            grid-template-columns: v-bind(gridTemplateColumns);
            height: 100%;
            min-height: 0;

            row-gap: var(--paperer-slide-row-gap);
            column-gap: var(--paperer-slide-column-gap);
            padding-inline: var(--paperer-slide-inset-inline);

            .area-h1 {
                grid-area: h1;
            }

            .area-h2 {
                grid-area: h2;
            }

            .area-c1 {
                grid-area: c1;
            }

            .area-c2 {
                grid-area: c2;
            }
        }

        /* Heading layout and appearance. */
        .heading {
            @apply shadow-3 bg-canvas dark:bg-surface;

            display: grid;
            align-items: center;
            position: relative;

            padding-inline-start: var(--paperer-heading-padding-inline-start);
            border-radius: var(--paperer-card-border-radius);
            font-size: var(--paperer-heading-font-size);
            line-height: var(--paperer-heading-line-height, inherit);
        }

        /* Card layout and appearance. */
        .card {
            @apply shadow-3 bg-canvas dark:bg-surface;

            width: v-bind(cardWidth);
            justify-self: v-bind(cardJustifySelf);
            min-height: 0;
            position: relative;

            padding: var(--paperer-card-padding);
            border-radius: var(--paperer-card-border-radius);
            font-size: var(--paperer-card-font-size, inherit);
            line-height: var(--paperer-card-line-height, inherit);
        }
    }
</style>
