<script lang="ts">
  import { tick } from "svelte";
  import { slide } from "svelte/transition";
  import { greipr } from "@/state/greiprStore.svelte";
  import ScrollArea from "@/components/ScrollArea.svelte";
  import CurvePlot from "@/components/CurvePlot.svelte";
  import {
    MANUAL_SECTIONS,
    MANUAL_TITLE,
    type ManualActionTarget,
    type ManualSectionId,
  } from "@/content/manualContent";
  import type { CurveType } from "@/types/greipr";

  let contentEl = $state<HTMLDivElement | null>(null);
  let chaptersOpen = $state(false);

  const activeSection = $derived(
    MANUAL_SECTIONS.find((s) => s.id === greipr.manualSection) ??
      MANUAL_SECTIONS[0],
  );

  const activeIdx = $derived(
    Math.max(
      0,
      MANUAL_SECTIONS.findIndex((s) => s.id === activeSection.id),
    ),
  );
  const prevSection = $derived(
    activeIdx > 0 ? MANUAL_SECTIONS[activeIdx - 1] : null,
  );
  const nextSection = $derived(
    activeIdx < MANUAL_SECTIONS.length - 1
      ? MANUAL_SECTIONS[activeIdx + 1]
      : null,
  );

  // Interactive Curve Demo state
  let demoCurve = $state<CurveType>("exponential");
  let demoInverted = $state(false);
  let demoDelta = $state(false);

  const demoMin = $derived(
    demoDelta ? (demoInverted ? 48 : -24) : demoInverted ? 112 : 16,
  );
  const demoMax = $derived(
    demoDelta ? (demoInverted ? -24 : 48) : demoInverted ? 16 : 112,
  );

  async function selectSection(id: ManualSectionId) {
    chaptersOpen = false;
    greipr.setManualSection(id);
    await tick();
    contentEl?.scrollTo({ top: 0, behavior: "instant" });
  }

  function runAction(act: ManualActionTarget) {
    if (act.kind === "tab") {
      greipr.setTab(act.tab);
    } else if (act.kind === "settings") {
      greipr.openSettingsPanel(act.panel);
    } else if (act.kind === "tour") {
      greipr.startTour(0);
    } else if (act.kind === "demo") {
      void greipr.loadDemoProfile({
        onLoaded: () => greipr.setTab("CTRL"),
      });
    }
  }
</script>

<div class="manual-page" data-manual-theme={activeSection.theme}>
  <!-- Unified Flush 1-Row Subnav -->
  <header class="subnav">
    <div class="subnav-primary">
      <div class="subnav-left">
        <button
          type="button"
          class="subnav-btn lead-back"
          onclick={() => greipr.closeManual()}
          aria-label="Close manual"
        >
          ← BACK
        </button>
        <div class="subnav-title-wrap">
          <span class="subnav-title truncate">{MANUAL_TITLE}</span>
          <span class="subnav-code tabular">
            {activeSection.code}/{String(MANUAL_SECTIONS.length).padStart(2, "0")}
          </span>
        </div>
      </div>
      <div class="subnav-actions">
        <button
          type="button"
          class="subnav-btn step-1 chapters-toggle"
          class:is-open={chaptersOpen}
          aria-expanded={chaptersOpen}
          onclick={() => (chaptersOpen = !chaptersOpen)}
          title="Toggle chapters list"
        >
          <span>INDEX</span>
          <svg
            class="ch-chevron"
            class:open={chaptersOpen}
            viewBox="0 0 12 8"
            width="10"
            height="7"
            fill="none"
            aria-hidden="true"
          >
            <path
              d="M1.5 1.5L6 6L10.5 1.5"
              stroke="currentColor"
              stroke-width="2"
              stroke-linecap="square"
              stroke-linejoin="miter"
            />
          </svg>
        </button>
        <button
          type="button"
          class="subnav-btn step-2"
          onclick={() => greipr.startTour(0)}
          title="Launch interactive onboarding tour"
        >
          TOUR
        </button>
      </div>
    </div>

    <!-- Mobile / Narrow Collapsible Chapters Drawer -->
    {#if chaptersOpen}
      <nav
        class="chapters-drawer"
        aria-label="Manual chapters"
        transition:slide={{ duration: 150 }}
      >
        {#each MANUAL_SECTIONS as sec (sec.id)}
          <button
            type="button"
            class="toc-item theme-{sec.theme}"
            class:active={sec.id === activeSection.id}
            onclick={() => void selectSection(sec.id)}
          >
            <span class="toc-led" aria-hidden="true"></span>
            <span class="toc-code tabular">{sec.code}</span>
            <span class="toc-title truncate">{sec.title}</span>
          </button>
        {/each}
      </nav>
    {/if}
  </header>

  <div class="manual-split">
    <!-- Desktop / Wide Left TOC Rail -->
    <aside class="toc-rail" aria-label="Manual chapters">
      <ScrollArea>
        <div class="toc-list">
          {#each MANUAL_SECTIONS as sec (sec.id)}
            <button
              type="button"
              class="toc-item theme-{sec.theme}"
              class:active={sec.id === activeSection.id}
              onclick={() => void selectSection(sec.id)}
            >
              <span class="toc-led" aria-hidden="true"></span>
              <span class="toc-code tabular">{sec.code}</span>
              <span class="toc-title truncate">{sec.title}</span>
            </button>
          {/each}
        </div>
      </ScrollArea>
    </aside>

    <!-- Main Reading Stage -->
    <div class="reading-pane">
      <ScrollArea bind:viewport={contentEl}>
        <article class="article-body">
          <header class="chapter-hero">
            <div class="chapter-kicker">
              <span class="kicker-code tabular">CH.{activeSection.code}</span>
              <span class="kicker-id">?manual={activeSection.id}</span>
            </div>
            <h1 class="chapter-title">{activeSection.title}</h1>
            <p class="chapter-sub">{activeSection.subtitle}</p>
          </header>

          {#each activeSection.subsections as sub (sub.id)}
            <section class="sub-block" id={sub.id}>
              <h2 class="sub-title">{sub.title}</h2>

              {#each sub.blocks as block, bi (bi)}
                {#if block.type === "p"}
                  <p class="doc-p">{block.text}</p>
                {:else if block.type === "callout"}
                  <div class="doc-callout tone-{block.tone}">
                    <div class="callout-title">{block.title}</div>
                    <p class="callout-text">{block.text}</p>
                  </div>
                {:else if block.type === "bullets"}
                  <ul class="doc-list">
                    {#each block.items as item, ii (ii)}
                      <li>
                        {#if item.lead}
                          <strong class="bullet-lead">{item.lead}:</strong>
                        {/if}
                        <span>{item.text}</span>
                      </li>
                    {/each}
                  </ul>
                {:else if block.type === "table"}
                  <div class="table-wrap">
                    <table class="doc-table">
                      {#if block.colWidths}
                        <colgroup>
                          {#each block.colWidths as w}
                            <col style:width={w} />
                          {/each}
                        </colgroup>
                      {/if}
                      <thead>
                        <tr>
                          {#each block.headers as h}
                            <th>{h}</th>
                          {/each}
                        </tr>
                      </thead>
                      <tbody>
                        {#each block.rows as row}
                          <tr>
                            {#each row as cell, ci}
                              <td class:cell-key={ci === 0}>{cell}</td>
                            {/each}
                          </tr>
                        {/each}
                      </tbody>
                    </table>
                  </div>
                {:else if block.type === "gestures"}
                  <div class="gesture-grid">
                    {#each block.items as g}
                      <div class="gesture-row">
                        <div class="g-top">
                          <span class="g-where">{g.where}</span>
                          <span class="g-badge">{g.gesture}</span>
                        </div>
                        <div class="g-result">{g.result}</div>
                      </div>
                    {/each}
                  </div>
                {:else if block.type === "recipes"}
                  <div class="recipe-grid">
                    {#each block.items as r}
                      <div class="recipe-card">
                        <div class="recipe-title">{r.title}</div>
                        <div class="recipe-spec">{r.spec}</div>
                        <div class="recipe-note">{r.note}</div>
                      </div>
                    {/each}
                  </div>
                {:else if block.type === "curve-demo"}
                  <div class="curve-demo">
                    <div class="curve-demo-head">
                      <span class="curve-demo-title">
                        INTERACTIVE SHAPING PREVIEW
                      </span>
                      <span class="curve-demo-range tabular">
                        {demoDelta
                          ? `dMIN ${demoMin > 0 ? `+${demoMin}` : demoMin} .. dMAX ${demoMax > 0 ? `+${demoMax}` : demoMax}`
                          : `MIN ${demoMin} .. MAX ${demoMax}`}
                      </span>
                    </div>
                    <div class="curve-demo-body">
                      <div class="curve-demo-plot">
                        <CurvePlot
                          min={demoMin}
                          max={demoMax}
                          domainMin={0}
                          domainMax={127}
                          curve={demoCurve}
                          rangeRel={demoDelta}
                        />
                      </div>
                      <div class="curve-demo-controls">
                        <div class="demo-row">
                          {#each [["linear", "LIN"], ["exponential", "EXP"], ["logarithmic", "LOG"]] as [val, lbl]}
                            <button
                              type="button"
                              class="demo-chip"
                              class:active={demoCurve === val}
                              onclick={() => (demoCurve = val as CurveType)}
                            >
                              {lbl}
                            </button>
                          {/each}
                        </div>
                        <div class="demo-row">
                          <button
                            type="button"
                            class="demo-chip"
                            class:active={demoInverted}
                            onclick={() => (demoInverted = !demoInverted)}
                          >
                            {demoInverted ? "INVERTED (MIN > MAX)" : "NORMAL"}
                          </button>
                          <button
                            type="button"
                            class="demo-chip"
                            class:active={demoDelta}
                            onclick={() => (demoDelta = !demoDelta)}
                          >
                            {demoDelta ? "DELTA (dMIN/dMAX)" : "RANGE (MIN/MAX)"}
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>
                {:else if block.type === "action"}
                  <button
                    type="button"
                    class="doc-action-btn"
                    onclick={() => runAction(block.action)}
                  >
                    <span>{block.action.label}</span>
                    <span class="action-arrow" aria-hidden="true">→</span>
                  </button>
                {/if}
              {/each}
            </section>
          {/each}

          <!-- Bottom Chapter Pagination -->
          <footer class="chapter-pager">
            {#if prevSection}
              <button
                type="button"
                class="pager-btn prev"
                onclick={() => void selectSection(prevSection.id)}
              >
                <span class="pager-dir">← PREV</span>
                <span class="pager-name truncate">
                  {prevSection.code} · {prevSection.title}
                </span>
              </button>
            {:else}
              <div></div>
            {/if}

            {#if nextSection}
              <button
                type="button"
                class="pager-btn next"
                onclick={() => void selectSection(nextSection.id)}
              >
                <span class="pager-dir">NEXT →</span>
                <span class="pager-name truncate">
                  {nextSection.code} · {nextSection.title}
                </span>
              </button>
            {/if}
          </footer>
        </article>
      </ScrollArea>
    </div>
  </div>
</div>

<style>
  .manual-page {
    --ch-accent: var(--fg-0);
    --ch-on-accent: #000000;
    width: 100%;
    height: 100%;
    background: var(--bg-0);
    display: flex;
    flex-direction: column;
    overflow: hidden;
  }

  .manual-page[data-manual-theme="cntr"] {
    --ch-accent: var(--sec-cntr-accent);
    --ch-on-accent: #ffffff;
  }

  .manual-page[data-manual-theme="fdbk"] {
    --ch-accent: var(--sec-fdbk-accent);
    --ch-on-accent: #000000;
  }

  .manual-page[data-manual-theme="live"] {
    --ch-accent: var(--sec-live-accent);
    --ch-on-accent: #000000;
  }

  @media (max-width: 440px) {
    .manual-page {
      --subnav-btn-w: var(--subnav-btn-w-sm);
    }
  }

  .subnav {
    flex-shrink: 0;
    display: flex;
    flex-direction: column;
    padding-top: env(safe-area-inset-top, 0px);
    background: #0c0c0c;
    border-bottom: 1px solid var(--border-mid);
  }

  .subnav-primary {
    min-height: var(--subnav-row-h);
    background: #0c0c0c;
    display: flex;
    align-items: stretch;
    justify-content: space-between;
  }

  .subnav-left {
    display: flex;
    align-items: stretch;
    min-width: 0;
    flex: 1 1 auto;
  }

  .subnav-title-wrap {
    display: flex;
    align-items: center;
    gap: 8px;
    min-width: 0;
    padding: 0 10px;
  }

  .subnav-title {
    font-size: var(--text-sm);
    font-weight: 800;
    letter-spacing: 0.1em;
    color: var(--fg-0);
  }

  .subnav-code {
    font-size: var(--text-sm);
    color: var(--fg-2);
    letter-spacing: 0.08em;
    flex-shrink: 0;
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
    padding: 0 6px;
    border: none;
    border-radius: 0;
    font-size: var(--text-sm);
    font-weight: 700;
    letter-spacing: 0.07em;
    color: var(--fg-0);
    white-space: nowrap;
    flex-shrink: 0;
  }

  .subnav-btn.lead-back {
    background: #1a1a1a;
    border-right: 1px solid var(--bg-0);
  }

  .subnav-btn.step-1 {
    background: #181818;
    color: var(--fg-1);
  }

  .subnav-btn.step-2 {
    background: #222222;
    color: var(--accent-amber);
  }

  @media (hover: hover) and (pointer: fine) {
    .subnav-btn:hover {
      filter: brightness(1.15);
    }
  }

  .subnav-btn:active {
    transform: none;
  }

  .subnav-btn.chapters-toggle {
    width: auto;
    min-width: var(--subnav-btn-w);
    padding: 0 10px;
    gap: 5px;
  }

  .subnav-btn.chapters-toggle.is-open {
    background: var(--ch-accent);
    color: var(--ch-on-accent);
  }

  .ch-chevron {
    flex-shrink: 0;
    transition: transform 140ms ease;
  }

  .ch-chevron.open {
    transform: rotate(180deg);
  }

  /* Collapsible Chapters Drawer (Mobile / Narrow) */
  .chapters-drawer {
    display: flex;
    flex-direction: column;
    max-height: 60vh;
    overflow-y: auto;
    background: #0a0a0a;
    border-top: 1px solid #1d1d1d;
  }

  .manual-split {
    flex: 1;
    min-height: 0;
    display: flex;
    overflow: hidden;
  }

  .toc-rail {
    display: none;
  }

  .reading-pane {
    flex: 1;
    min-width: 0;
    min-height: 0;
    display: flex;
    flex-direction: column;
    background: #050505;
  }

  @media (min-width: 860px) {
    .chapters-toggle,
    .chapters-drawer {
      display: none;
    }

    .toc-rail {
      display: flex;
      flex-direction: column;
      width: clamp(230px, 26%, 300px);
      flex-shrink: 0;
      background: #0a0a0a;
      border-right: 1px solid var(--border-mid);
      min-height: 0;
    }
  }

  .toc-list {
    display: flex;
    flex-direction: column;
    padding-bottom: env(safe-area-inset-bottom, 0px);
  }

  .toc-item {
    width: 100%;
    min-height: 46px;
    padding: 8px 12px;
    border: none;
    border-bottom: 1px solid #161616;
    border-radius: 0;
    background: transparent;
    justify-content: flex-start;
    text-align: left;
    gap: 8px;
    color: var(--fg-2);
    font-size: var(--text-sm);
    font-weight: 700;
  }

  @media (hover: hover) and (pointer: fine) {
    .toc-item:hover {
      background: #131313;
      color: var(--fg-0);
    }
  }

  .toc-item.active {
    background: #181818;
    color: var(--fg-0);
  }

  .toc-item:active {
    transform: none;
  }

  .toc-led {
    width: 4px;
    height: 18px;
    background: #2b2b2b;
    flex-shrink: 0;
  }

  .toc-item.theme-cntr.active .toc-led {
    background: var(--sec-cntr-accent);
  }
  .toc-item.theme-fdbk.active .toc-led {
    background: var(--sec-fdbk-accent);
  }
  .toc-item.theme-live.active .toc-led {
    background: var(--sec-live-accent);
  }
  .toc-item.theme-neutral.active .toc-led {
    background: var(--fg-0);
  }

  .toc-code {
    font-size: var(--text-sm);
    color: var(--fg-3);
    flex-shrink: 0;
  }

  .toc-item.active .toc-code {
    color: var(--ch-accent);
  }

  /* Reading Content (override global `* { user-select: none }` for copying) */
  .article-body {
    max-width: 820px;
    width: 100%;
    margin: 0 auto;
    padding: 18px 16px calc(36px + env(safe-area-inset-bottom, 0px));
    display: flex;
    flex-direction: column;
    gap: 22px;
  }

  .article-body,
  .article-body :global(*) {
    user-select: text;
    -webkit-user-select: text;
    -webkit-touch-callout: default;
  }

  .article-body :global(button),
  .article-body :global(button *) {
    user-select: none;
    -webkit-user-select: none;
    -webkit-touch-callout: none;
  }

  .chapter-hero {
    padding-bottom: 14px;
    border-bottom: 2px solid var(--ch-accent);
    display: flex;
    flex-direction: column;
    gap: 6px;
  }

  .chapter-kicker {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 8px;
    font-size: var(--text-sm);
    letter-spacing: 0.12em;
    color: var(--fg-2);
  }

  .kicker-code {
    color: var(--ch-accent);
    font-weight: 800;
  }

  .kicker-id {
    color: var(--fg-3);
  }

  .chapter-title {
    margin: 0;
    font-size: clamp(18px, 3vw, 24px);
    font-weight: 800;
    letter-spacing: 0.07em;
    color: var(--fg-0);
    text-transform: uppercase;
  }

  .chapter-sub {
    margin: 0;
    font-family: var(--font-sans);
    font-synthesis-weight: auto;
    letter-spacing: normal;
    font-size: 13.5px;
    color: var(--fg-2);
    line-height: 1.55;
  }

  .sub-block {
    display: flex;
    flex-direction: column;
    gap: 10px;
  }

  .sub-title {
    margin: 0;
    padding-left: 8px;
    border-left: 3px solid var(--ch-accent);
    font-size: var(--text-md);
    font-weight: 800;
    letter-spacing: 0.1em;
    text-transform: uppercase;
    color: var(--fg-0);
  }

  .doc-p {
    margin: 0;
    font-family: var(--font-sans);
    font-synthesis-weight: auto;
    letter-spacing: normal;
    font-size: 14px;
    line-height: 1.62;
    color: var(--fg-1);
  }

  .doc-callout {
    padding: 10px 12px;
    border: 1px solid var(--border-mid);
    border-left-width: 3px;
    background: #101010;
    display: flex;
    flex-direction: column;
    gap: 4px;
  }

  .doc-callout.tone-ok {
    border-color: rgba(1, 241, 126, 0.35);
    border-left-color: var(--accent-green);
    background: rgba(1, 241, 126, 0.06);
  }

  .doc-callout.tone-warn {
    border-color: rgba(251, 230, 1, 0.35);
    border-left-color: var(--accent-amber);
    background: rgba(251, 230, 1, 0.06);
  }

  .callout-title {
    font-size: var(--text-sm);
    font-weight: 800;
    letter-spacing: 0.12em;
    color: var(--fg-0);
  }

  .doc-callout.tone-ok .callout-title {
    color: var(--accent-green);
  }

  .doc-callout.tone-warn .callout-title {
    color: var(--accent-amber);
  }

  .callout-text {
    margin: 0;
    font-family: var(--font-sans);
    font-synthesis-weight: auto;
    letter-spacing: normal;
    font-size: 13.5px;
    line-height: 1.55;
    color: var(--fg-1);
  }

  .doc-list {
    margin: 0;
    padding: 0;
    list-style: none;
    display: flex;
    flex-direction: column;
    gap: 8px;
  }

  .doc-list li {
    padding: 9px 12px;
    background: #0d0d0d;
    border: 1px solid #1d1d1d;
    font-family: var(--font-sans);
    font-synthesis-weight: auto;
    letter-spacing: normal;
    font-size: 13.5px;
    line-height: 1.58;
    color: var(--fg-1);
  }

  .bullet-lead {
    color: var(--fg-0);
    font-weight: 600;
    margin-right: 4px;
  }

  /* Tables */
  .table-wrap {
    width: 100%;
    overflow: hidden;
    border: 1px solid #222222;
    background: #0a0a0a;
  }

  .doc-table {
    width: 100%;
    table-layout: fixed;
    border-collapse: collapse;
    font-family: var(--font-sans);
    font-synthesis-weight: auto;
    letter-spacing: normal;
    font-size: 13px;
    text-align: left;
  }

  .doc-table th {
    padding: 8px 10px;
    background: #141414;
    border-bottom: 1px solid #2a2a2a;
    font-family: var(--font-mono);
    font-size: var(--text-xs);
    font-weight: 800;
    letter-spacing: 0.1em;
    text-transform: uppercase;
    color: var(--fg-2);
    white-space: normal;
    overflow-wrap: break-word;
  }

  .doc-table td {
    padding: 9px 10px;
    border-bottom: 1px solid #181818;
    color: var(--fg-1);
    line-height: 1.5;
    vertical-align: top;
    overflow-wrap: break-word;
  }

  .doc-table tr:last-child td {
    border-bottom: none;
  }

  .doc-table td.cell-key {
    font-family: var(--font-mono);
    font-size: var(--text-sm);
    color: var(--fg-0);
    font-weight: 700;
    white-space: normal;
    overflow-wrap: break-word;
  }

  @media (max-width: 520px) {
    .doc-table {
      font-size: var(--text-sm);
    }

    .doc-table th {
      padding: 7px 6px;
      font-size: var(--text-2xs);
      letter-spacing: 0.06em;
    }

    .doc-table td {
      padding: 7px 6px;
      line-height: 1.45;
    }

    .doc-table td.cell-key {
      font-size: var(--text-xs);
    }
  }

  /* Gesture Cards */
  .gesture-grid {
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(250px, 1fr));
    gap: 6px;
  }

  .gesture-row {
    background: #0e0e0e;
    border: 1px solid #202020;
    padding: 9px 10px;
    display: flex;
    flex-direction: column;
    gap: 5px;
  }

  .g-top {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 8px;
  }

  .g-where {
    font-size: var(--text-sm);
    font-weight: 800;
    color: var(--fg-0);
  }

  .g-badge {
    padding: 2px 6px;
    background: #1d1d1d;
    border: 1px solid var(--ch-accent);
    color: var(--ch-accent);
    font-size: var(--text-xs);
    font-weight: 800;
    letter-spacing: 0.08em;
    white-space: nowrap;
  }

  .g-result {
    font-family: var(--font-sans);
    font-synthesis-weight: auto;
    letter-spacing: normal;
    font-size: 13px;
    color: var(--fg-1);
    line-height: 1.5;
  }

  /* Recipes */
  .recipe-grid {
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(260px, 1fr));
    gap: 6px;
  }

  .recipe-card {
    background: #0d121d;
    border: 1px solid #1d2f4e;
    padding: 10px 12px;
    display: flex;
    flex-direction: column;
    gap: 5px;
  }

  .recipe-title {
    font-size: var(--text-sm);
    font-weight: 800;
    color: var(--fg-0);
  }

  .recipe-spec {
    font-size: var(--text-sm);
    color: var(--accent-cyan);
    letter-spacing: 0.05em;
  }

  .recipe-note {
    font-family: var(--font-sans);
    font-synthesis-weight: auto;
    letter-spacing: normal;
    font-size: 13px;
    color: var(--fg-1);
    line-height: 1.5;
  }

  /* Interactive Curve Preview */
  .curve-demo {
    background: #0c0c0c;
    border: 1px solid #262626;
    padding: 12px;
    display: flex;
    flex-direction: column;
    gap: 10px;
  }

  .curve-demo-head {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 8px;
    flex-wrap: wrap;
  }

  .curve-demo-title {
    font-size: var(--text-sm);
    font-weight: 800;
    letter-spacing: 0.11em;
    color: var(--fg-2);
  }

  .curve-demo-range {
    font-size: var(--text-sm);
    color: var(--ch-accent);
    font-weight: 700;
  }

  .curve-demo-body {
    display: grid;
    grid-template-columns: 180px 1fr;
    gap: 12px;
    align-items: center;
  }

  @media (max-width: 560px) {
    .curve-demo-body {
      grid-template-columns: 1fr;
    }
  }

  .curve-demo-controls {
    display: flex;
    flex-direction: column;
    gap: 6px;
  }

  .demo-row {
    display: flex;
    flex-wrap: wrap;
    gap: 6px;
  }

  .demo-chip {
    flex: 1 1 auto;
    min-height: 34px;
    padding: 4px 10px;
    border-radius: 0;
    border: 1px solid #2b2b2b;
    background: #141414;
    color: var(--fg-2);
    font-size: var(--text-sm);
    font-weight: 700;
    letter-spacing: 0.08em;
  }

  .demo-chip.active {
    background: var(--ch-accent);
    border-color: var(--ch-accent);
    color: var(--ch-on-accent);
  }

  /* Jump Action Button */
  .doc-action-btn {
    width: 100%;
    min-height: 44px;
    padding: 0 14px;
    border-radius: 0;
    border: 1px solid var(--ch-accent);
    background: #111111;
    color: var(--fg-0);
    justify-content: space-between;
    font-size: var(--text-sm);
    font-weight: 800;
    letter-spacing: 0.1em;
  }

  @media (hover: hover) and (pointer: fine) {
    .doc-action-btn:hover {
      background: #1a1a1a;
    }
  }

  .action-arrow {
    color: var(--ch-accent);
    font-size: var(--text-md);
  }

  /* Bottom Pager */
  .chapter-pager {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 8px;
    padding-top: 12px;
    border-top: 1px solid #222222;
  }

  .pager-btn {
    border-radius: 0;
    border: 1px solid #262626;
    background: #111111;
    padding: 10px 12px;
    flex-direction: column;
    align-items: flex-start;
    gap: 3px;
    min-width: 0;
  }

  .pager-btn.next {
    align-items: flex-end;
    text-align: right;
  }

  .pager-dir {
    font-size: var(--text-xs);
    font-weight: 800;
    letter-spacing: 0.12em;
    color: var(--fg-2);
  }

  .pager-name {
    max-width: 100%;
    font-size: var(--text-sm);
    font-weight: 700;
    color: var(--fg-0);
  }

  .truncate {
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
  }
</style>
