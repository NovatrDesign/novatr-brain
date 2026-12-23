// Test slides. The positions are copied from the template components in the Learning Design Playbook
// (Figma file HsY3BURFNTqquTrWf8TBQJ, page "Draft 2 (26 Nov)"), read on 2026-12-23:
//   T08 5 topics 312:1191 · 4 topics 312:1234 · 3 topics 312:1276 · T40 312:1317
//   T11 312:1360 · T12 312:1372 · T39 312:1384
let next = 1;
const node = (name, type, x, y, width, height, extra = {}) => ({ id: 'n' + next++, parentId: null, name, type, x, y, width, height, ...extra });
const text = (name, x, y, w, h, extra = {}) => node(name, 'TEXT', x, y, w, h, { fonts: ['Figtree'], fontSizes: [36], alignH: 'LEFT', alignV: 'TOP', ...extra });
const slide = (name, template, nodes) => ({ id: 's' + next++, name, width: 1920, height: 1080, template, templateName: name, nodes });

const ROW_Y = { 5: [214.5, 347.5, 480.5, 613.5, 746.5], 4: [347.5, 480.5, 613.5, 746.5], 3: [480.5, 613.5, 746.5] };

// Arrows exactly as drawn in Figma: bent ones span from the middle of their row to y 664.
export function agenda(topics, template = 'T08') {
  const nodes = [
    node('Logo', 'INSTANCE', 50, 50, 128, 22),
    text('Title', 142, 165, 520, 176),
    node('Session Card', 'INSTANCE', 142, 546, 366, 214)
  ];
  ROW_Y[topics].forEach((y, i) => {
    const row = node('Session Topics', 'INSTANCE', 1025, y, 845, 101);
    nodes.push(row);
    nodes.push({ ...text('Session Topics', 1057, y + 24, 400, 45), parentId: row.id }); // a same-named layer inside the row
    const middle = y + 50.5;
    if (middle === 664) nodes.push(node('Bracket ' + (i + 1), 'VECTOR', 508, 664, 513, 0));
    else nodes.push(node('Bracket ' + (i + 1), 'VECTOR', 742, Math.min(middle, 664), 279, Math.abs(664 - middle)));
  });
  return slide(`${template} · ${topics} topics`, template, nodes);
}

export const statement = (template = 'T12') => slide(template + ' · Statement', template, [
  node('Background', 'INSTANCE', 0, 0, 1920, 1080),
  text('Statement', 260, 50, 1400, 980, { alignH: 'CENTER', alignV: 'CENTER', fontSizes: [96] })
]);

export const sessionIntro = () => slide('T39 · Session introduction', 'T39', [
  node('Logo', 'INSTANCE', 50, 50, 128, 22),
  node('Label Pill', 'INSTANCE', 50, 190, 634, 44),
  node('Module Card', 'INSTANCE', 50, 243, 634, 216),
  node('Connector', 'VECTOR', 74, 457, 14, 207),
  node('Session Card', 'INSTANCE', 88, 520, 549, 321),
  text('Learning objective', 88, 873, 816, 120),
  node('Image Placeholder', 'INSTANCE', 1010, 50, 860, 980)
]);

export const find = (s, name, nth = 0) => s.nodes.filter((n) => n.name === name && n.parentId === null)[nth];
