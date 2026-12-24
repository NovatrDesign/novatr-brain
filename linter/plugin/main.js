// Figma side of the plugin. It only does three things:
//   1. turns the slides (and Read assets) into plain snapshots,
//   2. hands them to the checks in /linter/checks,
//   3. sends the findings to the window (ui.html).
// It changes the file in one case only: when the person clicks "Fix" on a finding (see applyFix below).
// The checks and RULES are added above this code by linter/build.mjs.

figma.showUI(__html__, { width: 460, height: 680, themeColors: true });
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
  if ('effects' in node && Array.isArray(node.effects)) {
    var effects = node.effects.filter(function (e) { return e.visible !== false; });
    var shadows = effects.filter(function (e) { return e.type === 'DROP_SHADOW' || e.type === 'INNER_SHADOW'; }).length;
    if (shadows) d.shadows = shadows;
    var blur = effects.filter(function (e) { return e.type === 'LAYER_BLUR'; })[0];
    if (blur) d.layerBlur = blur.radius;
  }
  if ('blendMode' in node && node.blendMode !== 'PASS_THROUGH' && node.blendMode !== 'NORMAL') d.blendMode = node.blendMode;
  if (node.type === 'TEXT') {
    var segments = node.characters.length ? node.getStyledTextSegments(['fontName', 'fontSize', 'fills', 'textStyleId', 'textDecoration', 'letterSpacing']) : [];
    var styles = [], colours = [];
    for (var i = 0; i < segments.length; i++) {
      styles.push(await styleName(segments[i].textStyleId));
      colours = colours.concat(fillColours(segments[i].fills));
    }
    d.characters = node.characters;
    d.fonts = unique(segments.map(function (s) { return s.fontName.family; }));
    d.fontSizes = unique(segments.map(function (s) { return s.fontSize; }));
    d.fontStyles = unique(segments.map(function (s) { return s.fontName.style; }));
    d.decorations = unique(segments.map(function (s) { return s.textDecoration; }).filter(function (t) { return t && t !== 'NONE'; }));
    // letter spacing as a percentage of the font size, whatever unit it was typed in
    d.tracking = unique(segments.filter(function (s) { return s.letterSpacing; }).map(function (s) {
      var pct = s.letterSpacing.unit === 'PIXELS' ? (s.fontSize ? s.letterSpacing.value / s.fontSize * 100 : 0) : s.letterSpacing.value;
      return Math.round(pct * 100) / 100;
    }));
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
    var pictures = node.fills.filter(function (f) { return f.type === 'IMAGE' && f.visible !== false; });
    d.hasImageFill = pictures.length > 0;
    if (pictures.length) d.imageScaleMode = pictures[pictures.length - 1].scaleMode;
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
    clips: 'clipsContent' in slide ? slide.clipsContent : undefined,
    layoutGrids: 'layoutGrids' in slide && Array.isArray(slide.layoutGrids) ? slide.layoutGrids.filter(function (g) { return g.visible !== false; }).length : 0,
    layoutMode: 'layoutMode' in slide ? slide.layoutMode : undefined,
    template: template.code, templateName: template.name, templateOffset: template.offset, templateNodeId: template.offset ? template.offset.nodeId : null, templateLinked: template.linked, nodes: nodes };
}

function isSlide(node) {
  return (node.type === 'FRAME' || node.type === 'COMPONENT' || node.type === 'INSTANCE') &&
    Math.abs(node.width - SLIDE_W) < 1 && Math.abs(node.height - SLIDE_H) < 1;
}

// A Read asset: one tall frame, about 2352 wide (the older ones are 2322).
function isReadAsset(node) {
  // Page templates are components, and an asset started from one can be an instance.
  return (node.type === 'FRAME' || node.type === 'COMPONENT' || node.type === 'INSTANCE') && node.width >= 2300 && node.width <= 2400 && node.height > 1500;
}

// What to check: the selected frames, or every slide and Read asset on the page (also inside sections).
function collect(scope) {
  var slides = [], assets = [], skipped = 0;
  var start = scope === 'selection' ? figma.currentPage.selection : figma.currentPage.children;
  (function gather(list) {
    list.forEach(function (node) {
      if (isSlide(node)) slides.push(node);
      else if (isReadAsset(node)) assets.push(node);
      else if (node.type === 'SECTION') gather(node.children);
      else if (node.type === 'FRAME' || node.type === 'COMPONENT' || node.type === 'INSTANCE') skipped++;
    });
  })(start);
  // Decks that stand side by side are read one after the other. A gap wider than two slides starts the next block;
  // without this, the rows of two decks next to each other would be mixed.
  var block = {}, blockNo = 0, right = null;
  slides.slice().sort(function (a, b) { return a.absoluteTransform[0][2] - b.absoluteTransform[0][2]; }).forEach(function (s) {
    var x = s.absoluteTransform[0][2];
    if (right !== null && x - right > SLIDE_W * 2) blockNo++;
    block[s.id] = blockNo;
    right = x + SLIDE_W;
  });
  // Deck order: block by block, top row first, left to right within a row.
  slides.sort(function (a, b) {
    var pa = a.absoluteTransform, pb = b.absoluteTransform;
    if (block[a.id] !== block[b.id]) return block[a.id] - block[b.id];
    return Math.abs(pa[1][2] - pb[1][2]) > SLIDE_H / 2 ? pa[1][2] - pb[1][2] : pa[0][2] - pb[0][2];
  });
  assets.sort(function (a, b) { return a.absoluteTransform[0][2] - b.absoluteTransform[0][2]; });
  return { slides: slides, assets: assets, skipped: skipped };
}
function collectSlides(scope) { return collect(scope); }

// Findings the person chose to hide. Kept on this computer only (figma.clientStorage), never written into the file.
var IGNORE_KEY = 'novatr-linter-ignored';
function ignoreKeyOf(f) { return f.nodeId + '|' + f.rules.join('+') + '|' + f.check; }
async function loadIgnored() {
  try { return (figma.clientStorage && (await figma.clientStorage.getAsync(IGNORE_KEY))) || {}; } catch (e) { return {}; }
}
async function saveIgnored(map) {
  try { if (figma.clientStorage) await figma.clientStorage.setAsync(IGNORE_KEY, map); } catch (e) { /* storage is optional */ }
}

var lastSnapshots = { slides: [], assets: [] };

async function run(scope) {
  var found = collect(scope);
  var total = found.slides.length + found.assets.length;
  var snapshots = [], assets = [];
  for (var i = 0; i < found.slides.length; i++) {
    var shot = await snapshot(found.slides[i]);
    shot.index = i;
    snapshots.push(shot);
    if (i % 10 === 0) figma.ui.postMessage({ type: 'progress', done: i + 1, total: total });
  }
  for (var k = 0; k < found.assets.length; k++) {
    var asset = await snapshot(found.assets[k]);
    asset.index = k; asset.kind = 'read';
    assets.push(asset);
    figma.ui.postMessage({ type: 'progress', done: found.slides.length + k + 1, total: total });
  }
  lastSnapshots = { slides: snapshots, assets: assets };
  resolveTemplates(snapshots, TEMPLATES, TEMPLATE_COPIES, TEMPLATES_OLDER_FROM); // recognise templates by name where the file's library is numbered differently
  var findings = runChecks(snapshots, RULES, COLOURS).concat(runReadChecks(assets, RULES, COLOURS));
  var ignored = await loadIgnored(), hidden = 0;
  findings.forEach(function (f) { f.key = ignoreKeyOf(f); if (ignored[f.key]) { f.ignored = true; hidden++; } });
  var used = CHECKS.concat(assets.length ? READ_CHECKS : []);
  figma.ui.postMessage({
    type: 'result',
    scope: scope,
    page: figma.currentPage.name,
    file: figma.root.name,
    slides: snapshots.map(function (s) { return { id: s.id, name: s.name, template: s.template || (s.templateAsNamed ? s.templateAsNamed + '?' : null), linked: s.templateLinked, kind: 'slide' }; })
      .concat(assets.map(function (a) { return { id: a.id, name: a.name, template: null, linked: true, kind: 'read' }; })),
    slideCount: snapshots.length,
    assetCount: assets.length,
    skipped: found.skipped,
    findings: findings,
    hidden: hidden,
    checks: used.map(function (c) { return { id: c.id, title: c.title, rules: c.rules }; }),
    byHand: snapshots.length ? BY_HAND : [],
    rules: RULES,
    builtFrom: BUILD_INFO
  });
}

function toColour(hex) {
  return { r: parseInt(hex.substr(1, 2), 16) / 255, g: parseInt(hex.substr(3, 2), 16) / 255, b: parseInt(hex.substr(5, 2), 16) / 255 };
}

// Applies one fix to one layer. This is the only place in the plugin that changes the file.
// Each fix is its own undo step, so Cmd/Ctrl+Z takes it back.
async function applyFix(fix, keepOpen) {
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
  if (set.strokeAlign) {
    if (!('strokeAlign' in node)) throw new Error('This layer has no stroke setting.');
    node.strokeAlign = set.strokeAlign; done.push('stroke position');
  }
  if (set.removeShadows) {
    if (!('effects' in node)) throw new Error('This layer has no effects.');
    node.effects = node.effects.filter(function (e) { return e.type !== 'DROP_SHADOW' && e.type !== 'INNER_SHADOW'; });
    done.push('shadow');
  }
  if (set.clips !== undefined) {
    if (!('clipsContent' in node)) throw new Error('This layer cannot clip its content.');
    node.clipsContent = set.clips; done.push('clip content');
  }
  if (set.removeLayoutGrids) {
    if (!('layoutGrids' in node)) throw new Error('This layer has no layout grid.');
    node.layoutGrids = []; done.push('layout grid');
  }
  if (set.textDecoration) {
    if (node.type !== 'TEXT') throw new Error('This layer is not text.');
    var decorated = node.getStyledTextSegments(['textDecoration', 'fontName']).filter(function (seg) { return seg.textDecoration && seg.textDecoration !== 'NONE'; });
    for (var d = 0; d < decorated.length; d++) {
      await figma.loadFontAsync(decorated[d].fontName); // Figma needs the font before it lets a plugin restyle text
      node.setRangeTextDecoration(decorated[d].start, decorated[d].end, set.textDecoration);
    }
    done.push('text decoration');
  }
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
  if (!keepOpen) figma.commitUndo();
  return done;
}

figma.ui.onmessage = async function (msg) {
  try {
    if (msg.type === 'run') await run(msg.scope);
    if (msg.type === 'fix') {
      await applyFix(msg.fix);
      await run(msg.scope); // check again, so the list shows what is left
    }
    if (msg.type === 'fixMany') {
      // Several fixes of the same kind, asked for with a second "are you sure" click in the window. One undo step for all.
      var fixed = 0, failed = [];
      for (var f = 0; f < msg.fixes.length; f++) {
        try { await applyFix(msg.fixes[f], true); fixed++; } catch (e) { failed.push(String(e && e.message ? e.message : e)); }
      }
      if (fixed) figma.commitUndo();
      await run(msg.scope);
      figma.ui.postMessage({ type: 'fixedMany', fixed: fixed, failed: failed.length, firstProblem: failed[0] || null });
    }
    if (msg.type === 'ignore' || msg.type === 'unignore') {
      var map = await loadIgnored();
      msg.keys.forEach(function (key) { if (msg.type === 'ignore') map[key] = 1; else delete map[key]; });
      await saveIgnored(map);
      await run(msg.scope);
    }
    if (msg.type === 'clearIgnored') { await saveIgnored({}); await run(msg.scope); }
    if (msg.type === 'snapshot') {
      figma.ui.postMessage({ type: 'snapshot', file: figma.root.name, page: figma.currentPage.name, data: { format: 'novatr-linter-snapshot-1', page: figma.currentPage.name, slides: lastSnapshots.slides, assets: lastSnapshots.assets } });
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
