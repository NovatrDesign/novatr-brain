// Test slides. Positions and colours are copied from the template components in the Learning Design Playbook
// (Figma file HsY3BURFNTqquTrWf8TBQJ, page "Draft 2 (26 Nov)"), read on 2026-12-23:
//   T03 312:978 · T07 B 312:1065 · T08 5 topics 312:1191 · 4 topics 312:1234 · 3 topics 312:1276 · T40 312:1317
//   T09 343:7228 · T35 343:7275 · T11 312:1360 · T12 312:1372 · T39 312:1384
export const C = { purple500: '#7A5AF8', purple100: '#EBE9FE', rose500: '#F63D68', rose100: '#FFE4E8', success500: '#12B76A', success100: '#D1FADF',
  gray50: '#F9FAFB', gray100: '#F2F4F7', gray300: '#D0D5DD', gray400: '#98A2B3', gray800: '#1D2939', white: '#FFFFFF' };

let next = 1;
export const node = (name, type, x, y, width, height, extra = {}) => ({ id: 'n' + next++, parentId: null, name, type, x, y, width, height, ...extra });
export const text = (name, x, y, w, h, extra = {}) => node(name, 'TEXT', x, y, w, h,
  { characters: name, fonts: ['Figtree'], fontSizes: [36], textColors: [C.gray800], textStyles: ['Slide/Label 40 · 36 SemiBold'], alignH: 'LEFT', alignV: 'TOP', ...extra });
export const slide = (name, template, nodes, extra = {}) => ({ id: 's' + next++, name, width: 1920, height: 1080, fills: [C.white], template, templateName: name, templateOffset: { x: 0, y: 0 }, nodes, ...extra });
const inside = (parent, child) => ({ ...child, parentId: parent.id });

// A session card with its pill and play disc. state: current | completed | other
export function sessionCard(x, y, state = 'current', accent = 'purple') {
  const look = { current: [C[accent + '500'], C[accent + '100'], 1], completed: [C.success500, C.success100, 1], other: [C.gray400, C.gray100, 0.4] }[state];
  const card = node('Session Card', 'INSTANCE', x, y, 366, 214, { opacity: look[2] });
  const box = inside(card, node('Box', 'FRAME', x, y + 22, 366, 192, { fills: [C.gray50], clips: true, cornerRadius: 16 }));
  const pill = inside(card, node('Label Pill', 'FRAME', x + 24, y, 250, 44, { fills: [look[0]], cornerRadius: 120 }));
  return [card, box,
    inside(box, text('Session name', x + 24, y + 76, 318, 76, { textStyles: ['Slide/Value 32 SemiBold'], fontSizes: [32] })),
    inside(box, node('Play Disc', 'FRAME', x + 270, y + 2, 116, 115, { fills: [look[1]], clips: true, cornerRadius: 120 })),
    pill,
    inside(pill, text('Label', x + 68, y + 14, 180, 17, { textColors: [C.white], fontSizes: [24], textStyles: ['Slide/Label · Pill 24 SemiBold'] }))];
}

const ROW_Y = { 5: [214.5, 347.5, 480.5, 613.5, 746.5], 4: [347.5, 480.5, 613.5, 746.5], 3: [480.5, 613.5, 746.5] };
const topicRows = (topics, x, width) => ROW_Y[topics].flatMap((y, i) => {
  const row = node('Session Topics', 'INSTANCE', x, y, width, 101, { fills: [C.purple100] });
  return [row, inside(row, text('Session Topics', x + 32, y + 28, 400, 45, { characters: 'Topic ' + (i + 1) }))]; // a same-named layer inside the row
});

// Arrows exactly as drawn in Figma: bent ones span from the middle of their row to y 664.
export function agenda(topics, template = 'T08') {
  const nodes = [node('Logo', 'INSTANCE', 50, 50, 128, 22), text('Title', 142, 165, 520, 176, { characters: 'What we’ll learn today', fontSizes: [80], textStyles: ['Slide/Heading 80 Bold'] }),
    ...sessionCard(142, 546), ...topicRows(topics, 1025, 845)];
  ROW_Y[topics].forEach((y, i) => {
    const middle = y + 50.5;
    if (middle === 664) nodes.push(node('Bracket ' + (i + 1), 'VECTOR', 508, 664, 513, 0));
    else nodes.push(node('Bracket ' + (i + 1), 'VECTOR', 742, Math.min(middle, 664), 279, Math.abs(664 - middle)));
  });
  return slide(`${template} · ${topics} topics`, template, nodes);
}

export const progress = (topics, template = 'T09') => slide(template + ' · progress', template, [
  node('Logo', 'INSTANCE', 50, 50, 128, 22), text('Title', 142, 165, 620, 176, { characters: 'Let’s head to the next topic!', fontSizes: [80], textStyles: ['Slide/Heading 80 Bold'] }),
  ...sessionCard(142, 546), node('Rail', 'VECTOR', 971, 261.5, 0, 532), ...topicRows(topics, 947, 923)]);

export const statement = (template = 'T12') => slide(template + ' · Statement', template, [
  node('Background', 'INSTANCE', 0, 0, 1920, 1080, { fills: [template === 'T11' ? C.gray800 : C.gray50] }),
  text('Statement', 260, 50, 1400, 980, { alignH: 'CENTER', alignV: 'CENTER', fontSizes: [96], textStyles: ['Slide/Display 96 Bold'],
    textColors: [template === 'T11' ? C.white : C.gray800], ink: { x: 400, y: 440, width: 1120, height: 200 } })]);

export function sessionIntro() {
  const holder = node('Image Placeholder', 'INSTANCE', 1010, 50, 860, 980);
  return slide('T39 · Session introduction', 'T39', [
    node('Logo', 'INSTANCE', 50, 50, 128, 22), node('Connector', 'VECTOR', 74, 457, 14, 207), ...sessionCard(88, 520),
    text('Learning objective', 88, 873, 816, 120), holder,
    inside(holder, node('Image', 'RECTANGLE', 1010, 50, 860, 980, { hasImageFill: true, fills: [], cornerRadius: 24, cornerSmoothing: 1, stroke: { hex: C.gray300, weight: 3, align: 'INSIDE' } }))]);
}

// T07 Module sessions. version: A | B | C
export const moduleSessions = (version) => slide(`T07 · Module sessions (${version} · ${{ A: 'All sessions', B: 'Last session', C: 'You are here' }[version]})`, 'T07', [
  node('Logo', 'INSTANCE', 50, 50, 128, 22),
  ...[142, 596, 1050, 1504].flatMap((x, i) => sessionCard(x, 550, version === 'A' ? 'current' : i > 0 ? 'other' : version === 'B' ? 'completed' : 'current')),
  ...[508, 962, 1416].map((x) => node('Connector', 'VECTOR', x, 671, 88, 0))]);

export const houseRules = () => slide('T03 · House rules', 'T03', [
  node('Logo', 'INSTANCE', 50, 50, 128, 22),
  ...[286, 750, 1214].map((x, i) => text('Caption ' + (i + 1), x, 540, 420, 106, { characters: ['Keep your video on', 'Join the breakout rooms', 'Keep your files ready'][i] })),
  ...[380, 844, 1308].map((x, i) => node('Rule disc ' + (i + 1), 'FRAME', x, 284, 232, 232, { fills: [['#12B76A', '#F79009', '#2E90FA'][i]], cornerRadius: 120 }))]);

// T13 Let's head to …: dark slide with a timer chip and a task line.
export const headTo = () => { const chip = node('Timer Chip', 'INSTANCE', 833, 50, 254, 80, { fills: ['#1F1147'], cornerRadius: 16 });
  return slide('T13 · Let’s head to Revit', 'T13', [chip, { ...text('Label', 900, 66, 150, 48, { characters: '10 mins', fontSizes: [40], textColors: ['#BDB4FE'] }), parentId: chip.id },
    text('Task (Title Case)', 220, 520, 1480, 106, { characters: 'To Model a Continuous Beam', fontSizes: [96], textColors: [C.white] })], { fills: ['#0C111D'] }); };

export const screenshotSlide = (extra = {}) => slide('T23 · Screenshot', 'T23', [
  node('Logo', 'INSTANCE', 50, 50, 128, 22), text('Title', 460, 82, 1000, 67, { fontSizes: [56], textStyles: ['Slide/Title 56 SemiBold'] }),
  node('Screenshot Frame', 'FRAME', 260, 250, 1400, 700, { hasImageFill: true, fills: [], cornerRadius: 16, cornerSmoothing: 1, stroke: { hex: C.gray300, weight: 3, align: 'INSIDE' }, ...extra })]);

export const find = (s, name, nth = 0) => s.nodes.filter((n) => n.name === name)[nth];
