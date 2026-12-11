-- Deterministic half-duplex SysEx transport channel for Elektron Digitakt II.
-- Guarantees:
--   * Explicit channel lifecycle (CLOSED / IDLE / QUIET_WAIT / TX_WAIT_FIRST_BYTE / RX_STREAMING / DRAINING / COOLDOWN)
--   * Strictly 1 atomic SysEx step in flight at any time
--   * Priority queue with coalescing, in-place upgrade, and inter-step preemption
--   * Separate first-byte and byte-stall timeouts + instant channel-MIDI abort detection
--   * Mandatory DRAINING phase after any error/abort/cancel so stale tail bytes never poison the next request
--   * Zero norns globals; fully injectable clock & MIDI transport for unit/fuzz tests.

local M = {}
M.__index = M

M.FSM = {
  CLOSED = "CLOSED",
  IDLE = "IDLE",
  QUIET_WAIT = "QUIET_WAIT",
  TX_WAIT_FIRST_BYTE = "TX_WAIT_FIRST_BYTE",
  RX_STREAMING = "RX_STREAMING",
  DRAINING = "DRAINING",
  COOLDOWN = "COOLDOWN",
}

local DEFAULT_CONFIG = {
  inter_step_gap_ms = 30,
  inter_job_gap_ms = 120,
  drain_quiet_ms = 200,
  max_drain_ms = 1500,
  first_byte_timeout_ms = 800,
  rx_stall_timeout_ms = 500,
  max_rx_ms = 8000,
  midi_quiet_ms = 70,
}

local function merge_config(cfg)
  local out = {}
  for k, v in pairs(DEFAULT_CONFIG) do out[k] = v end
  if type(cfg) == "table" then
    for k, v in pairs(cfg) do out[k] = v end
  end
  return out
end

function M.new(deps)
  assert(deps and deps.sysex, "SyncChannel requires deps.sysex")
  local self = setmetatable({
    sx = deps.sysex,
    send_midi = deps.send_midi or function() end,
    now_ms = deps.now_ms or function() return math.floor(os.clock() * 1000) end,
    get_stream_spec = deps.get_stream_spec,
    on_event = deps.on_event or function() end,
    on_unsolicited = deps.on_unsolicited,
    config = merge_config(deps.config),

    fsm = M.FSM.CLOSED,
    paused = false,
    next_job_id = 1,
    next_msg_id = 20000,
    queue = {},
    active = nil,

    cooldown_until = 0,
    drain_started_at = 0,
    drain_last_sysex_at = 0,
    last_ch_midi_at = nil,
    last_done_at = nil,

    stats = {
      tx_reqs = 0,
      rx_ok = 0,
      rx_corrupt = 0,
      rx_aborted_midi = 0,
      rx_aborted_nested = 0,
      rx_timeout_first = 0,
      rx_timeout_stall = 0,
      rx_unsolicited = 0,
      ch_midi_during_rx = 0,
      drained = 0,
      upgraded = 0,
      coalesced = 0,
      preempted = 0,
      last_rtt_ms = nil,
      avg_rtt_ms = nil,
      rtt_samples = 0,
      last_dump_bytes = 0,
    },
  }, M)

  self.parser = self.sx.StreamParser.new({
    streaming = true,
    get_stream_spec = function(family, dump_type, slot)
      return self:_on_stream_header(family, dump_type, slot)
    end,
    on_abort = function(info)
      self:_on_stream_abort(info)
    end,
  })

  return self
end

function M:_emit(kind, data)
  if self.on_event then
    self.on_event(kind, data)
  end
end

function M:_set_fsm(next_fsm, reason)
  if self.fsm == next_fsm then return end
  local prev = self.fsm
  self.fsm = next_fsm
  self:_emit("fsm", { prev = prev, fsm = next_fsm, reason = reason })
end

function M:_take_msg_id()
  local id = self.next_msg_id
  self.next_msg_id = (id >= 0xFFFF) and 20000 or (id + 1)
  return id
end

function M:_record_rtt(rtt_ms)
  self.stats.last_rtt_ms = rtt_ms
  local n = self.stats.rtt_samples + 1
  self.stats.rtt_samples = n
  if not self.stats.avg_rtt_ms then
    self.stats.avg_rtt_ms = rtt_ms
  else
    -- Exponential moving average (alpha = 0.25)
    self.stats.avg_rtt_ms = math.floor(self.stats.avg_rtt_ms * 0.75 + rtt_ms * 0.25 + 0.5)
  end
end

function M:is_open()
  return self.fsm ~= M.FSM.CLOSED
end

function M:is_rx_active()
  return self.fsm == M.FSM.RX_STREAMING
end

function M:open()
  if self.fsm ~= M.FSM.CLOSED then return false end
  self.parser:reset()
  self.active = nil
  self.paused = false
  self.cooldown_until = 0
  self:_set_fsm(M.FSM.IDLE, "open")
  return true
end

function M:close(opts)
  if self.fsm == M.FSM.CLOSED then return false end
  local clear_queue = (opts == nil) or (opts.clear_queue ~= false)
  if self.active then
    local act = self.active
    self.active = nil
    if act.job.on_fail then
      act.job.on_fail("closed", act.job)
    end
    self:_emit("job_fail", { job = act.job, reason = "closed" })
  end
  if clear_queue then
    self.queue = {}
  end
  self.parser:reset()
  self.paused = false
  self:_set_fsm(M.FSM.CLOSED, "close")
  return true
end

function M:pause()
  self.paused = true
  if self.fsm == M.FSM.QUIET_WAIT then
    self:_set_fsm(M.FSM.IDLE, "pause")
  end
end

function M:resume()
  self.paused = false
end

function M:set_config(patch)
  if type(patch) ~= "table" then return end
  for k, v in pairs(patch) do
    if DEFAULT_CONFIG[k] ~= nil then
      self.config[k] = v
    end
  end
end

function M:cancel(key_or_id)
  local removed = 0
  local next_q = {}
  for _, j in ipairs(self.queue) do
    if j.key == key_or_id or j.id == key_or_id then
      removed = removed + 1
    else
      next_q[#next_q + 1] = j
    end
  end
  self.queue = next_q

  if self.active and (self.active.job.key == key_or_id or self.active.job.id == key_or_id) then
    self.active.superseded = true
    removed = removed + 1
    if self.fsm == M.FSM.TX_WAIT_FIRST_BYTE or self.fsm == M.FSM.RX_STREAMING then
      self:_enter_draining(self.now_ms(), "cancelled")
    end
  end
  return removed
end

function M:enqueue(job)
  if self.fsm == M.FSM.CLOSED then
    return nil, "rejected_closed"
  end
  assert(type(job) == "table" and job.key, "SyncChannel:enqueue requires job.key")
  local now = self.now_ms()
  local entry = {
    id = self.next_job_id,
    key = job.key,
    priority = job.priority or 2,
    not_before_ms = job.not_before_ms or (now + (job.debounce_ms or 0)),
    quiet_midi = job.quiet_midi == true,
    silent = job.silent == true,
    interruptible = job.interruptible == true,
    max_retries = (job.max_retries ~= nil) and job.max_retries or 1,
    supersedes_keys = job.supersedes_keys,
    upgrade_dump_type = job.upgrade_dump_type,
    steps = job.steps,
    build_steps = job.build_steps,
    on_step_ok = job.on_step_ok,
    on_done = job.on_done,
    on_fail = job.on_fail,
    meta = job.meta,
  }
  self.next_job_id = self.next_job_id + 1

  -- 1. Check in-place upgrade of an in-flight lower-priority step (e.g. track_poll 0x54 -> manual/settings 0x54)
  if self.active and not self.active.superseded
    and (self.fsm == M.FSM.TX_WAIT_FIRST_BYTE or self.fsm == M.FSM.RX_STREAMING)
    and entry.upgrade_dump_type ~= nil
    and self.active.step and self.active.step.kind == "dump"
    and self.active.step.expected_type == entry.upgrade_dump_type
    and entry.priority < self.active.job.priority then
    local act = self.active
    act.job.priority = entry.priority
    act.job.silent = act.job.silent and entry.silent
    act.job.max_retries = math.max(act.job.max_retries or 0, entry.max_retries or 0)
    act.retries_left = math.max(act.retries_left or 0, entry.max_retries or 0)
    local prev_step_ok = act.job.on_step_ok
    local new_step_ok = entry.on_step_ok
    act.job.on_step_ok = function(frame, step, j)
      if prev_step_ok then prev_step_ok(frame, step, j) end
      if new_step_ok then new_step_ok(frame, step, j) end
    end
    local prev_done = act.job.on_done
    local new_done = entry.on_done
    act.job.on_done = function(j)
      if prev_done then prev_done(j) end
      if new_done then new_done(j) end
    end
    local prev_fail = act.job.on_fail
    local new_fail = entry.on_fail
    act.job.on_fail = function(reason, j)
      if prev_fail then prev_fail(reason, j) end
      if new_fail then new_fail(reason, j) end
    end
    self.stats.upgraded = self.stats.upgraded + 1
    self:_emit("job_upgraded", { active = act.job, by = entry })
    return act.job.id, "upgraded"
  end

  -- 2. Supersede lower-priority queued keys if requested
  if entry.supersedes_keys then
    local kept = {}
    for _, qj in ipairs(self.queue) do
      if not entry.supersedes_keys[qj.key] then
        kept[#kept + 1] = qj
      end
    end
    self.queue = kept
    if self.active and entry.supersedes_keys[self.active.job.key] then
      self.active.superseded = true
    end
  end

  -- 3. Coalesce by key
  for i, qj in ipairs(self.queue) do
    if qj.key == entry.key then
      self.queue[i] = entry
      self.stats.coalesced = self.stats.coalesced + 1
      self:_emit("job_coalesced", { job = entry, replaced = qj.id })
      return entry.id, "coalesced"
    end
  end

  self.queue[#self.queue + 1] = entry
  self:_emit("job_queued", { job = entry })

  -- Fast-path immediate start if channel is IDLE and job has no debounce/midi wait
  if self.fsm == M.FSM.IDLE and not self.paused and now >= entry.not_before_ms then
    self:_try_start_next_job(now)
    if self.active and self.active.job.id == entry.id then
      return entry.id, "started"
    end
  end
  return entry.id, "queued"
end

function M:_pick_ready_job(now)
  local best_idx = nil
  local best = nil
  for i, j in ipairs(self.queue) do
    if now >= (j.not_before_ms or 0) then
      if not best or j.priority < best.priority or (j.priority == best.priority and j.id < best.id) then
        best = j
        best_idx = i
      end
    end
  end
  return best_idx, best
end

function M:_has_preempting_job(now, cur_job)
  local _, best = self:_pick_ready_job(now)
  if not best then return false end
  return best.priority < cur_job.priority or best.key == cur_job.key
end

function M:_try_start_next_job(now)
  if self.paused then return false end
  local idx, job = self:_pick_ready_job(now)
  if not job then
    if self.fsm == M.FSM.QUIET_WAIT then
      self:_set_fsm(M.FSM.IDLE, "queue_empty")
    end
    return false
  end

  -- Enforce quiet conditions (parser idle + midi_quiet_ms for quiet_midi jobs)
  if self.parser:is_active() then
    self:_set_fsm(M.FSM.QUIET_WAIT, "parser_busy")
    return false
  end
  if job.quiet_midi and self.last_ch_midi_at and (now - self.last_ch_midi_at) < self.config.midi_quiet_ms then
    self:_set_fsm(M.FSM.QUIET_WAIT, "midi_busy")
    return false
  end

  table.remove(self.queue, idx)
  local steps = job.steps
  if type(job.build_steps) == "function" then
    steps = job.build_steps(job)
  end
  if not steps or #steps == 0 then
    if job.on_done then job.on_done(job) end
    self:_emit("job_ok", { job = job, steps = 0 })
    self:_set_fsm(M.FSM.IDLE, "empty_job")
    return true
  end

  self.active = {
    job = job,
    steps = steps,
    step_idx = 1,
    step = nil,
    retries_left = job.max_retries or 0,
    tx_at = 0,
    rx_started_at = 0,
    last_rx_byte_at = 0,
    rx_bytes = 0,
    superseded = false,
  }
  self:_start_current_step(now)
  return true
end

function M:_start_current_step(now)
  local act = self.active
  if not act then return end
  local step = act.steps[act.step_idx]
  if not step then
    self:_finish_active_job(now)
    return
  end
  act.step = step
  act.tx_at = now
  act.rx_started_at = 0
  act.last_rx_byte_at = now
  act.rx_bytes = 0

  local pkt
  if step.kind == "api" then
    step.msg_id = self:_take_msg_id()
    pkt = self.sx.build_api_request(step.msg_id, step.api_id)
  else
    pkt = self.sx.build_dump_request(step.request_type, step.expected_slot or 0)
  end

  self.stats.tx_reqs = self.stats.tx_reqs + 1
  self:_set_fsm(M.FSM.TX_WAIT_FIRST_BYTE, step.label or step.kind)
  self:_emit("step_tx", { job = act.job, step = step, step_idx = act.step_idx, total_steps = #act.steps })
  self.send_midi(pkt)
end

function M:_finish_active_job(now)
  local act = self.active
  self.active = nil
  self.last_done_at = now
  self.cooldown_until = now + self.config.inter_job_gap_ms
  self:_set_fsm(M.FSM.COOLDOWN, "job_done")
  if act then
    if act.job.on_done then act.job.on_done(act.job) end
    self:_emit("job_ok", { job = act.job, steps = #act.steps })
  end
end

function M:_enter_draining(now, reason)
  local act = self.active
  self.drain_started_at = now
  self.drain_last_sysex_at = now
  self:_set_fsm(M.FSM.DRAINING, reason)

  if not act then return end
  if not act.superseded and (act.retries_left or 0) > 0 then
    act.retries_left = act.retries_left - 1
    act.pending_retry = true
    self:_emit("step_retry", { job = act.job, step = act.step, reason = reason, retries_left = act.retries_left })
  else
    self.active = nil
    self.last_done_at = now
    local fail_reason = act.superseded and "superseded" or reason
    if act.job.on_fail then act.job.on_fail(fail_reason, act.job) end
    self:_emit("job_fail", { job = act.job, step = act.step, reason = fail_reason })
  end
end

function M:_on_stream_header(family, dump_type, slot)
  if self.fsm ~= M.FSM.TX_WAIT_FIRST_BYTE or not self.active or not self.active.step then
    return false
  end
  local step = self.active.step
  if step.kind ~= "dump" then
    return false
  end
  if family ~= self.sx.FAMILY_DIGITAKT_II then
    return false
  end
  if dump_type ~= step.expected_type then
    return false
  end
  if step.expected_slot ~= nil and slot ~= step.expected_slot then
    return false
  end

  local now = self.now_ms()
  self.active.rx_started_at = now
  self.active.last_rx_byte_at = now
  self:_set_fsm(M.FSM.RX_STREAMING, step.label or "dump")

  if self.get_stream_spec then
    return self.get_stream_spec(family, dump_type, slot, step, self.active.job)
  end
  return nil
end

function M:_on_stream_abort(info)
  if self.fsm ~= M.FSM.RX_STREAMING and self.fsm ~= M.FSM.TX_WAIT_FIRST_BYTE then
    return
  end
  if not self.active then return end
  -- Ignore aborts of skipped unsolicited frames while waiting for our own first byte
  if info and info.mode == "skip" then
    return
  end
  if info and info.reason == "channel_status" then
    self.stats.rx_aborted_midi = self.stats.rx_aborted_midi + 1
  else
    self.stats.rx_aborted_nested = self.stats.rx_aborted_nested + 1
  end
  self:_enter_draining(self.now_ms(), info and info.reason or "aborted")
end

function M:_handle_frame(frame, now)
  if not frame or frame.skipped then
    if frame and frame.skipped and self.fsm == M.FSM.IDLE then
      self.stats.rx_unsolicited = self.stats.rx_unsolicited + 1
    end
    return
  end

  if self.fsm == M.FSM.CLOSED or self.fsm == M.FSM.DRAINING then
    return
  end

  local act = self.active
  if not act or not act.step then
    self.stats.rx_unsolicited = self.stats.rx_unsolicited + 1
    if self.on_unsolicited then
      self.on_unsolicited(frame)
    end
    self:_emit("unsolicited", { frame = frame })
    return
  end

  local step = act.step
  if step.kind == "api" then
    if frame.kind ~= "api" or frame.response_id ~= step.msg_id or frame.api_id ~= (step.api_id + self.sx.API_RESPONSE) then
      return
    end
    local rtt = math.max(0, now - act.tx_at)
    self:_record_rtt(rtt)
    self.stats.rx_ok = self.stats.rx_ok + 1
    self.stats.last_dump_bytes = frame.raw_len or 0
    if act.job.on_step_ok then act.job.on_step_ok(frame, step, act.job) end
    self:_emit("step_ok", { job = act.job, step = step, frame = frame, rtt_ms = rtt })
  elseif step.kind == "dump" then
    if frame.kind ~= "dump" or frame.family ~= self.sx.FAMILY_DIGITAKT_II then
      return
    end
    if frame.type ~= step.expected_type or (step.expected_slot ~= nil and frame.slot ~= step.expected_slot) then
      return
    end
    if not frame.checksum_ok or not frame.count_ok then
      self.stats.rx_corrupt = self.stats.rx_corrupt + 1
      self:_enter_draining(now, "corrupt_dump")
      return
    end
    local rtt = math.max(0, now - act.tx_at)
    self:_record_rtt(rtt)
    self.stats.rx_ok = self.stats.rx_ok + 1
    self.stats.last_dump_bytes = frame.raw_len or act.rx_bytes or 0
    if act.job.on_step_ok then
      local ok, err = act.job.on_step_ok(frame, step, act.job)
      if ok == false then
        self.stats.rx_corrupt = self.stats.rx_corrupt + 1
        self:_enter_draining(now, err or "decode_error")
        return
      end
    end
    self:_emit("step_ok", { job = act.job, step = step, frame = frame, rtt_ms = rtt })
  end

  -- Step succeeded: advance or finish job via COOLDOWN
  if act.superseded then
    self.active = nil
    self.stats.preempted = self.stats.preempted + 1
    self.last_done_at = now
    self.cooldown_until = now + self.config.inter_job_gap_ms
    self:_set_fsm(M.FSM.COOLDOWN, "superseded_done")
    if act.job.on_fail then act.job.on_fail("superseded", act.job) end
    self:_emit("job_fail", { job = act.job, reason = "superseded" })
    return
  end

  act.step_idx = act.step_idx + 1
  act.step = nil
  act.retries_left = act.job.max_retries or 0
  if act.step_idx <= #act.steps then
    self.cooldown_until = now + self.config.inter_step_gap_ms
    self:_set_fsm(M.FSM.COOLDOWN, "inter_step")
  else
    self:_finish_active_job(now)
  end
end

function M:on_midi(bytes)
  if not bytes or #bytes == 0 then return nil end
  if #bytes == 1 and bytes[1] >= 0xF8 then
    -- Single realtime byte (clock / active sensing): transparent
    return nil
  end

  local now = self.now_ms()
  local has_syx_start = false
  local has_ch_status = false
  local parser_was_active = self.parser:is_active()

  for i = 1, #bytes do
    local b = bytes[i]
    if b == 0xF0 then
      has_syx_start = true
    elseif b >= 0x80 and b < 0xF0 then
      has_ch_status = true
    end
  end

  if has_ch_status and self.fsm == M.FSM.RX_STREAMING then
    self.stats.ch_midi_during_rx = self.stats.ch_midi_during_rx + 1
  end

  local in_sysex = has_syx_start or parser_was_active
  if in_sysex then
    if self.fsm == M.FSM.DRAINING then
      self.drain_last_sysex_at = now
    elseif self.active and (self.fsm == M.FSM.RX_STREAMING or self.fsm == M.FSM.TX_WAIT_FIRST_BYTE) then
      self.active.last_rx_byte_at = now
      self.active.rx_bytes = self.active.rx_bytes + #bytes
    end

    local frames, leftover = self.parser:push(bytes)
    for _, frame in ipairs(frames) do
      self:_handle_frame(frame, now)
    end
    if leftover and #leftover > 0 then
      for i = 1, #leftover do
        local b = leftover[i]
        if b >= 0x80 and b < 0xF0 then
          self.last_ch_midi_at = now
          break
        end
      end
      return leftover
    end
    return nil
  end

  if has_ch_status then
    self.last_ch_midi_at = now
  end
  return bytes
end

function M:tick(now)
  now = now or self.now_ms()
  if self.fsm == M.FSM.CLOSED then
    return
  end

  if self.fsm == M.FSM.DRAINING then
    local quiet_ok = (not self.parser:is_active()) and ((now - self.drain_last_sysex_at) >= self.config.drain_quiet_ms)
    local cap_hit = (now - self.drain_started_at) >= self.config.max_drain_ms
    if quiet_ok or cap_hit then
      self.parser:reset()
      self.stats.drained = self.stats.drained + 1
      self.cooldown_until = now + self.config.inter_job_gap_ms
      self:_set_fsm(M.FSM.COOLDOWN, cap_hit and "drain_cap" or "drain_quiet")
    end
    return
  end

  if self.fsm == M.FSM.COOLDOWN then
    if now < self.cooldown_until then
      return
    end
    if self.active then
      local act = self.active
      if act.pending_retry then
        act.pending_retry = false
        self:_start_current_step(now)
        return
      end
      if act.job.interruptible and self:_has_preempting_job(now, act.job) then
        self.active = nil
        self.stats.preempted = self.stats.preempted + 1
        if act.job.on_fail then act.job.on_fail("preempted", act.job) end
        self:_emit("job_fail", { job = act.job, reason = "preempted" })
        self:_set_fsm(M.FSM.IDLE, "preempted")
      else
        self:_start_current_step(now)
        return
      end
    else
      self:_set_fsm(M.FSM.IDLE, "cooldown_done")
    end
  end

  if self.fsm == M.FSM.TX_WAIT_FIRST_BYTE then
    if self.active and (now - self.active.tx_at) >= self.config.first_byte_timeout_ms then
      self.stats.rx_timeout_first = self.stats.rx_timeout_first + 1
      self:_enter_draining(now, "first_byte_timeout")
    end
    return
  end

  if self.fsm == M.FSM.RX_STREAMING then
    if self.active then
      local stall = (now - self.active.last_rx_byte_at) >= self.config.rx_stall_timeout_ms
      local too_long = (now - self.active.rx_started_at) >= self.config.max_rx_ms
      if stall or too_long then
        self.stats.rx_timeout_stall = self.stats.rx_timeout_stall + 1
        self.parser:reset()
        self:_enter_draining(now, stall and "rx_stall" or "max_rx_timeout")
      end
    end
    return
  end

  if self.fsm == M.FSM.IDLE or self.fsm == M.FSM.QUIET_WAIT then
    self:_try_start_next_job(now)
  end
end

function M:queue_summary()
  local out = {}
  for i, j in ipairs(self.queue) do
    out[i] = { id = j.id, key = j.key, priority = j.priority, not_before_ms = j.not_before_ms }
  end
  return out
end

function M:state()
  return {
    fsm = self.fsm,
    open = self:is_open(),
    paused = self.paused,
    rx_active = self:is_rx_active(),
    in_flight = self.active and {
      id = self.active.job.id,
      key = self.active.job.key,
      priority = self.active.job.priority,
      step_idx = self.active.step_idx,
      total_steps = #self.active.steps,
      step_label = self.active.step and self.active.step.label or nil,
      rx_bytes = self.active.rx_bytes,
    } or nil,
    queue = self:queue_summary(),
    stats = self.stats,
  }
end

return M
