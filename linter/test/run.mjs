#!/usr/bin/env node
// Tests for the checks. Free, no installs. Run: npm run test:linter
// Part 1 runs the checks on template slides (must be clean) and on deliberately broken copies (must be caught).
// Part 2 runs the built plugin file against a pretend Figma, to catch crashes in the Figma code.
import { readFileSync } from 'node:fs';
import vm from 'node:vm';
import { runChecks, neededRuleIds } from '../checks/index.js';
import { agenda, statement, sessionIntro, find } from './fixtures.mjs';

const all = JSON.parse(readFileSync(new URL('../../rules/rules.json', import.meta.url), 'utf8')).rules;
const RULES = {};
for (const id of neededRuleIds()) { const r = all.find((x) => x.id === id); RULES[id] = { statement: r.statement, values: r.values, source: r.source.ref }; }

let failed = 0, passed = 0;
function expect(label, slide, wanted) {
  const got = runChecks([slide], RULES).filter((f) => f.level !== 'info');
  const ok = wanted.length === 0 ? got.length === 0
    : got.length >= wanted.length && wanted.every((w) => got.some((f) => f.rules.includes(w.rule) && f.level === (w.level || 'error') && (!w.says || f.message.includes(w.says))));
  if (ok) { passed++; console.log('  ok    ' + label); }
  else { failed++; console.log('  FAIL  ' + label + '\n        wanted: ' + JSON.stringify(wanted) + '\n        got:    ' + JSON.stringify(got.map((f) => [f.rules.join('+'), f.level, f.message]))); }
}
const change = (slide, fn) => { fn(slide); return slide; };

console.log('Templates as drawn in Figma: nothing to report');
for (const n of [5, 4, 3]) expect(`T08 agenda, ${n} topics`, agenda(n), []);
for (const n of [5, 4, 3]) expect(`T40 last session, ${n} topics`, agenda(n, 'T40'), []);
expect('T11 statement (dark)', statement('T11'), []);
expect('T12 statement (light)', statement('T12'), []);
expect('T39 session introduction', sessionIntro(), []);

console.log('Agenda arrows');
expect('4 topics, straight arrow on row 4 instead of row 3', change(agenda(4), (s) => {
  const b3 = find(s, 'Bracket 3'), b4 = find(s, 'Bracket 4');
  Object.assign(b3, { x: 742, y: 664, width: 279, height: 0.4 }); // squashed: no longer reaches the line properly
  Object.assign(b4, { x: 508, y: 797, width: 513, height: 0 });
}), [{ rule: 'SD-011' }]);
expect('5 topics, all rows moved up by one step (straight arrow now hits row 5)', change(agenda(5), (s) => {
  s.nodes.filter((n) => n.name === 'Session Topics' && n.parentId === null).forEach((r) => { r.y -= 133; });
}), [{ rule: 'SD-011', says: 'Topic box 1' }, { rule: 'SD-011', says: 'goes to topic 5' }]);
expect('two straight arrows', change(agenda(5), (s) => Object.assign(find(s, 'Bracket 3'), { x: 508, y: 531, width: 513, height: 0 })), [{ rule: 'SD-011', says: 'Found 2 straight arrows' }, { rule: 'SD-013', says: 'Topic 3' }]);
expect('a bent arrow that does not start on the straight line', change(agenda(5), (s) => Object.assign(find(s, 'Bracket 1'), { y: 265, height: 300 })), [{ rule: 'SD-013', says: 'Topic 1' }]);
expect('six topics', change(agenda(5), (s) => s.nodes.push({ id: 'x', parentId: null, name: 'Session Topics', type: 'INSTANCE', x: 1025, y: 879.5, width: 845, height: 101 })), [{ rule: 'SD-181', says: 'Found 6' }]);
expect('T40 with 3 topics, straight arrow too short', change(agenda(3, 'T40'), (s) => Object.assign(find(s, 'Bracket 2'), { x: 742, width: 279 })), [{ rule: 'SD-182', says: 'straight arrow runs' }]);
expect('a missing arrow', change(agenda(4), (s) => s.nodes.splice(s.nodes.indexOf(find(s, 'Bracket 1')), 1)), [{ rule: 'SD-011', says: 'Found 3 arrows' }, { rule: 'SD-013', says: 'Topic 1' }]);

console.log('Fixed sizes');
expect('statement box 1200 wide', change(statement('T12'), (s) => Object.assign(find(s, 'Statement'), { x: 360, width: 1200 })), [{ rule: 'SD-008', says: '1200 × 980' }]);
expect('statement not vertically centred', change(statement('T11'), (s) => { find(s, 'Statement').alignV = 'TOP'; }), [{ rule: 'SD-008', says: 'middle' }]);
expect('session intro image 861 × 980 at x 1009', change(sessionIntro(), (s) => Object.assign(find(s, 'Image Placeholder'), { x: 1009, width: 861 })), [{ rule: 'SD-009', says: '861 × 980' }]);
expect('session intro image renamed but still found by its picture', change(sessionIntro(), (s) => Object.assign(find(s, 'Image Placeholder'), { name: 'hero.png', type: 'RECTANGLE', hasImageFill: true, height: 900 })), [{ rule: 'SD-009', says: '860 × 900' }]);
expect('session intro with no image at all', change(sessionIntro(), (s) => s.nodes.pop()), [{ rule: 'SD-009', level: 'warning' }]);

console.log('Fonts');
expect('Inter on an agenda title', change(agenda(5), (s) => { find(s, 'Title').fonts = ['Inter']; }), [{ rule: 'SD-030', says: 'Inter' }]);
expect('Figtree mixed with Poppins in one text box', change(statement(), (s) => { find(s, 'Statement').fonts = ['Figtree', 'Poppins']; }), [{ rule: 'SD-030', says: 'Poppins' }]);
expect('Catways is allowed', change(sessionIntro(), (s) => { find(s, 'Learning objective').fonts = ['Catways']; }), []);

// ---- Part 2: the built plugin file in a pretend Figma
console.log('Built plugin (linter/plugin/code.js) in a pretend Figma');
const mixed = Symbol('mixed');
const mk = (type, name, x, y, width, height, extra = {}) => ({ id: 'f' + Math.random().toString(36).slice(2, 8), type, name, visible: true, width, height, absoluteBoundingBox: { x, y, width, height }, absoluteTransform: [[1, 0, x], [0, 1, y]], ...extra });
const textNode = (name, x, y, w, h, family, extra = {}) => mk('TEXT', name, x, y, w, h, { characters: 'Hello', fontName: { family, style: 'Bold' }, getRangeAllFontNames: () => [{ family, style: 'Bold' }], getRangeAllFontSizes: () => [96], textAlignHorizontal: 'CENTER', textAlignVertical: 'CENTER', fills: [], ...extra });
const OX = 5000, OY = -300; // the slides sit somewhere on the canvas, not at 0,0
const templateT12 = { type: 'COMPONENT', name: 'T12 · Statement (light)', parent: { type: 'PAGE' } };
const goodSlide = mk('FRAME', 'BIMA_M01_LV01_07', OX, OY, 1920, 1080, { children: [
  mk('INSTANCE', 'T12 · Statement (light)', OX, OY, 1920, 1080, { getMainComponentAsync: async () => templateT12, children: [textNode('Statement', OX + 260, OY + 50, 1400, 980, 'Figtree')] }) ] });
const badSlide = mk('FRAME', 'BIMA_M01_LV01_08', OX + 2000, OY, 1920, 1080, { children: [
  mk('INSTANCE', 'T12 · Statement (light)', OX + 2000, OY, 1920, 1080, { getMainComponentAsync: async () => templateT12, children: [
    textNode('Statement', OX + 2000 + 300, OY + 50, 1320, 980, 'Inter'),
    mk('RECTANGLE', 'hidden', 0, 0, 10, 10, { visible: false, fills: mixed }) ] }) ] });
const section = mk('SECTION', 'Session 1', 0, 0, 9000, 2000, { children: [goodSlide, badSlide] });
const notASlide = mk('FRAME', 'Notes', 0, 3000, 800, 600, { children: [] });
const messages = [];
const figma = { mixed, showUI() {}, ui: { postMessage: (m) => messages.push(m), onmessage: null }, currentPage: { name: 'Test page', selection: [], children: [section, notASlide] }, viewport: { scrollAndZoomIntoView() {} }, getNodeByIdAsync: async () => null, closePlugin() {} };
vm.runInNewContext(readFileSync(new URL('../plugin/code.js', import.meta.url), 'utf8'), { figma, __html__: '', console });
await figma.ui.onmessage({ type: 'run', scope: 'page' });
const result = messages.find((m) => m.type === 'result');
const err = messages.find((m) => m.type === 'error');
const check = (label, ok, detail) => { if (ok) { passed++; console.log('  ok    ' + label); } else { failed++; console.log('  FAIL  ' + label + (detail ? '\n        ' + detail : '')); } };
check('runs without an error', !err && !!result, err && err.message);
if (result) {
  check('finds the 2 slides inside a section and skips the small frame', result.slides.length === 2 && result.skipped === 1, JSON.stringify([result.slides.length, result.skipped]));
  check('recognises the template from the component name', result.slides.every((s) => s.template === 'T12'), JSON.stringify(result.slides));
  const good = result.findings.filter((f) => f.slideId === goodSlide.id), bad = result.findings.filter((f) => f.slideId === badSlide.id);
  check('good slide: nothing reported (positions measured from the slide, not the canvas)', good.length === 0, JSON.stringify(good));
  check('bad slide: wrong font and wrong statement box both reported', bad.some((f) => f.rules.includes('SD-030')) && bad.some((f) => f.rules.includes('SD-008')), JSON.stringify(bad));
}

console.log(`\n${passed} passed, ${failed} failed.`);
process.exit(failed ? 1 : 0);
