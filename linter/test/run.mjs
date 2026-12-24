#!/usr/bin/env node
// Tests for the checks. Free, no installs. Run: npm run test:linter
// Part 1 runs the checks on template slides (must be clean) and on deliberately broken copies (must be caught).
// Part 2 runs the built plugin file against a pretend Figma, to catch crashes in the Figma code.
import { readFileSync } from 'node:fs';
import vm from 'node:vm';
import { runChecks } from '../checks/index.js';
import { loadForChecks } from '../rules-for-checks.mjs';
import { C, node, text, slide, agenda, progress, statement, sessionIntro, moduleSessions, houseRules, screenshotSlide, find } from './fixtures.mjs';

const { rules: RULES, colours: COLOURS } = loadForChecks();

let failed = 0, passed = 0;
// wanted: [] means "nothing to report". Otherwise every wanted finding must be there.
// exact: true also fails when anything else is reported (to catch false alarms next to a real one).
function expect(label, slides, wanted, exact = false) {
  const got = runChecks([].concat(slides), RULES, COLOURS).filter((f) => f.level !== 'info');
  const hit = (w) => got.some((f) => f.rules.includes(w.rule) && f.level === (w.level || 'error') && (!w.says || f.message.includes(w.says)));
  const ok = wanted.length === 0 ? got.length === 0 : wanted.every(hit) && (!exact || got.length === wanted.length);
  if (ok) { passed++; console.log('  ok    ' + label); }
  else { failed++; console.log('  FAIL  ' + label + '\n        wanted: ' + JSON.stringify(wanted) + '\n        got:    ' + JSON.stringify(got.map((f) => [f.rules.join('+'), f.level, f.message]))); }
}
const change = (s, fn) => { fn(s); return s; };
const rows = (s) => s.nodes.filter((n) => n.name === 'Session Topics' && n.type === 'INSTANCE');
const cards = (s) => s.nodes.filter((n) => n.name === 'Session Card');

console.log('Templates as drawn in Figma: nothing to report');
for (const n of [5, 4, 3]) expect(`T08 agenda, ${n} topics`, agenda(n), []);
for (const n of [5, 4, 3]) expect(`T40 last session, ${n} topics`, agenda(n, 'T40'), []);
expect('T09 progress and T35 session summary', [progress(5), progress(5, 'T35')], []);
expect('T11 statement (dark, white text)', statement('T11'), []);
expect('T12 statement (light)', statement('T12'), []);
expect('T39 session introduction', sessionIntro(), []);
for (const v of ['A', 'B', 'C']) expect(`T07 module sessions, version ${v}`, moduleSessions(v), []);
expect('T03 house rules', houseRules(), []);
expect('a screenshot slide', screenshotSlide(), []);
expect('a whole small deck', [houseRules(), moduleSessions('A'), moduleSessions('C'), sessionIntro(), agenda(4), progress(4), statement(), progress(4), progress(4, 'T35')], []);

console.log('Agenda arrows');
expect('4 topics, straight arrow on row 4 instead of row 3', change(agenda(4), (s) => {
  Object.assign(find(s, 'Bracket 3'), { x: 742, y: 664, width: 279, height: 0.4 });
  Object.assign(find(s, 'Bracket 4'), { x: 508, y: 797, width: 513, height: 0 });
}), [{ rule: 'SD-011' }]);
expect('5 topics, all rows moved up by one step', change(agenda(5), (s) => rows(s).forEach((r) => { r.y -= 133; })), [{ rule: 'SD-011', says: 'Topic box 1' }, { rule: 'SD-011', says: 'goes to topic 5' }]);
expect('two straight arrows', change(agenda(5), (s) => Object.assign(find(s, 'Bracket 3'), { x: 508, y: 531, width: 513, height: 0 })), [{ rule: 'SD-011', says: 'Found 2 straight arrows' }, { rule: 'SD-013', says: 'Topic 3' }]);
expect('a bent arrow that does not start on the straight line', change(agenda(5), (s) => Object.assign(find(s, 'Bracket 1'), { y: 265, height: 300 })), [{ rule: 'SD-013', says: 'Topic 1' }]);
expect('six topics', change(agenda(5), (s) => s.nodes.push(node('Session Topics', 'INSTANCE', 1025, 879.5, 845, 101))), [{ rule: 'SD-181', says: 'Found 6' }]);
expect('T40 with 3 topics, straight arrow too short', change(agenda(3, 'T40'), (s) => Object.assign(find(s, 'Bracket 2'), { x: 742, width: 279 })), [{ rule: 'SD-182', says: 'straight arrow runs' }], true);
expect('a missing arrow', change(agenda(4), (s) => s.nodes.splice(s.nodes.indexOf(find(s, 'Bracket 1')), 1)), [{ rule: 'SD-011', says: 'Found 3 arrows' }, { rule: 'SD-013', says: 'Topic 1' }], true);

console.log('Topic box positions');
expect('T09 topic boxes pushed down 20 px', change(progress(5), (s) => rows(s).forEach((r) => { r.y += 20; })), [{ rule: 'SD-017', says: 'Topic box 1 is at y 234.5' }]);
expect('T09 topic boxes at the agenda x (1025) instead of 947', change(progress(5), (s) => rows(s).forEach((r) => { r.x = 1025; })), [{ rule: 'SD-017', says: 'should start at x 947' }]);
expect('agenda has 4 topics, a progress slide has 5', [agenda(4), progress(4), progress(5)], [{ rule: 'SD-017', says: 'has 5 topic boxes but the agenda (T08) has 4' }], true);
expect('T40 topic boxes at x 947', change(agenda(5, 'T40'), (s) => rows(s).forEach((r) => { r.x = 947; })), [{ rule: 'SD-182', says: 'should start at x 1025' }]);

console.log('Fixed sizes');
expect('statement box 1200 wide', change(statement('T12'), (s) => Object.assign(find(s, 'Statement'), { x: 360, width: 1200 })), [{ rule: 'SD-008', says: '1200 × 980' }], true);
expect('statement not vertically centred', change(statement('T11'), (s) => { find(s, 'Statement').alignV = 'TOP'; }), [{ rule: 'SD-008', says: 'middle' }], true);
expect('session intro image holder 861 × 980 at x 1009', change(sessionIntro(), (s) => Object.assign(find(s, 'Image Placeholder'), { x: 1009, width: 861 })), [{ rule: 'SD-009', says: '861 × 980' }]);
expect('session intro with an empty placeholder', change(sessionIntro(), (s) => s.nodes.pop()), [{ rule: 'SD-161', level: 'warning', says: 'still empty' }], true);

const summary = () => change(statement(), (s) => { find(s, 'Statement').characters = 'Let\u2019s summarise what we learned'; });
console.log('What the real ETABS and STAAD.Pro decks do (must not raise alarms)');
expect('statement box only as tall as its text, sitting in the middle', change(statement('T11'), (s) => Object.assign(find(s, 'Statement'), { y: 419, height: 252, alignV: 'TOP' })), []);
expect('…but not when that box sits too high', change(statement('T11'), (s) => Object.assign(find(s, 'Statement'), { y: 200, height: 252, alignV: 'TOP' })), [{ rule: 'SD-008', says: 'its middle is at y 326' }], true);
expect('topic boxes 94 tall on the same middle line (agenda and progress)', [agenda(4), progress(4)].map((d) => change(d, (s) => rows(s).forEach((r) => { r.y += 3.5; r.height = 94; }))), []);
expect('a slide numbered T40 or T39 that is another layout is left alone', [slide('Template · T40', 'T40', [text('Title', 100, 100, 600, 60)]), slide('Template · T39', 'T39', [text('Title', 100, 100, 600, 60)]), slide('Template · T35', 'T35', [text('Title', 100, 100, 600, 60)])], []);
expect('two labels stacked inside one small library component', change(statement(), (s) => { const chip = node('Timer Chip', 'INSTANCE', 843, 50, 254, 80); s.nodes.push(chip, { ...text('Label', 900, 70, 150, 40), parentId: chip.id }, { ...text('Label', 900, 70, 150, 40), parentId: chip.id }); }), []);

expect('every topic box 2.5 px lower, arrows moved with them (older copy of the template)', change(agenda(5), (s) => s.nodes.forEach((n) => { if (n.name === 'Session Topics' || /^Bracket/.test(n.name)) n.y += 2.5; })), []);
expect('…but one box out of line is still caught', change(agenda(5), (s) => { rows(s)[1].y += 2.5; }), [{ rule: 'SD-011', says: 'Topic box 2' }]);
expect('two decks on one page: the first deck\'s closing summary is not "between topics"', [agenda(5), progress(5), summary(), agenda(5), progress(5), progress(5)].map((s, i) => Object.assign(s, { name: (i < 3 ? 'BIMC_M02_LV01_0' : 'ACP_M02_LV01_0') + i })), []);
expect('two decks on one page: topic counts are compared inside each deck', [agenda(4), progress(4), agenda(5), progress(5)].map((s, i) => Object.assign(s, { name: (i < 2 ? 'BIMC_M02_LV01_0' : 'ACP_M02_LV01_0') + i })), []);

console.log('Fonts, text colours, sizes and styles');
expect('Inter on an agenda title', change(agenda(5), (s) => { find(s, 'Title').fonts = ['Inter']; }), [{ rule: 'SD-030', says: 'Inter' }], true);
expect('Figtree mixed with Poppins in one text box', change(statement(), (s) => { find(s, 'Statement').fonts = ['Figtree', 'Poppins']; }), [{ rule: 'SD-030', says: 'Poppins' }], true);
expect('Catways is allowed, and needs no Slide/ style', change(sessionIntro(), (s) => Object.assign(find(s, 'Learning objective'), { fonts: ['Catways'], textStyles: [''] })), []);
expect('black text', change(statement(), (s) => { find(s, 'Statement').textColors = ['#000000']; }), [{ rule: 'SD-027', says: '#000000' }], true);
expect('white text on a light slide', change(statement('T12'), (s) => { find(s, 'Statement').textColors = [C.white]; }), [{ rule: 'SD-177', says: 'white on a light background' }], true);
expect('white text on an accent 100 topic box', change(agenda(5), (s) => { find(s, 'Session Topics', 1).textColors = [C.white]; }), [{ rule: 'SD-177', says: C.purple100 }], true);
expect('12 px text is an error, 15 px a warning', change(sessionIntro(), (s) => { find(s, 'Learning objective').fontSizes = [12]; find(s, 'Session name').fontSizes = [15]; }),
  [{ rule: 'SD-038', says: '12 px' }, { rule: 'SD-038', level: 'warning', says: '15 px' }], true);
expect('text without a text style is only a note, once per slide', change(agenda(5), (s) => s.nodes.filter((n) => n.type === 'TEXT').forEach((t) => { t.textStyles = ['']; })), []);

console.log('Text overlap');
expect('title so long it runs into the session card text', change(agenda(5), (s) => { find(s, 'Title').height = 520; }), [{ rule: 'SD-004', says: 'overlaps text "Session name"' }]);
expect('text box is tall but the letters do not reach: no alarm', change(agenda(5), (s) => Object.assign(find(s, 'Title'), { height: 520, ink: { x: 142, y: 170, width: 500, height: 160 } })), []);
expect('text running off the slide', change(statement(), (s) => { find(s, 'Statement').ink = { x: 400, y: 900, width: 1120, height: 260 }; }), [{ rule: 'SD-161', level: 'warning', says: 'runs off the slide' }], true);
expect('title half over a screenshot', change(screenshotSlide(), (s) => { find(s, 'Title').y = 220; }), [{ rule: 'SD-004', level: 'warning', says: 'partly overlaps "Screenshot Frame"' }], true);
expect('a caption sitting fully on a picture is fine', change(screenshotSlide(), (s) => s.nodes.push(text('Caption', 300, 860, 400, 40, { fontSizes: [24], textStyles: ['Slide/Body 24 Medium'] }))), []);

console.log('Session card colours');
expect('grey card left at 100% opacity', change(moduleSessions('C'), (s) => { cards(s)[2].opacity = 1; }), [{ rule: 'SD-016', says: '100% opacity, should be 40%' }], true);
expect('green pill with a purple disc', change(moduleSessions('B'), (s) => { find(s, 'Play Disc').fills = [C.purple100]; }), [{ rule: 'SD-016', says: 'should be #D1FADF' }], true);
expect('a pill in a colour that is not one of the three states', change(agenda(5), (s) => { find(s, 'Label Pill').fills = ['#1570EF']; }), [{ rule: 'SD-016', says: 'the pill is #1570EF' }], true);
expect('T07 B with two green cards', change(moduleSessions('B'), (s) => { const c = cards(s)[1]; c.opacity = 1; find(s, 'Label Pill', 1).fills = [C.success500]; find(s, 'Play Disc', 1).fills = [C.success100]; }), [{ rule: 'SD-093', says: 'version B' }], true);
expect('T07 A with one grey card', change(moduleSessions('A'), (s) => { cards(s)[3].opacity = 0.4; find(s, 'Label Pill', 3).fills = [C.gray400]; find(s, 'Play Disc', 3).fills = [C.gray100]; }), [{ rule: 'SD-093', says: 'version A' }], true);
expect('purple and rose cards on one slide', change(moduleSessions('A'), (s) => { find(s, 'Label Pill', 1).fills = [C.rose500]; find(s, 'Play Disc', 1).fills = [C.rose100]; }), [{ rule: 'SD-025', says: 'more than one track' }], true);
expect('a card with renamed layers is handed to a person', change(agenda(5), (s) => { find(s, 'Label Pill').name = 'Frame 12'; }), [{ rule: 'SD-016', level: 'warning', says: 'by hand' }], true);

console.log('Image and screenshot borders');
expect('no border at all is a "check" that names the cut-out exception', screenshotSlide({ stroke: undefined }), [{ rule: 'SD-019', level: 'warning', says: 'white background with a cut-out' }], true);
expect('2 px black border, centred', screenshotSlide({ stroke: { hex: '#000000', weight: 2, align: 'CENTER' } }), [{ rule: 'SD-019', says: 'border is 2 px, border colour is #000000, border is set to center' }], true);
expect('radius 24 on a picture whose shorter side is 700', screenshotSlide({ cornerRadius: 24 }), [{ rule: 'SD-048', says: 'should be 16' }], true);
expect('square corners are handed to a person', screenshotSlide({ cornerRadius: 0 }), [{ rule: 'SD-048', level: 'warning', says: 'square corners' }], true);
expect('corner smoothing 60%', screenshotSlide({ cornerSmoothing: 0.6 }), [{ rule: 'SD-019', says: 'corner smoothing 60%' }], true);
expect('edge-to-edge picture needs no border', screenshotSlide({ x: 0, y: 0, width: 1920, height: 1080, stroke: undefined, cornerRadius: 0 }), []);
expect('round mentor photo needs no border', change(screenshotSlide(), (s) => s.nodes.push(node('Mentor', 'ELLIPSE', 60, 800, 200, 200, { hasImageFill: true, fills: [] }))), []);

console.log('Banned slides and lines');
expect('"Keep your mobile handy" with curly quotes and odd spacing', change(houseRules(), (s) => { find(s, 'Caption 3').characters = 'Keep  your mobile\nhandy'; }), [{ rule: 'SD-018', says: 'Keep your mobile handy' }], true);
expect('four house rules', change(houseRules(), (s) => s.nodes.push(node('Rule disc 4', 'FRAME', 1600, 284, 232, 232))), [{ rule: 'SD-018', says: 'has 4 rules' }], true);
expect('"Put all your questions in the chat box"', change(statement(), (s) => { find(s, 'Statement').characters = 'Put all your questions in the chat box!'; }), [{ rule: 'SD-021' }], true);
expect('summary slide between topics', [agenda(5), progress(5), summary(), progress(5)], [{ rule: 'SD-002', says: 'between topics' }], true);
expect('summary slide after the last topic is fine', [agenda(5), progress(5), progress(5), summary()], []);
expect('summary slide in a selection with no progress slides is handed to a person', [summary()], [{ rule: 'SD-002', level: 'warning' }], true);

console.log('Slide template');
expect('template not recognised', change(statement(), (s) => { s.template = null; s.templateName = null; }), [{ rule: 'SD-161', level: 'warning', says: 'No library template' }], true);
expect('template nudged off 0,0', change(statement(), (s) => { s.templateOffset = { x: 0, y: 12 }; }), [{ rule: 'SD-161', says: 'y 12' }], true);

console.log('One-click fixes: which findings offer one');
function fixOf(label, s, rule, wantSet) {
  const f = runChecks([s], RULES, COLOURS).find((x) => x.rules.includes(rule) && x.fix);
  const ok = !!f && JSON.stringify(f.fix.set) === JSON.stringify(wantSet);
  if (ok) { passed++; console.log('  ok    ' + label); } else { failed++; console.log('  FAIL  ' + label + '\n        got: ' + JSON.stringify(f && f.fix)); }
}
fixOf('missing border → set the border', screenshotSlide({ stroke: undefined }), 'SD-019', { stroke: { hex: '#D0D5DD', weight: 3, align: 'INSIDE' } });
fixOf('radius 32 on a 700-tall picture → 16', screenshotSlide({ cornerRadius: 32 }), 'SD-048', { cornerRadius: 16, cornerSmoothing: 1 });
fixOf('corner smoothing 60% → 100%', screenshotSlide({ cornerSmoothing: 0.6 }), 'SD-019', { cornerSmoothing: 1 });
fixOf('grey card at 100% → 40%', change(moduleSessions('C'), (s) => { cards(s)[2].opacity = 1; }), 'SD-016', { opacity: 0.4 });
fixOf('black text → Gray 800', change(statement(), (s) => { find(s, 'Statement').textColors = ['#000000']; }), 'SD-027', { textColor: { from: ['#000000', '#0C111D', '#344054'], to: '#1D2939' } });
fixOf('template off 0,0 → move back', change(statement(), (s) => { s.templateOffset = { x: 0, y: 12 }; s.templateNodeId = 'tpl'; }), 'SD-161', { position: { x: 0, y: 0 } });
{
  const judgement = [
    change(statement('T12'), (s) => Object.assign(find(s, 'Statement'), { x: 360, width: 1200 })),
    change(agenda(5), (s) => { rows(s)[1].y += 30; }),
    change(agenda(5), (s) => { find(s, 'Label Pill').fills = ['#1570EF']; }),
    screenshotSlide({ cornerRadius: 0 }),
    change(houseRules(), (s) => { find(s, 'Caption 3').characters = 'Keep your mobile handy'; }),
    change(agenda(5), (s) => { find(s, 'Title').fonts = ['Inter']; })];
  const offered = runChecks(judgement, RULES, COLOURS).filter((f) => f.fix);
  if (!offered.length) { passed++; console.log('  ok    no Fix button where a person has to decide (layout, copy, fonts, pill colour, square corners)'); }
  else { failed++; console.log('  FAIL  unexpected fixes: ' + JSON.stringify(offered.map((f) => f.message))); }
}

// ---- Part 2: the built plugin file in a pretend Figma
console.log('Built plugin (linter/plugin/code.js) in a pretend Figma');
const mixed = Symbol('mixed');
const rgb = (hex) => ({ r: parseInt(hex.slice(1, 3), 16) / 255, g: parseInt(hex.slice(3, 5), 16) / 255, b: parseInt(hex.slice(5, 7), 16) / 255 });
const solid = (hex) => ({ type: 'SOLID', color: rgb(hex) });
const mk = (type, name, x, y, width, height, extra = {}) => ({ id: 'f' + Math.random().toString(36).slice(2, 8), type, name, visible: true, width, height, opacity: 1, fills: [], strokes: [], absoluteBoundingBox: { x, y, width, height }, absoluteTransform: [[1, 0, x], [0, 1, y]], ...extra });
const textNode = (name, x, y, w, h, family, colour, styleId) => mk('TEXT', name, x, y, w, h, { characters: 'Hello', fills: mixed, textAlignHorizontal: 'CENTER', textAlignVertical: 'CENTER',
  absoluteRenderBounds: { x: x + 100, y: y + 400, width: w - 200, height: 180 },
  getStyledTextSegments: () => [{ characters: 'Hello', start: 0, end: 5, fontName: { family, style: 'Bold' }, fontSize: 96, fills: [solid(colour)], textStyleId: styleId }] });
const OX = 5000, OY = -300; // the slides sit somewhere on the canvas, not at 0,0
const templateT12 = { type: 'COMPONENT', name: 'T12 · Statement (light)', parent: { type: 'PAGE' } };
const frame = (name, x, y, kids) => mk('FRAME', name, x, y, 1920, 1080, { fills: [solid('#FFFFFF')], clipsContent: true, children: [
  mk('INSTANCE', 'T12 · Statement (light)', x, y, 1920, 1080, { getMainComponentAsync: async () => templateT12, children: kids(x, y) })] });
const goodSlide = frame('BIMA_M01_LV01_07', OX, OY, (x, y) => [
  mk('RECTANGLE', 'Background', x, y, 1920, 1080, { fills: [{ type: 'GRADIENT_LINEAR', gradientStops: [{ color: rgb('#F9FAFB') }, { color: rgb('#F2F4F7') }] }] }),
  textNode('Statement', x + 260, y + 50, 1400, 980, 'Figtree', '#1D2939', 'S:1'),
  // as in the real STAAD.Pro decks: text that a frame cuts off completely, parked outside the slide
  Object.assign(textNode('Cut off', x + 2100, y + 50, 400, 200, 'Figtree', '#1D2939', 'S:1'), { absoluteRenderBounds: null })]);
const badSlide = frame('BIMA_M01_LV01_08', OX + 2000, OY, (x, y) => [
  textNode('Statement', x + 300, y + 50, 1320, 980, 'Inter', '#000000', ''),
  mk('RECTANGLE', 'shot', x + 60, y + 700, 400, 300, { fills: [{ type: 'IMAGE' }], cornerRadius: mixed, strokes: [solid('#D0D5DD')], strokeWeight: 1, strokeAlign: 'INSIDE' }),
  mk('RECTANGLE', 'hidden', 0, 0, 10, 10, { visible: false, fills: mixed })]);
const section = mk('SECTION', 'Session 1', 0, 0, 9000, 2000, { children: [badSlide, goodSlide] }); // layer order is not deck order
const notASlide = mk('FRAME', 'Notes', 0, 3000, 800, 600, { children: [] });
const messages = [];
const stored = {};
const figma = { mixed, showUI() {}, root: { name: 'Test file' }, clientStorage: { getAsync: async (k) => stored[k], setAsync: async (k, v) => { stored[k] = v; } }, ui: { postMessage: (m) => messages.push(m), onmessage: null }, currentPage: { name: 'Test page', selection: [], children: [section, notASlide] },
  viewport: { scrollAndZoomIntoView() {} }, getNodeByIdAsync: async () => null, getStyleByIdAsync: async (id) => (id === 'S:1' ? { name: 'Slide/Display 96 Bold' } : null), closePlugin() {} };
vm.runInNewContext(readFileSync(new URL('../plugin/code.js', import.meta.url), 'utf8'), { figma, __html__: '', console });
await figma.ui.onmessage({ type: 'run', scope: 'page' });
const result = messages.find((m) => m.type === 'result');
const err = messages.find((m) => m.type === 'error');
const copySlide = mk('FRAME', 'ACP_M01_LV01_13', 0, 5000, 1920, 1080, { fills: [solid('#FFFFFF')], children: [
  mk('FRAME', 'Template · T11', 0, 5000, 1920, 1080, { fills: [solid('#1D2939')], children: [textNode('Statement', 260, 5419, 1400, 252, 'Figtree', '#FFFFFF', 'S:1')] })] });
figma.currentPage.selection = [copySlide];
messages.length = 0;
await figma.ui.onmessage({ type: 'run', scope: 'selection' });
const copyResult = messages.find((m) => m.type === 'result');
const check = (label, ok, detail) => { if (ok) { passed++; console.log('  ok    ' + label); } else { failed++; console.log('  FAIL  ' + label + (detail ? '\n        ' + detail : '')); } };
check('runs without an error', !err && !!result, err && err.message);
if (result) {
  check('finds the 2 slides inside a section and skips the small frame', result.slides.length === 2 && result.skipped === 1, JSON.stringify([result.slides.length, result.skipped]));
  check('puts the slides in deck order (left to right), not layer order', result.slides[0].id === goodSlide.id, JSON.stringify(result.slides));
  check('recognises the template from the component name', result.slides.every((s) => s.template === 'T12'), JSON.stringify(result.slides));
  check('recognises a copy named "Template · T11" that is no longer linked to the library', copyResult && copyResult.slides[0].template === 'T11' && copyResult.slides[0].linked === false, JSON.stringify(copyResult && copyResult.slides));
  const of = (s) => result.findings.filter((f) => f.slideId === s.id && f.level !== 'info');
  const has = (s, rule) => of(s).some((f) => f.rules.includes(rule));
  check('good slide: nothing reported (positions measured from the slide, not the canvas)', of(goodSlide).length === 0, JSON.stringify(of(goodSlide)));
  check('bad slide: font, black text, statement box and image border all reported', ['SD-030', 'SD-027', 'SD-008', 'SD-019', 'SD-048'].every((r) => has(badSlide, r)), JSON.stringify(of(badSlide).map((f) => f.rules + ' ' + f.message)));
  check('lists the rules a person still has to check', result.byHand.length === 5 && result.byHand.every((id) => result.rules[id] && result.rules[id].statement), JSON.stringify(result.byHand));
}

// One-click fix in the pretend Figma: click the border fix on the bad slide, then check again.
{
  const shot = badSlide.children[0].children.find((n) => n.name === 'shot');
  shot.cornerRadius = 32; // a plain number now, so the radius fix is offered too
  shot.cornerSmoothing = 0;
  figma.commitUndo = () => { figma.undoSteps = (figma.undoSteps || 0) + 1; };
  figma.getNodeByIdAsync = async (id) => [shot, badSlide.children[0].children[0]].find((n) => n.id === id) || null;
  figma.currentPage.selection = [];
  const runAgain = async (msg) => { messages.length = 0; await figma.ui.onmessage(msg); return messages.find((m) => m.type === 'result'); };
  let res = await runAgain({ type: 'run', scope: 'page' });
  const border = res.findings.find((f) => f.fix && f.fix.set.stroke), radius = res.findings.find((f) => f.fix && f.fix.set.cornerRadius), black = res.findings.find((f) => f.fix && f.fix.set.textColor);
  check('findings carry fixes for border, radius and black text', !!border && !!radius && !!black, JSON.stringify(res.findings.filter((f) => f.fix).map((f) => f.fix.label)));
  const before = JSON.stringify([goodSlide.children[0].children.map((n) => [n.fills, n.strokes, n.cornerRadius, n.opacity])]);
  res = await runAgain({ type: 'fix', fix: border.fix, scope: 'page' });
  check('border fix changes that one layer: 3 px, inside, Gray 300', shot.strokeWeight === 3 && shot.strokeAlign === 'INSIDE' && Math.round(shot.strokes[0].color.r * 255) === 0xD0, JSON.stringify([shot.strokeWeight, shot.strokeAlign, shot.strokes]));
  check('after the fix the list is checked again and the border finding is gone', !!res && !res.findings.some((f) => f.fix && f.fix.set.stroke), res && JSON.stringify(res.findings.map((f) => f.message)));
  res = await runAgain({ type: 'fix', fix: radius.fix, scope: 'page' });
  check('radius fix sets 16 and smoothing 100%', shot.cornerRadius === 16 && shot.cornerSmoothing === 1, JSON.stringify([shot.cornerRadius, shot.cornerSmoothing]));
  const txt = badSlide.children[0].children[0]; let ranged = null;
  txt.setRangeFills = (s, e, fills) => { ranged = [s, e, fills]; };
  await runAgain({ type: 'fix', fix: black.fix, scope: 'page' });
  check('black text fix recolours only the black range to Gray 800', !!ranged && ranged[0] === 0 && ranged[1] === 5 && Math.round(ranged[2][0].color.r * 255) === 0x1D, JSON.stringify(ranged));
  check('each fix is its own undo step, and no other layer was touched', figma.undoSteps === 3 && before === JSON.stringify([goodSlide.children[0].children.map((n) => [n.fills, n.strokes, n.cornerRadius, n.opacity])]), String(figma.undoSteps));
  messages.length = 0;
  await figma.ui.onmessage({ type: 'fix', fix: { label: 'x', nodeId: 'gone', set: { opacity: 1 } }, scope: 'page' });
  check('a fix for a layer that no longer exists changes nothing and says so', messages.some((m) => m.type === 'error' && /no longer exists/.test(m.message)) && figma.undoSteps === 3, JSON.stringify(messages));
}

console.log(`\n${passed} passed, ${failed} failed.`);
process.exit(failed ? 1 : 0);
