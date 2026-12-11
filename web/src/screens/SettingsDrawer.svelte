<script lang="ts">
  import { greipr } from '@/state/greiprStore.svelte';
  import PrecisionSlider from '@/components/PrecisionSlider.svelte';

  const snap = $derived(greipr.snapshot);
  const cfg = $derived(snap?.config);
  const diag = $derived(snap?.diagnostics);
  const devInfo = $derived(snap?.dt2_device_info);

  const slotOptions = Array.from({ length: 16 }, (_, i) => i + 1);
</script>

{#if greipr.settingsOpen}
  <div
    class="drawer-backdrop"
    role="presentation"
    onclick={(e) => {
      if (e.target === e.currentTarget) greipr.toggleSettings();
    }}
  >
    <div class="drawer" role="dialog" aria-modal="true" aria-label="Settings and Diagnostics">
      <header class="drawer-head">
        <div>
          <div class="drawer-title">SETTINGS & DIAGNOSTICS</div>
          <div class="drawer-sub">Web MIDI • Sync • Digitakt II 0x54</div>
        </div>
        <button type="button" class="compact" onclick={() => greipr.toggleSettings()}>
          CLOSE
        </button>
      </header>

      <div class="drawer-body scroll-y">
        <!-- 1. MIDI Ports & Connection -->
        <section class="st-block">
          <div class="st-head">
            <span class="section-label">MIDI PORTS ({greipr.ports.length})</span>
            <div class="st-actions">
              <button type="button" class="compact" onclick={() => greipr.reconnectMidi()}>
                RESCAN
              </button>
              <button
                type="button"
                class="compact cyan"
                disabled={!snap?.dt2_connected}
                onclick={() => greipr.requestIdentify()}
              >
                IDENTIFY DT2
              </button>
            </div>
          </div>

          {#if greipr.midiStatus === 'unsupported' || greipr.midiStatus === 'denied' || greipr.midiStatus === 'error'}
            <div class="warn-box">
              <div class="warn-title">WEB MIDI: {greipr.midiStatus.toUpperCase()}</div>
              <p class="warn-txt">
                {greipr.midiError || 'MIDI permissions required with SysEx enabled.'}
              </p>
              <button type="button" class="compact amber" onclick={() => greipr.reconnectMidi()}>
                RETRY MIDI ACCESS
              </button>
            </div>
          {/if}

          {#if devInfo?.name || devInfo?.os}
            <div class="id-banner">
              <span>{devInfo.name ?? 'Digitakt II'}</span>
              <span class="pill green">OS {devInfo.os ?? '?'} {devInfo.build ? `(${devInfo.build})` : ''}</span>
            </div>
          {/if}

          {#if greipr.ports.length === 0}
            <div class="empty-ports">
              No USB MIDI devices detected. Connect Digitakt II and your MIDI controller(s) via USB / USB-OTG hub.
            </div>
          {:else}
            <div class="ports-list">
              {#each greipr.ports as p (p.name)}
                <div class="port-row">
                  <div class="port-meta">
                    <span class="port-name">{p.name}</span>
                    <div class="port-badges">
                      {#if p.isDt2}<span class="pill cyan">DT2</span>{/if}
                      {#if p.inputId}<span class="pill">IN</span>{/if}
                      {#if p.outputId}<span class="pill">OUT</span>{/if}
                    </div>
                  </div>
                  <select
                    class="slot-select"
                    value={p.slot}
                    aria-label="Port slot for {p.name}"
                    onchange={(e) =>
                      greipr.reassignPortSlot(p.name, Number((e.target as HTMLSelectElement).value))}
                  >
                    {#each slotOptions as s}
                      <option value={s}>P{s}</option>
                    {/each}
                  </select>
                </div>
              {/each}
            </div>
          {/if}
        </section>

        <!-- 2. Digitakt II 0x54 Diagnostics -->
        <section class="st-block">
          <div class="st-head">
            <span class="section-label">DIGITAKT II MIDI CONFIG (0x54)</span>
            <div class="st-actions">
              <button
                type="button"
                class="compact primary"
                disabled={!snap?.dt2_connected}
                onclick={() => greipr.requestSettings(true)}
              >
                {snap?.sync.reading_settings ? 'READING...' : 'GET 0x54 + SYNC'}
              </button>
            </div>
          </div>

          {#if diag}
            {#if diag.ready && diag.ok}
              <div class="ok-box">
                DT2 MIDI OK — USB I/O, Encoder Dest, Trig Key Dest & Mute Dest verified.
              </div>
            {:else if diag.issues.length > 0}
              <div class="warn-box danger-box">
                <div class="warn-title">DT2 MIDI CONFIG ISSUES ({diag.issues.length})</div>
                <ul class="issue-list">
                  {#each diag.issues as issue}
                    <li>{issue}</li>
                  {/each}
                </ul>
                <div class="hint-txt">
                  Check Digitakt II: <strong>SETTINGS → MIDI CONFIG → PORT CONFIG</strong>
                </div>
              </div>
            {:else if !diag.ready}
              <div class="empty-ports">
                0x54 Project Settings not read yet. Press <strong>GET 0x54 + SYNC</strong> with Digitakt II connected.
              </div>
            {/if}

            {#if diag.port_config || cfg}
              <div class="meta-grid">
                <div class="meta-cell">
                  <span class="section-label">AUTO CH</span>
                  <strong class="tabular">{cfg?.auto_channel ? String(cfg.auto_channel).padStart(2, '0') : '--'}</strong>
                </div>
                <div class="meta-cell">
                  <span class="section-label">FX CH</span>
                  <strong class="tabular">{cfg?.fx_channel ? String(cfg.fx_channel).padStart(2, '0') : '--'}</strong>
                </div>
                <div class="meta-cell">
                  <span class="section-label">OUT CH</span>
                  <strong>{(diag.port_config?.output_ch ?? '--').toUpperCase()}</strong>
                </div>
                <div class="meta-cell">
                  <span class="section-label">USB I/O</span>
                  <strong>{(diag.port_config?.output_to ?? '--').toUpperCase()}</strong>
                </div>
              </div>

              {#if cfg?.track_channels}
                <div class="trk-grid">
                  {#each cfg.track_channels as ch, i}
                    <div class="trk-cell">
                      <span class="trk-num">T{i + 1}</span>
                      <span class="trk-ch tabular">{ch > 0 ? String(ch).padStart(2, '0') : '--'}</span>
                    </div>
                  {/each}
                </div>
              {/if}
            {/if}
          {/if}
        </section>

        <!-- 3. Greipr Sync & Engine Config -->
        {#if cfg}
          <section class="st-block">
            <div class="st-head">
              <span class="section-label">GREIPR ENGINE</span>
              <button type="button" class="compact danger" onclick={() => greipr.panicReset()}>
                PANIC RESET
              </button>
            </div>

            <div class="setting-row">
              <span class="section-label">SYNC MODE</span>
              <div class="seg-group">
                {#each ['smart', 'active', 'full'] as mode}
                  <button
                    type="button"
                    class="seg-btn"
                    class:active={cfg.sync_mode === mode}
                    onclick={() => greipr.updateConfig({ sync_mode: mode as any })}
                  >
                    {mode.toUpperCase()}
                  </button>
                {/each}
              </div>
            </div>

            <div class="setting-row">
              <span class="section-label">BOOT SYNC</span>
              <div class="seg-group">
                {#each ['needed', 'always', 'off'] as boot}
                  <button
                    type="button"
                    class="seg-btn"
                    class:active={cfg.startup_sync === boot}
                    onclick={() => greipr.updateConfig({ startup_sync: boot as any })}
                  >
                    {boot.toUpperCase()}
                  </button>
                {/each}
              </div>
            </div>

            <div class="setting-row">
              <span class="section-label">SYNC ON PROGRAM CHANGE</span>
              <div class="seg-group">
                <button
                  type="button"
                  class="seg-btn"
                  class:active={cfg.sync_on_pc}
                  onclick={() => greipr.updateConfig({ sync_on_pc: true })}
                >
                  ON
                </button>
                <button
                  type="button"
                  class="seg-btn"
                  class:active={!cfg.sync_on_pc}
                  onclick={() => greipr.updateConfig({ sync_on_pc: false })}
                >
                  OFF
                </button>
              </div>
            </div>

            <div class="setting-row">
              <span class="section-label">ACTIVE TRACK POLL (CUR / AUTO CH)</span>
              <div class="seg-group">
                {#each ['off', '1/4', '1/8', '1/16'] as poll}
                  <button
                    type="button"
                    class="seg-btn"
                    class:active={cfg.active_track_poll === poll}
                    onclick={() => greipr.updateConfig({ active_track_poll: poll as any })}
                  >
                    {poll.toUpperCase()}
                  </button>
                {/each}
              </div>
            </div>

            <div class="setting-row">
              <span class="section-label">RELATIVE ENCODER INIT</span>
              <div class="seg-group">
                <button
                  type="button"
                  class="seg-btn"
                  class:active={cfg.rel_fallback === 'center'}
                  onclick={() => greipr.updateConfig({ rel_fallback: 'center' })}
                >
                  CENTER (64)
                </button>
                <button
                  type="button"
                  class="seg-btn"
                  class:active={cfg.rel_fallback === 'wait'}
                  onclick={() => greipr.updateConfig({ rel_fallback: 'wait' })}
                >
                  WAIT SYNC
                </button>
              </div>
            </div>

            <div class="setting-row">
              <span class="section-label">UNMAPPED PASSTHROUGH</span>
              <div class="seg-group">
                {#each ['off', 'notes', 'all'] as pt}
                  <button
                    type="button"
                    class="seg-btn"
                    class:active={cfg.passthrough === pt}
                    onclick={() => greipr.updateConfig({ passthrough: pt as any })}
                  >
                    {pt.toUpperCase()}
                  </button>
                {/each}
              </div>
            </div>
          </section>
        {/if}

        <!-- 4. Clock & BPM -->
        <section class="st-block">
          <div class="st-head">
            <span class="section-label">TEMPO / CLOCK (FOR GLIDE & POLL)</span>
            <span class="pill" class:green={greipr.clockLocked}>
              {greipr.clockLocked ? 'MIDI CLOCK 0xF8' : 'MANUAL'}
            </span>
          </div>

          <div class="setting-row">
            <div class="seg-group">
              <button
                type="button"
                class="seg-btn"
                class:active={greipr.clockSource === 'auto'}
                onclick={() => greipr.setClockSource('auto')}
              >
                AUTO (0xF8)
              </button>
              <button
                type="button"
                class="seg-btn"
                class:active={greipr.clockSource === 'manual'}
                onclick={() => greipr.setClockSource('manual')}
              >
                MANUAL
              </button>
              <button type="button" class="seg-btn tap-btn" onclick={() => greipr.tapTempo()}>
                TAP
              </button>
            </div>
          </div>

          <PrecisionSlider
            label="BPM"
            value={Math.round(greipr.bpm)}
            min={40}
            max={240}
            displayValue="{greipr.bpm.toFixed(1)} BPM"
            onchange={(v) => {
              greipr.setClockSource('manual');
              greipr.setManualBpm(v);
            }}
          />

          <div class="sys-footer">
            <span>Screen Wake Lock: {greipr.wakeLockActive ? 'ACTIVE' : 'OFF'}</span>
            <span>Sync FSM: {snap?.sync.fsm ?? 'IDLE'}</span>
          </div>
        </section>
      </div>
    </div>
  </div>
{/if}

<style>
  .drawer-backdrop {
    position: fixed;
    inset: 0;
    z-index: 120;
    background: rgba(0, 0, 0, 0.65);
    backdrop-filter: blur(4px);
    display: flex;
    justify-content: flex-end;
  }

  .drawer {
    width: 100%;
    max-width: 480px;
    height: 100%;
    background: var(--bg-0);
    border-left: 1px solid var(--border-mid);
    display: flex;
    flex-direction: column;
    overflow: hidden;
  }

  .drawer-head {
    flex-shrink: 0;
    display: flex;
    align-items: center;
    justify-content: space-between;
    padding: 14px 16px;
    background: var(--bg-1);
    border-bottom: 1px solid var(--border-subtle);
  }

  .drawer-title {
    font-size: 13px;
    font-weight: 700;
    letter-spacing: 0.08em;
  }

  .drawer-sub {
    font-size: 11px;
    color: var(--fg-2);
  }

  .drawer-body {
    flex: 1;
    padding: 14px 16px 32px;
    display: flex;
    flex-direction: column;
    gap: 18px;
  }

  .st-block {
    background: var(--bg-1);
    border: 1px solid var(--border-subtle);
    border-radius: var(--radius-md);
    padding: 12px;
    display: flex;
    flex-direction: column;
    gap: 10px;
  }

  .st-head {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 8px;
    flex-wrap: wrap;
  }

  .st-actions {
    display: flex;
    gap: 6px;
  }

  .warn-box {
    background: var(--accent-amber-bg);
    border: 1px solid var(--accent-amber);
    border-radius: var(--radius-sm);
    padding: 10px;
    display: flex;
    flex-direction: column;
    gap: 6px;
  }

  .warn-box.danger-box {
    background: var(--accent-red-bg);
    border-color: var(--accent-red);
  }

  .warn-title {
    font-size: 11px;
    font-weight: 700;
    letter-spacing: 0.06em;
  }

  .warn-txt {
    margin: 0;
    font-size: 12px;
    color: var(--fg-1);
  }

  .ok-box {
    background: var(--accent-green-bg);
    border: 1px solid var(--accent-green);
    color: var(--accent-green);
    border-radius: var(--radius-sm);
    padding: 9px 10px;
    font-size: 12px;
  }

  .issue-list {
    margin: 0;
    padding-left: 18px;
    font-size: 12px;
    color: var(--fg-0);
  }

  .hint-txt {
    font-size: 11px;
    color: var(--fg-1);
  }

  .id-banner {
    display: flex;
    align-items: center;
    justify-content: space-between;
    padding: 8px 10px;
    background: var(--bg-0);
    border: 1px solid var(--border-subtle);
    border-radius: var(--radius-sm);
    font-size: 12px;
    font-weight: 600;
  }

  .empty-ports {
    font-size: 12px;
    color: var(--fg-2);
    padding: 8px;
    background: var(--bg-0);
    border-radius: var(--radius-sm);
    border: 1px dashed var(--border-mid);
  }

  .ports-list {
    display: flex;
    flex-direction: column;
    gap: 6px;
  }

  .port-row {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 8px;
    padding: 8px 10px;
    background: var(--bg-0);
    border: 1px solid var(--border-subtle);
    border-radius: var(--radius-sm);
  }

  .port-meta {
    display: flex;
    flex-direction: column;
    gap: 4px;
    min-width: 0;
  }

  .port-name {
    font-size: 12px;
    font-weight: 600;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
  }

  .port-badges {
    display: flex;
    gap: 4px;
  }

  .slot-select {
    width: 68px;
    flex-shrink: 0;
    min-height: 36px;
    padding: 4px 6px;
  }

  .meta-grid {
    display: grid;
    grid-template-columns: repeat(4, 1fr);
    gap: 6px;
  }

  .meta-cell {
    background: var(--bg-0);
    border: 1px solid var(--border-subtle);
    border-radius: var(--radius-xs);
    padding: 6px 8px;
    display: flex;
    flex-direction: column;
    gap: 2px;
    font-size: 12px;
  }

  .trk-grid {
    display: grid;
    grid-template-columns: repeat(4, 1fr);
    gap: 4px;
  }

  @media (min-width: 420px) {
    .trk-grid {
      grid-template-columns: repeat(8, 1fr);
    }
  }

  .trk-cell {
    background: var(--bg-0);
    border: 1px solid var(--border-subtle);
    border-radius: var(--radius-xs);
    padding: 4px;
    display: flex;
    flex-direction: column;
    align-items: center;
    font-size: 10px;
  }

  .trk-num {
    color: var(--fg-3);
  }

  .trk-ch {
    color: var(--fg-1);
    font-weight: 700;
  }

  .setting-row {
    display: flex;
    flex-direction: column;
    gap: 5px;
  }

  .tap-btn {
    border-color: var(--border-mid);
    color: var(--fg-0);
  }

  .sys-footer {
    display: flex;
    justify-content: space-between;
    font-size: 11px;
    color: var(--fg-2);
    padding-top: 4px;
    border-top: 1px solid var(--border-subtle);
  }
</style>
