#!/usr/bin/env node
// Writes linter/COVERAGE.md: for every rule a tool could check ("automatic"), whether the Playbook Linter checks it.
// Free, no installs. Run: npm run coverage        Check only: npm run coverage -- --check
import { readFileSync, writeFileSync, existsSync } from 'node:fs';
import { CHECKS, READ_CHECKS, BY_HAND } from '../linter/checks/index.js';

const rules = JSON.parse(readFileSync(new URL('../rules/rules.json', import.meta.url), 'utf8')).rules;
const covered = new Map();
for (const c of [...CHECKS, ...READ_CHECKS]) for (const id of c.rules) covered.set(id, [...(covered.get(id) || []), c.title]);
const short = (s) => (s.length > 150 ? s.slice(0, 147) + '…' : s).replace(/\|/g, '/');
const areas = [['SD', 'Session decks'], ['RA', 'Read assets'], ['IM', 'Imagery'], ['VD', 'Video'], ['MO', 'Motion'], ['NFW', 'Novatr for Work']];
const lines = ['# Which rules the Playbook Linter checks', '',
  'Written by `npm run coverage`. Do not edit by hand.', '',
  'Only rules marked "automatic" (a tool could check them) are listed. Rules that need a person or the draft file are not.',
  'A rule can be listed as checked when the linter covers only part of it; `linter/README.md` says exactly what each check looks for.', ''];
const totals = [];
for (const [prefix, title] of areas) {
  const mine = rules.filter((r) => r.id.startsWith(prefix + '-') && r.status === 'active' && r.check === 'automatic');
  if (!mine.length) continue;
  const yes = mine.filter((r) => covered.has(r.id));
  totals.push(`| ${title} | ${mine.length} | ${yes.length} | ${mine.length - yes.length} |`);
  lines.push(`## ${title}`, '', `${yes.length} of ${mine.length} automatic rules have a check.`, '', '| Rule | Checked by | What the rule says |', '| --- | --- | --- |');
  for (const r of mine) lines.push(`| ${r.id} | ${covered.has(r.id) ? covered.get(r.id).join(', ') : BY_HAND.includes(r.id) ? 'listed as "check by hand"' : 'not yet'} | ${short(r.statement)} |`);
  lines.push('');
}
lines.splice(7, 0, '| Area | Automatic rules | With a check | Not yet |', '| --- | --- | --- | --- |', ...totals, '');
const text = lines.join('\n');
const target = new URL('../linter/COVERAGE.md', import.meta.url);
if (process.argv.includes('--check')) {
  if (!existsSync(target) || readFileSync(target, 'utf8') !== text) { console.error('linter/COVERAGE.md is out of date. Run: npm run coverage'); process.exit(1); }
  console.log('OK: linter/COVERAGE.md is up to date.');
} else { writeFileSync(target, text); console.log('Wrote linter/COVERAGE.md'); }
