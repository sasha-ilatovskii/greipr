<script lang="ts">
  interface Props {
    active: boolean;
    status: string;
  }

  let { active, status }: Props = $props();
</script>

{#if active}
  <div class="sync-scrim" role="status" aria-live="polite">
    <div class="sync-badge">
      <span class="spinner"></span>
      <span>{status ? status.toUpperCase() : 'SYNCING DT2...'}</span>
    </div>
  </div>
{/if}

<style>
  .sync-scrim {
    position: fixed;
    inset: 0;
    z-index: 150;
    pointer-events: none;
    background: repeating-linear-gradient(
      -45deg,
      rgba(5, 5, 7, 0.62),
      rgba(5, 5, 7, 0.62) 6px,
      rgba(24, 27, 36, 0.5) 6px,
      rgba(24, 27, 36, 0.5) 10px
    );
    display: flex;
    align-items: center;
    justify-content: center;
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
    letter-spacing: 0.08em;
    font-size: 12px;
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
