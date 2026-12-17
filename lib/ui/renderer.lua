-- Stateless declarative OLED node renderer for monome norns `screen`.
-- Portrait v3 (64x128): renders as if the physical norns is rotated 90 deg clockwise
-- (horizontal left edge at portrait top, K1/K2/K3 on top, E1/E2/E3 on bottom).
-- Uses `_norns.screen_save / screen_translate(0, 64) / screen_rotate(-pi/2)` when available.

local M = {}

M.PORTRAIT = true
M.WIDTH = 64
M.HEIGHT = 128

local function clamp_level(l)
  l = math.floor((l or 15) + 0.5)
  if l < 0 then return 0 end
  if l > 15 then return 15 end
  return l
end

-- Ensures every string handed to Cairo is strictly printable ASCII.
-- Passing invalid/truncated UTF-8 to cairo_show_text permanently puts norns's cairo_t
-- into CAIRO_STATUS_INVALID_STRING, freezing all OLED drawing until reboot!
local function safe_ascii(str)
  if str == nil then return "" end
  return (tostring(str):gsub("[^\32-\126]", ""))
end

function M.render_node(s, node)
  local t = node.type

  if t == "text" then
    -- Default to face=1 (04B_03 TrueType pixel font) which rotates crisply in Cairo at -90 deg
    s.font_face(node.face or 25)
    s.font_size(node.size or 6)
    s.level(clamp_level(node.level or 15))
    local y = node.y or 0
    local str = safe_ascii(node.text)
    if str == "" then return end
    if node.align == "right" then
      s.move(node.x or 63, y)
      s.text_right(str)
    elseif node.align == "center" then
      s.move(node.x or 32, y)
      if type(s.text_center) == "function" then
        s.text_center(str)
      else
        s.text(str)
      end
    else
      s.move(node.x or 0, y)
      s.text(str)
    end

  elseif t == "rect" then
    s.level(clamp_level(node.level or 15))
    s.rect(node.x or 0, node.y or 0, node.w or 1, node.h or 1)
    if node.fill ~= false then
      s.fill()
    else
      s.stroke()
    end

  elseif t == "frame" then
    -- Crisp 1px rectangular outline (4 exact 1px filled rects avoids Cairo half-pixel stroke blur)
    local x0 = math.floor(node.x or 0)
    local y0 = math.floor(node.y or 0)
    local w = math.max(1, math.floor(node.w or 1))
    local h = math.max(1, math.floor(node.h or 1))
    s.level(clamp_level(node.level or 15))
    s.rect(x0, y0, w, 1)
    s.rect(x0, y0 + h - 1, w, 1)
    s.rect(x0, y0, 1, h)
    s.rect(x0 + w - 1, y0, 1, h)
    s.fill()

  elseif t == "hatch_rect" then
    -- Dark tile with subtle lightweight 45-degree diagonal pixel hatch (~15 lines vs 225 rects)
    local x0 = math.floor(node.x or 0)
    local y0 = math.floor(node.y or 0)
    local w = math.max(1, math.floor(node.w or 1))
    local h = math.max(1, math.floor(node.h or 1))
    s.level(clamp_level(node.bg_level or 1))
    s.rect(x0, y0, w, h)
    s.fill()
    s.level(clamp_level(node.hatch_level or 2))
    local step = math.max(2, math.floor(node.step or 4))
    for d = step - 1, w + h - 2, step do
      local sx = x0 + math.min(d, w - 1)
      local sy = y0 + math.max(0, d - (w - 1))
      local ex = x0 + math.max(0, d - (h - 1))
      local ey = y0 + math.min(d, h - 1)
      s.move(sx, sy)
      s.line(ex, ey)
    end
    s.stroke()

  elseif t == "dotted_hline" then
    local x0 = math.floor(node.x or 0)
    local y0 = math.floor(node.y or 0)
    local w = math.max(1, math.floor(node.w or 64))
    local step = node.step or 2
    s.level(clamp_level(node.level or 3))
    for dx = 0, w - 1, step do
      s.rect(x0 + dx, y0, 1, 1)
    end
    s.fill()

  elseif t == "quad_hub" then
    -- Chamfered octagonal hub centered at (cx, cy) with 1px black moat carving into 2x2 quad corners
    local cx = math.floor(node.cx or 32)
    local cy = math.floor(node.cy or 62)
    local w = math.floor(node.w or 22)
    local h = math.floor(node.h or 22)
    local ch = math.floor(node.chamfer or 4)
    local x0 = cx - math.floor(w / 2)
    local y0 = cy - math.floor(h / 2)

    local function fill_oct(ox, oy, ow, oh, oc, lvl)
      s.level(clamp_level(lvl))
      for dy = 0, oh - 1 do
        local inset = 0
        if dy < oc then
          inset = oc - dy
        elseif dy >= oh - oc then
          inset = oc - (oh - 1 - dy)
        end
        local rw = ow - inset * 2
        if rw > 0 then
          s.rect(ox + inset, oy + dy, rw, 1)
        end
      end
      s.fill()
    end

    -- 1. 1px black moat outside the hub
    fill_oct(x0 - 1, y0 - 1, w + 2, h + 2, ch + 1, node.moat_level or 0)
    -- 2. Hub fill
    fill_oct(x0, y0, w, h, ch, node.fill_level or 2)
    -- 3. Crisp 1px octagonal border
    if node.border_level ~= nil then
      s.level(clamp_level(node.border_level))
      for dy = 0, h - 1 do
        local inset = 0
        if dy < ch then
          inset = ch - dy
        elseif dy >= h - ch then
          inset = ch - (h - 1 - dy)
        end
        local rw = w - inset * 2
        if dy == 0 or dy == h - 1 then
          if rw > 0 then s.rect(x0 + inset, y0 + dy, rw, 1) end
        elseif rw > 0 then
          s.rect(x0 + inset, y0 + dy, 1, 1)
          if rw > 1 then s.rect(x0 + inset + rw - 1, y0 + dy, 1, 1) end
        end
      end
      s.fill()
    end
    -- 4. Optional centered label
    local lbl = safe_ascii(node.text)
    if lbl ~= "" then
      s.font_face(node.face or 1)
      s.font_size(node.size or 8)
      s.level(clamp_level(node.text_level or 15))
      s.move(cx, cy + 3)
      if type(s.text_center) == "function" then
        s.text_center(lbl)
      else
        s.text(lbl)
      end
    end

  elseif t == "curve_plot" then
    -- Crisp pixel transfer curve (LIN/EXP/LOG, INV, REL delta) inside the SHP center hub
    local x0 = math.floor(node.x or 24)
    local y0 = math.floor(node.y or 55)
    local w = math.max(5, math.floor(node.w or 16))
    local h = math.max(5, math.floor(node.h or 14))
    local dmin = tonumber(node.domain_min) or 0
    local dmax = tonumber(node.domain_max) or 127
    local range_rel = (node.range_rel == true)
    local lo = range_rel and -(dmax - dmin) or dmin
    local hi = range_rel and (dmax - dmin) or dmax
    local span = math.max(1, hi - lo)
    local vmin = tonumber(node.min) or lo
    local vmax = tonumber(node.max) or hi
    local single = (node.single_val == true)
    local curve = node.curve or "linear"
    local dimmed = (node.dimmed == true)

    local function map_y(val)
      local n = (val - lo) / span
      if n < 0 then n = 0 elseif n > 1 then n = 1 end
      return y0 + (h - 1) - math.floor(n * (h - 1) + 0.5)
    end

    if range_rel then
      local zy = map_y(0)
      s.level(dimmed and 3 or 5)
      for dx = 0, w - 1, 2 do
        s.rect(x0 + dx, zy, 1, 1)
      end
      s.fill()
    else
      local my = y0 + math.floor(h / 2)
      local mx = x0 + math.floor(w / 2)
      s.level(2)
      for dx = 0, w - 1, 3 do s.rect(x0 + dx, my, 1, 1) end
      for dy = 0, h - 1, 3 do s.rect(mx, y0 + dy, 1, 1) end
      s.fill()
    end

    local line_lvl = dimmed and 6 or (node.line_level or 13)
    s.level(clamp_level(line_lvl))
    local prev_py = nil
    local first_py, last_py = nil, nil
    for dx = 0, w - 1 do
      local u = dx / (w - 1)
      local shaped = u
      if curve == "exponential" then
        shaped = u * u
      elseif curve == "logarithmic" then
        shaped = math.sqrt(u)
      end
      local out_v = single and vmax or (vmin + (vmax - vmin) * shaped)
      local py = map_y(out_v)
      if dx == 0 then first_py = py end
      last_py = py
      if prev_py == nil or prev_py == py then
        s.rect(x0 + dx, py, 1, 1)
      else
        local y_lo = math.min(prev_py, py)
        local y_hi = math.max(prev_py, py)
        s.rect(x0 + dx, y_lo, 1, y_hi - y_lo + 1)
      end
      prev_py = py
    end
    s.fill()

    if not dimmed and first_py and last_py then
      s.level(15)
      s.rect(x0, first_py, 1, 1)
      s.rect(x0 + w - 1, last_py, 1, 1)
      if node.live_norm ~= nil then
        local ln = math.max(0, math.min(1, tonumber(node.live_norm) or 0))
        local ly = y0 + (h - 1) - math.floor(ln * (h - 1) + 0.5)
        s.rect(x0 + w - 2, math.max(y0, ly - 1), 2, 2)
      end
      s.fill()
    end

  elseif t == "fade_bottom" then
    local x = node.x or 0
    local y = node.y or 120
    local w = node.w or 64
    local h = node.h or 8
    s.level(clamp_level(node.level or 0))
    for row = 0, h - 1 do
      local py = y + row
      if row >= h - 2 then
        s.rect(x, py, w, 1)
      elseif row == 0 then
        for dx = 0, w - 1, 4 do s.rect(x + dx, py, 1, 1) end
      elseif row <= 2 then
        local phase = row % 2
        for dx = phase, w - 1, 2 do s.rect(x + dx, py, 1, 1) end
      else
        for dx = 0, w - 1 do
          if (dx % 4) ~= 2 then s.rect(x + dx, py, 1, 1) end
        end
      end
    end
    s.fill()

  elseif t == "sync_overlay" then
    local x0 = node.x or 0
    local y0 = node.y or 0
    local w = node.w or 64
    local h = node.h or 128
    local phase = math.floor(node.phase or 0) % 8
    s.level(0)
    for d = phase, w + h, 8 do
      s.move(x0 + d, y0)
      s.line(x0 + d - h, y0 + h)
      s.move(x0 + d + 1, y0)
      s.line(x0 + d + 1 - h, y0 + h)
      s.move(x0 + d + 2, y0)
      s.line(x0 + d + 2 - h, y0 + h)
    end
    s.stroke()
    s.level(2)
    for d = phase, w + h, 8 do
      s.move(x0 + d + 4, y0)
      s.line(x0 + d + 4 - h, y0 + h)
    end
    s.stroke()
    local status = safe_ascii(node.status or "SYNCING")
    if status ~= "" then
      local bw = math.min(60, math.max(44, #status * 5 + 8))
      local bx = x0 + math.floor((w - bw) / 2)
      local by = y0 + math.floor((h - 16) / 2)
      s.level(0)
      s.rect(bx, by, bw, 16)
      s.fill()
      s.level(12)
      s.rect(bx, by, bw, 1)
      s.rect(bx, by + 15, bw, 1)
      s.rect(bx, by, 1, 16)
      s.rect(bx + bw - 1, by, 1, 16)
      s.fill()
      s.font_face(25)
      s.font_size(6)
      s.level(15)
      s.move(x0 + math.floor(w / 2), by + 11)
      local txt = string.upper(status)
      if #txt > 11 then txt = string.sub(txt, 1, 11) end
      if type(s.text_center) == "function" then
        s.text_center(txt)
      else
        s.text(txt)
      end
    end
  end
end

local cached_target_s = nil
local cached_proxy = nil
local last_face, last_size, last_level

local function get_screen_proxy(s)
  last_face, last_size, last_level = nil, nil, nil
  if cached_target_s == s and cached_proxy then
    return cached_proxy
  end
  cached_target_s = s
  cached_proxy = setmetatable({
    font_face = function(f)
      if f ~= last_face then
        last_face = f
        s.font_face(f)
      end
    end,
    font_size = function(sz)
      if sz ~= last_size then
        last_size = sz
        s.font_size(sz)
      end
    end,
    level = function(l)
      if l ~= last_level then
        last_level = l
        s.level(l)
      end
    end,
  }, { __index = s })
  return cached_proxy
end

function M.render(s, nodes)
  if not s then return end
  s.clear()
  if type(s.aa) == "function" then s.aa(0) end
  if type(s.line_width) == "function" then s.line_width(1) end

  local rotated = false
  local n = _G._norns
  if M.PORTRAIT then
    if type(n) == "table" and type(n.screen_save) == "function"
      and type(n.screen_translate) == "function" and type(n.screen_rotate) == "function" then
      n.screen_save()
      n.screen_translate(0, 64)
      n.screen_rotate(-math.pi / 2)
      rotated = "norns"
    elseif type(s.save) == "function" and type(s.translate) == "function" and type(s.rotate) == "function" then
      s.save()
      s.translate(0, 64)
      s.rotate(-math.pi / 2)
      rotated = "screen"
    end
  end

  local proxy = get_screen_proxy(s)
  local ok, err = pcall(function()
    for _, node in ipairs(nodes or {}) do
      M.render_node(proxy, node)
    end
  end)

  if rotated == "norns" then
    n.screen_restore()
  elseif rotated == "screen" and type(s.restore) == "function" then
    s.restore()
  end
  s.update()
  if not ok then
    error(err, 0)
  end
end

return M
