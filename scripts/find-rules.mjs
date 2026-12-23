#!/usr/bin/env node
// Find rules in rules/rules.json. Free, no installs. Examples:
//   npm run find -- --tag agenda
//   npm run find -- --playbook read-assets --tag templates
//   npm run find -- --template T08
//   npm run find -- --text "screenshot border"
//   npm run find -- --id SD-011
// Values and notes are always shown. Add --short for one line per rule.
import { readFileSync } from 'node:fs';
const root = new URL('..', import.meta.url);
const data = JSON.parse(readFileSync(new URL('rules/rules.json', root), 'utf8'));
const args = process.argv.slice(2);
const opt = {}; const flags = new Set();
for (let i = 0; i < args.length; i++) {
  if (!args[i].startsWith('--')) continue;
  const key = args[i].slice(2);
  if (['full', 'short', 'all', 'json'].includes(key)) flags.add(key); else opt[key] = (args[++i] || '').toLowerCase();
}
if (!Object.keys(opt).length && !flags.size) {
  console.log('Usage: npm run find -- [--playbook name] [--tag word] [--template T08] [--text "words"] [--id SD-011] [--check automatic|person|draft-file] [--short] [--all] [--json]');
  console.log('Playbooks: ' + data.playbooks.map((p) => `${p.playbook} (${p.rule_count})`).join(', '));
  process.exit(0);
}
let template = null;
if (opt.template) {
  template = data.templates.find((t) => t.code.toLowerCase() === opt.template);
  if (!template) { console.error(`No template "${opt.template}". Templates are listed in playbooks/session-decks/templates.json.`); process.exit(1); }
}
const phrase = opt.text ? opt.text.trim() : '';
const codeRe = template ? new RegExp(`\\b${template.code}\\b`) : null;
const hits = data.rules.filter((r) => {
  if (!flags.has('all') && r.status !== 'active') return false;
  if (opt.id && r.id.toLowerCase() !== opt.id) return false;
  if (opt.playbook && r.playbook !== opt.playbook) return false;
  if (opt.check && r.check !== opt.check) return false;
  const tags = (r.tags || []).map((t) => t.toLowerCase());
  if (opt.tag && !tags.includes(opt.tag)) return false;
  if (template && !(tags.includes(opt.template) || (template.see_rules || []).includes(r.id) || codeRe.test(r.statement))) return false;
  if (phrase) { const hay = [r.statement, r.notes || '', JSON.stringify(r.values || {}), tags.join(' ')].join(' ').toLowerCase(); if (!hay.includes(phrase)) return false; }
  return true;
});
if (flags.has('json')) { console.log(JSON.stringify({ template, rules: hits }, null, 2)); process.exit(0); }
if (template) {
  console.log(`${template.code} ${template.name}`);
  for (const k of ['when', 'capacity', 'playbook_page', 'component_node', 'draft2_node', 'draft2_nodes']) if (template[k]) console.log(`  ${k}: ${typeof template[k] === 'string' ? template[k] : JSON.stringify(template[k])}`);
  console.log('');
}
const checkWords = { automatic: 'automatic', person: 'needs a person', 'draft-file': 'needs the draft file' };
for (const r of hits) {
  const flag = r.source.verified ? '' : '  [NOT VERIFIED against Figma]';
  console.log(`${r.id}  (${checkWords[r.check]})${r.status === 'superseded' ? '  [SUPERSEDED by ' + r.superseded_by + ']' : ''}${flag}`);
  console.log(`  ${r.statement}`);
  console.log(`  Source: ${r.source.ref}${r.source.figma_node ? ' · node ' + r.source.figma_node : ''}`);
  if (!flags.has('short')) {
    if (Object.keys(r.values || {}).length) console.log('  Values: ' + JSON.stringify(r.values));
    if (r.notes) console.log('  Notes: ' + r.notes);
  }
  console.log('');
}
console.log(`${hits.length} rule${hits.length === 1 ? '' : 's'} found.`);
