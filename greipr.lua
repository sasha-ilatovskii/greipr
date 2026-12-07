-- Greipr: Digitakt II MIDI Mediator for monome norns
-- Standalone script entrypoint. Works standalone or as full-screen UI for the greipr mod.

local runtime_mod = include("lib/runtime")

local rt
local ui
local sync_metro
local redraw_metro

function init()
  rt = runtime_mod.get_or_create()
  rt.script_active = true
  rt.connected_vports = {}
  rt.clear_passthrough_handlers()
  rt.attach_vports()
  rt.router:ensure_dt2_port()

  -- Check DT2 USB connection at boot; skip sync & show Settings if absent or misconfigured.
  rt.router:run_startup_check()
  ui = rt.make_ui()

  -- 40 Hz (25 ms) sync scheduler tick: crisp gaps/timeouts/draining with low CPU on Raspberry Pi
  sync_metro = metro.init(function()
    if rt and rt.router then
      rt.router:check_timeouts()
    end
  end, 1 / 40, -1)
  sync_metro:start()

  -- 15 Hz UI flush: redraw runs strictly reactively when state changes set rt.dirty
  local vport_poll_ticks = 0
  redraw_metro = metro.init(function()
    vport_poll_ticks = vport_poll_ticks + 1
    if vport_poll_ticks >= 15 then
      vport_poll_ticks = 0
      rt.attach_vports()
    end
    if ui then ui:tick() end
    if rt.dirty then
      rt.dirty = false
      redraw()
    end
  end, 1 / 15, -1)
  redraw_metro:start()

  rt.dirty = true
  redraw()
end

function enc(n, d)
  if ui then ui:enc(n, d) end
end

function key(n, z)
  if ui then ui:key(n, z) end
end

function redraw()
  if ui then ui:redraw(screen) end
end

function cleanup()
  if sync_metro then
    sync_metro:stop()
    if type(metro) == "table" and type(metro.free) == "function" and sync_metro.id then
      metro.free(sync_metro.id)
    end
    sync_metro = nil
  end
  if redraw_metro then
    redraw_metro:stop()
    if type(metro) == "table" and type(metro.free) == "function" and redraw_metro.id then
      metro.free(redraw_metro.id)
    end
    redraw_metro = nil
  end
  if ui and ui.model then
    ui.model.pending_save_at = nil
    ui.model.pending_fb_preview_at = nil
    ui.model.pending_fb_preview = nil
  end
  if rt then
    if rt.router and rt.router.stop_learn then
      rt.router:stop_learn()
    end
    rt.save_all()
    rt.ui_script = nil
    rt.script_active = false
  end
end
