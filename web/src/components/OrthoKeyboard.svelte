<script lang="ts">
  import { onMount, onDestroy } from 'svelte';
  import ScrollArea from '@/components/ScrollArea.svelte';

  interface Props {
    title: string;
    subtitle?: string;
    initialValue?: string;
    placeholder?: string;
    allowEmpty?: boolean;
    maxLength?: number;
    confirmLabel?: string;
    onConfirm: (value: string) => void;
    onCancel: () => void;
  }

  let {
    title,
    subtitle = '',
    initialValue = '',
    placeholder = 'TYPE NAME...',
    allowEmpty = false,
    maxLength = 32,
    confirmLabel = 'OK',
    onConfirm,
    onCancel,
  }: Props = $props();

  let value = $state('');

  $effect(() => {
    value = initialValue.toUpperCase().slice(0, maxLength);
  });

  const ROWS: string[][] = [
    ['1', '2', '3', '4', '5', '6', '7', '8', '9', '0'],
    ['Q', 'W', 'E', 'R', 'T', 'Y', 'U', 'I', 'O', 'P'],
    ['A', 'S', 'D', 'F', 'G', 'H', 'J', 'K', 'L', '-'],
    ['Z', 'X', 'C', 'V', 'B', 'N', 'M', '+', '_', 'BKSP'],
  ];

  const ALLOWED_RE = /^[A-Z0-9 +_-]$/;

  let repeatDelay: ReturnType<typeof setTimeout> | null = null;
  let repeatInterval: ReturnType<typeof setInterval> | null = null;

  function appendChar(ch: string) {
    if (value.length >= maxLength) return;
    value = value + ch;
  }

  function backspace() {
    if (value.length === 0) return;
    value = value.slice(0, -1);
  }

  function clearAll() {
    value = '';
  }

  function stopRepeat() {
    if (repeatDelay) {
      clearTimeout(repeatDelay);
      repeatDelay = null;
    }
    if (repeatInterval) {
      clearInterval(repeatInterval);
      repeatInterval = null;
    }
  }

  function startBackspaceHold(e: PointerEvent) {
    e.preventDefault();
    backspace();
    stopRepeat();
    repeatDelay = setTimeout(() => {
      repeatInterval = setInterval(backspace, 70);
    }, 340);
  }

  const trimmed = $derived(value.trim().toUpperCase());
  const canConfirm = $derived(allowEmpty || trimmed.length > 0);

  function submit() {
    if (!canConfirm) return;
    onConfirm(trimmed);
  }

  function onWindowKeydown(e: KeyboardEvent) {
    if (e.metaKey || e.ctrlKey || e.altKey) return;
    if (e.key === 'Escape') {
      e.preventDefault();
      e.stopPropagation();
      onCancel();
      return;
    }
    if (e.key === 'Enter') {
      e.preventDefault();
      e.stopPropagation();
      submit();
      return;
    }
    if (e.key === 'Backspace') {
      e.preventDefault();
      e.stopPropagation();
      backspace();
      return;
    }
    const upper = e.key.toUpperCase();
    if (upper.length === 1 && ALLOWED_RE.test(upper)) {
      e.preventDefault();
      e.stopPropagation();
      appendChar(upper);
    }
  }

  onMount(() => {
    window.addEventListener('keydown', onWindowKeydown, true);
  });

  onDestroy(() => {
    stopRepeat();
    window.removeEventListener('keydown', onWindowKeydown, true);
  });
</script>

<ScrollArea class="ortho-scroll">
  <div class="ortho-wrap">
    <div class="ortho-inner">
    <div class="ortho-head">
      <div>
        <div class="ortho-title">{title}</div>
        {#if subtitle}
          <div class="ortho-sub">{subtitle}</div>
        {/if}
      </div>
      <span class="ortho-count tabular">{value.length}/{maxLength}</span>
    </div>

    <!-- Hardware Display Field (no native <input> -> zero OS keyboard) -->
    <div class="display-box" aria-live="polite">
      <div class="display-text">
        {#if value.length === 0}
          <span class="placeholder">{placeholder}</span><span class="caret"></span>
        {:else}
          <span class="typed">{value}</span><span class="caret"></span>
        {/if}
      </div>
      {#if value.length > 0}
        <button type="button" class="compact ghost clr-btn" onclick={clearAll}>CLR</button>
      {/if}
    </div>

    <!-- 10-Column Ortholinear Matrix -->
    <div class="ortho-grid" role="group" aria-label="On-screen ortholinear keyboard">
      {#each ROWS as row}
        {#each row as key}
          {#if key === 'BKSP'}
            <button
              type="button"
              class="key key-bksp"
              aria-label="Backspace"
              onpointerdown={startBackspaceHold}
              onpointerup={stopRepeat}
              onpointerleave={stopRepeat}
              onpointercancel={stopRepeat}
            >
              ⌫
            </button>
          {:else}
            <button
              type="button"
              class="key"
              class:key-sym={key === '-' || key === '+' || key === '_'}
              onpointerdown={(e) => {
                e.preventDefault();
                appendChar(key);
              }}
            >
              {key}
            </button>
          {/if}
        {/each}
      {/each}

      <!-- Bottom Action Row (3 + 4 + 3 = 10 aligned columns) -->
      <button type="button" class="key key-cancel" onclick={onCancel}>
        CANCEL
      </button>
      <button
        type="button"
        class="key key-space"
        onpointerdown={(e) => {
          e.preventDefault();
          appendChar(' ');
        }}
      >
        SPACE
      </button>
      <button
        type="button"
        class="key key-ok"
        disabled={!canConfirm}
        onclick={submit}
      >
        {confirmLabel}
      </button>
    </div>
  </div>
  </div>
</ScrollArea>

<style>
  :global(.ortho-scroll) {
    width: 100%;
    height: 100%;
  }

  .ortho-wrap {
    flex: 1 0 auto;
    width: 100%;
    display: flex;
    align-items: center;
    justify-content: center;
    padding: 12px;
  }

  .ortho-inner {
    width: 100%;
    max-width: 680px;
    display: flex;
    flex-direction: column;
    gap: 12px;
  }

  .ortho-head {
    display: flex;
    align-items: flex-end;
    justify-content: space-between;
    gap: 8px;
  }

  .ortho-title {
    font-size: var(--text-md);
    font-weight: 800;
    letter-spacing: 0.1em;
    color: var(--fg-0);
  }

  .ortho-sub {
    font-size: var(--text-sm);
    color: var(--fg-2);
    margin-top: 2px;
  }

  .ortho-count {
    font-size: var(--text-sm);
    color: var(--fg-2);
    font-weight: 700;
  }

  .display-box {
    min-height: 54px;
    padding: 8px 12px;
    background: var(--bg-1);
    border: 1px solid var(--fg-1);
    border-radius: var(--radius-xs);
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 8px;
  }

  .display-text {
    flex: 1;
    min-width: 0;
    font-size: clamp(16px, 3.2vw, 22px);
    font-weight: 800;
    letter-spacing: 0.06em;
    white-space: pre-wrap;
    word-break: break-all;
    display: flex;
    align-items: center;
    flex-wrap: wrap;
  }

  .typed {
    color: var(--fg-0);
  }

  .placeholder {
    color: var(--fg-3);
    font-weight: 500;
  }

  .caret {
    display: inline-block;
    width: 10px;
    height: 1.1em;
    margin-left: 2px;
    background: var(--fg-0);
    animation: blink 1s steps(2, start) infinite;
  }

  @keyframes blink {
    to { visibility: hidden; }
  }

  .clr-btn {
    flex-shrink: 0;
    color: var(--fg-2);
  }

  .ortho-grid {
    display: grid;
    grid-template-columns: repeat(10, minmax(0, 1fr));
    gap: 5px;
    touch-action: manipulation;
  }

  @media (min-width: 600px) {
    .ortho-grid {
      gap: 7px;
    }
  }

  .key {
    min-height: 48px;
    padding: 4px 2px;
    background: var(--bg-2);
    border: 1px solid var(--border-mid);
    border-radius: var(--radius-xs);
    font-size: clamp(14px, 2.8vw, 18px);
    font-weight: 700;
    color: var(--fg-0);
    touch-action: manipulation;
  }

  @media (min-width: 600px) {
    .key {
      min-height: 56px;
    }
  }

  .key:active:not(:disabled) {
    background: var(--fg-0);
    color: var(--bg-0);
    transform: scale(0.96);
  }

  .key-sym {
    color: var(--accent-cyan);
    border-color: var(--border-strong);
  }

  .key-bksp {
    background: var(--bg-3);
    color: var(--accent-amber);
    border-color: var(--border-strong);
  }

  .key-cancel {
    grid-column: span 3;
    font-size: var(--text-sm);
    letter-spacing: 0.1em;
    color: var(--fg-1);
    background: var(--bg-1);
  }

  .key-space {
    grid-column: span 4;
    font-size: var(--text-sm);
    letter-spacing: 0.12em;
    color: var(--fg-1);
  }

  .key-ok {
    grid-column: span 3;
    font-size: var(--text-md);
    font-weight: 800;
    letter-spacing: 0.1em;
    background: var(--fg-0);
    color: var(--bg-0);
    border-color: var(--fg-0);
  }

  @media (hover: hover) and (pointer: fine) {
    .key-ok:hover:not(:disabled) {
      background: #ffffff;
    }
  }
</style>
