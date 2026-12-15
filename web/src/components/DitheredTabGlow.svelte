<script lang="ts">
  import { untrack } from "svelte";
  import { cubicOut, quadOut } from "svelte/easing";
  import { prefersReducedMotion, Tween } from "svelte/motion";

  let { active, landscape }: { active: boolean; landscape: boolean } = $props();

  const CELL = 2;
  const BAYER = [
    [0, 8, 2, 10],
    [12, 4, 14, 6],
    [3, 11, 1, 9],
    [15, 7, 13, 5],
  ];

  let canvas = $state<HTMLCanvasElement>();
  let width = $state(0);
  let height = $state(0);
  const reveal = new Tween(0);

  $effect(() => {
    const target = active ? 1 : 0;
    if (prefersReducedMotion.current) {
      void reveal.set(target, { duration: 0 });
      return;
    }

    // Light the core on selection, then reveal the rest of the pattern.
    if (active && untrack(() => reveal.current) < 0.42) {
      void reveal.set(0.42, { duration: 0 });
    }
    void reveal.set(target, active
      ? { duration: 120, easing: cubicOut }
      : { duration: 85, easing: quadOut });
  });

  $effect(() => {
    if (!canvas || !width || !height) return;
    const centerX = landscape ? 0 : width / 2;
    const centerY = landscape ? height / 2 : height;
    const radiusX = width * (landscape ? 0.61 : 0.44);
    const radiusY = height * (landscape ? 0.44 : 0.61);

    const context = canvas.getContext("2d");
    if (!context) return;

    if (canvas.width !== width) canvas.width = width;
    if (canvas.height !== height) canvas.height = height;
    context.clearRect(0, 0, width, height);

    const progress = reveal.current;
    if (progress === 0) return;

    const style = getComputedStyle(canvas);
    const accent = style.color;
    const core = style.getPropertyValue("--tab-glow-core-color").trim();
    const cutoff = 3 * (1 - progress);

    for (let row = 0; row * CELL < height; row++) {
      const dy = ((row + 0.5) * CELL - centerY) / radiusY;
      for (let column = 0; column * CELL < width; column++) {
        const dx = ((column + 0.5) * CELL - centerX) / radiusX;
        const brightness = 3 * Math.max(0, 1 - Math.hypot(dx, dy)) ** 1.75;
        const threshold = (BAYER[row % 4][column % 4] + 0.5) / 16;
        // Sweep across fixed Bayer thresholds so cells change levels in place.
        const level = Math.floor(brightness + 1 - threshold - cutoff);
        if (level <= 0) continue;

        context.fillStyle = level === 3 ? core : accent;
        context.globalAlpha = level === 1 ? 0.32 : 1;
        context.fillRect(column * CELL, row * CELL, CELL, CELL);
      }
    }
  });
</script>

<canvas
  bind:this={canvas}
  bind:clientWidth={width}
  bind:clientHeight={height}
  aria-hidden="true"
></canvas>

<style>
  canvas {
    position: absolute;
    inset: 0;
    width: 100%;
    height: 100%;
    color: var(--tab-glow-color);
    image-rendering: pixelated;
    pointer-events: none;
  }
</style>
