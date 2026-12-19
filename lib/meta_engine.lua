-- System meta-action engine & observable system states for greipr.
-- Allows MIDI controllers to trigger live system operations (Snapshots, Arm/Safe,
-- DT2 Sync, Push Feedback, Panic Reset) as `SYS` targets inside `CTRL` mappings,
-- and exposes live system state (`SYS:*`) to `FDBK` LED rules without polluting DT2 param_state.

local M = {}

local function clamp_int(v, lo, hi)
  v = tonumber(v) or lo
  if v < lo then return lo end
  if v > hi then return hi end
  return math.floor(v + 0.5)
end

M.LOAD_SLOT_OPTS = { "cur", 0, 1, 2, 3, 4 }
M.LOAD_SLOT_SHORT = { cur = "CUR", [0] = "LS", [1] = "S1", [2] = "S2", [3] = "S3", [4] = "S4" }
M.LOAD_SLOT_LABELS = { "Current", "Last Sync", "Slot 1", "Slot 2", "Slot 3", "Slot 4" }

M.SAVE_SLOT_OPTS = { "cur", 1, 2, 3, 4 }
M.SAVE_SLOT_SHORT = { cur = "CUR", [1] = "S1", [2] = "S2", [3] = "S3", [4] = "S4" }
M.SAVE_SLOT_LABELS = { "Current", "Slot 1", "Slot 2", "Slot 3", "Slot 4" }

M.SELECT_SLOT_OPTS = { 1, 2, 3, 4 }
M.SELECT_SLOT_SHORT = { [1] = "S1", [2] = "S2", [3] = "S3", [4] = "S4" }
M.SELECT_SLOT_LABELS = { "Slot 1", "Slot 2", "Slot 3", "Slot 4" }

M.ARM_VAL_OPTS = { "safe", "arm" }
M.ARM_VAL_SHORT = { safe = "SAFE", arm = "ARM" }
M.ARM_VAL_LABELS = { "SAFE", "ARM" }

M.SYNC_MODE_OPTS = { "cur", "smart", "active", "full" }
M.SYNC_MODE_SHORT = { cur = "CUR", smart = "SMRT", active = "ACT", full = "FULL" }
M.SYNC_MODE_LABELS = { "Current", "Smart", "Active", "Full" }

M.MORPH_TYPE_OPTS = { "cont", "all" }
M.MORPH_TYPE_SHORT = { cont = "CONT", all = "ALL" }
M.MORPH_TYPE_LABELS = { "Continuous", "All Params" }

M.ACTIONS = {
  {
    id = "meta.snap_load",
    short = "LOAD",
    label = "Load Snap",
    modes = { "trigger" },
    default_mode = "trigger",
    default_arg = "cur",
    default_arg2 = false,
    allow_in_safe = false,
  },
  {
    id = "meta.snap_save",
    short = "SAVE",
    label = "Save Snap",
    modes = { "trigger" },
    default_mode = "trigger",
    default_arg = "cur",
    default_arg2 = false,
    allow_in_safe = true,
  },
  {
    id = "meta.snap_slot",
    short = "SLOT",
    label = "Select Slot",
    modes = { "trigger", "nudge", "absolute" },
    default_mode = "trigger",
    default_arg = 1,
    default_arg2 = false,
    allow_in_safe = true,
  },
  {
    id = "meta.arm",
    short = "ARM",
    label = "Arm / Safe",
    modes = { "toggle", "set" },
    default_mode = "toggle",
    default_arg = "safe",
    default_arg2 = false,
    allow_in_safe = true,
  },
  {
    id = "meta.sync",
    short = "SYNC",
    label = "Sync DT2",
    modes = { "trigger" },
    default_mode = "trigger",
    default_arg = "cur",
    default_arg2 = true,
    allow_in_safe = true,
  },
  {
    id = "meta.push_fdbk",
    short = "PUSH",
    label = "Push Fdbk",
    modes = { "trigger" },
    default_mode = "trigger",
    default_arg = nil,
    default_arg2 = false,
    allow_in_safe = true,
  },
  {
    id = "meta.panic",
    short = "PNC",
    label = "Panic Reset",
    modes = { "trigger" },
    default_mode = "trigger",
    default_arg = nil,
    default_arg2 = false,
    allow_in_safe = true,
  },
  {
    id = "meta.morph",
    short = "MRPH",
    label = "Morph Snap",
    modes = { "absolute", "pickup" },
    default_mode = "absolute",
    default_arg = "cur",
    default_arg2 = "cont",
    allow_in_safe = false,
  },
}

M.BY_ID = {}
for _, a in ipairs(M.ACTIONS) do
  M.BY_ID[a.id] = a
end

local SYS_TOGGLE_VALUES = {
  { short = "OFF", label = "OFF" },
  { short = "ON",  label = "ON" },
}

local SYS_ARM_VALUES = {
  { short = "SAFE", label = "SAFE" },
  { short = "ARM",  label = "ARM" },
}

local SYS_SLOT_VALUES = {
  { short = "S1", label = "Slot 1" },
  { short = "S2", label = "Slot 2" },
  { short = "S3", label = "Slot 3" },
  { short = "S4", label = "Slot 4" },
}

M.SYS_STATES = {
  { id = "sys.armed",     short = "ARM",  label = "Armed State", kind = "toggle",     min = 0, max = 1,   values = SYS_ARM_VALUES },
  { id = "sys.snap_slot", short = "SLOT", label = "Snap Slot",   kind = "enum",       min = 1, max = 4,   values = SYS_SLOT_VALUES },
  { id = "sys.syncing",   short = "SYNC", label = "Sync Active", kind = "toggle",     min = 0, max = 1,   values = SYS_TOGGLE_VALUES },
  { id = "sys.snap_1",    short = "S1",   label = "Snap 1 Has",  kind = "toggle",     min = 0, max = 1,   values = SYS_TOGGLE_VALUES },
  { id = "sys.snap_2",    short = "S2",   label = "Snap 2 Has",  kind = "toggle",     min = 0, max = 1,   values = SYS_TOGGLE_VALUES },
  { id = "sys.snap_3",    short = "S3",   label = "Snap 3 Has",  kind = "toggle",     min = 0, max = 1,   values = SYS_TOGGLE_VALUES },
  { id = "sys.snap_4",    short = "S4",   label = "Snap 4 Has",  kind = "toggle",     min = 0, max = 1,   values = SYS_TOGGLE_VALUES },
  { id = "sys.lstsnc",    short = "LSNC", label = "LstSnc Has",  kind = "toggle",     min = 0, max = 1,   values = SYS_TOGGLE_VALUES },
  { id = "sys.morph",     short = "MRPH", label = "Morph Pos",   kind = "continuous", min = 0, max = 127 },
}

M.SYS_BY_ID = {}
for _, s in ipairs(M.SYS_STATES) do
  M.SYS_BY_ID[s.id] = s
end

function M.is_meta_target(t)
  if not t then return false end
  if t.parameter_id ~= nil and M.BY_ID[t.parameter_id] ~= nil then
    return true
  end
  return t.track == "sys" and (t.parameter_id == nil or M.SYS_BY_ID[t.parameter_id] == nil)
end

function M.is_sys_source(src)
  if not src then return false end
  if src.parameter_id ~= nil and M.SYS_BY_ID[src.parameter_id] ~= nil then
    return true
  end
  return src.track == "sys" and (src.parameter_id == nil or M.BY_ID[src.parameter_id] == nil)
end

-- Resolves the parameter specification for either a DT2 param or a SYS:* state.
function M.resolve_spec(dt2, tbl)
  if not tbl or not tbl.parameter_id then return nil end
  if M.is_sys_source(tbl) then
    return M.SYS_BY_ID[tbl.parameter_id]
  end
  return dt2 and dt2.BY_ID and dt2.BY_ID[tbl.parameter_id] or nil
end

function M.sys_state_key(state_id)
  if not state_id then return nil end
  return "SYS:" .. tostring(state_id)
end

function M.get_sys_value(r, state_id)
  if not r or not state_id then return nil end
  if state_id == "sys.armed" then
    return (r.config and r.config.armed) and 1 or 0
  elseif state_id == "sys.snap_slot" then
    return clamp_int(r.active_snap_slot or 1, 1, 4)
  elseif state_id == "sys.syncing" then
    return (r.pending_sync ~= nil and not r.pending_sync.silent) and 1 or 0
  elseif state_id == "sys.snap_1" then
    return (r.snapshots and r.snapshots[1] ~= nil) and 1 or 0
  elseif state_id == "sys.snap_2" then
    return (r.snapshots and r.snapshots[2] ~= nil) and 1 or 0
  elseif state_id == "sys.snap_3" then
    return (r.snapshots and r.snapshots[3] ~= nil) and 1 or 0
  elseif state_id == "sys.snap_4" then
    return (r.snapshots and r.snapshots[4] ~= nil) and 1 or 0
  elseif state_id == "sys.lstsnc" then
    return (r.snapshots and r.snapshots[0] ~= nil) and 1 or 0
  elseif state_id == "sys.morph" then
    return clamp_int((r.morph and r.morph.pos or 0) * 127, 0, 127)
  end
  return nil
end

function M.mode_allowed(action_def, mode)
  if not action_def or not mode then return false end
  for _, m in ipairs(action_def.modes or {}) do
    if m == mode then return true end
  end
  return false
end

function M.normalize_target(t)
  if not t then return t end
  local def = (t.parameter_id and M.BY_ID[t.parameter_id]) or M.ACTIONS[1]
  t.track = "sys"
  t.parameter_id = def.id
  if def.id == "meta.arm" then
    if t.mode == "momentary" then
      t.mode = "set"
      if t.mom == nil then t.mom = true end
    elseif t.mode == "trigger" or t.mode == "gate" then
      t.mode = "set"
    end
    t.mom = (t.mom == true)
  end
  if not M.mode_allowed(def, t.mode) then
    t.mode = def.default_mode
  end
  if def.id == "meta.snap_load" then
    local valid = false
    for _, v in ipairs(M.LOAD_SLOT_OPTS) do
      if v == t.meta_arg then valid = true break end
    end
    if not valid then t.meta_arg = def.default_arg end
  elseif def.id == "meta.snap_save" then
    local valid = false
    for _, v in ipairs(M.SAVE_SLOT_OPTS) do
      if v == t.meta_arg then valid = true break end
    end
    if not valid then t.meta_arg = def.default_arg end
  elseif def.id == "meta.snap_slot" then
    local n = tonumber(t.meta_arg)
    t.meta_arg = (n and n >= 1 and n <= 4) and math.floor(n) or def.default_arg
    for i, value in ipairs(t.nudge_values or {}) do
      t.nudge_values[i] = clamp_int(value, 1, 4)
    end
    if t.mode == "nudge" then
      t.min = clamp_int(tonumber(t.min) or 1, 1, 4)
      t.max = clamp_int(tonumber(t.max) or 4, 1, 4)
      t.attr_return = t.attr_return == true
    end
  elseif def.id == "meta.arm" then
    if t.meta_arg ~= "arm" and t.meta_arg ~= "safe" then
      t.meta_arg = def.default_arg
    end
  elseif def.id == "meta.sync" then
    local valid = false
    for _, v in ipairs(M.SYNC_MODE_OPTS) do
      if v == t.meta_arg then valid = true break end
    end
    if not valid then t.meta_arg = def.default_arg end
    if t.meta_arg2 == nil then t.meta_arg2 = def.default_arg2 end
  elseif def.id == "meta.panic" then
    if t.meta_arg2 == nil then t.meta_arg2 = def.default_arg2 end
  elseif def.id == "meta.morph" then
    local valid = false
    for _, v in ipairs(M.LOAD_SLOT_OPTS) do
      if v == t.meta_arg then valid = true break end
    end
    if not valid then t.meta_arg = def.default_arg end
    if t.meta_arg2 ~= "cont" and t.meta_arg2 ~= "all" then
      t.meta_arg2 = def.default_arg2
    end
    t.curve = t.curve or "linear"
  end
  if def.id ~= "meta.snap_slot" then t.nudge_values = nil end
  return t
end

function M.format_target(t)
  if not t then return "SYS ---" end
  local def = M.BY_ID[t.parameter_id]
  if not def then return "SYS ---" end
  if def.id == "meta.snap_load" then
    local lbl = M.LOAD_SLOT_SHORT[t.meta_arg] or "CUR"
    return "SYS Load " .. lbl
  elseif def.id == "meta.snap_save" then
    local lbl = M.SAVE_SLOT_SHORT[t.meta_arg] or "CUR"
    return "SYS Save " .. lbl
  elseif def.id == "meta.snap_slot" then
    if (t.mode or def.default_mode) == "trigger" then
      local lbl = M.SELECT_SLOT_SHORT[tonumber(t.meta_arg) or 1] or "S1"
      return "SYS Slot " .. lbl
    end
    return "SYS Slot"
  elseif def.id == "meta.arm" then
    local mode = t.mode or def.default_mode
    if mode == "trigger" then
      return (t.meta_arg == "arm") and "SYS Arm" or "SYS Safe"
    end
    return "SYS Arm/Safe"
  elseif def.id == "meta.sync" then
    return "SYS Sync"
  elseif def.id == "meta.push_fdbk" then
    return "SYS Push"
  elseif def.id == "meta.panic" then
    return "SYS Panic"
  elseif def.id == "meta.morph" then
    local lbl = M.LOAD_SLOT_SHORT[t.meta_arg] or "CUR"
    return "SYS Morph " .. lbl
  end
  return "SYS " .. (def.short or def.id)
end

function M.format_sys_source(src)
  if not src then return "SYS ---" end
  local def = M.SYS_BY_ID[src.parameter_id]
  if not def then return "SYS ---" end
  return "SYS " .. def.short
end

-- Suggests a matching FDBK source rule when mirroring a SYS CTRL mapping.
function M.mirror_sys_source(target)
  if not target or not M.is_meta_target(target) then return nil end
  local id = target.parameter_id
  if id == "meta.arm" then
    return {
      source = { track = "sys", parameter_id = "sys.armed" },
      fb_mode = "gate",
      min = 0,
      max = 127,
      threshold = 1,
    }
  elseif id == "meta.snap_slot" then
    local mode = target.mode or "trigger"
    local slot = clamp_int(target.meta_arg or 1, 1, 4)
    if mode == "trigger" then
      return {
        source = { track = "sys", parameter_id = "sys.snap_slot" },
        fb_mode = "range",
        min = slot,
        max = slot,
        out_val = 127,
      }
    end
    return {
      source = { track = "sys", parameter_id = "sys.snap_slot" },
      fb_mode = "value",
      min = 0,
      max = 127,
    }
  elseif id == "meta.snap_load" or id == "meta.snap_save" then
    local arg = target.meta_arg
    if arg == 0 then
      return {
        source = { track = "sys", parameter_id = "sys.lstsnc" },
        fb_mode = "gate",
        min = 0,
        max = 127,
        threshold = 1,
      }
    elseif type(arg) == "number" and arg >= 1 and arg <= 4 then
      return {
        source = { track = "sys", parameter_id = "sys.snap_" .. tostring(math.floor(arg)) },
        fb_mode = "gate",
        min = 0,
        max = 127,
        threshold = 1,
      }
    end
    return {
      source = { track = "sys", parameter_id = "sys.snap_slot" },
      fb_mode = "value",
      min = 0,
      max = 127,
    }
  elseif id == "meta.sync" then
    return {
      source = { track = "sys", parameter_id = "sys.syncing" },
      fb_mode = "gate",
      min = 0,
      max = 127,
      threshold = 1,
    }
  elseif id == "meta.morph" then
    return {
      source = { track = "sys", parameter_id = "sys.morph" },
      fb_mode = "value",
      min = 0,
      max = 127,
    }
  end
  return nil
end

local function resolve_slot(r, arg, allow_zero)
  if arg == "cur" or arg == nil then
    return clamp_int(r.active_snap_slot or 1, 1, 4)
  end
  local n = tonumber(arg)
  if n == 0 and allow_zero then return 0 end
  return clamp_int(n or 1, 1, 4)
end

-- Evaluates and executes a single meta-action target triggered by controller MIDI.
-- Emits `r:emit_meta_event(...)` only when executed from controller MIDI so UI toasts
-- fire exclusively for controller-initiated meta actions.
function M.route_target(r, mapping, target, idx, event)
  local def = target and target.parameter_id and M.BY_ID[target.parameter_id]
  if not def then return false end

  local mode = target.mode or def.default_mode
  if not M.mode_allowed(def, mode) then
    mode = def.default_mode
  end

  local pkey = (idx == 1) and mapping.id or (tostring(mapping.id) .. ":" .. tostring(idx))
  local rel_fmt = (r.mc and r.mc.is_relative_src and r.mc.is_relative_src(mapping.source)) and mapping.source.enc_fmt or nil
  local rel_delta = rel_fmt and r.mc.relative_delta(event.value, rel_fmt) or 0
  local is_note = (event.type == "note" or event.type == "noteoff")
  local is_press = is_note and (event.type == "note") or ((not is_note) and (event.value or 0) > 0)
  local is_release = is_note and (event.type == "noteoff") or ((not is_note) and (event.value or 0) == 0)
  local rising_edge = (rel_fmt ~= nil and rel_delta ~= 0) or (is_press and (is_note or not r.button_held[pkey]))

  if def.id == "meta.snap_load" then
    if rising_edge then
      r.button_held[pkey] = true
      local slot = resolve_slot(r, target.meta_arg, true)
      local lbl = (slot == 0) and "LSTSNC" or ("S" .. slot)
      local snap = r.snapshots and r.snapshots[slot]
      if not snap then
        r:emit_meta_event(def.id, lbl .. " EMPTY", false, false)
        return true
      end
      if not r.config.armed then
        r:emit_meta_event(def.id, "SAFE: NOT SENT", false, false)
        return true
      end
      local n = r:recall_snapshot(slot)
      r:emit_meta_event(def.id, "LOAD " .. lbl .. " (" .. n .. ")", true, false)
      return true
    elseif is_release then
      r.button_held[pkey] = false
    end
    return false
  elseif def.id == "meta.snap_save" then
    if rising_edge then
      r.button_held[pkey] = true
      local slot = resolve_slot(r, target.meta_arg, false)
      local snap = r:capture_snapshot(slot)
      if not snap or (snap.count or 0) == 0 then
        r:clear_snapshot(slot)
        r:emit_meta_event(def.id, "NO DATA - SYNC", false, false)
        return true
      end
      r:emit_meta_event(def.id, "SAVED S" .. slot .. " (" .. snap.count .. ")", true, true)
      return true
    elseif is_release then
      r.button_held[pkey] = false
    end
    return false
  elseif def.id == "meta.snap_slot" then
    if mode == "absolute" then
      if event.type == "noteoff" then return false end
      local norm = r.mc.clamp(tonumber(event.normalized) or 0, 0, 1)
      if target.invert then norm = 1 - norm end
      local next_slot = clamp_int(math.floor(norm * 4) + 1, 1, 4)
      if next_slot ~= (r.active_snap_slot or 1) then
        r:set_active_snap_slot(next_slot)
        r:emit_meta_event(def.id, "SLOT S" .. next_slot, true, true)
        return true
      end
      return false
    elseif mode == "nudge" then
      if rising_edge then
        if not rel_fmt then r.button_held[pkey] = true end
        local cur = clamp_int(r.active_snap_slot or 1, 1, 4)
        local step = clamp_int(tonumber(target.nudge_step) or 1, 1, 3)
        local backwards = rel_fmt ~= nil and rel_delta < 0
        local nxt, cursor
        if target.nudge_values then
          nxt, cursor = r:nudge_list_value(target, cur, backwards)
        else
          nxt = r.mc.nudge_value(cur, target.min or 1, target.max or 4, step, backwards, target.nudge_cycle == true)
        end
        r:set_active_snap_slot(nxt)
        if cursor then r.nudge_cursors[cursor.key] = cursor end
        r:emit_meta_event(def.id, "SLOT S" .. nxt, true, true)
        return true
      elseif is_release then
        r.button_held[pkey] = false
      end
      return false
    else -- "trigger"
      if rising_edge then
        r.button_held[pkey] = true
        local nxt = resolve_slot(r, target.meta_arg, false)
        r:set_active_snap_slot(nxt)
        r:emit_meta_event(def.id, "SLOT S" .. nxt, true, true)
        return true
      elseif is_release then
        r.button_held[pkey] = false
      end
      return false
    end
  elseif def.id == "meta.arm" then
    local target_armed = (target.meta_arg == "arm")
    if rel_fmt and rel_delta ~= 0 and (mode == "toggle" or mode == "gate") then
      local nxt = (rel_delta > 0)
      if mode == "gate" and not target_armed then nxt = not nxt end
      r:set_armed(nxt)
      r:emit_meta_event(def.id, nxt and "ARMED" or "SAFE MODE", true, true)
      return true
    end
    if mode == "toggle" then
      if rising_edge then
        r.button_held[pkey] = true
        local nxt = not r.config.armed
        r:set_armed(nxt)
        r:emit_meta_event(def.id, nxt and "ARMED" or "SAFE MODE", true, true)
        return true
      elseif is_release then
        r.button_held[pkey] = false
      end
      return false
    elseif mode == "set" or mode == "trigger" or mode == "momentary" then
      local is_mom = (mode == "momentary") or (mode == "set" and target.mom == true)
      if is_mom then
        if is_press then
          if not r.button_held[pkey] then
            r.meta_prev[pkey] = (r.config.armed == true)
            r.button_held[pkey] = true
            if r.config.armed ~= target_armed then
              r:set_armed(target_armed)
            end
            r:emit_meta_event(def.id, target_armed and "ARMED" or "SAFE MODE", true, true)
            return true
          end
        elseif is_release then
          if r.button_held[pkey] then
            local prev = r.meta_prev[pkey]
            r.button_held[pkey] = false
            r.meta_prev[pkey] = nil
            if prev ~= nil then
              r:set_armed(prev)
              r:emit_meta_event(def.id, prev and "ARMED" or "SAFE MODE", true, true)
              return true
            end
          end
        end
      else
        if rising_edge then
          r.button_held[pkey] = true
          r:set_armed(target_armed)
          r:emit_meta_event(def.id, target_armed and "ARMED" or "SAFE MODE", true, true)
          return true
        elseif is_release then
          r.button_held[pkey] = false
        end
      end
      return false
    elseif mode == "gate" then
      if is_press then
        r.button_held[pkey] = true
        if r.config.armed ~= target_armed then
          r:set_armed(target_armed)
          r:emit_meta_event(def.id, target_armed and "ARMED" or "SAFE MODE", true, true)
          return true
        end
      elseif is_release then
        r.button_held[pkey] = false
        local off_armed = not target_armed
        if r.config.armed ~= off_armed then
          r:set_armed(off_armed)
          r:emit_meta_event(def.id, off_armed and "ARMED" or "SAFE MODE", true, true)
          return true
        end
      end
      return false
    end
  elseif def.id == "meta.sync" then
    if rising_edge then
      r.button_held[pkey] = true
      if r.is_dt2_connected and not r:is_dt2_connected() then
        r:emit_meta_event(def.id, "DT2 NOT FOUND", false, false)
        return true
      end
      local was_busy = (r.pending_sync ~= nil)
      local sync_mode = (target.meta_arg and target.meta_arg ~= "cur") and target.meta_arg or nil
      r:request_snapshot(nil, {
        mode = sync_mode,
        refresh_settings = (target.meta_arg2 == true),
      })
      r:emit_meta_event(def.id, was_busy and "SYNC QUEUED" or "SYNCING...", true, false)
      return true
    elseif is_release then
      r.button_held[pkey] = false
    end
    return false
  elseif def.id == "meta.push_fdbk" then
    if rising_edge then
      r.button_held[pkey] = true
      local n = r:refresh_all_feedback()
      r:emit_meta_event(def.id, "PUSH: " .. n, true, false)
      return true
    elseif is_release then
      r.button_held[pkey] = false
    end
    return false
  elseif def.id == "meta.panic" then
    if rising_edge then
      r.button_held[pkey] = true
      local want_ls = (target.meta_arg2 == true)
      local res = r:panic_reset({ recall_lstsnc = want_ls })
      if want_ls and not r.config.armed then
        r:emit_meta_event(def.id, "PANIC (SAFE)", false, false)
      elseif want_ls and res.recalled > 0 then
        r:emit_meta_event(def.id, "PANIC+LS (" .. res.recalled .. ")", true, false)
      else
        r:emit_meta_event(def.id, "PANIC RESET", true, false)
      end
      return true
    elseif is_release then
      r.button_held[pkey] = false
    end
    return false
  elseif def.id == "meta.morph" then
    if event.type == "noteoff" then return false end
    local slot = resolve_slot(r, target.meta_arg, true)
    local lbl = (slot == 0) and "LS" or ("S" .. slot)
    if rel_fmt then
      if rel_delta == 0 then return false end
      local step_d = target.invert and -rel_delta or rel_delta
      local ok, reason = r:step_morph(step_d, slot, {
        curve = target.curve or "linear",
        discrete_mode = target.meta_arg2 or "cont",
        origin_source = mapping.source,
        from_controller = true,
      })
      if ok then
        local pct = math.floor((r.morph and r.morph.pos or 0) * 100 + 0.5)
        r:emit_meta_event(def.id, string.format("MRPH %s %d%%", lbl, pct), true, false)
        return true
      elseif reason == "safe" then
        r:emit_meta_event(def.id, "SAFE: NOT SENT", false, false)
      elseif reason == "empty" then
        r:emit_meta_event(def.id, lbl .. " EMPTY", false, false)
      end
      return false
    end
    local phys = r.mc.clamp(tonumber(event.normalized) or 0, 0, 1)
    if target.invert then phys = 1 - phys end
    if mode == "pickup" then
      local cur_pos = (r.morph and r.morph.target_slot == slot) and (r.morph.pos or 0) or 0
      local ps = r.pickup_state[pkey]
      if not ps then
        ps = { armed = math.abs(phys - cur_pos) <= (1 / 127), last_norm = phys }
        r.pickup_state[pkey] = ps
      end
      if not ps.armed then
        local prev = ps.last_norm or phys
        local crossed = math.abs(phys - cur_pos) <= (1 / 127) or ((prev - cur_pos) * (phys - cur_pos) <= 0)
        ps.last_norm = phys
        if crossed then
          ps.armed = true
        else
          return false
        end
      else
        ps.last_norm = phys
      end
    end
    local ok, reason = r:set_morph(phys, {
      slot = slot,
      curve = target.curve or "linear",
      discrete_mode = target.meta_arg2 or "cont",
      origin_source = mapping.source,
      from_controller = true,
    })
    if ok then
      local pct = math.floor(phys * 100 + 0.5)
      r:emit_meta_event(def.id, string.format("MRPH %s %d%%", lbl, pct), true, false)
      return true
    elseif reason == "safe" then
      r:emit_meta_event(def.id, "SAFE: NOT SENT", false, false)
    elseif reason == "empty" then
      r:emit_meta_event(def.id, lbl .. " EMPTY", false, false)
    end
    return false
  end

  return false
end

return M
