-- Shared singleton runtime for greipr.
-- Manages MIDI vports, persistence, UI instance, and safe mod/script coordination.

local M = {}

local function resolve_base()
  local info = debug.getinfo(1, "S")
  local src = info and info.source or ""
  if string.sub(src, 1, 1) == "@" then
    local dir = string.match(src, "^@(.+)/lib/runtime%.lua$")
    if dir then return dir end
  end
  return nil
end

local function load_sibling(name)
  local base = resolve_base()
  if base then
    local chunk, err = loadfile(base .. "/lib/" .. name .. ".lua")
    if chunk then return chunk() end
    error("greipr: failed loading " .. name .. ": " .. tostring(err))
  end
  return require("lib." .. name)
end

function M.get_or_create()
  if _G.__greipr_runtime then
    return _G.__greipr_runtime
  end

  local dt2_params = load_sibling("dt2_params")
  local midi_core = load_sibling("midi_core")
  local sysex = load_sibling("sysex")
  local router_mod = load_sibling("router")
  local storage_mod = load_sibling("storage")
  local watchtable = load_sibling("ui/watchtable")
  local renderer = load_sibling("ui/renderer")
  local model_mod = load_sibling("ui/model")
  local shell_view = load_sibling("ui/views/shell")
  local ui_app = load_sibling("ui/app")

  local rt = {
    dt2_params = dt2_params,
    midi_core = midi_core,
    sysex = sysex,
    storage = storage_mod.new(),
    dirty = true,
    script_active = false,
    ui_script = nil,
    vport_hooks = {},
    passthrough_handlers = {},
    greipr_wrappers = setmetatable({}, { __mode = "k" }),
  }

  local function send_midi(port_id, bytes)
    if type(_G.midi) ~= "table" then return end
    if port_id > 100 and _G.midi.devices and _G.midi.devices[port_id - 100] then
      _G.midi.devices[port_id - 100]:send(bytes)
    elseif _G.midi.vports and _G.midi.vports[port_id] then
      _G.midi.vports[port_id]:send(bytes)
    end
  end

  local function is_dt_name(name)
    return type(name) == "string" and string.find(string.lower(name), "digitakt", 1, true) ~= nil
  end

  local function port_name(port_id)
    if type(_G.midi) ~= "table" then return "none" end
    if port_id > 100 and _G.midi.devices and _G.midi.devices[port_id - 100] then
      local dev = _G.midi.devices[port_id - 100]
      if dev.port ~= nil then
        return "none"
      end
      return dev.name or "dev"
    end
    if _G.midi.vports and _G.midi.vports[port_id] then
      local vp = _G.midi.vports[port_id]
      if type(_G.midi.devices) == "table" and type(_G.midi.update_devices) == "function" and vp.device == nil then
        return "none"
      end
      return vp.name or "none"
    end
    return "none"
  end

  local function find_dt2_port()
    if type(_G.midi) ~= "table" or not _G.midi.devices then return nil end
    for id, dev in pairs(_G.midi.devices) do
      if dev and is_dt_name(dev.name) and dev.port == nil then
        return 100 + id
      end
    end
    return nil
  end

  local function unassigned_devices()
    local list = {}
    if type(_G.midi) ~= "table" or not _G.midi.devices then return list end
    local assigned_ids = {}
    if _G.midi.vports then
      for i = 1, 16 do
        local vp = _G.midi.vports[i]
        if vp and vp.device and vp.device.id then
          assigned_ids[vp.device.id] = true
        end
      end
    end
    for id, dev in pairs(_G.midi.devices) do
      if dev and not assigned_ids[id] and dev.name and dev.name ~= "virtual" then
        list[#list + 1] = dev.name
      end
    end
    table.sort(list)
    return list
  end

  local function now_ms()
    if type(_G.util) == "table" and type(_G.util.time) == "function" then
      return _G.util.time() * 1000
    end
    return os.clock() * 1000
  end

  local function get_bpm()
    if type(_G.clock) == "table" and type(_G.clock.get_tempo) == "function" then
      local tempo = tonumber(_G.clock.get_tempo())
      if tempo and tempo > 0 then return tempo end
    end
    return 120
  end

  rt.router = router_mod.new({
    dt2_params = dt2_params,
    midi_core = midi_core,
    sysex = sysex,
    send_midi = send_midi,
    port_name = port_name,
    find_dt2_port = find_dt2_port,
    unassigned_devices = unassigned_devices,
    now_ms = now_ms,
    get_bpm = get_bpm,
    on_change = function(reason)
      rt.dirty = true
      if reason == "sync_ok" and rt.router and rt.router.dt2_midi_config then
        rt.storage.save_config(rt.router:export_config())
      end
    end,
  })

  function rt.save_all(opts)
    local skip_cfg = opts and opts.session_only == true
    local cfg = rt.router:export_config()
    if not skip_cfg then
      rt.storage.save_config(cfg)
    end
    local ui_inst = rt.ui_script
    local ui_st = (ui_inst and ui_inst.model and ui_inst.model:export_ui_state()) or rt.saved_ui_state
    rt.saved_ui_state = ui_st
    rt.storage.save_session({
      schema = 1,
      active_profile = cfg.active_profile,
      dirty = rt.router.dirty == true,
      ui = ui_st,
      profile_data = rt.router:export_profile_data(),
    })
  end

  function rt.save_session()
    rt.save_all({ session_only = true })
  end

  function rt.load_all()
    local cfg = rt.storage.load_config()
    if cfg then
      rt.router:apply_config(cfg)
    else
      rt.router:auto_detect_dt2_port()
    end

    local session = rt.storage.load_session()
    if session and type(session) == "table" then
      rt.router.config.active_profile = session.active_profile
      if session.profile_data then
        rt.router:load_profile_data(session.profile_data)
      end
      rt.router.dirty = (session.dirty == true)
      rt.saved_ui_state = session.ui
    else
      local existing = rt.storage.list_profiles()
      if #existing == 0 then
        -- First start: auto-initialize the very first profile named with date-time
        local first_name = rt.storage.generate_profile_name()
        local init_data = { schema = 2, mappings = {}, feedback_rules = {}, snapshots = {} }
        rt.storage.save_profile(first_name, init_data)
        rt.router.config.active_profile = first_name
        rt.router:load_profile_data(init_data)
        rt.router.dirty = false
        rt.save_all()
      else
        -- Profiles already exist, no session yet: do not auto-load any profile by default
        rt.router.config.active_profile = nil
        rt.router.dirty = false
      end
    end
  end

  rt.connected_vports = {}
  rt.device_hooks = {}
  rt.device_passthrough = {}

  -- Auto-assigns any unassigned physical MIDI device in midi.devices to an empty
  -- "none" vport slot using norns's Midi.update_devices(), preferring Port 1 for
  -- Digitakt (reclaiming stale offline slot-1 names, or falling back to 2..16 if
  -- Port 1 is actively occupied) and assigning controllers to Ports 2..16.
  function rt.auto_assign_devices()
    if type(_G.midi) ~= "table" or not _G.midi.devices or not _G.midi.vports then return end
    if type(_G.midi.update_devices) ~= "function" then return end
    local changed = false
    for _, dev in pairs(_G.midi.devices) do
      if dev and dev.port == nil and dev.name and dev.name ~= "virtual" then
        local is_dt = is_dt_name(dev.name)
        local target_p = nil
        if is_dt then
          local vp1 = _G.midi.vports[1]
          if vp1 and (vp1.name == "none" or (vp1.device == nil and not is_dt_name(vp1.name))) then
            target_p = 1
          else
            for p = 2, 16 do
              if _G.midi.vports[p] and _G.midi.vports[p].name == "none" then
                target_p = p
                break
              end
            end
          end
        else
          for p = 2, 16 do
            if _G.midi.vports[p] and _G.midi.vports[p].name == "none" then
              target_p = p
              break
            end
          end
        end
        if target_p then
          _G.midi.vports[target_p].name = dev.name
          changed = true
          print(string.format("greipr: auto-assigned %s -> MIDI %d", dev.name, target_p))
        end
      end
    end
    if changed then
      _G.midi.update_devices()
    end
  end

  -- Connects and wraps midi.vports[1..16].event while preserving any existing script handler.
  -- Also wraps midi.devices[id].event for devices with dev.port == nil (per norns core/midi.lua).
  function rt.attach_vports()
    if type(_G.midi) ~= "table" or not _G.midi.vports then return end
    rt.auto_assign_devices()

    for i = 1, 16 do
      local vp = rt.connected_vports[i]
      if not vp then
        if type(_G.midi.connect) == "function" then
          vp = _G.midi.connect(i)
        else
          vp = _G.midi.vports[i]
        end
        rt.connected_vports[i] = vp
      end
      if vp then
        local existing = vp.event
        if existing == nil or (existing ~= rt.vport_hooks[i] and not rt.greipr_wrappers[existing]) then
          local prev_fn = existing
          if prev_fn ~= nil then
            rt.passthrough_handlers[i] = prev_fn
          end
          local wrapper = function(data)
            local consumed = rt.router:on_midi(i, data)
            if prev_fn and not consumed then
              prev_fn(data)
            end
          end
          rt.greipr_wrappers[wrapper] = true
          rt.vport_hooks[i] = wrapper
          vp.event = wrapper
        end
      end
    end

    -- Fallback for physical devices that could not fit into vports 1..16
    if _G.midi.devices then
      for id, dev in pairs(_G.midi.devices) do
        local existing_dev = dev and dev.event or nil
        if dev and (existing_dev == nil or (existing_dev ~= rt.device_hooks[id] and not rt.greipr_wrappers[existing_dev])) then
          local prev_dev_fn = existing_dev
          if prev_dev_fn ~= nil then
            rt.device_passthrough[id] = prev_dev_fn
          end
          local dev_wrapper = function(data)
            local consumed = false
            -- Only handle here when unassigned to a vport (assigned devices fire via vports[dev.port].event)
            if dev.port == nil then
              consumed = rt.router:on_midi(100 + id, data)
            end
            if prev_dev_fn and not consumed then
              prev_dev_fn(data)
            end
          end
          rt.greipr_wrappers[dev_wrapper] = true
          rt.device_hooks[id] = dev_wrapper
          dev.event = dev_wrapper
        end
      end
    end

    if rt.router then
      rt.router:ensure_dt2_port()
    end
  end

  function rt.clear_passthrough_handlers()
    rt.passthrough_handlers = {}
    rt.device_passthrough = {}
  end

  function rt.make_ui()
    local app = ui_app.new({
      router = rt.router,
      dt2_params = rt.dt2_params,
      midi_core = rt.midi_core,
      sysex = rt.sysex,
      storage = rt.storage,
      watchtable = watchtable,
      renderer = renderer,
      model_mod = model_mod,
      shell_view = shell_view,
      initial_ui_state = rt.saved_ui_state,
      on_save = rt.save_all,
      request_redraw = function()
        rt.dirty = true
      end,
    })
    rt.ui_script = app
    return app
  end

  rt.load_all()
  _G.__greipr_runtime = rt
  return rt
end

return M
