-- Headless UI model & state machine for greipr.
-- Completely decoupled from OLED pixel coordinates, fonts, and norns `screen`.
-- Exposes pure state mutations (enc/key/tick/commands) and returns semantic snapshots.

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

M.SECTIONS = {
  { id = "PRFL", short = "P", title = "PROFILES" },
  { id = "CTRL", short = "C", title = "MAPPINGS" },
  { id = "FDBK", short = "F", title = "FEEDBACK" },
  { id = "LIVE", short = "L", title = "TELEMETRY" },
}

local HOLD_MS = 450
local CHORD_HOLD_MS = 300 -- hold K1+K2+K3 together to toggle Settings overlay
local TOAST_MS = 900
local EDIT_OVERLAY_MS = 2500
local SAVE_DEBOUNCE_MS = 400
local PREVIEW_DEBOUNCE_MS = 60
local PAGE_SCROLL_THRESHOLD = 6 -- requires > 6 encoder steps for weighted page detent
local PAGE_DWELL_MS = 240 -- brief landing pause on each page before next scroll begins
local ACTION_SCROLL_THRESHOLD = 11 -- requires > 11 encoder steps (~2x slower for SAVE / CLONE / SYNC / ARM)
local PAGE_RELAX_DELAY_MS = 240
local PAGE_DECAY_PER_SEC = 18.0 -- crisp spring-back if turn is abandoned
local ACTION_DECAY_PER_SEC = 16.0 -- smooth fade-back from 11 -> 0 in ~680ms
local ACTION_COOLDOWN_MS = 450 -- inertia lockout after firing SAVE / CLONE

local function clamp_int(v, lo, hi)
  if v < lo then return lo end
  if v > hi then return hi end
  return v
end

local Model = {}
Model.__index = Model

function M.new(opts)
  assert(opts and opts.router and opts.watchtable, "Model requires router and watchtable")
  local self = setmetatable({
    router = opts.router,
    dt2 = opts.dt2_params,
    mc = opts.midi_core,
    sx = opts.sysex,
    storage = opts.storage,
    on_save = opts.on_save or function() end,
    on_change = opts.on_change or function() end,

    k2_down_at = nil,
    k2_long_fired = false,
    k2_turned_e1 = false,
    k3_down_at = nil,
    k3_long_fired = false,
    all3_down_at = nil,
    all3_fired = false,
    confirm_fn = nil,
    decay_at = {},
    accum_cooldown = {},
    pending_save_at = nil,
    pending_fb_preview = nil,
    pending_fb_preview_at = nil,
    last_seen_routed_seq = opts.router and opts.router.last_routed_seq or 0,
    last_seen_meta_seq = opts.router and opts.router.last_meta_seq or 0,
    live_morph_until = 0,
    ctrl_draft = nil,
    ctrl_draft_is_new = false,
    ctrl_draft_idx = nil,
    fdbk_draft = nil,
    fdbk_draft_is_new = false,
    fdbk_draft_idx = nil,
  }, Model)

  local init_ui = opts.initial_ui_state or {}
  local init_slot = clamp_int(init_ui.live_slot or (opts.router and opts.router.active_snap_slot) or 1, 1, 4)
  if opts.router then
    opts.router.active_snap_slot = init_slot
  end
  self.state = opts.watchtable.new({
    tab = clamp_int(init_ui.tab or #M.SECTIONS, 1, #M.SECTIONS), -- 1=PRFL..4=LIVE
    shift = false,
    toast = nil,
    toast_until = 0,
    confirm = nil,
    settings_overlay = false,
    stng_col = clamp_int(init_ui.stng_col or 1, 1, 5),
    page_accum = 0,
    page_accum_at = 0,

    -- LIVE: active snapshot slot (1..4 = user slots; slot 0 LSTSNC loaded via Shift+K2)
    live_slot = init_slot,
    live_idx = 1,
    live_sync_accum = 0,
    live_sync_accum_at = 0,
    live_arm_accum = 0,
    live_arm_accum_at = 0,

    -- CTRL inspector cursors (map index, sub-tab 1=PRV/2=SRC/3=DST, dst index, param index)
    ctrl_map_idx = math.max(1, init_ui.ctrl_map_idx or init_ui.ctrl_idx or 1),
    ctrl_tab = clamp_int(init_ui.ctrl_tab or ((init_ui.ctrl_sect and init_ui.ctrl_sect >= 2) and 3 or 1), 1, 3),
    ctrl_dst_idx = math.max(1, init_ui.ctrl_dst_idx or ((init_ui.ctrl_sect and init_ui.ctrl_sect >= 2) and (init_ui.ctrl_sect - 1) or 1)),
    ctrl_sect = clamp_int(init_ui.ctrl_sect or 1, 1, 16),
    ctrl_param = clamp_int(init_ui.ctrl_param or 1, 1, 8),
    ctrl_learn_side = nil,

    -- FDBK inspector cursors (rule index, sub-tab 1=PRV/2=SRC/3=DST, dst index, param index)
    fdbk_rule_idx = math.max(1, init_ui.fdbk_rule_idx or init_ui.fdbk_idx or 1),
    fdbk_tab = clamp_int(init_ui.fdbk_tab or ((init_ui.fdbk_sect and init_ui.fdbk_sect >= 2) and 3 or 1), 1, 3),
    fdbk_dst_idx = math.max(1, init_ui.fdbk_dst_idx or ((init_ui.fdbk_sect and init_ui.fdbk_sect >= 2) and (init_ui.fdbk_sect - 1) or 1)),
    fdbk_sect = clamp_int(init_ui.fdbk_sect or 1, 1, 16),
    fdbk_param = clamp_int(init_ui.fdbk_param or 1, 1, 8),
    fdbk_learn_side = nil,

    edit_overlay = nil,
    edit_overlay_until = 0,

    prfl_sort = init_ui.prfl_sort or "date_desc",
    prfl_idx = math.max(1, init_ui.prfl_idx or 1),
    prfl_list = {},
    prfl_save_accum = 0,
    prfl_save_accum_at = 0,
    prfl_dup_accum = 0,
    prfl_dup_accum_at = 0,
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
    ctrl_map_idx = st.ctrl_map_idx,
    ctrl_tab = st.ctrl_tab,
    ctrl_dst_idx = st.ctrl_dst_idx,
    ctrl_sect = st.ctrl_sect,
    ctrl_param = st.ctrl_param,
    fdbk_rule_idx = st.fdbk_rule_idx,
    fdbk_tab = st.fdbk_tab,
    fdbk_dst_idx = st.fdbk_dst_idx,
    fdbk_sect = st.fdbk_sect,
    fdbk_param = st.fdbk_param,
    stng_col = st.stng_col,
  }
end

function Model:show_toast(msg, duration_ms)
  self.state.toast = msg
  self.state.toast_until = self.router.now_ms() + (duration_ms or TOAST_MS)
  self.on_change()
end

function Model:clear_edit_overlay()
  self.state.edit_overlay = nil
  self.state.edit_overlay_until = 0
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

-- Opens the persistent Guided Editor modal (K2 Cancel / K3 OK, E2 Machine hint, E3 Value).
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
  if eff_lo > eff_hi then
    eff_lo, eff_hi = mlo, mhi
  end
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
      ge.raw_value = clamp_int(eff_val + d, eff_lo, eff_hi)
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
      if active_spec and active_spec.display_offset and active_spec.display_offset ~= 0 and eff_hi > eff_lo then
        local zero_raw = -active_spec.display_offset
        if zero_raw >= eff_lo and zero_raw <= eff_hi then
          out.center_norm = (zero_raw - eff_lo) / (eff_hi - eff_lo)
        end
      end
    end
  end
  return out
end

-- Edits a value within [lo..hi], opening Guided Editor, a semantic list, or a formatted slider.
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
  local nxt = clamp_int((tonumber(cur) or rlo) + d, rlo, rhi)
  if spec and self.dt2 and self.dt2.is_discrete_list(spec) then
    local labels = self.dt2.option_labels(spec, rlo, rhi)
    self:show_list_overlay(title, labels, nxt - rlo + 1)
    return nxt
  end
  local s_opts = nil
  if spec and self.dt2 then
    local center_norm = nil
    if spec.display_offset and spec.display_offset ~= 0 and rhi > rlo then
      local zero_raw = -spec.display_offset
      if zero_raw >= rlo and zero_raw <= rhi then
        center_norm = (zero_raw - rlo) / (rhi - rlo)
      end
    end
    s_opts = {
      value_text = self.dt2.format_label(spec, nxt),
      min_text = self.dt2.format_short(spec, rlo),
      max_text = self.dt2.format_short(spec, rhi),
      center_norm = center_norm,
    }
  end
  self:show_slider_overlay(title, nxt, rlo, rhi, s_opts)
  return nxt
end

function Model:reset_key_holds()
  self.k2_down_at = nil
  self.k2_long_fired = false
  self.k2_turned_e1 = false
  self.k3_down_at = nil
  self.k3_long_fired = false
end

function Model:ask_confirm(title, fn)
  self:clear_edit_overlay()
  self:reset_key_holds()
  self.confirm_fn = fn
  self.state.confirm = {
    title = title or "CONFIRM?",
  }
  self.on_change()
end

function Model:close_confirm()
  self.confirm_fn = nil
  self.state.confirm = nil
  self:reset_key_holds()
  self.on_change()
end

function Model:refresh_profiles(keep_name, preserve_idx)
  if self.storage then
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
    local list = self.storage.list_profiles(st.prfl_sort or "date_desc")
    st.prfl_list = list
    local max_idx = #list + 1
    if keep_name then
      for i, name in ipairs(list) do
        if name == keep_name then
          st.prfl_idx = i + 1
          return
        end
      end
    end
    if preserve_idx then
      st.prfl_idx = clamp_int(st.prfl_idx or 1, 1, max_idx)
    else
      local active = self.router.config.active_profile
      if active then
        for i, name in ipairs(list) do
          if name == active then
            st.prfl_idx = i + 1
            return
          end
        end
      end
      st.prfl_idx = clamp_int(st.prfl_idx or 1, 1, max_idx)
    end
  end
end

function Model:active_section()
  local idx = clamp_int(self.state.tab or 1, 1, #M.SECTIONS)
  return M.SECTIONS[idx], idx
end

function Model:format_target_live_label(t, is_macro)
  if not t or not t.parameter_id then return "---" end
  local p = self.dt2.BY_ID[t.parameter_id]
  local short = p and p.short or t.parameter_id
  short = string.upper((short or ""):gsub(" ", ""))
  local prefix = is_macro and "+" or ""
  if p and p.is_fx then
    return prefix .. "FX:" .. short
  elseif t.track == "auto" then
    return prefix .. "AU:" .. short
  elseif t.track == "current" then
    return prefix .. "CR:" .. short
  end
  return string.format("%sT%d:%s", prefix, tonumber(t.track) or 1, short)
end

local LIVE_ENTER_MS = 200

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
      -- Remove from 5th fade slot if present, then insert new mapping at top
      for i = #cleaned, 5, -1 do
        if cleaned[i] == latest_id then
          table.remove(cleaned, i)
        end
      end
      table.insert(cleaned, 1, latest_id)
      while #cleaned > 5 do
        table.remove(cleaned)
      end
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
        while #self.live_visible_order > 4 do
          table.remove(self.live_visible_order)
        end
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
    labels[idx] = self:format_target_live_label(t, false)
  end
  return table.concat(labels, " ")
end

function Model:step_accum(val_key, at_key, decay_key, delta, allow_step, on_fire, threshold, cooldown_ms)
  return gestures.step_accum(self, val_key, at_key, decay_key, delta, allow_step, on_fire, threshold, cooldown_ms)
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
      if r.learn.active then
        r:stop_learn()
        st.ctrl_learn_side = nil
        st.fdbk_learn_side = nil
      end
      self:clear_edit_overlay()
      self:flush_fb_preview()
      st.tab = next_tab
      st.toast = nil
      st.toast_until = 0
      st.prfl_save_accum = 0
      st.prfl_dup_accum = 0
      st.live_sync_accum = 0
      st.live_arm_accum = 0
      self.page_lock_until = now + PAGE_DWELL_MS
      self:schedule_save()
    end
    local cur_sec = M.SECTIONS[cur]
    if (cur_sec and cur_sec.id == "CTRL" and self.ctrl_draft ~= nil)
      or (cur_sec and cur_sec.id == "FDBK" and self.fdbk_draft ~= nil) then
      st.page_accum = 0
      self.decay_at.page = nil
      self:ask_confirm("DISCARD DRAFT?", function()
        self:discard_ctrl_draft()
        self:discard_fdbk_draft()
        do_switch()
      end)
      return
    end
    do_switch()
  end)
  self.on_change()
end

local SORT_LABELS = {
  date_desc = "DT DESC",
  date_asc = "DT ASC",
  name_asc = "AZ ASC",
  name_desc = "AZ DESC",
}

local CTRL_PORT_OPTS = { false, 2, 3, 4 } -- Port 1 reserved for DT2; false represents nil ("ANY")
local FDBK_PORT_OPTS = { 2, 3, 4 }        -- Controller ports only: 2, 3, 4
local TRK_OPTS = {}
for t = 1, 16 do TRK_OPTS[t] = t end
TRK_OPTS[17] = "auto"
TRK_OPTS[18] = "current"

local TRK_LABELS = {}
for t = 1, 16 do TRK_LABELS[t] = string.format("Track %02d", t) end
TRK_LABELS[17] = "Auto Ch"
TRK_LABELS[18] = "Current"

local CTRL_SRC_TYPES = { "cc", "note", "nrpn", "pitchbend", "channel-pressure", "poly-pressure" }
local CTRL_SRC_TYPE_SHORT = {
  cc = "CC",
  note = "NT",
  nrpn = "NRP",
  pitchbend = "PB",
  ["channel-pressure"] = "CAT",
  ["poly-pressure"] = "PAT",
  program = "PGM",
}
local TYPE_LABELS = {
  cc = "CC",
  note = "Note",
  nrpn = "NRPN",
  pitchbend = "PitchBend",
  ["channel-pressure"] = "Ch Press",
  ["poly-pressure"] = "PolyPress",
  program = "ProgChg",
}
local CTRL_CURVES = { "linear", "exponential", "logarithmic" }
local CTRL_CURVE_SHORT = { linear = "LIN", exponential = "EXP", logarithmic = "LOG" }
local CURVE_LABELS = { linear = "Linear", exponential = "Exponential", logarithmic = "Logarithmic" }
local CTRL_MODE_SHORT = catalog.CTRL_MODE_SHORT
local MODE_LABELS = catalog.MODE_LABELS
local ENC_SCALES = catalog.ENC_SCALES
local ENC_SCALE_SHORT = catalog.ENC_SCALE_SHORT
local ENC_SCALE_LABELS = catalog.ENC_SCALE_LABELS
local ATTR_BEATS = { 1, 2, 4, 8, 16, 32, 64 }
local ATTR_BEAT_SHORT = { [1] = "1/4", [2] = "1/2", [4] = "1b", [8] = "2b", [16] = "4b", [32] = "8b", [64] = "16b" }
local ATTR_BEAT_LABELS = { "1/4", "1/2", "1b", "2b", "4b", "8b", "16b" }
local ATTR_REL_OPTS = { false, true }
local ATTR_REL_LABELS = { "STAY", "BACK" }
local BOOL_OPTS = { false, true }
local BOOL_LABELS = { "NO", "YES" }
local CYCL_OPTS = { false, true }
local CYCL_LABELS = { "OFF", "ON" }

local function step_clamped(list, cur, d, eq_fn)
  local idx = 1
  for i, v in ipairs(list) do
    if eq_fn and eq_fn(v, cur) or (v == cur) then
      idx = i
      break
    end
  end
  local next_idx = clamp_int(idx + d, 1, #list)
  return list[next_idx], next_idx
end

local function build_port_labels(r, opts)
  local out = {}
  for i, p in ipairs(opts) do
    if p == false then
      out[i] = "ANY (2-4)"
    else
      local pname = r.port_name and r.port_name(p) or nil
      if pname and pname ~= "" and pname ~= "none" then
        out[i] = string.format("P%d %s", p, pname)
      else
        out[i] = string.format("Port %d", p)
      end
    end
  end
  return out
end

local function build_mapped_labels(opts, label_map)
  local out = {}
  for i, v in ipairs(opts) do
    out[i] = label_map[v] or tostring(v)
  end
  return out
end
local CTRL_SEC_SHORT = {
  Source = "SRC",
  Filter = "FLT",
  Amp = "AMP",
  FX = "FX",
  ["LFO 1"] = "LF1",
  ["LFO 2"] = "LF2",
  ["LFO 3"] = "LF3",
  Trig = "TRG",
  Track = "TRK",
  Delay = "DLY",
  Reverb = "REV",
  Chorus = "CHR",
  Mixer = "MIX",
}

local function format_ctrl_param_short(param, fallback_id)
  if param and param.id == "source.tune" then return "TUN" end
  if param and param.id == "track.mute" then return "GMUT" end
  if param and param.id == "track.patternMute" then return "PMUT" end
  local src = (param and (param.label or param.short)) or fallback_id or "---"
  local cleaned = string.upper(tostring(src):gsub("^%s*[Ee]nv%s+", "E"):gsub("[^%w]", ""))
  if #cleaned == 0 then return "---" end
  if #cleaned <= 4 then return cleaned end
  return string.sub(cleaned, 1, 4)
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
    if r.aftertouch_prev then r.aftertouch_prev[k] = nil end
    if r.last_ctrl_norm then r.last_ctrl_norm[k] = nil end
  end
  clear_key(m.id)
  for i = 1, #(m.targets or {}) do
    clear_key(tostring(m.id) .. ":" .. tostring(i))
  end
end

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
  self.ctrl_draft = nil
  self.ctrl_draft_is_new = false
  self.ctrl_draft_idx = nil
  self:clear_edit_overlay()
  local cnt = #(r.mappings or {})
  st.ctrl_map_idx = clamp_int(st.ctrl_map_idx or 1, 1, math.max(1, cnt))
  st.ctrl_sect = 1
  st.ctrl_param = 1
end

function Model:save_ctrl_draft()
  local draft = self.ctrl_draft
  if not draft then return nil end
  local r = self.router
  local st = self.state
  if draft.enabled ~= false and draft.snap_include ~= false and r.count_snapshot_keys then
    local replace_idx = nil
    if not self.ctrl_draft_is_new then
      replace_idx = clamp_int(self.ctrl_draft_idx or st.ctrl_map_idx or 1, 1, math.max(1, #(r.mappings or {})))
    end
    local snap_cnt = r:count_snapshot_keys(draft, replace_idx)
    if snap_cnt > (r.MAX_SNAP_PARAMS or 24) then
      self:show_toast("SNAP LIMIT (" .. (r.MAX_SNAP_PARAMS or 24) .. ")")
      return nil
    end
  end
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
  self:clear_edit_overlay()
  self.on_save()
  local synced = false
  if saved and saved.enabled and r.sync_targets then
    synced = r:sync_targets(saved.targets, { silent = true }) == true
  end
  self:show_toast(synced and "SAVED + SYNC" or "SAVED")
  return saved
end

function Model:ctrl_context()
  local st = self.state
  local r = self.router
  local maps = r.mappings or {}
  local count = #maps
  local is_draft = (self.ctrl_draft ~= nil)
  if not is_draft and count == 0 then
    st.ctrl_map_idx = 1
    st.ctrl_sect = 1
    st.ctrl_param = 1
    return {
      count = 0,
      map_idx = 0,
      mapping = nil,
      enabled = false,
      snap_include = false,
      is_watch = false,
      is_draft = false,
      draft_is_new = false,
      sect = 1,
      dst_idx = 1,
      dst_count = 0,
      param = 1,
      learn_side = (r.learn and r.learn.active) and st.ctrl_learn_side or nil,
      src_cells = {},
      dst_cells = {},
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
    st.ctrl_map_idx = map_idx
    m = maps[map_idx]
  end
  local src = m.source or {}
  local src_type = src.type or "none"
  local targets = m.targets or {}
  local dst_count = #targets
  local tab = clamp_int(st.ctrl_tab or 1, 1, 3)
  st.ctrl_tab = tab
  local dst_idx = clamp_int(st.ctrl_dst_idx or 1, 1, math.max(1, dst_count))
  st.ctrl_dst_idx = dst_idx
  local max_param = (tab == 1) and 1 or 8
  local param_idx = clamp_int(st.ctrl_param or 1, 1, max_param)
  st.ctrl_param = param_idx
  local in_gate = (tab == 2) and (param_idx >= 5)
  local has_gate_sect = (src.gate_type ~= nil and src.gate_type ~= "none") or (src_type == "touch")
  local sect = (tab == 3) and (1 + dst_idx) or 1
  st.ctrl_sect = sect

  local src_empty = (src_type == "none")
  local src_type_key = (src_type == "cc" and src.enc_fmt and catalog.KEY_BY_ENC_FMT[src.enc_fmt]) or src_type
  local has_val = (not src_empty) and (src_type ~= "pitchbend" and src_type ~= "channel-pressure")
  local src_cells = {
    { key = "PRT",  val = src.port and tostring(src.port) or (src_empty and "---" or "ANY") },
    { key = "CH",   val = src.channel and tostring(src.channel) or "--", readonly = src_empty },
    { key = "TYPE", val = src_empty and "---" or (catalog.CTRL_SRC_TYPE_SHORT[src_type_key] or string.upper(string.sub(src_type, 1, 3))) },
    { key = (src_type == "touch") and "POS" or "VAL", val = src_empty and "---" or (has_val and tostring(src.number or 0) or "-"), readonly = not has_val },
  }

  local gtype = src.gate_type or "none"
  local g_empty = (gtype == "none")
  local g_tmo = (gtype == "timeout")
  local g_ext = (not g_empty) and (not g_tmo)
  local g_has_val = g_ext and (gtype ~= "pitchbend" and gtype ~= "channel-pressure")
  local g_ms = tonumber(src.gate_timeout_ms) or (g_tmo and 300 or 0)
  local gate_cells = {
    { key = "TYPE", val = g_empty and "---" or (catalog.CTRL_SRC_TYPE_SHORT[gtype] or string.upper(string.sub(gtype, 1, 3))), readonly = src_empty },
    { key = "CH",   val = g_ext and tostring(src.gate_channel or src.channel or 1) or "--", readonly = not g_ext },
    { key = "VAL",  val = g_has_val and tostring(src.gate_number or 0) or "-", readonly = not g_has_val },
    { key = "TMO",  val = g_empty and "-" or (g_ms > 0 and tostring(g_ms) or "OFF"), readonly = g_empty },
  }

  local src_summary
  if src_empty then
    src_summary = "WATCH (NO SRC)"
  else
    local p_s = src.port and ("P" .. tostring(src.port)) or "ANY"
    local c_s = "C" .. tostring(src.channel or 1)
    local t_s = catalog.CTRL_SRC_TYPE_SHORT[src_type_key] or "CC"
    local n_s = has_val and (" " .. tostring(src.number or 0)) or ""
    src_summary = p_s .. " " .. c_s .. " " .. t_s .. n_s
    if g_tmo then
      src_summary = src_summary .. " +TMO" .. tostring(tonumber(src.gate_timeout_ms) or 300)
    elseif g_ext then
      local gt_s = catalog.CTRL_SRC_TYPE_SHORT[gtype] or string.upper(string.sub(gtype, 1, 3))
      src_summary = src_summary .. " +G:" .. gt_s .. (g_has_val and tostring(src.gate_number or 0) or "")
    end
  end

  local dst_items = {}
  for ti, tt in ipairs(targets) do
    local trk_s, par_s, mode_s, rng_s, now_s = "---", "---", "---", "", "--"
    if tt and r.meta and r.meta.is_meta_target(tt) then
      local def = r.meta.BY_ID[tt.parameter_id]
      trk_s = "SYS"
      par_s = def and def.short or "---"
      mode_s = CTRL_MODE_SHORT[tt.mode or (def and def.default_mode) or "trigger"] or "TRG"
    elseif tt and tt.parameter_id then
      local p = self.dt2 and self.dt2.BY_ID[tt.parameter_id]
      local is_fx = (p and p.is_fx) or (tt.track == "fx")
      trk_s = is_fx and "FX" or (tt.track == "auto" and "AUT" or (tt.track == "current" and "CUR" or ("T" .. tostring(tt.track or 1))))
      par_s = format_ctrl_param_short(p, tt.parameter_id)
      local mid = tt.mode or src.mode or "absolute"
      local is_rel_s = self.mc.is_relative_src(src)
      mode_s = (src_type == "note" and mid == "absolute") and "VEL"
        or ((is_rel_s and mid == "absolute") and "REL" or (CTRL_MODE_SHORT[mid] or "ABS"))
      local pmin, pmax = self.dt2.domain(p)
      local lo = clamp_int(tonumber(tt.min) or pmin, pmin, pmax)
      local hi = clamp_int(tonumber(tt.max) or pmax, lo, pmax)
      rng_s = self.dt2.format_short(p, lo) .. ".." .. self.dt2.format_short(p, hi)
      local lv = r.param_state and r.param_state[r:state_key(tt)] or nil
      if lv ~= nil then now_s = self.dt2.format_short(p, lv) end
    end
    dst_items[ti] = {
      idx = ti,
      trk = trk_s,
      par = par_s,
      mode = mode_s,
      range = rng_s,
      now = now_s,
      summary = string.format("%s %s", trk_s, par_s),
    }
  end

  local t = targets[dst_idx]
  local dst_cells = {}
  local meta = r.meta
  if t and meta and meta.is_meta_target(t) then
    local def = meta.BY_ID[t.parameter_id]
    local mode_id = (def and meta.mode_allowed(def, t.mode)) and t.mode or (def and def.default_mode) or "trigger"
    local mode_str = CTRL_MODE_SHORT[mode_id] or "TRG"
    local mode_ro = (not def) or (#(def.modes or {}) <= 1)
    dst_cells = {
      { key = "TRK",  val = "SYS" },
      { key = "SEC",  val = "SYS" },
      { key = "PAR",  val = def and def.short or "---" },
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
          dst_cells[5] = { key = "STEP", val = (t.invert and "-" or "+") .. tostring(step_v) }
          dst_cells[6] = { key = "CYCL", val = (t.nudge_cycle == true) and "ON" or "OFF" }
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
        dst_cells[6] = { key = "CURV", val = CTRL_CURVE_SHORT[t.curve or "linear"] or "LIN" }
        dst_cells[7] = { key = "TYPE", val = meta.MORPH_TYPE_SHORT[t.meta_arg2 or "cont"] or "CONT" }
        dst_cells[8] = { key = "INV",  val = (t.invert == true) and "YES" or "NO" }
      end
    end
  elseif t then
    local has_target = (t.parameter_id ~= nil)
    local p = has_target and self.dt2 and self.dt2.BY_ID[t.parameter_id] or nil
    local sec_name = (p and p.section) or "Source"
    local is_fx = has_target and ((p and p.is_fx) or (t.track == "fx")) or false
    local trk_str = is_fx and "FX" or (t.track == "auto" and "AUT" or (t.track == "current" and "CUR" or (t.track and tostring(t.track) or "---")))
    local sec_str = has_target and (CTRL_SEC_SHORT[sec_name] or string.upper(string.sub(sec_name, 1, 3))) or "---"
    local par_str = has_target and format_ctrl_param_short(p, t.parameter_id) or "---"
    local src_empty_t = (src_type == "none")
    if src_empty_t then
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
        or ((is_rel_src and mode_id == "absolute") and "REL" or (CTRL_MODE_SHORT[mode_id] or "ABS"))
      local pmin, pmax = self.dt2.domain(p)
      local min_v = clamp_int(tonumber(t.min) or pmin, pmin, pmax)
      local max_v = clamp_int(tonumber(t.max) or pmax, min_v, pmax)
      local min_s = self.dt2.format_short(p, min_v)
      local max_s = self.dt2.format_short(p, max_v)
      local curve_id = t.curve or "linear"
      local curve_str = CTRL_CURVE_SHORT[curve_id] or "LIN"
      local inv_str = (t.invert == true) and "YES" or "NO"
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
        dst_cells[7] = { key = "STEP", val = ENC_SCALE_SHORT[es] or "x1" }
        dst_cells[8] = { key = "INV",  val = inv_str }
      elseif mode_id == "nudge" then
        local max_step = math.max(1, math.min(64, pmax - pmin))
        local step_v = clamp_int(tonumber(t.nudge_step) or 1, 1, max_step)
        local step_str = (t.invert and "-" or "+") .. tostring(step_v)
        dst_cells[5] = { key = "MIN",  val = min_s }
        dst_cells[6] = { key = "MAX",  val = max_s }
        dst_cells[7] = { key = "STEP", val = step_str }
        dst_cells[8] = { key = "CYCL", val = (t.nudge_cycle == true) and "ON" or "OFF" }
      elseif mode_id == "attractor" then
        local ab = tonumber(t.attr_beats) or 8
        if src_type == "touch" then
          dst_cells[5] = { key = "MIN",  val = min_s }
          dst_cells[6] = { key = "MAX",  val = max_s }
          dst_cells[7] = { key = "RATE", val = ATTR_BEAT_SHORT[ab] or (tostring(ab) .. "b") }
          dst_cells[8] = { key = "REL",  val = (t.attr_return == true) and "BACK" or "STAY" }
        else
          dst_cells[5] = { key = "TGT",  val = max_s }
          dst_cells[6] = { key = "RATE", val = ATTR_BEAT_SHORT[ab] or (tostring(ab) .. "b") }
          dst_cells[7] = { key = "CURV", val = curve_str }
          dst_cells[8] = { key = "REL",  val = (t.attr_return == true) and "BACK" or "STAY" }
        end
      elseif mode_id == "aftertouch" then
        dst_cells[5] = { key = "TGT",  val = max_s }
        dst_cells[6] = { key = "CURV", val = curve_str }
        dst_cells[7] = { key = "-",    val = "-", readonly = true }
        dst_cells[8] = { key = "-",    val = "-", readonly = true }
      elseif mode_id == "toggle" then
        dst_cells[5] = { key = "MIN",  val = min_s }
        dst_cells[6] = { key = "MAX",  val = max_s }
        dst_cells[7] = { key = "-",    val = "-", readonly = true }
        dst_cells[8] = { key = "INV",  val = inv_str }
      elseif mode_id == "set" or mode_id == "trigger" or mode_id == "momentary" then
        local is_mom = (mode_id == "momentary") or (mode_id == "set" and t.mom == true)
        dst_cells[5] = { key = "VAL",  val = max_s }
        dst_cells[6] = { key = "-",    val = "-", readonly = true }
        dst_cells[7] = { key = "-",    val = "-", readonly = true }
        dst_cells[8] = { key = "MOM",  val = is_mom and "ON" or "OFF" }
      else
        dst_cells[5] = { key = "MIN",  val = min_s }
        dst_cells[6] = { key = "MAX",  val = max_s }
        dst_cells[7] = { key = "CURV", val = curve_str }
        dst_cells[8] = { key = "INV",  val = inv_str }
      end
    end
  end

  local learn_side = nil
  if r.learn and r.learn.active and st.ctrl_learn_side then
    learn_side = st.ctrl_learn_side
  end

  local readonly = false
  if tab == 1 then
    readonly = true
  elseif tab == 2 then
    local c = (param_idx <= 4) and src_cells[param_idx] or gate_cells[param_idx - 4]
    readonly = (c and c.readonly == true) or false
  else
    readonly = (dst_cells[param_idx] and dst_cells[param_idx].readonly == true) or false
  end

  return {
    count = count,
    map_idx = map_idx,
    mapping = m,
    enabled = m.enabled ~= false,
    snap_include = m.snap_include ~= false,
    is_watch = src_empty,
    has_gate_sect = has_gate_sect,
    in_gate = in_gate,
    is_draft = is_draft,
    draft_is_new = (is_draft and self.ctrl_draft_is_new) == true,
    tab = tab,
    sect = sect,
    dst_idx = dst_idx,
    dst_count = dst_count,
    param = param_idx,
    readonly = readonly,
    learn_side = learn_side,
    src_cells = src_cells,
    gate_cells = gate_cells,
    dst_cells = dst_cells,
    src_summary = src_summary,
    dst_items = dst_items,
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
  st.ctrl_tab = 2
  st.ctrl_dst_idx = 1
  st.ctrl_sect = 1
  st.ctrl_param = 1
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
  st.ctrl_tab = 3
  st.ctrl_dst_idx = #m.targets
  st.ctrl_sect = 1 + #m.targets
  st.ctrl_param = 1
  self:show_toast("ADD DEST " .. #m.targets)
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

  if ctx.tab == 2 and ctx.param >= 5 then
    st.ctrl_learn_side = "gate"
    r:start_learn(function(evt)
      if evt.type == "nrpn" or evt.type == "touch" then
        st.ctrl_learn_side = nil
        self:show_toast("NO NRPN GATE")
        return
      end
      local gt = (evt.type == "cc" and evt.enc_fmt and catalog.KEY_BY_ENC_FMT[evt.enc_fmt]) or evt.type or "cc"
      m.source.gate_type = gt
      m.source.gate_port = evt.port
      m.source.gate_channel = evt.channel or m.source.channel or 1
      m.source.gate_number = evt.number or 0
      if gt == "cc" and evt.value and evt.value > 0 and evt.value < 127 then
        m.source.gate_timeout_ms = 300
      else
        m.source.gate_timeout_ms = 0
      end
      st.ctrl_learn_side = nil
      self:show_toast(evt.enc_fmt and ("GATE: " .. (CTRL_MODE_SHORT[evt.enc_fmt] or "REL")) or "GATE LEARNED")
    end, { detect_relative = true, gate_learn = true })
    self:show_toast("LEARN GATE...")
  elseif ctx.tab == 1 or ctx.tab == 2 then
    st.ctrl_learn_side = "src"
    r:start_learn(function(evt)
      m.source.port = evt.port
      local pname = r.port_name and evt.port and r.port_name(evt.port) or nil
      m.source.port_name = (pname and pname ~= "" and pname ~= "none") and pname or nil
      m.source.channel = evt.channel or 1
      m.source.type = evt.type or "cc"
      m.source.enc_fmt = (m.source.type == "cc") and evt.enc_fmt or nil
      m.source.number = evt.number or 0
      if m.source.type == "touch" then
        m.source.gate_type = evt.gate_type or "none"
        m.source.gate_channel = evt.gate_channel or m.source.channel
        m.source.gate_number = evt.gate_number or 0
        m.source.mode = "touch"
        for _, tgt in ipairs(m.targets or {}) do
          if not (r.meta and r.meta.is_meta_target(tgt)) then
            local allowed = false
            for _, tm in ipairs(self.mc.TOUCH_MODES or {}) do
              if tgt.mode == tm then allowed = true break end
            end
            if (not allowed) or (tgt.parameter_id == nil and (tgt.mode == "absolute" or tgt.mode == "pickup")) then tgt.mode = "touch" end
          end
        end
      elseif m.source.type == "note" then
        if not self.mc.is_button_mode(m.source.mode) then
          m.source.mode = "toggle"
        end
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
      if m.source.type == "touch" then
        self:show_toast("SRC: TCH")
      elseif m.source.enc_fmt then
        self:show_toast("SRC: " .. (CTRL_MODE_SHORT[m.source.enc_fmt] or "REL"))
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

-- Duplicates the current mapping with Track+1 and Source Number+1 for fast strip authoring.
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
    local nt = {
      track = is_meta and "sys" or ((type(t.track) == "number") and clamp_int(t.track + 1, 1, 16) or t.track),
      parameter_id = t.parameter_id,
      min = t.min,
      max = t.max,
      curve = t.curve,
      invert = t.invert,
      mode = t.mode,
      meta_arg = next_meta_arg,
      meta_arg2 = t.meta_arg2,
      enc_scale = t.enc_scale,
      nudge_step = t.nudge_step,
      nudge_cycle = t.nudge_cycle,
      attr_beats = t.attr_beats,
      attr_return = t.attr_return,
      mom = t.mom,
    }
    if i == 1 then
      if is_meta and type(next_meta_arg) == "number" and next_meta_arg >= 1 and next_meta_arg <= 4 then
        next_trk_label = "S" .. next_meta_arg
      elseif type(nt.track) == "number" then
        next_trk_label = "T" .. nt.track
      end
    end
    new_targets[i] = nt
  end
  local src = m.source or {}
  local new_num = (src.number ~= nil) and clamp_int(src.number + 1, 0, (src.type == "nrpn") and 16383 or 127) or nil
  local created = r:add_mapping({
    source = {
      port = src.port,
      port_name = src.port_name,
      type = src.type,
      channel = src.channel,
      number = new_num,
      mode = src.mode,
    },
    targets = new_targets,
    enabled = m.enabled,
  })
  self.state.ctrl_map_idx = #r.mappings
  self.state.ctrl_sect = 1
  self.state.ctrl_param = 1
  self.on_save()
  self:show_toast("DUP " .. (next_trk_label or ("#" .. #r.mappings)))
  return created
end

-- Creates a matching FDBK rule mirroring Target 1 back to the mapping's controller source.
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
  local port_id = src.port or catalog.first_ctrl_port(r)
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
          port_name = src.port_name or (r.port_name and r.port_name(port_id)) or nil,
          type = src.type,
          channel = src.channel or 1,
          number = src.number or 0,
          fb_mode = spec.fb_mode or "gate",
          min = spec.min or 0,
          max = spec.max or 127,
          out_val = spec.out_val or 127,
          threshold = spec.threshold or 1,
          on_color = "green",
          off_color = "off",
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
        port_name = src.port_name or (r.port_name and r.port_name(port_id)) or nil,
        type = src.type,
        channel = src.channel or 1,
        number = src.number or 0,
        fb_mode = is_gate and "gate" or "value",
        min = fb_min,
        max = fb_max,
        threshold = (smin == 0 and smax == 1) and 1 or math.max(smin, 1),
        on_color = "green",
        off_color = "off",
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

function Model:ctrl_edit_value(d, force_guided)
  if d == 0 then return end
  local m = self:ensure_ctrl_draft()
  if not m then return end
  local ctx = self:ctrl_context()
  local r = self.router
  if r.learn and r.learn.active then
    r:stop_learn()
    self.state.ctrl_learn_side = nil
  end

  if ctx.tab == 1 then
    return
  elseif ctx.tab == 2 and ctx.param <= 4 then
    local src = m.source
    local p = ctx.param
    if p == 1 then
      local port_opts = catalog.get_port_opts(r, true, src.port)
      local nxt, idx = step_clamped(port_opts, src.port or false, d)
      if nxt == false then
        src.port = nil
        src.port_name = nil
      else
        src.port = nxt
        local pname = r.port_name and r.port_name(nxt) or nil
        src.port_name = (pname and pname ~= "" and pname ~= "none") and pname or nil
      end
      self:show_list_overlay("PORT", catalog.build_port_labels(r, port_opts), idx)
    elseif p == 2 then
      src.channel = clamp_int((src.channel or 1) + (src.channel and d or 0), 1, 16)
      self:show_slider_overlay("CHANNEL", src.channel, 1, 16)
    elseif p == 3 then
      local is_empty = (not src.type or src.type == "none")
      local cur_key = is_empty and "cc" or ((src.type == "cc" and src.enc_fmt and catalog.KEY_BY_ENC_FMT[src.enc_fmt]) or src.type)
      local next_key, idx = step_clamped(catalog.CTRL_SRC_TYPES, cur_key, is_empty and 0 or d)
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
        if not self.mc.is_button_mode(src.mode) then
          src.mode = "toggle"
        end
        for _, tgt in ipairs(m.targets or {}) do
          if not (r.meta and r.meta.is_meta_target(tgt)) and not self.mc.is_button_mode(tgt.mode) and tgt.mode ~= "absolute" then
            tgt.mode = "toggle"
          end
        end
      elseif src.type == "touch" then
        src.gate_type = src.gate_type or "none"
        src.gate_channel = src.gate_channel or src.channel or 1
        src.gate_number = src.gate_number or 0
        src.mode = "touch"
        for _, tgt in ipairs(m.targets or {}) do
          if not (r.meta and r.meta.is_meta_target(tgt)) then
            local allowed = false
            for _, tm in ipairs(self.mc.TOUCH_MODES or {}) do
              if tgt.mode == tm then allowed = true break end
            end
            if (not allowed) or (tgt.parameter_id == nil and (tgt.mode == "absolute" or tgt.mode == "pickup")) then tgt.mode = "touch" end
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
      if src.type == "pitchbend" or src.type == "channel-pressure" then
        src.number = 0
      elseif src.type == "nrpn" then
        src.number = clamp_int(src.number or 0, 0, 16383)
      else
        src.number = clamp_int(src.number or 0, 0, 127)
      end
      self:show_list_overlay("TYPE", build_mapped_labels(catalog.CTRL_SRC_TYPES, catalog.TYPE_LABELS), idx)
    elseif p == 4 then
      if not src.type or src.type == "none" or src.type == "pitchbend" or src.type == "channel-pressure" then
        return
      elseif src.type == "nrpn" then
        local step = (math.abs(d) >= 2) and (d * 32) or d
        src.number = clamp_int((src.number or 0) + step, 0, 16383)
        self:show_slider_overlay("VALUE", src.number, 0, 16383)
      else
        src.number = clamp_int((src.number or 0) + d, 0, 127)
        self:show_slider_overlay((src.type == "touch") and "POS CC" or "VALUE", src.number, 0, 127)
      end
    end
  elseif ctx.tab == 2 and ctx.param >= 5 then
    local src = m.source
    if not src.type or src.type == "none" then return end
    local p = ctx.param - 4
    if p == 1 then
      local cur_gt = src.gate_type or "none"
      local nxt, idx = step_clamped(self.mc.TOUCH_GATE_TYPES, cur_gt, d)
      src.gate_type = nxt
      src.gate_channel = src.gate_channel or src.channel or 1
      if nxt == "timeout" then
        if (tonumber(src.gate_timeout_ms) or 0) <= 0 then src.gate_timeout_ms = 300 end
      elseif cur_gt == "timeout" and nxt ~= "cc" then
        src.gate_timeout_ms = 0
      end
      if nxt == "none" or nxt == "timeout" or nxt == "pitchbend" or nxt == "channel-pressure" then
        src.gate_number = 0
      else
        src.gate_number = clamp_int(src.gate_number or 0, 0, 127)
      end
      self:show_list_overlay("GATE TYPE", build_mapped_labels(self.mc.TOUCH_GATE_TYPES, catalog.TYPE_LABELS), idx)
    elseif p == 2 then
      local gt = src.gate_type or "none"
      if gt == "none" or gt == "timeout" then return end
      src.gate_channel = clamp_int((src.gate_channel or src.channel or 1) + d, 1, 16)
      self:show_slider_overlay("GATE CH", src.gate_channel, 1, 16)
    elseif p == 3 then
      local gt = src.gate_type or "none"
      if gt == "none" or gt == "timeout" or gt == "pitchbend" or gt == "channel-pressure" then
        return
      end
      src.gate_number = clamp_int((src.gate_number or 0) + d, 0, 127)
      self:show_slider_overlay("GATE VAL", src.gate_number, 0, 127)
    elseif p == 4 then
      local gt = src.gate_type or "none"
      if gt == "none" then return end
      local cur_tmo = tonumber(src.gate_timeout_ms) or (gt == "timeout" and 300 or 0)
      local nxt, idx = step_clamped(catalog.GATE_TIMEOUT_OPTS, cur_tmo, d)
      if gt == "timeout" and nxt == 0 then
        nxt = 100
        idx = 2
      end
      src.gate_timeout_ms = nxt
      self:show_list_overlay("GATE TMO", catalog.GATE_TIMEOUT_LABELS, idx)
    end
  else
    local t = m.targets[ctx.dst_idx]
    if not t then return end
    local p = ctx.param
    local meta = r.meta
    if p <= 3 then
      local was_meta = (meta and meta.is_meta_target(t)) == true
      self:edit_dt2_target_cell(p, d, t, function()
        m.name = r:build_mapping_name(m.targets)
      end, { is_fdbk = false })
      if was_meta or (meta and meta.is_meta_target(t)) then
        clear_mapping_pickups(r, m)
      end
    elseif (not m.source or not m.source.type or m.source.type == "none") and not (meta and meta.is_meta_target(t)) then
      return
    elseif meta and meta.is_meta_target(t) then
      local def = meta.BY_ID[t.parameter_id]
      if not def then return end
      local mode_id = meta.mode_allowed(def, t.mode) and t.mode or def.default_mode
      if p == 4 then
        if #(def.modes or {}) <= 1 then return end
        local next_mode, idx = step_clamped(def.modes, mode_id, d)
        t.mode = next_mode
        clear_mapping_pickups(r, m)
        m.name = r:build_mapping_name(m.targets)
        self:show_list_overlay("MODE", build_mapped_labels(def.modes, MODE_LABELS), idx)
      elseif def.id == "meta.snap_load" then
        if p == 5 then
          local nxt, idx = step_clamped(meta.LOAD_SLOT_OPTS, t.meta_arg or "cur", d)
          t.meta_arg = nxt
          m.name = r:build_mapping_name(m.targets)
          self:show_list_overlay("SLOT", meta.LOAD_SLOT_LABELS, idx)
        else
          return
        end
      elseif def.id == "meta.snap_save" then
        if p == 5 then
          local nxt, idx = step_clamped(meta.SAVE_SLOT_OPTS, t.meta_arg or "cur", d)
          t.meta_arg = nxt
          m.name = r:build_mapping_name(m.targets)
          self:show_list_overlay("SLOT", meta.SAVE_SLOT_LABELS, idx)
        else
          return
        end
      elseif def.id == "meta.snap_slot" then
        if mode_id == "trigger" then
          if p == 5 then
            local nxt, idx = step_clamped(meta.SELECT_SLOT_OPTS, tonumber(t.meta_arg) or 1, d)
            t.meta_arg = nxt
            m.name = r:build_mapping_name(m.targets)
            self:show_list_overlay("SLOT", meta.SELECT_SLOT_LABELS, idx)
          else
            return
          end
        elseif mode_id == "nudge" then
          if p == 5 then
            local cur_s = (t.invert and -1 or 1) * clamp_int(tonumber(t.nudge_step) or 1, 1, 3)
            local nxt = cur_s + d
            if cur_s < 0 and nxt >= 0 then
              nxt = nxt + 1
            elseif cur_s > 0 and nxt <= 0 then
              nxt = nxt - 1
            end
            nxt = clamp_int(nxt, -3, 3)
            if nxt == 0 then nxt = (d >= 0) and 1 or -1 end
            t.invert = (nxt < 0)
            t.nudge_step = math.abs(nxt)
            self:show_slider_overlay("STEP", nxt, -3, 3)
          elseif p == 6 then
            local next_c, idx = step_clamped(CYCL_OPTS, t.nudge_cycle == true, d)
            t.nudge_cycle = next_c
            self:show_list_overlay("CYCLE", CYCL_LABELS, idx)
          else
            return
          end
        elseif mode_id == "absolute" then
          if p == 5 then
            local next_b, idx = step_clamped(BOOL_OPTS, t.invert == true, d)
            t.invert = next_b
            self:show_list_overlay("INVERT", BOOL_LABELS, idx)
          else
            return
          end
        else
          return
        end
      elseif def.id == "meta.arm" then
        if mode_id == "set" or mode_id == "trigger" or mode_id == "momentary" or mode_id == "gate" then
          if p == 5 then
            local nxt, idx = step_clamped(meta.ARM_VAL_OPTS, t.meta_arg or "safe", d)
            t.meta_arg = nxt
            m.name = r:build_mapping_name(m.targets)
            self:show_list_overlay("STATE", meta.ARM_VAL_LABELS, idx)
          elseif p == 8 then
            local next_m, idx = step_clamped(CYCL_OPTS, t.mom == true, d)
            t.mom = next_m
            self:show_list_overlay("MOM", CYCL_LABELS, idx)
          else
            return
          end
        else
          return
        end
      elseif def.id == "meta.sync" then
        if p == 5 then
          local nxt, idx = step_clamped(meta.SYNC_MODE_OPTS, t.meta_arg or "cur", d)
          t.meta_arg = nxt
          self:show_list_overlay("SYNC MODE", meta.SYNC_MODE_LABELS, idx)
        elseif p == 6 then
          local next_b, idx = step_clamped(BOOL_OPTS, t.meta_arg2 == true, d)
          t.meta_arg2 = next_b
          self:show_list_overlay("READ CFG", BOOL_LABELS, idx)
        else
          return
        end
      elseif def.id == "meta.panic" then
        if p == 5 then
          local next_b, idx = step_clamped(BOOL_OPTS, t.meta_arg2 == true, d)
          t.meta_arg2 = next_b
          self:show_list_overlay("LOAD LSTSNC", BOOL_LABELS, idx)
        else
          return
        end
      elseif def.id == "meta.morph" then
        if p == 5 then
          local nxt, idx = step_clamped(meta.LOAD_SLOT_OPTS, t.meta_arg or "cur", d)
          t.meta_arg = nxt
          m.name = r:build_mapping_name(m.targets)
          self:show_list_overlay("TO SNAP", meta.LOAD_SLOT_LABELS, idx)
        elseif p == 6 then
          local next_c, idx = step_clamped(CTRL_CURVES, t.curve or "linear", d)
          t.curve = next_c
          self:show_list_overlay("CURVE", build_mapped_labels(CTRL_CURVES, CURVE_LABELS), idx)
        elseif p == 7 then
          local nxt, idx = step_clamped(meta.MORPH_TYPE_OPTS, t.meta_arg2 or "cont", d)
          t.meta_arg2 = nxt
          self:show_list_overlay("PARAMS", meta.MORPH_TYPE_LABELS, idx)
        elseif p == 8 then
          local next_b, idx = step_clamped(BOOL_OPTS, t.invert == true, d)
          t.invert = next_b
          self:show_list_overlay("INVERT", BOOL_LABELS, idx)
        end
      else
        return
      end
    elseif p == 4 then
      local is_note = (m.source.type == "note")
      local is_touch = (m.source.type == "touch")
      local is_rel_src = self.mc.is_relative_src(m.source)
      local list = is_note and self.mc.NOTE_MODES
        or (is_touch and self.mc.TOUCH_MODES
        or (is_rel_src and self.mc.REL_MODES or self.mc.SOURCE_MODES))
      local cur_mode = t.mode or m.source.mode or "absolute"
      local next_mode, idx = step_clamped(list, cur_mode, d)
      t.mode = next_mode
      if ctx.dst_idx == 1 then
        m.source.mode = next_mode
      end
      clear_mapping_pickups(r, m)
      local lbls = build_mapped_labels(list, MODE_LABELS)
      if is_note then
        for i, mode_name in ipairs(list) do
          if mode_name == "absolute" then lbls[i] = "Velocity" end
        end
      elseif is_rel_src then
        for i, mode_name in ipairs(list) do
          if mode_name == "absolute" then lbls[i] = "Relative" end
        end
      end
      self:show_list_overlay("MODE", lbls, idx)
    else
      local mode_id = t.mode or m.source.mode or "absolute"
      local pdef = t.parameter_id and self.dt2 and self.dt2.BY_ID[t.parameter_id] or nil
      local pmin, pmax = self.dt2.domain(pdef)
      local function edit_min()
        local hi = clamp_int(tonumber(t.max) or pmax, pmin, pmax)
        t.min = self:edit_domain_value("MIN", t.min, pmin, hi, d, pdef, {
          guided = force_guided,
          track = t.track,
          on_commit = function(v) t.min = v end,
        })
      end
      local function edit_max()
        local lo = clamp_int(tonumber(t.min) or pmin, pmin, pmax)
        t.max = self:edit_domain_value("MAX", t.max, lo, pmax, d, pdef, {
          guided = force_guided,
          track = t.track,
          on_commit = function(v) t.max = v end,
        })
      end
      local function edit_inv()
        local next_b, idx = step_clamped(BOOL_OPTS, t.invert == true, d)
        t.invert = next_b
        self:show_list_overlay("INVERT", BOOL_LABELS, idx)
      end
      local function edit_curve()
        local next_c, idx = step_clamped(CTRL_CURVES, t.curve or "linear", d)
        t.curve = next_c
        self:show_list_overlay("CURVE", build_mapped_labels(CTRL_CURVES, CURVE_LABELS), idx)
      end

      if mode_id == "set" or mode_id == "trigger" or mode_id == "momentary" then
        if p == 5 then
          t.max = self:edit_domain_value("VALUE", t.max, pmin, pmax, d, pdef, {
            guided = force_guided,
            track = t.track,
            on_commit = function(v)
              t.max = v
              if (tonumber(t.min) or pmin) > t.max then t.min = t.max end
            end,
          })
          if (tonumber(t.min) or pmin) > t.max then t.min = t.max end
        elseif p == 8 then
          local next_m, idx = step_clamped(CYCL_OPTS, t.mom == true, d)
          t.mom = next_m
          self:show_list_overlay("MOM", CYCL_LABELS, idx)
        else
          return
        end
      elseif mode_id == "attractor" then
        if m.source.type == "touch" then
          if p == 5 then edit_min()
          elseif p == 6 then edit_max()
          elseif p == 7 then
            local next_b, idx = step_clamped(ATTR_BEATS, tonumber(t.attr_beats) or 8, d)
            t.attr_beats = next_b
            self:show_list_overlay("RATE", ATTR_BEAT_LABELS, idx)
          elseif p == 8 then
            local next_r, idx = step_clamped(ATTR_REL_OPTS, t.attr_return == true, d)
            t.attr_return = next_r
            self:show_list_overlay("RELEASE", ATTR_REL_LABELS, idx)
          end
        elseif p == 5 then
          t.max = self:edit_domain_value("TARGET", t.max, pmin, pmax, d, pdef, {
            guided = force_guided,
            track = t.track,
            on_commit = function(v)
              t.max = v
              if (tonumber(t.min) or pmin) > t.max then t.min = t.max end
            end,
          })
          if (tonumber(t.min) or pmin) > t.max then t.min = t.max end
        elseif p == 6 then
          local next_b, idx = step_clamped(ATTR_BEATS, tonumber(t.attr_beats) or 8, d)
          t.attr_beats = next_b
          self:show_list_overlay("RATE", ATTR_BEAT_LABELS, idx)
        elseif p == 7 then edit_curve()
        elseif p == 8 then
          local next_r, idx = step_clamped(ATTR_REL_OPTS, t.attr_return == true, d)
          t.attr_return = next_r
          self:show_list_overlay("RELEASE", ATTR_REL_LABELS, idx)
        end
      elseif mode_id == "aftertouch" then
        if p == 5 then
          t.max = self:edit_domain_value("TARGET", t.max, pmin, pmax, d, pdef, {
            guided = force_guided,
            track = t.track,
            on_commit = function(v)
              t.max = v
              if (tonumber(t.min) or pmin) > t.max then t.min = t.max end
            end,
          })
          if (tonumber(t.min) or pmin) > t.max then t.min = t.max end
        elseif p == 6 then
          edit_curve()
        else
          return
        end
      elseif mode_id == "toggle" then
        if p == 5 then edit_min()
        elseif p == 6 then edit_max()
        elseif p == 8 then edit_inv()
        else return end
      elseif mode_id == "nudge" then
        if p == 5 then edit_min()
        elseif p == 6 then edit_max()
        elseif p == 7 then
          local max_step = math.max(1, math.min(64, pmax - pmin))
          local cur_s = (t.invert and -1 or 1) * clamp_int(tonumber(t.nudge_step) or 1, 1, max_step)
          local nxt = cur_s + d
          if cur_s < 0 and nxt >= 0 then
            nxt = nxt + 1
          elseif cur_s > 0 and nxt <= 0 then
            nxt = nxt - 1
          end
          nxt = clamp_int(nxt, -max_step, max_step)
          if nxt == 0 then nxt = (d >= 0) and 1 or -1 end
          t.invert = (nxt < 0)
          t.nudge_step = math.abs(nxt)
          self:show_slider_overlay("STEP", nxt, -max_step, max_step)
        elseif p == 8 then
          local next_c, idx = step_clamped(CYCL_OPTS, t.nudge_cycle == true, d)
          t.nudge_cycle = next_c
          self:show_list_overlay("CYCLE", CYCL_LABELS, idx)
        end
      elseif self.mc.is_relative_src(m.source) and mode_id == "absolute" then
        if p == 5 then edit_min()
        elseif p == 6 then edit_max()
        elseif p == 7 then
          local next_es, idx = step_clamped(ENC_SCALES, tonumber(t.enc_scale) or 1, d)
          t.enc_scale = next_es
          clear_mapping_pickups(r, m)
          self:show_list_overlay("STEP", ENC_SCALE_LABELS, idx)
        elseif p == 8 then edit_inv() end
      else
        if p == 5 then edit_min()
        elseif p == 6 then edit_max()
        elseif p == 7 then edit_curve()
        elseif p == 8 then edit_inv() end
      end
    end
  end

  -- Draft edits stay isolated from router until explicit K3 SAVE.
end

local FDBK_DEST_TYPES = { "cc", "note", "nrpn", "pitchbend", "channel-pressure", "poly-pressure", "program" }
local FDBK_MODE_SHORT = {
  value = "VAL",
  gate = "GAT",
  range = "RNG",
  ["k2-led"] = "K2",
}
local FDBK_COLOR_SHORT = {
  off = "OFF",
  red = "RED",
  amber = "AMB",
  green = "GRN",
}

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
  rule.on_color = d1.on_color
  rule.off_color = d1.off_color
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
        on_color = rule.on_color or "green",
        off_color = rule.off_color or "off",
        invert = rule.invert == true,
      },
    }
  end
  return rule.dests
end

function Model:ensure_fdbk_draft()
  if self.fdbk_draft then
    return self.fdbk_draft
  end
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
  self.fdbk_draft = nil
  self.fdbk_draft_is_new = false
  self.fdbk_draft_idx = nil
  self:clear_edit_overlay()
  local cnt = #(r.feedback_rules or {})
  st.fdbk_rule_idx = clamp_int(st.fdbk_rule_idx or 1, 1, math.max(1, cnt))
  st.fdbk_sect = 1
  st.fdbk_param = 1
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
  self.on_save()
  local synced = false
  if saved and saved.enabled and saved.source then
    local lv
    if r.meta and r.meta.is_sys_source(saved.source) then
      lv = r.meta.get_sys_value(r, saved.source.parameter_id)
    else
      lv = r.param_state and r.param_state[r:state_key(saved.source)]
    end
    if lv ~= nil then
      r:send_feedback_rule(saved, lv)
    end
    if r.sync_targets and not (r.meta and r.meta.is_sys_source(saved.source)) then
      synced = r:sync_targets({ saved.source }, { silent = true }) == true
    end
  end
  self:show_toast(synced and "SAVED + SYNC" or "SAVED")
  return saved
end

function Model:fdbk_context()
  local st = self.state
  local r = self.router
  local rules = r.feedback_rules or {}
  local count = #rules
  local is_draft = (self.fdbk_draft ~= nil)
  if not is_draft and count == 0 then
    st.fdbk_rule_idx = 1
    st.fdbk_sect = 1
    st.fdbk_param = 1
    return {
      count = 0,
      rule_idx = 0,
      map_idx = 0,
      rule = nil,
      enabled = false,
      is_draft = false,
      draft_is_new = false,
      sect = 1,
      dst_idx = 1,
      dst_count = 0,
      param = 1,
      learn_side = (r.learn and r.learn.active) and st.fdbk_learn_side or nil,
      src_cells = {},
      dst_cells = {},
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
    st.fdbk_rule_idx = rule_idx
    rule = rules[rule_idx]
  end
  local dests = ensure_fdbk_dests(rule)
  local dst_count = #dests
  local tab = clamp_int(st.fdbk_tab or 1, 1, 3)
  st.fdbk_tab = tab
  local dst_idx = clamp_int(st.fdbk_dst_idx or 1, 1, math.max(1, dst_count))
  st.fdbk_dst_idx = dst_idx
  local max_param = (tab == 1) and 1 or ((tab == 2) and 4 or 8)
  local param_idx = clamp_int(st.fdbk_param or 1, 1, max_param)
  st.fdbk_param = param_idx
  local sect = (tab == 3) and (1 + dst_idx) or 1
  st.fdbk_sect = sect

  local src = rule.source or {}
  local meta = r.meta
  local src_spec = (meta and meta.resolve_spec) and meta.resolve_spec(self.dt2, src)
    or (src.parameter_id and self.dt2 and self.dt2.BY_ID[src.parameter_id])
  local smin, smax = self.dt2.domain(src_spec)
  local trk_str, sec_str, par_str, live_val
  if meta and meta.is_sys_source(src) then
    local sdef = meta.SYS_BY_ID[src.parameter_id]
    trk_str = "SYS"
    sec_str = "SYS"
    par_str = sdef and sdef.short or "---"
    live_val = meta.get_sys_value(r, src.parameter_id)
  else
    local p = src_spec
    local is_fx = (p and p.is_fx) or (src.track == "fx")
    trk_str = is_fx and "FX" or (src.track == "auto" and "AUT" or (src.track == "current" and "CUR" or tostring(src.track or 1)))
    local sec_name = (p and p.section) or "Filter"
    sec_str = CTRL_SEC_SHORT[sec_name] or string.upper(string.sub(sec_name, 1, 3))
    par_str = format_ctrl_param_short(p, src.parameter_id)
    live_val = r.param_state and src.parameter_id and r.param_state[r:state_key(src)] or nil
  end
  local now_str = (live_val ~= nil) and self.dt2.format_short(src_spec, live_val) or "--"

  local src_cells = {
    { key = "TRK", val = trk_str },
    { key = "SEC", val = sec_str },
    { key = "PAR", val = par_str },
    { key = "NOW", val = now_str, readonly = true },
  }

  local d = dests[dst_idx]
  local dst_cells = {}
  if d then
    local dtype = d.type or "cc"
    local has_val = (dtype ~= "pitchbend" and dtype ~= "channel-pressure" and dtype ~= "program")
    local mode = d.fb_mode or "value"
    dst_cells[1] = { key = "PRT",  val = d.port and tostring(d.port) or "---" }
    dst_cells[2] = { key = "CH",   val = tostring(d.channel or 1) }
    dst_cells[3] = { key = "TYPE", val = CTRL_SRC_TYPE_SHORT[dtype] or "CC" }
    dst_cells[4] = { key = "VAL",  val = has_val and tostring(d.number or 0) or "-", readonly = not has_val }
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
    elseif mode == "k2-led" then
      local min_thr = (smin == 0 and smax > 0) and 1 or smin
      local thr_v = clamp_int(tonumber(d.threshold) or min_thr, min_thr, smax)
      dst_cells[6] = { key = "THR", val = self.dt2.format_short(src_spec, thr_v) }
      dst_cells[7] = { key = "ON",  val = FDBK_COLOR_SHORT[d.on_color or "green"] or "GRN" }
      dst_cells[8] = { key = "OFF", val = FDBK_COLOR_SHORT[d.off_color or "off"] or "OFF" }
    else
      dst_cells[6] = { key = "MIN", val = tostring(tonumber(d.min) or 0) }
      dst_cells[7] = { key = "MAX", val = tostring(tonumber(d.max) or 127) }
      dst_cells[8] = { key = "INV", val = (d.invert == true) and "YES" or "NO" }
    end
  end

  local learn_side = nil
  if r.learn and r.learn.active and st.fdbk_learn_side then
    learn_side = st.fdbk_learn_side
  end

  local src_summary = string.format("%s %s =%s", trk_str, par_str, now_str)
  local dst_items = {}
  for di, dobj in ipairs(dests) do
    local dt_s = CTRL_SRC_TYPE_SHORT[dobj.type or "cc"] or "CC"
    local dv_s = (dobj.type ~= "pitchbend" and dobj.type ~= "channel-pressure" and dobj.type ~= "program")
      and (" " .. tostring(dobj.number or 0)) or ""
    local dm_s = FDBK_MODE_SHORT[dobj.fb_mode or "value"] or "VAL"
    dst_items[di] = {
      idx = di,
      trk = "P" .. tostring(dobj.port or 2) .. " C" .. tostring(dobj.channel or 1),
      par = dt_s .. dv_s,
      mode = dm_s,
      range = "",
      now = "",
    }
  end

  local readonly = (tab == 1)
    or (tab == 2 and param_idx == 4)
    or (tab == 3 and dst_cells[param_idx] and dst_cells[param_idx].readonly == true)
    or false

  return {
    count = count,
    rule_idx = rule_idx,
    map_idx = rule_idx,
    rule = rule,
    enabled = rule.enabled ~= false,
    is_draft = is_draft,
    draft_is_new = (is_draft and self.fdbk_draft_is_new) == true,
    tab = tab,
    sect = sect,
    dst_idx = dst_idx,
    dst_count = dst_count,
    param = param_idx,
    readonly = readonly,
    learn_side = learn_side,
    src_cells = src_cells,
    dst_cells = dst_cells,
    src_summary = src_summary,
    dst_items = dst_items,
  }
end

local FDBK_MODE_LABELS = {
  value = "Value",
  gate = "Gate",
  range = "Range",
  ["k2-led"] = "K2 LED",
}
local COLOR_LABELS = {
  off = "Off",
  red = "Red",
  amber = "Amber",
  green = "Green",
}

function Model:fdbk_add_rule()
  local st = self.state
  local r = self.router
  if r.learn and r.learn.active then
    r:stop_learn()
    st.fdbk_learn_side = nil
  end
  self:clear_edit_overlay()
  local next_cc = clamp_int((#(r.feedback_rules or {}) % 127) + 1, 1, 127)
  local first_p = catalog.first_ctrl_port(r)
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
        on_color = "green",
        off_color = "off",
        invert = false,
      },
    },
    enabled = true,
  }
  self.fdbk_draft.name = r:build_feedback_name(self.fdbk_draft)
  self.fdbk_draft_is_new = true
  self.fdbk_draft_idx = #(r.feedback_rules or {}) + 1
  st.fdbk_tab = 2
  st.fdbk_dst_idx = 1
  st.fdbk_sect = 1
  st.fdbk_param = 1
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
  local base_port = (base and tonumber(base.port) and tonumber(base.port) >= 2) and tonumber(base.port) or 2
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
    on_color = base and base.on_color or "green",
    off_color = base and base.off_color or "off",
    invert = false,
  }
  sync_feedback_primary(rule)
  rule.name = r:build_feedback_name(rule)
  st.fdbk_tab = 3
  st.fdbk_dst_idx = #dests
  st.fdbk_sect = 1 + #dests
  st.fdbk_param = 1
  self:show_toast("ADD DEST " .. #dests)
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

  if ctx.tab == 1 or ctx.tab == 2 then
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
      local pname = r.port_name and evt.port and r.port_name(evt.port) or nil
      d_obj.port_name = (pname and pname ~= "" and pname ~= "none") and pname or nil
      d_obj.channel = evt.channel or 1
      d_obj.type = evt.type or "cc"
      d_obj.number = evt.number or 0
      if ctx.dst_idx == 1 then
        sync_feedback_primary(rule)
      end
      rule.name = r:build_feedback_name(rule)
      st.fdbk_learn_side = nil
      self:show_toast("DST LEARNED")
    end)
    self:show_toast("LEARN DST...")
  end
end

function Model:fdbk_edit_value(d, force_guided)
  if d == 0 then return end
  local rule = self:ensure_fdbk_draft()
  if not rule then return end
  local ctx = self:fdbk_context()
  local r = self.router
  if r.learn and r.learn.active then
    r:stop_learn()
    self.state.fdbk_learn_side = nil
  end

  if ctx.tab == 1 then
    return
  elseif ctx.tab == 2 then
    local src = rule.source
    local p = ctx.param
    if p <= 3 then
      self:edit_dt2_target_cell(p, d, src, function()
        rule.name = r:build_feedback_name(rule)
      end, { is_fdbk = true, rule = rule })
    elseif p == 4 then
      return
    end
  else
    local dests = ensure_fdbk_dests(rule)
    local d_obj = dests[ctx.dst_idx]
    if not d_obj then return end
    local src_spec = (r.meta and r.meta.resolve_spec) and r.meta.resolve_spec(self.dt2, rule.source)
      or (rule.source and rule.source.parameter_id and self.dt2 and self.dt2.BY_ID[rule.source.parameter_id])
    local smin, smax = self.dt2.domain(src_spec)
    local p = ctx.param
    local mode = d_obj.fb_mode or "value"
    if p == 1 then
      local port_opts = catalog.get_port_opts(r, false, tonumber(d_obj.port))
      local nxt, idx = step_clamped(port_opts, tonumber(d_obj.port) or port_opts[1], d)
      d_obj.port = nxt
      local pname = r.port_name and r.port_name(nxt) or nil
      d_obj.port_name = (pname and pname ~= "" and pname ~= "none") and pname or nil
      self:show_list_overlay("PORT", catalog.build_port_labels(r, port_opts), idx)
    elseif p == 2 then
      d_obj.channel = clamp_int((tonumber(d_obj.channel) or 1) + d, 1, 16)
      self:show_slider_overlay("CHANNEL", d_obj.channel, 1, 16)
    elseif p == 3 then
      local nxt, idx = step_clamped(FDBK_DEST_TYPES, d_obj.type or "cc", d)
      d_obj.type = nxt
      if nxt == "pitchbend" or nxt == "channel-pressure" or nxt == "program" then
        d_obj.number = 0
      elseif nxt == "nrpn" then
        d_obj.number = clamp_int(d_obj.number or 0, 0, 16383)
      else
        d_obj.number = clamp_int(d_obj.number or 0, 0, 127)
      end
      self:show_list_overlay("TYPE", build_mapped_labels(FDBK_DEST_TYPES, TYPE_LABELS), idx)
    elseif p == 4 then
      if d_obj.type == "pitchbend" or d_obj.type == "channel-pressure" or d_obj.type == "program" then
        return
      elseif d_obj.type == "nrpn" then
        local step = (math.abs(d) >= 2) and (d * 32) or d
        d_obj.number = clamp_int((tonumber(d_obj.number) or 0) + step, 0, 16383)
        self:show_slider_overlay("VALUE", d_obj.number, 0, 16383)
      else
        d_obj.number = clamp_int((tonumber(d_obj.number) or 0) + d, 0, 127)
        self:show_slider_overlay("VALUE", d_obj.number, 0, 127)
      end
    elseif p == 5 then
      local list = self.mc.FEEDBACK_MODES
      local prev_mode = mode
      local nxt, idx = step_clamped(list, mode, d)
      d_obj.fb_mode = nxt
      if nxt == "range" and prev_mode ~= "range" then
        d_obj.min = smin
        d_obj.max = smax
      elseif nxt ~= "range" and prev_mode == "range" then
        d_obj.min = 0
        d_obj.max = 127
      end
      if nxt == "gate" or nxt == "k2-led" then
        local min_thr = (nxt == "k2-led" and smin == 0 and smax > 0) and 1 or smin
        if smin == 0 and smax == 1 then
          d_obj.threshold = 1
        else
          d_obj.threshold = clamp_int(tonumber(d_obj.threshold) or min_thr, min_thr, smax)
        end
      end
      self:show_list_overlay("MODE", build_mapped_labels(list, FDBK_MODE_LABELS), idx)
    elseif p == 6 then
      local function commit_fdbk_field(setter)
        return function(v)
          setter(v)
          if ctx.dst_idx == 1 then sync_feedback_primary(rule) end
          rule.name = r:build_feedback_name(rule)
        end
      end
      if mode == "gate" then
        d_obj.threshold = self:edit_domain_value("THRESH", d_obj.threshold, smin, smax, d, src_spec, {
          guided = force_guided,
          track = rule.source and rule.source.track,
          on_commit = commit_fdbk_field(function(v) d_obj.threshold = v end),
        })
      elseif mode == "k2-led" then
        local min_thr = (smin == 0 and smax > 0) and 1 or smin
        d_obj.threshold = self:edit_domain_value("THRESH", d_obj.threshold, min_thr, smax, d, src_spec, {
          guided = force_guided,
          track = rule.source and rule.source.track,
          on_commit = commit_fdbk_field(function(v) d_obj.threshold = v end),
        })
      elseif mode == "range" then
        local hi = clamp_int(tonumber(d_obj.max) or smax, smin, smax)
        d_obj.min = self:edit_domain_value("MIN", d_obj.min, smin, hi, d, src_spec, {
          guided = force_guided,
          track = rule.source and rule.source.track,
          on_commit = commit_fdbk_field(function(v) d_obj.min = v end),
        })
      else
        d_obj.min = clamp_int((tonumber(d_obj.min) or 0) + d, 0, 127)
        self:show_slider_overlay("MIN", d_obj.min, 0, 127)
      end
    elseif p == 7 then
      if mode == "gate" then
        d_obj.min = clamp_int((tonumber(d_obj.min) or 0) + d, 0, 127)
        self:show_slider_overlay("MIN", d_obj.min, 0, 127)
      elseif mode == "k2-led" then
        local cols = self.mc.K2_COLORS
        local nxt, idx = step_clamped(cols, d_obj.on_color or "green", d)
        d_obj.on_color = nxt
        self:show_list_overlay("ON COLOR", build_mapped_labels(cols, COLOR_LABELS), idx)
      elseif mode == "range" then
        local lo = clamp_int(tonumber(d_obj.min) or smin, smin, smax)
        d_obj.max = self:edit_domain_value("MAX", d_obj.max, lo, smax, d, src_spec, {
          guided = force_guided,
          track = rule.source and rule.source.track,
          on_commit = function(v)
            d_obj.max = v
            if ctx.dst_idx == 1 then sync_feedback_primary(rule) end
            rule.name = r:build_feedback_name(rule)
          end,
        })
      else
        d_obj.max = clamp_int((tonumber(d_obj.max) or 127) + d, 0, 127)
        self:show_slider_overlay("MAX", d_obj.max, 0, 127)
      end
    elseif p == 8 then
      if mode == "gate" then
        d_obj.max = clamp_int((tonumber(d_obj.max) or 127) + d, 0, 127)
        self:show_slider_overlay("MAX", d_obj.max, 0, 127)
      elseif mode == "k2-led" then
        local cols = self.mc.K2_COLORS
        local nxt, idx = step_clamped(cols, d_obj.off_color or "off", d)
        d_obj.off_color = nxt
        self:show_list_overlay("OFF COLOR", build_mapped_labels(cols, COLOR_LABELS), idx)
      elseif mode == "range" then
        d_obj.out_val = clamp_int((tonumber(d_obj.out_val) or 127) + d, 0, 127)
        self:show_slider_overlay("OUT VAL", d_obj.out_val, 0, 127)
      else
        local nxt, idx = step_clamped(BOOL_OPTS, d_obj.invert == true, d)
        d_obj.invert = nxt
        self:show_list_overlay("INVERT", BOOL_LABELS, idx)
      end
    end
    if ctx.dst_idx == 1 then
      sync_feedback_primary(rule)
    end
    rule.name = r:build_feedback_name(rule)
  end

  local lv
  if r.meta and r.meta.is_sys_source(rule.source) then
    lv = r.meta.get_sys_value(r, rule.source.parameter_id)
  else
    lv = r.param_state and r.param_state[r:state_key(rule.source)]
  end
  if lv ~= nil then
    self:schedule_fb_preview(rule, lv)
  end
end

local STNG_SYNC_MODES = { "smart", "active", "full" }
local STNG_STARTUP_MODES = { "needed", "always", "off" }
local STNG_REL_FALLBACKS = { "center", "wait" }
local STNG_POLL_MODES = { "off", "1/4", "1/8", "1/16" }

function Model:open_settings_overlay(opts)
  local st = self.state
  local r = self.router
  st.settings_overlay = true
  self:clear_edit_overlay()
  st.stng_col = clamp_int(st.stng_col or 1, 1, 5)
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

function Model:stng_edit_value(d)
  if d == 0 then return end
  local st = self.state
  local r = self.router
  local col = clamp_int(st.stng_col or 1, 1, 5)

  if col == 1 then
    r.config.sync_on_pc = step_clamped(BOOL_OPTS, r.config.sync_on_pc == true, d)
  elseif col == 2 then
    r.config.sync_mode = step_clamped(STNG_SYNC_MODES, r.config.sync_mode or "smart", d)
  elseif col == 3 then
    r.config.startup_sync = step_clamped(STNG_STARTUP_MODES, r.config.startup_sync or "needed", d)
  elseif col == 4 then
    r.config.rel_fallback = step_clamped(STNG_REL_FALLBACKS, r.config.rel_fallback or "center", d)
  elseif col == 5 then
    r.config.active_track_poll = step_clamped(STNG_POLL_MODES, r.config.active_track_poll or "off", d)
    r.next_active_track_poll_at = 0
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
  local chs = {}
  for t = 1, 16 do
    chs[t] = (r.config.track_channels and r.config.track_channels[t]) or t
  end
  return {
    col = clamp_int(st.stng_col or 1, 1, 5),
    cols = {
      { key = "PC", val = r.config.sync_on_pc and "AUTO" or "MAN" },
      { key = "SYNC", val = mode_short },
      { key = "BOOT", val = boot_short },
      { key = "REL", val = rel_short },
      { key = "TRK", val = poll_short },
    },
    active_track = r.active_track,
    auto_channel = r.config.auto_channel or 0,
    fx_channel = r.config.fx_channel or 0,
    track_channels = chs,
    mcfg = r.dt2_midi_config,
    diag = r.get_dt2_diagnostics and r:get_dt2_diagnostics() or { ready = false, ok = false, issues = {} },
    reading = (r.pending_sync ~= nil and r.pending_sync.expected_type == self.sx.PROJECT_SETTINGS_RESPONSE),
  }
end

function Model:build_main_items()
  local st = self.state
  local r = self.router
  local sec = self:active_section()

  if sec.id == "PRFL" then
    local items = {
      { kind = "new_profile", label = "+ NEW", value = "", active = true },
    }
    for _, name in ipairs(st.prfl_list or {}) do
      local is_cur = (name == r.config.active_profile)
      items[#items + 1] = {
        kind = "profile",
        name = name,
        label = name,
        value = is_cur and (r.dirty and "ACT*" or "ACT") or "",
        active = is_cur,
      }
    end
    st.prfl_idx = clamp_int(st.prfl_idx or 1, 1, #items)
    return {
      cursor = st.prfl_idx,
      items = items,
    }
  elseif sec.id == "CTRL" then
    local ctx = self:ctrl_context()
    return {
      cursor = math.max(1, ctx.map_idx),
      items = {},
      ctrl = ctx,
    }
  elseif sec.id == "FDBK" then
    local ctx = self:fdbk_context()
    return {
      cursor = math.max(1, ctx.rule_idx),
      items = {},
      fdbk = ctx,
    }
  else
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
        if cnorm == nil and ps and ps.last_norm ~= nil then
          cnorm = ps.last_norm
        end
        if ctrl_norm == nil and cnorm ~= nil then
          ctrl_norm = cnorm
        end
        local pickup_norm = is_pickup_wait and anchor_val and self.dt2.normalize(p, anchor_val) or nil
        local val_txt = (val ~= nil) and self.dt2.format_value(p, val) or "--"
        if is_pickup_wait then
          val_txt = "?" .. self.dt2.format_short(p, anchor_val or 0)
        end
        dests[#dests + 1] = {
          norm = dt2_norm,
          has_value = (val ~= nil) or is_pickup_wait,
          pickup_waiting = is_pickup_wait,
          pickup_norm = pickup_norm,
          value = val_txt,
        }
      end

      local d1 = dests[1] or { norm = 0, has_value = false, pickup_waiting = false, value = "--" }
      local label
      local marquee_loop = nil
      local marquee_offset_px = 0
      local marquee_scrolls = false
      if is_macro then
        label = self:build_macro_ticker(m)
        local full_w = (#label > 0) and (#label * 4 - 1) or 0
        if full_w > 70 then
          marquee_scrolls = true
          marquee_loop = label .. "   " .. label
          local cycle_px = (#label + 3) * 4
          local dwell_ms = 700
          local period_ms = dwell_ms + (cycle_px * 50)
          local t_in = now % period_ms
          if t_in >= dwell_ms then
            marquee_offset_px = math.min(cycle_px - 1, math.floor((t_in - dwell_ms) / 50))
          end
        end
      else
        label = self:format_target_live_label(targets[1], false)
      end

      items[#items + 1] = {
        id = m.id,
        is_macro = is_macro,
        is_latest = (latest_id ~= nil) and (m.id == latest_id) or (latest_id == nil and map_rank == 1),
        label = label,
        marquee_loop = marquee_loop,
        marquee_offset_px = marquee_offset_px,
        marquee_scrolls = marquee_scrolls,
        value = is_macro and "" or d1.value,
        norm = d1.norm,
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
      cursor = st.live_idx,
      items = items,
      enter_ratio = enter_ratio,
      map_count = #(r.mappings or {}),
    }
  end
end

function Model:build_controls(main_info)
  local st = self.state
  local r = self.router
  local sec = self:active_section()
  local shift = st.shift == true
  local cursor = main_info and main_info.cursor or 1

  local controls = {
    { key = "K2", label = "-", active = false, hot = false },
    { key = "K3", label = "-", active = false, hot = false },
    { key = "K1h", label = "SHIFT", active = true, hot = shift },
    { key = "K2h", label = "-", active = false, hot = false },
    { key = "K3h", label = "-", active = false, hot = false },
    { key = "E1", label = shift and "PAGE" or "-", active = shift, hot = false },
    { key = "E2", label = "ROW", active = true, hot = false },
    { key = "E3", label = "-", active = false, hot = false },
  }

  local function set(k, lbl, active, hot)
    for _, c in ipairs(controls) do
      if c.key == k then
        c.label = lbl
        c.active = (active ~= false) and (lbl ~= "-")
        c.hot = hot == true
        return
      end
    end
  end

  if st.confirm then
    set("K1h", "-", false)
    set("K2", "CANCEL", true, false)
    set("K2h", "-", false)
    set("K3", "OK", true, false)
    set("K3h", "-", false)
    set("E1", "-", false)
    set("E2", "-", false)
    set("E3", "-", false)
    return controls
  end

  if st.guided_editor then
    local ge, active_spec = self:guided_view()
    local has_mach = (ge and ge.views ~= nil and #ge.views > 1)
    local can_val = (active_spec ~= nil and active_spec.na ~= true)
    set("K1h", "-", false)
    set("K2", "CANCEL", true, false)
    set("K2h", "-", false)
    set("K3", can_val and "OK" or "-", can_val, false)
    set("K3h", "-", false)
    set("E1", "-", false)
    set("E2", has_mach and "MACH" or "-", has_mach)
    set("E3", can_val and "VAL" or "-", can_val, can_val)
    return controls
  end

  if sec.id == "PRFL" then
    local chosen = (cursor > 1 and st.prfl_list) and st.prfl_list[cursor - 1] or nil
    local can_del = (chosen ~= nil and chosen ~= r.config.active_profile)
    local can_clone = (r.config.active_profile ~= nil and r.config.active_profile ~= "")
    if shift then
      set("K2", "DT DESC", true)
      set("K3", "AZ DESC", true)
      set("K2h", "-", false)
      set("K3h", "-", false)
      set("E1", "PAGE", true)
      set("E2", "-", false)
      set("E3", "-", false)
    else
      set("K2", "DT ASC", true)
      set("K3", "AZ ASC", true)
      set("K2h", can_del and "DELETE" or "-", can_del)
      set("K3h", (cursor == 1) and "CREATE" or "LOAD", true)
      set("E1", "SCROLL", true)
      local sp = math.min(1, math.abs(st.prfl_save_accum or 0) / ACTION_SCROLL_THRESHOLD)
      local dp = can_clone and math.min(1, math.abs(st.prfl_dup_accum or 0) / ACTION_SCROLL_THRESHOLD) or 0
      set("E2", "SAVE", true, sp > 0)
      controls[7].progress = sp
      set("E3", can_clone and "CLONE" or "-", can_clone, can_clone and dp > 0)
      controls[8].progress = dp
    end
  elseif sec.id == "CTRL" then
    local ctx = (main_info and main_info.ctrl) or self:ctrl_context()
    local has_map = (ctx.count or 0) > 0
    local learning = (r.learn and r.learn.active) == true
    local can_del_dst = has_map and ctx.sect >= 2 and (ctx.dst_count or 0) > 1
    if shift then
      if ctx.is_draft then
        set("K2", "CANCEL", true)
        set("K3", "SAVE", true, true)
      else
        set("K2", has_map and (ctx.enabled and "OFF" or "ON") or "-", has_map)
        set("K3", "+ NEW", true)
      end
      set("K2h", (has_map and not ctx.is_draft) and "DELETE" or "-", has_map and not ctx.is_draft)
      set("K3h", can_del_dst and "DEL DST" or "-", can_del_dst)
      set("E1", "PAGE", true)
      set("E2", (has_map and not ctx.is_watch) and (ctx.snap_include and "SNP Y" or "SNP N") or "-", has_map and not ctx.is_watch)
      set("E3", (has_map and not ctx.readonly) and "GUIDE" or "-", has_map and not ctx.readonly)
    else
      set("K2", learning and "STOP" or "TAB <", has_map and (learning or (ctx.tab or 1) > 1), learning)
      set("K3", "TAB >", has_map and (ctx.tab or 1) < 3)
      set("K2h", learning and "CANCEL" or "LEARN", true, learning)
      set("K3h", has_map and "+ DEST" or "+ NEW", true)
      set("E1", ctx.is_draft and "-" or "MAP", has_map and not ctx.is_draft)
      set("E2", (ctx.tab == 1) and "DEST" or "PARAM", has_map)
      set("E3", (has_map and not ctx.readonly) and "VALUE" or "-", has_map and not ctx.readonly)
    end
  elseif sec.id == "FDBK" then
    local ctx = (main_info and main_info.fdbk) or self:fdbk_context()
    local has_rule = (ctx.count or 0) > 0
    local learning = (r.learn and r.learn.active) == true
    local can_del_dst = has_rule and ctx.sect >= 2 and (ctx.dst_count or 0) > 1
    if shift then
      if ctx.is_draft then
        set("K2", "CANCEL", true)
        set("K3", "SAVE", true, true)
      else
        set("K2", has_rule and (ctx.enabled and "OFF" or "ON") or "-", has_rule)
        set("K3", "+ NEW", true)
      end
      set("K2h", (has_rule and not ctx.is_draft) and "DELETE" or "-", has_rule and not ctx.is_draft)
      set("K3h", can_del_dst and "DEL DST" or (has_rule and "+ DEST" or "-"), has_rule)
      set("E1", "PAGE", true)
      set("E2", "-", false)
      set("E3", "-", false)
    else
      set("K2", learning and "STOP" or "TAB <", has_rule and (learning or (ctx.tab or 1) > 1), learning)
      set("K3", "TAB >", has_rule and (ctx.tab or 1) < 3)
      set("K2h", learning and "CANCEL" or "LEARN", true, learning)
      set("K3h", has_rule and "PUSH ALL" or "+ NEW", true)
      set("E1", ctx.is_draft and "-" or "RULE", has_rule and not ctx.is_draft)
      set("E2", (ctx.tab == 1) and "DEST" or "PARAM", has_rule)
      set("E3", (has_rule and not ctx.readonly) and "VALUE" or "-", has_rule and not ctx.readonly)
    end
  elseif sec.id == "LIVE" then
    local slot = clamp_int(st.live_slot or 1, 1, 4)
    local has_snap = (r.snapshots and r.snapshots[slot] ~= nil)
    local has_lstsnc = (r.snapshots and r.snapshots[0] ~= nil)
    if shift then
      set("K2", "LSTSNC", has_lstsnc)
      set("K3", "LOAD S" .. slot, has_snap)
      set("K2h", "-", false)
      set("K3h", "-", false)
      set("E1", "PAGE", true)
      local mp = (r.morph and r.morph.active) and (r.morph.pos or 0) or 0
      set("E2", "MRPH LS", has_lstsnc, r.morph and r.morph.target_slot == 0 and mp > 0)
      set("E3", "MRPH S" .. slot, has_snap, r.morph and r.morph.target_slot == slot and mp > 0)
    else
      local sp = math.min(1, math.abs(st.live_sync_accum or 0) / ACTION_SCROLL_THRESHOLD)
      local ap = math.min(1, math.abs(st.live_arm_accum or 0) / ACTION_SCROLL_THRESHOLD)
      set("K2", "-", false)
      set("K3", "-", false)
      set("K2h", has_snap and "CLEAR" or "-", has_snap)
      set("K3h", has_snap and "OVERRIDE" or "SAVE", true)
      set("E1", "SLOT", true)
      set("E2", "SYNC", true, sp > 0)
      controls[7].progress = sp
      set("E3", r.config.armed and "ARM" or "SAFE", true, (r.config.armed == true) or (ap > 0))
      controls[8].progress = ap
    end
  end

  local now = r.now_ms()
  local HOLD_VIS_DELAY_MS = 60
  local function apply_key_hot(down_at, long_fired, tap_c, hold_c, suppressed)
    if down_at == nil or suppressed then return end
    local elapsed = math.max(0, now - down_at)
    local reached = long_fired or (elapsed >= HOLD_MS)
    if reached then
      if hold_c and hold_c.active then
        hold_c.hot = true
        hold_c.progress = 1
      elseif tap_c and tap_c.active then
        tap_c.hot = true
      end
    else
      if tap_c and tap_c.active then
        tap_c.hot = true
      end
      if hold_c and hold_c.active and elapsed >= HOLD_VIS_DELAY_MS then
        hold_c.progress = math.min(1, (elapsed - HOLD_VIS_DELAY_MS) / (HOLD_MS - HOLD_VIS_DELAY_MS))
      end
    end
  end

  apply_key_hot(self.k2_down_at, self.k2_long_fired, controls[1], controls[4], self.k2_turned_e1)
  apply_key_hot(self.k3_down_at, self.k3_long_fired, controls[2], controls[5], false)

  return controls
end

function Model:snapshot()
  local st = self.state
  local r = self.router
  local now = r.now_ms()
  if r.active_snap_slot and st.live_slot ~= r.active_snap_slot then
    st.live_slot = clamp_int(r.active_snap_slot, 1, 4)
  end
  local active_sec, active_idx = self:active_section()

  local sections = {}
  for i, s in ipairs(M.SECTIONS) do
    sections[i] = {
      id = s.id,
      short = s.short,
      title = s.title,
      active = (i == active_idx),
    }
  end

  local main_info = self:build_main_items()
  local controls = self:build_controls(main_info)

  local ports = {}
  for p = 1, 4 do
    local name = r.port_name(p)
    local connected = (name ~= nil and name ~= "" and name ~= "none")
    local ts = r.port_activity[p]
    ports[p] = {
      port = p,
      connected = connected,
      hot = ts ~= nil and (now - ts < 220),
      is_dt2 = (p == r.config.dt2_port),
    }
  end

  local snap_slots = {}
  for slot = 0, 4 do
    local s = r.snapshots and r.snapshots[slot]
    snap_slots[slot] = {
      filled = (s ~= nil),
    }
  end

  local prfl_action = nil
  if active_sec.id == "PRFL" then
    local sa = math.abs(st.prfl_save_accum or 0)
    local da = math.abs(st.prfl_dup_accum or 0)
    if sa > 0 then
      prfl_action = { text = "SAVING...", progress = math.min(1, sa / ACTION_SCROLL_THRESHOLD) }
    elseif da > 0 then
      prfl_action = { text = "CLONING...", progress = math.min(1, da / ACTION_SCROLL_THRESHOLD) }
    end
  elseif active_sec.id == "LIVE" then
    local lsa = math.abs(st.live_sync_accum or 0)
    local laa = math.abs(st.live_arm_accum or 0)
    if lsa > 0 then
      prfl_action = { text = "SYNCING...", progress = math.min(1, lsa / ACTION_SCROLL_THRESHOLD) }
    elseif laa > 0 then
      prfl_action = { text = r.config.armed and "SAFE..." or "ARMING...", progress = math.min(1, laa / ACTION_SCROLL_THRESHOLD) }
    elseif r.morph and r.morph.target_slot ~= nil and now < (self.live_morph_until or 0) then
      local mslot = r.morph.target_slot
      local mlbl = (mslot == 0) and "LS" or ("S" .. tostring(mslot))
      local mpct = math.floor((r.morph.pos or 0) * 100 + 0.5)
      prfl_action = { text = string.format("MORPH %s %d%%", mlbl, mpct), progress = r.morph.pos or 0 }
    end
  end

  local show_toast = st.toast and now < (st.toast_until or 0)
  local show_overlay = st.edit_overlay and now < (st.edit_overlay_until or 0)
  local syncing = (r.pending_sync ~= nil and not r.pending_sync.silent) or ((r.sync_pending_until or 0) > now)
  return {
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
    syncing = syncing,
    sync_phase = syncing and (math.floor(now / 50) % 8) or 0,
    sync_status = syncing and r.last_sync_status or nil,
    controls = controls,
    header = {
      title = show_toast and st.toast or active_sec.title,
      is_toast = show_toast == true,
      armed = r.config.armed == true,
      active_profile = r.config.active_profile,
      dirty = r.dirty == true,
      prfl_sort = st.prfl_sort,
      prfl_action = prfl_action,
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
  self:show_toast("SAVED " .. target)
end

function Model:clone_current_profile()
  local r = self.router
  if not self.storage then return end
  if not r.config.active_profile or r.config.active_profile == "" then return end
  local dup_name = self.storage.generate_profile_name()
  self.storage.save_profile(dup_name, r:export_profile_data())
  r.config.active_profile = dup_name
  r:clear_dirty()
  self:refresh_profiles(dup_name)
  self.on_save()
  self:show_toast("CLONE " .. dup_name)
end

function Model:enc(n, d)
  local st = self.state
  local r = self.router

  if st.confirm then return end

  if st.guided_editor then
    self:guided_enc(n, d)
    return
  end

  if st.settings_overlay then
    if n == 1 or n == 2 then
      st.stng_col = clamp_int((st.stng_col or 1) + d, 1, 5)
      self:schedule_save()
    elseif n == 3 then
      self:stng_edit_value(d)
    end
    self.on_change()
    return
  end

  -- Global section switching: Shift (K1) + E1
  if n == 1 and st.shift then
    self:switch_section(d)
    return
  end

  local sec = self:active_section()

  if sec.id == "PRFL" then
    local max_rows = math.max(1, 1 + #(st.prfl_list or {}))
    if n == 1 then
      st.prfl_idx = clamp_int((st.prfl_idx or 1) + d, 1, max_rows)
    elseif n == 2 and not st.shift then
      self:step_accum("prfl_save_accum", "prfl_save_accum_at", "prfl_save", d, true, function()
        self:save_current_profile()
      end, ACTION_SCROLL_THRESHOLD, ACTION_COOLDOWN_MS)
    elseif n == 3 and not st.shift then
      local can_clone = (r.config.active_profile ~= nil and r.config.active_profile ~= "")
      if can_clone then
        self:step_accum("prfl_dup_accum", "prfl_dup_accum_at", "prfl_dup", d, true, function()
          self:clone_current_profile()
        end, ACTION_SCROLL_THRESHOLD, ACTION_COOLDOWN_MS)
      end
    end
  elseif sec.id == "CTRL" then
    local ctx = self:ctrl_context()
    if ctx.count > 0 then
      if n == 1 then
        if self.ctrl_draft then
          self:show_toast("SAVE/ESC FIRST")
          return
        end
        self:clear_edit_overlay()
        if r.learn and r.learn.active then
          r:stop_learn()
          st.ctrl_learn_side = nil
        end
        st.ctrl_map_idx = clamp_int(ctx.map_idx + d, 1, ctx.count)
      elseif n == 2 and not st.shift then
        self:clear_edit_overlay()
        if ctx.tab == 1 then
          st.ctrl_dst_idx = clamp_int(ctx.dst_idx + d, 1, math.max(1, ctx.dst_count))
        elseif ctx.tab == 2 then
          st.ctrl_param = clamp_int(ctx.param + d, 1, 8)
        else
          local np = ctx.param + d
          if np > 8 and ctx.dst_idx < ctx.dst_count then
            st.ctrl_dst_idx = ctx.dst_idx + 1
            st.ctrl_param = 1
          elseif np < 1 and ctx.dst_idx > 1 then
            st.ctrl_dst_idx = ctx.dst_idx - 1
            st.ctrl_param = 8
          else
            st.ctrl_param = clamp_int(np, 1, 8)
          end
        end
      elseif n == 2 and st.shift then
        if ctx.is_watch then
          self:show_toast("WATCH ALWAYS SNP")
        else
          local want = (d > 0)
          if want and r.count_snapshot_keys then
            local cur_m = self:ensure_ctrl_draft()
            if cur_m then
              local sim = r.clone_mapping_copy and r:clone_mapping_copy(cur_m) or cur_m
              sim.snap_include = true
              local ridx = nil
              if not self.ctrl_draft_is_new then
                ridx = clamp_int(self.ctrl_draft_idx or st.ctrl_map_idx or 1, 1, math.max(1, #(r.mappings or {})))
              end
              if r:count_snapshot_keys(sim, ridx) > (r.MAX_SNAP_PARAMS or 24) then
                self:show_toast("SNAP LIMIT (" .. (r.MAX_SNAP_PARAMS or 24) .. ")")
                self.on_change()
                return
              end
            end
          end
          local m = self:ensure_ctrl_draft()
          if m then
            m.snap_include = want
            self:show_list_overlay("SNAPSHOT", BOOL_LABELS, want and 2 or 1)
          end
        end
      elseif n == 3 and not st.shift then
        self:ctrl_edit_value(d)
      elseif n == 3 and st.shift then
        self:ctrl_edit_value(d, true)
      end
    end
  elseif sec.id == "FDBK" then
    local ctx = self:fdbk_context()
    if ctx.count > 0 then
      if n == 1 then
        if self.fdbk_draft then
          self:show_toast("SAVE/ESC FIRST")
          return
        end
        self:clear_edit_overlay()
        if r.learn and r.learn.active then
          r:stop_learn()
          st.fdbk_learn_side = nil
        end
        st.fdbk_rule_idx = clamp_int(ctx.rule_idx + d, 1, ctx.count)
      elseif n == 2 and not st.shift then
        self:clear_edit_overlay()
        if ctx.tab == 1 then
          st.fdbk_dst_idx = clamp_int(ctx.dst_idx + d, 1, math.max(1, ctx.dst_count))
        elseif ctx.tab == 2 then
          st.fdbk_param = clamp_int(ctx.param + d, 1, 4)
        else
          local np = ctx.param + d
          if np > 8 and ctx.dst_idx < ctx.dst_count then
            st.fdbk_dst_idx = ctx.dst_idx + 1
            st.fdbk_param = 1
          elseif np < 1 and ctx.dst_idx > 1 then
            st.fdbk_dst_idx = ctx.dst_idx - 1
            st.fdbk_param = 8
          else
            st.fdbk_param = clamp_int(np, 1, 8)
          end
        end
      elseif n == 3 and not st.shift then
        self:fdbk_edit_value(d)
      elseif n == 3 and st.shift then
        self:fdbk_edit_value(d, true)
      end
    end
  elseif sec.id == "LIVE" then
    if n == 1 then
      local next_slot = clamp_int((st.live_slot or 1) + d, 1, 4)
      if next_slot ~= st.live_slot and r.morph and r.morph.target_slot and r.morph.target_slot ~= 0 and r.reset_morph then
        r:reset_morph()
        self.live_morph_until = 0
      end
      if r.set_active_snap_slot then
        r:set_active_snap_slot(next_slot)
      else
        r.active_snap_slot = next_slot
      end
      st.live_slot = next_slot
      self:schedule_save()
    elseif n == 2 and st.shift then
      if r.step_morph then
        local ok, reason = r:step_morph(d, 0, { from_controller = false })
        if ok then
          self.live_morph_until = r.now_ms() + 900
        elseif reason == "safe" then
          self:show_toast("SAFE: NOT SENT")
        elseif reason == "empty" then
          self:show_toast("LSTSNC EMPTY")
        end
      end
    elseif n == 3 and st.shift then
      local slot = clamp_int(st.live_slot or 1, 1, 4)
      if r.step_morph then
        local ok, reason = r:step_morph(d, slot, { from_controller = false })
        if ok then
          self.live_morph_until = r.now_ms() + 900
        elseif reason == "safe" then
          self:show_toast("SAFE: NOT SENT")
        elseif reason == "empty" then
          self:show_toast("S" .. slot .. " EMPTY")
        end
      end
    elseif n == 2 and not st.shift then
      self:step_accum("live_sync_accum", "live_sync_accum_at", "live_sync", d, true, function()
        r:request_snapshot(nil, { refresh_settings = true })
        self:show_toast("SYNCING...")
      end, ACTION_SCROLL_THRESHOLD, ACTION_COOLDOWN_MS)
    elseif n == 3 and not st.shift then
      self:step_accum("live_arm_accum", "live_arm_accum_at", "live_arm", d, true, function()
        if r.set_armed then
          r:set_armed(not r.config.armed)
        else
          r.config.armed = not r.config.armed
        end
        self.on_save()
        self:show_toast(r.config.armed and "ARMED" or "SAFE MODE")
      end, ACTION_SCROLL_THRESHOLD, ACTION_COOLDOWN_MS)
    end
  end
  self.on_change()
end

function Model:handle_short_k2()
  local st = self.state
  local r = self.router
  local sec = self:active_section()

  if sec.id == "PRFL" then
    local idx = st.prfl_idx or 1
    local keep_name = (idx > 1 and st.prfl_list) and st.prfl_list[idx - 1] or nil
    st.prfl_sort = st.shift and "date_desc" or "date_asc"
    self:refresh_profiles(keep_name, idx == 1)
    self.on_save()
    self:show_toast(SORT_LABELS[st.prfl_sort])
    return
  elseif sec.id == "CTRL" then
    local ctx = self:ctrl_context()
    if ctx.count > 0 then
      if st.shift then
        if self.ctrl_draft then
          if r.learn and r.learn.active then
            r:stop_learn()
            st.ctrl_learn_side = nil
          end
          self:discard_ctrl_draft()
          self:show_toast("CANCELLED")
        else
          local target_m = r.mappings[ctx.map_idx]
          if target_m and target_m.enabled == false and target_m.snap_include ~= false and r.count_snapshot_keys then
            local sim = r:clone_mapping_copy(target_m)
            sim.enabled = true
            if r:count_snapshot_keys(sim, ctx.map_idx) > (r.MAX_SNAP_PARAMS or 24) then
              self:show_toast("SNAP LIMIT (" .. (r.MAX_SNAP_PARAMS or 24) .. ")")
              return
            end
          end
          r:toggle_mapping(ctx.map_idx)
          self.on_save()
        end
      elseif r.learn and r.learn.active then
        r:stop_learn()
        st.ctrl_learn_side = nil
        self:show_toast("LEARN STOP")
      else
        self:clear_edit_overlay()
        st.ctrl_tab = clamp_int(ctx.tab - 1, 1, 3)
        local max_p = (st.ctrl_tab == 1) and 1 or 8
        st.ctrl_param = clamp_int(st.ctrl_param or 1, 1, max_p)
      end
    end
  elseif sec.id == "FDBK" then
    local ctx = self:fdbk_context()
    if ctx.count > 0 then
      if st.shift then
        if self.fdbk_draft then
          if r.learn and r.learn.active then
            r:stop_learn()
            st.fdbk_learn_side = nil
          end
          self:discard_fdbk_draft()
          self:show_toast("CANCELLED")
        else
          r:toggle_feedback_rule(ctx.rule_idx)
          self.on_save()
        end
      elseif r.learn and r.learn.active then
        r:stop_learn()
        st.fdbk_learn_side = nil
        self:show_toast("LEARN STOP")
      else
        self:clear_edit_overlay()
        st.fdbk_tab = clamp_int(ctx.tab - 1, 1, 3)
        local max_p = (st.fdbk_tab == 1) and 1 or ((st.fdbk_tab == 2) and 4 or 8)
        st.fdbk_param = clamp_int(st.fdbk_param or 1, 1, max_p)
      end
    end
  elseif sec.id == "LIVE" then
    if st.shift then
      local snap0 = r.snapshots and r.snapshots[0]
      if snap0 then
        local n = r:recall_snapshot(0)
        self:show_toast("LOAD LSTSNC (" .. n .. ")")
      else
        self:show_toast("LSTSNC EMPTY")
      end
    end
    return
  else
    r.config.armed = not r.config.armed
    self.on_save()
  end
  self.on_change()
end

function Model:handle_long_k2()
  local st = self.state
  local r = self.router
  local sec = self:active_section()

  if st.confirm then return end

  if sec.id == "CTRL" then
    local ctx = self:ctrl_context()
    if st.shift then
      if ctx.count > 0 and not ctx.is_draft then
        self:ask_confirm("DEL MAP #" .. ctx.map_idx .. "?", function()
          r:delete_mapping(ctx.map_idx)
          st.ctrl_map_idx = clamp_int(ctx.map_idx, 1, math.max(1, #r.mappings))
          st.ctrl_sect = 1
          st.ctrl_param = 1
          self.on_save()
          self:show_toast("DELETED MAP")
        end)
      end
    else
      self:ctrl_toggle_learn()
    end
  elseif sec.id == "FDBK" then
    local ctx = self:fdbk_context()
    if st.shift then
      if ctx.count > 0 and not ctx.is_draft then
        self:ask_confirm("DEL RULE #" .. ctx.rule_idx .. "?", function()
          r:delete_feedback_rule(ctx.rule_idx)
          st.fdbk_rule_idx = clamp_int(ctx.rule_idx, 1, math.max(1, #(r.feedback_rules or {})))
          st.fdbk_sect = 1
          st.fdbk_param = 1
          self.on_save()
          self:show_toast("DELETED RULE")
        end)
      end
    else
      self:fdbk_toggle_learn()
    end
  elseif sec.id == "LIVE" and not st.shift then
    local slot = clamp_int(st.live_slot or 1, 1, 4)
    if r.snapshots and r.snapshots[slot] ~= nil then
      self:ask_confirm("CLEAR SNAP " .. slot .. "?", function()
        r:clear_snapshot(slot)
        self.on_save()
        self:show_toast("CLEARED S" .. slot)
      end)
    end
  elseif sec.id == "PRFL" and not st.shift and self.storage then
    local idx = st.prfl_idx or 1
    local chosen = (idx > 1 and st.prfl_list) and st.prfl_list[idx - 1] or nil
    if chosen and chosen == r.config.active_profile then
      self:show_toast("ACTIVE LOCKED")
      return
    end
    if chosen then
      self:ask_confirm("DEL " .. string.upper(chosen) .. "?", function()
        if self.storage.delete_profile(chosen) then
          self:refresh_profiles(nil, true)
          self.on_save()
          self:show_toast("DEL " .. chosen)
        end
      end)
    end
  end
end

function Model:handle_short_k3()
  local st = self.state
  local r = self.router
  local sec = self:active_section()

  if sec.id == "PRFL" then
    local idx = st.prfl_idx or 1
    local keep_name = (idx > 1 and st.prfl_list) and st.prfl_list[idx - 1] or nil
    st.prfl_sort = st.shift and "name_desc" or "name_asc"
    self:refresh_profiles(keep_name, idx == 1)
    self.on_save()
    self:show_toast(SORT_LABELS[st.prfl_sort])
  elseif sec.id == "CTRL" then
    local ctx = self:ctrl_context()
    if st.shift then
      if self.ctrl_draft then
        self:save_ctrl_draft()
      else
        self:ctrl_add_mapping()
      end
    elseif ctx.count > 0 then
      self:clear_edit_overlay()
      if r.learn and r.learn.active then
        r:stop_learn()
        st.ctrl_learn_side = nil
      end
      st.ctrl_tab = clamp_int(ctx.tab + 1, 1, 3)
      local max_p = (st.ctrl_tab == 1) and 1 or 8
      st.ctrl_param = clamp_int(st.ctrl_param or 1, 1, max_p)
    end
  elseif sec.id == "FDBK" then
    local ctx = self:fdbk_context()
    if st.shift then
      if self.fdbk_draft then
        self:save_fdbk_draft()
      else
        self:fdbk_add_rule()
      end
    elseif ctx.count > 0 then
      self:clear_edit_overlay()
      if r.learn and r.learn.active then
        r:stop_learn()
        st.fdbk_learn_side = nil
      end
      st.fdbk_tab = clamp_int(ctx.tab + 1, 1, 3)
      local max_p = (st.fdbk_tab == 1) and 1 or ((st.fdbk_tab == 2) and 4 or 8)
      st.fdbk_param = clamp_int(st.fdbk_param or 1, 1, max_p)
    end
  elseif sec.id == "LIVE" then
    if st.shift then
      local slot = clamp_int(st.live_slot or 1, 1, 4)
      local snap = r.snapshots and r.snapshots[slot]
      local lbl = "S" .. slot
      if snap then
        if not r.config.armed then
          self:show_toast("SAFE: NOT SENT")
        else
          local n = r:recall_snapshot(slot)
          self:show_toast("LOAD " .. lbl .. " (" .. n .. ")")
        end
      else
        self:show_toast(lbl .. " EMPTY")
      end
    end
  end
end

function Model:handle_long_k3()
  local st = self.state
  local r = self.router
  local sec = self:active_section()

  if st.confirm then return end

  if sec.id == "CTRL" then
    local ctx = self:ctrl_context()
    if st.shift then
      if ctx.count > 0 and ctx.tab == 3 and ctx.dst_count > 1 then
        local d_idx = ctx.dst_idx
        self:ask_confirm("DEL DST " .. d_idx .. "?", function()
          local m = self:ensure_ctrl_draft()
          if not m or #(m.targets or {}) <= 1 then return end
          table.remove(m.targets, d_idx)
          m.name = r:build_mapping_name(m.targets)
          st.ctrl_dst_idx = clamp_int(d_idx, 1, #m.targets)
          st.ctrl_param = clamp_int(st.ctrl_param, 1, 8)
          self:show_toast("DELETED DST")
        end)
      end
    else
      self:ctrl_add_dest()
    end
  elseif sec.id == "FDBK" then
    local ctx = self:fdbk_context()
    if st.shift then
      if ctx.count > 0 and ctx.tab == 3 and ctx.dst_count > 1 then
        local d_idx = ctx.dst_idx
        self:ask_confirm("DEL DST " .. d_idx .. "?", function()
          local rule = self:ensure_fdbk_draft()
          if not rule or #(rule.dests or {}) <= 1 then return end
          table.remove(rule.dests, d_idx)
          sync_feedback_primary(rule)
          rule.name = r:build_feedback_name(rule)
          st.fdbk_dst_idx = clamp_int(d_idx, 1, #rule.dests)
          st.fdbk_param = clamp_int(st.fdbk_param, 1, 8)
          self:show_toast("DELETED DST")
        end)
      elseif ctx.count > 0 then
        self:fdbk_add_dest()
      end
    else
      if self.fdbk_draft then
        self:fdbk_add_dest()
      elseif ctx.count == 0 then
        self:fdbk_add_rule()
      else
        local n = r:refresh_all_feedback()
        self:show_toast("PUSH: " .. n)
      end
    end
  elseif sec.id == "LIVE" and not st.shift then
    local slot = clamp_int(st.live_slot or 1, 1, 4)
    local function do_capture()
      local snap = r:capture_snapshot(slot)
      if not snap or (snap.count or 0) == 0 then
        r:clear_snapshot(slot)
        self:show_toast("NO DATA - SYNC")
        return
      end
      self.on_save()
      self:show_toast("SAVED S" .. slot .. " (" .. (snap and snap.count or 0) .. ")")
    end
    if r.snapshots and r.snapshots[slot] ~= nil then
      self:ask_confirm("OVERWRITE S" .. slot .. "?", do_capture)
    else
      do_capture()
    end
  elseif sec.id == "PRFL" and not st.shift and self.storage then
    local idx = st.prfl_idx or 1
    if idx == 1 then
      local function do_create()
        local new_name = self.storage.generate_profile_name()
        local empty_data = { schema = 2, mappings = {}, feedback_rules = {}, snapshots = {} }
        self.storage.save_profile(new_name, empty_data)
        r.config.active_profile = new_name
        r:load_profile_data(empty_data)
        self:refresh_profiles(new_name)
        self.on_save()
        self:show_toast("NEW " .. new_name)
      end
      if r.dirty then
        self:ask_confirm("UNSAVED! NEW?", do_create)
      else
        do_create()
      end
    else
      local chosen = st.prfl_list and st.prfl_list[idx - 1]
      if chosen then
        local function do_load()
          local data = self.storage.load_profile(chosen)
          if not data then
            self:show_toast("BAD PROFILE FILE")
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
          self:show_toast("LOAD " .. chosen)
        end
        if r.dirty then
          self:ask_confirm("UNSAVED! LOAD?", do_load)
        else
          do_load()
        end
      end
    end
  end
end

function Model:key(n, z)
  local st = self.state
  local now = self.router.now_ms()

  if st.confirm then
    if n == 1 then
      st.shift = (z == 1)
      self.on_change()
      return
    elseif n == 2 and z == 1 then
      self.k2_down_at = nil
      self.k2_long_fired = false
      self.k2_turned_e1 = false
      self:close_confirm()
      self:show_toast("CANCELLED")
      return
    elseif n == 3 and z == 1 then
      self.k3_down_at = nil
      self.k3_long_fired = false
      local fn = self.confirm_fn
      self:close_confirm()
      if fn then fn() end
      return
    end
    return
  end

  if st.guided_editor then
    if n == 1 then
      st.shift = (z == 1)
      self.on_change()
      return
    elseif z == 1 then
      if n == 2 then
        self:close_guided_editor(false)
      elseif n == 3 then
        self:close_guided_editor(true)
      end
    end
    return
  end

  local function check_all3_arm()
    if st.shift and self.k2_down_at ~= nil and self.k3_down_at ~= nil then
      if not self.all3_down_at and not self.all3_fired then
        self.all3_down_at = now
      end
    else
      self.all3_down_at = nil
      if not st.shift and self.k2_down_at == nil and self.k3_down_at == nil then
        self.all3_fired = false
      end
    end
  end

  if n == 1 then
    st.shift = (z == 1)
    if not st.shift then
      self.page_lock_until = nil
      if (st.page_accum or 0) ~= 0 then
        self.decay_at.page = now
      end
    end
    check_all3_arm()
    self.on_change()
    return
  end

  if n == 2 then
    if z == 1 then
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
      self:clear_edit_overlay()
      self.k3_down_at = now
      self.k3_long_fired = false
    elseif z == 0 then
      if self.k3_down_at and not self.k3_long_fired and not self.all3_fired then
        if st.settings_overlay then
          if self.router.ensure_dt2_port then
            self.router:ensure_dt2_port()
          end
          if self.router.is_dt2_connected and not self.router:is_dt2_connected() and (not self.router.port_name or self.router.port_name(self.router.config.dt2_port) == "none") then
            self.router.boot_no_dt2 = true
          elseif self.router.request_settings then
            self.router:request_settings({ silent = true, force = true, sync_on_ok = true })
          end
        else
          self:handle_short_k3()
        end
      end
      self.k3_down_at = nil
      self.k3_long_fired = false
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
  if self:sync_boot_overlay() then
    changed = true
  end

  if (r.last_meta_seq or 0) ~= (self.last_seen_meta_seq or 0) then
    self.last_seen_meta_seq = r.last_meta_seq
    local mev = r.last_meta_event
    if r.active_snap_slot and st.live_slot ~= r.active_snap_slot then
      st.live_slot = clamp_int(r.active_snap_slot, 1, 4)
    end
    if mev and mev.toast then
      self:show_toast(mev.toast)
    end
    if mev and mev.need_save then
      self:schedule_save()
    end
    changed = true
  end

  if (r.last_routed_seq or 0) ~= (self.last_seen_routed_seq or 0) then
    self.last_seen_routed_seq = r.last_routed_seq
    local ridx = r.last_routed_mapping_idx
    if self:active_section().id == "CTRL" and not self.ctrl_draft and not (r.learn and r.learn.active)
      and not st.confirm and not st.settings_overlay and not st.shift
      and ridx and ridx ~= st.ctrl_map_idx then
      st.ctrl_map_idx = ridx
      st.ctrl_sect = 1
      st.ctrl_param = 1
      changed = true
    end
  end
  changed = self:tick_accum("prfl_save_accum", "prfl_save_accum_at", "prfl_save", now, true, ACTION_DECAY_PER_SEC) or changed
  changed = self:tick_accum("prfl_dup_accum", "prfl_dup_accum_at", "prfl_dup", now, true, ACTION_DECAY_PER_SEC) or changed
  changed = self:tick_accum("live_sync_accum", "live_sync_accum_at", "live_sync", now, true, ACTION_DECAY_PER_SEC) or changed
  changed = self:tick_accum("live_arm_accum", "live_arm_accum_at", "live_arm", now, true, ACTION_DECAY_PER_SEC) or changed
  if self.pending_fb_preview_at and now >= self.pending_fb_preview_at then
    self:flush_fb_preview()
  end
  if self.pending_save_at and now >= self.pending_save_at then
    self:flush_save()
  end

  if st.toast and now >= (st.toast_until or 0) then
    st.toast = nil
    st.toast_until = 0
    changed = true
  end

  if st.edit_overlay and now >= (st.edit_overlay_until or 0) then
    st.edit_overlay = nil
    st.edit_overlay_until = 0
    changed = true
  end

  if (self.live_morph_until or 0) > 0 and now >= self.live_morph_until then
    self.live_morph_until = 0
    changed = true
  end

  if (self.router.pending_sync ~= nil and not self.router.pending_sync.silent) or ((self.router.sync_pending_until or 0) > now) then
    changed = true
  end

  if self:active_section().id == "LIVE" and not st.confirm then
    local recent = self:get_live_ordered_entries()
    local was_animating = (self.live_enter_at ~= nil)
    local enter_r = self:update_live_enter(now, recent)
    if enter_r > 0 or (was_animating and enter_r == 0) then
      changed = true
    else
      for _, e in ipairs(recent) do
        local m = e.mapping
        if m and #(m.targets or {}) > 1 then
          local ticker = self:build_macro_ticker(m)
          if (#ticker * 4 - 1) > 70 then
            changed = true
            break
          end
        end
      end
    end
  elseif self:active_section().id ~= "LIVE" then
    self.live_last_top_id = nil
    self.live_enter_at = nil
  end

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

  if self.k2_down_at and not self.k2_long_fired and not self.k2_turned_e1 and not self.all3_down_at and not st.settings_overlay then
    if (now - self.k2_down_at) >= HOLD_MS then
      self.k2_long_fired = true
      self:handle_long_k2()
      self.on_change()
      return
    else
      changed = true
    end
  end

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

  if changed then
    self.on_change()
  end
end

return M
