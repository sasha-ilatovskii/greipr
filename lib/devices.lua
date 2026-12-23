-- Registry of supported Elektron devices (Digitakt II & Digitakt I).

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

local dt2 = load_local("device_dt2", "lib.device_dt2")
local dt1 = load_local("device_dt1", "lib.device_dt1")

local M = {}

M.DEFAULT_ID = "dt2"
M.ORDER = { "dt2", "dt1" }

local BY_ID = {
  dt2 = dt2,
  dt1 = dt1,
}

local BY_PRODUCT_ID = {
  [dt2.product_id] = dt2,
  [dt1.product_id] = dt1,
}

local BY_FAMILY = {
  [dt2.sysex_family] = dt2,
  [dt1.sysex_family] = dt1,
}

function M.exists(id)
  return type(id) == "string" and BY_ID[id] ~= nil
end

function M.get(id)
  if id == nil or id == "" then
    return BY_ID[M.DEFAULT_ID]
  end
  return BY_ID[id]
end

function M.by_product_id(pid)
  return pid and BY_PRODUCT_ID[pid] or nil
end

function M.by_family(fam)
  return fam and BY_FAMILY[fam] or nil
end

function M.list()
  local out = {}
  for _, id in ipairs(M.ORDER) do
    out[#out + 1] = BY_ID[id]
  end
  return out
end

function M.is_known_family(fam)
  return fam ~= nil and BY_FAMILY[fam] ~= nil
end

return M
