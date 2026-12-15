-- Compact pure-Lua YAML 1.2 (Core Schema) parser and serializer for greipr.
-- Zero external dependencies; compatible with Lua 5.3 (monome norns) and Lua 5.4.
--
-- Supports:
--   - Block mappings & sequences (including 0-indented sequences under mapping keys)
--   - Flow sequences ([...]) & flow mappings ({...}), single- and multi-line
--   - Single/double quoted strings with escapes, plain scalars, block scalars (|, >)
--   - Integers (dec/hex), floats, booleans (true/false), null (~, null, empty)
--   - Comments (#), document markers (--- / ...)
--   - Anchors (&name), aliases (*name), and merge keys (<<: *name)

local M = {}

local function trim(s)
  return (s:gsub("^%s+", ""):gsub("%s+$", ""))
end

local function deepcopy(v, seen)
  if type(v) ~= "table" then return v end
  seen = seen or {}
  if seen[v] then return seen[v] end
  local out = {}
  seen[v] = out
  for k, val in pairs(v) do
    out[deepcopy(k, seen)] = deepcopy(val, seen)
  end
  return out
end

-- ============================================================================
-- DECODER
-- ============================================================================

local function parse_double_quoted(s, pos, line_no)
  -- s[pos] == '"'
  local n = #s
  local i = pos + 1
  local out = {}
  while i <= n do
    local c = s:sub(i, i)
    if c == '"' then
      return table.concat(out), i + 1
    elseif c == "\\" then
      i = i + 1
      if i > n then
        return nil, nil, string.format("yaml: line %d: unterminated escape in double-quoted string", line_no)
      end
      local esc = s:sub(i, i)
      if esc == '"' then out[#out + 1] = '"'
      elseif esc == "\\" then out[#out + 1] = "\\"
      elseif esc == "/" then out[#out + 1] = "/"
      elseif esc == "n" then out[#out + 1] = "\n"
      elseif esc == "r" then out[#out + 1] = "\r"
      elseif esc == "t" then out[#out + 1] = "\t"
      elseif esc == "b" then out[#out + 1] = "\b"
      elseif esc == "f" then out[#out + 1] = "\f"
      elseif esc == "0" then out[#out + 1] = "\0"
      elseif esc == "a" then out[#out + 1] = "\a"
      elseif esc == "v" then out[#out + 1] = "\v"
      elseif esc == "e" then out[#out + 1] = "\27"
      elseif esc == " " then out[#out + 1] = " "
      elseif esc == "x" then
        local hex = s:sub(i + 1, i + 2)
        if not hex:match("^[0-9a-fA-F][0-9a-fA-F]$") then
          return nil, nil, string.format("yaml: line %d: invalid \\x escape", line_no)
        end
        out[#out + 1] = string.char(tonumber(hex, 16))
        i = i + 2
      elseif esc == "u" or esc == "U" then
        local len = (esc == "u") and 4 or 8
        local hex = s:sub(i + 1, i + len)
        if #hex ~= len or not hex:match("^[0-9a-fA-F]+$") then
          return nil, nil, string.format("yaml: line %d: invalid \\%s escape", line_no, esc)
        end
        local cp = tonumber(hex, 16)
        if utf8 and utf8.char then
          local ok, ch = pcall(utf8.char, cp)
          out[#out + 1] = ok and ch or "?"
        elseif cp < 128 then
          out[#out + 1] = string.char(cp)
        else
          out[#out + 1] = "?"
        end
        i = i + len
      else
        out[#out + 1] = esc
      end
      i = i + 1
    else
      out[#out + 1] = c
      i = i + 1
    end
  end
  return nil, nil, string.format("yaml: line %d: unterminated double-quoted string", line_no)
end

local function parse_single_quoted(s, pos, line_no)
  -- s[pos] == "'"
  local n = #s
  local i = pos + 1
  local out = {}
  while i <= n do
    local c = s:sub(i, i)
    if c == "'" then
      if s:sub(i + 1, i + 1) == "'" then
        out[#out + 1] = "'"
        i = i + 2
      else
        return table.concat(out), i + 1
      end
    else
      out[#out + 1] = c
      i = i + 1
    end
  end
  return nil, nil, string.format("yaml: line %d: unterminated single-quoted string", line_no)
end

-- Strips an unquoted inline comment (`#` at start or preceded by whitespace).
local function strip_inline_comment(s)
  local n = #s
  local i = 1
  local in_sq, in_dq = false, false
  while i <= n do
    local c = s:sub(i, i)
    if in_dq then
      if c == "\\" then
        i = i + 1
      elseif c == '"' then
        in_dq = false
      end
    elseif in_sq then
      if c == "'" then
        if s:sub(i + 1, i + 1) == "'" then
          i = i + 1
        else
          in_sq = false
        end
      end
    else
      if c == '"' then
        in_dq = true
      elseif c == "'" then
        in_sq = true
      elseif c == "#" then
        if i == 1 or s:sub(i - 1, i - 1):match("%s") then
          return trim(s:sub(1, i - 1))
        end
      end
    end
    i = i + 1
  end
  return trim(s)
end

-- Finds the index of the mapping key/value separator `:` outside quotes and flow brackets.
-- A valid YAML mapping separator is `:` followed by whitespace or end of string.
local function find_mapping_colon(s)
  local n = #s
  local i = 1
  local in_sq, in_dq = false, false
  local depth = 0
  while i <= n do
    local c = s:sub(i, i)
    if in_dq then
      if c == "\\" then
        i = i + 1
      elseif c == '"' then
        in_dq = false
      end
    elseif in_sq then
      if c == "'" then
        if s:sub(i + 1, i + 1) == "'" then
          i = i + 1
        else
          in_sq = false
        end
      end
    else
      if c == '"' then
        in_dq = true
      elseif c == "'" then
        in_sq = true
      elseif c == "[" or c == "{" then
        depth = depth + 1
      elseif c == "]" or c == "}" then
        if depth > 0 then depth = depth - 1 end
      elseif c == "#" and (i == 1 or s:sub(i - 1, i - 1):match("%s")) then
        return nil
      elseif c == ":" and depth == 0 then
        local nxt = s:sub(i + 1, i + 1)
        if nxt == "" or nxt == " " or nxt == "\t" then
          return i
        end
      end
    end
    i = i + 1
  end
  return nil
end

local function is_yaml_number(s)
  return s:match("^[+-]?[0-9]+$") ~= nil
      or s:match("^0x[0-9a-fA-F]+$") ~= nil
      or s:match("^[+-]?[0-9]+%.[0-9]+$") ~= nil
      or s:match("^[+-]?[0-9]+%.[0-9]+[eE][+-]?[0-9]+$") ~= nil
      or s:match("^[+-]?[0-9]+%.$") ~= nil
      or s:match("^[+-]?[0-9]+%.[eE][+-]?[0-9]+$") ~= nil
      or s:match("^[+-]?%.[0-9]+$") ~= nil
      or s:match("^[+-]?%.[0-9]+[eE][+-]?[0-9]+$") ~= nil
      or s:match("^[+-]?[0-9]+[eE][+-]?[0-9]+$") ~= nil
end

local function parse_plain_scalar(s)
  if s == "" or s == "null" or s == "Null" or s == "NULL" or s == "~" then
    return nil
  elseif s == "true" or s == "True" or s == "TRUE" then
    return true
  elseif s == "false" or s == "False" or s == "FALSE" then
    return false
  elseif s == ".inf" or s == "+.inf" or s == ".Inf" or s == ".INF" then
    return math.huge
  elseif s == "-.inf" or s == "-.Inf" or s == "-.INF" then
    return -math.huge
  elseif s == ".nan" or s == ".NaN" or s == ".NAN" then
    return 0 / 0
  end
  if is_yaml_number(s) then
    return tonumber(s)
  end
  return s
end

local function parse_scalar_token(raw, line_no, anchors)
  local s = strip_inline_comment(raw)
  if s == "" then return nil, nil end

  -- Handle alias *name
  if s:sub(1, 1) == "*" then
    local aname = s:match("^%*([%w_%-]+)$")
    if not aname then
      return nil, string.format("yaml: line %d: invalid alias '%s'", line_no, s)
    end
    if not anchors or anchors[aname] == nil then
      return nil, string.format("yaml: line %d: unknown alias '*%s'", line_no, aname)
    end
    return deepcopy(anchors[aname]), nil
  end

  -- Handle optional anchor &name <scalar>
  local anchor_name = nil
  if s:sub(1, 1) == "&" then
    local aname, rest = s:match("^&([%w_%-]+)%s*(.*)$")
    if not aname then
      return nil, string.format("yaml: line %d: invalid anchor '%s'", line_no, s)
    end
    anchor_name = aname
    s = trim(rest)
    if s == "" then
      return nil, nil
    end
  end

  local val, next_pos, err
  local first = s:sub(1, 1)
  if first == '"' then
    val, next_pos, err = parse_double_quoted(s, 1, line_no)
    if err then return nil, err end
    local trailing = trim(s:sub(next_pos))
    if trailing ~= "" then
      return nil, string.format("yaml: line %d: unexpected trailing content '%s'", line_no, trailing)
    end
  elseif first == "'" then
    val, next_pos, err = parse_single_quoted(s, 1, line_no)
    if err then return nil, err end
    local trailing = trim(s:sub(next_pos))
    if trailing ~= "" then
      return nil, string.format("yaml: line %d: unexpected trailing content '%s'", line_no, trailing)
    end
  else
    val = parse_plain_scalar(s)
  end

  if anchor_name and anchors then
    anchors[anchor_name] = deepcopy(val)
  end
  return val, nil
end

-- Flow parser for [...] and {...}
local function parse_flow(str, line_no, anchors)
  local n = #str
  local pos = 1

  local function skip_ws()
    while pos <= n do
      local c = str:sub(pos, pos)
      if c == " " or c == "\t" or c == "\n" or c == "\r" then
        pos = pos + 1
      elseif c == "#" then
        while pos <= n and str:sub(pos, pos) ~= "\n" do
          pos = pos + 1
        end
      else
        break
      end
    end
  end

  local parse_value

  local function parse_flow_seq()
    pos = pos + 1 -- skip '['
    local arr = {}
    skip_ws()
    if pos <= n and str:sub(pos, pos) == "]" then
      pos = pos + 1
      return arr
    end
    while pos <= n do
      skip_ws()
      if pos <= n and str:sub(pos, pos) == "]" then
        pos = pos + 1
        return arr
      end
      local v, err = parse_value(",]")
      if err then return nil, err end
      arr[#arr + 1] = v
      skip_ws()
      local c = str:sub(pos, pos)
      if c == "," then
        pos = pos + 1
      elseif c == "]" then
        pos = pos + 1
        return arr
      else
        return nil, string.format("yaml: line %d: expected ',' or ']' in flow sequence", line_no)
      end
    end
    return nil, string.format("yaml: line %d: unterminated flow sequence '['", line_no)
  end

  local function parse_flow_map()
    pos = pos + 1 -- skip '{'
    local map = {}
    skip_ws()
    if pos <= n and str:sub(pos, pos) == "}" then
      pos = pos + 1
      return map
    end
    while pos <= n do
      skip_ws()
      if pos <= n and str:sub(pos, pos) == "}" then
        pos = pos + 1
        return map
      end
      local k, err = parse_value(":,}")
      if err then return nil, err end
      if k == nil then
        return nil, string.format("yaml: line %d: empty key in flow mapping", line_no)
      end
      skip_ws()
      local c = str:sub(pos, pos)
      local v = nil
      if c == ":" then
        pos = pos + 1
        skip_ws()
        local nc = str:sub(pos, pos)
        if nc ~= "," and nc ~= "}" and nc ~= "" then
          v, err = parse_value(",}")
          if err then return nil, err end
        end
      else
        return nil, string.format("yaml: line %d: expected ':' after key in flow mapping", line_no)
      end
      if k == "<<" and type(v) == "table" then
        for mk, mv in pairs(v) do
          if map[mk] == nil then map[mk] = deepcopy(mv) end
        end
      else
        map[k] = v
      end
      skip_ws()
      c = str:sub(pos, pos)
      if c == "," then
        pos = pos + 1
      elseif c == "}" then
        pos = pos + 1
        return map
      else
        return nil, string.format("yaml: line %d: expected ',' or '}' in flow mapping", line_no)
      end
    end
    return nil, string.format("yaml: line %d: unterminated flow mapping '{'", line_no)
  end

  parse_value = function(stop_chars)
    skip_ws()
    if pos > n then return nil end

    -- Optional anchor inside flow
    local anchor_name = nil
    if str:sub(pos, pos) == "&" then
      local s_end = str:find("[%s,%]}:]", pos + 1) or (n + 1)
      anchor_name = str:sub(pos + 1, s_end - 1)
      pos = s_end
      skip_ws()
    end

    local c = str:sub(pos, pos)
    local val, err
    if c == "[" then
      val, err = parse_flow_seq()
    elseif c == "{" then
      val, err = parse_flow_map()
    elseif c == '"' then
      local np
      val, np, err = parse_double_quoted(str, pos, line_no)
      if not err then pos = np end
    elseif c == "'" then
      local np
      val, np, err = parse_single_quoted(str, pos, line_no)
      if not err then pos = np end
    elseif c == "*" then
      local s_end = str:find("[%s,%]}#]", pos + 1) or (n + 1)
      local aname = str:sub(pos + 1, s_end - 1)
      pos = s_end
      if not anchors or anchors[aname] == nil then
        return nil, string.format("yaml: line %d: unknown alias '*%s'", line_no, aname)
      end
      val = deepcopy(anchors[aname])
    else
      local start_pos = pos
      while pos <= n do
        local ch = str:sub(pos, pos)
        if ch == "#" and (pos == start_pos or str:sub(pos - 1, pos - 1):match("%s")) then
          break
        elseif stop_chars:find(ch, 1, true) then
          if ch == ":" then
            -- In flow mappings, ':' only terminates key if followed by ws, ',', '}', or EOF
            local nxt = str:sub(pos + 1, pos + 1)
            if nxt == "" or nxt == " " or nxt == "\t" or nxt == "\n" or nxt == "\r" or nxt == "," or nxt == "}" then
              break
            end
          else
            break
          end
        end
        pos = pos + 1
      end
      local raw = trim(str:sub(start_pos, pos - 1))
      val = parse_plain_scalar(raw)
    end
    if err then return nil, err end
    if anchor_name and anchors then
      anchors[anchor_name] = deepcopy(val)
    end
    return val, nil
  end

  skip_ws()
  local val, err = parse_value("")
  if err then return nil, err end
  skip_ws()
  if pos <= n then
    return nil, string.format("yaml: line %d: unexpected trailing token '%s' after flow collection", line_no, str:sub(pos))
  end
  return val, nil
end

-- Checks whether a flow collection string has balanced brackets/braces outside quotes.
local function flow_bracket_delta(s)
  local n = #s
  local i = 1
  local in_sq, in_dq = false, false
  local delta = 0
  while i <= n do
    local c = s:sub(i, i)
    if in_dq then
      if c == "\\" then i = i + 1
      elseif c == '"' then in_dq = false end
    elseif in_sq then
      if c == "'" then
        if s:sub(i + 1, i + 1) == "'" then i = i + 1
        else in_sq = false end
      end
    else
      if c == '"' then in_dq = true
      elseif c == "'" then in_sq = true
      elseif c == "#" and (i == 1 or s:sub(i - 1, i - 1):match("%s")) then
        break
      elseif c == "[" or c == "{" then
        delta = delta + 1
      elseif c == "]" or c == "}" then
        delta = delta - 1
      end
    end
    i = i + 1
  end
  return delta
end

function M.decode(text)
  if type(text) ~= "string" then
    return nil, "yaml: input must be a string"
  end
  -- Strip UTF-8 BOM
  if text:sub(1, 3) == "\239\187\191" then
    text = text:sub(4)
  end
  text = text:gsub("\r\n", "\n"):gsub("\r", "\n")

  local raw_lines = {}
  do
    local start = 1
    while true do
      local nl = text:find("\n", start, true)
      if nl then
        raw_lines[#raw_lines + 1] = text:sub(start, nl - 1)
        start = nl + 1
      else
        raw_lines[#raw_lines + 1] = text:sub(start)
        break
      end
    end
  end

  local lines = {}
  for ln, raw in ipairs(raw_lines) do
    local lead = raw:match("^(%s*)")
    local rest = raw:sub(#lead + 1)
    if rest ~= "" and rest:sub(1, 1) ~= "#" then
      if lead:find("\t", 1, true) then
        return nil, string.format("yaml: line %d: tabs are not allowed for indentation", ln)
      end
      if #lead == 0 and (rest == "---" or rest:match("^%-%-%-%s+") or rest:match("^%-%-%-%s*#")) then
        -- Document start marker; ignore (if nothing parsed yet)
      elseif #lead == 0 and (rest == "..." or rest:match("^%.%.%.%s+") or rest:match("^%.%.%.%s*#")) then
        -- Document end marker
        break
      else
        lines[#lines + 1] = { indent = #lead, text = rest, raw = raw, ln = ln }
      end
    end
  end

  if #lines == 0 then
    return nil, nil
  end

  local idx = 1
  local anchors = {}

  local function peek()
    return lines[idx]
  end

  local function is_seq_item(txt)
    return txt == "-" or txt:sub(1, 2) == "- " or txt:sub(1, 2) == "-\t"
  end

  local function collect_flow_text(first_text, first_ln)
    local buf = { first_text }
    local balance = flow_bracket_delta(first_text)
    while balance > 0 and idx <= #lines do
      local nxt = lines[idx]
      idx = idx + 1
      buf[#buf + 1] = nxt.text
      balance = balance + flow_bracket_delta(nxt.text)
    end
    if balance ~= 0 then
      return nil, string.format("yaml: line %d: unbalanced flow brackets", first_ln)
    end
    return table.concat(buf, "\n"), nil
  end

  local function parse_block_scalar(header, parent_indent, start_raw_ln)
    local style = header:sub(1, 1) -- '|' or '>'
    local chomp = header:sub(2, 2) -- '-', '+', or ''
    local out = {}
    local block_indent = nil
    local raw_i = start_raw_ln + 1
    while raw_i <= #raw_lines do
      local raw = raw_lines[raw_i]
      local lead = raw:match("^( *)")
      local content = raw:sub(#lead + 1)
      if content == "" then
        out[#out + 1] = ""
        raw_i = raw_i + 1
      else
        if block_indent == nil then
          if #lead <= parent_indent then break end
          block_indent = #lead
        end
        if #lead < block_indent then break end
        out[#out + 1] = raw:sub(block_indent + 1)
        raw_i = raw_i + 1
      end
    end
    -- Advance significant-lines index past consumed raw lines
    while idx <= #lines and lines[idx].ln < raw_i do
      idx = idx + 1
    end
    -- Trim trailing blank lines for strip/clip
    local trailing_blanks = 0
    while #out > 0 and out[#out] == "" do
      out[#out] = nil
      trailing_blanks = trailing_blanks + 1
    end
    local joined
    if style == "|" then
      joined = table.concat(out, "\n")
    else
      -- Folded scalar: join non-empty consecutive lines with space
      local parts = {}
      for i, l in ipairs(out) do
        if i == 1 then
          parts[#parts + 1] = l
        elseif l == "" or out[i - 1] == "" then
          parts[#parts + 1] = "\n" .. l
        else
          parts[#parts + 1] = " " .. l
        end
      end
      joined = table.concat(parts)
    end
    if chomp == "-" then
      return joined
    elseif chomp == "+" then
      return joined .. string.rep("\n", trailing_blanks + 1)
    else
      return (#out > 0) and (joined .. "\n") or ""
    end
  end

  local parse_node
  local parse_mapping
  local parse_sequence

  local function parse_inline_or_nested(val_str, parent_indent, ln)
    local cleaned = strip_inline_comment(val_str)

    -- Leading anchor on nested block collection (e.g. "defaults: &def")
    local anchor_name = nil
    if cleaned:sub(1, 1) == "&" then
      local aname, rest = cleaned:match("^&([%w_%-]+)%s*(.*)$")
      if not aname then
        return nil, string.format("yaml: line %d: invalid anchor '%s'", ln, cleaned)
      end
      anchor_name = aname
      cleaned = trim(rest)
    end

    if cleaned == "" then
      local nxt = peek()
      if nxt and (nxt.indent > parent_indent or (nxt.indent == parent_indent and is_seq_item(nxt.text))) then
        local v, err = parse_node(nxt.indent)
        if err then return nil, err end
        if anchor_name then anchors[anchor_name] = deepcopy(v) end
        return v, nil
      end
      return nil, nil
    end

    -- Block scalar | or >
    if cleaned:match("^[|>][+-]?$") then
      local v = parse_block_scalar(cleaned, parent_indent, ln)
      if anchor_name then anchors[anchor_name] = v end
      return v, nil
    end

    -- Flow collection
    local first = cleaned:sub(1, 1)
    if first == "[" or first == "{" then
      local flow_src, ferr = collect_flow_text(cleaned, ln)
      if ferr then return nil, ferr end
      local v, perr = parse_flow(flow_src, ln, anchors)
      if perr then return nil, perr end
      if anchor_name then anchors[anchor_name] = deepcopy(v) end
      return v, nil
    end

    -- Inline scalar / alias
    local v, err = parse_scalar_token(cleaned, ln, anchors)
    if err then return nil, err end
    if anchor_name then anchors[anchor_name] = deepcopy(v) end
    return v, nil
  end

  parse_mapping = function(base_indent, first_virtual_line)
    local map = {}
    local merge_sources = nil

    local function consume_line(line)
      local colon = find_mapping_colon(line.text)
      if not colon then
        return string.format("yaml: line %d: expected mapping 'key: value', got '%s'", line.ln, line.text)
      end
      local raw_key = trim(line.text:sub(1, colon - 1))
      local raw_val = trim(line.text:sub(colon + 1))
      if raw_key == "" then
        return string.format("yaml: line %d: empty mapping key", line.ln)
      end
      local key, kerr = parse_scalar_token(raw_key, line.ln, anchors)
      if kerr then return kerr end
      if key == nil then
        return string.format("yaml: line %d: null mapping key not supported", line.ln)
      end

      local val, verr = parse_inline_or_nested(raw_val, base_indent, line.ln)
      if verr then return verr end

      if key == "<<" then
        merge_sources = merge_sources or {}
        if type(val) == "table" then
          if #val > 0 and type(val[1]) == "table" then
            for _, src in ipairs(val) do merge_sources[#merge_sources + 1] = src end
          else
            merge_sources[#merge_sources + 1] = val
          end
        end
      else
        map[key] = val
      end
      return nil
    end

    if first_virtual_line then
      local err = consume_line(first_virtual_line)
      if err then return nil, err end
    end

    while true do
      local nxt = peek()
      if not nxt or nxt.indent < base_indent then break end
      if nxt.indent > base_indent then
        return nil, string.format("yaml: line %d: unexpected indentation (expected %d, got %d)", nxt.ln, base_indent, nxt.indent)
      end
      if is_seq_item(nxt.text) then
        break
      end
      idx = idx + 1
      local err = consume_line(nxt)
      if err then return nil, err end
    end

    if merge_sources then
      for _, src in ipairs(merge_sources) do
        if type(src) == "table" then
          for mk, mv in pairs(src) do
            if map[mk] == nil then
              map[mk] = deepcopy(mv)
            end
          end
        end
      end
    end
    return map, nil
  end

  parse_sequence = function(base_indent)
    local arr = {}
    while true do
      local nxt = peek()
      if not nxt or nxt.indent < base_indent then break end
      if nxt.indent > base_indent then
        return nil, string.format("yaml: line %d: unexpected indentation in sequence (expected %d, got %d)", nxt.ln, base_indent, nxt.indent)
      end
      if not is_seq_item(nxt.text) then break end
      idx = idx + 1

      local after_dash = nxt.text:sub(2)
      local sp = after_dash:match("^(%s*)") or ""
      local rest = after_dash:sub(#sp + 1)
      local rest_clean = strip_inline_comment(rest)

      if rest_clean == "" then
        local child = peek()
        if child and child.indent > base_indent then
          local v, err = parse_node(child.indent)
          if err then return nil, err end
          arr[#arr + 1] = v
        else
          arr[#arr + 1] = nil
        end
      else
        local content_col = base_indent + 1 + #sp
        if is_seq_item(rest) then
          -- Nested inline sequence item: "- - a"
          local sub_line = { indent = content_col, text = rest, raw = nxt.raw, ln = nxt.ln }
          idx = idx - 1
          lines[idx] = sub_line
          local v, err = parse_sequence(content_col)
          if err then return nil, err end
          arr[#arr + 1] = v
        elseif rest_clean:sub(1, 1) ~= "[" and rest_clean:sub(1, 1) ~= "{" and find_mapping_colon(rest) then
          -- Inline mapping starting on same line as "-": "- name: Foo"
          local virt = { indent = content_col, text = rest, raw = nxt.raw, ln = nxt.ln }
          local v, err = parse_mapping(content_col, virt)
          if err then return nil, err end
          arr[#arr + 1] = v
        else
          local v, err = parse_inline_or_nested(rest, base_indent, nxt.ln)
          if err then return nil, err end
          arr[#arr + 1] = v
        end
      end
    end
    return arr, nil
  end

  parse_node = function(expected_indent)
    local nxt = peek()
    if not nxt then return nil, nil end
    local ind = expected_indent or nxt.indent
    if is_seq_item(nxt.text) then
      return parse_sequence(ind)
    end
    local clean = strip_inline_comment(nxt.text)
    local first = clean:sub(1, 1)
    if first == "[" or first == "{" then
      idx = idx + 1
      local flow_src, ferr = collect_flow_text(clean, nxt.ln)
      if ferr then return nil, ferr end
      return parse_flow(flow_src, nxt.ln, anchors)
    end
    if find_mapping_colon(nxt.text) then
      return parse_mapping(ind, nil)
    end
    idx = idx + 1
    return parse_scalar_token(nxt.text, nxt.ln, anchors)
  end

  local root, err = parse_node(lines[1].indent)
  if err then return nil, err end
  if idx <= #lines then
    return nil, string.format("yaml: line %d: unexpected trailing content '%s'", lines[idx].ln, lines[idx].text)
  end
  return root, nil
end

-- ============================================================================
-- ENCODER
-- ============================================================================

local RESERVED_WORDS = {
  ["true"] = true, ["false"] = true, ["null"] = true, ["~"] = true,
  ["yes"] = true, ["no"] = true, ["on"] = true, ["off"] = true,
  ["y"] = true, ["n"] = true,
  [".inf"] = true, ["+.inf"] = true, ["-.inf"] = true, [".nan"] = true,
}

local function needs_quoting(s)
  if s == "" then return true end
  if s:match("^%s") or s:match("%s$") then return true end
  if RESERVED_WORDS[s:lower()] then return true end
  -- Looks numeric (int, float, hex)
  if is_yaml_number(s) then
    return true
  end
  -- Starts with YAML indicator
  if s:sub(1, 1) == "-" or s:sub(1, 1) == "?" or s:sub(1, 1) == ":" then
    return true
  end
  -- Contains characters unsafe in unquoted YAML scalars/keys
  if s:find('[:#%{%}%[%],&%*!|>\'"%%@`\\?\n\r\t]') then
    return true
  end
  -- Control characters
  if s:find("[%z\1-\31\127]") then
    return true
  end
  return false
end

local function quote_string(s)
  local escaped = s:gsub('[\\"\n\r\t\b\f%z\1-\31]', function(c)
    if c == "\\" then return "\\\\"
    elseif c == '"' then return '\\"'
    elseif c == "\n" then return "\\n"
    elseif c == "\r" then return "\\r"
    elseif c == "\t" then return "\\t"
    elseif c == "\b" then return "\\b"
    elseif c == "\f" then return "\\f"
    elseif c == "\0" then return "\\0"
    else return string.format("\\x%02x", string.byte(c))
    end
  end)
  return '"' .. escaped .. '"'
end

local function format_string(s)
  if needs_quoting(s) then
    return quote_string(s)
  end
  return s
end

local function format_number(v)
  if v ~= v then return ".nan" end
  if v == math.huge then return ".inf" end
  if v == -math.huge then return "-.inf" end
  if math.type and math.type(v) == "integer" then
    return string.format("%d", v)
  end
  if v % 1 == 0 and math.abs(v) < 9007199254740992 then
    return string.format("%.0f", v)
  end
  return tostring(v)
end

local function format_scalar(v)
  local t = type(v)
  if t == "nil" then return "null"
  elseif t == "boolean" then return v and "true" or "false"
  elseif t == "number" then return format_number(v)
  elseif t == "string" then return format_string(v)
  end
  return quote_string(tostring(v))
end

local function format_key(k)
  if type(k) == "number" then
    return format_number(k)
  elseif type(k) == "boolean" then
    return k and '"true"' or '"false"'
  end
  return format_string(tostring(k))
end

local function is_pure_sequence(tbl, parent_key, opts)
  if opts and opts.force_map_keys and parent_key and opts.force_map_keys[parent_key] then
    return false
  end
  local count = 0
  local max_i = 0
  for k in pairs(tbl) do
    if type(k) ~= "number" or k < 1 or k % 1 ~= 0 then
      return false
    end
    count = count + 1
    if k > max_i then max_i = k end
  end
  if count == 0 then
    return opts and opts.empty_seq_keys and parent_key and opts.empty_seq_keys[parent_key] == true or false
  end
  return count == max_i
end

local function ordered_keys(tbl, parent_key, opts)
  local keys = {}
  local seen = {}
  local pref = nil
  if opts and opts.key_order then
    if type(opts.key_order) == "function" then
      pref = opts.key_order(parent_key, tbl)
    elseif type(opts.key_order) == "table" then
      pref = opts.key_order[parent_key or "_root"] or opts.key_order["_default"]
    end
  end
  if type(pref) == "table" then
    for _, k in ipairs(pref) do
      if tbl[k] ~= nil and not seen[k] then
        keys[#keys + 1] = k
        seen[k] = true
      end
    end
  end
  local rest = {}
  for k in pairs(tbl) do
    if not seen[k] then
      rest[#rest + 1] = k
    end
  end
  table.sort(rest, function(a, b)
    local ta, tb = type(a), type(b)
    if ta ~= tb then return ta < tb end
    if ta == "number" then return a < b end
    return tostring(a) < tostring(b)
  end)
  for _, k in ipairs(rest) do
    keys[#keys + 1] = k
  end
  return keys
end

local function is_empty_table(tbl)
  return next(tbl) == nil
end

function M.encode(value, opts)
  opts = opts or {}
  local step = opts.indent or 2
  local out = {}

  local function emit_node(v, level, parent_key, inline_first)
    local pad = string.rep(" ", level)
    if type(v) ~= "table" then
      out[#out + 1] = (inline_first and "" or pad) .. format_scalar(v) .. "\n"
      return
    end

    if is_empty_table(v) then
      local empty_tok = is_pure_sequence(v, parent_key, opts) and "[]" or "{}"
      out[#out + 1] = (inline_first and "" or pad) .. empty_tok .. "\n"
      return
    end

    if is_pure_sequence(v, parent_key, opts) then
      for i = 1, #v do
        local item = v[i]
        local prefix = (i == 1 and inline_first) and "- " or (pad .. "- ")
        if type(item) ~= "table" then
          out[#out + 1] = prefix .. format_scalar(item) .. "\n"
        elseif is_empty_table(item) then
          out[#out + 1] = prefix .. "{}\n"
        else
          out[#out + 1] = prefix
          emit_node(item, level + 2, parent_key and (parent_key .. "_item") or nil, true)
        end
      end
      return
    end

    -- Mapping
    local keys = ordered_keys(v, parent_key, opts)
    for i, k in ipairs(keys) do
      local val = v[k]
      local line_pad = (i == 1 and inline_first) and "" or pad
      local kstr = format_key(k)
      local child_ctx = type(k) == "string" and k or (parent_key and (parent_key .. "_entry") or nil)
      -- Avoid treating snapshots[i].targets as an empty sequence if empty
      if parent_key == "snapshots_entry" and k == "targets" then
        child_ctx = "snapshot_targets"
      end
      if type(val) ~= "table" then
        out[#out + 1] = line_pad .. kstr .. ": " .. format_scalar(val) .. "\n"
      elseif is_empty_table(val) then
        local empty_tok = is_pure_sequence(val, child_ctx, opts) and "[]" or "{}"
        out[#out + 1] = line_pad .. kstr .. ": " .. empty_tok .. "\n"
      else
        out[#out + 1] = line_pad .. kstr .. ":\n"
        emit_node(val, level + step, child_ctx, false)
      end
    end
  end

  emit_node(value, 0, nil, false)
  return table.concat(out)
end

function M.load_file(path)
  local f, err = io.open(path, "r")
  if not f then return nil, err end
  local content = f:read("*a")
  f:close()
  return M.decode(content)
end

function M.save_file(value, path, opts)
  local encoded, err = M.encode(value, opts)
  if not encoded then return false, err end
  local tmp = path .. ".tmp"
  local f, ferr = io.open(tmp, "w")
  if not f then return false, ferr end
  f:write(encoded)
  f:close()
  local ok_ren, ren_err = os.rename(tmp, path)
  if not ok_ren then return false, ren_err end
  return true
end

return M
