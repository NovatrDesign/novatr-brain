// Shared helpers for the checks. No Figma code in this folder: checks only read a plain
// "snapshot" of each slide, so they also run outside Figma (tests, the LUE).
//
// Snapshot of one slide:
//   { id, name, width, height, template ("T08" or null), templateName,
//     nodes: [ { id, parentId, name, type, x, y, width, height,   // x, y measured from the slide's top-left corner
//                fonts: ["Figtree", ...], fontSizes: [36], alignH, alignV, hasImageFill } ] }
//
// A finding: { check, rules: ["SD-011"], level: "error" | "warning" | "info", slideId, slideName, nodeId, message }

export function near(a, b, tolerance) {
  return Math.abs(a - b) <= tolerance;
}

export function px(n) {
  return String(Math.round(n * 10) / 10);
}

export function finding(check, rules, level, slide, node, message) {
  return { check: check, rules: rules, level: level, slideId: slide.id, slideName: slide.name, nodeId: node ? node.id : slide.id, message: message };
}

export function nodesNamed(slide, name) {
  var wanted = name.toLowerCase();
  return slide.nodes.filter(function (n) { return n.name.toLowerCase() === wanted; });
}

// Leaves out nodes that sit inside another node of the same list (for example a layer
// called "Session Topics" inside the "Session Topics" component).
export function outermost(slide, list) {
  var ids = {};
  list.forEach(function (n) { ids[n.id] = true; });
  var parentOf = {};
  slide.nodes.forEach(function (n) { parentOf[n.id] = n.parentId; });
  return list.filter(function (n) {
    var p = n.parentId;
    while (p) { if (ids[p]) return false; p = parentOf[p]; }
    return true;
  });
}

// ---- added in milestone 2 ----
// Extra snapshot fields used by the newer checks (all optional):
//   slide:  index (place in the deck), fills, templateOffset { x, y }
//   node:   fills ["#RRGGBB"], stroke { hex, weight, align }, cornerRadius, cornerSmoothing (0 to 1), opacity, clips
//   text:   characters, textColors ["#RRGGBB"], textStyles ["Slide/Title 56 SemiBold" or ""], ink { x, y, width, height } (where the letters really are)

export function norm(s) {
  return String(s || '').toLowerCase().replace(/[\u2018\u2019]/g, "'").replace(/[\u201C\u201D]/g, '"').replace(/\s+/g, ' ').trim();
}

export function sameHex(a, b) {
  return !!a && !!b && a.toUpperCase() === b.toUpperCase();
}

// How light a colour is, from 0 (black) to 1 (white).
export function lightness(hex) {
  var c = [1, 3, 5].map(function (i) {
    var v = parseInt(hex.substr(i, 2), 16) / 255;
    return v <= 0.03928 ? v / 12.92 : Math.pow((v + 0.055) / 1.055, 2.4);
  });
  return 0.2126 * c[0] + 0.7152 * c[1] + 0.0722 * c[2];
}

export function overlapOf(a, b) {
  return {
    width: Math.min(a.x + a.width, b.x + b.width) - Math.max(a.x, b.x),
    height: Math.min(a.y + a.height, b.y + b.height) - Math.max(a.y, b.y)
  };
}

export function inside(outer, inner, tolerance) {
  return inner.x >= outer.x - tolerance && inner.y >= outer.y - tolerance &&
    inner.x + inner.width <= outer.x + outer.width + tolerance && inner.y + inner.height <= outer.y + outer.height + tolerance;
}

export function byId(slide) {
  var map = {};
  slide.nodes.forEach(function (n) { map[n.id] = n; });
  return map;
}

export function ancestorsOf(node, map) {
  var list = [], p = node.parentId;
  while (p && map[p]) { list.push(map[p]); p = map[p].parentId; }
  return list;
}

export function descendantsOf(slide, node) {
  var map = byId(slide);
  return slide.nodes.filter(function (n) {
    return ancestorsOf(n, map).some(function (a) { return a.id === node.id; });
  });
}

// The part of a node you can actually see: cut down by every parent that clips its content.
export function visibleBox(node, map) {
  var box = { x: node.x, y: node.y, width: node.width, height: node.height };
  ancestorsOf(node, map).forEach(function (a) {
    if (!a.clips) return;
    var x1 = Math.max(box.x, a.x), y1 = Math.max(box.y, a.y);
    var x2 = Math.min(box.x + box.width, a.x + a.width), y2 = Math.min(box.y + box.height, a.y + a.height);
    box = { x: x1, y: y1, width: Math.max(0, x2 - x1), height: Math.max(0, y2 - y1) };
  });
  return box;
}

export function inkOf(node) {
  return node.ink || { x: node.x, y: node.y, width: node.width, height: node.height };
}

export function hasText(node) {
  return node.type === 'TEXT' && (node.characters === undefined || String(node.characters).trim() !== '');
}

// ---- added in milestone 3 ----
// Older copies of the agenda templates have every topic box a few pixels lower than the playbook.
// If all boxes are off by the same small amount, the layout is intact: return that amount, else 0.
export var SHIFT_TOL = 4;
export function commonShift(middles, wantedMiddles) {
  if (!middles.length || middles.length !== wantedMiddles.length) return 0;
  var first = middles[0] - wantedMiddles[0];
  if (Math.abs(first) > SHIFT_TOL) return 0;
  for (var i = 1; i < middles.length; i++) { if (Math.abs((middles[i] - wantedMiddles[i]) - first) > 1) return 0; }
  return first;
}

// One Figma page can hold several decks (for example the ACP and BIMC versions of a session).
// A new deck starts at a waiting slide (T01) or when the frame name changes its stem (BIMC_M02_LV01_07 → ACP_M02_LV01_01).
export function splitDecks(slides) {
  var decks = [], current = null, stem = null;
  slides.forEach(function (slide) {
    var m = /^(.*\D)\d+\s*$/.exec(slide.name || '');
    var thisStem = m ? m[1] : null;
    var stemChanged = thisStem !== null && stem !== null && thisStem !== stem;
    if (!current || (slide.template === 'T01' && current.length) || stemChanged) { current = []; decks.push(current); }
    current.push(slide);
    if (thisStem !== null) stem = thisStem;
  });
  return decks;
}

// ---- added in milestone 4 ----
// A finding can carry a "fix": plain data that says what to change, never code. The checks only describe the fix;
// whoever runs the checks applies it (the plugin in plugin/main.js, or the LUE in its own way).
//   { label: "Set border", nodeId, set: { stroke: { hex, weight, align }, cornerRadius, cornerSmoothing, opacity,
//                                         position: { x, y }, textColor: { from: ["#000000"], to: "#1D2939" } } }
// Only add a fix when there is exactly one right answer and it cannot move or reflow anything else.
export function withFix(found, label, nodeId, set) {
  found.fix = { label: label, nodeId: nodeId, set: set };
  return found;
}

// ---- added for the second set of checks ----
// The colour right behind a layer: the topmost filled layer that fully contains it, else the slide's own fill.
// Returns a hex colour, "image" when a picture is behind it, or null when nothing is known.
export function backdropOf(slide, node) {
  var b = inkOf(node), found = null;
  for (var i = 0; i < slide.nodes.length; i++) {
    var other = slide.nodes[i];
    if (other.id === node.id) break;
    if (other.type === 'TEXT' || !inside(other, b, 1)) continue;
    if (other.hasImageFill) found = 'image';
    else if (other.fills && other.fills.length) found = other.fills[other.fills.length - 1];
  }
  if (!found && slide.fills && slide.fills.length) found = slide.fills[slide.fills.length - 1];
  return found;
}

// WCAG 2 contrast ratio between two hex colours (1 to 21).
export function contrastRatio(hexA, hexB) {
  var a = lightness(hexA), b = lightness(hexB);
  return (Math.max(a, b) + 0.05) / (Math.min(a, b) + 0.05);
}

// True when the layer, or anything it sits in, is dimmed on purpose (opacity below 100%).
export function isDimmed(node, lookup) {
  if (node.opacity !== undefined && node.opacity < 0.99) return true;
  return ancestorsOf(node, lookup).some(function (a) { return a.opacity !== undefined && a.opacity < 0.99; });
}

export function isBoxLike(node) {
  return node.type === 'FRAME' || node.type === 'RECTANGLE' || node.type === 'INSTANCE' || node.type === 'COMPONENT';
}

// A fully rounded shape (pill, disc): its radius is at least half of its shorter side.
export function isPill(node) {
  return node.type === 'ELLIPSE' || (typeof node.cornerRadius === 'number' && node.cornerRadius >= Math.min(node.width, node.height) / 2 - 1);
}
