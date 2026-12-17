<script setup lang="ts">
    // Import `paperer` types.
    import type { PulseProps } from "../../types/props";

    // Define props.
    const props = withDefaults(defineProps<PulseProps>(), {
        duration: 5,
        scale: 1.05,
        easing: "cubic-bezier(0.45, 0.05, 0.55, 0.95)"
    });
</script>


<template>
    <div
        class="pulse"
        :style="{
            '--pulse-duration': `${props.duration}s`,
            '--pulse-scale': props.scale,
            '--pulse-easing': props.easing
        }"
    >
        <slot />
    </div>
</template>


<style scoped>
    /* Continuously pulse the element. */
    .pulse {
        animation: pulse var(--pulse-duration) var(--pulse-easing) infinite;
        transform-origin: center;
    }

    /* Define the pulse animation. */
    @keyframes pulse {
        0%,
        100% {
            transform: scale(1);
        }

        50% {
            transform: scale(var(--pulse-scale));
        }
    }

    /* Respect reduced-motion preferences. */
    @media (prefers-reduced-motion: reduce) {
        .pulse {
            animation: none;
        }
    }
</style>
