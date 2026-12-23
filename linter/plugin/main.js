// Figma side of the plugin. It only does three things:
//   1. turns the slides into plain snapshots,
//   2. hands them to the checks in /linter/checks,
//   3. sends the findings to the window (ui.html).
// It never changes the file. The checks and RULES are added above this code by linter/build.mjs.

figma.showUI(__html__, { width: 420, height: 600, themeColors: true });
figma.skipInvisibleInstanceChildren = true;

var SLIDE_W = 1920, SLIDE_H = 1080;

function templateCode(name) {
  var m = /^\s*(T\d{2}|K\d{2})\b/.exec(name || '');
  return m ? m[1] : null;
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
  var names = [await mainComponentName(slide)];
  if ('children' in slide) {
    for (var i = 0; i < slide.children.length; i++) {
      var child = slide.children[i];
      if (child.type === 'INSTANCE' && Math.abs(child.width - SLIDE_W) < 1 && Math.abs(child.height - SLIDE_H) < 1) names.push(await mainComponentName(child));
    }
  }
  names.push(slide.name);
  for (var j = 0; j < names.length; j++) { if (templateCode(names[j])) return { code: templateCode(names[j]), name: names[j] }; }
  return { code: null, name: null };
}

function box(node, origin) {
  var b = node.absoluteBoundingBox;
  if (b) return { x: b.x - origin.x, y: b.y - origin.y, width: b.width, height: b.height };
  var t = node.absoluteTransform;
  return { x: t[0][2] - origin.x, y: t[1][2] - origin.y, width: node.width, height: node.height };
}

function describe(node, parentId, origin) {
  var b = box(node, origin);
  var d = { id: node.id, parentId: parentId, name: node.name, type: node.type, x: b.x, y: b.y, width: b.width, height: b.height };
  if (node.type === 'TEXT') {
    var len = node.characters.length;
    var fonts = len ? node.getRangeAllFontNames(0, len) : (node.fontName === figma.mixed ? [] : [node.fontName]);
    d.fonts = fonts.map(function (f) { return f.family; });
    d.fontSizes = len ? node.getRangeAllFontSizes(0, len) : [];
    d.alignH = node.textAlignHorizontal;
    d.alignV = node.textAlignVertical;
  }
  if ('fills' in node && Array.isArray(node.fills)) {
    d.hasImageFill = node.fills.some(function (f) { return f.type === 'IMAGE' && f.visible !== false; });
  }
  return d;
}

async function snapshot(slide) {
  var b = slide.absoluteBoundingBox || { x: slide.absoluteTransform[0][2], y: slide.absoluteTransform[1][2] };
  var origin = { x: b.x, y: b.y };
  var nodes = [];
  (function walk(node, parentId) {
    if (!('children' in node)) return;
    node.children.forEach(function (child) {
      if (child.visible === false) return;
      nodes.push(describe(child, parentId, origin));
      walk(child, child.id);
    });
  })(slide, null);
  var template = await findTemplate(slide);
  return { id: slide.id, name: slide.name, width: slide.width, height: slide.height, template: template.code, templateName: template.name, nodes: nodes };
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
  return { slides: slides, skipped: skipped };
}

async function run(scope) {
  var found = collectSlides(scope);
  var snapshots = [];
  for (var i = 0; i < found.slides.length; i++) {
    snapshots.push(await snapshot(found.slides[i]));
    if (i % 10 === 0) figma.ui.postMessage({ type: 'progress', done: i + 1, total: found.slides.length });
  }
  var findings = runChecks(snapshots, RULES);
  figma.ui.postMessage({
    type: 'result',
    scope: scope,
    page: figma.currentPage.name,
    slides: snapshots.map(function (s) { return { id: s.id, name: s.name, template: s.template }; }),
    skipped: found.skipped,
    findings: findings,
    checks: CHECKS.map(function (c) { return { id: c.id, title: c.title, rules: c.rules }; }),
    rules: RULES,
    builtFrom: BUILD_INFO
  });
}

figma.ui.onmessage = async function (msg) {
  try {
    if (msg.type === 'run') await run(msg.scope);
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
