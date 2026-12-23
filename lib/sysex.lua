-- Read-only Elektron Digitakt I & II SysEx protocol & dump decoder.
-- Only builds API queries (0x01, 0x02) and read-only dump requests (0x60..0x6e).
-- Contains NO SysEx dump-write (0x5n) code path.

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

local devices = load_local("devices", "lib.devices")
local DEFAULT_DEV = devices.get("dt2")

local M = {}

M.ELECTRON_MFR = { 0x00, 0x20, 0x3C }
M.FAMILY_DIGITAKT_II = 0x14
M.FAMILY_DIGITAKT_I = 0x0A
M.PRODUCT_ID_DIGITAKT_II = 42
M.PRODUCT_ID_DIGITAKT_I = 12

M.API_TAG = 0x10
M.API_DEVICE = 0x01
M.API_VERSION = 0x02
M.API_RESPONSE = 0x80

M.PATTERN_KIT_REQUEST = 0x60
M.PATTERN_KIT_RESPONSE = 0x50
M.KIT_REQUEST = 0x62
M.KIT_RESPONSE = 0x52
M.PROJECT_SETTINGS_REQUEST = 0x64
M.PROJECT_SETTINGS_RESPONSE = 0x54
M.ACTIVE_PATTERN_KIT_REQUEST = 0x68
M.ACTIVE_PATTERN_KIT_RESPONSE = 0x58
M.ACTIVE_KIT_REQUEST = 0x6A
M.ACTIVE_KIT_RESPONSE = 0x5A
M.KIT_TRACK_SOUND_REQUEST = 0x6B
M.KIT_TRACK_SOUND_RESPONSE = 0x5B

M.PROJECT_SETTINGS_VERSION = 2
M.SETTINGS_ACTIVE_TRACK_OFF = 7
M.SETTINGS_ACTIVE_PATTERN_OFF = 11
M.SETTINGS_AUTO_CH_OFF = 27
M.SETTINGS_TRACK_CH_START = 28
M.SETTINGS_FX_CH_OFF = 44
M.SETTINGS_PROG_CH_IN_CH_OFF = 45
M.SETTINGS_PROG_CH_OUT_CH_OFF = 46
M.SETTINGS_INPUT_FROM_OFF = 49
M.SETTINGS_OUTPUT_TO_OFF = 50
M.SETTINGS_PARAM_OUTPUT_OFF = 51
M.SETTINGS_CLOCK_RX_OFF = 52
M.SETTINGS_CLOCK_TX_OFF = 53
M.SETTINGS_TRANSPORT_RX_OFF = 54
M.SETTINGS_TRANSPORT_TX_OFF = 55
M.SETTINGS_PROG_CH_RX_OFF = 56
M.SETTINGS_PROG_CH_TX_OFF = 57
M.SETTINGS_TRIG_KEY_DEST_OFF = 62
M.SETTINGS_ENCODER_DEST_OFF = 64
M.SETTINGS_MUTE_DEST_OFF = 65
M.SETTINGS_OUTPUT_CH_OFF = 66

M.PATTERN_SIZE = 89088
M.KIT_MAGIC = 0xBEEFBACE
M.SOUND_MAGIC_HEAD = 0xBEEFBACE
M.SOUND_MAGIC_FOOT = 0xBACEF00C
M.SOUND_WRAPPER = 5

local PATTERN_TRACK_START = 4
local PATTERN_TRACK_SIZE = 1184

local KIT_SPECS = {
  [3] = { size = 10240, sounds_offset = 60, sound_size = 341 },
  [4] = { size = 22528, sounds_offset = 60, sound_size = 1109 },
}

function M.uint14(value)
  return { (value >> 7) & 0x7F, value & 0x7F }
end

function M.checksum14(bytes, start_idx, end_idx)
  local sum = 0
  start_idx = start_idx or 1
  end_idx = end_idx or #bytes
  for i = start_idx, end_idx do
    sum = (sum + bytes[i]) & 0x3FFF
  end
  return sum
end

function M.encode7(bytes)
  local out = {}
  local len = #bytes
  local i = 1
  while i <= len do
    local head = 0
    local group = {}
    for bit = 0, 6 do
      if i + bit <= len then
        local b = bytes[i + bit]
        head = head | ((b & 0x80) >> (bit + 1))
        group[#group + 1] = b & 0x7F
      end
    end
    out[#out + 1] = head
    for j = 1, #group do
      out[#out + 1] = group[j]
    end
    i = i + 7
  end
  return out
end

function M.decoded7_len(enc_start, enc_end)
  local span = enc_end - enc_start + 1
  if span <= 0 then return 0 end
  local rem = span % 8
  if rem == 1 then
    return nil, "invalid 7-bit data: trailing header byte without data"
  end
  local extra = rem > 0 and (rem - 1) or 0
  return (span // 8) * 7 + extra
end

function M.decode7(bytes, start_idx, end_idx)
  start_idx = start_idx or 1
  end_idx = end_idx or #bytes
  local dec_len, err = M.decoded7_len(start_idx, end_idx)
  if not dec_len then return nil, err end
  if dec_len == 0 then return {} end
  local out = {}
  local out_idx = 0
  local i = start_idx
  while i <= end_idx do
    local head = bytes[i]
    local limit = math.min(i + 7, end_idx)
    for k = i + 1, limit do
      local shift = k - i
      out_idx = out_idx + 1
      out[out_idx] = (bytes[k] & 0x7F) | ((head << shift) & 0x80)
    end
    i = i + 8
  end
  return out
end

-- O(1) random-access read of a single 8-bit byte (0-based decoded offset) directly
-- from a 7-bit encoded SysEx frame without allocating the full decoded payload.
function M.decode7_byte(raw, enc_start, enc_end, raw_off0)
  if raw_off0 < 0 then return nil end
  local group = raw_off0 // 7
  local rem = raw_off0 % 7
  local head_idx = enc_start + group * 8
  local data_idx = head_idx + 1 + rem
  if data_idx > enc_end then return nil end
  local head = raw[head_idx]
  local data = raw[data_idx]
  if not head or not data then return nil end
  return (data & 0x7F) | ((head << (rem + 1)) & 0x80)
end

function M.build_api_request(message_id, api_id)
  local body = {
    (message_id >> 8) & 0xFF,
    message_id & 0xFF,
    0,
    0,
    api_id & 0xFF,
  }
  local encoded = M.encode7(body)
  local msg = { 0xF0, M.ELECTRON_MFR[1], M.ELECTRON_MFR[2], M.ELECTRON_MFR[3], M.API_TAG, 0x00 }
  for i = 1, #encoded do
    msg[#msg + 1] = encoded[i]
  end
  msg[#msg + 1] = 0xF7
  return msg
end

local function resolve_dev(dev_or_params)
  if type(dev_or_params) == "table" then
    if dev_or_params.sysex and dev_or_params.id then
      return dev_or_params
    end
    if dev_or_params._device then
      return dev_or_params._device
    end
  elseif type(dev_or_params) == "string" then
    local d = devices.get(dev_or_params)
    if d then return d end
  end
  return DEFAULT_DEV
end

local function resolve_spec(dev_or_params)
  return resolve_dev(dev_or_params).sysex
end

function M.build_dump_request(dump_type, slot, family)
  assert(type(dump_type) == "number" and dump_type >= 0x60 and dump_type <= 0x6E,
    "refusing non-read dump opcode")
  slot = math.max(0, math.min(127, math.floor(slot or 0)))
  local fam = family
  if type(fam) == "table" then
    fam = resolve_spec(fam).family
  elseif fam == nil then
    fam = M.FAMILY_DIGITAKT_II
  end
  local msg = {
    0xF0,
    M.ELECTRON_MFR[1], M.ELECTRON_MFR[2], M.ELECTRON_MFR[3],
    fam,
    0x00,
    dump_type,
    0x01,
    0x01,
    slot,
    0x00, 0x00, -- uint14(0)
    0x00, 0x05, -- uint14(5)
    0xF7,
  }
  return msg
end

local function read_c_string(bytes, start_idx, max_idx)
  local chars = {}
  local i = start_idx or 1
  local limit = max_idx or #bytes
  while i <= limit and bytes[i] ~= 0 do
    chars[#chars + 1] = string.char(bytes[i])
    i = i + 1
  end
  return table.concat(chars), i + 1
end

function M.parse_frame(raw, opts)
  local n = #raw
  if n < 6 or raw[1] ~= 0xF0 or raw[n] ~= 0xF7 then
    return { kind = "invalid" }
  end
  if raw[2] ~= M.ELECTRON_MFR[1] or raw[3] ~= M.ELECTRON_MFR[2] or raw[4] ~= M.ELECTRON_MFR[3] then
    return { kind = "foreign" }
  end

  -- Elektron API response (0x10 0x00 ...)
  if raw[5] == M.API_TAG and raw[6] == 0x00 then
    local body, err = M.decode7(raw, 7, n - 1)
    if not body or #body < 5 then
      return { kind = "invalid", error = err }
    end
    local args = {}
    for i = 6, #body do
      args[#args + 1] = body[i]
    end
    return {
      kind = "api",
      message_id = (body[1] << 8) | body[2],
      response_id = (body[3] << 8) | body[4],
      api_id = body[5],
      args = args,
    }
  end

  -- Dump response (e.g. Pattern+Kit 0x50, Kit 0x52, Active Kit Track Sound 0x5B)
  if raw[6] == 0x00 and n >= 15 then
    local enc_start = 11
    local enc_end = n - 5
    local enc_len = enc_end - enc_start + 1
    local expected_sum = ((raw[n - 4] & 0x7F) << 7) | (raw[n - 3] & 0x7F)
    local expected_count = ((raw[n - 2] & 0x7F) << 7) | (raw[n - 1] & 0x7F)
    local checksum_ok = M.checksum14(raw, enc_start, enc_end) == expected_sum
    local count_ok = ((enc_len + 5) & 0x3FFF) == expected_count

    if not checksum_ok or not count_ok then
      return {
        kind = "dump",
        family = raw[5],
        type = raw[7],
        slot = raw[10],
        checksum_ok = checksum_ok,
        count_ok = count_ok,
      }
    end

    local dec_len, err = M.decoded7_len(enc_start, enc_end)
    if not dec_len then
      return {
        kind = "dump",
        family = raw[5],
        type = raw[7],
        slot = raw[10],
        checksum_ok = checksum_ok,
        count_ok = false,
        error = err,
      }
    end

    if opts and opts.lazy then
      return {
        kind = "dump",
        family = raw[5],
        type = raw[7],
        slot = raw[10],
        checksum_ok = checksum_ok,
        count_ok = true,
        decoded_len = dec_len,
        raw = raw,
        enc_start = enc_start,
        enc_end = enc_end,
      }
    end

    local payload, dec_err = M.decode7(raw, enc_start, enc_end)
    return {
      kind = "dump",
      family = raw[5],
      type = raw[7],
      slot = raw[10],
      checksum_ok = checksum_ok,
      count_ok = count_ok and (payload ~= nil),
      decoded_len = payload and #payload or 0,
      payload = payload,
      error = dec_err,
    }
  end

  return { kind = "unknown" }
end

function M.parse_device_args(args)
  if not args or #args < 2 then
    return nil, "", {}
  end
  local product_id = args[1]
  local count = args[2] or 0
  local ids_end = 2 + count
  if #args < ids_end then
    return product_id, "", {}
  end
  local supported_ids = {}
  for i = 3, ids_end do
    supported_ids[#supported_ids + 1] = args[i]
  end
  local name = read_c_string(args, ids_end + 1)
  return product_id, name, supported_ids
end

function M.parse_version_args(args)
  if not args or #args == 0 then
    return "", ""
  end
  local build, next_idx = read_c_string(args, 1)
  local version = read_c_string(args, next_idx)
  return build, version
end

local function make_reader(frame_or_payload)
  if type(frame_or_payload) == "table" and frame_or_payload.sparse then
    local sp = frame_or_payload.sparse
    local dec_len = frame_or_payload.decoded_len or 0
    local function u8(off0)
      if off0 < 0 or off0 >= dec_len then return nil end
      return sp[off0]
    end
    local function u16be(off0)
      local hi = u8(off0)
      local lo = u8(off0 + 1)
      if not hi or not lo then return nil end
      return (hi << 8) | lo
    end
    local function u32be(off0)
      local b0, b1, b2, b3 = u8(off0), u8(off0 + 1), u8(off0 + 2), u8(off0 + 3)
      if not b0 or not b1 or not b2 or not b3 then return nil end
      return (b0 << 24) | (b1 << 16) | (b2 << 8) | b3
    end
    return { len = dec_len, u8 = u8, u16be = u16be, u32be = u32be, sound_foot_off = frame_or_payload.sound_foot_off }
  end

  if type(frame_or_payload) == "table" and frame_or_payload.raw then
    local raw = frame_or_payload.raw
    local enc_start = frame_or_payload.enc_start
    local enc_end = frame_or_payload.enc_end
    local dec_len = frame_or_payload.decoded_len or 0
    local function u8(off0)
      if off0 < 0 or off0 >= dec_len then return nil end
      return M.decode7_byte(raw, enc_start, enc_end, off0)
    end
    local function u16be(off0)
      local hi = u8(off0)
      local lo = u8(off0 + 1)
      if not hi or not lo then return nil end
      return (hi << 8) | lo
    end
    local function u32be(off0)
      local b0, b1, b2, b3 = u8(off0), u8(off0 + 1), u8(off0 + 2), u8(off0 + 3)
      if not b0 or not b1 or not b2 or not b3 then return nil end
      return (b0 << 24) | (b1 << 16) | (b2 << 8) | b3
    end
    return { len = dec_len, u8 = u8, u16be = u16be, u32be = u32be }
  end

  local payload = type(frame_or_payload) == "table" and frame_or_payload.payload or frame_or_payload
  if not payload then return nil end
  local len = #payload
  local function u8(off0)
    if off0 < 0 or off0 >= len then return nil end
    return payload[off0 + 1]
  end
  local function u16be(off0)
    local hi, lo = u8(off0), u8(off0 + 1)
    if not hi or not lo then return nil end
    return (hi << 8) | lo
  end
  local function u32be(off0)
    local b0, b1, b2, b3 = u8(off0), u8(off0 + 1), u8(off0 + 2), u8(off0 + 3)
    if not b0 or not b1 or not b2 or not b3 then return nil end
    return (b0 << 24) | (b1 << 16) | (b2 << 8) | b3
  end
  return { len = len, u8 = u8, u16be = u16be, u32be = u32be }
end

local function eval_bit(set, active_low)
  if active_low then return not set end
  return set
end

local function clamp_param_val(param, val)
  local lo = (param and tonumber(param.min)) or 0
  local hi = (param and tonumber(param.max)) or 127
  if lo > hi then lo, hi = hi, lo end
  if val < lo then return lo end
  if val > hi then return hi end
  return val
end

local function read_param_at(reader, base0, param, track, sx_override)
  local sx = sx_override or (param and param.sysex)
  if not sx or not reader then return nil end
  local pos0 = base0 + sx.offset
  if sx.encoding == "u16be" then
    local stored = reader.u16be(pos0)
    if not stored then return nil end
    local value = stored * (sx.scale or (1 / 256))
    if param.nrpn_tx_steps then return value end
    return clamp_param_val(param, math.floor(value + 0.5))
  elseif sx.encoding == "u16be_field" then
    local raw = reader.u16be(pos0)
    if not raw or raw > sx.raw_max then return nil end
    return clamp_param_val(param, (raw & sx.mask) >> sx.shift)
  elseif sx.encoding == "u16be_track_bit" then
    local raw = reader.u16be(pos0)
    if not raw then return nil end
    local mask = 1 << ((track or 1) - 1)
    local set = (raw & mask) ~= 0
    return eval_bit(set, sx.activeLow) and 1 or 0
  elseif sx.encoding == "bitfield" then
    local raw = reader.u8(pos0)
    if not raw then return nil end
    local set = (raw & sx.mask) ~= 0
    return eval_bit(set, sx.activeLow) and 1 or 0
  else
    local raw = reader.u8(pos0)
    if not raw then return nil end
    if sx.mask then raw = raw & sx.mask end
    if sx.shift then raw = raw >> sx.shift end
    return clamp_param_val(param, raw)
  end
end

local function param_byte_width(sx)
  return (sx.encoding == "u16be" or sx.encoding == "u16be_field" or sx.encoding == "u16be_track_bit") and 2 or 1
end

local function validate_kit_header(reader, kit_base0, spec)
  spec = spec or DEFAULT_DEV.sysex
  if reader.len < kit_base0 + 8 then
    return nil, "truncated kit"
  end
  if spec.kit_has_magic ~= false then
    local expected_magic = spec.kit_magic or M.KIT_MAGIC
    if reader.u32be(kit_base0) ~= expected_magic then
      return nil, "missing kit magic 0xBEEFBACE"
    end
  end
  local ver_off = spec.kit_version_offset or 4
  local kit_ver = reader.u32be(kit_base0 + ver_off)
  local kit_specs = spec.kit_specs or KIT_SPECS
  local kit_spec = kit_specs[kit_ver]
  if not kit_spec then
    return nil, "unsupported kit v" .. tostring(kit_ver)
  end
  if reader.len < kit_base0 + kit_spec.size then
    return nil, "truncated kit v" .. tostring(kit_ver)
  end
  return kit_spec
end

local function measure_sound_size(reader, sound_base0, max_size)
  if reader.sound_foot_off and reader.sound_foot_off >= sound_base0 + 31 then
    return (reader.sound_foot_off - sound_base0) + 1
  end
  local min_off = sound_base0 + 28
  local limit = math.min(reader.len - 4, sound_base0 + (max_size or reader.len) - 4)
  for off = min_off, limit do
    if reader.u32be(off) == M.SOUND_MAGIC_FOOT then
      return (off - sound_base0) + 4
    end
  end
  return nil
end

local function sound_struct_valid(reader, sound_base0, sound_size)
  if reader.u32be(sound_base0) ~= M.SOUND_MAGIC_HEAD then
    return false
  end
  if sound_size then
    return reader.u32be(sound_base0 + sound_size - 4) == M.SOUND_MAGIC_FOOT
  end
  return measure_sound_size(reader, sound_base0) ~= nil
end

-- Reads a single parameter value (0..127) from an unpacked 8-bit Pattern+Kit payload
-- or lazy dump frame. Assumes Kit v4 for DT2 when given a bare payload array.
function M.read_param_from_payload(frame_or_payload, track, param, dev_or_params)
  local dev = resolve_dev(dev_or_params)
  local spec = dev.sysex
  local audio_tracks = dev.audio_tracks or 16
  local is_midi_track = track and track > audio_tracks
  local sx = is_midi_track and (param and (param.midi_sysex or param.sysex)) or (param and param.sysex)
  if not sx or not frame_or_payload then return nil end
  local reader = make_reader(frame_or_payload)
  if not reader then return nil end

  local base0
  if sx.scope == "sound" then
    local kit_spec = validate_kit_header(reader, spec.pattern_size, spec)
    local sound_size = kit_spec and kit_spec.sound_size or 1109
    local sounds_off = kit_spec and kit_spec.sounds_offset or 60
    base0 = spec.pattern_size + sounds_off + (track - 1) * sound_size
  elseif sx.scope == "midi_kit" then
    local midi_off = spec.kit_midi_tracks_offset
    local midi_stride = spec.kit_midi_track_stride
    if not midi_off or not midi_stride or not is_midi_track then return nil end
    base0 = spec.pattern_size + midi_off + (track - audio_tracks - 1) * midi_stride
  elseif sx.scope == "pattern" then
    base0 = (sx.encoding == "u16be_track_bit") and 0 or (spec.pattern_track_start + (track - 1) * spec.pattern_track_size)
  elseif sx.scope == "kit" then
    base0 = sx.trackStride and (spec.pattern_size + (track - 1) * sx.trackStride) or spec.pattern_size
  elseif sx.scope == "settings" then
    base0 = 0
  else
    return nil
  end
  return read_param_at(reader, base0, param, track, sx)
end

local function extract_kit_and_sound(reader, kit_base0, kit_spec, dev, parameters, needed_keys, values)
  local spec = dev.sysex
  local audio_tracks = dev.audio_tracks or 16
  local total_tracks = dev.total_tracks or 16
  local midi_off = kit_spec.midi_tracks_offset or spec.kit_midi_tracks_offset
  local midi_stride = kit_spec.midi_track_stride or spec.kit_midi_track_stride
  local sound_valid = {}

  for _, param in ipairs(parameters) do
    local sx = param.sysex
    if sx then
      if sx.scope == "sound" then
        if sx.offset + param_byte_width(sx) <= kit_spec.sound_size - 4 then
          for track = 1, audio_tracks do
            local key = track .. ":" .. param.id
            if not needed_keys or needed_keys[key] then
              local sbase = kit_base0 + kit_spec.sounds_offset + (track - 1) * kit_spec.sound_size
              if sound_valid[track] == nil then
                sound_valid[track] = sound_struct_valid(reader, sbase, kit_spec.sound_size)
              end
              if sound_valid[track] then
                local v = read_param_at(reader, sbase, param, track, sx)
                if v ~= nil then values[key] = v end
              end
            end
          end
        end
      elseif sx.scope == "kit" then
        if sx.trackStride then
          for track = 1, audio_tracks do
            local key = track .. ":" .. param.id
            if not needed_keys or needed_keys[key] then
              local koff = (track - 1) * sx.trackStride + sx.offset
              if koff + param_byte_width(sx) <= kit_spec.size then
                local v = read_param_at(reader, kit_base0 + (track - 1) * sx.trackStride, param, track, sx)
                if v ~= nil then values[key] = v end
              end
            end
          end
        else
          local key = "FX:" .. param.id
          if (not needed_keys or needed_keys[key]) and sx.offset + param_byte_width(sx) <= kit_spec.size then
            local v = read_param_at(reader, kit_base0, param, nil, sx)
            if v ~= nil then values[key] = v end
          end
        end
      end
    end

    local msx = param.midi_sysex
    if msx and msx.scope == "midi_kit" and midi_off and midi_stride then
      local w = param_byte_width(msx)
      for track = audio_tracks + 1, total_tracks do
        local key = track .. ":" .. param.id
        if not needed_keys or needed_keys[key] then
          local moff = midi_off + (track - audio_tracks - 1) * midi_stride + msx.offset
          if moff + w <= kit_spec.size then
            local v = read_param_at(reader, kit_base0 + midi_off + (track - audio_tracks - 1) * midi_stride, param, track, msx)
            if v ~= nil then values[key] = v end
          end
        end
      end
    end
  end
end

-- Extracts mapped (or all) track values directly from a dump frame (0x50, 0x51, 0x52, 0x54, 0x58, 0x5A, 0x5B)
-- with magic/version validation and O(1) sparse decoding when frame.raw is present.
-- Returns values_table, nil OR nil, error_message.
function M.extract_values_from_frame(frame, parameters, needed_keys, dev_or_params)
  if not frame or frame.kind ~= "dump" then
    return nil, "not a dump frame"
  end
  local reader = make_reader(frame)
  if not reader then
    return nil, "empty dump"
  end

  local dev = resolve_dev(dev_or_params or (frame.family and devices.by_family(frame.family)))
  local spec = dev.sysex
  local audio_tracks = dev.audio_tracks or 16
  local total_tracks = dev.total_tracks or 16
  local values = {}
  local dump_type = frame.type

  if dump_type == M.PATTERN_KIT_RESPONSE or dump_type == M.ACTIVE_PATTERN_KIT_RESPONSE then
    if reader.len < spec.pattern_size + 8 then
      return nil, "truncated pattern+kit"
    end
    local pat_ver = reader.u32be(0)
    if not (spec.pattern_versions and spec.pattern_versions[pat_ver]) then
      return nil, "unsupported pattern v" .. tostring(pat_ver)
    end
    local kit_spec, err = validate_kit_header(reader, spec.pattern_size, spec)
    if not kit_spec then
      return nil, err
    end

    extract_kit_and_sound(reader, spec.pattern_size, kit_spec, dev, parameters, needed_keys, values)
    for _, param in ipairs(parameters) do
      local sx = param.sysex
      if sx and sx.scope == "pattern" then
        local t_hi = (sx.encoding == "u16be_track_bit") and total_tracks or audio_tracks
        for track = 1, t_hi do
          local key = track .. ":" .. param.id
          if not needed_keys or needed_keys[key] then
            local pbase = (sx.encoding == "u16be_track_bit") and 0 or (spec.pattern_track_start + (track - 1) * spec.pattern_track_size)
            local v = read_param_at(reader, pbase, param, track, sx)
            if v ~= nil then values[key] = v end
          end
        end
      end
    end
    return values
  elseif dump_type == M.KIT_RESPONSE or dump_type == M.ACTIVE_KIT_RESPONSE then
    local kit_spec, err = validate_kit_header(reader, 0, spec)
    if not kit_spec then
      return nil, err
    end
    extract_kit_and_sound(reader, 0, kit_spec, dev, parameters, needed_keys, values)
    return values
  elseif dump_type == M.PROJECT_SETTINGS_RESPONSE then
    if reader.len < (spec.settings_min_len or 45) then
      return nil, "truncated settings"
    end
    local ver = reader.u32be(0)
    if not (spec.settings_versions and spec.settings_versions[ver]) then
      return nil, "unsupported settings v" .. tostring(ver)
    end
    for _, param in ipairs(parameters) do
      local sx = param.sysex
      if sx and sx.scope == "settings" and sx.offset + param_byte_width(sx) <= reader.len then
        for track = 1, total_tracks do
          local key = track .. ":" .. param.id
          if not needed_keys or needed_keys[key] then
            local v = read_param_at(reader, 0, param, track, sx)
            if v ~= nil then values[key] = v end
          end
        end
      end
    end
    return values
  elseif dump_type == M.KIT_TRACK_SOUND_RESPONSE then
    local track = (frame.slot or 0) + 1
    local max_slot = spec.sound_max_slot or audio_tracks
    if track < 1 or track > max_slot then
      return nil, "invalid track index"
    end
    local wrapper = spec.sound_wrapper or 0
    local sound_base0 = nil
    if wrapper > 0 and reader.len >= wrapper + 32 and reader.u32be(wrapper) == M.SOUND_MAGIC_HEAD then
      sound_base0 = wrapper
    elseif reader.len >= 32 and reader.u32be(0) == M.SOUND_MAGIC_HEAD then
      sound_base0 = 0
    end
    if not sound_base0 then
      return nil, "missing sound magic 0xBEEFBACE"
    end
    if spec.sound_versions then
      local sver = reader.u32be(sound_base0 + 4)
      if not spec.sound_versions[sver] then
        return nil, "unsupported sound v" .. tostring(sver)
      end
    end
    local sound_size = measure_sound_size(reader, sound_base0)
    if not sound_size then
      return nil, "missing sound foot 0xBACEF00C"
    end
    for _, param in ipairs(parameters) do
      local sx = param.sysex
      if sx and sx.scope == "sound" then
        local key = track .. ":" .. param.id
        if not needed_keys or needed_keys[key] then
          if sx.offset + param_byte_width(sx) <= sound_size - 4 then
            local v = read_param_at(reader, sound_base0, param, track, sx)
            if v ~= nil then values[key] = v end
          end
        end
      end
    end
    return values
  end

  return nil, "unsupported dump type"
end

function M.extract_all_track_values(payload, parameters, dev_or_params)
  local dev = resolve_dev(dev_or_params)
  local values, err = M.extract_values_from_frame({
    kind = "dump",
    family = dev.sysex_family,
    type = M.PATTERN_KIT_RESPONSE,
    payload = payload,
  }, parameters, nil, dev)
  if values then return values end
  -- Fallback for synthetic test payloads without full kit magic
  local out = {}
  local total_tracks = dev.total_tracks or 16
  for _, param in ipairs(parameters) do
    if param.sysex or param.midi_sysex then
      for track = 1, total_tracks do
        local v = M.read_param_from_payload(payload, track, param, dev)
        if v ~= nil then
          out[track .. ":" .. param.id] = v
        end
      end
    end
  end
  return out, err
end

function M.format_slot(slot)
  slot = math.max(0, math.min(127, math.floor(slot or 0)))
  local bank = string.char(string.byte("A") + (slot // 16))
  local num = (slot % 16) + 1
  return string.format("%s%02d", bank, num)
end

local function decode_midi_channel(raw_byte)
  if raw_byte == nil then return nil end
  if raw_byte == 0xFF then return 0 end
  if raw_byte >= 0 and raw_byte <= 15 then return raw_byte + 1 end
  return nil
end

local function decode_prog_channel(raw_byte)
  if raw_byte == nil then return nil end
  if raw_byte == 0xFF then return "auto" end
  if raw_byte >= 0 and raw_byte <= 15 then return raw_byte + 1 end
  return nil
end

local DEST_NAMES = { [0] = "int", [1] = "int+ext", [2] = "ext" }
local IO_NAMES = { [0] = "disabled", [1] = "midi", [2] = "usb", [3] = "midi+usb" }

-- Reads Digitakt I/II MIDI CONFIG (CHANNELS, PORT CONFIG, SYNC) from a 0x54 Project Settings frame.
function M.extract_midi_channels_from_settings(frame, dev_or_params)
  if not frame or frame.kind ~= "dump" or frame.type ~= M.PROJECT_SETTINGS_RESPONSE then
    return nil, "not a 0x54 settings dump"
  end
  if not frame.checksum_ok or not frame.count_ok then
    return nil, "corrupt 0x54 dump"
  end
  local dev = resolve_dev(dev_or_params or (frame.family and devices.by_family(frame.family)))
  local spec = dev.sysex
  local off = spec.midi_config_offsets
  local reader = make_reader(frame)
  if not reader or reader.len < (spec.settings_min_len or 45) then
    return nil, "truncated 0x54 settings"
  end
  local ver = reader.u32be(0)
  if not (spec.settings_versions and spec.settings_versions[ver]) then
    return nil, "unsupported settings v" .. tostring(ver)
  end

  local auto_ch = decode_midi_channel(reader.u8(off.auto_ch))
  local fx_ch = decode_midi_channel(reader.u8(off.fx_ch))
  if auto_ch == nil or fx_ch == nil then
    return nil, "invalid auto/fx channel byte"
  end

  local track_channels = {}
  for t = 1, (dev.total_tracks or 16) do
    local ch = decode_midi_channel(reader.u8(off.track_ch_start + (t - 1)))
    if ch == nil then
      return nil, "invalid track channel byte"
    end
    track_channels[t] = ch
  end

  local out = {
    version = ver,
    track_channels = track_channels,
    auto_channel = auto_ch,
    fx_channel = fx_ch,
  }

  if reader.len >= (spec.settings_prog_ch_len or 47) then
    out.prog_ch_in_ch = decode_prog_channel(reader.u8(off.prog_ch_in_ch))
    out.prog_ch_out_ch = decode_prog_channel(reader.u8(off.prog_ch_out_ch))
  end

  if reader.len >= (spec.settings_port_config_len or 67) then
    local enc_raw = reader.u8(off.encoder_dest)
    local trig_raw = reader.u8(off.trig_key_dest)
    local mute_raw = reader.u8(off.mute_dest)
    local out_ch_raw = reader.u8(off.output_ch)
    local param_out_raw = reader.u8(off.param_output)
    local in_from_raw = reader.u8(off.input_from)
    local out_to_raw = reader.u8(off.output_to)

    out.port_config = {
      encoder_dest = DEST_NAMES[enc_raw] or enc_raw,
      encoder_tx_enabled = (enc_raw ~= nil and enc_raw >= 1),
      trig_dest = DEST_NAMES[trig_raw] or trig_raw,
      trig_tx_enabled = (trig_raw ~= nil and trig_raw >= 1),
      mute_dest = DEST_NAMES[mute_raw] or mute_raw,
      mute_tx_enabled = (mute_raw ~= nil and mute_raw >= 1),
      output_ch = (out_ch_raw == 0 and "auto") or (out_ch_raw == 1 and "trk") or out_ch_raw,
      param_output = (param_out_raw == 0 and "nrpn") or (param_out_raw == 1 and "cc") or param_out_raw,
      input_from = IO_NAMES[in_from_raw] or in_from_raw,
      output_to = IO_NAMES[out_to_raw] or out_to_raw,
    }
    out.sync = {
      clock_rx = reader.u8(off.clock_rx) == 1,
      clock_tx = reader.u8(off.clock_tx) == 1,
      transport_rx = reader.u8(off.transport_rx) == 1,
      transport_tx = reader.u8(off.transport_tx) == 1,
      prog_ch_rx = reader.u8(off.prog_ch_rx) == 1,
      prog_ch_tx = reader.u8(off.prog_ch_tx) == 1,
    }
  end

  return out
end

M.extract_midi_config_from_settings = M.extract_midi_channels_from_settings

-- Reads the active pattern slot index (0..127 -> A01..H16) from a 0x54 Project Settings frame.
function M.extract_active_pattern_from_settings(frame, dev_or_params)
  if not frame or frame.kind ~= "dump" or frame.type ~= M.PROJECT_SETTINGS_RESPONSE then
    return nil
  end
  if not frame.checksum_ok or not frame.count_ok then
    return nil
  end
  local dev = resolve_dev(dev_or_params or (frame.family and devices.by_family(frame.family)))
  local spec = dev.sysex
  local pat_off = spec.settings_active_pattern_offset or M.SETTINGS_ACTIVE_PATTERN_OFF
  local reader = make_reader(frame)
  if not reader or reader.len <= pat_off then
    return nil
  end
  local ver = reader.u32be(0)
  if not (spec.settings_versions and spec.settings_versions[ver]) then
    return nil
  end
  local slot = reader.u8(pat_off)
  if slot and slot >= 0 and slot <= 127 then
    return slot
  end
  return nil
end

function M.extract_active_track_from_settings(frame, dev_or_params)
  if not frame or frame.kind ~= "dump" or frame.type ~= M.PROJECT_SETTINGS_RESPONSE then
    return nil
  end
  if not frame.checksum_ok or not frame.count_ok then
    return nil
  end
  local dev = resolve_dev(dev_or_params or (frame.family and devices.by_family(frame.family)))
  local spec = dev.sysex
  local trk_off = spec.settings_active_track_offset or M.SETTINGS_ACTIVE_TRACK_OFF
  local reader = make_reader(frame)
  if not reader or reader.len <= trk_off then
    return nil
  end
  local ver = reader.u32be(0)
  if not (spec.settings_versions and spec.settings_versions[ver]) then
    return nil
  end
  local idx = reader.u8(trk_off)
  if idx and idx >= 0 and idx <= ((dev.total_tracks or 16) - 1) then
    return idx + 1
  end
  return nil
end

-- Precomputes a sparse 0-based byte offset watch map (plus filtered parameter list)
-- so StreamParser captures only required bytes on the fly without buffering 128 KB.
function M.build_watch_map(dump_type, parameters, needed_keys, track_hint, dev_or_params)
  local dev = resolve_dev(dev_or_params)
  local spec = dev.sysex
  local audio_tracks = dev.audio_tracks or 16
  local total_tracks = dev.total_tracks or 16
  local kit_specs = spec.kit_specs or KIT_SPECS
  local watch = {}
  local params_out = {}

  local function mark_range(off0, len)
    for i = 0, len - 1 do
      watch[off0 + i] = true
    end
  end

  local is_pat_kit_type = (dump_type == M.PATTERN_KIT_RESPONSE or dump_type == M.ACTIVE_PATTERN_KIT_RESPONSE)
  local is_kit_type = (dump_type == M.KIT_RESPONSE or dump_type == M.ACTIVE_KIT_RESPONSE)

  if is_pat_kit_type then
    mark_range(0, 4) -- pat_ver
    mark_range(spec.pattern_size, 8) -- KIT_MAGIC + kit_ver (or kit_ver for DT1)
  elseif is_kit_type then
    mark_range(0, 8) -- KIT_MAGIC + kit_ver (or kit_ver for DT1)
  elseif dump_type == M.PROJECT_SETTINGS_RESPONSE then
    mark_range(0, 4) -- settings version
    mark_range(spec.settings_active_track_offset or M.SETTINGS_ACTIVE_TRACK_OFF, 1)
    mark_range(spec.settings_active_pattern_offset or M.SETTINGS_ACTIVE_PATTERN_OFF, 1)
    local mc = spec.midi_config_offsets
    if mc then
      mark_range(mc.auto_ch, (mc.output_ch - mc.auto_ch) + 1)
    else
      mark_range(M.SETTINGS_AUTO_CH_OFF, 40)
    end
  elseif dump_type == M.KIT_TRACK_SOUND_RESPONSE then
    mark_range(0, 8) -- head magic + sound version (DT1 wrapper=0)
    if (spec.sound_wrapper or 0) > 0 then
      mark_range(spec.sound_wrapper, 8)
    end
  else
    return { watch = watch, params = params_out }
  end

  local kit_base = is_pat_kit_type and spec.pattern_size or 0
  local sound_guards_added = {}

  local function mark_sound_guard(track, spec_ver, kspec)
    local gk = spec_ver * 32 + track
    if sound_guards_added[gk] then return end
    sound_guards_added[gk] = true
    local sbase = kit_base + kspec.sounds_offset + (track - 1) * kspec.sound_size
    mark_range(sbase, 4)
    mark_range(sbase + kspec.sound_size - 4, 4)
  end

  for _, param in ipairs(parameters or {}) do
    local sx = param.sysex
    local msx = param.midi_sysex
    local used = false

    if sx then
      local w = param_byte_width(sx)

      if sx.scope == "sound" and (is_pat_kit_type or is_kit_type or dump_type == M.KIT_TRACK_SOUND_RESPONSE) then
        if dump_type == M.KIT_TRACK_SOUND_RESPONSE then
          local max_slot = spec.sound_max_slot or audio_tracks
          local t_lo = track_hint or 1
          local t_hi = track_hint or max_slot
          for track = t_lo, math.min(t_hi, max_slot) do
            if not needed_keys or needed_keys[track .. ":" .. param.id] then
              used = true
              mark_range(sx.offset, w)
              if (spec.sound_wrapper or 0) > 0 then
                mark_range(spec.sound_wrapper + sx.offset, w)
              end
            end
          end
        else
          for track = 1, audio_tracks do
            if not needed_keys or needed_keys[track .. ":" .. param.id] then
              used = true
              for spec_ver, kspec in pairs(kit_specs) do
                if sx.offset + w <= kspec.sound_size - 4 then
                  mark_sound_guard(track, spec_ver, kspec)
                  local sbase = kit_base + kspec.sounds_offset + (track - 1) * kspec.sound_size
                  mark_range(sbase + sx.offset, w)
                end
              end
            end
          end
        end
      elseif sx.scope == "kit" and (is_pat_kit_type or is_kit_type) then
        if sx.trackStride then
          for track = 1, audio_tracks do
            if not needed_keys or needed_keys[track .. ":" .. param.id] then
              used = true
              mark_range(kit_base + (track - 1) * sx.trackStride + sx.offset, w)
            end
          end
        elseif not needed_keys or needed_keys["FX:" .. param.id] then
          used = true
          mark_range(kit_base + sx.offset, w)
        end
      elseif sx.scope == "pattern" and is_pat_kit_type then
        local t_hi = (sx.encoding == "u16be_track_bit") and total_tracks or audio_tracks
        for track = 1, t_hi do
          if not needed_keys or needed_keys[track .. ":" .. param.id] then
            used = true
            local pbase = (sx.encoding == "u16be_track_bit") and 0 or (spec.pattern_track_start + (track - 1) * spec.pattern_track_size)
            mark_range(pbase + sx.offset, w)
          end
        end
      elseif sx.scope == "settings" and dump_type == M.PROJECT_SETTINGS_RESPONSE then
        for track = 1, total_tracks do
          if not needed_keys or needed_keys[track .. ":" .. param.id] then
            used = true
            mark_range(sx.offset, w)
            break
          end
        end
      end
    end

    if msx and msx.scope == "midi_kit" and (is_pat_kit_type or is_kit_type) then
      local midi_off = spec.kit_midi_tracks_offset
      local midi_stride = spec.kit_midi_track_stride
      if midi_off and midi_stride then
        local mw = param_byte_width(msx)
        for track = audio_tracks + 1, total_tracks do
          if not needed_keys or needed_keys[track .. ":" .. param.id] then
            used = true
            mark_range(kit_base + midi_off + (track - audio_tracks - 1) * midi_stride + msx.offset, mw)
          end
        end
      end
    end

    if used then
      params_out[#params_out + 1] = param
    end
  end

  return { watch = watch, params = params_out }
end

-- Streaming SysEx accumulator for fragmented MIDI callbacks (0xF0..0xF7).
-- When opts.streaming or opts.get_stream_spec is enabled, parses 128 KB dumps in a
-- single zero-buffer pass (early header reject + incremental checksum + sparse capture).
local MAX_SYSEX_BYTES = 262144
local StreamParser = {}
StreamParser.__index = StreamParser

function StreamParser.new(opts)
  return setmetatable({ buffer = nil, opts = opts, last_abort = nil }, StreamParser)
end

function StreamParser:reset()
  self.buffer = nil
  self.last_abort = nil
end

function StreamParser:is_active()
  return self.buffer ~= nil
end

local function make_streaming_state()
  return {
    mode = "header",
    hdr = { 0xF0 },
    hdr_len = 1,
    raw_len = 1,
    buf = nil,
    family = nil,
    dump_type = nil,
    slot = nil,
    r1 = 0, r2 = 0, r3 = 0, r4 = 0, rlen = 0,
    sum14 = 0,
    enc_len = 0,
    gpos = 0,
    ghead = 0,
    dec_off = 0,
    sig32 = 0,
    foot_off = nil,
    track_foot = false,
    sparse = nil,
    watch = nil,
    params = nil,
  }
end

local function finish_stream_frame(st)
  if st.mode == "skip" then
    return {
      kind = "dump",
      skipped = true,
      family = st.family,
      type = st.dump_type,
      slot = st.slot,
      raw_len = (st.raw_len or 0) + 1,
    }
  end
  local rlen = st.rlen
  local expected_sum = ((st.r1 & 0x7F) << 7) | (st.r2 & 0x7F)
  local expected_cnt = ((st.r3 & 0x7F) << 7) | (st.r4 & 0x7F)
  local checksum_ok = (rlen == 4) and (st.sum14 == expected_sum)
  local count_ok = (rlen == 4) and (((st.enc_len + 5) & 0x3FFF) == expected_cnt) and (st.gpos ~= 1)
  local valid = checksum_ok and count_ok
  return {
    kind = "dump",
    streaming = true,
    family = st.family,
    type = st.dump_type,
    slot = st.slot,
    checksum_ok = checksum_ok,
    count_ok = count_ok,
    decoded_len = st.dec_off,
    raw_len = (st.raw_len or 0) + 1,
    sparse = valid and st.sparse or nil,
    sound_foot_off = valid and st.foot_off or nil,
    params = st.params,
  }
end

local EMPTY_FRAMES = {}

local function append_frame(completed, frame)
  if not completed then
    return { frame }
  end
  completed[#completed + 1] = frame
  return completed
end

function StreamParser:push_streaming(bytes)
  local opts = self.opts or {}
  local max_bytes = opts.max_bytes or MAX_SYSEX_BYTES
  local get_spec = opts.get_stream_spec
  local completed = nil
  local leftover = nil
  local n = #bytes
  local st = self.buffer

  local i = 1
  while i <= n do
    if st and st.mode == "drop" then
      while i <= n do
        local b = bytes[i]
        if b < 0x80 or b >= 0xF8 then
          i = i + 1
        elseif b == 0xF7 then
          st = nil
          i = i + 1
          break
        elseif b == 0xF0 then
          st = make_streaming_state()
          i = i + 1
          break
        else
          st = nil
          leftover = {}
          for j = i, n do leftover[#leftover + 1] = bytes[j] end
          i = n + 1
          break
        end
      end
    elseif st and st.mode == "skip" then
      local raw_len = st.raw_len
      while i <= n do
        local b = bytes[i]
        if b < 0x80 then
          raw_len = raw_len + 1
          if raw_len >= max_bytes then
            st = { mode = "drop" }
            i = i + 1
            break
          end
          i = i + 1
        elseif b >= 0xF8 then
          i = i + 1
        elseif b == 0xF7 then
          completed = append_frame(completed, finish_stream_frame(st))
          st = nil
          i = i + 1
          break
        elseif b == 0xF0 then
          st = make_streaming_state()
          i = i + 1
          break
        else
          st = nil
          leftover = {}
          for j = i, n do leftover[#leftover + 1] = bytes[j] end
          i = n + 1
          break
        end
      end
      if st and st.mode == "skip" then
        st.raw_len = raw_len
      end
    elseif st and st.mode == "stream" then
      -- Tight register-cached inner loop for dump payloads
      local r1, r2, r3, r4 = st.r1, st.r2, st.r3, st.r4
      local rlen = st.rlen
      local sum14 = st.sum14
      local enc_len = st.enc_len
      local gpos = st.gpos
      local ghead = st.ghead
      local dec_off = st.dec_off
      local raw_len = st.raw_len
      local watch = st.watch
      local sparse = st.sparse
      local track_foot = st.track_foot
      local sig32 = st.sig32
      local foot_off = st.foot_off

      while i <= n do
        local b = bytes[i]
        if b < 0x80 then
          raw_len = raw_len + 1
          if raw_len >= max_bytes then
            st = { mode = "drop" }
            i = i + 1
            break
          end
          if rlen < 4 then
            rlen = rlen + 1
            if rlen == 1 then r1 = b
            elseif rlen == 2 then r2 = b
            elseif rlen == 3 then r3 = b
            else r4 = b end
          else
            local pb = r1
            r1, r2, r3, r4 = r2, r3, r4, b
            sum14 = (sum14 + pb) & 0x3FFF
            enc_len = enc_len + 1
            if gpos == 0 then
              ghead = pb
              gpos = 1
            else
              if track_foot then
                local v = (pb & 0x7F) | ((ghead << gpos) & 0x80)
                if watch[dec_off] then sparse[dec_off] = v end
                sig32 = ((sig32 << 8) | v) & 0xFFFFFFFF
                if not foot_off and dec_off >= 31 and sig32 == M.SOUND_MAGIC_FOOT then
                  foot_off = dec_off
                  sparse[dec_off - 3] = (sig32 >> 24) & 0xFF
                  sparse[dec_off - 2] = (sig32 >> 16) & 0xFF
                  sparse[dec_off - 1] = (sig32 >> 8) & 0xFF
                  sparse[dec_off] = sig32 & 0xFF
                end
              elseif watch[dec_off] then
                sparse[dec_off] = (pb & 0x7F) | ((ghead << gpos) & 0x80)
              end
              dec_off = dec_off + 1
              gpos = gpos + 1
              if gpos == 8 then gpos = 0 end
            end
          end
          i = i + 1
        elseif b >= 0xF8 then
          i = i + 1
        elseif b == 0xF7 then
          st.r1, st.r2, st.r3, st.r4 = r1, r2, r3, r4
          st.rlen = rlen
          st.sum14 = sum14
          st.enc_len = enc_len
          st.gpos = gpos
          st.ghead = ghead
          st.dec_off = dec_off
          st.raw_len = raw_len
          st.sig32 = sig32
          st.foot_off = foot_off
          completed = append_frame(completed, finish_stream_frame(st))
          st = nil
          i = i + 1
          break
        elseif b == 0xF0 then
          local abort_info = { reason = "nested_sysex", mode = st.mode, dump_type = st.dump_type, slot = st.slot, raw_len = raw_len }
          self.last_abort = abort_info
          if opts.on_abort then opts.on_abort(abort_info) end
          st = make_streaming_state()
          i = i + 1
          break
        else
          -- Channel/common status aborts incomplete SysEx; preserve remaining bytes.
          local abort_info = { reason = "channel_status", status = b, mode = st.mode, dump_type = st.dump_type, slot = st.slot, raw_len = raw_len }
          self.last_abort = abort_info
          if opts.on_abort then opts.on_abort(abort_info) end
          st = nil
          leftover = {}
          for j = i, n do leftover[#leftover + 1] = bytes[j] end
          i = n + 1
          break
        end
      end

      if st and st.mode == "stream" then
        st.r1, st.r2, st.r3, st.r4 = r1, r2, r3, r4
        st.rlen = rlen
        st.sum14 = sum14
        st.enc_len = enc_len
        st.gpos = gpos
        st.ghead = ghead
        st.dec_off = dec_off
        st.raw_len = raw_len
        st.sig32 = sig32
        st.foot_off = foot_off
      end
    else
      local b = bytes[i]
      if b >= 0xF8 then
        i = i + 1
      elseif b == 0xF0 then
        if st then
          local abort_info = { reason = "nested_sysex", mode = st.mode, dump_type = st.dump_type, slot = st.slot, raw_len = st.raw_len }
          self.last_abort = abort_info
          if opts.on_abort then opts.on_abort(abort_info) end
        end
        st = make_streaming_state()
        i = i + 1
      elseif st then
        if b == 0xF7 then
          if st.mode == "header" then
            st.hdr[#st.hdr + 1] = 0xF7
            completed = append_frame(completed, M.parse_frame(st.hdr, opts))
          elseif st.mode == "raw" then
            st.buf[#st.buf + 1] = 0xF7
            completed = append_frame(completed, M.parse_frame(st.buf, opts))
          else -- skip
            completed = append_frame(completed, finish_stream_frame(st))
          end
          st = nil
          i = i + 1
        elseif b >= 0x80 then
          local abort_info = { reason = "channel_status", status = b, mode = st.mode, dump_type = st.dump_type, slot = st.slot, raw_len = st.raw_len }
          self.last_abort = abort_info
          if opts.on_abort then opts.on_abort(abort_info) end
          st = nil
          leftover = {}
          for j = i, n do leftover[#leftover + 1] = bytes[j] end
          break
        elseif st.raw_len >= max_bytes then
          st = nil
          i = i + 1
        else
          st.raw_len = st.raw_len + 1
          if st.mode == "header" then
            st.hdr_len = st.hdr_len + 1
            st.hdr[st.hdr_len] = b
            if st.hdr_len == 10 then
              local h = st.hdr
              if h[2] == M.ELECTRON_MFR[1] and h[3] == M.ELECTRON_MFR[2] and h[4] == M.ELECTRON_MFR[3]
                and devices.is_known_family(h[5]) and h[6] == 0x00 then
                st.family = h[5]
                st.dump_type = h[7]
                st.slot = h[10]
                local spec = nil
                local frame_dev = devices.by_family(st.family)
                if get_spec then
                  spec = get_spec(st.family, st.dump_type, st.slot)
                elseif opts.watch_parameters then
                  local th = (st.dump_type == M.KIT_TRACK_SOUND_RESPONSE) and ((st.slot or 0) + 1) or nil
                  spec = M.build_watch_map(st.dump_type, opts.watch_parameters, opts.needed_keys, th, frame_dev)
                end
                if spec == false then
                  st.mode = "skip"
                  st.hdr = nil
                elseif type(spec) == "table" and spec.watch then
                  st.mode = "stream"
                  st.hdr = nil
                  st.watch = spec.watch
                  st.params = spec.params
                  st.track_foot = (st.dump_type == M.KIT_TRACK_SOUND_RESPONSE)
                  st.sparse = {}
                else
                  st.mode = "raw"
                  st.buf = st.hdr
                  st.hdr = nil
                end
              else
                st.mode = "raw"
                st.buf = st.hdr
                st.hdr = nil
              end
            end
          elseif st.mode == "raw" then
            st.buf[#st.buf + 1] = b
          end
          i = i + 1
        end
      else
        leftover = {}
        for j = i, n do leftover[#leftover + 1] = bytes[j] end
        break
      end
    end
  end

  self.buffer = st
  return completed or EMPTY_FRAMES, leftover
end

function StreamParser:push(bytes)
  if self.opts and (self.opts.streaming or self.opts.get_stream_spec) then
    return self:push_streaming(bytes)
  end
  local completed = {}
  local leftover = nil
  for i = 1, #bytes do
    local b = bytes[i]
    if b >= 0xF8 then
      -- Ignore MIDI clock / active sensing inside SysEx.
    elseif b == 0xF0 then
      self.buffer = { 0xF0 }
    elseif self.buffer == "drop" then
      if b == 0xF7 then
        self.buffer = nil
      elseif b >= 0x80 then
        self.buffer = nil
        leftover = {}
        for j = i, #bytes do
          leftover[#leftover + 1] = bytes[j]
        end
        break
      end
    elseif self.buffer then
      if b == 0xF7 then
        self.buffer[#self.buffer + 1] = 0xF7
        completed[#completed + 1] = M.parse_frame(self.buffer, self.opts)
        self.buffer = nil
      elseif b >= 0x80 then
        -- Unexpected channel/common status aborts incomplete SysEx; preserve remaining bytes.
        self.buffer = nil
        leftover = {}
        for j = i, #bytes do
          leftover[#leftover + 1] = bytes[j]
        end
        break
      elseif #self.buffer >= MAX_SYSEX_BYTES then
        -- Drop runaway/unterminated SysEx streams until EOX or next status.
        self.buffer = "drop"
      else
        self.buffer[#self.buffer + 1] = b
      end
    elseif b < 0xF8 then
      leftover = {}
      for j = i, #bytes do
        leftover[#leftover + 1] = bytes[j]
      end
      break
    end
  end
  return completed, leftover
end

M.StreamParser = StreamParser

return M
