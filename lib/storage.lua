-- Persistent storage for greipr config, session, and YAML mapping profiles.
-- Internal runtime files (config.lua, session.lua) use norns tab.save / tab.load
-- with a pure-Lua fallback for desktop tests.
-- User-facing mapping profiles are stored and imported strictly as YAML (.yaml / .yml).

local M = {}

local function load_local(rel_path, mod_name)
  local info = debug.getinfo(1, "S")
  local src = info and info.source or ""
  if string.sub(src, 1, 1) == "@" then
    local dir = string.match(src, "^@(.+)/[^/]+%.lua$")
    if dir then
      local chunk, err = loadfile(dir .. "/" .. rel_path .. ".lua")
      if chunk then return chunk() end
      error("greipr: failed loading " .. rel_path .. ": " .. tostring(err))
    end
  end
  return require(mod_name)
end

local yaml = load_local("yaml", "lib.yaml")

local PROFILE_YAML_OPTS = {
  indent = 2,
  force_map_keys = { snapshots = true, values = true, snapshot_targets = true, excluded = true, snap_exclude = true },
  empty_seq_keys = { mappings = true, feedback_rules = true, targets = true, dests = true },
  key_order = {
    _root = { "schema", "device", "updated_at", "mappings", "feedback_rules", "snapshots", "snap_exclude" },
    mappings_item = { "id", "name", "enabled", "snap_include", "source", "targets" },
    source = {
      "port", "type", "enc_fmt", "channel", "number", "mode", "note_thru",
      "gate_type", "gate_port", "gate_channel", "gate_number", "gate_timeout_ms", "gate_note_thru",
      "track", "parameter_id",
    },
    targets_item = {
      "track", "parameter_id", "mode", "min", "max", "range_rel", "curve", "invert",
      "mom", "enc_scale", "nudge_step", "nudge_cycle", "nudge_values", "attr_beats", "attr_return",
      "meta_arg", "meta_arg2",
    },
    feedback_rules_item = { "id", "name", "enabled", "source", "dests", "dest", "fb_mode", "min", "max", "out_val", "threshold", "invert" },
    dests_item = { "port", "type", "channel", "number", "fb_mode", "min", "max", "out_val", "threshold", "invert" },
    dest = { "port", "type", "channel", "number", "fb_mode", "min", "max", "out_val", "threshold", "invert" },
    snapshots_entry = { "ts", "count", "values", "targets", "excluded" },
  },
}

local function has_norns_tab()
  return type(_G.tab) == "table" and type(_G.tab.save) == "function" and type(_G.tab.load) == "function"
end

local function make_dir(path)
  if type(_G.util) == "table" and type(_G.util.make_dir) == "function" then
    _G.util.make_dir(path)
  else
    os.execute(string.format('mkdir -p %q', path))
  end
end

local function file_exists(path)
  local f = io.open(path, "r")
  if f then
    f:close()
    return true
  end
  return false
end

local function serialize_value(v, indent)
  indent = indent or ""
  local t = type(v)
  if t == "number" or t == "boolean" then
    return tostring(v)
  elseif t == "string" then
    return string.format("%q", v)
  elseif t == "table" then
    local parts = { "{\n" }
    local next_indent = indent .. "  "
    local is_array = (#v > 0)
    if is_array then
      for i = 1, #v do
        parts[#parts + 1] = next_indent .. serialize_value(v[i], next_indent) .. ",\n"
      end
    end
    local keys = {}
    for k in pairs(v) do
      if not (is_array and type(k) == "number" and k >= 1 and k <= #v and k % 1 == 0) then
        keys[#keys + 1] = k
      end
    end
    table.sort(keys, function(a, b) return tostring(a) < tostring(b) end)
    for _, k in ipairs(keys) do
      local key_str
      if type(k) == "string" and string.match(k, "^[%a_][%w_]*$") then
        key_str = k
      else
        key_str = "[" .. serialize_value(k) .. "]"
      end
      parts[#parts + 1] = next_indent .. key_str .. " = " .. serialize_value(v[k], next_indent) .. ",\n"
    end
    parts[#parts + 1] = indent .. "}"
    return table.concat(parts)
  end
  return "nil"
end

local function save_table(tbl, path)
  local tmp = path .. ".tmp"
  if has_norns_tab() then
    local ok = pcall(_G.tab.save, tbl, tmp)
    if ok and file_exists(tmp) then
      os.rename(tmp, path)
      return true
    end
  end
  local f, err = io.open(tmp, "w")
  if not f then return false, err end
  f:write("return " .. serialize_value(tbl) .. "\n")
  f:close()
  local ok_ren, ren_err = os.rename(tmp, path)
  if not ok_ren then return false, ren_err end
  return true
end

local function load_table(path)
  if not file_exists(path) then return nil end
  if has_norns_tab() then
    local ok, res = pcall(_G.tab.load, path)
    if ok and type(res) == "table" then return res end
  end
  local chunk = loadfile(path, "t", {})
  if not chunk then return nil end
  local ok, res = pcall(chunk)
  if ok and type(res) == "table" then return res end
  return nil
end

local function load_yaml_table(path)
  if not file_exists(path) then return nil, "File not found" end
  local data, err = yaml.load_file(path)
  if err then return nil, err end
  if type(data) ~= "table" then
    return nil, "Profile YAML root must be a mapping"
  end
  return data, nil
end

local function match_yaml_basename(filename)
  return string.match(filename, "^(.+)%.[yY][aA]?[mM][lL]$")
end

M.PROFILE_YAML_OPTS = PROFILE_YAML_OPTS

function M.encode_profile_yaml(data)
  return yaml.encode(data, PROFILE_YAML_OPTS)
end

function M.decode_profile_yaml(str)
  local data, err = yaml.decode(str)
  if err then return nil, err end
  if type(data) ~= "table" then
    return nil, "Profile YAML root must be a mapping"
  end
  return data, nil
end

function M.new(base_dir)
  local root = base_dir
  if not root then
    if type(_G._path) == "table" and _G._path.data then
      root = _G._path.data .. "greipr"
    else
      root = "/tmp/greipr_data"
    end
  end
  local profiles_dir = root .. "/profiles"
  local import_dir = root .. "/import"

  local store = {}
  local dirs_ready = false

  function store.ensure_dirs()
    if dirs_ready then return end
    make_dir(root)
    make_dir(profiles_dir)
    make_dir(import_dir)
    dirs_ready = true
  end

  function store.encode_profile_yaml(data)
    return M.encode_profile_yaml(data)
  end

  function store.decode_profile_yaml(str)
    return M.decode_profile_yaml(str)
  end

  function store.load_profile_file(path)
    return load_yaml_table(path)
  end

  function store.save_config(cfg)
    store.ensure_dirs()
    return save_table(cfg, root .. "/config.lua")
  end

  function store.load_config()
    return load_table(root .. "/config.lua")
  end

  function store.save_session(session_tbl)
    store.ensure_dirs()
    return save_table(session_tbl, root .. "/session.lua")
  end

  function store.load_session()
    return load_table(root .. "/session.lua")
  end

  function store.profile_path(name)
    local safe = tostring(name or "profile"):gsub("[^%w_%-]", "_")
    if safe == "" then safe = "profile" end
    return profiles_dir .. "/" .. safe .. ".yaml", safe
  end

  local function resolve_existing_profile_path(name)
    local path, safe = store.profile_path(name)
    if file_exists(path) then return path, safe end
    local yml_path = profiles_dir .. "/" .. safe .. ".yml"
    if file_exists(yml_path) then return yml_path, safe end
    return path, safe
  end

  function store.save_profile(name, data)
    store.ensure_dirs()
    local path, safe = store.profile_path(name)
    local copy = {}
    for k, v in pairs(data or {}) do copy[k] = v end
    copy.updated_at = tonumber(copy.updated_at) or os.time()
    yaml.save_file(copy, path, PROFILE_YAML_OPTS)
    local legacy_yml = profiles_dir .. "/" .. safe .. ".yml"
    if file_exists(legacy_yml) then
      os.remove(legacy_yml)
    end
    return safe
  end

  function store.load_profile(name)
    local path = resolve_existing_profile_path(name)
    return load_yaml_table(path)
  end

  function store.delete_profile(name)
    local path, safe = store.profile_path(name)
    local yml_path = profiles_dir .. "/" .. safe .. ".yml"
    local removed = false
    if file_exists(path) then
      os.remove(path)
      removed = true
    end
    if file_exists(yml_path) then
      os.remove(yml_path)
      removed = true
    end
    return removed
  end

  local function scan_dir(dir)
    local files = {}
    if type(_G.util) == "table" and type(_G.util.scandir) == "function" then
      files = _G.util.scandir(dir) or {}
    else
      local handle = io.popen(string.format('ls -1 %q 2>/dev/null', dir))
      if handle then
        for line in handle:lines() do
          files[#files + 1] = line
        end
        handle:close()
      end
    end
    return files
  end

  -- Validates and imports a standalone .yaml / .yml profile file into profiles/<name>.yaml.
  function store.validate_and_import_file(src_path, target_name, validator_fn)
    store.ensure_dirs()
    local data, load_err = load_yaml_table(src_path)
    if not data then
      return false, { ok = false, errors = { load_err or "Invalid YAML profile or unreadable file" }, warnings = {} }
    end
    if validator_fn then
      local report = validator_fn(data)
      if not report or not report.ok then
        return false, report or { ok = false, errors = { "Validation failed" }, warnings = {} }
      end
      local safe = store.save_profile(target_name, data)
      return true, { name = safe, report = report }
    end
    local safe = store.save_profile(target_name, data)
    return true, { name = safe, report = { ok = true, errors = {}, warnings = {} } }
  end

  -- Scans import/*.yaml and import/*.yml, validates each file, moves valid ones into profiles/, and logs errors to .err.txt.
  function store.import_inbox(validator_fn)
    store.ensure_dirs()
    local files = scan_dir(import_dir)
    local imported, failed = {}, {}
    for _, line in ipairs(files) do
      local name = match_yaml_basename(line)
      if name then
        local src_path = import_dir .. "/" .. line
        local ok, res = store.validate_and_import_file(src_path, name, validator_fn)
        if ok then
          os.remove(src_path)
          os.remove(src_path .. ".err.txt")
          imported[#imported + 1] = res.name
        else
          local f = io.open(src_path .. ".err.txt", "w")
          if f then
            f:write(table.concat((res and res.errors) or { "Validation failed" }, "\n") .. "\n")
            f:close()
          end
          failed[#failed + 1] = { file = line, errors = (res and res.errors) or {} }
        end
      end
    end
    return imported, failed
  end

  function store.list_profile_entries(sort_mode, device_filter)
    store.ensure_dirs()
    local entries = {}
    local seen = {}
    local files = scan_dir(profiles_dir)
    for _, line in ipairs(files) do
      local name = match_yaml_basename(line)
      if name and not seen[name] then
        seen[name] = true
        local path = resolve_existing_profile_path(name)
        local tbl = load_yaml_table(path)
        local dev = (tbl and type(tbl.device) == "string" and tbl.device ~= "") and tbl.device or "dt2"
        if not device_filter or dev == device_filter then
          entries[#entries + 1] = {
            name = name,
            device = dev,
            updated_at = (tbl and tonumber(tbl.updated_at)) or 0,
          }
        end
      end
    end

    sort_mode = sort_mode or "date_desc"
    table.sort(entries, function(a, b)
      if sort_mode == "date_desc" then
        if a.updated_at ~= b.updated_at then return a.updated_at > b.updated_at end
        return a.name > b.name
      elseif sort_mode == "date_asc" then
        if a.updated_at ~= b.updated_at then return a.updated_at < b.updated_at end
        return a.name < b.name
      elseif sort_mode == "name_desc" then
        return a.name > b.name
      else
        return a.name < b.name
      end
    end)
    return entries
  end

  function store.list_profiles(sort_mode, device_filter)
    local entries = store.list_profile_entries(sort_mode, device_filter)
    local names = {}
    for i, e in ipairs(entries) do
      names[i] = e.name
    end
    return names
  end

  function store.generate_profile_name(now_ts)
    local base = os.date("%y%m%d%H%M", now_ts or os.time())
    local existing = {}
    for _, name in ipairs(store.list_profiles()) do
      existing[name] = true
    end
    if not existing[base] then
      return base
    end
    local n = 2
    while existing[base .. "_" .. n] do
      n = n + 1
    end
    return base .. "_" .. n
  end

  return store
end

return M
