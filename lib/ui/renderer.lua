-- Stateless declarative OLED node renderer for norns `screen`.
-- Renders the active UX v2 primitives: text, rect, dotted_vline, fade_bottom, sync_overlay, text_rot90.

local M = {}

local FONT_3X5 = {
  ["L"] = { "100", "100", "100", "100", "111" },
  ["E"] = { "111", "100", "110", "100", "111" },
  ["D"] = { "110", "101", "101", "101", "110" },
  ["T"] = { "111", "010", "010", "010", "010" },
  ["C"] = { "111", "100", "100", "100", "111" },
  ["O"] = { "111", "101", "101", "101", "111" },
  ["N"] = { "101", "111", "111", "101", "101" },
  ["R"] = { "110", "101", "110", "101", "101" },
  ["A"] = { "010", "101", "111", "101", "101" },
  ["P"] = { "110", "101", "110", "100", "100" },
  ["H"] = { "101", "101", "111", "101", "101" },
  ["U"] = { "101", "101", "101", "101", "111" },
  ["S"] = { "111", "100", "111", "001", "111" },
  ["G"] = { "111", "100", "101", "101", "111" },
  ["0"] = { "111", "101", "101", "101", "111" },
  ["1"] = { "010", "110", "010", "010", "111" },
  ["2"] = { "111", "001", "111", "100", "111" },
  ["3"] = { "111", "001", "111", "001", "111" },
  ["4"] = { "101", "101", "111", "001", "001" },
  ["5"] = { "111", "100", "111", "001", "111" },
  ["6"] = { "111", "100", "111", "101", "111" },
  ["7"] = { "111", "001", "001", "010", "010" },
  ["8"] = { "111", "101", "111", "101", "111" },
  ["9"] = { "111", "101", "111", "001", "111" },
}

local function clamp_level(l)
  l = math.floor((l or 15) + 0.5)
  if l < 0 then return 0 end
  if l > 15 then return 15 end
  return l
end

function M.render_node(s, node)
  local t = node.type

  if t == "text" then
    s.font_face(node.face or 1)
    s.font_size(node.size or 8)
    s.level(clamp_level(node.level or 15))
    local y = node.y or 0
    local str = tostring(node.text or "")
    if node.align == "right" then
      s.move(node.x or 127, y)
      s.text_right(str)
    elseif node.align == "center" then
      s.move(node.x or 64, y)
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

  elseif t == "dotted_vline" then
    local x = node.x or 47
    local top_h = node.top_h or 7
    local h = node.h or 64
    s.level(clamp_level(node.top_level or 2))
    for py = 0, top_h - 1, 2 do
      s.rect(x, py, 1, 1)
    end
    s.fill()
    s.level(clamp_level(node.level or 4))
    for py = top_h + 1, h - 2, 2 do
      s.rect(x, py, 1, 1)
    end
    s.fill()

  elseif t == "fade_bottom" then
    local x = node.x or 48
    local y = node.y or 58
    local w = node.w or 80
    local h = node.h or 6
    s.level(clamp_level(node.level or 0))
    for row = 0, h - 1 do
      local py = y + row
      if row >= h - 2 then
        s.rect(x, py, w, 1)
      elseif row == 0 then
        for dx = 0, w - 1, 4 do
          s.rect(x + dx, py, 1, 1)
        end
      elseif row <= 2 then
        local phase = row % 2
        for dx = phase, w - 1, 2 do
          s.rect(x + dx, py, 1, 1)
        end
      else
        for dx = 0, w - 1 do
          if (dx % 4) ~= 2 then
            s.rect(x + dx, py, 1, 1)
          end
        end
      end
    end
    s.fill()

  elseif t == "sync_overlay" then
    local x0 = node.x or 0
    local y0 = node.y or 0
    local w = node.w or 128
    local h = node.h or 64
    local phase = math.floor(node.phase or 0) % 8
    -- Lightweight diagonal stripe scrim (avoids 16k per-pixel loop on norns)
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
    local status = node.status and tostring(node.status) or "SYNCING..."
    if status ~= "" then
      local bw = math.min(110, math.max(54, #status * 4 + 10))
      local bx = x0 + math.floor((w - bw) / 2)
      local by = y0 + math.floor((h - 13) / 2)
      s.level(0)
      s.rect(bx, by, bw, 13)
      s.fill()
      s.level(10)
      s.rect(bx, by, bw, 1)
      s.rect(bx, by + 12, bw, 1)
      s.rect(bx, by, 1, 13)
      s.rect(bx + bw - 1, by, 1, 13)
      s.fill()
      s.font_face(25)
      s.font_size(6)
      s.level(15)
      s.move(x0 + math.floor(w / 2), by + 8)
      if type(s.text_center) == "function" then
        s.text_center(string.upper(status))
      else
        s.text(string.upper(status))
      end
    end

  elseif t == "text_rot90" then
    -- Crisp -90 degree (bottom-to-top) 3x5 bitmap text: 5px wide x (4*len - 1)px tall
    local x0 = node.x or 0
    local y_bottom = node.y or 0
    local str = string.upper(tostring(node.text or ""))
    s.level(clamp_level(node.level or 8))
    local cy = y_bottom
    for i = 1, #str do
      local ch = string.sub(str, i, i)
      local glyph = FONT_3X5[ch]
      if glyph then
        for r = 1, 5 do
          local row = glyph[r]
          for c = 1, 3 do
            if string.sub(row, c, c) == "1" then
              s.rect(x0 + (r - 1), cy - (c - 1), 1, 1)
            end
          end
        end
      end
      cy = cy - 4
    end
    s.fill()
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
  local proxy = get_screen_proxy(s)
  for _, node in ipairs(nodes or {}) do
    M.render_node(proxy, node)
  end
  s.update()
end

return M
