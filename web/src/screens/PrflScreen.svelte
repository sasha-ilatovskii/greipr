<script lang="ts">
  import { onDestroy } from "svelte";
  import { slide } from "svelte/transition";
  import {
    greipr,
    type ProfileSortMode,
    type SelectOption,
  } from "@/state/greiprStore.svelte";
  import HoldButton from "@/components/HoldButton.svelte";
  import OrthoKeyboard from "@/components/OrthoKeyboard.svelte";
  import ScrollArea from "@/components/ScrollArea.svelte";
  import type { ValidationReport } from "@/types/greipr";

  const snap = $derived(greipr.snapshot);
  const activeName = $derived(snap?.config.active_profile ?? null);
  const isDirty = $derived(snap?.dirty ?? false);
  const otherProfiles = $derived(
    greipr.profiles.filter((p) => p.name !== activeName),
  );
  let nameFilter = $state("");
  const filteredProfiles = $derived.by(() => {
    const q = nameFilter.trim().toUpperCase();
    if (!q) return otherProfiles;
    return otherProfiles.filter((p) => p.name.toUpperCase().includes(q));
  });

  // Batch edit / multi-select (scoped to filtered visible profiles)
  let headerToolsOpen = $state(false);
  let selectMode = $state(false);
  let selectedNames = $state<string[]>([]);

  function toggleHeaderTools() {
    if (headerToolsOpen) {
      headerToolsOpen = false;
      if (selectMode) exitSelectMode();
    } else {
      headerToolsOpen = true;
    }
  }
  const selectedVisibleProfiles = $derived(
    filteredProfiles.filter((p) => selectedNames.includes(p.name)),
  );
  const allVisibleSelected = $derived(
    filteredProfiles.length > 0 &&
      selectedVisibleProfiles.length === filteredProfiles.length,
  );

  type NameEditorMode =
    | { kind: "new" }
    | { kind: "rename"; oldName: string }
    | { kind: "clone"; sourceName?: string }
    | { kind: "filter" }
    | null;
  let nameEditor = $state<NameEditorMode>(null);
  let dragOver = $state(false);
  let importReport = $state<{ file: string; report: ValidationReport } | null>(
    null,
  );
  let fileInputEl: HTMLInputElement | null = $state(null);

  const SORT_OPTIONS: SelectOption[] = [
    { value: "date_desc", code: "DATE ↓", label: "Newest First (Date ↓)" },
    { value: "date_asc", code: "DATE ↑", label: "Oldest First (Date ↑)" },
    { value: "name_asc", code: "A – Z", label: "Name Ascending (A–Z)" },
    { value: "name_desc", code: "Z – A", label: "Name Descending (Z–A)" },
  ];

  const activeSortCode = $derived(
    SORT_OPTIONS.find((o) => o.value === greipr.profileSort)?.code ?? "DATE ↓",
  );

  $effect(() => {
    greipr.hideBottomBar = nameEditor !== null;
  });

  onDestroy(() => {
    greipr.hideBottomBar = false;
    cancelHold();
    if (pendingTapTimer) {
      clearTimeout(pendingTapTimer);
      pendingTapTimer = null;
    }
  });

  function formatDate(ts: number): string {
    if (!ts) return "—";
    const d = new Date(ts * 1000);
    return d.toLocaleDateString(undefined, {
      month: "short",
      day: "2-digit",
      hour: "2-digit",
      minute: "2-digit",
    });
  }

  function openSortPicker() {
    greipr.openSelect({
      title: "SORT PROFILES",
      value: greipr.profileSort,
      options: SORT_OPTIONS,
      onSelect: (val) => {
        void greipr.setProfileSort(val as ProfileSortMode);
      },
    });
  }

  function requestLoad(name: string) {
    if (isDirty) {
      greipr.askConfirm({
        title: "UNSAVED CHANGES",
        message: `Current profile "${activeName ?? "Untitled"}" has unsaved changes. Load "${name}" anyway?`,
        confirmLabel: "LOAD",
        danger: true,
        onConfirm: () => greipr.loadProfileByName(name),
      });
    } else {
      void greipr.loadProfileByName(name);
    }
  }

  function requestNew() {
    if (isDirty) {
      greipr.askConfirm({
        title: "UNSAVED CHANGES",
        message:
          "Create a blank profile and discard unsaved changes in the active session?",
        confirmLabel: "CONTINUE",
        danger: true,
        onConfirm: () => {
          nameEditor = { kind: "new" };
        },
      });
    } else {
      nameEditor = { kind: "new" };
    }
  }

  function openRename(name: string) {
    nameEditor = { kind: "rename", oldName: name };
  }

  function openClone(sourceName?: string) {
    nameEditor = { kind: "clone", sourceName };
  }

  function openFilterKeyboard() {
    nameEditor = { kind: "filter" };
  }

  function clearNameFilter() {
    nameFilter = "";
  }

  function enterSelectMode() {
    cancelHold();
    clearPendingTap();
    expandedProfile = null;
    selectMode = true;
    selectedNames = [];
  }

  function exitSelectMode() {
    selectMode = false;
    selectedNames = [];
  }

  function toggleSelectName(name: string) {
    if (selectedNames.includes(name)) {
      selectedNames = selectedNames.filter((n) => n !== name);
    } else {
      selectedNames = [...selectedNames, name];
    }
  }

  function toggleSelectAllVisible() {
    const visible = filteredProfiles.map((p) => p.name);
    if (allVisibleSelected) {
      selectedNames = selectedNames.filter((n) => !visible.includes(n));
    } else {
      selectedNames = Array.from(new Set([...selectedNames, ...visible]));
    }
  }

  function batchDeleteSelected() {
    const targets = selectedVisibleProfiles.map((p) => p.name);
    if (targets.length === 0) return;
    const count = targets.length;
    greipr.askConfirm({
      title: `DELETE ${count} PROFILE${count === 1 ? "" : "S"}?`,
      message: `Permanently delete ${count} selected profile${count === 1 ? "" : "s"} from local browser storage?`,
      confirmLabel: "DELETE",
      danger: true,
      onConfirm: async () => {
        await greipr.deleteProfilesByNames(targets);
        exitSelectMode();
      },
    });
  }

  async function handleNameConfirm(entered: string) {
    const mode = nameEditor;
    nameEditor = null;
    if (!mode) return;
    if (mode.kind === "filter") {
      nameFilter = entered.trim().toUpperCase();
    } else if (mode.kind === "new") {
      await greipr.createNewProfile(entered);
    } else if (mode.kind === "clone") {
      await greipr.cloneProfile(mode.sourceName, entered);
    } else {
      await greipr.renameProfile(mode.oldName, entered);
    }
  }

  function requestDelete(name: string) {
    if (name === activeName) {
      greipr.showToast("Active profile is locked", "warn");
      return;
    }
    greipr.askConfirm({
      title: `DELETE "${name}"?`,
      message:
        "This profile will be permanently removed from local browser storage.",
      confirmLabel: "DELETE",
      danger: true,
      onConfirm: () => greipr.deleteProfileByName(name),
    });
  }

  function downloadFile(
    filename: string,
    content: string,
    mime = "text/plain;charset=utf-8",
  ) {
    const blob = new Blob([content], { type: mime });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = filename;
    a.click();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  }

  async function exportYaml(name?: string) {
    const res = await greipr.exportProfileAsYaml(name);
    if (res) {
      downloadFile(res.filename, res.content, "text/yaml;charset=utf-8");
      greipr.showToast(`Exported ${res.filename}`, "ok");
    }
  }

  async function exportBackup() {
    const json = await greipr.exportFullBackup();
    const stamp = new Date().toISOString().slice(0, 10);
    downloadFile(`greipr-backup-${stamp}.json`, json, "application/json");
    greipr.showToast("Backup exported", "ok");
  }

  async function handleFiles(files: FileList | null) {
    if (!files || files.length === 0) return;
    importReport = null;
    for (const file of Array.from(files)) {
      const text = await file.text();
      const res = await greipr.importYamlProfile(file.name, text);
      importReport = { file: file.name, report: res };
    }
  }

  // Row gestures: Tap = Rename | Double-tap = Load | Hold = Toggle actions (CLONE | .YAML | DEL)
  const HOLD_MS = 550;
  const HOLD_VISUAL_DELAY_MS = 140;
  const DOUBLE_TAP_MS = 270;
  const MOVE_CANCEL_PX = 10;

  let expandedProfile = $state<string | null>(null);
  let holdingName = $state<string | null>(null);
  let holdProgress = $state(0);
  let holdRafId = 0;
  let holdStartAt = 0;
  let holdFired = false;

  let pointerName: string | null = null;
  let pointerId = -1;
  let pointerStartX = 0;
  let pointerStartY = 0;
  let pointerMoved = false;

  let pendingTapName = "";
  let pendingTapTimer: ReturnType<typeof setTimeout> | null = null;

  function cancelHold() {
    if (holdRafId) {
      cancelAnimationFrame(holdRafId);
      holdRafId = 0;
    }
    holdingName = null;
    holdProgress = 0;
  }

  function clearPendingTap() {
    if (pendingTapTimer) {
      clearTimeout(pendingTapTimer);
      pendingTapTimer = null;
    }
    pendingTapName = "";
  }

  function onRowPointerDown(e: PointerEvent, name: string) {
    if (e.button !== 0 && e.pointerType === "mouse") return;
    cancelHold();
    pointerName = name;
    pointerId = e.pointerId;
    pointerStartX = e.clientX;
    pointerStartY = e.clientY;
    pointerMoved = false;
    holdFired = false;
    if (selectMode) return;
    holdingName = name;
    holdProgress = 0;
    holdStartAt = performance.now();

    const tick = () => {
      if (holdingName !== name || pointerMoved) return;
      const elapsed = performance.now() - holdStartAt;
      if (elapsed >= HOLD_MS) {
        holdFired = true;
        cancelHold();
        clearPendingTap();
        expandedProfile = expandedProfile === name ? null : name;
        return;
      }
      holdProgress =
        elapsed <= HOLD_VISUAL_DELAY_MS
          ? 0
          : Math.min(
              1,
              (elapsed - HOLD_VISUAL_DELAY_MS) /
                (HOLD_MS - HOLD_VISUAL_DELAY_MS),
            );
      holdRafId = requestAnimationFrame(tick);
    };
    holdRafId = requestAnimationFrame(tick);
  }

  function onRowPointerMove(e: PointerEvent, name: string) {
    if (pointerName !== name || e.pointerId !== pointerId) return;
    if (
      !pointerMoved &&
      Math.hypot(e.clientX - pointerStartX, e.clientY - pointerStartY) >
        MOVE_CANCEL_PX
    ) {
      pointerMoved = true;
      cancelHold();
    }
  }

  function onRowPointerUp(e: PointerEvent, name: string) {
    if (pointerName !== name || e.pointerId !== pointerId) return;
    const wasMoved = pointerMoved;
    const wasHold = holdFired;
    cancelHold();
    pointerName = null;
    pointerId = -1;
    pointerMoved = false;

    if (wasHold || wasMoved) return;

    if (selectMode) {
      toggleSelectName(name);
      return;
    }

    if (pendingTapName === name && pendingTapTimer !== null) {
      clearPendingTap();
      expandedProfile = null;
      requestLoad(name);
    } else {
      clearPendingTap();
      pendingTapName = name;
      pendingTapTimer = setTimeout(() => {
        pendingTapTimer = null;
        pendingTapName = "";
        openRename(name);
      }, DOUBLE_TAP_MS);
    }
  }

  function onRowPointerCancel(name: string) {
    if (pointerName !== name) return;
    cancelHold();
    pointerName = null;
    pointerId = -1;
    pointerMoved = false;
  }

  const activeSnapCount = $derived(
    snap?.snapshots.filter((s) => s.slot > 0 && s.filled).length ?? 0,
  );
</script>

<div
  class="prfl-shell"
  class:dragover={dragOver}
  role="region"
  aria-label="Profiles manager"
  ondragover={(e) => {
    e.preventDefault();
    dragOver = true;
  }}
  ondragleave={(e) => {
    if (e.currentTarget === e.target) dragOver = false;
  }}
  ondrop={(e) => {
    e.preventDefault();
    dragOver = false;
    void handleFiles(e.dataTransfer?.files ?? null);
  }}
>
  <input
    bind:this={fileInputEl}
    type="file"
    accept=".yaml,.yml,text/yaml,application/x-yaml,text/plain"
    class="hidden-input"
    onchange={(e) => void handleFiles((e.target as HTMLInputElement).files)}
  />

  {#if nameEditor}
    <OrthoKeyboard
      title={nameEditor.kind === "new"
        ? "NEW PROFILE"
        : nameEditor.kind === "clone"
          ? "CLONE PROFILE"
          : nameEditor.kind === "filter"
            ? "FILTER PROFILES"
            : "RENAME PROFILE"}
      subtitle={nameEditor.kind === "rename"
        ? `CURRENT: ${nameEditor.oldName.toUpperCase()}`
        : nameEditor.kind === "clone"
          ? `SOURCE: ${(nameEditor.sourceName || activeName || "CURRENT").toUpperCase()} • EMPTY FOR AUTO`
          : nameEditor.kind === "filter"
            ? "MATCH BY NAME SUBSTRING • EMPTY TO CLEAR"
            : "LEAVE EMPTY FOR DATE-TIME NAME"}
      initialValue={nameEditor.kind === "rename"
        ? nameEditor.oldName.toUpperCase()
        : nameEditor.kind === "filter"
          ? nameFilter
          : ""}
      placeholder={nameEditor.kind === "rename"
        ? "ENTER NEW NAME..."
        : nameEditor.kind === "filter"
          ? "TYPE NAME FILTER..."
          : "AUTO DATE-TIME..."}
      allowEmpty={nameEditor.kind !== "rename"}
      confirmLabel="OK"
      onConfirm={(val) => void handleNameConfirm(val)}
      onCancel={() => (nameEditor = null)}
    />
  {:else}
    <!-- Unified 4-Row Flush Neutral Subnav -->
    <header class="subnav">
      <!-- Row 1: PROFILES (hold to expand list tools) | BACKUP | IMPORT | + NEW -->
      <div class="subnav-primary">
        <div class="subnav-left">
          <HoldButton
            class="subnav-title-hold"
            holdMs={500}
            onTrigger={toggleHeaderTools}
            onTap={() =>
              greipr.showToast(
                headerToolsOpen
                  ? "Hold title to hide filter & edit"
                  : "Hold title for filter & batch edit",
                "info",
                1400,
              )}
            title="Hold to show or hide Filter & Edit List"
          >
            <span class="subnav-title truncate">PROFILES</span>
            <span class="hdr-hold-cue">
              {#if !headerToolsOpen && nameFilter}
                <span class="hdr-flt-badge">FLT</span>
              {/if}
              <span
                class="hdr-chevron"
                class:open={headerToolsOpen}
                aria-hidden="true"
              >
                ▾
              </span>
            </span>
          </HoldButton>
        </div>
        <div class="subnav-actions">
          <button
            type="button"
            class="subnav-btn step-1"
            onclick={exportBackup}
            title="Export full JSON backup of all profiles"
          >
            BACKUP
          </button>
          <button
            type="button"
            class="subnav-btn step-2"
            onclick={() => fileInputEl?.click()}
            title="Import .yaml profile"
          >
            IMPORT
          </button>
          <button
            type="button"
            class="subnav-btn svc-accent"
            onclick={requestNew}
          >
            + NEW
          </button>
        </div>
      </div>

      <!-- Row 2: Active Profile (tap to rename) | SAVE | CLONE | .YAML -->
      <div class="subnav-active-row" class:is-dirty={isDirty}>
        <button
          type="button"
          class="active-name-trigger"
          disabled={!activeName}
          onclick={() => activeName && openRename(activeName)}
          title={activeName
            ? "Tap to rename active profile"
            : "Save profile to name it"}
        >
          <span class="active-title-line truncate">
            <span class="active-name-txt truncate">
              {activeName ?? "UNTITLED"}
            </span>{#if isDirty}<span class="dirty-star">*</span>{/if}
            {#if activeName}<span class="rename-glyph" aria-hidden="true">
                REN
              </span>{/if}
          </span>
          <span class="active-meta-line tabular">
            {snap?.mappings.length ?? 0}M · {snap?.feedback_rules.length ?? 0}F
            · {activeSnapCount}/4S
          </span>
        </button>

        <div class="subnav-actions">
          <button
            type="button"
            class="subnav-btn svc-save"
            disabled={!isDirty && Boolean(activeName)}
            onclick={() => greipr.saveActiveProfile()}
            title="Save active profile"
          >
            SAVE
          </button>
          <button
            type="button"
            class="subnav-btn step-2"
            onclick={() => openClone()}
            title="Clone active profile"
          >
            CLONE
          </button>
          <button
            type="button"
            class="subnav-btn step-3"
            onclick={() => exportYaml()}
            title="Export active profile as .yaml"
          >
            .YAML
          </button>
        </div>
      </div>

      {#if headerToolsOpen}
        <div class="subnav-drawer" transition:slide={{ duration: 150 }}>
          <!-- Row 3: FILTER LIST (by name via OrthoKeyboard) | CLEAR | FIND | SORT -->
          <div class="subnav-filter-row">
            <div class="filter-chips-wrap">
              {#if nameFilter}
                <button
                  type="button"
                  class="active-chip"
                  onclick={clearNameFilter}
                  title="Tap to clear name filter"
                >
                  <span class="truncate">{nameFilter}</span>
                  <span class="chip-x">×</span>
                </button>
              {:else}
                <span class="filter-label truncate">FILTER LIST</span>
              {/if}
            </div>
            <div class="subnav-actions">
              {#if nameFilter}
                <button
                  type="button"
                  class="subnav-btn step-1"
                  onclick={clearNameFilter}
                  title="Clear name filter"
                >
                  CLEAR
                </button>
              {/if}
              <button
                type="button"
                class="subnav-btn step-2"
                onclick={openFilterKeyboard}
                title="Filter profiles by name"
              >
                FIND
              </button>
              <button
                type="button"
                class="subnav-btn step-3"
                onclick={openSortPicker}
                title="Change profile sort order"
              >
                {activeSortCode}
              </button>
            </div>
          </div>

          <!-- Row 4: EDIT LIST (Batch Delete) -->
          <div class="subnav-select-row" class:active={selectMode}>
            {#if selectMode}
              <div class="subnav-left">
                <button
                  type="button"
                  class="subnav-btn step-1"
                  onclick={exitSelectMode}
                >
                  CANCEL
                </button>
                <span class="meta-label tabular truncate">
                  {selectedVisibleProfiles.length} SEL
                </span>
              </div>
              <div class="subnav-actions">
                <button
                  type="button"
                  class="subnav-btn step-2"
                  disabled={filteredProfiles.length === 0}
                  onclick={toggleSelectAllVisible}
                  title="Select or deselect all currently visible profiles"
                >
                  {allVisibleSelected ? "NONE" : "ALL"}
                </button>
                <button
                  type="button"
                  class="subnav-btn svc-danger"
                  disabled={selectedVisibleProfiles.length === 0}
                  onclick={batchDeleteSelected}
                >
                  DEL
                </button>
              </div>
            {:else}
              <div class="subnav-left">
                <span class="meta-label truncate"> EDIT LIST </span>
              </div>
              <div class="subnav-actions">
                <button
                  type="button"
                  class="subnav-btn step-2"
                  disabled={filteredProfiles.length === 0}
                  onclick={enterSelectMode}
                  title="Select multiple profiles to delete"
                >
                  START
                </button>
              </div>
            {/if}
          </div>
        </div>
      {/if}
    </header>

    <!-- Profiles List Body -->
    <ScrollArea class="prfl-body-scroll">
      <section class="prfl-body">
        {#if importReport}
        <div class="report-banner" class:err={!importReport.report.ok}>
          <div class="report-head">
            <strong class="truncate">
              {importReport.report.ok ? "IMPORTED:" : "VALIDATION FAILED:"}
              {importReport.file}
            </strong>
            <button
              type="button"
              class="report-close"
              onclick={() => (importReport = null)}
              aria-label="Dismiss report"
            >
              ×
            </button>
          </div>
          {#if importReport.report.errors.length > 0}
            <ul class="report-list err-list">
              {#each importReport.report.errors as err}
                <li>{err}</li>
              {/each}
            </ul>
          {/if}
          {#if importReport.report.warnings.length > 0}
            <ul class="report-list warn-list">
              {#each importReport.report.warnings as warn}
                <li>{warn}</li>
              {/each}
            </ul>
          {/if}
        </div>
      {/if}

      {#if filteredProfiles.length === 0}
        <div class="empty-profiles">
          {#if otherProfiles.length === 0}
            <span>NO OTHER PROFILES SAVED</span>
            <span class="empty-sub">
              Tap <strong>+ NEW</strong>, <strong>IMPORT</strong>, or drop a
              <code>.yaml</code> file here.
            </span>
          {:else}
            <span>NO PROFILES MATCH "{nameFilter}"</span>
            <button
              type="button"
              class="clear-empty-btn"
              onclick={clearNameFilter}
            >
              CLEAR FILTER
            </button>
          {/if}
        </div>
      {:else}
        <div class="hud-legend" aria-hidden="true">
          {selectMode ? 'TAP ROW TO SELECT  ·  SCOPED TO FILTER' : 'TAP RENAME  ·  2×TAP LOAD  ·  HOLD FOR EXTRA ACTIONS'}
        </div>
        <div class="profile-list">
          {#each filteredProfiles as p (p.name)}
            {@const checked = selectMode && selectedNames.includes(p.name)}
            {@const isExpanded = !selectMode && expandedProfile === p.name}
            {@const isHolding = !selectMode && holdingName === p.name}
            <article
              class="profile-item"
              class:expanded={isExpanded}
              class:selected={checked}
            >
              <div
                class="profile-head"
                role="button"
                tabindex="0"
                title={selectMode
                  ? "Tap to select / deselect"
                  : "Tap: rename • Double-tap: load • Hold: clone / export / delete"}
                onpointerdown={(e) => onRowPointerDown(e, p.name)}
                onpointermove={(e) => onRowPointerMove(e, p.name)}
                onpointerup={(e) => onRowPointerUp(e, p.name)}
                onpointercancel={() => onRowPointerCancel(p.name)}
                onpointerleave={() => onRowPointerCancel(p.name)}
                oncontextmenu={(e) => e.preventDefault()}
                onkeydown={(e) => {
                  if (selectMode) {
                    if (e.key === "Enter" || e.key === " ") {
                      e.preventDefault();
                      toggleSelectName(p.name);
                    }
                    return;
                  }
                  if (e.key === "Enter") requestLoad(p.name);
                  else if (e.key === " ") {
                    e.preventDefault();
                    expandedProfile =
                      expandedProfile === p.name ? null : p.name;
                  }
                }}
              >
                {#if isHolding && holdProgress > 0}
                  <span
                    class="row-hold-fill"
                    style:width="{holdProgress * 100}%"
                  ></span>
                {/if}
                <div class="profile-head-main">
                  {#if selectMode}
                    <span class="select-check" class:checked>
                      {checked ? "✓" : ""}
                    </span>
                  {/if}
                  <div class="profile-head-left">
                    <span class="profile-name-row">
                      <strong class="profile-name truncate">{p.name}</strong>
                      {#if !selectMode}<span
                          class="row-rename-glyph"
                          aria-hidden="true"
                        >
                          REN
                        </span>{/if}
                    </span>
                    <span class="profile-date tabular">
                      {formatDate(p.updated_at)}
                    </span>
                  </div>
                </div>
                <span class="profile-counts tabular">
                  {p.mapping_count}M · {p.feedback_count}F · {p.snapshot_count}S
                </span>
              </div>

              <!-- Hold-Revealed Flush 3-Action Strip (CLONE | .YAML | DEL) -->
              {#if isExpanded}
                <div
                  class="profile-actions"
                  transition:slide={{ duration: 140 }}
                >
                  <button
                    type="button"
                    class="pa-btn pa-step-2"
                    onclick={() => {
                      expandedProfile = null;
                      openClone(p.name);
                    }}
                  >
                    CLONE
                  </button>
                  <button
                    type="button"
                    class="pa-btn pa-step-3"
                    onclick={() => {
                      expandedProfile = null;
                      void exportYaml(p.name);
                    }}
                  >
                    .YAML
                  </button>
                  <button
                    type="button"
                    class="pa-btn pa-del"
                    onclick={() => {
                      expandedProfile = null;
                      requestDelete(p.name);
                    }}
                  >
                    DEL
                  </button>
                </div>
              {/if}
            </article>
          {/each}
        </div>
      {/if}
      </section>
    </ScrollArea>

    {#if dragOver}
      <div class="drop-overlay" aria-hidden="true">
        <span>DROP .YAML PROFILE TO IMPORT</span>
      </div>
    {/if}
  {/if}
</div>

<style>
  .prfl-shell {
    --subnav-row-h: var(--inspector-row-h);
    position: relative;
    height: 100%;
    display: flex;
    flex-direction: column;
    overflow: hidden;
    background: var(--bg-0);
  }

  @media (max-width: 440px) {
    .prfl-shell {
      --subnav-btn-w: var(--subnav-btn-w-sm);
    }
  }

  .hidden-input {
    display: none;
  }

  /* Unified Flush Neutral Subnav */
  .subnav {
    flex-shrink: 0;
    display: flex;
    flex-direction: column;
  }

  .subnav button:active:not(:disabled) {
    transform: none;
    filter: brightness(1.16);
  }

  .subnav-primary {
    min-height: var(--subnav-row-h);
    background: #0c0c0c;
    display: flex;
    align-items: stretch;
    justify-content: space-between;
    gap: 0;
  }

  .subnav-active-row {
    min-height: var(--inspector-row-h);
    background: #141414;
    border-top: 1px solid var(--bg-0);
    display: flex;
    align-items: stretch;
    justify-content: space-between;
    gap: 0;
  }

  .subnav-active-row.is-dirty {
    background: #262204;
  }

  .subnav-filter-row {
    min-height: var(--subnav-row-h);
    background: #141414;
    border-top: 1px solid var(--bg-0);
    display: flex;
    align-items: stretch;
    justify-content: space-between;
    gap: 0;
  }

  .filter-chips-wrap {
    flex: 1 1 auto;
    min-width: 0;
    display: flex;
    align-items: center;
    padding: 4px 12px;
  }

  .filter-label {
    font-size: var(--text-sm);
    font-weight: 800;
    letter-spacing: 0.1em;
    color: var(--fg-2);
  }

  .active-chip {
    max-width: 100%;
    background: rgba(255, 255, 255, 0.12);
    border: none;
    border-radius: 0;
    min-height: 28px;
    padding: 2px 8px;
    font-size: var(--text-sm);
    font-weight: 800;
    letter-spacing: 0.06em;
    color: var(--fg-0);
    gap: 6px;
  }

  @media (hover: hover) and (pointer: fine) {
    .active-chip:hover {
      background: rgba(255, 255, 255, 0.2);
    }
  }

  .chip-x {
    color: var(--fg-2);
    font-weight: 700;
    flex-shrink: 0;
  }

  .subnav-select-row {
    min-height: var(--subnav-row-h);
    background: #101010;
    border-top: 1px solid var(--bg-0);
    display: flex;
    align-items: stretch;
    justify-content: space-between;
    gap: 0;
  }

  .subnav-select-row.active {
    background: #1a1a1a;
  }

  .subnav-left {
    display: flex;
    align-items: stretch;
    min-width: 0;
    flex: 1 1 auto;
  }

  .subnav-title {
    font-size: var(--text-sm);
    font-weight: 800;
    letter-spacing: 0.1em;
    color: var(--fg-0);
  }

  :global(.subnav-title-hold) {
    flex: 1 1 auto;
    min-width: 0;
    min-height: var(--subnav-row-h);
    height: 100%;
    padding: 0 10px 0 12px;
    background: transparent;
    border: none;
    border-radius: 0;
    justify-content: space-between;
  }

  :global(.subnav-title-hold .hold-content) {
    width: 100%;
    justify-content: space-between;
    gap: 8px;
  }

  @media (hover: hover) and (pointer: fine) {
    :global(.subnav-title-hold:hover:not(:disabled)) {
      background: rgba(255, 255, 255, 0.04);
      border-color: transparent;
    }
  }

  :global(.subnav-title-hold:active:not(:disabled)) {
    transform: none;
  }

  .hdr-hold-cue {
    display: inline-flex;
    align-items: center;
    gap: 5px;
    flex-shrink: 0;
  }

  .hdr-flt-badge {
    padding: 1px 5px;
    background: var(--fg-0);
    color: #000000;
    font-size: var(--text-sm);
    font-weight: 900;
    letter-spacing: 0.08em;
    line-height: 1.2;
    flex-shrink: 0;
  }

  .hdr-chevron {
    font-size: var(--text-sm);
    color: var(--fg-2);
    line-height: 1;
    flex-shrink: 0;
    transition:
      transform 0.16s ease,
      color 0.16s ease;
  }

  .hdr-chevron.open {
    transform: rotate(180deg);
    color: var(--fg-0);
  }

  .subnav-drawer {
    display: flex;
    flex-direction: column;
    overflow: hidden;
  }

  .meta-label {
    display: inline-flex;
    align-items: center;
    padding: 0 12px;
    font-size: var(--text-sm);
    font-weight: 800;
    letter-spacing: 0.1em;
    color: var(--fg-2);
  }

  .active-name-trigger {
    flex: 1 1 auto;
    min-width: 0;
    min-height: 48px;
    padding: 4px 12px;
    background: transparent;
    border: none;
    border-radius: 0;
    display: flex;
    flex-direction: column;
    align-items: flex-start;
    justify-content: center;
    gap: 2px;
    text-align: left;
  }

  @media (hover: hover) and (pointer: fine) {
    .active-name-trigger:hover:not(:disabled) {
      background: rgba(255, 255, 255, 0.04);
    }
  }

  .active-name-trigger:disabled {
    opacity: 0.9;
    cursor: default;
    background-image: none !important;
  }

  .active-title-line {
    max-width: 100%;
    display: inline-flex;
    align-items: center;
    gap: 5px;
  }

  .active-name-txt {
    font-size: var(--text-sm);
    font-weight: 800;
    letter-spacing: 0.08em;
    color: var(--fg-0);
  }

  .dirty-star {
    color: var(--accent-amber);
    font-weight: 900;
  }

  .rename-glyph {
    padding: 1px 5px;
    background: rgba(255, 255, 255, 0.06);
    font-size: var(--text-2xs);
    font-weight: 700;
    letter-spacing: 0.1em;
    color: var(--fg-2);
    line-height: 1.25;
    flex-shrink: 0;
  }

  @media (hover: hover) and (pointer: fine) {
    .active-name-trigger:hover:not(:disabled) .rename-glyph {
      color: var(--fg-0);
      background: rgba(255, 255, 255, 0.12);
    }
  }

  .active-meta-line {
    font-size: var(--text-sm);
    font-weight: 700;
    letter-spacing: 0.08em;
    color: var(--fg-2);
  }

  .subnav-actions {
    display: flex;
    align-items: stretch;
    gap: 1px;
    padding-left: 1px;
    background: var(--bg-0);
    flex-shrink: 0;
  }

  .subnav-btn {
    width: var(--subnav-btn-w);
    min-height: var(--subnav-row-h);
    height: 100%;
    padding: 0 4px;
    border: none;
    border-radius: 0;
    font-size: var(--text-sm);
    font-weight: 700;
    letter-spacing: 0.07em;
    color: var(--fg-0);
    white-space: nowrap;
    flex-shrink: 0;
  }

  @media (max-width: 440px) {
    .subnav-btn {
      font-size: var(--text-xs);
      letter-spacing: 0.05em;
    }
  }

  @media (hover: hover) and (pointer: fine) {
    .subnav-btn:hover:not(:disabled) {
      filter: brightness(1.14);
    }
  }

  .subnav-btn.step-1 {
    background: #181818;
    color: var(--fg-1);
  }

  .subnav-btn.step-2 {
    background: #212121;
    color: var(--fg-0);
  }

  .subnav-btn.step-3 {
    background: #2a2a2a;
    color: var(--fg-0);
  }

  .subnav-btn.svc-accent {
    background: var(--btn-white-bg);
    color: #000000;
    font-weight: 800;
  }

  .subnav-btn.svc-save {
    background: var(--btn-amber-bg);
    color: #000000;
    font-weight: 800;
  }

  .subnav-btn.svc-danger {
    background: #35080b;
    color: #ff8a8f;
    font-weight: 800;
  }

  /* Profiles List Body + Integrated Gesture Legend */
  :global(.prfl-body-scroll) {
    border-top: var(--zone-gap) solid var(--bg-0);
  }

  .prfl-body {
    flex: 1 0 auto;
    padding: 0;
    display: flex;
    flex-direction: column;
    gap: 0;
  }

  .hud-legend {
    flex-shrink: 0;
    padding: 6px 14px 4px;
    font-size: var(--text-xs);
    font-weight: 700;
    letter-spacing: 0.1em;
    color: #666666;
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
  }

  .report-banner {
    background: #062918;
    border-bottom: 2px solid var(--accent-green);
    padding: 10px 14px;
    display: flex;
    flex-direction: column;
    gap: 6px;
  }

  .report-banner.err {
    background: #35080b;
    border-bottom-color: var(--accent-red);
  }

  .report-head {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 10px;
    font-size: var(--text-sm);
    letter-spacing: 0.08em;
  }

  .report-close {
    width: 30px;
    height: 30px;
    min-height: 0;
    padding: 0;
    background: rgba(255, 255, 255, 0.08);
    border: none;
    border-radius: 0;
    font-size: var(--text-lg);
    color: var(--fg-0);
  }

  .report-list {
    margin: 0;
    padding-left: 16px;
    font-size: var(--text-sm);
    line-height: 1.45;
  }

  .err-list {
    color: #ff8a8f;
  }

  .warn-list {
    color: var(--accent-amber);
  }

  .empty-profiles {
    flex: 1;
    padding: 36px 20px;
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    gap: 8px;
    text-align: center;
    font-size: var(--text-sm);
    font-weight: 800;
    letter-spacing: 0.12em;
    color: var(--fg-2);
  }

  .empty-sub {
    font-size: var(--text-sm);
    font-weight: 500;
    letter-spacing: 0.04em;
    color: var(--fg-3);
  }

  .clear-empty-btn {
    margin-top: var(--sp-2);
    width: calc(var(--empty-grid) * 11);
    height: var(--inspector-row-h);
    min-height: var(--inspector-row-h);
    padding: 0 var(--empty-grid);
    border: none;
    border-radius: 0;
    background: #222222;
    color: var(--fg-0);
    font-size: var(--text-sm);
    font-weight: 800;
    letter-spacing: 0.1em;
    text-transform: uppercase;
  }

  @media (hover: hover) and (pointer: fine) {
    .clear-empty-btn:hover:not(:disabled) {
      background: #2b2b2b;
      border-color: transparent;
    }
  }

  .clear-empty-btn:active:not(:disabled) {
    transform: none;
    filter: brightness(1.14);
  }

  .profile-list {
    display: flex;
    flex-direction: column;
    gap: 1px;
    background: var(--bg-0);
  }

  .profile-item {
    display: flex;
    flex-direction: column;
    background: #121212;
  }

  .profile-item.expanded {
    background: #1b1b1b;
  }

  .profile-item.selected {
    background: #222222;
  }

  .profile-head {
    position: relative;
    overflow: hidden;
    height: var(--subnav-row-h);
    min-height: var(--subnav-row-h);
    padding: 5px 14px;
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 12px;
    cursor: pointer;
    touch-action: pan-y;
    transition: background 0.12s ease;
  }

  @media (hover: hover) and (pointer: fine) {
    .profile-head:hover {
      background: #1a1a1a;
    }
  }

  .row-hold-fill {
    position: absolute;
    inset: 0 auto 0 0;
    background: linear-gradient(
      90deg,
      rgba(255, 255, 255, 0) 0%,
      rgba(255, 255, 255, 0.16) 100%
    );
    pointer-events: none;
  }

  .profile-head-main {
    position: relative;
    z-index: 1;
    display: flex;
    align-items: center;
    gap: 10px;
    min-width: 0;
    flex: 1 1 auto;
  }

  .select-check {
    width: 18px;
    height: 18px;
    flex-shrink: 0;
    border-radius: var(--radius-xs);
    border: 1px solid var(--border-strong);
    background: var(--bg-0);
    display: inline-flex;
    align-items: center;
    justify-content: center;
    font-size: var(--text-sm);
    font-weight: 900;
    color: #000000;
  }

  .select-check.checked {
    background: var(--fg-0);
    border-color: var(--fg-0);
  }

  .profile-head-left {
    display: flex;
    flex-direction: column;
    gap: 2px;
    min-width: 0;
  }

  .profile-name-row {
    display: inline-flex;
    align-items: center;
    gap: 6px;
    min-width: 0;
    max-width: 100%;
  }

  .row-rename-glyph {
    padding: 1px 5px;
    background: rgba(255, 255, 255, 0.05);
    font-size: var(--text-2xs);
    font-weight: 700;
    letter-spacing: 0.1em;
    color: var(--fg-2);
    line-height: 1.25;
    flex-shrink: 0;
  }

  .profile-name {
    font-size: var(--text-md);
    font-weight: 800;
    letter-spacing: 0.08em;
    color: var(--fg-0);
  }

  .profile-date {
    font-size: var(--text-sm);
    color: var(--fg-2);
    letter-spacing: 0.06em;
  }

  .profile-counts {
    position: relative;
    z-index: 1;
    font-size: var(--text-sm);
    font-weight: 700;
    letter-spacing: 0.08em;
    color: var(--fg-2);
    white-space: nowrap;
    flex-shrink: 0;
  }

  /* Hold-Revealed 3-Column Flush Action Strip */
  .profile-actions {
    display: grid;
    grid-template-columns: repeat(3, minmax(0, 1fr));
    gap: 1px;
    background: var(--bg-0);
    border-top: 1px solid var(--bg-0);
    overflow: hidden;
  }

  .pa-btn {
    min-height: var(--subnav-row-h);
    height: var(--subnav-row-h);
    padding: 0 6px;
    border: none;
    border-radius: 0;
    font-size: var(--text-sm);
    font-weight: 800;
    letter-spacing: 0.08em;
    white-space: nowrap;
  }

  @media (max-width: 440px) {
    .pa-btn {
      font-size: var(--text-xs);
      letter-spacing: 0.06em;
    }
  }

  @media (hover: hover) and (pointer: fine) {
    .pa-btn:hover:not(:disabled) {
      filter: brightness(1.15);
    }
  }

  .pa-btn:active:not(:disabled) {
    transform: none;
    filter: brightness(1.22);
  }

  .pa-step-2 {
    background: #1e1e1e;
    color: var(--fg-1);
  }

  .pa-step-3 {
    background: #282828;
    color: var(--fg-0);
  }

  .pa-del {
    background: #35080b;
    color: #ff8a8f;
  }

  .drop-overlay {
    position: absolute;
    inset: 0;
    z-index: 30;
    background: rgba(0, 0, 0, 0.9);
    border: 2px dashed var(--fg-0);
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: var(--text-md);
    font-weight: 900;
    letter-spacing: 0.14em;
    color: var(--fg-0);
    pointer-events: none;
  }

  .truncate {
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
  }
</style>
