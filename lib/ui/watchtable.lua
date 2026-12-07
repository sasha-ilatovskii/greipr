-- Reactive observable table wrapper.
-- Uses norns's native container/watchtable when available, with a pure-Lua fallback for desktop tests.

local M = {}

local ok, norns_wt = pcall(require, "container/watchtable")
if ok and type(norns_wt) == "table" and type(norns_wt.new) == "function" then
  M.new = norns_wt.new
  return M
end

function M.new(initial, on_change)
  local backing = {}
  for k, v in pairs(initial or {}) do
    backing[k] = v
  end
  local proxy = {}
  setmetatable(proxy, {
    __index = function(_, k)
      return backing[k]
    end,
    __newindex = function(_, k, v)
      if backing[k] ~= v then
        backing[k] = v
        if type(on_change) == "function" then
          on_change(k, v)
        end
      end
    end,
    __pairs = function()
      return pairs(backing)
    end,
  })
  return proxy
end

return M
