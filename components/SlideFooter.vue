<script setup lang="ts">
    // Imports.
    import { computed } from "vue";
    import { useSlideContext, resolveAssetUrl } from "@slidev/client";

    // Import `paperer` types.
    import type { SlideFooterProps } from "../types/props";

    // Get the slide context.
    const { $slidev } = useSlideContext();

    // Define props.
    const props = defineProps<SlideFooterProps>();

    // Get the current date.
    const date = new Date().toLocaleDateString("en-US", {
        year: "numeric",
        month: "short",
        day: "numeric"
    });

    // Resolve the footer logo.
    const resolvedLogo = computed(() => {
        // Prefer the prop, falling back to the theme config.
        const logo = props.logo ?? $slidev.themeConfigs["footer-logo"];

        // If the logo is not defined in the config.
        if (typeof logo !== "string" || !logo.trim()) {
            // Throw an error.
            throw new Error('Missing required `themeConfig`: "footer-logo".');
        }

        // Otherwise, return the resolved asset `URL`.
        return resolveAssetUrl(logo);
    });

    // Resolve the footer logo alt text.
    const resolvedLogoAlt = computed(() => {
        // Prefer the prop, falling back to the theme config, or default to an empty string.
        return String(props.logoAlt ?? $slidev.themeConfigs["footer-logo-alt"] ?? "");
    });

    // Resolve the email address.
    const resolvedEmail = computed(() => {
        // Prefer the prop, falling back to the theme config, or default to an empty string.
        return String(props.email ?? $slidev.themeConfigs["footer-email"] ?? "");
    });
</script>


<template>
    <footer class="footer">
        <!-- Logo. -->
        <div class="logo mr-3">
            <img
                :src="resolvedLogo"
                :alt="resolvedLogoAlt"
                draggable="false"
                class="w-5 dark:brightness-0 dark:invert dark:opacity-75 select-none"
            />
        </div>

        <!-- Date. -->
        <div class="date">
            {{ date }}
        </div>

        <!-- Contact. -->
        <div class="ml-auto mr-5 contact">
            <a :href="`mailto:${resolvedEmail}`" class="">{{
                resolvedEmail
            }}</a>
        </div>

        <!-- Slide number. -->
        <div class="slide-number">
            <SlideCurrentNo class="current-slide-number" />
            <span class="slide-number-separator">&nbsp;/&nbsp;</span>
            <SlidesTotal />
        </div>
    </footer>
</template>


<style scoped>
    /* Component defaults (i.e., layered to allow overriding). */
    @layer components {
        /* Footer layout. */
        .footer {
            padding-inline: var(--paperer-slide-inset-inline);
            font-size: var(--paperer-footer-font-size);
            color: var(--color-lightblue);
            font-weight: 400;
            display: flex;
            align-items: center;

            & .slide-number {
                font-weight: 200;
                display: inline-flex;
                align-items: center;

                & .current-slide-number {
                    font-weight: 400;
                }

                & .slide-number-separator {
                    opacity: 0.9;
                    font-size: 0.8em;
                }
            }
        }
    }

    /* Override the default `Slidev` email link border. */
    .footer a[href^="mailto:"] {
        border-bottom: 0;
    }
</style>
