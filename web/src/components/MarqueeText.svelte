<script lang="ts">
  import { onMount } from "svelte";

  interface Props {
    text: string;
    speedPxPerSec?: number;
    class?: string;
  }

  let { text, speedPxPerSec = 34, class: className = "" }: Props = $props();

  let wrapEl = $state<HTMLDivElement | null>(null);
  let measureEl = $state<HTMLSpanElement | null>(null);
  let overflow = $state(false);
  let durationSec = $state(8);

  function recompute() {
    if (!wrapEl || !measureEl) return;
    const cw = wrapEl.clientWidth;
    const tw = measureEl.scrollWidth;
    const isOver = cw > 0 && tw > cw + 2;
    overflow = isOver;
    if (isOver) {
      // Distance equals one text copy + separator gap
      durationSec = Math.max(4, (tw + 32) / Math.max(12, speedPxPerSec));
    }
  }

  onMount(() => {
    recompute();
    if (!wrapEl || typeof ResizeObserver === "undefined") return;
    const ro = new ResizeObserver(() => recompute());
    ro.observe(wrapEl);
    return () => ro.disconnect();
  });

  $effect(() => {
    // Re-measure whenever text changes
    void text;
    queueMicrotask(recompute);
  });
</script>

<div class="marquee-wrap {className}" class:is-over={overflow} bind:this={wrapEl}>
  <span class="marquee-measure" bind:this={measureEl} aria-hidden="true">
    {text}
  </span>
  {#if overflow}
    <div class="marquee-track" style:--dur="{durationSec}s">
      <span class="marquee-chunk">{text}</span>
      <span class="marquee-gap" aria-hidden="true">·</span>
      <span class="marquee-chunk" aria-hidden="true">{text}</span>
      <span class="marquee-gap" aria-hidden="true">·</span>
    </div>
  {:else}
    <span class="marquee-static">{text}</span>
  {/if}
</div>

<style>
  .marquee-wrap {
    position: relative;
    overflow: hidden;
    min-width: 0;
    width: 100%;
    white-space: nowrap;
  }

  .marquee-wrap.is-over {
    -webkit-mask-image: linear-gradient(
      90deg,
      transparent 0%,
      #000 6%,
      #000 94%,
      transparent 100%
    );
    mask-image: linear-gradient(
      90deg,
      transparent 0%,
      #000 6%,
      #000 94%,
      transparent 100%
    );
  }

  .marquee-measure {
    position: absolute;
    visibility: hidden;
    pointer-events: none;
    white-space: nowrap;
  }

  .marquee-static {
    display: block;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
  }

  .marquee-track {
    display: inline-flex;
    align-items: center;
    white-space: nowrap;
    will-change: transform;
    animation: marquee-scroll var(--dur, 8s) linear infinite;
  }

  .marquee-chunk {
    display: inline-block;
    white-space: nowrap;
  }

  .marquee-gap {
    display: inline-block;
    padding: 0 14px;
    opacity: 0.45;
  }

  @keyframes marquee-scroll {
    from {
      transform: translate3d(0, 0, 0);
    }
    to {
      transform: translate3d(-50%, 0, 0);
    }
  }
</style>
