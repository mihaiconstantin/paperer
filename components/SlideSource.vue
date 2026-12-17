<script setup lang="ts">
    // Imports.
    import { computed, type CSSProperties } from "vue";
    import { normalizeOffset } from "../utils/css";

    // Import `paperer` types.
    import type { SlideSourceProps } from "../types/props";

    // Define props.
    const props = withDefaults(defineProps<SlideSourceProps>(), {
        corner: "bottom-right"
    });

    // Resolve the edge offsets using the selected corner as the default.
    const positionStyle = computed<CSSProperties>(() => {
        // Normalize the explicit edge offsets.
        const top = normalizeOffset(props.top);
        const bottom = normalizeOffset(props.bottom);
        const right = normalizeOffset(props.right);
        const left = normalizeOffset(props.left);

        // Determine whether explicit offsets are provided for each axis.
        const hasExplicitY = top !== undefined || bottom !== undefined;
        const hasExplicitX = left !== undefined || right !== undefined;

        // Determine the vertical and horizontal sides of the selected corner.
        const isTop = props.corner.startsWith("top-");
        const isLeft = props.corner.endsWith("-left");

        // Prefer explicit offsets, with fallback to the selected corner.
        return {
            top: hasExplicitY ? (top ?? "auto") : (isTop ? "0px" : "auto"),
            bottom: hasExplicitY ? (bottom ?? "auto") : (isTop ? "auto" : "0px"),
            right: hasExplicitX ? (right ?? "auto") : (isLeft ? "auto" : "0px"),
            left: hasExplicitX ? (left ?? "auto") : (isLeft ? "0px" : "auto")
        };
    });

    // Normalize the optional hyperlink `URL`.
    const resolvedUrl = computed(() => {
        return props.url?.trim() || undefined;
    });
</script>


<template>
    <div class="slide-source" :style="positionStyle">
        <!-- Hyperlinked source. -->
        <a
            v-if="resolvedUrl"
            class="source-link"
            :href="resolvedUrl"
            target="_blank"
            rel="noopener noreferrer"
        >
            <slot>{{ props.text }}</slot>
        </a>

        <!-- Plain-text source. -->
        <span v-else class="source-text">
            <slot>{{ props.text }}</slot>
        </span>
    </div>
</template>


<style scoped>
    /* Default source styling (i.e., layered to allow overriding). */
    @layer components {
        .slide-source {
            font-size: var(--paperer-source-font-size);
            font-weight: 300;
            color: var(--color-muted);
            line-height: normal;
            padding-inline: 0.25rem;
            padding-block: 0.125rem;
            max-width: 100%;
            z-index: 1;
        }
    }

    /* Out-of-flow positioning relative to the containing area. */
    .slide-source {
        position: absolute;
    }

    /* Override the default `slidev` hyperlink styles. */
    .source-link,
    .source-link:hover,
    .source-link:focus {
        border-bottom: var(--paperer-source-link-border-bottom, none);
        text-decoration: var(--paperer-source-link-text-decoration, none);
    }
</style>
