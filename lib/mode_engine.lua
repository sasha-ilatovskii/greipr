-- Mapping mode evaluation & attractor glide engine for greipr.
-- Evaluates all 12 input modes (toggle, momentary, trigger, nudge, attractor, aftertouch,
-- relative encoders, scale, pickup, absolute) and advances tempo-synced attractors.

local M = {}

function M.clear_mapping_runtime(r, m)
  if not m then return end
  local function clear_key(k)
    r.pickup_state[k] = nil
    r.scale_state[k] = nil
    if r.touch_state then r.touch_state[k] = nil end
    r.enc_accum[k] = nil
    r.button_held[k] = nil
    r.momentary_prev[k] = nil
    r.aftertouch_prev[k] = nil
    if r.meta_prev then r.meta_prev[k] = nil end
    r.attractor_state[k] = nil
    r.last_ctrl_norm[k] = nil
  end
  clear_key(m.id)
  if r.touch_gate_held then r.touch_gate_held[m.id] = nil end
  if r.touch_last_pos then r.touch_last_pos[m.id] = nil end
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
          if mode == "pickup" then
            local ps = r.pickup_state[pkey]
            if ps then ps.armed = false end
          elseif mode == "scale" or mode == "touch" then
            local st_tbl = (mode == "touch") and r.touch_state or r.scale_state
            local ss = st_tbl and st_tbl[pkey]
            if ss and val ~= nil then
              local pdef = r.dt2 and r.dt2.BY_ID[t.parameter_id] or nil
              local pmin, pmax = r.dt2 and r.dt2.domain(pdef) or 0, 127
              local lo = r.mc.clamp(tonumber(t.min) or pmin, pmin, pmax)
              local hi = r.mc.clamp(tonumber(t.max) or pmax, lo, pmax)
              ss.armed = false
              if mode == "touch" then ss.last_at = 0 end
              ss.virt_norm = (hi > lo) and r.mc.clamp((val - lo) / (hi - lo), 0, 1) or 0
            end
          elseif mode == "attractor" then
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

local function close_gate_for_mapping(r, mapping, now)
  local changed = false
  for idx, target in ipairs(mapping.targets or {}) do
    local pkey = (idx == 1) and mapping.id or (tostring(mapping.id) .. ":" .. tostring(idx))
    if r.touch_state then r.touch_state[pkey] = nil end
    if r.pickup_state then r.pickup_state[pkey] = nil end
    if r.scale_state then r.scale_state[pkey] = nil end
    local ast = r.attractor_state and r.attractor_state[pkey]
    if ast then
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

function M.route_mapping(r, mapping, event)
  local mc = r.mc
  local recorded_mru = false

  local pressure_for_aftertouch = mc.is_pressure_event(event)
    and mapping.source.type ~= event.type
    and not (mapping.source.type == "touch"
      and (mapping.source.gate_type == "channel-pressure" or mapping.source.gate_type == "poly-pressure"))
  local src_rel_fmt = mc.is_relative_src(mapping.source) and mapping.source.enc_fmt or nil
  local is_touch_src = (mapping.source.type == "touch")
  local gt = mapping.source.gate_type or "none"
  local has_ext_gate = (gt ~= "none" and gt ~= "timeout")
  local is_tmo_gate = (gt == "timeout")
  local touch_has_gate, touch_is_gate, touch_is_pos = false, false, false
  local touch_press_edge, touch_release_edge, touch_is_held = false, false, false
  if is_touch_src then
    touch_has_gate = has_ext_gate
    touch_is_gate = touch_has_gate and mc.matches_touch_gate(event.port or mapping.source.port, event, mapping.source)
    touch_is_pos = (not touch_is_gate) and mc.matches_touch_pos(event.port or mapping.source.port, event, mapping.source)
    if touch_is_gate then
      local gt_tmo = tonumber(mapping.source.gate_timeout_ms) or 0
      local is_press = (gt_tmo > 0) or mc.is_gate_pressed(event, gt)
      local was_held = (r.touch_gate_held and r.touch_gate_held[mapping.id]) == true
      if r.touch_gate_held then r.touch_gate_held[mapping.id] = is_press end
      if gt_tmo > 0 and r.gate_deadlines then
        r.gate_deadlines[mapping.id] = { mapping = mapping, deadline = r.now_ms() + gt_tmo }
      end
      touch_press_edge = is_press and (not was_held)
      touch_release_edge = (not is_press) and was_held
      touch_is_held = is_press
    elseif touch_is_pos then
      if r.touch_last_pos then r.touch_last_pos[mapping.id] = event.normalized end
      touch_is_held = (not touch_has_gate) or (r.touch_gate_held and r.touch_gate_held[mapping.id] == true)
    end
  elseif has_ext_gate then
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
        for idx, target in ipairs(mapping.targets or {}) do
          local pkey = (idx == 1) and mapping.id or (tostring(mapping.id) .. ":" .. tostring(idx))
          local key = r:state_key(target)
          local av = key and r.param_state[key] or nil
          if (target.mom == true or target.attr_return == true) and av ~= nil and r.momentary_prev then
            r.momentary_prev[pkey] = av
          end
        end
      elseif (not is_press) and was_held then
        close_gate_for_mapping(r, mapping, now)
      end
      return
    elseif not (r.touch_gate_held and r.touch_gate_held[mapping.id] == true) then
      return
    end
  elseif is_tmo_gate then
    local now = r.now_ms()
    local was_held = (r.touch_gate_held and r.touch_gate_held[mapping.id]) == true
    if r.touch_gate_held then r.touch_gate_held[mapping.id] = true end
    if r.gate_deadlines then
      local tmo = tonumber(mapping.source.gate_timeout_ms) or 300
      r.gate_deadlines[mapping.id] = { mapping = mapping, deadline = now + tmo }
    end
    if not was_held then
      for idx, target in ipairs(mapping.targets or {}) do
        local pkey = (idx == 1) and mapping.id or (tostring(mapping.id) .. ":" .. tostring(idx))
        local key = r:state_key(target)
        local av = key and r.param_state[key] or nil
        if (target.mom == true or target.attr_return == true) and av ~= nil and r.momentary_prev then
          r.momentary_prev[pkey] = av
        end
      end
    end
  end
  for idx, target in ipairs(mapping.targets) do
    if r.meta and r.meta.is_meta_target(target) then
      if not pressure_for_aftertouch then
        r.meta.route_target(r, mapping, target, idx, event)
      end
      goto next_target
    end
    local mode = target.mode or mapping.source.mode or "absolute"
    if (not target.parameter_id) or (pressure_for_aftertouch and mode ~= "aftertouch") then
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
    local waiting_pickup = false
    local scaling_hold = false
    local anchor_val = r.param_state[key]

    local param_def = r.dt2.BY_ID[target.parameter_id]
    local pmin, pmax = r.dt2.domain(param_def)
    local lo = mc.clamp(tonumber(target.min) or pmin, pmin, pmax)
    local hi = mc.clamp(tonumber(target.max) or pmax, lo, pmax)
    local eff_target = { min = lo, max = hi, curve = target.curve, invert = target.invert }

    if is_touch_src then
      local on_val = target.invert and lo or hi
      local off_val = target.invert and hi or lo
      r.last_ctrl_norm[pkey] = touch_is_pos and event.normalized or (r.touch_last_pos and r.touch_last_pos[mapping.id]) or nil
      if mode == "touch" then
        if touch_is_gate then
          if (touch_press_edge or touch_release_edge) and r.touch_state then
            r.touch_state[pkey] = nil
          end
          scaling_hold = true
        elseif touch_is_pos then
          if (not touch_is_held) or (not r.config.armed) then
            scaling_hold = true
          else
            local phys_eff = mc.transform_normalized(event.normalized, eff_target)
            local anc_eff = (anchor_val ~= nil and hi > lo) and mc.clamp((anchor_val - lo) / (hi - lo), 0, 1) or nil
            local out_eff, ts, is_touchdown
            if touch_has_gate then
              out_eff, ts, is_touchdown = mc.touch_step(phys_eff, r.touch_state and r.touch_state[pkey], anc_eff, 1, 1000000)
            else
              out_eff, ts, is_touchdown = mc.touch_step(phys_eff, r.touch_state and r.touch_state[pkey], anc_eff, r.now_ms(), 150)
            end
            if r.touch_state then r.touch_state[pkey] = ts end
            local candidate = mc.round(lo + out_eff * (hi - lo))
            if not is_touchdown and (anchor_val == nil or candidate ~= anchor_val) then
              out_val = candidate
            else
              scaling_hold = true
            end
          end
        end
      elseif mode == "absolute" then
        if touch_is_pos and touch_is_held then
          out_val = mc.target_value(event.normalized, eff_target)
        end
      elseif mode == "toggle" then
        r.last_ctrl_norm[pkey] = nil
        if touch_is_gate and touch_press_edge then
          if anchor_val == nil then
            out_val = on_val
          elseif param_def and param_def.kind == "toggle" then
            local is_on = anchor_val > 0
            out_val = (is_on ~= (target.invert == true)) and off_val or on_val
          else
            out_val = (math.abs(anchor_val - on_val) <= math.abs(anchor_val - off_val)) and off_val or on_val
          end
        end
      elseif mode == "set" or mode == "momentary" or mode == "trigger" then
        local is_mom = (mode == "momentary") or (mode == "set" and target.mom == true)
        r.last_ctrl_norm[pkey] = nil
        if touch_is_gate then
          if is_mom then
            if touch_press_edge and anchor_val ~= nil then
              r.momentary_prev[pkey] = anchor_val
              out_val = on_val
            elseif touch_release_edge and r.momentary_prev[pkey] ~= nil then
              out_val = r.momentary_prev[pkey]
              r.momentary_prev[pkey] = nil
            end
          elseif touch_press_edge then
            out_val = mc.clamp(math.floor(hi + 0.5), pmin, pmax)
          end
        end
      elseif mode == "attractor" then
        local now = r.now_ms()
        if touch_is_gate then
          if touch_press_edge then
            local last_pos = r.touch_last_pos and r.touch_last_pos[mapping.id] or nil
            if anchor_val ~= nil then
              local goal = last_pos and mc.target_value(last_pos, eff_target) or anchor_val
              r.attractor_state[pkey] = {
                mapping = mapping,
                target = target,
                idx = idx,
                pkey = pkey,
                phase = "hold",
                base_val = anchor_val,
                start_val = anchor_val,
                goal_val = goal,
                progress = (anchor_val == goal) and 1 or 0,
                last_tick_at = now,
                last_sent = anchor_val,
                done = (anchor_val == goal),
                track_touch = true,
              }
              scaling_hold = true
            end
          elseif touch_release_edge then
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
          end
        elseif touch_is_pos and touch_is_held then
          local goal = mc.target_value(event.normalized, eff_target)
          local ast = r.attractor_state[pkey]
          if not ast then
            if anchor_val ~= nil then
              r.attractor_state[pkey] = {
                mapping = mapping,
                target = target,
                idx = idx,
                pkey = pkey,
                phase = "hold",
                base_val = anchor_val,
                start_val = anchor_val,
                goal_val = goal,
                progress = (anchor_val == goal) and 1 or 0,
                last_tick_at = now,
                last_sent = anchor_val,
                done = (anchor_val == goal),
                track_touch = true,
              }
              scaling_hold = true
            end
          elseif ast.phase == "hold" and ast.goal_val ~= goal then
            local cur = ast.last_sent or anchor_val or ast.start_val
            ast.start_val = cur
            ast.goal_val = goal
            ast.progress = 0
            ast.last_tick_at = now
            ast.last_sent = cur
            ast.done = (cur == goal)
          end
        end
      end
    elseif is_rel then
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
          local neg = (delta < 0)
          if target.invert then neg = not neg end
          out_val = mc.nudge_value(
            anchor_val,
            lo,
            hi,
            target.nudge_step or 1,
            neg,
            target.nudge_cycle == true
          )
        end
      else
        local current = anchor_val
        if current == nil and r.config.rel_fallback == "center" then
          current = math.floor((pmin + pmax) / 2)
          r.param_state[key] = current
        end
        if current ~= nil and delta ~= 0 then
          local dir = target.invert and -1 or 1
          local scale = tonumber(target.enc_scale) or 1
          local acc = (r.enc_accum[pkey] or 0) + (delta * dir * scale)
          local step_int = (acc >= 0) and math.floor(acc) or math.ceil(acc)
          r.enc_accum[pkey] = acc - step_int
          if step_int ~= 0 then
            out_val = mc.clamp(current + step_int, lo, hi)
          end
        end
      end
    elseif mc.is_button_mode(mode) then
      local on_val = target.invert and lo or hi
      local off_val = target.invert and hi or lo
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
            out_val = mc.clamp(math.floor(hi + 0.5), pmin, pmax)
          elseif is_release then
            r.button_held[pkey] = false
          end
        end
      elseif mode == "nudge" then
        r.last_ctrl_norm[pkey] = nil
        if is_press and (is_note or not r.button_held[pkey]) then
          r.button_held[pkey] = true
          out_val = mc.nudge_value(
            anchor_val,
            lo,
            hi,
            target.nudge_step or 1,
            target.invert == true,
            target.nudge_cycle == true
          )
        elseif is_release then
          r.button_held[pkey] = false
        end
      elseif mode == "attractor" then
        local goal = mc.clamp(math.floor(hi + 0.5), pmin, pmax)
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
      elseif mode == "aftertouch" then
        if mc.is_pressure_event(event) then
          if r.button_held[pkey] and r.aftertouch_prev[pkey] ~= nil then
            local goal = mc.clamp(math.floor(hi + 0.5), pmin, pmax)
            local p = mc.clamp(tonumber(event.normalized) or 0, 0, 1)
            r.last_ctrl_norm[pkey] = p
            out_val = mc.attractor_value(r.aftertouch_prev[pkey], goal, p, target.curve)
          else
            r.last_ctrl_norm[pkey] = nil
          end
        elseif is_press then
          if r.button_held[pkey] then
            r.last_ctrl_norm[pkey] = 0
            scaling_hold = true
          elseif anchor_val ~= nil then
            r.aftertouch_prev[pkey] = anchor_val
            r.button_held[pkey] = true
            r.last_ctrl_norm[pkey] = 0
            scaling_hold = true
          else
            r.last_ctrl_norm[pkey] = nil
          end
        elseif is_release then
          if r.button_held[pkey] then
            r.last_ctrl_norm[pkey] = 0
            r.button_held[pkey] = false
            out_val = r.aftertouch_prev[pkey]
            r.aftertouch_prev[pkey] = nil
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
        local anc_eff = (anchor_val ~= nil and hi > lo) and mc.clamp((anchor_val - lo) / (hi - lo), 0, 1) or nil
        local out_eff, ss = mc.scale_step(phys_eff, r.scale_state[pkey], anc_eff)
        r.scale_state[pkey] = ss
        local candidate = mc.round(lo + out_eff * (hi - lo))
        if ss.armed or anchor_val == nil or candidate ~= anchor_val then
          out_val = candidate
        else
          scaling_hold = true
        end
      end
    elseif mode == "touch" then
      if not r.config.armed then
        scaling_hold = true
      else
        local phys_eff = mc.transform_normalized(event.normalized, eff_target)
        local anc_eff = (anchor_val ~= nil and hi > lo) and mc.clamp((anchor_val - lo) / (hi - lo), 0, 1) or nil
        local tmo_ms = has_ext_gate and 1000000 or (is_tmo_gate and (tonumber(mapping.source.gate_timeout_ms) or 150) or 150)
        local out_eff, ts, is_touchdown = mc.touch_step(phys_eff, r.touch_state and r.touch_state[pkey], anc_eff, r.now_ms(), tmo_ms)
        if r.touch_state then r.touch_state[pkey] = ts end
        local candidate = mc.round(lo + out_eff * (hi - lo))
        if not is_touchdown and (anchor_val == nil or candidate ~= anchor_val) then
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
          out_val = mc.target_value(event.normalized, eff_target)
        else
          local cand = mc.target_value(event.normalized, eff_target)
          local prev_norm = ps.last_norm or event.normalized
          local prev_cand = mc.target_value(prev_norm, eff_target)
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
        out_val = mc.target_value(event.normalized, eff_target)
      end
    end

    local param = param_def
    if out_val ~= nil then
      local sent = r:send_target(target, out_val, mapping.source, pkey)
      if sent ~= nil then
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

      local next_v = r.mc.attractor_value(ast.start_val, ast.goal_val, ast.progress, ast.target.curve)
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
              mode = "attractor",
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
        end
      end
    end
  end

  for _, k in ipairs(completed) do
    r.attractor_state[k] = nil
  end
  if changed then
    r.on_change("attractor")
  end
  return changed
end

function M.mode_needs_sync(mc, mode, rel_fallback, is_rel_src, target)
  return mode == "pickup"
    or mode == "scale"
    or mode == "touch"
    or mode == "momentary"
    or (mode == "set" and target and target.mom == true)
    or mode == "attractor"
    or mode == "aftertouch"
    or ((is_rel_src or mc.is_relative_mode(mode)) and mode ~= "toggle" and mode ~= "nudge" and rel_fallback == "wait")
end

return M
