-- Digitakt II SysEx synchronization, API identity, and 0x54 MIDI diagnostics for greipr.

local M = {}

local API_TIMEOUT_MS = 5000
local API_RETRIES = 2
local DUMP_STALL_MS = 5000
local DUMP_MAX_RX_MS = 12000
local RX_STALL_MS = 600
local DUMP_RETRIES = 1
local INTER_DUMP_GAP_MS = 120
local INTER_TRACK_GAP_MS = 30
local DRAIN_QUIET_MS = 200
local MAX_DRAIN_MS = 1500
local TRACK_SYNC_DEBOUNCE_MS = 120
local SAMPLE_CHANGE_DEBOUNCE_MS = 120
local SAMPLE_SYNC_TIMEOUT_MS = 1000
local POLL_FAIL_BACKOFF_MS = 1000
local MIDI_BUSY_WINDOW_MS = 70
local SAMPLE_BANK = "source.sample.bank"
local SAMPLE_SLOT = "source.sample.slot"

local function record_rtt(r, rtt_ms)
  if not r.sync_stats then return end
  r.sync_stats.last_rtt_ms = rtt_ms
  local n = (r.sync_stats.rtt_samples or 0) + 1
  r.sync_stats.rtt_samples = n
  if not r.sync_stats.avg_rtt_ms then
    r.sync_stats.avg_rtt_ms = rtt_ms
  else
    r.sync_stats.avg_rtt_ms = math.floor(r.sync_stats.avg_rtt_ms * 0.75 + rtt_ms * 0.25 + 0.5)
  end
end

function M.is_draining(r, now)
  return (r.sync_drain_until or 0) > 0 and now < r.sync_drain_until
end

function M.enter_draining(r, now, reason)
  r.sync_drain_started_at = now
  r.sync_drain_until = now + DRAIN_QUIET_MS
  if r.sync_stats then
    r.sync_stats.drained = (r.sync_stats.drained or 0) + 1
  end
end

function M.on_sysex_rx_activity(r, byte_count)
  local now = r.now_ms()
  if (r.sync_drain_until or 0) > 0 then
    r.sync_drain_until = math.min((r.sync_drain_started_at or now) + MAX_DRAIN_MS, now + DRAIN_QUIET_MS)
  end
  local p = r.pending_sync
  if p and not p.pending_retry then
    if not p.rx_started_at then
      p.rx_started_at = now
      p.expires_at = math.max(p.expires_at or 0, now + DUMP_MAX_RX_MS)
    end
    p.last_rx_at = now
  end
end

function M.on_sysex_abort(r, info)
  local p = r.pending_sync
  if not p or p.pending_retry then return end
  if info and info.mode == "skip" then return end
  local now = r.now_ms()
  if r.sync_stats then
    r.sync_stats.rx_aborted_midi = (r.sync_stats.rx_aborted_midi or 0) + 1
  end
  M.enter_draining(r, now, info and info.reason or "aborted")
  if (p.retries_left or 0) > 0 then
    p.pending_retry = true
    p.last_rx_at = nil
    p.rx_started_at = nil
  else
    M.fail_pending_sync(r, now, "Sync aborted", 1100, "sync_error")
  end
end

local function sync_gap_ready(r, now)
  if M.is_draining(r, now) then return false end
  return (now - (r.last_sync_done_at or -INTER_DUMP_GAP_MS)) >= INTER_DUMP_GAP_MS
end

local function sync_queue_empty(q)
  return not q or (not q.identify and not q.follow_up and not q.settings and not q.snapshot and not q.track_change
    and (not q.sample_changes or not next(q.sample_changes)))
end

local function dev_family(r)
  return (r and r.device and r.device.sysex_family) or r.sx.FAMILY_DIGITAKT_II
end

local function dev_product_id(r)
  return (r and r.device and r.device.product_id) or r.sx.PRODUCT_ID_DIGITAKT_II
end

local function dev_audio_tracks(r)
  return (r and r.device and r.device.audio_tracks) or 16
end

local function dev_short_name(r)
  return (r and r.device and r.device.short_name) or "DT2"
end

local function start_identify(r)
  r.pending_api = {}
  r.identity.status = "Identifying..."
  M.send_api_request(r, r.sx.API_DEVICE, API_RETRIES, function(args)
    local pid, name, supported_ids = r.sx.parse_device_args(args)
    local expected_pid = dev_product_id(r)
    local mismatch = (pid ~= nil and pid ~= expected_pid)
    r.identity.product_id = pid
    r.identity.name = name
    r.identity.supported_ids = supported_ids or {}
    r.identity.mismatch = mismatch
    r.identity.verified = (pid == expected_pid)

    if mismatch then
      r.config.armed = false
      if r.broadcast_sys_feedback then
        r:broadcast_sys_feedback("sys.armed")
      end
      r.identity.status = string.format("WRONG DEVICE (%s)", name or ("ID " .. tostring(pid)))
      r.on_change("identity_mismatch")
    end

    M.send_api_request(r, r.sx.API_VERSION, API_RETRIES, function(vargs)
      local build, ver = r.sx.parse_version_args(vargs)
      r.identity.build = build
      r.identity.os_version = ver
      if not r.identity.mismatch then
        r.identity.status = string.format("%s OS %s", name or ("ID " .. tostring(pid)), ver or "?")
      end
      r.on_change("identified")
    end)
  end)
end

function M.take_msg_id(r)
  local id = r.next_msg_id
  r.next_msg_id = (id >= 0xFFFF) and 20000 or (id + 1)
  return id
end

function M.send_api_request(r, api_id, retries, callback)
  local msg_id = M.take_msg_id(r)
  local now = r.now_ms()
  r.pending_api[msg_id] = {
    api_id = api_id,
    expires_at = now + API_TIMEOUT_MS,
    retries_left = retries or 0,
    callback = callback,
  }
  r.send_midi(r.config.dt2_port, r.sx.build_api_request(msg_id, api_id))
  return msg_id
end

function M.request_identify(r)
  local now = r.now_ms()
  r.sync_queue = r.sync_queue or {}
  if r.pending_sync ~= nil or not sync_gap_ready(r, now) then
    r.identity.status = "Identifying..."
    r.sync_queue.identify = {
      run_at = math.max(now, (r.last_sync_done_at or 0) + INTER_DUMP_GAP_MS),
    }
    return
  end
  r.sync_queue.identify = nil
  start_identify(r)
end

local function is_output_ch_auto(r)
  local pc = r and r.dt2_midi_config and r.dt2_midi_config.port_config
  return pc ~= nil and pc.output_ch == "auto"
end

function M.reset_sample_selections(r)
  r.sample_selections = {}
  r.sync_queue.sample_changes = nil
end

function M.invalidate_sample_selection(r, track)
  if not track then
    M.reset_sample_selections(r)
    return
  end
  r.sample_selections[track] = nil
  local jobs = r.sync_queue.sample_changes
  if jobs then jobs[track], jobs.auto = nil, nil end
  local job = r.pending_sync and r.pending_sync.sample_change
  if job and (job.track == track or job.source == "auto") then job.cancelled = true end
end

function M.queue_sample_change(r, channel)
  local tracks = r:tracks_for_channel(channel)
  local on_auto_channel = channel == r.config.auto_channel
  local port_config = r.dt2_midi_config and r.dt2_midi_config.port_config
  local source
  if on_auto_channel and (not port_config or is_output_ch_auto(r)) then
    source = "auto"
  elseif #tracks == 1 then
    source = tracks[1]
  else
    return
  end

  local jobs = r.sync_queue.sample_changes or {}
  r.sync_queue.sample_changes = jobs
  jobs[source] = {
    source = source,
    channel = channel,
    track = tonumber(source),
    run_at = r.now_ms() + SAMPLE_CHANGE_DEBOUNCE_MS,
    learn_session = r.learn.active and r.learn.dt2_session or nil,
  }
end

local function dispatch_sample_change(r, now)
  if r.pending_pc_settle_at or r.pending_pc_sync_at or r.boot_check_pending then return false end
  local jobs = r.sync_queue.sample_changes
  if not jobs then return false end
  local job
  for _, candidate in pairs(jobs) do
    if candidate.run_at <= now and (not job or candidate.run_at < job.run_at) then job = candidate end
  end
  if not job then return false end
  jobs[job.source] = nil

  local track = job.track
  local needed_keys
  if track then
    needed_keys = { [track .. ":" .. SAMPLE_BANK] = true, [track .. ":" .. SAMPLE_SLOT] = true }
  end
  r.pending_sync = {
    kind = "dump",
    request_type = track and r.sx.KIT_TRACK_SOUND_REQUEST or r.sx.PROJECT_SETTINGS_REQUEST,
    expected_type = track and r.sx.KIT_TRACK_SOUND_RESPONSE or r.sx.PROJECT_SETTINGS_RESPONSE,
    expected_slot = track and (track - 1) or 0,
    needed_keys = needed_keys,
    retries_left = 0,
    silent = true,
    sample_change = job,
  }
  M.dispatch_pending_sync(r, now)
  return true
end

local function has_current_track_target(r)
  for _, m in ipairs(r and r.mappings or {}) do
    if m.enabled ~= false then
      for _, t in ipairs(m.targets or {}) do
        if t and t.track == "current" then return true end
      end
    end
  end
  for _, rule in ipairs(r and r.feedback_rules or {}) do
    if rule.enabled ~= false and rule.source and rule.source.track == "current" then
      return true
    end
  end
  return false
end

local function needs_active_track_poll(r)
  if not r or not r.dt2_midi_config then return false end
  return is_output_ch_auto(r) or has_current_track_target(r)
end

local function poll_active_track_ms(r)
  local mode = r and r.config and r.config.active_track_poll or "off"
  if mode == "off" then return nil end
  local bpm = (r and r.get_bpm and tonumber(r.get_bpm())) or 120
  if not bpm or bpm <= 0 then bpm = 120 end
  if mode == "1/4" then return 60000 / bpm end
  if mode == "1/8" then return 30000 / bpm end
  if mode == "1/16" then return 15000 / bpm end
  return nil
end

local function collect_from_target_list(r, target_list)
  local needed_keys = {}
  local sound_tracks = {}
  local seen_tracks = {}
  local has_sound, has_kit, has_pattern, has_settings = false, false, false, false
  local active_trk = tonumber(r and r.active_track)
  local out_auto = is_output_ch_auto(r)
  local audio_tracks = dev_audio_tracks(r)

  local function record_target(t)
    if not t then return end
    if r.meta and (r.meta.is_meta_target(t) or r.meta.is_sys_source(t)) then return end
    local param = r.dt2.BY_ID[t.parameter_id]
    if not param then return end
    local sc = param.sysex and param.sysex.scope
    if sc == "kit" and not param.sysex.trackStride then
      needed_keys["FX:" .. param.id] = true
      has_kit = true
    else
      local trk = t.track
      if trk == "current" or (trk == "auto" and out_auto) then
        if active_trk and active_trk >= 1 and active_trk <= 16 then
          trk = active_trk
        else
          has_settings = true
        end
      end
      if type(trk) == "number" and trk >= 1 and trk <= 16 then
        local key = tostring(trk) .. ":" .. param.id
        needed_keys[key] = true
        local is_midi_track = (trk > audio_tracks)
        local eff_sx = is_midi_track and (param.midi_sysex or param.sysex) or param.sysex
        local eff_sc = eff_sx and eff_sx.scope
        if eff_sc == "sound" then
          if trk <= audio_tracks then
            has_sound = true
            if not seen_tracks[trk] then
              seen_tracks[trk] = true
              sound_tracks[#sound_tracks + 1] = trk
            end
          else
            has_kit = true
          end
        elseif eff_sc == "midi_kit" or eff_sc == "kit" then
          has_kit = true
        elseif eff_sc == "pattern" then
          has_pattern = true
        elseif eff_sc == "settings" then
          has_settings = true
        end
      end
    end
  end

  for _, t in ipairs(target_list or {}) do
    record_target(t)
  end
  table.sort(sound_tracks)
  return {
    needed_keys = needed_keys,
    sound_tracks = sound_tracks,
    has_sound = has_sound,
    has_kit = has_kit,
    has_pattern = has_pattern,
    has_settings = has_settings,
  }
end

function M.collect_sync_targets(r)
  local list = {}
  for _, m in ipairs(r.mappings) do
    if m.enabled then
      for _, t in ipairs(m.targets or {}) do
        list[#list + 1] = t
      end
    end
  end
  for _, rule in ipairs(r.feedback_rules or {}) do
    if rule.enabled and rule.source then
      list[#list + 1] = rule.source
    end
  end
  return collect_from_target_list(r, list)
end

function M.dispatch_pending_sync(r, now)
  local p = r.pending_sync
  if not p then return end
  p.sample_selections = p.sample_selections or r.sample_selections
  p.tx_at = now
  p.rx_started_at = nil
  p.last_rx_at = nil
  p.pending_retry = nil
  p.expires_at = now + (p.sample_change and SAMPLE_SYNC_TIMEOUT_MS or DUMP_STALL_MS)
  r.sync_pending_until = (p.silent) and 0 or p.expires_at
  if not p.silent and r.broadcast_sys_feedback then
    r:broadcast_sys_feedback("sys.syncing")
  end
  if p.kind == "active" then
    local tracks = {}
    for t, flag in pairs(p.pending_tracks) do
      if flag then tracks[#tracks + 1] = t end
    end
    table.sort(tracks)
    p.track_queue = tracks
    p.next_track_at = nil
    local trk = tracks[1]
    p.current_track = trk
    if trk then
      r.send_midi(r.config.dt2_port, r.sx.build_dump_request(r.sx.KIT_TRACK_SOUND_REQUEST, trk - 1, dev_family(r)))
    end
  else
    r.send_midi(r.config.dt2_port, r.sx.build_dump_request(p.request_type, p.expected_slot or 0, dev_family(r)))
  end
end

function M.retry_pending_sync(r, now)
  local p = r.pending_sync
  if not p or (p.retries_left or 0) <= 0 then
    return false
  end
  p.retries_left = p.retries_left - 1
  M.dispatch_pending_sync(r, now)
  return true
end

function M.fail_pending_sync(r, now, status_msg, flash_ms, event_name)
  local was_poll = r.pending_sync and r.pending_sync.track_poll == true
  local was_silent = r.pending_sync and r.pending_sync.silent == true
  local is_boot = r.boot_check_pending == true
  r.pending_sync = nil
  r.active_track_syncing = nil
  r.sync_pending_until = 0
  r.last_sync_done_at = now
  if was_poll then
    r.poll_fail_streak = (r.poll_fail_streak or 0) + 1
    local mult = math.min(4, 2 ^ (r.poll_fail_streak - 1))
    r.next_active_track_poll_at = math.max(r.next_active_track_poll_at or 0, now + POLL_FAIL_BACKOFF_MS * mult)
    return
  end
  r.next_active_track_poll_at = math.max(r.next_active_track_poll_at or 0, now + INTER_DUMP_GAP_MS)
  if was_silent and not is_boot then
    return
  end
  if r.broadcast_sys_feedback then
    r:broadcast_sys_feedback("sys.syncing")
  end
  r.sync_flash_until = now + (flash_ms or 1100)
  r.sync_flash_ok = false
  r.last_sync_status = status_msg or "Sync failed"
  r.boot_sync_failed = true
  r.boot_sync_error = string.upper(tostring(r.last_sync_status))
  if r.boot_check_pending then
    r.boot_check_pending = false
    r.boot_needs_settings = true
  end
  r.on_change(event_name or "sync_error")
end

function M.check_timeouts(r)
  local now = r.now_ms()
  if r.learn and r.learn.active and r.learn.probe_deadline and now >= r.learn.probe_deadline then
    r:finish_learn_probe(nil)
  end
  if r.flush_pending_morph then
    r:flush_pending_morph(now)
  end
  if r.flush_pending_recall then
    r:flush_pending_recall(now)
  end
  if r.pending_pc_settle_at and now >= r.pending_pc_settle_at then
    r.pending_pc_settle_at = nil
    local flushed = r.flush_pending_pattern_rollbacks and r:flush_pending_pattern_rollbacks(r.current_pattern) or 0
    if flushed > 0 and r.pending_pc_sync_at then
      r.pending_pc_sync_at = math.max(r.pending_pc_sync_at, now + (r.PC_ROLLBACK_SYNC_GAP_MS or 40))
    end
  end
  if r.pending_pc_sync_at and now >= r.pending_pc_sync_at then
    r.pending_pc_sync_at = nil
    r.last_pc_sync_at = now
    M.request_snapshot(r)
  end

  if (r.sync_drain_until or 0) > 0 then
    local parser_active = r.sysex_parser and r.sysex_parser.is_active and r.sysex_parser:is_active()
    local cap_hit = (now - (r.sync_drain_started_at or now)) >= MAX_DRAIN_MS
    if (not parser_active and now >= r.sync_drain_until) or cap_hit then
      if r.sysex_parser and r.sysex_parser.reset then
        r.sysex_parser:reset()
      end
      r.sync_drain_until = 0
      r.sync_drain_started_at = 0
      r.last_sync_done_at = now
    else
      return
    end
  end

  r.sync_queue = r.sync_queue or {}
  local q = r.sync_queue

  if r.pending_sync ~= nil then
    if r.pending_sync.pending_retry and sync_gap_ready(r, now) then
      if not M.retry_pending_sync(r, now) then
        M.fail_pending_sync(r, now, "Sync failed", 1100, "sync_error")
      end
      return
    elseif r.pending_sync.kind == "active" and r.pending_sync.next_track_at and now >= r.pending_sync.next_track_at then
      M.dispatch_pending_sync(r, now)
    end
  elseif sync_gap_ready(r, now) then
    if q.identify and now >= (q.identify.run_at or 0) then
      q.identify = nil
      start_identify(r)
      return
    elseif q.follow_up and now >= (q.follow_up.run_at or 0) then
      local fu = q.follow_up
      q.follow_up = nil
      r.pending_sync = fu.req
      M.dispatch_pending_sync(r, now)
      r.on_change("sync_progress")
      return
    elseif q.settings and now >= (q.settings.run_at or 0) then
      local sjob = q.settings
      q.settings = nil
      M.request_settings(r, sjob.opts)
      return
    elseif q.snapshot and now >= (q.snapshot.run_at or 0) then
      local snap = q.snapshot
      q.snapshot = nil
      if snap.targets then
        M.sync_target_list(r, snap.targets, snap.opts)
      else
        M.request_snapshot(r, snap.slot, snap.opts)
      end
      return
    elseif q.track_change and now >= (q.track_change.run_at or 0) then
      local tc = q.track_change
      q.track_change = nil
      local at = tc.track
      r.active_track_syncing = at
      if at > dev_audio_tracks(r) then
        -- DT1 MIDI tracks (9..16) live in Active Kit (0x6A), not Track Sound (0x6B)
        r.pending_sync = {
          kind = "dump",
          request_type = r.sx.ACTIVE_KIT_REQUEST,
          expected_type = r.sx.ACTIVE_KIT_RESPONSE,
          expected_slot = nil,
          needed_keys = nil,
          retries_left = (tc.track_poll == true) and 0 or DUMP_RETRIES,
          silent = true,
          track_poll = tc.track_poll == true,
        }
      else
        r.pending_sync = {
          kind = "active",
          pending_tracks = { [at] = true },
          needed_keys = nil,
          extracted_count = 0,
          retries_left = (tc.track_poll == true) and 0 or DUMP_RETRIES,
          silent = true,
          track_poll = tc.track_poll == true,
        }
      end
      M.dispatch_pending_sync(r, now)
      return
    elseif dispatch_sample_change(r, now) then
      return
    end
  end

  local poll_ms = poll_active_track_ms(r)
  if poll_ms and needs_active_track_poll(r)
    and r.pending_sync == nil and sync_queue_empty(q)
    and not r.pending_pc_settle_at and not r.pending_pc_sync_at and not r.boot_check_pending
    and not r.boot_no_dt2 and r:is_dt2_connected() then
    if now >= (r.next_active_track_poll_at or 0) and sync_gap_ready(r, now) then
      local last_midi = r.last_dt2_midi_at or (r.last_dt2_raw_event and r.last_dt2_raw_event.timestamp_ms)
      if last_midi and (now - last_midi) < MIDI_BUSY_WINDOW_MS then
        r.next_active_track_poll_at = now + 30
      else
        r.next_active_track_poll_at = now + poll_ms
        M.request_settings(r, { silent = true, track_poll = true })
      end
    end
  end

  local expired_api = {}
  for id, waiter in pairs(r.pending_api) do
    if now > waiter.expires_at then
      expired_api[#expired_api + 1] = { id = id, waiter = waiter }
    end
  end
  local failed_api = false
  for _, item in ipairs(expired_api) do
    r.pending_api[item.id] = nil
    if (item.waiter.retries_left or 0) > 0 then
      M.send_api_request(r, item.waiter.api_id, item.waiter.retries_left - 1, item.waiter.callback)
    else
      failed_api = true
    end
  end
  if failed_api and r.identity.status == "Identifying..." then
    r.identity.status = "Timeout (no reply)"
    r.on_change("identify_timeout")
  end

  if r.pending_sync and not r.pending_sync.pending_retry then
    local rx_stalled = r.pending_sync.last_rx_at and ((now - r.pending_sync.last_rx_at) >= RX_STALL_MS)
    local expired = r.pending_sync.expires_at and (now > r.pending_sync.expires_at)
    if rx_stalled or expired then
      if r.sync_stats then
        r.sync_stats.rx_timeout = (r.sync_stats.rx_timeout or 0) + 1
      end
      if rx_stalled and r.sysex_parser and r.sysex_parser.reset then
        r.sysex_parser:reset()
        M.enter_draining(r, now, "rx_stall")
        if (r.pending_sync.retries_left or 0) > 0 then
          r.pending_sync.pending_retry = true
          r.pending_sync.last_rx_at = nil
          r.pending_sync.rx_started_at = nil
          return
        end
        M.fail_pending_sync(r, now, "Sync timeout", 1100, "sync_timeout")
        return
      end
      if r.pending_sync.sample_change then
        M.enter_draining(r, now, "sample_timeout")
      end
      if not M.retry_pending_sync(r, now) then
        M.fail_pending_sync(r, now, "Sync timeout", 1100, "sync_timeout")
      end
    end
  elseif (r.sync_pending_until or 0) > 0 and now > r.sync_pending_until then
    M.fail_pending_sync(r, now, "Sync timeout", 1100, "sync_timeout")
  end
end

function M.get_sysex_stream_spec(r, family, dump_type, slot)
  if family ~= dev_family(r) then
    return false
  end
  if dump_type ~= r.sx.PATTERN_KIT_RESPONSE
    and dump_type ~= r.sx.ACTIVE_PATTERN_KIT_RESPONSE
    and dump_type ~= r.sx.KIT_RESPONSE
    and dump_type ~= r.sx.ACTIVE_KIT_RESPONSE
    and dump_type ~= r.sx.KIT_TRACK_SOUND_RESPONSE
    and dump_type ~= r.sx.PROJECT_SETTINGS_RESPONSE then
    return false
  end

  local pending = r.pending_sync
  local track_hint = (dump_type == r.sx.KIT_TRACK_SOUND_RESPONSE) and ((slot or 0) + 1) or nil
  if pending then
    if pending.kind == "dump" then
      if dump_type ~= pending.expected_type or (pending.expected_slot ~= nil and slot ~= pending.expected_slot) then
        return false
      end
      if pending.stream_spec then
        return pending.stream_spec
      end
    elseif pending.kind == "active" then
      if dump_type ~= r.sx.KIT_TRACK_SOUND_RESPONSE or not track_hint or not pending.pending_tracks[track_hint] then
        return false
      end
      pending.stream_specs = pending.stream_specs or {}
      if pending.stream_specs[track_hint] then
        return pending.stream_specs[track_hint]
      end
    end
  end

  -- General syncs cache all known parameters for newly added mappings.
  local needed = pending and pending.sample_change and pending.needed_keys or nil
  local spec = r.sx.build_watch_map(dump_type, r.dt2.PARAMETERS, needed, track_hint, r.device or r.dt2)
  if pending then
    if pending.kind == "dump" then
      pending.stream_spec = spec
    elseif pending.kind == "active" and track_hint then
      pending.stream_specs[track_hint] = spec
    end
  end
  return spec
end

function M.apply_settings_frame(r, frame)
  local mcfg = r.sx.extract_midi_config_from_settings(frame, r.device or r.dt2)
  if not mcfg then return false end
  r.config.auto_channel = mcfg.auto_channel
  r.config.fx_channel = mcfg.fx_channel
  for t = 1, 16 do
    r.config.track_channels[t] = mcfg.track_channels[t]
  end
  r.dt2_midi_config = mcfg
  return true
end

local function sample_selection(values, track)
  local bank = values[track .. ":" .. SAMPLE_BANK]
  local slot = values[track .. ":" .. SAMPLE_SLOT]
  if bank == nil or slot == nil then return nil end
  return { bank = bank, slot = slot }
end

local function apply_sample_sync(r, pending, frame, now)
  r.pending_sync = nil
  r.last_sync_done_at = now

  local job = pending.sample_change
  local jobs = r.sync_queue.sample_changes
  if job.cancelled or pending.sample_selections ~= r.sample_selections or (jobs and jobs[job.source]) then return end

  if not job.track then
    local midi = r.sx.extract_midi_channels_from_settings(frame, r.device or r.dt2)
    local output = midi and midi.port_config and midi.port_config.output_ch
    local track
    if output == "auto" and job.channel == midi.auto_channel then
      track = r.sx.extract_active_track_from_settings(frame, r.device or r.dt2)
      job.on_auto = true
    elseif output == "trk" then
      for t, channel in ipairs(midi.track_channels) do
        if channel == job.channel then
          if track then return end
          track = t
        end
      end
    end
    if not track then return end
    local pattern = r.sx.extract_active_pattern_from_settings(frame, r.device or r.dt2)
    if pattern ~= nil and r.current_pattern ~= nil and pattern ~= r.current_pattern then
      M.reset_sample_selections(r)
      r.nudge_cursors = {}
    end
    if pattern ~= nil then r.current_pattern = pattern end
    if job.on_auto then
      job.active_track_changed = r.active_track ~= track
      r.active_track = track
    end
    job.track = track
    job.run_at = now + INTER_DUMP_GAP_MS
    r.sync_queue.sample_changes = r.sync_queue.sample_changes or {}
    r.sync_queue.sample_changes[job.source] = job
    return
  end

  local track = job.track
  if job.on_auto and track ~= r.active_track then return end
  local values = r.sx.extract_values_from_frame(frame, frame.params or r.dt2.PARAMETERS, pending.needed_keys, r.device or r.dt2)
  local selection = values and sample_selection(values, track) or nil
  local previous = r.sample_selections[track]
  r.sample_selections[track] = selection
  if not selection then return end

  r:set_param_state(track .. ":" .. SAMPLE_BANK, selection.bank, true)
  r:set_param_state(track .. ":" .. SAMPLE_SLOT, selection.slot, true)
  if job.on_auto or (is_output_ch_auto(r) and track == r.active_track) then
    r:set_param_state("AUTO:" .. SAMPLE_BANK, selection.bank, true)
    r:set_param_state("AUTO:" .. SAMPLE_SLOT, selection.slot, true)
  end
  if job.active_track_changed then r:refresh_all_feedback() end

  if previous and job.learn_session and job.learn_session == r.learn.dt2_session then
    local bank_changed = previous.bank ~= selection.bank
    local slot_changed = previous.slot ~= selection.slot
    if bank_changed ~= slot_changed then
      local parameter_id = bank_changed and SAMPLE_BANK or SAMPLE_SLOT
      r:capture_dt2_target({
        track = job.on_auto and "auto" or track,
        parameter_id = parameter_id,
        param = r.dt2.BY_ID[parameter_id],
        value = bank_changed and selection.bank or selection.slot,
      })
    end
  end
  r.on_change(job.active_track_changed and "active_track_changed" or "dt2_cc")
end

function M.handle_sysex(r, frame)
  if not frame or frame.skipped then
    return
  end
  if frame.kind == "api" and frame.response_id and frame.response_id > 0 then
    local waiter = r.pending_api[frame.response_id]
    if waiter and frame.api_id == waiter.api_id + r.sx.API_RESPONSE then
      r.pending_api[frame.response_id] = nil
      waiter.callback(frame.args)
    end
    return
  end
  if frame.kind ~= "dump" or frame.family ~= dev_family(r) then
    return
  end

  local is_pat_kit = (frame.type == r.sx.PATTERN_KIT_RESPONSE or frame.type == r.sx.ACTIVE_PATTERN_KIT_RESPONSE)
  local is_kit = (frame.type == r.sx.KIT_RESPONSE or frame.type == r.sx.ACTIVE_KIT_RESPONSE)
  local is_track_sound = (frame.type == r.sx.KIT_TRACK_SOUND_RESPONSE)
  local is_settings = (frame.type == r.sx.PROJECT_SETTINGS_RESPONSE)
  if not (is_pat_kit or is_kit or is_track_sound or is_settings) then
    return
  end

  local pending = r.pending_sync
  if pending then
    if pending.kind == "dump" then
      if frame.type ~= pending.expected_type or (pending.expected_slot ~= nil and frame.slot ~= pending.expected_slot) then
        return
      end
    elseif pending.kind == "active" then
      if not is_track_sound then return end
      local trk = (frame.slot or -1) + 1
      if not pending.pending_tracks[trk] then
        return
      end
    end
  end

  local now = r.now_ms()
  if M.is_draining(r, now) then
    return
  end
  if not frame.checksum_ok or not frame.count_ok then
    if not pending then
      return
    end
    r.last_corrupt_info = string.format(
      "type=0x%02x slot=%s len=%s chk=%s cnt=%s",
      tonumber(frame.type) or 0,
      tostring(frame.slot),
      tostring(frame.raw_len),
      tostring(frame.checksum_ok),
      tostring(frame.count_ok)
    )
    if r.sync_stats then
      r.sync_stats.rx_corrupt = (r.sync_stats.rx_corrupt or 0) + 1
    end
    M.enter_draining(r, now, "corrupt_dump")
    if (pending.retries_left or 0) > 0 then
      pending.pending_retry = true
      pending.last_rx_at = nil
      pending.rx_started_at = nil
      return
    end
    M.fail_pending_sync(r, now, "Corrupt dump!", 1400, "sync_error")
    return
  end

  if pending and pending.sample_change then
    apply_sample_sync(r, pending, frame, now)
    return
  end

  local needed = pending and pending.needed_keys or nil
  if not needed and (#r.mappings > 0 or #(r.feedback_rules or {}) > 0) then
    needed = M.collect_sync_targets(r).needed_keys
  end
  local filter_needed = (needed ~= nil and next(needed) ~= nil)

  local extract_params = frame.params or r.dt2.PARAMETERS
  -- Extract ALL known parameters from this dump so `last_sync_pool` caches the full frame
  local values, err = r.sx.extract_values_from_frame(frame, extract_params, nil, r.device or r.dt2)
  if not values then
    if not pending then
      return
    end
    if (pending.retries_left or 0) > 0 and M.retry_pending_sync(r, now) then
      return
    end
    M.fail_pending_sync(r, now, err or "Bad dump!", 1400, "sync_error")
    return
  end

  if (not pending or pending.sample_selections == r.sample_selections)
    and (is_track_sound or frame.type == r.sx.ACTIVE_KIT_RESPONSE or frame.type == r.sx.ACTIVE_PATTERN_KIT_RESPONSE) then
    local first = is_track_sound and ((frame.slot or 0) + 1) or 1
    local last = is_track_sound and first or 16
    local jobs = r.sync_queue.sample_changes
    for track = first, last do
      -- Keep the selection from before a queued gesture so Learn can compare it with the short reply.
      if not jobs or (not jobs[track] and not jobs.auto) then
        r.sample_selections[track] = sample_selection(values, track)
      end
    end
  end

  local count = 0
  local active_prefix = r.active_track and (tostring(r.active_track) .. ":") or nil
  local out_auto = is_output_ch_auto(r)
  local is_track_poll = (pending and pending.track_poll == true)
  local is_merge_only = (pending and pending.merge_lstsnc == true)
  local update_pool = (not is_track_poll) and (is_pat_kit or is_merge_only or not (pending and pending.silent))
  local pool = nil
  if update_pool then
    r.last_sync_pool = r.last_sync_pool or {}
    pool = r.last_sync_pool
  end

  for key, val in pairs(values) do
    local clamped = r:normalize_state_value(key, val)
    if pool then
      if (not is_merge_only) or pool[key] == nil then
        pool[key] = clamped
      end
      if out_auto and active_prefix and is_track_sound and key:sub(1, #active_prefix) == active_prefix then
        local pid = key:sub(#active_prefix + 1)
        if pid ~= "" and ((not is_merge_only) or pool["AUTO:" .. pid] == nil) then
          pool["AUTO:" .. pid] = clamped
        end
      end
    end
    if (not filter_needed) or needed[key] then
      r:set_param_state(key, val, true)
      if out_auto and active_prefix and is_track_sound and key:sub(1, #active_prefix) == active_prefix then
        local pid = key:sub(#active_prefix + 1)
        if pid ~= "" then
          r:set_param_state("AUTO:" .. pid, val, true)
        end
      end
      count = count + 1
    end
  end
  if is_merge_only and r.snapshots and r.snapshots[0] then
    r:rebuild_lstsnc(true, false)
  end

  local at_changed = false
  if is_settings then
    M.apply_settings_frame(r, frame)
    local ap = r.sx.extract_active_pattern_from_settings(frame, r.device or r.dt2)
    if ap ~= nil then
      r.last_sync_slot = ap
      if r.pending_pc_settle_at == nil then
        if r.current_pattern ~= nil and ap ~= r.current_pattern then
          M.reset_sample_selections(r)
          r.nudge_cursors = {}
        end
        r.current_pattern = ap
      end
    end
    local prev_at = r.active_track
    local at = r.sx.extract_active_track_from_settings(frame, r.device or r.dt2)
    if at ~= nil then
      r.active_track = at
      at_changed = (prev_at ~= at)
    end
  end

  if is_pat_kit and not is_merge_only then
    r:rebuild_lstsnc(true, true)
  end

  if r.sync_stats then
    r.sync_stats.rx_ok = (r.sync_stats.rx_ok or 0) + 1
    if pending and pending.tx_at then
      record_rtt(r, math.max(0, now - pending.tx_at))
    end
  end

  if pending and pending.kind == "active" then
    local trk = (frame.slot or 0) + 1
    pending.pending_tracks[trk] = nil
    if pending.track_queue then
      local next_q = {}
      for _, t in ipairs(pending.track_queue) do
        if t ~= trk then next_q[#next_q + 1] = t end
      end
      pending.track_queue = next_q
    end
    pending.extracted_count = (pending.extracted_count or 0) + count
    if next(pending.pending_tracks) ~= nil then
      -- Preempt multi-track active sync cleanly between steps if a newer full snapshot is queued
      if r.sync_queue and r.sync_queue.snapshot and not r.sync_queue.snapshot.targets then
        r.pending_sync = nil
        r.active_track_syncing = nil
        r.sync_pending_until = 0
        r.last_sync_done_at = now
        r.on_change("sync_progress")
        return
      end
      pending.next_track_at = now + INTER_TRACK_GAP_MS
      pending.expires_at = now + INTER_TRACK_GAP_MS + DUMP_STALL_MS
      r.sync_pending_until = pending.silent and 0 or pending.expires_at
      if not pending.silent then
        r.on_change("sync_progress")
      end
      return
    end
    count = pending.extracted_count
  end

  local total_count = (pending and pending.accum_count or 0) + count
  if pending and pending.follow_up and not pending.superseded then
    local next_p = pending.follow_up
    next_p.accum_count = total_count
    if is_track_sound then
      r.last_sync_kind = "active"
      next_p.primary_status_prefix = "ACT"
    elseif not is_settings then
      r.last_sync_kind = "slot"
      r.last_sync_slot = frame.slot
      next_p.primary_status_prefix = r.sx.format_slot(frame.slot)
    end
    r.pending_sync = nil
    r.sync_pending_until = 0
    r.last_sync_done_at = now
    r.next_active_track_poll_at = math.max(r.next_active_track_poll_at or 0, now + INTER_DUMP_GAP_MS)
    if not pending.silent then
      r.last_sync_status = "Syncing Settings..."
    end
    r.sync_queue = r.sync_queue or {}
    r.sync_queue.follow_up = {
      req = next_p,
      run_at = now + INTER_DUMP_GAP_MS,
    }
    if not pending.silent then
      r.on_change("sync_progress")
    end
    return
  end

  r.pending_sync = nil
  r.active_track_syncing = nil
  r.sync_pending_until = 0
  r.last_sync_done_at = now
  r.next_active_track_poll_at = math.max(r.next_active_track_poll_at or 0, now + INTER_DUMP_GAP_MS)
  if pending and pending.track_poll then
    r.poll_fail_streak = 0
  end
  if at_changed and r.refresh_all_feedback then
    r:refresh_all_feedback()
  end
  r.sync_queue = r.sync_queue or {}
  if at_changed and (is_output_ch_auto(r) or has_current_track_target(r)) and r.active_track and not r.sync_queue.snapshot and not (pending and pending.superseded) then
    local at = r.active_track
    r.active_track_syncing = at
    r.sync_queue.track_change = {
      track = at,
      run_at = math.max(now + TRACK_SYNC_DEBOUNCE_MS, now + INTER_DUMP_GAP_MS),
      track_poll = pending and pending.track_poll == true,
    }
    r.on_change("active_track_changed")
    return
  end
  if pending and pending.track_poll then
    if at_changed or is_track_sound then
      r.on_change("active_track_changed")
    end
    return
  end
  if r.broadcast_sys_feedback then
    r:broadcast_sys_feedback("sys.syncing")
  end
  r.sync_flash_until = now + 1400
  r.sync_flash_ok = true
  r.boot_no_dt2 = false
  r.boot_sync_failed = false
  r.boot_sync_error = nil
  if pending and pending.primary_status_prefix then
    r.last_sync_status = string.format("%s (%d)", pending.primary_status_prefix, total_count)
  elseif is_track_sound then
    r.last_sync_kind = "active"
    r.last_sync_status = string.format("ACT (%d)", total_count)
  elseif is_settings then
    r.last_sync_kind = "settings"
    r.last_sync_status = string.format("SET (%d)", total_count)
  else
    r.last_sync_kind = "slot"
    r.last_sync_slot = frame.slot
    if frame.type == r.sx.PATTERN_KIT_RESPONSE and r.current_pattern == nil and frame.slot ~= nil then
      r.current_pattern = frame.slot
    end
    r.last_sync_status = string.format("%s (%d)", r.sx.format_slot(frame.slot), total_count)
  end
  if not is_pat_kit and not (pending and pending.silent) then
    r:rebuild_lstsnc(false, true)
  end
  if r.boot_check_pending then
    r.boot_check_pending = false
    if not M.get_diagnostics(r).ok then
      r.boot_needs_settings = true
    end
  end
  r.on_change("sync_ok")
  if is_settings and pending and pending.sync_on_ok and M.get_diagnostics(r).ok then
    M.maybe_startup_sync(r)
  end
end

function M.get_diagnostics(r)
  local mcfg = r.dt2_midi_config
  local connected = r:is_dt2_connected()
  local short_name = dev_short_name(r)
  if not connected then
    return { ready = false, ok = false, connected = false, wrong_device = false, issues = { short_name .. " MUST BE P1" } }
  end
  if r.identity and r.identity.mismatch then
    local hw = r.identity.name or ("PID " .. tostring(r.identity.product_id))
    return {
      ready = false,
      ok = false,
      connected = true,
      wrong_device = true,
      hw_device_name = hw,
      issues = { string.format("WRONG DEVICE (HW: %s, CFG: %s) — switch in Settings", hw, short_name) },
    }
  end
  if not mcfg then
    if r.boot_sync_failed then
      local msg = r.boot_sync_error or "SYNC TIMEOUT"
      return { ready = false, ok = false, connected = true, wrong_device = false, error = true, issues = { msg } }
    end
    return { ready = false, ok = false, connected = true, wrong_device = false, issues = { "NEED 0x54 SYNC (K3)" } }
  end
  local issues = {}
  if r.boot_sync_failed and r.boot_sync_error then
    issues[#issues + 1] = r.boot_sync_error
  end
  local pc = mcfg.port_config or {}
  local sc = mcfg.sync or {}
  if pc.encoder_tx_enabled == false then issues[#issues + 1] = "ENC DEST=INT" end
  if pc.trig_tx_enabled == false then issues[#issues + 1] = "TRIG DEST=INT" end
  if pc.mute_tx_enabled == false then issues[#issues + 1] = "MUTE DEST=INT" end
  if pc.output_ch and pc.output_ch ~= "trk" then issues[#issues + 1] = "OUT CH=AUTO" end
  if pc.output_to and pc.output_to ~= "usb" and pc.output_to ~= "midi+usb" then
    issues[#issues + 1] = "OUT=NO USB"
  end
  if pc.input_from and pc.input_from ~= "usb" and pc.input_from ~= "midi+usb" then
    issues[#issues + 1] = "IN=NO USB"
  end
  if r.config.sync_on_pc and not sc.prog_ch_tx then
    issues[#issues + 1] = "PC SEND=OFF"
  end
  local auto_ch = mcfg.auto_channel or 0
  local fx_ch = mcfg.fx_channel or 0
  local uses_fx, uses_auto = false, false
  for _, m in ipairs(r.mappings or {}) do
    for _, t in ipairs(m.targets or {}) do
      if t.track == "auto" then uses_auto = true end
      local p = r.dt2.BY_ID[t.parameter_id]
      if p and p.is_fx then uses_fx = true end
    end
  end
  for _, rule in ipairs(r.feedback_rules or {}) do
    if rule.source then
      if rule.source.track == "auto" then uses_auto = true end
      local p = r.dt2.BY_ID[rule.source.parameter_id]
      if p and p.is_fx then uses_fx = true end
    end
  end
  if auto_ch > 0 then
    local tc = mcfg.track_channels or {}
    for t = 1, 16 do
      if tc[t] == auto_ch then
        issues[#issues + 1] = string.format("AUTO=T%d CH", t)
        break
      end
    end
    if fx_ch > 0 and fx_ch == auto_ch then
      issues[#issues + 1] = "AUTO=FX CH"
    end
  else
    if uses_auto then issues[#issues + 1] = "AUTO CH=OFF" end
    if mcfg.prog_ch_out_ch == "auto" then issues[#issues + 1] = "PC CH=AUTO/OFF" end
  end
  if uses_fx then
    if fx_ch == 0 then
      issues[#issues + 1] = "FX CH=OFF"
    else
      local tc = mcfg.track_channels or {}
      for t = 1, 16 do
        if tc[t] == fx_ch then
          issues[#issues + 1] = string.format("FX=T%d CH", t)
          break
        end
      end
    end
  end
  return {
    ready = true,
    ok = (#issues == 0),
    connected = true,
    issues = issues,
  }
end

function M.request_settings(r, opts)
  local now = r.now_ms()
  local is_poll = opts and opts.track_poll == true
  local silent = opts and opts.silent == true
  r.sync_queue = r.sync_queue or {}

  if r.pending_sync ~= nil then
    if not is_poll and r.pending_sync.track_poll then
      -- Upgrade in-flight poll 0x64 instead of sending a duplicate 0x64
      r.pending_sync.track_poll = false
      r.pending_sync.silent = silent
      r.pending_sync.sync_on_ok = (opts and opts.sync_on_ok == true)
      if not r.pending_sync.silent then
        r.last_sync_status = "Syncing Settings..."
      end
      return true
    elseif is_poll then
      return false
    elseif opts and opts.force then
      -- Queue high-priority settings instead of clobbering active transfer
      local prev = r.sync_queue.settings
      local merged_opts = {
        silent = prev and (prev.opts.silent and silent) or silent,
        sync_on_ok = (opts.sync_on_ok == true) or (prev and prev.opts.sync_on_ok == true) or false,
      }
      r.sync_queue.settings = {
        opts = merged_opts,
        run_at = math.max(now, (r.last_sync_done_at or 0) + INTER_DUMP_GAP_MS),
      }
      if not silent then
        r.last_sync_status = "Syncing Settings..."
      end
      return true
    else
      return false
    end
  end

  if not is_poll and not sync_gap_ready(r, now) then
    r.sync_queue.settings = {
      opts = opts,
      run_at = (r.last_sync_done_at or 0) + INTER_DUMP_GAP_MS,
    }
    if not silent then
      r.last_sync_status = "Syncing Settings..."
    end
    return true
  end

  r.sync_queue.settings = nil
  r.boot_sync_failed = false
  r.boot_sync_error = nil
  local has_mappings = (#r.mappings > 0) or (#(r.feedback_rules or {}) > 0)
  local info = has_mappings and M.collect_sync_targets(r) or nil
  r.pending_sync = {
    kind = "dump",
    request_type = r.sx.PROJECT_SETTINGS_REQUEST,
    expected_type = r.sx.PROJECT_SETTINGS_RESPONSE,
    expected_slot = 0,
    needed_keys = info and info.needed_keys or nil,
    retries_left = is_poll and 0 or DUMP_RETRIES,
    silent = silent,
    track_poll = is_poll,
    sync_on_ok = opts and opts.sync_on_ok == true,
  }
  if not silent then
    r.sync_flash_until = 0
    r.sync_flash_ok = nil
    r.last_sync_status = "Syncing Settings..."
  end
  M.dispatch_pending_sync(r, now)
  if not silent then
    r.on_change("sync_requested")
  end
  return true
end

function M.maybe_startup_sync(r, opts)
  if not r:is_dt2_connected() then
    return false
  end
  if r.config.startup_sync == "always"
    or (r.config.startup_sync == "needed" and r:needs_snapshot_sync()) then
    M.request_snapshot(r, nil, opts)
    return true
  end
  return false
end

function M.run_startup_check(r)
  r.boot_sync_failed = false
  r.boot_sync_error = nil
  r.boot_needs_settings = false
  r:ensure_dt2_port()
  if not r:is_dt2_connected() then
    r.boot_no_dt2 = true
    r.boot_check_pending = false
    r.boot_needs_settings = true
    r.last_sync_status = "DT2 not found"
    r.on_change("boot_no_dt2")
    return false, "not_connected"
  end
  r.boot_no_dt2 = false
  r.boot_check_pending = true
  if not M.maybe_startup_sync(r, { refresh_settings = true }) then
    M.request_settings(r, { silent = true, force = true })
  end
  return true, "checking"
end

function M.request_snapshot(r, slot, opts)
  local now = r.now_ms()
  r.sync_queue = r.sync_queue or {}
  if r.pending_sync ~= nil or not sync_gap_ready(r, now) then
    if r.pending_sync and r.pending_sync.silent and r.pending_sync.merge_lstsnc and not r.pending_sync.rx_started_at then
      -- Explicit SYNC supersedes an unanswered background merge_lstsnc request
      r.pending_sync = nil
    else
      if r.pending_sync and r.pending_sync.track_poll then
        r.pending_sync.superseded = true
      end
      r.sync_queue.track_change = nil
      r.active_track_syncing = nil
      r.sync_queue.snapshot = {
        slot = slot,
        opts = opts,
        run_at = math.max(now, (r.last_sync_done_at or 0) + INTER_DUMP_GAP_MS),
      }
      r.last_sync_status = "Syncing..."
      r.on_change("sync_requested")
      return
    end
  end
  r.sync_queue.snapshot = nil
  r.sync_queue.track_change = nil
  r.active_track_syncing = nil
  r.boot_sync_failed = false
  r.boot_sync_error = nil
  r.next_active_track_poll_at = math.max(r.next_active_track_poll_at or 0, now + INTER_DUMP_GAP_MS)
  local mode = (opts and opts.mode) or r.config.sync_mode or "smart"
  local force_full = opts and opts.force_full == true
  local info = M.collect_sync_targets(r)
  local has_mappings = (info.needed_keys ~= nil and next(info.needed_keys) ~= nil)
  local use_active_buf = (slot == nil)
  local need_settings_cfg = info.has_settings
    or (opts and opts.refresh_settings == true)
    or (use_active_buf and not r.dt2_midi_config)
    or (not has_mappings)

  local function make_settings_req()
    return {
      kind = "dump",
      request_type = r.sx.PROJECT_SETTINGS_REQUEST,
      expected_type = r.sx.PROJECT_SETTINGS_RESPONSE,
      expected_slot = 0,
      needed_keys = has_mappings and info.needed_keys or nil,
      retries_left = DUMP_RETRIES,
    }
  end

  r.sync_flash_until = 0
  r.sync_flash_ok = nil
  -- Fresh explicit/PC sync resets the ephemeral dump pool so stale data from previous patterns is not retained
  r.last_sync_pool = {}

  if not force_full and mode == "active" then
    local tracks = info.sound_tracks
    local audio_tracks = dev_audio_tracks(r)
    if #tracks == 0 and not has_mappings then
      tracks = {}
      for t = 1, audio_tracks do tracks[t] = t end
    end
    if #tracks > 0 then
      local pending_tracks = {}
      for _, t in ipairs(tracks) do pending_tracks[t] = true end
      r.pending_sync = {
        kind = "active",
        pending_tracks = pending_tracks,
        needed_keys = has_mappings and info.needed_keys or nil,
        extracted_count = 0,
        follow_up = (info.has_settings or need_settings_cfg) and make_settings_req() or nil,
        retries_left = DUMP_RETRIES,
      }
      r.last_sync_status = string.format("Syncing ACT (%d)...", #tracks)
      M.dispatch_pending_sync(r, now)
      r.on_change("sync_requested")
      return
    elseif info.has_kit and not info.has_pattern then
      r.pending_sync = {
        kind = "dump",
        request_type = use_active_buf and r.sx.ACTIVE_KIT_REQUEST or r.sx.KIT_REQUEST,
        expected_type = use_active_buf and r.sx.ACTIVE_KIT_RESPONSE or r.sx.KIT_RESPONSE,
        expected_slot = use_active_buf and nil or slot,
        needed_keys = has_mappings and info.needed_keys or nil,
        follow_up = (info.has_settings or need_settings_cfg) and make_settings_req() or nil,
        retries_left = DUMP_RETRIES,
      }
      r.last_sync_status = use_active_buf and "Syncing Kit..." or ("Syncing Kit " .. r.sx.format_slot(slot) .. "...")
      M.dispatch_pending_sync(r, now)
      r.on_change("sync_requested")
      return
    elseif (info.has_settings or need_settings_cfg) and not info.has_kit and not info.has_pattern then
      r.pending_sync = make_settings_req()
      r.last_sync_status = "Syncing Settings..."
      M.dispatch_pending_sync(r, now)
      r.on_change("sync_requested")
      return
    elseif not info.has_kit and not info.has_pattern then
      r.pending_sync = nil
      r.sync_pending_until = 0
      r.sync_flash_until = now + 900
      r.sync_flash_ok = true
      r.last_sync_status = "No SysEx targets"
      r.boot_check_pending = false
      r.on_change("sync_ok")
      return
    end
  end

  if not force_full and mode == "smart" and has_mappings then
    if not info.has_pattern and not info.has_kit and #info.sound_tracks > 0 and #info.sound_tracks <= 8 then
      local pending_tracks = {}
      for _, t in ipairs(info.sound_tracks) do pending_tracks[t] = true end
      r.pending_sync = {
        kind = "active",
        pending_tracks = pending_tracks,
        needed_keys = info.needed_keys,
        extracted_count = 0,
        follow_up = (info.has_settings or need_settings_cfg) and make_settings_req() or nil,
        retries_left = DUMP_RETRIES,
      }
      r.last_sync_status = string.format("Syncing ACT (%d)...", #info.sound_tracks)
      M.dispatch_pending_sync(r, now)
      r.on_change("sync_requested")
      return
    elseif not info.has_pattern and (info.has_kit or info.has_sound) then
      r.pending_sync = {
        kind = "dump",
        request_type = use_active_buf and r.sx.ACTIVE_KIT_REQUEST or r.sx.KIT_REQUEST,
        expected_type = use_active_buf and r.sx.ACTIVE_KIT_RESPONSE or r.sx.KIT_RESPONSE,
        expected_slot = use_active_buf and nil or slot,
        needed_keys = info.needed_keys,
        follow_up = (info.has_settings or need_settings_cfg) and make_settings_req() or nil,
        retries_left = DUMP_RETRIES,
      }
      r.last_sync_status = use_active_buf and "Syncing Kit..." or ("Syncing Kit " .. r.sx.format_slot(slot) .. "...")
      M.dispatch_pending_sync(r, now)
      r.on_change("sync_requested")
      return
    elseif not info.has_pattern and not info.has_kit and not info.has_sound and (info.has_settings or need_settings_cfg) then
      r.pending_sync = make_settings_req()
      r.last_sync_status = "Syncing Settings..."
      M.dispatch_pending_sync(r, now)
      r.on_change("sync_requested")
      return
    elseif not info.has_pattern and not info.has_kit and not info.has_sound and not info.has_settings and not need_settings_cfg then
      r.pending_sync = nil
      r.sync_pending_until = 0
      r.sync_flash_until = now + 900
      r.sync_flash_ok = true
      r.last_sync_status = "No SysEx targets"
      r.boot_check_pending = false
      r.on_change("sync_ok")
      return
    end
  end

  r.pending_sync = {
    kind = "dump",
    request_type = use_active_buf and r.sx.ACTIVE_PATTERN_KIT_REQUEST or r.sx.PATTERN_KIT_REQUEST,
    expected_type = use_active_buf and r.sx.ACTIVE_PATTERN_KIT_RESPONSE or r.sx.PATTERN_KIT_RESPONSE,
    expected_slot = use_active_buf and nil or slot,
    needed_keys = has_mappings and info.needed_keys or nil,
    follow_up = need_settings_cfg and make_settings_req() or nil,
    retries_left = DUMP_RETRIES,
  }
  r.last_sync_status = use_active_buf and "Syncing Active..." or ("Syncing " .. r.sx.format_slot(slot) .. "...")
  M.dispatch_pending_sync(r, now)
  r.on_change("sync_requested")
end

-- Runs a quiet, minimal SysEx sync strictly for `targets` (e.g., on CTRL/FDBK Draft SAVE).
function M.sync_target_list(r, targets, opts)
  if r.is_dt2_connected and not r:is_dt2_connected() then
    return false, "no_dt2"
  end
  local info = collect_from_target_list(r, targets)
  if not info.needed_keys or next(info.needed_keys) == nil then
    return false, "no_targets"
  end

  local now = r.now_ms()
  r.sync_queue = r.sync_queue or {}
  if r.pending_sync ~= nil or not sync_gap_ready(r, now) then
    if not r.sync_queue.snapshot then
      r.sync_queue.snapshot = {
        targets = targets,
        opts = opts,
        run_at = math.max(now, (r.last_sync_done_at or 0) + INTER_DUMP_GAP_MS),
      }
    end
    return true, "queued"
  end

  local silent = (opts == nil or opts.silent ~= false)
  local function make_settings_req()
    return {
      kind = "dump",
      request_type = r.sx.PROJECT_SETTINGS_REQUEST,
      expected_type = r.sx.PROJECT_SETTINGS_RESPONSE,
      expected_slot = 0,
      needed_keys = info.needed_keys,
      retries_left = DUMP_RETRIES,
      silent = silent,
      merge_lstsnc = true,
    }
  end

  if info.has_pattern then
    r.pending_sync = {
      kind = "dump",
      request_type = r.sx.ACTIVE_PATTERN_KIT_REQUEST,
      expected_type = r.sx.ACTIVE_PATTERN_KIT_RESPONSE,
      expected_slot = nil,
      needed_keys = info.needed_keys,
      follow_up = info.has_settings and make_settings_req() or nil,
      retries_left = DUMP_RETRIES,
      silent = silent,
      merge_lstsnc = true,
    }
  elseif info.has_kit then
    r.pending_sync = {
      kind = "dump",
      request_type = r.sx.ACTIVE_KIT_REQUEST,
      expected_type = r.sx.ACTIVE_KIT_RESPONSE,
      expected_slot = nil,
      needed_keys = info.needed_keys,
      follow_up = info.has_settings and make_settings_req() or nil,
      retries_left = DUMP_RETRIES,
      silent = silent,
      merge_lstsnc = true,
    }
  elseif info.has_sound and #info.sound_tracks > 0 then
    local pending_tracks = {}
    for _, t in ipairs(info.sound_tracks) do pending_tracks[t] = true end
    r.pending_sync = {
      kind = "active",
      pending_tracks = pending_tracks,
      needed_keys = info.needed_keys,
      extracted_count = 0,
      follow_up = info.has_settings and make_settings_req() or nil,
      retries_left = DUMP_RETRIES,
      silent = silent,
      merge_lstsnc = true,
    }
  elseif info.has_settings then
    r.pending_sync = make_settings_req()
  else
    return false, "no_targets"
  end

  M.dispatch_pending_sync(r, now)
  if not silent then
    r.on_change("sync_requested")
  end
  return true, "started"
end

return M
