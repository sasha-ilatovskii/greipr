<script lang="ts">
  import { onDestroy } from "svelte";
  import type { Snippet } from "svelte";

  interface Props {
    viewport?: HTMLDivElement | null;
    class?: string;
    children: Snippet;
  }

  let {
    viewport = $bindable<HTMLDivElement | null>(null),
    class: className = "",
    children,
  }: Props = $props();

  let contentEl = $state<HTMLDivElement | null>(null);
  let trackEl = $state<HTMLDivElement | null>(null);

  let canScroll = $state(false);
  let thumbH = $state(0);
  let thumbTop = $state(0);
  let scrolling = $state(false);
  let dragging = $state(false);

  let hideTimer: ReturnType<typeof setTimeout> | null = null;
  let dragPointerId = -1;
  let dragStartY = 0;
  let dragStartScrollTop = 0;

  const MIN_THUMB_H = 28;
  const TRACK_INSET = 2;

  function syncMetrics() {
    const vp = viewport;
    if (!vp) return;
    const ch = vp.clientHeight;
    const sh = vp.scrollHeight;
    if (sh <= ch + 1 || ch <= 0) {
      canScroll = false;
      thumbH = 0;
      thumbTop = 0;
      return;
    }
    const trackH = Math.max(0, ch - TRACK_INSET * 2);
    const ratio = ch / sh;
    const nextH = Math.max(
      MIN_THUMB_H,
      Math.min(trackH, Math.round(trackH * ratio)),
    );
    const maxScroll = Math.max(1, sh - ch);
    const maxTop = Math.max(0, trackH - nextH);
    const nextTop = (vp.scrollTop / maxScroll) * maxTop;

    canScroll = true;
    thumbH = nextH;
    thumbTop = Math.max(0, Math.min(maxTop, nextTop));
  }

  function bumpScrollActivity() {
    scrolling = true;
    if (hideTimer) clearTimeout(hideTimer);
    hideTimer = setTimeout(() => {
      scrolling = false;
      hideTimer = null;
    }, 750);
  }

  function onScroll() {
    syncMetrics();
    bumpScrollActivity();
  }

  $effect(() => {
    const vp = viewport;
    const ct = contentEl;
    if (!vp) return;
    syncMetrics();
    if (typeof ResizeObserver === "undefined") return;
    const ro = new ResizeObserver(() => syncMetrics());
    ro.observe(vp);
    if (ct) ro.observe(ct);
    return () => ro.disconnect();
  });

  function onThumbPointerDown(e: PointerEvent) {
    if (!viewport) return;
    e.preventDefault();
    e.stopPropagation();
    const target = e.currentTarget as HTMLElement;
    target.setPointerCapture(e.pointerId);
    dragPointerId = e.pointerId;
    dragging = true;
    dragStartY = e.clientY;
    dragStartScrollTop = viewport.scrollTop;
  }

  function onThumbPointerMove(e: PointerEvent) {
    if (!dragging || e.pointerId !== dragPointerId || !viewport) return;
    const trackH =
      trackEl?.clientHeight ??
      Math.max(1, viewport.clientHeight - TRACK_INSET * 2);
    const maxTop = Math.max(1, trackH - thumbH);
    const maxScroll = Math.max(1, viewport.scrollHeight - viewport.clientHeight);
    const dy = e.clientY - dragStartY;
    viewport.scrollTop = Math.max(
      0,
      Math.min(maxScroll, dragStartScrollTop + (dy / maxTop) * maxScroll),
    );
  }

  function onThumbPointerUp(e: PointerEvent) {
    if (e.pointerId !== dragPointerId) return;
    const target = e.currentTarget as HTMLElement;
    if (target.hasPointerCapture?.(e.pointerId)) {
      target.releasePointerCapture(e.pointerId);
    }
    dragging = false;
    dragPointerId = -1;
  }

  function onTrackPointerDown(e: PointerEvent) {
    if (!viewport || !trackEl) return;
    if ((e.target as HTMLElement | null)?.closest(".sa-thumb")) return;
    e.preventDefault();
    e.stopPropagation();
    const rect = trackEl.getBoundingClientRect();
    const clickY = e.clientY - rect.top;
    const maxTop = Math.max(1, rect.height - thumbH);
    const maxScroll = Math.max(1, viewport.scrollHeight - viewport.clientHeight);
    const targetRatio = Math.max(
      0,
      Math.min(1, (clickY - thumbH / 2) / maxTop),
    );
    viewport.scrollTop = targetRatio * maxScroll;
    bumpScrollActivity();
  }

  onDestroy(() => {
    if (hideTimer) {
      clearTimeout(hideTimer);
      hideTimer = null;
    }
  });
</script>

<div class="sa-root {className}">
  <div class="sa-viewport" bind:this={viewport} onscroll={onScroll}>
    <div class="sa-content" bind:this={contentEl}>
      {@render children()}
    </div>
  </div>

  {#if canScroll}
    <div
      class="sa-track"
      class:scrolling
      class:dragging
      role="presentation"
      bind:this={trackEl}
      onpointerdown={onTrackPointerDown}
      aria-hidden="true"
    >
      <div
        class="sa-thumb"
        role="presentation"
        style:height="{thumbH}px"
        style:transform="translate3d(0, {thumbTop}px, 0)"
        onpointerdown={onThumbPointerDown}
        onpointermove={onThumbPointerMove}
        onpointerup={onThumbPointerUp}
        onpointercancel={onThumbPointerUp}
        onlostpointercapture={onThumbPointerUp}
      ></div>
    </div>
  {/if}
</div>

<style>
  .sa-root {
    position: relative;
    flex: 1 1 0;
    min-height: 0;
    min-width: 0;
    display: flex;
    flex-direction: column;
    overflow: hidden;
  }

  .sa-viewport {
    flex: 1 1 auto;
    min-height: 0;
    min-width: 0;
    width: 100%;
    overflow-y: auto;
    overflow-x: hidden;
    -webkit-overflow-scrolling: touch;
    overscroll-behavior-y: contain;
    scrollbar-width: none;
    -ms-overflow-style: none;
    display: flex;
    flex-direction: column;
  }

  .sa-viewport::-webkit-scrollbar {
    display: none;
    width: 0;
    height: 0;
  }

  .sa-content {
    flex: 1 0 auto;
    min-height: 100%;
    width: 100%;
    min-width: 0;
    display: flex;
    flex-direction: column;
  }

  .sa-track {
    position: absolute;
    top: 2px;
    right: 2px;
    bottom: 2px;
    width: 10px;
    z-index: 15;
    opacity: 0;
    transition: opacity 0.18s ease;
    touch-action: none;
    user-select: none;
    -webkit-user-select: none;
  }

  .sa-track.scrolling,
  .sa-track.dragging {
    opacity: 1;
  }

  @media (hover: hover) and (pointer: fine) {
    .sa-track {
      opacity: 0.34;
    }

    .sa-root:hover > .sa-track {
      opacity: 0.72;
    }

    .sa-track:hover,
    .sa-track.scrolling,
    .sa-track.dragging {
      opacity: 1;
    }
  }

  @media (pointer: coarse) {
    .sa-track {
      pointer-events: none;
    }
  }

  .sa-thumb {
    position: absolute;
    top: 0;
    right: 1px;
    width: 3px;
    border-radius: 0;
    background: color-mix(in srgb, var(--fg-1) 52%, transparent);
    cursor: pointer;
    will-change: transform, height;
    transition:
      width 0.12s ease,
      background-color 0.12s ease;
  }

  .sa-track.scrolling .sa-thumb {
    background: color-mix(in srgb, var(--section-accent) 78%, var(--fg-0));
  }

  .sa-track.dragging .sa-thumb {
    width: 5px;
    background: var(--section-accent);
  }

  @media (hover: hover) and (pointer: fine) {
    .sa-track:hover .sa-thumb {
      width: 5px;
      background: var(--section-accent);
    }
  }
</style>
