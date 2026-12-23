// Figma side of the plugin. It only does three things:
//   1. turns the slides into plain snapshots,
//   2. hands them to the checks in /linter/checks,
//   3. sends the findings to the window (ui.html).
// It changes the file in one case only: when the person clicks "Fix" on a finding (see applyFix below).
// The checks and RULES are added above this code by linter/build.mjs.

figma.showUI(__html__, { width: 420, height: 600, themeColors: true });
figma.skipInvisibleInstanceChildren = true;

var SLIDE_W = 1920, SLIDE_H = 1080;

function templateCode(name) {
  // "T08 · Today's agenda" (library component) or "Template · T08" (how the deck builder names the copy inside a slide)
  var m = /^\s*(?:Template\s*[·:\-]\s*)?(T\d{2}|K\d{2})\b/i.exec(name || '');
  return m ? m[1].toUpperCase() : null;
}

async function mainComponentName(node) {
  if (node.type === 'COMPONENT') return node.parent && node.parent.type === 'COMPONENT_SET' ? node.parent.name : node.name;
  if (node.type !== 'INSTANCE') return null;
  var main = await node.getMainComponentAsync();
  if (!main) return null;
  return main.parent && main.parent.type === 'COMPONENT_SET' ? main.parent.name : main.name;
}

// Which template is this slide? Looks at the slide itself, then at a full-size template placed inside it, then at the slide's name.
async function findTemplate(slide) {
  var names = [await mainComponentName(slide)], offsets = [null], linked = [slide.type !== 'FRAME'];
  var origin = slide.absoluteBoundingBox || { x: slide.absoluteTransform[0][2], y: slide.absoluteTransform[1][2] };
  if ('children' in slide) {
    for (var i = 0; i < slide.children.length; i++) {
      var child = slide.children[i];
      var fullSize = Math.abs(child.width - SLIDE_W) < 1 && Math.abs(child.height - SLIDE_H) < 1;
      if (fullSize && (child.type === 'INSTANCE' || child.type === 'FRAME')) {
        var offset = { x: box(child, origin).x, y: box(child, origin).y, nodeId: child.id };
        if (child.type === 'INSTANCE') { names.push(await mainComponentName(child)); offsets.push(offset); linked.push(true); }
        names.push(child.name); offsets.push(offset); linked.push(child.type === 'INSTANCE'); // a detached copy keeps its name
      }
    }
  }
  names.push(slide.name); linked.push(slide.type !== 'FRAME');
  for (var j = 0; j < names.length; j++) { if (templateCode(names[j])) return { code: templateCode(names[j]), name: names[j], offset: offsets[j] || null, linked: !!linked[j] }; }
  return { code: null, name: null, offset: null, linked: false };
}

function box(node, origin) {
  var b = node.absoluteBoundingBox;
  if (b) return { x: b.x - origin.x, y: b.y - origin.y, width: b.width, height: b.height };
  var t = node.absoluteTransform;
  return { x: t[0][2] - origin.x, y: t[1][2] - origin.y, width: node.width, height: node.height };
}

function toHex(c) {
  return '#' + [c.r, c.g, c.b].map(function (v) { var h = Math.round(v * 255).toString(16).toUpperCase(); return h.length === 1 ? '0' + h : h; }).join('');
}

// Visible colours of a fill list. A gradient counts as the average of its colour stops.
function fillColours(fills) {
  if (!Array.isArray(fills)) return [];
  var out = [];
  fills.forEach(function (f) {
    if (f.visible === false || (f.opacity !== undefined && f.opacity < 0.5)) return;
    if (f.type === 'SOLID') out.push(toHex(f.color));
    else if (f.gradientStops && f.gradientStops.length) {
      var sum = { r: 0, g: 0, b: 0 };
      f.gradientStops.forEach(function (s) { sum.r += s.color.r; sum.g += s.color.g; sum.b += s.color.b; });
      var n = f.gradientStops.length;
      out.push(toHex({ r: sum.r / n, g: sum.g / n, b: sum.b / n }));
    }
  });
  return out;
}

var styleNames = {};
async function styleName(id) {
  if (!id || typeof id !== 'string') return '';
  if (!(id in styleNames)) {
    var style = await figma.getStyleByIdAsync(id);
    styleNames[id] = style ? style.name : '';
  }
  return styleNames[id];
}

function unique(list) { return list.filter(function (v, i) { return list.indexOf(v) === i; }); }

async function describe(node, parentId, origin) {
  var b = box(node, origin);
  var d = { id: node.id, parentId: parentId, name: node.name, type: node.type, x: b.x, y: b.y, width: b.width, height: b.height };
  if ('opacity' in node) d.opacity = node.opacity;
  if ('clipsContent' in node) d.clips = node.clipsContent;
  if ('cornerRadius' in node) d.cornerRadius = typeof node.cornerRadius === 'number' ? node.cornerRadius : null;
  if ('cornerSmoothing' in node && typeof node.cornerSmoothing === 'number') d.cornerSmoothing = node.cornerSmoothing;
  if ('strokes' in node && Array.isArray(node.strokes)) {
    var strokes = fillColours(node.strokes);
    if (strokes.length) d.stroke = { hex: strokes[0], weight: typeof node.strokeWeight === 'number' ? node.strokeWeight : null, align: node.strokeAlign };
  }
  if (node.type === 'TEXT') {
    var segments = node.characters.length ? node.getStyledTextSegments(['fontName', 'fontSize', 'fills', 'textStyleId']) : [];
    var styles = [], colours = [];
    for (var i = 0; i < segments.length; i++) {
      styles.push(await styleName(segments[i].textStyleId));
      colours = colours.concat(fillColours(segments[i].fills));
    }
    d.characters = node.characters;
    d.fonts = unique(segments.map(function (s) { return s.fontName.family; }));
    d.fontSizes = unique(segments.map(function (s) { return s.fontSize; }));
    d.textStyles = unique(styles);
    d.textColors = unique(colours);
    d.alignH = node.textAlignHorizontal;
    d.alignV = node.textAlignVertical;
    var r = node.absoluteRenderBounds;
    if (r) d.ink = { x: r.x - origin.x, y: r.y - origin.y, width: r.width, height: r.height };
    // No render bounds means nothing of this text is drawn (a frame cuts it off completely). Nobody can see it,
    // so give it an empty ink box: the overlap and off-slide checks then leave it alone.
    else if (r === null) d.ink = { x: d.x, y: d.y, width: 0, height: 0 };
  } else if ('fills' in node && Array.isArray(node.fills)) {
    d.fills = fillColours(node.fills);
    d.hasImageFill = node.fills.some(function (f) { return f.type === 'IMAGE' && f.visible !== false; });
  }
  return d;
}

async function snapshot(slide) {
  var b = slide.absoluteBoundingBox || { x: slide.absoluteTransform[0][2], y: slide.absoluteTransform[1][2] };
  var origin = { x: b.x, y: b.y };
  var nodes = [];
  async function walk(node, parentId) {
    if (!('children' in node)) return;
    for (var i = 0; i < node.children.length; i++) {
      var child = node.children[i];
      if (child.visible === false) continue;
      nodes.push(await describe(child, parentId, origin));
      await walk(child, child.id);
    }
  }
  await walk(slide, null);
  var template = await findTemplate(slide);
  return { id: slide.id, name: slide.name, width: slide.width, height: slide.height, fills: fillColours(slide.fills),
    template: template.code, templateName: template.name, templateOffset: template.offset, templateNodeId: template.offset ? template.offset.nodeId : null, templateLinked: template.linked, nodes: nodes };
}

function isSlide(node) {
  return (node.type === 'FRAME' || node.type === 'COMPONENT' || node.type === 'INSTANCE') &&
    Math.abs(node.width - SLIDE_W) < 1 && Math.abs(node.height - SLIDE_H) < 1;
}

// Slides to check: the selected frames, or every 1920 x 1080 frame on the page (also inside sections).
function collectSlides(scope) {
  var slides = [], skipped = 0;
  var start = scope === 'selection' ? figma.currentPage.selection : figma.currentPage.children;
  (function gather(list) {
    list.forEach(function (node) {
      if (isSlide(node)) slides.push(node);
      else if (node.type === 'SECTION') gather(node.children);
      else if (node.type === 'FRAME' || node.type === 'COMPONENT' || node.type === 'INSTANCE') skipped++;
    });
  })(start);
  // Deck order: top row first, left to right within a row.
  slides.sort(function (a, b) {
    var pa = a.absoluteTransform, pb = b.absoluteTransform;
    return Math.abs(pa[1][2] - pb[1][2]) > SLIDE_H / 2 ? pa[1][2] - pb[1][2] : pa[0][2] - pb[0][2];
  });
  return { slides: slides, skipped: skipped };
}

async function run(scope) {
  var found = collectSlides(scope);
  var snapshots = [];
  for (var i = 0; i < found.slides.length; i++) {
    var shot = await snapshot(found.slides[i]);
    shot.index = i;
    snapshots.push(shot);
    if (i % 10 === 0) figma.ui.postMessage({ type: 'progress', done: i + 1, total: found.slides.length });
  }
  var findings = runChecks(snapshots, RULES, COLOURS);
  figma.ui.postMessage({
    type: 'result',
    scope: scope,
    page: figma.currentPage.name,
    slides: snapshots.map(function (s) { return { id: s.id, name: s.name, template: s.template, linked: s.templateLinked }; }),
    skipped: found.skipped,
    findings: findings,
    checks: CHECKS.map(function (c) { return { id: c.id, title: c.title, rules: c.rules }; }),
    byHand: BY_HAND,
    rules: RULES,
    builtFrom: BUILD_INFO
  });
}

function toColour(hex) {
  return { r: parseInt(hex.substr(1, 2), 16) / 255, g: parseInt(hex.substr(3, 2), 16) / 255, b: parseInt(hex.substr(5, 2), 16) / 255 };
}

// Applies one fix to one layer. This is the only place in the plugin that changes the file.
// Each fix is its own undo step, so Cmd/Ctrl+Z takes it back.
async function applyFix(fix) {
  var node = await figma.getNodeByIdAsync(fix.nodeId);
  if (!node || node.removed) throw new Error('That layer no longer exists. Run the check again.');
  var set = fix.set, done = [];
  if (set.stroke) {
    if (!('strokes' in node)) throw new Error('This layer cannot have a border.');
    node.strokes = [{ type: 'SOLID', color: toColour(set.stroke.hex) }];
    node.strokeWeight = set.stroke.weight;
    node.strokeAlign = set.stroke.align;
    done.push('border');
  }
  if (set.cornerRadius !== undefined) {
    if (!('cornerRadius' in node)) throw new Error('This layer cannot have rounded corners.');
    node.cornerRadius = set.cornerRadius;
    done.push('corner radius');
  }
  if (set.cornerSmoothing !== undefined && 'cornerSmoothing' in node) { node.cornerSmoothing = set.cornerSmoothing; done.push('corner smoothing'); }
  if (set.opacity !== undefined) { node.opacity = set.opacity; done.push('opacity'); }
  if (set.position) { node.x = set.position.x; node.y = set.position.y; done.push('position'); }
  if (set.textColor) {
    if (node.type !== 'TEXT') throw new Error('This layer is not text.');
    var from = set.textColor.from.map(function (h) { return h.toUpperCase(); });
    var segments = node.getStyledTextSegments(['fills']);
    segments.forEach(function (seg) {
      if (fillColours(seg.fills).some(function (h) { return from.indexOf(h) !== -1; })) {
        node.setRangeFills(seg.start, seg.end, [{ type: 'SOLID', color: toColour(set.textColor.to) }]);
      }
    });
    done.push('text colour');
  }
  if (!done.length) throw new Error('Nothing to change.');
  figma.commitUndo();
  return done;
}

figma.ui.onmessage = async function (msg) {
  try {
    if (msg.type === 'run') await run(msg.scope);
    if (msg.type === 'fix') {
      await applyFix(msg.fix);
      await run(msg.scope); // check again, so the list shows what is left
    }
    if (msg.type === 'focus') {
      var node = await figma.getNodeByIdAsync(msg.nodeId);
      if (node && node.type !== 'PAGE' && node.type !== 'DOCUMENT') {
        figma.currentPage.selection = [node];
        figma.viewport.scrollAndZoomIntoView([node]);
      }
    }
    if (msg.type === 'close') figma.closePlugin();
  } catch (e) {
    figma.ui.postMessage({ type: 'error', message: String(e && e.message ? e.message : e) });
  }
};
