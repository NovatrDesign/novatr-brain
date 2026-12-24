// Checks for Read assets (long vertical reading pages), from the Read Asset Design Guidelines (rules RA-…).
// A Read asset is handed to these checks as the same kind of snapshot as a slide: one tall frame and its layers.
import { finding, withFix, near, px, sameHex, hasText, inkOf, byId, ancestorsOf, isBoxLike, isPill } from './helpers.js';

function readText(asset) { return asset.nodes.filter(hasText); }

var readCanvasCheck = {
  id: 'read-canvas',
  title: 'Read asset: canvas',
  rules: ['RA-002', 'RA-005', 'RA-003'],
  run: function (asset, rules) {
    var out = [], c = rules['RA-002'].values, h = rules['RA-005'].values, m = rules['RA-003'].values;
    if (near(asset.width, c.legacy_width_px, 0.5)) out.push(finding('read-canvas', ['RA-002'], 'info', asset, null, 'This asset is ' + c.legacy_width_px + ' px wide (the older width). That is fine for an existing asset; new ones are ' + c.width_px + '.'));
    else if (!near(asset.width, c.width_px, 0.5)) out.push(finding('read-canvas', ['RA-002'], 'error', asset, null, 'The asset is ' + px(asset.width) + ' px wide. Read assets are ' + c.width_px + ' px wide.'));
    if (asset.fills && asset.fills.length && !sameHex(asset.fills[asset.fills.length - 1], '#FFFFFF')) out.push(finding('read-canvas', ['RA-002'], 'error', asset, null, 'The asset\'s background is ' + asset.fills[asset.fills.length - 1] + '. It must be white.'));
    if (asset.layoutMode !== undefined && asset.layoutMode !== 'VERTICAL') out.push(finding('read-canvas', ['RA-002'], 'warning', asset, null, 'The asset frame is not a vertical auto-layout. Read assets are one tall frame with vertical auto-layout and hug height.'));
    if (asset.height > h.split_above_px) out.push(finding('read-canvas', ['RA-005'], 'error', asset, null, 'The asset is ' + Math.round(asset.height) + ' px tall. Anything over ' + h.split_above_px + ' px is split into parts.'));
    else if (asset.height > h.target_max_px) out.push(finding('read-canvas', ['RA-005'], 'warning', asset, null, 'The asset is ' + Math.round(asset.height) + ' px tall. Aim for under ' + h.target_max_px + ' px.'));
    // Text must stay inside the side margins.
    var left = m.content_x[0], right = m.content_x[1], outside = [];
    readText(asset).forEach(function (n) {
      var b = inkOf(n);
      if (b.width > 0 && (b.x < left - 1 || b.x + b.width > right + 1)) outside.push(n);
    });
    if (outside.length) out.push(finding('read-canvas', ['RA-003'], 'warning', asset, outside[0], outside.length + ' text layer' + (outside.length === 1 ? '' : 's') + ' reach' + (outside.length === 1 ? 'es' : '') + ' into the ' + m.margin_px + ' px side margin (first one: "' + outside[0].name + '"). Content sits between x ' + left + ' and x ' + right + '.'));
    return out;
  }
};

var readTextCheck = {
  id: 'read-text',
  title: 'Read asset: fonts, text colours and sizes',
  rules: ['RA-008', 'RA-009', 'RA-010', 'RA-007'],
  run: function (asset, rules) {
    var out = [], f = rules['RA-008'].values, c = rules['RA-009'].values, s = rules['RA-010'].values;
    var allowed = f.fonts.map(function (x) { return x.toLowerCase(); }), unstyled = [];
    readText(asset).forEach(function (n) {
      var label = 'Text "' + n.name + '"';
      var wrong = (n.fonts || []).filter(function (x, i, all) { return allowed.indexOf(x.toLowerCase()) === -1 && all.indexOf(x) === i; });
      if (wrong.length) out.push(finding('read-text', ['RA-008'], 'error', asset, n, label + ' uses ' + wrong.join(', ') + '. Read assets use only ' + f.fonts.join(' and ') + '.'));
      (n.textColors || []).forEach(function (hex) {
        if (c.banned_hex.some(function (b) { return sameHex(b, hex); })) {
          out.push(withFix(finding('read-text', ['RA-009'], 'error', asset, n, label + ' is ' + hex.toUpperCase() + ', a colour that is not allowed for text. Titles are Gray 800, body is Gray 600.'),
            sameHex(hex, '#000000') || sameHex(hex, '#060507') ? 'Make it Gray 800' : null, n.id, { textColor: { from: ['#000000', '#060507'], to: '#1D2939' } }));
        }
      });
      var small = Math.min.apply(null, n.fontSizes && n.fontSizes.length ? n.fontSizes : [999]);
      if (small < s.min_px) out.push(finding('read-text', ['RA-010'], 'error', asset, n, label + ' is ' + small + ' px. Nothing in a Read asset is smaller than ' + s.min_px + ' px.'));
      if (n.textStyles && n.textStyles.some(function (st) { return !/^Read\//.test(st); }) && !(n.fonts || []).some(function (x) { return /catways/i.test(x); }) && !/hand note|catways/i.test(n.name)) unstyled.push(n);
    });
    out.forEach(function (o) { if (o.fix && !o.fix.label) delete o.fix; });
    if (unstyled.length) out.push(finding('read-text', ['RA-007'], 'info', asset, unstyled[0], unstyled.length + ' text layer' + (unstyled.length === 1 ? ' has' : 's have') + ' no "Read/…" text style (first one: "' + unstyled[0].name + '").'));
    return out;
  }
};

var readShapesCheck = {
  id: 'read-shapes',
  title: 'Read asset: corners, strokes and shadows',
  rules: ['RA-016', 'RA-017', 'RA-018'],
  run: function (asset, rules) {
    var out = [], r = rules['RA-016'].values, s = rules['RA-017'].values, e = rules['RA-018'].values;
    asset.nodes.forEach(function (n) {
      var label = '"' + n.name + '"';
      if (n.shadows) out.push(withFix(finding('read-shapes', ['RA-018'], 'error', asset, n, label + ' has a shadow. Read assets use no shadows.'), 'Remove shadow', n.id, { removeShadows: true }));
      if (n.blendMode && e.blend_modes.indexOf(n.blendMode) === -1) out.push(finding('read-shapes', ['RA-018'], 'warning', asset, n, label + ' uses the blend mode ' + n.blendMode + '. Only ' + e.blend_modes.join(', ') + ' is used (an accent highlight over an image).'));
      if (!(isBoxLike(n) || n.type === 'ELLIPSE')) return;
      var drawn = (n.fills && n.fills.length) || n.stroke || n.hasImageFill;
      if (typeof n.cornerRadius === 'number' && n.cornerRadius > 0 && drawn && !isPill(n) && !r.scale_px.some(function (ok) { return near(ok, n.cornerRadius, 0.5); })) {
        out.push(finding('read-shapes', ['RA-016'], 'error', asset, n, label + ' has corner radius ' + px(n.cornerRadius) + '. Read assets use ' + r.scale_px.join(', ') + '.'));
      }
      if (n.stroke) {
        if (n.stroke.weight !== null && !s.allowed_px.some(function (ok) { return near(ok, n.stroke.weight, 0.1); })) {
          out.push(finding('read-shapes', ['RA-017'], 'error', asset, n, label + ' has a ' + px(n.stroke.weight) + ' px stroke. Strokes are ' + s.allowed_px.join(' or ') + ' px.'));
        }
        if (n.stroke.align && n.stroke.align !== 'INSIDE') {
          out.push(withFix(finding('read-shapes', ['RA-017'], 'error', asset, n, label + ' has its stroke set to ' + n.stroke.align.toLowerCase() + '. Strokes are always inside.'), 'Set stroke to inside', n.id, { strokeAlign: 'INSIDE' }));
        }
      }
      if (typeof n.cornerRadius === 'number' && n.cornerRadius > 0 && drawn && typeof n.cornerSmoothing === 'number' && n.cornerSmoothing < 0.99 && !isPill(n)) {
        out.push(withFix(finding('read-shapes', ['RA-018'], 'warning', asset, n, label + ' has corner smoothing ' + Math.round(n.cornerSmoothing * 100) + '%. It should be ' + e.corner_smoothing_percent + '%.'), 'Set smoothing to 100%', n.id, { cornerSmoothing: 1 }));
      }
    });
    return out;
  }
};

var readImagesCheck = {
  id: 'read-images',
  title: 'Read asset: framed images',
  rules: ['RA-019'],
  run: function (asset, rules, colours) {
    var out = [], v = rules['RA-019'].values, lookup = byId(asset), gray300 = colours.palette.Gray['300'];
    asset.nodes.forEach(function (n) {
      if (!n.hasImageFill || isPill(n)) return;
      if (n.width >= asset.width - 201) return; // full-width or edge-to-edge: unframed by design
      if (ancestorsOf(n, lookup).some(function (a) { return a.clips && a.cornerRadius > 0; })) return;
      var framed = !!n.stroke || (typeof n.cornerRadius === 'number' && n.cornerRadius > 0);
      if (!framed) return; // square, no stroke: an unframed illustration or cut-out
      var label = 'Image "' + n.name + '"', short = Math.min(n.width, n.height);
      var want = short >= 800 ? v.short_side_800_plus : short >= 300 ? v.short_side_300_to_799 : v.short_side_under_300;
      if (!n.stroke) out.push(withFix(finding('read-images', ['RA-019'], 'warning', asset, n, label + ' has rounded corners but no border. A framed image needs a 3 px Gray 300 border, inside.'), 'Set border', n.id, { stroke: { hex: gray300, weight: 3, align: 'INSIDE' } }));
      else if (!near(n.stroke.weight, 3, 0.1) || !sameHex(n.stroke.hex, gray300)) out.push(withFix(finding('read-images', ['RA-019'], 'error', asset, n, label + ' has a ' + px(n.stroke.weight) + ' px ' + String(n.stroke.hex).toUpperCase() + ' border. A framed image needs a 3 px Gray 300 (' + gray300 + ') border, inside.'), 'Set border', n.id, { stroke: { hex: gray300, weight: 3, align: 'INSIDE' } }));
      if (typeof n.cornerRadius === 'number' && !near(n.cornerRadius, want, 0.5)) out.push(withFix(finding('read-images', ['RA-019'], 'error', asset, n, label + ' has corner radius ' + px(n.cornerRadius) + '. With a shorter side of ' + px(short) + ' px it should be ' + want + '.'), 'Set radius to ' + want, n.id, { cornerRadius: want, cornerSmoothing: 1 }));
    });
    return out;
  }
};

export var READ_CHECKS = [readCanvasCheck, readTextCheck, readShapesCheck, readImagesCheck];
