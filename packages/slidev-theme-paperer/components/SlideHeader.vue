<script setup lang="ts">
    // Imports.
    import { computed } from "vue";

    // Import `paperer` art.
    import Stripes from "./art/Stripes.vue";

    // Import `paperer` types.
    import type { SlideHeaderProps } from "../types/props";

    // Define props.
    const props = withDefaults(defineProps<SlideHeaderProps>(), {
        slideTitle: "Slide Title",
        slideSubtitle: "Slide Subtitle"
    });

    // Determine if a subtitle needs to be shown.
    const slideSubtitle = computed(() => {
        // If the subtitle is empty or only whitespace.
        if (!props.slideSubtitle || !props.slideSubtitle.trim()) {
            // Return null to indicate no subtitle.
            return null;
        }

        // Otherwise, return the subtitle as-is.
        return props.slideSubtitle;
    });
</script>


<template>
    <header class="header" :class="{ 'no-subtitle': !($slots.subtitle || slideSubtitle) }">
        <!-- Stripes art. -->
        <Stripes class="stripes stroke-surface dark:stroke-lightblue" />

        <!-- Slide title. -->
        <div class="title">
            <slot name="title">{{ props.slideTitle }}</slot>
        </div>

        <!-- Slide subtitle. -->
        <div v-if="$slots.subtitle || slideSubtitle" class="subtitle">
            <slot name="subtitle">{{ slideSubtitle }}</slot>
        </div>
    </header>
</template>


<style scoped>
    /* Component defaults (i.e., layered to allow overriding). */
    @layer components {
        /* Header layout. */
        .header {
            @apply bg-header text-white dark:text-ink rounded-r-full shadow-1;

            /* Contextual inline code appearance. */
            --slidev-code-background: color-mix(in srgb, currentColor 10%, transparent);
            --paperer-inline-code-link-color: currentColor;

            display: grid;
            grid-template-columns: var(--paperer-slide-inset-inline) minmax(0, 1fr);
            grid-template-rows: minmax(0, 2fr) minmax(0, 1fr);
            height: var(--paperer-header-height);
            justify-self: start;

            box-sizing: border-box;
            width: fit-content;
            min-width: calc(50% - var(--paperer-slide-column-gap) / 2);
            max-width: calc(100% - var(--paperer-slide-inset-inline));
            padding-right: var(--paperer-header-padding-right);

            .stripes {
                grid-column: 1;
                grid-row: 1 / -1;
                min-height: 0;
                width: 100%;
                height: 100%;
            }

            .title {
                padding-left: var(--paperer-header-title-padding-left);
                align-self: end;

                /* Use a smaller title font size when a subtitle is present. */
                font-size: var(--paperer-header-title-font-size);
            }

            .subtitle {
                @apply text-lightblue dark:text-muted;

                align-self: start;
                line-height: 1.1;
                font-size: var(--paperer-header-subtitle-font-size);
            }

            /* Adjust the header layout and title font size when there is no subtitle. */
            &.no-subtitle {
                grid-template-rows: minmax(0, 1fr);

                .title {
                    align-self: center;

                    /* Use a larger font size. */
                    font-size: var(--paperer-header-title-font-size-no-subtitle);
                }
            }
        }
    }
</style>
