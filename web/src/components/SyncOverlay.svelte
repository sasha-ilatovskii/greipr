<script lang="ts">
  interface Props {
    active: boolean;
    status: string;
  }

  let { active, status }: Props = $props();

  // Keep overlay mounted and visible across brief gaps between chained SysEx dumps
  const RELEASE_HOLD_MS = 220;
  const FADE_MS = 150;

  let visible = $state(false);
  let mounted = $state(false);
  let displayStatus = $state('SYNCING DT2...');

  let releaseTimer: ReturnType<typeof setTimeout> | null = null;
  let unmountTimer: ReturnType<typeof setTimeout> | null = null;

  function clearTimers() {
    if (releaseTimer) {
      clearTimeout(releaseTimer);
      releaseTimer = null;
    }
    if (unmountTimer) {
      clearTimeout(unmountTimer);
      unmountTimer = null;
    }
  }

  $effect(() => {
    if (active) {
      clearTimers();
      if (status) {
        displayStatus = status.toUpperCase();
      } else if (!mounted) {
        displayStatus = 'SYNCING DT2...';
      }
      mounted = true;
      visible = true;
    } else if (mounted && !releaseTimer) {
      releaseTimer = setTimeout(() => {
        releaseTimer = null;
        visible = false;
        unmountTimer = setTimeout(() => {
          unmountTimer = null;
          mounted = false;
        }, FADE_MS);
      }, RELEASE_HOLD_MS);
    }
  });

  $effect(() => {
    return () => clearTimers();
  });
</script>

{#if mounted}
  <div class="sync-scrim" class:is-visible={visible} role="status" aria-live="polite">
    <div class="sync-badge">
      <span class="spinner"></span>
      <span>{displayStatus}</span>
    </div>
  </div>
{/if}

<style>
  .sync-scrim {
    position: fixed;
    inset: 0;
    z-index: 150;
    pointer-events: none;
    opacity: 0;
    transition: opacity 150ms ease;
    background: repeating-linear-gradient(
      -45deg,
      rgba(0, 0, 0, 0.68),
      rgba(0, 0, 0, 0.68) 6px,
      rgba(27, 27, 27, 0.56) 6px,
      rgba(27, 27, 27, 0.56) 10px
    );
    display: flex;
    align-items: center;
    justify-content: center;
  }

  .sync-scrim.is-visible {
    opacity: 1;
  }

  .sync-badge {
    background: var(--bg-0);
    border: 1px solid var(--fg-0);
    border-radius: var(--radius-sm);
    padding: 12px 20px;
    display: inline-flex;
    align-items: center;
    gap: 10px;
    font-weight: 700;
    letter-spacing: 0.1em;
    font-size: var(--text-sm);
    box-shadow: 0 12px 40px rgba(0, 0, 0, 0.8);
  }

  .spinner {
    width: 12px;
    height: 12px;
    border-radius: 50%;
    border: 2px solid var(--border-strong);
    border-top-color: var(--fg-0);
    animation: spin 0.7s linear infinite;
  }

  @keyframes spin {
    to { transform: rotate(360deg); }
  }
</style>
