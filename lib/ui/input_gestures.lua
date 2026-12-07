-- Weighted encoder accumulator & decay helper for norns UI.

local M = {}

M.PAGE_SCROLL_THRESHOLD = 6
M.PAGE_DWELL_MS = 240
M.ACTION_SCROLL_THRESHOLD = 11
M.PAGE_RELAX_DELAY_MS = 240
M.PAGE_DECAY_PER_SEC = 18.0
M.ACTION_DECAY_PER_SEC = 16.0
M.ACTION_COOLDOWN_MS = 450

function M.step_accum(model, val_key, at_key, decay_key, delta, allow_step, on_fire, threshold, cooldown_ms)
  local st = model.state
  local now = model.router.now_ms()
  threshold = threshold or M.PAGE_SCROLL_THRESHOLD
  cooldown_ms = cooldown_ms or 0

  if delta == 0 then return false end

  if cooldown_ms > 0 and now < (model.accum_cooldown[decay_key] or 0) then
    model.accum_cooldown[decay_key] = now + 280
    st[val_key] = 0
    model.decay_at[decay_key] = nil
    return false
  end

  if allow_step then
    st[val_key] = (st[val_key] or 0) + delta
    st[at_key] = now
    model.decay_at[decay_key] = nil
  else
    st[val_key] = 0
    model.decay_at[decay_key] = nil
    return false
  end

  if math.abs(st[val_key]) > threshold then
    local dir = (st[val_key] > 0) and 1 or -1
    st[val_key] = 0
    model.decay_at[decay_key] = nil
    if cooldown_ms > 0 then
      model.accum_cooldown[decay_key] = now + cooldown_ms
    end
    on_fire(dir)
    return true
  end
  return false
end

function M.tick_accum(model, val_key, at_key, decay_key, now, still_holding, decay_per_sec)
  local st = model.state
  local accum = st[val_key] or 0
  if accum == 0 then return false end
  decay_per_sec = decay_per_sec or M.PAGE_DECAY_PER_SEC
  if not model.decay_at[decay_key] then
    if not still_holding then
      model.decay_at[decay_key] = now
    elseif (now - (st[at_key] or 0)) >= M.PAGE_RELAX_DELAY_MS then
      model.decay_at[decay_key] = (st[at_key] or 0) + M.PAGE_RELAX_DELAY_MS
    end
  end
  local d_at = model.decay_at[decay_key]
  if d_at and now > d_at then
    local dt_sec = (now - d_at) / 1000
    model.decay_at[decay_key] = now
    local step = dt_sec * decay_per_sec
    local mag = math.abs(accum) - step
    if mag <= 0.02 then
      st[val_key] = 0
      model.decay_at[decay_key] = nil
    else
      st[val_key] = (accum > 0) and mag or -mag
    end
    return true
  end
  return false
end

return M
