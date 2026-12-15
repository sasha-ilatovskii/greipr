<script lang="ts">
  import type { CurveType } from '@/types/greipr';

  interface Props {
    min: number;
    max: number;
    domainMin?: number;
    domainMax?: number;
    curve?: CurveType;
    rangeRel?: boolean;
    liveNorm?: number | null;
    circular?: boolean;
    dimmed?: boolean;
  }

  let {
    min,
    max,
    domainMin = 0,
    domainMax = 127,
    curve = 'linear',
    rangeRel = false,
    liveNorm = null,
    circular = false,
    dimmed = false,
  }: Props = $props();

  const W = $derived(circular ? 80 : 160);
  const H = $derived(circular ? 80 : 84);
  const PAD = $derived(circular ? 15 : 10);

  function applyCurve(x: number): number {
    const c = Math.max(0, Math.min(1, x));
    if (curve === 'exponential') return c * c;
    if (curve === 'logarithmic') return Math.sqrt(c);
    return c;
  }

  function mapY(val: number): number {
    const lo = rangeRel ? -(domainMax - domainMin) : domainMin;
    const hi = rangeRel ? domainMax - domainMin : domainMax;
    const span = Math.max(1, hi - lo);
    const n = Math.max(0, Math.min(1, (val - lo) / span));
    return H - PAD - n * (H - PAD * 2);
  }

  const pathD = $derived.by(() => {
    const steps = 32;
    const pts: string[] = [];
    for (let i = 0; i <= steps; i++) {
      const t = i / steps;
      const curved = applyCurve(t);
      const outVal = min + (max - min) * curved;
      const px = PAD + t * (W - PAD * 2);
      const py = mapY(outVal);
      pts.push(`${i === 0 ? 'M' : 'L'}${px.toFixed(1)},${py.toFixed(1)}`);
    }
    return pts.join(' ');
  });

  const inverted = $derived(min > max);
  const zeroY = $derived(rangeRel ? mapY(0) : null);
</script>

{#if circular}
  <div class="curve-circle" class:dimmed aria-label="Transfer curve preview">
    <svg viewBox="0 0 {W} {H}" class="curve-circle-svg">
      <line x1={W / 2} y1={PAD} x2={W / 2} y2={H - PAD} stroke="#262626" stroke-dasharray="2 3" />
      <line x1={PAD} y1={H / 2} x2={W - PAD} y2={H / 2} stroke="#262626" stroke-dasharray="2 3" />
      {#if zeroY !== null}
        <line x1={PAD} y1={zeroY} x2={W - PAD} y2={zeroY} stroke="#4a4a4a" stroke-width="1" />
      {/if}
      <path
        d={pathD}
        fill="none"
        stroke={inverted ? '#fbe601' : 'var(--section-accent)'}
        stroke-width="2.4"
        stroke-linecap="round"
      />
      <circle cx={PAD} cy={mapY(min)} r="2.6" fill={inverted ? '#fbe601' : '#8a8a8a'} />
      <circle cx={W - PAD} cy={mapY(max)} r="2.8" fill={inverted ? '#fbe601' : '#ffffff'} />
    </svg>
  </div>
{:else}
  <div class="curve-box">
    <svg viewBox="0 0 {W} {H}" class="curve-svg" aria-label="Transfer curve preview">
      <!-- Subtle grid -->
      <rect x={PAD} y={PAD} width={W - PAD * 2} height={H - PAD * 2} fill="#080808" stroke="#262626" stroke-width="1" />
      <line x1={W / 2} y1={PAD} x2={W / 2} y2={H - PAD} stroke="#1c1c1c" stroke-dasharray="2 3" />
      <line x1={PAD} y1={H / 2} x2={W - PAD} y2={H / 2} stroke="#1c1c1c" stroke-dasharray="2 3" />
      {#if zeroY !== null}
        <line x1={PAD} y1={zeroY} x2={W - PAD} y2={zeroY} stroke="#444444" stroke-width="1" />
      {/if}

      <!-- Endpoints guides -->
      <circle cx={PAD} cy={mapY(min)} r="2.8" fill={inverted ? '#fbe601' : '#8a8a8a'} />
      <circle cx={W - PAD} cy={mapY(max)} r="2.8" fill={inverted ? '#fbe601' : '#ffffff'} />

      <!-- Transfer curve -->
      <path d={pathD} fill="none" stroke={inverted ? '#fbe601' : '#ffffff'} stroke-width="2" stroke-linecap="round" />

      <!-- Live dot if available -->
      {#if liveNorm !== null}
        {@const cy = H - PAD - Math.max(0, Math.min(1, liveNorm)) * (H - PAD * 2)}
        <line x1={PAD} y1={cy} x2={W - PAD} y2={cy} stroke="#92e1e6" stroke-opacity="0.35" stroke-width="1" />
        <circle cx={W - PAD} cy={cy} r="3.5" fill="#92e1e6" />
      {/if}
    </svg>
    <div class="curve-meta">
      <span>{curve === 'exponential' ? 'EXP' : curve === 'logarithmic' ? 'LOG' : 'LIN'}</span>
      {#if inverted}<span class="inv">INV</span>{/if}
      {#if rangeRel}<span class="rel">REL Δ</span>{/if}
    </div>
  </div>
{/if}

<style>
  .curve-circle {
    width: 100%;
    height: 100%;
    border-radius: 50%;
    background: #0b0b0b;
    display: flex;
    align-items: center;
    justify-content: center;
    overflow: hidden;
    transition: opacity 0.14s ease;
  }

  .curve-circle.dimmed {
    opacity: 0.35;
  }

  .curve-circle-svg {
    width: 100%;
    height: 100%;
    display: block;
  }

  .curve-box {
    display: flex;
    flex-direction: column;
    gap: 4px;
    background: var(--bg-0);
    border: 1px solid var(--border-subtle);
    border-radius: var(--radius-sm);
    padding: 6px;
  }

  .curve-svg {
    width: 100%;
    height: 84px;
    display: block;
  }

  .curve-meta {
    display: flex;
    justify-content: space-between;
    font-size: var(--text-sm);
    color: var(--fg-2);
    letter-spacing: 0.08em;
  }

  .inv {
    color: var(--accent-amber);
    font-weight: 700;
  }

  .rel {
    color: var(--accent-cyan);
  }
</style>
