<script setup lang="ts">
    // Imports.
    import { computed, ref, unref } from "vue";
    import { useSlideContext } from "@slidev/client";

    // Import `paperer` types.
    import type { SlideCanvasProps } from "../types/props";

    // Get the current `Slidev` render context.
    const { $renderContext } = useSlideContext();

    // Define props.
    const props = withDefaults(defineProps<SlideCanvasProps>(), {
        initialScale: 1,
        initialX: 0,
        initialY: 0,
        minScale: 0.05,
        maxScale: 6
    });

    // Enable interaction only in active slide views (i.e., not `overview` or `previewNext`).
    const isInteractive = computed(() => {
        const ctx = unref($renderContext);

        return !ctx || ctx === "slide" || ctx === "presenter";
    });

    // Viewport reference and reactive transform state.
    const viewportRef = ref<HTMLElement | null>(null);
    const scale = ref(props.initialScale);
    const tx = ref(props.initialX);
    const ty = ref(props.initialY);
    const dragging = ref(false);

    // Active pointer tracking for single-pointer panning.
    let activePointerId: number | null = null;
    let lastX = 0;
    let lastY = 0;

    // Measure `Slidev`'s live ancestor `CSS` transform scale.
    const getSlideScale = (): number => {
        const el = viewportRef.value;

        // Fall back to `1` if the viewport is unmounted or has zero width.
        if (!el || el.offsetWidth === 0) {
            return 1;
        }

        // Compare the rendered screen width to the unscaled layout width.
        const measuredScale = el.getBoundingClientRect().width / el.offsetWidth;

        // Return the measured scale if positive, otherwise fall back to `1`.
        if (measuredScale > 0) {
            return measuredScale;
        }

        return 1;
    };

    // Start panning on primary mouse or touch input (leave stylus pen to `Slidev` drawing).
    const onPointerDown = (e: PointerEvent) => {
        // Ignore non-interactive views, non-primary buttons, and stylus pens.
        if (!isInteractive.value || e.button !== 0 || e.pointerType === "pen") {
            return;
        }

        const el = viewportRef.value;

        // Do nothing if the viewport element is unavailable.
        if (!el) {
            return;
        }

        // Prevent `Slidev` from interpreting the drag as slide navigation.
        e.stopPropagation();

        // Record the active pointer and start dragging.
        dragging.value = true;
        activePointerId = e.pointerId;
        lastX = e.clientX;
        lastY = e.clientY;

        // Capture the pointer so dragging continues even if the cursor leaves the card.
        el.setPointerCapture(e.pointerId);
    };

    // Translate the stage while dragging.
    const onPointerMove = (e: PointerEvent) => {
        // Only respond to movement from the active dragging pointer.
        if (!dragging.value || e.pointerId !== activePointerId) {
            return;
        }

        // Prevent drag movement from bubbling to parent handlers.
        e.stopPropagation();

        // Convert screen-pixel movement into unscaled slide pixels.
        const slideScale = getSlideScale();
        tx.value += (e.clientX - lastX) / slideScale;
        ty.value += (e.clientY - lastY) / slideScale;

        // Store the current pointer coordinates for the next movement delta.
        lastX = e.clientX;
        lastY = e.clientY;
    };

    // Stop panning and release pointer capture safely.
    const onPointerUp = (e: PointerEvent) => {
        // Ignore release events from other pointers.
        if (e.pointerId !== activePointerId) {
            return;
        }

        // Prevent the pointer release from bubbling to parent handlers.
        e.stopPropagation();

        // Clear the active drag state.
        dragging.value = false;
        activePointerId = null;

        // Release pointer capture only if it is still held.
        const el = viewportRef.value;

        if (el && el.hasPointerCapture(e.pointerId)) {
            el.releasePointerCapture(e.pointerId);
        }
    };

    // Apply cursor-anchored wheel zoom.
    const onWheel = (e: WheelEvent) => {
        // Ignore wheel events in non-interactive views.
        if (!isInteractive.value) {
            return;
        }

        const el = viewportRef.value;

        // Do nothing if the viewport element is unavailable.
        if (!el) {
            return;
        }

        // Stop page scrolling, browser pinch-zooming, and `Slidev` wheel navigation.
        e.preventDefault();
        e.stopPropagation();

        // Compute the cursor position relative to the viewport in unscaled slide pixels.
        const rect = el.getBoundingClientRect();
        const slideScale = getSlideScale();
        const localX = (e.clientX - rect.left) / slideScale;
        const localY = (e.clientY - rect.top) / slideScale;

        // Normalize `DOM_DELTA_LINE` (Firefox mouse wheels) to pixels.
        let deltaY = e.deltaY;

        if (e.deltaMode === 1) {
            deltaY = e.deltaY * 32;
        }

        // Boost sensitivity for trackpad pinch gestures (emitted with `ctrlKey`).
        let sensitivity = 0.0015;

        if (e.ctrlKey) {
            sensitivity = 0.01;
        }

        // Compute the scale factor and clamp the resulting scale within bounds.
        const factor = Math.exp(-deltaY * sensitivity);
        const nextScale = Math.min(
            props.maxScale,
            Math.max(props.minScale, scale.value * factor)
        );

        // Adjust the stage offset so the point under the cursor stays pinned in place.
        const ratio = nextScale / scale.value;
        tx.value = localX - (localX - tx.value) * ratio;
        ty.value = localY - (localY - ty.value) * ratio;
        scale.value = nextScale;
    };

    // Reset the canvas to its initial view on double-click.
    const reset = (e: MouseEvent) => {
        // Ignore double-clicks in non-interactive views.
        if (!isInteractive.value) {
            return;
        }

        // Prevent the double-click from bubbling to parent handlers.
        e.stopPropagation();

        // Restore the initial scale and offset.
        scale.value = props.initialScale;
        tx.value = props.initialX;
        ty.value = props.initialY;
    };

    // Inline transform style for the stage wrapper.
    const stageStyle = computed(() => ({
        transform: `translate(${tx.value}px, ${ty.value}px) scale(${scale.value})`
    }));
</script>


<template>
    <div
        class="slide-canvas"
        ref="viewportRef"
        :class="{ 'is-interactive': isInteractive, 'is-dragging': dragging }"
        @pointerdown="onPointerDown"
        @pointermove="onPointerMove"
        @pointerup="onPointerUp"
        @pointercancel="onPointerUp"
        @wheel="onWheel"
        @dblclick="reset"
    >
        <!-- Transform stage. -->
        <div class="slide-canvas-stage" :style="stageStyle">
            <slot />
        </div>
    </div>
</template>


<style scoped>
    /* Default interaction cursors (i.e., layered to allow overriding). */
    @layer components {
        .slide-canvas.is-interactive {
            cursor: var(--paperer-canvas-cursor, crosshair);
        }

        .slide-canvas.is-interactive.is-dragging {
            cursor: var(--paperer-canvas-cursor-dragging, move);
        }
    }

    /* Clipped pan/zoom viewport. */
    .slide-canvas {
        position: relative;
        flex: 1;
        min-height: 0;
        width: 100%;
        height: 100%;
        overflow: hidden;

        &.is-interactive {
            touch-action: none;
            user-select: none;
        }
    }

    /* Transform stage anchored at the top-left origin. */
    .slide-canvas-stage {
        transform-origin: 0 0;
        width: max-content;
        height: max-content;
    }

    /* Prevent native image dragging and shrink-to-fit clamping on canvas media. */
    .slide-canvas-stage :deep(img),
    .slide-canvas-stage :deep(svg) {
        display: block;
        max-width: none;
        pointer-events: none;
        -webkit-user-drag: none;
    }
</style>
