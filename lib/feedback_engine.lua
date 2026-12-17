-- Feedback & echo-guard engine for greipr.
-- Manages controller LED/CC feedback rules, range note tracking, and loop suppression.

local M = {}

local ECHO_TTL_MS = 120

function M.is_echo(r, port_id, bytes)
  local now = r.now_ms()
  local fp = r.mc.fingerprint(port_id, bytes)
  local until_ms = r.echo_guard[fp]
  if until_ms and now <= until_ms then
    r.echo_guard[fp] = nil
    return true
  end
  if until_ms ~= nil then
    r.echo_guard[fp] = nil
  end
  return false
end

function M.record_echo(r, port_id, bytes)
  local now = r.now_ms()
  if now >= (r.echo_cleanup_at or 0) then
    for fp, until_ms in pairs(r.echo_guard) do
      if now > until_ms then r.echo_guard[fp] = nil end
    end
    r.echo_cleanup_at = now + 1000
  end
  local fp = r.mc.fingerprint(port_id, bytes)
  r.echo_guard[fp] = now + ECHO_TTL_MS
end

function M.clear_rule_runtime(r, rule)
  if not rule then return end
  r.feedback_lit_notes[rule.id] = nil
  r.feedback_lit_notes[tostring(rule.id) .. ":set"] = nil
  for i = 2, #(rule.dests or {}) do
    r.feedback_lit_notes[tostring(rule.id) .. ":" .. tostring(i)] = nil
  end
  r.feedback_activity[rule.id] = nil
end

function M.dest_matches_origin(dst, origin_source)
  if not origin_source or not dst or dst.type == "note" then return false end
  if origin_source.type == "cc" and origin_source.enc_fmt ~= nil then
    return false
  end
  return (origin_source.port == nil or tonumber(dst.port) == tonumber(origin_source.port))
    and dst.type == origin_source.type
    and tonumber(dst.channel) == tonumber(origin_source.channel)
    and tonumber(dst.number) == tonumber(origin_source.number)
end

function M.send_rule(r, rule, value, origin_source)
  if not rule or not rule.enabled then return 0 end
  local targets = (type(rule.dests) == "table" and #rule.dests > 0) and rule.dests or nil
  if not targets then return 0 end

  local src_spec = (r.meta and r.meta.resolve_spec) and r.meta.resolve_spec(r.dt2, rule.source)
    or (rule.source and rule.source.parameter_id and r.dt2 and r.dt2.BY_ID[rule.source.parameter_id])
  local smin, smax = 0, 127
  if r.dt2 and r.dt2.domain then
    smin, smax = r.dt2.domain(src_spec)
  end

  local next_range_notes = {}
  local outgoing = {}
  local total_sent = 0

  for idx, d in ipairs(targets) do
    local port_id = tonumber(d.port)
    if port_id and port_id ~= r.config.dt2_port and not M.dest_matches_origin(d, origin_source) then
      local pkey = (idx == 1) and rule.id or (tostring(rule.id) .. ":" .. tostring(idx))
      local prev_lit = (type(r.feedback_lit_notes[pkey]) == "number") and r.feedback_lit_notes[pkey] or nil
      local msgs, next_lit = r.mc.build_feedback_rule_messages(d, value, prev_lit, smin, smax)
      r.feedback_lit_notes[pkey] = next_lit
      if next_lit ~= nil and d.fb_mode == "range" then
        local ch = tonumber(d.channel) or 1
        local nkey = port_id .. ":" .. ch .. ":" .. next_lit
        next_range_notes[nkey] = { port = port_id, ch = ch, note = next_lit }
      end
      for _, bytes in ipairs(msgs) do
        outgoing[#outgoing + 1] = { port = port_id, bytes = bytes }
      end
    end
  end

  local set_key = tostring(rule.id) .. ":set"
  local prev_set = r.feedback_lit_notes[set_key] or {}
  for nkey, info in pairs(prev_set) do
    if not next_range_notes[nkey] then
      local off_bytes = { 0x80 | ((info.ch - 1) & 0x0F), info.note & 0x7F, 0 }
      M.record_echo(r, info.port, off_bytes)
      r.send_midi(info.port, off_bytes)
      total_sent = total_sent + 1
    end
  end
  r.feedback_lit_notes[set_key] = next_range_notes

  for _, pkt in ipairs(outgoing) do
    M.record_echo(r, pkt.port, pkt.bytes)
    r.send_midi(pkt.port, pkt.bytes)
    total_sent = total_sent + 1
  end
  if total_sent > 0 then
    r.feedback_activity[rule.id] = r.now_ms()
  end
  return total_sent
end

function M.refresh_all(r)
  local count = 0
  for _, rule in ipairs(r.feedback_rules) do
    if rule.enabled and rule.source then
      local val
      if r.meta and r.meta.is_sys_source(rule.source) then
        val = r.meta.get_sys_value(r, rule.source.parameter_id)
      else
        local sk = r:state_key(rule.source)
        val = sk and r.param_state[sk]
      end
      if val ~= nil then
        if M.send_rule(r, rule, val) > 0 then
          count = count + 1
        end
      end
    end
  end
  return count
end

function M.broadcast(r, key, value, origin_source)
  if not key then return end
  for _, rule in ipairs(r.feedback_rules) do
    if rule.enabled and rule.source and not (r.meta and r.meta.is_sys_source(rule.source))
      and r:state_key(rule.source) == key then
      M.send_rule(r, rule, value, origin_source)
    end
  end
end

function M.broadcast_sys(r, state_id)
  if not state_id or not r.meta then return end
  local val = r.meta.get_sys_value(r, state_id)
  if val == nil then return end
  for _, rule in ipairs(r.feedback_rules) do
    if rule.enabled and rule.source and r.meta.is_sys_source(rule.source)
      and rule.source.parameter_id == state_id then
      M.send_rule(r, rule, val, nil)
    end
  end
end

return M
