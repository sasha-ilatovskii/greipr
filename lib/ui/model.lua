-- Headless UI model & state machine for greipr (Portrait v3).
-- Completely decoupled from OLED pixel coordinates, fonts, and norns `screen`.
-- Implements Depth 0 / 1 / 2 navigation, explicit Draft confirm, 5th-stop E2 Center Hub,
-- Bulk Watch, Per-Slot Scope Inspector, Recall Ticker, and unified Zero-Sidebar Grammar.

local M = {}

local function load_local(rel_path, mod_name)
  local info = debug.getinfo(1, "S")
  local src = info and info.source or ""
  if string.sub(src, 1, 1) == "@" then
    local dir = string.match(src, "^@(.+)/[^/]+%.lua$")
    if dir then
      local chunk, err = loadfile(dir .. "/" .. rel_path .. ".lua")
      if chunk then return chunk() end
      error("greipr: failed loading " .. rel_path .. ": " .. tostring(err))
    end
  end
  return require(mod_name)
end

local gestures = load_local("input_gestures", "lib.ui.input_gestures")
local catalog = load_local("catalog", "lib.ui.catalog")
local version_info = load_local("../version", "lib.version")

M.SECTIONS = {
  { id = "PRFL", short = "P", title = "PROFILES" },
  { id = "CTRL", short = "C", title = "MAPPINGS" },
  { id = "FDBK", short = "F", title = "FEEDBACK" },
  { id = "LIVE", short = "L", title = "LIVE" },
}

local HOLD_MS = 450
local CHORD_HOLD_MS = 300 -- hold K1+K2+K3 together to toggle Settings overlay
local TOAST_MS = 950
local RECALL_BANNER_MS = 1800
local EDIT_OVERLAY_MS = 1800
local SAVE_DEBOUNCE_MS = 400
local PREVIEW_DEBOUNCE_MS = 60
local PAGE_SCROLL_THRESHOLD = 6
local PAGE_DWELL_MS = 240
local ACTION_SCROLL_THRESHOLD = 11
local PAGE_DECAY_PER_SEC = 18.0
local ACTION_DECAY_PER_SEC = 16.0
local ACTION_COOLDOWN_MS = 450
local LIVE_ENTER_MS = 200

local SORT_ORDER = { "date_desc", "date_asc", "name_asc", "name_desc" }
local SORT_LABELS = {
  date_desc = "NEWEST FIRST",
  date_asc = "OLDEST FIRST",
  name_asc = "NAME A-Z",
  name_desc = "NAME Z-A",
}
local CTRL_FILTERS = { "all", "active", "watch" }
local CTRL_FILTER_LABELS = { all = "ALL", active = "ACT", watch = "WCH" }

local FDBK_DEST_TYPES = { "cc", "note", "nrpn", "pitchbend", "channel-pressure", "poly-pressure", "program" }
local FDBK_MODE_SHORT = { value = "VAL", gate = "GAT", range = "RNG" }
local FDBK_MODE_LABELS = { value = "Value", gate = "Gate", range = "Range" }
local RANGE_REF_OPTS = { false, true }
local RANGE_REF_LABELS = { "Absolute", "Delta (Rel)" }
local STNG_SYNC_MODES = { "smart", "active", "full" }
local STNG_STARTUP_MODES = { "needed", "always", "off" }
local STNG_REL_FALLBACKS = { "center", "wait" }
local STNG_POLL_MODES = { "off", "1/4", "1/8", "1/16" }
local STNG_DT2_SEND_MODES = { "cc", "hybrid" }
local STNG_DEVICES = { "dt2", "dt1" }
local STNG_COL_COUNT = 7

local function clamp_int(v, lo, hi)
  if v < lo then return lo end
  if v > hi then return hi end
  return math.floor(v + 0.5)
end

local function set_if_diff(st, k, v)
  if st[k] ~= v then st[k] = v end
end

local function format_offset_short(v)
  local n = math.floor((tonumber(v) or 0) + 0.5)
  if n > 0 then return "+" .. tostring(n) end
  return tostring(n)
end

local function clear_mapping_pickups(r, m)
  if not m then return end
  if r.clear_mapping_runtime then
    r:clear_mapping_runtime(m)
    return
  end
  local function clear_key(k)
    if r.pickup_state then r.pickup_state[k] = nil end
    if r.scale_state then r.scale_state[k] = nil end
    if r.touch_state then r.touch_state[k] = nil end
    if r.enc_accum then r.enc_accum[k] = nil end
    if r.attractor_state then r.attractor_state[k] = nil end
    if r.button_held then r.button_held[k] = nil end
    if r.momentary_prev then r.momentary_prev[k] = nil end
    if r.last_ctrl_norm then r.last_ctrl_norm[k] = nil end
  end
  clear_key(m.id)
  for i = 1, #(m.targets or {}) do
    clear_key(tostring(m.id) .. ":" .. tostring(i))
  end
end

local function sync_feedback_primary(rule)
  if not rule or type(rule.dests) ~= "table" or #rule.dests == 0 then return end
  local d1 = rule.dests[1]
  rule.dest = {
    port = d1.port,
    type = d1.type,
    channel = d1.channel,
    number = d1.number,
  }
  rule.fb_mode = d1.fb_mode
  rule.min = d1.min
  rule.max = d1.max
  rule.out_val = d1.out_val
  rule.threshold = d1.threshold
  rule.invert = d1.invert
end

local function ensure_fdbk_dests(rule)
  if type(rule.dests) ~= "table" or #rule.dests == 0 then
    local dst = rule.dest or {}
    rule.dests = {
      {
        port = dst.port,
        type = dst.type or "cc",
        channel = tonumber(dst.channel) or 1,
        number = tonumber(dst.number) or 0,
        fb_mode = rule.fb_mode or "value",
        min = tonumber(rule.min) or 0,
        max = tonumber(rule.max) or 127,
        out_val = tonumber(rule.out_val) or 127,
        threshold = tonumber(rule.threshold) or 1,
        invert = rule.invert == true,
      },
    }
  end
  return rule.dests
end

local function parse_param_key(key)
  if type(key) ~= "string" then return nil, nil end
  local trk_s, pid = string.match(key, "^([^:]+):(.+)$")
  if not trk_s or not pid then return nil, nil end
  local up = string.upper(trk_s)
  if up == "FX" then return "fx", pid end
  if up == "AUTO" then return "auto", pid end
  if up == "CUR" or up == "CURRENT" then return "current", pid end
  return tonumber(trk_s), pid
end

local function format_track_code(track, is_fx, is_sys)
  if is_sys or track == "sys" then return "SY" end
  if is_fx or track == "fx" then return "FX" end
  if track == "auto" then return "AU" end
  if track == "current" then return "CR" end
  if type(track) == "number" then return string.format("%02d", track) end
  return "--"
end

local function format_track_tile(track, is_fx, is_sys)
  if is_sys or track == "sys" then return "SYS" end
  if is_fx or track == "fx" then return "FX" end
  if track == "auto" then return "AUT" end
  if track == "current" then return "CUR" end
  if type(track) == "number" then return string.format("T%02d", track) end
  return "---"
end

local function format_src_val_key(src_type)
  if src_type == "note" then return "NT#" end
  if src_type == "nrpn" then return "NRP" end
  if src_type == "cc" then return "CC#" end
  return "VAL"
end

local function compute_center_norm(spec, lo, hi)
  if not spec or not spec.display_offset or spec.display_offset == 0 or hi <= lo then
    return nil
  end
  local zero_raw = -spec.display_offset
  if zero_raw >= lo and zero_raw <= hi then
    return (zero_raw - lo) / (hi - lo)
  end
  return nil
end

local function list_window_index(list, cur, eq_fn)
  for i, v in ipairs(list) do
    if (eq_fn and eq_fn(v, cur)) or (v == cur) then
      return i
    end
  end
  return 1
end

local Model = {}
Model.__index = Model

function M.new(opts)
  assert(opts and opts.router and opts.watchtable, "Model requires router and watchtable")
  local r = opts.router
  local self = setmetatable({
    router = r,
    dt2 = opts.dt2_params,
    mc = opts.midi_core,
    sx = opts.sysex,
    storage = opts.storage,
    on_save = opts.on_save or function() end,
    on_change = opts.on_change or function() end,

    k1_modal_down_at = nil,
    k1_modal_fired = false,
    k2_down_at = nil,
    k2_long_fired = false,
    k2_turned_e1 = false,
    k3_down_at = nil,
    k3_long_fired = false,
    all3_down_at = nil,
    all3_fired = false,
    confirm_fn = nil,
    confirm_cancel_fn = nil,
    decay_at = {},
    accum_cooldown = {},
    pending_save_at = nil,
    pending_fb_preview = nil,
    pending_fb_preview_at = nil,
    last_seen_routed_seq = r.last_routed_seq or 0,
    last_seen_meta_seq = r.last_meta_seq or 0,
    last_seen_recall_seq = r.last_snap_recall_seq or 0,
    last_router_snap_slot = r.active_snap_slot,
    live_recall_until = 0,
    live_morph_until = 0,
    action_cooldown_until = 0,
    last_work_tab = 4,

    ctrl_draft = nil,
    ctrl_draft_is_new = false,
    ctrl_draft_idx = nil,
    fdbk_draft = nil,
    fdbk_draft_is_new = false,
    fdbk_draft_idx = nil,

    bulk_watch_items = {},
    bulk_watch_cursor = 1,
    bulk_watch_seen = {},
  }, Model)

  local init_ui = opts.initial_ui_state or {}
  local init_slot = clamp_int(init_ui.live_slot or r.active_snap_slot or 1, 1, 4)
  r.active_snap_slot = init_slot
  self.last_router_snap_slot = r.active_snap_slot
  local init_tab = clamp_int(init_ui.tab or #M.SECTIONS, 1, #M.SECTIONS)
  if init_tab ~= 1 then self.last_work_tab = init_tab end

  self.state = opts.watchtable.new({
    tab = init_tab, -- 1=PRFL, 2=CTRL, 3=FDBK, 4=LIVE
    shift = false,
    toast = nil,
    toast_until = 0,
    confirm = nil,
    settings_overlay = false,
    stng_tab = 1, -- 1=Diagnostics, 2=Configuration
    stng_diag_idx = 1,
    stng_col = clamp_int(init_ui.stng_col or 1, 1, STNG_COL_COUNT),
    page_accum = 0,
    page_accum_at = 0,

    -- LIVE (Depth 0 stage + Depth 1 per-slot Scope Inspector)
    live_depth = 0,
    live_slot = init_slot,
    live_idx = 1,
    snap_inspect_idx = 1,
    live_sync_accum = 0,
    live_sync_accum_at = 0,
    live_arm_accum = 0,
    live_arm_accum_at = 0,

    -- CTRL (Depth 0 list + Depth 1 4-tab 2x2 quad detail + Bulk Watch)
    ctrl_depth = clamp_int(init_ui.ctrl_depth or 0, 0, 1),
    ctrl_list_idx = math.max(1, init_ui.ctrl_list_idx or 1),
    ctrl_filter = init_ui.ctrl_filter or "all",
    ctrl_bulk_watch = false,
    ctrl_map_idx = math.max(1, init_ui.ctrl_map_idx or init_ui.ctrl_idx or 1),
    ctrl_tab = clamp_int(init_ui.ctrl_tab or 1, 1, 3), -- 1=SRC(VAL+GAT), 2=TGT(DST+SHP), 3=TGT+NEW
    ctrl_dst_idx = math.max(1, init_ui.ctrl_dst_idx or 1),
    ctrl_param = clamp_int(init_ui.ctrl_param or 1, 1, 10), -- 1..4 top quad, 5 top hub, 6..9 bot quad, 10 bot hub
    ctrl_learn_side = nil,
    ctrl_nudge_step = 1,

    -- FDBK (Depth 0 list + Depth 1 2-section SRC | TGT X/Y +NEW double-quad detail)
    fdbk_depth = clamp_int(init_ui.fdbk_depth or 0, 0, 1),
    fdbk_list_idx = math.max(1, init_ui.fdbk_list_idx or 1),
    fdbk_rule_idx = math.max(1, init_ui.fdbk_rule_idx or init_ui.fdbk_idx or 1),
    fdbk_tab = clamp_int(init_ui.fdbk_tab or 1, 1, 3), -- 1=SRC, 2=TGT(DST+SHP), 3=TGT+NEW
    fdbk_dst_idx = math.max(1, init_ui.fdbk_dst_idx or 1),
    fdbk_param = clamp_int(init_ui.fdbk_param or 1, 1, 10), -- 1..4 top quad, 5 hub, 6..9 bot quad, 10 hub
    fdbk_learn_side = nil,

    edit_overlay = nil,
    edit_overlay_until = 0,
    guided_editor = nil,

    -- PRFL
    prfl_sort = init_ui.prfl_sort or "date_desc",
    prfl_idx = math.max(1, init_ui.prfl_idx or 1),
    prfl_list = {},
    prfl_save_accum = 0,
    prfl_save_accum_at = 0,
  }, function()
    self.on_change()
  end)

  self:refresh_profiles(nil, init_ui.prfl_idx ~= nil)
  self:sync_boot_overlay()
  return self
end

function Model:export_ui_state()
  local st = self.state
  return {
    tab = st.tab,
    live_slot = st.live_slot,
    prfl_sort = st.prfl_sort,
    prfl_idx = st.prfl_idx,
    ctrl_depth = st.ctrl_depth,
    ctrl_list_idx = st.ctrl_list_idx,
    ctrl_filter = st.ctrl_filter,
    ctrl_map_idx = st.ctrl_map_idx,
    ctrl_tab = st.ctrl_tab,
    ctrl_dst_idx = st.ctrl_dst_idx,
    ctrl_param = st.ctrl_param,
    fdbk_depth = st.fdbk_depth,
    fdbk_list_idx = st.fdbk_list_idx,
    fdbk_rule_idx = st.fdbk_rule_idx,
    fdbk_tab = st.fdbk_tab,
    fdbk_dst_idx = st.fdbk_dst_idx,
    fdbk_param = st.fdbk_param,
    stng_col = st.stng_col,
  }
end

function Model:show_toast(msg, duration_ms)
  self.state.toast = msg
  self.state.toast_sub = nil
  self.state.toast_until = self.router.now_ms() + (duration_ms or TOAST_MS)
  self.on_change()
end

function Model:show_toast_pair(line1, line2, duration_ms)
  local l1 = tostring(line1 or "")
  local l2 = tostring(line2 or "")
  self.state.toast = (l1 ~= "" and l2 ~= "") and (l1 .. " " .. l2) or (l1 ~= "" and l1 or l2)
  self.state.toast_sub = { l1, l2 }
  self.state.toast_until = self.router.now_ms() + (duration_ms or TOAST_MS)
  self.on_change()
end

function Model:clear_edit_overlay()
  self.state.edit_overlay = nil
  self.state.edit_overlay_until = 0
  self.edit_overlay_undo = nil
end

function Model:capture_edit_overlay_undo(kind)
  local now = self.router.now_ms()
  if self.state.edit_overlay ~= nil and now < (self.state.edit_overlay_until or 0) and self.edit_overlay_undo then
    return
  end
  local r = self.router
  if kind == "ctrl" then
    local had_draft = (self.ctrl_draft ~= nil)
    local cur = self.ctrl_draft or (r.mappings and r.mappings[self.state.ctrl_map_idx])
    local copy = (cur and r.clone_mapping_copy) and r:clone_mapping_copy(cur) or nil
    self.edit_overlay_undo = copy and { kind = "ctrl", had_draft = had_draft, data = copy } or nil
  elseif kind == "fdbk" then
    local had_draft = (self.fdbk_draft ~= nil)
    local cur = self.fdbk_draft or (r.feedback_rules and r.feedback_rules[self.state.fdbk_rule_idx])
    local copy = (cur and r.clone_feedback_copy) and r:clone_feedback_copy(cur) or nil
    self.edit_overlay_undo = copy and { kind = "fdbk", had_draft = had_draft, data = copy } or nil
  end
end

function Model:cancel_edit_overlay()
  local undo = self.edit_overlay_undo
  self:clear_edit_overlay()
  if not undo then return end
  if undo.kind == "ctrl" then
    if undo.had_draft then
      self.ctrl_draft = undo.data
    else
      self:discard_ctrl_draft()
    end
  elseif undo.kind == "fdbk" then
    if undo.had_draft then
      self.fdbk_draft = undo.data
    else
      self:discard_fdbk_draft()
    end
  end
end

function Model:schedule_save()
  self.pending_save_at = self.router.now_ms() + SAVE_DEBOUNCE_MS
end

function Model:flush_save()
  if self.pending_save_at ~= nil then
    self.pending_save_at = nil
    self.on_save()
  end
end

function Model:schedule_fb_preview(rule, val)
  self.pending_fb_preview = { rule = rule, val = val }
  self.pending_fb_preview_at = self.router.now_ms() + PREVIEW_DEBOUNCE_MS
end

function Model:flush_fb_preview()
  local pv = self.pending_fb_preview
  if pv then
    self.pending_fb_preview = nil
    self.pending_fb_preview_at = nil
    if pv.rule and pv.val ~= nil then
      self.router:send_feedback_rule(pv.rule, pv.val)
    end
  end
end

function Model:show_list_overlay(title, labels, cursor)
  self.state.edit_overlay = {
    kind = "list",
    title = title,
    cursor = cursor,
    items = labels,
  }
  self.state.edit_overlay_until = self.router.now_ms() + EDIT_OVERLAY_MS
end

function Model:show_slider_overlay(title, value, lo, hi, opts)
  self.state.edit_overlay = {
    kind = "slider",
    title = title,
    value = value,
    min = lo,
    max = hi,
    norm = (hi > lo) and ((value - lo) / (hi - lo)) or 0,
    value_text = opts and opts.value_text or nil,
    min_text = opts and opts.min_text or nil,
    max_text = opts and opts.max_text or nil,
    center_norm = opts and opts.center_norm or nil,
  }
  self.state.edit_overlay_until = self.router.now_ms() + EDIT_OVERLAY_MS
end

function Model:open_guided_editor(opts)
  self:clear_edit_overlay()
  local param = opts.param
  local views = (param and self.dt2 and self.dt2.machine_views) and self.dt2.machine_views(param) or nil
  local mach_idx = 1
  if views and type(opts.track) == "number" and self.router and self.router.track_machines then
    local tm = self.router.track_machines[opts.track]
    local hint = tm and param.machine_group and tm[param.machine_group] or nil
    if hint then
      for i, v in ipairs(views) do
        if v.machine == hint then
          mach_idx = i
          break
        end
      end
    end
  end
  local rlo = tonumber(opts.lo) or 0
  local rhi = tonumber(opts.hi) or 127
  if rlo > rhi then rlo, rhi = rhi, rlo end
  local init_v = clamp_int(tonumber(opts.cur) or rlo, rlo, rhi)
  self.state.guided_editor = {
    title = opts.title or "EDIT",
    param = param,
    track = opts.track,
    lo = rlo,
    hi = rhi,
    orig_value = init_v,
    raw_value = init_v,
    views = views,
    mach_idx = mach_idx,
    on_commit = opts.on_commit,
  }
end

function Model:guided_view()
  local ge = self.state.guided_editor
  if not ge then return nil end
  local active_spec = (ge.views and ge.views[ge.mach_idx]) or ge.param
  if active_spec and active_spec.na then
    return ge, active_spec, ge.lo, ge.hi, nil
  end
  local mlo, mhi = self.dt2.domain(active_spec)
  local eff_lo = math.max(ge.lo, mlo)
  local eff_hi = math.min(ge.hi, mhi)
  if eff_lo > eff_hi then eff_lo, eff_hi = mlo, mhi end
  local eff_val = clamp_int(ge.raw_value, eff_lo, eff_hi)
  return ge, active_spec, eff_lo, eff_hi, eff_val
end

function Model:guided_enc(n, d)
  local ge, active_spec, eff_lo, eff_hi, eff_val = self:guided_view()
  if not ge then return end
  if n == 2 then
    if ge.views and #ge.views > 1 then
      ge.mach_idx = clamp_int(ge.mach_idx + d, 1, #ge.views)
    end
  elseif n == 3 then
    if active_spec and not active_spec.na and eff_val ~= nil then
      local step = self.state.shift and (d * 8) or d
      ge.raw_value = clamp_int(eff_val + step, eff_lo, eff_hi)
    end
  end
  self.on_change()
end

function Model:close_guided_editor(commit)
  local ge, active_spec, _, _, eff_val = self:guided_view()
  if not ge then return end
  if commit then
    if active_spec and active_spec.na then
      self:show_toast("N/A IN " .. (active_spec.machine_label or "MACH"))
      self.on_change()
      return
    end
    if ge.on_commit and eff_val ~= nil then
      ge.on_commit(eff_val)
    end
  end
  self.state.guided_editor = nil
  self.on_change()
end

function Model:build_guided_snapshot()
  local ge, active_spec, eff_lo, eff_hi, eff_val = self:guided_view()
  if not ge then return nil end
  local out = {
    title = ge.title,
    has_machines = (ge.views ~= nil and #ge.views > 1),
    mach_idx = ge.mach_idx,
    mach_count = ge.views and #ge.views or 0,
    machine_label = active_spec and active_spec.machine_label or nil,
    role_label = (active_spec and active_spec.label) or (ge.param and ge.param.label) or ge.title,
    na = (active_spec and active_spec.na == true) or false,
  }
  if not out.na and eff_val ~= nil then
    out.raw_value = eff_val
    out.value_text = self.dt2.format_label(active_spec, eff_val)
    out.is_list = self.dt2.is_discrete_list(active_spec)
    if out.is_list then
      out.items = self.dt2.option_labels(active_spec, eff_lo, eff_hi)
      out.cursor = eff_val - eff_lo + 1
    else
      out.min = eff_lo
      out.max = eff_hi
      out.norm = (eff_hi > eff_lo) and ((eff_val - eff_lo) / (eff_hi - eff_lo)) or 0
      out.min_text = self.dt2.format_short(active_spec, eff_lo)
      out.max_text = self.dt2.format_short(active_spec, eff_hi)
      out.center_norm = compute_center_norm(active_spec, eff_lo, eff_hi)
    end
  end
  return out
end

function Model:edit_domain_value(title, cur, lo, hi, d, spec, opts)
  local rlo = tonumber(lo) or 0
  local rhi = tonumber(hi) or 127
  if rlo > rhi then rlo, rhi = rhi, rlo end
  if opts and opts.on_commit and ((opts.guided == true) or (spec and spec.machine_dependent == true)) then
    self:open_guided_editor({
      title = title,
      param = spec,
      track = opts.track,
      cur = cur,
      lo = rlo,
      hi = rhi,
      on_commit = opts.on_commit,
    })
    return clamp_int(tonumber(cur) or rlo, rlo, rhi)
  end
  local step = (opts and opts.coarse and not (spec and self.dt2 and self.dt2.is_discrete_list(spec))) and (d * 8) or d
  local nxt = clamp_int((tonumber(cur) or rlo) + step, rlo, rhi)
  if spec and self.dt2 and self.dt2.is_discrete_list(spec) then
    local labels = self.dt2.option_labels(spec, rlo, rhi)
    self:show_list_overlay(title, labels, nxt - rlo + 1)
    return nxt
  end
  local s_opts = nil
  if spec and self.dt2 then
    s_opts = {
      value_text = self.dt2.format_label(spec, nxt),
      min_text = self.dt2.format_short(spec, rlo),
      max_text = self.dt2.format_short(spec, rhi),
      center_norm = compute_center_norm(spec, rlo, rhi),
    }
  end
  self:show_slider_overlay(title, nxt, rlo, rhi, s_opts)
  return nxt
end

function Model:reset_key_holds()
  self.k1_modal_down_at = nil
  self.k1_modal_fired = false
  self.k2_down_at = nil
  self.k2_long_fired = false
  self.k2_turned_e1 = false
  self.k3_down_at = nil
  self.k3_long_fired = false
end

function Model:ask_confirm(title, fn, opts)
  self:clear_edit_overlay()
  self:reset_key_holds()
  self.confirm_fn = fn
  self.confirm_cancel_fn = opts and opts.cancel_fn or nil
  self.state.confirm = {
    title = title or "CONFIRM?",
    ok_label = (opts and opts.ok_label) or "YES",
    cancel_label = (opts and opts.cancel_label) or "NO",
  }
  self.on_change()
end

function Model:close_confirm()
  self.confirm_fn = nil
  self.confirm_cancel_fn = nil
  self.state.confirm = nil
  self:reset_key_holds()
  self.on_change()
end

function Model:prfl_visible_list()
  local active = self.router and self.router.config and self.router.config.active_profile or nil
  local out = {}
  for _, name in ipairs(self.state.prfl_list or {}) do
    if name ~= active then
      out[#out + 1] = name
    end
  end
  return out
end

function Model:refresh_profiles(keep_name, preserve_idx)
  if not self.storage then return end
  local st = self.state
  if self.storage.import_inbox then
    local imported, failed = self.storage.import_inbox(function(data)
      return self.router:validate_profile_data(data)
    end)
    if imported and #imported > 0 and not keep_name then
      keep_name = imported[1]
    end
    if failed and #failed > 0 then
      self:show_toast("IMPORT ERR: " .. tostring(failed[1].file or "?"))
    elseif imported and #imported > 0 then
      self:show_toast("IMPORTED " .. tostring(imported[1]))
    end
  end
  local dev_id = (self.router and self.router.config and self.router.config.device) or "dt2"
  local list = self.storage.list_profiles(st.prfl_sort or "date_desc", dev_id)
  st.prfl_list = list
  local vis = self:prfl_visible_list()
  local max_idx = #vis + 1
  if keep_name then
    for i, name in ipairs(vis) do
      if name == keep_name then
        st.prfl_idx = i + 1
        return
      end
    end
  end
  if preserve_idx then
    st.prfl_idx = clamp_int(st.prfl_idx or 1, 1, max_idx)
  else
    st.prfl_idx = clamp_int(1, 1, max_idx)
  end
end

function Model:active_section()
  local idx = clamp_int(self.state.tab or 1, 1, #M.SECTIONS)
  return M.SECTIONS[idx], idx
end

-- Unified 3-char Elektron target label: "01 FLT FRQ", "FX DLY MIX", "SYS ARM"
function Model:format_target_code(t)
  if not t or not t.parameter_id then return "-- --- ---" end
  local r = self.router
  if r and r.meta and r.meta.is_meta_target(t) then
    return "SY SYS " .. catalog.param_code(nil, t.parameter_id)
  end
  local p = self.dt2 and self.dt2.BY_ID[t.parameter_id]
  local is_fx = (p and p.is_fx) or (t.track == "fx")
  local trk = format_track_code(t.track, is_fx, false)
  local sec = catalog.section_code(p and p.section or nil)
  local par = catalog.param_code(p, t.parameter_id)
  return trk .. " " .. sec .. " " .. par
end

function Model:format_target_live_label(t, is_macro)
  if not t or not t.parameter_id then return "---" end
  local r = self.router
  local prefix = is_macro and "+" or ""
  if r and r.meta and r.meta.is_meta_target(t) then
    return prefix .. "SYS " .. catalog.param_code(nil, t.parameter_id)
  end
  local p = self.dt2 and self.dt2.BY_ID[t.parameter_id]
  local is_fx = (p and p.is_fx) or (t.track == "fx")
  local trk = format_track_code(t.track, is_fx, false)
  local sec = catalog.section_code(p and p.section or nil)
  local par = catalog.param_code(p, t.parameter_id)
  return prefix .. trk .. " " .. sec .. " " .. par
end

function Model:format_target_compact(t)
  if not t or not t.parameter_id then return "---" end
  local p = self.dt2 and self.dt2.BY_ID[t.parameter_id]
  local is_fx = (p and p.is_fx) or (t.track == "fx")
  local trk = is_fx and "FX" or (t.track == "auto" and "AU" or (t.track == "current" and "CR" or ("T" .. tostring(tonumber(t.track) or 1))))
  return trk .. " " .. catalog.param_code(p, t.parameter_id)
end

function Model:get_live_ordered_entries()
  local r = self.router
  local cap = math.max(5, #(r.mappings or {}))
  local recent_all = r:get_recent_entries(cap)
  local by_id = {}
  for _, e in ipairs(recent_all) do
    by_id[e.mapping.id] = e
  end
  local latest_id = recent_all[1] and recent_all[1].mapping.id or nil
  local order = self.live_visible_order or {}
  local cleaned = {}
  local in_order = {}
  for _, id in ipairs(order) do
    if by_id[id] and not in_order[id] then
      cleaned[#cleaned + 1] = id
      in_order[id] = true
    end
  end
  if #cleaned == 0 then
    for i = 1, math.min(4, #recent_all) do
      local id = recent_all[i].mapping.id
      cleaned[#cleaned + 1] = id
      in_order[id] = true
    end
  elseif latest_id then
    local visible_pos = nil
    for i = 1, math.min(4, #cleaned) do
      if cleaned[i] == latest_id then
        visible_pos = i
        break
      end
    end
    if not visible_pos then
      for i = #cleaned, 5, -1 do
        if cleaned[i] == latest_id then table.remove(cleaned, i) end
      end
      table.insert(cleaned, 1, latest_id)
      while #cleaned > 5 do table.remove(cleaned) end
    end
  end
  if #cleaned < 4 then
    in_order = {}
    for _, id in ipairs(cleaned) do in_order[id] = true end
    for _, e in ipairs(recent_all) do
      local id = e.mapping.id
      if not in_order[id] then
        cleaned[#cleaned + 1] = id
        in_order[id] = true
        if #cleaned >= 4 then break end
      end
    end
  end
  self.live_visible_order = cleaned
  local out = {}
  for i, id in ipairs(cleaned) do
    out[i] = by_id[id]
  end
  return out, latest_id
end

function Model:update_live_enter(now, recent)
  local top = recent and recent[1]
  local top_id = top and top.mapping and top.mapping.id or nil
  if not top_id then
    self.live_last_top_id = nil
    self.live_enter_at = nil
    return 0
  end
  if self.live_last_top_id == nil then
    self.live_last_top_id = top_id
    return 0
  end
  if top_id ~= self.live_last_top_id then
    self.live_last_top_id = top_id
    self.live_enter_at = now
  end
  if self.live_enter_at then
    local elapsed = now - self.live_enter_at
    if elapsed >= LIVE_ENTER_MS then
      self.live_enter_at = nil
      if self.live_visible_order then
        while #self.live_visible_order > 4 do table.remove(self.live_visible_order) end
      end
      return 0
    end
    local p = math.max(0, math.min(1, elapsed / LIVE_ENTER_MS))
    local eased = 1 - (1 - p) * (1 - p)
    return 1 - eased
  end
  return 0
end

function Model:build_macro_ticker(m)
  local targets = m and m.targets or {}
  local labels = {}
  for idx, t in ipairs(targets) do
    labels[idx] = self:format_target_compact(t)
  end
  return "+" .. table.concat(labels, " ")
end

function Model:step_accum(val_key, at_key, decay_key, delta, allow_step, on_fire, threshold, cooldown_ms)
  return gestures.step_accum(self, val_key, at_key, decay_key, delta, allow_step, on_fire, threshold, cooldown_ms)
end

function Model:stop_bulk_watch(silent)
  local st = self.state
  local r = self.router
  if st.ctrl_bulk_watch then
    st.ctrl_bulk_watch = false
    if r.learn and r.learn.active then
      r:stop_learn()
    end
    st.ctrl_learn_side = nil
    if not silent then
      self:show_toast("WATCH +" .. tostring(#self.bulk_watch_items))
    end
  end
end

function Model:switch_section(delta)
  local st = self.state
  local r = self.router
  local now = r.now_ms()
  if now < (self.page_lock_until or 0) then
    st.page_accum = 0
    self.decay_at.page = nil
    self.on_change()
    return
  end
  local n = #M.SECTIONS
  local cur = clamp_int(st.tab, 1, n)
  local cur_acc = st.page_accum or 0
  local allow = (cur < n and delta > 0) or (cur > 1 and delta < 0) or (cur_acc ~= 0 and (cur_acc + delta) * cur_acc >= 0)
  self:step_accum("page_accum", "page_accum_at", "page", delta, allow, function(dir)
    local next_tab = clamp_int(cur + dir, 1, n)
    local function do_switch()
      self:stop_bulk_watch(true)
      if r.learn and r.learn.active then
        r:stop_learn()
        st.ctrl_learn_side = nil
        st.fdbk_learn_side = nil
      end
      self:clear_edit_overlay()
      self:flush_fb_preview()
      if next_tab ~= 1 then
        self.last_work_tab = next_tab
      end
      st.tab = next_tab
      st.toast = nil
      st.toast_until = 0
      st.prfl_save_accum = 0
      st.live_sync_accum = 0
      st.live_arm_accum = 0
      self.page_lock_until = now + PAGE_DWELL_MS
      self:schedule_save()
    end
    local cur_sec = M.SECTIONS[cur]
    if cur_sec and cur_sec.id == "CTRL" and self.ctrl_draft ~= nil then
      st.page_accum = 0
      self.decay_at.page = nil
      self:ask_confirm("SAVE CHANGES?", function()
        self:save_ctrl_draft()
        st.ctrl_depth = 0
        do_switch()
      end, {
        ok_label = "SAVE",
        cancel_label = "DISCARD",
        cancel_fn = function()
          self:discard_ctrl_draft()
          st.ctrl_depth = 0
          do_switch()
        end,
      })
      return
    elseif cur_sec and cur_sec.id == "FDBK" and self.fdbk_draft ~= nil then
      st.page_accum = 0
      self.decay_at.page = nil
      self:ask_confirm("SAVE CHANGES?", function()
        self:save_fdbk_draft()
        st.fdbk_depth = 0
        do_switch()
      end, {
        ok_label = "SAVE",
        cancel_label = "DISCARD",
        cancel_fn = function()
          self:discard_fdbk_draft()
          st.fdbk_depth = 0
          do_switch()
        end,
      })
      return
    end
    do_switch()
  end)
  self.on_change()
end

--------------------------------------------------------------------------------
-- CTRL Draft & List Helpers
--------------------------------------------------------------------------------

function Model:ensure_ctrl_draft()
  if self.ctrl_draft then
    return self.ctrl_draft
  end
  local r = self.router
  local st = self.state
  local maps = r.mappings or {}
  if #maps == 0 then return nil end
  local idx = clamp_int(st.ctrl_map_idx or 1, 1, #maps)
  local m = maps[idx]
  if not m then return nil end
  self.ctrl_draft = r.clone_mapping_copy and r:clone_mapping_copy(m) or m
  self.ctrl_draft_is_new = false
  self.ctrl_draft_idx = idx
  return self.ctrl_draft
end

function Model:discard_ctrl_draft()
  local r = self.router
  local st = self.state
  if r.learn and r.learn.active and st.ctrl_learn_side then
    r:stop_learn()
    st.ctrl_learn_side = nil
  end
  local was_new = self.ctrl_draft_is_new
  self.ctrl_draft = nil
  self.ctrl_draft_is_new = false
  self.ctrl_draft_idx = nil
  self.ctrl_draft_watch_explicit = false
  self:clear_edit_overlay()
  local cnt = #(r.mappings or {})
  st.ctrl_map_idx = clamp_int(st.ctrl_map_idx or 1, 1, math.max(1, cnt))
  if was_new or cnt == 0 then
    st.ctrl_depth = 0
  end
  st.ctrl_param = clamp_int(st.ctrl_param or 1, 1, 5)
end

function Model:save_ctrl_draft()
  local draft = self.ctrl_draft
  if not draft then return nil end
  local p01_ccs = self.router and self.router.device and self.router.device.p01_source_ccs
  if self.mc.p01_source_error(draft.source, p01_ccs) then
    self:show_toast("P01: NOTE OR CC")
    return nil
  end
  local r = self.router
  local st = self.state
  if r.learn and r.learn.active and st.ctrl_learn_side then
    r:stop_learn()
    st.ctrl_learn_side = nil
  end
  local saved
  if self.ctrl_draft_is_new then
    saved = r:add_mapping(draft)
    st.ctrl_map_idx = #r.mappings
  else
    local idx = clamp_int(self.ctrl_draft_idx or st.ctrl_map_idx or 1, 1, math.max(1, #(r.mappings or {})))
    saved = r:replace_mapping(idx, draft)
    st.ctrl_map_idx = idx
  end
  self.ctrl_draft = nil
  self.ctrl_draft_is_new = false
  self.ctrl_draft_idx = nil
  self.ctrl_draft_watch_explicit = false
  self:clear_edit_overlay()
  self:sync_ctrl_list_cursor_to_map(st.ctrl_map_idx)
  self.on_save()
  local synced = false
  if saved and saved.enabled and r.sync_targets then
    synced = r:sync_targets(saved.targets, { silent = true }) == true
  end
  self:show_toast(synced and "SAVED + SYNC" or "SAVED")
  return saved
end

local function format_ctrl_card_source(src)
  if not src or not src.type or src.type == "none" then
    return "WATCH"
  end
  local pfx = src.port and string.format("P%02d:", tonumber(src.port) or 1) or "PXX:"
  local num = tonumber(src.number) or 0
  local n2 = (num >= 100) and tostring(num) or string.format("%02d", num)
  if src.type == "cc" then
    if src.enc_fmt == "twos-complement" or src.enc_fmt == "relative-1" then
      return pfx .. "2CM" .. n2
    elseif src.enc_fmt == "binary-offset" then
      return pfx .. "BOF" .. n2
    elseif src.enc_fmt == "sign-magnitude" then
      return pfx .. "SMG" .. n2
    end
    return pfx .. "CC" .. n2
  elseif src.type == "note" then
    return pfx .. "NT" .. n2
  elseif src.type == "nrpn" then
    return pfx .. "NR" .. tostring(num)
  elseif src.type == "pitchbend" then
    return pfx .. "PB"
  elseif src.type == "channel-pressure" then
    return pfx .. "CAT"
  elseif src.type == "poly-pressure" then
    return pfx .. "PAT" .. n2
  end
  return pfx .. string.upper(tostring(src.type))
end

function Model:format_ctrl_card_target(t, extra_count)
  if not t or not t.parameter_id then return "---" end
  local r = self.router
  if (r and r.meta and r.meta.is_meta_target(t)) or t.track == "sys" then
    local base = "SYS:" .. catalog.param_code(nil, t.parameter_id)
    return (extra_count and extra_count > 0) and (base .. " +" .. tostring(extra_count)) or base
  end
  local p = self.dt2 and self.dt2.BY_ID[t.parameter_id]
  local is_fx = (p and p.is_fx) or (t.track == "fx")
  local trk = is_fx and "GFX"
    or (t.track == "current" and "CUR"
    or (t.track == "auto" and "AUT"
    or string.format("T%02d", tonumber(t.track) or 1)))
  local sec = catalog.section_code(p and p.section or nil)
  local par = catalog.param_code(p, t.parameter_id)
  if extra_count and extra_count > 0 then
    return trk .. ":" .. par .. " +" .. tostring(extra_count)
  end
  return trk .. ":" .. sec .. ":" .. par
end

function Model:build_ctrl_list_items()
  local st = self.state
  local r = self.router
  local maps = r.mappings or {}
  local items = {
    { kind = "new_map", label = "+CREATE&EDIT" },
    { kind = "bulk_watch", label = "+CREATE MANY" },
  }
  for idx, m in ipairs(maps) do
    local src = m.source or {}
    local is_watch = (not src.type or src.type == "none")
    local enabled = (m.enabled ~= false)
    local has_gate = (not is_watch and src.gate_type ~= nil and src.gate_type ~= "none")
    local src_short = format_ctrl_card_source(src)
    local targets = m.targets or {}
    local t1 = targets[1]
    local extra = (#targets > 1) and (#targets - 1) or 0
    local dst_short = self:format_ctrl_card_target(t1, extra)
    local mode_s = "---"
    local val_s = "--"
    local norm = 0
    local has_val = false
    if t1 and r.meta and r.meta.is_meta_target(t1) then
      local def = r.meta.BY_ID[t1.parameter_id]
      mode_s = catalog.CTRL_MODE_SHORT[t1.mode or (def and def.default_mode) or "trigger"] or "TRG"
    elseif t1 and t1.parameter_id then
      local p = self.dt2 and self.dt2.BY_ID[t1.parameter_id]
      if not is_watch then
        local is_rel_s = self.mc.is_relative_src(src)
        local mid = t1.mode or src.mode or "absolute"
        mode_s = (src.type == "note" and mid == "absolute") and "VEL"
          or ((is_rel_s and mid == "absolute") and "REL" or (catalog.CTRL_MODE_SHORT[mid] or "ABS"))
      end
      local lv = r.param_state and r.param_state[r:state_key(t1)] or nil
      if lv ~= nil then
        has_val = true
        val_s = self.dt2.format_short(p, lv)
        norm = self.dt2.normalize(p, lv)
      end
    end
    items[#items + 1] = {
      kind = "map",
      map_idx = idx,
      id = m.id,
      code = string.format("M%02d", idx),
      enabled = enabled,
      is_watch = is_watch,
      has_gate = has_gate,
      src_short = src_short,
      dst_short = dst_short,
      mode = mode_s,
      value = val_s,
      norm = norm,
      has_value = has_val,
      dst_count = #targets,
    }
  end
  set_if_diff(st, "ctrl_list_idx", clamp_int(st.ctrl_list_idx or 1, 1, #items))
  return items
end

function Model:sync_ctrl_list_cursor_to_map(map_idx)
  local items = self:build_ctrl_list_items()
  for i, item in ipairs(items) do
    if item.kind == "map" and item.map_idx == map_idx then
      self.state.ctrl_list_idx = i
      return true
    end
  end
  return false
end

function Model:ctrl_start_bulk_watch()
  local st = self.state
  local r = self.router
  if r.learn and r.learn.active then
    r:stop_learn()
  end
  st.ctrl_learn_side = "bulk_watch"
  st.ctrl_bulk_watch = true
  self.bulk_watch_items = {}
  self.bulk_watch_cursor = 1
  self.bulk_watch_seen = {}
  for _, m in ipairs(r.mappings or {}) do
    for _, t in ipairs(m.targets or {}) do
      if t.parameter_id then
        local k = tostring(t.track or 1) .. ":" .. tostring(t.parameter_id)
        self.bulk_watch_seen[k] = true
      end
    end
  end
  r:start_dt2_learn(function(lt)
    if not lt or not lt.parameter_id then return end
    local p = self.dt2 and self.dt2.BY_ID[lt.parameter_id]
    local trk = ((p and p.is_fx) or lt.track == "fx") and "fx" or (lt.track or 1)
    local key = tostring(trk) .. ":" .. tostring(lt.parameter_id)
    if self.bulk_watch_seen[key] then return end

    self.bulk_watch_seen[key] = true
    local pmin, pmax = self.dt2.domain(p)
    r:add_mapping({
      source = { port = nil, type = "none", channel = nil, number = nil, mode = "pickup" },
      targets = {
        { track = trk, parameter_id = lt.parameter_id, min = pmin, max = pmax, curve = "linear", invert = false, mode = "pickup" },
      },
      enabled = true,
    })

    local items = self.bulk_watch_items
    local follow = self.bulk_watch_cursor >= #items
    items[#items + 1] = self:format_target_code({ track = trk, parameter_id = lt.parameter_id })
    if follow then self.bulk_watch_cursor = #items end
    self.on_save()
    self.on_change()
  end, { keep_active = true })
  self.on_change()
end

local function is_nudge_target(t, src)
  return t and (t.mode or src.mode) == "nudge"
end

local function nudge_list_domain(dt2, t)
  if t.track == "sys" then return 1, 4 end
  local p = dt2.BY_ID[t.parameter_id]
  return dt2.domain(p, p and p.nrpn_tx_steps ~= nil)
end

local function note_thru_flag(src, gate)
  if gate then
    if src.gate_type == "note" and tonumber(src.gate_port or src.port) ~= 1 then return "gate_note_thru" end
  elseif src.type == "note" and tonumber(src.port) ~= 1 then
    return "note_thru"
  end
end

function Model:build_ctrl_footer(m, tab, dst_idx, param, learn_side, cells)
  local r = self.router
  local src = m.source or {}
  local src_type = src.type or "none"
  local src_empty = (src_type == "none")
  local targets = m.targets or {}
  local t = targets[dst_idx]
  local meta = r.meta
  local is_meta = (t ~= nil and meta ~= nil and meta.is_meta_target(t)) == true

  -- Center Hub (5th stop of E2)
  if param == 5 then
    if tab == 1 then
      if learn_side == "src" then
        local probing = r.learn and r.learn.probe_event ~= nil
        return { kind = "hub", title = probing and "KEEP TURNING" or "LEARN SRC", sub = "MOVE CTRL" }
      end
      return { kind = "hub", title = "LEARN SOURCE", sub = "K3: START" }
    elseif tab == 2 then
      if learn_side == "gate" then
        return { kind = "hub", title = "LEARN GATE", sub = "TOUCH CTRL" }
      end
      return { kind = "hub", title = "LEARN GATE", sub = src_empty and "SET SRC 1ST" or "K3: START" }
    elseif tab == 3 then
      if learn_side == "dst" then
        return { kind = "hub", title = "LEARN DT2", sub = "TURN DT2" }
      end
      return { kind = "hub", title = "LEARN DT2", sub = "K3: TURN DT2" }
    else
      if is_nudge_target(t, src) then
        return { kind = "hub", title = t.nudge_values and "NUDGE LIST" or "NUDGE RANGE",
          sub = self.mc.has_gate(src) and (t.attr_return and "E3:BACK" or "E3:STAY")
            or (t.nudge_values and "K3: USE RANGE" or "K3: USE LIST") }
      end
      local is_rel_s = self.mc.is_relative_src(src)
      local mid = t and (t.mode or src.mode or "absolute") or "absolute"
      local can_rel = (not src_empty) and (not is_meta) and (not is_rel_s) and (mid ~= "nudge")
      if can_rel then
        local is_rel = (t and t.range_rel == true)
        return {
          kind = "hub",
          title = is_rel and "DELTA OFFSET MODE" or "ABSOLUTE RANGE",
          sub = is_rel and "K3: SWITCH TO RANGE" or "K3: SWITCH TO DELTA",
        }
      end
      return { kind = "hub", title = "TRANSFER SHAPE", sub = "FIXED DOMAIN" }
    end
  end

  local cell = cells and cells[param]
  if not cell then
    return { kind = "info", title = "---", sub = "" }
  end
  if cell.readonly then
    if tab == 1 and src_empty then
      return { kind = "info", title = "WATCH ONLY", sub = "K3:SET CC" }
    end
    return { kind = "info", title = cell.key .. ": " .. tostring(cell.val), sub = "READ ONLY" }
  end

  local thru_flag = param == 4 and (tab == 1 or tab == 2) and note_thru_flag(src, tab == 2)
  if thru_flag then
    return { kind = "info", title = "NOTE " .. tostring(tab == 2 and src.gate_number or src.number),
      sub = src[thru_flag] and "K3: THRU OFF" or "K3: THRU ON" }
  end
  if tab == 4 and is_nudge_target(t, src) and t.nudge_values then
    if param == 2 then
      return { kind = "info", title = "EDIT STEP " .. cell.val, sub = "E3: SELECT STEP" }
    elseif param == 3 then
      return { kind = "info", title = "STEP VALUE " .. tostring(cell.val), sub = t.track == "sys" and "" or "K3: VALUE PICKER" }
    end
    return { kind = "info", title = cell.key .. " " .. tostring(cell.val), sub = "E3: EDIT" }
  end

  if tab == 1 then
    if param == 1 then
      local opts = catalog.get_port_opts(true)
      local idx = list_window_index(opts, src.port or 2)
      local labels = {}
      for i, p in ipairs(opts) do labels[i] = "P" .. tostring(p) end
      local pname = src.port and r.port_name and r.port_name(src.port) or nil
      local title = (src.port and pname and pname ~= "" and pname ~= "none") and ("P" .. src.port .. " " .. pname) or (src.port and ("PORT " .. src.port) or "ANY CTRL PORT")
      return { kind = "options", title = title, items = labels, cursor = idx }
    elseif param == 2 then
      local cur_k = src_empty and "cc" or ((src_type == "cc" and src.enc_fmt and catalog.KEY_BY_ENC_FMT[src.enc_fmt]) or src_type)
      local types = tonumber(src.port) == 1 and catalog.P01_SRC_TYPES or catalog.CTRL_SRC_TYPES
      local idx = list_window_index(types, cur_k)
      local labels = {}
      for i, k in ipairs(types) do labels[i] = catalog.CTRL_SRC_TYPE_SHORT[k] or k end
      return { kind = "options", title = catalog.TYPE_LABELS[cur_k] or "SOURCE TYPE", items = labels, cursor = idx }
    elseif param == 3 then
      local v = tonumber(src.channel) or 1
      return { kind = "slider", title = "MIDI CHANNEL", value_text = tostring(v), min_text = "1", max_text = "16", norm = (v - 1) / 15 }
    elseif param == 4 then
      if tonumber(src.port) == 1 and src_type == "cc" then
        local ccs = (self.router and self.router.device and self.router.device.p01_source_ccs) or self.mc.P01_SOURCE_CCS
        return { kind = "options", title = "P01 CC", items = catalog.build_mapped_labels(ccs, {}), cursor = list_window_index(ccs, tonumber(src.number)) }
      end
      local hi = (src_type == "nrpn") and 16383 or 127
      local v = clamp_int(tonumber(src.number) or 0, 0, hi)
      return { kind = "slider", title = (src_type == "note") and "NOTE NUMBER" or ((src_type == "nrpn") and "NRPN PARAM" or "CC NUMBER"), value_text = tostring(v), min_text = "0", max_text = tostring(hi), norm = v / hi }
    end
  elseif tab == 2 then
    if param == 1 then
      local gt = src.gate_type or "none"
      local list = tonumber(src.gate_port or src.port) == 1 and self.mc.P01_GATE_TYPES or self.mc.TOUCH_GATE_TYPES
      local idx = list_window_index(list, gt)
      local labels = {}
      for i, k in ipairs(list) do labels[i] = (k == "none") and "OFF" or (catalog.CTRL_SRC_TYPE_SHORT[k] or k) end
      return { kind = "options", title = "GATE: " .. (catalog.TYPE_LABELS[gt] or gt), items = labels, cursor = idx }
    elseif param == 2 then
      local cur_tmo = tonumber(src.gate_timeout_ms) or 0
      local idx = list_window_index(catalog.GATE_TIMEOUT_OPTS, cur_tmo)
      return { kind = "options", title = "GATE TIMEOUT", items = catalog.GATE_TIMEOUT_LABELS, cursor = idx }
    elseif param == 3 then
      local v = tonumber(src.gate_channel or src.channel) or 1
      return { kind = "slider", title = "GATE CHANNEL", value_text = tostring(v), min_text = "1", max_text = "16", norm = (v - 1) / 15 }
    elseif param == 4 then
      if tonumber(src.gate_port or src.port) == 1 and src.gate_type ~= "note" then
        local ccs = (self.router and self.router.device and self.router.device.p01_source_ccs) or self.mc.P01_SOURCE_CCS
        return { kind = "options", title = "P01 GATE CC", items = catalog.build_mapped_labels(ccs, {}), cursor = list_window_index(ccs, tonumber(src.gate_number)) }
      end
      local v = clamp_int(tonumber(src.gate_number) or 0, 0, 127)
      return { kind = "slider", title = "GATE NUMBER", value_text = tostring(v), min_text = "0", max_text = "127", norm = v / 127 }
    end
  elseif tab == 3 and t then
    if param == 1 then
      local trk_labels = catalog.trk_labels_for(self.router and self.router.device)
      local idx = list_window_index(catalog.TRK_OPTS, t.track or 1)
      local lbl = is_meta and "SYSTEM" or (t.track == "fx" and "FX CHANNEL" or (trk_labels[idx] or ("TRK " .. tostring(t.track))))
      return { kind = "info", title = lbl, sub = "E3: CHANGE TRACK" }
    elseif param == 2 then
      local p = (not is_meta) and t.parameter_id and self.dt2 and self.dt2.BY_ID[t.parameter_id] or nil
      local sec_name = is_meta and "System" or ((p and p.section) or "Source")
      return { kind = "info", title = "SEC " .. string.upper(sec_name), sub = "E3: SECTION" }
    elseif param == 3 then
      if is_meta then
        local def = meta.BY_ID[t.parameter_id]
        return { kind = "info", title = def and def.label or "ACTION", sub = "E3: CHANGE ACTION" }
      end
      local p = t.parameter_id and self.dt2 and self.dt2.BY_ID[t.parameter_id] or nil
      return { kind = "info", title = p and (p.label or p.short) or "PARAMETER", sub = "E3: CHANGE PARAM" }
    elseif param == 4 then
      if is_meta then
        local def = meta.BY_ID[t.parameter_id]
        local modes = (def and def.modes) or { "trigger" }
        local mid = (def and meta.mode_allowed(def, t.mode)) and t.mode or (def and def.default_mode) or "trigger"
        local idx = list_window_index(modes, mid)
        local labels = {}
        for i, k in ipairs(modes) do labels[i] = catalog.CTRL_MODE_SHORT[k] or k end
        return { kind = "options", title = catalog.MODE_LABELS[mid] or mid, items = labels, cursor = idx }
      end
      local is_note = (src_type == "note")
      local is_rel_s = self.mc.is_relative_src(src)
      local list = is_note and self.mc.NOTE_MODES or (is_rel_s and self.mc.REL_MODES or self.mc.SOURCE_MODES)
      local mid = t.mode or src.mode or "absolute"
      local idx = list_window_index(list, mid)
      local labels = {}
      for i, k in ipairs(list) do
        labels[i] = (is_note and k == "absolute") and "VEL" or ((is_rel_s and k == "absolute") and "REL" or (catalog.CTRL_MODE_SHORT[k] or k))
      end
      return { kind = "options", title = "MODE " .. (catalog.MODE_LABELS[mid] or mid), items = labels, cursor = idx }
    end
  elseif tab == 4 and t then
    if is_meta then
      return { kind = "info", title = cell.key .. ": " .. tostring(cell.val), sub = "E3: EDIT" }
    end
    local pdef = t.parameter_id and self.dt2 and self.dt2.BY_ID[t.parameter_id] or nil
    local pmin, pmax = self.dt2.domain(pdef)
    local span = math.max(1, pmax - pmin)
    local is_rel_s = self.mc.is_relative_src(src)
    local mid = t.mode or src.mode or "absolute"
    local is_rel_r = (t.range_rel == true) and (not is_rel_s) and (mid ~= "nudge")
    local k = cell.key
    if k == "MIN" or k == "MAX" or k == "VAL" or k == "TGT" then
      local raw_v = (k == "MIN") and (tonumber(t.min) or pmin) or (tonumber(t.max) or pmax)
      raw_v = clamp_int(raw_v, pmin, pmax)
      local title = (pdef and pdef.machine_dependent) and (k .. " K3:GUIDE") or (k .. " " .. (pdef and (pdef.label or pdef.short) or "VALUE"))
      return {
        kind = "slider",
        title = title,
        value_text = self.dt2.format_label(pdef, raw_v),
        min_text = self.dt2.format_short(pdef, pmin),
        max_text = self.dt2.format_short(pdef, pmax),
        norm = (raw_v - pmin) / span,
        center_norm = compute_center_norm(pdef, pmin, pmax),
      }
    elseif k == "dMIN" or k == "dMAX" or k == "dVAL" or k == "dTGT" then
      local raw_v = (k == "dMIN") and (tonumber(t.min) or 0) or (tonumber(t.max) or 0)
      raw_v = clamp_int(raw_v, -span, span)
      return {
        kind = "slider",
        title = "OFFSET " .. string.sub(k, 2),
        value_text = format_offset_short(raw_v),
        min_text = "-" .. tostring(span),
        max_text = "+" .. tostring(span),
        norm = (raw_v + span) / (span * 2),
        center_norm = 0.5,
      }
    elseif k == "CURV" then
      local idx = list_window_index(catalog.CTRL_CURVES, t.curve or "linear")
      return { kind = "options", title = "RESPONSE CURVE", items = { "LIN", "EXP", "LOG" }, cursor = idx }
    elseif k == "RATE" then
      local idx = list_window_index(catalog.ATTR_BEATS, tonumber(t.attr_beats) or 8)
      return { kind = "options", title = "GLIDE RATE", items = catalog.ATTR_BEAT_LABELS, cursor = idx }
    elseif k == "REL" then
      return { kind = "options", title = "ON RELEASE", items = catalog.ATTR_REL_LABELS, cursor = (t.attr_return == true) and 2 or 1 }
    elseif k == "INV" then
      return { kind = "options", title = "INVERT", items = catalog.BOOL_LABELS, cursor = (t.invert == true) and 2 or 1 }
    elseif k == "MOM" then
      return { kind = "options", title = "MOMENTARY", items = catalog.CYCL_LABELS, cursor = (t.mom == true) and 2 or 1 }
    elseif k == "CYCL" then
      return { kind = "options", title = "CYCLE WRAP", items = catalog.CYCL_LABELS, cursor = (t.nudge_cycle == true) and 2 or 1 }
    elseif k == "STEP" then
      if is_rel_s and mid == "absolute" then
        local idx = list_window_index(catalog.ENC_SCALES, tonumber(t.enc_scale) or 1)
        return { kind = "options", title = "ENCODER SCALE", items = catalog.ENC_SCALE_LABELS, cursor = idx }
      end
      local max_s = math.max(1, math.min(64, pmax - pmin))
      local cur_s = clamp_int(tonumber(t.nudge_step) or 1, 1, max_s)
      return { kind = "slider", title = "NUDGE STEP", value_text = tostring(cur_s), min_text = "1",
        max_text = tostring(max_s), norm = (cur_s - 1) / math.max(1, max_s - 1) }
    end
  end

  return { kind = "info", title = cell.key .. ": " .. tostring(cell.val), sub = "E3: EDIT" }
end

function Model:ctrl_context()
  local st = self.state
  local r = self.router
  local maps = r.mappings or {}
  local count = #maps
  local is_draft = (self.ctrl_draft ~= nil)
  local list_items = self:build_ctrl_list_items()

  if not is_draft and count == 0 then
    set_if_diff(st, "ctrl_map_idx", 1)
    set_if_diff(st, "ctrl_depth", 0)
    set_if_diff(st, "ctrl_param", 1)
    return {
      depth = 0,
      bulk_watch = st.ctrl_bulk_watch == true,
      bulk_watch_count = #self.bulk_watch_items,
      bulk_watch_items = self.bulk_watch_items,
      bulk_watch_cursor = self.bulk_watch_cursor,
      filter = st.ctrl_filter or "all",
      filter_label = CTRL_FILTER_LABELS[st.ctrl_filter or "all"] or "ALL",
      list_cursor = st.ctrl_list_idx,
      list_items = list_items,
      count = 0,
      map_idx = 0,
      mapping = nil,
      enabled = false,
      is_watch = false,
      is_draft = false,
      draft_is_new = false,
      tab = 1,
      dst_idx = 1,
      dst_count = 0,
      param = 1,
      learn_side = (r.learn and r.learn.active) and st.ctrl_learn_side or nil,
      src_cells = {},
      gate_cells = {},
      dst_cells = {},
      shp_cells = {},
      footer = nil,
    }
  end

  local map_idx, m
  if is_draft then
    if self.ctrl_draft_is_new then
      count = #maps + 1
      map_idx = count
    else
      map_idx = clamp_int(self.ctrl_draft_idx or st.ctrl_map_idx or 1, 1, math.max(1, count))
    end
    m = self.ctrl_draft
  else
    map_idx = clamp_int(st.ctrl_map_idx or 1, 1, count)
    set_if_diff(st, "ctrl_map_idx", map_idx)
    m = maps[map_idx]
  end

  local src = m.source or {}
  local src_type = src.type or "none"
  local targets = m.targets or {}
  local dst_count = #targets
  local tab = clamp_int(st.ctrl_tab or 1, 1, 3) -- 1=SRC (VAL+GAT), 2=TGT (DST+SHP), 3=TGT +NEW
  set_if_diff(st, "ctrl_tab", tab)
  local dst_idx = clamp_int(st.ctrl_dst_idx or 1, 1, math.max(1, dst_count))
  set_if_diff(st, "ctrl_dst_idx", dst_idx)
  local param_idx = clamp_int(st.ctrl_param or 1, 1, 10)
  set_if_diff(st, "ctrl_param", param_idx)

  -- Tab 1: SRC (2x2 order: 1=PRT, 2=TYPE, 3=CH, 4=CC#/NT#/NRP)
  local src_empty = (src_type == "none")
  local src_type_key = (src_type == "cc" and src.enc_fmt and catalog.KEY_BY_ENC_FMT[src.enc_fmt]) or src_type
  local has_val = (not src_empty) and (src_type ~= "pitchbend" and src_type ~= "channel-pressure")
  local src_cells = {
    { key = "PRT",  val = src.port and ("P" .. tostring(src.port)) or (src_empty and "---" or "ANY") },
    { key = "TYPE", val = src_empty and "WCH" or (catalog.CTRL_SRC_TYPE_SHORT[src_type_key] or string.upper(string.sub(src_type, 1, 3))) },
    { key = "CH",   val = (not src_empty and src.channel) and string.format("%02d", src.channel) or "--", readonly = src_empty },
    { key = format_src_val_key(src_type), val = src_empty and "---" or (has_val and tostring(src.number or 0) or "-"), readonly = not has_val },
  }

  -- Tab 2: GAT (2x2 order: 1=TYPE, 2=TMO, 3=CH, 4=VAL)
  local gtype = src.gate_type or "none"
  local g_empty = (gtype == "none")
  local g_tmo = (gtype == "timeout")
  local g_ext = (not g_empty) and (not g_tmo)
  local g_has_val = g_ext and (gtype ~= "pitchbend" and gtype ~= "channel-pressure")
  local g_ms = tonumber(src.gate_timeout_ms) or (g_tmo and 300 or 0)
  local gate_cells = {
    { key = "TYPE", val = g_empty and "OFF" or (catalog.CTRL_SRC_TYPE_SHORT[gtype] or string.upper(string.sub(gtype, 1, 3))), readonly = src_empty },
    { key = "TMO",  val = g_empty and "-" or (g_ms > 0 and tostring(g_ms) or "OFF"), readonly = g_empty },
    { key = "CH",   val = g_ext and string.format("%02d", src.gate_channel or src.channel or 1) or "--", readonly = not g_ext },
    { key = format_src_val_key(gtype), val = g_has_val and tostring(src.gate_number or 0) or "-", readonly = not g_has_val },
  }

  -- Tab 3 (DST) & Tab 4 (SHP)
  local t = targets[dst_idx]
  local dst_cells = {}
  local curve_info = nil
  local meta = r.meta
  local header_target = self:format_target_code(t)

  if t and meta and meta.is_meta_target(t) then
    local def = meta.BY_ID[t.parameter_id]
    local mode_id = (def and meta.mode_allowed(def, t.mode)) and t.mode or (def and def.default_mode) or "trigger"
    local mode_str = catalog.CTRL_MODE_SHORT[mode_id] or "TRG"
    local mode_ro = (not def) or (#(def.modes or {}) <= 1)
    dst_cells = {
      { key = "TRK",  val = "SYS" },
      { key = "SEC",  val = "SYS" },
      { key = "PAR",  val = catalog.param_code(nil, t.parameter_id) },
      { key = "MODE", val = mode_str, readonly = mode_ro },
      { key = "-",    val = "-", readonly = true },
      { key = "-",    val = "-", readonly = true },
      { key = "-",    val = "-", readonly = true },
      { key = "-",    val = "-", readonly = true },
    }
    if def then
      if def.id == "meta.snap_load" then
        dst_cells[5] = { key = "SLOT", val = meta.LOAD_SLOT_SHORT[t.meta_arg] or "CUR" }
      elseif def.id == "meta.snap_save" then
        dst_cells[5] = { key = "SLOT", val = meta.SAVE_SLOT_SHORT[t.meta_arg] or "CUR" }
      elseif def.id == "meta.snap_slot" then
        if mode_id == "trigger" then
          dst_cells[5] = { key = "SLOT", val = meta.SELECT_SLOT_SHORT[tonumber(t.meta_arg) or 1] or "S1" }
        elseif mode_id == "nudge" then
          local step_v = clamp_int(tonumber(t.nudge_step) or 1, 1, 3)
          dst_cells[5] = { key = "MIN", val = "S" .. (t.min or 1) }
          dst_cells[6] = { key = "MAX", val = "S" .. (t.max or 4) }
          dst_cells[7] = { key = "STEP", val = tostring(step_v) }
          dst_cells[8] = { key = "CYCL", val = (t.nudge_cycle == true) and "ON" or "OFF" }
        elseif mode_id == "absolute" then
          dst_cells[5] = { key = "INV", val = (t.invert == true) and "YES" or "NO" }
        end
      elseif def.id == "meta.arm" then
        if mode_id == "set" or mode_id == "trigger" or mode_id == "momentary" or mode_id == "gate" then
          local is_mom = (mode_id == "momentary") or (mode_id == "set" and t.mom == true)
          dst_cells[5] = { key = "VAL", val = meta.ARM_VAL_SHORT[t.meta_arg] or "SAFE" }
          dst_cells[8] = { key = "MOM", val = is_mom and "ON" or "OFF" }
        end
      elseif def.id == "meta.sync" then
        dst_cells[5] = { key = "SYNC", val = meta.SYNC_MODE_SHORT[t.meta_arg] or "CUR" }
        dst_cells[6] = { key = "CFG",  val = (t.meta_arg2 == true) and "YES" or "NO" }
      elseif def.id == "meta.panic" then
        dst_cells[5] = { key = "LSNC", val = (t.meta_arg2 == true) and "YES" or "NO" }
      elseif def.id == "meta.morph" then
        dst_cells[5] = { key = "TO",   val = meta.LOAD_SLOT_SHORT[t.meta_arg] or "CUR" }
        dst_cells[6] = { key = "CURV", val = catalog.CTRL_CURVE_SHORT[t.curve or "linear"] or "LIN" }
        dst_cells[7] = { key = "TYPE", val = meta.MORPH_TYPE_SHORT[t.meta_arg2 or "cont"] or "CONT" }
        dst_cells[8] = { key = "INV",  val = (t.invert == true) and "YES" or "NO" }
      end
    end
  elseif t then
    local has_target = (t.parameter_id ~= nil)
    local p = has_target and self.dt2 and self.dt2.BY_ID[t.parameter_id] or nil
    local sec_name = (p and p.section) or "Source"
    local is_fx = has_target and ((p and p.is_fx) or (t.track == "fx")) or false
    local trk_str = format_track_tile(t.track, is_fx, false)
    local sec_str = has_target and catalog.section_code(sec_name) or "---"
    local par_str = has_target and catalog.param_code(p, t.parameter_id) or "---"

    if src_empty then
      local live_v = (has_target and r.param_state) and r.param_state[r:state_key(t)] or nil
      local now_s = (live_v ~= nil) and self.dt2.format_short(p, live_v) or "--"
      dst_cells = {
        { key = "TRK", val = trk_str },
        { key = "SEC", val = sec_str },
        { key = "PAR", val = par_str },
        { key = "NOW", val = now_s, readonly = true },
        { key = "-",   val = "-", readonly = true },
        { key = "-",   val = "-", readonly = true },
        { key = "-",   val = "-", readonly = true },
        { key = "-",   val = "-", readonly = true },
      }
    else
      local is_rel_src = self.mc.is_relative_src(src)
      local mode_id = t.mode or src.mode or "absolute"
      local mode_str = (src.type == "note" and mode_id == "absolute") and "VEL"
        or ((is_rel_src and mode_id == "absolute") and "REL" or (catalog.CTRL_MODE_SHORT[mode_id] or "ABS"))
      local pmin, pmax = self.dt2.domain(p)
      local is_rel_range = (t.range_rel == true) and (not is_rel_src) and (mode_id ~= "nudge")
      local min_v, max_v, min_s, max_s
      if is_rel_range then
        local span = math.max(0, pmax - pmin)
        min_v = clamp_int(tonumber(t.min) or 0, -span, span)
        max_v = clamp_int(tonumber(t.max) or 0, -span, span)
        min_s = format_offset_short(min_v)
        max_s = format_offset_short(max_v)
      else
        min_v = clamp_int(tonumber(t.min) or pmin, pmin, pmax)
        max_v = clamp_int(tonumber(t.max) or pmax, pmin, pmax)
        min_s = self.dt2.format_short(p, min_v)
        max_s = self.dt2.format_short(p, max_v)
      end
      local k_min = is_rel_range and "dMIN" or "MIN"
      local k_max = is_rel_range and "dMAX" or "MAX"
      local curve_id = t.curve or "linear"
      local curve_str = catalog.CTRL_CURVE_SHORT[curve_id] or "LIN"
      local inv_str = (t.invert == true) and "YES" or "NO"
      local has_gate = (src.gate_type ~= nil and src.gate_type ~= "none")
      local live_v = (has_target and r.param_state) and r.param_state[r:state_key(t)] or nil
      local single_val = (mode_id == "set" or mode_id == "trigger" or mode_id == "momentary")
        or ((mode_id == "glide" or mode_id == "attractor") and not (has_gate and src_type ~= "note" and not is_rel_src))

      curve_info = {
        domain_min = pmin,
        domain_max = pmax,
        min = (t.invert == true and not single_val) and max_v or min_v,
        max = (t.invert == true and not single_val) and min_v or max_v,
        curve = curve_id,
        range_rel = is_rel_range,
        single_val = single_val,
        live_norm = (live_v ~= nil and pmax > pmin) and ((live_v - pmin) / (pmax - pmin)) or nil,
        can_range_rel = (not is_rel_src) and (mode_id ~= "nudge"),
        dimmed = not has_target,
      }

      dst_cells = {
        { key = "TRK",  val = trk_str },
        { key = "SEC",  val = sec_str },
        { key = "PAR",  val = par_str },
        { key = "MODE", val = mode_str },
      }
      if is_rel_src and mode_id == "absolute" then
        local es = tonumber(t.enc_scale) or 1
        dst_cells[5] = { key = "MIN",  val = min_s }
        dst_cells[6] = { key = "MAX",  val = max_s }
        dst_cells[7] = { key = "STEP", val = catalog.ENC_SCALE_SHORT[es] or "x1" }
        dst_cells[8] = { key = "INV",  val = inv_str }
      elseif mode_id == "nudge" then
        local max_step = math.max(1, math.min(64, pmax - pmin))
        local step_v = clamp_int(tonumber(t.nudge_step) or 1, 1, max_step)
        dst_cells[5] = { key = "MIN",  val = min_s }
        dst_cells[6] = { key = "MAX",  val = max_s }
        dst_cells[7] = { key = "STEP", val = tostring(step_v) }
        dst_cells[8] = { key = "CYCL", val = (t.nudge_cycle == true) and "ON" or "OFF" }
      elseif mode_id == "glide" or mode_id == "attractor" then
        local ab = tonumber(t.attr_beats) or 8
        if has_gate and src_type ~= "note" and not is_rel_src then
          dst_cells[5] = { key = k_min,  val = min_s }
          dst_cells[6] = { key = k_max,  val = max_s }
          dst_cells[7] = { key = "RATE", val = catalog.ATTR_BEAT_SHORT[ab] or (tostring(ab) .. "b") }
          dst_cells[8] = { key = "REL",  val = (t.attr_return == true) and "BACK" or "STAY" }
        else
          dst_cells[5] = { key = is_rel_range and "dTGT" or "TGT", val = max_s }
          dst_cells[6] = { key = "RATE", val = catalog.ATTR_BEAT_SHORT[ab] or (tostring(ab) .. "b") }
          dst_cells[7] = { key = "CURV", val = curve_str }
          dst_cells[8] = { key = "REL",  val = (t.attr_return == true) and "BACK" or "STAY" }
        end
      elseif mode_id == "toggle" then
        dst_cells[5] = { key = k_min,  val = min_s }
        dst_cells[6] = { key = k_max,  val = max_s }
        dst_cells[7] = { key = "-",    val = "-", readonly = true }
        dst_cells[8] = { key = "INV",  val = inv_str }
      elseif mode_id == "set" or mode_id == "trigger" or mode_id == "momentary" then
        local is_mom = (mode_id == "momentary") or (mode_id == "set" and t.mom == true)
        dst_cells[5] = { key = is_rel_range and "dVAL" or "VAL", val = max_s }
        dst_cells[6] = { key = "-",    val = "-", readonly = true }
        dst_cells[7] = { key = "-",    val = "-", readonly = true }
        dst_cells[8] = { key = "MOM",  val = is_mom and "ON" or "OFF" }
      else
        dst_cells[5] = { key = k_min,  val = min_s }
        dst_cells[6] = { key = k_max,  val = max_s }
        dst_cells[7] = { key = "CURV", val = curve_str }
        if has_gate then
          dst_cells[8] = { key = "REL",  val = (t.attr_return == true) and "BACK" or "STAY" }
        else
          dst_cells[8] = { key = "-",    val = "-", readonly = true }
        end
      end
    end
  end

  if is_nudge_target(t, src) and t.nudge_values then
    local step = clamp_int(st.ctrl_nudge_step, 1, #t.nudge_values)
    local value = t.nudge_values[step]
    local label = (t.track == "sys") and ("S" .. value) or self.dt2.format_short(self.dt2.BY_ID[t.parameter_id], value)
    dst_cells[5] = { key = "LEN", val = tostring(#t.nudge_values) }
    dst_cells[6] = { key = "STEP", val = tostring(step) }
    dst_cells[7] = { key = "VAL", val = label }
    dst_cells[8] = { key = "CYCL", val = (t.nudge_cycle == true) and "ON" or "OFF" }
    curve_info = nil
  end
  local shp_cells = { dst_cells[5], dst_cells[6], dst_cells[7], dst_cells[8] }
  local top_cells = (tab == 1) and src_cells or { dst_cells[1], dst_cells[2], dst_cells[3], dst_cells[4] }
  local bot_cells = (tab == 1) and gate_cells or shp_cells
  local active_cells = (param_idx >= 6) and bot_cells or top_cells
  local learn_side = (r.learn and r.learn.active and st.ctrl_learn_side) or nil
  local learn_probing = (learn_side ~= nil and r.learn and r.learn.probe_event ~= nil) == true
  local sub_tab = (tab == 1) and ((param_idx >= 6) and 2 or 1) or ((param_idx >= 6) and 4 or 3)
  local sub_param = (param_idx >= 6) and (param_idx - 5) or param_idx
  local footer = (tab == 3)
    and { kind = "hub", title = "NEW TARGET", sub = "K3: ADD" }
    or self:build_ctrl_footer(m, sub_tab, dst_idx, sub_param, learn_side, active_cells)
  local note_flag = tab == 1 and (param_idx == 4 or param_idx == 9) and note_thru_flag(src, param_idx == 9)

  return {
    depth = st.ctrl_depth or 0,
    bulk_watch = st.ctrl_bulk_watch == true,
    bulk_watch_count = #self.bulk_watch_items,
    bulk_watch_items = self.bulk_watch_items,
    bulk_watch_cursor = self.bulk_watch_cursor,
    filter = st.ctrl_filter or "all",
    filter_label = CTRL_FILTER_LABELS[st.ctrl_filter or "all"] or "ALL",
    list_cursor = st.ctrl_list_idx,
    list_items = list_items,
    count = count,
    map_idx = map_idx,
    mapping = m,
    enabled = m.enabled ~= false,
    is_watch = src_empty,
    watch_screen = src_empty and (not (is_draft and self.ctrl_draft_is_new) or self.ctrl_draft_watch_explicit == true),
    has_gate = not g_empty,
    is_draft = is_draft,
    draft_is_new = (is_draft and self.ctrl_draft_is_new) == true,
    tab = tab,
    dst_idx = dst_idx,
    nudge = tab == 2 and is_nudge_target(t, src) or false,
    nudge_list = tab == 2 and is_nudge_target(t, src) and t.nudge_values ~= nil or false,
    nudge_release = tab == 2 and is_nudge_target(t, src) and self.mc.has_gate(src)
      and (t.attr_return and "BACK" or "STAY") or nil,
    note_thru_focus = note_flag and (src[note_flag] and "ON" or "OFF") or nil,
    dst_count = dst_count,
    param = param_idx,
    header_target = header_target,
    learn_side = learn_side,
    learn_probing = learn_probing,
    src_cells = src_cells,
    gate_cells = gate_cells,
    dst_cells = dst_cells,
    shp_cells = shp_cells,
    active_cells = active_cells,
    curve_info = curve_info,
    footer = footer,
  }
end

function Model:ctrl_add_mapping()
  local st = self.state
  local r = self.router
  if r.learn and r.learn.active then
    r:stop_learn()
    st.ctrl_learn_side = nil
  end
  self:clear_edit_overlay()
  self.ctrl_draft = {
    id = -1,
    name = "Empty",
    enabled = true,
    source = { port = nil, type = "none", channel = nil, number = nil, mode = "pickup" },
    targets = {
      { track = nil, parameter_id = nil, min = 0, max = 127, curve = "linear", invert = false, mode = "pickup" },
    },
  }
  self.ctrl_draft_is_new = true
  self.ctrl_draft_idx = #(r.mappings or {}) + 1
  self.ctrl_draft_watch_explicit = false
  st.ctrl_depth = 1
  st.ctrl_tab = 1 -- SRC
  st.ctrl_dst_idx = 1
  st.ctrl_param = 5 -- Focus directly on LEARN HUB for instant flow!
  self:show_toast("NEW MAP*")
end

function Model:ctrl_add_dest()
  local st = self.state
  local r = self.router
  if r.learn and r.learn.active then
    r:stop_learn()
    st.ctrl_learn_side = nil
  end
  if not self.ctrl_draft and #(r.mappings or {}) == 0 then
    self:ctrl_add_mapping()
    return
  end
  local m = self:ensure_ctrl_draft()
  if not m then return end
  m.targets[#m.targets + 1] = {
    track = nil,
    parameter_id = nil,
    min = 0,
    max = 127,
    curve = "linear",
    invert = false,
    mode = m.source.mode or "pickup",
  }
  m.name = r:build_mapping_name(m.targets)
  st.ctrl_depth = 1
  st.ctrl_tab = 2 -- TGT
  st.ctrl_dst_idx = #m.targets
  st.ctrl_param = 5 -- Focus on LRN hub for instant DT2 learn!
  self:show_toast("+ TGT " .. #m.targets)
end

function Model:ctrl_valid_params(ctx)
  if not ctx or ctx.tab == 3 then return {} end
  if ctx.tab == 1 and ctx.watch_screen then return {} end
  local out = {}
  if ctx.tab == 1 then
    local sc = ctx.src_cells or {}
    for i = 1, 4 do
      if sc[i] and not sc[i].readonly then out[#out + 1] = i end
    end
    out[#out + 1] = 5
    if not ctx.is_watch then
      local gc = ctx.gate_cells or {}
      for i = 1, 4 do
        if gc[i] and not gc[i].readonly then out[#out + 1] = 5 + i end
      end
      out[#out + 1] = 10
    end
  else
    local dc = ctx.dst_cells or {}
    for i = 1, 4 do
      if dc[i] and not dc[i].readonly then out[#out + 1] = i end
    end
    out[#out + 1] = 5
    local sc = ctx.shp_cells or {}
    local any_shp = false
    for i = 1, 4 do
      if sc[i] and not sc[i].readonly then
        out[#out + 1] = 5 + i
        any_shp = true
      end
    end
    local t = ctx.mapping and ctx.mapping.targets[ctx.dst_idx]
    if any_shp and (is_nudge_target(t, ctx.mapping.source) or (ctx.curve_info and ctx.curve_info.can_range_rel)) then
      out[#out + 1] = 10
    end
  end
  if #out == 0 then out[1] = 1 end
  return out
end

function Model:ctrl_toggle_note_thru(ctx)
  local src = ctx.mapping and ctx.mapping.source
  if ctx.tab ~= 1 or not src then return false end
  local flag = (ctx.param == 4 or ctx.param == 9) and note_thru_flag(src, ctx.param == 9)
  if not flag then return false end
  local m = self:ensure_ctrl_draft()
  if not m then return false end
  m.source[flag] = not m.source[flag]
  self:show_toast(m.source[flag] and "NOTE THRU ON" or "NOTE THRU OFF")
  return true
end

function Model:ctrl_toggle_nudge_list(ctx)
  local m = ctx.mapping
  local t = m and m.targets[ctx.dst_idx]
  if not t or not is_nudge_target(t, m.source) then return false end
  m = self:ensure_ctrl_draft()
  if not m then return false end
  t = m.targets[ctx.dst_idx]
  if t.nudge_values then
    local lo, hi = nudge_list_domain(self.dt2, t)
    t.min, t.max = t.min or lo, t.max or math.floor(hi)
    t.nudge_values = nil
  else
    local lo = nudge_list_domain(self.dt2, t)
    t.nudge_values = { lo }
    t.range_rel = false
  end
  self.state.ctrl_nudge_step = 1
  self:show_toast(t.nudge_values and "NUDGE LIST" or "NUDGE RANGE")
  return true
end

function Model:ctrl_toggle_range_rel()
  local ctx = self:ctrl_context()
  if not ctx.mapping then return end
  local t = ctx.mapping.targets and ctx.mapping.targets[ctx.dst_idx]
  if not t then return end
  local r = self.router
  local src = ctx.mapping.source or {}
  local is_rel_src = self.mc.is_relative_src(src)
  local mode_id = t.mode or src.mode or "absolute"
  if src.type == "none" or (r.meta and r.meta.is_meta_target(t)) or is_rel_src or mode_id == "nudge" then
    self:show_toast("ABS ONLY")
    return
  end
  local m = self:ensure_ctrl_draft()
  if not m then return end
  local dt = m.targets[ctx.dst_idx]
  if not dt then return end
  local pdef = dt.parameter_id and self.dt2 and self.dt2.BY_ID[dt.parameter_id] or nil
  local pmin, pmax = self.dt2.domain(pdef)
  local span = math.max(0, pmax - pmin)
  local next_rel = not (dt.range_rel == true)
  dt.range_rel = next_rel
  local has_gate = (m.source.gate_type ~= nil and m.source.gate_type ~= "none")
  local is_note = (m.source.type == "note")
  if next_rel then
    if mode_id == "set" or mode_id == "toggle" or (mode_id == "glide" and (not has_gate or is_note)) then
      dt.min = 0
      dt.max = math.min(16, span)
    else
      local def = math.min(24, span)
      dt.min = -def
      dt.max = def
    end
  else
    dt.min = pmin
    dt.max = pmax
  end
  clear_mapping_pickups(r, m)
  self:show_toast(next_rel and "DELTA MODE" or "RANGE MODE")
end

function Model:ctrl_toggle_watch_only()
  local m = self:ensure_ctrl_draft()
  if not m then return end
  local src = m.source
  if not src.type or src.type == "none" then
    src.port = src.port or catalog.first_ctrl_port()
    src.type = "cc"
    src.channel = src.channel or 1
    src.number = src.number or 0
    src.enc_fmt = nil
    self:show_toast("SRC: CC")
  else
    src.port = nil
    src.type = "none"
    src.channel = nil
    src.number = nil
    src.enc_fmt = nil
    src.gate_type = nil
    src.gate_channel = nil
    src.gate_number = nil
    src.gate_timeout_ms = 0
    self:show_toast("WATCH ONLY")
  end
end

function Model:ctrl_toggle_learn()
  local st = self.state
  local r = self.router
  if r.learn and r.learn.active then
    r:stop_learn()
    st.ctrl_learn_side = nil
    self:show_toast("LEARN STOP")
    return
  end
  if not self.ctrl_draft and #(r.mappings or {}) == 0 then
    self:ctrl_add_mapping()
  end
  local m = self:ensure_ctrl_draft()
  if not m then return end
  local ctx = self:ctrl_context()
  if ctx.tab == 3 then return end

  if ctx.tab == 1 and ctx.param >= 6 then
    if not m.source.type or m.source.type == "none" then
      self:show_toast("SET SRC FIRST")
      return
    end
    st.ctrl_learn_side = "gate"
    r:start_learn(function(evt)
      if evt.type == "nrpn" then
        st.ctrl_learn_side = nil
        self:show_toast("NO NRPN GATE")
        return
      end
      local gt = (evt.type == "cc" and evt.enc_fmt and catalog.KEY_BY_ENC_FMT[evt.enc_fmt]) or evt.type or "cc"
      m.source.gate_type = gt
      m.source.gate_port = evt.port
      m.source.gate_channel = evt.gate_channel or evt.channel or m.source.channel or 1
      m.source.gate_number = evt.number or 0
      if gt == "cc" and evt.value and evt.value > 0 and evt.value < 127 then
        m.source.gate_timeout_ms = 300
      else
        m.source.gate_timeout_ms = 0
      end
      st.ctrl_learn_side = nil
      self:show_toast(evt.enc_fmt and ("GATE: " .. (catalog.CTRL_MODE_SHORT[evt.enc_fmt] or "REL")) or "GATE LEARNED")
    end, { detect_relative = true, gate_learn = true })
    self:show_toast("LEARN GATE...")
  elseif ctx.tab == 1 then
    st.ctrl_learn_side = "src"
    r:start_learn(function(evt)
      m.source.port = evt.port
      m.source.channel = evt.channel or 1
      m.source.type = evt.type or "cc"
      m.source.enc_fmt = (m.source.type == "cc") and evt.enc_fmt or nil
      m.source.number = evt.number or 0
      if evt.gate_type then
        m.source.gate_type = evt.gate_type
        m.source.gate_channel = evt.gate_channel or m.source.channel
        m.source.gate_number = evt.gate_number or 0
        m.source.gate_timeout_ms = 0
        m.source.mode = "scale"
        for _, tgt in ipairs(m.targets or {}) do
          if not (r.meta and r.meta.is_meta_target(tgt)) and tgt.parameter_id == nil and (tgt.mode == "absolute" or tgt.mode == "pickup") then
            tgt.mode = "scale"
          end
        end
      elseif m.source.type == "note" then
        if not self.mc.is_button_mode(m.source.mode) then m.source.mode = "toggle" end
        for _, tgt in ipairs(m.targets or {}) do
          if not (r.meta and r.meta.is_meta_target(tgt)) and not self.mc.is_button_mode(tgt.mode) then
            tgt.mode = "toggle"
          end
        end
      elseif m.source.enc_fmt ~= nil then
        m.source.mode = "absolute"
        for _, tgt in ipairs(m.targets or {}) do
          if not (r.meta and r.meta.is_meta_target(tgt)) and tgt.mode ~= "absolute" and tgt.mode ~= "toggle" and tgt.mode ~= "nudge" then
            tgt.mode = "absolute"
          end
        end
      end
      st.ctrl_learn_side = nil
      if evt.gate_type then
        self:show_toast("SRC+GATE OK")
      elseif m.source.enc_fmt then
        self:show_toast("SRC: " .. (catalog.CTRL_MODE_SHORT[m.source.enc_fmt] or "REL"))
      else
        self:show_toast("SRC LEARNED")
      end
    end, { detect_relative = true })
    self:show_toast("LEARN SRC...")
  else
    local t = m.targets[ctx.dst_idx]
    if not t then return end
    st.ctrl_learn_side = "dst"
    r:start_dt2_learn(function(lt)
      if lt and lt.parameter_id then
        local prev_spec = t.parameter_id and self.dt2 and self.dt2.BY_ID[t.parameter_id] or nil
        local p = self.dt2 and self.dt2.BY_ID[lt.parameter_id]
        t.parameter_id = lt.parameter_id
        if (p and p.is_fx) or lt.track == "fx" then
          t.track = "fx"
        elseif lt.track == "auto" or lt.track == "current" or type(lt.track) == "number" then
          t.track = lt.track
        end
        catalog.sync_target_domain(self.dt2, t, prev_spec)
        m.name = r:build_mapping_name(m.targets)
      end
      st.ctrl_learn_side = nil
      self:show_toast("DST LEARNED")
    end)
    self:show_toast("LEARN DST...")
  end
end

function Model:ctrl_dup_track_next()
  local ctx = self:ctrl_context()
  local m = ctx.mapping
  if not m then return nil end
  local r = self.router
  local new_targets = {}
  local next_trk_label = nil
  for i, t in ipairs(m.targets or {}) do
    local is_meta = (r.meta and r.meta.is_meta_target(t)) == true
    local next_meta_arg = t.meta_arg
    if is_meta and (t.parameter_id == "meta.snap_load" or t.parameter_id == "meta.snap_save" or t.parameter_id == "meta.snap_slot")
      and type(t.meta_arg) == "number" and t.meta_arg >= 1 and t.meta_arg < 4 then
      next_meta_arg = t.meta_arg + 1
    end
    local audio_tracks = (r.device and r.device.audio_tracks) or 16
    local total_tracks = (r.device and r.device.total_tracks) or 16
    local next_trk = t.track
    if not is_meta and type(t.track) == "number" then
      if t.track <= audio_tracks then
        next_trk = clamp_int(t.track + 1, 1, audio_tracks)
      else
        next_trk = clamp_int(t.track + 1, audio_tracks + 1, total_tracks)
      end
    end
    local nt = {
      track = is_meta and "sys" or next_trk,
      parameter_id = t.parameter_id,
      min = t.min,
      max = t.max,
      range_rel = t.range_rel,
      curve = t.curve,
      invert = t.invert,
      mode = t.mode,
      meta_arg = next_meta_arg,
      meta_arg2 = t.meta_arg2,
      enc_scale = t.enc_scale,
      nudge_step = t.nudge_step,
      nudge_cycle = t.nudge_cycle,
      nudge_values = t.nudge_values,
      attr_beats = t.attr_beats,
      attr_return = t.attr_return,
      mom = t.mom,
    }
    if i == 1 then
      if is_meta and type(next_meta_arg) == "number" and next_meta_arg >= 1 and next_meta_arg <= 4 then
        next_trk_label = "S" .. next_meta_arg
      elseif type(nt.track) == "number" then
        if nt.track > audio_tracks and r.dt2 and r.dt2.format_track_code then
          next_trk_label = r.dt2.format_track_code(nt.track)
        else
          next_trk_label = "T" .. nt.track
        end
      end
    end
    new_targets[i] = nt
  end
  local src = m.source or {}
  local new_num = (src.number ~= nil) and clamp_int(src.number + 1, 0, (src.type == "nrpn") and 16383 or 127) or nil
  if tonumber(src.port) == 1 and src.type == "cc" and new_num then
    local ccs = (r.device and r.device.p01_source_ccs) or self.mc.P01_SOURCE_CCS
    new_num = catalog.step_clamped(ccs, tonumber(src.number), 1)
  end
  local created = r:add_mapping({
    source = {
      port = src.port,
      type = src.type,
      enc_fmt = src.enc_fmt,
      channel = src.channel,
      number = new_num,
      mode = src.mode,
      note_thru = src.note_thru,
      gate_type = src.gate_type,
      gate_port = src.gate_port,
      gate_channel = src.gate_channel,
      gate_number = src.gate_number,
      gate_timeout_ms = src.gate_timeout_ms,
      gate_note_thru = src.gate_note_thru,
    },
    targets = new_targets,
    enabled = m.enabled,
  })
  self.state.ctrl_map_idx = #r.mappings
  self:sync_ctrl_list_cursor_to_map(#r.mappings)
  self.on_save()
  self:show_toast("DUP " .. (next_trk_label or ("M" .. #r.mappings)))
  return created
end

function Model:ctrl_mirror_fdbk()
  local ctx = self:ctrl_context()
  local m = ctx.mapping
  if not m or not m.source or not m.source.type or m.source.type == "none" then
    self:show_toast("SET SRC FIRST")
    return nil
  end
  local t1 = m.targets and m.targets[1]
  if not t1 or not t1.parameter_id then
    self:show_toast("SET DST FIRST")
    return nil
  end
  local r = self.router
  local src = m.source
  local port_id = src.port or catalog.first_ctrl_port()
  if tonumber(port_id) == r.config.dt2_port then
    self:show_toast("FDBK: P2-P16")
    return nil
  end
  if r.meta and r.meta.is_meta_target(t1) then
    local spec = r.meta.mirror_sys_source(t1)
    if not spec then
      self:show_toast("NO SYS STATE")
      return nil
    end
    local rule = r:add_feedback_rule({
      enabled = true,
      source = spec.source,
      dests = {
        {
          port = port_id,
          type = src.type,
          channel = src.channel or 1,
          number = src.number or 0,
          fb_mode = spec.fb_mode or "gate",
          min = spec.min or 0,
          max = spec.max or 127,
          out_val = spec.out_val or 127,
          threshold = spec.threshold or 1,
          invert = false,
        },
      },
    })
    local lv = r.meta.get_sys_value(r, spec.source.parameter_id)
    if lv ~= nil then r:send_feedback_rule(rule, lv) end
    self.on_save()
    self:show_toast("MIRRORED FDBK")
    return rule
  end
  local pdef = self.dt2 and self.dt2.BY_ID[t1.parameter_id]
  local smin, smax = self.dt2.domain(pdef)
  local is_gate = (src.type == "note") or (pdef and pdef.kind == "toggle")
  local fb_min, fb_max = 0, 127
  if not is_gate and smin == 0 and smax == 127 then
    fb_min = clamp_int(tonumber(t1.min) or 0, 0, 127)
    fb_max = clamp_int(tonumber(t1.max) or 127, fb_min, 127)
  end
  local rule = r:add_feedback_rule({
    enabled = true,
    source = { track = t1.track or 1, parameter_id = t1.parameter_id },
    dests = {
      {
        port = port_id,
        type = src.type,
        channel = src.channel or 1,
        number = src.number or 0,
        fb_mode = is_gate and "gate" or "value",
        min = fb_min,
        max = fb_max,
        threshold = (smin == 0 and smax == 1) and 1 or math.max(smin, 1),
        invert = false,
      },
    },
  })
  local sk = r:state_key(rule.source)
  local lv = sk and r.param_state and r.param_state[sk]
  if lv ~= nil then r:send_feedback_rule(rule, lv) end
  self.on_save()
  self:show_toast("MIRRORED FDBK")
  return rule
end

function Model:edit_dt2_target_cell(param_idx, d, tbl, on_rename, opts)
  return catalog.edit_dt2_target_cell(self, param_idx, d, tbl, on_rename, opts)
end

-- Edits CTRL value for tab 1=SRC (1..4 VAL, 6..9 GATE) and tab 2=TGT (1..4 DEST, 6..9 SHAPE).
-- `mod` = true when K1+E3 (coarse x8 or guided on machine params or delta toggle on MODE).
function Model:ctrl_edit_value(d, mod)
  if d == 0 then return end
  local ctx0 = self:ctrl_context()
  if ctx0.tab == 3 or ctx0.param == 5 then return end
  if ctx0.tab == 1 and ctx0.watch_screen then return end
  if ctx0.nudge and ctx0.param == 10 and not ctx0.nudge_release then return end
  if ctx0.nudge_list and ctx0.param == 7 then
    local values = ctx0.mapping.targets[ctx0.dst_idx].nudge_values
    local step = clamp_int(self.state.ctrl_nudge_step, 1, #values)
    self.state.ctrl_nudge_step = clamp_int(step + d, 1, #values)
    self:clear_edit_overlay()
    self.on_change()
    return
  end
  if ctx0.param ~= 10 then
    self:capture_edit_overlay_undo("ctrl")
  end
  local m = self:ensure_ctrl_draft()
  if not m then return end
  local ctx = self:ctrl_context()
  if ctx.tab == 3 then return end
  local r = self.router
  if r.learn and r.learn.active then
    r:stop_learn()
    self.state.ctrl_learn_side = nil
  end
  if ctx.param == 5 then return end
  if ctx.param == 10 then
    if ctx.nudge_release then
      local target = m.targets[ctx.dst_idx]
      local next_r, idx = catalog.step_clamped(catalog.ATTR_REL_OPTS, target.attr_return == true, d)
      target.attr_return = next_r
      self:show_list_overlay("RELEASE", catalog.ATTR_REL_LABELS, idx)
    elseif ctx.tab == 2 and not ctx.nudge then
      self:ctrl_toggle_range_rel()
    end
    return
  end

  local sub_tab = (ctx.tab == 1) and ((ctx.param >= 6) and 2 or 1) or ((ctx.param >= 6) and 4 or 3)
  local p = (ctx.param >= 6) and (ctx.param - 5) or ctx.param
  local tab = sub_tab

  local nudge_target = tab == 4 and m.targets[ctx.dst_idx]
  if nudge_target and is_nudge_target(nudge_target, m.source) and nudge_target.nudge_values then
    local values = nudge_target.nudge_values
    local step = clamp_int(self.state.ctrl_nudge_step, 1, #values)
    if p == 1 then
      local length = math.max(1, #values + d)
      local fill = values[#values]
      for i = #values, length + 1, -1 do values[i] = nil end
      for i = #values + 1, length do values[i] = fill end
      self.state.ctrl_nudge_step = math.min(step, length)
    elseif p == 3 then
      local lo, hi = nudge_list_domain(self.dt2, nudge_target)
      local spec = self.dt2.BY_ID[nudge_target.parameter_id]
      local precision = mod and spec and spec.nrpn_tx_steps or 1
      values[step] = self.mc.clamp(values[step] + d / precision, lo, hi)
    elseif p == 4 then
      nudge_target.nudge_cycle = d > 0
    end
    self.on_change()
    return
  end

  if tab == 1 then
    -- SRC Quad: 1=PRT, 2=TYPE, 3=CH, 4=VAL
    local src = m.source
    if p == 1 then
      local port_opts = catalog.get_port_opts(true)
      local nxt, idx = catalog.step_clamped(port_opts, src.port or 2, d)
      src.port = nxt
      if nxt == 1 and src.type ~= "none" then
        local ccs = (r.device and r.device.p01_source_ccs) or self.mc.P01_SOURCE_CCS
        if src.type ~= "cc" and src.type ~= "note" then src.type, src.enc_fmt = "cc", nil end
        if src.type == "cc" and not self.mc.is_p01_source_cc(src.number, ccs) then src.number = self.mc.P01_DEFAULT_CC end
        if self.mc.has_ext_gate(src) and not src.gate_port and src.gate_type ~= "note" then
          if src.gate_type ~= "cc" and not self.mc.gate_enc_fmt(src.gate_type) then src.gate_type = "cc" end
          if not self.mc.is_p01_source_cc(src.gate_number, ccs) then
            src.gate_number = tonumber(src.number) == self.mc.P01_DEFAULT_CC
              and ccs[1] or self.mc.P01_DEFAULT_CC
          end
        end
      end
      self:show_list_overlay("PORT", catalog.build_port_labels(r, port_opts), idx)
    elseif p == 2 then
      local is_empty = (not src.type or src.type == "none")
      if is_empty then src.port = src.port or catalog.first_ctrl_port() end
      local cur_key = is_empty and "cc" or ((src.type == "cc" and src.enc_fmt and catalog.KEY_BY_ENC_FMT[src.enc_fmt]) or src.type)
      local types = tonumber(src.port) == 1 and catalog.P01_SRC_TYPES or catalog.CTRL_SRC_TYPES
      local next_key, idx = catalog.step_clamped(types, cur_key, is_empty and 0 or d)
      local enc_fmt = catalog.ENC_FMT_BY_KEY[next_key]
      if enc_fmt or next_key == "cc" then
        src.type = "cc"
        src.enc_fmt = enc_fmt
      else
        src.type = next_key
        src.enc_fmt = nil
      end
      src.channel = src.channel or 1
      if src.type == "note" then
        if not self.mc.is_button_mode(src.mode) then src.mode = "toggle" end
        for _, tgt in ipairs(m.targets or {}) do
          if not (r.meta and r.meta.is_meta_target(tgt)) and not self.mc.is_button_mode(tgt.mode) and tgt.mode ~= "absolute" then
            tgt.mode = "toggle"
          end
        end
      elseif src.enc_fmt ~= nil then
        src.mode = "absolute"
        for _, tgt in ipairs(m.targets or {}) do
          if not (r.meta and r.meta.is_meta_target(tgt)) and tgt.mode ~= "absolute" and tgt.mode ~= "toggle" and tgt.mode ~= "nudge" then
            tgt.mode = "absolute"
          end
        end
      end
      local p01_ccs = (r.device and r.device.p01_source_ccs) or self.mc.P01_SOURCE_CCS
      if tonumber(src.port) == 1 and src.type == "cc" and not self.mc.is_p01_source_cc(src.number, p01_ccs) then
        src.number = self.mc.P01_DEFAULT_CC
      elseif src.type == "pitchbend" or src.type == "channel-pressure" then
        src.number = 0
      elseif src.type == "nrpn" then
        src.number = clamp_int(src.number or 0, 0, 16383)
      else
        src.number = clamp_int(src.number or 0, 0, 127)
      end
      self:show_list_overlay("TYPE", catalog.build_mapped_labels(types, catalog.TYPE_LABELS), idx)
    elseif p == 3 then
      if not src.type or src.type == "none" then return end
      src.channel = clamp_int((src.channel or 1) + d, 1, 16)
      self:show_slider_overlay("CHANNEL", src.channel, 1, 16)
    elseif p == 4 then
      if tonumber(src.port) == 1 and src.type == "cc" then
        local ccs = (r.device and r.device.p01_source_ccs) or self.mc.P01_SOURCE_CCS
        local next_cc, idx = catalog.step_clamped(ccs, tonumber(src.number), d)
        src.number = next_cc
        self:show_list_overlay("P01 CC", catalog.build_mapped_labels(ccs, {}), idx)
      elseif not src.type or src.type == "none" or src.type == "pitchbend" or src.type == "channel-pressure" then
        return
      elseif src.type == "nrpn" then
        local step = mod and (d * 64) or ((math.abs(d) >= 2) and (d * 32) or d)
        src.number = clamp_int((src.number or 0) + step, 0, 16383)
        self:show_slider_overlay("VALUE", src.number, 0, 16383)
      else
        local step = mod and (d * 8) or d
        src.number = clamp_int((src.number or 0) + step, 0, 127)
        self:show_slider_overlay("VALUE", src.number, 0, 127)
      end
    end
    return
  end

  if tab == 2 then
    -- GAT Quad: 1=TYPE, 2=TMO, 3=CH, 4=VAL
    local src = m.source
    if not src.type or src.type == "none" then return end
    if p == 1 then
      local cur_gt = src.gate_type or "none"
      local p01_gate = tonumber(src.gate_port or src.port) == 1
      local types = p01_gate and self.mc.P01_GATE_TYPES or self.mc.TOUCH_GATE_TYPES
      local nxt, idx = catalog.step_clamped(types, cur_gt, d)
      src.gate_type = nxt
      src.gate_channel = src.gate_channel or src.channel or 1
      if nxt == "timeout" then
        if (tonumber(src.gate_timeout_ms) or 0) <= 0 then src.gate_timeout_ms = 300 end
      elseif cur_gt == "timeout" and nxt ~= "cc" then
        src.gate_timeout_ms = 0
      end
      local p01_ccs = (r.device and r.device.p01_source_ccs) or self.mc.P01_SOURCE_CCS
      if nxt == "none" or nxt == "timeout" or nxt == "pitchbend" or nxt == "channel-pressure" then
        src.gate_number = 0
      elseif p01_gate and nxt ~= "note" and not self.mc.is_p01_source_cc(src.gate_number, p01_ccs) then
        src.gate_number = tonumber(src.port) == 1 and tonumber(src.number) == self.mc.P01_DEFAULT_CC
          and p01_ccs[1] or self.mc.P01_DEFAULT_CC
      else
        src.gate_number = clamp_int(src.gate_number or 0, 0, 127)
      end
      self:show_list_overlay("GATE TYPE", catalog.build_mapped_labels(types, catalog.TYPE_LABELS), idx)
    elseif p == 2 then
      local gt = src.gate_type or "none"
      if gt == "none" then return end
      local cur_tmo = tonumber(src.gate_timeout_ms) or (gt == "timeout" and 300 or 0)
      local nxt, idx = catalog.step_clamped(catalog.GATE_TIMEOUT_OPTS, cur_tmo, d)
      if gt == "timeout" and nxt == 0 then nxt, idx = 100, 2 end
      src.gate_timeout_ms = nxt
      self:show_list_overlay("GATE TMO", catalog.GATE_TIMEOUT_LABELS, idx)
    elseif p == 3 then
      local gt = src.gate_type or "none"
      if gt == "none" or gt == "timeout" then return end
      src.gate_channel = clamp_int((src.gate_channel or src.channel or 1) + d, 1, 16)
      self:show_slider_overlay("GATE CH", src.gate_channel, 1, 16)
    elseif p == 4 then
      local gt = src.gate_type or "none"
      if gt == "none" or gt == "timeout" or gt == "pitchbend" or gt == "channel-pressure" then return end
      if tonumber(src.gate_port or src.port) == 1 and gt ~= "note" then
        local ccs = (r.device and r.device.p01_source_ccs) or self.mc.P01_SOURCE_CCS
        local next_cc, idx = catalog.step_clamped(ccs, tonumber(src.gate_number), d)
        src.gate_number = next_cc
        self:show_list_overlay("P01 GATE CC", catalog.build_mapped_labels(ccs, {}), idx)
        return
      end
      local step = mod and (d * 8) or d
      src.gate_number = clamp_int((src.gate_number or 0) + step, 0, 127)
      self:show_slider_overlay("GATE VAL", src.gate_number, 0, 127)
    end
    return
  end

  -- Tab 3 (DST: 1..4) and Tab 4 (SHP: 5..8)
  local t = m.targets[ctx.dst_idx]
  if not t then return end
  local eff_p = (tab == 3) and p or (p + 4)
  local meta = r.meta

  if eff_p <= 3 then
    local was_meta = (meta and meta.is_meta_target(t)) == true
    self:edit_dt2_target_cell(eff_p, d, t, function()
      m.name = r:build_mapping_name(m.targets)
    end, { is_fdbk = false })
    if was_meta or (meta and meta.is_meta_target(t)) then
      clear_mapping_pickups(r, m)
    end
    return
  end

  if (not m.source or not m.source.type or m.source.type == "none") and not (meta and meta.is_meta_target(t)) then
    return
  end

  if meta and meta.is_meta_target(t) then
    self:ctrl_edit_meta_target(m, t, eff_p, d)
    return
  end

  if eff_p == 4 then
    if mod then
      self:ctrl_toggle_range_rel()
      return
    end
    local is_note = (m.source.type == "note")
    local is_rel_src = self.mc.is_relative_src(m.source)
    local cur_mode = t.mode or m.source.mode or "absolute"
    local pdef = t.parameter_id and self.dt2 and self.dt2.BY_ID[t.parameter_id] or nil
    local pmin, pmax = self.dt2.domain(pdef)
    local list = is_note and self.mc.NOTE_MODES or (is_rel_src and self.mc.REL_MODES or self.mc.SOURCE_MODES)
    local next_mode, idx = catalog.step_clamped(list, cur_mode, d)
    t.mode = next_mode
    if next_mode == "nudge" and t.range_rel == true then
      t.range_rel = false
      t.min = pmin
      t.max = pmax
    end
    if ctx.dst_idx == 1 then m.source.mode = next_mode end
    clear_mapping_pickups(r, m)
    local lbls = catalog.build_mapped_labels(list, catalog.MODE_LABELS)
    self:show_list_overlay("MODE", lbls, idx)
    return
  end

  self:ctrl_edit_shape_cell(m, t, eff_p, d, mod)
end

function Model:ctrl_edit_meta_target(m, t, p, d)
  local r = self.router
  local meta = r.meta
  local def = meta.BY_ID[t.parameter_id]
  if not def then return end
  local mode_id = meta.mode_allowed(def, t.mode) and t.mode or def.default_mode
  if p == 4 then
    if #(def.modes or {}) <= 1 then return end
    local next_mode, idx = catalog.step_clamped(def.modes, mode_id, d)
    t.mode = next_mode
    clear_mapping_pickups(r, m)
    m.name = r:build_mapping_name(m.targets)
    self:show_list_overlay("MODE", catalog.build_mapped_labels(def.modes, catalog.MODE_LABELS), idx)
  elseif def.id == "meta.snap_load" and p == 5 then
    local nxt, idx = catalog.step_clamped(meta.LOAD_SLOT_OPTS, t.meta_arg or "cur", d)
    t.meta_arg = nxt
    m.name = r:build_mapping_name(m.targets)
    self:show_list_overlay("SLOT", meta.LOAD_SLOT_LABELS, idx)
  elseif def.id == "meta.snap_save" and p == 5 then
    local nxt, idx = catalog.step_clamped(meta.SAVE_SLOT_OPTS, t.meta_arg or "cur", d)
    t.meta_arg = nxt
    m.name = r:build_mapping_name(m.targets)
    self:show_list_overlay("SLOT", meta.SAVE_SLOT_LABELS, idx)
  elseif def.id == "meta.snap_slot" then
    if mode_id == "trigger" and p == 5 then
      local nxt, idx = catalog.step_clamped(meta.SELECT_SLOT_OPTS, tonumber(t.meta_arg) or 1, d)
      t.meta_arg = nxt
      m.name = r:build_mapping_name(m.targets)
      self:show_list_overlay("SLOT", meta.SELECT_SLOT_LABELS, idx)
    elseif mode_id == "nudge" then
      if p == 5 then
        t.min = clamp_int((t.min or 1) + d, 1, 4)
        self:show_slider_overlay("MIN", t.min, 1, 4)
      elseif p == 6 then
        t.max = clamp_int((t.max or 4) + d, 1, 4)
        self:show_slider_overlay("MAX", t.max, 1, 4)
      elseif p == 7 then
        t.nudge_step = clamp_int((t.nudge_step or 1) + d, 1, 3)
        self:show_slider_overlay("STEP", t.nudge_step, 1, 3)
      elseif p == 8 then
        local next_c, idx = catalog.step_clamped(catalog.CYCL_OPTS, t.nudge_cycle == true, d)
        t.nudge_cycle = next_c
        self:show_list_overlay("CYCLE", catalog.CYCL_LABELS, idx)
      end
    elseif mode_id == "absolute" and p == 5 then
      local next_b, idx = catalog.step_clamped(catalog.BOOL_OPTS, t.invert == true, d)
      t.invert = next_b
      self:show_list_overlay("INVERT", catalog.BOOL_LABELS, idx)
    end
  elseif def.id == "meta.arm" and (mode_id == "set" or mode_id == "trigger" or mode_id == "momentary" or mode_id == "gate") then
    if p == 5 then
      local nxt, idx = catalog.step_clamped(meta.ARM_VAL_OPTS, t.meta_arg or "safe", d)
      t.meta_arg = nxt
      m.name = r:build_mapping_name(m.targets)
      self:show_list_overlay("STATE", meta.ARM_VAL_LABELS, idx)
    elseif p == 8 then
      local next_m, idx = catalog.step_clamped(catalog.CYCL_OPTS, t.mom == true, d)
      t.mom = next_m
      self:show_list_overlay("MOM", catalog.CYCL_LABELS, idx)
    end
  elseif def.id == "meta.sync" then
    if p == 5 then
      local nxt, idx = catalog.step_clamped(meta.SYNC_MODE_OPTS, t.meta_arg or "cur", d)
      t.meta_arg = nxt
      self:show_list_overlay("SYNC MODE", meta.SYNC_MODE_LABELS, idx)
    elseif p == 6 then
      local next_b, idx = catalog.step_clamped(catalog.BOOL_OPTS, t.meta_arg2 == true, d)
      t.meta_arg2 = next_b
      self:show_list_overlay("READ CFG", catalog.BOOL_LABELS, idx)
    end
  elseif def.id == "meta.panic" and p == 5 then
    local next_b, idx = catalog.step_clamped(catalog.BOOL_OPTS, t.meta_arg2 == true, d)
    t.meta_arg2 = next_b
    self:show_list_overlay("LOAD LSTSNC", catalog.BOOL_LABELS, idx)
  elseif def.id == "meta.morph" then
    if p == 5 then
      local nxt, idx = catalog.step_clamped(meta.LOAD_SLOT_OPTS, t.meta_arg or "cur", d)
      t.meta_arg = nxt
      m.name = r:build_mapping_name(m.targets)
      self:show_list_overlay("TO SNAP", meta.LOAD_SLOT_LABELS, idx)
    elseif p == 6 then
      local next_c, idx = catalog.step_clamped(catalog.CTRL_CURVES, t.curve or "linear", d)
      t.curve = next_c
      self:show_list_overlay("CURVE", catalog.build_mapped_labels(catalog.CTRL_CURVES, catalog.CURVE_LABELS), idx)
    elseif p == 7 then
      local nxt, idx = catalog.step_clamped(meta.MORPH_TYPE_OPTS, t.meta_arg2 or "cont", d)
      t.meta_arg2 = nxt
      self:show_list_overlay("PARAMS", meta.MORPH_TYPE_LABELS, idx)
    elseif p == 8 then
      local next_b, idx = catalog.step_clamped(catalog.BOOL_OPTS, t.invert == true, d)
      t.invert = next_b
      self:show_list_overlay("INVERT", catalog.BOOL_LABELS, idx)
    end
  end
end

function Model:ctrl_edit_shape_cell(m, t, p, d, mod)
  local r = self.router
  local mode_id = t.mode or m.source.mode or "absolute"
  local pdef = t.parameter_id and self.dt2 and self.dt2.BY_ID[t.parameter_id] or nil
  local pmin, pmax = self.dt2.domain(pdef)
  local span = math.max(0, pmax - pmin)
  local has_gate = (m.source.gate_type ~= nil and m.source.gate_type ~= "none")
  local is_rel_src = self.mc.is_relative_src(m.source)
  local is_rel_range = (t.range_rel == true) and (not is_rel_src) and (mode_id ~= "nudge")
  local want_guided = (mod == true and pdef ~= nil and pdef.machine_dependent == true)
  local want_coarse = (mod == true and not want_guided)
  local ofs_step = want_coarse and (d * 8) or d

  local function edit_min()
    if is_rel_range then
      t.min = clamp_int((tonumber(t.min) or 0) + ofs_step, -span, span)
      self:show_slider_overlay("OFS MIN", t.min, -span, span)
    else
      t.min = self:edit_domain_value("MIN", t.min, pmin, pmax, d, pdef, {
        guided = want_guided,
        coarse = want_coarse,
        track = t.track,
        on_commit = function(v) t.min = v end,
      })
    end
  end
  local function edit_max()
    if is_rel_range then
      t.max = clamp_int((tonumber(t.max) or 0) + ofs_step, -span, span)
      self:show_slider_overlay("OFS MAX", t.max, -span, span)
    else
      t.max = self:edit_domain_value("MAX", t.max, pmin, pmax, d, pdef, {
        guided = want_guided,
        coarse = want_coarse,
        track = t.track,
        on_commit = function(v) t.max = v end,
      })
    end
  end
  local function edit_inv()
    local next_b, idx = catalog.step_clamped(catalog.BOOL_OPTS, t.invert == true, d)
    t.invert = next_b
    self:show_list_overlay("INVERT", catalog.BOOL_LABELS, idx)
  end
  local function edit_rel()
    local next_r, idx = catalog.step_clamped(catalog.ATTR_REL_OPTS, t.attr_return == true, d)
    t.attr_return = next_r
    self:show_list_overlay("RELEASE", catalog.ATTR_REL_LABELS, idx)
  end
  local function edit_curve()
    local next_c, idx = catalog.step_clamped(catalog.CTRL_CURVES, t.curve or "linear", d)
    t.curve = next_c
    self:show_list_overlay("CURVE", catalog.build_mapped_labels(catalog.CTRL_CURVES, catalog.CURVE_LABELS), idx)
  end

  if mode_id == "set" or mode_id == "trigger" or mode_id == "momentary" then
    if p == 5 then
      if is_rel_range then
        t.max = clamp_int((tonumber(t.max) or 0) + ofs_step, -span, span)
        self:show_slider_overlay("OFS VAL", t.max, -span, span)
      else
        t.max = self:edit_domain_value("VALUE", t.max, pmin, pmax, d, pdef, {
          guided = want_guided,
          coarse = want_coarse,
          track = t.track,
          on_commit = function(v)
            t.max = v
            if (tonumber(t.min) or pmin) > t.max then t.min = t.max end
          end,
        })
        if (tonumber(t.min) or pmin) > t.max then t.min = t.max end
      end
    elseif p == 8 then
      local next_m, idx = catalog.step_clamped(catalog.CYCL_OPTS, t.mom == true, d)
      t.mom = next_m
      self:show_list_overlay("MOM", catalog.CYCL_LABELS, idx)
    end
  elseif mode_id == "glide" or mode_id == "attractor" then
    if has_gate and m.source.type ~= "note" and not is_rel_src then
      if p == 5 then edit_min()
      elseif p == 6 then edit_max()
      elseif p == 7 then
        local next_b, idx = catalog.step_clamped(catalog.ATTR_BEATS, tonumber(t.attr_beats) or 8, d)
        t.attr_beats = next_b
        self:show_list_overlay("RATE", catalog.ATTR_BEAT_LABELS, idx)
      elseif p == 8 then edit_rel() end
    elseif p == 5 then
      if is_rel_range then
        t.max = clamp_int((tonumber(t.max) or 0) + ofs_step, -span, span)
        self:show_slider_overlay("OFS TGT", t.max, -span, span)
      else
        t.max = self:edit_domain_value("TARGET", t.max, pmin, pmax, d, pdef, {
          guided = want_guided,
          coarse = want_coarse,
          track = t.track,
          on_commit = function(v)
            t.max = v
            if (tonumber(t.min) or pmin) > t.max then t.min = t.max end
          end,
        })
        if (tonumber(t.min) or pmin) > t.max then t.min = t.max end
      end
    elseif p == 6 then
      local next_b, idx = catalog.step_clamped(catalog.ATTR_BEATS, tonumber(t.attr_beats) or 8, d)
      t.attr_beats = next_b
      self:show_list_overlay("RATE", catalog.ATTR_BEAT_LABELS, idx)
    elseif p == 7 then edit_curve()
    elseif p == 8 then edit_rel() end
  elseif mode_id == "toggle" then
    if p == 5 then edit_min()
    elseif p == 6 then edit_max()
    elseif p == 8 then edit_inv() end
  elseif mode_id == "nudge" then
    if p == 5 then edit_min()
    elseif p == 6 then edit_max()
    elseif p == 7 then
      local max_step = math.max(1, math.min(64, pmax - pmin))
      t.nudge_step = clamp_int((tonumber(t.nudge_step) or 1) + d, 1, max_step)
      self:show_slider_overlay("STEP", t.nudge_step, 1, max_step)
    elseif p == 8 then
      local next_c, idx = catalog.step_clamped(catalog.CYCL_OPTS, t.nudge_cycle == true, d)
      t.nudge_cycle = next_c
      self:show_list_overlay("CYCLE", catalog.CYCL_LABELS, idx)
    end
  elseif is_rel_src and mode_id == "absolute" then
    if p == 5 then edit_min()
    elseif p == 6 then edit_max()
    elseif p == 7 then
      local next_es, idx = catalog.step_clamped(catalog.ENC_SCALES, tonumber(t.enc_scale) or 1, d)
      t.enc_scale = next_es
      clear_mapping_pickups(r, m)
      self:show_list_overlay("STEP", catalog.ENC_SCALE_LABELS, idx)
    elseif p == 8 then edit_inv() end
  else
    if p == 5 then edit_min()
    elseif p == 6 then edit_max()
    elseif p == 7 then edit_curve()
    elseif p == 8 and has_gate then edit_rel() end
  end
end

function Model:ctrl_open_guided_for_focus()
  local ctx = self:ctrl_context()
  if ctx.tab ~= 2 or ctx.param < 6 or ctx.param > 9 or not ctx.mapping then return false end
  local m = self:ensure_ctrl_draft()
  if not m then return false end
  local t = m.targets and m.targets[ctx.dst_idx]
  if not t or (self.router.meta and self.router.meta.is_meta_target(t)) then return false end
  local src = m.source or {}
  if src.type == "none" or t.range_rel == true then return false end
  local pdef = t.parameter_id and self.dt2 and self.dt2.BY_ID[t.parameter_id] or nil
  if not pdef then return false end
  local pmin, pmax = self.dt2.domain(pdef)
  local cell = ctx.shp_cells and ctx.shp_cells[ctx.param - 5]
  if not cell or cell.readonly then return false end
  if is_nudge_target(t, src) and t.nudge_values and ctx.param == 8 then
    local step = clamp_int(self.state.ctrl_nudge_step, 1, #t.nudge_values)
    self:open_guided_editor({ title = "STEP VALUE", param = pdef, track = t.track, cur = t.nudge_values[step],
      lo = pmin, hi = pmax, on_commit = function(v) t.nudge_values[step] = v end })
    return true
  end
  if cell.key == "MIN" then
    self:open_guided_editor({ title = "MIN", param = pdef, track = t.track, cur = t.min, lo = pmin, hi = pmax, on_commit = function(v) t.min = v end })
    return true
  elseif cell.key == "MAX" or cell.key == "VAL" or cell.key == "TGT" then
    self:open_guided_editor({ title = cell.key, param = pdef, track = t.track, cur = t.max, lo = pmin, hi = pmax, on_commit = function(v) t.max = v end })
    return true
  end
  return false
end

--------------------------------------------------------------------------------
-- FDBK Draft & List Helpers
--------------------------------------------------------------------------------

function Model:ensure_fdbk_draft()
  if self.fdbk_draft then return self.fdbk_draft end
  local r = self.router
  local st = self.state
  local rules = r.feedback_rules or {}
  if #rules == 0 then return nil end
  local idx = clamp_int(st.fdbk_rule_idx or 1, 1, #rules)
  local rule = rules[idx]
  if not rule then return nil end
  self.fdbk_draft = r.clone_feedback_copy and r:clone_feedback_copy(rule) or rule
  self.fdbk_draft_is_new = false
  self.fdbk_draft_idx = idx
  return self.fdbk_draft
end

function Model:discard_fdbk_draft()
  local r = self.router
  local st = self.state
  if r.learn and r.learn.active and st.fdbk_learn_side then
    r:stop_learn()
    st.fdbk_learn_side = nil
  end
  local was_new = self.fdbk_draft_is_new
  self.fdbk_draft = nil
  self.fdbk_draft_is_new = false
  self.fdbk_draft_idx = nil
  self:clear_edit_overlay()
  local cnt = #(r.feedback_rules or {})
  st.fdbk_rule_idx = clamp_int(st.fdbk_rule_idx or 1, 1, math.max(1, cnt))
  if was_new or cnt == 0 then
    st.fdbk_depth = 0
  end
  st.fdbk_param = clamp_int(st.fdbk_param or 1, 1, 5)
end

function Model:save_fdbk_draft()
  local draft = self.fdbk_draft
  if not draft then return nil end
  local r = self.router
  local st = self.state
  if r.learn and r.learn.active and st.fdbk_learn_side then
    r:stop_learn()
    st.fdbk_learn_side = nil
  end
  local saved
  if self.fdbk_draft_is_new then
    saved = r:add_feedback_rule(draft)
    st.fdbk_rule_idx = #r.feedback_rules
  else
    local idx = clamp_int(self.fdbk_draft_idx or st.fdbk_rule_idx or 1, 1, math.max(1, #(r.feedback_rules or {})))
    saved = r:replace_feedback_rule(idx, draft)
    st.fdbk_rule_idx = idx
  end
  self.fdbk_draft = nil
  self.fdbk_draft_is_new = false
  self.fdbk_draft_idx = nil
  self:clear_edit_overlay()
  st.fdbk_list_idx = st.fdbk_rule_idx + 2
  self.on_save()
  local synced = false
  if saved and saved.enabled and saved.source then
    local lv = self:get_fdbk_live_val(saved)
    if lv ~= nil then r:send_feedback_rule(saved, lv) end
    if r.sync_targets and not (r.meta and r.meta.is_sys_source(saved.source)) then
      synced = r:sync_targets({ saved.source }, { silent = true }) == true
    end
  end
  self:show_toast(synced and "SAVED + SYNC" or "SAVED")
  return saved
end

function Model:get_fdbk_live_val(rule)
  if not rule or not rule.source then return nil end
  local r = self.router
  if r.meta and r.meta.is_sys_source(rule.source) then
    return r.meta.get_sys_value(r, rule.source.parameter_id)
  end
  return r.param_state and rule.source.parameter_id and r.param_state[r:state_key(rule.source)] or nil
end

function Model:fdbk_push_current()
  local ctx = self:fdbk_context()
  local rule = ctx.rule
  if not rule then return end
  local lv = self:get_fdbk_live_val(rule)
  if lv ~= nil then
    self.router:send_feedback_rule(rule, lv)
    self:show_toast("PUSHED")
  else
    self:show_toast("NO LIVE VAL")
  end
end

function Model:fdbk_clone_rule()
  local ctx = self:fdbk_context()
  local rule = ctx.rule
  if not rule then return nil end
  local r = self.router
  local copy = r.clone_feedback_copy and r:clone_feedback_copy(rule) or nil
  if not copy then return nil end
  local dests = ensure_fdbk_dests(copy)
  for _, d in ipairs(dests) do
    if d.number ~= nil and d.type ~= "pitchbend" and d.type ~= "channel-pressure" and d.type ~= "program" then
      d.number = clamp_int((tonumber(d.number) or 0) + 1, 0, (d.type == "nrpn") and 16383 or 127)
    end
  end
  sync_feedback_primary(copy)
  copy.id = nil
  copy.name = r:build_feedback_name(copy)
  local created = r:add_feedback_rule(copy)
  self.state.fdbk_rule_idx = #r.feedback_rules
  self.state.fdbk_list_idx = #r.feedback_rules + 1
  self.on_save()
  self:show_toast("CLONED F" .. #r.feedback_rules)
  return created
end

local function format_fdbk_card_dest(d, extra_count)
  if not d then return "---" end
  local pfx = d.port and string.format("P%02d:", tonumber(d.port) or 2) or "PXX:"
  local num = tonumber(d.number) or 0
  local n2 = (num >= 100) and tostring(num) or string.format("%02d", num)
  local base
  if d.type == "note" then
    base = pfx .. "NT" .. n2
  elseif d.type == "nrpn" then
    base = pfx .. "NR" .. tostring(num)
  elseif d.type == "pitchbend" then
    base = pfx .. "PB"
  elseif d.type == "channel-pressure" then
    base = pfx .. "CAT"
  elseif d.type == "poly-pressure" then
    base = pfx .. "PAT" .. n2
  elseif d.type == "program" then
    base = pfx .. "PGM"
  else
    base = pfx .. "CC" .. n2
  end
  if extra_count and extra_count > 0 then
    return base .. " +" .. tostring(extra_count)
  end
  return base
end

function Model:build_fdbk_list_items()
  local st = self.state
  local r = self.router
  local rules = r.feedback_rules or {}
  local items = {
    { kind = "new_rule", label = "+ NEW" },
    { kind = "push_all", label = "PUSH ALL" },
  }
  for idx, rule in ipairs(rules) do
    local dests = ensure_fdbk_dests(rule)
    local d1 = dests[1] or {}
    local src_short = self:format_ctrl_card_target(rule.source)
    local extra = (#dests > 1) and (#dests - 1) or 0
    local dst_short = format_fdbk_card_dest(d1, extra)
    local lv = self:get_fdbk_live_val(rule)
    local src_spec = (r.meta and r.meta.resolve_spec) and r.meta.resolve_spec(self.dt2, rule.source)
      or (rule.source and rule.source.parameter_id and self.dt2 and self.dt2.BY_ID[rule.source.parameter_id])
    local norm = (lv ~= nil) and self.dt2.normalize(src_spec, lv) or 0
    items[#items + 1] = {
      kind = "rule",
      rule_idx = idx,
      code = string.format("F%02d", idx),
      enabled = rule.enabled ~= false,
      src_short = src_short,
      dst_short = dst_short,
      mode = FDBK_MODE_SHORT[d1.fb_mode or "value"] or "VAL",
      value = (lv ~= nil) and self.dt2.format_short(src_spec, lv) or "--",
      norm = norm,
      has_value = (lv ~= nil),
      dst_count = #dests,
    }
  end
  set_if_diff(st, "fdbk_list_idx", clamp_int(st.fdbk_list_idx or 1, 1, #items))
  return items
end

function Model:build_fdbk_footer(rule, tab, dst_idx, param, learn_side, cells, src_spec)
  local r = self.router
  local dests = ensure_fdbk_dests(rule)
  local d = dests[dst_idx]
  local smin, smax = self.dt2.domain(src_spec)
  local span = math.max(1, smax - smin)

  if param == 5 then
    if tab == 1 then
      if learn_side == "src" then
        return { kind = "hub", title = "LEARN DT2", sub = "TURN DT2" }
      end
      return { kind = "hub", title = "LEARN DT2", sub = "K3: TURN DT2" }
    elseif tab == 2 then
      if learn_side == "dst" then
        return { kind = "hub", title = "LEARN CTRL", sub = "MOVE CTRL" }
      end
      return { kind = "hub", title = "LEARN DEST", sub = "K3: MOVE CTL" }
    else
      return { kind = "hub", title = "TEST LED", sub = "K3: PUSH LED" }
    end
  end

  local cell = cells and cells[param]
  if not cell then return { kind = "info", title = "---", sub = "" } end
  if cell.readonly then
    return { kind = "info", title = cell.key .. ": " .. tostring(cell.val), sub = "LIVE DT2 VAL" }
  end

  if tab == 1 then
    local is_sys = r.meta and r.meta.is_sys_source(rule.source)
    if param == 1 then
      return { kind = "info", title = is_sys and "SYSTEM" or ("TRACK " .. tostring(cell.val)), sub = "E3: TRACK" }
    elseif param == 2 then
      local sec_n = is_sys and "System" or ((src_spec and src_spec.section) or "Filter")
      return { kind = "info", title = "SEC " .. string.upper(sec_n), sub = "E3: SECTION" }
    elseif param == 3 then
      return { kind = "info", title = src_spec and (src_spec.label or src_spec.short) or "SOURCE PARAM", sub = "E3: CHANGE PARAM" }
    end
  elseif tab == 2 and d then
    if param == 1 then
      local opts = catalog.get_port_opts(false)
      local idx = list_window_index(opts, tonumber(d.port) or opts[1])
      local labels = {}
      for i, p in ipairs(opts) do labels[i] = "P" .. tostring(p) end
      local pname = d.port and r.port_name and r.port_name(d.port) or nil
      return { kind = "options", title = (pname and pname ~= "" and pname ~= "none") and ("P" .. d.port .. " " .. pname) or ("PORT " .. tostring(d.port or 2)), items = labels, cursor = idx }
    elseif param == 2 then
      local idx = list_window_index(FDBK_DEST_TYPES, d.type or "cc")
      local labels = {}
      for i, k in ipairs(FDBK_DEST_TYPES) do labels[i] = catalog.CTRL_SRC_TYPE_SHORT[k] or k end
      return { kind = "options", title = catalog.TYPE_LABELS[d.type or "cc"] or "DEST TYPE", items = labels, cursor = idx }
    elseif param == 3 then
      local v = tonumber(d.channel) or 1
      return { kind = "slider", title = "MIDI CHANNEL", value_text = tostring(v), min_text = "1", max_text = "16", norm = (v - 1) / 15 }
    elseif param == 4 then
      local hi = (d.type == "nrpn") and 16383 or 127
      local v = clamp_int(tonumber(d.number) or 0, 0, hi)
      return { kind = "slider", title = (d.type == "note") and "NOTE NUMBER" or "CC NUMBER", value_text = tostring(v), min_text = "0", max_text = tostring(hi), norm = v / hi }
    end
  elseif tab == 3 and d then
    local mode = d.fb_mode or "value"
    if param == 1 then
      local list = self.mc.FEEDBACK_MODES
      local idx = list_window_index(list, mode)
      local labels = {}
      for i, k in ipairs(list) do labels[i] = FDBK_MODE_SHORT[k] or k end
      return { kind = "options", title = "FEEDBACK MODE", items = labels, cursor = idx }
    elseif cell.key == "INV" then
      return { kind = "options", title = "INVERT LED", items = catalog.BOOL_LABELS, cursor = (d.invert == true) and 2 or 1 }
    elseif cell.key == "THR" then
      local v = clamp_int(tonumber(d.threshold) or 1, smin, smax)
      return { kind = "slider", title = "GATE THRESHOLD", value_text = self.dt2.format_label(src_spec, v), min_text = self.dt2.format_short(src_spec, smin), max_text = self.dt2.format_short(src_spec, smax), norm = (v - smin) / span, center_norm = compute_center_norm(src_spec, smin, smax) }
    elseif mode == "range" and (cell.key == "MIN" or cell.key == "MAX") then
      local v = clamp_int(tonumber(cell.key == "MIN" and d.min or d.max) or smin, smin, smax)
      return { kind = "slider", title = "RANGE " .. cell.key, value_text = self.dt2.format_label(src_spec, v), min_text = self.dt2.format_short(src_spec, smin), max_text = self.dt2.format_short(src_spec, smax), norm = (v - smin) / span, center_norm = compute_center_norm(src_spec, smin, smax) }
    else
      local v = clamp_int(tonumber(cell.key == "MIN" and d.min or (cell.key == "OUT" and d.out_val or d.max)) or 0, 0, 127)
      return { kind = "slider", title = "LED " .. cell.key, value_text = tostring(v), min_text = "0", max_text = "127", norm = v / 127 }
    end
  end

  return { kind = "info", title = cell.key .. ": " .. tostring(cell.val), sub = "E3: EDIT" }
end

function Model:fdbk_context()
  local st = self.state
  local r = self.router
  local rules = r.feedback_rules or {}
  local count = #rules
  local is_draft = (self.fdbk_draft ~= nil)
  local list_items = self:build_fdbk_list_items()

  if not is_draft and count == 0 then
    set_if_diff(st, "fdbk_rule_idx", 1)
    set_if_diff(st, "fdbk_depth", 0)
    set_if_diff(st, "fdbk_param", 1)
    return {
      depth = 0,
      list_cursor = st.fdbk_list_idx,
      list_items = list_items,
      count = 0,
      rule_idx = 0,
      rule = nil,
      enabled = false,
      is_draft = false,
      draft_is_new = false,
      tab = 1,
      dst_idx = 1,
      dst_count = 0,
      param = 1,
      learn_side = (r.learn and r.learn.active) and st.fdbk_learn_side or nil,
      src_cells = {},
      dst_cells = {},
      shp_cells = {},
      footer = nil,
    }
  end

  local rule_idx, rule
  if is_draft then
    if self.fdbk_draft_is_new then
      count = #rules + 1
      rule_idx = count
    else
      rule_idx = clamp_int(self.fdbk_draft_idx or st.fdbk_rule_idx or 1, 1, math.max(1, count))
    end
    rule = self.fdbk_draft
  else
    rule_idx = clamp_int(st.fdbk_rule_idx or 1, 1, count)
    set_if_diff(st, "fdbk_rule_idx", rule_idx)
    rule = rules[rule_idx]
  end

  local dests = ensure_fdbk_dests(rule)
  local dst_count = #dests
  local tab = clamp_int(st.fdbk_tab or 1, 1, 3) -- 1=SRC, 2=TGT(DST+SHP), 3=TGT+NEW
  set_if_diff(st, "fdbk_tab", tab)
  local dst_idx = clamp_int(st.fdbk_dst_idx or 1, 1, math.max(1, dst_count))
  set_if_diff(st, "fdbk_dst_idx", dst_idx)
  local param_idx = clamp_int(st.fdbk_param or 1, 1, 10)
  set_if_diff(st, "fdbk_param", param_idx)

  local src = rule.source or {}
  local meta = r.meta
  local src_spec = (meta and meta.resolve_spec) and meta.resolve_spec(self.dt2, src)
    or (src.parameter_id and self.dt2 and self.dt2.BY_ID[src.parameter_id])
  local smin, smax = self.dt2.domain(src_spec)
  local is_sys = (meta and meta.is_sys_source(src)) == true
  local is_fx = (not is_sys) and (((src_spec and src_spec.is_fx) or (src.track == "fx")) == true)
  local trk_str = format_track_tile(src.track, is_fx, is_sys)
  local sec_str = is_sys and "SYS" or catalog.section_code(src_spec and src_spec.section or "Filter")
  local par_str = catalog.param_code(src_spec, src.parameter_id)
  local live_val = self:get_fdbk_live_val(rule)
  local now_str = (live_val ~= nil) and self.dt2.format_short(src_spec, live_val) or "--"

  -- Tab 1: SRC (1=TRK, 2=SEC, 3=PAR, 4=NOW)
  local src_cells = {
    { key = "TRK", val = trk_str },
    { key = "SEC", val = sec_str },
    { key = "PAR", val = par_str },
    { key = "NOW", val = now_str, readonly = true },
  }

  -- Tab 2 (DST: 1=PRT, 2=TYPE, 3=CH, 4=VAL) & Tab 3 (SHP: 5=MODE, 6=MIN/THR, 7=MAX/MIN, 8=INV/MAX/OUT)
  local d = dests[dst_idx]
  local dst_cells = {}
  local led_info = { out_norm = 0, out_val = nil }
  if d then
    local dtype = d.type or "cc"
    local has_val = (dtype ~= "pitchbend" and dtype ~= "channel-pressure" and dtype ~= "program")
    local mode = d.fb_mode or "value"
    dst_cells[1] = { key = "PRT",  val = d.port and ("P" .. tostring(d.port)) or "---" }
    dst_cells[2] = { key = "TYPE", val = catalog.CTRL_SRC_TYPE_SHORT[dtype] or "CC" }
    dst_cells[3] = { key = "CH",   val = string.format("%02d", tonumber(d.channel) or 1) }
    dst_cells[4] = { key = format_src_val_key(dtype), val = has_val and tostring(d.number or 0) or "-", readonly = not has_val }
    dst_cells[5] = { key = "MODE", val = FDBK_MODE_SHORT[mode] or "VAL" }
    if mode == "gate" then
      local thr_v = clamp_int(tonumber(d.threshold) or 1, smin, smax)
      dst_cells[6] = { key = "THR", val = self.dt2.format_short(src_spec, thr_v) }
      dst_cells[7] = { key = "MIN", val = tostring(tonumber(d.min) or 0) }
      dst_cells[8] = { key = "MAX", val = tostring(tonumber(d.max) or 127) }
    elseif mode == "range" then
      local rmin = clamp_int(tonumber(d.min) or smin, smin, smax)
      local rmax = clamp_int(tonumber(d.max) or smax, rmin, smax)
      dst_cells[6] = { key = "MIN", val = self.dt2.format_short(src_spec, rmin) }
      dst_cells[7] = { key = "MAX", val = self.dt2.format_short(src_spec, rmax) }
      dst_cells[8] = { key = "OUT", val = tostring(tonumber(d.out_val) or 127) }
    else
      dst_cells[6] = { key = "MIN", val = tostring(tonumber(d.min) or 0) }
      dst_cells[7] = { key = "MAX", val = tostring(tonumber(d.max) or 127) }
      dst_cells[8] = { key = "INV", val = (d.invert == true) and "YES" or "NO" }
    end

    if live_val ~= nil then
      local ov = 0
      if mode == "gate" then
        ov = (live_val >= (tonumber(d.threshold) or 1)) and (tonumber(d.max) or 127) or (tonumber(d.min) or 0)
      elseif mode == "range" then
        local rmin = tonumber(d.min) or smin
        local rmax = tonumber(d.max) or smax
        ov = (live_val >= rmin and live_val <= rmax) and (tonumber(d.out_val) or 127) or 0
      else
        local norm = self.dt2.normalize(src_spec, live_val)
        if d.invert then norm = 1 - norm end
        local lo = tonumber(d.min) or 0
        local hi = tonumber(d.max) or 127
        ov = math.floor(lo + (hi - lo) * norm + 0.5)
      end
      led_info = { out_val = ov, out_norm = math.max(0, math.min(1, ov / 127)) }
    end
  end

  local shp_cells = { dst_cells[5], dst_cells[6], dst_cells[7], dst_cells[8] }
  local dst4 = { dst_cells[1], dst_cells[2], dst_cells[3], dst_cells[4] }
  local active_cells = (tab == 1 and src_cells) or ((param_idx >= 6) and shp_cells or dst4)
  local learn_side = (r.learn and r.learn.active and st.fdbk_learn_side) or nil
  local sub_tab = (tab == 1) and 1 or ((param_idx >= 6) and 3 or 2)
  local sub_param = (param_idx >= 6) and (param_idx - 5) or param_idx
  local footer = (tab == 3)
    and { kind = "hub", title = "NEW TARGET", sub = "K3: ADD" }
    or self:build_fdbk_footer(rule, sub_tab, dst_idx, sub_param, learn_side, active_cells, src_spec)
  local header_src = is_sys and ("SY SYS " .. par_str) or self:format_target_code(src)

  return {
    depth = st.fdbk_depth or 0,
    list_cursor = st.fdbk_list_idx,
    list_items = list_items,
    count = count,
    rule_idx = rule_idx,
    rule = rule,
    enabled = rule.enabled ~= false,
    is_draft = is_draft,
    draft_is_new = (is_draft and self.fdbk_draft_is_new) == true,
    tab = tab,
    dst_idx = dst_idx,
    dst_count = dst_count,
    param = param_idx,
    header_src = header_src,
    learn_side = learn_side,
    src_cells = src_cells,
    dst_cells = dst_cells,
    shp_cells = shp_cells,
    active_cells = active_cells,
    led_info = led_info,
    footer = footer,
  }
end

function Model:fdbk_add_rule()
  local st = self.state
  local r = self.router
  if r.learn and r.learn.active then
    r:stop_learn()
    st.fdbk_learn_side = nil
  end
  self:clear_edit_overlay()
  local next_cc = clamp_int((#(r.feedback_rules or {}) % 127) + 1, 1, 127)
  local first_p = catalog.first_ctrl_port()
  self.fdbk_draft = {
    id = -1,
    name = "Fdbk*",
    source = { track = 1, parameter_id = "filter.frequency" },
    dest = { port = first_p, type = "cc", channel = 1, number = next_cc },
    dests = {
      {
        port = first_p,
        type = "cc",
        channel = 1,
        number = next_cc,
        fb_mode = "value",
        min = 0,
        max = 127,
        out_val = 127,
        threshold = 1,
        invert = false,
      },
    },
    enabled = true,
  }
  self.fdbk_draft.name = r:build_feedback_name(self.fdbk_draft)
  self.fdbk_draft_is_new = true
  self.fdbk_draft_idx = #(r.feedback_rules or {}) + 1
  st.fdbk_depth = 1
  st.fdbk_tab = 1 -- SRC
  st.fdbk_dst_idx = 1
  st.fdbk_param = 5 -- Focus on LEARN HUB
  self:show_toast("NEW FDBK*")
end

function Model:fdbk_add_dest()
  local st = self.state
  local r = self.router
  if r.learn and r.learn.active then
    r:stop_learn()
    st.fdbk_learn_side = nil
  end
  if not self.fdbk_draft and #(r.feedback_rules or {}) == 0 then
    self:fdbk_add_rule()
    return
  end
  local rule = self:ensure_fdbk_draft()
  if not rule then return end
  local dests = ensure_fdbk_dests(rule)
  local base = dests[#dests]
  local base_port = (base and tonumber(base.port) and tonumber(base.port) >= 2) and tonumber(base.port) or catalog.first_ctrl_port()
  dests[#dests + 1] = {
    port = base_port,
    type = base and base.type or "cc",
    channel = base and base.channel or 1,
    number = base and clamp_int((tonumber(base.number) or 0) + 1, 0, 127) or 1,
    fb_mode = "range",
    min = 0,
    max = 127,
    out_val = 127,
    threshold = 1,
    invert = false,
  }
  sync_feedback_primary(rule)
  rule.name = r:build_feedback_name(rule)
  st.fdbk_depth = 1
  st.fdbk_tab = 2 -- TGT
  st.fdbk_dst_idx = #dests
  st.fdbk_param = 5 -- Focus LRN hub immediately!
  self:show_toast("+ TGT " .. #dests)
end

function Model:fdbk_valid_params(ctx)
  if not ctx or ctx.tab == 3 then return {} end
  local out = {}
  if ctx.tab == 1 then
    local sc = ctx.src_cells or {}
    for i = 1, 4 do
      if sc[i] and not sc[i].readonly then out[#out + 1] = i end
    end
    out[#out + 1] = 5
  else
    local dc = ctx.dst_cells or {}
    for i = 1, 4 do
      if dc[i] and not dc[i].readonly then out[#out + 1] = i end
    end
    out[#out + 1] = 5
    local sc = ctx.shp_cells or {}
    for i = 1, 4 do
      if sc[i] and not sc[i].readonly then out[#out + 1] = 5 + i end
    end
    out[#out + 1] = 10
  end
  if #out == 0 then out[1] = 1 end
  return out
end

function Model:fdbk_toggle_learn()
  local st = self.state
  local r = self.router
  if r.learn and r.learn.active then
    r:stop_learn()
    st.fdbk_learn_side = nil
    self:show_toast("LEARN STOP")
    return
  end
  if not self.fdbk_draft and #(r.feedback_rules or {}) == 0 then
    self:fdbk_add_rule()
  end
  local rule = self:ensure_fdbk_draft()
  if not rule then return end
  local ctx = self:fdbk_context()
  if ctx.tab == 3 then return end

  if ctx.tab == 1 then
    st.fdbk_learn_side = "src"
    r:start_dt2_learn(function(lt)
      if lt and lt.parameter_id then
        local prev_spec = (r.meta and r.meta.resolve_spec) and r.meta.resolve_spec(self.dt2, rule.source)
          or (rule.source and rule.source.parameter_id and self.dt2 and self.dt2.BY_ID[rule.source.parameter_id])
        local p = self.dt2 and self.dt2.BY_ID[lt.parameter_id]
        rule.source.parameter_id = lt.parameter_id
        if (p and p.is_fx) or lt.track == "fx" then
          rule.source.track = "fx"
        elseif lt.track == "auto" or lt.track == "current" or type(lt.track) == "number" then
          rule.source.track = lt.track
        end
        catalog.sync_fdbk_source_domain(self.dt2, r.meta, rule, prev_spec)
        rule.name = r:build_feedback_name(rule)
      end
      st.fdbk_learn_side = nil
      self:show_toast("SRC LEARNED")
    end)
    self:show_toast("LEARN SRC...")
  else
    local dests = ensure_fdbk_dests(rule)
    local d_obj = dests[ctx.dst_idx]
    if not d_obj then return end
    st.fdbk_learn_side = "dst"
    r:start_learn(function(evt)
      d_obj.port = evt.port
      d_obj.channel = evt.channel or 1
      d_obj.type = evt.type or "cc"
      d_obj.number = evt.number or 0
      if ctx.dst_idx == 1 then sync_feedback_primary(rule) end
      rule.name = r:build_feedback_name(rule)
      st.fdbk_learn_side = nil
      self:show_toast("DST LEARNED")
    end, { external_only = true })
    self:show_toast("LEARN DST...")
  end
end

function Model:fdbk_edit_value(d, mod)
  if d == 0 then return end
  local ctx0 = self:fdbk_context()
  if ctx0.tab == 3 or ctx0.param == 5 or ctx0.param == 10 then return end
  self:capture_edit_overlay_undo("fdbk")
  local rule = self:ensure_fdbk_draft()
  if not rule then return end
  local ctx = self:fdbk_context()
  if ctx.tab == 3 then return end
  local r = self.router
  if r.learn and r.learn.active then
    r:stop_learn()
    self.state.fdbk_learn_side = nil
  end
  if ctx.param == 5 or ctx.param == 10 then return end

  local tab = (ctx.tab == 1) and 1 or ((ctx.param >= 6) and 3 or 2)
  local p = (ctx.param >= 6) and (ctx.param - 5) or ctx.param

  if tab == 1 then
    if p <= 3 then
      self:edit_dt2_target_cell(p, d, rule.source, function()
        rule.name = r:build_feedback_name(rule)
      end, { is_fdbk = true, rule = rule })
    end
  elseif tab == 2 then
    -- DST Quad: 1=PRT, 2=TYPE, 3=CH, 4=VAL
    local dests = ensure_fdbk_dests(rule)
    local d_obj = dests[ctx.dst_idx]
    if not d_obj then return end
    if p == 1 then
      local port_opts = catalog.get_port_opts(false)
      local nxt, idx = catalog.step_clamped(port_opts, tonumber(d_obj.port) or port_opts[1], d)
      d_obj.port = nxt
      self:show_list_overlay("PORT", catalog.build_port_labels(r, port_opts), idx)
    elseif p == 2 then
      local nxt, idx = catalog.step_clamped(FDBK_DEST_TYPES, d_obj.type or "cc", d)
      d_obj.type = nxt
      if nxt == "pitchbend" or nxt == "channel-pressure" or nxt == "program" then
        d_obj.number = 0
      elseif nxt == "nrpn" then
        d_obj.number = clamp_int(d_obj.number or 0, 0, 16383)
      else
        d_obj.number = clamp_int(d_obj.number or 0, 0, 127)
      end
      self:show_list_overlay("TYPE", catalog.build_mapped_labels(FDBK_DEST_TYPES, catalog.TYPE_LABELS), idx)
    elseif p == 3 then
      d_obj.channel = clamp_int((tonumber(d_obj.channel) or 1) + d, 1, 16)
      self:show_slider_overlay("CHANNEL", d_obj.channel, 1, 16)
    elseif p == 4 then
      if d_obj.type == "pitchbend" or d_obj.type == "channel-pressure" or d_obj.type == "program" then return end
      if d_obj.type == "nrpn" then
        local step = mod and (d * 64) or ((math.abs(d) >= 2) and (d * 32) or d)
        d_obj.number = clamp_int((tonumber(d_obj.number) or 0) + step, 0, 16383)
        self:show_slider_overlay("VALUE", d_obj.number, 0, 16383)
      else
        local step = mod and (d * 8) or d
        d_obj.number = clamp_int((tonumber(d_obj.number) or 0) + step, 0, 127)
        self:show_slider_overlay("VALUE", d_obj.number, 0, 127)
      end
    end
    if ctx.dst_idx == 1 then sync_feedback_primary(rule) end
    rule.name = r:build_feedback_name(rule)
  else
    -- SHP Quad: 1=MODE, 2=MIN/THR, 3=MAX/MIN, 4=INV/MAX/OUT
    local dests = ensure_fdbk_dests(rule)
    local d_obj = dests[ctx.dst_idx]
    if not d_obj then return end
    local src_spec = (r.meta and r.meta.resolve_spec) and r.meta.resolve_spec(self.dt2, rule.source)
      or (rule.source and rule.source.parameter_id and self.dt2 and self.dt2.BY_ID[rule.source.parameter_id])
    local smin, smax = self.dt2.domain(src_spec)
    local mode = d_obj.fb_mode or "value"
    local want_guided = (mod == true and src_spec ~= nil and src_spec.machine_dependent == true)
    local want_coarse = (mod == true and not want_guided)
    local step = want_coarse and (d * 8) or d

    if p == 1 then
      local list = self.mc.FEEDBACK_MODES
      local prev_mode = mode
      local nxt, idx = catalog.step_clamped(list, mode, d)
      d_obj.fb_mode = nxt
      if nxt == "range" and prev_mode ~= "range" then
        d_obj.min = smin
        d_obj.max = smax
      elseif nxt ~= "range" and prev_mode == "range" then
        d_obj.min = 0
        d_obj.max = 127
      end
      if nxt == "gate" then
        d_obj.threshold = (smin == 0 and smax == 1) and 1 or clamp_int(tonumber(d_obj.threshold) or smin, smin, smax)
      end
      self:show_list_overlay("MODE", catalog.build_mapped_labels(list, FDBK_MODE_LABELS), idx)
    elseif p == 2 then
      local function commit_f(setter)
        return function(v)
          setter(v)
          if ctx.dst_idx == 1 then sync_feedback_primary(rule) end
          rule.name = r:build_feedback_name(rule)
        end
      end
      if mode == "gate" then
        d_obj.threshold = self:edit_domain_value("THRESH", d_obj.threshold, smin, smax, d, src_spec, {
          guided = want_guided, coarse = want_coarse, track = rule.source and rule.source.track,
          on_commit = commit_f(function(v) d_obj.threshold = v end),
        })
      elseif mode == "range" then
        local hi = clamp_int(tonumber(d_obj.max) or smax, smin, smax)
        d_obj.min = self:edit_domain_value("MIN", d_obj.min, smin, hi, d, src_spec, {
          guided = want_guided, coarse = want_coarse, track = rule.source and rule.source.track,
          on_commit = commit_f(function(v) d_obj.min = v end),
        })
      else
        d_obj.min = clamp_int((tonumber(d_obj.min) or 0) + step, 0, 127)
        self:show_slider_overlay("MIN", d_obj.min, 0, 127)
      end
    elseif p == 3 then
      if mode == "gate" then
        d_obj.min = clamp_int((tonumber(d_obj.min) or 0) + step, 0, 127)
        self:show_slider_overlay("MIN", d_obj.min, 0, 127)
      elseif mode == "range" then
        local lo = clamp_int(tonumber(d_obj.min) or smin, smin, smax)
        d_obj.max = self:edit_domain_value("MAX", d_obj.max, lo, smax, d, src_spec, {
          guided = want_guided, coarse = want_coarse, track = rule.source and rule.source.track,
          on_commit = function(v)
            d_obj.max = v
            if ctx.dst_idx == 1 then sync_feedback_primary(rule) end
            rule.name = r:build_feedback_name(rule)
          end,
        })
      else
        d_obj.max = clamp_int((tonumber(d_obj.max) or 127) + step, 0, 127)
        self:show_slider_overlay("MAX", d_obj.max, 0, 127)
      end
    elseif p == 4 then
      if mode == "gate" then
        d_obj.max = clamp_int((tonumber(d_obj.max) or 127) + step, 0, 127)
        self:show_slider_overlay("MAX", d_obj.max, 0, 127)
      elseif mode == "range" then
        d_obj.out_val = clamp_int((tonumber(d_obj.out_val) or 127) + step, 0, 127)
        self:show_slider_overlay("OUT VAL", d_obj.out_val, 0, 127)
      else
        local nxt, idx = catalog.step_clamped(catalog.BOOL_OPTS, d_obj.invert == true, d)
        d_obj.invert = nxt
        self:show_list_overlay("INVERT", catalog.BOOL_LABELS, idx)
      end
    end
    if ctx.dst_idx == 1 then sync_feedback_primary(rule) end
    rule.name = r:build_feedback_name(rule)
  end

  local lv = self:get_fdbk_live_val(rule)
  if lv ~= nil then self:schedule_fb_preview(rule, lv) end
end

function Model:fdbk_open_guided_for_focus()
  local ctx = self:fdbk_context()
  if ctx.tab ~= 2 or ctx.param < 6 or ctx.param > 9 or not ctx.rule then return false end
  local rule = self:ensure_fdbk_draft()
  if not rule then return false end
  local dests = ensure_fdbk_dests(rule)
  local d_obj = dests[ctx.dst_idx]
  if not d_obj then return false end
  local r = self.router
  local src_spec = (r.meta and r.meta.resolve_spec) and r.meta.resolve_spec(self.dt2, rule.source)
    or (rule.source and rule.source.parameter_id and self.dt2 and self.dt2.BY_ID[rule.source.parameter_id])
  if not src_spec then return false end
  local smin, smax = self.dt2.domain(src_spec)
  local mode = d_obj.fb_mode or "value"
  local sp = ctx.param - 5
  local function commit_and_sync(fn)
    return function(v)
      fn(v)
      if ctx.dst_idx == 1 then sync_feedback_primary(rule) end
      rule.name = r:build_feedback_name(rule)
    end
  end
  if mode == "gate" and sp == 2 then
    self:open_guided_editor({ title = "THRESH", param = src_spec, track = rule.source and rule.source.track, cur = d_obj.threshold, lo = smin, hi = smax, on_commit = commit_and_sync(function(v) d_obj.threshold = v end) })
    return true
  elseif mode == "range" and sp == 2 then
    local hi = clamp_int(tonumber(d_obj.max) or smax, smin, smax)
    self:open_guided_editor({ title = "MIN", param = src_spec, track = rule.source and rule.source.track, cur = d_obj.min, lo = smin, hi = hi, on_commit = commit_and_sync(function(v) d_obj.min = v end) })
    return true
  elseif mode == "range" and sp == 3 then
    local lo = clamp_int(tonumber(d_obj.min) or smin, smin, smax)
    self:open_guided_editor({ title = "MAX", param = src_spec, track = rule.source and rule.source.track, cur = d_obj.max, lo = lo, hi = smax, on_commit = commit_and_sync(function(v) d_obj.max = v end) })
    return true
  end
  return false
end

--------------------------------------------------------------------------------
-- LIVE Scope Inspector & Settings Overlay
--------------------------------------------------------------------------------

function Model:build_snap_inspector(slot)
  local r = self.router
  local st = self.state
  local snap = r.snapshots and r.snapshots[slot]
  if not snap or not snap.values then
    st.live_depth = 0
    return nil
  end
  local keys = {}
  for k in pairs(snap.values) do keys[#keys + 1] = k end
  table.sort(keys)
  local excl = snap.excluded or {}
  local entries = {}
  local active_cnt = 0
  for _, k in ipairs(keys) do
    local trk, pid = parse_param_key(k)
    local p = pid and self.dt2 and self.dt2.BY_ID[pid] or nil
    local code = self:format_target_code({ track = trk, parameter_id = pid })
    local is_excl = (excl[k] == true)
    if not is_excl then active_cnt = active_cnt + 1 end
    entries[#entries + 1] = {
      key = k,
      code = code,
      full_label = (p and (p.label or p.short)) or pid or k,
      value = self.dt2.format_short(p, snap.values[k]),
      excluded = is_excl,
    }
  end
  if #entries == 0 then
    st.live_depth = 0
    return nil
  end
  st.snap_inspect_idx = clamp_int(st.snap_inspect_idx or 1, 1, #entries)
  return {
    slot = slot,
    cursor = st.snap_inspect_idx,
    active_count = active_cnt,
    total_count = #entries,
    entries = entries,
  }
end

function Model:open_settings_overlay(opts)
  local st = self.state
  local r = self.router
  st.settings_overlay = true
  st.stng_tab = 1
  st.stng_diag_idx = 1
  self:clear_edit_overlay()
  st.stng_col = clamp_int(st.stng_col or 1, 1, STNG_COL_COUNT)
  if not (opts and opts.skip_fetch)
    and r.dt2_midi_config == nil and r.pending_sync == nil and not r.boot_no_dt2 and r.request_settings then
    r:request_settings({ silent = true })
  end
  self.on_change()
end

function Model:sync_boot_overlay()
  local r = self.router
  if r and r.boot_needs_settings then
    r.boot_needs_settings = false
    self:open_settings_overlay({ skip_fetch = true })
    return true
  end
  return false
end

function Model:toggle_settings_overlay()
  if self.state.settings_overlay then
    self.state.settings_overlay = false
    self:clear_edit_overlay()
    self.on_change()
  else
    self:open_settings_overlay()
  end
end

function Model:switch_device(next_dev)
  local r = self.router
  if not r or not r.set_device or next_dev == (r.config.device or "dt2") then
    return
  end
  local function apply_switch()
    r:set_device(next_dev)
    self.dt2 = r.dt2
    r.config.active_profile = nil
    r:load_profile_data({ schema = 2, device = next_dev, mappings = {}, feedback_rules = {}, snapshots = {} })
    r.dirty = false
    self:refresh_profiles()
    self:schedule_save()
    local sn = (r.device and r.device.short_name) or string.upper(next_dev)
    self:show_toast("DEVICE: " .. sn)
    self.on_change()
  end
  if r.dirty then
    self:open_confirm("SWITCH DEVICE?", apply_switch)
  else
    apply_switch()
  end
end

function Model:stng_edit_value(d)
  if d == 0 then return end
  local st = self.state
  local r = self.router
  local col = clamp_int(st.stng_col or 1, 1, STNG_COL_COUNT)
  if col == 1 then
    local nxt = catalog.step_clamped(STNG_DEVICES, r.config.device or "dt2", d)
    if nxt ~= (r.config.device or "dt2") then
      self:switch_device(nxt)
    end
    return
  elseif col == 2 then
    r.config.sync_on_pc = catalog.step_clamped(catalog.BOOL_OPTS, r.config.sync_on_pc == true, d)
  elseif col == 3 then
    r.config.sync_mode = catalog.step_clamped(STNG_SYNC_MODES, r.config.sync_mode or "smart", d)
  elseif col == 4 then
    r.config.startup_sync = catalog.step_clamped(STNG_STARTUP_MODES, r.config.startup_sync or "needed", d)
  elseif col == 5 then
    r.config.rel_fallback = catalog.step_clamped(STNG_REL_FALLBACKS, r.config.rel_fallback or "center", d)
  elseif col == 6 then
    r.config.active_track_poll = catalog.step_clamped(STNG_POLL_MODES, r.config.active_track_poll or "off", d)
    r.next_active_track_poll_at = 0
  elseif col == 7 then
    r.config.dt2_send_mode = catalog.step_clamped(STNG_DT2_SEND_MODES, r.config.dt2_send_mode, d)
  end
  self:schedule_save()
end

function Model:build_settings_overlay()
  local st = self.state
  local r = self.router
  local mode_short = ({ smart = "SMRT", active = "ACT", full = "FULL" })[r.config.sync_mode or "smart"] or "SMRT"
  local boot_short = ({ needed = "NEED", always = "ALWS", off = "OFF" })[r.config.startup_sync or "needed"] or "NEED"
  local rel_short = ({ center = "CNTR", wait = "WAIT" })[r.config.rel_fallback or "center"] or "CNTR"
  local poll_short = ({ off = "OFF", ["1/4"] = "1/4", ["1/8"] = "1/8", ["1/16"] = "1/16" })[r.config.active_track_poll or "off"] or "OFF"
  local dev_short = (r.device and r.device.short_name) or string.upper(r.config.device or "dt2")
  local chs = {}
  for t = 1, 16 do
    chs[t] = (r.config.track_channels and r.config.track_channels[t]) or t
  end
  return {
    tab = st.stng_tab,
    diag_idx = st.stng_diag_idx,
    col = clamp_int(st.stng_col or 1, 1, STNG_COL_COUNT),
    cols = {
      { key = "DEVICE",    val = dev_short },
      { key = "PC SYNC",   val = r.config.sync_on_pc and "AUTO" or "MAN" },
      { key = "SYNC MODE", val = mode_short },
      { key = "BOOT SYNC", val = boot_short },
      { key = "REL INIT",  val = rel_short },
      { key = "TRK POLL",  val = poll_short },
      { key = "TX MODE",   val = r.config.dt2_send_mode == "hybrid" and "HYBR" or "CC" },
    },
    track_labels = (r.device and r.device.track_labels) or nil,
    active_track = r.active_track,
    auto_channel = r.config.auto_channel or 0,
    fx_channel = r.config.fx_channel or 0,
    track_channels = chs,
    mcfg = r.dt2_midi_config,
    diag = r.get_dt2_diagnostics and r:get_dt2_diagnostics() or { ready = false, ok = false, issues = {} },
    reading = (r.pending_sync ~= nil and r.pending_sync.expected_type == self.sx.PROJECT_SETTINGS_RESPONSE),
    version = version_info and version_info.version or nil,
  }
end

--------------------------------------------------------------------------------
-- Snapshot Builder
--------------------------------------------------------------------------------

function Model:build_main_items()
  local st = self.state
  local r = self.router
  local sec = self:active_section()

  if sec.id == "PRFL" then
    local vis = self:prfl_visible_list()
    local items = {
      { kind = "new_profile", label = "+ NEW", value = "" },
    }
    for _, name in ipairs(vis) do
      items[#items + 1] = {
        kind = "profile",
        name = name,
        label = name,
        value = "",
      }
    end
    local cur = clamp_int(st.prfl_idx or 1, 1, #items)
    set_if_diff(st, "prfl_idx", cur)
    return {
      cursor = cur,
      items = items,
      other_count = #vis,
    }
  elseif sec.id == "CTRL" then
    local ctx = self:ctrl_context()
    return {
      cursor = (ctx.depth == 0) and ctx.list_cursor or math.max(1, ctx.map_idx),
      items = ctx.list_items,
      ctrl = ctx,
    }
  elseif sec.id == "FDBK" then
    local ctx = self:fdbk_context()
    return {
      cursor = (ctx.depth == 0) and ctx.list_cursor or math.max(1, ctx.rule_idx),
      items = ctx.list_items,
      fdbk = ctx,
    }
  else
    -- LIVE
    local slot = clamp_int(st.live_slot or 1, 1, 4)
    local scope = (st.live_depth == 1) and self:build_snap_inspector(slot) or nil
    local now = r.now_ms()
    local recent_peek, latest_id = self:get_live_ordered_entries()
    local enter_ratio = self:update_live_enter(now, recent_peek)
    local max_cards = (enter_ratio > 0) and 5 or 4
    local recent = recent_peek
    if #recent > max_cards then
      local trimmed = {}
      for i = 1, max_cards do trimmed[i] = recent[i] end
      recent = trimmed
    end
    local act = r.last_activity
    local items = {}
    for map_rank, e in ipairs(recent) do
      local m = e.mapping
      local targets = m.targets or {}
      local is_macro = (#targets > 1)
      local is_act = act and act.mapping_id == m.id
      local dests = {}
      local ctrl_norm = nil

      for idx, t in ipairs(targets) do
        local p = self.dt2.BY_ID[t.parameter_id]
        local pmin, pmax = self.dt2.domain(p)
        local val = r.param_state[r:state_key(t)]
        local mode = t.mode or m.source.mode or "absolute"
        local pkey = (idx == 1) and m.id or (tostring(m.id) .. ":" .. tostring(idx))
        local ps = r.pickup_state and r.pickup_state[pkey]
        local is_pickup_wait = (idx == 1 and is_act and act.pickup_waiting == true)
          or (mode == "pickup" and ps ~= nil and ps.armed == false and val ~= nil)
        local anchor_val = (idx == 1 and is_act and act.pickup_waiting and act.anchor ~= nil) and act.anchor or val
        local dt2_norm = val and self.dt2.normalize(p, val) or 0
        local cnorm = r.last_ctrl_norm and r.last_ctrl_norm[pkey] or nil
        if cnorm == nil and idx == 1 and is_act and not self.mc.is_relative_mode(mode) then
          cnorm = act.physical_norm
        end
        if cnorm == nil and ps and ps.last_norm ~= nil then cnorm = ps.last_norm end
        if ctrl_norm == nil and cnorm ~= nil then ctrl_norm = cnorm end
        local pickup_norm = is_pickup_wait and anchor_val and self.dt2.normalize(p, anchor_val) or nil
        local val_txt = (val ~= nil) and self.dt2.format_short(p, val) or "--"
        if is_pickup_wait then val_txt = "?" .. self.dt2.format_short(p, anchor_val or 0) end
        local c_norm = compute_center_norm(p, pmin, pmax)
        dests[#dests + 1] = {
          norm = dt2_norm,
          bipolar = (c_norm ~= nil),
          center_norm = c_norm,
          has_value = (val ~= nil) or is_pickup_wait,
          pickup_waiting = is_pickup_wait,
          pickup_norm = pickup_norm,
          value = val_txt,
        }
      end

      local d1 = dests[1] or { norm = 0, has_value = false, pickup_waiting = false, value = "--" }
      local label = is_macro and self:build_macro_ticker(m) or self:format_target_live_label(targets[1], false)
      items[#items + 1] = {
        id = m.id,
        is_macro = is_macro,
        is_latest = (latest_id ~= nil) and (m.id == latest_id) or (latest_id == nil and map_rank == 1),
        label = label,
        value = is_macro and "" or d1.value,
        norm = d1.norm,
        bipolar = d1.bipolar == true,
        center_norm = d1.center_norm,
        ctrl_norm = ctrl_norm,
        pickup_norm = d1.pickup_norm,
        has_value = d1.has_value,
        pickup_waiting = d1.pickup_waiting,
        dests = dests,
        age_ms = now - (e.last_hit_ms or 0),
        active = m.enabled,
      }
    end
    st.live_idx = clamp_int(st.live_idx or 1, 1, math.max(1, #items))
    return {
      depth = scope and 1 or 0,
      scope = scope,
      cursor = st.live_idx,
      items = items,
      enter_ratio = enter_ratio,
      map_count = #(r.mappings or {}),
    }
  end
end

function Model:snapshot()
  local st = self.state
  local r = self.router
  local now = r.now_ms()
  if r.active_snap_slot and r.active_snap_slot ~= self.last_router_snap_slot then
    self.last_router_snap_slot = r.active_snap_slot
    st.live_slot = clamp_int(r.active_snap_slot, 1, 4)
  end
  if (r.last_snap_recall_seq or 0) ~= (self.last_seen_recall_seq or 0) then
    self.last_seen_recall_seq = r.last_snap_recall_seq
    self.live_recall_until = now + RECALL_BANNER_MS
  end

  local active_sec, active_idx = self:active_section()
  local sections = {}
  for i, s in ipairs(M.SECTIONS) do
    sections[i] = { id = s.id, short = s.short, title = s.title, active = (i == active_idx) }
  end

  local main_info = self:build_main_items()

  local any_midi_hot = false
  local ports = {}
  for p = 1, 4 do
    local name = r.port_name(p)
    local connected = (name ~= nil and name ~= "" and name ~= "none")
    local ts = r.port_activity[p]
    local hot = ts ~= nil and (now - ts < 220)
    if hot then any_midi_hot = true end
    ports[p] = { port = p, connected = connected, hot = hot, is_dt2 = (p == r.config.dt2_port) }
  end

  local snap_slots = {}
  for slot = 0, 4 do
    local s = r.snapshots and r.snapshots[slot]
    local total = (s and s.count) or 0
    local act_cnt = (s and r.snapshot_active_count) and r:snapshot_active_count(slot) or total
    snap_slots[slot] = {
      filled = (s ~= nil),
      count = total,
      active_count = act_cnt,
    }
  end

  local action_bar = nil
  if active_sec.id == "PRFL" then
    local sa = math.abs(st.prfl_save_accum or 0)
    if sa > 0 then
      action_bar = { text = "SAVING...", progress = math.min(1, sa / ACTION_SCROLL_THRESHOLD) }
    elseif not st.confirm and not self.all3_down_at then
      local vis = self:prfl_visible_list()
      local idx = st.prfl_idx or 1
      local has_file = (idx > 1 and vis[idx - 1] ~= nil)
      local has_active = (r.config.active_profile ~= nil and r.config.active_profile ~= "")
      if self.k3_down_at and not self.k3_long_fired then
        local el = now - self.k3_down_at
        if el >= 60 then
          local lbl = st.shift and "SAVE..." or (idx == 1 and "NEW..." or (has_file and "LOAD..." or nil))
          if lbl then
            action_bar = { text = lbl, progress = math.min(1, (el - 60) / (HOLD_MS - 60)) }
          end
        end
      elseif self.k2_down_at and not self.k2_long_fired then
        local el = now - self.k2_down_at
        if el >= 60 then
          local lbl = st.shift and (has_active and "CLONE..." or nil) or (has_file and "DEL..." or nil)
          if lbl then
            action_bar = { text = lbl, progress = math.min(1, (el - 60) / (HOLD_MS - 60)) }
          end
        end
      end
    end
  elseif active_sec.id == "CTRL" and st.ctrl_depth == 0 and not st.ctrl_bulk_watch and not st.confirm and not self.all3_down_at then
    local ctx = main_info.ctrl
    local cur_item = ctx and ctx.list_items and ctx.list_items[ctx.list_cursor]
    if self.k2_down_at and not self.k2_long_fired and not st.shift and cur_item and cur_item.kind == "map" then
      local el = now - self.k2_down_at
      if el >= 60 then
        action_bar = { text = "DEL...", progress = math.min(1, (el - 60) / (HOLD_MS - 60)) }
      end
    elseif self.k3_down_at and not self.k3_long_fired and not st.shift and cur_item then
      local el = now - self.k3_down_at
      if el >= 60 then
        local label = (cur_item.kind == "map") and "CLONE..." or "CREATE..."
        action_bar = { text = label, progress = math.min(1, (el - 60) / (HOLD_MS - 60)) }
      end
    end
  elseif active_sec.id == "CTRL" and st.ctrl_depth == 1 and not st.ctrl_bulk_watch and not st.confirm and not self.all3_down_at then
    local ctx = main_info.ctrl
    if ctx and self.k2_down_at and not self.k2_long_fired and not st.shift then
      local el = now - self.k2_down_at
      if el >= 60 then
        local lbl = nil
        if ctx.tab == 1 then
          if ctx.watch_screen then
            lbl = "MIDI SRC..."
          elseif ctx.param >= 6 and ctx.has_gate then
            lbl = "CLR GATE..."
          elseif not ctx.is_watch then
            lbl = "WATCH..."
          end
        elseif ctx.tab == 2 then
          if (ctx.dst_count or 1) > 1 then
            lbl = "DEL TGT..."
          elseif not ctx.draft_is_new then
            lbl = "DEL MAP..."
          end
        end
        if lbl then
          action_bar = { text = lbl, progress = math.min(1, (el - 60) / (HOLD_MS - 60)) }
        end
      end
    end
  elseif active_sec.id == "FDBK" and st.fdbk_depth == 0 and not st.confirm and not self.all3_down_at then
    local ctx = main_info.fdbk
    local cur_item = ctx and ctx.list_items and ctx.list_items[ctx.list_cursor]
    if self.k2_down_at and not self.k2_long_fired and not st.shift and cur_item and cur_item.kind == "rule" then
      local el = now - self.k2_down_at
      if el >= 60 then
        action_bar = { text = "DEL...", progress = math.min(1, (el - 60) / (HOLD_MS - 60)) }
      end
    elseif self.k3_down_at and not self.k3_long_fired and not st.shift and cur_item and cur_item.kind == "rule" then
      local el = now - self.k3_down_at
      if el >= 60 then
        action_bar = { text = "CLONE...", progress = math.min(1, (el - 60) / (HOLD_MS - 60)) }
      end
    end
  elseif active_sec.id == "FDBK" and st.fdbk_depth == 1 and not st.confirm and not self.all3_down_at then
    local ctx = main_info.fdbk
    if ctx and self.k2_down_at and not self.k2_long_fired and not st.shift then
      local el = now - self.k2_down_at
      if el >= 60 then
        local lbl = nil
        if ctx.tab == 2 and (ctx.dst_count or 1) > 1 then
          lbl = "DEL TGT..."
        elseif ctx.tab ~= 3 and not ctx.draft_is_new then
          lbl = "DEL RULE..."
        end
        if lbl then
          action_bar = { text = lbl, progress = math.min(1, (el - 60) / (HOLD_MS - 60)) }
        end
      end
    end
  elseif active_sec.id == "LIVE" then
    local slot = clamp_int(st.live_slot or 1, 1, 4)
    if st.live_depth == 1 and not st.confirm and not self.all3_down_at then
      if self.k2_down_at and not self.k2_long_fired and not st.shift then
        local el = now - self.k2_down_at
        if el >= 60 then
          action_bar = { text = "DEL KEY...", progress = math.min(1, (el - 60) / (HOLD_MS - 60)) }
        end
      end
    elseif st.live_depth == 0 and not st.confirm and not self.all3_down_at and not st.shift then
      if self.k3_down_at and not self.k3_long_fired then
        local el = now - self.k3_down_at
        if el >= 60 then
          action_bar = { text = "SAVE S" .. slot .. "...", progress = math.min(1, (el - 60) / (HOLD_MS - 60)) }
        end
      elseif self.k2_down_at and not self.k2_long_fired and r.snapshots and r.snapshots[slot] ~= nil then
        local el = now - self.k2_down_at
        if el >= 60 then
          action_bar = { text = "EDIT S" .. slot .. "...", progress = math.min(1, (el - 60) / (HOLD_MS - 60)) }
        end
      end
    end
    if not action_bar and r.morph and r.morph.target_slot ~= nil and now < (self.live_morph_until or 0) then
      local mslot = r.morph.target_slot
      local mlbl = (mslot == 0) and "LS" or ("S" .. tostring(mslot))
      local mpct = math.floor((r.morph.pos or 0) * 100 + 0.5)
      action_bar = { text = string.format("MORPH %s %d%%", mlbl, mpct), progress = r.morph.pos or 0 }
    end
  end

  local recall_banner = nil
  if r.last_snap_recall and now < (self.live_recall_until or 0) then
    local rc = r.last_snap_recall
    recall_banner = {
      label = string.format("RECALL %s (%dP)", tostring(rc.label or "S1"), tonumber(rc.count) or 0),
      slot = rc.slot,
      count = rc.count,
    }
  end

  local morph_info = {
    active = (r.morph and (r.morph.active or (r.morph.pos or 0) > 0)) == true,
    pos = (r.morph and r.morph.pos) or 0,
    target_slot = r.morph and r.morph.target_slot or nil,
  }

  local show_toast = st.toast and now < (st.toast_until or 0)
  local show_overlay = st.edit_overlay and now < (st.edit_overlay_until or 0)
  local modal_close_progress = nil
  if self.k1_modal_down_at and not self.k1_modal_fired and not self.all3_down_at
    and (st.confirm or st.guided_editor or st.settings_overlay or show_overlay) then
    local el = now - self.k1_modal_down_at
    if el >= 60 then
      modal_close_progress = math.min(1, (el - 60) / (HOLD_MS - 60))
    end
  end
  local syncing = (r.pending_sync ~= nil and not r.pending_sync.silent) or ((r.sync_pending_until or 0) > now)
  local dt2_online = (r.is_dt2_connected and r:is_dt2_connected()) == true

  return {
    portrait = true,
    tab = active_idx,
    section = active_sec,
    sections = sections,
    shift = st.shift == true,
    page_accum = st.page_accum or 0,
    page_threshold = PAGE_SCROLL_THRESHOLD,
    confirm = st.confirm,
    guided_editor = st.guided_editor and self:build_guided_snapshot() or nil,
    edit_overlay = show_overlay and st.edit_overlay or nil,
    settings_overlay = st.settings_overlay and self:build_settings_overlay() or nil,
    modal_close_progress = modal_close_progress,
    syncing = syncing,
    sync_phase = syncing and (math.floor(now / 50) % 8) or 0,
    sync_status = syncing and r.last_sync_status or nil,
    toast = show_toast and st.toast or nil,
    toast_lines = (show_toast and st.toast_sub) or nil,
    header = {
      title = show_toast and st.toast or active_sec.title,
      is_toast = show_toast == true,
      armed = r.config.armed == true,
      dt2_online = dt2_online,
      midi_hot = any_midi_hot,
      active_profile = r.config.active_profile,
      dirty = r.dirty == true,
      prfl_sort = st.prfl_sort,
      action_bar = action_bar,
      recall_banner = recall_banner,
      morph = morph_info,
      ctrl_info = main_info.ctrl,
      fdbk_info = main_info.fdbk,
      snapshots = {
        selected = clamp_int(st.live_slot or 1, 1, 4),
        slots = snap_slots,
      },
      ports = ports,
    },
    main = main_info,
  }
end

--------------------------------------------------------------------------------
-- Profile Actions
--------------------------------------------------------------------------------

function Model:save_current_profile()
  local r = self.router
  if not self.storage then return end
  local target = r.config.active_profile
  if not target or target == "" then
    target = self.storage.generate_profile_name()
    r.config.active_profile = target
  end
  self.storage.save_profile(target, r:export_profile_data())
  r:clear_dirty()
  self:refresh_profiles(target)
  self.on_save()
  self:show_toast_pair(target, "SAVED")
end

function Model:clone_profile(source_name)
  local r = self.router
  if not self.storage then return end
  local data
  if source_name and source_name ~= r.config.active_profile then
    data = self.storage.load_profile(source_name)
    if not data then
      self:show_toast("BAD PROFILE")
      return
    end
  else
    if not r.config.active_profile or r.config.active_profile == "" then return end
    data = r:export_profile_data()
  end
  local dup_name = self.storage.generate_profile_name()
  self.storage.save_profile(dup_name, data)
  r.config.active_profile = dup_name
  r:load_profile_data(data)
  r:clear_dirty()
  self:refresh_profiles(dup_name)
  self.on_save()
  self:show_toast_pair(dup_name, "CLONED")
end

function Model:clone_current_profile()
  self:clone_profile(self.router.config.active_profile)
end

function Model:prfl_create_new()
  local r = self.router
  if not self.storage then return end
  local function do_create()
    local new_name = self.storage.generate_profile_name()
    local empty_data = { schema = 2, mappings = {}, feedback_rules = {}, snapshots = {} }
    self.storage.save_profile(new_name, empty_data)
    r.config.active_profile = new_name
    r:load_profile_data(empty_data)
    self:refresh_profiles(new_name)
    self.on_save()
    self:show_toast_pair(new_name, "CREATED")
  end
  if r.dirty then
    self:ask_confirm("UNSAVED! NEW?", do_create)
  else
    do_create()
  end
end

function Model:prfl_load_profile(chosen)
  local r = self.router
  if not self.storage or not chosen then return end
  local function do_load()
    local data = self.storage.load_profile(chosen)
    if not data then
      self:show_toast("BAD PROFILE")
      return
    end
    if r.validate_profile_data then
      local report = r:validate_profile_data(data)
      if report and not report.ok then
        self:show_toast("INVALID: " .. tostring(report.errors[1] or "ERR"))
        return
      end
    end
    r.config.active_profile = chosen
    r:load_profile_data(data)
    self:refresh_profiles(chosen)
    self.on_save()
    self:show_toast_pair(chosen, "LOADED")
  end
  if r.dirty then
    self:ask_confirm("UNSAVED! LOAD?", do_load)
  else
    do_load()
  end
end

--------------------------------------------------------------------------------
-- Unified Input Routing (Encoders & Keys)
--------------------------------------------------------------------------------

function Model:enc(n, d)
  local st = self.state
  local r = self.router
  local now = r.now_ms()

  if st.confirm then return end
  if self.k1_modal_down_at then
    self.k1_modal_down_at = nil
  end

  if st.guided_editor then
    self:guided_enc(n, d)
    return
  end

  if st.settings_overlay then
    if n == 1 then
      st.stng_tab = clamp_int(st.stng_tab + d, 1, 2)
    elseif st.stng_tab == 2 then
      if n == 2 then
        st.stng_col = clamp_int(st.stng_col + d, 1, STNG_COL_COUNT)
        self:schedule_save()
      elseif n == 3 then
        self:stng_edit_value(d)
      end
    elseif n == 2 then
      local diag = r.get_dt2_diagnostics and r:get_dt2_diagnostics()
      local last = math.max(1, diag and #diag.issues or 0)
      local current = clamp_int(st.stng_diag_idx, 1, last)
      st.stng_diag_idx = clamp_int(current + d, 1, last)
    end
    self.on_change()
    return
  end

  -- Global section switch: K1 + E1
  if n == 1 and st.shift then
    self:switch_section(d)
    return
  end

  local sec = self:active_section()

  if sec.id == "PRFL" then
    local vis = self:prfl_visible_list()
    local max_rows = math.max(1, 1 + #vis)
    if n == 1 then
      st.prfl_idx = clamp_int((st.prfl_idx or 1) + d, 1, max_rows)
    elseif (n == 2 or n == 3) and not st.shift then
      local idx = st.prfl_idx or 1
      local keep_name = (idx > 1) and vis[idx - 1] or nil
      local nxt
      if n == 2 then
        nxt = (d > 0) and "name_asc" or "name_desc"
      else
        nxt = (d > 0) and "date_asc" or "date_desc"
      end
      if st.prfl_sort ~= nxt then
        st.prfl_sort = nxt
        self:refresh_profiles(keep_name, idx == 1)
        self.on_save()
        self:show_toast_pair("SORT", SORT_LABELS[nxt])
      end
    elseif n == 3 and st.shift then
      self:step_accum("prfl_save_accum", "prfl_save_accum_at", "prfl_save", d, true, function()
        self:save_current_profile()
      end, ACTION_SCROLL_THRESHOLD, ACTION_COOLDOWN_MS)
    end

  elseif sec.id == "CTRL" then
    if st.ctrl_bulk_watch then
      if n == 1 then
        self.bulk_watch_cursor = clamp_int(self.bulk_watch_cursor + d, 1, math.max(1, #self.bulk_watch_items))
        self.on_change()
      end
      return
    end
    local ctx = self:ctrl_context()
    if ctx.depth == 0 then
      -- CTRL Depth 0: List (E1 scrolls; K1+E1 switches section)
      if n == 1 then
        st.ctrl_list_idx = clamp_int((st.ctrl_list_idx or 1) + d, 1, math.max(1, #ctx.list_items))
        local cur_item = ctx.list_items[st.ctrl_list_idx]
        if cur_item and cur_item.kind == "map" then
          st.ctrl_map_idx = cur_item.map_idx
        end
      end
    else
      -- CTRL Depth 1: Detail (E1: SRC -> TGT 1/N .. N/N -> TGT +NEW; E2: smart stops 1..10; E3: value)
      if n == 1 then
        self:clear_edit_overlay()
        if r.learn and r.learn.active then
          r:stop_learn()
          st.ctrl_learn_side = nil
        end
        local dst_cnt = math.max(1, ctx.dst_count or 1)
        local cur_pos = (ctx.tab == 1) and 1 or ((ctx.tab == 2) and (1 + (ctx.dst_idx or 1)) or (2 + dst_cnt))
        local nxt_pos = clamp_int(cur_pos + d, 1, 2 + dst_cnt)
        if nxt_pos == 1 then
          st.ctrl_tab = 1
        elseif nxt_pos <= 1 + dst_cnt then
          st.ctrl_tab = 2
          st.ctrl_dst_idx = nxt_pos - 1
        else
          st.ctrl_tab = 3
        end
        st.ctrl_nudge_step = 1
        local next_ctx = self:ctrl_context()
        local valid = self:ctrl_valid_params(next_ctx)
        if #valid > 0 then
          local found = false
          for _, vp in ipairs(valid) do
            if vp == st.ctrl_param then found = true; break end
          end
          if not found then st.ctrl_param = valid[1] end
        end
      elseif n == 2 and not st.shift then
        self:clear_edit_overlay()
        local valid = self:ctrl_valid_params(ctx)
        if #valid > 0 then
          local cur_i = 1
          for i, vp in ipairs(valid) do
            if vp >= (st.ctrl_param or 1) then cur_i = i; break end
            cur_i = i
          end
          local nxt_i = clamp_int(cur_i + d, 1, #valid)
          st.ctrl_param = valid[nxt_i]
        end
      elseif n == 2 and st.shift then
        self:clear_edit_overlay()
        if ctx.tab == 2 then
          if ctx.dst_count > 1 then
            st.ctrl_dst_idx = clamp_int((st.ctrl_dst_idx or 1) + d, 1, ctx.dst_count)
            self:show_toast("TGT " .. st.ctrl_dst_idx .. "/" .. ctx.dst_count)
          end
        elseif ctx.tab == 1 then
          if now >= (self.action_cooldown_until or 0) then
            self.action_cooldown_until = now + 350
            self:ctrl_toggle_watch_only()
          end
        end
      elseif n == 3 then
        self:ctrl_edit_value(d, st.shift)
      end
    end

  elseif sec.id == "FDBK" then
    local ctx = self:fdbk_context()
    if ctx.depth == 0 then
      -- FDBK Depth 0: List (E1 scrolls; K1+E1 switches section)
      if n == 1 then
        st.fdbk_list_idx = clamp_int((st.fdbk_list_idx or 1) + d, 1, math.max(1, #ctx.list_items))
        local cur_item = ctx.list_items[st.fdbk_list_idx]
        if cur_item and cur_item.kind == "rule" then
          st.fdbk_rule_idx = cur_item.rule_idx
        end
      end
    else
      -- FDBK Depth 1: Detail (E1: SRC -> TGT 1/N .. N/N -> TGT +NEW; E2: smart stops 1..10; E3: value)
      if n == 1 then
        self:clear_edit_overlay()
        if r.learn and r.learn.active then
          r:stop_learn()
          st.fdbk_learn_side = nil
        end
        local dst_cnt = math.max(1, ctx.dst_count or 1)
        local cur_pos = (ctx.tab == 1) and 1 or ((ctx.tab == 2) and (1 + (ctx.dst_idx or 1)) or (2 + dst_cnt))
        local nxt_pos = clamp_int(cur_pos + d, 1, 2 + dst_cnt)
        if nxt_pos == 1 then
          st.fdbk_tab = 1
        elseif nxt_pos <= 1 + dst_cnt then
          st.fdbk_tab = 2
          st.fdbk_dst_idx = nxt_pos - 1
        else
          st.fdbk_tab = 3
        end
        local next_ctx = self:fdbk_context()
        local valid = self:fdbk_valid_params(next_ctx)
        if #valid > 0 then
          local found = false
          for _, vp in ipairs(valid) do
            if vp == st.fdbk_param then found = true; break end
          end
          if not found then st.fdbk_param = valid[1] end
        end
      elseif n == 2 and not st.shift then
        self:clear_edit_overlay()
        local valid = self:fdbk_valid_params(ctx)
        if #valid > 0 then
          local cur_i = 1
          for i, vp in ipairs(valid) do
            if vp >= (st.fdbk_param or 1) then cur_i = i; break end
            cur_i = i
          end
          local nxt_i = clamp_int(cur_i + d, 1, #valid)
          st.fdbk_param = valid[nxt_i]
        end
      elseif n == 2 and st.shift then
        self:clear_edit_overlay()
        if ctx.tab == 2 and ctx.dst_count > 1 then
          st.fdbk_dst_idx = clamp_int((st.fdbk_dst_idx or 1) + d, 1, ctx.dst_count)
          self:show_toast("TGT " .. st.fdbk_dst_idx .. "/" .. ctx.dst_count)
        end
      elseif n == 3 then
        self:fdbk_edit_value(d, st.shift)
      end
    end

  elseif sec.id == "LIVE" then
    if st.live_depth == 1 then
      -- LIVE Depth 1: Per-Slot Scope Inspector
      local slot = clamp_int(st.live_slot or 1, 1, 4)
      local scope = self:build_snap_inspector(slot)
      if not scope then
        self.on_change()
        return
      end
      if n == 1 or n == 2 then
        st.snap_inspect_idx = clamp_int((st.snap_inspect_idx or 1) + d, 1, #scope.entries)
      elseif n == 3 then
        local entry = scope.entries[st.snap_inspect_idx]
        if entry and r.set_snapshot_key_excluded then
          local want_excl = (d < 0)
          if entry.excluded ~= want_excl then
            r:set_snapshot_key_excluded(slot, entry.key, want_excl)
            self:schedule_save()
          end
        end
      end
    else
      -- LIVE Depth 0: Stage (E1: S1..S4; E2: MORPH LS; E3: MORPH Sx)
      if n == 1 then
        local next_slot = clamp_int((st.live_slot or 1) + d, 1, 4)
        if next_slot ~= st.live_slot then
          if r.morph and r.morph.target_slot and r.morph.target_slot ~= 0 and r.reset_morph then
            r:reset_morph()
            self.live_morph_until = 0
          end
          st.live_slot = next_slot
          if r.set_active_snap_slot then r:set_active_snap_slot(next_slot) else r.active_snap_slot = next_slot end
          self.last_router_snap_slot = next_slot
          self:schedule_save()
        end
      elseif n == 2 and not st.shift then
        if r.step_morph then
          local ok, reason = r:step_morph(d, 0, { from_controller = false })
          if ok then
            self.live_morph_until = now + 900
          elseif reason == "safe" then
            self:show_toast_pair("SAFE MODE", "K1+K2 ARM")
          elseif reason == "empty" then
            self:show_toast_pair("LS EMPTY", "K1+K3 SYNC")
          end
        end
      elseif n == 3 and not st.shift then
        local slot = clamp_int(st.live_slot or 1, 1, 4)
        if r.step_morph then
          local ok, reason = r:step_morph(d, slot, { from_controller = false })
          if ok then
            self.live_morph_until = now + 900
          elseif reason == "safe" then
            self:show_toast_pair("SAFE MODE", "K1+K2 ARM")
          elseif reason == "empty" then
            self:show_toast_pair("S" .. slot .. " EMPTY", "HOLD K3 SAVE")
          end
        end
      end
    end
  end

  self.on_change()
end

--------------------------------------------------------------------------------
-- Short & Long Key Handlers (K2 = Back/Delete, K3 = Forward/Clone)
--------------------------------------------------------------------------------

function Model:handle_short_k2()
  local st = self.state
  local r = self.router
  local sec = self:active_section()

  if sec.id == "PRFL" then
    -- Short K2 is a safe no-op on PRFL (section switching is K1+E1; Hold K2 deletes / K1+Hold K2 clones)
    return

  elseif sec.id == "CTRL" then
    if st.ctrl_bulk_watch then
      self:stop_bulk_watch(false)
      return
    end
    local ctx = self:ctrl_context()
    if ctx.depth == 0 then
      if not st.shift then
        local cur_item = ctx.list_items[st.ctrl_list_idx]
        if cur_item and cur_item.kind == "map" then
          r:toggle_mapping(cur_item.map_idx)
          self.on_save()
        end
      end
    else
      if st.shift then
        if self.ctrl_draft then
          self:discard_ctrl_draft()
          self:show_toast("CANCELLED")
        else
          r:toggle_mapping(ctx.map_idx)
          self.on_save()
        end
      elseif r.learn and r.learn.active then
        r:stop_learn()
        st.ctrl_learn_side = nil
        self:show_toast("LEARN STOP")
      elseif self.ctrl_draft then
        self:ask_confirm("SAVE CHANGES?", function()
          self:save_ctrl_draft()
          st.ctrl_depth = 0
        end, {
          ok_label = "SAVE",
          cancel_label = "DISCARD",
          cancel_fn = function()
            self:discard_ctrl_draft()
            st.ctrl_depth = 0
            self:show_toast("DISCARDED")
          end,
        })
      else
        st.ctrl_depth = 0
        self:sync_ctrl_list_cursor_to_map(ctx.map_idx)
      end
    end

  elseif sec.id == "FDBK" then
    local ctx = self:fdbk_context()
    if ctx.depth == 0 then
      if not st.shift then
        local cur_item = ctx.list_items[st.fdbk_list_idx]
        if cur_item and cur_item.kind == "rule" then
          r:toggle_feedback_rule(cur_item.rule_idx)
          self.on_save()
          local rl = r.feedback_rules[cur_item.rule_idx]
          self:show_toast_pair(cur_item.code, (rl and rl.enabled ~= false) and "ON" or "OFF", 700)
        end
      end
    else
      if st.shift then
        if self.fdbk_draft then
          self:discard_fdbk_draft()
          self:show_toast("CANCELLED")
        else
          r:toggle_feedback_rule(ctx.rule_idx)
          self.on_save()
          local rl = r.feedback_rules[ctx.rule_idx]
          self:show_toast((rl and rl.enabled ~= false) and "RULE ON" or "RULE OFF")
        end
      elseif r.learn and r.learn.active then
        r:stop_learn()
        st.fdbk_learn_side = nil
        self:show_toast("LEARN STOP")
      elseif self.fdbk_draft then
        self:ask_confirm("SAVE CHANGES?", function()
          self:save_fdbk_draft()
          st.fdbk_depth = 0
        end, {
          ok_label = "SAVE",
          cancel_label = "DISCARD",
          cancel_fn = function()
            self:discard_fdbk_draft()
            st.fdbk_depth = 0
            self:show_toast("DISCARDED")
          end,
        })
      else
        st.fdbk_depth = 0
        st.fdbk_list_idx = clamp_int(ctx.rule_idx + 2, 1, #(r.feedback_rules or {}) + 2)
      end
    end

  elseif sec.id == "LIVE" then
    if st.live_depth == 1 then
      st.live_depth = 0
    elseif st.shift then
      -- K1 + K2: Toggle ARM / SAFE
      if r.set_armed then
        local ok, err = r:set_armed(not r.config.armed)
        if not ok and err == "wrong_device" then
          self:show_toast_pair("WRONG DEVICE", "CHECK SETTINGS")
          self.on_change()
          return
        end
      else
        r.config.armed = not r.config.armed
      end
      self.on_save()
      self:show_toast_pair(r.config.armed and "ARMED" or "SAFE MODE", r.config.armed and "MIDI TX ON" or "MIDI TX OFF")
    else
      -- Plain K2 on LIVE stage: LOAD LS (slot 0)
      local snap0 = r.snapshots and r.snapshots[0]
      if not snap0 then
        self:show_toast_pair("LS EMPTY", "K1+K3 SYNC")
      elseif not r.config.armed then
        self:show_toast_pair("SAFE MODE", "NOT SENT")
      else
        if r.reset_morph then r:reset_morph() end
        self.live_morph_until = 0
        r:recall_snapshot(0)
      end
    end
  end

  self.on_change()
end

function Model:handle_long_k2()
  local st = self.state
  local r = self.router

  if st.confirm then return end
  if self.k1_modal_down_at then
    self.k1_modal_down_at = nil
  end

  if st.settings_overlay then
    if r.panic_reset then
      r:panic_reset({ recall_lstsnc = false })
    end
    self:show_toast("PANIC RESET")
    return
  end

  local sec = self:active_section()

  if sec.id == "PRFL" and self.storage then
    if st.shift then
      self:clone_current_profile()
    else
      local vis = self:prfl_visible_list()
      local idx = st.prfl_idx or 1
      local chosen = (idx > 1) and vis[idx - 1] or nil
      if chosen then
        self:ask_confirm("DEL " .. string.upper(chosen) .. "?", function()
          if self.storage.delete_profile(chosen) then
            self:refresh_profiles(nil, true)
            self.on_save()
            self:show_toast_pair(chosen, "DELETED")
          end
        end)
      end
    end

  elseif sec.id == "CTRL" then
    if st.ctrl_bulk_watch then return end
    local ctx = self:ctrl_context()
    if ctx.depth == 0 then
      local cur_item = ctx.list_items[st.ctrl_list_idx]
      if cur_item and cur_item.kind == "map" then
        local del_idx = cur_item.map_idx
        self:ask_confirm("DEL " .. cur_item.code .. "?", function()
          r:delete_mapping(del_idx)
          st.ctrl_map_idx = clamp_int(del_idx, 1, math.max(1, #r.mappings))
          self.on_save()
          self:show_toast("DELETED MAP")
        end)
      end
    else
      if ctx.tab == 1 and ctx.watch_screen then
        self:ctrl_toggle_watch_only()
        self.ctrl_draft_watch_explicit = false
        st.ctrl_param = 5 -- Focus LRN hub immediately after restoring MIDI SRC
      elseif ctx.tab == 1 and ctx.param >= 6 then
        if ctx.has_gate then
          local m = self:ensure_ctrl_draft()
          if m then
            m.source.gate_type = nil
            m.source.gate_channel = nil
            m.source.gate_number = nil
            m.source.gate_timeout_ms = 0
            self:show_toast("GATE CLEARED")
          end
        end
      elseif ctx.tab == 1 then
        if not ctx.is_watch then
          self:ask_confirm("SET WATCH ONLY?", function()
            local m = self:ensure_ctrl_draft()
            if not m then return end
            m.source.port = nil
            m.source.type = "none"
            m.source.channel = nil
            m.source.number = nil
            m.source.enc_fmt = nil
            m.source.gate_type = nil
            m.source.gate_timeout_ms = 0
            self.ctrl_draft_watch_explicit = true
            self:show_toast("WATCH ONLY")
          end)
        end
      elseif ctx.tab == 2 then
        if ctx.dst_count > 1 then
          local d_idx = ctx.dst_idx
          self:ask_confirm("DEL TGT " .. d_idx .. "?", function()
            local m = self:ensure_ctrl_draft()
            if not m or #(m.targets or {}) <= 1 then return end
            table.remove(m.targets, d_idx)
            m.name = r:build_mapping_name(m.targets)
            st.ctrl_dst_idx = clamp_int(d_idx, 1, #m.targets)
            self:show_toast("DEL TGT")
          end)
        elseif not ctx.draft_is_new then
          local del_idx = ctx.map_idx
          self:ask_confirm("DEL MAP?", function()
            self:discard_ctrl_draft()
            r:delete_mapping(del_idx)
            st.ctrl_depth = 0
            st.ctrl_map_idx = clamp_int(del_idx, 1, math.max(1, #r.mappings))
            self.on_save()
            self:show_toast("DELETED MAP")
          end)
        end
      end
    end

  elseif sec.id == "FDBK" then
    local ctx = self:fdbk_context()
    if ctx.depth == 0 then
      local cur_item = ctx.list_items[st.fdbk_list_idx]
      if cur_item and cur_item.kind == "rule" then
        local del_idx = cur_item.rule_idx
        self:ask_confirm("DEL " .. cur_item.code .. "?", function()
          r:delete_feedback_rule(del_idx)
          st.fdbk_rule_idx = clamp_int(del_idx, 1, math.max(1, #(r.feedback_rules or {})))
          self.on_save()
          self:show_toast("DELETED RULE")
        end)
      end
    else
      if ctx.tab == 2 and ctx.dst_count > 1 then
        local d_idx = ctx.dst_idx
        self:ask_confirm("DEL TGT " .. d_idx .. "?", function()
          local rule = self:ensure_fdbk_draft()
          if not rule or #(rule.dests or {}) <= 1 then return end
          table.remove(rule.dests, d_idx)
          sync_feedback_primary(rule)
          rule.name = r:build_feedback_name(rule)
          st.fdbk_dst_idx = clamp_int(d_idx, 1, #rule.dests)
          self:show_toast("DEL TGT")
        end)
      elseif ctx.tab ~= 3 and not ctx.draft_is_new then
        local del_idx = ctx.rule_idx
        self:ask_confirm("DEL RULE?", function()
          self:discard_fdbk_draft()
          r:delete_feedback_rule(del_idx)
          st.fdbk_depth = 0
          st.fdbk_rule_idx = clamp_int(del_idx, 1, math.max(1, #(r.feedback_rules or {})))
          self.on_save()
          self:show_toast("DELETED RULE")
        end)
      end
    end

  elseif sec.id == "LIVE" then
    local slot = clamp_int(st.live_slot or 1, 1, 4)
    if st.live_depth == 1 then
      local scope = self:build_snap_inspector(slot)
      local entry = scope and scope.entries[st.snap_inspect_idx]
      if entry then
        self:ask_confirm("DEL " .. entry.code .. "?", function()
          if r.remove_snapshot_key then
            r:remove_snapshot_key(slot, entry.key)
            self.on_save()
            self:show_toast_pair(entry.code, "REMOVED")
          end
        end)
      end
    elseif not st.shift then
      -- Hold K2 on LIVE stage: open Per-Slot Scope Inspector (Depth 1) for filled S1..S4
      if r.snapshots and r.snapshots[slot] ~= nil then
        st.live_depth = 1
        st.snap_inspect_idx = 1
        st.toast = nil
        st.toast_sub = nil
        st.toast_until = 0
      else
        self:show_toast_pair("S" .. slot .. " EMPTY", "HOLD K3 SAVE")
      end
    end
  end
end

function Model:handle_short_k3()
  local st = self.state
  local r = self.router
  local sec = self:active_section()

  if sec.id == "PRFL" and self.storage then
    -- Short K3 / K1+K3 taps are safe no-ops on PRFL (all mutations require Hold)
    return

  elseif sec.id == "CTRL" then
    if st.ctrl_bulk_watch then return end
    local ctx = self:ctrl_context()
    if ctx.depth == 0 then
      if st.shift then return end
      local cur_item = ctx.list_items[st.ctrl_list_idx]
      if cur_item and cur_item.kind == "map" then
        st.ctrl_map_idx = cur_item.map_idx
        st.ctrl_depth = 1
        st.ctrl_tab = 1
        st.ctrl_dst_idx = 1
        st.ctrl_param = 1
      end
    else
      if st.shift then
        if self.ctrl_draft then
          self:save_ctrl_draft()
        elseif ctx.tab == 2 and ctx.param == 10 then
          self:ctrl_toggle_range_rel()
        elseif ctx.tab ~= 3 then
          self:ctrl_toggle_learn()
        end
      elseif ctx.tab == 3 then
        self:ctrl_add_dest()
      elseif ctx.tab == 1 and ctx.watch_screen then
        return
      elseif self:ctrl_toggle_note_thru(ctx) then
        return
      elseif ctx.param == 5 then
        self:ctrl_toggle_learn()
      elseif ctx.param == 10 then
        if ctx.tab == 2 then
          if not self:ctrl_toggle_nudge_list(ctx) then self:ctrl_toggle_range_rel() end
        else
          self:ctrl_toggle_learn()
        end
      elseif ctx.tab == 2 and ctx.param >= 6 and ctx.param <= 9 then
        self:ctrl_open_guided_for_focus()
      end
    end

  elseif sec.id == "FDBK" then
    local ctx = self:fdbk_context()
    if ctx.depth == 0 then
      if st.shift then return end
      local cur_item = ctx.list_items[st.fdbk_list_idx]
      if not cur_item then return end
      if cur_item.kind == "new_rule" then
        self:fdbk_add_rule()
      elseif cur_item.kind == "push_all" then
        local pushed = r:refresh_all_feedback()
        self:show_toast_pair("PUSHED", tostring(pushed) .. " RULES", 1000)
      elseif cur_item.kind == "rule" then
        st.fdbk_rule_idx = cur_item.rule_idx
        st.fdbk_depth = 1
        st.fdbk_tab = 1
        st.fdbk_dst_idx = 1
        st.fdbk_param = 1
      end
    else
      if st.shift then
        if self.fdbk_draft then
          self:save_fdbk_draft()
        elseif ctx.tab == 2 and ctx.param == 10 then
          self:fdbk_push_current()
        elseif ctx.tab ~= 3 then
          self:fdbk_toggle_learn()
        end
      elseif ctx.tab == 3 then
        self:fdbk_add_dest()
      elseif ctx.param == 5 then
        self:fdbk_toggle_learn()
      elseif ctx.param == 10 then
        self:fdbk_push_current()
      elseif ctx.tab == 2 and ctx.param >= 6 and ctx.param <= 9 then
        self:fdbk_open_guided_for_focus()
      end
    end

  elseif sec.id == "LIVE" then
    local slot = clamp_int(st.live_slot or 1, 1, 4)
    if st.live_depth == 1 then
      local scope = self:build_snap_inspector(slot)
      local entry = scope and scope.entries[st.snap_inspect_idx]
      if entry and r.toggle_snapshot_key_excluded then
        r:toggle_snapshot_key_excluded(slot, entry.key)
        self:schedule_save()
      end
    elseif st.shift then
      -- K1 + K3: Trigger DT2 SYNC
      r:request_snapshot(nil, { refresh_settings = true })
      self:show_toast_pair("DT2 SYNC", "REQUESTED")
    else
      -- Plain K3 on LIVE stage: LOAD selected snapshot S1..S4
      local snap = r.snapshots and r.snapshots[slot]
      local lbl = "S" .. slot
      if not snap then
        self:show_toast_pair(lbl .. " EMPTY", "HOLD K3 SAVE")
      elseif not r.config.armed then
        self:show_toast_pair("SAFE MODE", "NOT SENT")
      elseif r.snapshot_active_count and r:snapshot_active_count(slot) == 0 then
        self:show_toast("ALL EXCLUDED")
      else
        if r.reset_morph then r:reset_morph() end
        self.live_morph_until = 0
        r:recall_snapshot(slot)
      end
    end
  end
end

function Model:handle_long_k3()
  local st = self.state
  local r = self.router
  local sec = self:active_section()

  if st.confirm or st.settings_overlay then return end

  if sec.id == "PRFL" and self.storage then
    if st.shift then
      self:save_current_profile()
    else
      local vis = self:prfl_visible_list()
      local idx = st.prfl_idx or 1
      if idx == 1 then
        self:prfl_create_new()
      else
        self:prfl_load_profile(vis[idx - 1])
      end
    end

  elseif sec.id == "CTRL" then
    if st.ctrl_bulk_watch then return end
    local ctx = self:ctrl_context()
    if ctx.depth == 0 then
      local cur_item = ctx.list_items[st.ctrl_list_idx]
      if not cur_item then return end
      if cur_item.kind == "map" then
        st.ctrl_map_idx = cur_item.map_idx
        self:ctrl_dup_track_next()
      elseif not st.shift and cur_item.kind == "new_map" then
        self:ctrl_add_mapping()
      elseif not st.shift and cur_item.kind == "bulk_watch" then
        self:ctrl_start_bulk_watch()
      end
    else
      if ctx.tab == 2 or ctx.tab == 3 then
        self:ctrl_add_dest()
      else
        if self.ctrl_draft then
          self:show_toast("SAVE FIRST")
        else
          self:ctrl_dup_track_next()
        end
      end
    end

  elseif sec.id == "FDBK" then
    local ctx = self:fdbk_context()
    if ctx.depth == 0 then
      local cur_item = ctx.list_items[st.fdbk_list_idx]
      if cur_item and cur_item.kind == "rule" then
        st.fdbk_rule_idx = cur_item.rule_idx
        self:fdbk_clone_rule()
      else
        self:fdbk_add_rule()
      end
    else
      if ctx.tab == 2 or ctx.tab == 3 then
        self:fdbk_add_dest()
      else
        if self.fdbk_draft then
          self:show_toast("SAVE FIRST")
        else
          self:fdbk_clone_rule()
        end
      end
    end

  elseif sec.id == "LIVE" and st.live_depth == 0 and not st.shift then
    local slot = clamp_int(st.live_slot or 1, 1, 4)
    local function do_capture()
      local snap = r:capture_snapshot(slot)
      if not snap or (snap.count or 0) == 0 then
        r:clear_snapshot(slot)
        self:show_toast_pair("NO DATA", "K1+K3 SYNC")
        return
      end
      self.on_save()
      self:show_toast_pair("S" .. slot .. " SAVED", tostring(snap.count or 0) .. " PARAMS")
    end
    local function do_erase()
      r:clear_snapshot(slot)
      self.on_save()
      self:show_toast_pair("S" .. slot, "ERASED")
    end
    if r.snapshots and r.snapshots[slot] ~= nil then
      self:ask_confirm("S" .. slot .. " FILLED", do_capture, {
        ok_label = "OVERWRITE",
        cancel_label = "ERASE",
        cancel_fn = do_erase,
      })
    else
      do_capture()
    end
  end
end

function Model:key(n, z)
  local st = self.state
  local now = self.router.now_ms()

  if st.confirm then
    if n == 1 then
      st.shift = (z == 1)
      if z == 1 then
        self.k1_modal_down_at = now
        self.k1_modal_fired = false
      else
        self.k1_modal_down_at = nil
        self.k1_modal_fired = false
      end
      self.on_change()
      return
    elseif n == 2 and z == 1 then
      local cancel_fn = self.confirm_cancel_fn
      self:close_confirm()
      if cancel_fn then
        cancel_fn()
      else
        self:show_toast("CANCELLED")
      end
      return
    elseif n == 3 and z == 1 then
      local ok_fn = self.confirm_fn
      self:close_confirm()
      if ok_fn then ok_fn() end
      return
    end
    return
  end

  if st.guided_editor then
    if n == 1 then
      st.shift = (z == 1)
      if z == 1 then
        self.k1_modal_down_at = now
        self.k1_modal_fired = false
      else
        self.k1_modal_down_at = nil
        self.k1_modal_fired = false
      end
      self.on_change()
      return
    elseif z == 1 then
      if n == 2 then self:close_guided_editor(false)
      elseif n == 3 then self:close_guided_editor(true) end
    end
    return
  end

  local function check_all3_arm()
    if st.shift and self.k2_down_at ~= nil and self.k3_down_at ~= nil then
      if not self.all3_down_at and not self.all3_fired then
        self.all3_down_at = now
      end
      self.k1_modal_down_at = nil
    else
      self.all3_down_at = nil
      if not st.shift and self.k2_down_at == nil and self.k3_down_at == nil then
        self.all3_fired = false
      end
    end
  end

  if n == 1 then
    st.shift = (z == 1)
    if z == 1 then
      if st.settings_overlay or (st.edit_overlay ~= nil and now < (st.edit_overlay_until or 0)) then
        self.k1_modal_down_at = now
        self.k1_modal_fired = false
      end
    else
      self.k1_modal_down_at = nil
      self.k1_modal_fired = false
      self.page_lock_until = nil
      if (st.page_accum or 0) ~= 0 then self.decay_at.page = now end
      if (st.prfl_save_accum or 0) ~= 0 then self.decay_at.prfl_save = now end
    end
    check_all3_arm()
    self.on_change()
    return
  end

  if n == 2 then
    if z == 1 then
      if st.edit_overlay ~= nil and now < (st.edit_overlay_until or 0) and not st.shift then
        self:cancel_edit_overlay()
        self.on_change()
        return
      end
      self:clear_edit_overlay()
      self.k2_down_at = now
      self.k2_long_fired = false
      self.k2_turned_e1 = false
    elseif z == 0 then
      if self.k2_down_at and not self.k2_long_fired and not self.k2_turned_e1 and not self.all3_fired then
        if st.settings_overlay then
          st.settings_overlay = false
        else
          self:handle_short_k2()
        end
      end
      self.k2_down_at = nil
      self.k2_long_fired = false
      self.k2_turned_e1 = false
    end
    check_all3_arm()
    self.on_change()
    return
  end

  if n == 3 then
    if z == 1 then
      self.k3_dismissed_overlay = (st.edit_overlay ~= nil and now < (st.edit_overlay_until or 0)) and not st.shift
      self:clear_edit_overlay()
      self.k3_down_at = now
      self.k3_long_fired = false
    elseif z == 0 then
      if self.k3_down_at and not self.k3_long_fired and not self.all3_fired and not self.k3_dismissed_overlay then
        if st.settings_overlay and st.stng_tab == 1 then
          if self.router.ensure_dt2_port then self.router:ensure_dt2_port() end
          if self.router.is_dt2_connected and not self.router:is_dt2_connected() then
            self.router.boot_no_dt2 = true
          elseif self.router.request_settings then
            self.router:request_settings({ silent = true, force = true, sync_on_ok = true })
          end
        elseif not st.settings_overlay then
          self:handle_short_k3()
        end
      end
      self.k3_down_at = nil
      self.k3_long_fired = false
      self.k3_dismissed_overlay = false
    end
    check_all3_arm()
    self.on_change()
  end
end

function Model:tick_accum(val_key, at_key, decay_key, now, still_holding, decay_per_sec)
  return gestures.tick_accum(self, val_key, at_key, decay_key, now, still_holding, decay_per_sec)
end

function Model:tick()
  local now = self.router.now_ms()
  local attr_changed = self.router.tick_attractors and self.router:tick_attractors() or false
  self.router:check_timeouts()

  local st = self.state
  local r = self.router
  local changed = self:tick_accum("page_accum", "page_accum_at", "page", now, st.shift, PAGE_DECAY_PER_SEC) or attr_changed
  if self:sync_boot_overlay() then changed = true end

  if (r.last_meta_seq or 0) ~= (self.last_seen_meta_seq or 0) then
    self.last_seen_meta_seq = r.last_meta_seq
    local mev = r.last_meta_event
    if r.active_snap_slot and r.active_snap_slot ~= self.last_router_snap_slot then
      self.last_router_snap_slot = r.active_snap_slot
      st.live_slot = clamp_int(r.active_snap_slot, 1, 4)
    end
    if mev and mev.toast then self:show_toast(mev.toast) end
    if mev and mev.need_save then self:schedule_save() end
    changed = true
  end

  if (r.last_snap_recall_seq or 0) ~= (self.last_seen_recall_seq or 0) then
    self.last_seen_recall_seq = r.last_snap_recall_seq
    self.live_recall_until = now + RECALL_BANNER_MS
    changed = true
  end

  -- Follow MIDI on CTRL Depth 0 (highlight whichever mapping just fired)
  if (r.last_routed_seq or 0) ~= (self.last_seen_routed_seq or 0) then
    self.last_seen_routed_seq = r.last_routed_seq
    local ridx = r.last_routed_mapping_idx
    if self:active_section().id == "CTRL" and st.ctrl_depth == 0 and not st.ctrl_bulk_watch
      and not self.ctrl_draft and not (r.learn and r.learn.active)
      and not st.confirm and not st.settings_overlay and not st.shift
      and ridx and ridx ~= st.ctrl_map_idx then
      st.ctrl_map_idx = ridx
      self:sync_ctrl_list_cursor_to_map(ridx)
      changed = true
    end
  end

  changed = self:tick_accum("prfl_save_accum", "prfl_save_accum_at", "prfl_save", now, st.shift, ACTION_DECAY_PER_SEC) or changed
  changed = self:tick_accum("live_sync_accum", "live_sync_accum_at", "live_sync", now, st.shift, ACTION_DECAY_PER_SEC) or changed
  changed = self:tick_accum("live_arm_accum", "live_arm_accum_at", "live_arm", now, st.shift, ACTION_DECAY_PER_SEC) or changed

  if self.pending_fb_preview_at and now >= self.pending_fb_preview_at then self:flush_fb_preview() end
  if self.pending_save_at and now >= self.pending_save_at then self:flush_save() end

  if st.toast and now >= (st.toast_until or 0) then
    st.toast = nil
    st.toast_sub = nil
    st.toast_until = 0
    changed = true
  end
  if st.edit_overlay and now >= (st.edit_overlay_until or 0) then
    st.edit_overlay = nil
    st.edit_overlay_until = 0
    self.edit_overlay_undo = nil
    changed = true
  end
  if (self.live_morph_until or 0) > 0 and now >= self.live_morph_until then
    self.live_morph_until = 0
    changed = true
  end
  if (self.live_recall_until or 0) > 0 and now >= self.live_recall_until then
    self.live_recall_until = 0
    changed = true
  end
  if (r.pending_sync ~= nil and not r.pending_sync.silent) or ((r.sync_pending_until or 0) > now) then
    changed = true
  end

  if self:active_section().id == "LIVE" and st.live_depth == 0 and not st.confirm then
    local recent = self:get_live_ordered_entries()
    local was_animating = (self.live_enter_at ~= nil)
    local enter_r = self:update_live_enter(now, recent)
    if enter_r > 0 or (was_animating and enter_r == 0) then changed = true end
  elseif self:active_section().id ~= "LIVE" then
    self.live_last_top_id = nil
    self.live_enter_at = nil
  end

  -- Global Hold K1 while any modal/overlay is open: dismiss cleanly without triggering any action
  local has_open_modal = (st.confirm ~= nil)
    or (st.guided_editor ~= nil)
    or (st.settings_overlay == true)
    or (st.edit_overlay ~= nil and now < (st.edit_overlay_until or 0))
  if self.k1_modal_down_at and not self.k1_modal_fired and not self.all3_down_at then
    if not has_open_modal then
      self.k1_modal_down_at = nil
    elseif (now - self.k1_modal_down_at) >= HOLD_MS then
      self.k1_modal_fired = true
      self.k1_modal_down_at = nil
      if st.confirm then
        self:close_confirm()
      elseif st.guided_editor then
        self:close_guided_editor(false)
      elseif st.settings_overlay then
        st.settings_overlay = false
        self:clear_edit_overlay()
      elseif st.edit_overlay then
        self:cancel_edit_overlay()
      end
      self.on_change()
      return
    else
      changed = true
    end
  end

  -- Global 3-key chord: Hold K1+K2+K3 -> toggle Settings overlay
  if self.all3_down_at and not self.all3_fired and st.shift and self.k2_down_at and self.k3_down_at then
    if (now - self.all3_down_at) >= CHORD_HOLD_MS then
      self.all3_fired = true
      self.k2_long_fired = true
      self.k3_long_fired = true
      self:toggle_settings_overlay()
      return
    else
      changed = true
    end
  end

  -- Hold K2 (allowed inside settings_overlay for PANIC RESET!)
  if self.k2_down_at and not self.k2_long_fired and not self.k2_turned_e1 and not self.all3_down_at then
    if (now - self.k2_down_at) >= HOLD_MS then
      self.k2_long_fired = true
      self:handle_long_k2()
      self.on_change()
      return
    else
      changed = true
    end
  end

  -- Hold K3
  if self.k3_down_at and not self.k3_long_fired and not self.all3_down_at and not st.settings_overlay then
    if (now - self.k3_down_at) >= HOLD_MS then
      self.k3_long_fired = true
      self:handle_long_k3()
      self.on_change()
      return
    else
      changed = true
    end
  end

  if changed then self.on_change() end
end

return M
