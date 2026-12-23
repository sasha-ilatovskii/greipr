-- Shared UI option catalogs, dynamic port lists, and DT2 parameter cell helpers.

local M = {}

local function clamp_int(v, lo, hi)
  if v < lo then return lo end
  if v > hi then return hi end
  return math.floor(v + 0.5)
end

M.SORT_LABELS = {
  date_desc = "DT DESC",
  date_asc = "DT ASC",
  name_asc = "AZ ASC",
  name_desc = "AZ DESC",
}

M.TRK_OPTS = {}
for t = 1, 16 do M.TRK_OPTS[t] = t end
M.TRK_OPTS[17] = "auto"
M.TRK_OPTS[18] = "current"
M.TRK_OPTS[19] = "sys"

M.TRK_LABELS = {}
for t = 1, 16 do M.TRK_LABELS[t] = string.format("Track %02d", t) end
M.TRK_LABELS[17] = "Auto Ch"
M.TRK_LABELS[18] = "Current"
M.TRK_LABELS[19] = "System"

function M.trk_opts_for(device)
  return M.TRK_OPTS
end

function M.trk_labels_for(device)
  if device and device.track_long_labels then
    local out = {}
    for t = 1, 16 do out[t] = device.track_long_labels[t] or string.format("Track %02d", t) end
    out[17] = "Auto Ch"
    out[18] = "Current"
    out[19] = "System"
    return out
  end
  return M.TRK_LABELS
end

M.CTRL_SRC_TYPES = { "cc", "cc:2cm", "cc:bof", "cc:smg", "note", "nrpn", "pitchbend", "channel-pressure", "poly-pressure" }
M.P01_SRC_TYPES = { "cc", "cc:2cm", "cc:bof", "cc:smg", "note" }
M.ENC_FMT_BY_KEY = {
  cc = nil,
  ["cc:2cm"] = "twos-complement",
  ["cc:bof"] = "binary-offset",
  ["cc:smg"] = "sign-magnitude",
}
M.KEY_BY_ENC_FMT = {
  ["twos-complement"] = "cc:2cm",
  ["binary-offset"] = "cc:bof",
  ["sign-magnitude"] = "cc:smg",
  ["relative-1"] = "cc:2cm",
}
M.CTRL_SRC_TYPE_SHORT = {
  cc = "CC",
  timeout = "TMO",
  ["cc:2cm"] = "2CM",
  ["cc:bof"] = "BOF",
  ["cc:smg"] = "SMG",
  note = "NT",
  nrpn = "NRP",
  pitchbend = "PB",
  ["channel-pressure"] = "CAT",
  ["poly-pressure"] = "PAT",
  program = "PGM",
}
M.TYPE_LABELS = {
  none = "None",
  timeout = "Timeout",
  cc = "CC",
  ["cc:2cm"] = "2CM (1/127)",
  ["cc:bof"] = "BOF (65/63)",
  ["cc:smg"] = "SMG (1/65)",
  note = "Note",
  nrpn = "NRPN",
  pitchbend = "PitchBend",
  ["channel-pressure"] = "ChanAT",
  ["poly-pressure"] = "PolyAT",
  program = "ProgChg",
}
M.CTRL_CURVES = { "linear", "exponential", "logarithmic" }
M.CTRL_CURVE_SHORT = { linear = "LIN", exponential = "EXP", logarithmic = "LOG" }
M.CURVE_LABELS = { linear = "Linear", exponential = "Exponential", logarithmic = "Logarithmic" }
M.CTRL_MODE_SHORT = {
  absolute = "ABS",
  pickup = "PCK",
  scale = "SCL",
  glide = "GLD",
  ["twos-complement"] = "2CM",
  ["binary-offset"] = "BOF",
  ["sign-magnitude"] = "SMG",
  ["relative-1"] = "RL1",
  toggle = "TOG",
  set = "SET",
  momentary = "MOM",
  trigger = "TRG",
  nudge = "NDG",
  attractor = "GLD",
  gate = "GAT",
}
M.MODE_LABELS = {
  absolute = "Absolute",
  pickup = "Pickup",
  scale = "Scale",
  glide = "Glide",
  ["twos-complement"] = "Rel 2sComp",
  ["binary-offset"] = "Rel BinOfs",
  ["sign-magnitude"] = "Rel SignMg",
  ["relative-1"] = "Rel 1/127",
  toggle = "Toggle",
  set = "Set",
  momentary = "Momentary",
  trigger = "Trigger",
  nudge = "Nudge",
  attractor = "Glide",
  gate = "Gate",
}
M.ENC_SCALES = { 0.25, 0.5, 1, 2, 4, 12 }
M.ENC_SCALE_SHORT = { [0.25] = "/4", [0.5] = "/2", [1] = "x1", [2] = "x2", [4] = "x4", [12] = "x12" }
M.ENC_SCALE_LABELS = { "/4", "/2", "x1", "x2", "x4", "x12" }
M.ATTR_BEATS = { 1, 2, 4, 8, 16, 32, 64 }
M.ATTR_BEAT_SHORT = { [1] = "1/4", [2] = "1/2", [4] = "1b", [8] = "2b", [16] = "4b", [32] = "8b", [64] = "16b" }
M.ATTR_BEAT_LABELS = { "1/4", "1/2", "1b", "2b", "4b", "8b", "16b" }
M.ATTR_REL_OPTS = { false, true }
M.ATTR_REL_LABELS = { "STAY", "BACK" }
M.BOOL_OPTS = { false, true }
M.BOOL_LABELS = { "NO", "YES" }
M.CYCL_OPTS = { false, true }
M.CYCL_LABELS = { "OFF", "ON" }
M.GATE_TIMEOUT_OPTS = { 0, 100, 150, 200, 300, 500, 750, 1000, 1500 }
M.GATE_TIMEOUT_LABELS = { "OFF", "100ms", "150ms", "200ms", "300ms", "500ms", "750ms", "1000ms", "1500ms" }

M.CTRL_SEC_SHORT = {
  Source = "SRC",
  Filter = "FLT",
  Amp = "AMP",
  FX = "TFX",
  ["LFO 1"] = "LF1",
  ["LFO 2"] = "LF2",
  ["LFO 3"] = "LF3",
  Trig = "TRG",
  Track = "TRK",
  Delay = "DLY",
  Reverb = "REV",
  Chorus = "CHR",
  Mixer = "MIX",
  System = "SYS",
  sys = "SYS",
}

-- Unified 3-character Elektron-style parameter codes (aligned 1:1 with Web PWA paramCodes.ts)
M.PARAM_CODE = {
  -- Source (SRC)
  ["source.tune"] = "TUN",
  ["source.playMode"] = "PLY",
  ["source.sample.slot"] = "SLT",
  ["source.sample.bank"] = "BNK",
  ["source.dataE"] = "DTE",
  ["source.dataF"] = "DTF",
  ["source.dataG"] = "DTG",
  ["source.sample.level"] = "LVL",
  -- Filter (FLT)
  ["filter.frequency"] = "FRQ",
  ["filter.dataF"] = "RES",
  ["filter.dataG"] = "TYP",
  ["filter.envelope.depth"] = "DEP",
  ["filter.envelope.attack"] = "ATK",
  ["filter.envelope.decay"] = "DEC",
  ["filter.envelope.sustain"] = "SUS",
  ["filter.envelope.release"] = "REL",
  ["filter.envelope.delay"] = "DLY",
  ["filter.keyTracking"] = "KTR",
  ["filter.base"] = "BAS",
  ["filter.width"] = "WID",
  ["filter.envelope.reset"] = "RST",
  -- Amp (AMP)
  ["amp.volume"] = "VOL",
  ["amp.pan"] = "PAN",
  ["amp.mode"] = "MOD",
  ["amp.envelope.attack"] = "ATK",
  ["amp.envelope.hold"] = "HLD",
  ["amp.envelope.decay"] = "DEC",
  ["amp.envelope.sustain"] = "SUS",
  ["amp.envelope.release"] = "REL",
  ["amp.envelope.reset"] = "RST",
  ["amp.delaySend"] = "DLY",
  ["amp.reverbSend"] = "REV",
  ["amp.chorusSend"] = "CHR",
  ["amp.portamento.enabled"] = "PRT",
  ["amp.portamento.time"] = "PTM",
  -- Track FX (TFX)
  ["fx.bitReduction"] = "BIT",
  ["fx.sampleRateReduction"] = "SRR",
  ["fx.srrRouting"] = "RTE",
  ["fx.overdrive"] = "OVD",
  -- LFO 1..3
  ["lfo1.speed"] = "SPD", ["lfo1.multiplier"] = "MUL", ["lfo1.fade"] = "FAD", ["lfo1.destination"] = "DST",
  ["lfo1.waveform"] = "WAV", ["lfo1.startPhase"] = "PHS", ["lfo1.trigMode"] = "TRG", ["lfo1.depth"] = "DEP",
  ["lfo2.speed"] = "SPD", ["lfo2.multiplier"] = "MUL", ["lfo2.fade"] = "FAD", ["lfo2.destination"] = "DST",
  ["lfo2.waveform"] = "WAV", ["lfo2.startPhase"] = "PHS", ["lfo2.trigMode"] = "TRG", ["lfo2.depth"] = "DEP",
  ["lfo3.speed"] = "SPD", ["lfo3.multiplier"] = "MUL", ["lfo3.fade"] = "FAD", ["lfo3.destination"] = "DST",
  ["lfo3.waveform"] = "WAV", ["lfo3.startPhase"] = "PHS", ["lfo3.trigMode"] = "TRG", ["lfo3.depth"] = "DEP",
  -- Trig (TRG)
  ["trigger.note"] = "NOT",
  ["trigger.velocity"] = "VEL",
  ["trigger.length"] = "LEN",
  ["trigger.filter.restart"] = "FTR",
  ["trigger.lfo.restart"] = "LTR",
  -- Track (TRK)
  ["track.level"] = "LVL",
  ["track.mute"] = "GMT",
  ["track.patternMute"] = "PMT",
  -- Delay (DLY)
  ["delay.time"] = "TIM", ["delay.pingpong"] = "PNG", ["delay.width"] = "WID", ["delay.feedback"] = "FBK",
  ["delay.hpf"] = "HPF", ["delay.lpf"] = "LPF", ["delay.reverbSend"] = "REV", ["delay.mix"] = "MIX",
  -- Reverb (REV)
  ["reverb.predelay"] = "PRE", ["reverb.decay"] = "DEC", ["reverb.shelfFreq"] = "SHF",
  ["reverb.shelfGain"] = "SHG", ["reverb.hpf"] = "HPF", ["reverb.lpf"] = "LPF", ["reverb.mix"] = "MIX",
  -- Chorus (CHR)
  ["chorus.depth"] = "DEP", ["chorus.speed"] = "SPD", ["chorus.hpf"] = "HPF",
  ["chorus.width"] = "WID", ["chorus.delaySend"] = "DLY", ["chorus.reverbSend"] = "REV", ["chorus.mix"] = "MIX",
  -- Mixer (MIX)
  ["comp.threshold"] = "THR", ["comp.attack"] = "ATK", ["comp.release"] = "REL", ["comp.makeup"] = "MUP",
  ["comp.ratio"] = "RAT", ["comp.scSource"] = "SCS", ["comp.scFilter"] = "SCF", ["comp.mix"] = "CMX",
  ["comp.patternVol"] = "PVL", ["ext.dualMono"] = "DMO", ["ext.inL_level"] = "ILL", ["ext.inL_pan"] = "ILP",
  ["ext.inR_level"] = "IRL", ["ext.inR_pan"] = "IRP", ["master.overdrive"] = "OVD",
  -- System Meta Actions & States (SYS)
  ["meta.snap_load"] = "LOD", ["meta.snap_save"] = "SAV", ["meta.snap_slot"] = "SLT",
  ["meta.arm"] = "ARM", ["meta.sync"] = "SNC", ["meta.push_fdbk"] = "PSH",
  ["meta.panic"] = "PNC", ["meta.morph"] = "MRP",
  ["sys.armed"] = "ARM", ["sys.syncing"] = "SNC", ["sys.dt2_online"] = "DT2",
  ["sys.snap_slot"] = "SLT", ["sys.morph"] = "MRP", ["sys.lstsnc"] = "LSC",
  ["sys.snap1"] = "SN1", ["sys.snap2"] = "SN2", ["sys.snap3"] = "SN3", ["sys.snap4"] = "SN4",
}

function M.section_code(sec_name)
  if not sec_name or sec_name == "" then return "---" end
  return M.CTRL_SEC_SHORT[sec_name] or string.upper(string.sub(tostring(sec_name), 1, 3))
end

function M.param_code(param, fallback_id)
  local pid = (type(param) == "table" and param.id) or (type(param) == "string" and param) or fallback_id
  if pid and M.PARAM_CODE[pid] then
    return M.PARAM_CODE[pid]
  end
  local src = (type(param) == "table" and (param.label or param.short)) or pid or "---"
  local cleaned = string.upper(tostring(src):gsub("^%s*[Ee]nv%s+", "E"):gsub("[^%w]", ""))
  if #cleaned == 0 then return "---" end
  return string.sub(cleaned, 1, 3)
end

function M.step_clamped(list, cur, d, eq_fn)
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

-- Sources may use Digitakt II on P01. Feedback destinations start at P02.
function M.get_port_opts(include_dt2)
  local opts = {}
  for p = include_dt2 and 1 or 2, 16 do opts[#opts + 1] = p end
  return opts
end

function M.first_ctrl_port()
  return 2
end

function M.build_port_labels(r, opts)
  local out = {}
  for i, p in ipairs(opts) do
    if p == false then
      out[i] = "ANY (CTRL)"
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

function M.build_mapped_labels(opts, label_map)
  local out = {}
  for i, v in ipairs(opts) do
    out[i] = label_map[v] or tostring(v)
  end
  return out
end

function M.format_ctrl_param_short(param, fallback_id)
  if param and param.id == "source.tune" then return "TUN" end
  if param and param.id == "track.mute" then return "GMUT" end
  if param and param.id == "track.patternMute" then return "PMUT" end
  local src = (param and (param.label or param.short)) or fallback_id or "---"
  local cleaned = string.upper(tostring(src):gsub("^%s*[Ee]nv%s+", "E"):gsub("[^%w]", ""))
  if #cleaned == 0 then return "---" end
  if #cleaned <= 4 then return cleaned end
  return string.sub(cleaned, 1, 4)
end

function M.sync_target_domain(dt2, target, prev_spec)
  if not dt2 or not target then return end
  local new_spec = target.parameter_id and dt2.BY_ID[target.parameter_id] or nil
  local old_min, old_max = dt2.domain(prev_spec)
  local new_min, new_max = dt2.domain(new_spec)
  local nudge = target.mode == "nudge"
  local descending = nudge and (tonumber(target.min) or old_min) > (tonumber(target.max) or old_max)
  if prev_spec == nil or old_min ~= new_min or old_max ~= new_max then
    target.min = descending and new_max or new_min
    target.max = descending and new_min or new_max
  else
    local lo = clamp_int(tonumber(target.min) or new_min, new_min, new_max)
    local hi = clamp_int(tonumber(target.max) or new_max, nudge and new_min or lo, new_max)
    target.min = lo
    target.max = hi
  end
  if target.nudge_step ~= nil then
    local span = math.max(1, math.min(64, new_max - new_min))
    target.nudge_step = clamp_int(tonumber(target.nudge_step) or 1, 1, span)
  end
  if target.nudge_values then
    for i, value in ipairs(target.nudge_values) do
      target.nudge_values[i] = dt2.clamp_value(new_spec, value, new_spec and new_spec.nrpn_tx_steps ~= nil)
    end
  end
end

function M.sync_fdbk_source_domain(dt2, meta, rule, prev_spec)
  if not dt2 or not rule or not rule.source then return end
  local new_spec = (meta and meta.resolve_spec) and meta.resolve_spec(dt2, rule.source)
    or (rule.source.parameter_id and dt2.BY_ID[rule.source.parameter_id])
  local old_min, old_max = dt2.domain(prev_spec)
  local new_min, new_max = dt2.domain(new_spec)
  local domain_changed = (prev_spec == nil or old_min ~= new_min or old_max ~= new_max)
  for _, d in ipairs(rule.dests or {}) do
    local mode = d.fb_mode or "value"
    if mode == "range" then
      if domain_changed then
        d.min = new_min
        d.max = new_max
      else
        local lo = clamp_int(tonumber(d.min) or new_min, new_min, new_max)
        local hi = clamp_int(tonumber(d.max) or new_max, lo, new_max)
        d.min = lo
        d.max = hi
      end
    elseif mode == "gate" then
      if domain_changed and new_min == 0 and new_max == 1 then
        d.threshold = 1
      else
        d.threshold = clamp_int(tonumber(d.threshold) or new_min, new_min, new_max)
      end
    end
  end
end

function M.edit_dt2_target_cell(model, param_idx, d, tbl, on_rename, opts)
  local is_fdbk = opts and opts.is_fdbk == true
  local meta = model.router and model.router.meta or nil
  local is_sys = (tbl.track == "sys")
    or (meta ~= nil and (is_fdbk and meta.is_sys_source(tbl) or (not is_fdbk and meta.is_meta_target(tbl))))
  local param_meta = (not is_sys) and tbl.parameter_id and model.dt2 and model.dt2.BY_ID[tbl.parameter_id] or nil
  local prev_spec = (meta and meta.resolve_spec) and meta.resolve_spec(model.dt2, tbl) or param_meta

  local function sync_domain()
    if is_fdbk and opts and opts.rule then
      M.sync_fdbk_source_domain(model.dt2, meta, opts.rule, prev_spec)
    elseif not is_fdbk and not (meta and meta.is_meta_target(tbl)) then
      M.sync_target_domain(model.dt2, tbl, prev_spec)
    end
  end

  local function enter_sys()
    tbl.track = "sys"
    if meta then
      if is_fdbk then
        if not (tbl.parameter_id and meta.SYS_BY_ID[tbl.parameter_id]) then
          tbl.parameter_id = meta.SYS_STATES[1].id
        end
      else
        if not (tbl.parameter_id and meta.BY_ID[tbl.parameter_id]) then
          local def = meta.ACTIONS[1]
          tbl.parameter_id = def.id
          tbl.mode = def.default_mode
          tbl.meta_arg = def.default_arg
          tbl.meta_arg2 = def.default_arg2
        end
        meta.normalize_target(tbl)
      end
    end
  end

  local function leave_sys_to_dt2(new_track)
    tbl.track = new_track
    tbl.meta_arg = nil
    tbl.meta_arg2 = nil
    if is_fdbk then
      if not (tbl.parameter_id and model.dt2 and model.dt2.BY_ID[tbl.parameter_id]) then
        tbl.parameter_id = "filter.frequency"
      end
    else
      if not (tbl.parameter_id and model.dt2 and model.dt2.BY_ID[tbl.parameter_id]) then
        tbl.parameter_id = "source.tune"
      end
      if tbl.mode == "gate" then
        tbl.mode = "toggle"
      end
    end
  end

  if param_idx == 1 then
    if param_meta and param_meta.is_fx then
      model:show_list_overlay("TRACK", { "FX Channel" }, 1)
      return false
    end
    local dev = model.router and model.router.device or nil
    local trk_opts = M.trk_opts_for(dev)
    local trk_labels = M.trk_labels_for(dev)
    local is_empty = (tbl.track == nil)
    local nxt, idx = M.step_clamped(trk_opts, tbl.track or 1, is_empty and 0 or d)
    if nxt == "sys" then
      enter_sys()
    elseif is_sys then
      leave_sys_to_dt2(nxt)
    else
      tbl.track = nxt
      if model.dt2 and model.dt2.is_param_allowed_on_track and tbl.parameter_id
        and not model.dt2.is_param_allowed_on_track(tbl.parameter_id, nxt) then
        local tk = model.dt2.get_track_kind and model.dt2.get_track_kind(nxt) or "audio"
        tbl.parameter_id = (tk == "midi" and model.dt2.BY_ID["midi.val1"]) and "midi.val1" or "filter.frequency"
        sync_domain()
      end
    end
    on_rename()
    model:show_list_overlay("TRACK", trk_labels, idx)
    return true
  elseif param_idx == 2 then
    local base_secs = (model.dt2 and model.dt2.SECTIONS) or {}
    if #base_secs == 0 then return false end
    local tk = (model.dt2 and model.dt2.get_track_kind) and model.dt2.get_track_kind(tbl.track) or "both"
    local secs = {}
    local sec_labels = {}
    for _, s in ipairs(base_secs) do
      local allow = true
      if not is_sys and tbl.track ~= nil and tbl.track ~= "auto" and tbl.track ~= "current" then
        if s.is_fx then
          allow = (tbl.track == "fx")
        elseif tk == "midi" then
          allow = (s.track_kind == "midi" or s.track_kind == "both")
        elseif tk == "audio" then
          allow = (s.track_kind ~= "midi")
        end
      end
      if allow then
        secs[#secs + 1] = s
        sec_labels[#sec_labels + 1] = s.id
      end
    end
    if meta then
      secs[#secs + 1] = { id = "System", is_sys = true }
      sec_labels[#sec_labels + 1] = "System"
    end
    local is_empty = (tbl.parameter_id == nil and not is_sys)
    local cur_sec = is_sys and "System" or ((param_meta and param_meta.section) or secs[1].id)
    local next_sec, idx = M.step_clamped(secs, cur_sec, is_empty and 0 or d, function(s, c) return s.id == c end)
    if next_sec.is_sys then
      enter_sys()
      sync_domain()
      on_rename()
    else
      local raw_list = model.dt2.BY_SECTION[next_sec.id] or {}
      local list = {}
      for _, p in ipairs(raw_list) do
        if is_sys or next_sec.is_fx or not model.dt2.is_param_allowed_on_track
          or tbl.track == nil or tbl.track == "auto" or tbl.track == "current" or tbl.track == "fx"
          or model.dt2.is_param_allowed_on_track(p.id, tbl.track) then
          list[#list + 1] = p
        end
      end
      if list[1] then
        tbl.parameter_id = list[1].id
        tbl.meta_arg = nil
        tbl.meta_arg2 = nil
        if not is_fdbk and tbl.mode == "gate" then
          tbl.mode = "toggle"
        end
        if next_sec.is_fx then
          tbl.track = "fx"
        elseif tbl.track == "fx" or tbl.track == "sys" or tbl.track == nil then
          tbl.track = 1
        end
        sync_domain()
        on_rename()
      end
    end
    model:show_list_overlay("SECTION", sec_labels, idx)
    return true
  elseif param_idx == 3 then
    if is_sys and meta then
      if is_fdbk then
        local list = meta.SYS_STATES
        local next_s, idx = M.step_clamped(list, tbl.parameter_id or list[1].id, d, function(item, c) return item.id == c end)
        local labels = {}
        for i, item in ipairs(list) do labels[i] = item.label end
        tbl.track = "sys"
        tbl.parameter_id = next_s.id
        sync_domain()
        on_rename()
        model:show_list_overlay("PARAM", labels, idx)
        return true
      else
        local list = meta.ACTIONS
        local prev_id = tbl.parameter_id
        local next_a, idx = M.step_clamped(list, prev_id or list[1].id, d, function(item, c) return item.id == c end)
        local labels = {}
        for i, item in ipairs(list) do labels[i] = item.label end
        tbl.track = "sys"
        tbl.parameter_id = next_a.id
        if next_a.id ~= prev_id then
          tbl.mode = next_a.default_mode
          tbl.meta_arg = next_a.default_arg
          tbl.meta_arg2 = next_a.default_arg2
        end
        meta.normalize_target(tbl)
        on_rename()
        model:show_list_overlay("ACTION", labels, idx)
        return true
      end
    end
    local cur_sec = (param_meta and param_meta.section) or "Source"
    local list = (model.dt2 and model.dt2.BY_SECTION[cur_sec]) or (model.dt2 and model.dt2.PARAMETERS) or {}
    if #list == 0 then return false end
    local is_empty = (tbl.parameter_id == nil)
    local next_p, idx = M.step_clamped(list, tbl.parameter_id or list[1].id, is_empty and 0 or d, function(item, c) return item.id == c end)
    local par_labels = {}
    for i, item in ipairs(list) do par_labels[i] = item.label or item.short or item.id end
    tbl.parameter_id = next_p.id
    if next_p.is_fx then
      tbl.track = "fx"
    elseif tbl.track == "fx" or tbl.track == "sys" or tbl.track == nil then
      tbl.track = 1
    end
    sync_domain()
    on_rename()
    model:show_list_overlay("PARAM", par_labels, idx)
    return true
  end
  return false
end

return M
