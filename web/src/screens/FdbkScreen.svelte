<script lang="ts">
  import { greipr } from '@/state/greiprStore.svelte';
  import PrecisionSlider from '@/components/PrecisionSlider.svelte';
  import type {
    Dt2ParamDef,
    FeedbackDest,
    FeedbackMode,
    FeedbackRule,
    LearnCapture,
    SysStateDef,
    TrackRef,
  } from '@/types/greipr';

  const snap = $derived(greipr.snapshot);
  const catalog = $derived(greipr.catalog);
  const rules = $derived(snap?.feedback_rules ?? []);
  const learn = $derived(snap?.learn);

  let mobileView = $state<'list' | 'detail'>('list');
  let draft = $state<FeedbackRule | null>(null);
  let draftIsNew = $state(false);
  let draftIndex = $state<number | null>(null);
  let draftDirty = $state(false);
  let selectedDestIdx = $state(0);

  let lastLoadedCoreKey = '';

  function ruleCoreKey(r: FeedbackRule): string {
    return JSON.stringify({
      id: r.id,
      name: r.name,
      enabled: r.enabled,
      source: r.source,
      dests: r.dests,
    });
  }

  $effect(() => {
    const idx = greipr.selectedFeedbackIdx;
    if (draftDirty || draftIsNew) return;
    if (idx !== null && rules[idx]) {
      const r = rules[idx];
      const key = ruleCoreKey(r);
      const isSame = draft !== null && draftIndex === idx && draft.id === r.id;
      if (isSame && key === lastLoadedCoreKey) return;
      loadDraft(idx, isSame);
    } else if (rules.length > 0 && draft === null) {
      greipr.selectedFeedbackIdx = 0;
      loadDraft(0, false);
    } else if (rules.length === 0) {
      draft = null;
      draftIndex = null;
      lastLoadedCoreKey = '';
    }
  });

  function loadDraft(idx: number, preserveCursor = false) {
    const r = rules[idx];
    if (!r) return;
    const cloned = JSON.parse(
      JSON.stringify({
        id: r.id,
        name: r.name,
        enabled: r.enabled,
        source: r.source,
        dests: r.dests,
      }),
    ) as FeedbackRule;
    lastLoadedCoreKey = ruleCoreKey(r);
    draft = cloned;
    draftIsNew = false;
    draftIndex = idx;
    draftDirty = false;
    if (preserveCursor) {
      selectedDestIdx = Math.max(0, Math.min(selectedDestIdx, Math.max(0, cloned.dests.length - 1)));
    } else {
      selectedDestIdx = 0;
    }
  }

  function selectRule(idx: number) {
    if (draftDirty) {
      greipr.askConfirm({
        title: 'DISCARD DRAFT?',
        message: 'Discard unsaved edits to this feedback rule?',
        confirmLabel: 'DISCARD',
        danger: true,
        onConfirm: () => {
          greipr.stopLearn();
          draftDirty = false;
          draftIsNew = false;
          greipr.selectedFeedbackIdx = idx;
          loadDraft(idx);
          mobileView = 'detail';
        },
      });
      return;
    }
    greipr.stopLearn();
    greipr.selectedFeedbackIdx = idx;
    loadDraft(idx);
    mobileView = 'detail';
  }

  function startNewRule() {
    if (draftDirty) {
      greipr.showToast('Save or Cancel current draft first', 'warn');
      return;
    }
    const ctrlPort = greipr.ports.find((p) => !p.isDt2)?.slot ?? 2;
    const ctrlName = greipr.ports.find((p) => p.slot === ctrlPort)?.name ?? null;
    draft = {
      id: 0,
      name: 'New LED Rule',
      enabled: true,
      source: {
        track: 1,
        parameter_id: 'track.mute',
      },
      dests: [
        {
          port: ctrlPort,
          port_name: ctrlName,
          type: 'note',
          channel: 15,
          number: 36,
          mode: 'gate',
          min: 0,
          max: 127,
          threshold: 1,
          out_val: 127,
          invert: false,
        },
      ],
    };
    draftIsNew = true;
    draftIndex = null;
    draftDirty = true;
    selectedDestIdx = 0;
    mobileView = 'detail';
  }

  function cancelDraft() {
    greipr.stopLearn();
    draftDirty = false;
    draftIsNew = false;
    if (greipr.selectedFeedbackIdx !== null && rules[greipr.selectedFeedbackIdx]) {
      loadDraft(greipr.selectedFeedbackIdx);
    } else if (rules.length > 0) {
      greipr.selectedFeedbackIdx = 0;
      loadDraft(0);
    } else {
      draft = null;
      mobileView = 'list';
    }
  }

  function saveDraft() {
    if (!draft) return;
    greipr.stopLearn();
    if (draftIsNew || draftIndex === null) {
      greipr.addFeedback(draft);
      draftIsNew = false;
      draftDirty = false;
      const newIdx = (greipr.snapshot?.feedback_rules.length ?? 1) - 1;
      draftIndex = newIdx;
      greipr.selectedFeedbackIdx = newIdx;
      loadDraft(newIdx);
      greipr.showToast('Feedback rule created', 'ok');
    } else {
      greipr.replaceFeedback(draftIndex, draft);
      draftDirty = false;
      loadDraft(draftIndex, true);
      greipr.showToast('Feedback rule saved', 'ok');
    }
  }

  function touchDraft(mutator: (d: FeedbackRule) => void) {
    if (!draft) return;
    mutator(draft);
    draftDirty = true;
  }

  const activeDest = $derived<FeedbackDest | null>(
    draft?.dests[selectedDestIdx] ?? draft?.dests[0] ?? null,
  );

  const srcSpec = $derived.by<Dt2ParamDef | SysStateDef | null>(() => {
    if (!catalog || !draft) return null;
    if (draft.source.track === 'sys') {
      return catalog.sys_states.find((s) => s.id === draft!.source.parameter_id) ?? null;
    }
    for (const sec of catalog.dt2_sections) {
      const p = sec.params.find((x) => x.id === draft!.source.parameter_id);
      if (p) return p;
    }
    return null;
  });

  const srcMin = $derived(srcSpec?.min ?? 0);
  const srcMax = $derived(srcSpec?.max ?? 127);

  const eligibleSections = $derived.by(() => {
    if (!catalog || !draft) return [];
    const wantFx = draft.source.track === 'fx';
    return catalog.dt2_sections.filter((s) => s.is_fx === wantFx);
  });

  function toggleLearn(mode: 'fdbk_src' | 'fdbk_dst') {
    if (learn?.active && learn.mode === mode) {
      greipr.stopLearn();
      return;
    }
    greipr.startLearn(mode, (cap: LearnCapture) => {
      if (mode === 'fdbk_src' && cap.parameter_id) {
        touchDraft((d) => {
          d.source.track = cap.track ?? 1;
          d.source.parameter_id = cap.parameter_id!;
        });
        greipr.showToast(`FDBK SRC: ${cap.track} ${cap.parameter_id}`, 'ok');
      } else if (mode === 'fdbk_dst') {
        touchDraft((d) => {
          const dst = d.dests[selectedDestIdx];
          if (!dst) return;
          dst.port = cap.port ?? dst.port;
          dst.port_name = cap.port_name ?? dst.port_name;
          dst.type = cap.type === 'note' ? 'note' : 'cc';
          dst.channel = cap.channel ?? 1;
          dst.number = cap.number ?? 0;
        });
        greipr.showToast(`LED DST LEARNED (CH${cap.channel} #${cap.number})`, 'ok');
      }
    });
  }

  function addDest() {
    touchDraft((d) => {
      const prev = d.dests[d.dests.length - 1];
      d.dests.push(
        prev
          ? JSON.parse(JSON.stringify(prev))
          : {
              port: 2,
              type: 'note',
              channel: 15,
              number: 36,
              mode: 'gate',
              min: 0,
              max: 127,
              threshold: 1,
              out_val: 127,
              invert: false,
            },
      );
      selectedDestIdx = d.dests.length - 1;
    });
  }

  function removeDest(idx: number) {
    if (!draft || draft.dests.length <= 1) return;
    touchDraft((d) => {
      d.dests.splice(idx, 1);
      selectedDestIdx = Math.max(0, Math.min(selectedDestIdx, d.dests.length - 1));
    });
  }
</script>

<div class="fdbk-shell" class:show-detail={mobileView === 'detail'}>
  <!-- LEFT LIST -->
  <section class="list-pane">
    <div class="pane-head">
      <div class="pane-head-row">
        <span class="section-label">LED FEEDBACK ({rules.length})</span>
        <div class="head-btns">
          <button type="button" class="compact cyan" onclick={() => greipr.pushAllFeedback()}>
            PUSH ALL
          </button>
          <button type="button" class="compact primary" onclick={startNewRule}>+ NEW</button>
        </div>
      </div>
    </div>

    <div class="list-body scroll-y">
      {#if rules.length === 0}
        <div class="empty-list">No feedback rules yet. Tap + NEW or mirror from CTRL.</div>
      {:else}
        {#each rules as rule, index (rule.id)}
          {@const selected = !draftIsNew && draftIndex === index}
          <div
            class="rule-row"
            class:selected
            class:disabled={!rule.enabled}
            role="button"
            tabindex="0"
            onclick={() => selectRule(index)}
            onkeydown={(e) => {
              if (e.key === 'Enter') selectRule(index);
            }}
          >
            <div class="row-top">
              <div class="row-title">
                <span class="row-idx">F{index + 1}</span>
                <span class="truncate">{rule.src_label}</span>
              </div>
              <button
                type="button"
                class="en-toggle"
                class:on={rule.enabled}
                onclick={(e) => {
                  e.stopPropagation();
                  greipr.toggleFeedback(index);
                }}
              >
                {rule.enabled ? 'ON' : 'OFF'}
              </button>
            </div>
            <div class="row-sub">
              <span class="tabular val-chip">{rule.src_formatted}</span>
              <span class="arrow">→</span>
              <span class="truncate">{rule.dst_labels.join(' + ')}</span>
            </div>
          </div>
        {/each}
      {/if}
    </div>
  </section>

  <!-- RIGHT INSPECTOR -->
  <section class="detail-pane">
    {#if !draft}
      <div class="empty-detail">
        <div class="empty-title">SELECT OR CREATE A FEEDBACK RULE</div>
        <button type="button" class="primary" onclick={startNewRule}>+ NEW RULE</button>
      </div>
    {:else}
      <header class="detail-head" class:is-dirty={draftDirty}>
        <div class="detail-head-left">
          <button
            type="button"
            class="compact back-btn"
            onclick={() => {
              if (draftDirty) greipr.showToast('Save or Cancel draft first', 'warn');
              else mobileView = 'list';
            }}
          >
            ← LIST
          </button>
          <span class="detail-badge">
            {draftIsNew ? 'NEW*' : `F${(draftIndex ?? 0) + 1}${draftDirty ? '*' : ''}`}
          </span>
          {#if draftDirty}<span class="pill amber">DRAFT</span>{/if}
        </div>
        <div class="detail-head-right">
          {#if draftDirty}
            <button type="button" class="compact" onclick={cancelDraft}>CANCEL</button>
            <button type="button" class="compact amber solid" onclick={saveDraft}>SAVE</button>
          {:else if draftIndex !== null}
            <button
              type="button"
              class="compact cyan"
              onclick={() => greipr.previewFeedback(draft!, srcMax)}
              title="Send test LED pulse to controller"
            >
              TEST LED
            </button>
            <button
              type="button"
              class="compact danger"
              onclick={() => {
                const delIdx = draftIndex!;
                greipr.askConfirm({
                  title: `DELETE F${delIdx + 1}?`,
                  message: 'Delete this feedback rule?',
                  confirmLabel: 'DELETE',
                  danger: true,
                  onConfirm: () => {
                    greipr.deleteFeedback(delIdx);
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
        <div class="inspector-grid">
          <!-- SOURCE (DT2 / SYS) -->
          <section class="card block-card">
            <div class="block-head">
              <span class="section-label">1. SOURCE (DIGITAKT II / SYS)</span>
              <button
                type="button"
                class="compact amber"
                class:solid={learn?.active && learn.mode === 'fdbk_src'}
                class:pulse-amber={learn?.active && learn.mode === 'fdbk_src'}
                onclick={() => toggleLearn('fdbk_src')}
              >
                {learn?.active && learn.mode === 'fdbk_src' ? 'TURN DT2...' : 'LEARN DT2'}
              </button>
            </div>

            {#if catalog}
              <div class="form-grid-2">
                <div class="field">
                  <span class="section-label">TRACK / SCOPE</span>
                  <select
                    value={String(draft.source.track)}
                    onchange={(e) => {
                      const v = (e.target as HTMLSelectElement).value;
                      const trk: TrackRef =
                        v === 'fx' || v === 'auto' || v === 'current' || v === 'sys' ? v : Number(v);
                      touchDraft((d) => {
                        d.source.track = trk;
                        if (trk === 'sys') {
                          d.source.parameter_id = catalog.sys_states[0]?.id ?? 'sys.armed';
                        } else if (trk === 'fx') {
                          const fxSec = catalog.dt2_sections.find((s) => s.is_fx);
                          if (fxSec?.params[0]) d.source.parameter_id = fxSec.params[0].id;
                        } else if (d.source.parameter_id.startsWith('sys.')) {
                          d.source.parameter_id = 'track.mute';
                        }
                      });
                    }}
                  >
                    <option value="sys">SYS (Greipr State)</option>
                    <option value="current">CUR (Active Track)</option>
                    <option value="auto">AUT (Auto Ch)</option>
                    <option value="fx">FX (Global FX)</option>
                    <optgroup label="Tracks 1–16">
                      {#each Array.from({ length: 16 }, (_, i) => i + 1) as trk}
                        <option value={String(trk)}>Track {trk}</option>
                      {/each}
                    </optgroup>
                  </select>
                </div>

                <div class="field">
                  <span class="section-label">PARAMETER</span>
                  {#if draft.source.track === 'sys'}
                    <select
                      value={draft.source.parameter_id}
                      onchange={(e) =>
                        touchDraft((d) => (d.source.parameter_id = (e.target as HTMLSelectElement).value))}
                    >
                      {#each catalog.sys_states as st}
                        <option value={st.id}>{st.short} — {st.label}</option>
                      {/each}
                    </select>
                  {:else}
                    <select
                      value={draft.source.parameter_id}
                      onchange={(e) =>
                        touchDraft((d) => (d.source.parameter_id = (e.target as HTMLSelectElement).value))}
                    >
                      {#each eligibleSections as sec}
                        <optgroup label={sec.label}>
                          {#each sec.params as p}
                            <option value={p.id}>{p.label} (CC {p.cc})</option>
                          {/each}
                        </optgroup>
                      {/each}
                    </select>
                  {/if}
                </div>
              </div>
            {/if}

            <div class="src-domain-info">
              <span>Domain: {srcMin}..{srcMax}</span>
              {#if !draftIsNew && draftIndex !== null && rules[draftIndex]}
                <span class="pill cyan">NOW: {rules[draftIndex].src_formatted}</span>
              {/if}
            </div>
          </section>

          <!-- DESTINATIONS (CONTROLLER LEDs) -->
          <section class="card block-card">
            <div class="block-head">
              <span class="section-label">2. LED DESTINATIONS ({draft.dests.length})</span>
              <div class="head-btns">
                <button
                  type="button"
                  class="compact amber"
                  class:solid={learn?.active && learn.mode === 'fdbk_dst'}
                  class:pulse-amber={learn?.active && learn.mode === 'fdbk_dst'}
                  onclick={() => toggleLearn('fdbk_dst')}
                >
                  {learn?.active && learn.mode === 'fdbk_dst' ? 'PRESS CTRL...' : 'LEARN LED'}
                </button>
                <button type="button" class="compact" onclick={addDest}>+ LED</button>
              </div>
            </div>

            <div class="dest-tabs">
              {#each draft.dests as dst, di}
                <button
                  type="button"
                  class="compact"
                  class:primary={di === selectedDestIdx}
                  onclick={() => (selectedDestIdx = di)}
                >
                  L{di + 1}: {dst.type === 'note' ? 'N' : 'CC'}{dst.number}
                </button>
              {/each}
              {#if draft.dests.length > 1}
                <button type="button" class="compact danger" onclick={() => removeDest(selectedDestIdx)}>
                  − L{selectedDestIdx + 1}
                </button>
              {/if}
            </div>

            {#if activeDest}
              {#key `${draft.id}-${selectedDestIdx}`}
              <div class="form-grid-2">
                <div class="field">
                  <span class="section-label">PORT</span>
                  <select
                    value={activeDest.port ?? 0}
                    onchange={(e) => {
                      const p = Number((e.target as HTMLSelectElement).value);
                      const pObj = greipr.ports.find((x) => x.slot === p);
                      touchDraft((d) => {
                        d.dests[selectedDestIdx].port = p === 0 ? null : p;
                        d.dests[selectedDestIdx].port_name = pObj?.name ?? null;
                      });
                    }}
                  >
                    <option value={0}>NONE</option>
                    {#each greipr.ports.filter((x) => !x.isDt2) as p}
                      <option value={p.slot}>P{p.slot}: {p.name}</option>
                    {/each}
                    {#if activeDest.port && !greipr.ports.some((x) => x.slot === activeDest.port)}
                      <option value={activeDest.port}>
                        P{activeDest.port}: {activeDest.port_name || 'Offline'}
                      </option>
                    {/if}
                  </select>
                </div>

                <div class="field">
                  <span class="section-label">MIDI TYPE</span>
                  <div class="seg-group">
                    <button
                      type="button"
                      class="seg-btn"
                      class:active={activeDest.type === 'note'}
                      onclick={() => touchDraft((d) => (d.dests[selectedDestIdx].type = 'note'))}
                    >
                      NOTE
                    </button>
                    <button
                      type="button"
                      class="seg-btn"
                      class:active={activeDest.type === 'cc'}
                      onclick={() => touchDraft((d) => (d.dests[selectedDestIdx].type = 'cc'))}
                    >
                      CC
                    </button>
                  </div>
                </div>
              </div>

              <div class="form-grid-2">
                <PrecisionSlider
                  label="CHANNEL"
                  value={activeDest.channel || 1}
                  min={1}
                  max={16}
                  onchange={(v) => touchDraft((d) => (d.dests[selectedDestIdx].channel = v))}
                />
                <PrecisionSlider
                  label={activeDest.type === 'note' ? 'NOTE # (LED)' : 'CC # (RING)'}
                  value={activeDest.number || 0}
                  min={0}
                  max={127}
                  onchange={(v) => touchDraft((d) => (d.dests[selectedDestIdx].number = v))}
                />
              </div>

              <div class="field">
                <span class="section-label">FEEDBACK MODE</span>
                <div class="seg-group">
                  {#each [
                    ['value', 'VAL (SCALE)'],
                    ['gate', 'GAT (THRESH)'],
                    ['range', 'RNG (WINDOW)'],
                  ] as [m, lbl]}
                    <button
                      type="button"
                      class="seg-btn"
                      class:active={activeDest.mode === m}
                      onclick={() =>
                        touchDraft((d) => {
                          const dst = d.dests[selectedDestIdx];
                          dst.mode = m as FeedbackMode;
                          if (m === 'range') {
                            dst.min = srcMin;
                            dst.max = srcMax;
                          } else {
                            dst.min = 0;
                            dst.max = 127;
                          }
                        })}
                    >
                      {lbl}
                    </button>
                  {/each}
                </div>
              </div>

              {#if activeDest.mode === 'value'}
                <div class="form-grid-2">
                  <PrecisionSlider
                    label="OUT MIN (0..127)"
                    value={activeDest.min}
                    min={0}
                    max={127}
                    onchange={(v) => touchDraft((d) => (d.dests[selectedDestIdx].min = v))}
                  />
                  <PrecisionSlider
                    label="OUT MAX (0..127)"
                    value={activeDest.max}
                    min={0}
                    max={127}
                    onchange={(v) => touchDraft((d) => (d.dests[selectedDestIdx].max = v))}
                  />
                </div>
              {:else if activeDest.mode === 'gate'}
                <PrecisionSlider
                  label="THRESHOLD (SOURCE DOMAIN)"
                  value={Math.max(srcMin, Math.min(srcMax, activeDest.threshold ?? 1))}
                  min={srcMin}
                  max={srcMax}
                  displayValue={greipr.formatParamValue(draft.source.parameter_id, activeDest.threshold ?? 1)}
                  onchange={(v) => touchDraft((d) => (d.dests[selectedDestIdx].threshold = v))}
                />
                <div class="form-grid-2">
                  <PrecisionSlider
                    label="OFF OUT (0..127)"
                    value={activeDest.min}
                    min={0}
                    max={127}
                    onchange={(v) => touchDraft((d) => (d.dests[selectedDestIdx].min = v))}
                  />
                  <PrecisionSlider
                    label="ON OUT (0..127)"
                    value={activeDest.max}
                    min={0}
                    max={127}
                    onchange={(v) => touchDraft((d) => (d.dests[selectedDestIdx].max = v))}
                  />
                </div>
              {:else if activeDest.mode === 'range'}
                <div class="form-grid-2">
                  <PrecisionSlider
                    label="SRC RANGE MIN"
                    value={Math.max(srcMin, Math.min(srcMax, activeDest.min))}
                    min={srcMin}
                    max={srcMax}
                    displayValue={greipr.formatParamValue(draft.source.parameter_id, activeDest.min)}
                    onchange={(v) => touchDraft((d) => (d.dests[selectedDestIdx].min = v))}
                  />
                  <PrecisionSlider
                    label="SRC RANGE MAX"
                    value={Math.max(srcMin, Math.min(srcMax, activeDest.max))}
                    min={srcMin}
                    max={srcMax}
                    displayValue={greipr.formatParamValue(draft.source.parameter_id, activeDest.max)}
                    onchange={(v) => touchDraft((d) => (d.dests[selectedDestIdx].max = v))}
                  />
                </div>
                <PrecisionSlider
                  label="LIT VELOCITY / CC OUT"
                  value={activeDest.out_val ?? 127}
                  min={0}
                  max={127}
                  onchange={(v) => touchDraft((d) => (d.dests[selectedDestIdx].out_val = v))}
                />
              {/if}

              <div class="foot-actions">
                <button
                  type="button"
                  class="compact"
                  class:amber={activeDest.invert}
                  onclick={() =>
                    touchDraft((d) => (d.dests[selectedDestIdx].invert = !d.dests[selectedDestIdx].invert))}
                >
                  INVERT: {activeDest.invert ? 'YES' : 'NO'}
                </button>
                <button
                  type="button"
                  class="compact cyan"
                  onclick={() => greipr.previewFeedback(draft!, activeDest.mode === 'range' ? activeDest.min : srcMax)}
                >
                  PREVIEW ON LED
                </button>
              </div>
              {/key}
            {/if}
          </section>
        </div>
      </div>
    {/if}
  </section>
</div>

<style>
  .fdbk-shell {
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
  }

  .fdbk-shell.show-detail .list-pane {
    display: none;
  }

  .fdbk-shell.show-detail .detail-pane {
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

  .pane-head {
    flex-shrink: 0;
    padding: 10px 12px;
    background: var(--bg-1);
    border-bottom: 1px solid var(--border-subtle);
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

  .list-body {
    flex: 1;
    padding: 8px;
    display: flex;
    flex-direction: column;
    gap: 6px;
  }

  .rule-row {
    background: var(--bg-1);
    border: 1px solid var(--border-subtle);
    border-radius: var(--radius-sm);
    padding: 9px 10px;
    display: flex;
    flex-direction: column;
    gap: 5px;
    cursor: pointer;
  }

  .rule-row.selected {
    background: var(--bg-2);
    border-color: var(--fg-0);
  }

  .rule-row.disabled {
    opacity: 0.5;
  }

  .row-top {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 8px;
  }

  .row-title {
    display: flex;
    align-items: center;
    gap: 6px;
    min-width: 0;
    font-weight: 600;
    font-size: 12px;
  }

  .row-idx {
    color: var(--fg-2);
    font-size: 11px;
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

  .row-sub {
    display: flex;
    align-items: center;
    gap: 6px;
    font-size: 11px;
    color: var(--fg-2);
    min-width: 0;
  }

  .val-chip {
    color: var(--fg-0);
    font-weight: 700;
  }

  .arrow {
    color: var(--fg-3);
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
  }

  .detail-body {
    flex: 1;
    padding: 12px;
  }

  .inspector-grid {
    display: grid;
    grid-template-columns: 1fr;
    gap: 12px;
  }

  @media (min-width: 1200px) {
    .inspector-grid {
      grid-template-columns: minmax(300px, 1fr) minmax(380px, 1.3fr);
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

  .src-domain-info {
    display: flex;
    align-items: center;
    justify-content: space-between;
    font-size: 11px;
    color: var(--fg-2);
    padding-top: 6px;
    border-top: 1px solid var(--border-subtle);
  }

  .dest-tabs {
    display: flex;
    flex-wrap: wrap;
    gap: 6px;
  }

  .foot-actions {
    display: flex;
    justify-content: space-between;
    gap: 8px;
    flex-wrap: wrap;
    padding-top: 6px;
    border-top: 1px solid var(--border-subtle);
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
