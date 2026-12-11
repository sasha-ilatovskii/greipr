<script lang="ts">
  import { greipr } from '@/state/greiprStore.svelte';
  import PrecisionSlider from '@/components/PrecisionSlider.svelte';
  import CurvePlot from '@/components/CurvePlot.svelte';
  import GuidedMachineModal from '@/components/GuidedMachineModal.svelte';
  import type {
    CurveType,
    Dt2ParamDef,
    EncFmt,
    GateType,
    LearnCapture,
    Mapping,
    MappingMode,
    MappingSource,
    MappingTarget,
    SourceType,
    TrackRef,
  } from '@/types/greipr';

  const snap = $derived(greipr.snapshot);
  const catalog = $derived(greipr.catalog);
  const mappings = $derived(snap?.mappings ?? []);
  const learn = $derived(snap?.learn);

  // List filters & UX state
  let searchQuery = $state('');
  let trackFilter = $state<string>('all');
  let autoLocate = $state(true);
  let mobileView = $state<'list' | 'detail'>('list');

  // Draft state (explicit CANCEL / SAVE workflow!)
  let draft = $state<Mapping | null>(null);
  let draftIsNew = $state(false);
  let draftIndex = $state<number | null>(null);
  let draftDirty = $state(false);
  let selectedTargetIdx = $state(0);
  let showGatePanel = $state(false);
  let guidedField = $state<'min' | 'max' | null>(null);

  // Auto-locate active mapping when physical controller moves (only if not editing dirty draft)
  let lastRoutedSeqSeen = 0;
  $effect(() => {
    if (!snap || !autoLocate || draftDirty) return;
    if (snap.last_routed_seq > lastRoutedSeqSeen && snap.last_routed_mapping_id !== null) {
      lastRoutedSeqSeen = snap.last_routed_seq;
      const idx = mappings.findIndex((m) => m.id === snap.last_routed_mapping_id);
      if (idx >= 0) {
        greipr.selectedMappingIdx = idx;
      }
    }
  });

  // Track last loaded committed mapping state so live MIDI telemetry refreshes
  // never clobber selectedTargetIdx or showGatePanel.
  let lastLoadedCoreKey = '';

  function mappingCoreKey(m: Mapping): string {
    return JSON.stringify({
      id: m.id,
      name: m.name,
      enabled: m.enabled,
      snap_include: m.snap_include,
      source: m.source,
      targets: m.targets,
    });
  }

  // Sync draft when selection or committed mapping data changes (if not dirty)
  $effect(() => {
    const idx = greipr.selectedMappingIdx;
    if (draftDirty || draftIsNew) return;
    if (idx !== null && mappings[idx]) {
      const m = mappings[idx];
      const key = mappingCoreKey(m);
      const isSame = draft !== null && draftIndex === idx && draft.id === m.id;
      if (isSame && key === lastLoadedCoreKey) return;
      loadDraftFromMapping(idx, isSame);
    } else if (mappings.length > 0 && draft === null) {
      greipr.selectedMappingIdx = 0;
      loadDraftFromMapping(0, false);
    } else if (mappings.length === 0) {
      draft = null;
      draftIndex = null;
      lastLoadedCoreKey = '';
    }
  });

  function cloneMapping(m: Mapping): Mapping {
    return JSON.parse(JSON.stringify({
      id: m.id,
      name: m.name,
      enabled: m.enabled,
      snap_include: m.snap_include,
      source: m.source,
      targets: m.targets,
    })) as Mapping;
  }

  function loadDraftFromMapping(idx: number, preserveCursor = false) {
    const m = mappings[idx];
    if (!m) return;
    const cloned = cloneMapping(m);
    lastLoadedCoreKey = mappingCoreKey(m);
    draft = cloned;
    draftIsNew = false;
    draftIndex = idx;
    draftDirty = false;
    if (preserveCursor) {
      selectedTargetIdx = Math.max(0, Math.min(selectedTargetIdx, Math.max(0, cloned.targets.length - 1)));
    } else {
      selectedTargetIdx = 0;
      showGatePanel = Boolean(cloned.source.gate_type && cloned.source.gate_type !== 'none');
    }
  }

  function selectMapping(idx: number) {
    if (draftDirty) {
      greipr.askConfirm({
        title: 'DISCARD DRAFT?',
        message: 'You have unsaved edits in the current mapping draft. Discard changes?',
        confirmLabel: 'DISCARD',
        danger: true,
        onConfirm: () => {
          greipr.stopLearn();
          draftDirty = false;
          draftIsNew = false;
          greipr.selectedMappingIdx = idx;
          loadDraftFromMapping(idx);
          mobileView = 'detail';
        },
      });
      return;
    }
    greipr.stopLearn();
    greipr.selectedMappingIdx = idx;
    loadDraftFromMapping(idx);
    mobileView = 'detail';
  }

  function startNewMapping() {
    if (draftDirty) {
      greipr.showToast('Save or Cancel current draft first', 'warn');
      return;
    }
    const ctrlPort = greipr.ports.find((p) => !p.isDt2)?.slot ?? 2;
    const ctrlName = greipr.ports.find((p) => p.slot === ctrlPort)?.name ?? null;
    draft = {
      id: 0,
      name: 'New Mapping',
      enabled: true,
      snap_include: true,
      source: {
        port: ctrlPort,
        port_name: ctrlName,
        type: 'cc',
        enc_fmt: null,
        channel: 1,
        number: 0,
        gate_type: 'none',
        gate_timeout_ms: 0,
      },
      targets: [
        {
          track: 1,
          parameter_id: 'filter.frequency',
          mode: 'pickup',
          min: 0,
          max: 127,
          range_rel: false,
          curve: 'linear',
          invert: false,
          mom: false,
          enc_scale: 1,
          nudge_step: 1,
          nudge_cycle: false,
          attr_beats: 8,
          attr_return: false,
        },
      ],
    };
    draftIsNew = true;
    draftIndex = null;
    draftDirty = true;
    selectedTargetIdx = 0;
    showGatePanel = false;
    mobileView = 'detail';
  }

  function cancelDraft() {
    greipr.stopLearn();
    draftDirty = false;
    draftIsNew = false;
    if (greipr.selectedMappingIdx !== null && mappings[greipr.selectedMappingIdx]) {
      loadDraftFromMapping(greipr.selectedMappingIdx);
    } else if (mappings.length > 0) {
      greipr.selectedMappingIdx = 0;
      loadDraftFromMapping(0);
    } else {
      draft = null;
      mobileView = 'list';
    }
    greipr.showToast('Draft discarded', 'info');
  }

  function saveDraft() {
    if (!draft) return;
    greipr.stopLearn();
    if (draftIsNew || draftIndex === null) {
      greipr.addMapping(draft);
      draftIsNew = false;
      draftDirty = false;
      const newIdx = (greipr.snapshot?.mappings.length ?? 1) - 1;
      draftIndex = newIdx;
      greipr.selectedMappingIdx = newIdx;
      loadDraftFromMapping(newIdx);
      greipr.showToast('Mapping created', 'ok');
    } else {
      greipr.replaceMapping(draftIndex, draft);
      draftDirty = false;
      loadDraftFromMapping(draftIndex, true);
      greipr.showToast('Mapping saved', 'ok');
    }
  }

  function touchDraft(mutator: (d: Mapping) => void) {
    if (!draft) return;
    mutator(draft);
    draftDirty = true;
  }

  // Helpers for current source & target
  const activeTarget = $derived<MappingTarget | null>(
    draft?.targets[selectedTargetIdx] ?? draft?.targets[0] ?? null,
  );

  const activeParamDef = $derived.by<Dt2ParamDef | null>(() => {
    if (!catalog || !activeTarget || activeTarget.track === 'sys') return null;
    for (const sec of catalog.dt2_sections) {
      const found = sec.params.find((p) => p.id === activeTarget.parameter_id);
      if (found) return found;
    }
    return null;
  });

  const activeMetaDef = $derived.by(() => {
    if (!catalog || !activeTarget || activeTarget.track !== 'sys') return null;
    return catalog.meta_actions.find((a) => a.id === activeTarget.parameter_id) ?? null;
  });

  const isRelSource = $derived(Boolean(draft?.source.type === 'cc' && draft?.source.enc_fmt));
  const hasGate = $derived(
    Boolean(draft?.source.gate_type && draft.source.gate_type !== 'none'),
  );

  // Source UI type combines `type` + `enc_fmt` (mirroring norns SRC -> TYPE)
  function getUiSourceType(src: MappingSource): string {
    if (src.type === 'cc' && src.enc_fmt) {
      if (src.enc_fmt === 'twos-complement' || src.enc_fmt === 'relative-1') return '2cm';
      if (src.enc_fmt === 'binary-offset') return 'bof';
      if (src.enc_fmt === 'sign-magnitude') return 'smg';
    }
    return src.type;
  }

  function setUiSourceType(val: string) {
    touchDraft((d) => {
      if (val === '2cm') {
        d.source.type = 'cc';
        d.source.enc_fmt = 'twos-complement';
      } else if (val === 'bof') {
        d.source.type = 'cc';
        d.source.enc_fmt = 'binary-offset';
      } else if (val === 'smg') {
        d.source.type = 'cc';
        d.source.enc_fmt = 'sign-magnitude';
      } else {
        d.source.type = val as SourceType;
        d.source.enc_fmt = null;
      }
      // Reconcile target modes to valid subset
      for (const t of d.targets) {
        if (t.track === 'sys') continue;
        const allowed = validModesFor(d.source, t);
        if (!allowed.includes(t.mode)) {
          t.mode = allowed[0];
        }
      }
    });
  }

  function validModesFor(src: MappingSource, target: MappingTarget): MappingMode[] {
    if (target.track === 'sys') {
      const mdef = catalog?.meta_actions.find((a) => a.id === target.parameter_id);
      return mdef?.modes ?? ['trigger'];
    }
    if (src.type === 'none') return ['absolute'];
    if (src.type === 'cc' && src.enc_fmt) return ['absolute', 'toggle', 'nudge'];
    if (src.type === 'note') return ['toggle', 'set', 'nudge', 'glide', 'absolute'];
    return ['pickup', 'absolute', 'scale', 'glide', 'toggle', 'set', 'nudge'];
  }

  function modeLabel(mode: MappingMode, src: MappingSource): string {
    if (mode === 'absolute') {
      if (src.type === 'note') return 'VEL';
      if (src.type === 'cc' && src.enc_fmt) return 'REL';
      return 'ABS';
    }
    const map: Record<string, string> = {
      pickup: 'PCK',
      scale: 'SCL',
      glide: 'GLD',
      toggle: 'TOG',
      set: 'SET',
      nudge: 'NDG',
      trigger: 'TRG',
    };
    return map[mode] ?? mode.toUpperCase();
  }

  // Learn handlers
  function toggleLearn(which: 'src' | 'gate' | 'dst') {
    if (learn?.active && learn.mode === which) {
      greipr.stopLearn();
      return;
    }
    greipr.startLearn(which, (cap: LearnCapture) => {
      if (which === 'src') {
        touchDraft((d) => {
          d.source.port = cap.port ?? d.source.port;
          d.source.port_name = cap.port_name ?? d.source.port_name;
          d.source.type = cap.type ?? 'cc';
          d.source.enc_fmt = (cap.enc_fmt as EncFmt) ?? null;
          d.source.channel = cap.channel ?? 1;
          d.source.number = cap.number ?? 0;
          if (cap.gate_type) {
            d.source.gate_type = cap.gate_type;
            d.source.gate_channel = cap.gate_channel ?? cap.channel ?? 1;
            d.source.gate_number = cap.gate_number ?? 0;
            showGatePanel = true;
            for (const t of d.targets) {
              if (t.track !== 'sys') t.mode = 'scale';
            }
          } else if (cap.type === 'note') {
            for (const t of d.targets) {
              if (t.track !== 'sys') t.mode = 'toggle';
            }
          } else if (cap.enc_fmt) {
            for (const t of d.targets) {
              if (t.track !== 'sys') t.mode = 'absolute';
            }
          }
        });
        const tag = cap.gate_type
          ? 'PAIRED POS+GATE'
          : cap.enc_fmt
            ? `SRC: ${cap.enc_fmt.toUpperCase()}`
            : `SRC LEARNED (CH${cap.channel} #${cap.number})`;
        greipr.showToast(tag, 'ok');
      } else if (which === 'gate') {
        touchDraft((d) => {
          const gtype: GateType =
            cap.type === 'cc' && cap.enc_fmt === 'twos-complement'
              ? '2cm'
              : cap.type === 'cc' && cap.enc_fmt === 'binary-offset'
                ? 'bof'
                : cap.type === 'cc' && cap.enc_fmt === 'sign-magnitude'
                  ? 'smg'
                  : ((cap.type ?? 'cc') as GateType);
          d.source.gate_type = gtype;
          d.source.gate_port = cap.port ?? null;
          d.source.gate_port_name = cap.port_name ?? null;
          d.source.gate_channel = cap.channel ?? 1;
          d.source.gate_number = cap.number ?? 0;
          showGatePanel = true;
        });
        greipr.showToast(`GATE LEARNED (CH${cap.channel} #${cap.number})`, 'ok');
      } else if (which === 'dst' && cap.parameter_id) {
        touchDraft((d) => {
          const t = d.targets[selectedTargetIdx];
          if (!t) return;
          t.track = cap.track ?? 1;
          t.parameter_id = cap.parameter_id!;
          syncTargetDomain(t);
          if (draftIsNew) {
            d.name = buildAutoName(d.targets);
          }
        });
        greipr.showToast(`DST: ${cap.track} ${cap.parameter_id}`, 'ok');
      }
    });
  }

  function syncTargetDomain(t: MappingTarget) {
    if (!catalog) return;
    if (t.track === 'sys') {
      const m = catalog.meta_actions.find((a) => a.id === t.parameter_id) ?? catalog.meta_actions[0];
      if (m) {
        t.parameter_id = m.id;
        t.mode = m.default_mode;
        t.meta_arg = m.default_arg;
        t.meta_arg2 = m.default_arg2;
      }
      return;
    }
    let p: Dt2ParamDef | undefined;
    for (const sec of catalog.dt2_sections) {
      p = sec.params.find((x) => x.id === t.parameter_id);
      if (p) break;
    }
    if (!p) return;
    t.range_rel = false;
    t.min = p.min;
    t.max = p.max;
  }

  function buildAutoName(targets: MappingTarget[]): string {
    if (!targets.length) return 'Mapping';
    const t0 = targets[0];
    const prefix =
      t0.track === 'sys'
        ? 'SYS'
        : t0.track === 'fx'
          ? 'FX'
          : t0.track === 'auto'
            ? 'AUT'
            : t0.track === 'current'
              ? 'CUR'
              : `T${t0.track}`;
    let short = t0.parameter_id;
    if (catalog) {
      if (t0.track === 'sys') {
        short = catalog.meta_actions.find((a) => a.id === t0.parameter_id)?.short ?? short;
      } else {
        for (const s of catalog.dt2_sections) {
          const p = s.params.find((x) => x.id === t0.parameter_id);
          if (p) {
            short = p.short;
            break;
          }
        }
      }
    }
    return targets.length > 1 ? `${prefix} ${short} +${targets.length - 1}` : `${prefix} ${short}`;
  }

  function addDest() {
    touchDraft((d) => {
      const prev = d.targets[d.targets.length - 1];
      const next: MappingTarget = prev
        ? JSON.parse(JSON.stringify(prev))
        : {
            track: 1,
            parameter_id: 'filter.frequency',
            mode: 'pickup',
            min: 0,
            max: 127,
            curve: 'linear',
          };
      d.targets.push(next);
      selectedTargetIdx = d.targets.length - 1;
    });
  }

  function removeDest(idx: number) {
    if (!draft || draft.targets.length <= 1) return;
    touchDraft((d) => {
      d.targets.splice(idx, 1);
      selectedTargetIdx = Math.max(0, Math.min(selectedTargetIdx, d.targets.length - 1));
    });
  }

  function onTrackChange(newTrackStr: string) {
    touchDraft((d) => {
      const t = d.targets[selectedTargetIdx];
      if (!t || !catalog) return;
      const newTrack: TrackRef =
        newTrackStr === 'fx' || newTrackStr === 'auto' || newTrackStr === 'current' || newTrackStr === 'sys'
          ? newTrackStr
          : Number(newTrackStr);
      const wasFx = t.track === 'fx';
      const wasSys = t.track === 'sys';
      t.track = newTrack;
      if (newTrack === 'sys') {
        t.parameter_id = catalog.meta_actions[0]?.id ?? 'meta.snap_load';
        syncTargetDomain(t);
      } else if (newTrack === 'fx' && !wasFx) {
        const fxSec = catalog.dt2_sections.find((s) => s.is_fx);
        if (fxSec?.params[0]) {
          t.parameter_id = fxSec.params[0].id;
          syncTargetDomain(t);
        }
      } else if (newTrack !== 'fx' && (wasFx || wasSys)) {
        t.parameter_id = 'filter.frequency';
        t.mode = validModesFor(d.source, t)[0];
        syncTargetDomain(t);
      }
    });
  }

  function toggleRangeRel() {
    touchDraft((d) => {
      const t = d.targets[selectedTargetIdx];
      if (!t || !activeParamDef) return;
      const span = Math.max(1, activeParamDef.max - activeParamDef.min);
      t.range_rel = !t.range_rel;
      if (t.range_rel) {
        t.min = 0;
        t.max = Math.min(32, span);
      } else {
        t.min = activeParamDef.min;
        t.max = activeParamDef.max;
      }
    });
  }

  const filteredMappings = $derived.by(() => {
    const q = searchQuery.trim().toLowerCase();
    return mappings
      .map((m, index) => ({ m, index }))
      .filter(({ m }) => {
        if (trackFilter === 'macro' && m.targets.length <= 1) return false;
        if (trackFilter === 'fx' && !m.targets.some((t) => t.track === 'fx')) return false;
        if (trackFilter === 'sys' && !m.targets.some((t) => t.track === 'sys')) return false;
        if (trackFilter === 'cur' && !m.targets.some((t) => t.track === 'current')) return false;
        if (!q) return true;
        return (
          m.name.toLowerCase().includes(q) ||
          m.source_label.toLowerCase().includes(q) ||
          m.target_labels.some((l) => l.toLowerCase().includes(q))
        );
      });
  });

  const eligibleSections = $derived.by(() => {
    if (!catalog || !activeTarget) return [];
    const wantFx = activeTarget.track === 'fx';
    return catalog.dt2_sections.filter((s) => s.is_fx === wantFx);
  });

  const activeDomain = $derived.by(() => {
    if (!activeParamDef || !activeTarget) return { lo: 0, hi: 127 };
    if (activeTarget.range_rel) {
      const span = Math.max(1, activeParamDef.max - activeParamDef.min);
      return { lo: -span, hi: span };
    }
    return { lo: activeParamDef.min, hi: activeParamDef.max };
  });

  function formatRangeDisplay(val: number): string {
    if (!activeTarget || !activeParamDef) return String(val);
    if (activeTarget.range_rel) {
      return val > 0 ? `+${val}` : String(val);
    }
    return greipr.formatParamValue(activeParamDef.id, val);
  }
</script>

<div class="ctrl-shell" class:show-detail={mobileView === 'detail'}>
  <!-- LEFT PANEL: Mappings List (always visible on Desktop, toggled on Mobile) -->
  <section class="list-pane">
    <div class="pane-head">
      <div class="pane-head-row">
        <span class="section-label">MAPPINGS ({mappings.length})</span>
        <div class="head-btns">
          <button
            type="button"
            class="compact"
            class:cyan={autoLocate}
            onclick={() => (autoLocate = !autoLocate)}
            title="Auto-select mapping when moving physical controller"
          >
            AUTO
          </button>
          <button type="button" class="compact primary" onclick={startNewMapping}>
            + NEW
          </button>
        </div>
      </div>

      <input
        type="text"
        placeholder="Filter by name, CC, track, param..."
        bind:value={searchQuery}
      />

      <div class="filter-chips">
        {#each [
          ['all', 'ALL'],
          ['macro', 'MACRO'],
          ['cur', 'CUR'],
          ['fx', 'FX'],
          ['sys', 'SYS'],
        ] as [key, lbl]}
          <button
            type="button"
            class="chip"
            class:active={trackFilter === key}
            onclick={() => (trackFilter = key)}
          >
            {lbl}
          </button>
        {/each}
      </div>
    </div>

    <div class="list-body scroll-y">
      {#if filteredMappings.length === 0}
        <div class="empty-list">
          {mappings.length === 0 ? 'No mappings yet. Tap + NEW to create one.' : 'No matches.'}
        </div>
      {:else}
        {#each filteredMappings as { m, index } (m.id)}
          {@const selected = !draftIsNew && draftIndex === index}
          {@const isHot = snap?.last_routed_mapping_id === m.id && snap.now_ms - (m.last_hit_ms ?? 0) < 900}
          <div
            class="map-row"
            class:selected
            class:disabled={!m.enabled}
            class:hot={isHot}
            role="button"
            tabindex="0"
            onclick={() => selectMapping(index)}
            onkeydown={(e) => {
              if (e.key === 'Enter') selectMapping(index);
            }}
          >
            <div class="map-row-top">
              <div class="map-title">
                <span class="map-idx">M{index + 1}</span>
                {#if m.targets.length > 1}
                  <span class="pill">M{m.targets.length}</span>
                {/if}
                <span class="truncate">{m.name || m.target_labels[0] || 'Untitled'}</span>
              </div>
              <button
                type="button"
                class="en-toggle"
                class:on={m.enabled}
                onclick={(e) => {
                  e.stopPropagation();
                  greipr.toggleMapping(index);
                }}
                title="Enable / Disable"
              >
                {m.enabled ? 'ON' : 'OFF'}
              </button>
            </div>
            <div class="map-row-sub">
              <span class="src-lbl">{m.source_compact}</span>
              <span class="arrow">→</span>
              <span class="dst-lbl truncate">{m.target_labels.join(' + ')}</span>
              <span class="live-val tabular">{m.primary_formatted}</span>
            </div>
          </div>
        {/each}
      {/if}
    </div>
  </section>

  <!-- RIGHT PANEL: Mapping Inspector with Explicit Draft Workflow -->
  <section class="detail-pane">
    {#if !draft}
      <div class="empty-detail">
        <div class="empty-title">SELECT OR CREATE A MAPPING</div>
        <button type="button" class="primary" onclick={startNewMapping}>+ NEW MAPPING</button>
      </div>
    {:else}
      <!-- Sticky Inspector / Draft Header -->
      <header class="detail-head" class:is-dirty={draftDirty}>
        <div class="detail-head-left">
          <button
            type="button"
            class="compact back-btn"
            onclick={() => {
              if (draftDirty) {
                greipr.showToast('Save or Cancel draft first', 'warn');
              } else {
                mobileView = 'list';
              }
            }}
          >
            ← LIST
          </button>
          <span class="detail-badge">
            {draftIsNew ? 'NEW*' : `M${(draftIndex ?? 0) + 1}${draftDirty ? '*' : ''}`}
          </span>
          {#if draftDirty}
            <span class="pill amber">DRAFT</span>
          {/if}
        </div>

        <div class="detail-head-right">
          {#if draftDirty}
            <button type="button" class="compact" onclick={cancelDraft}>CANCEL</button>
            <button type="button" class="compact amber solid" onclick={saveDraft}>SAVE</button>
          {:else if draftIndex !== null}
            <button
              type="button"
              class="compact"
              onclick={() => greipr.dupMappingNextTrack(draftIndex!)}
              title="Duplicate mapping shifted to next track (T+1)"
            >
              DUP T+1
            </button>
            <button
              type="button"
              class="compact"
              onclick={() => greipr.mirrorMappingToFdbk(draftIndex!)}
              title="Create matching LED feedback rule in FDBK"
            >
              → FDBK
            </button>
            <button
              type="button"
              class="compact danger"
              onclick={() => {
                const delIdx = draftIndex!;
                greipr.askConfirm({
                  title: `DELETE M${delIdx + 1}?`,
                  message: `Delete "${draft?.name}"?`,
                  confirmLabel: 'DELETE',
                  danger: true,
                  onConfirm: () => {
                    greipr.deleteMapping(delIdx);
                    mobileView = 'list';
                  },
                });
              }}
            >
              DEL
            </button>
          {/if}
        </div>
      </header>

      <div class="detail-body scroll-y">
        <!-- Identity Row -->
        <div class="card identity-card">
          <div class="field grow">
            <label class="section-label" for="map-name">MAPPING NAME</label>
            <div class="name-row">
              <input
                id="map-name"
                type="text"
                value={draft.name}
                oninput={(e) => touchDraft((d) => (d.name = (e.target as HTMLInputElement).value))}
              />
              <button
                type="button"
                class="compact"
                onclick={() => touchDraft((d) => (d.name = buildAutoName(d.targets)))}
                title="Auto-generate name from target(s)"
              >
                AUTO
              </button>
            </div>
          </div>
          <div class="toggles-row">
            <button
              type="button"
              class="compact"
              class:primary={draft.enabled}
              onclick={() => touchDraft((d) => (d.enabled = !d.enabled))}
            >
              {draft.enabled ? 'ENABLED' : 'MUTED'}
            </button>
            <button
              type="button"
              class="compact"
              class:cyan={draft.snap_include}
              onclick={() => touchDraft((d) => (d.snap_include = !d.snap_include))}
              title="Include in S1..S4 snapshots"
            >
              SNAP: {draft.snap_include ? 'ON' : 'OFF'}
            </button>
          </div>
        </div>

        <div class="inspector-grid">
          <!-- CARD 1: SOURCE (VALUE + GATE) -->
          <section class="card block-card">
            <div class="block-head">
              <span class="section-label">1. SOURCE (CONTROLLER)</span>
              <button
                type="button"
                class="compact amber"
                class:solid={learn?.active && learn.mode === 'src'}
                class:pulse-amber={learn?.active && learn.mode === 'src'}
                onclick={() => toggleLearn('src')}
              >
                {learn?.active && learn.mode === 'src'
                  ? learn.probing
                    ? 'PROBING REL...'
                    : 'LISTENING... (ESC)'
                  : 'LEARN SRC'}
              </button>
            </div>

            <div class="form-grid-2">
              <div class="field">
                <span class="section-label">PORT</span>
                <select
                  value={draft.source.port ?? 0}
                  onchange={(e) => {
                    const p = Number((e.target as HTMLSelectElement).value);
                    const pObj = greipr.ports.find((x) => x.slot === p);
                    touchDraft((d) => {
                      d.source.port = p === 0 ? null : p;
                      d.source.port_name = pObj?.name ?? null;
                    });
                  }}
                >
                  <option value={0}>ANY CONTROLLER</option>
                  {#each greipr.ports.filter((x) => !x.isDt2) as p}
                    <option value={p.slot}>P{p.slot}: {p.name}</option>
                  {/each}
                  {#if draft.source.port && !greipr.ports.some((x) => x.slot === draft?.source.port)}
                    <option value={draft.source.port}>
                      P{draft.source.port}: {draft.source.port_name || 'Offline'}
                    </option>
                  {/if}
                </select>
              </div>

              <div class="field">
                <span class="section-label">TYPE</span>
                <select
                  value={getUiSourceType(draft.source)}
                  onchange={(e) => setUiSourceType((e.target as HTMLSelectElement).value)}
                >
                  <option value="cc">CC (Absolute)</option>
                  <option value="2cm">2CM (Rel 1/127)</option>
                  <option value="bof">BOF (Rel 65/63)</option>
                  <option value="smg">SMG (Rel 1/65)</option>
                  <option value="note">Note</option>
                  <option value="nrpn">NRPN</option>
                  <option value="pitchbend">PitchBend</option>
                  <option value="channel-pressure">Ch Pressure (CAT)</option>
                  <option value="poly-pressure">Poly Pressure (PAT)</option>
                  <option value="none">Watch Only (None)</option>
                </select>
              </div>
            </div>

            {#if draft.source.type !== 'none'}
              <div class="form-grid-2">
                <PrecisionSlider
                  label="CHANNEL"
                  value={draft.source.channel || 1}
                  min={1}
                  max={16}
                  onchange={(v) => touchDraft((d) => (d.source.channel = v))}
                />
                {#if draft.source.type !== 'pitchbend' && draft.source.type !== 'channel-pressure'}
                  <PrecisionSlider
                    label={draft.source.type === 'note' ? 'NOTE #' : draft.source.type === 'nrpn' ? 'NRPN #' : 'CC #'}
                    value={draft.source.number || 0}
                    min={0}
                    max={draft.source.type === 'nrpn' ? 16383 : 127}
                    onchange={(v) => touchDraft((d) => (d.source.number = v))}
                  />
                {/if}
              </div>

              <!-- Optional 2-Component GATE -->
              <div class="gate-box">
                <div class="block-head">
                  <button
                    type="button"
                    class="compact ghost"
                    onclick={() => (showGatePanel = !showGatePanel)}
                  >
                    {showGatePanel ? '▾' : '▸'} VALUE + GATE ({(draft.source.gate_type ?? 'none').toUpperCase()})
                  </button>
                  <button
                    type="button"
                    class="compact"
                    class:amber={learn?.active && learn.mode === 'gate'}
                    class:pulse-amber={learn?.active && learn.mode === 'gate'}
                    onclick={() => toggleLearn('gate')}
                  >
                    {learn?.active && learn.mode === 'gate' ? 'LISTENING...' : 'LEARN GATE'}
                  </button>
                </div>

                {#if showGatePanel}
                  <div class="gate-fields">
                    <div class="form-grid-2">
                      <div class="field">
                        <span class="section-label">GATE TYPE</span>
                        <select
                          value={draft.source.gate_type ?? 'none'}
                          onchange={(e) => {
                            const gt = (e.target as HTMLSelectElement).value as GateType;
                            touchDraft((d) => {
                              d.source.gate_type = gt;
                              if (gt === 'timeout' && !(d.source.gate_timeout_ms && d.source.gate_timeout_ms > 0)) {
                                d.source.gate_timeout_ms = 300;
                              }
                            });
                          }}
                        >
                          <option value="none">NONE (Off)</option>
                          <option value="timeout">TMO (Activity Timeout)</option>
                          <option value="cc">CC</option>
                          <option value="note">Note</option>
                          <option value="2cm">2CM Rel</option>
                          <option value="bof">BOF Rel</option>
                          <option value="smg">SMG Rel</option>
                          <option value="pitchbend">PitchBend</option>
                          <option value="channel-pressure">Ch Pressure</option>
                          <option value="poly-pressure">Poly Pressure</option>
                        </select>
                      </div>

                      {#if draft.source.gate_type && draft.source.gate_type !== 'none' && draft.source.gate_type !== 'timeout'}
                        <div class="field">
                          <span class="section-label">GATE CH</span>
                          <input
                            type="number"
                            min={1}
                            max={16}
                            value={draft.source.gate_channel ?? draft.source.channel}
                            oninput={(e) =>
                              touchDraft(
                                (d) =>
                                  (d.source.gate_channel = Math.max(
                                    1,
                                    Math.min(16, Number((e.target as HTMLInputElement).value) || 1),
                                  )),
                              )}
                          />
                        </div>
                      {/if}
                    </div>

                    {#if draft.source.gate_type && draft.source.gate_type !== 'none' && draft.source.gate_type !== 'timeout'}
                      <PrecisionSlider
                        label="GATE CC / NOTE #"
                        value={draft.source.gate_number ?? 0}
                        min={0}
                        max={127}
                        onchange={(v) => touchDraft((d) => (d.source.gate_number = v))}
                      />
                    {/if}

                    {#if draft.source.gate_type && draft.source.gate_type !== 'none'}
                      <PrecisionSlider
                        label="GATE TIMEOUT (MS)"
                        value={draft.source.gate_timeout_ms ?? (draft.source.gate_type === 'timeout' ? 300 : 0)}
                        min={draft.source.gate_type === 'timeout' ? 100 : 0}
                        max={1500}
                        step={10}
                        displayValue="{draft.source.gate_timeout_ms ?? 0} ms"
                        onchange={(v) => touchDraft((d) => (d.source.gate_timeout_ms = v))}
                      />
                    {/if}
                  </div>
                {/if}
              </div>
            {/if}
          </section>

          <!-- CARD 2: DESTINATIONS (MULTI-DESTINATION MACRO TREE) -->
          <section class="card block-card">
            <div class="block-head">
              <span class="section-label">
                2. DESTINATIONS ({draft.targets.length} {draft.targets.length > 1 ? 'MACRO' : 'TARGET'})
              </span>
              <div class="head-btns">
                <button
                  type="button"
                  class="compact amber"
                  class:solid={learn?.active && learn.mode === 'dst'}
                  class:pulse-amber={learn?.active && learn.mode === 'dst'}
                  onclick={() => toggleLearn('dst')}
                >
                  {learn?.active && learn.mode === 'dst' ? 'TURN DT2...' : 'LEARN DST'}
                </button>
                <button type="button" class="compact" onclick={addDest}>+ DEST</button>
              </div>
            </div>

            <!-- Macro Destination Tabs -->
            <div class="dest-tabs">
              {#each draft.targets as t, ti (ti)}
                {@const trkTag = t.track === 'sys' ? 'SYS' : t.track === 'fx' ? 'FX' : t.track === 'current' ? 'CUR' : t.track === 'auto' ? 'AUT' : `T${t.track}`}
                {@const paramShort = (() => {
                  if (!catalog) return '';
                  if (t.track === 'sys') {
                    return catalog.meta_actions.find((a) => a.id === t.parameter_id)?.short ?? '';
                  }
                  for (const s of catalog.dt2_sections) {
                    const p = s.params.find((x) => x.id === t.parameter_id);
                    if (p) return p.short;
                  }
                  return '';
                })()}
                <button
                  type="button"
                  class="compact dest-tab"
                  class:primary={ti === selectedTargetIdx}
                  onclick={() => (selectedTargetIdx = ti)}
                >
                  D{ti + 1}: {trkTag}{paramShort ? ` ${paramShort}` : ''}
                </button>
              {/each}
              {#if draft.targets.length > 1}
                <button
                  type="button"
                  class="compact danger"
                  onclick={() => removeDest(selectedTargetIdx)}
                  title="Remove selected destination"
                >
                  − D{selectedTargetIdx + 1}
                </button>
              {/if}
            </div>

            {#if activeTarget && catalog}
              {#key `${draft.id}-${selectedTargetIdx}`}
              <!-- Track + Param Selection -->
              <div class="form-grid-2">
                <div class="field">
                  <span class="section-label">TRACK</span>
                  <select
                    value={String(activeTarget.track)}
                    onchange={(e) => onTrackChange((e.target as HTMLSelectElement).value)}
                  >
                    <option value="current">CUR (Active Track)</option>
                    <option value="auto">AUT (Auto Ch)</option>
                    <option value="fx">FX (Global FX Ch)</option>
                    <option value="sys">SYS (Meta Action)</option>
                    <optgroup label="Tracks 1–16">
                      {#each Array.from({ length: 16 }, (_, i) => i + 1) as trk}
                        <option value={String(trk)}>Track {trk}</option>
                      {/each}
                    </optgroup>
                  </select>
                </div>

                {#if activeTarget.track === 'sys'}
                  <div class="field">
                    <span class="section-label">META ACTION</span>
                    <select
                      value={activeTarget.parameter_id}
                      onchange={(e) =>
                        touchDraft((d) => {
                          const t = d.targets[selectedTargetIdx];
                          t.parameter_id = (e.target as HTMLSelectElement).value;
                          syncTargetDomain(t);
                        })}
                    >
                      {#each catalog.meta_actions as ma}
                        <option value={ma.id}>{ma.short} — {ma.label}</option>
                      {/each}
                    </select>
                  </div>
                {:else}
                  <div class="field">
                    <span class="section-label">PARAMETER</span>
                    <select
                      value={activeTarget.parameter_id}
                      onchange={(e) =>
                        touchDraft((d) => {
                          const t = d.targets[selectedTargetIdx];
                          t.parameter_id = (e.target as HTMLSelectElement).value;
                          syncTargetDomain(t);
                        })}
                    >
                      {#each eligibleSections as sec}
                        <optgroup label={sec.label}>
                          {#each sec.params as p}
                            <option value={p.id}>{p.label} (CC {p.cc})</option>
                          {/each}
                        </optgroup>
                      {/each}
                    </select>
                  </div>
                {/if}
              </div>

              <!-- Mode Selector -->
              {#if draft.source.type === 'none'}
                <div class="info-strip">
                  WATCH TARGET — captured into Snapshots S1..S4 without a MIDI controller input.
                </div>
              {:else}
                <div class="field">
                  <div class="mode-head">
                    <span class="section-label">MODE</span>
                    {#if activeTarget.track !== 'sys' && !isRelSource && activeTarget.mode !== 'nudge'}
                      <button
                        type="button"
                        class="compact"
                        class:cyan={activeTarget.range_rel}
                        onclick={toggleRangeRel}
                        title="Relative delta offset (dMIN/dMAX) anchored to current DT2 value"
                      >
                        {activeTarget.range_rel ? 'REL Δ ON' : 'ABS RANGE'}
                      </button>
                    {/if}
                  </div>
                  <div class="seg-group">
                    {#each validModesFor(draft.source, activeTarget) as mode}
                      <button
                        type="button"
                        class="seg-btn"
                        class:active={activeTarget.mode === mode}
                        onclick={() =>
                          touchDraft((d) => {
                            d.targets[selectedTargetIdx].mode = mode;
                          })}
                      >
                        {modeLabel(mode, draft.source)}
                      </button>
                    {/each}
                  </div>
                </div>

                <!-- META ACTION ARGUMENTS -->
                {#if activeTarget.track === 'sys' && activeMetaDef}
                  <div class="meta-args">
                    {#if activeMetaDef.id === 'meta.snap_load' || activeMetaDef.id === 'meta.morph'}
                      <div class="field">
                        <span class="section-label">TARGET SLOT</span>
                        <select
                          value={String(activeTarget.meta_arg ?? 'cur')}
                          onchange={(e) => {
                            const v = (e.target as HTMLSelectElement).value;
                            touchDraft((d) => {
                              d.targets[selectedTargetIdx].meta_arg = v === 'cur' ? 'cur' : Number(v);
                            });
                          }}
                        >
                          <option value="cur">Current Slot</option>
                          <option value="0">LS (Last Sync)</option>
                          <option value="1">Slot 1</option>
                          <option value="2">Slot 2</option>
                          <option value="3">Slot 3</option>
                          <option value="4">Slot 4</option>
                        </select>
                      </div>
                    {:else if activeMetaDef.id === 'meta.snap_save'}
                      <div class="field">
                        <span class="section-label">SAVE SLOT</span>
                        <select
                          value={String(activeTarget.meta_arg ?? 'cur')}
                          onchange={(e) => {
                            const v = (e.target as HTMLSelectElement).value;
                            touchDraft((d) => {
                              d.targets[selectedTargetIdx].meta_arg = v === 'cur' ? 'cur' : Number(v);
                            });
                          }}
                        >
                          <option value="cur">Current Slot</option>
                          <option value="1">Slot 1</option>
                          <option value="2">Slot 2</option>
                          <option value="3">Slot 3</option>
                          <option value="4">Slot 4</option>
                        </select>
                      </div>
                    {:else if activeMetaDef.id === 'meta.snap_slot' && activeTarget.mode === 'trigger'}
                      <div class="field">
                        <span class="section-label">SELECT SLOT</span>
                        <div class="seg-group">
                          {#each [1, 2, 3, 4] as s}
                            <button
                              type="button"
                              class="seg-btn"
                              class:active={Number(activeTarget.meta_arg) === s}
                              onclick={() => touchDraft((d) => (d.targets[selectedTargetIdx].meta_arg = s))}
                            >
                              S{s}
                            </button>
                          {/each}
                        </div>
                      </div>
                    {:else if activeMetaDef.id === 'meta.arm' && activeTarget.mode === 'set'}
                      <div class="form-grid-2">
                        <div class="field">
                          <span class="section-label">SET VALUE</span>
                          <div class="seg-group">
                            <button
                              type="button"
                              class="seg-btn"
                              class:active={activeTarget.meta_arg === 'arm'}
                              onclick={() => touchDraft((d) => (d.targets[selectedTargetIdx].meta_arg = 'arm'))}
                            >
                              ARM
                            </button>
                            <button
                              type="button"
                              class="seg-btn"
                              class:active={activeTarget.meta_arg !== 'arm'}
                              onclick={() => touchDraft((d) => (d.targets[selectedTargetIdx].meta_arg = 'safe'))}
                            >
                              SAFE
                            </button>
                          </div>
                        </div>
                        <div class="field">
                          <span class="section-label">MOMENTARY</span>
                          <button
                            type="button"
                            class:primary={activeTarget.mom}
                            onclick={() => touchDraft((d) => (d.targets[selectedTargetIdx].mom = !d.targets[selectedTargetIdx].mom))}
                          >
                            MOM: {activeTarget.mom ? 'ON' : 'OFF'}
                          </button>
                        </div>
                      </div>
                    {:else if activeMetaDef.id === 'meta.sync'}
                      <div class="field">
                        <span class="section-label">SYNC MODE</span>
                        <div class="seg-group">
                          {#each ['cur', 'smart', 'active', 'full'] as sm}
                            <button
                              type="button"
                              class="seg-btn"
                              class:active={(activeTarget.meta_arg ?? 'cur') === sm}
                              onclick={() => touchDraft((d) => (d.targets[selectedTargetIdx].meta_arg = sm))}
                            >
                              {sm.toUpperCase()}
                            </button>
                          {/each}
                        </div>
                      </div>
                    {/if}
                  </div>
                {:else if activeParamDef}
                  <!-- DT2 SHAPING CONTROLS -->
                  <div class="shaping-layout">
                    <div class="shaping-sliders">
                      {#if activeTarget.mode === 'set' || (activeTarget.mode === 'glide' && (!hasGate || draft.source.type === 'note'))}
                        <div class="range-row">
                          <PrecisionSlider
                            label={activeTarget.range_rel
                              ? activeTarget.mode === 'set'
                                ? 'dVAL'
                                : 'dTGT'
                              : activeTarget.mode === 'set'
                                ? 'VAL'
                                : 'TARGET'}
                            value={activeTarget.max}
                            min={activeDomain.lo}
                            max={activeDomain.hi}
                            displayValue={formatRangeDisplay(activeTarget.max)}
                            bipolar={activeTarget.range_rel || activeParamDef.display_offset !== 0}
                            onchange={(v) => touchDraft((d) => (d.targets[selectedTargetIdx].max = v))}
                          />
                          {#if activeParamDef.machines && !activeTarget.range_rel}
                            <button type="button" class="compact cyan" onclick={() => (guidedField = 'max')}>
                              GUIDED
                            </button>
                          {/if}
                        </div>
                      {:else}
                        <div class="range-row">
                          <PrecisionSlider
                            label={activeTarget.range_rel ? 'dMIN' : 'MIN'}
                            value={activeTarget.min}
                            min={activeDomain.lo}
                            max={activeDomain.hi}
                            displayValue={formatRangeDisplay(activeTarget.min)}
                            bipolar={activeTarget.range_rel || activeParamDef.display_offset !== 0}
                            onchange={(v) => touchDraft((d) => (d.targets[selectedTargetIdx].min = v))}
                          />
                          {#if activeParamDef.machines && !activeTarget.range_rel}
                            <button type="button" class="compact cyan" onclick={() => (guidedField = 'min')}>
                              GUIDED
                            </button>
                          {/if}
                        </div>
                        <div class="range-row">
                          <PrecisionSlider
                            label={activeTarget.range_rel ? 'dMAX' : 'MAX'}
                            value={activeTarget.max}
                            min={activeDomain.lo}
                            max={activeDomain.hi}
                            displayValue={formatRangeDisplay(activeTarget.max)}
                            bipolar={activeTarget.range_rel || activeParamDef.display_offset !== 0}
                            onchange={(v) => touchDraft((d) => (d.targets[selectedTargetIdx].max = v))}
                          />
                          {#if activeParamDef.machines && !activeTarget.range_rel}
                            <button type="button" class="compact cyan" onclick={() => (guidedField = 'max')}>
                              GUIDED
                            </button>
                          {/if}
                        </div>
                      {/if}
                    </div>

                    {#if ['pickup', 'absolute', 'scale'].includes(activeTarget.mode) && !isRelSource}
                      <div class="curve-side">
                        <CurvePlot
                          min={activeTarget.min}
                          max={activeTarget.max}
                          domainMin={activeParamDef.min}
                          domainMax={activeParamDef.max}
                          curve={activeTarget.curve ?? 'linear'}
                          rangeRel={activeTarget.range_rel}
                        />
                        <button
                          type="button"
                          class="compact"
                          onclick={() =>
                            touchDraft((d) => {
                              const t = d.targets[selectedTargetIdx];
                              const tmp = t.min;
                              t.min = t.max;
                              t.max = tmp;
                            })}
                        >
                          ⇄ INVERT
                        </button>
                      </div>
                    {/if}
                  </div>

                  <!-- Mode-specific secondary controls -->
                  <div class="secondary-controls">
                    {#if (['pickup', 'absolute', 'scale'].includes(activeTarget.mode) && !isRelSource) || (activeTarget.mode === 'glide' && (!hasGate || draft.source.type === 'note'))}
                      <div class="field">
                        <span class="section-label">CURVE</span>
                        <div class="seg-group">
                          {#each [
                            ['linear', 'LIN'],
                            ['exponential', 'EXP'],
                            ['logarithmic', 'LOG'],
                          ] as [c, lbl]}
                            <button
                              type="button"
                              class="seg-btn"
                              class:active={(activeTarget.curve ?? 'linear') === c}
                              onclick={() =>
                                touchDraft((d) => (d.targets[selectedTargetIdx].curve = c as CurveType))}
                            >
                              {lbl}
                            </button>
                          {/each}
                        </div>
                      </div>
                    {/if}

                    {#if activeTarget.mode === 'glide'}
                      <div class="field">
                        <span class="section-label">GLIDE RATE</span>
                        <div class="seg-group">
                          {#each catalog.glide_rates as gr}
                            <button
                              type="button"
                              class="seg-btn"
                              class:active={(activeTarget.attr_beats ?? 8) === gr.beats}
                              onclick={() =>
                                touchDraft((d) => (d.targets[selectedTargetIdx].attr_beats = gr.beats))}
                            >
                              {gr.label}
                            </button>
                          {/each}
                        </div>
                      </div>
                    {/if}

                    {#if (hasGate && ['pickup', 'absolute', 'scale', 'glide'].includes(activeTarget.mode)) || activeTarget.mode === 'glide'}
                      <div class="field">
                        <span class="section-label">ON RELEASE (REL)</span>
                        <div class="seg-group">
                          <button
                            type="button"
                            class="seg-btn"
                            class:active={!activeTarget.attr_return}
                            onclick={() => touchDraft((d) => (d.targets[selectedTargetIdx].attr_return = false))}
                          >
                            STAY
                          </button>
                          <button
                            type="button"
                            class="seg-btn"
                            class:active={activeTarget.attr_return}
                            onclick={() => touchDraft((d) => (d.targets[selectedTargetIdx].attr_return = true))}
                          >
                            BACK
                          </button>
                        </div>
                      </div>
                    {/if}

                    {#if isRelSource && activeTarget.mode === 'absolute'}
                      <div class="field">
                        <span class="section-label">ENCODER STEP</span>
                        <div class="seg-group">
                          {#each catalog.enc_scales as es}
                            <button
                              type="button"
                              class="seg-btn"
                              class:active={(activeTarget.enc_scale ?? 1) === es.scale}
                              onclick={() =>
                                touchDraft((d) => (d.targets[selectedTargetIdx].enc_scale = es.scale))}
                            >
                              {es.label}
                            </button>
                          {/each}
                        </div>
                      </div>
                      <button
                        type="button"
                        class="compact"
                        class:amber={activeTarget.invert}
                        onclick={() =>
                          touchDraft((d) => (d.targets[selectedTargetIdx].invert = !d.targets[selectedTargetIdx].invert))}
                      >
                        INVERT DIR: {activeTarget.invert ? 'YES' : 'NO'}
                      </button>
                    {/if}

                    {#if activeTarget.mode === 'toggle'}
                      <button
                        type="button"
                        class="compact"
                        class:amber={activeTarget.invert}
                        onclick={() =>
                          touchDraft((d) => (d.targets[selectedTargetIdx].invert = !d.targets[selectedTargetIdx].invert))}
                      >
                        INVERT: {activeTarget.invert ? 'YES' : 'NO'}
                      </button>
                    {/if}

                    {#if activeTarget.mode === 'set'}
                      <button
                        type="button"
                        class="compact"
                        class:cyan={activeTarget.mom}
                        onclick={() =>
                          touchDraft((d) => (d.targets[selectedTargetIdx].mom = !d.targets[selectedTargetIdx].mom))}
                      >
                        MOMENTARY (RESTORE ON RELEASE): {activeTarget.mom ? 'ON' : 'OFF'}
                      </button>
                    {/if}

                    {#if activeTarget.mode === 'nudge'}
                      <PrecisionSlider
                        label="NUDGE STEP"
                        value={activeTarget.nudge_step ?? 1}
                        min={1}
                        max={Math.min(64, Math.max(1, activeParamDef.max - activeParamDef.min))}
                        onchange={(v) => touchDraft((d) => (d.targets[selectedTargetIdx].nudge_step = v))}
                      />
                      <div class="toggles-row">
                        <button
                          type="button"
                          class="compact"
                          class:cyan={activeTarget.nudge_cycle}
                          onclick={() =>
                            touchDraft(
                              (d) => (d.targets[selectedTargetIdx].nudge_cycle = !d.targets[selectedTargetIdx].nudge_cycle),
                            )}
                        >
                          CYCLE: {activeTarget.nudge_cycle ? 'ON' : 'OFF'}
                        </button>
                        <button
                          type="button"
                          class="compact"
                          class:amber={activeTarget.invert}
                          onclick={() =>
                            touchDraft((d) => (d.targets[selectedTargetIdx].invert = !d.targets[selectedTargetIdx].invert))}
                        >
                          DIRECTION: {activeTarget.invert ? 'DOWN (−)' : 'UP (+)'}
                        </button>
                      </div>
                    {/if}
                  </div>
                {/if}
              {/if}
              {/key}
            {/if}
          </section>
        </div>
      </div>
    {/if}
  </section>
</div>

{#if guidedField && activeParamDef && activeTarget}
  <GuidedMachineModal
    param={activeParamDef}
    fieldLabel={guidedField.toUpperCase()}
    value={guidedField === 'min' ? activeTarget.min : activeTarget.max}
    onApply={(val) => {
      touchDraft((d) => {
        const t = d.targets[selectedTargetIdx];
        if (guidedField === 'min') t.min = val;
        else t.max = val;
      });
    }}
    onClose={() => (guidedField = null)}
  />
{/if}

<style>
  .ctrl-shell {
    height: 100%;
    display: flex;
    overflow: hidden;
  }

  .list-pane {
    width: 100%;
    height: 100%;
    display: flex;
    flex-direction: column;
    background: var(--bg-0);
    border-right: 1px solid var(--border-subtle);
  }

  .detail-pane {
    display: none;
    width: 100%;
    height: 100%;
    flex-direction: column;
    overflow: hidden;
    background: var(--bg-0);
  }

  .ctrl-shell.show-detail .list-pane {
    display: none;
  }

  .ctrl-shell.show-detail .detail-pane {
    display: flex;
  }

  @media (min-width: 900px) {
    .list-pane {
      display: flex !important;
      width: 340px;
      flex-shrink: 0;
    }

    .detail-pane {
      display: flex !important;
      flex: 1;
    }

    .back-btn {
      display: none;
    }
  }

  @media (min-width: 1280px) {
    .list-pane {
      width: 380px;
    }
  }

  .pane-head {
    flex-shrink: 0;
    padding: 10px 12px;
    background: var(--bg-1);
    border-bottom: 1px solid var(--border-subtle);
    display: flex;
    flex-direction: column;
    gap: 8px;
  }

  .pane-head-row {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 8px;
  }

  .head-btns {
    display: flex;
    gap: 6px;
  }

  .filter-chips {
    display: flex;
    gap: 4px;
    overflow-x: auto;
  }

  .chip {
    min-height: 28px;
    padding: 3px 9px;
    font-size: 10px;
    font-weight: 700;
    letter-spacing: 0.05em;
    color: var(--fg-2);
    background: var(--bg-0);
    border-color: var(--border-subtle);
  }

  .chip.active {
    background: var(--fg-0);
    color: var(--bg-0);
    border-color: var(--fg-0);
  }

  .list-body {
    flex: 1;
    padding: 8px;
    display: flex;
    flex-direction: column;
    gap: 6px;
  }

  .map-row {
    background: var(--bg-1);
    border: 1px solid var(--border-subtle);
    border-radius: var(--radius-sm);
    padding: 9px 10px;
    display: flex;
    flex-direction: column;
    gap: 5px;
    cursor: pointer;
    transition: border-color 0.12s ease, background 0.12s ease;
  }

  .map-row.selected {
    background: var(--bg-2);
    border-color: var(--fg-0);
  }

  .map-row.hot {
    border-color: var(--accent-cyan);
    box-shadow: 0 0 12px rgba(56, 189, 248, 0.16);
  }

  .map-row.disabled {
    opacity: 0.52;
  }

  .map-row-top {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 8px;
  }

  .map-title {
    display: flex;
    align-items: center;
    gap: 6px;
    min-width: 0;
    font-weight: 600;
    font-size: 12px;
  }

  .map-idx {
    color: var(--fg-2);
    font-size: 11px;
    flex-shrink: 0;
  }

  .en-toggle {
    min-height: 26px;
    padding: 2px 8px;
    font-size: 10px;
    font-weight: 700;
    color: var(--fg-2);
  }

  .en-toggle.on {
    border-color: var(--accent-green);
    color: var(--accent-green);
    background: var(--accent-green-bg);
  }

  .map-row-sub {
    display: flex;
    align-items: center;
    gap: 6px;
    font-size: 11px;
    color: var(--fg-2);
    min-width: 0;
  }

  .src-lbl {
    flex-shrink: 0;
    color: var(--fg-1);
  }

  .arrow {
    color: var(--fg-3);
    flex-shrink: 0;
  }

  .dst-lbl {
    flex: 1;
    min-width: 0;
  }

  .live-val {
    flex-shrink: 0;
    color: var(--fg-0);
    font-weight: 700;
  }

  .detail-head {
    flex-shrink: 0;
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 8px;
    padding: 10px 12px;
    background: var(--bg-1);
    border-bottom: 1px solid var(--border-subtle);
  }

  .detail-head.is-dirty {
    border-bottom-color: var(--accent-amber);
    background: linear-gradient(90deg, rgba(245, 166, 35, 0.1), var(--bg-1));
  }

  .detail-head-left,
  .detail-head-right {
    display: flex;
    align-items: center;
    gap: 6px;
  }

  .detail-badge {
    font-size: 13px;
    font-weight: 800;
    letter-spacing: 0.06em;
  }

  .detail-body {
    flex: 1;
    padding: 12px;
    display: flex;
    flex-direction: column;
    gap: 12px;
  }

  .identity-card {
    display: flex;
    flex-wrap: wrap;
    align-items: flex-end;
    gap: 10px;
  }

  .name-row {
    display: flex;
    gap: 6px;
  }

  .grow {
    flex: 1 1 200px;
  }

  .toggles-row {
    display: flex;
    gap: 6px;
    flex-wrap: wrap;
  }

  .inspector-grid {
    display: grid;
    grid-template-columns: 1fr;
    gap: 12px;
  }

  @media (min-width: 1200px) {
    .inspector-grid {
      grid-template-columns: minmax(320px, 1fr) minmax(420px, 1.35fr);
      align-items: start;
    }
  }

  .block-card {
    display: flex;
    flex-direction: column;
    gap: 12px;
  }

  .block-head {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 8px;
    flex-wrap: wrap;
  }

  .field {
    display: flex;
    flex-direction: column;
    gap: 5px;
    min-width: 0;
  }

  .form-grid-2 {
    display: grid;
    grid-template-columns: 1fr;
    gap: 10px;
  }

  @media (min-width: 520px) {
    .form-grid-2 {
      grid-template-columns: repeat(2, minmax(0, 1fr));
    }
  }

  .gate-box {
    background: var(--bg-0);
    border: 1px solid var(--border-subtle);
    border-radius: var(--radius-sm);
    padding: 8px;
    display: flex;
    flex-direction: column;
    gap: 10px;
  }

  .gate-fields {
    display: flex;
    flex-direction: column;
    gap: 10px;
    padding-top: 6px;
    border-top: 1px solid var(--border-subtle);
  }

  .dest-tabs {
    display: flex;
    flex-wrap: wrap;
    gap: 6px;
  }

  .mode-head {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 8px;
  }

  .shaping-layout {
    display: grid;
    grid-template-columns: 1fr;
    gap: 10px;
  }

  @media (min-width: 620px) {
    .shaping-layout {
      grid-template-columns: minmax(0, 1fr) 168px;
      align-items: start;
    }
  }

  .shaping-sliders {
    display: flex;
    flex-direction: column;
    gap: 10px;
  }

  .range-row {
    display: flex;
    align-items: flex-end;
    gap: 6px;
  }

  .curve-side {
    display: flex;
    flex-direction: column;
    gap: 6px;
  }

  .secondary-controls {
    display: flex;
    flex-direction: column;
    gap: 10px;
    padding-top: 8px;
    border-top: 1px solid var(--border-subtle);
  }

  .meta-args {
    display: flex;
    flex-direction: column;
    gap: 10px;
  }

  .info-strip {
    padding: 10px;
    background: var(--bg-0);
    border: 1px dashed var(--border-mid);
    border-radius: var(--radius-sm);
    font-size: 11px;
    color: var(--fg-2);
  }

  .empty-list,
  .empty-detail {
    padding: 28px 16px;
    text-align: center;
    color: var(--fg-2);
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    gap: 12px;
    height: 100%;
  }

  .empty-title {
    font-size: 13px;
    font-weight: 700;
    color: var(--fg-1);
    letter-spacing: 0.08em;
  }

  .truncate {
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
  }
</style>
