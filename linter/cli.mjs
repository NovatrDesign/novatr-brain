#!/usr/bin/env node
// Runs the same checks as the Figma plugin on a snapshot file, outside Figma. Free, no installs.
//   npm run lint:snapshot -- path/to/linter-snapshot.json            prints a summary
//   npm run lint:snapshot -- snapshot.json --csv report.csv           also writes every finding to a CSV file
//   npm run lint:snapshot -- snapshot.json --md report.md             also writes a readable report
//   npm run lint:snapshot -- snapshot.json --strict                   exits with an error when anything is "must fix"
// A snapshot comes from the plugin ("Download snapshot"), or from any tool that writes the format in linter/SNAPSHOT.md
// (for example the Learning Units Engine, to check a deck it has built).
import { readFileSync, writeFileSync } from 'node:fs';
import { runChecks, runReadChecks, resolveTemplates } from './checks/index.js';
import { loadForChecks } from './rules-for-checks.mjs';

const args = process.argv.slice(2);
const file = args.find((a) => !a.startsWith('--'));
const option = (name) => { const i = args.indexOf(name); return i === -1 ? null : args[i + 1]; };
if (!file) { console.error('Give the path of a snapshot file. Example: npm run lint:snapshot -- linter-snapshot.json'); process.exit(2); }

let data;
try { data = JSON.parse(readFileSync(file, 'utf8')); } catch (e) { console.error(`Could not read ${file}: ${e.message}`); process.exit(2); }
if (Array.isArray(data)) data = { slides: data, assets: [] };
if (!data || !Array.isArray(data.slides)) { console.error('This is not a linter snapshot: it has no "slides" list. See linter/SNAPSHOT.md.'); process.exit(2); }
const slides = data.slides.map((s, i) => ({ index: i, ...s }));
const assets = (data.assets || []).map((a, i) => ({ index: i, kind: 'read', ...a }));

const { rules, colours, templates, copies, olderFrom } = loadForChecks();
resolveTemplates(slides, templates, copies, olderFrom);
const findings = [...runChecks(slides, rules, colours), ...runReadChecks(assets, rules, colours)];
const LABEL = { error: 'Must fix', warning: 'Check by hand', info: 'Note' };
const count = (level) => findings.filter((f) => f.level === level).length;

console.log(`${slides.length} slide${slides.length === 1 ? '' : 's'} and ${assets.length} Read asset${assets.length === 1 ? '' : 's'} checked${data.page ? ` (page "${data.page}")` : ''}.`);
console.log(`${count('error')} must fix, ${count('warning')} to check by hand, ${count('info')} notes. ${findings.filter((f) => f.fix).length} have a one-click fix in the plugin.`);
const kinds = new Map();
for (const f of findings.filter((x) => x.level !== 'info')) {
  const key = f.rules.join('+') + ' | ' + f.message.replace(/"[^"]*"/g, '"…"').replace(/\d+(\.\d+)?/g, 'n').slice(0, 80);
  kinds.set(key, (kinds.get(key) || 0) + 1);
}
for (const [key, n] of [...kinds].sort((a, b) => b[1] - a[1]).slice(0, 25)) console.log(`  ${String(n).padStart(4)} × ${key}`);
if (kinds.size > 25) console.log(`  …and ${kinds.size - 25} more kinds. Use --csv or --md for the full list.`);

const cell = (v) => '"' + String(v ?? '').replace(/"/g, '""') + '"';
if (option('--csv')) {
  const rows = [['Slide or asset', 'Level', 'Rules', 'What was found', 'Fix in plugin']].concat(findings.map((f) => [f.slideName, LABEL[f.level], f.rules.join(' '), f.message, f.fix ? f.fix.label : '']));
  writeFileSync(option('--csv'), '\uFEFF' + rows.map((r) => r.map(cell).join(',')).join('\r\n') + '\r\n');
  console.log(`Wrote ${option('--csv')}`);
}
if (option('--md')) {
  const lines = [`# Playbook Linter report${data.page ? ': ' + data.page : ''}`, '', `${slides.length} slides and ${assets.length} Read assets checked. ${count('error')} must fix, ${count('warning')} to check by hand, ${count('info')} notes.`, ''];
  for (const item of [...slides, ...assets]) {
    const mine = findings.filter((f) => f.slideId === item.id);
    if (!mine.length) continue;
    lines.push(`## ${item.name}${item.template ? ' (' + item.template + ')' : ''}`, '');
    for (const level of ['error', 'warning', 'info']) for (const f of mine.filter((x) => x.level === level)) lines.push(`- **${LABEL[level]}** (${f.rules.join(', ')}): ${f.message}`);
    lines.push('');
  }
  writeFileSync(option('--md'), lines.join('\n'));
  console.log(`Wrote ${option('--md')}`);
}
if (args.includes('--strict') && count('error') > 0) process.exit(1);
