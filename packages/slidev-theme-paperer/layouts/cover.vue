<script setup lang="ts">
    // Imports.
    import { handleBackground } from "@slidev/client";
    import { computed } from "vue";

    // Import `paperer` types.
    import type { CoverLayoutProps } from "../types/props";

    // Define props.
    const props = defineProps<CoverLayoutProps>();

    // Computed style for the background.
    const style = computed(() => {
        // Destructure the text color from the background.
        const { color, ...bg } = handleBackground(props.background);

        // Return only the background style.
        return bg;
    });
</script>


<template>
    <div class="slidev-layout layout-cover h-full flex flex-col" :style="style">
        <!-- Header. -->
        <header class="my-auto text-center">
            <slot />
        </header>
    </div>
</template>


<style scoped>
    /* Override the normalized slide padding. */
    .layout-cover {
        padding-inline: var(--paperer-cover-padding-inline);
    }

    /* Override the upstream presentation title typography. */
    .layout-cover :deep(h1) {
        font-size: var(--paperer-presentation-title-font-size);
        line-height: var(--paperer-presentation-title-line-height);
        font-weight: var(--paperer-presentation-title-font-weight);
    }
</style>
