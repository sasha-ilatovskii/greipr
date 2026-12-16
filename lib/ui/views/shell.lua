-- Pure declarative 3/8 Sidebar + 5/8 Main OLED shell renderer.
-- Consumes pure headless snapshot from `lib/ui/model.lua` and emits `renderer.lua` nodes.
-- Screen geometry: 128x64, tom-thumb (face 25, size 6).
--   Left Sidebar : x = 0..47  (w = 48 = 3/8) -> white top tab strip + grey live control hints
--   Right Main   : x = 48..127 (w = 80 = 5/8) -> dark top header/action + black section body

local M = {}

M.SIDEBAR_W = 48
M.MAIN_X = 48
M.MAIN_W = 80

local function truncate(str, max_len)
  str = tostring(str or "")
  if #str <= max_len then return str end
  if max_len <= 1 then return string.sub(str, 1, max_len) end
  return string.sub(str, 1, max_len - 1) .. "."
end

local function clamp_int(v, lo, hi)
  if v < lo then return lo end
  if v > hi then return hi end
  return v
end

local function render_sidebar_header(nodes, sections, page_accum, page_threshold)
  -- Solid white top-left bar (level 15) matching 3/8 sidebar header
  nodes[#nodes + 1] = { type = "rect", x = 0, y = 0, w = M.SIDEBAR_W, h = 7, level = 15 }

  -- Measure total width so P C F S LIVE fits tightly centered inside 48px
  local total_w = 0
  for i, sec in ipairs(sections) do
    if sec.active then
      if i > 1 then total_w = total_w + 1 end
      total_w = total_w + (#sec.id * 4)
      if i < #sections then total_w = total_w + 1 end
    else
      total_w = total_w + 5
    end
  end

  local active_idx
  for i, sec in ipairs(sections) do
    if sec.active then active_idx = i; break end
  end

  local fade_dir = 0
  local fade_ratio = 0
  local thresh = (page_threshold and page_threshold > 0) and page_threshold or 6
  if page_accum and page_accum ~= 0 and active_idx then
    fade_dir = (page_accum > 0) and 1 or -1
    fade_ratio = math.min(1, math.abs(page_accum) / thresh)
  end
  local target_idx = (fade_dir ~= 0) and (active_idx + fade_dir) or nil

  local sx = math.max(1, math.floor((M.SIDEBAR_W - total_w) / 2))
  for i, sec in ipairs(sections) do
    if sec.active then
      if i > 1 then sx = sx + 1 end
      local active_lvl = math.floor(8 * fade_ratio + 0.5) -- fades 0 -> 8 toward pale 10
      nodes[#nodes + 1] = {
        type = "text",
        x = sx,
        y = 6,
        face = 25,
        size = 6,
        text = sec.id,
        level = active_lvl, -- black cutout on bright white header
      }
      sx = sx + (#sec.id * 4) + 1
    else
      local lvl = 10 -- pale grey on bright white header
      if target_idx and i == target_idx then
        lvl = math.floor(10 - (8 * fade_ratio) + 0.5) -- fades 10 -> 2 toward black 0
      end
      nodes[#nodes + 1] = {
        type = "text",
        x = sx,
        y = 6,
        face = 25,
        size = 6,
        text = sec.short,
        level = lvl,
      }
      sx = sx + 5
    end
  end
end

local function render_snapshot_strip(nodes, snaps, armed)
  nodes[#nodes + 1] = {
    type = "text",
    x = 50,
    y = 6,
    face = 25,
    size = 6,
    text = (armed == false) and "SAFE MODE" or "SNAPSHOTS",
    level = (armed == false) and 15 or 5,
  }

  local sel = snaps and snaps.selected or 1
  local slots = snaps and snaps.slots or {}
  local ls = slots[0]
  nodes[#nodes + 1] = {
    type = "text",
    x = 99,
    y = 6,
    face = 25,
    size = 6,
    text = "LS",
    level = (ls and ls.filled) and 10 or 3,
  }

  local xs = { 112, 116, 120, 124 }
  for i = 1, 4 do
    local si = slots[i]
    local filled = si and si.filled
    local is_sel = (sel == i)
    if is_sel then
      nodes[#nodes + 1] = { type = "rect", x = xs[i] - 1, y = 0, w = 5, h = 7, level = filled and 15 or 11 }
    end
    nodes[#nodes + 1] = {
      type = "text",
      x = xs[i],
      y = 6,
      face = 25,
      size = 6,
      text = tostring(i),
      level = is_sel and 0 or (filled and 10 or 4),
    }
  end
end

local function render_inspector_header(nodes, info, prefix, empty_title)
  local left_txt
  local left_lvl = 8
  if info.learn_side == "src" then
    left_txt = "LEARN SRC..."
    left_lvl = 14
  elseif info.learn_side == "gate" then
    left_txt = "LEARN GATE..."
    left_lvl = 14
  elseif info.learn_side == "dst" then
    left_txt = (info.dst_count or 1) > 1 and ("LEARN D" .. info.dst_idx .. "...") or "LEARN DST..."
    left_lvl = 14
  elseif info.count == 0 then
    left_txt = empty_title
  elseif info.is_draft then
    local base_lbl = info.draft_is_new and "NEW*" or string.format("%s%d*", prefix, info.map_idx)
    if (info.dst_count or 1) > 1 then
      left_txt = string.format("%s D%d/%d", base_lbl, info.dst_idx, info.dst_count)
    else
      left_txt = base_lbl
    end
    left_lvl = 15
  elseif (info.dst_count or 1) > 1 then
    left_txt = string.format("%s%d D%d/%d", prefix, info.map_idx, info.dst_idx, info.dst_count)
  else
    left_txt = string.format("%s%d", prefix, info.map_idx)
  end
  nodes[#nodes + 1] = {
    type = "text",
    x = M.MAIN_X + 2,
    y = 6,
    face = 25,
    size = 6,
    text = truncate(left_txt, 13),
    level = left_lvl,
  }

  local right_txt = info.learn_side and "K2:ESC"
    or (info.is_draft and "EDIT"
      or (info.count == 0 and "00/00" or string.format("%02d/%02d %s", info.map_idx, info.count, info.enabled and "ON" or "OFF")))
  nodes[#nodes + 1] = {
    type = "text",
    x = 126,
    y = 6,
    face = 25,
    size = 6,
    align = "right",
    text = right_txt,
    level = info.learn_side and 7 or (info.is_draft and 12 or ((info.count > 0 and info.enabled) and 8 or 5)),
  }
end

local function render_main_header(nodes, header, sec, confirm, guided_editor)
  -- Dark grey top-right bar matching 5/8 main header (slightly highlighted on confirm)
  nodes[#nodes + 1] = { type = "rect", x = M.MAIN_X, y = 0, w = M.MAIN_W, h = 7, level = (confirm or guided_editor) and 3 or 2 }

  if confirm then
    nodes[#nodes + 1] = {
      type = "text",
      x = M.MAIN_X + 2,
      y = 6,
      face = 25,
      size = 6,
      text = truncate(confirm.title or "CONFIRM?", 18),
      level = 15,
    }
    return
  end

  if guided_editor then
    nodes[#nodes + 1] = {
      type = "text",
      x = M.MAIN_X + 2,
      y = 6,
      face = 25,
      size = 6,
      text = truncate("GUIDE:" .. (guided_editor.title or "EDIT"), 10),
      level = 15,
    }
    nodes[#nodes + 1] = {
      type = "text",
      x = 126,
      y = 6,
      face = 25,
      size = 6,
      align = "right",
      text = "K2:X K3:OK",
      level = 10,
    }
    return
  end

  if sec and (sec.id == "PRFL" or sec.id == "LIVE") and header.prfl_action then
    local pct = math.max(0, math.min(1, header.prfl_action.progress or 0))
    nodes[#nodes + 1] = {
      type = "text",
      x = M.MAIN_X + 2,
      y = 6,
      face = 25,
      size = 6,
      text = truncate(header.prfl_action.text or "", 14),
      level = 15,
    }
    local fill_w = math.floor(M.MAIN_W * pct + 0.5)
    if fill_w > 0 then
      nodes[#nodes + 1] = { type = "rect", x = M.MAIN_X, y = 6, w = fill_w, h = 1, level = 15 }
    end
    return
  end

  if header.is_toast then
    nodes[#nodes + 1] = {
      type = "text",
      x = M.MAIN_X + 2,
      y = 6,
      face = 25,
      size = 6,
      text = truncate(header.title or "", 18),
      level = 15,
    }
    return
  end

  if sec and sec.id == "LIVE" then
    render_snapshot_strip(nodes, header.snapshots, header.armed)
    return
  end

  if sec and sec.id == "PRFL" then
    local ap = header.active_profile and (header.active_profile .. (header.dirty and "*" or ""))
      or (header.dirty and "UNSAVED*" or "NO PRFL")
    nodes[#nodes + 1] = {
      type = "text",
      x = M.MAIN_X + 2,
      y = 6,
      face = 25,
      size = 6,
      text = truncate(ap, 13),
      level = header.dirty and 13 or 8,
    }
    local sort_short = ({ date_desc = "D-", date_asc = "D+", name_asc = "A+", name_desc = "A-" })[header.prfl_sort or "date_desc"] or "D-"
    nodes[#nodes + 1] = {
      type = "text",
      x = 126,
      y = 6,
      face = 25,
      size = 6,
      align = "right",
      text = sort_short,
      level = 7,
    }
    return
  end

  if sec and sec.id == "CTRL" and header.ctrl_info then
    render_inspector_header(nodes, header.ctrl_info, "M", "MAPPINGS")
    return
  end

  if sec and sec.id == "FDBK" and header.fdbk_info then
    render_inspector_header(nodes, header.fdbk_info, "F", "FEEDBACK")
    return
  end
end

local function render_dotted_divider(nodes)
  -- Thin 1px dotted vertical divider from top (y=0) to bottom (y=63) on x = 47
  local x = M.SIDEBAR_W - 1
  for py = 0, 62, 2 do
    nodes[#nodes + 1] = {
      type = "rect",
      x = x,
      y = py,
      w = 1,
      h = 1,
      level = (py < 7) and 2 or 4,
    }
  end
end

local function render_sidebar_controls(nodes, controls)
  local by_key = {}
  for _, c in ipairs(controls or {}) do
    by_key[c.key] = c
  end

  -- 3 shaded badge pills (w=7) on black sidebar, 1px gap between badges, 2px gap between rows
  local groups = {
    {
      tag = "TAP",
      y = 8,
      h = 14,
      bg = 7,
      tag_y = 20,
      rows = {
        { key = "K2", num = "2", y = 14 },
        { key = "K3", num = "3", y = 21 },
      },
    },
    {
      tag = "HOLD",
      y = 22,
      h = 20,
      bg = 7,
      tag_y = 39,
      rows = {
        { key = "K1h", num = "1", y = 27 },
        { key = "K2h", num = "2", y = 34 },
        { key = "K3h", num = "3", y = 41 },
      },
    },
    {
      tag = "TURN",
      y = 43,
      h = 21,
      bg = 8,
      tag_y = 59,
      rows = {
        { key = "E1", num = "1", y = 48 },
        { key = "E2", num = "2", y = 55 },
        { key = "E3", num = "3", y = 61 },
      },
    },
  }

  for _, g in ipairs(groups) do
    nodes[#nodes + 1] = { type = "rect", x = 0, y = g.y, w = 7, h = g.h, level = g.bg }
    nodes[#nodes + 1] = { type = "text_rot90", x = 1, y = g.tag_y, text = g.tag, level = 0 }

    for _, spec in ipairs(g.rows) do
      local c = by_key[spec.key] or { key = spec.key, label = "-", active = false, hot = false }
      local y = spec.y
      if c.hot then
        nodes[#nodes + 1] = { type = "text", x = 9, y = y, face = 25, size = 6, text = spec.num, level = 15 }
        nodes[#nodes + 1] = { type = "text", x = 14, y = y, face = 25, size = 6, text = truncate(c.label, 8), level = 15 }
      elseif c.active then
        nodes[#nodes + 1] = { type = "text", x = 9, y = y, face = 25, size = 6, text = spec.num, level = 6 }
        nodes[#nodes + 1] = { type = "text", x = 14, y = y, face = 25, size = 6, text = truncate(c.label, 8), level = 9 }
      else
        nodes[#nodes + 1] = { type = "text", x = 9, y = y, face = 25, size = 6, text = spec.num, level = 3 }
        nodes[#nodes + 1] = { type = "text", x = 14, y = y, face = 25, size = 6, text = "-", level = 2 }
      end
      if c.progress and c.progress > 0 then
        local pw = math.max(1, math.floor(24 * math.min(1, c.progress) + 0.5))
        nodes[#nodes + 1] = { type = "rect", x = 14, y = y + 1, w = pw, h = 1, level = 12 }
      end
    end
  end
end

local function render_list_main(nodes, snap)
  local main = snap.main or {}
  local items = main.items or {}
  local win = 6
  local cur = clamp_int(main.cursor or 1, 1, math.max(1, #items))
  local start_i = clamp_int(cur - 2, 1, math.max(1, #items - win + 1))

  for row = 0, win - 1 do
    local idx = start_i + row
    if idx > #items then break end
    local item = items[idx]
    local sel = (idx == cur)
    local y = 15 + row * 8
    if sel then
      nodes[#nodes + 1] = { type = "rect", x = M.MAIN_X + 2, y = y - 6, w = M.MAIN_W - 4, h = 7, level = 2 }
    end
    local lbl_lvl = sel and 15 or (item.active and 12 or 6)
    local val_str = item.value and tostring(item.value) or ""
    local max_lbl = val_str ~= "" and 12 or 18
    nodes[#nodes + 1] = {
      type = "text",
      x = M.MAIN_X + 4,
      y = y,
      face = 25,
      size = 6,
      text = truncate(item.label, max_lbl),
      level = lbl_lvl,
    }
    if val_str ~= "" then
      nodes[#nodes + 1] = {
        type = "text",
        x = 123,
        y = y,
        face = 25,
        size = 6,
        align = "right",
        text = truncate(val_str, 7),
        level = sel and 15 or 10,
      }
    end
  end

  if #items > win then
    local track_h = 46
    local thumb_h = math.max(5, math.floor(track_h * (win / #items) + 0.5))
    local travel = math.max(0, track_h - thumb_h)
    local thumb_y = 9 + math.floor(travel * ((start_i - 1) / math.max(1, #items - win)) + 0.5)
    nodes[#nodes + 1] = { type = "rect", x = 126, y = 9, w = 1, h = track_h, level = 1 }
    nodes[#nodes + 1] = { type = "rect", x = 126, y = thumb_y, w = 1, h = thumb_h, level = 8 }
  end
end

local function render_live_lstsnc(nodes, snap)
  local main = snap.main or {}
  local items = main.items or {}

  if #items == 0 then
    local no_maps = (main.map_count or 1) == 0
    nodes[#nodes + 1] = {
      type = "text",
      x = M.MAIN_X + math.floor(M.MAIN_W / 2),
      y = 33,
      face = 25,
      size = 6,
      align = "center",
      text = no_maps and "NO MAPPINGS" or "NO RECENT",
      level = 6,
    }
    nodes[#nodes + 1] = {
      type = "text",
      x = M.MAIN_X + math.floor(M.MAIN_W / 2),
      y = 42,
      face = 25,
      size = 6,
      align = "center",
      text = no_maps and "K1+E1 -> CTRL" or "MOVE CTRL",
      level = 4,
    }
    return
  end

  local tier_bg = { 4, 3, 2, 1, 1 }
  local tier_txt = { 13, 9, 7, 6, 4 }
  local tier_bar = { 14, 10, 8, 7, 4 }
  local tier_ctrl = { 10, 7, 5, 4, 2 }
  local bar_x = M.MAIN_X + 3
  local bar_w = M.MAIN_W - 6
  local enter_ratio = math.max(0, math.min(1, main.enter_ratio or 0))
  local top_dests = items[1] and math.max(1, #(items[1].dests or {})) or 1
  local top_h = 8 + top_dests
  local cur_y = 10 - math.floor(enter_ratio * (top_h + 2) + 0.5)
  local max_cards = (enter_ratio > 0) and 5 or 4
  local max_y = 63

  for i = 1, math.min(max_cards, #items) do
    local item = items[i]
    local dests = item.dests or {}
    local is_macro = (item.is_macro == true) or (#dests > 1)
    local n_dests = math.max(1, #dests)
    local card_h = 8 + n_dests
    if cur_y > max_y then
      break
    end
    if i > 1 and enter_ratio == 0 and (cur_y + card_h) > max_y then
      break
    end
    local y = cur_y
    if is_macro and enter_ratio == 0 and (y + card_h) > max_y then
      card_h = max_y - y
    end

    local hot = ((item.is_latest == true) or (item.is_latest == nil and i == 1)) and ((item.age_ms or 9999) < 400)
    local bg_lvl = tier_bg[i] or 1
    local txt_lvl = hot and 15 or (tier_txt[i] or 4)
    local bar_lvl = hot and 15 or (tier_bar[i] or 5)
    local ctrl_lvl = hot and 12 or (tier_ctrl[i] or 3)

    nodes[#nodes + 1] = { type = "rect", x = bar_x, y = y, w = bar_w, h = card_h, level = bg_lvl }

    if is_macro then
      if item.marquee_scrolls and item.marquee_loop then
        local offset_px = math.max(0, math.floor(item.marquee_offset_px or 0))
        local px_in_char = offset_px % 4
        local start_ch = math.floor(offset_px / 4) + 1
        local slice = string.sub(item.marquee_loop, start_ch, start_ch + 18)
        nodes[#nodes + 1] = {
          type = "text",
          x = (bar_x + 2) - px_in_char,
          y = y + 7,
          face = 25,
          size = 6,
          text = slice,
          level = txt_lvl,
        }
        -- Clip strictly to text band (y+1..y+7) without touching input strip (y+0), dest bars (y+8..), or sidebar (<=47)
        nodes[#nodes + 1] = { type = "rect", x = M.MAIN_X, y = y + 1, w = bar_x - M.MAIN_X, h = 7, level = 0 }
        nodes[#nodes + 1] = { type = "rect", x = bar_x, y = y + 1, w = 2, h = 7, level = bg_lvl }
        nodes[#nodes + 1] = { type = "rect", x = bar_x + bar_w - 2, y = y + 1, w = 2, h = 7, level = bg_lvl }
        nodes[#nodes + 1] = { type = "rect", x = bar_x + bar_w, y = y + 1, w = 128 - (bar_x + bar_w), h = 7, level = 0 }
      else
        nodes[#nodes + 1] = {
          type = "text",
          x = bar_x + 2,
          y = y + 7,
          face = 25,
          size = 6,
          text = truncate(item.label or "", 17),
          level = txt_lvl,
        }
      end

      local sl_y0 = y + 8
      for j, d in ipairs(dests) do
        local bar_y = sl_y0 + (j - 1)
        if bar_y >= y + card_h then break end
        if d.has_value then
          local dnorm = math.max(0, math.min(1, d.norm or 0))
          local fill_w = math.floor(dnorm * bar_w + 0.5)
          local dest_lvl = (j % 2 == 1) and bar_lvl or math.max(4, bar_lvl - 4)
          if fill_w > 0 then
            nodes[#nodes + 1] = {
              type = "rect",
              x = bar_x,
              y = bar_y,
              w = fill_w,
              h = 1,
              level = d.pickup_waiting and ((i <= 2) and 6 or 4) or dest_lvl,
            }
          end
          if d.pickup_waiting and d.pickup_norm ~= nil then
            local pnorm = math.max(0, math.min(1, d.pickup_norm))
            local target_x = bar_x + clamp_int(math.floor(pnorm * (bar_w - 2) + 0.5), 0, bar_w - 2)
            nodes[#nodes + 1] = {
              type = "rect",
              x = target_x,
              y = bar_y,
              w = 2,
              h = 1,
              level = (i <= 2) and 15 or 11,
            }
          end
        end
      end
    else
      if item.has_value then
        local norm = math.max(0, math.min(1, item.norm or 0))
        local fill_w = math.floor(norm * bar_w + 0.5)
        if fill_w > 0 then
          nodes[#nodes + 1] = {
            type = "rect",
            x = bar_x,
            y = y + card_h - 1,
            w = fill_w,
            h = 1,
            level = item.pickup_waiting and ((i == 1) and 6 or 4) or bar_lvl,
          }
        end
        if item.pickup_waiting and item.pickup_norm ~= nil then
          local pnorm = math.max(0, math.min(1, item.pickup_norm))
          local target_x = bar_x + clamp_int(math.floor(pnorm * (bar_w - 3) + 0.5), 0, bar_w - 3)
          nodes[#nodes + 1] = {
            type = "rect",
            x = target_x,
            y = y + card_h - 1,
            w = 3,
            h = 1,
            level = (i <= 2) and 15 or 11,
          }
        end
      end

      nodes[#nodes + 1] = {
        type = "text",
        x = bar_x + 2,
        y = y + 7,
        face = 25,
        size = 6,
        text = truncate(item.label or "", 11),
        level = txt_lvl,
      }

      if item.value and item.value ~= "" then
        nodes[#nodes + 1] = {
          type = "text",
          x = bar_x + bar_w - 2,
          y = y + 7,
          face = 25,
          size = 6,
          align = "right",
          text = truncate(tostring(item.value), 5),
          level = txt_lvl,
        }
      end
    end

    -- Top input strip (controller physical value), drawn after text masks on full card width
    if item.ctrl_norm ~= nil then
      local cnorm = math.max(0, math.min(1, item.ctrl_norm))
      local ctrl_w = math.floor(cnorm * bar_w + 0.5)
      if ctrl_w > 0 then
        nodes[#nodes + 1] = {
          type = "rect",
          x = bar_x,
          y = y,
          w = ctrl_w,
          h = 1,
          level = ctrl_lvl,
        }
      end
    end

    cur_y = y + card_h + 2
  end

  -- Bottom black dither fade masks overflowing/exiting cards at y=58..63
  nodes[#nodes + 1] = { type = "fade_bottom", x = M.MAIN_X, y = 58, w = M.MAIN_W, h = 6, level = 0 }
end

local CTRL_COL_X = { 59, 76, 93, 110 }

local function render_ctrl_cells(nodes, cells, x_base, label_y, val_y, sect_active, focused_idx, muted)
  for idx, cell in ipairs(cells or {}) do
    local col = ((idx - 1) % 4) + 1
    local row = (idx <= 4) and 0 or 1
    local x = CTRL_COL_X[col] or x_base
    local ly = label_y + (row * 18)
    local vy = val_y + (row * 18)
    local is_focus = sect_active and (idx == focused_idx)

    local lbl_lvl = is_focus and (cell.readonly and 7 or 10) or (sect_active and 5 or 3)
    local val_lvl = is_focus and (cell.readonly and 12 or 15) or (sect_active and 10 or 7)
    if muted and not is_focus then
      lbl_lvl = math.max(2, lbl_lvl - 1)
      val_lvl = math.max(4, val_lvl - 3)
    end

    nodes[#nodes + 1] = {
      type = "text",
      x = x,
      y = ly,
      face = 25,
      size = 6,
      text = cell.key,
      level = lbl_lvl,
    }
    nodes[#nodes + 1] = {
      type = "text",
      x = x,
      y = vy,
      face = 25,
      size = 6,
      text = truncate(cell.val, 4),
      level = val_lvl,
    }
    if is_focus and not cell.readonly then
      nodes[#nodes + 1] = {
        type = "rect",
        x = x,
        y = vy + 1,
        w = 13,
        h = 1,
        level = 12,
      }
    end
  end
end

local function render_slider_overlay(nodes, ov)
  nodes[#nodes + 1] = { type = "rect", x = M.MAIN_X, y = 8, w = M.MAIN_W, h = 56, level = 0 }
  nodes[#nodes + 1] = {
    type = "text",
    x = 52,
    y = 17,
    face = 25,
    size = 6,
    text = truncate(ov.title or "", 10),
    level = 10,
  }
  nodes[#nodes + 1] = {
    type = "text",
    x = 123,
    y = 17,
    face = 25,
    size = 6,
    align = "right",
    text = tostring(ov.value_text or ov.value or 0),
    level = 15,
  }

  -- Slider bar track (x = 52..123, w = 72)
  local bar_x, bar_y, bar_w, bar_h = 52, 29, 72, 8
  nodes[#nodes + 1] = { type = "rect", x = bar_x, y = bar_y, w = bar_w, h = bar_h, level = 2 }
  local pct = math.max(0, math.min(1, ov.norm or 0))
  local inner_w = bar_w - 2
  if ov.center_norm ~= nil then
    local cx = bar_x + 1 + clamp_int(math.floor(inner_w * ov.center_norm + 0.5), 0, inner_w - 1)
    nodes[#nodes + 1] = { type = "rect", x = cx, y = bar_y - 1, w = 1, h = bar_h + 2, level = 5 }
  end
  local fill_w = math.floor(inner_w * pct + 0.5)
  if fill_w > 0 then
    nodes[#nodes + 1] = { type = "rect", x = bar_x + 1, y = bar_y + 1, w = fill_w, h = bar_h - 2, level = 11 }
  end
  local cap_x = bar_x + 1 + math.max(0, math.min(inner_w - 2, fill_w - 1))
  nodes[#nodes + 1] = { type = "rect", x = cap_x, y = bar_y - 1, w = 2, h = bar_h + 2, level = 15 }

  nodes[#nodes + 1] = {
    type = "text",
    x = 52,
    y = 47,
    face = 25,
    size = 6,
    text = tostring(ov.min_text or ov.min or 0),
    level = 5,
  }
  nodes[#nodes + 1] = {
    type = "text",
    x = 123,
    y = 47,
    face = 25,
    size = 6,
    align = "right",
    text = tostring(ov.max_text or ov.max or 127),
    level = 5,
  }
end

local function render_list_overlay(nodes, ov)
  nodes[#nodes + 1] = { type = "rect", x = M.MAIN_X, y = 8, w = M.MAIN_W, h = 56, level = 0 }
  local items = ov.items or {}
  local total = #items
  local cursor = clamp_int(ov.cursor or 1, 1, math.max(1, total))

  nodes[#nodes + 1] = {
    type = "text",
    x = 51,
    y = 14,
    face = 25,
    size = 6,
    text = truncate(ov.title or "", 10),
    level = 10,
  }
  nodes[#nodes + 1] = {
    type = "text",
    x = 123,
    y = 14,
    face = 25,
    size = 6,
    align = "right",
    text = string.format("%d/%d", cursor, total),
    level = 6,
  }
  nodes[#nodes + 1] = { type = "rect", x = 50, y = 16, w = 76, h = 1, level = 2 }

  local visible = 4
  local first_row = 1
  if cursor > 2 and total > visible then
    first_row = math.min(cursor - 1, total - visible + 1)
  end
  first_row = math.max(1, first_row)
  local last_row = math.min(total, first_row + visible - 1)

  for idx = first_row, last_row do
    local row_i = idx - first_row
    local y = 19 + (row_i * 10)
    local is_cur = (idx == cursor)
    if is_cur then
      nodes[#nodes + 1] = { type = "rect", x = 50, y = y, w = 75, h = 9, level = 3 }
    end
    nodes[#nodes + 1] = {
      type = "text",
      x = 52,
      y = y + 6,
      face = 25,
      size = 6,
      text = truncate(items[idx] or "", 17),
      level = is_cur and 15 or 6,
    }
  end

  if total > visible then
    local track_h = 39
    local thumb_h = math.max(5, math.floor(track_h * (visible / total) + 0.5))
    local travel = math.max(0, track_h - thumb_h)
    local thumb_y = 19 + math.floor(travel * ((first_row - 1) / math.max(1, total - visible)) + 0.5)
    nodes[#nodes + 1] = { type = "rect", x = 126, y = 19, w = 1, h = track_h, level = 1 }
    nodes[#nodes + 1] = { type = "rect", x = 126, y = thumb_y, w = 1, h = thumb_h, level = 9 }
  end
end

local function render_guided_overlay(nodes, ge)
  nodes[#nodes + 1] = { type = "rect", x = M.MAIN_X, y = 8, w = M.MAIN_W, h = 56, level = 0 }
  if ge.has_machines then
    nodes[#nodes + 1] = {
      type = "text",
      x = 50,
      y = 15,
      face = 25,
      size = 6,
      text = truncate("< " .. (ge.machine_label or "MACH") .. " >", 13),
      level = 15,
    }
    nodes[#nodes + 1] = {
      type = "text",
      x = 125,
      y = 15,
      face = 25,
      size = 6,
      align = "right",
      text = string.format("%d/%d", ge.mach_idx or 1, ge.mach_count or 1),
      level = 6,
    }
  else
    nodes[#nodes + 1] = {
      type = "text",
      x = 50,
      y = 15,
      face = 25,
      size = 6,
      text = truncate(ge.role_label or "", 18),
      level = 10,
    }
  end
  nodes[#nodes + 1] = { type = "rect", x = 50, y = 17, w = 76, h = 1, level = 2 }

  if ge.na then
    nodes[#nodes + 1] = { type = "text", x = 88, y = 33, face = 25, size = 6, align = "center", text = "NOT USED IN", level = 8 }
    nodes[#nodes + 1] = { type = "text", x = 88, y = 42, face = 25, size = 6, align = "center", text = truncate(ge.machine_label or "", 14), level = 15 }
    nodes[#nodes + 1] = { type = "text", x = 88, y = 55, face = 25, size = 6, align = "center", text = "E2: MACHINE", level = 5 }
    return
  end

  nodes[#nodes + 1] = {
    type = "text",
    x = 50,
    y = 25,
    face = 25,
    size = 6,
    text = truncate(ge.role_label or "", 10),
    level = 10,
  }
  nodes[#nodes + 1] = {
    type = "text",
    x = 125,
    y = 25,
    face = 25,
    size = 6,
    align = "right",
    text = truncate(tostring(ge.value_text or ""), 10),
    level = 15,
  }

  if ge.is_list then
    local items = ge.items or {}
    local total = #items
    local cursor = clamp_int(ge.cursor or 1, 1, math.max(1, total))
    local visible = 3
    local first_row = 1
    if cursor > 2 and total > visible then
      first_row = math.min(cursor - 1, total - visible + 1)
    end
    first_row = math.max(1, first_row)
    local last_row = math.min(total, first_row + visible - 1)
    for idx = first_row, last_row do
      local row_i = idx - first_row
      local y = 29 + (row_i * 10)
      local is_cur = (idx == cursor)
      if is_cur then
        nodes[#nodes + 1] = { type = "rect", x = 50, y = y, w = 74, h = 9, level = 3 }
      end
      nodes[#nodes + 1] = {
        type = "text",
        x = 52,
        y = y + 6,
        face = 25,
        size = 6,
        text = truncate(items[idx] or "", 16),
        level = is_cur and 15 or 6,
      }
    end
    if total > visible then
      local track_h = 29
      local thumb_h = math.max(5, math.floor(track_h * (visible / total) + 0.5))
      local travel = math.max(0, track_h - thumb_h)
      local thumb_y = 29 + math.floor(travel * ((first_row - 1) / math.max(1, total - visible)) + 0.5)
      nodes[#nodes + 1] = { type = "rect", x = 126, y = 29, w = 1, h = track_h, level = 1 }
      nodes[#nodes + 1] = { type = "rect", x = 126, y = thumb_y, w = 1, h = thumb_h, level = 9 }
    end
  else
    local bar_x, bar_y, bar_w, bar_h = 52, 32, 72, 7
    nodes[#nodes + 1] = { type = "rect", x = bar_x, y = bar_y, w = bar_w, h = bar_h, level = 2 }
    local pct = math.max(0, math.min(1, ge.norm or 0))
    local inner_w = bar_w - 2
    if ge.center_norm ~= nil then
      local cx = bar_x + 1 + clamp_int(math.floor(inner_w * ge.center_norm + 0.5), 0, inner_w - 1)
      nodes[#nodes + 1] = { type = "rect", x = cx, y = bar_y - 1, w = 1, h = bar_h + 2, level = 5 }
    end
    local fill_w = math.floor(inner_w * pct + 0.5)
    if fill_w > 0 then
      nodes[#nodes + 1] = { type = "rect", x = bar_x + 1, y = bar_y + 1, w = fill_w, h = bar_h - 2, level = 11 }
    end
    local cap_x = bar_x + 1 + math.max(0, math.min(inner_w - 2, fill_w - 1))
    nodes[#nodes + 1] = { type = "rect", x = cap_x, y = bar_y - 1, w = 2, h = bar_h + 2, level = 15 }
    nodes[#nodes + 1] = { type = "text", x = 52, y = 47, face = 25, size = 6, text = tostring(ge.min_text or ge.min or 0), level = 6 }
    nodes[#nodes + 1] = { type = "text", x = 123, y = 47, face = 25, size = 6, align = "right", text = tostring(ge.max_text or ge.max or 127), level = 6 }
    nodes[#nodes + 1] = { type = "text", x = 52, y = 57, face = 25, size = 6, text = "RAW CC: " .. tostring(ge.raw_value or 0), level = 5 }
  end
end

local function render_inspector_main(nodes, ci, empty_title, empty_hint_k3, edit_overlay, guided_editor)
  if not ci or ci.count == 0 then
    nodes[#nodes + 1] = { type = "text", x = 88, y = 26, face = 25, size = 6, align = "center", text = empty_title, level = 6 }
    nodes[#nodes + 1] = { type = "text", x = 88, y = 37, face = 25, size = 6, align = "center", text = empty_hint_k3, level = 4 }
    nodes[#nodes + 1] = { type = "text", x = 88, y = 45, face = 25, size = 6, align = "center", text = "HOLD2 LEARN", level = 4 }
    return
  end

  if guided_editor then
    render_guided_overlay(nodes, guided_editor)
    return
  end

  if edit_overlay then
    if edit_overlay.kind == "slider" then
      render_slider_overlay(nodes, edit_overlay)
    else
      render_list_overlay(nodes, edit_overlay)
    end
    return
  end

  local tab = ci.tab or 1
  local muted = (ci.enabled == false)

  -- Sub-tab strip (PRV | SRC | DST) at y=8..14
  local tab_labels = { "PRV", "SRC", "DST" }
  local tab_x = { 49, 75, 101 }
  for ti = 1, 3 do
    local is_sel = (tab == ti)
    local x = tab_x[ti]
    nodes[#nodes + 1] = { type = "rect", x = x, y = 8, w = 25, h = 7, level = is_sel and 12 or 2 }
    nodes[#nodes + 1] = { type = "text", x = x + 12, y = 14, face = 25, size = 6, align = "center", text = tab_labels[ti], level = is_sel and 0 or 7 }
  end

  if tab == 1 then
    -- PRV: compact overview card
    local sum_lvl = muted and 4 or 12
    nodes[#nodes + 1] = { type = "text", x = 50, y = 22, face = 25, size = 6, text = truncate(ci.src_summary or "---", 18), level = sum_lvl }
    if ci.snap_include then
      nodes[#nodes + 1] = { type = "text", x = 126, y = 22, face = 25, size = 6, align = "right", text = "SNP", level = 6 }
    end
    nodes[#nodes + 1] = { type = "rect", x = 50, y = 24, w = 76, h = 1, level = 2 }

    local items = ci.dst_items or {}
    local total = #items
    local visible = 3
    local cur = clamp_int(ci.dst_idx or 1, 1, math.max(1, total))
    local first = clamp_int(cur - 1, 1, math.max(1, total - visible + 1))
    local last = math.min(total, first + visible - 1)
    for idx = first, last do
      local row_i = idx - first
      local y = 27 + (row_i * 10)
      local it = items[idx]
      local is_cur = (idx == cur)
      if is_cur then
        nodes[#nodes + 1] = { type = "rect", x = 49, y = y, w = 78, h = 9, level = 2 }
      end
      local left_s = string.format("D%d %s", it.idx or idx, it.summary or (it.trk .. " " .. it.par))
      local right_s = (it.now and it.now ~= "--") and (it.mode .. " " .. it.now) or it.mode
      nodes[#nodes + 1] = { type = "text", x = 51, y = y + 6, face = 25, size = 6, text = truncate(left_s, 13), level = is_cur and (muted and 6 or 14) or (muted and 4 or 8) }
      nodes[#nodes + 1] = { type = "text", x = 125, y = y + 6, face = 25, size = 6, align = "right", text = right_s, level = is_cur and 10 or 5 }
    end
    nodes[#nodes + 1] = { type = "text", x = 50, y = 62, face = 25, size = 6, text = "E1:MAP K2/3:TAB H2:LRN", level = 4 }
  elseif tab == 2 then
    -- SRC: full-screen VALUE + GATE (CTRL) or DT2 SRC (FDBK)
    local has_gate = (ci.gate_cells ~= nil)
    local src_active = (ci.param <= 4) or (ci.learn_side == "src")
    local src_bg = (ci.learn_side == "src") and 15 or (src_active and 11 or 2)
    local src_fg = (src_active or ci.learn_side == "src") and 0 or 6
    nodes[#nodes + 1] = { type = "rect", x = 49, y = 17, w = 7, h = 19, level = src_bg }
    nodes[#nodes + 1] = { type = "text_rot90", x = 50, y = 33, text = "SRC", level = src_fg }
    render_ctrl_cells(nodes, ci.src_cells, 59, 23, 30, src_active, ci.param, muted)

    if has_gate then
      local gate_active = (ci.param >= 5) or (ci.learn_side == "gate")
      local gate_bg = (ci.learn_side == "gate") and 15 or (gate_active and 11 or 2)
      local gate_fg = (gate_active or ci.learn_side == "gate") and 0 or 6
      nodes[#nodes + 1] = { type = "rect", x = 49, y = 39, w = 7, h = 19, level = gate_bg }
      nodes[#nodes + 1] = { type = "text_rot90", x = 50, y = 55, text = "GAT", level = gate_fg }
      render_ctrl_cells(nodes, ci.gate_cells, 59, 45, 52, gate_active, math.max(1, ci.param - 4), muted)
    end
  else
    -- DST: vertical list of all destinations, active one expanded
    local items = ci.dst_items or {}
    local total = #items
    local cur = clamp_int(ci.dst_idx or 1, 1, math.max(1, total))
    local has_prev = (cur > 1)
    local has_next = (cur < total)
    local cur_y = has_prev and 26 or 17

    if has_prev then
      local pi = items[cur - 1]
      nodes[#nodes + 1] = { type = "rect", x = 49, y = 17, w = 78, h = 8, level = 1 }
      nodes[#nodes + 1] = { type = "text", x = 51, y = 23, face = 25, size = 6, text = truncate(string.format("D%d %s %s", pi.idx, pi.trk, pi.par), 16), level = 6 }
      nodes[#nodes + 1] = { type = "text", x = 125, y = 23, face = 25, size = 6, align = "right", text = pi.mode, level = 5 }
    end

    local dst_badge = total > 1 and ("D" .. tostring(cur)) or "DEST"
    local dst_bg = (ci.learn_side == "dst") and 15 or 11
    nodes[#nodes + 1] = { type = "rect", x = 49, y = cur_y, w = 7, h = 28, level = dst_bg }
    nodes[#nodes + 1] = { type = "text_rot90", x = 50, y = cur_y + 23, text = dst_badge, level = 0 }
    render_ctrl_cells(nodes, ci.dst_cells, 59, cur_y + 5, cur_y + 12, true, ci.param, muted)

    if has_next then
      local ni = items[cur + 1]
      local ny = cur_y + 29
      nodes[#nodes + 1] = { type = "rect", x = 49, y = ny, w = 78, h = 8, level = 1 }
      nodes[#nodes + 1] = { type = "text", x = 51, y = ny + 6, face = 25, size = 6, text = truncate(string.format("D%d %s %s", ni.idx, ni.trk, ni.par), 16), level = 6 }
      nodes[#nodes + 1] = { type = "text", x = 125, y = ny + 6, face = 25, size = 6, align = "right", text = ni.mode, level = 5 }
    end
  end
end

local function render_settings_overlay(nodes, ov)
  nodes[#nodes + 1] = { type = "rect", x = 0, y = 0, w = 128, h = 64, level = 0 }
  -- White header bar (y=0..6)
  nodes[#nodes + 1] = { type = "rect", x = 0, y = 0, w = 128, h = 7, level = 15 }
  local stng_title = ov.version and ("SETTINGS v" .. tostring(ov.version)) or "SETTINGS"
  nodes[#nodes + 1] = { type = "text", x = 2, y = 6, face = 25, size = 6, text = stng_title, level = 0 }
  nodes[#nodes + 1] = {
    type = "text",
    x = 126,
    y = 6,
    face = 25,
    size = 6,
    align = "right",
    text = ov.reading and "READ 0x54" or "K2:ESC K3:GET",
    level = 0,
  }

  -- Top row: 5 editable settings in a row (PC, SYNC, BOOT, REL, TRK)
  local col_x = { 2, 27, 52, 77, 102 }
  local cols = ov.cols or {}
  for i = 1, 5 do
    local c = cols[i]
    if c then
      local x = col_x[i]
      local sel = (ov.col == i)
      nodes[#nodes + 1] = { type = "rect", x = x, y = 9, w = 24, h = 13, level = sel and 12 or 2 }
      nodes[#nodes + 1] = { type = "text", x = x + 12, y = 14, face = 25, size = 6, align = "center", text = c.key, level = sel and 1 or 6 }
      nodes[#nodes + 1] = { type = "text", x = x + 12, y = 20, face = 25, size = 6, align = "center", text = c.val, level = sel and 0 or 12 }
    end
  end

  nodes[#nodes + 1] = { type = "rect", x = 2, y = 24, w = 124, h = 1, level = 2 }

  -- Live DT2 MIDI channels read from 0x54
  local pc = ov.mcfg and ov.mcfg.port_config or nil
  local auto_s = (ov.auto_channel and ov.auto_channel > 0) and string.format("%02d", ov.auto_channel) or "--"
  local fx_s = (ov.fx_channel and ov.fx_channel > 0) and string.format("%02d", ov.fx_channel) or "--"
  local out_ch_s = (pc and pc.output_ch) and string.upper(pc.output_ch) or "--"
  local usb_s = "--"
  if pc and pc.output_to then
    usb_s = (pc.output_to == "usb" or pc.output_to == "midi+usb") and "USB" or "NOUSB"
  end
  nodes[#nodes + 1] = {
    type = "text",
    x = 2,
    y = 31,
    face = 25,
    size = 6,
    text = string.format("AU:%s FX:%s OUT:%s IO:%s", auto_s, fx_s, out_ch_s, usb_s),
    level = 10,
  }

  local tc = ov.track_channels or {}
  local has_live_cfg = (ov.mcfg ~= nil)
  local r1, r2 = {}, {}
  for t = 1, 8 do
    local ch = has_live_cfg and (tc[t] or t) or 0
    r1[t] = ch > 0 and string.format("%02d", ch) or "--"
  end
  for t = 9, 16 do
    local ch = has_live_cfg and (tc[t] or t) or 0
    r2[t - 8] = ch > 0 and string.format("%02d", ch) or "--"
  end
  local ch_lvl = has_live_cfg and 7 or 3
  nodes[#nodes + 1] = { type = "text", x = 2, y = 38, face = 25, size = 6, text = "1-8 :" .. table.concat(r1, " "), level = ch_lvl }
  nodes[#nodes + 1] = { type = "text", x = 2, y = 45, face = 25, size = 6, text = "9-16:" .. table.concat(r2, " "), level = ch_lvl }

  nodes[#nodes + 1] = { type = "rect", x = 2, y = 48, w = 124, h = 1, level = 2 }

  -- Diagnostics status bar
  local diag = ov.diag or {}
  if ov.reading and not diag.ready then
    nodes[#nodes + 1] = { type = "text", x = 2, y = 58, face = 25, size = 6, text = "READING DT2 0x54...", level = 8 }
  elseif not diag.ready and not diag.error and diag.connected ~= false then
    nodes[#nodes + 1] = { type = "text", x = 2, y = 58, face = 25, size = 6, text = "DT2 0x54 NOT READ (K3 GET)", level = 8 }
  elseif diag.ready and diag.ok then
    nodes[#nodes + 1] = { type = "text", x = 2, y = 58, face = 25, size = 6, text = "DT2 MIDI OK (ENC/TRG/MT/USB)", level = 10 }
  else
    nodes[#nodes + 1] = { type = "rect", x = 1, y = 49, w = 126, h = 1, level = 15 }
    nodes[#nodes + 1] = { type = "rect", x = 1, y = 63, w = 126, h = 1, level = 15 }
    nodes[#nodes + 1] = { type = "rect", x = 1, y = 49, w = 1, h = 15, level = 15 }
    nodes[#nodes + 1] = { type = "rect", x = 126, y = 49, w = 1, h = 15, level = 15 }
    local issues = diag.issues or {}
    local line1 = "! " .. (issues[1] or "")
    local i = 2
    while issues[i] and (#line1 + 1 + #issues[i]) <= 30 do
      line1 = line1 .. " " .. issues[i]
      i = i + 1
    end
    local line2 = ""
    while issues[i] and (#line2 + #issues[i] + 1) <= 27 do
      line2 = (line2 == "") and issues[i] or (line2 .. " " .. issues[i])
      i = i + 1
    end
    local rem = #issues - i + 1
    if rem > 0 and line2 ~= "" then
      line2 = line2 .. " +" .. rem
    end
    nodes[#nodes + 1] = { type = "text", x = 3, y = (line2 == "") and 58 or 55, face = 25, size = 6, text = truncate(line1, 30), level = 15 }
    if line2 ~= "" then
      nodes[#nodes + 1] = { type = "text", x = 3, y = 61, face = 25, size = 6, text = truncate(line2, 30), level = 13 }
    end
  end
end

function M.view(snap)
  local nodes = {}
  local sec = snap.section or {}
  if sec.id == "LIVE" then
    -- Draw LIVE body first so header (y=0..6) and 1px gap (y=7) naturally mask entering top bars
    render_live_lstsnc(nodes, snap)
    nodes[#nodes + 1] = { type = "rect", x = M.MAIN_X, y = 7, w = M.MAIN_W, h = 1, level = 0 }
    render_sidebar_header(nodes, snap.sections or {}, snap.page_accum or 0, snap.page_threshold)
    render_main_header(nodes, snap.header or {}, sec, snap.confirm)
    render_sidebar_controls(nodes, snap.controls or {})
    render_dotted_divider(nodes)
  else
    render_sidebar_header(nodes, snap.sections or {}, snap.page_accum or 0, snap.page_threshold)
    render_main_header(nodes, snap.header or {}, sec, snap.confirm, snap.guided_editor)
    render_sidebar_controls(nodes, snap.controls or {})
    render_dotted_divider(nodes)
    if sec.id == "PRFL" then
      render_list_main(nodes, snap)
    elseif sec.id == "CTRL" then
      local ci = (snap.main and snap.main.ctrl) or (snap.header and snap.header.ctrl_info)
      render_inspector_main(nodes, ci, "NO MAPPINGS", "HOLD3 +NEW", snap.edit_overlay, snap.guided_editor)
    elseif sec.id == "FDBK" then
      local fi = (snap.main and snap.main.fdbk) or (snap.header and snap.header.fdbk_info)
      render_inspector_main(nodes, fi, "NO RULES", "HOLD3 +NEW", snap.edit_overlay, snap.guided_editor)
    end
  end

  if snap.settings_overlay then
    render_settings_overlay(nodes, snap.settings_overlay)
  end

  if snap.syncing then
    nodes[#nodes + 1] = {
      type = "sync_overlay",
      x = 0,
      y = 0,
      w = 128,
      h = 64,
      phase = snap.sync_phase or 0,
      status = snap.sync_status,
    }
  end
  return nodes
end

return M
