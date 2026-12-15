<script lang="ts">
  import { onMount, onDestroy } from 'svelte';
  import ScrollArea from '@/components/ScrollArea.svelte';
  import type { SelectOption } from '@/state/greiprStore.svelte';

  interface Props {
    title: string;
    value: string;
    options: SelectOption[];
    onSelect: (val: string) => void;
    onCancel: () => void;
  }

  let { title, value, options, onSelect, onCancel }: Props = $props();

  function onKeydown(e: KeyboardEvent) {
    if (e.metaKey || e.ctrlKey || e.altKey) return;
    if (e.key === 'Escape') {
      e.preventDefault();
      e.stopPropagation();
      onCancel();
    }
  }

  onMount(() => {
    window.addEventListener('keydown', onKeydown, true);
  });

  onDestroy(() => {
    window.removeEventListener('keydown', onKeydown, true);
  });
</script>

<div class="select-stage" role="dialog" aria-modal="true" aria-label={title}>
  <ScrollArea>
    <div class="select-list" role="listbox" aria-label={title}>
      {#each options as opt (opt.value)}
        {@const isSelected = opt.value === value}
        <button
          type="button"
          class="select-item"
          class:selected={isSelected}
          role="option"
          aria-selected={isSelected}
          onclick={() => onSelect(opt.value)}
        >
          <span class="opt-code tabular">{opt.code}</span>
          <span class="opt-label truncate">{opt.label}</span>
        </button>
      {/each}

      <button type="button" class="select-item select-back" onclick={onCancel}>
        <span class="back-label">← BACK</span>
      </button>
    </div>
  </ScrollArea>
</div>

<style>
  .select-stage {
    position: absolute;
    inset: 0;
    z-index: 80;
    background: var(--bg-0);
    display: flex;
    flex-direction: column;
    overflow: hidden;
  }

  .select-list {
    flex: 1 0 auto;
    display: flex;
    flex-direction: column;
    gap: 1px;
    background: var(--bg-0);
    padding-bottom: env(safe-area-inset-bottom, 0px);
  }

  .select-item {
    width: 100%;
    min-height: 58px;
    padding: 0 18px;
    border: none;
    border-radius: 0;
    background: #121212;
    color: var(--fg-0);
    display: flex;
    align-items: center;
    justify-content: flex-start;
    gap: 14px;
    text-align: left;
    flex-shrink: 0;
    touch-action: manipulation;
  }

  .select-item:nth-child(even) {
    background: #181818;
  }

  @media (hover: hover) and (pointer: fine) {
    .select-item:hover:not(:disabled) {
      background: #222222;
    }
  }

  .select-item:active:not(:disabled) {
    transform: none;
    filter: brightness(1.16);
  }

  .select-item.selected {
    background: var(--section-accent);
    color: var(--section-on-accent);
  }

  .opt-code {
    min-width: 58px;
    font-size: var(--text-lg);
    font-weight: 900;
    letter-spacing: 0.08em;
    color: var(--section-accent);
    flex-shrink: 0;
  }

  .select-item.selected .opt-code {
    color: var(--section-on-accent);
  }

  .opt-label {
    flex: 1 1 auto;
    min-width: 0;
    font-size: var(--text-md);
    font-weight: 700;
    letter-spacing: 0.05em;
    color: var(--fg-0);
  }

  .select-item.selected .opt-label {
    color: var(--section-on-accent);
    font-weight: 800;
  }

  .select-back {
    background: #0c0c0c !important;
    color: var(--fg-2);
    justify-content: center;
    min-height: 60px;
    margin-top: auto;
  }

  @media (hover: hover) and (pointer: fine) {
    .select-back:hover:not(:disabled) {
      background: #181818 !important;
      color: var(--fg-0);
    }
  }

  .back-label {
    font-size: var(--text-md);
    font-weight: 800;
    letter-spacing: 0.12em;
  }

  .truncate {
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
  }
</style>
