<script lang="ts">
  import { greipr, type ProfileSortMode } from '@/state/greiprStore.svelte';
  import type { ValidationReport } from '@/types/greipr';

  const snap = $derived(greipr.snapshot);
  const activeName = $derived(snap?.config.active_profile ?? null);
  const isDirty = $derived(snap?.dirty ?? false);

  let newProfileName = $state('');
  let renamingName = $state<string | null>(null);
  let renameInput = $state('');
  let dragOver = $state(false);
  let importReport = $state<{ file: string; report: ValidationReport } | null>(null);

  // Desktop Enhanced Lua Profile Editor state
  let luaEditorOpen = $state(false);
  let luaCode = $state('');
  let luaValidation = $state<ValidationReport | null>(null);
  let fileInputEl: HTMLInputElement | null = $state(null);

  function formatDate(ts: number): string {
    if (!ts) return '—';
    const d = new Date(ts * 1000);
    return d.toLocaleDateString(undefined, { month: 'short', day: '2-digit', hour: '2-digit', minute: '2-digit' });
  }

  function requestLoad(name: string) {
    if (isDirty) {
      greipr.askConfirm({
        title: 'UNSAVED CHANGES',
        message: `Current profile "${activeName ?? 'Untitled'}" has unsaved changes. Load "${name}" anyway?`,
        confirmLabel: 'LOAD',
        danger: true,
        onConfirm: () => greipr.loadProfileByName(name),
      });
    } else {
      void greipr.loadProfileByName(name);
    }
  }

  function requestNew() {
    const doCreate = async () => {
      await greipr.createNewProfile(newProfileName);
      newProfileName = '';
    };
    if (isDirty) {
      greipr.askConfirm({
        title: 'UNSAVED CHANGES',
        message: 'Create a blank profile and discard unsaved changes in the active session?',
        confirmLabel: 'CREATE NEW',
        danger: true,
        onConfirm: doCreate,
      });
    } else {
      void doCreate();
    }
  }

  function requestDelete(name: string) {
    if (name === activeName) {
      greipr.showToast('Active profile is locked', 'warn');
      return;
    }
    greipr.askConfirm({
      title: `DELETE "${name}"?`,
      message: 'This profile will be permanently removed from local browser storage.',
      confirmLabel: 'DELETE',
      danger: true,
      onConfirm: () => greipr.deleteProfileByName(name),
    });
  }

  function downloadFile(filename: string, content: string, mime = 'text/plain;charset=utf-8') {
    const blob = new Blob([content], { type: mime });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = filename;
    a.click();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  }

  async function exportLua(name?: string) {
    const res = await greipr.exportProfileAsLua(name);
    if (res) {
      downloadFile(res.filename, res.content);
      greipr.showToast(`Exported ${res.filename}`, 'ok');
    }
  }

  async function exportBackup() {
    const json = await greipr.exportFullBackup();
    const stamp = new Date().toISOString().slice(0, 10);
    downloadFile(`greipr-backup-${stamp}.json`, json, 'application/json');
    greipr.showToast('Backup exported', 'ok');
  }

  async function handleFiles(files: FileList | null) {
    if (!files || files.length === 0) return;
    importReport = null;
    for (const file of Array.from(files)) {
      const text = await file.text();
      const res = await greipr.importLuaProfile(file.name, text);
      importReport = { file: file.name, report: res };
    }
  }

  async function openLuaEditor() {
    const res = await greipr.exportProfileAsLua();
    if (res) {
      luaCode = res.content;
      luaValidation = null;
      luaEditorOpen = true;
    }
  }

  async function applyLuaEditor() {
    const targetName = activeName || 'edited_profile';
    const res = await greipr.importLuaProfile(`${targetName}.lua`, luaCode);
    luaValidation = res;
    if (res.ok && res.savedName) {
      await greipr.loadProfileByName(res.savedName);
      greipr.showToast('Lua profile validated & loaded', 'ok');
    }
  }
</script>

<div class="prfl-shell" class:with-editor={luaEditorOpen}>
  <section class="prfl-main scroll-y">
    <!-- Active Profile Banner -->
    <div class="card active-banner">
      <div class="active-info">
        <span class="section-label">ACTIVE PROFILE</span>
        <div class="active-name-row">
          <strong class="active-name">{activeName ?? 'Untitled Session'}</strong>
          {#if isDirty}<span class="pill amber">UNSAVED *</span>{:else}<span class="pill green">SAVED</span>{/if}
        </div>
        <div class="active-stats">
          <span>{snap?.mappings.length ?? 0} mappings</span>
          <span>•</span>
          <span>{snap?.feedback_rules.length ?? 0} feedback rules</span>
          <span>•</span>
          <span>{(snap?.snapshots.filter((s) => s.slot > 0 && s.filled).length ?? 0)}/4 snapshots</span>
        </div>
      </div>

      <div class="active-actions">
        <button type="button" class="compact primary" onclick={() => greipr.saveActiveProfile()}>
          SAVE
        </button>
        <button type="button" class="compact" onclick={() => greipr.cloneProfile()}>
          CLONE
        </button>
        <button type="button" class="compact cyan" onclick={() => exportLua()}>
          EXPORT .LUA
        </button>
        <button
          type="button"
          class="compact"
          class:amber={luaEditorOpen}
          onclick={() => (luaEditorOpen ? (luaEditorOpen = false) : openLuaEditor())}
          title="Open raw .lua profile editor (validated by profile_validator.lua)"
        >
          {luaEditorOpen ? 'HIDE LUA EDITOR' : 'LUA EDITOR'}
        </button>
      </div>
    </div>

    <!-- Import / Create Strip -->
    <div class="tools-grid">
      <div class="card create-box">
        <span class="section-label">CREATE NEW PROFILE</span>
        <div class="inline-row">
          <input
            type="text"
            placeholder="Profile name (optional)..."
            bind:value={newProfileName}
            onkeydown={(e) => {
              if (e.key === 'Enter') requestNew();
            }}
          />
          <button type="button" class="primary" onclick={requestNew}>+ NEW</button>
        </div>
      </div>

      <div
        class="card drop-zone"
        class:dragover={dragOver}
        role="region"
        aria-label="Import Lua Profile"
        ondragover={(e) => {
          e.preventDefault();
          dragOver = true;
        }}
        ondragleave={() => (dragOver = false)}
        ondrop={(e) => {
          e.preventDefault();
          dragOver = false;
          void handleFiles(e.dataTransfer?.files ?? null);
        }}
      >
        <span class="section-label">IMPORT NORNS .LUA PROFILE</span>
        <div class="drop-row">
          <span class="drop-hint">Drop <code>*.lua</code> here or pick a file</span>
          <div class="drop-btns">
            <input
              bind:this={fileInputEl}
              type="file"
              accept=".lua,text/plain"
              class="hidden-input"
              onchange={(e) => void handleFiles((e.target as HTMLInputElement).files)}
            />
            <button type="button" class="compact" onclick={() => fileInputEl?.click()}>
              IMPORT .LUA
            </button>
            <button type="button" class="compact" onclick={exportBackup}>
              BACKUP ALL
            </button>
          </div>
        </div>
      </div>
    </div>

    {#if importReport}
      <div class="card report-card" class:err={!importReport.report.ok}>
        <div class="report-head">
          <strong>
            {importReport.report.ok ? 'IMPORTED:' : 'VALIDATION FAILED:'} {importReport.file}
          </strong>
          <button type="button" class="compact ghost" onclick={() => (importReport = null)}>✕</button>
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

    <!-- Stored Profiles List -->
    <section class="profiles-section">
      <div class="list-head">
        <span class="section-label">SAVED PROFILES ({greipr.profiles.length})</span>
        <div class="sort-row">
          <select
            class="sort-select"
            value={greipr.profileSort}
            aria-label="Sort profiles"
            onchange={(e) =>
              void greipr.setProfileSort((e.target as HTMLSelectElement).value as ProfileSortMode)}
          >
            <option value="date_desc">Date ↓</option>
            <option value="date_asc">Date ↑</option>
            <option value="name_asc">Name A–Z</option>
            <option value="name_desc">Name Z–A</option>
          </select>
        </div>
      </div>

      <div class="profile-grid">
        {#each greipr.profiles as p (p.name)}
          {@const isActive = p.name === activeName}
          <div class="card profile-card" class:active={isActive}>
            <div class="pc-top">
              {#if renamingName === p.name}
                <div class="inline-row grow">
                  <input
                    type="text"
                    bind:value={renameInput}
                    onkeydown={(e) => {
                      if (e.key === 'Enter') {
                        void greipr.renameProfile(p.name, renameInput);
                        renamingName = null;
                      } else if (e.key === 'Escape') {
                        renamingName = null;
                      }
                    }}
                  />
                  <button
                    type="button"
                    class="compact primary"
                    onclick={() => {
                      void greipr.renameProfile(p.name, renameInput);
                      renamingName = null;
                    }}
                  >
                    OK
                  </button>
                </div>
              {:else}
                <div class="pc-title">
                  <strong class="truncate">{p.name}</strong>
                  {#if isActive}<span class="pill green">ACTIVE</span>{/if}
                </div>
                <span class="pc-date">{formatDate(p.updated_at)}</span>
              {/if}
            </div>

            <div class="pc-counts">
              <span class="pill">{p.mapping_count} MAP</span>
              <span class="pill">{p.feedback_count} FDBK</span>
              <span class="pill">{p.snapshot_count} SNAP</span>
            </div>

            <div class="pc-actions">
              {#if !isActive}
                <button type="button" class="compact primary" onclick={() => requestLoad(p.name)}>
                  LOAD
                </button>
              {/if}
              <button type="button" class="compact" onclick={() => exportLua(p.name)}>
                .LUA
              </button>
              <button
                type="button"
                class="compact"
                onclick={() => {
                  renamingName = p.name;
                  renameInput = p.name;
                }}
              >
                RENAME
              </button>
              <button type="button" class="compact" onclick={() => greipr.cloneProfile(p.name)}>
                CLONE
              </button>
              <button
                type="button"
                class="compact danger"
                disabled={isActive}
                onclick={() => requestDelete(p.name)}
              >
                DEL
              </button>
            </div>
          </div>
        {/each}
      </div>
    </section>
  </section>

  <!-- Enhanced Desktop Lua Code Editor Side Pane -->
  {#if luaEditorOpen}
    <aside class="lua-pane">
      <div class="lua-head">
        <div>
          <div class="lua-title">LUA PROFILE EDITOR</div>
          <div class="lua-sub">Validated directly by Greipr's Lua `profile_validator.lua`</div>
        </div>
        <div class="lua-btns">
          <button type="button" class="compact" onclick={openLuaEditor}>RELOAD</button>
          <button type="button" class="compact amber solid" onclick={applyLuaEditor}>
            VALIDATE & APPLY
          </button>
          <button type="button" class="compact ghost" onclick={() => (luaEditorOpen = false)}>
            ✕
          </button>
        </div>
      </div>

      {#if luaValidation}
        <div class="lua-status" class:err={!luaValidation.ok}>
          {#if luaValidation.ok}
            <span>✓ Valid profile ({luaValidation.warnings.length} warnings)</span>
          {:else}
            <span>✕ {luaValidation.errors[0]}</span>
          {/if}
        </div>
      {/if}

      <textarea
        class="lua-textarea"
        spellcheck="false"
        bind:value={luaCode}
        aria-label="Lua profile source code"
      ></textarea>
    </aside>
  {/if}
</div>

<style>
  .prfl-shell {
    height: 100%;
    display: flex;
    overflow: hidden;
  }

  .prfl-main {
    flex: 1;
    padding: 12px;
    display: flex;
    flex-direction: column;
    gap: 12px;
  }

  .active-banner {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    justify-content: space-between;
    gap: 12px;
    border-color: var(--border-mid);
  }

  .active-info {
    display: flex;
    flex-direction: column;
    gap: 4px;
  }

  .active-name-row {
    display: flex;
    align-items: center;
    gap: 8px;
    flex-wrap: wrap;
  }

  .active-name {
    font-size: 16px;
    letter-spacing: 0.02em;
  }

  .active-stats {
    display: flex;
    gap: 6px;
    font-size: 11px;
    color: var(--fg-2);
  }

  .active-actions {
    display: flex;
    flex-wrap: wrap;
    gap: 6px;
  }

  .tools-grid {
    display: grid;
    grid-template-columns: 1fr;
    gap: 10px;
  }

  @media (min-width: 780px) {
    .tools-grid {
      grid-template-columns: 1fr 1fr;
    }
  }

  .create-box,
  .drop-zone {
    display: flex;
    flex-direction: column;
    gap: 8px;
  }

  .drop-zone {
    border-style: dashed;
    border-color: var(--border-mid);
  }

  .drop-zone.dragover {
    border-color: var(--accent-cyan);
    background: var(--accent-cyan-bg);
  }

  .drop-row {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 8px;
    flex-wrap: wrap;
  }

  .drop-hint {
    font-size: 12px;
    color: var(--fg-2);
  }

  .drop-btns {
    display: flex;
    gap: 6px;
  }

  .hidden-input {
    display: none;
  }

  .inline-row {
    display: flex;
    gap: 6px;
    align-items: center;
  }

  .grow {
    flex: 1;
  }

  .report-card {
    border-color: var(--accent-green);
    background: var(--accent-green-bg);
  }

  .report-card.err {
    border-color: var(--accent-red);
    background: var(--accent-red-bg);
  }

  .report-head {
    display: flex;
    justify-content: space-between;
    align-items: center;
    font-size: 12px;
  }

  .report-list {
    margin: 6px 0 0;
    padding-left: 18px;
    font-size: 11px;
  }

  .profiles-section {
    display: flex;
    flex-direction: column;
    gap: 10px;
  }

  .list-head {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 8px;
    flex-wrap: wrap;
  }

  .sort-row {
    display: flex;
    align-items: center;
    gap: 6px;
  }

  .sort-select {
    width: auto;
    min-height: 34px;
    padding: 4px 8px;
    font-size: 11px;
  }

  .profile-grid {
    display: grid;
    grid-template-columns: 1fr;
    gap: 10px;
  }

  @media (min-width: 640px) {
    .profile-grid {
      grid-template-columns: repeat(2, minmax(0, 1fr));
    }
  }

  @media (min-width: 1180px) {
    .prfl-shell:not(.with-editor) .profile-grid {
      grid-template-columns: repeat(3, minmax(0, 1fr));
    }
  }

  .profile-card {
    display: flex;
    flex-direction: column;
    gap: 10px;
  }

  .profile-card.active {
    border-color: var(--fg-0);
    background: var(--bg-2);
  }

  .pc-top {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 8px;
  }

  .pc-title {
    display: flex;
    align-items: center;
    gap: 6px;
    min-width: 0;
    font-size: 13px;
  }

  .pc-date {
    font-size: 10px;
    color: var(--fg-2);
    flex-shrink: 0;
  }

  .pc-counts {
    display: flex;
    gap: 6px;
    flex-wrap: wrap;
  }

  .pc-actions {
    display: flex;
    gap: 6px;
    flex-wrap: wrap;
    padding-top: 6px;
    border-top: 1px solid var(--border-subtle);
  }

  .lua-pane {
    width: 100%;
    position: fixed;
    inset: var(--topbar-h) 0 var(--bottombar-h) 0;
    z-index: 60;
    background: var(--bg-0);
    border-left: 1px solid var(--border-mid);
    display: flex;
    flex-direction: column;
  }

  @media (min-width: 960px) {
    .lua-pane {
      position: static;
      width: 46%;
      max-width: 640px;
      flex-shrink: 0;
    }
  }

  .lua-head {
    padding: 10px 12px;
    background: var(--bg-1);
    border-bottom: 1px solid var(--border-subtle);
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 8px;
    flex-wrap: wrap;
  }

  .lua-title {
    font-size: 12px;
    font-weight: 700;
    letter-spacing: 0.06em;
  }

  .lua-sub {
    font-size: 10px;
    color: var(--fg-2);
  }

  .lua-btns {
    display: flex;
    gap: 6px;
  }

  .lua-status {
    padding: 6px 12px;
    font-size: 11px;
    background: var(--accent-green-bg);
    color: var(--accent-green);
    border-bottom: 1px solid var(--border-subtle);
  }

  .lua-status.err {
    background: var(--accent-red-bg);
    color: var(--accent-red);
  }

  .lua-textarea {
    flex: 1;
    width: 100%;
    border: 0;
    resize: none;
    padding: 12px;
    background: #07080b;
    color: var(--fg-1);
    font-family: var(--font-mono);
    font-size: 12px;
    line-height: 1.5;
    outline: none;
  }

  .truncate {
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
  }
</style>
