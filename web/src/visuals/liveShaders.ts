import type { MruEntry } from "@/types/greipr";

export const SHADER_MODES = [
  "iris",
  "monolith",
  "louvers",
  "ribbon",
  "echo",
  "grid",
  "polarity",
  "lattice",
] as const;

export type ShaderModeName = (typeof SHADER_MODES)[number];

export interface ShaderModeInfo {
  index: number;
  name: ShaderModeName;
  label: string;
}

export const SHADER_MODE_LIST: ShaderModeInfo[] = [
  { index: 0, name: "iris", label: "FRESNEL IRIS" },
  { index: 1, name: "monolith", label: "STEPPED MONOLITHS" },
  { index: 2, name: "louvers", label: "MOIRE LOUVERS" },
  { index: 3, name: "ribbon", label: "TWISTED RIBBON" },
  { index: 4, name: "echo", label: "ECHO FRAMES" },
  { index: 5, name: "grid", label: "FRACTURED GRID" },
  { index: 6, name: "polarity", label: "POLARITY FIELD" },
  { index: 7, name: "lattice", label: "HYPER-LATTICE" },
];

export function selectShaderMode(
  entry: MruEntry | null | undefined,
  morphActive: boolean,
  morphPos: number,
): number {
  if (morphActive && morphPos > 0.005) {
    return 7; // Hyper-Lattice for live snapshot morphing
  }
  if (!entry) return 0; // Calm Fresnel Iris default
  if (entry.macro_count >= 4) return 7; // Hyper-Lattice
  if (entry.macro_count >= 2) return 6; // Polarity Interference

  const sec = entry.section || entry.targets?.[0]?.section || "";
  switch (sec) {
    case "Filter":
      return 0; // Fresnel Iris
    case "Source":
    case "Trig":
      return 1; // Stepped Monoliths
    case "Amp":
    case "Track":
      return 2; // Moire Louvers
    case "LFO 1":
    case "LFO 2":
    case "LFO 3":
      return 3; // Twisted Ribbon
    case "Delay":
    case "Reverb":
    case "Chorus":
      return 4; // Echo Frames
    case "FX":
    case "Mixer":
      return 5; // Fractured Grid
    case "sys":
      return 7; // Hyper-Lattice
    default:
      return 0;
  }
}

export const VERTEX_SHADER_SRC = `
attribute vec2 a_pos;
void main() {
  gl_Position = vec4(a_pos, 0.0, 1.0);
}
`;

// 3-color Marathon / Max Drekker kinetic optical shader pool with 8x8 Bayer dithering
// and Bayer dither-dissolve crossfading between any two modes.
export const FRAGMENT_SHADER_SRC = `
precision highp float;

uniform vec2  u_res;
uniform float u_time;
uniform float u_modeA;
uniform float u_modeB;
uniform float u_mix;
uniform vec4  u_vals;      // damped target norms v0..v3
uniform float u_src;       // damped source physical norm
uniform float u_lag;       // slower trailing value for echo/inertia
uniform float u_energy;    // kinetic velocity burst 0..1
uniform float u_dither;    // pixel size of dither cells

const float PI = 3.14159265359;
const float TAU = 6.28318530718;

// Exact 3-color Marathon LIVE palette
const vec3 COL_BLACK = vec3(0.027, 0.043, 0.008); // #070b02 (--stage-bg)
const vec3 COL_WHITE = vec3(0.84,  0.86,  0.82);  // crisp optical off-white
const vec3 COL_LIME  = vec3(0.753, 0.996, 0.016); // #c0fe04 (Acid Lime)

mat2 rot(float a) {
  float c = cos(a);
  float s = sin(a);
  return mat2(c, -s, s, c);
}

// Procedural 8x8 Bayer ordered dithering matrix (returns 0.0 .. 0.984375)
float bayer2(vec2 p) {
  vec2 f = floor(mod(p, 2.0));
  return mod(2.0 * f.x + f.y + 2.0 * f.x * f.y, 4.0) * 0.25;
}

float bayer4(vec2 p) {
  return bayer2(p * 0.5) * 0.25 + bayer2(p);
}

float bayer8(vec2 p) {
  return bayer4(p * 0.5) * 0.25 + bayer2(p);
}

// -----------------------------------------------------------------------------
// Mode 0: FRESNEL IRIS (Filter)
// Optical concentric refraction rings with sweeping caustic lens crest
// -----------------------------------------------------------------------------
vec2 modeIris(vec2 p, float t) {
  float v0 = u_vals.x;
  float v1 = u_vals.y;
  float e  = u_energy;

  vec2 q = p * rot(t * 0.09 + v0 * 0.65);
  float r = length(q);
  float ang = atan(q.y, q.x);

  // Anamorphic optical warp
  float warp = 0.08 * sin(ang * 3.0 + t * 0.7) * (0.4 + v0 * 0.9);
  float rw = r + warp;

  float freq = mix(10.0, 26.0, v0);
  float phase = rw * freq - t * (0.9 + e * 1.4) - v0 * 5.0;
  float rings = 0.5 + 0.5 * cos(phase);
  rings = pow(rings, 1.35);

  // Aperture ring that opens/closes with filter cutoff
  float aperture = mix(0.24, 0.88, v0);
  float lensEdge = exp(-abs(rw - aperture) * 14.0);
  float innerShade = smoothstep(aperture + 0.55, 0.0, rw);

  // Optical refraction slices
  float caustic = 0.5 + 0.5 * cos(ang * 6.0 - rw * 12.0 + t * 0.6 + v1 * 3.0);
  float lum = rings * (0.28 + 0.46 * innerShade) + lensEdge * 0.45;
  lum *= smoothstep(1.45, 0.15, r);

  float accent = lensEdge * (0.52 + 0.45 * e) + pow(rings * caustic, 3.0) * (0.22 + 0.45 * e) * smoothstep(1.1, 0.2, r);
  return vec2(clamp(lum, 0.0, 1.0), clamp(accent, 0.0, 1.0));
}

// -----------------------------------------------------------------------------
// Mode 1: STEPPED MONOLITHS (Source / Trig)
// Isometric precision-sliced geometric pillars rising & shifting with value
// -----------------------------------------------------------------------------
vec2 modeMonolith(vec2 p, float t) {
  float v0 = u_vals.x;
  float e  = u_energy;

  // Isometric projection coordinates
  vec2 q = p * 2.4;
  vec2 iso = vec2(q.x * 0.866 + q.y * 0.5, -q.x * 0.866 + q.y * 0.5);
  float scale = mix(1.3, 2.5, v0);
  iso *= scale;
  iso += vec2(t * 0.14, -t * 0.11);

  vec2 cell = floor(iso);
  vec2 f = fract(iso) - 0.5;

  // Deterministic pillar height modulated by traveling wave & v0
  float wave = sin(cell.x * 0.75 + t * 0.65 + v0 * 4.5) * cos(cell.y * 0.75 - t * 0.52);
  float h = 0.5 + 0.5 * wave;
  float stepH = floor(h * 5.0) / 5.0;

  // Stepped diamond facet SDF
  float d = max(abs(f.x), abs(f.y));
  float slice = smoothstep(0.46, 0.42, d);
  float bevel = smoothstep(0.42, 0.18, d);
  float rim = smoothstep(0.46, 0.41, d) - smoothstep(0.38, 0.33, d);

  // Shading across left/right faces of each stepped prism
  float face = step(f.y, f.x) * 0.28 + 0.72;
  float vig = smoothstep(1.45, 0.18, length(p));

  float lum = slice * (0.16 + 0.62 * stepH * face + 0.15 * bevel) * vig;
  float topCrest = smoothstep(0.68 - e * 0.18, 0.96, h) * slice;
  float accent = (topCrest * (0.48 + 0.45 * e) + rim * (0.18 + 0.55 * e) * stepH) * vig;
  return vec2(clamp(lum, 0.0, 1.0), clamp(accent, 0.0, 1.0));
}

// -----------------------------------------------------------------------------
// Mode 2: KINETIC MOIRE LOUVERS (Amp / Track)
// Overlapping optical blinds creating sweeping moire interference bands
// -----------------------------------------------------------------------------
vec2 modeLouvers(vec2 p, float t) {
  float v0 = u_vals.x;
  float src = u_src;
  float e = u_energy;

  // Grating A: steady precision vertical-tilted louvers
  vec2 pA = p * rot(0.18 + sin(t * 0.15) * 0.08);
  float gA = 0.5 + 0.5 * sin(pA.x * 34.0 + t * 0.55);

  // Grating B: tilted & scaled by parameter value (creating optical moire)
  float tilt = mix(-0.42, 0.42, v0) + 0.14 * cos(t * 0.22);
  vec2 pB = p * rot(tilt);
  float density = mix(24.0, 44.0, v0);
  float gB = 0.5 + 0.5 * sin(pB.x * density - t * 0.45 + src * 4.0);

  // Shutter openness driven by level/mute
  float shutter = smoothstep(0.08, 0.92, v0);
  float moire = gA * gB;
  float bands = 0.5 + 0.5 * cos((pA.x - pB.x) * 14.0 + t * 0.7);

  float vig = smoothstep(1.5, 0.15, length(p));
  float lum = mix(gA * 0.28, moire * 0.88 + bands * 0.18, 0.35 + 0.65 * shutter) * vig;

  // Crisp optical lime peaks where both gratings align constructively
  float peak = smoothstep(0.76 - e * 0.16, 0.99, moire);
  float accent = peak * (0.35 + 0.65 * e + 0.25 * shutter) * vig;
  return vec2(clamp(lum, 0.0, 1.0), clamp(accent, 0.0, 1.0));
}

// -----------------------------------------------------------------------------
// Mode 3: TWISTED RIBBON (LFO 1 / 2 / 3)
// Spatial twisted ribbon / harmonic Lissajous wave ribbons in perspective
// -----------------------------------------------------------------------------
vec2 modeRibbon(vec2 p, float t) {
  float v0 = u_vals.x;
  float e  = u_energy;

  vec2 q = p * rot(0.25 * sin(t * 0.2));
  float twist = mix(2.2, 7.5, v0);
  float amp = mix(0.22, 0.56, v0);

  float lum = 0.0;
  float accent = 0.0;

  // 5 layered harmonic ribbon strands
  for (int i = 0; i < 5; i++) {
    float fi = float(i);
    float ph = fi * 0.62 + t * (0.75 + e * 0.65);
    float waveY = sin(q.x * twist + ph) * amp * cos(q.x * 1.4 - t * 0.35 + fi * 0.4);
    float width = 0.028 + 0.045 * (0.5 + 0.5 * cos(q.x * twist * 0.5 + ph));
    float d = abs(q.y - waveY);
    float body = smoothstep(width, width * 0.15, d);
    float edge = smoothstep(width * 1.3, width * 0.75, d) - smoothstep(width * 0.75, width * 0.3, d);

    float depthShade = 0.45 + 0.55 * (fi / 4.0);
    lum = max(lum, body * depthShade * 0.78);
    accent = max(accent, edge * (0.35 + 0.55 * e) + body * step(3.5, fi) * (0.28 + 0.45 * e));
  }

  // Subtle geometric horizon scanlines
  float scan = 0.5 + 0.5 * sin(q.y * 42.0);
  lum += scan * 0.08 * smoothstep(1.3, 0.1, length(p));
  return vec2(clamp(lum, 0.0, 1.0), clamp(accent, 0.0, 1.0));
}

// -----------------------------------------------------------------------------
// Mode 4: ECHO FRAMES (Delay / Reverb / Chorus)
// Perspective nested geometric frames with trailing inertia echo
// -----------------------------------------------------------------------------
vec2 modeEcho(vec2 p, float t) {
  float v0 = u_vals.x;
  float lag = u_lag;
  float e = u_energy;

  float lum = 0.0;
  float accent = 0.0;

  for (int i = 0; i < 7; i++) {
    float fi = float(i) / 6.0;
    // Inner frames lag behind outer frames — literal visual delay tail
    float valMix = mix(v0, lag, fi);
    float angle = (fi - 0.5) * mix(0.25, 1.35, valMix) + t * 0.14 * (1.0 - fi * 0.5);
    vec2 q = p * rot(angle);

    float sz = mix(0.95, 0.14, fi) * (0.85 + 0.25 * valMix);
    vec2 b = abs(q) - vec2(sz);
    float d = abs(max(b.x, b.y));

    float thick = mix(0.022, 0.011, fi);
    float frame = smoothstep(thick * 2.2, thick * 0.2, d);
    float halo = exp(-d * 18.0) * 0.22;

    float fade = 1.0 - fi * 0.45;
    lum = max(lum, (frame * 0.82 + halo) * fade);

    // Leading edge frame & trailing delta flash acid lime
    float delta = abs(v0 - lag);
    float leadGlow = frame * (smoothstep(0.45, 0.0, fi) * (0.28 + 0.55 * e) + delta * 1.4);
    accent = max(accent, leadGlow);
  }

  return vec2(clamp(lum, 0.0, 1.0), clamp(accent, 0.0, 1.0));
}

// -----------------------------------------------------------------------------
// Mode 5: FRACTURED GRID (Track FX / Mixer)
// Quantized Swiss optical grid breaking into stepped halftone cells
// -----------------------------------------------------------------------------
vec2 modeGrid(vec2 p, float t) {
  float v0 = u_vals.x;
  float e = u_energy;

  // Quantization steps increase with overdrive / bit reduction / comp
  float cells = mix(6.0, 18.0, v0);
  vec2 q = p * rot(0.08 * sin(t * 0.25));
  vec2 cid = floor(q * cells);
  vec2 cf = fract(q * cells) - 0.5;

  // Displaced wave across quantized blocks
  float shift = sin(cid.x * 0.6 + t * 0.9) * cos(cid.y * 0.6 - t * 0.7) * (0.18 + 0.42 * v0);
  float cellEnergy = 0.5 + 0.5 * sin((cid.x - cid.y) * 0.45 + t * 1.1 + v0 * 5.0);

  // Diagonal hatch / box inside each cell scaled by energy
  float box = max(abs(cf.x + shift * 0.2), abs(cf.y - shift * 0.2));
  float dotSz = mix(0.14, 0.44, cellEnergy * (0.4 + 0.6 * v0));
  float fill = smoothstep(dotSz + 0.04, dotSz - 0.04, box);

  // Hairline structural grid lines
  float gridLine = smoothstep(0.46, 0.5, max(abs(cf.x), abs(cf.y)));
  float vig = smoothstep(1.5, 0.15, length(p));

  float lum = (fill * 0.68 + gridLine * 0.24) * vig;
  float hotCell = smoothstep(0.78 - e * 0.22, 0.98, cellEnergy) * fill;
  float accent = (hotCell * (0.45 + 0.55 * e) + gridLine * e * 0.35) * vig;
  return vec2(clamp(lum, 0.0, 1.0), clamp(accent, 0.0, 1.0));
}

// -----------------------------------------------------------------------------
// Mode 6: POLARITY INTERFERENCE (Macros: 2-3 targets)
// Multi-center optical wave interference driven simultaneously by v0, v1, v2
// -----------------------------------------------------------------------------
vec2 modePolarity(vec2 p, float t) {
  float v0 = u_vals.x;
  float v1 = u_vals.y;
  float v2 = u_vals.z;
  float e  = u_energy;

  float rad = 0.42;
  vec2 c0 = vec2(cos(t * 0.26), sin(t * 0.26)) * rad * (0.45 + 0.75 * v0);
  vec2 c1 = vec2(cos(t * 0.26 + 2.094), sin(t * 0.26 + 2.094)) * rad * (0.45 + 0.75 * v1);
  vec2 c2 = vec2(cos(t * 0.26 + 4.188), sin(t * 0.26 + 4.188)) * rad * (0.45 + 0.75 * v2);

  float d0 = length(p - c0);
  float d1 = length(p - c1);
  float d2 = length(p - c2);

  float w0 = cos(d0 * mix(12.0, 24.0, v0) - t * 1.1);
  float w1 = cos(d1 * mix(12.0, 24.0, v1) - t * 1.0);
  float w2 = cos(d2 * mix(10.0, 20.0, v2) + t * 0.85);

  float sum = (w0 + w1 + w2 * 0.7) / 2.7;
  float field = 0.5 + 0.5 * sum;

  // Crisp focal rings around each macro target node
  float rings = exp(-abs(d0 - 0.18) * 24.0) + exp(-abs(d1 - 0.18) * 24.0) + exp(-abs(d2 - 0.14) * 24.0) * 0.7;
  float vig = smoothstep(1.55, 0.12, length(p));

  float lum = (pow(field, 1.3) * 0.76 + rings * 0.35) * vig;
  float ridge = smoothstep(0.74 - e * 0.16, 0.96, field);
  float accent = (ridge * (0.42 + 0.58 * e) + rings * (0.28 + 0.45 * e)) * vig;
  return vec2(clamp(lum, 0.0, 1.0), clamp(accent, 0.0, 1.0));
}

// -----------------------------------------------------------------------------
// Mode 7: HYPER-LATTICE (Macros 4+ targets & Snapshot Morph)
// Rotating 3D/4D geometric lattice warped by all four axes v0..v3
// -----------------------------------------------------------------------------
vec2 modeLattice(vec2 p, float t) {
  float v0 = u_vals.x;
  float v1 = u_vals.y;
  float v2 = u_vals.z;
  float v3 = u_vals.w;
  float e  = u_energy;

  // Perspective ray-like layered lattice planes
  float lum = 0.0;
  float accent = 0.0;

  for (int i = 0; i < 4; i++) {
    float fi = float(i);
    float z = 0.75 + fi * 0.48;
    float spin = t * (0.12 + 0.04 * fi) + (v0 - 0.5) * (0.8 + fi * 0.35) + (v1 - 0.5) * 0.5;
    vec2 q = (p * z) * rot(spin);

    // Shear driven by v2/v3
    q.x += q.y * (v2 - 0.5) * 0.45;
    q.y += sin(q.x * 2.5 + v3 * TAU) * 0.08 * (0.3 + v0);

    float density = mix(3.2, 6.4, v0);
    vec2 g = abs(fract(q * density + 0.5) - 0.5);
    float line = min(g.x, g.y);
    float diag = abs(g.x - g.y) * 0.707;

    float wire = smoothstep(0.065, 0.012, line);
    float crossWire = smoothstep(0.045, 0.01, diag) * (0.25 + 0.75 * v0);
    float node = smoothstep(0.11, 0.03, length(g));

    float layerFade = 1.0 - fi * 0.2;
    lum = max(lum, (wire * 0.62 + crossWire * 0.38) * layerFade);
    accent = max(accent, (node * (0.45 + 0.55 * e) + wire * step(fi, 0.5) * (0.25 + 0.55 * v0)) * layerFade);
  }

  float vig = smoothstep(1.55, 0.1, length(p));
  return vec2(clamp(lum * vig, 0.0, 1.0), clamp(accent * vig, 0.0, 1.0));
}

vec2 evalMode(float modeIdx, vec2 p, float t) {
  if (modeIdx < 0.5) return modeIris(p, t);
  if (modeIdx < 1.5) return modeMonolith(p, t);
  if (modeIdx < 2.5) return modeLouvers(p, t);
  if (modeIdx < 3.5) return modeRibbon(p, t);
  if (modeIdx < 4.5) return modeEcho(p, t);
  if (modeIdx < 5.5) return modeGrid(p, t);
  if (modeIdx < 6.5) return modePolarity(p, t);
  return modeLattice(p, t);
}

void main() {
  // Ordered 8x8 Bayer threshold & snapped pixel grid for crisp chunky dither cells
  float cell = max(1.0, u_dither);
  vec2 ditherCoord = floor(gl_FragCoord.xy / cell);
  vec2 snappedPx = (ditherCoord + 0.5) * cell;
  vec2 uv = (snappedPx - 0.5 * u_res) / min(u_res.x, u_res.y);
  // Subtle aspect framing so geometry fills both portrait & landscape cleanly
  vec2 p = uv * 1.85;

  float b = bayer8(ditherCoord);

  vec2 field;
  if (u_mix <= 0.001) {
    field = evalMode(u_modeA, p, u_time);
  } else if (u_mix >= 0.999) {
    field = evalMode(u_modeB, p, u_time);
  } else {
    vec2 fA = evalMode(u_modeA, p, u_time);
    vec2 fB = evalMode(u_modeB, p, u_time);
    // Dithered dissolve transition: pixels materialize cleanly across Bayer threshold
    float sweep = clamp(u_mix * 1.25 - (uv.y + 0.5) * 0.25, 0.0, 1.0);
    float mask = step(b, sweep);
    field = mix(fA, fB, mask);
  }

  // Soft resting dim when idle so active motion pops vividly
  float intensity = mix(0.68, 1.0, u_energy);
  float lum = clamp(field.x * intensity, 0.0, 1.0);
  float acc = clamp(field.y * (0.52 + 0.48 * u_energy), 0.0, 1.0);

  // 3-color ordered Bayer quantization: Black -> White -> Acid Lime
  vec3 col = (lum > b) ? COL_WHITE : COL_BLACK;
  if (acc > b) {
    col = COL_LIME;
  }

  gl_FragColor = vec4(col, 1.0);
}
`;
