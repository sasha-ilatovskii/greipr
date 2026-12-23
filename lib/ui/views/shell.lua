-- Declarative OLED UI view for greipr (Portrait v3: 64x128 px, zero sidebar).
-- Pure function `M.view(snap) -> list of render nodes` consumed by `lib/ui/renderer.lua`.

local M = {}

local W = 64
local H = 128
local FONT_FACE = 25 -- bmp/tom-thumb (3x5 bitmap pixel font)
local FONT_SIZE = 6
local LIST_INSET = 5 -- vertical space for scroll arrows inside list dividers

local function trunc(str, max_chars)
  -- Strip non-ASCII bytes so Cairo never receives truncated multibyte UTF-8 (which poisons cairo_t!)
  str = tostring(str or ""):gsub("[^\32-\126]", "")
  if #str <= max_chars then return str end
  return string.sub(str, 1, max_chars)
end

local function push(nodes, node)
  nodes[#nodes + 1] = node
end

local function txt(nodes, x, y, str, level, align, size)
  push(nodes, {
    type = "text",
    x = x,
    y = y,
    text = tostring(str or ""),
    level = level or 15,
    face = FONT_FACE,
    size = size or FONT_SIZE,
    align = align,
  })
end

local function rect(nodes, x, y, w, h, level, fill)
  push(nodes, {
    type = "rect",
    x = x,
    y = y,
    w = w,
    h = h,
    level = level or 15,
    fill = fill ~= false,
  })
end

local function frame(nodes, x, y, w, h, level)
  push(nodes, {
    type = "frame",
    x = x,
    y = y,
    w = w,
    h = h,
    level = level or 15,
  })
end

local function hline(nodes, y, level)
  rect(nodes, 0, y, W, 1, level or 2)
end

local function render_list_arrows(nodes, top, height, has_above, has_below, level)
  if has_above then
    local y = top - 4
    rect(nodes, 2, y, 2, 1, level)
    rect(nodes, 1, y + 1, 4, 1, level)
    rect(nodes, 0, y + 2, 6, 1, level)
  end
  if has_below then
    local y = top + height + 1
    rect(nodes, 0, y, 6, 1, level)
    rect(nodes, 1, y + 1, 4, 1, level)
    rect(nodes, 2, y + 2, 2, 1, level)
  end
end

-- Renders a unipolar or center-out bipolar horizontal bar.
local function render_bar(nodes, x, y, w, h, norm, opts)
  local bg = (opts and opts.bg) or 2
  local fg = (opts and opts.fg) or 14
  local n = math.max(0, math.min(1, tonumber(norm) or 0))
  rect(nodes, x, y, w, h, bg)

  if opts and opts.center_norm ~= nil then
    local cn = math.max(0, math.min(1, tonumber(opts.center_norm) or 0.5))
    local cx = x + math.floor(cn * (w - 1) + 0.5)
    local vx = x + math.floor(n * (w - 1) + 0.5)
    local lo = math.min(cx, vx)
    local hi = math.max(cx, vx)
    rect(nodes, lo, y, math.max(1, hi - lo + 1), h, fg)
    rect(nodes, cx, y, 1, h, (opts.center_level or 15))
  elseif opts == nil or opts.has_value ~= false then
    local fw = math.floor(n * w + 0.5)
    if fw > 0 then
      rect(nodes, x, y, fw, h, fg)
    end
  end

  if opts and opts.pickup_norm ~= nil then
    local pn = math.max(0, math.min(1, tonumber(opts.pickup_norm) or 0))
    local px = x + math.floor(pn * (w - 1) + 0.5)
    rect(nodes, px, y - 1, 1, h + 2, 15)
  end
end

-- Shared Top Chrome (y = 0..8): active section name + compact section initials + ARMD/SAFE.
local function render_top_chrome(nodes, snap)
  local hdr = snap.header or {}
  local secs = snap.sections or {}

  -- Tom Thumb glyphs are 3px wide with 1px between glyphs.
  -- Use 4px gaps next to the active label only between section labels.
  local x = (secs[1] and secs[1].active) and 0 or 1
  local active_lvl = snap.shift and 15 or 3
  local inactive_lvl = snap.shift and 9 or 1
  for i, s in ipairs(secs) do
    local label = s.active and trunc(string.upper(s.id or s.title or s.short), 4) or s.short
    label = tostring(label or "")
    txt(nodes, x, 6, label, s.active and active_lvl or inactive_lvl, "left")
    local next_section = secs[i + 1]
    if next_section then
      local gap = (s.active or next_section.active) and 4 or 1
      x = x + math.max(0, #label * 4 - 1) + gap
    end
  end

  -- Both states are four glyphs wide and share the same right-aligned anchor,
  -- so toggling ARMD/SAFE cannot move the indicator.
  local armed = hdr.armed == true
  txt(nodes, 63, 6, armed and "ARMD" or "SAFE",
    armed and (snap.shift and 9 or 2) or 15, "right")

  -- Divider at y = 8; weighted page-scroll progress draws directly along this line
  hline(nodes, 8, snap.shift and 4 or 1)
  local pacc = snap.page_accum or 0
  local pthr = math.max(1, snap.page_threshold or 6)
  if pacc ~= 0 then
    local ratio = math.min(1, math.abs(pacc) / pthr)
    local pw = math.max(2, math.floor(ratio * W + 0.5))
    local px = (pacc > 0) and 0 or (W - pw)
    rect(nodes, px, 8, pw, 1, 15)
  end
end

-- Sub-header (y = 10..18): shows transient Toast if active, else left/right labels.
local function render_subheader(nodes, snap, left_str, right_str, left_lvl, right_lvl)
  if snap.toast and snap.toast ~= "" then
    rect(nodes, 1, 10, W - 2, 9, 15)
    txt(nodes, 32, 17, trunc(string.upper(snap.toast), 12), 0, "center")
    return
  end
  if left_str and left_str ~= "" then
    txt(nodes, 2, 17, trunc(left_str, 12), left_lvl or 11, "left")
  end
  if right_str and right_str ~= "" then
    txt(nodes, 62, 17, trunc(right_str, 6), right_lvl or 6, "right")
  end
end

-- Live 33px Footer (y = 94..127) inside CTRL / FDBK Detail screens.
local function render_detail_footer(nodes, footer, is_draft)
  hline(nodes, 94, 3)
  if not footer then return end

  txt(nodes, 2, 103, trunc(string.upper(footer.title or ""), 12), 13, "left")

  if footer.kind == "slider" then
    frame(nodes, 2, 106, W - 4, 7, 5)
    render_bar(nodes, 4, 108, W - 8, 3, footer.norm or 0, {
      bg = 1,
      fg = 15,
      center_norm = footer.center_norm,
      center_level = 8,
    })
    txt(nodes, 2, 122, trunc(footer.min_text or "0", 4), 5, "left")
    txt(nodes, 32, 122, trunc(footer.value_text or "", 7), 15, "center")
    txt(nodes, 62, 122, trunc(footer.max_text or "127", 4), 5, "right")
  elseif footer.kind == "options" and footer.items and #footer.items > 0 then
    local items = footer.items
    local cur = math.max(1, math.min(#items, footer.cursor or 1))
    local max_vis = math.min(3, #items)
    local start_i = math.max(1, math.min(cur - 1, #items - max_vis + 1))
    local slot_w = math.floor((W - 4) / max_vis)
    for k = 0, max_vis - 1 do
      local idx = start_i + k
      local lbl = trunc(string.upper(tostring(items[idx] or "")), 4)
      local sx = 2 + k * slot_w
      if idx == cur then
        rect(nodes, sx, 108, slot_w - 1, 10, 15)
        txt(nodes, sx + math.floor((slot_w - 1) / 2), 116, lbl, 0, "center")
      else
        frame(nodes, sx, 108, slot_w - 1, 10, 3)
        txt(nodes, sx + math.floor((slot_w - 1) / 2), 116, lbl, 7, "center")
      end
    end
    -- Subtle scroll indicator dots when more options exist
    if start_i > 1 then rect(nodes, 1, 112, 1, 2, 10) end
    if start_i + max_vis - 1 < #items then rect(nodes, 62, 112, 1, 2, 10) end
    local hint = is_draft and "K1+K3:SAVE" or "E3:SELECT"
    txt(nodes, 32, 126, hint, is_draft and 12 or 4, "center")
  elseif footer.kind == "hub" then
    txt(nodes, 2, 114, trunc(string.upper(footer.sub or ""), 12), 10, "left")
    local hint = is_draft and "K1+K3:SAVE" or "E2:TILE K3:GO"
    txt(nodes, 2, 125, hint, is_draft and 12 or 5, "left")
  else
    txt(nodes, 2, 114, trunc(string.upper(footer.sub or ""), 12), 7, "left")
    if is_draft then
      txt(nodes, 2, 125, "K1+K3:SAVE", 12, "left")
    end
  end
end

-- Renders a compact borderless 2x2 Quad + Center Hub inside [y_top..y_bot].
-- Zero boxes, zero backgrounds, zero hatching — pure brightness-only hierarchy.
local function render_quad(nodes, cells, focus_param, hub_opts, layout)
  local shift = (layout and layout.shift == true)
  local y_top = (layout and layout.y_top) or 23
  local y_bot = (layout and layout.y_bot) or 62
  local compact = (y_bot - y_top) <= 46
  local cy = math.floor((y_top + y_bot) / 2)
  local coords
  if compact then
    coords = {
      { align = "left",  tx = 2,  ky = y_top + 5,  vy = y_top + 12 }, -- 1: TL
      { align = "right", tx = 62, ky = y_top + 5,  vy = y_top + 12 }, -- 2: TR
      { align = "left",  tx = 2,  ky = y_bot - 10, vy = y_bot - 3 },  -- 3: BL
      { align = "right", tx = 62, ky = y_bot - 10, vy = y_bot - 3 },  -- 4: BR
    }
  else
    coords = {
      { align = "left",  tx = 3,  ky = y_top + 10, vy = y_top + 19 },
      { align = "right", tx = 61, ky = y_top + 10, vy = y_top + 19 },
      { align = "left",  tx = 3,  ky = y_bot - 14, vy = y_bot - 5 },
      { align = "right", tx = 61, ky = y_bot - 14, vy = y_bot - 5 },
    }
  end

  for i = 1, 4 do
    local c = cells and cells[i] or { key = "-", val = "-", readonly = true }
    local g = coords[i]
    local focused = (focus_param == i)
    local ro = (c.readonly == true)
    local key_lvl, val_lvl
    if shift then
      key_lvl = ro and 1 or (focused and 4 or 1)
      val_lvl = ro and 1 or (focused and 6 or 2)
    elseif ro then
      key_lvl = focused and 4 or 1
      val_lvl = focused and 5 or 2
    elseif focused then
      key_lvl = 9
      val_lvl = 15
    else
      key_lvl = 3
      val_lvl = 6
    end
    txt(nodes, g.tx, g.ky, trunc(c.key or "-", 4), key_lvl, g.align)
    txt(nodes, g.tx, g.vy, trunc(c.val or "-", 4), val_lvl, g.align)
  end

  local hub_focused = (focus_param == 5)
  local learning = (hub_opts and hub_opts.learning == true)

  if hub_opts and hub_opts.curve_info then
    local ci = hub_opts.curve_info
    local cw = compact and 16 or 24
    local ch = compact and 9 or 18
    local cx0 = 32 - math.floor(cw / 2)
    local cy0 = cy - math.floor(ch / 2)
    push(nodes, {
      type = "curve_plot",
      x = cx0,
      y = cy0,
      w = cw,
      h = ch,
      domain_min = ci.domain_min,
      domain_max = ci.domain_max,
      min = ci.min,
      max = ci.max,
      curve = ci.curve,
      range_rel = ci.range_rel,
      single_val = ci.single_val,
      live_norm = ci.live_norm,
      dimmed = ci.dimmed,
      line_level = shift and 3 or (hub_focused and 15 or 7),
    })
    if ci.range_rel then
      rect(nodes, cx0 + cw + 2, cy0, 2, 2, shift and 3 or 15)
    elseif not compact and hub_focused then
      txt(nodes, 32, cy0 + ch + 7, "ABS", shift and 2 or 13, "center")
    end
  elseif hub_opts and hub_opts.led_info then
    local li = hub_opts.led_info
    local lvl = shift and 2 or (hub_focused and 15 or 6)
    if compact then
      txt(nodes, 32, cy - 1, "PSH", lvl, "center")
      render_bar(nodes, 24, cy, 16, 2, li.out_norm or 0, { bg = 2, fg = lvl })
    else
      txt(nodes, 32, cy - 1, "PUSH", lvl, "center")
      render_bar(nodes, 20, cy + 3, 24, 3, li.out_norm or 0, { bg = 2, fg = lvl })
    end
  else
    local lbl = (hub_opts and hub_opts.text) or "LRN"
    if learning then
      rect(nodes, 18, cy - 5, 28, 9, 15)
      txt(nodes, 32, cy + 2, trunc(lbl, 5), 0, "center")
    else
      local lvl = shift and 2 or (hub_focused and 15 or 5)
      txt(nodes, 32, cy + 2, trunc(lbl, 5), lvl, "center")
    end
  end
end

--------------------------------------------------------------------------------
-- Screen 1: PRFL (Profiles)
--------------------------------------------------------------------------------

local function render_prfl(nodes, snap)
  local main = snap.main or {}
  local hdr = snap.header or {}
  local items = main.items or {}
  local cursor = main.cursor or 1
  local shift = (snap.shift == true)
  local list_top, list_bottom = 22, 108 -- divider rows

  -- Active profile header (2 tight lines: exact 1px below divider y=8, 1px gap, 1px above divider y=22;
  -- Cairo 04B_03 size 8 draws 5px glyphs on [y-5 .. y-1], so baselines 15 & 21 occupy 10..14 & 16..20)
  local act_lbl_lvl = shift and 10 or 1
  local act_name_lvl = shift and (hdr.active_profile and 15 or 6) or (hdr.active_profile and 2 or 1)
  local cur_name = hdr.active_profile and string.upper(hdr.active_profile) or "NONE"
  local other_cnt = main.other_count or math.max(0, #items - 1)
  txt(nodes, 0, 15, hdr.dirty and "ACTIVE*" or "ACTIVE", act_lbl_lvl, "left")
  txt(nodes, W - 1, 15, string.format("%02dTOTAL", other_cnt), 7, "right")
  txt(nodes, 0, 21, trunc(cur_name, 12), act_name_lvl, "left")
  hline(nodes, list_top, shift and 8 or 1)

  -- Keep the first visible row at the top even when the list is short.
  local visible_rows = math.min(11, #items)
  local glyph_height, row_pitch = 5, 7
  local list_height = math.max(0, glyph_height + (visible_rows - 1) * row_pitch)
  local first_row_top = list_top + 1 + LIST_INSET
  local start_i = math.max(1, math.min(cursor - 5, #items - visible_rows + 1))
  for row = 0, visible_rows - 1 do
    local idx = start_i + row
    local item = items[idx]
    local baseline = first_row_top + glyph_height + row * row_pitch
    local sel = (idx == cursor)
    local lbl_lvl
    if shift then
      lbl_lvl = sel and 2 or 1
    else
      lbl_lvl = sel and 15 or ((item.kind == "new_profile") and 7 or 5)
    end
    local lbl = (item.kind == "new_profile") and "+PROFILE" or trunc(string.upper(item.label or ""), 12)
    txt(nodes, 0, baseline, lbl, lbl_lvl, "left")
  end
  render_list_arrows(nodes, first_row_top, list_height,
    start_i > 1, start_i + visible_rows - 1 < #items, shift and 2 or 8)

  -- 2-line bottom bar (y = 108..127)
  hline(nodes, list_bottom, 2)
  if hdr.action_bar then
    txt(nodes, 32, 117, trunc(hdr.action_bar.text, 12), 15, "center")
    render_bar(nodes, 2, 121, W - 4, 4, hdr.action_bar.progress or 0, { bg = 3, fg = 15 })
  elseif snap.toast and snap.toast ~= "" then
    rect(nodes, 1, 110, W - 2, 17, 15)
    local tl = snap.toast_lines
    if tl and (tl[1] ~= "" or tl[2] ~= "") then
      txt(nodes, 32, 117, trunc(string.upper(tl[1] or ""), 12), 0, "center")
      txt(nodes, 32, 125, trunc(string.upper(tl[2] or ""), 12), 0, "center")
    else
      local s = string.upper(snap.toast)
      if #s <= 12 then
        txt(nodes, 32, 121, trunc(s, 12), 0, "center")
      else
        txt(nodes, 32, 117, trunc(string.sub(s, 1, 12), 12), 0, "center")
        txt(nodes, 32, 125, trunc(string.sub(s, 13), 12), 0, "center")
      end
    end
  else
    if shift then
      txt(nodes, 2, 117, "H2:DUP", hdr.active_profile and 9 or 3, "left")
      txt(nodes, 2, 125, "H3:SAV", 13, "left")
    else
      local cur_item = items[cursor]
      if cur_item and cur_item.kind == "profile" then
        txt(nodes, 2, 117, "H2:DEL", 5, "left")
        txt(nodes, 2, 125, "H3:LOAD", 8, "left")
      else
        txt(nodes, 2, 117, "H3 CREATE", 8, "left")
        txt(nodes, 2, 125, "PROFILE", 8, "left")
      end
    end
  end
end

--------------------------------------------------------------------------------
-- Screen 2: CTRL (Depth 0 List, Bulk Watch, Depth 1 Detail)
--------------------------------------------------------------------------------

local function render_ctrl_bulk_watch(nodes, ctx)
  local list_top, list_bottom = 22, 108
  txt(nodes, 0, 15, "CHANGE DT2", 15, "left")
  txt(nodes, 0, 21, "PARAMETERS", 9, "left")
  hline(nodes, list_top, 1)

  local items = ctx.bulk_watch_items or {}
  local cursor = ctx.bulk_watch_cursor or 1
  local visible_rows = math.min(11, #items)
  local glyph_height, row_pitch = 5, 7
  local first_row_top = list_top + 1 + LIST_INSET
  local start_i = math.max(1, math.min(cursor - 5, #items - visible_rows + 1))
  for row = 0, visible_rows - 1 do
    local idx = start_i + row
    local baseline = first_row_top + glyph_height + row * row_pitch
    txt(nodes, 0, baseline, trunc(items[idx], 12), idx == cursor and 15 or 5, "left")
  end
  local list_height = math.max(0, glyph_height + (visible_rows - 1) * row_pitch)
  render_list_arrows(nodes, first_row_top, list_height,
    start_i > 1, start_i + visible_rows - 1 < #items, 8)

  hline(nodes, list_bottom, 2)
  txt(nodes, 0, 117, "K2: STOP", 11, "left")
end

local function ctrl_row_height(item)
  return item.kind == "map" and 11 or 5
end

local function render_ctrl_list(nodes, snap, ctx)
  local hdr = snap.header or {}
  local items = ctx.list_items or {}
  local cursor = math.max(1, math.min(ctx.list_cursor or 1, #items))
  local shift = (snap.shift == true)
  local list_top, list_bottom = 22, 108 -- divider rows

  local total, enabled = 0, 0
  for _, it in ipairs(items) do
    if it.kind == "map" then
      total = total + 1
      if it.enabled ~= false then enabled = enabled + 1 end
    end
  end
  local stats_lvl = shift and 2 or 7
  txt(nodes, 0, 15, string.format("%03d TOTAL", total), stats_lvl, "left")
  txt(nodes, 0, 21, string.format("%03d ENABLED", enabled), stats_lvl, "left")
  hline(nodes, list_top, 1)

  -- Single-line actions and two-line mappings share a scroll window.
  -- Leave 5px at each end for the scroll arrows and their clearance.
  local row_gap = 2
  local list_space = list_bottom - list_top - 1
  local budget = list_space - 2 * LIST_INSET
  local first_i, last_i = cursor, math.min(cursor, #items)
  local list_height = items[cursor] and ctrl_row_height(items[cursor]) or 0
  while first_i > 1 do
    local extra = row_gap + ctrl_row_height(items[first_i - 1])
    if list_height + extra > budget then break end
    list_height = list_height + extra
    first_i = first_i - 1
  end
  while last_i < #items do
    local extra = row_gap + ctrl_row_height(items[last_i + 1])
    if list_height + extra > budget then break end
    list_height = list_height + extra
    last_i = last_i + 1
  end

  local first_row_top = list_top + 1 + LIST_INSET
  local y = first_row_top
  for i = first_i, last_i do
    local it = items[i]
    local sel = (i == cursor)
    local l1 = shift and (sel and 2 or 1) or (sel and 15 or 5)
    if it.kind ~= "map" then
      txt(nodes, 0, y + 5, trunc(it.label, 12), l1, "left")
    else
      -- 1px gap within the pair, with a matching 3x11 ON/OFF bar.
      local l2 = shift and (sel and 2 or 1) or (sel and 13 or 4)
      if it.enabled ~= false then
        rect(nodes, 1, y, 3, 11, shift and 1 or (sel and 15 or 5))
      else
        frame(nodes, 1, y, 3, 11, shift and 1 or (sel and 6 or 2))
      end
      txt(nodes, 6, y + 5, trunc(it.src_short, 11), l1, "left")
      if it.has_gate then
        txt(nodes, 62, y + 5, "G", shift and 1 or (sel and 10 or 3), "right")
      end
      txt(nodes, 6, y + 11, trunc(it.dst_short, 12), l2, "left")
    end
    y = y + ctrl_row_height(it) + row_gap
  end
  render_list_arrows(nodes, first_row_top, list_height, first_i > 1, last_i < #items, shift and 2 or 8)

  -- 2-line bottom bar (y = 108..127), matching PRFL rhythm
  hline(nodes, list_bottom, 2)
  local cur_item = items[cursor]
  if hdr.action_bar then
    txt(nodes, 32, 117, trunc(hdr.action_bar.text, 12), 15, "center")
    render_bar(nodes, 2, 121, W - 4, 4, hdr.action_bar.progress or 0, { bg = 3, fg = 15 })
  elseif snap.toast and snap.toast ~= "" then
    rect(nodes, 1, 110, W - 2, 17, 15)
    local tl = snap.toast_lines
    if tl and (tl[1] ~= "" or tl[2] ~= "") then
      txt(nodes, 32, 117, trunc(string.upper(tl[1] or ""), 12), 0, "center")
      txt(nodes, 32, 125, trunc(string.upper(tl[2] or ""), 12), 0, "center")
    else
      local s = string.upper(snap.toast)
      if #s <= 12 then
        txt(nodes, 32, 121, trunc(s, 12), 0, "center")
      else
        txt(nodes, 32, 117, trunc(string.sub(s, 1, 12), 12), 0, "center")
        txt(nodes, 32, 125, trunc(string.sub(s, 13), 12), 0, "center")
      end
    end
  elseif shift then
    txt(nodes, 2, 117, "E1:SECTION", 9, "left")
  else
    if cur_item and cur_item.kind == "map" then
      txt(nodes, 2, 117, (cur_item.enabled == false) and "K2:ON" or "K2:OFF", 6, "left")
      txt(nodes, 62, 117, "K3:OPEN", 9, "right")
      txt(nodes, 2, 125, "H2:DEL", 5, "left")
    elseif cur_item then
      txt(nodes, 2, 117, "H3:CREATE", 9, "left")
    end
  end
end

local function render_ctrl_detail(nodes, snap, ctx)
  local shift = (snap.shift == true)
  local tab = ctx.tab or 1 -- 1=SRC (VAL+GAT), 2=TGT d/N (DEST+SHP), 3=TGT +NEW
  local param = ctx.param or 1

  -- Match the two-line headers in the profile and mapping lists.
  local tgt_y = 21
  local src_lvl = shift and (tab == 1 and 5 or 1) or (tab == 1 and 15 or 4)
  local tgt_lvl = shift and (tab ~= 1 and 5 or 1) or (tab ~= 1 and 15 or 4)
  local arrow_lvl = shift and 3 or 10
  local dst_idx = ctx.dst_idx or 1
  local dst_cnt = math.max(1, ctx.dst_count or 1)
  local tgt_suf = (tab == 3) and "NEW" or string.format("%d/%d", dst_idx, dst_cnt)
  txt(nodes, 0, 15, "SRC", src_lvl, "left")
  txt(nodes, 0, tgt_y, "TGT", tgt_lvl, "left")
  if tab == 3 or (tab == 2 and dst_idx > 1) then
    txt(nodes, 38, tgt_y, "<", arrow_lvl, "left")
  end
  txt(nodes, 50, tgt_y, tgt_suf, tgt_lvl, "center")
  if tab == 2 then
    txt(nodes, W - 1, tgt_y, ">", arrow_lvl, "right")
  end
  hline(nodes, 22, 1)

  local is_lrn_src = (ctx.learn_side == "src")
  local is_lrn_gate = (ctx.learn_side == "gate")
  local is_lrn_dst = (ctx.learn_side == "dst")

  if tab == 1 then
    if ctx.watch_screen then
      txt(nodes, 32, 53, "WATCH ONLY", shift and 3 or 15, "center")
      txt(nodes, 32, 69, "HOLD K2", shift and 2 or 7, "center")
      txt(nodes, 32, 78, "FOR MIDI SRC", shift and 1 or 5, "center")
    else
      -- Top Quad (y = 24..61): VALUE (params 1..4 + hub 5)
      local top_focus = (param <= 5) and param or 0
      render_quad(nodes, ctx.src_cells, top_focus, {
        learning = is_lrn_src,
        text = is_lrn_src and (ctx.learn_probing and "PRB" or "STP") or "LRN",
      }, { shift = shift, y_top = 24, y_bot = 61 })

      hline(nodes, 63, 1)

      -- Bottom Quad (y = 65..105): GATE (params 6..9 + hub 10)
      if ctx.is_watch then
        txt(nodes, 32, 86, "SET SRC 1ST", shift and 1 or 3, "center")
      else
        local bot_focus = (param >= 6) and (param - 5) or 0
        render_quad(nodes, ctx.gate_cells, bot_focus, {
          learning = is_lrn_gate,
          text = is_lrn_gate and (ctx.learn_probing and "PRB" or "STP") or "LRN",
        }, { shift = shift, y_top = 65, y_bot = 105 })
      end
    end

  elseif tab == 2 then
    -- Top Quad (y = 24..61): DEST (params 1..4 + hub 5)
    local dst4 = ctx.dst_cells and { ctx.dst_cells[1], ctx.dst_cells[2], ctx.dst_cells[3], ctx.dst_cells[4] } or {}
    local top_focus = (param <= 5) and param or 0
    render_quad(nodes, dst4, top_focus, {
      learning = is_lrn_dst,
      text = is_lrn_dst and "STP" or "LRN",
    }, { shift = shift, y_top = 24, y_bot = 61 })

    hline(nodes, 63, 1)

    -- Bottom Quad (y = 65..105): SHAPE (params 6..9 + hub 10 CurvePlot)
    local has_shp = false
    for i = 1, 4 do
      if ctx.shp_cells and ctx.shp_cells[i] and not ctx.shp_cells[i].readonly then
        has_shp = true
        break
      end
    end
    if ctx.is_watch and not has_shp then
      txt(nodes, 32, 86, "WATCH ONLY", shift and 1 or 3, "center")
    else
      local bot_focus = (param >= 6) and (param - 5) or 0
      render_quad(nodes, ctx.shp_cells, bot_focus, {
        curve_info = not ctx.nudge and ctx.curve_info or nil,
        text = ctx.nudge and (ctx.nudge_list and "LIST" or "RNG") or "",
      }, { shift = shift, y_top = 65, y_bot = 105 })
    end

  else
    -- Tab 3: TGT +NEW (add another destination)
    txt(nodes, 32, 56, "+ NEW", shift and 3 or 15, "center")
    txt(nodes, 32, 66, "TARGET", shift and 2 or 9, "center")
    txt(nodes, 32, 82, "K3 TO ADD", shift and 1 or 5, "center")
  end

  -- 2-line bottom control legend (y = 108..127)
  local hdr = snap.header or {}
  hline(nodes, 108, 2)
  if hdr.action_bar then
    txt(nodes, 32, 117, trunc(hdr.action_bar.text, 12), 15, "center")
    render_bar(nodes, 2, 121, W - 4, 4, hdr.action_bar.progress or 0, { bg = 3, fg = 15 })
  elseif snap.toast and snap.toast ~= "" then
    rect(nodes, 1, 110, W - 2, 17, 15)
    local tl = snap.toast_lines
    if tl and (tl[1] ~= "" or tl[2] ~= "") then
      txt(nodes, 32, 117, trunc(string.upper(tl[1] or ""), 12), 0, "center")
      txt(nodes, 32, 125, trunc(string.upper(tl[2] or ""), 12), 0, "center")
    else
      local s = string.upper(snap.toast)
      if #s <= 12 then
        txt(nodes, 32, 121, trunc(s, 12), 0, "center")
      else
        txt(nodes, 32, 117, trunc(string.sub(s, 1, 12), 12), 0, "center")
        txt(nodes, 32, 125, trunc(string.sub(s, 13), 12), 0, "center")
      end
    end
  elseif shift then
    if ctx.is_draft then
      txt(nodes, 2, 117, "K2:CANCEL", 9, "left")
      txt(nodes, 2, 125, "K3:SAVE*", 15, "left")
    else
      txt(nodes, 2, 117, ctx.enabled and "K2:OFF" or "K2:ON", 9, "left")
      if tab == 1 then
        txt(nodes, 62, 117, "K3:LRN", 9, "right")
        txt(nodes, 2, 125, "E2:WATCH", 8, "left")
      elseif tab == 2 then
        txt(nodes, 62, 117, (param == 10) and "K3:REL" or "K3:LRN", 9, "right")
        txt(nodes, 2, 125, "E1:SECTION", 7, "left")
      else
        txt(nodes, 2, 125, "E1:SECTION", 7, "left")
      end
    end
  else
    local shf_lvl = ctx.is_draft and 11 or 5
    if tab == 3 then
      txt(nodes, 1, 117, "E1:TABS", 5, "left")
      txt(nodes, 63, 117, "K3:ADD", 13, "right")
      txt(nodes, 63, 125, "H1:SHIFT", shf_lvl, "right")
    elseif tab == 1 and ctx.watch_screen then
      txt(nodes, 1, 117, "E1:TGT", 5, "left")
      txt(nodes, 1, 125, "H2:SRC", 8, "left")
      txt(nodes, 63, 125, "H1:SHIFT", shf_lvl, "right")
    else
      if param == 10 and ctx.nudge_release then
        txt(nodes, 1, 117, "E3:" .. ctx.nudge_release, 10, "left")
      else
        txt(nodes, 1, 117, "E2:PAR", 5, "left")
      end
      if param == 5 then
        local lrn_on = (tab == 1 and is_lrn_src) or (tab == 2 and is_lrn_dst)
        txt(nodes, 63, 117, lrn_on and "K3:STOP" or "K3:LRN", 11, "right")
      elseif param == 10 then
        if tab == 1 then
          txt(nodes, 63, 117, is_lrn_gate and "K3:STOP" or "K3:LRN", 11, "right")
        elseif ctx.nudge then
          txt(nodes, 63, 117, ctx.nudge_list and "K3:RNG" or "K3:LIST", 11, "right")
        else
          local rel = (ctx.curve_info and ctx.curve_info.range_rel) == true
          txt(nodes, 63, 117, rel and "K3:ABS" or "K3:REL", 11, "right")
        end
      elseif ctx.note_thru_focus then
        txt(nodes, 63, 117, ctx.note_thru_focus == "ON" and "K3:THRU-" or "K3:THRU+", 11, "right")
      elseif ctx.nudge_list and param == 7 then
        txt(nodes, 63, 117, "E3:STEP", 9, "right")
      else
        txt(nodes, 63, 117, "E3:VAL", 9, "right")
      end

      if tab == 1 then
        if param >= 6 and ctx.has_gate then
          txt(nodes, 1, 125, "H2:CLR", 5, "left")
        elseif not ctx.is_watch then
          txt(nodes, 1, 125, "H2:WTC", 5, "left")
        end
      elseif tab == 2 then
        txt(nodes, 1, 125, "H2:DEL", 5, "left")
      end
      txt(nodes, 63, 125, "H1:SHIFT", shf_lvl, "right")
    end
  end
end

local function render_ctrl(nodes, snap)
  local ctx = snap.main and snap.main.ctrl or {}
  if ctx.bulk_watch then
    render_ctrl_bulk_watch(nodes, ctx)
  elseif (ctx.depth or 0) == 0 then
    render_ctrl_list(nodes, snap, ctx)
  else
    render_ctrl_detail(nodes, snap, ctx)
  end
end

--------------------------------------------------------------------------------
-- Screen 3: FDBK (Depth 0 List, Depth 1 Detail)
--------------------------------------------------------------------------------

local function render_fdbk_list(nodes, snap, ctx)
  local hdr = snap.header or {}
  local items = ctx.list_items or {}
  local cursor = ctx.list_cursor or 1
  local shift = (snap.shift == true)

  -- Tight 2-line top action block (+ NEW, PUSH ALL) matching PRFL & CTRL pixel rhythm
  local vrows = {}
  local start_rule_i = 1
  if items[1] and items[2] and items[1].kind ~= "rule" and items[2].kind ~= "rule" then
    vrows[#vrows + 1] = { kind = "actions", top = items[1], top_idx = 1, bot = items[2], bot_idx = 2, h = 15 }
    start_rule_i = 3
  end
  for i = start_rule_i, #items do
    vrows[#vrows + 1] = { kind = "rule", item = items[i], idx = i, h = 13, ink_h = 11 }
  end

  local cur_v = 1
  for vi, vr in ipairs(vrows) do
    if (vr.kind == "actions" and (cursor == vr.top_idx or cursor == vr.bot_idx))
      or (vr.kind == "rule" and cursor == vr.idx) then
      cur_v = vi
      break
    end
  end

  local y_top, y_bot = 10, 107
  local budget = y_bot - y_top + 1
  local start_v = cur_v
  local used = vrows[cur_v] and (vrows[cur_v].ink_h or vrows[cur_v].h) or 0
  while start_v > 1 do
    local nh = vrows[start_v - 1].h
    if used + nh > budget - 13 then break end
    used = used + nh
    start_v = start_v - 1
  end
  local total_from = 0
  for vi = start_v, #vrows do
    total_from = total_from + ((vi == #vrows and vrows[vi].ink_h) or vrows[vi].h)
  end
  while start_v > 1 and (total_from + vrows[start_v - 1].h) <= budget do
    start_v = start_v - 1
    total_from = total_from + vrows[start_v].h
  end

  local y = y_top
  for vi = start_v, #vrows do
    local vr = vrows[vi]
    local ih = vr.ink_h or vr.h
    if y + ih > y_bot + 1 then break end
    if vr.kind == "actions" then
      local sel_t = (cursor == vr.top_idx)
      local sel_b = (cursor == vr.bot_idx)
      local lvl_t = shift and (sel_t and 2 or 1) or (sel_t and 15 or 5)
      local lvl_b = shift and (sel_b and 2 or 1) or (sel_b and 15 or 5)
      txt(nodes, 2, y + 5, trunc(vr.top.label or "+ NEW", 10), lvl_t, "left")
      txt(nodes, 2, y + 11, trunc(vr.bot.label or "PUSH ALL", 10), lvl_b, "left")
      hline(nodes, y + 12, 1)
    else
      local it = vr.item
      local sel = (vr.idx == cursor)
      local is_on = (it.enabled ~= false)
      -- Tight 2-line pair (1px intra-gap, 2px inter-gap) + flush 3x11 LED ON/OFF bar
      local l1 = shift and (sel and 2 or 1) or (sel and 15 or 5)
      local l2 = shift and (sel and 2 or 1) or (sel and 13 or 4)
      local led_lvl = shift and 1 or (sel and 15 or 5)
      if is_on then
        rect(nodes, 1, y, 3, 11, led_lvl)
      else
        frame(nodes, 1, y, 3, 11, shift and 1 or (sel and 6 or 2))
      end
      txt(nodes, 6, y + 5, trunc(it.src_short, 12), l1, "left")
      txt(nodes, 6, y + 11, trunc(it.dst_short, 12), l2, "left")
      if (it.dst_count or 1) <= 1 and it.mode then
        txt(nodes, 62, y + 11, trunc(it.mode, 3), shift and 1 or (sel and 9 or 3), "right")
      end
    end
    y = y + vr.h
  end

  -- 2-line bottom bar (y = 108..127), identical to CTRL Depth 0
  hline(nodes, 108, 2)
  local cur_item = items[cursor]
  local vis_rules = math.max(0, #items - (start_rule_i - 1))
  local rule_pos = (cur_item and cur_item.kind == "rule") and math.max(1, cursor - (start_rule_i - 1)) or 0
  if hdr.action_bar then
    txt(nodes, 32, 117, trunc(hdr.action_bar.text, 12), 15, "center")
    render_bar(nodes, 2, 121, W - 4, 4, hdr.action_bar.progress or 0, { bg = 3, fg = 15 })
  elseif snap.toast and snap.toast ~= "" then
    rect(nodes, 1, 110, W - 2, 17, 15)
    local tl = snap.toast_lines
    if tl and (tl[1] ~= "" or tl[2] ~= "") then
      txt(nodes, 32, 117, trunc(string.upper(tl[1] or ""), 12), 0, "center")
      txt(nodes, 32, 125, trunc(string.upper(tl[2] or ""), 12), 0, "center")
    else
      local s = string.upper(snap.toast)
      if #s <= 12 then
        txt(nodes, 32, 121, trunc(s, 12), 0, "center")
      else
        txt(nodes, 32, 117, trunc(string.sub(s, 1, 12), 12), 0, "center")
        txt(nodes, 32, 125, trunc(string.sub(s, 13), 12), 0, "center")
      end
    end
  elseif shift then
    txt(nodes, 2, 117, "E1:SECTION", 9, "left")
  else
    if cur_item and cur_item.kind == "rule" then
      txt(nodes, 2, 117, (cur_item.enabled == false) and "K2:ON" or "K2:OFF", 6, "left")
      txt(nodes, 62, 117, "K3:OPEN", 9, "right")
      txt(nodes, 2, 125, "H2:DEL", 5, "left")
    elseif cur_item and cur_item.kind == "push_all" then
      txt(nodes, 62, 117, "K3:PUSH", 9, "right")
    else
      txt(nodes, 62, 117, "K3:NEW", 9, "right")
    end
    txt(nodes, 62, 125, string.format("%d/%d", rule_pos, vis_rules), 7, "right")
  end
end

local function render_fdbk_detail(nodes, snap, ctx)
  local shift = (snap.shift == true)
  local tab = ctx.tab or 1 -- 1=SRC, 2=TGT d/N (MIDI OUT + SHAPE), 3=TGT NEW
  local param = ctx.param or 1

  -- Fixed 2-section top tab bar (y = 12..21)
  local src_lvl = shift and (tab == 1 and 5 or 1) or (tab == 1 and 15 or 4)
  local tgt_lvl = shift and (tab ~= 1 and 5 or 1) or (tab ~= 1 and 15 or 4)
  local arrow_lvl = shift and 3 or 10
  local dst_idx = ctx.dst_idx or 1
  local dst_cnt = math.max(1, ctx.dst_count or 1)
  local tgt_suf = (tab == 3) and "NEW" or string.format("%d/%d", dst_idx, dst_cnt)
  txt(nodes, 2, 17, "SRC", src_lvl, "left")
  txt(nodes, 22, 17, "TGT", tgt_lvl, "left")
  if tab == 3 or (tab == 2 and dst_idx > 1) then
    txt(nodes, 38, 17, "<", arrow_lvl, "left")
  end
  txt(nodes, 50, 17, tgt_suf, tgt_lvl, "center")
  if tab == 2 then
    txt(nodes, 62, 17, ">", arrow_lvl, "right")
  end
  hline(nodes, 20, 1)

  local is_lrn_src = (ctx.learn_side == "src")
  local is_lrn_dst = (ctx.learn_side == "dst")

  if tab == 1 then
    -- Spacious borderless quad for DT2/SYS Source (TRK / SEC / PAR / NOW + LRN hub)
    render_quad(nodes, ctx.src_cells, param, {
      learning = is_lrn_src,
      text = is_lrn_src and "STP" or "LRN",
    }, { shift = shift, y_top = 23, y_bot = 105 })

  elseif tab == 2 then
    -- Top Quad (y = 22..61): MIDI OUT (PRT / TYPE / CH / VAL + LRN hub)
    local dst4 = ctx.dst_cells and { ctx.dst_cells[1], ctx.dst_cells[2], ctx.dst_cells[3], ctx.dst_cells[4] } or {}
    local top_focus = (param <= 5) and param or 0
    render_quad(nodes, dst4, top_focus, {
      learning = is_lrn_dst,
      text = is_lrn_dst and "STP" or "LRN",
    }, { shift = shift, y_top = 22, y_bot = 61 })

    hline(nodes, 63, 1)

    -- Bottom Quad (y = 65..105): SHAPE (MODE / MIN / MAX / INV + PUSH/LED hub)
    local bot_focus = (param >= 6) and (param - 5) or 0
    render_quad(nodes, ctx.shp_cells, bot_focus, {
      led_info = ctx.led_info,
    }, { shift = shift, y_top = 65, y_bot = 105 })

  else
    -- Tab 3: TGT +NEW
    txt(nodes, 32, 56, "+ NEW", shift and 3 or 15, "center")
    txt(nodes, 32, 66, "TARGET", shift and 2 or 9, "center")
    txt(nodes, 32, 82, "K3 TO ADD", shift and 1 or 5, "center")
  end

  -- 2-line bottom control legend (y = 108..127), 1:1 with CTRL Detail
  local hdr = snap.header or {}
  hline(nodes, 108, 2)
  if hdr.action_bar then
    txt(nodes, 32, 117, trunc(hdr.action_bar.text, 12), 15, "center")
    render_bar(nodes, 2, 121, W - 4, 4, hdr.action_bar.progress or 0, { bg = 3, fg = 15 })
  elseif snap.toast and snap.toast ~= "" then
    rect(nodes, 1, 110, W - 2, 17, 15)
    local tl = snap.toast_lines
    if tl and (tl[1] ~= "" or tl[2] ~= "") then
      txt(nodes, 32, 117, trunc(string.upper(tl[1] or ""), 12), 0, "center")
      txt(nodes, 32, 125, trunc(string.upper(tl[2] or ""), 12), 0, "center")
    else
      local s = string.upper(snap.toast)
      if #s <= 12 then
        txt(nodes, 32, 121, trunc(s, 12), 0, "center")
      else
        txt(nodes, 32, 117, trunc(string.sub(s, 1, 12), 12), 0, "center")
        txt(nodes, 32, 125, trunc(string.sub(s, 13), 12), 0, "center")
      end
    end
  elseif shift then
    if ctx.is_draft then
      txt(nodes, 2, 117, "K2:CANCEL", 9, "left")
      txt(nodes, 2, 125, "K3:SAVE*", 15, "left")
    else
      txt(nodes, 2, 117, ctx.enabled and "K2:OFF" or "K2:ON", 9, "left")
      if tab == 1 then
        txt(nodes, 62, 117, "K3:LRN", 9, "right")
      elseif tab == 2 then
        txt(nodes, 62, 117, (param == 10) and "K3:PSH" or "K3:LRN", 9, "right")
      end
      txt(nodes, 2, 125, "E1:SECTION", 7, "left")
    end
  else
    local shf_lvl = ctx.is_draft and 11 or 5
    if tab == 3 then
      txt(nodes, 1, 117, "E1:TABS", 5, "left")
      txt(nodes, 63, 117, "K3:ADD", 13, "right")
      txt(nodes, 63, 125, "H1:SHIFT", shf_lvl, "right")
    else
      txt(nodes, 1, 117, "E2:PAR", 5, "left")
      if param == 5 then
        local lrn_on = (tab == 1 and is_lrn_src) or (tab == 2 and is_lrn_dst)
        txt(nodes, 63, 117, lrn_on and "K3:STOP" or "K3:LRN", 11, "right")
      elseif param == 10 then
        txt(nodes, 63, 117, "K3:PUSH", 11, "right")
      else
        txt(nodes, 63, 117, "E3:VAL", 9, "right")
      end
      txt(nodes, 1, 125, "H2:DEL", 5, "left")
      txt(nodes, 63, 125, "H1:SHIFT", shf_lvl, "right")
    end
  end
end

local function render_fdbk(nodes, snap)
  local ctx = snap.main and snap.main.fdbk or {}
  if (ctx.depth or 0) == 0 then
    render_fdbk_list(nodes, snap, ctx)
  else
    render_fdbk_detail(nodes, snap, ctx)
  end
end

--------------------------------------------------------------------------------
-- Screen 4: LIVE (Depth 0 Stage + Depth 1 Per-Slot Scope Inspector)
--------------------------------------------------------------------------------

local function render_live_scope(nodes, snap, scope)
  local hdr = snap.header or {}
  local shift = (snap.shift == true)
  local entries = scope.entries or {}
  local cur = scope.cursor or 1
  local cur_e = entries[cur]

  -- Compact 2-line header (y = 10..22), exact 1px-1px-1px rhythm matching PRFL/CTRL/FDBK
  local hdr_r = string.format("%d/%d", scope.active_count or 0, scope.total_count or 0)
  txt(nodes, 2, 15, "S" .. tostring(scope.slot) .. " SCOPE", shift and 2 or 12, "left")
  txt(nodes, 62, 15, hdr_r, shift and 2 or 8, "right")
  if cur_e then
    txt(nodes, 2, 21, trunc(string.upper(cur_e.full_label or ""), 12), shift and 1 or 6, "left")
  end
  hline(nodes, 22, 1)

  -- Borderless brightness-only list with flush 3x5 left LED ON/OFF bar (never dim muted text!)
  local vis = 10
  local start_i = math.max(1, math.min(cur - 4, math.max(1, #entries - vis + 1)))

  for row = 0, vis - 1 do
    local idx = start_i + row
    local e = entries[idx]
    if not e then break end
    local ry = 25 + row * 8
    local sel = (idx == cur)
    local excl = (e.excluded == true)
    if excl then
      frame(nodes, 1, ry, 3, 5, shift and 1 or (sel and 6 or 2))
    else
      rect(nodes, 1, ry, 3, 5, shift and 1 or (sel and 15 or 5))
    end
    local txt_lvl = shift and (sel and 2 or 1) or (sel and 15 or 5)
    local val_lvl = shift and 1 or (sel and 13 or 4)
    txt(nodes, 6, ry + 5, trunc(e.code, 9), txt_lvl, "left")
    txt(nodes, 63, ry + 5, trunc(e.value, 4), val_lvl, "right")
  end

  -- Unified 2-line bottom bar (y = 108..127)
  hline(nodes, 108, 2)
  if hdr.action_bar then
    txt(nodes, 32, 117, trunc(hdr.action_bar.text, 12), 15, "center")
    render_bar(nodes, 2, 121, W - 4, 4, hdr.action_bar.progress or 0, { bg = 3, fg = 15 })
  elseif snap.toast and snap.toast ~= "" then
    rect(nodes, 1, 110, W - 2, 17, 15)
    local tl = snap.toast_lines
    if tl and (tl[1] ~= "" or tl[2] ~= "") then
      txt(nodes, 32, 117, trunc(string.upper(tl[1] or ""), 12), 0, "center")
      txt(nodes, 32, 125, trunc(string.upper(tl[2] or ""), 12), 0, "center")
    else
      local s = string.upper(snap.toast)
      if #s <= 12 then
        txt(nodes, 32, 121, trunc(s, 12), 0, "center")
      else
        txt(nodes, 32, 117, trunc(string.sub(s, 1, 12), 12), 0, "center")
        txt(nodes, 32, 125, trunc(string.sub(s, 13), 12), 0, "center")
      end
    end
  elseif shift then
    txt(nodes, 2, 117, "E1:SECTION", 9, "left")
  elseif cur_e then
    txt(nodes, 1, 117, "K2:BACK", 6, "left")
    txt(nodes, 63, 117, cur_e.excluded and "K3:ON" or "K3:MUTE", 11, "right")
    txt(nodes, 1, 125, "H2:DEL", 5, "left")
    txt(nodes, 63, 125, string.format("%d/%d", cur, #entries), 7, "right")
  end
end

local function render_live_stage(nodes, snap)
  local hdr = snap.header or {}
  local main = snap.main or {}
  local shift = (snap.shift == true)
  local snaps = hdr.snapshots or { selected = 1, slots = {} }
  local slots = snaps.slots or {}
  local sel_slot = snaps.selected
  if sel_slot == nil then sel_slot = 1 end
  local morph = hdr.morph or {}
  local morph_on = (morph.active == true) or ((morph.pos or 0) > 0)
  local morph_slot = morph.target_slot

  -- Row 1 (y = 11..15, baseline 16): Borderless 5-slot strip (LS | S1 | S2 | S3 | S4)
  -- Pip row (y = 17): 5px underline for filled slots, 1px dot for selected empty slot
  local slot_specs = {
    { slot = 0, lbl = "LS", cx = 6 },
    { slot = 1, lbl = "S1", cx = 19 },
    { slot = 2, lbl = "S2", cx = 32 },
    { slot = 3, lbl = "S3", cx = 45 },
    { slot = 4, lbl = "S4", cx = 58 },
  }
  for _, sp in ipairs(slot_specs) do
    local info = slots[sp.slot]
    local filled = (info and info.filled == true)
    local sel = (sp.slot == sel_slot)
    local is_morph_tgt = (morph_on and morph_slot == sp.slot)
    local lvl
    if shift then
      lvl = (sel or (sp.slot == 0 and filled)) and 2 or 1
    elseif sel or is_morph_tgt then
      lvl = 15
    elseif sp.slot == 0 then
      lvl = filled and 9 or 2
    else
      lvl = filled and 6 or 2
    end
    txt(nodes, sp.cx, 15, sp.lbl, lvl, "center")
    if filled then
      local pip_lvl = shift and 1 or ((sel or is_morph_tgt) and 15 or (sp.slot == 0 and 6 or 4))
      rect(nodes, sp.cx - 2, 16, 5, 1, pip_lvl)
    elseif sel then
      rect(nodes, sp.cx, 16, 1, 1, shift and 1 or 7)
    end
  end

  -- Row 2 (y = 18..22, baseline 23): Live Morph readout OR selected slot summary
  local s_info = slots[sel_slot]
  local s_filled = (s_info and s_info.filled == true)
  local s_lbl = (sel_slot == 0) and "LS" or ("S" .. tostring(sel_slot))
  local s_act = (s_info and s_info.active_count) or 0
  local s_cnt = (s_info and s_info.count) or 0
  local s_perf = s_filled and (sel_slot == 0 or s_act > 0)

  if morph_on then
    local mlbl = (morph_slot == 0) and "LS" or ("S" .. tostring(morph_slot or sel_slot))
    local mpct = math.floor((morph.pos or 0) * 100 + 0.5)
    txt(nodes, 2, 23, "MORPH " .. mlbl, shift and 4 or 15, "left")
    txt(nodes, 62, 23, tostring(mpct) .. "%", shift and 4 or 15, "right")
    render_bar(nodes, 0, 24, W, 2, morph.pos or 0, { bg = 2, fg = shift and 4 or 15 })
  else
    local meta_l
    if not s_filled then
      meta_l = s_lbl .. " EMPTY"
    elseif sel_slot == 0 then
      meta_l = string.format("LS %dP", s_cnt)
    elseif s_act < s_cnt then
      meta_l = string.format("%s %d/%d", s_lbl, s_act, s_cnt)
    else
      meta_l = string.format("%s %dP", s_lbl, s_cnt)
    end
    txt(nodes, 2, 23, meta_l, shift and (s_filled and 6 or 2) or (s_filled and 9 or 3), "left")
    if s_perf then
      txt(nodes, 62, 23, "0%", shift and 2 or 3, "right")
    elseif s_filled and s_act == 0 then
      txt(nodes, 62, 23, "MUTED", shift and 2 or 5, "right")
    end
    hline(nodes, 24, 1)
  end

  -- 4 MRU Live Parameter Cards (y = 27..105, 19px each); dims cleanly under K1 Shift spotlight
  local items = main.items or {}
  if #items == 0 then
    txt(nodes, 32, 59, "NO ACTIVITY", shift and 2 or 7, "center")
    txt(nodes, 32, 71, (main.map_count or 0) == 0 and "CTRL > +NEW" or "MOVE CTRL", shift and 1 or 4, "center")
  else
    local tier_lvl = { 15, 10, 7, 5, 3 }
    local slide_px = math.floor((main.enter_ratio or 0) * 18 + 0.5)
    for idx, it in ipairs(items) do
      local cy = 27 + (idx - 1) * 19 - slide_px
      if cy + 17 >= 26 and cy <= 106 then
        local hot = (it.is_latest == true)
        local lbl_lvl = shift and (hot and 2 or 1) or (hot and 15 or (tier_lvl[idx] or 5))
        local bar_fg = shift and (hot and 2 or 1) or (hot and 15 or (idx == 2 and 10 or (idx == 3 and 7 or 5)))
        local bar_bg = shift and 1 or 2

        -- 1px Controller input strip at top of card
        if it.ctrl_norm ~= nil then
          render_bar(nodes, 2, cy, W - 4, 1, it.ctrl_norm, { bg = 1, fg = shift and 1 or (hot and 6 or 3) })
        end

        -- Label (Elektron code) + Value
        txt(nodes, 2, cy + 10, trunc(it.label, it.is_macro and 12 or 10), lbl_lvl, "left")
        if not it.is_macro and it.value and it.value ~= "" then
          txt(nodes, 62, cy + 10, trunc(it.value, 4), shift and 1 or (hot and 15 or (lbl_lvl + 1)), "right")
        end

        -- Output bar(s): single 2px bar (bipolar if center_norm) or stacked 1px bars for macro
        if it.is_macro and it.dests and #it.dests > 1 then
          for di = 1, math.min(2, #it.dests) do
            local d = it.dests[di]
            render_bar(nodes, 2, cy + 12 + (di - 1) * 2, W - 4, 1, d.norm, {
              bg = 1,
              fg = bar_fg,
              has_value = d.has_value,
              center_norm = d.center_norm,
              center_level = shift and 2 or 15,
              pickup_norm = d.pickup_norm,
            })
          end
        else
          render_bar(nodes, 2, cy + 13, W - 4, 2, it.norm, {
            bg = bar_bg,
            fg = bar_fg,
            has_value = it.has_value,
            center_norm = it.center_norm,
            center_level = shift and 2 or 15,
            pickup_norm = it.pickup_norm,
          })
        end
      end
    end
  end

  -- Unified 2-line Bottom Bar (y = 108..127), consistent with PRFL / CTRL / FDBK
  hline(nodes, 108, 2)
  if hdr.action_bar then
    txt(nodes, 32, 117, trunc(hdr.action_bar.text, 12), 15, "center")
    render_bar(nodes, 2, 121, W - 4, 4, hdr.action_bar.progress or 0, { bg = 3, fg = 15 })
  elseif hdr.recall_banner then
    local rc = hdr.recall_banner
    local rc_lbl = (rc.slot == 0) and "LS" or ("S" .. tostring(rc.slot or 1))
    rect(nodes, 1, 110, W - 2, 17, 15)
    txt(nodes, 32, 117, trunc("RECALL " .. rc_lbl, 12), 0, "center")
    local cnt = tonumber(rc.count) or 0
    txt(nodes, 32, 125, string.format("%d %s", cnt, cnt == 1 and "PARAM" or "PARAMS"), 0, "center")
  elseif snap.toast and snap.toast ~= "" then
    rect(nodes, 1, 110, W - 2, 17, 15)
    local tl = snap.toast_lines
    if tl and (tl[1] ~= "" or tl[2] ~= "") then
      txt(nodes, 32, 117, trunc(string.upper(tl[1] or ""), 12), 0, "center")
      txt(nodes, 32, 125, trunc(string.upper(tl[2] or ""), 12), 0, "center")
    else
      local s = string.upper(snap.toast)
      if #s <= 12 then
        txt(nodes, 32, 121, trunc(s, 12), 0, "center")
      else
        txt(nodes, 32, 117, trunc(string.sub(s, 1, 12), 12), 0, "center")
        txt(nodes, 32, 125, trunc(string.sub(s, 13), 12), 0, "center")
      end
    end
  elseif shift then
    txt(nodes, 1, 117, hdr.armed and "K2:SAF" or "K2:ARM", hdr.armed and 11 or 15, "left")
    txt(nodes, 63, 117, "K3:SYNC", 12, "right")
    txt(nodes, 1, 125, "E1:SECT", 6, "left")
  elseif morph_on then
    local ls_filled = (slots[0] and slots[0].filled == true)
    txt(nodes, 1, 117, "K2:LS", ls_filled and 10 or 3, "left")
    txt(nodes, 63, 117, "K3:LOAD", s_perf and 12 or 3, "right")
    txt(nodes, 1, 125, "E2:LS", ls_filled and 9 or 3, "left")
    txt(nodes, 63, 125, "E3:S" .. tostring(sel_slot), s_perf and 9 or 3, "right")
  elseif s_filled then
    local ls_filled = (slots[0] and slots[0].filled == true)
    txt(nodes, 1, 117, "K2:LS", ls_filled and 10 or 3, "left")
    txt(nodes, 63, 117, "K3:LOAD", s_perf and 12 or 3, "right")
    txt(nodes, 1, 125, "H3:SAV", 5, "left")
    txt(nodes, 63, 125, "H1:SHIFT", 5, "right")
  else
    local ls_filled = (slots[0] and slots[0].filled == true)
    txt(nodes, 1, 117, "K2:LS", ls_filled and 10 or 3, "left")
    txt(nodes, 63, 117, "H3:SAVE", 12, "right")
    txt(nodes, 1, 125, "E1:SLT", 5, "left")
    txt(nodes, 63, 125, "H1:SHIFT", 5, "right")
  end
end

local function render_live(nodes, snap)
  local main = snap.main or {}
  if main.depth == 1 and main.scope then
    render_live_scope(nodes, snap, main.scope)
  else
    render_live_stage(nodes, snap)
  end
end

--------------------------------------------------------------------------------
-- Overlays: Guided Machine Editor, Settings, Confirm, Sync
--------------------------------------------------------------------------------

-- Full-screen transient value editor overlay (auto-closes on timeout or K3)
local function render_edit_overlay(nodes, ov, snap)
  rect(nodes, 0, 10, W, H - 10, 0)
  txt(nodes, 2, 18, trunc(string.upper(ov.title or "EDIT"), 12), 11, "left")
  hline(nodes, 21, 1)

  if ov.kind == "list" and ov.items and #ov.items > 0 then
    local items = ov.items
    local cur = math.max(1, math.min(#items, ov.cursor or 1))
    local vis = 7
    local start_i = math.max(1, math.min(cur - 3, math.max(1, #items - vis + 1)))
    for row = 0, vis - 1 do
      local idx = start_i + row
      local lbl = items[idx]
      if not lbl then break end
      local ry = 25 + row * 11
      local sel = (idx == cur)
      txt(nodes, 2, ry + 8, trunc(string.upper(tostring(lbl)), 12), sel and 15 or 4, "left")
    end
    hline(nodes, 108, 2)
    if snap and snap.modal_close_progress then
      txt(nodes, 32, 117, "CLOSING...", 15, "center")
      render_bar(nodes, 2, 121, W - 4, 4, snap.modal_close_progress, { bg = 3, fg = 15 })
    else
      txt(nodes, 2, 117, "K2:ESC", 6, "left")
      txt(nodes, 62, 117, "K3:OK", 11, "right")
      txt(nodes, 2, 125, "E3:VAL", 5, "left")
      txt(nodes, 62, 125, string.format("%d/%d", cur, #items), 7, "right")
    end
  else
    local val_s = ov.value_text or tostring(ov.value or 0)
    local min_s = ov.min_text or tostring(ov.min or 0)
    local max_s = ov.max_text or tostring(ov.max or 127)
    txt(nodes, 32, 54, trunc(string.upper(val_s), 12), 15, "center")
    render_bar(nodes, 4, 65, W - 8, 4, ov.norm or 0, {
      bg = 2,
      fg = 15,
      center_norm = ov.center_norm,
      center_level = 9,
    })
    txt(nodes, 4, 79, trunc(string.upper(min_s), 6), 5, "left")
    txt(nodes, 60, 79, trunc(string.upper(max_s), 6), 5, "right")
    hline(nodes, 108, 2)
    if snap and snap.modal_close_progress then
      txt(nodes, 32, 117, "CLOSING...", 15, "center")
      render_bar(nodes, 2, 121, W - 4, 4, snap.modal_close_progress, { bg = 3, fg = 15 })
    else
      txt(nodes, 2, 117, "K2:ESC", 6, "left")
      txt(nodes, 62, 117, "K3:OK", 11, "right")
      txt(nodes, 2, 125, "E3:VAL", 5, "left")
      txt(nodes, 62, 125, "K1+E3:x8", 4, "right")
    end
  end
end

local function render_guided(nodes, ge, snap)
  rect(nodes, 0, 10, W, H - 10, 0)
  rect(nodes, 1, 11, W - 2, 9, 15)
  txt(nodes, 32, 18, trunc(string.upper(ge.title or "GUIDE"), 12), 0, "center")

  if ge.has_machines then
    frame(nodes, 2, 24, W - 4, 11, 8)
    txt(nodes, 4, 32, "<", 6, "left")
    txt(nodes, 32, 32, trunc(string.upper(ge.machine_label or "MACH"), 9), 15, "center")
    txt(nodes, 60, 32, ">", 6, "right")
  end

  local ry = ge.has_machines and 44 or 32
  txt(nodes, 32, ry, trunc(string.upper(ge.role_label or ""), 12), 9, "center")

  if ge.na then
    txt(nodes, 32, 74, "N/A IN MACH", 6, "center")
  elseif ge.is_list and ge.items then
    local items = ge.items
    local cur = math.max(1, math.min(#items, ge.cursor or 1))
    local vis = 5
    local start_i = math.max(1, math.min(cur - 2, math.max(1, #items - vis + 1)))
    for row = 0, vis - 1 do
      local idx = start_i + row
      local lbl = items[idx]
      if not lbl then break end
      local iy = 52 + row * 11
      local sel = (idx == cur)
      if sel then rect(nodes, 2, iy, W - 4, 10, 15) end
      txt(nodes, 32, iy + 8, trunc(string.upper(lbl), 11), sel and 0 or 8, "center")
    end
  else
    txt(nodes, 32, 68, trunc(ge.value_text or "", 11), 15, "center")
    frame(nodes, 3, 76, W - 6, 8, 7)
    render_bar(nodes, 5, 78, W - 10, 4, ge.norm or 0, {
      bg = 1,
      fg = 15,
      center_norm = ge.center_norm,
      center_level = 9,
    })
    txt(nodes, 3, 93, trunc(ge.min_text or "", 5), 6, "left")
    txt(nodes, 61, 93, trunc(ge.max_text or "", 5), 6, "right")
  end

  hline(nodes, 114, 2)
  if snap and snap.modal_close_progress then
    txt(nodes, 32, 121, "CLOSING...", 15, "center")
    render_bar(nodes, 4, 123, W - 8, 3, snap.modal_close_progress, { bg = 3, fg = 15 })
  else
    txt(nodes, 2, 125, "K2:ESC", 7, "left")
    txt(nodes, 62, 125, ge.na and "---" or "K3:OK", ge.na and 3 or 15, "right")
  end
end

local function render_settings_diag(nodes, stng)
  local diag = stng.diag or { ready = false, ok = false, issues = {} }
  local issues = diag.issues or {}
  local status_y, first_issue_y = 24, 30
  local visible_rows = 2
  if stng.reading then
    txt(nodes, 0, status_y, "GET 0x54...", 15, "left")
  elseif diag.ready and diag.ok then
    txt(nodes, 0, status_y, "DT2 MIDI OK", 12, "left")
  elseif diag.connected == false then
    txt(nodes, 0, status_y, "DT2 NOT ON P1", 15, "left")
  elseif diag.error then
    txt(nodes, 0, status_y, "DT2 READ ERR", 15, "left")
    txt(nodes, 0, first_issue_y, trunc(string.upper(issues[1] or ""), 15), 10, "left")
  elseif diag.ready and #issues > 0 then
    local scrollable = #issues > visible_rows
    local cursor = math.max(1, math.min(stng.diag_idx or 1, #issues))
    local first = math.min(cursor, math.max(1, #issues - visible_rows + 1))
    local last = math.min(#issues, first + visible_rows - 1)
    txt(nodes, 0, status_y, string.format("%d %s", #issues, #issues == 1 and "ISSUE" or "ISSUES"), 15, "left")
    if scrollable then txt(nodes, W - 1, status_y, "E2:LIST", 7, "right") end
    for i = first, last do
      txt(nodes, 0, first_issue_y + (i - first) * 7, trunc(string.upper(issues[i]), 15),
        (not scrollable or i == cursor) and 10 or 5, "left")
    end
  else
    txt(nodes, 0, status_y, "NO DT2 CFG", 10, "left")
  end

  hline(nodes, 40, 1)
  local au = stng.auto_channel or 0
  local fx = stng.fx_channel or 0
  txt(nodes, 0, 48, au > 0 and string.format("AUTO:%02d", au) or "AUTO:--", 9, "left")
  txt(nodes, W - 1, 48, fx > 0 and string.format("FX:%02d", fx) or "FX:--", 9, "right")

  -- Track and channel numbers in two columns, in track order.
  local chs = stng.track_channels or {}
  local labels = stng.track_labels
  for track = 1, 16 do
    local left = track % 2 == 1
    local row = math.floor((track - 1) / 2)
    local tlbl = (labels and labels[track]) or string.format("T%02d", track)
    txt(nodes, left and 0 or W - 1, 55 + row * 7, string.format("%s:%02d", tlbl, tonumber(chs[track]) or track),
      stng.active_track == track and 15 or 6, left and "left" or "right")
  end
end

local function render_settings(nodes, stng, snap)
  local config = stng.tab == 2
  txt(nodes, 0, 6, "SETTINGS", 15, "left")
  if stng.version then
    txt(nodes, W - 1, 6, trunc(stng.version, 5), 7, "right")
  end
  hline(nodes, 8, 1)
  -- The tab glyphs occupy y=10..14, with a blank row on either side.
  txt(nodes, 0, 15, "DIAG", config and 4 or 15, "left")
  txt(nodes, 20, 15, "CONFIG", config and 15 or 4, "left")
  txt(nodes, W - 1, 15, "E1", 5, "right")
  hline(nodes, 16, 1)

  if config then
    for i, col in ipairs(stng.cols or {}) do
      local y = 29 + (i - 1) * 12
      local sel = i == stng.col
      txt(nodes, 0, y, trunc(col.key, 9), sel and 15 or 5, "left")
      txt(nodes, W - 1, y, trunc(col.val, 4), sel and 15 or 7, "right")
    end
  else
    render_settings_diag(nodes, stng)
  end

  hline(nodes, 108, 2)
  if snap.modal_close_progress then
    txt(nodes, 32, 117, "CLOSING...", 15, "center")
    render_bar(nodes, 2, 121, W - 4, 4, snap.modal_close_progress, { bg = 3, fg = 15 })
  elseif snap.toast and snap.toast ~= "" then
    rect(nodes, 1, 110, W - 2, 17, 15)
    local toast = string.upper(snap.toast)
    if snap.toast_lines then
      txt(nodes, 32, 117, trunc(string.upper(snap.toast_lines[1] or ""), 15), 0, "center")
      txt(nodes, 32, 125, trunc(string.upper(snap.toast_lines[2] or ""), 15), 0, "center")
    elseif #toast <= 15 then
      txt(nodes, 32, 121, trunc(toast, 15), 0, "center")
    else
      txt(nodes, 32, 117, trunc(toast, 15), 0, "center")
      txt(nodes, 32, 125, trunc(toast:sub(16), 15), 0, "center")
    end
  else
    if config then
      txt(nodes, 2, 117, "E2:SEL", 7, "left")
      txt(nodes, 62, 117, "E3:VAL", 11, "right")
      txt(nodes, 2, 125, "K2:BACK", 7, "left")
    else
      txt(nodes, 2, 117, "E1:TABS", 7, "left")
      txt(nodes, 2, 125, "K3:GET", 11, "left")
      txt(nodes, 62, 117, "K2:BACK", 7, "right")
    end
    txt(nodes, 62, 125, "H2:PANIC", 5, "right")
  end
end

local function render_confirm(nodes, cf, snap)
  -- Backdrop + centered modal card (60x72)
  rect(nodes, 2, 28, W - 4, 72, 0)
  frame(nodes, 2, 28, W - 4, 72, 15)

  local title = string.upper(tostring(cf.title or "CONFIRM?"))
  if #title <= 10 then
    txt(nodes, 32, 44, title, 15, "center")
  else
    local sp = string.find(title, " ", 5)
    if sp and sp <= 11 then
      txt(nodes, 32, 40, trunc(string.sub(title, 1, sp - 1), 10), 15, "center")
      txt(nodes, 32, 49, trunc(string.sub(title, sp + 1), 10), 15, "center")
    else
      txt(nodes, 32, 40, string.sub(title, 1, 10), 15, "center")
      txt(nodes, 32, 49, trunc(string.sub(title, 11), 10), 15, "center")
    end
  end

  -- Stacked full-width K2 & K3 buttons with explicit key labels
  local c_lbl = "K2:" .. trunc(string.upper(cf.cancel_label or "NO"), 9)
  local o_lbl = "K3:" .. trunc(string.upper(cf.ok_label or "YES"), 9)
  frame(nodes, 4, 55, W - 8, 11, 7)
  txt(nodes, 32, 63, c_lbl, 11, "center")

  rect(nodes, 4, 69, W - 8, 11, 15)
  txt(nodes, 32, 77, o_lbl, 0, "center")

  -- Universal modal dismiss hint / live Hold K1 progress bar
  if snap and snap.modal_close_progress then
    txt(nodes, 32, 89, "CLOSING...", 15, "center")
    render_bar(nodes, 6, 92, W - 12, 3, snap.modal_close_progress, { bg = 3, fg = 15 })
  else
    txt(nodes, 32, 92, "H1:CLOSE", 5, "center")
  end
end

function M.view(snap)
  local nodes = {}
  if not snap then return nodes end

  if snap.settings_overlay then
    render_settings(nodes, snap.settings_overlay, snap)
  else
    render_top_chrome(nodes, snap)
    local sec_id = snap.section and snap.section.id or "LIVE"
    if sec_id == "PRFL" then
      render_prfl(nodes, snap)
    elseif sec_id == "CTRL" then
      render_ctrl(nodes, snap)
    elseif sec_id == "FDBK" then
      render_fdbk(nodes, snap)
    else
      render_live(nodes, snap)
    end

    if snap.guided_editor then
      render_guided(nodes, snap.guided_editor, snap)
    elseif snap.edit_overlay then
      render_edit_overlay(nodes, snap.edit_overlay, snap)
    end
  end

  if snap.confirm then
    render_confirm(nodes, snap.confirm, snap)
  end

  if snap.syncing then
    push(nodes, {
      type = "sync_overlay",
      x = 0,
      y = 0,
      w = W,
      h = H,
      phase = snap.sync_phase or 0,
      status = snap.sync_status,
    })
  end

  return nodes
end

return M
