<script lang="ts">
  import { onMount, onDestroy } from "svelte";
  import { slide } from "svelte/transition";
  import { greipr, type SelectOption } from "@/state/greiprStore.svelte";
  import NumberStepper from "@/components/NumberStepper.svelte";
  import OptionStepper from "@/components/OptionStepper.svelte";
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
    Dt2ParamDef,
    FeedbackDest,
    FeedbackMode,
    FeedbackRule,
    LearnCapture,
    SysStateDef,
    TrackRef,
  } from "@/types/greipr";

  const snap = $derived(greipr.snapshot);
  const catalog = $derived(greipr.catalog);
  const rules = $derived(snap?.feedback_rules ?? []);
  const learn = $derived(snap?.learn);

  type FilterCategory = "port" | "tracks" | "cc" | "note";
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
  let selectMode = $state(false);
  let selectedIds = $state<number[]>([]);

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
  let draft = $state<FeedbackRule | null>(null);
  let draftIsNew = $state(false);
  let draftIndex = $state<number | null>(null);
  let draftDirty = $state(false);
  let draftKey = $state(0);
  let selectedDestIdx = $state(0);
  let destSlideDir = $state<"left" | "right" | "none">("none");
  let destSlideKey = $state(0);
  let renameOpen = $state(false);

  type FdbkAccordionPanel = "source" | "midi" | "shaping" | null;
  let openPanel = $state<FdbkAccordionPanel>(null);
  let detailBodyEl = $state<HTMLDivElement | null>(null);

  const midiOpen = $derived(
    isWideDesktop
      ? openPanel === "midi" || openPanel === "shaping"
      : openPanel === "midi",
  );
  const shapingOpen = $derived(
    isWideDesktop
      ? openPanel === "midi" || openPanel === "shaping"
      : openPanel === "shaping",
  );

  function togglePanel(panel: Exclude<FdbkAccordionPanel, null>) {
    if (isWideDesktop && (panel === "midi" || panel === "shaping")) {
      openPanel =
        openPanel === "midi" || openPanel === "shaping" ? null : "midi";
      return;
    }
    openPanel = openPanel === panel ? null : panel;
  }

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
            message: "Discard unsaved edits to this feedback rule?",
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
    greipr.hideBottomBar = false;
    greipr.draftLeaveGuard = null;
    cancelRowHold();
    if (pendingSelectTimer) {
      clearTimeout(pendingSelectTimer);
      pendingSelectTimer = null;
    }
  });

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

  let lastLoadedCoreKey = "";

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
    } else {
      draft = null;
      draftIndex = null;
      lastLoadedCoreKey = "";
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
    renameOpen = false;
    if (preserveCursor) {
      selectedDestIdx = Math.max(
        0,
        Math.min(selectedDestIdx, Math.max(0, cloned.dests.length - 1)),
      );
    } else {
      draftKey += 1;
      selectedDestIdx = 0;
      openPanel = null;
    }
  }

  function selectRule(idx: number) {
    if (!draftIsNew && draftIndex === idx && draft !== null) {
      mobileView = "detail";
      return;
    }
    if (draftDirty) {
      greipr.askConfirm({
        title: "DISCARD DRAFT?",
        message: "Discard unsaved edits to this feedback rule?",
        confirmLabel: "DISCARD",
        danger: true,
        onConfirm: () => {
          greipr.stopLearn();
          draftDirty = false;
          draftIsNew = false;
          greipr.selectedFeedbackIdx = idx;
          loadDraft(idx);
          mobileView = "detail";
        },
      });
      return;
    }
    greipr.stopLearn();
    greipr.selectedFeedbackIdx = idx;
    loadDraft(idx);
    mobileView = "detail";
  }

  function createEmptyDest(): FeedbackDest {
    return {
      port: 2,
      type: "note",
      channel: 1,
      number: 0,
      mode: "gate",
      min: 0,
      max: 127,
      threshold: 1,
      out_val: 127,
      invert: false,
    };
  }

  function startNewRule() {
    if (draftDirty) {
      greipr.showToast("Save or Cancel current draft first", "warn");
      return;
    }
    if (selectMode) exitSelectMode();
    greipr.stopLearn();
    draft = {
      id: 0,
      name: "",
      enabled: true,
      source: {
        track: "",
        parameter_id: "",
      },
      dests: [createEmptyDest()],
    };
    draftKey += 1;
    draftIsNew = true;
    draftIndex = null;
    draftDirty = true;
    renameOpen = false;
    selectedDestIdx = 0;
    openPanel = null;
    mobileView = "detail";
  }

  function closeDetail() {
    greipr.stopLearn();
    greipr.selectedFeedbackIdx = null;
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
      greipr.selectedFeedbackIdx !== null &&
      rules[greipr.selectedFeedbackIdx]
    ) {
      loadDraft(greipr.selectedFeedbackIdx);
      if (wasNew) mobileView = "list";
    } else {
      greipr.selectedFeedbackIdx = null;
      draft = null;
      draftIndex = null;
      openPanel = null;
      lastLoadedCoreKey = "";
      mobileView = "list";
    }
    greipr.showToast(
      wasNew ? "New rule cancelled" : "Changes reverted",
      "info",
    );
  }

  function saveDraft() {
    if (!draft) return;
    if (!draft.source.track || !draft.source.parameter_id) {
      greipr.showToast("Pick or Learn a DT2 / SYS Source first", "warn");
      return;
    }
    greipr.stopLearn();
    const toSave: FeedbackRule = {
      ...draft,
      name: (draft.name || "").trim().toUpperCase(),
    };
    if (draftIsNew || draftIndex === null) {
      greipr.addFeedback(toSave);
      draftIsNew = false;
      draftDirty = false;
      const newIdx = (greipr.snapshot?.feedback_rules.length ?? 1) - 1;
      draftIndex = newIdx;
      greipr.selectedFeedbackIdx = newIdx;
      loadDraft(newIdx);
      greipr.showToast("Feedback rule created", "ok");
    } else {
      greipr.replaceFeedback(draftIndex, toSave);
      draftDirty = false;
      loadDraft(draftIndex, true);
      greipr.showToast("Feedback rule saved", "ok");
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
    if (draft.source.track === "sys") {
      return (
        catalog.sys_states.find((s) => s.id === draft!.source.parameter_id) ??
        null
      );
    }
    for (const sec of catalog.dt2_sections) {
      const p = sec.params.find((x) => x.id === draft!.source.parameter_id);
      if (p) return p;
    }
    return null;
  });

  const srcMin = $derived(srcSpec?.min ?? 0);
  const srcMax = $derived(srcSpec?.max ?? 127);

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

  const eligibleSections = $derived.by(() => {
    if (!catalog || !draft) return [];
    return sectionsForTrack(draft.source.track);
  });

  function toggleLearn(mode: "fdbk_src" | "fdbk_dst") {
    if (learn?.active && learn.mode === mode) {
      greipr.stopLearn();
      return;
    }
    greipr.startLearn(mode, (cap: LearnCapture) => {
      if (mode === "fdbk_src" && cap.parameter_id) {
        touchDraft((d) => {
          d.source.track = cap.track ?? 1;
          d.source.parameter_id = cap.parameter_id!;
        });
        greipr.showToast(`FDBK SRC: ${cap.track} ${cap.parameter_id}`, "ok");
      } else if (mode === "fdbk_dst") {
        touchDraft((d) => {
          const dst = d.dests[selectedDestIdx];
          if (!dst) return;
          dst.port = cap.port ?? dst.port;
          dst.type = cap.type === "note" ? "note" : "cc";
          dst.channel = cap.channel ?? 1;
          dst.number = cap.number ?? 0;
        });
        greipr.showToast(
          `DST LEARNED (CH${cap.channel} #${cap.number})`,
          "ok",
        );
      }
    });
  }

  function addDest() {
    touchDraft((d) => {
      d.dests.push(createEmptyDest());
      destSlideDir = "left";
      destSlideKey += 1;
      selectedDestIdx = d.dests.length - 1;
    });
  }

  function removeDest(idx: number) {
    if (!draft || draft.dests.length <= 1) return;
    touchDraft((d) => {
      d.dests.splice(idx, 1);
      destSlideDir = "right";
      destSlideKey += 1;
      selectedDestIdx = Math.max(
        0,
        Math.min(selectedDestIdx, d.dests.length - 1),
      );
    });
  }

  function stepDestTo(nextIdx: number) {
    if (!draft) return;
    const clamped = Math.max(0, Math.min(draft.dests.length - 1, nextIdx));
    if (clamped === selectedDestIdx) return;
    destSlideDir = clamped > selectedDestIdx ? "left" : "right";
    destSlideKey += 1;
    selectedDestIdx = clamped;
  }

  const paramById = $derived.by(() => {
    const map = new Map<string, Dt2ParamDef>();
    if (!catalog) return map;
    for (const sec of catalog.dt2_sections) {
      for (const p of sec.params) map.set(p.id, p);
    }
    return map;
  });

  const FDBK_TRACK_OPTIONS = $derived.by<SelectOption[]>(() => {
    const total = catalog?.device?.total_tracks ?? 16;
    const codes = catalog?.device?.track_labels;
    const labels = catalog?.device?.track_long_labels;
    return [
      { value: "", code: "---", label: "Unassigned (Select or LEARN)" },
      { value: "sys", code: "SYS", label: "System Greipr State" },
      { value: "current", code: "CUR", label: "Active Track (Current)" },
      { value: "auto", code: "AUT", label: "Auto Channel" },
      { value: "fx", code: "GFX", label: "Global FX Channel" },
      ...Array.from({ length: total }, (_, i) => ({
        value: String(i + 1),
        code: codes?.[i] ?? `T${pad2(i + 1)}`,
        label: labels?.[i] ?? `Track ${i + 1}`,
      })),
    ];
  });

  const FDBK_TYPE_OPTIONS: SelectOption[] = [
    { value: "note", code: "NOTE", label: "Note (Pad / Button / LED)" },
    { value: "cc", code: "CCAB", label: "CC (Ring / Fader / Meter)" },
  ];

  const FDBK_MODE_OPTIONS: SelectOption[] = [
    { value: "value", code: "VAL", label: "Value — Scale 0..127" },
    { value: "gate", code: "GAT", label: "Gate — On/Off Threshold" },
    { value: "range", code: "RNG", label: "Range — Active Window" },
  ];

  const activeSectionDef = $derived.by(() => {
    if (!draft || draft.source.track === "" || draft.source.track === "sys")
      return null;
    if (eligibleSections.length === 0) return null;
    return (
      eligibleSections.find((s) =>
        s.params.some((p) => p.id === draft!.source.parameter_id),
      ) ?? eligibleSections[0]
    );
  });

  const srcSectionOptions = $derived.by<SelectOption[]>(() => {
    if (!draft || draft.source.track === "") {
      return [{ value: "", code: "---", label: "Select Track First" }];
    }
    if (draft.source.track === "sys") {
      return [{ value: "sys", code: "SYS", label: "System Greipr States" }];
    }
    return eligibleSections.map((s) => ({
      value: s.id,
      code: shortSectionCode(s.id),
      label: fullSectionLabel(s.id, s.label),
    }));
  });

  const srcParamOptions = $derived.by<SelectOption[]>(() => {
    if (!draft || !catalog || draft.source.track === "") {
      return [{ value: "", code: "---", label: "Select Track First" }];
    }
    if (draft.source.track === "sys") {
      return catalog.sys_states.map((st) => ({
        value: st.id,
        code: shortParamCode(st.id, st.short),
        label: fullParamLabel(st.id, st.label),
      }));
    }
    const sec = activeSectionDef;
    if (!sec) return [{ value: "", code: "---", label: "No Parameters" }];
    return paramsForSectionAndTrack(sec, draft.source.track).map((p) => ({
      value: p.id,
      code: shortParamCode(p.id, p.short),
      label: `${fullParamLabel(p.id, p.label)} (CC ${p.cc})`,
    }));
  });

  const destPortOptions = $derived.by<SelectOption[]>(() => {
    const opts: SelectOption[] = [];
    for (let slot = 2; slot <= 16; slot += 1) {
      const current = greipr.ports.find((p) => p.slot === slot);
      opts.push({
        value: String(slot),
        code: `P${pad2(slot)}`,
        label: current?.name ?? "Empty port",
      });
    }
    return opts;
  });

  function onSrcTrackChange(v: string) {
    if (!catalog) return;
    if (!v) {
      touchDraft((d) => {
        d.source.track = "";
        d.source.parameter_id = "";
      });
      return;
    }
    const trk: TrackRef =
      v === "fx" || v === "auto" || v === "current" || v === "sys"
        ? v
        : Number(v);
    touchDraft((d) => {
      d.source.track = trk;
      if (trk === "sys") {
        d.source.parameter_id = catalog.sys_states[0]?.id ?? "sys.armed";
      } else if (trk === "fx") {
        const fxSec = catalog.dt2_sections.find((s) => s.is_fx);
        if (fxSec?.params[0]) d.source.parameter_id = fxSec.params[0].id;
      } else {
        const secs = sectionsForTrack(trk);
        const curAllowed = secs.some((s) =>
          paramsForSectionAndTrack(s, trk).some((p) => p.id === d.source.parameter_id),
        );
        if (!d.source.parameter_id || d.source.parameter_id.startsWith("sys.") || !curAllowed) {
          d.source.parameter_id = "track.mute";
        }
      }
    });
  }

  function onSrcSectionChange(secId: string) {
    const sec = eligibleSections.find((s) => s.id === secId);
    if (!sec || !sec.params[0]) return;
    touchDraft((d) => {
      d.source.parameter_id = sec.params[0].id;
    });
  }

  function setDestMode(mode: FeedbackMode) {
    touchDraft((d) => {
      const dst = d.dests[selectedDestIdx];
      if (!dst) return;
      dst.mode = mode;
      if (mode === "range") {
        dst.min = srcMin;
        dst.max = srcMax;
      } else {
        dst.min = 0;
        dst.max = 127;
      }
    });
  }

  function formatSourceSummary(r: FeedbackRule): string {
    if (!r.source.track || !r.source.parameter_id) return "UNASSIGNED";
    if (r.source.track === "sys") {
      const st = catalog?.sys_states.find(
        (s) => s.id === r.source.parameter_id,
      );
      return `SYS:${shortParamCode(r.source.parameter_id, st?.short)}`;
    }
    const trk = trackCodeFor(r.source.track);
    const p = paramById.get(r.source.parameter_id);
    const sec = shortSectionCode(p?.section);
    const par = shortParamCode(r.source.parameter_id, p?.short);
    return `${trk}:${sec}:${par}`;
  }

  function formatRuleCardSource(r: FeedbackRule): string {
    if (!r.source.track || !r.source.parameter_id) return "---";
    if (r.source.track === "sys") {
      const st = catalog?.sys_states.find(
        (s) => s.id === r.source.parameter_id,
      );
      return `SYS:${shortParamCode(r.source.parameter_id, st?.short)}`;
    }
    const p = paramById.get(r.source.parameter_id);
    const secCode = shortSectionCode(p?.section);
    const parCode = shortParamCode(r.source.parameter_id, p?.short);
    const trkCode =
      r.source.track === "fx"
        ? "GFX"
        : r.source.track === "current"
          ? "CUR"
          : r.source.track === "auto"
            ? "AUT"
            : `T${pad2(Number(r.source.track))}`;
    return `${trkCode}:${secCode}:${parCode}`;
  }

  function formatRuleCardDest(d: FeedbackDest): string {
    const port = d.port ? `P${pad2(d.port)}` : "PXX";
    const ch = `CH${pad2(Number(d.channel ?? 1))}`;
    const type = d.type === "note" ? "NT" : "CC";
    const num = pad2(Number(d.number ?? 0));
    const mode = (d.mode ?? "val").slice(0, 3).toUpperCase();
    return `${port}:${ch}:${type}${num} [${mode}]`;
  }

  function formatDestShort(dst: FeedbackDest): string {
    const port = dst.port ? `P${pad2(dst.port)}` : "PXX";
    const type = dst.type === "note" ? "NT" : "CC";
    const num = String(dst.number || 0).padStart(3, "0");
    return `${port}:${type}${num}`;
  }

  function formatDestFull(dst: FeedbackDest): string {
    const port = dst.port ? `P${pad2(dst.port)}` : "PXX";
    const type = dst.type === "note" ? "NT" : "CC";
    const ch = `CH${pad2(dst.channel || 1)}`;
    const num = String(dst.number || 0).padStart(3, "0");
    const mode =
      dst.mode === "value" ? "VAL" : dst.mode === "range" ? "RNG" : "GAT";
    return `${port}:${ch}:${type}:${num} (${mode})`;
  }

  function formatMidiOutSummary(dst: FeedbackDest): string {
    const port = dst.port ? `P${pad2(dst.port)}` : "PXX";
    const ch = `CH${pad2(dst.channel || 1)}`;
    const type = dst.type === "note" ? "NOTE" : "CCAB";
    const num = String(dst.number || 0).padStart(3, "0");
    return `${port}:${ch}:${type}:${num}`;
  }

  function formatShapingSummary(dst: FeedbackDest): string {
    const inv = dst.invert ? " · INV" : "";
    if (dst.mode === "value") {
      return `VAL · ${dst.min}..${dst.max}${inv}`;
    }
    if (dst.mode === "range") {
      return `RNG · ${dst.min}..${dst.max}${inv}`;
    }
    return `GAT · THR ${dst.threshold ?? 1}${inv}`;
  }

  function openDestPicker() {
    if (!draft) return;
    const options: SelectOption[] = draft.dests.map((d, idx) => ({
      value: String(idx),
      code: pad2(idx + 1),
      label: formatDestFull(d),
    }));
    greipr.openSelect({
      title: "TARGETS",
      value: String(selectedDestIdx),
      options,
      onSelect: (val) => {
        const nextIdx = Number(val);
        if (
          !Number.isNaN(nextIdx) &&
          nextIdx >= 0 &&
          nextIdx < (draft?.dests.length ?? 0)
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
    if (!draft || draft.dests.length <= 1) return;
    const dx = e.clientX - destSwipeStartX;
    if (Math.abs(dx) >= 34) {
      suppressDestClick = true;
      destSwipeStartX = e.clientX;
      stepDestTo(selectedDestIdx + (dx < 0 ? 1 : -1));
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

  function pad2(n: number): string {
    return String(Math.max(0, Math.floor(n))).padStart(2, "0");
  }

  const TRACK_FILTER_OPTIONS: Array<[string, string]> = [
    ...Array.from(
      { length: 16 },
      (_, i) => [String(i + 1), `T${i + 1}`] as [string, string],
    ),
    ["current", "CUR"],
    ["auto", "AUT"],
    ["fx", "GFX"],
    ["sys", "SYS"],
  ];

  const availablePortFilters = $derived.by(() => {
    const set = new Set<number>([1, 2, 3, 4]);
    for (const r of rules) {
      for (const d of r.dests) {
        if (d.port && d.port > 0) set.add(d.port);
      }
    }
    return Array.from(set).sort((a, b) => a - b);
  });

  const availableCcNumbers = $derived.by(() => {
    const set = new Set<number>();
    for (const r of rules) {
      for (const d of r.dests) {
        if (d.type === "cc" && d.number !== undefined) set.add(d.number);
      }
    }
    return Array.from(set).sort((a, b) => a - b);
  });

  const availableNoteNumbers = $derived.by(() => {
    const set = new Set<number>();
    for (const r of rules) {
      for (const d of r.dests) {
        if (d.type === "note" && d.number !== undefined) set.add(d.number);
      }
    }
    return Array.from(set).sort((a, b) => a - b);
  });

  function hasFilter(category: FilterCategory, value: string): boolean {
    return activeFilters.some(
      (f) => f.category === category && f.value === value,
    );
  }

  function toggleFilterChip(
    category: FilterCategory,
    value: string,
    label: string,
  ) {
    const id = `${category}:${value}`;
    if (activeFilters.some((f) => f.id === id)) {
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
  }

  function matchesFilter(r: FeedbackRule, f: FilterChip): boolean {
    if (f.category === "port") {
      const want = Number(f.value);
      return r.dests.some((d) => (d.port ?? 0) === want);
    }
    if (f.category === "tracks") {
      return String(r.source.track) === f.value;
    }
    if (f.category === "cc") {
      return r.dests.some(
        (d) => d.type === "cc" && String(d.number ?? 0) === f.value,
      );
    }
    if (f.category === "note") {
      return r.dests.some(
        (d) => d.type === "note" && String(d.number ?? 0) === f.value,
      );
    }
    return true;
  }

  const filteredRules = $derived.by(() => {
    if (activeFilters.length === 0) {
      return rules.map((r, index) => ({ r, index }));
    }
    const byCat = new Map<FilterCategory, FilterChip[]>();
    for (const f of activeFilters) {
      const arr = byCat.get(f.category) ?? [];
      arr.push(f);
      byCat.set(f.category, arr);
    }
    return rules
      .map((r, index) => ({ r, index }))
      .filter(({ r }) => {
        for (const group of byCat.values()) {
          if (!group.some((f) => matchesFilter(r, f))) return false;
        }
        return true;
      });
  });

  // Multi-select batch edit (scoped to filtered visible rules)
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
            `[data-rule-index="${activeIdx}"]`,
          );
      target?.scrollIntoView({ block: "nearest", behavior: "smooth" });
    });
    return () => cancelAnimationFrame(raf);
  });

  const selectedVisibleItems = $derived(
    filteredRules.filter(({ r }) => selectedIds.includes(r.id)),
  );
  const allVisibleSelected = $derived(
    filteredRules.length > 0 &&
      selectedVisibleItems.length === filteredRules.length,
  );
  const selectedHaveDisabled = $derived(
    selectedVisibleItems.some(({ r }) => !r.enabled),
  );

  function enterSelectMode() {
    cancelRowHold();
    expandedRuleId = null;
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
    const visibleIds = filteredRules.map(({ r }) => r.id);
    if (allVisibleSelected) {
      selectedIds = selectedIds.filter((id) => !visibleIds.includes(id));
    } else {
      selectedIds = Array.from(new Set([...selectedIds, ...visibleIds]));
    }
  }

  function batchToggleEnabled() {
    const indices = selectedVisibleItems.map(({ index }) => index);
    if (indices.length === 0) return;
    greipr.setFeedbacksEnabled(indices, selectedHaveDisabled);
  }

  function batchDeleteSelected() {
    const indices = selectedVisibleItems.map(({ index }) => index);
    if (indices.length === 0) return;
    const count = indices.length;
    greipr.askConfirm({
      title: `DELETE ${count} RULE${count === 1 ? "" : "S"}?`,
      message: `Permanently delete ${count} selected feedback rule${count === 1 ? "" : "s"}?`,
      confirmLabel: "DELETE",
      danger: true,
      onConfirm: () => {
        greipr.deleteFeedbacks(indices);
        exitSelectMode();
      },
    });
  }

  const testLedState = $derived.by(() => {
    if (!draft || draft.dests.length === 0) {
      return { enabled: false, reason: "Add a destination first" };
    }
    const hasPort = draft.dests.some(
      (d) => d.port !== null && d.port !== undefined,
    );
    if (!hasPort) {
      return {
        enabled: false,
        reason: "Select a MIDI output port on a destination first",
      };
    }
    return { enabled: true, reason: "Send test output pulse to controller" };
  });

  function handleRenameConfirm(val: string) {
    renameOpen = false;
    const next = val.trim().toUpperCase();
    const prev = (draft?.name || "").trim().toUpperCase();
    if (next === prev) return;
    touchDraft((d) => {
      d.name = next;
    });
  }

  // Single tap selects rule; double-tap toggles enabled; hold (550ms) reveals CLONE | DEL strip
  const HOLD_MS = 550;
  const HOLD_VISUAL_DELAY_MS = 140;
  const MOVE_CANCEL_PX = 10;

  let expandedRuleId = $state<number | null>(null);
  let holdingRuleId = $state<number | null>(null);
  let holdProgress = $state(0);
  let holdRafId = 0;
  let holdStartAt = 0;
  let holdFired = false;

  let rowPointerId = -1;
  let rowPointerRuleId: number | null = null;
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
    holdingRuleId = null;
    holdProgress = 0;
  }

  function handleRuleClick(index: number) {
    const r = rules[index];
    if (!r) return;
    if (selectMode) {
      toggleSelectId(r.id);
      return;
    }
    if (expandedRuleId !== null && expandedRuleId !== r.id) {
      expandedRuleId = null;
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
      greipr.toggleFeedback(index);
      return;
    }
    lastTapIdx = index;
    lastTapAt = now;
    if (isSinglePane) {
      if (pendingSelectTimer) clearTimeout(pendingSelectTimer);
      pendingSelectTimer = setTimeout(() => {
        pendingSelectTimer = null;
        expandedRuleId = null;
        selectRule(index);
      }, 240);
    } else {
      expandedRuleId = null;
      selectRule(index);
    }
  }

  function onRowPointerDown(e: PointerEvent, rId: number) {
    if (e.button !== 0 && e.pointerType === "mouse") return;
    cancelRowHold();
    rowPointerRuleId = rId;
    rowPointerId = e.pointerId;
    rowPointerStartX = e.clientX;
    rowPointerStartY = e.clientY;
    rowPointerMoved = false;
    holdFired = false;
    if (selectMode) return;
    holdingRuleId = rId;
    holdProgress = 0;
    holdStartAt = performance.now();

    const tick = () => {
      if (holdingRuleId !== rId || rowPointerMoved) return;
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
        expandedRuleId = expandedRuleId === rId ? null : rId;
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

  function onRowPointerMove(e: PointerEvent, rId: number) {
    if (rowPointerRuleId !== rId || e.pointerId !== rowPointerId) return;
    if (
      !rowPointerMoved &&
      Math.hypot(e.clientX - rowPointerStartX, e.clientY - rowPointerStartY) >
        MOVE_CANCEL_PX
    ) {
      rowPointerMoved = true;
      cancelRowHold();
    }
  }

  function onRowPointerUp(e: PointerEvent, rId: number, index: number) {
    if (rowPointerRuleId !== rId || e.pointerId !== rowPointerId) return;
    const wasMoved = rowPointerMoved;
    const wasHold = holdFired;
    cancelRowHold();
    rowPointerRuleId = null;
    rowPointerId = -1;
    rowPointerMoved = false;

    if (wasHold || wasMoved) return;
    handleRuleClick(index);
  }

  function onRowPointerCancel(rId: number) {
    if (rowPointerRuleId !== rId) return;
    cancelRowHold();
    rowPointerRuleId = null;
    rowPointerId = -1;
    rowPointerMoved = false;
  }

  function cloneRuleAt(index: number) {
    const src = rules[index];
    if (!src) return;
    const cloned = JSON.parse(
      JSON.stringify({
        name: src.name,
        enabled: src.enabled,
        source: src.source,
        dests: src.dests,
      }),
    ) as Partial<FeedbackRule>;
    const baseName = (cloned.name || "").trim().toUpperCase();
    cloned.name = baseName ? `${baseName} COPY` : "";
    const added = greipr.addFeedback(cloned);
    if (added) {
      greipr.showToast(`Cloned: ${added.name || "RULE"}`, "ok");
    }
  }

  function requestDeleteRule(index: number) {
    const r = rules[index];
    if (!r) return;
    const label = r.name || `F${index + 1}`;
    greipr.askConfirm({
      title: "DELETE FEEDBACK RULE?",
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
        greipr.deleteFeedback(index);
      },
    });
  }
</script>

<div class="fdbk-shell" class:show-detail={mobileView === "detail"}>
  <!-- LEFT LIST: Unified 3-row Flush Subnav (Header + Filter + Batch Edit) -->
  <section class="list-pane">
    <header class="subnav" data-tour="fdbk-header">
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
            <span class="subnav-title truncate">FEEDBACK MAPPINGS</span>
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
            disabled={rules.length === 0}
            onclick={() => greipr.pushAllFeedback()}
            title="Push all current feedback states to controllers"
          >
            PUSH
          </button>
          <button
            type="button"
            class="subnav-btn svc-accent"
            onclick={startNewRule}
          >
            + NEW
          </button>
        </div>
      </div>

      {#if headerToolsOpen}
        <div class="subnav-drawer" transition:slide={{ duration: 150 }}>
          <!-- Row 2: Page-Contextual Filter Bar -->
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
                {#each [["port", "PORT"], ["tracks", "TRACKS"], ["cc", "CCXX"], ["note", "NTXX"]] as [cat, lbl]}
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
                    <span class="filter-empty">NO CC RULES YET</span>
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
                    <span class="filter-empty">NO NOTE RULES YET</span>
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
                {/if}
                </div>
              </ScrollArea>
            {/if}
          </div>

          <!-- Row 3: Batch Edit Bar -->
          <div class="subnav-select-row" class:active={selectMode}>
            {#if selectMode}
              <div class="subnav-left">
                <button
                  type="button"
                  class="subnav-btn subnav-back-always"
                  onclick={exitSelectMode}
                  aria-label="Exit batch edit"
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
                  disabled={filteredRules.length === 0}
                  onclick={toggleSelectAllVisible}
                  title="Select or deselect all rules matching current filter"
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
                  disabled={filteredRules.length === 0}
                  onclick={enterSelectMode}
                  title="Start batch edit for filtered feedback rules"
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
        {#if filteredRules.length === 0 && !showDraftRow}
        <div class="empty-list">
          {rules.length === 0
            ? "No feedback rules yet.\nTap + NEW or mirror from CNTR."
            : "No rules match active filters."}
        </div>
      {:else}
        <div class="hud-legend" aria-hidden="true">
          {selectMode
            ? "TAP ROW TO SELECT  ·  SCOPED TO FILTER"
            : "TAP EDIT  ·  2×TAP BYPASS  ·  HOLD FOR EXTRA ACTIONS"}
        </div>
        {#each filteredRules as { r: rule, index } (rule.id)}
          {@const isEditing =
            isSplitView && !selectMode && !draftIsNew && draftIndex === index}
          {@const isEditingDirty = isEditing && draftDirty}
          {@const displayRule = isEditingDirty && draft ? draft : rule}
          {@const displayDests =
            isEditingDirty && draft
              ? draft.dests.map(formatRuleCardDest)
              : rule.dst_labels}
          {@const checked = selectMode && selectedIds.includes(rule.id)}
          {@const isExpanded = !selectMode && expandedRuleId === rule.id}
          {@const isHolding = holdingRuleId === rule.id}
          <article
            class="rule-item"
            data-rule-index={index}
            class:selected={checked}
            class:editing={isEditing}
            class:dirty={isEditingDirty}
            class:expanded={isExpanded}
          >
            <div class="rule-row-shell">
              {#if !selectMode}
                <button
                  type="button"
                  class="led-bypass-btn"
                  class:on={rule.enabled}
                  onclick={() => greipr.toggleFeedback(index)}
                  title={rule.enabled
                    ? "Enabled — tap LED to bypass"
                    : "Bypassed — tap LED to enable"}
                  aria-label={rule.enabled
                    ? "Disable feedback rule"
                    : "Enable feedback rule"}
                >
                  <span class="led-bar"></span>
                </button>
              {/if}
              <div
                class="rule-row"
                class:disabled={!rule.enabled}
                role="button"
                tabindex="0"
                aria-current={isEditing ? "true" : undefined}
                title={selectMode
                  ? "Tap to select / deselect"
                  : "Tap to edit • Double-tap to toggle • Hold for Clone / Del"}
                onpointerdown={(e) => onRowPointerDown(e, rule.id)}
                onpointermove={(e) => onRowPointerMove(e, rule.id)}
                onpointerup={(e) => onRowPointerUp(e, rule.id, index)}
                onpointercancel={() => onRowPointerCancel(rule.id)}
                onpointerleave={() => onRowPointerCancel(rule.id)}
                oncontextmenu={(e) => e.preventDefault()}
                onkeydown={(e) => {
                  if (e.key === "Enter") handleRuleClick(index);
                  else if (e.key === " " && !selectMode) {
                    e.preventDefault();
                    greipr.toggleFeedback(index);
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
                <div class="rule-content">
                  {#if displayRule.name?.trim()}
                    <div class="rule-name truncate">
                      {displayRule.name.trim().toUpperCase()}
                    </div>
                    <div class="rule-route">
                      <div class="rule-src">
                        <span class="src-code">
                          {formatRuleCardSource(displayRule)}
                        </span>
                        <span class="arrow">→</span>
                      </div>
                      <div class="rule-dests">
                        {#each displayDests.slice(0, 4) as lbl, di (di)}
                          <span class="dest-code truncate">{lbl}</span>
                        {/each}
                        {#if displayDests.length > 4}
                          <span class="dest-more">
                            +{displayDests.length - 4} MORE
                          </span>
                        {/if}
                      </div>
                    </div>
                  {:else}
                    <div class="rule-src rule-src-head">
                      <span class="src-code">
                        {formatRuleCardSource(displayRule)}
                      </span>
                    </div>
                    <div class="rule-dests">
                      {#each displayDests.slice(0, 4) as lbl, di (di)}
                        <span class="dest-code truncate">{lbl}</span>
                      {/each}
                      {#if displayDests.length > 4}
                        <span class="dest-more">
                          +{displayDests.length - 4} MORE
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
                    expandedRuleId = null;
                    cloneRuleAt(index);
                  }}
                >
                  CLONE
                </button>
                <button
                  type="button"
                  class="ra-btn ra-del"
                  onclick={() => {
                    expandedRuleId = null;
                    requestDeleteRule(index);
                  }}
                >
                  DEL
                </button>
              </div>
            {/if}
          </article>
        {/each}
        {#if showDraftRow && draft}
          <article class="rule-item draft-row" data-draft-row="true">
            <div class="rule-row-shell">
              <div class="led-bypass-btn draft-led" aria-hidden="true">
                <span class="led-bar"></span>
              </div>
              <div
                class="rule-row draft-card-row"
                role="status"
                aria-label="New feedback rule draft"
              >
                <div class="rule-content">
                  {#if draft.name?.trim()}
                    <div class="rule-name truncate">
                      {draft.name.trim().toUpperCase()}
                    </div>
                    <div class="rule-route">
                      <div class="rule-src">
                        <span class="src-code">{formatRuleCardSource(draft)}</span>
                        <span class="arrow">→</span>
                      </div>
                      <div class="rule-dests">
                        {#each draft.dests.slice(0, 4) as dst, di (di)}
                          <span class="dest-code truncate">
                            {formatRuleCardDest(dst)}
                          </span>
                        {/each}
                        {#if draft.dests.length > 4}
                          <span class="dest-more">
                            +{draft.dests.length - 4} MORE
                          </span>
                        {/if}
                      </div>
                    </div>
                  {:else}
                    <div class="rule-src rule-src-head">
                      <span class="src-code">{formatRuleCardSource(draft)}</span>
                    </div>
                    <div class="rule-dests">
                      {#each draft.dests.slice(0, 4) as dst, di (di)}
                        <span class="dest-code truncate">
                          {formatRuleCardDest(dst)}
                        </span>
                      {/each}
                      {#if draft.dests.length > 4}
                        <span class="dest-more">
                          +{draft.dests.length - 4} MORE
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

  <!-- RIGHT INSPECTOR: Unified 2-row Flush Subnav -->
  <section class="detail-pane">
    {#if !draft}
      <div class="empty-detail">
        <div class="empty-title">SELECT OR CREATE A FEEDBACK RULE</div>
        <button type="button" class="empty-cta-btn" onclick={startNewRule}>
          + NEW RULE
        </button>
      </div>
    {:else if renameOpen}
      <OrthoKeyboard
        title={draft.name.trim() ? "RENAME FEEDBACK RULE" : "NAME FEEDBACK RULE"}
        subtitle={draft.name.trim()
          ? `CURRENT: ${draft.name.trim().toUpperCase()} · CLR + OK TO REMOVE`
          : "OPTIONAL — LEAVE EMPTY"}
        initialValue={(draft.name || "").toUpperCase()}
        placeholder="RULE NAME..."
        allowEmpty={true}
        confirmLabel="OK"
        onConfirm={handleRenameConfirm}
        onCancel={() => (renameOpen = false)}
      />
    {:else}
      <header class="subnav">
        <!-- Row 1: BACK/CANCEL (fixed width) | Rule Name | SAVE (fixed width) -->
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
                  ? "Close feedback editor"
                  : "Back to feedback list"}
            >
              {draftDirty ? "CANCEL" : isLandscape ? "CLOSE" : "← BACK"}
            </button>
            <button
              type="button"
              class="name-trigger"
              onclick={() => (renameOpen = true)}
              title={draft.name.trim()
                ? "Tap to rename feedback rule"
                : "Tap to name feedback rule"}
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
            <!-- SURFACE 1: SOURCE (DT2 / SYS PARAMETER) -->
            <section class="surface-block surface-src">
              <div class="surface-stack">
                <div
                  class="collapse-group"
                  data-panel="source"
                  class:open={openPanel === "source"}
                >
                  <button
                    type="button"
                    class="collapse-head"
                    class:desktop-static={isWideDesktop}
                    tabindex={isWideDesktop ? -1 : 0}
                    aria-expanded={openPanel === "source"}
                    onclick={() => !isWideDesktop && togglePanel("source")}
                  >
                    <span class="collapse-title">PARAM</span>
                    <span class="collapse-right">
                      <span class="collapse-summary tabular truncate">
                        {formatSourceSummary(draft)}
                      </span>
                      {#if !isWideDesktop}
                        <svg
                          class="collapse-chevron"
                          class:open={openPanel === "source"}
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

                  {#if openPanel === "source" && catalog}
                    {@const liveRule =
                      !draftIsNew && draftIndex !== null
                        ? rules[draftIndex]
                        : null}
                    <div
                      class="collapse-body"
                      transition:slide={{ duration: 140 }}
                    >
                      <div class="source-quad">
                        <OptionStepper
                          label="TRACK"
                          value={String(draft.source.track)}
                          options={FDBK_TRACK_OPTIONS}
                          onchange={(val) => onSrcTrackChange(val)}
                        />

                        <OptionStepper
                          label="SECTION"
                          value={draft.source.track === "sys"
                            ? "sys"
                            : (activeSectionDef?.id ?? "")}
                          options={srcSectionOptions}
                          disabled={draft.source.track === "" ||
                            draft.source.track === "sys"}
                          onchange={(val) => onSrcSectionChange(val)}
                        />

                        <OptionStepper
                          label={draft.source.track === "sys"
                            ? "STATE"
                            : "PARAM"}
                          value={draft.source.parameter_id}
                          options={srcParamOptions}
                          disabled={draft.source.track === ""}
                          onchange={(val) =>
                            touchDraft((d) => (d.source.parameter_id = val))}
                        />

                        <div
                          class="now-tile"
                          aria-label="Live parameter value and domain"
                        >
                          <div class="now-inner">
                            <span class="now-val tabular truncate">
                              {liveRule ? liveRule.src_formatted : "---"}
                            </span>
                            <span class="now-lbl tabular truncate">
                              {draft.source.track
                                ? `NOW · ${srcMin}..${srcMax}`
                                : "DOMAIN"}
                            </span>
                          </div>
                        </div>

                        <button
                          type="button"
                          class="learn-center-btn amber"
                          class:solid={learn?.active &&
                            learn.mode === "fdbk_src"}
                          class:pulse-amber={learn?.active &&
                            learn.mode === "fdbk_src"}
                          onclick={() => toggleLearn("fdbk_src")}
                          title="Learn DT2 source parameter"
                        >
                          {#if learn?.active && learn.mode === "fdbk_src"}
                            <span class="learn-main">TURN</span>
                            <span class="learn-sub">ESC</span>
                          {:else}
                            <span class="learn-main">LEARN</span>
                            <span class="learn-sub">DT2</span>
                          {/if}
                        </button>
                      </div>
                    </div>
                  {/if}
                </div>
              </div>
              {#if isWideDesktop}
                <button
                  type="button"
                  class="surface-rail surface-rail-btn"
                  class:open={openPanel === "source"}
                  disabled={!catalog}
                  aria-expanded={Boolean(catalog) && openPanel === "source"}
                  aria-label={openPanel === "source"
                    ? "Collapse Source controls"
                    : "Expand Source controls"}
                  onclick={() => togglePanel("source")}
                >
                  <span class="surface-rail-label">SOURCE</span>
                  {#if catalog}
                    <svg
                      class="rail-chevron"
                      class:open={openPanel === "source"}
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

            <!-- SURFACE 2: DESTINATION (CONTROLLER LEDs) -->
            <section class="surface-block surface-dest">
              <div class="surface-stack">
                <!-- Flush LED Destination Carousel -->
                <div class="dest-carousel">
                  <button
                    type="button"
                    class="dest-nav-btn"
                    disabled={selectedDestIdx <= 0}
                    onclick={() => stepDestTo(selectedDestIdx - 1)}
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
                          {activeDest ? formatDestShort(activeDest) : "NONE"}
                        </span>
                        {#if draft.dests.length > 1}
                          <span class="dest-center-count tabular">
                            {pad2(selectedDestIdx + 1)}/{pad2(
                              draft.dests.length,
                            )}
                          </span>
                        {/if}
                      </span>
                    {/key}
                    {#if activeDest}
                      <span class="dest-center-sub truncate">
                        {formatShapingSummary(activeDest)}
                      </span>
                    {/if}
                  </button>

                  <button
                    type="button"
                    class="dest-nav-btn"
                    disabled={selectedDestIdx >= draft.dests.length - 1}
                    onclick={() => stepDestTo(selectedDestIdx + 1)}
                    aria-label="Next target"
                  >
                    ▸
                  </button>

                  {#if draft.dests.length > 1}
                    <button
                      type="button"
                      class="dest-strip-act act-del"
                      onclick={() => removeDest(selectedDestIdx)}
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

                {#if activeDest}
                  {#key `${draft.id}-${selectedDestIdx}`}
                    <div class="collapse-pair">
                    <!-- COLLAPSE 1: MIDI OUT QUAD (PORT | TYPE / CHANNEL | NOTE/CC # + LEARN LED) -->
                    <div
                      class="collapse-group"
                      data-panel="midi"
                      class:open={midiOpen}
                    >
                      <button
                        type="button"
                        class="collapse-head"
                        class:desktop-static={isWideDesktop}
                        tabindex={isWideDesktop ? -1 : 0}
                        aria-expanded={midiOpen}
                        onclick={() => !isWideDesktop && togglePanel("midi")}
                      >
                        <span class="collapse-title">MIDI OUT</span>
                        <span class="collapse-right">
                          <span class="collapse-summary tabular truncate">
                            {formatMidiOutSummary(activeDest)}
                          </span>
                          {#if !isWideDesktop}
                            <svg
                              class="collapse-chevron"
                              class:open={midiOpen}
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

                      {#if midiOpen}
                        <div
                          class="collapse-body"
                          transition:slide={{ duration: 140 }}
                        >
                          <div class="source-quad">
                            <OptionStepper
                              label="PORT"
                              value={String(activeDest.port ?? 2)}
                              options={destPortOptions}
                              onchange={(val) => {
                                const p = Number(val);
                                touchDraft((d) => {
                                  d.dests[selectedDestIdx].port = p;
                                });
                              }}
                            />

                            <OptionStepper
                              label="TYPE"
                              value={activeDest.type}
                              options={FDBK_TYPE_OPTIONS}
                              onchange={(val) =>
                                touchDraft(
                                  (d) =>
                                    (d.dests[selectedDestIdx].type = val as
                                      | "cc"
                                      | "note"),
                                )}
                            />

                            <NumberStepper
                              label="CHANNEL"
                              value={activeDest.channel || 1}
                              min={1}
                              max={16}
                              digits={3}
                              onchange={(v) =>
                                touchDraft(
                                  (d) => (d.dests[selectedDestIdx].channel = v),
                                )}
                            />

                            <NumberStepper
                              label={activeDest.type === "note"
                                ? "NOTE #"
                                : "CC #"}
                              value={activeDest.number || 0}
                              min={0}
                              max={127}
                              digits={3}
                              onchange={(v) =>
                                touchDraft(
                                  (d) => (d.dests[selectedDestIdx].number = v),
                                )}
                            />

                            <button
                              type="button"
                              class="learn-center-btn amber"
                              class:solid={learn?.active &&
                                learn.mode === "fdbk_dst"}
                              class:pulse-amber={learn?.active &&
                                learn.mode === "fdbk_dst"}
                              onclick={() => toggleLearn("fdbk_dst")}
                              title="Learn output from MIDI controller"
                            >
                              {#if learn?.active && learn.mode === "fdbk_dst"}
                                <span class="learn-main">PRESS</span>
                                <span class="learn-sub">ESC</span>
                              {:else}
                                <span class="learn-main">LEARN</span>
                                <span class="learn-sub">OUT</span>
                              {/if}
                            </button>
                          </div>
                        </div>
                      {/if}
                    </div>

                    <!-- COLLAPSE 2: SHAPING (LED MODE + THRESHOLD / RANGE / OUTPUTS + INVERT) -->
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
                        aria-expanded={shapingOpen}
                        onclick={() => !isWideDesktop && togglePanel("shaping")}
                      >
                        <span class="collapse-title">SHAPING</span>
                        <span class="collapse-right">
                          <span class="collapse-summary tabular truncate">
                            {formatShapingSummary(activeDest)}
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
                        {@const srcParamDef =
                          srcSpec && "cc" in srcSpec && srcSpec.machines
                            ? srcSpec
                            : null}
                        {@const srcDigits = Math.max(
                          3,
                          String(Math.max(Math.abs(srcMin), Math.abs(srcMax)))
                            .length,
                        )}
                        <div
                          class="collapse-body"
                          transition:slide={{ duration: 140 }}
                        >
                          <div class="shaping-stack">
                            <div class="source-quad">
                              <OptionStepper
                                label="MODE"
                                value={activeDest.mode}
                                options={FDBK_MODE_OPTIONS}
                                onchange={(val) =>
                                  setDestMode(val as FeedbackMode)}
                              />

                              {#if activeDest.mode === "gate"}
                                <NumberStepper
                                  label="THRESHOLD"
                                  value={Math.max(
                                    srcMin,
                                    Math.min(srcMax, activeDest.threshold ?? 1),
                                  )}
                                  min={srcMin}
                                  max={srcMax}
                                  digits={srcDigits}
                                  guidedParam={srcParamDef}
                                  formatValue={(v) =>
                                    greipr.formatParamValue(
                                      draft?.source.parameter_id ?? "",
                                      v,
                                    )}
                                  onchange={(v) =>
                                    touchDraft(
                                      (d) =>
                                        (d.dests[selectedDestIdx].threshold =
                                          v),
                                    )}
                                />
                              {:else if activeDest.mode === "range"}
                                <NumberStepper
                                  label="LIT OUT"
                                  value={activeDest.out_val ?? 127}
                                  min={0}
                                  max={127}
                                  digits={3}
                                  onchange={(v) =>
                                    touchDraft(
                                      (d) =>
                                        (d.dests[selectedDestIdx].out_val = v),
                                    )}
                                />
                              {:else}
                                <NumberStepper
                                  label="THRESHOLD"
                                  value={activeDest.threshold ?? 1}
                                  min={srcMin}
                                  max={srcMax}
                                  digits={srcDigits}
                                  disabled={true}
                                  onchange={() => {}}
                                />
                              {/if}

                              {#if activeDest.mode === "range"}
                                <NumberStepper
                                  label="SRC MIN"
                                  value={Math.max(
                                    srcMin,
                                    Math.min(srcMax, activeDest.min),
                                  )}
                                  min={srcMin}
                                  max={srcMax}
                                  digits={srcDigits}
                                  guidedParam={srcParamDef}
                                  formatValue={(v) =>
                                    greipr.formatParamValue(
                                      draft?.source.parameter_id ?? "",
                                      v,
                                    )}
                                  onchange={(v) =>
                                    touchDraft(
                                      (d) => (d.dests[selectedDestIdx].min = v),
                                    )}
                                />
                                <NumberStepper
                                  label="SRC MAX"
                                  value={Math.max(
                                    srcMin,
                                    Math.min(srcMax, activeDest.max),
                                  )}
                                  min={srcMin}
                                  max={srcMax}
                                  digits={srcDigits}
                                  guidedParam={srcParamDef}
                                  formatValue={(v) =>
                                    greipr.formatParamValue(
                                      draft?.source.parameter_id ?? "",
                                      v,
                                    )}
                                  onchange={(v) =>
                                    touchDraft(
                                      (d) => (d.dests[selectedDestIdx].max = v),
                                    )}
                                />
                              {:else}
                                <NumberStepper
                                  label={activeDest.mode === "gate"
                                    ? "OFF OUT"
                                    : "OUT MIN"}
                                  value={activeDest.min}
                                  min={0}
                                  max={127}
                                  digits={3}
                                  onchange={(v) =>
                                    touchDraft(
                                      (d) => (d.dests[selectedDestIdx].min = v),
                                    )}
                                />
                                <NumberStepper
                                  label={activeDest.mode === "gate"
                                    ? "ON OUT"
                                    : "OUT MAX"}
                                  value={activeDest.max}
                                  min={0}
                                  max={127}
                                  digits={3}
                                  onchange={(v) =>
                                    touchDraft(
                                      (d) => (d.dests[selectedDestIdx].max = v),
                                    )}
                                />
                              {/if}
                            </div>

                            {#if activeDest.mode === "range"}
                              <button
                                type="button"
                                role="switch"
                                aria-checked={Boolean(activeDest.invert)}
                                class="toggle-row"
                                class:on={Boolean(activeDest.invert)}
                                onclick={() =>
                                  touchDraft(
                                    (d) =>
                                      (d.dests[selectedDestIdx].invert =
                                        !d.dests[selectedDestIdx].invert),
                                  )}
                              >
                                <span class="toggle-label">INVERT RANGE</span>
                                <span
                                  class="toggle-track"
                                  class:on={Boolean(activeDest.invert)}
                                  aria-hidden="true"
                                >
                                  <span class="toggle-thumb"></span>
                                </span>
                              </button>
                            {/if}
                          </div>
                        </div>
                      {/if}
                    </div>
                    </div>
                  {/key}
                {/if}

                <!-- Flush TEST LED Row -->
                <button
                  type="button"
                  class="test-led-row"
                  disabled={!testLedState.enabled}
                  title={testLedState.reason}
                  onclick={() =>
                    draft &&
                    greipr.previewFeedback(
                      draft,
                      activeDest?.mode === "range" ? activeDest.min : srcMax,
                    )}
                >
                  <span>TEST OUT</span>
                  <span class="test-led-sub">PULSE</span>
                </button>
              </div>
              {#if isWideDesktop}
                <button
                  type="button"
                  class="surface-rail surface-rail-btn"
                  class:open={midiOpen}
                  disabled={!activeDest}
                  aria-expanded={Boolean(activeDest) && midiOpen}
                  aria-label={midiOpen
                    ? "Collapse Target controls"
                    : "Expand Target controls"}
                  onclick={() => togglePanel("midi")}
                >
                  <span class="surface-rail-label">TARGET</span>
                  {#if activeDest}
                    <svg
                      class="rail-chevron"
                      class:open={midiOpen}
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
  .fdbk-shell {
    height: 100%;
    display: flex;
    overflow: hidden;
  }

  @media (max-width: 440px), (orientation: landscape) and (max-width: 900px) {
    .fdbk-shell {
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

  .fdbk-shell.show-detail .list-pane {
    display: none;
  }

  .fdbk-shell.show-detail .detail-pane {
    display: flex;
  }

  @media (min-width: 860px) {
    .fdbk-shell {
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
    .fdbk-shell {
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

  /* Unified Flush Level-2 Subnav (amber theme steps, equal 44px rows, fixed action widths) */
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
    padding: 8px;
    display: flex;
    flex-direction: column;
    gap: 6px;
  }

  .rule-item {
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

  .rule-item.selected {
    background: var(--section-tint);
    border-color: var(--section-accent);
  }

  .rule-item.editing {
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

  .rule-item.editing.dirty {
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

  .rule-item.draft-row {
    background: color-mix(
      in srgb,
      var(--accent-amber) 12%,
      var(--surface-card)
    );
    border: 1px dashed var(--accent-amber);
    box-shadow: inset -3px 0 0 var(--accent-amber);
  }

  .rule-item.expanded {
    border-color: var(--section-accent);
  }

  .rule-item.editing .dest-code,
  .rule-item.draft-row .dest-code {
    color: var(--fg-0);
  }

  .rule-row-shell {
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

  .rule-row {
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

  .rule-content {
    position: relative;
    z-index: 1;
    flex: 1;
    min-width: 0;
    display: flex;
    flex-direction: column;
    gap: 3px;
  }

  .rule-name {
    font-size: var(--text-sm);
    font-weight: 800;
    line-height: 1.25;
    letter-spacing: 0.06em;
    color: var(--fg-0);
  }

  .rule-route {
    display: flex;
    align-items: flex-start;
    gap: 6px;
    min-width: 0;
  }

  .rule-row.draft-card-row {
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

  .rule-item.editing.dirty .row-edit-arrow,
  .rule-item.draft-row .row-edit-arrow {
    color: var(--accent-amber);
  }

  .rule-row.disabled {
    opacity: 0.36;
  }

  .row-hold-fill {
    position: absolute;
    inset: 0 auto 0 0;
    background: linear-gradient(
      90deg,
      rgba(255, 75, 0, 0) 0%,
      rgba(255, 75, 0, 0.32) 100%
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

  .rule-src {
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

  .rule-src-head {
    line-height: 1.25;
  }

  .rule-src-head .src-code {
    font-weight: 800;
    color: var(--fg-0);
    letter-spacing: 0.06em;
  }

  .src-code {
    font-weight: 700;
    color: var(--fg-1);
  }

  .arrow {
    color: var(--fg-3);
  }

  .rule-dests {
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

  .arrow {
    color: var(--fg-3);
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
    color: var(--section-accent);
    min-height: 136px;
  }

  .surface-dest .surface-rail-btn.open {
    background: color-mix(in srgb, var(--section-accent) 20%, var(--section-bg));
    border-color: var(--bg-0);
    color: #ffffff;
  }

  @media (hover: hover) and (pointer: fine) {
    .surface-dest .surface-rail-btn:hover:not(:disabled) {
      background: color-mix(in srgb, var(--section-accent) 20%, var(--section-bg));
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
    color: currentColor;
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

  .now-tile {
    width: 100%;
    height: 100%;
    container-type: inline-size;
    background: var(--surface-control);
    display: flex;
    padding: 0;
    user-select: none;
    -webkit-user-select: none;
    min-width: 0;
  }

  .now-inner {
    flex: 1 1 auto;
    width: 100%;
    min-width: 0;
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    padding: 0 clamp(6px, 8cqi, 24px);
    gap: 4px;
  }

  .now-val {
    max-width: 100%;
    font-size: clamp(16px, 14.5cqi, 32px);
    font-weight: 900;
    letter-spacing: 0.06em;
    line-height: 1;
    color: var(--accent-cyan);
  }

  .now-lbl {
    max-width: 100%;
    font-size: clamp(8px, 4.6cqi, 11px);
    font-weight: 800;
    letter-spacing: 0.12em;
    color: var(--fg-2);
    text-transform: uppercase;
    line-height: 1;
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
    font-size: var(--text-sm);
    font-weight: 800;
    letter-spacing: 0.08em;
    color: var(--section-accent);
    line-height: 1;
    flex-shrink: 0;
  }

  .dest-center-sub {
    max-width: 100%;
    font-size: var(--text-xs);
    font-weight: 700;
    letter-spacing: 0.1em;
    color: var(--fg-2);
    line-height: 1.1;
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

  .test-led-row {
    width: 100%;
    height: var(--inspector-row-h);
    min-height: var(--inspector-row-h);
    padding: 0 14px;
    background: #161616;
    border: none;
    border-radius: 0;
    display: flex;
    align-items: center;
    justify-content: space-between;
    font-size: var(--text-sm);
    font-weight: 800;
    letter-spacing: 0.12em;
    color: var(--section-accent);
    text-transform: uppercase;
    transition: background 0.12s ease;
  }

  @media (hover: hover) and (pointer: fine) {
    .test-led-row:hover:not(:disabled) {
      background: #222222;
    }
  }

  .test-led-row:active:not(:disabled) {
    transform: none;
    background: var(--section-accent);
    color: var(--section-on-accent);
  }

  .test-led-sub {
    font-size: var(--text-sm);
    font-weight: 700;
    letter-spacing: 0.1em;
    opacity: 0.72;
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
    white-space: pre-wrap;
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
    width: calc(var(--empty-grid) * 19);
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
