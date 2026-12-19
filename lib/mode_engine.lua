-- Mapping mode evaluation & glide engine for greipr.
-- Evaluates all 7 input modes (pickup, absolute, scale, glide, toggle, set, nudge)
-- plus relative encoders and tempo-synced glides.

local M = {}

function M.clear_mapping_runtime(r, m)
  if not m then return end
  local function clear_key(k)
    r.pickup_state[k] = nil
    r.scale_state[k] = nil
    if r.rel_base then r.rel_base[k] = nil end
    r.enc_accum[k] = nil
    r.button_held[k] = nil
    r.momentary_prev[k] = nil
    r.nudge_gate_origins[k] = nil
    if r.meta_prev then r.meta_prev[k] = nil end
    r.attractor_state[k] = nil
    r.last_ctrl_norm[k] = nil
  end
  clear_key(m.id)
  if r.touch_gate_held then r.touch_gate_held[m.id] = nil end
  if r.gate_deadlines then r.gate_deadlines[m.id] = nil end
  for i = 1, #(m.targets or {}) do
    clear_key(tostring(m.id) .. ":" .. tostring(i))
  end
end

function M.disarm_pickups_for(r, key, except_pkey)
  if not key then return end
  local val = r.param_state[key]
  for _, m in ipairs(r.mappings) do
    for idx, t in ipairs(m.targets) do
      local mode = t.mode or m.source.mode or "absolute"
      if r:state_key(t) == key then
        local pkey = (idx == 1) and m.id or (tostring(m.id) .. ":" .. tostring(idx))
        if pkey ~= except_pkey then
          if r.rel_base then r.rel_base[pkey] = nil end
          if mode == "pickup" then
            local ps = r.pickup_state[pkey]
            if ps then ps.armed = false end
          elseif mode == "scale" then
            local ss = r.scale_state and r.scale_state[pkey]
            if ss and val ~= nil then
              local pdef = r.dt2 and r.dt2.BY_ID[t.parameter_id] or nil
              local pmin, pmax = r.dt2 and r.dt2.domain(pdef) or 0, 127
              local lo = r.mc.clamp(tonumber(t.min) or pmin, pmin, pmax)
              local hi = r.mc.clamp(tonumber(t.max) or pmax, pmin, pmax)
              ss.armed = false
              ss.virt_norm = (hi ~= lo) and r.mc.clamp((val - lo) / (hi - lo), 0, 1) or 0
            end
          elseif mode == "glide" or mode == "attractor" then
            local ast = r.attractor_state[pkey]
            if ast and ast.phase == "return" then
              r.attractor_state[pkey] = nil
            end
          end
        end
      end
    end
  end
end

local function capture_gate_start(r, mapping, capture_range)
  for idx, target in ipairs(mapping.targets or {}) do
    local pkey = (idx == 1) and mapping.id or (tostring(mapping.id) .. ":" .. tostring(idx))
    local nudge = (target.mode or mapping.source.mode) == "nudge"
    local sys_slot = nudge and target.parameter_id == "meta.snap_slot"
    local key = r:state_key(target)
    local value = sys_slot and r.active_snap_slot or (key and r.param_state[key])
    local cursor_key = nudge and r:nudge_target_key(target)
    if value == nil and cursor_key then value = r.param_state[cursor_key] end
    if value ~= nil and (target.attr_return == true or (not nudge and target.mom == true)) then
      r.momentary_prev[pkey] = value
      if nudge then
        local track = (target.track == "auto" or target.track == "current") and r.active_track or target.track
        r.nudge_gate_origins[pkey] = {
          key = cursor_key,
          cursor = r.nudge_cursors[cursor_key],
          target = { track = track, parameter_id = target.parameter_id },
          sys_slot = sys_slot,
          pattern = r.current_pattern,
        }
      end
    end
    if capture_range and target.range_rel == true and value ~= nil then
      r.rel_base[pkey] = value
    end
  end
end

local function restore_nudge_gate(r, target, origin, previous_value, source, pkey)
  local restored
  if origin.sys_slot then
    restored = r:set_active_snap_slot(previous_value)
    r:emit_meta_event(target.parameter_id, "SLOT S" .. restored, true, true)
  elseif r.config.armed and (origin.pattern == nil or origin.pattern == r.current_pattern) then
    local dest = r:nudge_target_key(target) == origin.key and target or origin.target
    restored = r:send_target(dest, previous_value, source, pkey)
  end
  if restored == nil then return false end
  local cursor = origin.cursor
  r.nudge_cursors[origin.key] = cursor and cursor.value == restored and cursor or nil
  return true
end

local function close_gate_for_mapping(r, mapping, now)
  local changed = false
  for idx, target in ipairs(mapping.targets or {}) do
    local pkey = (idx == 1) and mapping.id or (tostring(mapping.id) .. ":" .. tostring(idx))
    if r.pickup_state then r.pickup_state[pkey] = nil end
    if r.scale_state then r.scale_state[pkey] = nil end
    if r.rel_base then r.rel_base[pkey] = nil end
    local nudge = (target.mode or mapping.source.mode) == "nudge"
    local origin = r.nudge_gate_origins[pkey]
    r.nudge_gate_origins[pkey] = nil
    local ast = r.attractor_state and r.attractor_state[pkey]
    if nudge then
      local previous_value = r.momentary_prev[pkey]
      r.momentary_prev[pkey] = nil
      r.button_held[pkey] = nil
      if origin and previous_value ~= nil and target.attr_return == true then
        if restore_nudge_gate(r, target, origin, previous_value, mapping.source, pkey) then changed = true end
      end
    elseif ast then
      ast.latched = false
      if r.momentary_prev then r.momentary_prev[pkey] = nil end
      if target.attr_return == true then
        local key = r:state_key(target)
        local cur = (key and r.param_state[key] ~= nil) and r.param_state[key] or ast.last_sent
        if cur == ast.base_val then
          r.attractor_state[pkey] = nil
        else
          ast.phase = "return"
          ast.start_val = cur
          ast.goal_val = ast.base_val
          ast.progress = 0
          ast.last_tick_at = now
          ast.last_sent = cur
          ast.done = false
          changed = true
        end
      else
        r.attractor_state[pkey] = nil
      end
    elseif (target.mom == true or target.attr_return == true) and r.momentary_prev and r.momentary_prev[pkey] ~= nil then
      local prev = r.momentary_prev[pkey]
      r.momentary_prev[pkey] = nil
      if r:send_target(target, prev, mapping.source, pkey) ~= nil then
        changed = true
      end
    end
  end
  return changed
end

local function resolve_rollback_target(r, target)
  if not target or not target.parameter_id then return nil, nil end
  local key = r:state_key(target)
  if not key then return nil, nil end
  local trk = target.track
  if trk == "current" then
    local at = tonumber(r.active_track)
    if at and at >= 1 and at <= 16 then
      trk = at
    end
  end
  return key, { track = trk, parameter_id = target.parameter_id }
end

function M.on_pattern_change(r, from_slot, to_slot)
  if from_slot ~= nil and to_slot ~= nil and from_slot == to_slot then
    return 0
  end
  r.nudge_cursors = {}
  r.pending_pattern_rollbacks = r.pending_pattern_rollbacks or {}
  local deferred = 0

  local function record_deferred(target, restore_val)
    if from_slot == nil or restore_val == nil or not target or not target.parameter_id then
      return
    end
    if r.meta and r.meta.is_meta_target(target) then
      return
    end
    local key, concrete = resolve_rollback_target(r, target)
    if not key or not concrete then return end
    local cur = r.param_state and r.param_state[key]
    if cur == nil or cur == restore_val then
      return
    end
    local bucket = r.pending_pattern_rollbacks[from_slot]
    if not bucket then
      bucket = {}
      r.pending_pattern_rollbacks[from_slot] = bucket
    end
    if bucket[key] == nil then
      bucket[key] = { key = key, target = concrete, value = restore_val }
      deferred = deferred + 1
    end
  end

  for _, m in ipairs(r.mappings or {}) do
    local gate_held = (r.touch_gate_held and r.touch_gate_held[m.id] == true)
      or (r.gate_deadlines and r.gate_deadlines[m.id] ~= nil)
    for idx, target in ipairs(m.targets or {}) do
      if target.parameter_id and not (r.meta and r.meta.is_meta_target(target)) then
        local pkey = (idx == 1) and m.id or (tostring(m.id) .. ":" .. tostring(idx))
        local ast = r.attractor_state and r.attractor_state[pkey]
        local prev = r.momentary_prev and r.momentary_prev[pkey]
        if ast then
          if target.attr_return == true and ast.base_val ~= nil then
            record_deferred(target, ast.base_val)
          end
          r.attractor_state[pkey] = nil
          if r.momentary_prev then r.momentary_prev[pkey] = nil end
        elseif prev ~= nil then
          if gate_held or (r.button_held and r.button_held[pkey]) then
            local origin = r.nudge_gate_origins[pkey]
            record_deferred(origin and origin.target or target, prev)
          end
          r.momentary_prev[pkey] = nil
        end
        if r.button_held then r.button_held[pkey] = nil end
        if r.rel_base then r.rel_base[pkey] = nil end
        if r.pickup_state then r.pickup_state[pkey] = nil end
        if r.scale_state then r.scale_state[pkey] = nil end
      end
    end
    if r.touch_gate_held then r.touch_gate_held[m.id] = nil end
    if r.gate_deadlines then r.gate_deadlines[m.id] = nil end
  end
  r.nudge_gate_origins = {}

  if r.attractor_state then
    for pkey, ast in pairs(r.attractor_state) do
      if ast and ast.target and ast.target.attr_return == true and ast.base_val ~= nil then
        record_deferred(ast.target, ast.base_val)
      end
      r.attractor_state[pkey] = nil
    end
  end

  return deferred
end

function M.flush_pending_pattern_rollbacks(r, slot)
  if slot == nil or not r.pending_pattern_rollbacks then return 0 end
  local bucket = r.pending_pattern_rollbacks[slot]
  if not bucket or next(bucket) == nil then
    r.pending_pattern_rollbacks[slot] = nil
    return 0
  end
  if not r.config.armed then
    return 0
  end
  local keys = {}
  for k in pairs(bucket) do
    keys[#keys + 1] = k
  end
  table.sort(keys)
  local sent = 0
  local remaining = nil
  for _, k in ipairs(keys) do
    local entry = bucket[k]
    if entry and entry.target and entry.value ~= nil then
      if r:send_target(entry.target, entry.value, nil) ~= nil then
        sent = sent + 1
      else
        remaining = remaining or {}
        remaining[k] = entry
      end
    end
  end
  r.pending_pattern_rollbacks[slot] = remaining
  if sent > 0 then
    r.on_change("pc_rollbacks_flushed")
  end
  return sent
end

local function nudge_target(r, target, anchor, lo, hi, backwards, steps)
  if target.nudge_values then return r:nudge_list_value(target, anchor, backwards) end
  return r.mc.nudge_value(anchor, lo, hi, target.nudge_step or 1, backwards, target.nudge_cycle == true, steps)
end

function M.route_mapping(r, mapping, event)
  local mc = r.mc
  local recorded_mru = false

  local src_rel_fmt = mc.is_relative_src(mapping.source) and mapping.source.enc_fmt or nil
  local gt = mapping.source.gate_type or "none"
  local has_ext_gate = (gt ~= "none" and gt ~= "timeout")
  local is_tmo_gate = (gt == "timeout")
  local has_gate = has_ext_gate or is_tmo_gate
  if has_ext_gate then
    local is_gate_ev = mc.matches_touch_gate(event.port or mapping.source.port, event, mapping.source)
    if is_gate_ev then
      local gt_tmo = tonumber(mapping.source.gate_timeout_ms) or 0
      local is_press = (gt_tmo > 0) or mc.is_gate_pressed(event, gt)
      local was_held = (r.touch_gate_held and r.touch_gate_held[mapping.id]) == true
      if r.touch_gate_held then r.touch_gate_held[mapping.id] = is_press end
      local now = r.now_ms()
      if is_press and gt_tmo > 0 and r.gate_deadlines then
        r.gate_deadlines[mapping.id] = { mapping = mapping, deadline = now + gt_tmo }
      elseif not is_press and r.gate_deadlines then
        r.gate_deadlines[mapping.id] = nil
      end
      if is_press and not was_held then
        capture_gate_start(r, mapping, true)
      elseif (not is_press) and was_held then
        close_gate_for_mapping(r, mapping, now)
      end
      return
    elseif not (r.touch_gate_held and r.touch_gate_held[mapping.id] == true) then
      return
    end
  elseif is_tmo_gate then
    local now = r.now_ms()
    local prev_gd = r.gate_deadlines and r.gate_deadlines[mapping.id]
    if prev_gd and now >= prev_gd.deadline then
      r.gate_deadlines[mapping.id] = nil
      if r.touch_gate_held then r.touch_gate_held[mapping.id] = false end
      close_gate_for_mapping(r, mapping, now)
    end
    local was_held = (r.touch_gate_held and r.touch_gate_held[mapping.id]) == true
    if r.touch_gate_held then r.touch_gate_held[mapping.id] = true end
    if r.gate_deadlines then
      local tmo = tonumber(mapping.source.gate_timeout_ms) or 300
      r.gate_deadlines[mapping.id] = { mapping = mapping, deadline = now + tmo }
    end
    if not was_held then
      capture_gate_start(r, mapping, false)
    end
  end
  for idx, target in ipairs(mapping.targets) do
    if r.meta and r.meta.is_meta_target(target) then
      r.meta.route_target(r, mapping, target, idx, event)
      goto next_target
    end
    local mode = target.mode or mapping.source.mode or "absolute"
    if not target.parameter_id then
      goto next_target
    end
    if r.is_target_track_syncing and r:is_target_track_syncing(target) then
      goto next_target
    end
    local is_rel = (src_rel_fmt ~= nil)
    local pkey = (idx == 1) and mapping.id or (tostring(mapping.id) .. ":" .. tostring(idx))
    r.last_ctrl_norm[pkey] = (not is_rel) and event.normalized or nil
    local key = r:state_key(target)
    local out_val = nil
    local nudge_cursor
    local waiting_pickup = false
    local scaling_hold = false
    local anchor_val = r.param_state[key]

    local param_def = r.dt2.BY_ID[target.parameter_id]
    local steps = r:target_substeps(param_def)
    local pmin, pmax = r.dt2.domain(param_def)
    local _, output_max = r.dt2.domain(param_def, steps > 1)
    local is_rel_range = (target.range_rel == true) and (not is_rel) and (mode ~= "nudge")
    local lo, hi
    if is_rel_range then
      local base = r.rel_base and r.rel_base[pkey] or nil
      if base == nil then
        if anchor_val == nil then
          goto next_target
        end
        base = anchor_val
        if r.rel_base then r.rel_base[pkey] = base end
      end
      local span = math.max(0, pmax - pmin)
      lo = base + mc.clamp(tonumber(target.min) or 0, -span, span)
      hi = base + mc.clamp(tonumber(target.max) or 0, -span, span)
    else
      lo = mc.clamp(tonumber(target.min) or pmin, pmin, pmax)
      hi = mc.clamp(tonumber(target.max) or pmax, pmin, pmax)
      lo, hi = r:mapping_output_range(param_def, lo, hi)
    end
    local eff_target = { min = lo, max = hi, curve = target.curve, invert = target.invert }

    if is_rel then
      local delta = mc.relative_delta(event.value, src_rel_fmt)
      r.last_ctrl_norm[pkey] = nil
      if mode == "toggle" then
        if delta ~= 0 then
          local want_on = (delta > 0)
          if target.invert then want_on = not want_on end
          out_val = want_on and hi or lo
        end
      elseif mode == "nudge" then
        if delta ~= 0 then
          out_val, nudge_cursor = nudge_target(r, target, anchor_val, lo, hi, delta < 0, steps)
        end
      else
        local current = anchor_val
        if current == nil and r.config.rel_fallback == "center" then
          current = steps > 1 and mc.round((pmin + output_max) / 2) or math.floor((pmin + pmax) / 2)
          r.param_state[key] = current
        end
        if current ~= nil and delta ~= 0 then
          local dir = target.invert and -1 or 1
          local scale = tonumber(target.enc_scale) or 1
          local acc = (r.enc_accum[pkey] or 0) + (delta * dir * scale)
          local ticks = acc * steps
          local step = ((ticks >= 0) and math.floor(ticks) or math.ceil(ticks)) / steps
          r.enc_accum[pkey] = acc - step
          if step ~= 0 then
            local rlo, rhi = math.min(lo, hi), math.max(lo, hi)
            out_val = mc.clamp(current + step, rlo, rhi)
          end
        end
      end
    elseif (mode == "glide" or mode == "attractor") and has_gate and mapping.source.type ~= "note" then
      local now = r.now_ms()
      local goal = mc.clamp(mc.target_value(event.normalized, eff_target, steps), pmin, output_max)
      local ast = r.attractor_state[pkey]
      if ast and ast.latched then
        out_val = goal
        ast.last_sent = goal
        ast.goal_val = goal
      elseif not ast then
        if anchor_val ~= nil then
          local base = (r.momentary_prev and r.momentary_prev[pkey]) or anchor_val
          local reached = (anchor_val == goal)
          r.attractor_state[pkey] = {
            mapping = mapping,
            target = target,
            idx = idx,
            pkey = pkey,
            phase = "hold",
            base_val = base,
            start_val = anchor_val,
            goal_val = goal,
            progress = reached and 1 or 0,
            last_tick_at = now,
            last_sent = anchor_val,
            done = reached,
            latched = reached,
            track_pos = true,
          }
          scaling_hold = true
        end
      else
        if ast.phase == "return" or ast.goal_val ~= goal then
          local cur = (anchor_val ~= nil) and anchor_val or (ast.last_sent or ast.start_val)
          if cur == goal then
            ast.phase = "hold"
            ast.start_val = cur
            ast.goal_val = goal
            ast.progress = 1
            ast.last_sent = cur
            ast.done = true
            ast.latched = true
          else
            ast.phase = "hold"
            ast.start_val = cur
            ast.goal_val = goal
            ast.progress = 0
            ast.last_tick_at = now
            ast.last_sent = cur
            ast.done = false
            ast.latched = false
          end
        end
        scaling_hold = true
      end
    elseif mc.is_button_mode(mode) then
      local on_val = mc.clamp(target.invert and lo or hi, pmin, output_max)
      local off_val = mc.clamp(target.invert and hi or lo, pmin, output_max)
      local is_note = (event.type == "note" or event.type == "noteoff")
      local is_press = is_note and (event.type == "note") or ((not is_note) and (event.value or 0) > 0)
      local is_release = is_note and (event.type == "noteoff") or ((not is_note) and (event.value or 0) == 0)

      if mode == "set" or mode == "momentary" or mode == "trigger" then
        local is_mom = (mode == "momentary") or (mode == "set" and target.mom == true)
        if is_mom then
          if is_press then
            if r.button_held[pkey] then
              r.last_ctrl_norm[pkey] = 1
              out_val = on_val
            elseif anchor_val ~= nil then
              r.momentary_prev[pkey] = anchor_val
              r.button_held[pkey] = true
              r.last_ctrl_norm[pkey] = 1
              out_val = on_val
            else
              r.last_ctrl_norm[pkey] = nil
            end
          elseif is_release then
            if r.button_held[pkey] then
              r.last_ctrl_norm[pkey] = 0
              r.button_held[pkey] = false
              out_val = r.momentary_prev[pkey]
              r.momentary_prev[pkey] = nil
            else
              r.last_ctrl_norm[pkey] = nil
            end
          end
        else
          r.last_ctrl_norm[pkey] = nil
          if is_press and (is_note or not r.button_held[pkey]) then
            r.button_held[pkey] = true
            out_val = mc.clamp(mc.quantize(hi, steps), pmin, output_max)
          elseif is_release then
            r.button_held[pkey] = false
          end
        end
      elseif mode == "nudge" then
        r.last_ctrl_norm[pkey] = nil
        if is_press and (is_note or not r.button_held[pkey]) then
          r.button_held[pkey] = true
          out_val, nudge_cursor = nudge_target(r, target, anchor_val, lo, hi, false, steps)
        elseif is_release then
          r.button_held[pkey] = false
        end
      elseif mode == "glide" or mode == "attractor" then
        local goal = mc.clamp(mc.quantize(hi, steps), pmin, output_max)
        local now = r.now_ms()
        if is_press then
          if not r.button_held[pkey] then
            local prev_ast = r.attractor_state[pkey]
            local cur = (anchor_val ~= nil) and anchor_val or (prev_ast and prev_ast.last_sent or nil)
            if cur == nil then
              r.last_ctrl_norm[pkey] = nil
            else
              r.button_held[pkey] = true
              r.last_ctrl_norm[pkey] = 1
              local base = (prev_ast and prev_ast.phase == "return") and prev_ast.base_val or cur
              r.attractor_state[pkey] = {
                mapping = mapping,
                target = target,
                idx = idx,
                pkey = pkey,
                phase = "hold",
                base_val = base,
                start_val = cur,
                goal_val = goal,
                progress = (cur == goal) and 1 or 0,
                last_tick_at = now,
                last_sent = cur,
                done = (cur == goal),
              }
              scaling_hold = true
            end
          else
            r.last_ctrl_norm[pkey] = 1
          end
        elseif is_release then
          if r.button_held[pkey] then
            r.last_ctrl_norm[pkey] = 0
            r.button_held[pkey] = false
            local ast = r.attractor_state[pkey]
            if ast and target.attr_return == true then
              local cur = (anchor_val ~= nil) and anchor_val or ast.last_sent
              if cur == ast.base_val then
                r.attractor_state[pkey] = nil
              else
                ast.phase = "return"
                ast.start_val = cur
                ast.goal_val = ast.base_val
                ast.progress = 0
                ast.last_tick_at = now
                ast.last_sent = cur
                ast.done = false
              end
            else
              r.attractor_state[pkey] = nil
            end
          else
            r.last_ctrl_norm[pkey] = nil
          end
        end
      else -- "toggle"
        r.last_ctrl_norm[pkey] = nil
        if is_press and (is_note or not r.button_held[pkey]) then
          r.button_held[pkey] = true
          if anchor_val == nil then
            out_val = on_val
          elseif param_def and param_def.kind == "toggle" then
            local is_on = anchor_val > 0
            out_val = (is_on ~= (target.invert == true)) and off_val or on_val
          else
            out_val = (math.abs(anchor_val - on_val) <= math.abs(anchor_val - off_val)) and off_val or on_val
          end
        elseif is_release then
          r.button_held[pkey] = false
        end
      end
    elseif mode == "scale" then
      if not r.config.armed then
        scaling_hold = true
      else
        local phys_eff = mc.transform_normalized(event.normalized, eff_target)
        local anc_eff = (anchor_val ~= nil and hi ~= lo) and mc.clamp((anchor_val - lo) / (hi - lo), 0, 1) or nil
        local out_eff, ss = mc.scale_step(phys_eff, r.scale_state[pkey], anc_eff)
        r.scale_state[pkey] = ss
        local candidate = mc.quantize(lo + out_eff * (hi - lo), steps)
        if ss.armed or anchor_val == nil or candidate ~= anchor_val then
          out_val = candidate
        else
          scaling_hold = true
        end
      end
    elseif mode == "pickup" then
      if not r.config.armed then
        waiting_pickup = (anchor_val ~= nil)
      else
        local ps = r.pickup_state[pkey]
        if not ps then
          ps = { armed = (anchor_val == nil), last_norm = event.normalized }
          r.pickup_state[pkey] = ps
        end
        if ps.armed or anchor_val == nil then
          ps.armed = true
          ps.last_norm = event.normalized
          out_val = mc.target_value(event.normalized, eff_target, steps)
        else
          local cand = mc.target_value(event.normalized, eff_target, steps)
          local prev_norm = ps.last_norm or event.normalized
          local prev_cand = mc.target_value(prev_norm, eff_target, steps)
          local tol = (pmax - pmin >= 4) and 1 or 0
          local crossed = math.abs(cand - anchor_val) <= tol
            or ((prev_cand - anchor_val) * (cand - anchor_val) <= 0)
          ps.last_norm = event.normalized
          if crossed then
            ps.armed = true
            out_val = cand
          else
            waiting_pickup = true
          end
        end
      end
    else
      if event.type ~= "noteoff" then
        out_val = mc.target_value(event.normalized, eff_target, steps)
      end
    end

    local param = param_def
    if out_val ~= nil then
      out_val = mc.clamp(out_val, pmin, output_max)
      local sent = r:send_target(target, out_val, mapping.source, pkey)
      if sent ~= nil then
        if nudge_cursor and r.config.armed then r.nudge_cursors[nudge_cursor.key] = nudge_cursor end
        if not recorded_mru then
          r:record_mru(mapping.id, r.dt2.normalize(param, sent))
          recorded_mru = true
        end
        if idx == 1 then
          r.last_activity = {
            mapping_id = mapping.id,
            source_text = mc.format_source(mapping.source),
            target_text = r:format_target(target),
            value = sent,
            param = param,
            mode = mode,
            pickup_waiting = false,
            anchor = sent,
            physical_norm = event.normalized,
            timestamp_ms = r.now_ms(),
          }
        end
      end
    elseif waiting_pickup or scaling_hold then
      if not recorded_mru then
        r:record_mru(mapping.id, anchor_val and r.dt2.normalize(param, anchor_val) or nil)
        recorded_mru = true
      end
      if idx == 1 then
        r.last_activity = {
          mapping_id = mapping.id,
          source_text = mc.format_source(mapping.source),
          target_text = r:format_target(target),
          value = anchor_val,
          param = param,
          mode = mode,
          pickup_waiting = waiting_pickup,
          anchor = anchor_val,
          physical_norm = event.normalized,
          timestamp_ms = r.now_ms(),
        }
      end
    end
    ::next_target::
  end
end

function M.tick_attractors(r)
  local now = r.now_ms()
  local changed = false
  if r.gate_deadlines and next(r.gate_deadlines) ~= nil then
    local expired = {}
    for id, gd in pairs(r.gate_deadlines) do
      if now >= gd.deadline then
        expired[#expired + 1] = id
      end
    end
    for _, id in ipairs(expired) do
      local gd = r.gate_deadlines[id]
      r.gate_deadlines[id] = nil
      if r.touch_gate_held then r.touch_gate_held[id] = false end
      if gd and gd.mapping and close_gate_for_mapping(r, gd.mapping, now) then
        changed = true
      end
    end
  end
  if not r.attractor_state or next(r.attractor_state) == nil then
    if changed then r.on_change("gate_timeout") end
    return changed
  end
  local raw_bpm = tonumber(r.get_bpm and r.get_bpm()) or 120
  local bpm = r.mc.clamp(raw_bpm, 20, 300)
  local full_ms = function(beats)
    return (math.max(0.25, tonumber(beats) or 8) / bpm) * 60000
  end
  local completed = {}

  for pkey, ast in pairs(r.attractor_state) do
    if not ast.done then
      local dt = math.max(0, now - (ast.last_tick_at or now))
      ast.last_tick_at = now
      local pdef = r.dt2 and r.dt2.BY_ID[ast.target.parameter_id]
      local pmin, pmax = r.dt2.domain(pdef)
      local span = math.abs(ast.goal_val - ast.start_val)
      if span <= 0 then
        ast.progress = 1
      else
        local seg_ms = math.max(1, full_ms(ast.target.attr_beats) * (span / math.max(1, pmax - pmin)))
        ast.progress = math.min(1, (ast.progress or 0) + (dt / seg_ms))
      end

      local steps = r:target_substeps(pdef)
      local next_v = r.mc.glide_value(ast.start_val, ast.goal_val, ast.progress, ast.target.curve, steps)
      if next_v ~= ast.last_sent or (ast.progress >= 1 and ast.last_sent ~= ast.goal_val) then
        if ast.progress >= 1 then next_v = ast.goal_val end
        local sent = r:send_target(ast.target, next_v, ast.mapping.source, ast.pkey)
        if sent ~= nil then
          ast.last_sent = sent
          r:record_mru(ast.mapping.id, r.dt2.normalize(pdef, sent))
          if ast.idx == 1 then
            r.last_activity = {
              mapping_id = ast.mapping.id,
              source_text = r.mc.format_source(ast.mapping.source),
              target_text = r:format_target(ast.target),
              value = sent,
              param = r.dt2.BY_ID[ast.target.parameter_id],
              mode = "glide",
              pickup_waiting = false,
              anchor = sent,
              physical_norm = (ast.phase == "hold") and 1 or 0,
              timestamp_ms = now,
            }
          end
          changed = true
        end
      end

      if ast.progress >= 1 then
        if ast.phase == "return" then
          completed[#completed + 1] = pkey
        else
          ast.done = true
          if ast.track_pos then
            ast.latched = true
          end
        end
      end
    end
  end

  for _, k in ipairs(completed) do
    r.attractor_state[k] = nil
  end
  if changed then
    r.on_change("glide")
  end
  return changed
end

function M.mode_needs_sync(mc, mode, rel_fallback, is_rel_src, target)
  return mode == "pickup"
    or mode == "scale"
    or mode == "momentary"
    or (mode == "set" and target and target.mom == true)
    or mode == "glide"
    or mode == "attractor"
    or (target and target.attr_return == true)
    or (target and target.range_rel == true)
    or ((is_rel_src or mc.is_relative_mode(mode)) and mode ~= "toggle" and mode ~= "nudge" and rel_fallback == "wait")
end

return M
