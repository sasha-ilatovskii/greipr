-- Declarative profile validator for greipr.
-- Used both at runtime (on profile import / load) and by the CLI profile-validation tool.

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

local devices = load_local("devices", "lib.devices")

local M = {}

local VALID_SRC_TYPES = {
  none = true,
  cc = true,
  touch = true,
  note = true,
  nrpn = true,
  pitchbend = true,
  ["channel-pressure"] = true,
  ["poly-pressure"] = true,
}

local VALID_FB_TYPES = {
  cc = true,
  note = true,
  nrpn = true,
  pitchbend = true,
  ["channel-pressure"] = true,
  ["poly-pressure"] = true,
  program = true,
}

local VALID_CURVES = {
  linear = true,
  exponential = true,
  logarithmic = true,
}

local function make_set(list)
  local s = {}
  for _, v in ipairs(list or {}) do s[v] = true end
  return s
end

local function is_int_in(v, lo, hi)
  local n = tonumber(v)
  return n ~= nil and n >= lo and n <= hi and math.floor(n) == n
end

local function valid_nudge_values(values, lo, hi, steps)
  if type(values) ~= "table" or #values == 0 then return false end
  for i, value in pairs(values) do
    if not is_int_in(i, 1, #values) or type(i) ~= "number" or type(value) ~= "number"
      or not (value >= lo and value <= hi) or value * steps % 1 ~= 0 then
      return false
    end
  end
  for i = 1, #values do
    if values[i] == nil then return false end
  end
  return true
end

local function target_state_key(dt2, meta, t)
  if not t or not t.parameter_id then return nil end
  if meta and (meta.is_meta_target(t) or meta.is_sys_source(t)) then return nil end
  local p = dt2 and dt2.BY_ID[t.parameter_id]
  if not p then return nil end
  if p.is_fx then return "FX:" .. t.parameter_id end
  if t.track == "auto" then return "AUTO:" .. t.parameter_id end
  if t.track == "current" then return "CUR:" .. t.parameter_id end
  return tostring(t.track) .. ":" .. t.parameter_id
end

function M.validate(data, deps)
  local errors = {}
  local warnings = {}
  local dt2 = deps and deps.dt2_params
  local mc = deps and deps.midi_core
  local meta = deps and deps.meta_engine
  local max_snap = (deps and deps.max_snap_params) or 24

  local function err(msg) errors[#errors + 1] = msg end
  local function warn(msg) warnings[#warnings + 1] = msg end

  if type(data) ~= "table" then
    err("Profile must be a YAML mapping")
    return { ok = false, errors = errors, warnings = warnings, stats = { mappings = 0, feedback_rules = 0, snap_keys = 0 } }
  end

  if data.schema ~= nil and data.schema ~= 1 and data.schema ~= 2 then
    err("Unsupported schema: " .. tostring(data.schema))
  end
  local dev_id = data.device or "dt2"
  local dev = nil
  if data.device ~= nil and not devices.exists(data.device) then
    err("Unsupported device '" .. tostring(data.device) .. "' (expected 'dt2' or 'dt1')")
    dev = devices.get("dt2")
  else
    dev = devices.get(dev_id)
  end
  if deps and deps.expected_device and dev and dev.id ~= deps.expected_device then
    local exp_dev = devices.get(deps.expected_device)
    err(string.format("Profile is for %s, current device is %s",
      dev.short_name or dev.id,
      (exp_dev and exp_dev.short_name) or tostring(deps.expected_device)))
  end
  -- Prefer the profile's own device schema unless caller explicitly injected a matching/custom dt2_params.
  if dev and (data.device ~= nil or not dt2) then
    dt2 = dev.params
  end
  local p01_ccs = (deps and deps.p01_source_ccs) or (dev and dev.p01_source_ccs)
  if data.mappings ~= nil and type(data.mappings) ~= "table" then
    err("mappings must be a table")
  end
  if data.feedback_rules ~= nil and type(data.feedback_rules) ~= "table" then
    err("feedback_rules must be a table")
  end

  local valid_modes = make_set(mc and mc.SOURCE_MODES or {})
  valid_modes["gate"] = true
  valid_modes["momentary"] = true
  valid_modes["trigger"] = true
  valid_modes["touch"] = true
  valid_modes["attractor"] = true
  valid_modes["aftertouch"] = true
  local valid_gate_types = make_set(mc and mc.TOUCH_GATE_TYPES or { "none", "cc", "note", "pitchbend", "channel-pressure", "poly-pressure" })
  local valid_rel_fmts = make_set(mc and mc.REL_FORMATS or {})
  local valid_fb_modes = make_set(mc and mc.FEEDBACK_MODES or { "value", "gate", "range" })

  local snap_keys = {}
  local snap_count = 0
  local snap_exclude = type(data.snap_exclude) == "table" and data.snap_exclude or {}
  local seen_sources = {}
  local mappings = type(data.mappings) == "table" and data.mappings or {}

  for i, m in ipairs(mappings) do
    local pfx = string.format("M%d: ", i)
    if type(m) ~= "table" then
      err(pfx .. "mapping must be a table")
    else
      local src = m.source
      if type(src) ~= "table" then
        err(pfx .. "missing source table")
      else
        local stype = src.type or "none"
        if src.port_name ~= nil then
          err(pfx .. "source.port_name is not supported; use source.port (1..16)")
        end
        if not VALID_SRC_TYPES[stype] then
          err(pfx .. "invalid source.type '" .. tostring(stype) .. "'")
        elseif stype ~= "none" then
          if not is_int_in(src.port, 1, 16) then
            err(pfx .. "source.port must be 1..16")
          end
          if src.channel ~= nil and not is_int_in(src.channel, 1, 16) then
            err(pfx .. "source.channel must be 1..16")
          end
          if stype == "nrpn" then
            if src.number ~= nil and not is_int_in(src.number, 0, 16383) then
              err(pfx .. "NRPN source.number must be 0..16383")
            end
          elseif stype ~= "pitchbend" and stype ~= "channel-pressure" then
            if src.number ~= nil and not is_int_in(src.number, 0, 127) then
              err(pfx .. "source.number must be 0..127")
            end
          end
          local sk = string.format("%s:%s:%s:%s", tostring(src.port or "?"), stype, tostring(src.channel or 1), tostring(src.number or 0))
          if seen_sources[sk] then
            warn(pfx .. "duplicate source (" .. sk .. ") also used by M" .. seen_sources[sk])
          else
            seen_sources[sk] = i
          end
        end
        if src.enc_fmt ~= nil then
          if stype ~= "cc" then
            err(pfx .. "source.enc_fmt is only valid when source.type == 'cc'")
          elseif not valid_rel_fmts[src.enc_fmt] then
            err(pfx .. "invalid source.enc_fmt '" .. tostring(src.enc_fmt) .. "'")
          end
        end
        if src.mode ~= nil and not valid_modes[src.mode] then
          err(pfx .. "invalid source.mode '" .. tostring(src.mode) .. "'")
        end
        if src.gate_type ~= nil and not valid_gate_types[src.gate_type] then
          err(pfx .. "invalid source.gate_type '" .. tostring(src.gate_type) .. "'")
        end
        if src.gate_channel ~= nil and not is_int_in(src.gate_channel, 1, 16) then
          err(pfx .. "source.gate_channel must be 1..16")
        end
        if src.gate_port_name ~= nil then
          err(pfx .. "source.gate_port_name is not supported; use source.gate_port (1..16)")
        end
        if src.gate_port ~= nil and not is_int_in(src.gate_port, 1, 16) then
          err(pfx .. "source.gate_port must be 1..16")
        end
        if src.gate_number ~= nil and not is_int_in(src.gate_number, 0, 127) then
          err(pfx .. "source.gate_number must be 0..127")
        end
        if src.note_thru ~= nil and type(src.note_thru) ~= "boolean" then
          err(pfx .. "source.note_thru must be a boolean")
        end
        if src.gate_note_thru ~= nil and type(src.gate_note_thru) ~= "boolean" then
          err(pfx .. "source.gate_note_thru must be a boolean")
        end
        local p01_error = mc and mc.p01_source_error(src, p01_ccs)
        if p01_error then err(pfx .. p01_error) end
      end

      if type(m.targets) ~= "table" or #m.targets == 0 then
        err(pfx .. "targets must be a non-empty array")
      else
        local count_snap = (m.enabled ~= false and m.snap_include ~= false)
        for j, t in ipairs(m.targets) do
          local tpfx = string.format("M%d.D%d: ", i, j)
          if type(t) ~= "table" then
            err(tpfx .. "target must be a table")
          else
            local pid = t.parameter_id
            if t.nudge_values ~= nil then
              local param = dt2 and dt2.BY_ID[pid]
              local steps = param and param.nrpn_tx_steps or 1
              local lo, hi = 1, 4
              if param then lo, hi = dt2.domain(param, steps > 1) end
              if (not param and pid ~= "meta.snap_slot") or not valid_nudge_values(t.nudge_values, lo, hi, steps) then
                err(tpfx .. "target.nudge_values must be a non-empty array of values in the parameter's domain")
              end
            end
            if pid ~= nil then
              local is_meta = (meta and meta.BY_ID[pid] ~= nil) or (t.track == "sys")
              if is_meta then
                if not (meta and meta.BY_ID[pid]) then
                  err(tpfx .. "unknown meta parameter_id '" .. tostring(pid) .. "'")
                elseif t.mode ~= nil and not meta.mode_allowed(meta.BY_ID[pid], t.mode) then
                  err(tpfx .. "mode '" .. tostring(t.mode) .. "' not allowed for " .. pid)
                end
                if pid == "meta.snap_slot" and t.mode == "nudge" then
                  for _, bound in ipairs({ "min", "max" }) do
                    if t[bound] ~= nil and not is_int_in(t[bound], 1, 4) then
                      err(tpfx .. "target." .. bound .. " must be 1..4 for '" .. pid .. "'")
                    end
                  end
                end
              else
                local pdef = dt2 and dt2.BY_ID[pid]
                if not pdef then
                  err(tpfx .. "unknown parameter_id '" .. tostring(pid) .. "'")
                else
                  if pdef.is_fx then
                    if t.track ~= nil and t.track ~= "fx" then
                      warn(tpfx .. "FX parameter '" .. pid .. "' should use track='fx'")
                    end
                  elseif t.track ~= "auto" and t.track ~= "current" and not is_int_in(t.track, 1, 16) then
                    err(tpfx .. "track must be 1..16, 'auto', or 'current'")
                  elseif dt2.is_param_allowed_on_track and not dt2.is_param_allowed_on_track(pid, t.track) then
                    local tk_lbl = dt2.format_track_code and dt2.format_track_code(t.track) or tostring(t.track)
                    err(tpfx .. "parameter '" .. pid .. "' is not valid on track " .. tk_lbl)
                  end
                  if t.mode ~= nil and not valid_modes[t.mode] then
                    err(tpfx .. "invalid target.mode '" .. tostring(t.mode) .. "'")
                  end
                  if dt2.domain then
                    local pmin, pmax = dt2.domain(pdef)
                    local rlo, rhi = pmin, pmax
                    if t.range_rel == true then
                      local span = math.max(0, pmax - pmin)
                      rlo, rhi = -span, span
                    end
                    if t.min ~= nil and not is_int_in(t.min, rlo, rhi) then
                      err(tpfx .. string.format("target.min (%s) must be in %d..%d for '%s'", tostring(t.min), rlo, rhi, pid))
                    end
                    if t.max ~= nil and not is_int_in(t.max, rlo, rhi) then
                      err(tpfx .. string.format("target.max (%s) must be in %d..%d for '%s'", tostring(t.max), rlo, rhi, pid))
                    end
                  end
                  if count_snap then
                    local sk = target_state_key(dt2, meta, t)
                    if sk and not snap_exclude[sk] and not snap_keys[sk] then
                      snap_keys[sk] = true
                      snap_count = snap_count + 1
                    end
                  end
                end
              end
            end
            if t.curve ~= nil and not VALID_CURVES[t.curve] then
              err(tpfx .. "invalid curve '" .. tostring(t.curve) .. "'")
            end
          end
        end
      end
    end
  end

  -- Global snapshot parameter cap was removed (recall/morph use batched TX).

  local fdbks = type(data.feedback_rules) == "table" and data.feedback_rules or {}
  for i, rule in ipairs(fdbks) do
    local pfx = string.format("F%d: ", i)
    if type(rule) ~= "table" then
      err(pfx .. "feedback rule must be a table")
    else
      local src = rule.source
      local src_spec = nil
      if type(src) ~= "table" or not src.parameter_id then
        err(pfx .. "missing source.parameter_id")
      else
        local is_sys = (src.track == "sys") or (meta and meta.SYS_BY_ID[src.parameter_id] ~= nil)
        if is_sys then
          if not (meta and meta.SYS_BY_ID[src.parameter_id]) then
            err(pfx .. "unknown SYS feedback state '" .. tostring(src.parameter_id) .. "'")
          else
            src_spec = meta.SYS_BY_ID[src.parameter_id]
          end
        elseif not (dt2 and dt2.BY_ID[src.parameter_id]) then
          err(pfx .. "unknown feedback parameter_id '" .. tostring(src.parameter_id) .. "'")
        else
          src_spec = dt2.BY_ID[src.parameter_id]
          if dt2.is_param_allowed_on_track and src.track ~= nil
            and not dt2.is_param_allowed_on_track(src.parameter_id, src.track) then
            local tk_lbl = dt2.format_track_code and dt2.format_track_code(src.track) or tostring(src.track)
            err(pfx .. "feedback parameter '" .. src.parameter_id .. "' is not valid on track " .. tk_lbl)
          end
        end
      end

      local dests = (type(rule.dests) == "table" and #rule.dests > 0) and rule.dests or (rule.dest and { rule.dest } or {})
      if #dests == 0 then
        err(pfx .. "missing dests")
      else
        local smin, smax = 0, 127
        if src_spec and dt2 and dt2.domain then
          smin, smax = dt2.domain(src_spec)
        end
        for j, d in ipairs(dests) do
          local dpfx = string.format("F%d.D%d: ", i, j)
          if type(d) ~= "table" then
            err(dpfx .. "dest must be a table")
          else
            local dtype = d.type or "cc"
            if d.port_name ~= nil then
              err(dpfx .. "dest.port_name is not supported; use dest.port (2..16)")
            end
            if not is_int_in(d.port, 2, 16) then
              err(dpfx .. "dest.port must be 2..16")
            end
            if not VALID_FB_TYPES[dtype] then
              err(dpfx .. "invalid dest.type '" .. tostring(dtype) .. "'")
            end
            if d.channel ~= nil and not is_int_in(d.channel, 1, 16) then
              err(dpfx .. "dest.channel must be 1..16")
            end
            local fbm = d.fb_mode or rule.fb_mode or "value"
            if not valid_fb_modes[fbm] then
              err(dpfx .. "invalid fb_mode '" .. tostring(fbm) .. "'")
            elseif src_spec and dt2 and dt2.domain then
              if fbm == "range" then
                local rmin = (d.min ~= nil) and d.min or rule.min
                local rmax = (d.max ~= nil) and d.max or rule.max
                if rmin ~= nil and not is_int_in(rmin, smin, smax) then
                  err(dpfx .. string.format("range min (%s) must be in %d..%d for '%s'", tostring(rmin), smin, smax, src.parameter_id))
                end
                if rmax ~= nil and not is_int_in(rmax, smin, smax) then
                  err(dpfx .. string.format("range max (%s) must be in %d..%d for '%s'", tostring(rmax), smin, smax, src.parameter_id))
                end
                if rmin ~= nil and rmax ~= nil and tonumber(rmin) and tonumber(rmax) and tonumber(rmin) > tonumber(rmax) then
                  err(dpfx .. "range min cannot exceed max")
                end
              elseif fbm == "gate" then
                local thr = (d.threshold ~= nil) and d.threshold or rule.threshold
                if thr ~= nil and not is_int_in(thr, smin, smax) then
                  err(dpfx .. string.format("threshold (%s) must be in %d..%d for '%s'", tostring(thr), smin, smax, src.parameter_id))
                end
              end
            end
          end
        end
      end
    end
  end

  return {
    ok = (#errors == 0),
    errors = errors,
    warnings = warnings,
    stats = {
      mappings = #mappings,
      feedback_rules = #fdbks,
      snap_keys = snap_count,
      max_snap_params = max_snap,
    },
  }
end

return M
