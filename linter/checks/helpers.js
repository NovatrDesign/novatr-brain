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
