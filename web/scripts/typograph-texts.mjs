import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { createRequire } from 'node:module';

const require = createRequire(import.meta.url);
const Typograf = require('../node_modules/typograf');
const ts = require('../node_modules/typescript');

const NBSP = '\u00A0';

// Register Greipr-specific domain keep-together rule on Typograf
Typograf.addRule({
  name: 'common/nbsp/greiprDomain',
  handler(text) {
    let out = text;
    const phrases = [
      [/\bDigitakt II\b/g, `Digitakt${NBSP}II`],
      [/\bDigitakt I\b/g, `Digitakt${NBSP}I`],
      [/\bmonome norns\b/g, `monome${NBSP}norns`],
      [/\bWeb MIDI\b/g, `Web${NBSP}MIDI`],
      [/\bMIDI CC\b/g, `MIDI${NBSP}CC`],
      [/\bProgram Change\b/g, `Program${NBSP}Change`],
      [/\bWake Lock\b/g, `Wake${NBSP}Lock`],
      [/\bPort Config\b/g, `Port${NBSP}Config`],
      [/\bPORT CONFIG\b/g, `PORT${NBSP}CONFIG`],
      [/\bDemo Profile\b/g, `Demo${NBSP}Profile`],
      [/\b2-Way Learn\b/g, `2-Way${NBSP}Learn`],
      [/\bWatch Learn\b/g, `Watch${NBSP}Learn`],
      [/\bBatch Edit\b/g, `Batch${NBSP}Edit`],
      [/\bScope Editor\b/g, `Scope${NBSP}Editor`],
      [/\bSafe Mode\b/g, `Safe${NBSP}Mode`],
      [/\bSAFE mode\b/g, `SAFE${NBSP}mode`],
      [/\bSAFE MODE\b/g, `SAFE${NBSP}MODE`],
      [/\bVALUE \+ GATE\b/g, `VALUE${NBSP}+${NBSP}GATE`],
      [/\bINT \+ EXT\b/g, `INT${NBSP}+${NBSP}EXT`],
      [/\bMIN > MAX\b/g, `MIN${NBSP}>${NBSP}MAX`],
      [/\bRANGE ↔ DELTA\b/g, `RANGE${NBSP}↔${NBSP}DELTA`],
      [/\bGET 0x54 \+ SYNC\b/g, `GET${NBSP}0x54${NBSP}+${NBSP}SYNC`],
      [/\b0x54 Diagnostics\b/g, `0x54${NBSP}Diagnostics`],
      [/\b(LEARN) (VAL|DST|SRC|OUT|GATE)\b/g, `$1${NBSP}$2`],
      [/\b(HOLD|DRAG) ([0-9.]+s|DOWN|header|row|title)\b/gi, `$1${NBSP}$2`],
      [/(\+) (NEW|WATCH|EXT|SYNC|START)\b/g, `$1${NBSP}$2`],
      [/ ([—–·])/g, `${NBSP}$1`],
      [/(\b\S{1,8}) → /g, `$1${NBSP}→ `],
      [/(\(\d+\)) /g, `$1${NBSP}`],
      [/\b(\d+%?) ([A-Za-z][A-Za-z0-9-]*)/g, `$1${NBSP}$2`],
      [/\b(STEP|CH|Track|Slot) (\d+)/g, `$1${NBSP}$2`],
    ];
    for (const [re, rep] of phrases) {
      out = out.replace(re, rep);
    }
    out = out.replace(
      /\b(EDIT LIST|SYNC MODE|BOOT SYNC|TRK POLL|REL INIT|SYNC ON PC|CLOCK SRC|TAP TEMPO|VERIFIED OK|ON RELEASE|CYCLE WRAP|ENC STEP|NUDGE STEP|AUTO CH|TRK CH|NO MIDI SOURCE|GUIDE & DEMO|DEMO SHOWCASE|TX MODE|WRONG DEVICE|DT CONFIG|DT1 \/ DT2)\b/g,
      (m) => m.replace(/ /g, NBSP),
    );
    return out;
  },
});

const tp = new Typograf({ locale: ['en-US'] });

// Disable rules that alter technical MIDI/range notation (1/4, S1..S4, +/-, T01:FLT:FRQ)
tp.disableRule([
  'common/number/fraction',
  'common/number/mathSigns',
  'common/number/times',
  'common/punctuation/delDoublePunctuation',
  'common/punctuation/hellip',
  'common/punctuation/quote',
  'common/space/afterColon',
  'common/symbols/arrow',
  'common/symbols/cf',
]);
tp.enableRule('common/nbsp/greiprDomain');

function runTypograf(raw) {
  if (!raw || raw.length < 3) return raw;
  // Normalize existing NBSPs first so running the script is 100% idempotent
  const normalized = raw.replace(/\u00A0/g, ' ');
  return tp.execute(normalized);
}

function escapeForQuote(str, quoteChar) {
  let out = str.replace(/\\/g, '\\\\').replace(/\r/g, '\\r').replace(/\n/g, '\\n');
  if (quoteChar === "'") {
    out = out.replace(/'/g, "\\'");
  } else {
    out = out.replace(/"/g, '\\"');
  }
  return `${quoteChar}${out}${quoteChar}`;
}

function applyReplacements(source, edits) {
  const sorted = [...edits].sort((a, b) => b.start - a.start);
  let out = source;
  for (const e of sorted) {
    out = out.slice(0, e.start) + e.replacement + out.slice(e.end);
  }
  return out;
}

function typographTsSource(source, fileName, prosePropNames, transformTableRows) {
  const sf = ts.createSourceFile(fileName, source, ts.ScriptTarget.Latest, true);
  const edits = [];
  let touched = 0;

  function maybeQueueLiteral(lit) {
    if (!ts.isStringLiteral(lit)) return;
    const orig = lit.text;
    const next = runTypograf(orig);
    if (next === orig) return;
    const start = lit.getStart(sf);
    const end = lit.getEnd();
    const quoteChar = source[start] === "'" ? "'" : '"';
    edits.push({ start, end, replacement: escapeForQuote(next, quoteChar) });
    touched += 1;
  }

  function visit(node) {
    if (ts.isPropertyAssignment(node) && ts.isIdentifier(node.name)) {
      const prop = node.name.text;
      if (prosePropNames.has(prop)) {
        if (ts.isStringLiteral(node.initializer)) {
          maybeQueueLiteral(node.initializer);
          return;
        }
        if (prop === 'bullets' && ts.isArrayLiteralExpression(node.initializer)) {
          for (const el of node.initializer.elements) {
            maybeQueueLiteral(el);
          }
          return;
        }
      }
      if (
        transformTableRows &&
        prop === 'rows' &&
        ts.isArrayLiteralExpression(node.initializer)
      ) {
        for (const rowNode of node.initializer.elements) {
          if (ts.isArrayLiteralExpression(rowNode)) {
            rowNode.elements.forEach((cell, idx) => {
              // Keep column 0 technical keys intact; typograph descriptive columns 1..N
              if (idx > 0) maybeQueueLiteral(cell);
            });
          }
        }
        return;
      }
    }
    ts.forEachChild(node, visit);
  }

  visit(sf);
  return { output: applyReplacements(source, edits), touched };
}

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const webRoot = path.resolve(__dirname, '..');

// 1. Process web/src/content/manualContent.ts
const manualPath = path.join(webRoot, 'src/content/manualContent.ts');
const manualSrc = fs.readFileSync(manualPath, 'utf8');
const manualRes = typographTsSource(
  manualSrc,
  'manualContent.ts',
  new Set(['subtitle', 'text', 'note', 'result', 'where', 'lead']),
  true,
);
if (manualRes.output !== manualSrc) {
  fs.writeFileSync(manualPath, manualRes.output, 'utf8');
}

// 2. Process <script> prose inside web/src/components/OnboardingTour.svelte
const tourPath = path.join(webRoot, 'src/components/OnboardingTour.svelte');
const tourSrc = fs.readFileSync(tourPath, 'utf8');
const scriptMatch = tourSrc.match(/(<script[^>]*>)([\s\S]*?)(<\/script>)/);
let tourTouched = 0;
let nextTourSrc = tourSrc;
if (scriptMatch) {
  const scriptContent = scriptMatch[2];
  const tourRes = typographTsSource(
    scriptContent,
    'OnboardingTour.ts',
    new Set(['body', 'bullets']),
    false,
  );
  tourTouched = tourRes.touched;
  if (tourRes.output !== scriptContent) {
    nextTourSrc = tourSrc.replace(scriptContent, () => tourRes.output);
  }
}

// Also typograph the inline unsupported-MIDI warning paragraph in OnboardingTour.svelte
const envNoteRe = /(<div class="env-note warn">\s*)([\s\S]*?)(\s*<\/div>)/;
nextTourSrc = nextTourSrc.replace(envNoteRe, (full, pre, body, post) => {
  const origTrimmed = body.trim();
  const compact = origTrimmed.replace(/\s+/g, ' ');
  const next = runTypograf(compact);
  if (next === origTrimmed) return full;
  tourTouched += 1;
  return `${pre}${next}${post}`;
});

if (nextTourSrc !== tourSrc) {
  fs.writeFileSync(tourPath, nextTourSrc, 'utf8');
}

const nbspManual = (manualRes.output.match(/\u00A0/g) || []).length;
const nbspTour = (nextTourSrc.match(/\u00A0/g) || []).length;
console.log(
  `Typograf complete: manualContent.ts (${manualRes.touched} strings updated, ${nbspManual} NBSPs), OnboardingTour.svelte (${tourTouched} strings updated, ${nbspTour} NBSPs)`,
);
