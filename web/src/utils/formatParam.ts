import type { Dt2ParamDef, GreiprCatalog } from '@/types/greipr';

const NOTE_NAMES = ['C', 'C#', 'D', 'D#', 'E', 'F', 'F#', 'G', 'G#', 'A', 'A#', 'B'];

function formatNote(v: number): string {
  const n = Math.max(0, Math.min(127, Math.floor(v)));
  const oct = Math.floor(n / 12);
  const name = `${NOTE_NAMES[n % 12]}${oct}`;
  return `${name} (${n})`;
}

export function formatParamValue(
  catalog: GreiprCatalog | null,
  paramId: string,
  rawVal: number | null,
  machineId?: string | null,
): string {
  if (rawVal === null || rawVal === undefined || Number.isNaN(rawVal)) {
    return '--';
  }
  if (!catalog) {
    return String(rawVal);
  }

  const sysDef = catalog.sys_states?.find((s) => s.id === paramId);
  if (sysDef) {
    const v = Math.floor(rawVal);
    if (sysDef.values && sysDef.values.length > 0) {
      const lo = sysDef.min ?? 0;
      const entry = sysDef.values[v - lo];
      if (entry) return entry.label || entry.short;
    }
    if (sysDef.kind === 'toggle') return v > 0 ? 'ON' : 'OFF';
    return String(v);
  }

  let param: Dt2ParamDef | undefined;
  for (const sec of catalog.dt2_sections ?? []) {
    const hit = sec.params?.find((p) => p.id === paramId);
    if (hit) {
      param = hit;
      break;
    }
  }
  if (!param) return String(rawVal);

  const mv =
    machineId && machineId !== '' && param.machines
      ? param.machines.find((m) => m.machine === machineId)
      : undefined;

  const min = mv?.min ?? param.min ?? 0;
  const max = mv?.max ?? param.max ?? 127;
  const clamped = Math.max(min, Math.min(max, rawVal));
  const values = mv?.values ?? param.values;
  const offset = mv?.display_offset ?? param.display_offset ?? 0;
  const displayStyle = mv?.display_style ?? param.display_style;
  const kind = param.kind;

  if (param.nrpn_tx_steps && clamped % 1 !== 0) {
    const num = clamped + offset;
    return offset !== 0 && num > 0 ? `+${num.toFixed(2)}` : num.toFixed(2);
  }

  const v = Math.floor(clamped);
  if (values && values.length > 0) {
    const entry = values[v - min];
    if (entry) return entry.label || entry.short;
  } else if (kind === 'toggle') {
    return v > 0 ? 'ON' : 'OFF';
  } else if (kind === 'note') {
    return formatNote(v);
  }

  if (offset !== 0) {
    const signed = v + offset;
    if (displayStyle === 'pan') {
      if (signed === 0) return 'C';
      return signed < 0 ? `L${-signed}` : `R${signed}`;
    }
    if (displayStyle === 'tune' && signed % 12 === 0) {
      const oct = signed / 12;
      const base = signed > 0 ? `+${signed}` : String(signed);
      const octS = oct > 0 ? `+${oct}o` : `${oct}o`;
      return `${base} (${octS})`;
    }
    return signed > 0 ? `+${signed}` : String(signed);
  }

  return String(v);
}
