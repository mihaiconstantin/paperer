<script setup lang="ts">
    // Import `paperer` types.
    import type { SlideCalloutProps } from "../types/props";

    // Define props.
    const props = withDefaults(defineProps<SlideCalloutProps>(), {
        tail: "right",
        float: true
    });
</script>


<template>
    <div
        class="slide-callout"
        :class="{ 'is-floating': props.float }"
        :data-tail="props.tail"
    >
        <slot />
    </div>
</template>


<style scoped>
    /* Component defaults (i.e., layered to allow overriding). */
    @layer components {
        .slide-callout {
            @apply filter-shadow-2 bg-canvas dark:bg-surface;

            position: relative;
            display: flex;
            flex-direction: column;
            justify-content: center;
            width: fit-content;

            padding: var(--paperer-callout-padding, var(--paperer-card-padding));
            border-radius: var(--paperer-callout-border-radius, var(--paperer-card-border-radius));

            font-size: var(--paperer-callout-font-size, var(--paperer-card-font-size, inherit));
            font-weight: var(--paperer-callout-font-weight, inherit);
            line-height: var(--paperer-card-line-height, inherit);
        }
    }

    /* Enable pointer interaction only when visible (e.g., inside `.slide-overlay`). */
    .slide-callout:not(.slidev-vclick-hidden) {
        pointer-events: auto;
    }

    /* Directional tail inheriting background from the callout. */
    .slide-callout:not([data-tail="none"])::after {
        content: "";
        position: absolute;
        width: var(--paperer-callout-tail-size);
        height: var(--paperer-callout-tail-size);
        pointer-events: none;
        background-color: inherit;

        /* Clip the inner half so only the protruding triangle shows. */
        clip-path: polygon(0 0, 100% 0, 100% 100%, calc(100% - 0.5px) 100%, 0 0.5px);
    }

    /* Right-pointing tail and horizontal float axis. */
    .slide-callout[data-tail="right"] {
        --callout-float-x: calc(-1 * var(--paperer-callout-float-distance));
        --callout-float-y: 0;

        &::after {
            left: calc(100% - var(--paperer-callout-tail-overlap));
            top: 50%;
            transform: translate(-50%, -50%) rotate(45deg);
        }
    }

    /* Bottom-pointing tail and vertical float axis. */
    .slide-callout[data-tail="bottom"] {
        --callout-float-x: 0;
        --callout-float-y: calc(-1 * var(--paperer-callout-float-distance));

        &::after {
            top: calc(100% - var(--paperer-callout-tail-overlap));
            left: 50%;
            transform: translate(-50%, -50%) rotate(135deg);
        }
    }

    /* Left-pointing tail and horizontal float axis. */
    .slide-callout[data-tail="left"] {
        --callout-float-x: var(--paperer-callout-float-distance);
        --callout-float-y: 0;

        &::after {
            right: calc(100% - var(--paperer-callout-tail-overlap));
            top: 50%;
            transform: translate(50%, -50%) rotate(225deg);
        }
    }

    /* Top-pointing tail and vertical float axis. */
    .slide-callout[data-tail="top"] {
        --callout-float-x: 0;
        --callout-float-y: var(--paperer-callout-float-distance);

        &::after {
            bottom: calc(100% - var(--paperer-callout-tail-overlap));
            left: 50%;
            transform: translate(-50%, 50%) rotate(315deg);
        }
    }

    /* Tailless callout float axis. */
    .slide-callout[data-tail="none"] {
        --callout-float-x: 0;
        --callout-float-y: calc(-1 * var(--paperer-callout-float-distance));
    }

    /* Oscillation using CSS `translate` so `v-drag` `transform` works. */
    .slide-callout.is-floating {
        animation: callout-float var(--paperer-callout-float-duration) ease-in-out infinite;
    }

    @keyframes callout-float {
        0%,
        100% {
            translate: 0 0;
        }
        50% {
            translate: var(--callout-float-x) var(--callout-float-y);
        }
    }

    /* Respect reduced-motion preferences. */
    @media (prefers-reduced-motion: reduce) {
        .slide-callout.is-floating {
            animation: none;
        }
    }
</style>
