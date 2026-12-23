<script setup lang="ts">
    // Imports.
    import { handleBackground, resolveAssetUrl } from "@slidev/client";
    import { computed } from "vue";
    import Pulse from "../components/art/Pulse.vue";

    // Import `paperer` types.
    import type { IntroLayoutProps } from "../types/props";

    // Define props.
    const props = defineProps<IntroLayoutProps>();

    // Computed style for the background.
    const style = computed(() => {
        // Destructure the text color from the background.
        const { color, ...bg } = handleBackground(props.background);

        // Return only the background style.
        return bg;
    });
</script>


<template>
    <div class="slidev-layout layout-intro h-full flex flex-col" :style="style">
        <!-- Header. -->
        <header class="mb-auto mt-40 text-center">
            <div class="intro-title" role="heading" aria-level="1">
                <slot name="title" />
            </div>
            <div v-if="$slots.subtitle" class="intro-subtitle">
                <slot name="subtitle" />
            </div>
        </header>

        <!-- Details. -->
        <section class="text-right space-y-0.5 mb-10">
            <slot name="author" />
            <slot name="contact" />
        </section>

        <!-- Footer -->
        <footer class="self-center">
            <Pulse :duration="5" :scale="1.05">
                <img
                    :src="props.logo ? resolveAssetUrl(props.logo) : undefined"
                    :alt="props.logoAlt"
                    draggable="false"
                    class="logo-color-animation w-33 select-none"
                />
            </Pulse>
        </footer>
    </div>
</template>


<style scoped>
    /* Override the normalized slide padding. */
    .layout-intro {
        padding-inline: var(--paperer-intro-padding-inline);
        padding-block-end: var(--paperer-intro-padding-block-end);
    }

    /* Override the upstream presentation title typography. */
    .layout-intro :deep(h1) {
        font-size: var(--paperer-presentation-title-font-size);
        line-height: var(--paperer-presentation-title-line-height);
        font-weight: var(--paperer-presentation-title-font-weight);
    }

    /* Component defaults (i.e., layered to allow overriding). */
    @layer components {
        /* Presentation title typography. */
        .intro-title {
            font-size: var(--paperer-presentation-title-font-size);
            line-height: var(--paperer-presentation-title-line-height);
            font-weight: var(--paperer-presentation-title-font-weight);
        }

        /* Presentation subtitle typography. */
        .intro-subtitle {
            margin-top: 0.5rem;
            font-size: var(--paperer-presentation-subtitle-font-size);
            font-weight: var(--paperer-presentation-subtitle-font-weight);
        }

        /* Author and contact typography. */
        .layout-intro section :deep(p) {

            &:nth-of-type(1) {
                font-weight: var(--paperer-presentation-author-font-weight);
                font-size: var(--paperer-presentation-author-font-size);
            }

            &:nth-of-type(2) {
                color: var(--color-darkblue);
                font-weight: var(--paperer-presentation-contact-font-weight);
                font-size: var(--paperer-presentation-contact-font-size);
                text-decoration: none;
            }
        }
    }

    /* Animate the logo colors in dark mode. */
    html.dark .logo-color-animation {
        opacity: 0.75;
        animation: logo-color-animation 5s cubic-bezier(0.45, 0.05, 0.55, 0.95)
            infinite;
    }

    /* Define the dark-mode color animation. */
    @keyframes logo-color-animation {
        0%,
        100% {
            filter: brightness(0) invert(1) hue-rotate(0deg);
        }

        50% {
            filter: brightness(0.8) invert(1) hue-rotate(180deg);
        }
    }

    /* Respect reduced-motion preferences. */
    @media (prefers-reduced-motion: reduce) {
        html.dark .logo-color-animation {
            animation: none;
        }
    }
</style>
