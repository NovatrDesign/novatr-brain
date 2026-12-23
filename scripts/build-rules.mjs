#!/usr/bin/env node
// Builds rules/rules.json from every playbooks/<name>/rules.json.
// Usage:  node scripts/build-rules.mjs          (rebuild)
//         node scripts/build-rules.mjs --check  (fail if rules.json is out of date)
// No dependencies: plain Node only.
import { readdirSync, readFileSync, writeFileSync, existsSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const playbooksDir = join(root, 'playbooks');
const outFile = join(root, 'rules', 'rules.json');

const CHECKS = ['automatic', 'person', 'draft-file'];
const STATUSES = ['active', 'superseded'];
const SOURCE_TYPES = ['figma', 'decision', 'handoff'];
const REQUIRED = ['id', 'area', 'statement', 'check', 'values', 'source', 'status'];
const ALLOWED = [...REQUIRED, 'tags', 'superseded_by', 'notes'];

const errors = [];
const rules = [];
const playbooks = [];
const templates = [];
const seen = new Map();

for (const name of readdirSync(playbooksDir).sort()) {
  const file = join(playbooksDir, name, 'rules.json');
  if (!existsSync(file)) continue;
  const where = `playbooks/${name}/rules.json`;
  let data;
  try {
    data = JSON.parse(readFileSync(file, 'utf8'));
  } catch (e) {
    errors.push(`${where}: not valid JSON (${e.message})`);
    continue;
  }
  if (data.playbook !== name) errors.push(`${where}: "playbook" must be "${name}"`);
  if (!Array.isArray(data.rules)) {
    errors.push(`${where}: "rules" must be a list`);
    continue;
  }
  playbooks.push({ playbook: name, title: data.title ?? name, figma_source: data.figma_source ?? null, rule_count: data.rules.length });

  const tplFile = join(playbooksDir, name, 'templates.json');
  if (existsSync(tplFile)) {
    try {
      for (const tpl of JSON.parse(readFileSync(tplFile, 'utf8')).templates) templates.push({ ...tpl, playbook: name });
    } catch (e) {
      errors.push(`playbooks/${name}/templates.json: not valid JSON (${e.message})`);
    }
  }

  for (const rule of data.rules) {
    const at = `${where} ${rule.id ?? '(no id)'}`;
    for (const key of REQUIRED) if (!(key in rule)) errors.push(`${at}: missing "${key}"`);
    for (const key of Object.keys(rule)) if (!ALLOWED.includes(key)) errors.push(`${at}: unknown field "${key}"`);
    if (typeof rule.id !== 'string' || !/^[A-Z]+-\d{3}$/.test(rule.id)) errors.push(`${at}: id must look like SD-001`);
    if (seen.has(rule.id)) errors.push(`${at}: id already used in ${seen.get(rule.id)}`);
    seen.set(rule.id, where);
    if (typeof rule.statement !== 'string' || !rule.statement.trim()) errors.push(`${at}: statement is empty`);
    if (!CHECKS.includes(rule.check)) errors.push(`${at}: check must be one of ${CHECKS.join(', ')}`);
    if (!STATUSES.includes(rule.status)) errors.push(`${at}: status must be one of ${STATUSES.join(', ')}`);
    if (rule.values === null || typeof rule.values !== 'object' || Array.isArray(rule.values)) errors.push(`${at}: values must be an object (use {} if none)`);
    const s = rule.source;
    if (!s || !SOURCE_TYPES.includes(s.type)) errors.push(`${at}: source.type must be one of ${SOURCE_TYPES.join(', ')}`);
    else {
      if (typeof s.ref !== 'string' || !s.ref.trim()) errors.push(`${at}: source.ref is empty`);
      if (typeof s.verified !== 'boolean') errors.push(`${at}: source.verified must be true or false`);
      if (s.type === 'figma' && !s.figma_node) errors.push(`${at}: a figma source needs source.figma_node`);
    }
    if (rule.tags && !Array.isArray(rule.tags)) errors.push(`${at}: tags must be a list`);
    rules.push({ ...rule, playbook: name });
  }
}

for (const rule of rules) {
  if (rule.superseded_by && !seen.has(rule.superseded_by)) errors.push(`${rule.id}: superseded_by points to unknown rule ${rule.superseded_by}`);
  if (rule.superseded_by && rule.status !== 'superseded') errors.push(`${rule.id}: has superseded_by but status is not "superseded"`);
}

if (errors.length) {
  console.error(`Found ${errors.length} problem(s):\n- ${errors.join('\n- ')}`);
  process.exit(1);
}

const output = JSON.stringify({
  _note: 'GENERATED FILE. Do not edit by hand. Edit playbooks/<name>/rules.json, then run: npm run build:rules',
  playbooks,
  templates,
  rules,
}, null, 2) + '\n';

if (process.argv.includes('--check')) {
  const current = existsSync(outFile) ? readFileSync(outFile, 'utf8') : '';
  if (current !== output) {
    console.error('rules/rules.json is out of date. Run: npm run build:rules');
    process.exit(1);
  }
  console.log(`OK: rules/rules.json is up to date (${rules.length} rules).`);
} else {
  writeFileSync(outFile, output);
  const unverified = rules.filter((r) => !r.source.verified).length;
  console.log(`Wrote rules/rules.json: ${rules.length} rules from ${playbooks.length} playbooks (${unverified} not yet verified against Figma).`);
}
