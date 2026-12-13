<script lang="ts">
  import type { Snippet } from 'svelte';

  interface Props {
    holdMs?: number;
    class?: string;
    disabled?: boolean;
    title?: string;
    onTrigger: () => void;
    onTap?: () => void;
    children: Snippet;
  }

  let {
    holdMs = 360,
    class: className = '',
    disabled = false,
    title = '',
    onTrigger,
    onTap,
    children,
  }: Props = $props();

  let holding = $state(false);
  let progress = $state(0);
  let startAt = 0;
  let rafId = 0;
  let fired = false;

  function step() {
    if (!holding) return;
    const elapsed = performance.now() - startAt;
    if (elapsed >= holdMs) {
      holding = false;
      fired = true;
      progress = 0;
      onTrigger();
      return;
    }
    const visualDelay = Math.min(140, holdMs * 0.3);
    progress =
      elapsed <= visualDelay
        ? 0
        : Math.min(1, (elapsed - visualDelay) / (holdMs - visualDelay));
    rafId = requestAnimationFrame(step);
  }

  function down(e: PointerEvent) {
    if (disabled) return;
    e.preventDefault();
    holding = true;
    fired = false;
    progress = 0;
    startAt = performance.now();
    rafId = requestAnimationFrame(step);
  }

  function up() {
    if (rafId) cancelAnimationFrame(rafId);
    if (holding && !fired && onTap) {
      onTap();
    }
    holding = false;
    progress = 0;
  }

  function cancel() {
    if (rafId) cancelAnimationFrame(rafId);
    holding = false;
    progress = 0;
  }
</script>

<button
  type="button"
  class="hold-btn {className}"
  {disabled}
  {title}
  onpointerdown={down}
  onpointerup={up}
  onpointerleave={cancel}
  onpointercancel={cancel}
  oncontextmenu={(e) => e.preventDefault()}
>
  {#if progress > 0}
    <span class="hold-fill" style:width="{progress * 100}%"></span>
  {/if}
  <span class="hold-content">
    {@render children()}
  </span>
</button>

<style>
  .hold-btn {
    position: relative;
    overflow: hidden;
    touch-action: none;
    user-select: none;
    -webkit-user-select: none;
    -webkit-touch-callout: none;
  }

  .hold-fill {
    position: absolute;
    inset: 0 auto 0 0;
    background: linear-gradient(
      90deg,
      rgba(255, 255, 255, 0) 0%,
      rgba(255, 255, 255, 0.24) 100%
    );
    pointer-events: none;
  }

  .hold-content {
    position: relative;
    z-index: 1;
    display: inline-flex;
    align-items: center;
    gap: 5px;
    min-width: 0;
    max-width: 100%;
  }
</style>
