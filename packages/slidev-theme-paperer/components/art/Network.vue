<template>
    <svg
        class="art-network"
        viewBox="0 0 1920 1080"
        preserveAspectRatio="xMidYMid slice"
        fill="none"
        aria-hidden="true"
    >
        <!-- Large decorative circles clipped by the slide edges. -->
        <circle cx="56.3" cy="1073.5" r="172.8" class="fill-lightblue/90 dark:fill-lightblue/60" />
        <circle cx="1362.2" cy="-47.6" r="172.8" class="fill-header" />

        <!-- Thin network edges at ten percent opacity. -->
        <g class="stroke-muted" stroke-opacity=".1" stroke-width="1.5">
            <line x1="223.4" y1="601.4" x2="836.7" y2="1003.4" />
            <line x1="99.5" y1="197.7" x2="195.7" y2="573.7" />
            <line x1="1040.8" y1="355.8" x2="223.4" y2="573.6" />
            <line x1="860.2" y1="993.5" x2="1064.5" y2="379.6" />
            <line x1="1088.3" y1="355.8" x2="1591" y2="511.6" />
        </g>

        <!-- Filled network nodes. -->
        <g class="fill-lightblue/90 dark:fill-lightblue/60">
            <circle cx="99.5" cy="188.5" r="9.2" />
            <circle cx="209.5" cy="587.6" r="19.6" />
            <circle cx="1064.6" cy="355.9" r="23.8" />
            <circle cx="850.5" cy="1003.4" r="13.8" />
            <circle cx="1613.7" cy="534.4" r="32.1" />
        </g>
    </svg>
</template>

<style scoped>
.art-network {
    display: block;
    width: 100%;
    height: 100%;
}
</style>
