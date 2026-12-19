<script lang="ts">
  import NumberStepper from "@/components/NumberStepper.svelte";

  interface Props {
    values: number[];
    min: number;
    max: number;
    precision?: number;
    formatValue?: (value: number) => string;
    onchange: (values: number[]) => void;
  }

  let { values, min, max, precision = 1, formatValue, onchange }: Props = $props();
  let editStep = $state(1);
  const displayStep = $derived(Math.min(editStep, values.length));

  function resize(length: number) {
    const updated = values.slice(0, length);
    const last = values[values.length - 1];
    while (updated.length < length) updated.push(last);
    editStep = Math.min(editStep, length);
    onchange(updated);
  }

  function setValue(value: number) {
    if (!Number.isFinite(value)) return;
    const updated = values.slice();
    const normalized = Math.max(min, Math.min(max, Math.round(value * precision) / precision));
    updated[displayStep - 1] = normalized;
    onchange(updated);
    return normalized;
  }
</script>

<NumberStepper label="LENGTH" value={values.length} min={1} max={Math.max(128, values.length + 16)} onchange={resize} />
<NumberStepper label="EDIT STEP" value={displayStep} min={1} max={values.length} onchange={(step) => (editStep = step)} />
{#if precision > 1}
  <label class="value-field">
    <span>STEP VALUE</span>
    <input type="number" value={values[displayStep - 1]} {min} {max} step={1 / precision}
      onchange={(event) => {
        const input = event.currentTarget;
        input.value = String(setValue(input.valueAsNumber) ?? values[displayStep - 1]);
      }}
    />
    {#if formatValue}<small>{formatValue(values[displayStep - 1])}</small>{/if}
  </label>
{:else}
  <NumberStepper label="STEP VALUE" value={values[displayStep - 1]} {min} {max} {formatValue} onchange={setValue} />
{/if}

<style>
  .value-field {
    display: flex;
    flex-direction: column;
    justify-content: center;
    gap: 0.25rem;
    padding: 0.5rem;
    font-size: 0.75rem;
    min-width: 0;
    background: var(--surface-control);
  }

  input {
    width: 100%;
    min-width: 0;
    padding: 0.4rem;
    background: transparent;
    border: 1px solid currentColor;
    color: inherit;
    font: inherit;
  }
</style>
