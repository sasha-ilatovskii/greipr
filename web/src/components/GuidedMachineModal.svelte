<script lang="ts">
  import { greipr } from '@/state/greiprStore.svelte';
  import PrecisionSlider from '@/components/PrecisionSlider.svelte';
  import type { Dt2ParamDef } from '@/types/greipr';

  interface Props {
    param: Dt2ParamDef;
    fieldLabel: string;
    value: number;
    onApply: (val: number) => void;
    onClose: () => void;
  }

  let { param, fieldLabel, value, onApply, onClose }: Props = $props();

  const machines = $derived(param.machines ?? []);
  let selectedMachineIdx = $state(0);
  let draftVal = $state(0);

  $effect(() => {
    draftVal = value;
  });

  const activeMachine = $derived(machines[selectedMachineIdx] ?? null);
  const formatted = $derived(
    activeMachine
      ? greipr.formatParamValue(param.id, draftVal, activeMachine.machine)
      : greipr.formatParamValue(param.id, draftVal),
  );
</script>

<div
  class="sheet-backdrop"
  role="presentation"
  onclick={(e) => {
    if (e.target === e.currentTarget) onClose();
  }}
>
  <div class="sheet-card" role="dialog" aria-modal="true" aria-label="Guided Machine Editor">
    <div class="sheet-head">
      <div>
        <div class="sheet-title">GUIDED EDITOR — {fieldLabel}</div>
        <div class="sheet-sub">{param.section} · {param.label} (CC {param.cc})</div>
      </div>
      <button type="button" class="compact" onclick={onClose}>ESC</button>
    </div>

    {#if machines.length > 0}
      <div class="machine-pills">
        {#each machines as m, idx (m.machine)}
          <button
            type="button"
            class="compact"
            class:primary={idx === selectedMachineIdx}
            onclick={() => {
              selectedMachineIdx = idx;
              if (!m.na) {
                draftVal = Math.max(m.min, Math.min(m.max, draftVal));
              }
            }}
          >
            {m.machine_label}
          </button>
        {/each}
      </div>
    {/if}

    {#if activeMachine}
      <div class="machine-body">
        <div class="machine-meta">
          <strong>{activeMachine.label}</strong>
          <span class="pill tabular">RAW {draftVal}</span>
        </div>

        {#if activeMachine.na}
          <div class="na-box">Not used on {activeMachine.machine_label} machine.</div>
        {:else if activeMachine.values && activeMachine.values.length > 0}
          <div class="enum-grid">
            {#each activeMachine.values as opt, i}
              {@const raw = activeMachine.min + i}
              <button
                type="button"
                class="compact"
                class:primary={draftVal === raw}
                onclick={() => (draftVal = raw)}
              >
                {opt.label || opt.short}
              </button>
            {/each}
          </div>
        {:else}
          <PrecisionSlider
            label={activeMachine.label}
            value={Math.max(activeMachine.min, Math.min(activeMachine.max, draftVal))}
            min={activeMachine.min}
            max={activeMachine.max}
            displayValue={formatted}
            bipolar={activeMachine.display_offset !== 0}
            onchange={(v) => (draftVal = v)}
          />
        {/if}
      </div>
    {/if}

    <div class="sheet-actions">
      <button type="button" onclick={onClose}>CANCEL</button>
      <button
        type="button"
        class="primary"
        onclick={() => {
          onApply(draftVal);
          onClose();
        }}
      >
        APPLY ({formatted})
      </button>
    </div>
  </div>
</div>

<style>
  .sheet-backdrop {
    position: fixed;
    inset: 0;
    z-index: 160;
    background: rgba(0, 0, 0, 0.72);
    backdrop-filter: blur(4px);
    display: flex;
    align-items: flex-end;
    justify-content: center;
    padding: 12px;
  }

  @media (min-width: 720px) {
    .sheet-backdrop {
      align-items: center;
    }
  }

  .sheet-card {
    width: 100%;
    max-width: 460px;
    background: var(--bg-1);
    border: 1px solid var(--border-strong);
    border-radius: var(--radius-lg);
    padding: 16px;
    display: flex;
    flex-direction: column;
    gap: 14px;
    box-shadow: 0 24px 60px rgba(0, 0, 0, 0.8);
  }

  .sheet-head {
    display: flex;
    align-items: flex-start;
    justify-content: space-between;
    gap: 8px;
  }

  .sheet-title {
    font-size: var(--text-md);
    font-weight: 700;
    letter-spacing: 0.08em;
  }

  .sheet-sub {
    font-size: var(--text-sm);
    color: var(--fg-2);
  }

  .machine-pills {
    display: flex;
    flex-wrap: wrap;
    gap: 6px;
  }

  .machine-body {
    background: var(--bg-0);
    border: 1px solid var(--border-subtle);
    border-radius: var(--radius-sm);
    padding: 12px;
    display: flex;
    flex-direction: column;
    gap: 10px;
  }

  .machine-meta {
    display: flex;
    align-items: center;
    justify-content: space-between;
    font-size: var(--text-sm);
  }

  .na-box {
    font-size: var(--text-sm);
    color: var(--fg-2);
    padding: 8px 0;
  }

  .enum-grid {
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(96px, 1fr));
    gap: 6px;
  }

  .sheet-actions {
    display: flex;
    justify-content: flex-end;
    gap: 8px;
  }
</style>
