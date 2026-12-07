-- Thin UI controller bridging headless GreiprModel -> declarative Shell View -> OLED renderer.

local M = {}

local App = {}
App.__index = App

function M.new(opts)
  local model_mod = opts.model_mod
  assert(model_mod, "App requires model_mod")
  local req_redraw = opts.request_redraw or function() end

  local model = model_mod.new({
    router = opts.router,
    dt2_params = opts.dt2_params,
    midi_core = opts.midi_core,
    sysex = opts.sysex,
    storage = opts.storage,
    watchtable = opts.watchtable,
    initial_ui_state = opts.initial_ui_state,
    on_save = opts.on_save,
    on_change = req_redraw,
  })

  return setmetatable({
    model = model,
    state = model.state,
    shell_view = opts.shell_view,
    renderer = opts.renderer,
  }, App)
end

function App:enc(n, d)
  self.model:enc(n, d)
end

function App:key(n, z)
  self.model:key(n, z)
end

function App:tick()
  self.model:tick()
end

function App:refresh_profiles()
  self.model:refresh_profiles()
end

function App:sync_boot_overlay()
  return self.model:sync_boot_overlay()
end

function App:snapshot()
  return self.model:snapshot()
end

function App:view()
  return self.shell_view.view(self.model:snapshot())
end

function App:redraw(s)
  s = s or _G.screen
  if not s then return end
  self.renderer.render(s, self:view())
end

return M
