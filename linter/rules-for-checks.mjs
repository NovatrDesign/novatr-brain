// Collects what the checks need from the Brain: the rules they use and the colour values.
// Used by the build (to put them inside the plugin) and by the tests.
import { readFileSync } from 'node:fs';
import { neededRuleIds } from './checks/index.js';

const read = (p) => JSON.parse(readFileSync(new URL(p, import.meta.url), 'utf8'));

export function loadForChecks() {
  const all = read('../rules/rules.json').rules;
  const rules = {};
  for (const id of neededRuleIds()) {
    const r = all.find((x) => x.id === id);
    if (!r) throw new Error(`The checks need rule ${id}, but it is not in rules/rules.json.`);
    if (r.status !== 'active') throw new Error(`The checks use rule ${id}, but it is ${r.status} (replaced by ${r.superseded_by}). Update the check.`);
    rules[id] = { statement: r.statement, check: r.check, values: r.values, source: r.source.ref + (r.source.figma_node ? ' · node ' + r.source.figma_node : '') };
  }
  const tokens = read('../brand/learning-content/tokens.json');
  const tracks = {}, palette = {};
  for (const [track, t] of Object.entries(tokens.tracks)) tracks[track] = t.accent;
  for (const family of ['Gray', 'Success', ...Object.values(tracks)]) {
    palette[family] = {};
    for (const [step, hex] of Object.entries(tokens.colours[family])) if (/^\d+$/.test(step) && hex) palette[family][step] = hex;
  }
  for (const [family, step] of [['Gray', '100'], ['Gray', '400'], ['Success', '100'], ['Success', '500'], ...Object.values(tracks).flatMap((f) => [[f, '100'], [f, '500']])]) {
    if (!palette[family][step]) throw new Error(`The session card check needs ${family} ${step}, but brand/learning-content/tokens.json has no value for it.`);
  }
  // Template codes and names, so a slide can be recognised by the name of its template (see checks/template-names.js).
  const templates = read('../playbooks/session-decks/templates.json').templates.map((t) => ({ code: t.code, name: t.name }));
  // Number-only copies from an older library whose real template was read from a file. Never guessed.
  const copies = {};
  for (const c of read('../playbooks/session-decks/other-numbering.json').number_only_copies) copies[/T\d{2}/.exec(c.copy_name)[0]] = c.playbook_code;
  const olderFrom = Math.min(...read('../playbooks/session-decks/other-numbering.json').by_name.map((n) => Number(n.other_code.slice(1))));
  return { rules, colours: { palette, tracks }, templates, copies, olderFrom };
}
