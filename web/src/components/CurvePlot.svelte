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
  }

  let {
    min,
    max,
    domainMin = 0,
    domainMax = 127,
    curve = 'linear',
    rangeRel = false,
    liveNorm = null,
  }: Props = $props();

  const W = 160;
  const H = 84;
  const PAD = 10;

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

<div class="curve-box">
  <svg viewBox="0 0 {W} {H}" class="curve-svg" aria-label="Transfer curve preview">
    <!-- Subtle grid -->
    <rect x={PAD} y={PAD} width={W - PAD * 2} height={H - PAD * 2} fill="#08090d" stroke="#222530" stroke-width="1" />
    <line x1={W / 2} y1={PAD} x2={W / 2} y2={H - PAD} stroke="#1a1d26" stroke-dasharray="2 3" />
    <line x1={PAD} y1={H / 2} x2={W - PAD} y2={H / 2} stroke="#1a1d26" stroke-dasharray="2 3" />
    {#if zeroY !== null}
      <line x1={PAD} y1={zeroY} x2={W - PAD} y2={zeroY} stroke="#3c4254" stroke-width="1" />
    {/if}

    <!-- Endpoints guides -->
    <circle cx={PAD} cy={mapY(min)} r="2.8" fill={inverted ? '#f5a623' : '#7e8496'} />
    <circle cx={W - PAD} cy={mapY(max)} r="2.8" fill={inverted ? '#f5a623' : '#f6f7fa'} />

    <!-- Transfer curve -->
    <path d={pathD} fill="none" stroke={inverted ? '#f5a623' : '#f6f7fa'} stroke-width="2" stroke-linecap="round" />

    <!-- Live dot if available -->
    {#if liveNorm !== null}
      {@const cy = H - PAD - Math.max(0, Math.min(1, liveNorm)) * (H - PAD * 2)}
      <line x1={PAD} y1={cy} x2={W - PAD} y2={cy} stroke="#38bdf8" stroke-opacity="0.35" stroke-width="1" />
      <circle cx={W - PAD} cy={cy} r="3.5" fill="#38bdf8" />
    {/if}
  </svg>
  <div class="curve-meta">
    <span>{curve === 'exponential' ? 'EXP' : curve === 'logarithmic' ? 'LOG' : 'LIN'}</span>
    {#if inverted}<span class="inv">INV</span>{/if}
    {#if rangeRel}<span class="rel">REL Δ</span>{/if}
  </div>
</div>

<style>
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
    font-size: 10px;
    color: var(--fg-2);
    letter-spacing: 0.06em;
  }

  .inv {
    color: var(--accent-amber);
    font-weight: 700;
  }

  .rel {
    color: var(--accent-cyan);
    font-weight: 700;
  }
</style>
