<script lang="ts">
  import { greipr } from '@/state/greiprStore.svelte';

  const dialog = $derived(greipr.confirmDialog);

  async function handleConfirm() {
    if (!dialog) return;
    const fn = dialog.onConfirm;
    greipr.closeConfirm();
    await fn();
  }

  async function handleSecondary() {
    if (!dialog?.onSecondary) return;
    const fn = dialog.onSecondary;
    greipr.closeConfirm();
    await fn();
  }
</script>

{#if dialog}
  <div class="modal-backdrop" role="dialog" aria-modal="true" aria-label={dialog.title}>
    <div class="modal-card">
      <div class="modal-title">{dialog.title}</div>
      <div class="modal-msg">{dialog.message}</div>
      <div class="modal-actions">
        <button type="button" onclick={() => greipr.closeConfirm()}>CANCEL</button>
        {#if dialog.secondaryLabel && dialog.onSecondary}
          <button
            type="button"
            class={dialog.secondaryDanger ? 'danger' : ''}
            onclick={handleSecondary}
          >
            {dialog.secondaryLabel}
          </button>
        {/if}
        <button
          type="button"
          class={dialog.danger ? 'danger' : 'primary'}
          onclick={handleConfirm}
        >
          {dialog.confirmLabel ?? 'CONFIRM'}
        </button>
      </div>
    </div>
  </div>
{/if}

<style>
  .modal-backdrop {
    position: fixed;
    inset: 0;
    z-index: 200;
    background: rgba(0, 0, 0, 0.72);
    backdrop-filter: blur(4px);
    display: flex;
    align-items: center;
    justify-content: center;
    padding: 16px;
  }

  .modal-card {
    width: 100%;
    max-width: 360px;
    background: var(--bg-1);
    border: 1px solid var(--border-strong);
    border-radius: var(--radius-md);
    padding: 18px;
    display: flex;
    flex-direction: column;
    gap: 12px;
    box-shadow: 0 20px 50px rgba(0, 0, 0, 0.7);
  }

  .modal-title {
    font-size: var(--text-md);
    font-weight: 700;
    letter-spacing: 0.08em;
    text-transform: uppercase;
  }

  .modal-msg {
    font-size: var(--text-sm);
    color: var(--fg-1);
    line-height: 1.5;
  }

  .modal-actions {
    display: flex;
    justify-content: flex-end;
    gap: 8px;
    margin-top: 4px;
  }
</style>
