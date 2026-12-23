<script lang="ts">
  import { onMount, onDestroy } from "svelte";
  import { slide } from "svelte/transition";
  import { greipr, type SelectOption } from "@/state/greiprStore.svelte";
  import NumberStepper from "@/components/NumberStepper.svelte";
  import OptionStepper from "@/components/OptionStepper.svelte";
  import NudgeListEditor from "@/components/NudgeListEditor.svelte";
  import CurvePlot from "@/components/CurvePlot.svelte";
  import HoldButton from "@/components/HoldButton.svelte";
  import OrthoKeyboard from "@/components/OrthoKeyboard.svelte";
  import ScrollArea from "@/components/ScrollArea.svelte";
  import {
    fullParamLabel,
    fullSectionLabel,
    shortParamCode,
    shortSectionCode,
  } from "@/utils/paramCodes";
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
  } from "@/types/greipr";

  const snap = $derived(greipr.snapshot);
  const catalog = $derived(greipr.catalog);
  const mappings = $derived(snap?.mappings ?? []);
  const learn = $derived(snap?.learn);

  // Structured chip filters (no text input -> no mobile keyboard popups!)
  type FilterCategory = "port" | "tracks" | "cc" | "note" | "aftrtch";
  interface FilterChip {
    id: string;
    category: FilterCategory;
    value: string;
    label: string;
  }

  let activeFilters = $state<FilterChip[]>([]);
  let filterPickerOpen = $state(false);
  let filterCat = $state<FilterCategory>("port");
  let headerToolsOpen = $state(false);
  let autoLocate = $state(true);

  function toggleHeaderTools() {
    if (headerToolsOpen) {
      headerToolsOpen = false;
      filterPickerOpen = false;
      if (selectMode) exitSelectMode();
    } else {
      headerToolsOpen = true;
    }
  }
  let mobileView = $state<"list" | "detail">("list");
  let isNarrowViewport = $state(
    typeof window !== "undefined"
      ? window.matchMedia("(max-width: 859px)").matches
      : true,
  );
  let isLandscape = $state(
    typeof window !== "undefined"
      ? window.matchMedia("(orientation: landscape)").matches
      : false,
  );
  let isWideDesktop = $state(
    typeof window !== "undefined"
      ? window.matchMedia("(min-width: 1280px)").matches
      : false,
  );
  const isSplitView = $derived(isLandscape || !isNarrowViewport);
  let listBodyEl = $state<HTMLDivElement | null>(null);

  onMount(() => {
    const mqNarrow = window.matchMedia("(max-width: 859px)");
    const mqLand = window.matchMedia("(orientation: landscape)");
    const mqWide = window.matchMedia("(min-width: 1280px)");
    const sync = () => {
      isNarrowViewport = mqNarrow.matches;
      isLandscape = mqLand.matches;
      isWideDesktop = mqWide.matches;
    };
    sync();
    mqNarrow.addEventListener("change", sync);
    mqLand.addEventListener("change", sync);
    mqWide.addEventListener("change", sync);
    greipr.draftLeaveGuard = () =>
      draftDirty
        ? {
            title: "DISCARD DRAFT?",
            message:
              "You have unsaved edits in the current mapping draft. Discard changes?",
            onDiscard: () => {
              greipr.stopLearn();
              draftDirty = false;
              draftIsNew = false;
            },
          }
        : null;
    return () => {
      mqNarrow.removeEventListener("change", sync);
      mqLand.removeEventListener("change", sync);
      mqWide.removeEventListener("change", sync);
    };
  });

  $effect(() => {
    greipr.hideBottomBar =
      !isLandscape &&
      ((isNarrowViewport && mobileView === "detail") || draftDirty);
  });

  onDestroy(() => {
    if (
      greipr.snapshot?.learn.active &&
      greipr.snapshot.learn.mode === "watch_bulk"
    ) {
      greipr.stopLearn();
    }
    greipr.hideBottomBar = false;
    greipr.draftLeaveGuard = null;
    cancelRowHold();
    if (pendingSelectTimer) {
      clearTimeout(pendingSelectTimer);
      pendingSelectTimer = null;
    }
  });

  // Bulk Watch-Only Learn state (continuous DT2 knob listener)
  const bulkWatchActive = $derived(
    Boolean(learn?.active && learn.mode === "watch_bulk"),
  );
  let bulkWatchAddedCount = $state(0);
  let bulkWatchLastLabel = $state<string | null>(null);
  let bulkWatchSeenKeys = new Set<string>();

  $effect(() => {
    if (!bulkWatchActive) {
      bulkWatchSeenKeys.clear();
      bulkWatchAddedCount = 0;
      bulkWatchLastLabel = null;
    }
  });

  // Multi-select mode on the mappings list (respects active filters!)
  let selectMode = $state(false);
  let selectedIds = $state<number[]>([]);

  // Draft state (explicit CANCEL / SAVE workflow!)
  let draft = $state<Mapping | null>(null);
  let draftIsNew = $state(false);
  let draftIndex = $state<number | null>(null);
  let draftDirty = $state(false);
  let draftKey = $state(0);
  let selectedTargetIdx = $state(0);
  let destSlideDir = $state<"left" | "right" | "none">("none");
  let destSlideKey = $state(0);
  type DetailAccordionPanel = "value" | "gate" | "target" | "shaping" | null;
  let openPanel = $state<DetailAccordionPanel>(null);
  let detailBodyEl = $state<HTMLDivElement | null>(null);

  const valueOpen = $derived(
    isWideDesktop
      ? openPanel === "value" || openPanel === "gate"
      : openPanel === "value",
  );
  const gateOpen = $derived(
    isWideDesktop
      ? openPanel === "value" || openPanel === "gate"
      : openPanel === "gate",
  );
  const targetOpen = $derived(
    isWideDesktop
      ? openPanel === "target" || openPanel === "shaping"
      : openPanel === "target",
  );

  function togglePanel(panel: Exclude<DetailAccordionPanel, null>) {
    if (isWideDesktop) {
      if (panel === "value" || panel === "gate") {
        openPanel =
          openPanel === "value" || openPanel === "gate" ? null : "value";
        return;
      }
      if (panel === "target" || panel === "shaping") {
        openPanel =
          openPanel === "target" || openPanel === "shaping" ? null : "target";
        return;
      }
    }
    openPanel = openPanel === panel ? null : panel;
  }

  $effect(() => {
    const panel = openPanel;
    const container = detailBodyEl;
    if (!panel || !container) return;
    const timer = setTimeout(() => {
      const el = container.querySelector<HTMLElement>(
        `[data-panel="${panel}"]`,
      );
      if (!el) return;
      const cRect = container.getBoundingClientRect();
      const eRect = el.getBoundingClientRect();
      if (eRect.top < cRect.top || eRect.bottom > cRect.bottom) {
        const targetTop = container.scrollTop + (eRect.top - cRect.top);
        container.scrollTo({ top: Math.max(0, targetTop), behavior: "smooth" });
      }
    }, 160);
    return () => clearTimeout(timer);
  });
  let renameOpen = $state(false);
  let savedMidiSource: MappingSource | null = null;

  // Auto-locate active mapping when physical controller moves (only if not editing dirty draft)
  let lastRoutedSeqSeen = 0;
  $effect(() => {
    if (!snap || !autoLocate || draftDirty) return;
    if (
      snap.last_routed_seq > lastRoutedSeqSeen &&
      snap.last_routed_mapping_id !== null
    ) {
      lastRoutedSeqSeen = snap.last_routed_seq;
      const idx = mappings.findIndex(
        (m) => m.id === snap.last_routed_mapping_id,
      );
      if (idx >= 0) {
        greipr.selectedMappingIdx = idx;
      }
    }
  });

  // Track last loaded committed mapping state so live MIDI telemetry refreshes
  // never clobber selectedTargetIdx or openPanel.
  let lastLoadedCoreKey = "";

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
    } else {
      draft = null;
      draftIndex = null;
      lastLoadedCoreKey = "";
    }
  });

  function cloneMapping(m: Mapping): Mapping {
    return JSON.parse(
      JSON.stringify({
        id: m.id,
        name: m.name,
        enabled: m.enabled,
        snap_include: m.snap_include,
        source: m.source,
        targets: m.targets,
      }),
    ) as Mapping;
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
    renameOpen = false;
    if (preserveCursor) {
      selectedTargetIdx = Math.max(
        0,
        Math.min(selectedTargetIdx, Math.max(0, cloned.targets.length - 1)),
      );
    } else {
      draftKey += 1;
      savedMidiSource = null;
      selectedTargetIdx = 0;
      openPanel = null;
    }
  }

  function selectMapping(idx: number) {
    if (!draftIsNew && draftIndex === idx && draft !== null) {
      mobileView = "detail";
      return;
    }
    if (draftDirty) {
      greipr.askConfirm({
        title: "DISCARD DRAFT?",
        message:
          "You have unsaved edits in the current mapping draft. Discard changes?",
        confirmLabel: "DISCARD",
        danger: true,
        onConfirm: () => {
          greipr.stopLearn();
          draftDirty = false;
          draftIsNew = false;
          greipr.selectedMappingIdx = idx;
          loadDraftFromMapping(idx);
          mobileView = "detail";
        },
      });
      return;
    }
    greipr.stopLearn();
    greipr.selectedMappingIdx = idx;
    loadDraftFromMapping(idx);
    mobileView = "detail";
  }

  function createEmptyTarget(
    defaultMode: MappingMode = "pickup",
  ): MappingTarget {
    return {
      track: "",
      parameter_id: "",
      mode: defaultMode,
      min: 0,
      max: 127,
      range_rel: false,
      curve: "linear",
      invert: false,
      mom: false,
      enc_scale: 1,
      nudge_step: 1,
      nudge_cycle: false,
      attr_beats: 8,
      attr_return: false,
    };
  }

  function startNewMapping() {
    if (draftDirty) {
      greipr.showToast("Save or Cancel current draft first", "warn");
      return;
    }
    if (selectMode) exitSelectMode();
    greipr.stopLearn();
    savedMidiSource = null;
    draft = {
      id: 0,
      name: "",
      enabled: true,
      snap_include: true,
      source: {
        port: 2,
        type: "cc",
        enc_fmt: null,
        channel: 1,
        number: 0,
        gate_type: "none",
        gate_timeout_ms: 0,
      },
      targets: [createEmptyTarget("pickup")],
    };
    draftKey += 1;
    draftIsNew = true;
    draftIndex = null;
    draftDirty = true;
    renameOpen = false;
    selectedTargetIdx = 0;
    openPanel = null;
    mobileView = "detail";
  }

  function closeDetail() {
    greipr.stopLearn();
    greipr.selectedMappingIdx = null;
    draft = null;
    draftIndex = null;
    draftIsNew = false;
    draftDirty = false;
    renameOpen = false;
    openPanel = null;
    lastLoadedCoreKey = "";
    mobileView = "list";
  }

  function cancelDraft() {
    const wasNew = draftIsNew;
    greipr.stopLearn();
    draftDirty = false;
    draftIsNew = false;
    renameOpen = false;
    if (
      greipr.selectedMappingIdx !== null &&
      mappings[greipr.selectedMappingIdx]
    ) {
      loadDraftFromMapping(greipr.selectedMappingIdx);
      if (wasNew) mobileView = "list";
    } else {
      greipr.selectedMappingIdx = null;
      draft = null;
      draftIndex = null;
      openPanel = null;
      lastLoadedCoreKey = "";
      mobileView = "list";
    }
    greipr.showToast(
      wasNew ? "New mapping cancelled" : "Changes reverted",
      "info",
    );
  }

  function targetStateKey(t: MappingTarget | null): string | null {
    if (!t || t.track === "" || t.track === "sys" || !t.parameter_id)
      return null;
    if (t.track === "fx") return `FX:${t.parameter_id}`;
    if (t.track === "auto") return `AUTO:${t.parameter_id}`;
    if (t.track === "current") return `CUR:${t.parameter_id}`;
    return `${t.track}:${t.parameter_id}`;
  }

  function saveDraft() {
    if (!draft) return;
    const src = draft.source;
    const gateType = canonicalGateType(src.gate_type ?? "none");
    if (src.type !== "none" && src.type !== "note" && src.port === 1 &&
      (src.type !== "cc" || !catalog?.p01_source_ccs.includes(src.number))) {
      greipr.showToast("Select an allowed P01 CC", "warn");
      return;
    }
    if (src.type !== "none" && (src.gate_port ?? src.port) === 1 &&
      gateType !== "none" && gateType !== "timeout" && gateType !== "note" &&
      (!p01GateTypeOptions.some((o) => o.value === gateType) ||
        !catalog?.p01_source_ccs.includes(src.gate_number ?? -1))) {
      greipr.showToast("Select an allowed P01 Gate CC", "warn");
      return;
    }
    const validTargets = draft.targets.filter(
      (t) => t.track !== "" && t.parameter_id !== "",
    );
    if (validTargets.length === 0) {
      greipr.showToast("Pick or Learn a Target first", "warn");
      return;
    }
    const toSave: Mapping = {
      ...draft,
      name: draft.name.trim().toUpperCase(),
      targets: validTargets,
    };
    greipr.stopLearn();
    if (draftIsNew || draftIndex === null) {
      greipr.addMapping(toSave);
      draftIsNew = false;
      draftDirty = false;
      const newIdx = (greipr.snapshot?.mappings.length ?? 1) - 1;
      draftIndex = newIdx;
      greipr.selectedMappingIdx = newIdx;
      loadDraftFromMapping(newIdx);
      greipr.showToast("Mapping created", "ok");
    } else {
      greipr.replaceMapping(draftIndex, toSave);
      draftDirty = false;
      loadDraftFromMapping(draftIndex, true);
      greipr.showToast("Mapping saved", "ok");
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
    if (!catalog || !activeTarget || activeTarget.track === "sys") return null;
    for (const sec of catalog.dt2_sections) {
      const found = sec.params.find((p) => p.id === activeTarget.parameter_id);
      if (found) return found;
    }
    return null;
  });

  const activeMetaDef = $derived.by(() => {
    if (!catalog || !activeTarget || activeTarget.track !== "sys") return null;
    return (
      catalog.meta_actions.find((a) => a.id === activeTarget.parameter_id) ??
      null
    );
  });

  const isRelSource = $derived(
    Boolean(draft?.source.type === "cc" && draft?.source.enc_fmt),
  );
  const hasGate = $derived(
    Boolean(draft?.source.gate_type && draft.source.gate_type !== "none"),
  );

  // Source UI type combines `type` + `enc_fmt` (mirroring norns SRC -> TYPE)
  function getUiSourceType(src: MappingSource): string {
    if (src.type === "cc" && src.enc_fmt) {
      if (src.enc_fmt === "twos-complement" || src.enc_fmt === "relative-1")
        return "2cm";
      if (src.enc_fmt === "binary-offset") return "bof";
      if (src.enc_fmt === "sign-magnitude") return "smg";
    }
    return src.type;
  }

  function setWatchOnly(watch: boolean) {
    if (!draft) return;
    if (watch && draft.source.type !== "none") {
      savedMidiSource = JSON.parse(
        JSON.stringify(draft.source),
      ) as MappingSource;
      greipr.stopLearn();
      touchDraft((d) => {
        d.source = {
          port: null,
          type: "none",
          enc_fmt: null,
          channel: 1,
          number: 0,
          gate_type: "none",
          gate_timeout_ms: 0,
        };
        d.snap_include = true;
      });
      if (
        openPanel === "value" ||
        openPanel === "gate" ||
        openPanel === "shaping"
      ) {
        openPanel = null;
      }
    } else if (!watch && draft.source.type === "none") {
      touchDraft((d) => {
        if (savedMidiSource && savedMidiSource.type !== "none") {
          d.source = JSON.parse(
            JSON.stringify(savedMidiSource),
          ) as MappingSource;
        } else {
          d.source = {
            port: 2,
            type: "cc",
            enc_fmt: null,
            channel: 1,
            number: 0,
            gate_type: "none",
            gate_timeout_ms: 0,
          };
        }
        for (const t of d.targets) {
          if (t.track === "sys" || t.track === "") continue;
          const allowed = validModesFor(d.source, t);
          if (!allowed.includes(t.mode)) {
            t.mode = allowed[0];
          }
        }
      });
    }
  }

  function setUiSourceType(val: string) {
    touchDraft((d) => {
      if (val === "2cm") {
        d.source.type = "cc";
        d.source.enc_fmt = "twos-complement";
      } else if (val === "bof") {
        d.source.type = "cc";
        d.source.enc_fmt = "binary-offset";
      } else if (val === "smg") {
        d.source.type = "cc";
        d.source.enc_fmt = "sign-magnitude";
      } else {
        d.source.type = val as SourceType;
        d.source.enc_fmt = null;
      }
      if (d.source.port === 1 && d.source.type === "cc" &&
        catalog && !catalog.p01_source_ccs.includes(d.source.number)) {
        d.source.number = catalog.p01_default_cc;
      }
      // Reconcile target modes to valid subset
      for (const t of d.targets) {
        if (t.track === "sys") continue;
        const allowed = validModesFor(d.source, t);
        if (!allowed.includes(t.mode)) {
          t.mode = allowed[0];
        }
      }
    });
  }

  function setSourcePort(port: number) {
    touchDraft((d) => {
      const src = d.source;
      src.port = port;
      if (port !== 1 || !catalog || src.type === "none") return;
      if (src.type !== "cc" && src.type !== "note") {
        src.type = "cc";
        src.enc_fmt = null;
      }
      if (src.type === "cc" && !catalog.p01_source_ccs.includes(src.number)) src.number = catalog.p01_default_cc;
      if (src.gate_port == null && src.gate_type && src.gate_type !== "none" && src.gate_type !== "timeout" && src.gate_type !== "note") {
        if (!p01GateTypeOptions.some((o) => o.value === src.gate_type)) src.gate_type = "cc";
        if (!catalog.p01_source_ccs.includes(src.gate_number ?? -1)) {
          src.gate_number = src.number === catalog.p01_default_cc ? catalog.p01_source_ccs[0] : catalog.p01_default_cc;
        }
      }
    });
  }

  function validModesFor(
    src: MappingSource,
    target: MappingTarget,
  ): MappingMode[] {
    if (target.track === "sys") {
      const mdef = catalog?.meta_actions.find(
        (a) => a.id === target.parameter_id,
      );
      return mdef?.modes ?? ["trigger"];
    }
    if (src.type === "none") return ["absolute"];
    if (src.type === "cc" && src.enc_fmt)
      return ["absolute", "toggle", "nudge"];
    if (src.type === "note")
      return ["toggle", "set", "nudge", "glide", "absolute"];
    return ["pickup", "absolute", "scale", "glide", "toggle", "set", "nudge"];
  }

  function modeLabel(mode: MappingMode, src: MappingSource): string {
    if (mode === "absolute") {
      if (src.type === "note") return "VEL";
      if (src.type === "cc" && src.enc_fmt) return "REL";
      return "ABS";
    }
    const map: Record<string, string> = {
      pickup: "PCK",
      scale: "SCL",
      glide: "GLD",
      toggle: "TOG",
      set: "SET",
      nudge: "NDG",
      trigger: "TRG",
    };
    return map[mode] ?? mode.toUpperCase();
  }

  function handleBulkWatchCapture(cap: LearnCapture) {
    if (!cap.parameter_id || cap.track === undefined || cap.track === "") return;
    const p = paramById.get(cap.parameter_id);
    const target: MappingTarget = {
      ...createEmptyTarget("absolute"),
      track: cap.track,
      parameter_id: cap.parameter_id,
      min: p?.min ?? 0,
      max: p?.max ?? 127,
    };
    const key = targetStateKey(target);
    if (!key || bulkWatchSeenKeys.has(key)) return;
    bulkWatchSeenKeys.add(key);

    const shortLabel = formatDestLabelShort(target);
    const currentMappings = greipr.snapshot?.mappings ?? [];
    const alreadyMapped = currentMappings.some(
      (m) =>
        (m.enabled || m.source.type === "none") &&
        m.targets.some((t) => targetStateKey(t) === key),
    );
    if (alreadyMapped) {
      greipr.showToast(`Already mapped: ${shortLabel}`, "info", 1600);
      return;
    }

    const spec: Partial<Mapping> = {
      name: "",
      enabled: true,
      snap_include: true,
      source: {
        port: null,
        type: "none",
        enc_fmt: null,
        channel: 1,
        number: 0,
        gate_type: "none",
        gate_timeout_ms: 0,
      },
      targets: [target],
    };

    const res = greipr.addMapping(spec);
    if (res) {
      bulkWatchAddedCount += 1;
      bulkWatchLastLabel = shortLabel;
      greipr.showToast(`+ WATCH: ${shortLabel}`, "ok", 1800);
      const newIdx = (greipr.snapshot?.mappings.length ?? 1) - 1;
      requestAnimationFrame(() => {
        const row = listBodyEl?.querySelector<HTMLElement>(
          `[data-map-index="${newIdx}"]`,
        );
        row?.scrollIntoView({ block: "nearest", behavior: "smooth" });
      });
    }
  }

  function toggleBulkWatch() {
    if (bulkWatchActive) {
      const added = bulkWatchAddedCount;
      greipr.stopLearn();
      greipr.showToast(
        added > 0
          ? `Watch learn stopped (+${added} added)`
          : "Watch learn stopped",
        added > 0 ? "ok" : "info",
        2000,
      );
      return;
    }
    if (draftDirty) {
      greipr.showToast("Save or Cancel current draft first", "warn");
      return;
    }
    if (selectMode) exitSelectMode();
    bulkWatchSeenKeys.clear();
    bulkWatchAddedCount = 0;
    bulkWatchLastLabel = null;
    greipr.startLearn("watch_bulk", handleBulkWatchCapture);
    if (snap?.dt2_connected) {
      greipr.showToast(
        "WATCH LEARN ON — turn knobs on Digitakt II",
        "info",
        2600,
      );
    } else {
      greipr.showToast(
        "WATCH LEARN ON — connect Digitakt II & turn knobs",
        "warn",
        3000,
      );
    }
  }

  // Learn handlers
  function toggleLearn(which: "src" | "gate" | "dst") {
    if (learn?.active && learn.mode === which) {
      greipr.stopLearn();
      return;
    }
    greipr.startLearn(which, (cap: LearnCapture) => {
      if (which === "src") {
        touchDraft((d) => {
          d.source.port = cap.port ?? d.source.port;
          d.source.type = cap.type ?? "cc";
          d.source.enc_fmt = (cap.enc_fmt as EncFmt) ?? null;
          d.source.channel = cap.channel ?? 1;
          d.source.number = cap.number ?? 0;
          if (cap.gate_type) {
            d.source.gate_type = cap.gate_type;
            d.source.gate_channel = cap.gate_channel ?? cap.channel ?? 1;
            d.source.gate_number = cap.gate_number ?? 0;
            openPanel = "gate";
            for (const t of d.targets) {
              if (t.track !== "sys") t.mode = "scale";
            }
          } else if (cap.type === "note") {
            for (const t of d.targets) {
              if (t.track !== "sys") t.mode = "toggle";
            }
          } else if (cap.enc_fmt) {
            for (const t of d.targets) {
              if (t.track !== "sys") t.mode = "absolute";
            }
          }
        });
        const tag = cap.gate_type
          ? "PAIRED POS+GATE"
          : cap.enc_fmt
            ? `SRC: ${cap.enc_fmt.toUpperCase()}`
            : `SRC LEARNED (CH${cap.channel} #${cap.number})`;
        greipr.showToast(tag, "ok");
      } else if (which === "gate") {
        touchDraft((d) => {
          const gtype: GateType =
            cap.type === "cc" && cap.enc_fmt === "twos-complement"
              ? "2cm"
              : cap.type === "cc" && cap.enc_fmt === "binary-offset"
                ? "bof"
                : cap.type === "cc" && cap.enc_fmt === "sign-magnitude"
                  ? "smg"
                  : ((cap.type ?? "cc") as GateType);
          d.source.gate_type = canonicalGateType(gtype);
          d.source.gate_port = cap.port ?? null;
          d.source.gate_channel = cap.channel ?? 1;
          d.source.gate_number = cap.number ?? 0;
          openPanel = "gate";
        });
        greipr.showToast(
          `GATE LEARNED (CH${cap.channel} #${cap.number})`,
          "ok",
        );
      } else if (which === "dst" && cap.parameter_id) {
        touchDraft((d) => {
          const t = d.targets[selectedTargetIdx];
          if (!t) return;
          t.track = cap.track ?? 1;
          t.parameter_id = cap.parameter_id!;
          syncTargetDomain(t);
        });
        greipr.showToast(`DST: ${cap.track} ${cap.parameter_id}`, "ok");
      }
    });
  }

  function syncTargetDomain(t: MappingTarget) {
    if (!catalog) return;
    const descending = t.mode === "nudge" && t.min > t.max;
    if (t.track === "sys") {
      const m =
        catalog.meta_actions.find((a) => a.id === t.parameter_id) ??
        catalog.meta_actions[0];
      if (m) {
        t.parameter_id = m.id;
        t.mode = m.default_mode;
        t.meta_arg = m.default_arg;
        t.meta_arg2 = m.default_arg2;
        if (m.id === "meta.snap_slot") {
          t.min = descending ? 4 : 1;
          t.max = descending ? 1 : 4;
          clampNudgeValues(t, 1, 4);
        }
        else delete t.nudge_values;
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
    t.min = descending ? p.max : p.min;
    t.max = descending ? p.min : p.max;
    const precision = p.nrpn_tx_steps ?? 1;
    clampNudgeValues(t, p.min, p.max + 1 - 1 / precision, precision);
  }

  function clampNudgeValues(target: MappingTarget, min: number, max: number, precision = 1) {
    if (target.nudge_values) {
      target.nudge_values = target.nudge_values.map(
        (value) => Math.max(min, Math.min(max, Math.round(value * precision) / precision)),
      );
    }
  }

  function setNudgeValues(values: number[] | undefined) {
    touchDraft((d) => {
      const target = d.targets[selectedTargetIdx];
      if (values && !target.nudge_values) {
        target.range_rel = false;
      } else if (!values && target.nudge_values) {
        target.min ??= target.track === "sys" ? 1 : (activeParamDef?.min ?? 0);
        target.max ??= target.track === "sys" ? 4 : (activeParamDef?.max ?? 127);
      }
      target.nudge_values = values;
    });
  }

  function addDest() {
    touchDraft((d) => {
      const defMode: MappingMode =
        d.source.type === "note"
          ? "toggle"
          : d.source.type === "cc" && d.source.enc_fmt
            ? "absolute"
            : "pickup";
      d.targets.push(createEmptyTarget(defMode));
      destSlideDir = "left";
      destSlideKey += 1;
      selectedTargetIdx = d.targets.length - 1;
    });
  }

  function removeDest(idx: number) {
    if (!draft || draft.targets.length <= 1) return;
    touchDraft((d) => {
      d.targets.splice(idx, 1);
      destSlideDir = "right";
      destSlideKey += 1;
      selectedTargetIdx = Math.max(
        0,
        Math.min(selectedTargetIdx, d.targets.length - 1),
      );
    });
  }

  function stepDestTo(nextIdx: number) {
    if (!draft) return;
    const clamped = Math.max(0, Math.min(draft.targets.length - 1, nextIdx));
    if (clamped === selectedTargetIdx) return;
    destSlideDir = clamped > selectedTargetIdx ? "left" : "right";
    destSlideKey += 1;
    selectedTargetIdx = clamped;
  }

  function trackCodeFor(trk: TrackRef): string {
    if (trk === "fx") return "GFX";
    if (trk === "current") return "CUR";
    if (trk === "auto") return "AUT";
    if (trk === "sys") return "SYS";
    const n = Number(trk);
    const lbls = catalog?.device?.track_labels;
    if (Number.isFinite(n) && n >= 1 && lbls && lbls[n - 1]) return lbls[n - 1];
    return `T${pad2(n)}`;
  }

  function trackLabelFor(trk: TrackRef): string {
    if (trk === "fx") return "Global FX";
    if (trk === "current") return "Active Track";
    if (trk === "auto") return "Auto Ch";
    if (trk === "sys") return "System";
    const n = Number(trk);
    const lbls = catalog?.device?.track_long_labels;
    if (Number.isFinite(n) && n >= 1 && lbls && lbls[n - 1]) return lbls[n - 1];
    return `Track ${trk}`;
  }

  function isMidiTrackNum(trk: TrackRef): boolean {
    const n = Number(trk);
    const audioTracks = catalog?.device?.audio_tracks ?? 16;
    return Number.isFinite(n) && n > audioTracks;
  }

  function sectionsForTrack(trk: TrackRef) {
    if (!catalog) return [];
    if (trk === "fx") return catalog.dt2_sections.filter((s) => s.is_fx);
    if (trk === "auto" || trk === "current") {
      return catalog.dt2_sections.filter((s) => !s.is_fx);
    }
    if (isMidiTrackNum(trk)) {
      return catalog.dt2_sections.filter(
        (s) => !s.is_fx && (s.track_kind === "midi" || s.track_kind === "both"),
      );
    }
    return catalog.dt2_sections.filter((s) => !s.is_fx && s.track_kind !== "midi");
  }

  function paramsForSectionAndTrack(sec: { params: Dt2ParamDef[] }, trk: TrackRef) {
    if (trk === "fx" || trk === "auto" || trk === "current" || trk === "sys" || trk === "") {
      return sec.params;
    }
    if (isMidiTrackNum(trk)) {
      return sec.params.filter((p) => p.track_kind === "midi" || p.track_kind === "both");
    }
    return sec.params.filter((p) => p.track_kind !== "midi");
  }

  function formatDestLabelShort(t: MappingTarget): string {
    if (!t.track || !t.parameter_id) return "UNASSIGNED";
    if (t.track === "sys") {
      const ma = catalog?.meta_actions.find((a) => a.id === t.parameter_id);
      return `SYS:${shortParamCode(t.parameter_id, ma?.short)}`;
    }
    const trk = trackCodeFor(t.track);
    const p = paramById.get(t.parameter_id);
    const sec = shortSectionCode(p?.section);
    const par = shortParamCode(t.parameter_id, p?.short);
    return `${trk}:${sec}:${par}`;
  }

  function formatDestLabelFull(t: MappingTarget): string {
    if (!t.track || !t.parameter_id) return "Unassigned";
    if (t.track === "sys") {
      const ma = catalog?.meta_actions.find((a) => a.id === t.parameter_id);
      return `SYS — ${fullParamLabel(t.parameter_id, ma?.label)}`;
    }
    const trk = trackLabelFor(t.track);
    const p = paramById.get(t.parameter_id);
    return p
      ? `${trk} — ${fullSectionLabel(p.section)}: ${fullParamLabel(p.id, p.label)}`
      : `${trk} — ${t.parameter_id}`;
  }

  function openDestPicker() {
    if (!draft) return;
    const options: SelectOption[] = draft.targets.map((t, idx) => ({
      value: String(idx),
      code: pad2(idx + 1),
      label: formatDestLabelFull(t),
    }));
    greipr.openSelect({
      title: "TARGETS",
      value: String(selectedTargetIdx),
      options,
      onSelect: (val) => {
        const nextIdx = Number(val);
        if (
          !Number.isNaN(nextIdx) &&
          nextIdx >= 0 &&
          nextIdx < (draft?.targets.length ?? 0)
        ) {
          stepDestTo(nextIdx);
        }
      },
    });
  }

  let destSwipeActive = false;
  let destSwipeStartX = 0;
  let destSwipePointerId = -1;
  let suppressDestClick = false;

  function onDestPointerDown(e: PointerEvent) {
    destSwipeActive = true;
    suppressDestClick = false;
    destSwipeStartX = e.clientX;
    destSwipePointerId = e.pointerId;
    (e.currentTarget as HTMLElement).setPointerCapture(e.pointerId);
  }

  function onDestPointerMove(e: PointerEvent) {
    if (!destSwipeActive || e.pointerId !== destSwipePointerId) return;
    if (!draft || draft.targets.length <= 1) return;
    const dx = e.clientX - destSwipeStartX;
    if (Math.abs(dx) >= 34) {
      suppressDestClick = true;
      destSwipeStartX = e.clientX;
      stepDestTo(selectedTargetIdx + (dx < 0 ? 1 : -1));
    }
  }

  function onDestPointerEnd(e: PointerEvent) {
    if (!destSwipeActive || e.pointerId !== destSwipePointerId) return;
    destSwipeActive = false;
    destSwipePointerId = -1;
  }

  function onDestCenterClick() {
    if (suppressDestClick) {
      suppressDestClick = false;
      return;
    }
    openDestPicker();
  }

  function onTrackChange(newTrackStr: string) {
    touchDraft((d) => {
      const t = d.targets[selectedTargetIdx];
      if (!t || !catalog) return;
      if (!newTrackStr) {
        t.track = "";
        t.parameter_id = "";
        return;
      }
      const newTrack: TrackRef =
        newTrackStr === "fx" ||
        newTrackStr === "auto" ||
        newTrackStr === "current" ||
        newTrackStr === "sys"
          ? newTrackStr
          : Number(newTrackStr);
      const wasFx = t.track === "fx";
      const wasSys = t.track === "sys";
      const wasEmpty = t.track === "" || !t.parameter_id;
      t.track = newTrack;
      if (newTrack === "sys") {
        t.parameter_id = catalog.meta_actions[0]?.id ?? "meta.snap_load";
        syncTargetDomain(t);
      } else if (newTrack === "fx" && (!wasFx || wasEmpty)) {
        const fxSec = catalog.dt2_sections.find((s) => s.is_fx);
        if (fxSec?.params[0]) {
          t.parameter_id = fxSec.params[0].id;
          syncTargetDomain(t);
        }
      } else if (newTrack !== "fx") {
        const secs = sectionsForTrack(newTrack);
        const curAllowed = secs.some((s) =>
          paramsForSectionAndTrack(s, newTrack).some((p) => p.id === t.parameter_id),
        );
        if (wasFx || wasSys || wasEmpty || !curAllowed) {
          t.parameter_id = isMidiTrackNum(newTrack)
            ? (catalog.dt2_sections
                .find((s) => s.id === "MIDI CC")
                ?.params[0]?.id ?? "lfo1.speed")
            : "filter.frequency";
          t.mode = validModesFor(d.source, t)[0];
          syncTargetDomain(t);
        }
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

  // ---------------------------------------------------------------------------
  // Chip Filter Helpers & Card Formatters (matches schematic layout)
  // ---------------------------------------------------------------------------

  const paramById = $derived.by(() => {
    const map = new Map<string, Dt2ParamDef>();
    if (!catalog) return map;
    for (const sec of catalog.dt2_sections) {
      for (const p of sec.params) map.set(p.id, p);
    }
    return map;
  });

  function pad2(n: number): string {
    return String(Math.max(0, Math.floor(n))).padStart(2, "0");
  }

  function formatCardSource(src: MappingSource): string {
    if (src.type === "none") return "WTC";
    const pfx = src.port ? `P${pad2(src.port)}:` : "PXX:";
    if (src.type === "cc") {
      if (src.enc_fmt === "twos-complement" || src.enc_fmt === "relative-1") {
        return `${pfx}2CM${pad2(src.number)}`;
      }
      if (src.enc_fmt === "binary-offset")
        return `${pfx}BOF${pad2(src.number)}`;
      if (src.enc_fmt === "sign-magnitude")
        return `${pfx}SMG${pad2(src.number)}`;
      return `${pfx}CC${pad2(src.number)}`;
    }
    if (src.type === "note") return `${pfx}NT${pad2(src.number)}`;
    if (src.type === "nrpn") return `${pfx}NR${src.number}`;
    if (src.type === "pitchbend") return `${pfx}PB`;
    if (src.type === "channel-pressure") return `${pfx}CAT`;
    if (src.type === "poly-pressure") return `${pfx}PAT${pad2(src.number)}`;
    return `${pfx}${String(src.type).toUpperCase()}`;
  }

  function formatCardGate(src: MappingSource): string | null {
    if (src.type === "none") return null;
    const gt = src.gate_type;
    if (!gt || gt === "none") return null;
    if (gt === "timeout") return "+TMO";
    if (gt === "pitchbend") return "+PB";
    if (gt === "channel-pressure") return "+CAT";
    const num = pad2(src.gate_number ?? 0);
    if (gt === "note") return `+NT${num}`;
    if (gt === "cc") return `+CC${num}`;
    if (gt === "2cm" || gt === "cc:2cm") return `+2CM${num}`;
    if (gt === "bof" || gt === "cc:bof") return `+BOF${num}`;
    if (gt === "smg" || gt === "cc:smg") return `+SMG${num}`;
    if (gt === "poly-pressure") return `+PAT${num}`;
    return `+${String(gt).toUpperCase()}`;
  }

  function formatValueSummary(src: MappingSource): string {
    const port = src.port ? `P${pad2(src.port)}` : "PXX";
    const ch = `CH${pad2(src.channel || 1)}`;
    const uiType = getUiSourceType(src);
    const code =
      SOURCE_TYPE_OPTIONS.find((o) => o.value === uiType)?.code ??
      uiType.toUpperCase();
    if (src.type === "pitchbend" || src.type === "channel-pressure") {
      return `${port}:${ch}:${code}`;
    }
    const num =
      src.type === "nrpn"
        ? String(src.number || 0).padStart(5, "0")
        : String(src.number || 0).padStart(3, "0");
    return `${port}:${ch}:${code}:${num}`;
  }

  function formatGateSummary(src: MappingSource): string {
    const gt = canonicalGateType(src.gate_type ?? "none");
    if (gt === "none") return "NONE";
    const code =
      GATE_TYPE_OPTIONS.find((o) => o.value === gt)?.code ?? gt.toUpperCase();
    if (gt === "timeout") {
      const ms = String(src.gate_timeout_ms ?? 300).padStart(4, "0");
      return `${code}:${ms}MS`;
    }
    const ch = `CH${pad2(src.gate_channel ?? src.channel ?? 1)}`;
    if (gt === "pitchbend" || gt === "channel-pressure") {
      return `${ch}:${code}`;
    }
    const num = String(src.gate_number ?? 0).padStart(3, "0");
    return `${ch}:${code}:${num}`;
  }

  function canonicalGateType(gt: GateType): GateType {
    if (gt === "2cm" || gt === "bof" || gt === "smg") return `cc:${gt}`;
    return gt;
  }

  function setGateType(val: string) {
    const gt = val as GateType;
    touchDraft((d) => {
      d.source.gate_type = gt;
      if ((d.source.gate_port ?? d.source.port) === 1 && gt !== "none" && gt !== "timeout" && gt !== "note"
        && catalog && !catalog.p01_source_ccs.includes(d.source.gate_number ?? -1)) {
        d.source.gate_number = d.source.port === 1 && d.source.number === catalog.p01_default_cc
          ? catalog.p01_source_ccs[0] : catalog.p01_default_cc;
      }
      if (
        gt === "timeout" &&
        !(d.source.gate_timeout_ms && d.source.gate_timeout_ms > 0)
      ) {
        d.source.gate_timeout_ms = 300;
      }
    });
  }

  function formatCardTarget(t: MappingTarget): string {
    if (!t.track || !t.parameter_id) return "---";
    if (t.track === "sys") {
      const ma = catalog?.meta_actions.find((a) => a.id === t.parameter_id);
      return `SYS:${shortParamCode(t.parameter_id, ma?.short)}`;
    }
    const p = paramById.get(t.parameter_id);
    const secCode = shortSectionCode(p?.section);
    const parCode = shortParamCode(t.parameter_id, p?.short);
    const trkCode = trackCodeFor(t.track);
    return `${trkCode}:${secCode}:${parCode}`;
  }

  function toggleFilterChip(
    category: FilterCategory,
    value: string,
    label: string,
  ) {
    const id = `${category}:${value}`;
    const exists = activeFilters.some((f) => f.id === id);
    if (exists) {
      activeFilters = activeFilters.filter((f) => f.id !== id);
    } else {
      activeFilters = [...activeFilters, { id, category, value, label }];
    }
  }

  function removeFilterChip(id: string) {
    activeFilters = activeFilters.filter((f) => f.id !== id);
  }

  function clearFilters() {
    activeFilters = [];
    filterPickerOpen = false;
  }

  function hasFilter(category: FilterCategory, value: string): boolean {
    return activeFilters.some((f) => f.id === `${category}:${value}`);
  }

  const availablePortFilters = $derived.by(() => {
    const set = new Set<number>([1, 2, 3, 4]);
    for (const p of greipr.ports) {
      if (p.slot !== null) set.add(p.slot);
    }
    for (const m of mappings) {
      if (m.source.port) set.add(m.source.port);
    }
    return Array.from(set).sort((a, b) => a - b);
  });

  const availableCcNumbers = $derived.by(() => {
    const set = new Set<number>();
    for (const m of mappings) {
      if (m.source.type === "cc") set.add(m.source.number);
    }
    return Array.from(set).sort((a, b) => a - b);
  });

  const availableNoteNumbers = $derived.by(() => {
    const set = new Set<number>();
    for (const m of mappings) {
      if (m.source.type === "note") set.add(m.source.number);
    }
    return Array.from(set).sort((a, b) => a - b);
  });

  const TRACK_FILTER_OPTIONS: Array<[string, string]> = [
    ...Array.from(
      { length: 16 },
      (_, i) => [`T${i + 1}`, `T${i + 1}`] as [string, string],
    ),
    ["CUR", "CUR"],
    ["AUT", "AUT"],
    ["GFX", "GFX"],
    ["DLY", "DLY"],
    ["REV", "REV"],
    ["CHR", "CHR"],
    ["MIX", "MIX"],
    ["SYS", "SYS"],
  ];

  const AFTRTCH_FILTER_OPTIONS: Array<[string, string]> = [
    ["CAT", "CAT"],
    ["PAT", "PAT"],
    ["PB", "PB"],
    ["REL", "REL"],
    ["GATE", "GATE"],
    ["MACRO", "MACRO"],
  ];

  function matchesFilter(m: Mapping, f: FilterChip): boolean {
    if (f.category === "port") {
      return String(m.source.port ?? "") === f.value;
    }
    if (f.category === "cc") {
      return m.source.type === "cc" && String(m.source.number) === f.value;
    }
    if (f.category === "note") {
      return m.source.type === "note" && String(m.source.number) === f.value;
    }
    if (f.category === "tracks") {
      if (f.value === "CUR")
        return m.targets.some((t) => t.track === "current");
      if (f.value === "AUT") return m.targets.some((t) => t.track === "auto");
      if (f.value === "GFX") return m.targets.some((t) => t.track === "fx");
      if (f.value === "SYS") return m.targets.some((t) => t.track === "sys");
      if (["DLY", "REV", "CHR", "MIX"].includes(f.value)) {
        return m.targets.some((t) => {
          const p = paramById.get(t.parameter_id);
          return p ? shortSectionCode(p.section) === f.value : false;
        });
      }
      if (f.value.startsWith("T")) {
        const num = Number(f.value.slice(1));
        return m.targets.some((t) => t.track === num);
      }
      return false;
    }
    if (f.category === "aftrtch") {
      if (f.value === "CAT") return m.source.type === "channel-pressure";
      if (f.value === "PAT") return m.source.type === "poly-pressure";
      if (f.value === "PB") return m.source.type === "pitchbend";
      if (f.value === "REL")
        return m.source.type === "cc" && Boolean(m.source.enc_fmt);
      if (f.value === "GATE")
        return Boolean(m.source.gate_type && m.source.gate_type !== "none");
      if (f.value === "MACRO") return m.targets.length > 1;
      return false;
    }
    return true;
  }

  const filteredMappings = $derived.by(() => {
    if (activeFilters.length === 0) {
      return mappings.map((m, index) => ({ m, index }));
    }
    // Group by category: OR within same category, AND across different categories
    const byCat = new Map<FilterCategory, FilterChip[]>();
    for (const f of activeFilters) {
      const arr = byCat.get(f.category) ?? [];
      arr.push(f);
      byCat.set(f.category, arr);
    }
    return mappings
      .map((m, index) => ({ m, index }))
      .filter(({ m }) => {
        for (const group of byCat.values()) {
          if (!group.some((f) => matchesFilter(m, f))) return false;
        }
        return true;
      });
  });

  // Multi-select helpers (always scoped to currently filtered visible mappings)
  const showDraftRow = $derived(
    isSplitView && !selectMode && draftIsNew && draft !== null,
  );

  $effect(() => {
    const split = isSplitView;
    const isNew = showDraftRow;
    const activeIdx = draftIndex;
    const container = listBodyEl;
    if (!split || !container) return;
    if (!isNew && activeIdx === null) return;
    const raf = requestAnimationFrame(() => {
      const target = isNew
        ? container.querySelector<HTMLElement>('[data-draft-row="true"]')
        : container.querySelector<HTMLElement>(
            `[data-map-index="${activeIdx}"]`,
          );
      target?.scrollIntoView({ block: "nearest", behavior: "smooth" });
    });
    return () => cancelAnimationFrame(raf);
  });

  const selectedVisibleItems = $derived(
    filteredMappings.filter(({ m }) => selectedIds.includes(m.id)),
  );
  const allVisibleSelected = $derived(
    filteredMappings.length > 0 &&
      selectedVisibleItems.length === filteredMappings.length,
  );
  const selectedHaveDisabled = $derived(
    selectedVisibleItems.some(({ m }) => !m.enabled),
  );

  function enterSelectMode() {
    if (bulkWatchActive) greipr.stopLearn();
    cancelRowHold();
    expandedMappingId = null;
    selectMode = true;
    selectedIds = [];
  }

  function exitSelectMode() {
    selectMode = false;
    selectedIds = [];
  }

  function toggleSelectId(id: number) {
    if (selectedIds.includes(id)) {
      selectedIds = selectedIds.filter((x) => x !== id);
    } else {
      selectedIds = [...selectedIds, id];
    }
  }

  function toggleSelectAllVisible() {
    const visibleIds = filteredMappings.map(({ m }) => m.id);
    if (allVisibleSelected) {
      selectedIds = selectedIds.filter((id) => !visibleIds.includes(id));
    } else {
      selectedIds = Array.from(new Set([...selectedIds, ...visibleIds]));
    }
  }

  function batchToggleEnabled() {
    const indices = selectedVisibleItems.map(({ index }) => index);
    if (indices.length === 0) return;
    greipr.setMappingsEnabled(indices, selectedHaveDisabled);
  }

  function batchDeleteSelected() {
    const indices = selectedVisibleItems.map(({ index }) => index);
    if (indices.length === 0) return;
    const count = indices.length;
    greipr.askConfirm({
      title: `DELETE ${count} MAPPING${count === 1 ? "" : "S"}?`,
      message: `Permanently delete ${count} selected mapping${count === 1 ? "" : "s"}?`,
      confirmLabel: "DELETE",
      danger: true,
      onConfirm: () => {
        greipr.deleteMappings(indices);
        exitSelectMode();
      },
    });
  }

  // Smart availability rules for DUP and FDBK mirroring in mapping subnav
  function toggleFollowMidi() {
    autoLocate = !autoLocate;
    greipr.showToast(
      autoLocate
        ? "Follow MIDI ON — selects touched control"
        : "Follow MIDI OFF",
      "info",
      1600,
    );
  }

  function handleRenameConfirm(val: string) {
    renameOpen = false;
    const next = val.trim().toUpperCase();
    const prev = (draft?.name || "").trim().toUpperCase();
    if (next === prev) return;
    touchDraft((d) => {
      d.name = next;
    });
  }

  // Single tap selects mapping; double-tap toggles enabled; hold (550ms) reveals CLONE | DEL strip
  const HOLD_MS = 550;
  const HOLD_VISUAL_DELAY_MS = 140;
  const MOVE_CANCEL_PX = 10;

  let expandedMappingId = $state<number | null>(null);
  let holdingMappingId = $state<number | null>(null);
  let holdProgress = $state(0);
  let holdRafId = 0;
  let holdStartAt = 0;
  let holdFired = false;

  let rowPointerId = -1;
  let rowPointerMappingId: number | null = null;
  let rowPointerStartX = 0;
  let rowPointerStartY = 0;
  let rowPointerMoved = false;

  let lastTapIdx = -1;
  let lastTapAt = 0;
  let pendingSelectTimer: ReturnType<typeof setTimeout> | null = null;

  function cancelRowHold() {
    if (holdRafId) {
      cancelAnimationFrame(holdRafId);
      holdRafId = 0;
    }
    holdingMappingId = null;
    holdProgress = 0;
  }

  function handleCardClick(index: number) {
    const m = mappings[index];
    if (!m) return;
    if (selectMode) {
      toggleSelectId(m.id);
      return;
    }
    if (expandedMappingId !== null && expandedMappingId !== m.id) {
      expandedMappingId = null;
    }
    const now = performance.now();
    const isSinglePane = isNarrowViewport && !isLandscape;
    if (lastTapIdx === index && now - lastTapAt < 320) {
      if (pendingSelectTimer) {
        clearTimeout(pendingSelectTimer);
        pendingSelectTimer = null;
      }
      lastTapIdx = -1;
      lastTapAt = 0;
      greipr.toggleMapping(index);
      return;
    }
    lastTapIdx = index;
    lastTapAt = now;
    if (isSinglePane) {
      if (pendingSelectTimer) clearTimeout(pendingSelectTimer);
      pendingSelectTimer = setTimeout(() => {
        pendingSelectTimer = null;
        expandedMappingId = null;
        selectMapping(index);
      }, 240);
    } else {
      expandedMappingId = null;
      selectMapping(index);
    }
  }

  function onRowPointerDown(e: PointerEvent, mId: number) {
    if (e.button !== 0 && e.pointerType === "mouse") return;
    cancelRowHold();
    rowPointerMappingId = mId;
    rowPointerId = e.pointerId;
    rowPointerStartX = e.clientX;
    rowPointerStartY = e.clientY;
    rowPointerMoved = false;
    holdFired = false;
    if (selectMode) return;
    holdingMappingId = mId;
    holdProgress = 0;
    holdStartAt = performance.now();

    const tick = () => {
      if (holdingMappingId !== mId || rowPointerMoved) return;
      const elapsed = performance.now() - holdStartAt;
      if (elapsed >= HOLD_MS) {
        holdFired = true;
        cancelRowHold();
        if (pendingSelectTimer) {
          clearTimeout(pendingSelectTimer);
          pendingSelectTimer = null;
        }
        lastTapIdx = -1;
        lastTapAt = 0;
        expandedMappingId = expandedMappingId === mId ? null : mId;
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

  function onRowPointerMove(e: PointerEvent, mId: number) {
    if (rowPointerMappingId !== mId || e.pointerId !== rowPointerId) return;
    if (
      !rowPointerMoved &&
      Math.hypot(e.clientX - rowPointerStartX, e.clientY - rowPointerStartY) >
        MOVE_CANCEL_PX
    ) {
      rowPointerMoved = true;
      cancelRowHold();
    }
  }

  function onRowPointerUp(e: PointerEvent, mId: number, index: number) {
    if (rowPointerMappingId !== mId || e.pointerId !== rowPointerId) return;
    const wasMoved = rowPointerMoved;
    const wasHold = holdFired;
    cancelRowHold();
    rowPointerMappingId = null;
    rowPointerId = -1;
    rowPointerMoved = false;

    if (wasHold || wasMoved) return;
    handleCardClick(index);
  }

  function onRowPointerCancel(mId: number) {
    if (rowPointerMappingId !== mId) return;
    cancelRowHold();
    rowPointerMappingId = null;
    rowPointerId = -1;
    rowPointerMoved = false;
  }

  function cloneMappingAt(index: number) {
    const src = mappings[index];
    if (!src) return;
    const copy = cloneMapping(src);
    const baseName = (copy.name || "").trim().toUpperCase();
    const spec: Partial<Mapping> = {
      name: baseName ? `${baseName} COPY` : "",
      enabled: copy.enabled,
      snap_include: copy.snap_include,
      source: copy.source,
      targets: copy.targets,
    };
    const res = greipr.addMapping(spec);
    if (res) {
      greipr.showToast(`Cloned: ${res.mapping.name || "MAPPING"}`, "ok");
    }
  }

  function requestDeleteMapping(index: number) {
    const m = mappings[index];
    if (!m) return;
    const label = m.name || `M${index + 1}`;
    greipr.askConfirm({
      title: "DELETE MAPPING?",
      message: `Permanently delete "${label}"?`,
      confirmLabel: "DELETE",
      danger: true,
      onConfirm: () => {
        if (draftIndex === index) {
          greipr.stopLearn();
          draftDirty = false;
          draftIsNew = false;
          draft = null;
          draftIndex = null;
          renameOpen = false;
          openPanel = null;
          lastLoadedCoreKey = "";
          mobileView = "list";
        } else if (draftIndex !== null && index < draftIndex) {
          draftIndex -= 1;
        }
        greipr.deleteMapping(index);
      },
    });
  }

  const SOURCE_TYPE_OPTIONS: SelectOption[] = [
    { value: "cc", code: "CCAB", label: "CC (Absolute)" },
    { value: "2cm", code: "2CMR", label: "2CM Relative (1 / 127)" },
    { value: "bof", code: "BOFR", label: "BOF Relative (65 / 63)" },
    { value: "smg", code: "SMGR", label: "SMG Relative (1 / 65)" },
    { value: "note", code: "NOTE", label: "Note" },
    { value: "nrpn", code: "NRPN", label: "NRPN (14-bit)" },
    { value: "pitchbend", code: "BEND", label: "Pitch Bend" },
    {
      value: "channel-pressure",
      code: "CHAF",
      label: "Channel Aftertouch (CAT)",
    },
    {
      value: "poly-pressure",
      code: "PLAF",
      label: "Polyphonic Aftertouch (PAT)",
    },
  ];

  const GATE_TYPE_OPTIONS: SelectOption[] = [
    { value: "none", code: "NONE", label: "None (Off)" },
    { value: "timeout", code: "TMO", label: "Activity Timeout" },
    { value: "cc", code: "CCAB", label: "CC (Absolute)" },
    { value: "note", code: "NOTE", label: "Note" },
    { value: "cc:2cm", code: "2CMR", label: "2CM Relative (1 / 127)" },
    { value: "cc:bof", code: "BOFR", label: "BOF Relative (65 / 63)" },
    { value: "cc:smg", code: "SMGR", label: "SMG Relative (1 / 65)" },
    { value: "pitchbend", code: "BEND", label: "Pitch Bend" },
    {
      value: "channel-pressure",
      code: "CHAF",
      label: "Channel Aftertouch (CAT)",
    },
    {
      value: "poly-pressure",
      code: "PLAF",
      label: "Polyphonic Aftertouch (PAT)",
    },
  ];

  const p01GateTypeOptions = GATE_TYPE_OPTIONS
    .filter((o) => ["none", "timeout", "cc", "cc:2cm", "cc:bof", "cc:smg", "note"].includes(o.value));
  const p01CcOptions = $derived((catalog?.p01_source_ccs ?? []).map((cc) => ({
    value: String(cc), code: pad2(cc), label: `CC ${cc}`,
  })));

  const DEST_TRACK_OPTIONS = $derived.by<SelectOption[]>(() => {
    const total = catalog?.device?.total_tracks ?? 16;
    const codes = catalog?.device?.track_labels;
    const labels = catalog?.device?.track_long_labels;
    return [
      { value: "", code: "----", label: "Unassigned (Select or LEARN DST)" },
      { value: "current", code: "CUR", label: "Active Track (Current)" },
      { value: "auto", code: "AUT", label: "Auto Channel" },
      { value: "fx", code: "GFX", label: "Global FX Channel" },
      { value: "sys", code: "SYS", label: "System Meta Action" },
      ...Array.from({ length: total }, (_, i) => ({
        value: String(i + 1),
        code: codes?.[i] ?? `T${pad2(i + 1)}`,
        label: labels?.[i] ?? `Track ${i + 1}`,
      })),
    ];
  });

  const MODE_FULL_LABELS: Record<string, string> = {
    pickup: "Pickup (Soft Takeover)",
    absolute: "Absolute (Direct)",
    scale: "Scale (Proportional)",
    glide: "Glide (Beat Ramp)",
    toggle: "Toggle (Min / Max)",
    set: "Set (Jump to Value)",
    nudge: "Nudge (Step +/-)",
    trigger: "Trigger (Fire Action)",
  };

  const CURVE_OPTIONS: SelectOption[] = [
    { value: "linear", code: "LIN", label: "Linear" },
    { value: "exponential", code: "EXP", label: "Exponential" },
    { value: "logarithmic", code: "LOG", label: "Logarithmic" },
  ];

  const RELEASE_OPTIONS: SelectOption[] = [
    { value: "stay", code: "STAY", label: "Stay at Target" },
    { value: "back", code: "BACK", label: "Return to Previous" },
  ];

  const META_LOAD_SLOT_OPTIONS: SelectOption[] = [
    { value: "cur", code: "CUR", label: "Current Slot" },
    { value: "0", code: "LS", label: "LS (Last Sync)" },
    { value: "1", code: "S01", label: "Slot 1" },
    { value: "2", code: "S02", label: "Slot 2" },
    { value: "3", code: "S03", label: "Slot 3" },
    { value: "4", code: "S04", label: "Slot 4" },
  ];

  const META_SAVE_SLOT_OPTIONS: SelectOption[] = [
    { value: "cur", code: "CUR", label: "Current Slot" },
    { value: "1", code: "S01", label: "Slot 1" },
    { value: "2", code: "S02", label: "Slot 2" },
    { value: "3", code: "S03", label: "Slot 3" },
    { value: "4", code: "S04", label: "Slot 4" },
  ];

  const META_SELECT_SLOT_OPTIONS: SelectOption[] = [
    { value: "1", code: "S01", label: "Slot 1" },
    { value: "2", code: "S02", label: "Slot 2" },
    { value: "3", code: "S03", label: "Slot 3" },
    { value: "4", code: "S04", label: "Slot 4" },
  ];

  const META_ARM_OPTIONS: SelectOption[] = [
    { value: "arm", code: "ARM", label: "Arm Output" },
    { value: "safe", code: "SAFE", label: "Safe Mode (Mute)" },
  ];

  const META_SYNC_OPTIONS: SelectOption[] = [
    { value: "cur", code: "CUR", label: "Current Setting" },
    { value: "smart", code: "SMRT", label: "Smart Sync" },
    { value: "active", code: "ACTV", label: "Active Track" },
    { value: "full", code: "FULL", label: "Full Sync" },
  ];

  const sourcePortOptions = $derived.by<SelectOption[]>(() => {
    const opts: SelectOption[] = [];
    for (let slot = 1; slot <= 16; slot += 1) {
      const current = greipr.ports.find((p) => p.slot === slot);
      opts.push({
        value: String(slot),
        code: `P${pad2(slot)}`,
        label: current?.name ?? "Empty port",
      });
    }
    return opts;
  });

  const eligibleSections = $derived.by(() => {
    if (!catalog || !activeTarget) return [];
    return sectionsForTrack(activeTarget.track);
  });

  const activeSectionDef = $derived.by(() => {
    if (
      !activeTarget ||
      activeTarget.track === "" ||
      activeTarget.track === "sys"
    )
      return null;
    if (eligibleSections.length === 0) return null;
    return (
      eligibleSections.find((s) =>
        s.params.some((p) => p.id === activeTarget.parameter_id),
      ) ?? eligibleSections[0]
    );
  });

  const destSectionOptions = $derived.by<SelectOption[]>(() => {
    if (!activeTarget || activeTarget.track === "") {
      return [{ value: "", code: "---", label: "Select Track First" }];
    }
    if (activeTarget.track === "sys") {
      return [{ value: "sys", code: "SYS", label: "System Meta Actions" }];
    }
    return eligibleSections.map((s) => ({
      value: s.id,
      code: shortSectionCode(s.id),
      label: fullSectionLabel(s.id, s.label),
    }));
  });

  const destParamOptions = $derived.by<SelectOption[]>(() => {
    if (!activeTarget || !catalog || activeTarget.track === "") {
      return [{ value: "", code: "---", label: "Select Track First" }];
    }
    if (activeTarget.track === "sys") {
      return catalog.meta_actions.map((ma) => ({
        value: ma.id,
        code: shortParamCode(ma.id, ma.short),
        label: fullParamLabel(ma.id, ma.label),
      }));
    }
    const sec = activeSectionDef;
    if (!sec) return [{ value: "", code: "---", label: "No Parameters" }];
    return paramsForSectionAndTrack(sec, activeTarget.track).map((p) => ({
      value: p.id,
      code: shortParamCode(p.id, p.short),
      label: `${fullParamLabel(p.id, p.label)} (CC ${p.cc})`,
    }));
  });

  const destModeOptions = $derived.by<SelectOption[]>(() => {
    if (!draft || !activeTarget || activeTarget.track === "") {
      return [{ value: "pickup", code: "----", label: "Select Track First" }];
    }
    if (draft.source.type === "none") {
      return [
        { value: "absolute", code: "WTCH", label: "Watch Only (Snapshots)" },
      ];
    }
    return validModesFor(draft.source, activeTarget).map((mode) => {
      let fullLabel = MODE_FULL_LABELS[mode] ?? mode.toUpperCase();
      if (mode === "absolute") {
        if (draft!.source.type === "note")
          fullLabel = "Velocity (Note Velocity)";
        else if (isRelSource) fullLabel = "Relative (Encoder Delta)";
      }
      return {
        value: mode,
        code: modeLabel(mode, draft!.source),
        label: fullLabel,
      };
    });
  });

  const glideRateOptions = $derived.by<SelectOption[]>(() =>
    (catalog?.glide_rates ?? []).map((gr) => ({
      value: String(gr.beats),
      code: gr.label.toUpperCase(),
      label: `Glide Rate: ${gr.label}`,
    })),
  );

  const encScaleOptions = $derived.by<SelectOption[]>(() =>
    (catalog?.enc_scales ?? []).map((es) => ({
      value: String(es.scale),
      code: es.label.toUpperCase(),
      label: `Encoder Step: ${es.label}`,
    })),
  );

  const metaHasArgs = $derived.by(() => {
    if (!activeTarget || activeTarget.track !== "sys" || !activeMetaDef)
      return false;
    const id = activeMetaDef.id;
    if (
      id === "meta.snap_load" ||
      id === "meta.morph" ||
      id === "meta.snap_save" ||
      id === "meta.sync"
    ) {
      return true;
    }
    if (id === "meta.snap_slot" && (activeTarget.mode === "trigger" || activeTarget.mode === "nudge")) return true;
    if (id === "meta.arm" && activeTarget.mode === "set") return true;
    return false;
  });

  const shapingDisabled = $derived.by(() => {
    if (!draft || !activeTarget) return true;
    if (draft.source.type === "none") return true;
    if (activeTarget.track === "sys") return !(metaHasArgs && activeMetaDef);
    return !activeParamDef;
  });

  const shapingOpen = $derived(
    !shapingDisabled &&
      (isWideDesktop
        ? openPanel === "target" || openPanel === "shaping"
        : openPanel === "shaping"),
  );

  $effect(() => {
    if (openPanel === "shaping" && shapingDisabled) {
      openPanel = null;
    }
  });

  function onSectionChange(secId: string) {
    const sec = eligibleSections.find((s) => s.id === secId);
    if (!sec || !sec.params[0]) return;
    touchDraft((d) => {
      const t = d.targets[selectedTargetIdx];
      if (!t) return;
      t.parameter_id = sec.params[0].id;
      syncTargetDomain(t);
    });
  }

  function formatDestTargetSummary(
    t: MappingTarget,
    src: MappingSource,
  ): string {
    if (!t.track || !t.parameter_id) return "UNASSIGNED";
    if (t.track === "sys") {
      const ma = catalog?.meta_actions.find((a) => a.id === t.parameter_id);
      const code = shortParamCode(t.parameter_id, ma?.short);
      return src.type === "none"
        ? `SYS:${code}`
        : `SYS:${code} · ${modeLabel(t.mode, src)}`;
    }
    const trk =
      t.track === "fx"
        ? "GFX"
        : t.track === "current"
          ? "CUR"
          : t.track === "auto"
            ? "AUT"
            : `T${pad2(Number(t.track))}`;
    const p = paramById.get(t.parameter_id);
    const sec = shortSectionCode(p?.section);
    const par = shortParamCode(t.parameter_id, p?.short);
    if (src.type === "none") return `${trk}:${sec}:${par}`;
    return `${trk}:${sec}:${par} · ${modeLabel(t.mode, src)}`;
  }

  function formatDestShapingSummary(t: MappingTarget): string {
    if (draft?.source.type === "none") return "WATCH ONLY";
    if (!t.track || !t.parameter_id) return "NONE";
    if (t.track === "sys" && activeMetaDef) {
      if (!metaHasArgs) return "NO ARGS";
      const id = activeMetaDef.id;
      if (
        id === "meta.snap_load" ||
        id === "meta.morph" ||
        id === "meta.snap_save"
      ) {
        const arg = String(t.meta_arg ?? "cur");
        const label =
          arg === "cur" ? "CUR" : arg === "0" ? "LS" : `S${pad2(Number(arg))}`;
        return `SLOT ${label}`;
      }
      if (id === "meta.snap_slot" && t.mode === "nudge")
        return t.nudge_values ? `LIST ${t.nudge_values.length}` : `S${t.min ?? 1}..S${t.max ?? 4} · STEP ${t.nudge_step ?? 1}`;
      if (id === "meta.snap_slot")
        return `SLOT S${pad2(Number(t.meta_arg ?? 1))}`;
      if (id === "meta.arm")
        return `${t.meta_arg === "arm" ? "ARM" : "SAFE"}${t.mom ? " · MOM" : ""}`;
      if (id === "meta.sync")
        return `MODE ${String(t.meta_arg ?? "cur").toUpperCase()}`;
      return "NO ARGS";
    }
    if (!activeParamDef) return "NONE";
    const isSingle =
      t.mode === "set" ||
      (t.mode === "glide" && (!hasGate || draft?.source.type === "note"));
    const rangeStr = isSingle
      ? formatRangeDisplay(t.max)
      : `${formatRangeDisplay(t.min)}..${formatRangeDisplay(t.max)}`;
    if (t.mode === "nudge")
      return t.nudge_values ? `LIST ${t.nudge_values.length}` : `${rangeStr} · STEP ${t.nudge_step ?? 1}`;
    const curveCode =
      CURVE_OPTIONS.find((c) => c.value === (t.curve ?? "linear"))?.code ??
      "LIN";
    const usesCurve =
      (["pickup", "absolute", "scale"].includes(t.mode) && !isRelSource) ||
      (t.mode === "glide" && (!hasGate || draft?.source.type === "note"));
    return usesCurve ? `${rangeStr} · ${curveCode}` : rangeStr;
  }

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

{#snippet mappingSwitch(label: string, checked: boolean, onclick: () => void)}
  <button type="button" role="switch" aria-checked={checked} class="toggle-row" class:on={checked} {onclick}>
    <span class="toggle-label">{label}</span>
    <span class="toggle-track" class:on={checked} aria-hidden="true">
      <span class="toggle-thumb"></span>
    </span>
  </button>
{/snippet}

{#snippet nudgeSwitches(target: MappingTarget)}
  {@render mappingSwitch("CYCLE WRAP", Boolean(target.nudge_cycle),
    () => touchDraft((d) => (d.targets[selectedTargetIdx].nudge_cycle = !target.nudge_cycle)))}
{/snippet}

{#snippet releaseStepper(target: MappingTarget, disabled: boolean)}
  <OptionStepper label="ON RELEASE" value={target.attr_return ? "back" : "stay"}
    options={RELEASE_OPTIONS} {disabled}
    onchange={(value) => touchDraft((d) => (d.targets[selectedTargetIdx].attr_return = value === "back"))} />
{/snippet}

{#snippet nudgeModeButton(isList: boolean, min: number)}
  <button
    type="button"
    role="switch"
    aria-label="Nudge List"
    aria-checked={isList}
    class="curve-center-badge curve-center-btn"
    class:is-list={isList}
    title={isList ? "Switch to RANGE" : "Switch to LIST"}
    onclick={() => setNudgeValues(isList ? undefined : [min])}
  >
    <span class="curve-rel-overlay" aria-hidden="true">
      <span class="curve-rel-main">{isList ? "LIST" : "RANGE"}</span>
    </span>
  </button>
{/snippet}

<div class="ctrl-shell" class:show-detail={mobileView === "detail"}>
  <!-- LEFT PANEL: Unified 2-row Subnav (Mappings + Filter) & Compact Mapping Cards -->
  <section class="list-pane" data-tour="cntr-list">
    <header class="subnav" data-tour="cntr-actions">
      <!-- Row 1: Title (hold to expand tools) + Primary Actions -->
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
            <span class="subnav-title truncate">CONTROL MAPPINGS</span>
            <span class="hdr-hold-cue">
              {#if !headerToolsOpen && activeFilters.length > 0}
                <span class="hdr-flt-badge tabular">
                  {activeFilters.length}
                </span>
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
            class:follow-on={autoLocate}
            onclick={toggleFollowMidi}
            title="Follow MIDI: auto-select mapping when moving physical controller"
          >
            FOLLOW
          </button>
          <button
            type="button"
            class="subnav-btn step-2"
            class:watch-rec={bulkWatchActive}
            onclick={toggleBulkWatch}
            aria-pressed={bulkWatchActive}
            title={bulkWatchActive
              ? "Stop listening for Digitakt II knobs"
              : "Bulk Watch Learn: turn knobs on Digitakt II to auto-add watch-only mappings"}
          >
            {#if bulkWatchActive}
              <span class="rec-dot" aria-hidden="true"></span>STOP
            {:else}
              + WATCH
            {/if}
          </button>
          <button
            type="button"
            class="subnav-btn svc-accent"
            onclick={startNewMapping}
          >
            + NEW
          </button>
        </div>
      </div>

      {#if bulkWatchActive}
        <div
          class="bulk-watch-bar"
          transition:slide={{ duration: 150 }}
          role="status"
          aria-live="polite"
        >
          <div class="bulk-watch-info">
            <span class="rec-dot amber" aria-hidden="true"></span>
            <span class="bulk-watch-text truncate">
              {#if bulkWatchLastLabel}
                WATCHING DT2 · {bulkWatchLastLabel}
              {:else}
                TURN KNOBS ON DIGITAKT II TO ADD WATCH
              {/if}
            </span>
          </div>
          <div class="bulk-watch-meta tabular">
            <span class="bulk-watch-count">+{bulkWatchAddedCount}</span>
          </div>
        </div>
      {/if}

      {#if headerToolsOpen}
        <div class="subnav-drawer" transition:slide={{ duration: 150 }}>
          <!-- Row 2: Page-Contextual Filter Bar (flush, stepped shades) -->
          <div
            class="subnav-context filter-bar"
            class:picking={filterPickerOpen}
          >
            {#if !filterPickerOpen}
              <div class="filter-inline">
                <div class="filter-chips-wrap">
                  {#if activeFilters.length === 0}
                    <span class="filter-label">FILTER LIST</span>
                  {:else}
                    {#each activeFilters as chip (chip.id)}
                      <button
                        type="button"
                        class="active-chip"
                        onclick={() => removeFilterChip(chip.id)}
                        title="Remove {chip.label} filter"
                      >
                        <span>{chip.label}</span><span class="chip-x">×</span>
                      </button>
                    {/each}
                  {/if}
                </div>
                <div class="filter-actions">
                  <button
                    type="button"
                    class="filter-act-btn fstep-1"
                    onclick={() => (filterPickerOpen = true)}
                  >
                    + ADD
                  </button>
                  {#if activeFilters.length > 0}
                    <button
                      type="button"
                      class="filter-act-btn fstep-2"
                      onclick={clearFilters}
                    >
                      CLEAR
                    </button>
                  {/if}
                </div>
              </div>
            {:else}
              <div class="picker-cats">
                {#each [["port", "PORT"], ["tracks", "TRACKS"], ["cc", "CCXX"], ["note", "NTXX"], ["aftrtch", "AFTRTCH"]] as [cat, lbl]}
                  <button
                    type="button"
                    class="cat-tab"
                    class:active={filterCat === cat}
                    onclick={() => (filterCat = cat as FilterCategory)}
                  >
                    {lbl}
                  </button>
                {/each}
                <button
                  type="button"
                  class="cat-done"
                  onclick={() => (filterPickerOpen = false)}
                  title="Close filter picker"
                >
                  DONE
                </button>
              </div>

              <ScrollArea class="picker-values-scroll">
                <div class="picker-values">
                  {#if filterCat === "port"}
                  {#each availablePortFilters as pnum}
                    <button
                      type="button"
                      class="val-chip"
                      class:selected={hasFilter("port", String(pnum))}
                      onclick={() =>
                        toggleFilterChip("port", String(pnum), `P${pnum}`)}
                    >
                      {pnum}
                    </button>
                  {/each}
                {:else if filterCat === "tracks"}
                  {#each TRACK_FILTER_OPTIONS as [val, lbl]}
                    <button
                      type="button"
                      class="val-chip"
                      class:selected={hasFilter("tracks", val)}
                      onclick={() => toggleFilterChip("tracks", val, lbl)}
                    >
                      {lbl}
                    </button>
                  {/each}
                {:else if filterCat === "cc"}
                  {#if availableCcNumbers.length === 0}
                    <span class="filter-empty">NO CC MAPPINGS YET</span>
                  {:else}
                    {#each availableCcNumbers as num}
                      <button
                        type="button"
                        class="val-chip"
                        class:selected={hasFilter("cc", String(num))}
                        onclick={() =>
                          toggleFilterChip("cc", String(num), `CC${pad2(num)}`)}
                      >
                        {pad2(num)}
                      </button>
                    {/each}
                  {/if}
                {:else if filterCat === "note"}
                  {#if availableNoteNumbers.length === 0}
                    <span class="filter-empty">NO NOTE MAPPINGS YET</span>
                  {:else}
                    {#each availableNoteNumbers as num}
                      <button
                        type="button"
                        class="val-chip"
                        class:selected={hasFilter("note", String(num))}
                        onclick={() =>
                          toggleFilterChip(
                            "note",
                            String(num),
                            `NT${pad2(num)}`,
                          )}
                      >
                        {pad2(num)}
                      </button>
                    {/each}
                  {/if}
                {:else if filterCat === "aftrtch"}
                  {#each AFTRTCH_FILTER_OPTIONS as [val, lbl]}
                    <button
                      type="button"
                      class="val-chip"
                      class:selected={hasFilter("aftrtch", val)}
                      onclick={() => toggleFilterChip("aftrtch", val, lbl)}
                    >
                      {lbl}
                    </button>
                  {/each}
                {/if}
                </div>
              </ScrollArea>
            {/if}
          </div>

          <!-- Row 3: Select / Batch Operations Bar (same row height) -->
          <div class="subnav-select-row" class:active={selectMode}>
            {#if selectMode}
              <div class="subnav-left">
                <button
                  type="button"
                  class="subnav-btn subnav-back-always"
                  onclick={exitSelectMode}
                  aria-label="Exit select mode"
                >
                  ←
                </button>
                <span class="subnav-title subnav-title-pad truncate">
                  {selectedVisibleItems.length} SEL
                </span>
              </div>
              <div class="subnav-actions">
                <button
                  type="button"
                  class="subnav-btn step-1"
                  disabled={filteredMappings.length === 0}
                  onclick={toggleSelectAllVisible}
                  title="Select or deselect all mappings matching current filter"
                >
                  {allVisibleSelected ? "NONE" : "ALL"}
                </button>
                <button
                  type="button"
                  class="subnav-btn step-2"
                  disabled={selectedVisibleItems.length === 0}
                  onclick={batchToggleEnabled}
                >
                  {selectedHaveDisabled ? "ENABLE" : "DISABLE"}
                </button>
                <button
                  type="button"
                  class="subnav-btn svc-danger"
                  disabled={selectedVisibleItems.length === 0}
                  onclick={batchDeleteSelected}
                >
                  DEL
                </button>
              </div>
            {:else}
              <div class="subnav-left">
                <span class="batch-label">EDIT LIST</span>
              </div>
              <div class="subnav-actions">
                <button
                  type="button"
                  class="subnav-btn select-trigger"
                  disabled={filteredMappings.length === 0}
                  onclick={enterSelectMode}
                  title="Start batch edit for filtered mappings"
                >
                  START
                </button>
              </div>
            {/if}
          </div>
        </div>
      {/if}
    </header>

    <ScrollArea bind:viewport={listBodyEl}>
      <div class="list-body">
        {#if filteredMappings.length === 0 && !showDraftRow}
        <div class="empty-list">
          {bulkWatchActive
            ? "Listening to Digitakt II...\nTurn any knob to add a watch-only mapping."
            : mappings.length === 0
              ? "No mappings yet.\nTap + NEW or + WATCH to start."
              : "No mappings match active filters."}
        </div>
      {:else}
        <div class="hud-legend" aria-hidden="true">
          {selectMode
            ? "TAP ROW TO SELECT  ·  SCOPED TO FILTER"
            : "TAP EDIT  ·  2×TAP BYPASS  ·  HOLD FOR EXTRA ACTIONS"}
        </div>
        {#each filteredMappings as { m, index } (m.id)}
          {@const isEditing =
            isSplitView && !selectMode && !draftIsNew && draftIndex === index}
          {@const isEditingDirty = isEditing && draftDirty}
          {@const displayM = isEditingDirty && draft ? draft : m}
          {@const checked = selectMode && selectedIds.includes(m.id)}
          {@const isHot =
            snap?.last_routed_mapping_id === m.id &&
            snap.now_ms - (m.last_hit_ms ?? 0) < 900}
          {@const isExpanded = !selectMode && expandedMappingId === m.id}
          {@const isHolding = holdingMappingId === m.id}
          {@const gateTag = formatCardGate(displayM.source)}
          <article
            class="map-item"
            data-map-index={index}
            class:selected={checked}
            class:editing={isEditing}
            class:dirty={isEditingDirty}
            class:hot={isHot}
            class:expanded={isExpanded}
          >
            <div class="map-row-shell">
              {#if !selectMode}
                <button
                  type="button"
                  class="led-bypass-btn"
                  class:on={m.enabled}
                  onclick={() => greipr.toggleMapping(index)}
                  title={m.enabled
                    ? "Enabled — tap LED to bypass"
                    : "Bypassed — tap LED to enable"}
                  aria-label={m.enabled ? "Disable mapping" : "Enable mapping"}
                >
                  <span class="led-bar"></span>
                </button>
              {/if}
              <div
                class="map-row"
                class:disabled={!m.enabled}
                role="button"
                tabindex="0"
                aria-current={isEditing ? "true" : undefined}
                title={selectMode
                  ? "Tap to select / deselect"
                  : "Tap to edit • Double-tap to toggle • Hold for Clone / Del"}
                onpointerdown={(e) => onRowPointerDown(e, m.id)}
                onpointermove={(e) => onRowPointerMove(e, m.id)}
                onpointerup={(e) => onRowPointerUp(e, m.id, index)}
                onpointercancel={() => onRowPointerCancel(m.id)}
                onpointerleave={() => onRowPointerCancel(m.id)}
                oncontextmenu={(e) => e.preventDefault()}
                onkeydown={(e) => {
                  if (e.key === "Enter") handleCardClick(index);
                  else if (e.key === " " && !selectMode) {
                    e.preventDefault();
                    greipr.toggleMapping(index);
                  }
                }}
              >
                {#if isHolding && holdProgress > 0}
                  <span
                    class="row-hold-fill"
                    style:width="{holdProgress * 100}%"
                  ></span>
                {/if}
                {#if selectMode}
                  <span class="select-check" class:checked>
                    {checked ? "✓" : ""}
                  </span>
                {/if}
                <div class="map-content">
                  {#if displayM.name?.trim()}
                    <div class="map-name truncate">
                      {displayM.name.trim().toUpperCase()}
                    </div>
                    <div class="map-route">
                      <div class="map-src">
                        <span class="src-code">
                          {formatCardSource(displayM.source)}
                        </span>
                        {#if gateTag}
                          <span class="gate-code">{gateTag}</span>
                        {/if}
                        <span class="src-arrow">→</span>
                      </div>
                      <div class="map-dests">
                        {#each displayM.targets.slice(0, 4) as t, ti (ti)}
                          <span class="dest-code truncate">
                            {formatCardTarget(t)}
                          </span>
                        {/each}
                        {#if displayM.targets.length > 4}
                          <span class="dest-more">
                            +{displayM.targets.length - 4} MORE
                          </span>
                        {/if}
                      </div>
                    </div>
                  {:else}
                    <div class="map-src map-src-head">
                      <span class="src-code">
                        {formatCardSource(displayM.source)}
                      </span>
                      {#if gateTag}
                        <span class="gate-code">{gateTag}</span>
                      {/if}
                    </div>
                    <div class="map-dests">
                      {#each displayM.targets.slice(0, 4) as t, ti (ti)}
                        <span class="dest-code truncate">
                          {formatCardTarget(t)}
                        </span>
                      {/each}
                      {#if displayM.targets.length > 4}
                        <span class="dest-more">
                          +{displayM.targets.length - 4} MORE
                        </span>
                      {/if}
                    </div>
                  {/if}
                </div>
                {#if isEditing}
                  <div class="row-edit-meta" aria-hidden="true">
                    {#if isEditingDirty}
                      <span class="row-draft-badge">DRAFT</span>
                    {/if}
                    <span class="row-edit-arrow">▸</span>
                  </div>
                {/if}
              </div>
            </div>
            {#if isExpanded}
              <div class="row-actions" transition:slide={{ duration: 140 }}>
                <button
                  type="button"
                  class="ra-btn ra-clone"
                  onclick={() => {
                    expandedMappingId = null;
                    cloneMappingAt(index);
                  }}
                >
                  CLONE
                </button>
                <button
                  type="button"
                  class="ra-btn ra-del"
                  onclick={() => {
                    expandedMappingId = null;
                    requestDeleteMapping(index);
                  }}
                >
                  DEL
                </button>
              </div>
            {/if}
          </article>
        {/each}
        {#if showDraftRow && draft}
          {@const draftGateTag = formatCardGate(draft.source)}
          <article class="map-item draft-row" data-draft-row="true">
            <div class="map-row-shell">
              <div class="led-bypass-btn draft-led" aria-hidden="true">
                <span class="led-bar"></span>
              </div>
              <div
                class="map-row draft-card-row"
                role="status"
                aria-label="New mapping draft"
              >
                <div class="map-content">
                  {#if draft.name?.trim()}
                    <div class="map-name truncate">
                      {draft.name.trim().toUpperCase()}
                    </div>
                    <div class="map-route">
                      <div class="map-src">
                        <span class="src-code">{formatCardSource(draft.source)}</span>
                        {#if draftGateTag}
                          <span class="gate-code">{draftGateTag}</span>
                        {/if}
                        <span class="src-arrow">→</span>
                      </div>
                      <div class="map-dests">
                        {#each draft.targets.slice(0, 4) as t, ti (ti)}
                          <span class="dest-code truncate">
                            {formatCardTarget(t)}
                          </span>
                        {/each}
                        {#if draft.targets.length > 4}
                          <span class="dest-more">
                            +{draft.targets.length - 4} MORE
                          </span>
                        {/if}
                      </div>
                    </div>
                  {:else}
                    <div class="map-src map-src-head">
                      <span class="src-code">{formatCardSource(draft.source)}</span>
                      {#if draftGateTag}
                        <span class="gate-code">{draftGateTag}</span>
                      {/if}
                    </div>
                    <div class="map-dests">
                      {#each draft.targets.slice(0, 4) as t, ti (ti)}
                        <span class="dest-code truncate">
                          {formatCardTarget(t)}
                        </span>
                      {/each}
                      {#if draft.targets.length > 4}
                        <span class="dest-more">
                          +{draft.targets.length - 4} MORE
                        </span>
                      {/if}
                    </div>
                  {/if}
                </div>
                <div class="row-edit-meta" aria-hidden="true">
                  <span class="row-draft-badge">DRAFT</span>
                  <span class="row-edit-arrow">▸</span>
                </div>
              </div>
            </div>
          </article>
        {/if}
      {/if}
      </div>
    </ScrollArea>
  </section>

  <!-- RIGHT PANEL: Mapping Inspector with Unified 2-row Subnav -->
  <section class="detail-pane">
    {#if !draft}
      <div class="empty-detail">
        <div class="empty-title">SELECT OR CREATE A MAPPING</div>
        <button type="button" class="empty-cta-btn" onclick={startNewMapping}>
          + NEW MAPPING
        </button>
      </div>
    {:else if renameOpen}
      <OrthoKeyboard
        title={draft.name.trim() ? "RENAME MAPPING" : "NAME MAPPING"}
        subtitle={draft.name.trim()
          ? `CURRENT: ${draft.name.trim().toUpperCase()} · CLR + OK TO REMOVE`
          : "OPTIONAL — LEAVE EMPTY"}
        initialValue={(draft.name || "").toUpperCase()}
        placeholder="MAPPING NAME..."
        allowEmpty={true}
        confirmLabel="OK"
        onConfirm={handleRenameConfirm}
        onCancel={() => (renameOpen = false)}
      />
    {:else}
      <header class="subnav">
        <!-- Row 1: BACK/CANCEL (fixed width) | Mapping Name | SAVE (fixed width) -->
        <div class="subnav-primary" class:is-dirty={draftDirty}>
          <div class="subnav-left">
            <button
              type="button"
              class="subnav-btn detail-lead-btn"
              class:is-cancel={draftDirty}
              onclick={() => {
                if (draftDirty) {
                  cancelDraft();
                } else if (isLandscape) {
                  closeDetail();
                } else {
                  mobileView = "list";
                }
              }}
              aria-label={draftDirty
                ? "Cancel edits"
                : isLandscape
                  ? "Close mapping editor"
                  : "Back to mappings list"}
            >
              {draftDirty ? "CANCEL" : isLandscape ? "CLOSE" : "← BACK"}
            </button>
            <button
              type="button"
              class="name-trigger"
              onclick={() => (renameOpen = true)}
              title={draft.name.trim() ? "Tap to rename mapping" : "Tap to name mapping"}
            >
              {#if draft.name.trim()}
                <span class="subnav-title truncate">
                  {draft.name.trim().toUpperCase()}{#if draftDirty}<span
                      class="dirty-star"
                    >
                      *
                    </span>{/if}
                </span>
                <span class="rename-glyph" aria-hidden="true">RENAME</span>
              {:else}
                <span class="subnav-title name-placeholder truncate">
                  TAP TO NAME{#if draftDirty}<span class="dirty-star">*</span>{/if}
                </span>
              {/if}
            </button>
          </div>
          <div class="subnav-actions">
            <button
              type="button"
              class="subnav-btn svc-save"
              disabled={!draftDirty}
              onclick={saveDraft}
            >
              SAVE
            </button>
          </div>
        </div>
      </header>

      {#key draftKey}
        <ScrollArea bind:viewport={detailBodyEl}>
          <div class="detail-body">
            <div class="inspector-grid">
            <!-- SURFACE 1: SOURCE (VALUE + GATE) -->
            <section class="surface-block surface-src">
              <div class="surface-stack">
                <!-- No MIDI Source (Watch Only) Toggle -->
                <button
                  type="button"
                  role="switch"
                  aria-checked={draft.source.type === "none"}
                  class="toggle-row"
                  class:on={draft.source.type === "none"}
                  onclick={() => setWatchOnly(draft?.source.type !== "none")}
                >
                  <span class="toggle-label">NO MIDI SOURCE</span>
                  <span
                    class="toggle-track"
                    class:on={draft.source.type === "none"}
                    aria-hidden="true"
                  >
                    <span class="toggle-thumb"></span>
                  </span>
                </button>

                {#if draft.source.type === "none"}
                  <div class="info-strip">
                    WATCH ONLY — tracks destination parameter(s) for S1..S4
                    snapshots without a MIDI controller input.
                  </div>
                {:else}
                  <div class="collapse-pair">
                  <div
                    class="collapse-group"
                    data-panel="value"
                    class:open={valueOpen}
                  >
                    <button
                      type="button"
                      class="collapse-head"
                      class:desktop-static={isWideDesktop}
                      tabindex={isWideDesktop ? -1 : 0}
                      aria-expanded={valueOpen}
                      onclick={() => !isWideDesktop && togglePanel("value")}
                    >
                      <span class="collapse-title">VALUE</span>
                      <span class="collapse-right">
                        <span class="collapse-summary tabular truncate">
                          {formatValueSummary(draft.source)}
                        </span>
                        {#if !isWideDesktop}
                          <svg
                            class="collapse-chevron"
                            class:open={valueOpen}
                            viewBox="0 0 12 8"
                            width="12"
                            height="8"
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
                        {/if}
                      </span>
                    </button>

                    {#if valueOpen}
                      <div
                        class="collapse-body"
                        transition:slide={{ duration: 140 }}
                      >
                        <div class="source-quad">
                          <OptionStepper
                            label="PORT"
                            value={String(draft.source.port ?? 2)}
                            options={sourcePortOptions}
                            onchange={(val) => setSourcePort(Number(val))}
                          />

                          <OptionStepper
                            label="TYPE"
                            value={getUiSourceType(draft.source)}
                            options={draft.source.port === 1 ? SOURCE_TYPE_OPTIONS.slice(0, 5) : SOURCE_TYPE_OPTIONS}
                            onchange={(val) => setUiSourceType(val)}
                          />

                          <NumberStepper
                            label="CHANNEL"
                            value={draft.source.channel || 1}
                            min={1}
                            max={16}
                            digits={3}
                            onchange={(v) =>
                              touchDraft((d) => (d.source.channel = v))}
                          />

                          {#if draft.source.port === 1 && draft.source.type === "cc"}
                            <OptionStepper
                              label="CC #"
                              value={String(draft.source.number)}
                              options={p01CcOptions}
                              onchange={(val) => touchDraft((d) => (d.source.number = Number(val)))}
                            />
                          {:else}
                          <NumberStepper
                            label={draft.source.type === "note"
                              ? "NOTE #"
                              : draft.source.type === "nrpn"
                                ? "NRPN #"
                                : "CC #"}
                            value={draft.source.number || 0}
                            min={0}
                            max={draft.source.type === "nrpn" ? 16383 : 127}
                            digits={draft.source.type === "nrpn" ? 5 : 3}
                            disabled={draft.source.type === "pitchbend" ||
                              draft.source.type === "channel-pressure"}
                            onchange={(v) =>
                              touchDraft((d) => (d.source.number = v))}
                          />
                          {/if}

                          <button
                            type="button"
                            class="learn-center-btn amber"
                            class:solid={learn?.active && learn.mode === "src"}
                            class:pulse-amber={learn?.active &&
                              learn.mode === "src"}
                            onclick={() => toggleLearn("src")}
                            title="Learn Value Source from MIDI controller"
                          >
                            {#if learn?.active && learn.mode === "src"}
                              <span class="learn-main">
                                {learn.probing ? "PROB" : "STOP"}
                              </span>
                              <span class="learn-sub">ESC</span>
                            {:else}
                              <span class="learn-main">LEARN</span>
                              <span class="learn-sub">VAL</span>
                            {/if}
                          </button>
                        </div>
                        {#if draft.source.type === "note" && draft.source.port !== 1}
                          {@render mappingSwitch("NOTE THRU → DT2", Boolean(draft.source.note_thru),
                            () => touchDraft((d) => (d.source.note_thru = !d.source.note_thru)))}
                        {/if}
                      </div>
                    {/if}
                  </div>

                  <!-- Optional 2-Component GATE -->
                  <div
                    class="collapse-group"
                    data-panel="gate"
                    class:open={gateOpen}
                  >
                    <button
                      type="button"
                      class="collapse-head"
                      class:desktop-static={isWideDesktop}
                      tabindex={isWideDesktop ? -1 : 0}
                      aria-expanded={gateOpen}
                      onclick={() => !isWideDesktop && togglePanel("gate")}
                    >
                      <span class="collapse-title">GATE</span>
                      <span class="collapse-right">
                        <span class="collapse-summary tabular truncate">
                          {formatGateSummary(draft.source)}
                        </span>
                        {#if !isWideDesktop}
                          <svg
                            class="collapse-chevron"
                            class:open={gateOpen}
                            viewBox="0 0 12 8"
                            width="12"
                            height="8"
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
                        {/if}
                      </span>
                    </button>

                    {#if gateOpen}
                      {@const gt = canonicalGateType(draft.source.gate_type ?? "none")}
                      {@const gateIsNone = gt === "none"}
                      {@const gateIsMidi = !gateIsNone && gt !== "timeout"}
                      {@const p01Gate = (draft.source.gate_port ?? draft.source.port) === 1}
                      {@const gateNeedsNum =
                        gateIsMidi &&
                        gt !== "pitchbend" &&
                        gt !== "channel-pressure"}
                      <div
                        class="collapse-body"
                        transition:slide={{ duration: 140 }}
                      >
                        <div class="source-quad">
                          <OptionStepper
                            label="TYPE"
                            value={gt}
                            options={p01Gate ? p01GateTypeOptions : GATE_TYPE_OPTIONS}
                            onchange={(val) => setGateType(val)}
                          />

                          <NumberStepper
                            label="TIMEOUT MS"
                            value={draft.source.gate_timeout_ms ??
                              (gt === "timeout" ? 300 : 0)}
                            min={gt === "timeout" ? 100 : 0}
                            max={1500}
                            step={10}
                            digits={4}
                            disabled={gateIsNone}
                            onchange={(v) =>
                              touchDraft((d) => (d.source.gate_timeout_ms = v))}
                          />

                          <NumberStepper
                            label="CHANNEL"
                            value={draft.source.gate_channel ??
                              draft.source.channel ??
                              1}
                            min={1}
                            max={16}
                            digits={3}
                            disabled={!gateIsMidi}
                            onchange={(v) =>
                              touchDraft((d) => (d.source.gate_channel = v))}
                          />

                          {#if p01Gate && gt !== "note"}
                            <OptionStepper
                              label="CC #"
                              value={String(draft.source.gate_number ?? catalog?.p01_default_cc ?? "")}
                              options={p01CcOptions}
                              disabled={!gateIsMidi}
                              onchange={(val) => touchDraft((d) => (d.source.gate_number = Number(val)))}
                            />
                          {:else}
                          <NumberStepper
                            label={gt === "note" ? "NOTE #" : "CC #"}
                            value={draft.source.gate_number ?? 0}
                            min={0}
                            max={127}
                            digits={3}
                            disabled={!gateNeedsNum}
                            onchange={(v) =>
                              touchDraft((d) => (d.source.gate_number = v))}
                          />
                          {/if}

                          <button
                            type="button"
                            class="learn-center-btn amber"
                            class:solid={learn?.active && learn.mode === "gate"}
                            class:pulse-amber={learn?.active &&
                              learn.mode === "gate"}
                            onclick={() => toggleLearn("gate")}
                            title="Learn Gate Source from MIDI controller"
                          >
                            {#if learn?.active && learn.mode === "gate"}
                              <span class="learn-main">
                                {learn.probing ? "PROB" : "STOP"}
                              </span>
                              <span class="learn-sub">ESC</span>
                            {:else}
                              <span class="learn-main">LEARN</span>
                              <span class="learn-sub">GATE</span>
                            {/if}
                          </button>
                        </div>
                        {#if gt === "note" && !p01Gate}
                          {@render mappingSwitch("NOTE THRU → DT2", Boolean(draft.source.gate_note_thru),
                            () => touchDraft((d) => (d.source.gate_note_thru = !d.source.gate_note_thru)))}
                        {/if}
                      </div>
                    {/if}
                  </div>
                  </div>
                {/if}
              </div>
              {#if isWideDesktop}
                <button
                  type="button"
                  class="surface-rail surface-rail-btn"
                  class:open={valueOpen}
                  disabled={draft.source.type === "none"}
                  aria-expanded={draft.source.type !== "none" && valueOpen}
                  aria-label={valueOpen
                    ? "Collapse Source controls"
                    : "Expand Source controls"}
                  onclick={() => togglePanel("value")}
                >
                  <span class="surface-rail-label">SOURCE</span>
                  {#if draft.source.type !== "none"}
                    <svg
                      class="rail-chevron"
                      class:open={valueOpen}
                      viewBox="0 0 12 8"
                      width="12"
                      height="8"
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
                  {/if}
                </button>
              {:else}
                <div class="surface-rail" aria-hidden="true">
                  <span class="surface-rail-label">SOURCE</span>
                </div>
              {/if}
            </section>

            <!-- SURFACE 2: DESTINATION (MULTI-DESTINATION MACRO TREE) -->
            <section class="surface-block surface-dest">
              <div class="surface-stack">
                <!-- Flush Destination Carousel (Left/Right + Tap for OrthoSelect List) -->
                <div class="dest-carousel">
                  <button
                    type="button"
                    class="dest-nav-btn"
                    disabled={selectedTargetIdx <= 0}
                    onclick={() => stepDestTo(selectedTargetIdx - 1)}
                    aria-label="Previous target"
                  >
                    ◂
                  </button>

                  <button
                    type="button"
                    class="dest-center-btn"
                    onpointerdown={onDestPointerDown}
                    onpointermove={onDestPointerMove}
                    onpointerup={onDestPointerEnd}
                    onpointercancel={onDestPointerEnd}
                    onclick={onDestCenterClick}
                    oncontextmenu={(e) => e.preventDefault()}
                    title="Tap for targets list • Swipe left/right to switch"
                  >
                    {#key destSlideKey}
                      <span
                        class="dest-center-top"
                        class:slide-left={destSlideDir === "left" &&
                          destSlideKey > 0}
                        class:slide-right={destSlideDir === "right" &&
                          destSlideKey > 0}
                      >
                        <span class="dest-center-val truncate">
                          {activeTarget
                            ? formatDestLabelShort(activeTarget)
                            : "UNASSIGNED"}
                        </span>
                        {#if draft.targets.length > 1}
                          <span class="dest-center-count tabular">
                            {pad2(selectedTargetIdx + 1)}/{pad2(
                              draft.targets.length,
                            )}
                          </span>
                        {/if}
                      </span>
                    {/key}
                  </button>

                  <button
                    type="button"
                    class="dest-nav-btn"
                    disabled={selectedTargetIdx >= draft.targets.length - 1}
                    onclick={() => stepDestTo(selectedTargetIdx + 1)}
                    aria-label="Next target"
                  >
                    ▸
                  </button>

                  {#if draft.targets.length > 1}
                    <button
                      type="button"
                      class="dest-strip-act act-del"
                      onclick={() => removeDest(selectedTargetIdx)}
                      title="Remove current target"
                      aria-label="Remove current target"
                    >
                      −
                    </button>
                  {/if}

                  <button
                    type="button"
                    class="dest-strip-act act-add"
                    onclick={addDest}
                    title="Add target"
                    aria-label="Add target"
                  >
                    +
                  </button>
                </div>

                {#if activeTarget && catalog}
                  {#key `${draft.id}-${selectedTargetIdx}`}
                    <div class="collapse-pair">
                    <!-- COLLAPSE 1: DEST QUAD (TRACK | SECTION / PARAM | MODE + LEARN DST) -->
                    <div
                      class="collapse-group"
                      data-panel="target"
                      class:open={targetOpen}
                    >
                      <button
                        type="button"
                        class="collapse-head"
                        class:desktop-static={isWideDesktop}
                        tabindex={isWideDesktop ? -1 : 0}
                        aria-expanded={targetOpen}
                        onclick={() => !isWideDesktop && togglePanel("target")}
                      >
                        <span class="collapse-title">DEST</span>
                        <span class="collapse-right">
                          <span class="collapse-summary tabular truncate">
                            {formatDestTargetSummary(
                              activeTarget,
                              draft.source,
                            )}
                          </span>
                          {#if !isWideDesktop}
                            <svg
                              class="collapse-chevron"
                              class:open={targetOpen}
                              viewBox="0 0 12 8"
                              width="12"
                              height="8"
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
                          {/if}
                        </span>
                      </button>

                      {#if targetOpen}
                        <div
                          class="collapse-body"
                          transition:slide={{ duration: 140 }}
                        >
                          <div class="source-quad">
                            <OptionStepper
                              label="TRACK"
                              value={String(activeTarget.track)}
                              options={DEST_TRACK_OPTIONS}
                              onchange={(val) => onTrackChange(val)}
                            />

                            <OptionStepper
                              label="SECTION"
                              value={activeTarget.track === "sys"
                                ? "sys"
                                : (activeSectionDef?.id ?? "")}
                              options={destSectionOptions}
                              disabled={activeTarget.track === "" ||
                                activeTarget.track === "sys"}
                              onchange={(val) => onSectionChange(val)}
                            />

                            <OptionStepper
                              label={activeTarget.track === "sys"
                                ? "ACTION"
                                : "PARAM"}
                              value={activeTarget.parameter_id}
                              options={destParamOptions}
                              disabled={activeTarget.track === ""}
                              onchange={(val) =>
                                touchDraft((d) => {
                                  const t = d.targets[selectedTargetIdx];
                                  t.parameter_id = val;
                                  syncTargetDomain(t);
                                })}
                            />

                            <OptionStepper
                              label="MODE"
                              value={draft.source.type === "none"
                                ? "absolute"
                                : activeTarget.mode}
                              options={destModeOptions}
                              disabled={draft.source.type === "none" ||
                                activeTarget.track === ""}
                              onchange={(val) =>
                                touchDraft((d) => {
                                  d.targets[selectedTargetIdx].mode =
                                    val as MappingMode;
                                })}
                            />

                            <button
                              type="button"
                              class="learn-center-btn amber"
                              class:solid={learn?.active &&
                                learn.mode === "dst"}
                              class:pulse-amber={learn?.active &&
                                learn.mode === "dst"}
                              onclick={() => toggleLearn("dst")}
                              title="Learn DT2 destination parameter"
                            >
                              {#if learn?.active && learn.mode === "dst"}
                                <span class="learn-main">TURN</span>
                                <span class="learn-sub">ESC</span>
                              {:else}
                                <span class="learn-main">LEARN</span>
                                <span class="learn-sub">DST</span>
                              {/if}
                            </button>
                          </div>
                        </div>
                      {/if}
                    </div>

                    <!-- COLLAPSE 2: ACTION ARGS (SYS) OR SHAPING (DT2 PARAM) -->
                    <div
                      class="collapse-group"
                      data-panel="shaping"
                      class:open={shapingOpen}
                    >
                      <button
                        type="button"
                        class="collapse-head"
                        class:desktop-static={isWideDesktop}
                        tabindex={isWideDesktop ? -1 : 0}
                        disabled={shapingDisabled}
                        aria-expanded={shapingOpen}
                        onclick={() => !isWideDesktop && togglePanel("shaping")}
                      >
                        <span class="collapse-title">
                          {activeTarget.track === "sys" ? "ACTION" : "SHAPING"}
                        </span>
                        <span class="collapse-right">
                          <span class="collapse-summary tabular truncate">
                            {formatDestShapingSummary(activeTarget)}
                          </span>
                          {#if !isWideDesktop}
                            <svg
                              class="collapse-chevron"
                              class:open={shapingOpen}
                              viewBox="0 0 12 8"
                              width="12"
                              height="8"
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
                          {/if}
                        </span>
                      </button>

                      {#if shapingOpen}
                        <div
                          class="collapse-body"
                          transition:slide={{ duration: 140 }}
                        >
                          <div class="shaping-stack">
                            {#if activeTarget.track === "sys" && activeMetaDef}
                              {#if activeMetaDef.id === "meta.snap_load" || activeMetaDef.id === "meta.morph"}
                                <div class="shaping-steppers">
                                  <OptionStepper
                                    label="TARGET SLOT"
                                    value={String(
                                      activeTarget.meta_arg ?? "cur",
                                    )}
                                    options={META_LOAD_SLOT_OPTIONS}
                                    onchange={(v) =>
                                      touchDraft((d) => {
                                        d.targets[selectedTargetIdx].meta_arg =
                                          v === "cur" ? "cur" : Number(v);
                                      })}
                                  />
                                </div>
                              {:else if activeMetaDef.id === "meta.snap_save"}
                                <div class="shaping-steppers">
                                  <OptionStepper
                                    label="SAVE SLOT"
                                    value={String(
                                      activeTarget.meta_arg ?? "cur",
                                    )}
                                    options={META_SAVE_SLOT_OPTIONS}
                                    onchange={(v) =>
                                      touchDraft((d) => {
                                        d.targets[selectedTargetIdx].meta_arg =
                                          v === "cur" ? "cur" : Number(v);
                                      })}
                                  />
                                </div>
                              {:else if activeMetaDef.id === "meta.snap_slot" && activeTarget.mode === "trigger"}
                                <div class="shaping-steppers">
                                  <OptionStepper
                                    label="SELECT SLOT"
                                    value={String(activeTarget.meta_arg ?? 1)}
                                    options={META_SELECT_SLOT_OPTIONS}
                                    onchange={(v) =>
                                      touchDraft((d) => {
                                        d.targets[selectedTargetIdx].meta_arg =
                                          Number(v);
                                      })}
                                  />
                                </div>
                              {:else if activeMetaDef.id === "meta.snap_slot" && activeTarget.mode === "nudge"}
                                <div class="source-quad">
                                  {#if activeTarget.nudge_values}
                                    <NudgeListEditor values={activeTarget.nudge_values} min={1} max={4}
                                      formatValue={(value) => `S${value}`} onchange={setNudgeValues} />
                                  {:else}
                                    <NumberStepper label="MIN" value={activeTarget.min ?? 1} min={1} max={4}
                                      onchange={(value) => touchDraft((d) => (d.targets[selectedTargetIdx].min = value))} />
                                    <NumberStepper label="MAX" value={activeTarget.max ?? 4} min={1} max={4}
                                      onchange={(value) => touchDraft((d) => (d.targets[selectedTargetIdx].max = value))} />
                                    <NumberStepper label="NUDGE STEP" value={activeTarget.nudge_step ?? 1} min={1} max={3}
                                      onchange={(value) => touchDraft((d) => (d.targets[selectedTargetIdx].nudge_step = value))} />
                                  {/if}
                                  {#if hasGate}{@render releaseStepper(activeTarget, false)}{/if}
                                  {@render nudgeModeButton(Boolean(activeTarget.nudge_values), 1)}
                                </div>
                                {@render nudgeSwitches(activeTarget)}
                              {:else if activeMetaDef.id === "meta.arm" && activeTarget.mode === "set"}
                                <div class="shaping-steppers">
                                  <OptionStepper
                                    label="SET VALUE"
                                    value={activeTarget.meta_arg === "arm"
                                      ? "arm"
                                      : "safe"}
                                    options={META_ARM_OPTIONS}
                                    onchange={(v) =>
                                      touchDraft((d) => {
                                        d.targets[selectedTargetIdx].meta_arg =
                                          v;
                                      })}
                                  />
                                </div>
                                <button
                                  type="button"
                                  role="switch"
                                  aria-checked={Boolean(activeTarget.mom)}
                                  class="toggle-row"
                                  class:on={Boolean(activeTarget.mom)}
                                  onclick={() =>
                                    touchDraft(
                                      (d) =>
                                        (d.targets[selectedTargetIdx].mom =
                                          !d.targets[selectedTargetIdx].mom),
                                    )}
                                >
                                  <span class="toggle-label">MOMENTARY</span>
                                  <span
                                    class="toggle-track"
                                    class:on={Boolean(activeTarget.mom)}
                                    aria-hidden="true"
                                  >
                                    <span class="toggle-thumb"></span>
                                  </span>
                                </button>
                              {:else if activeMetaDef.id === "meta.sync"}
                                <div class="shaping-steppers">
                                  <OptionStepper
                                    label="SYNC MODE"
                                    value={String(
                                      activeTarget.meta_arg ?? "cur",
                                    )}
                                    options={META_SYNC_OPTIONS}
                                    onchange={(v) =>
                                      touchDraft((d) => {
                                        d.targets[selectedTargetIdx].meta_arg =
                                          v;
                                      })}
                                  />
                                </div>
                              {/if}
                            {:else if activeParamDef}
                              {@const isSingleValMode =
                                activeTarget.mode === "set" ||
                                (activeTarget.mode === "glide" &&
                                  (!hasGate || draft.source.type === "note"))}
                              {@const showCurve =
                                (["pickup", "absolute", "scale"].includes(
                                  activeTarget.mode,
                                ) &&
                                  !isRelSource) ||
                                (activeTarget.mode === "glide" &&
                                  (!hasGate || draft.source.type === "note"))}
                              {@const showGlideRate =
                                activeTarget.mode === "glide"}
                              {@const showOnRelease =
                                hasGate &&
                                ["pickup", "absolute", "scale", "nudge"].includes(
                                  activeTarget.mode,
                                )}
                              {@const showEncStep =
                                isRelSource && activeTarget.mode === "absolute"}
                              {@const showNudge = activeTarget.mode === "nudge"}
                              {@const guidedObj =
                                activeParamDef.machines &&
                                !activeTarget.range_rel
                                  ? activeParamDef
                                  : null}
                              {@const rangeDigits = Math.max(
                                3,
                                String(
                                  Math.max(
                                    Math.abs(activeDomain.lo),
                                    Math.abs(activeDomain.hi),
                                  ),
                                ).length,
                              )}

                              {@const canToggleRangeRel =
                                !isRelSource && activeTarget.mode !== "nudge"}
                              {@const nudgePrecision = activeParamDef.nrpn_tx_steps ?? 1}

                              <div class="source-quad">
                                {#if showNudge && activeTarget.nudge_values}
                                  <NudgeListEditor values={activeTarget.nudge_values} min={activeParamDef.min}
                                    max={activeParamDef.max + 1 - 1 / nudgePrecision} precision={nudgePrecision}
                                    formatValue={formatRangeDisplay} onchange={setNudgeValues} />
                                  {#if showOnRelease}{@render releaseStepper(activeTarget, false)}{/if}
                                {:else}
                                <NumberStepper
                                  label={activeTarget.range_rel
                                    ? "dMIN"
                                    : "MIN"}
                                  value={activeTarget.min}
                                  min={activeDomain.lo}
                                  max={activeDomain.hi}
                                  digits={rangeDigits}
                                  disabled={isSingleValMode}
                                  guidedParam={guidedObj}
                                  formatValue={formatRangeDisplay}
                                  onchange={(v) =>
                                    touchDraft(
                                      (d) =>
                                        (d.targets[selectedTargetIdx].min = v),
                                    )}
                                />

                                <NumberStepper
                                  label={isSingleValMode
                                    ? activeTarget.range_rel
                                      ? activeTarget.mode === "set"
                                        ? "dVAL"
                                        : "dTGT"
                                      : activeTarget.mode === "set"
                                        ? "VAL"
                                        : "TARGET"
                                    : activeTarget.range_rel
                                      ? "dMAX"
                                      : "MAX"}
                                  value={activeTarget.max}
                                  min={activeDomain.lo}
                                  max={activeDomain.hi}
                                  digits={rangeDigits}
                                  guidedParam={guidedObj}
                                  formatValue={formatRangeDisplay}
                                  onchange={(v) =>
                                    touchDraft(
                                      (d) =>
                                        (d.targets[selectedTargetIdx].max = v),
                                    )}
                                />

                                {#if showEncStep}
                                  <OptionStepper
                                    label="ENC STEP"
                                    value={String(activeTarget.enc_scale ?? 1)}
                                    options={encScaleOptions}
                                    onchange={(val) =>
                                      touchDraft(
                                        (d) =>
                                          (d.targets[
                                            selectedTargetIdx
                                          ].enc_scale = Number(val)),
                                      )}
                                  />
                                {:else if showNudge}
                                  <NumberStepper
                                    label="NUDGE STEP"
                                    value={activeTarget.nudge_step ?? 1}
                                    min={1}
                                    max={Math.min(
                                      64,
                                      Math.max(
                                        1,
                                        activeParamDef.max - activeParamDef.min,
                                      ),
                                    )}
                                    digits={3}
                                    onchange={(v) =>
                                      touchDraft(
                                        (d) =>
                                          (d.targets[
                                            selectedTargetIdx
                                          ].nudge_step = v),
                                      )}
                                  />
                                {:else}
                                  <OptionStepper
                                    label="CURVE"
                                    value={activeTarget.curve ?? "linear"}
                                    options={CURVE_OPTIONS}
                                    disabled={!showCurve}
                                    onchange={(val) =>
                                      touchDraft(
                                        (d) =>
                                          (d.targets[selectedTargetIdx].curve =
                                            val as CurveType),
                                      )}
                                  />
                                {/if}

                                {#if showGlideRate}
                                  <OptionStepper
                                    label="GLIDE RATE"
                                    value={String(activeTarget.attr_beats ?? 8)}
                                    options={glideRateOptions}
                                    onchange={(val) =>
                                      touchDraft(
                                        (d) =>
                                          (d.targets[
                                            selectedTargetIdx
                                          ].attr_beats = Number(val)),
                                      )}
                                  />
                                {:else if !showNudge || showOnRelease}
                                  {@render releaseStepper(activeTarget, !showOnRelease)}
                                {/if}
                                {/if}

                                {#if showNudge}
                                  {@render nudgeModeButton(Boolean(activeTarget.nudge_values), activeParamDef.min)}
                                {:else if canToggleRangeRel}
                                  <button
                                    type="button"
                                    role="switch"
                                    aria-checked={Boolean(
                                      activeTarget.range_rel,
                                    )}
                                    aria-label="Range or Delta mode"
                                    class="curve-center-badge curve-center-btn"
                                    class:is-rel={Boolean(
                                      activeTarget.range_rel,
                                    )}
                                    onclick={toggleRangeRel}
                                    title={activeTarget.range_rel
                                      ? "DELTA mode (dMIN / dMAX) — tap to switch to RANGE"
                                      : "RANGE mode (MIN / MAX) — tap to switch to DELTA"}
                                  >
                                    <span
                                      class="curve-bg-layer"
                                      aria-hidden="true"
                                    >
                                      <CurvePlot
                                        circular={true}
                                        dimmed={!showCurve}
                                        min={isSingleValMode
                                          ? activeDomain.lo
                                          : activeTarget.min}
                                        max={activeTarget.max}
                                        domainMin={activeParamDef.min}
                                        domainMax={activeParamDef.max}
                                        curve={activeTarget.curve ?? "linear"}
                                        rangeRel={activeTarget.range_rel}
                                      />
                                    </span>
                                    <span
                                      class="curve-rel-overlay"
                                      aria-hidden="true"
                                    >
                                      <span class="curve-rel-main">
                                        {activeTarget.range_rel
                                          ? "DELTA"
                                          : "RANGE"}
                                      </span>
                                    </span>
                                  </button>
                                {:else}
                                  <div
                                    class="curve-center-badge"
                                    aria-hidden="true"
                                  >
                                    <CurvePlot
                                      circular={true}
                                      dimmed={!showCurve}
                                      min={isSingleValMode
                                        ? activeDomain.lo
                                        : activeTarget.min}
                                      max={activeTarget.max}
                                      domainMin={activeParamDef.min}
                                      domainMax={activeParamDef.max}
                                      curve={activeTarget.curve ?? "linear"}
                                      rangeRel={activeTarget.range_rel}
                                    />
                                  </div>
                                {/if}
                              </div>

                              <!-- Mode-specific Boolean Toggles -->
                              {#if activeTarget.mode === "glide"}
                                <button
                                  type="button"
                                  role="switch"
                                  aria-checked={Boolean(
                                    activeTarget.attr_return,
                                  )}
                                  class="toggle-row"
                                  class:on={Boolean(activeTarget.attr_return)}
                                  onclick={() =>
                                    touchDraft(
                                      (d) =>
                                        (d.targets[
                                          selectedTargetIdx
                                        ].attr_return =
                                          !d.targets[selectedTargetIdx]
                                            .attr_return),
                                    )}
                                >
                                  <span class="toggle-label">
                                    ON RELEASE: RETURN BACK
                                  </span>
                                  <span
                                    class="toggle-track"
                                    class:on={Boolean(activeTarget.attr_return)}
                                    aria-hidden="true"
                                  >
                                    <span class="toggle-thumb"></span>
                                  </span>
                                </button>
                              {/if}

                              {#if isRelSource && activeTarget.mode === "absolute"}
                                <button
                                  type="button"
                                  role="switch"
                                  aria-checked={Boolean(activeTarget.invert)}
                                  class="toggle-row"
                                  class:on={Boolean(activeTarget.invert)}
                                  onclick={() =>
                                    touchDraft(
                                      (d) =>
                                        (d.targets[selectedTargetIdx].invert =
                                          !d.targets[selectedTargetIdx].invert),
                                    )}
                                >
                                  <span class="toggle-label">
                                    INVERT DIRECTION
                                  </span>
                                  <span
                                    class="toggle-track"
                                    class:on={Boolean(activeTarget.invert)}
                                    aria-hidden="true"
                                  >
                                    <span class="toggle-thumb"></span>
                                  </span>
                                </button>
                              {/if}

                              {#if activeTarget.mode === "toggle"}
                                <button
                                  type="button"
                                  role="switch"
                                  aria-checked={Boolean(activeTarget.invert)}
                                  class="toggle-row"
                                  class:on={Boolean(activeTarget.invert)}
                                  onclick={() =>
                                    touchDraft(
                                      (d) =>
                                        (d.targets[selectedTargetIdx].invert =
                                          !d.targets[selectedTargetIdx].invert),
                                    )}
                                >
                                  <span class="toggle-label">
                                    INVERT TOGGLE
                                  </span>
                                  <span
                                    class="toggle-track"
                                    class:on={Boolean(activeTarget.invert)}
                                    aria-hidden="true"
                                  >
                                    <span class="toggle-thumb"></span>
                                  </span>
                                </button>
                              {/if}

                              {#if activeTarget.mode === "set"}
                                <button
                                  type="button"
                                  role="switch"
                                  aria-checked={Boolean(activeTarget.mom)}
                                  class="toggle-row"
                                  class:on={Boolean(activeTarget.mom)}
                                  onclick={() =>
                                    touchDraft(
                                      (d) =>
                                        (d.targets[selectedTargetIdx].mom =
                                          !d.targets[selectedTargetIdx].mom),
                                    )}
                                >
                                  <span class="toggle-label">
                                    MOMENTARY (RESTORE ON RELEASE)
                                  </span>
                                  <span
                                    class="toggle-track"
                                    class:on={Boolean(activeTarget.mom)}
                                    aria-hidden="true"
                                  >
                                    <span class="toggle-thumb"></span>
                                  </span>
                                </button>
                              {/if}

                              {#if showNudge}{@render nudgeSwitches(activeTarget)}{/if}
                            {/if}
                          </div>
                        </div>
                      {/if}
                    </div>
                    </div>
                  {/key}
                {/if}
              </div>
              {#if isWideDesktop}
                <button
                  type="button"
                  class="surface-rail surface-rail-btn"
                  class:open={targetOpen}
                  disabled={!activeTarget || !catalog}
                  aria-expanded={Boolean(activeTarget && catalog) && targetOpen}
                  aria-label={targetOpen
                    ? "Collapse Target controls"
                    : "Expand Target controls"}
                  onclick={() => togglePanel("target")}
                >
                  <span class="surface-rail-label">TARGET</span>
                  {#if activeTarget && catalog}
                    <svg
                      class="rail-chevron"
                      class:open={targetOpen}
                      viewBox="0 0 12 8"
                      width="12"
                      height="8"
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
                  {/if}
                </button>
              {:else}
                <div class="surface-rail" aria-hidden="true">
                  <span class="surface-rail-label">TARGET</span>
                </div>
              {/if}
            </section>
          </div>
          </div>
        </ScrollArea>
      {/key}
    {/if}
  </section>
</div>

<style>
  .ctrl-shell {
    height: 100%;
    display: flex;
    overflow: hidden;
  }

  @media (max-width: 440px), (orientation: landscape) and (max-width: 900px) {
    .ctrl-shell {
      --subnav-btn-w: var(--subnav-btn-w-sm);
    }
  }

  .list-pane {
    width: 100%;
    height: 100%;
    min-height: 0;
    overflow: hidden;
    display: flex;
    flex-direction: column;
    background: var(--stage-bg);
  }

  .detail-pane {
    display: none;
    width: 100%;
    height: 100%;
    flex-direction: column;
    overflow: hidden;
    background: var(--stage-bg);
  }

  .ctrl-shell.show-detail .list-pane {
    display: none;
  }

  .ctrl-shell.show-detail .detail-pane {
    display: flex;
  }

  @media (min-width: 860px) {
    .ctrl-shell {
      gap: 0;
    }

    .list-pane {
      display: flex !important;
      width: clamp(300px, 34%, 430px);
      flex-shrink: 0;
    }

    .detail-pane {
      display: flex !important;
      flex: 1;
      min-width: 0;
      border-left: 1px solid var(--surface-hairline);
      background-color: color-mix(
        in srgb,
        var(--surface-panel) 48%,
        var(--stage-bg)
      );
      background-image: radial-gradient(
        circle,
        color-mix(in srgb, var(--section-accent) 18%, transparent) 1px,
        transparent 1px
      );
      background-size: var(--empty-grid) var(--empty-grid);
      background-position: calc(var(--empty-grid) / 2) calc(var(--empty-grid) / 2);
    }
  }

  @media (orientation: landscape) {
    .ctrl-shell {
      gap: 0;
    }

    .list-pane,
    .detail-pane {
      display: flex !important;
      flex: 1 1 0;
      width: 50%;
      min-width: 0;
      border-left: 1px solid var(--surface-hairline);
    }

    .detail-pane {
      background-color: color-mix(
        in srgb,
        var(--surface-panel) 48%,
        var(--stage-bg)
      );
      background-image: radial-gradient(
        circle,
        color-mix(in srgb, var(--section-accent) 18%, transparent) 1px,
        transparent 1px
      );
      background-size: var(--empty-grid) var(--empty-grid);
      background-position: calc(var(--empty-grid) / 2) calc(var(--empty-grid) / 2);
    }
  }

  @media (min-width: 1280px) {
    .list-pane {
      flex: 0 0 auto;
      width: clamp(396px, 36%, 460px);
    }

    .detail-pane {
      flex: 1 1 auto;
      width: auto;
    }
  }

  /* Unified Flush Level-2 Subnav (equal row heights, zero border, zero gap, stepped shades) */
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
    padding: 0;
    background: var(--surface-panel);
    display: flex;
    align-items: stretch;
    justify-content: space-between;
    gap: 0;
  }

  .subnav-primary.is-dirty {
    background: #262204;
  }

  .subnav-left {
    display: flex;
    align-items: stretch;
    gap: 0;
    min-width: 0;
    flex: 1 1 auto;
  }

  .subnav-title {
    font-size: var(--text-sm);
    font-weight: 800;
    letter-spacing: 0.1em;
    color: var(--fg-0);
  }

  .subnav-title-pad {
    display: inline-flex;
    align-items: center;
    padding: 0 12px;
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
    background: var(--section-accent);
    color: var(--section-on-accent);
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
    color: var(--section-accent);
  }

  .subnav-drawer {
    display: flex;
    flex-direction: column;
    overflow: hidden;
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

  @media (max-width: 440px), (orientation: landscape) and (max-width: 900px) {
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

  .subnav-back-always {
    width: var(--subnav-row-h);
    padding: 0;
    background: #181818;
    border-right: 1px solid var(--bg-0);
    flex-shrink: 0;
  }

  .detail-lead-btn {
    width: var(--subnav-btn-w);
    background: #181818;
    border-right: 1px solid var(--bg-0);
    color: var(--fg-1);
    font-weight: 800;
  }

  .detail-lead-btn.is-cancel {
    background: #242424;
    color: var(--fg-0);
  }

  .subnav-btn.svc-save {
    background: var(--btn-amber-bg);
    color: #000000;
    font-weight: 800;
  }

  .subnav-btn.step-1 {
    background: #161616;
    color: var(--fg-1);
  }

  .subnav-btn.step-2 {
    background: #222222;
    color: var(--fg-0);
  }

  .subnav-btn.follow-on {
    background: #011947;
    color: #d7e0ff;
    font-weight: 800;
  }

  .subnav-btn.watch-rec {
    background: var(--btn-amber-bg);
    color: #000000;
    font-weight: 900;
    gap: 5px;
  }

  .rec-dot {
    width: 6px;
    height: 6px;
    border-radius: 50%;
    background: #000000;
    flex-shrink: 0;
    animation: recBlink 1s ease-in-out infinite;
  }

  .rec-dot.amber {
    background: var(--accent-amber);
  }

  @keyframes recBlink {
    0%,
    100% {
      opacity: 1;
    }
    50% {
      opacity: 0.25;
    }
  }

  .bulk-watch-bar {
    min-height: 36px;
    padding: 0 12px;
    background: #262204;
    border-top: 1px solid var(--bg-0);
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 8px;
  }

  .bulk-watch-info {
    display: flex;
    align-items: center;
    gap: 7px;
    min-width: 0;
    flex: 1 1 auto;
  }

  .bulk-watch-text {
    font-size: var(--text-sm);
    font-weight: 800;
    letter-spacing: 0.08em;
    color: var(--accent-amber);
  }

  .bulk-watch-meta {
    display: inline-flex;
    align-items: center;
    gap: 8px;
    flex-shrink: 0;
    font-size: var(--text-sm);
    font-weight: 800;
    letter-spacing: 0.08em;
  }

  .bulk-watch-count {
    padding: 1px 6px;
    background: var(--accent-amber);
    color: #000000;
    font-weight: 900;
  }

  .subnav-btn.svc-accent {
    background: var(--btn-accent-bg);
    color: var(--section-on-accent);
    font-weight: 800;
  }

  .subnav-btn.svc-danger {
    background: #35080b;
    color: #ff8a8f;
    font-weight: 800;
  }

  .subnav-select-row {
    min-height: var(--subnav-row-h);
    padding: 0;
    background: var(--surface-panel);
    border-top: 1px solid var(--bg-0);
    display: flex;
    align-items: stretch;
    justify-content: space-between;
    gap: 0;
  }

  .subnav-select-row.active {
    background: var(--surface-card);
  }

  .subnav-btn.select-trigger {
    background: var(--surface-control);
    color: var(--fg-0);
  }

  .batch-label {
    display: inline-flex;
    align-items: center;
    padding: 0 12px;
    font-size: var(--text-sm);
    font-weight: 800;
    letter-spacing: 0.1em;
    color: var(--fg-2);
  }

  .name-trigger {
    flex: 1 1 auto;
    background: transparent;
    border: none;
    border-radius: 0;
    min-height: var(--subnav-row-h);
    min-width: 0;
    padding: 0 12px;
    justify-content: flex-start;
    gap: 6px;
  }

  @media (hover: hover) and (pointer: fine) {
    .name-trigger:hover {
      background: rgba(255, 255, 255, 0.05);
    }
  }

  @media (hover: hover) and (pointer: fine) {
    .name-trigger:hover .rename-glyph {
      color: var(--fg-0);
      background: rgba(255, 255, 255, 0.1);
    }

    .name-trigger:hover .name-placeholder {
      color: var(--fg-1);
    }
  }

  .name-placeholder {
    color: var(--fg-2);
    font-weight: 700;
    transition: color 0.12s ease;
  }

  .rename-glyph {
    margin-left: auto;
    padding: 2px 6px;
    background: rgba(255, 255, 255, 0.05);
    font-size: var(--text-2xs);
    font-weight: 700;
    letter-spacing: 0.1em;
    color: var(--fg-2);
    line-height: 1.2;
    flex-shrink: 0;
    transition:
      color 0.12s ease,
      background 0.12s ease;
  }

  .dirty-star {
    color: var(--accent-amber);
    margin-left: 2px;
  }

  .subnav-context {
    min-height: var(--subnav-row-h);
    padding: 0;
    background: var(--surface-card);
    border-top: 1px solid var(--bg-0);
    display: flex;
    align-items: stretch;
    gap: 0;
  }

  .filter-bar {
    flex-direction: column;
    align-items: stretch;
    justify-content: center;
    gap: 0;
  }

  .filter-bar.picking {
    background: var(--surface-panel);
  }

  .filter-inline {
    display: flex;
    align-items: stretch;
    justify-content: space-between;
    gap: 0;
    min-height: var(--subnav-row-h);
  }

  .filter-chips-wrap {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    gap: 6px;
    min-width: 0;
    flex: 1 1 auto;
    padding: 4px 12px;
    background: var(--surface-card);
  }

  .filter-label {
    font-size: var(--text-sm);
    font-weight: 800;
    letter-spacing: 0.1em;
    color: var(--fg-2);
  }

  .filter-actions {
    display: flex;
    align-items: stretch;
    gap: 0;
    flex-shrink: 0;
  }

  .filter-act-btn {
    width: var(--subnav-btn-w);
    border: none;
    border-radius: 0;
    min-height: var(--subnav-row-h);
    height: 100%;
    padding: 0 4px;
    font-size: var(--text-sm);
    font-weight: 800;
    letter-spacing: 0.07em;
    color: var(--fg-0);
    white-space: nowrap;
    flex-shrink: 0;
  }

  @media (max-width: 440px) {
    .filter-act-btn {
      font-size: var(--text-xs);
      letter-spacing: 0.05em;
    }
  }

  @media (hover: hover) and (pointer: fine) {
    .filter-act-btn:hover:not(:disabled) {
      filter: brightness(1.14);
    }
  }

  .filter-act-btn.fstep-1 {
    background: #1e1e1e;
  }

  .filter-act-btn.fstep-2 {
    background: #282828;
  }

  .active-chip {
    background: var(--section-bg);
    border: none;
    border-radius: 0;
    min-height: 26px;
    padding: 2px 7px;
    font-size: var(--text-sm);
    font-weight: 800;
    letter-spacing: 0.04em;
    color: var(--fg-0);
    gap: 4px;
  }

  @media (hover: hover) and (pointer: fine) {
    .active-chip:hover {
      filter: brightness(1.2);
    }
  }

  .chip-x {
    color: var(--fg-2);
    font-weight: 700;
  }

  .filter-empty {
    font-size: var(--text-sm);
    color: var(--fg-2);
    letter-spacing: 0.08em;
  }

  .picker-cats {
    display: flex;
    align-items: stretch;
    gap: 0;
    overflow-x: auto;
    scrollbar-width: none;
    background: #161616;
  }

  .picker-cats::-webkit-scrollbar {
    display: none;
  }

  .cat-tab {
    background: transparent;
    border: none;
    border-radius: 0;
    min-height: var(--subnav-row-h);
    padding: 0 10px;
    font-size: var(--text-sm);
    font-weight: 600;
    letter-spacing: 0.08em;
    color: var(--fg-2);
    flex-shrink: 0;
  }

  .cat-tab.active {
    background: #242424;
    color: var(--fg-0);
    font-weight: 900;
  }

  .cat-done {
    margin-left: auto;
    width: var(--subnav-btn-w);
    background: var(--section-accent);
    border: none;
    border-radius: 0;
    min-height: var(--subnav-row-h);
    padding: 0 4px;
    font-size: var(--text-sm);
    font-weight: 800;
    letter-spacing: 0.07em;
    color: var(--section-on-accent);
    flex-shrink: 0;
  }

  :global(.picker-values-scroll) {
    flex: 0 1 auto !important;
    max-height: 110px;
    background: #0e0e0e;
  }

  .picker-values {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    gap: 4px 8px;
    padding: 6px 10px;
    background: #0e0e0e;
  }

  .val-chip {
    background: transparent;
    border: none;
    border-radius: 0;
    min-height: 30px;
    min-width: 28px;
    padding: 2px 7px;
    font-size: var(--text-md);
    font-weight: 800;
    color: var(--fg-1);
  }

  @media (hover: hover) and (pointer: fine) {
    .val-chip:hover {
      background: #222222;
      color: var(--fg-0);
    }
  }

  .val-chip.selected {
    background: var(--section-accent);
    color: var(--section-on-accent);
  }

  .hud-legend {
    flex-shrink: 0;
    padding: 0 2px 2px;
    font-size: var(--text-xs);
    font-weight: 700;
    letter-spacing: 0.1em;
    color: color-mix(in srgb, var(--fg-2) 68%, var(--stage-bg));
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
  }

  .list-body {
    flex: 1 0 auto;
    padding: 8px 8px 10px;
    display: flex;
    flex-direction: column;
    gap: 6px;
  }

  .map-item {
    flex-shrink: 0;
    background: var(--surface-card);
    border: 1px solid var(--surface-hairline);
    border-radius: var(--radius-xs);
    overflow: hidden;
    display: flex;
    flex-direction: column;
    transition:
      border-color 0.12s ease,
      background 0.12s ease;
  }

  .map-item.selected {
    background: var(--section-tint);
    border-color: var(--section-accent);
  }

  .map-item.editing {
    background: color-mix(
      in srgb,
      var(--section-accent) 26%,
      var(--surface-card)
    );
    border-color: var(--section-accent);
    box-shadow:
      inset -3px 0 0 var(--section-accent),
      0 0 0 1px color-mix(in srgb, var(--section-accent) 38%, transparent);
  }

  .map-item.editing.dirty {
    background: color-mix(
      in srgb,
      var(--accent-amber) 14%,
      var(--surface-card)
    );
    border-color: var(--accent-amber);
    box-shadow:
      inset -3px 0 0 var(--accent-amber),
      0 0 0 1px color-mix(in srgb, var(--accent-amber) 30%, transparent);
  }

  .map-item.draft-row {
    background: color-mix(
      in srgb,
      var(--accent-amber) 12%,
      var(--surface-card)
    );
    border: 1px dashed var(--accent-amber);
    box-shadow: inset -3px 0 0 var(--accent-amber);
  }

  .map-item.hot {
    border-color: var(--accent-cyan);
    box-shadow: 0 0 12px rgba(146, 225, 230, 0.22);
  }

  .map-item.editing.hot {
    border-color: var(--accent-cyan);
    box-shadow:
      inset -3px 0 0 var(--section-accent),
      0 0 12px rgba(146, 225, 230, 0.25);
  }

  .map-item.editing.dirty.hot {
    border-color: var(--accent-cyan);
    box-shadow:
      inset -3px 0 0 var(--accent-amber),
      0 0 12px rgba(146, 225, 230, 0.25);
  }

  .map-item.expanded {
    border-color: var(--section-accent);
  }

  .map-item.editing .dest-code,
  .map-item.draft-row .dest-code {
    color: var(--fg-0);
  }

  .map-row-shell {
    display: flex;
    align-items: stretch;
  }

  .led-bypass-btn {
    width: 18px;
    min-height: 0;
    padding: 6px 0;
    border: none;
    border-radius: 0;
    background: transparent;
    flex-shrink: 0;
    display: flex;
    align-items: stretch;
    justify-content: center;
    cursor: pointer;
  }

  @media (hover: hover) and (pointer: fine) {
    .led-bypass-btn:hover {
      background: rgba(255, 255, 255, 0.05);
    }
  }

  .led-bypass-btn:active {
    transform: none;
  }

  .led-bar {
    width: 3px;
    background: #2e2e2e;
    transition:
      background 0.12s ease,
      box-shadow 0.12s ease;
  }

  .led-bypass-btn.on .led-bar {
    background: var(--section-accent);
    box-shadow: 0 0 6px var(--section-border);
  }

  .led-bypass-btn.draft-led {
    cursor: default;
    pointer-events: none;
  }

  .led-bypass-btn.draft-led .led-bar {
    background: var(--accent-amber);
    box-shadow: 0 0 6px rgba(251, 230, 1, 0.45);
  }

  .map-row {
    position: relative;
    flex: 1;
    min-width: 0;
    overflow: hidden;
    padding: 9px 10px 9px 4px;
    display: flex;
    align-items: center;
    gap: 8px;
    cursor: pointer;
    user-select: none;
    touch-action: pan-y;
    transition: opacity 0.14s ease;
  }

  .map-content {
    position: relative;
    z-index: 1;
    flex: 1;
    min-width: 0;
    display: flex;
    flex-direction: column;
    gap: 3px;
  }

  .map-name {
    font-size: var(--text-sm);
    font-weight: 800;
    line-height: 1.25;
    letter-spacing: 0.06em;
    color: var(--fg-0);
  }

  .map-route {
    display: flex;
    align-items: flex-start;
    gap: 6px;
    min-width: 0;
  }

  .map-row.draft-card-row {
    cursor: default;
  }

  .row-edit-meta {
    position: relative;
    z-index: 1;
    margin-left: auto;
    flex-shrink: 0;
    display: inline-flex;
    align-items: center;
    gap: 5px;
    align-self: center;
  }

  .row-draft-badge {
    padding: 1px 5px;
    border-radius: var(--radius-xs);
    background: var(--accent-amber);
    color: #000000;
    font-size: var(--text-sm);
    font-weight: 900;
    letter-spacing: 0.1em;
    line-height: 1.3;
  }

  .row-edit-arrow {
    font-size: var(--text-md);
    font-weight: 900;
    line-height: 1;
    color: var(--section-accent);
  }

  .map-item.editing.dirty .row-edit-arrow,
  .map-item.draft-row .row-edit-arrow {
    color: var(--accent-amber);
  }

  .map-row.disabled {
    opacity: 0.36;
  }

  .row-hold-fill {
    position: absolute;
    inset: 0 auto 0 0;
    background: linear-gradient(
      90deg,
      rgba(30, 105, 246, 0) 0%,
      rgba(30, 105, 246, 0.34) 100%
    );
    pointer-events: none;
  }

  .row-actions {
    display: grid;
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: 0;
    border-top: 1px solid var(--bg-0);
    overflow: hidden;
  }

  .ra-btn {
    min-height: 42px;
    height: 42px;
    padding: 0 6px;
    border: none;
    border-radius: 0;
    font-size: var(--text-sm);
    font-weight: 800;
    letter-spacing: 0.08em;
    white-space: nowrap;
  }

  @media (hover: hover) and (pointer: fine) {
    .ra-btn:hover:not(:disabled) {
      filter: brightness(1.15);
    }
  }

  .ra-btn:active:not(:disabled) {
    transform: none;
    filter: brightness(1.22);
  }

  .ra-clone {
    background: #1b1b1b;
    color: var(--fg-0);
  }

  .ra-del {
    background: #35080b;
    color: #ff8a8f;
  }

  .select-check {
    position: relative;
    z-index: 1;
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
    color: var(--section-on-accent);
    margin-top: 1px;
  }

  .select-check.checked {
    background: var(--section-accent);
    border-color: var(--section-accent);
  }

  .map-src {
    position: relative;
    z-index: 1;
    flex-shrink: 0;
    display: inline-flex;
    align-items: center;
    gap: 6px;
    font-size: var(--text-sm);
    line-height: 1.5;
    white-space: nowrap;
  }

  .map-src-head {
    line-height: 1.25;
  }

  .map-src-head .src-code {
    font-weight: 800;
    color: var(--fg-0);
    letter-spacing: 0.06em;
  }

  .map-src-head .gate-code {
    font-weight: 800;
  }

  .src-code {
    font-weight: 700;
    color: var(--fg-1);
    letter-spacing: 0.04em;
  }

  .gate-code {
    font-weight: 700;
    color: var(--accent-cyan);
    letter-spacing: 0.04em;
  }

  .src-arrow {
    color: var(--fg-3);
  }

  .map-dests {
    position: relative;
    z-index: 1;
    flex: 1;
    min-width: 0;
    display: flex;
    flex-wrap: wrap;
    align-items: baseline;
    gap: 2px 10px;
  }

  .dest-code {
    font-size: var(--text-sm);
    line-height: 1.5;
    color: var(--fg-2);
    letter-spacing: 0.03em;
    max-width: 100%;
  }

  .dest-more {
    font-size: var(--text-xs);
    line-height: 1.5;
    font-weight: 700;
    color: var(--section-accent);
    letter-spacing: 0.06em;
    white-space: nowrap;
  }

  .detail-body {
    flex: 1 0 auto;
    padding: 8px 0 env(safe-area-inset-bottom, 0px);
    display: flex;
    flex-direction: column;
    gap: 0;
  }

  .inspector-grid {
    display: grid;
    grid-template-columns: 1fr;
    gap: var(--sp-2);
  }

  .surface-block {
    display: flex;
    align-items: stretch;
    background: var(--surface-panel);
    padding: 0;
    border: none;
    border-top: 1px solid var(--surface-hairline);
    border-radius: 0;
  }

  .surface-dest {
    border-top: 1px solid var(--section-accent);
  }

  .surface-rail {
    width: var(--subnav-btn-w);
    flex-shrink: 0;
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    gap: 8px;
    user-select: none;
    -webkit-user-select: none;
    border-left: 1px solid var(--bg-0);
  }

  .surface-rail-btn {
    border: none;
    border-left: 1px solid var(--bg-0);
    border-radius: 0;
    padding: 8px 0;
    cursor: pointer;
    transition:
      background 0.12s ease,
      color 0.12s ease,
      filter 0.12s ease;
  }

  .surface-rail-btn:active:not(:disabled) {
    transform: none;
    filter: brightness(1.2);
  }

  .surface-rail-btn:disabled {
    background-image: none !important;
    opacity: 0.45;
  }

  .surface-src .surface-rail {
    background: #111111;
    color: var(--fg-2);
    min-height: 96px;
  }

  .surface-src .surface-rail-btn.open {
    background: #191919;
    border-color: var(--bg-0);
    color: var(--fg-0);
  }

  @media (hover: hover) and (pointer: fine) {
    .surface-src .surface-rail-btn:hover:not(:disabled) {
      background: #191919;
      border-color: var(--bg-0);
      color: var(--fg-0);
    }
  }

  .surface-dest .surface-rail {
    background: var(--section-bg);
    color: #d7e0ff;
    min-height: 136px;
  }

  @media (min-width: 1280px) {
    .surface-dest .surface-rail {
      min-height: 96px;
    }
  }

  .surface-dest .surface-rail-btn.open {
    background: color-mix(in srgb, var(--section-accent) 26%, var(--section-bg));
    border-color: var(--bg-0);
    color: #ffffff;
  }

  @media (hover: hover) and (pointer: fine) {
    .surface-dest .surface-rail-btn:hover:not(:disabled) {
      background: color-mix(in srgb, var(--section-accent) 26%, var(--section-bg));
      border-color: var(--bg-0);
      color: #ffffff;
    }
  }

  .surface-rail-label {
    writing-mode: vertical-rl;
    font-size: var(--text-md);
    font-weight: 900;
    letter-spacing: 0.24em;
    text-transform: uppercase;
    white-space: nowrap;
    line-height: 1;
    padding: 4px 0;
  }

  .rail-chevron {
    color: var(--section-accent);
    flex-shrink: 0;
    transition: transform 0.16s ease;
  }

  .surface-dest .rail-chevron {
    color: #ffffff;
  }

  .rail-chevron.open {
    transform: rotate(180deg);
  }

  .surface-stack {
    flex: 1;
    min-width: 0;
    display: flex;
    flex-direction: column;
    gap: 0;
  }

  .surface-stack > :global(*) + :global(*) {
    border-top: 1px solid var(--bg-0);
  }

  .toggle-row {
    width: 100%;
    height: var(--inspector-row-h);
    min-height: var(--inspector-row-h);
    padding: 0 14px;
    background: var(--surface-card);
    border: none;
    border-radius: 0;
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 12px;
    cursor: pointer;
    transition: background 0.12s ease;
  }

  @media (hover: hover) and (pointer: fine) {
    .toggle-row:hover {
      background: var(--surface-control);
    }
  }

  .toggle-row:active {
    transform: none;
  }

  .toggle-row.on {
    background: var(--section-tint);
  }

  .toggle-label {
    font-size: var(--text-sm);
    font-weight: 800;
    letter-spacing: 0.12em;
    color: var(--fg-1);
    text-transform: uppercase;
  }

  .toggle-row.on .toggle-label {
    color: var(--fg-0);
  }

  .toggle-track {
    width: 44px;
    height: 24px;
    border-radius: 0;
    background: #242424;
    padding: 3px;
    display: inline-flex;
    align-items: center;
    flex-shrink: 0;
    transition: background 0.15s ease;
  }

  .toggle-track.on {
    background: var(--section-accent);
  }

  .toggle-thumb {
    width: 18px;
    height: 18px;
    border-radius: 0;
    background: var(--fg-2);
    transition:
      transform 0.15s ease,
      background 0.15s ease;
  }

  .toggle-track.on .toggle-thumb {
    transform: translateX(20px);
    background: var(--section-on-accent);
  }

  .collapse-pair {
    width: 100%;
    display: flex;
    flex-direction: column;
    gap: 0;
  }

  .collapse-pair > .collapse-group + .collapse-group {
    border-top: 1px solid var(--bg-0);
  }

  @media (min-width: 1280px) {
    .collapse-pair {
      display: grid;
      grid-template-columns: repeat(2, minmax(0, 1fr));
      align-items: stretch;
    }

    .collapse-pair > .collapse-group + .collapse-group {
      border-top: none;
      border-left: 1px solid var(--bg-0);
    }
  }

  .collapse-group {
    width: 100%;
    min-width: 0;
    background: var(--surface-panel);
    display: flex;
    flex-direction: column;
  }

  .collapse-head {
    width: 100%;
    height: var(--inspector-row-h);
    min-height: var(--inspector-row-h);
    padding: 0 14px;
    background: var(--surface-card);
    border: none;
    border-radius: 0;
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 12px;
    cursor: pointer;
    transition: background 0.12s ease;
  }

  @media (hover: hover) and (pointer: fine) {
    .collapse-head:hover:not(.desktop-static) {
      background: var(--surface-control);
      border-color: transparent;
    }
  }

  .collapse-head.desktop-static {
    cursor: default;
  }

  @media (hover: hover) and (pointer: fine) {
    .collapse-head.desktop-static:hover {
      background: var(--surface-card);
      border-color: transparent;
    }
  }

  .collapse-head:active {
    transform: none;
  }

  .collapse-head:disabled {
    background-color: #121212;
    opacity: 0.48;
  }

  .collapse-head:disabled .collapse-chevron {
    color: var(--fg-3);
  }

  .collapse-title {
    font-size: var(--text-sm);
    font-weight: 800;
    letter-spacing: 0.14em;
    color: var(--fg-0);
    text-transform: uppercase;
    flex-shrink: 0;
  }

  .collapse-right {
    display: inline-flex;
    align-items: center;
    gap: 10px;
    min-width: 0;
  }

  .collapse-summary {
    font-family: var(--font-mono);
    font-size: var(--text-sm);
    font-weight: 700;
    letter-spacing: 0.08em;
    color: var(--fg-2);
    text-align: right;
    min-width: 0;
  }

  .collapse-chevron {
    color: var(--section-accent);
    flex-shrink: 0;
    transition: transform 0.16s ease;
  }

  .collapse-chevron.open {
    transform: rotate(180deg);
  }

  .collapse-body {
    overflow: hidden;
    padding: 6px;
  }

  .source-quad {
    position: relative;
    width: 100%;
    max-width: 520px;
    margin: 0 auto;
    aspect-ratio: 1 / 1;
    container-type: inline-size;
    display: grid;
    grid-template-columns: repeat(2, minmax(0, 1fr));
    grid-template-rows: repeat(2, minmax(0, 1fr));
    gap: 6px;
  }

  .source-quad :global(.option-card),
  .source-quad :global(.stepper-card) {
    height: 100%;
    aspect-ratio: auto;
  }

  .learn-center-btn {
    position: absolute;
    left: 50%;
    top: 50%;
    transform: translate(-50%, -50%);
    z-index: 4;
    width: clamp(54px, 18cqi, 80px);
    height: clamp(54px, 18cqi, 80px);
    min-height: 0;
    padding: 0;
    border: none;
    border-radius: 50%;
    background: #2a2604;
    color: var(--accent-amber);
    box-shadow: 0 0 0 6px var(--surface-panel);
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    gap: 2px;
    line-height: 1;
  }

  @media (hover: hover) and (pointer: fine) {
    .learn-center-btn:hover:not(:disabled) {
      background: #3a3406;
      border-color: transparent;
    }
  }

  .learn-center-btn:active:not(:disabled) {
    transform: translate(-50%, -50%) scale(0.95);
  }

  .learn-center-btn.solid {
    background: var(--accent-amber);
    color: #000000;
  }

  .learn-main {
    font-size: var(--text-sm);
    font-weight: 900;
    letter-spacing: 0.08em;
  }

  .learn-sub {
    font-size: var(--text-2xs);
    font-weight: 800;
    letter-spacing: 0.12em;
    opacity: 0.75;
  }

  .dest-carousel {
    display: flex;
    align-items: stretch;
    width: 100%;
    height: var(--inspector-row-h);
    min-height: var(--inspector-row-h);
    background: #141414;
  }

  .dest-nav-btn {
    width: 40px;
    height: var(--inspector-row-h);
    min-height: var(--inspector-row-h);
    padding: 0;
    flex-shrink: 0;
    background: #1b1b1b;
    border: none;
    border-radius: 0;
    font-size: var(--text-md);
    font-weight: 800;
    color: var(--fg-1);
  }

  @media (hover: hover) and (pointer: fine) {
    .dest-nav-btn:hover:not(:disabled) {
      background: #262626;
      color: var(--fg-0);
    }
  }

  .dest-nav-btn:active:not(:disabled) {
    transform: none;
    filter: brightness(1.16);
  }

  .dest-center-btn {
    position: relative;
    flex: 1;
    min-width: 0;
    height: var(--inspector-row-h);
    min-height: var(--inspector-row-h);
    padding: 0 10px;
    background: var(--surface-control);
    border: none;
    border-radius: 0;
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    gap: 2px;
    overflow: hidden;
    touch-action: pan-y;
    transition: background 0.12s ease;
  }

  .dest-center-btn::after {
    content: "";
    position: absolute;
    right: 4px;
    bottom: 4px;
    width: 0;
    height: 0;
    border-style: solid;
    border-width: 0 0 6px 6px;
    border-color: transparent transparent #585858 transparent;
    pointer-events: none;
  }

  @media (hover: hover) and (pointer: fine) {
    .dest-center-btn:hover {
      background: var(--surface-control-hover);
    }
  }

  @media (hover: hover) and (pointer: fine) {
    .dest-center-btn:hover::after {
      border-color: transparent transparent var(--section-accent) transparent;
    }
  }

  .dest-center-btn:active {
    transform: none;
  }

  .dest-center-top {
    max-width: 100%;
    display: inline-flex;
    align-items: baseline;
    justify-content: center;
    gap: 6px;
    min-width: 0;
  }

  .dest-center-top.slide-left {
    animation: destSlideLeft 130ms cubic-bezier(0.22, 1, 0.36, 1);
  }

  .dest-center-top.slide-right {
    animation: destSlideRight 130ms cubic-bezier(0.22, 1, 0.36, 1);
  }

  .dest-center-val {
    font-size: var(--text-sm);
    font-weight: 800;
    letter-spacing: 0.1em;
    color: var(--fg-0);
    line-height: 1.15;
    min-width: 0;
  }

  @keyframes destSlideLeft {
    from {
      transform: translateX(18px);
      opacity: 0.2;
    }
    to {
      transform: translateX(0);
      opacity: 1;
    }
  }

  @keyframes destSlideRight {
    from {
      transform: translateX(-18px);
      opacity: 0.2;
    }
    to {
      transform: translateX(0);
      opacity: 1;
    }
  }

  .dest-center-count {
    font-family: var(--font-mono);
    font-size: var(--text-sm);
    font-weight: 800;
    letter-spacing: 0.1em;
    color: var(--section-accent);
    line-height: 1;
    flex-shrink: 0;
  }

  .dest-strip-act {
    width: 42px;
    height: var(--inspector-row-h);
    min-height: var(--inspector-row-h);
    padding: 0;
    flex-shrink: 0;
    border: none;
    border-radius: 0;
    font-size: var(--text-lg);
    font-weight: 800;
    line-height: 1;
  }

  .dest-strip-act:active {
    transform: none;
    filter: brightness(1.14);
  }

  .dest-strip-act.act-add {
    background: #1b1b1b;
    color: var(--section-accent);
  }

  @media (hover: hover) and (pointer: fine) {
    .dest-strip-act.act-add:hover {
      background: #262626;
    }
  }

  .dest-strip-act.act-del {
    background: #35080b;
    color: #ff8a8f;
  }

  @media (hover: hover) and (pointer: fine) {
    .dest-strip-act.act-del:hover {
      background: #4a0c10;
    }
  }

  .shaping-stack {
    display: flex;
    flex-direction: column;
    gap: 6px;
  }

  .curve-center-badge {
    position: absolute;
    left: 50%;
    top: 50%;
    transform: translate(-50%, -50%);
    z-index: 4;
    width: clamp(54px, 18cqi, 80px);
    height: clamp(54px, 18cqi, 80px);
    border-radius: 50%;
    box-shadow: 0 0 0 6px var(--surface-panel);
    pointer-events: none;
    overflow: hidden;
  }

  .curve-center-btn {
    pointer-events: auto;
    min-height: 0;
    padding: 0;
    background: #0b0b0b;
    border: 1.5px solid color-mix(in srgb, var(--fg-2) 45%, transparent);
    display: flex;
    align-items: center;
    justify-content: center;
    cursor: pointer;
    transition:
      border-color 0.14s ease,
      filter 0.12s ease,
      transform 0.08s ease;
  }

  @media (hover: hover) and (pointer: fine) {
    .curve-center-btn:hover:not(:disabled) {
      background: #0b0b0b;
      border-color: var(--accent-cyan);
      filter: brightness(1.12);
    }
  }

  .curve-center-btn:active:not(:disabled) {
    transform: translate(-50%, -50%) scale(0.95);
  }

  .curve-center-btn:is(.is-rel, .is-list) {
    border-color: var(--accent-cyan);
    box-shadow:
      0 0 0 6px var(--surface-panel),
      0 0 12px rgba(146, 225, 230, 0.28);
  }

  .curve-bg-layer {
    position: absolute;
    inset: 0;
    display: block;
    opacity: 0.78;
    pointer-events: none;
    transition: opacity 0.14s ease;
  }

  .curve-center-btn.is-rel .curve-bg-layer {
    opacity: 0.55;
  }

  .curve-rel-overlay {
    position: relative;
    z-index: 1;
    width: 100%;
    height: 100%;
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    gap: 2px;
    line-height: 1;
    background: radial-gradient(
      circle,
      rgba(6, 10, 18, 0.72) 0%,
      rgba(6, 10, 18, 0.32) 68%,
      transparent 100%
    );
    pointer-events: none;
  }

  .curve-center-btn:is(.is-rel, .is-list) .curve-rel-overlay {
    background: radial-gradient(
      circle,
      rgba(10, 34, 40, 0.78) 0%,
      rgba(146, 225, 230, 0.16) 72%,
      rgba(146, 225, 230, 0.08) 100%
    );
  }

  .curve-rel-main {
    font-size: clamp(9.5px, 3.2cqi, 11px);
    font-weight: 900;
    letter-spacing: 0.1em;
    color: var(--fg-0);
    text-shadow: 0 1px 3px rgba(0, 0, 0, 0.9);
  }

  .curve-center-btn:is(.is-rel, .is-list) .curve-rel-main {
    color: var(--accent-cyan);
  }

  .shaping-steppers {
    display: grid;
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: 6px;
  }

  .info-strip {
    min-height: var(--inspector-row-h);
    padding: 10px 14px;
    display: flex;
    align-items: center;
    background: #111111;
    border: none;
    border-radius: 0;
    font-size: var(--text-sm);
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
    white-space: pre-wrap;
    justify-content: center;
    gap: 12px;
    flex: 1 0 auto;
    height: 100%;
  }

  .empty-detail {
    --empty-bg: color-mix(in srgb, var(--surface-panel) 48%, var(--stage-bg));
    --empty-fade: calc(var(--empty-grid) * 3);
    position: relative;
    width: 100%;
    padding: var(--empty-grid) 0;
    gap: var(--empty-grid);
    background-color: var(--empty-bg);
    background-image: radial-gradient(
      circle,
      color-mix(in srgb, var(--section-accent) 18%, transparent) 1px,
      transparent 1px
    );
    background-size: var(--empty-grid) var(--empty-grid);
    background-position: 50% 50%;
  }

  .empty-detail::before {
    content: "";
    position: absolute;
    inset: 0;
    pointer-events: none;
    background-image:
      linear-gradient(to bottom, var(--empty-bg) 0%, transparent var(--empty-fade)),
      linear-gradient(to top, var(--empty-bg) 0%, transparent var(--empty-fade)),
      linear-gradient(to right, var(--empty-bg) 0%, transparent var(--empty-fade)),
      linear-gradient(to left, var(--empty-bg) 0%, transparent var(--empty-fade));
  }

  .empty-title {
    position: relative;
    z-index: 1;
    display: inline-flex;
    align-items: center;
    justify-content: center;
    width: calc(var(--empty-grid) * 17);
    max-width: 100%;
    height: var(--empty-grid);
    line-height: var(--empty-grid);
    background: var(--empty-bg);
    font-size: var(--text-sm);
    font-weight: 800;
    color: var(--fg-2);
    letter-spacing: 0.1em;
    white-space: nowrap;
  }

  .empty-cta-btn {
    position: relative;
    z-index: 1;
    width: calc(var(--empty-grid) * 11);
    height: calc(var(--empty-grid) * 3);
    min-height: calc(var(--empty-grid) * 3);
    padding: 0 var(--empty-grid);
    border: none;
    border-radius: 0;
    background: var(--btn-accent-bg);
    color: var(--section-on-accent);
    font-size: var(--text-sm);
    font-weight: 800;
    letter-spacing: 0.1em;
    text-transform: uppercase;
  }

  @media (hover: hover) and (pointer: fine) {
    .empty-cta-btn:hover:not(:disabled) {
      background: var(--btn-accent-bg);
      border-color: transparent;
      filter: brightness(1.12);
    }
  }

  .empty-cta-btn:active:not(:disabled) {
    transform: none;
    filter: brightness(1.18);
  }

  .truncate {
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
  }
</style>
