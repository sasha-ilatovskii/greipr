import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import {
  MANUAL_SECTIONS,
  MANUAL_SUBTITLE,
  MANUAL_TITLE,
} from '../src/content/manualContent.ts';

function plainText(s) {
  return String(s).replace(/\u00A0/g, ' ');
}

function escapeMdCell(s) {
  return plainText(s).replace(/\|/g, '\\|').replace(/\r?\n/g, ' ');
}

function renderBlock(block) {
  const lines = [];

  if (block.type === 'p') {
    lines.push(plainText(block.text), '');
  } else if (block.type === 'callout') {
    const tag =
      block.tone === 'warn' ? 'WARNING' : block.tone === 'ok' ? 'IMPORTANT' : 'NOTE';
    lines.push(`> [!${tag}]`);
    lines.push(`> **${plainText(block.title)}** — ${plainText(block.text)}`, '');
  } else if (block.type === 'bullets') {
    for (const item of block.items) {
      if (item.lead) {
        lines.push(`- **${plainText(item.lead)}**: ${plainText(item.text)}`);
      } else {
        lines.push(`- ${plainText(item.text)}`);
      }
    }
    lines.push('');
  } else if (block.type === 'table') {
    lines.push(`| ${block.headers.map(escapeMdCell).join(' | ')} |`);
    lines.push(`| ${block.headers.map(() => '---').join(' | ')} |`);
    for (const row of block.rows) {
      lines.push(`| ${row.map(escapeMdCell).join(' | ')} |`);
    }
    lines.push('');
  } else if (block.type === 'gestures') {
    lines.push('| Control / Area | Gesture | Result |');
    lines.push('| --- | --- | --- |');
    for (const g of block.items) {
      lines.push(
        `| ${escapeMdCell(g.where)} | \`${escapeMdCell(g.gesture)}\` | ${escapeMdCell(g.result)} |`,
      );
    }
    lines.push('');
  } else if (block.type === 'recipes') {
    for (const r of block.items) {
      lines.push(`- **${plainText(r.title)}** — \`${plainText(r.spec)}\`  `);
      lines.push(`  ${plainText(r.note)}`);
    }
    lines.push('');
  }

  return lines;
}

export function renderManualMarkdown() {
  const out = [
    `# ${MANUAL_TITLE}`,
    '',
    `> ${MANUAL_SUBTITLE}`,
    '>',
    '> *Auto-generated from `web/src/content/manualContent.ts` — single source of truth for both the offline in-app Manual (`?manual`) and static / GitHub Wiki documentation.*',
    '',
    '## Deep Links (Web App Query Parameters)',
    '',
    '- `?manual` — open the built-in offline Manual directly',
    '- `?manual=<section>` — jump directly to a chapter (`setup`, `gestures`, `cntr`, `modes`, `fdbk`, `live`, `prfl`, `stng`)',
    '- `?tour=1` — start the interactive Onboarding Tour',
    '',
    '## Table of Contents',
    '',
  ];

  for (const sec of MANUAL_SECTIONS) {
    out.push(`- [${sec.code}. ${sec.title}](#${sec.code}-${sec.id}) — \`?manual=${sec.id}\``);
  }
  out.push('', '---', '');

  for (const sec of MANUAL_SECTIONS) {
    out.push(`<a id="${sec.code}-${sec.id}"></a>`, '');
    out.push(`## ${sec.code}. ${plainText(sec.title)}`, '');
    out.push(`*${plainText(sec.subtitle)}*`, '');

    for (const sub of sec.subsections) {
      out.push(`### ${plainText(sub.title)}`, '');
      for (const block of sub.blocks) {
        out.push(...renderBlock(block));
      }
    }

    out.push('---', '');
  }

  return `${out.join('\n').trimEnd()}\n`;
}

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const outPath = path.resolve(__dirname, '../../docs/WEB_MANUAL.md');

const markdown = renderManualMarkdown();
fs.mkdirSync(path.dirname(outPath), { recursive: true });
fs.writeFileSync(outPath, markdown, 'utf8');
console.log(`Generated ${outPath} (${markdown.length} bytes)`);
