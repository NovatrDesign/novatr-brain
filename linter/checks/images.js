// Check: image and screenshot borders.
//   SD-019  3 px Gray 300 stroke, inside, corner smoothing 100%
//   SD-048  corner radius by the shorter side: 800+ → 24, 300 to 799 → 16, under 300 → 8.
//           Radius 0 only for edge-to-edge images, illustrations, or inside a masked card.
//   SD-161  empty image placeholders (warning)
// Skipped on purpose: round pictures (mentor photos), edge-to-edge images, and pictures inside a rounded, clipping card.
import { finding, near, sameHex, px, byId, ancestorsOf, descendantsOf, nodesNamed, withFix } from './helpers.js';

export var imagesCheck = {
  id: 'images',
  title: 'Image and screenshot borders',
  rules: ['SD-019', 'SD-048', 'SD-161', 'SD-067'],
  run: function (slide, rules) {
    var out = [], map = byId(slide);
    var border = rules['SD-019'].values, radius = rules['SD-048'].values;

    slide.nodes.forEach(function (n) {
      if (!n.hasImageFill) return;
      var short = Math.min(n.width, n.height);
      var round = n.type === 'ELLIPSE' || (typeof n.cornerRadius === 'number' && n.cornerRadius >= short / 2 - 1);
      var edgeToEdge = n.width >= slide.width - 1 || n.height >= slide.height - 1;
      var masked = ancestorsOf(n, map).some(function (a) { return a.clips && a.cornerRadius > 0; });
      if (round || edgeToEdge || masked) return;
      var label = 'Image "' + n.name + '"';

      // The stroke may sit on a frame of the same size wrapped around the picture.
      var holder = n, parent = map[n.parentId];
      if (!n.stroke && parent && parent.stroke && near(parent.width, n.width, 3) && near(parent.height, n.height, 3)) holder = parent;
      var s = holder.stroke, bad = [];
      if (!s) bad.push('has no border');
      else {
        if (!near(s.weight, border.border_px, 0.1)) bad.push('border is ' + px(s.weight) + ' px');
        if (!sameHex(s.hex, border.colour.hex)) bad.push('border colour is ' + String(s.hex).toUpperCase());
        if (s.align && s.align !== 'INSIDE') bad.push('border is set to ' + s.align.toLowerCase());
      }
      if (bad.length) {
        // A picture with a white background and a cut-out main element needs no border (SD-019 exception).
        // The plugin cannot see what a picture shows, so "no border at all" is a "check", not a "must fix".
        var none = !s;
        out.push(withFix(finding('images', ['SD-019'], none ? 'warning' : 'error', slide, n, label + ' ' + bad.join(', ') + '. It needs a ' + border.border_px + ' px ' + border.colour.name + ' (' + border.colour.hex + ') border, inside.' + (none && border.exception ? ' Leave it only if the picture has a white background with a cut-out main element.' : '')),
          'Set border', holder.id, { stroke: { hex: border.colour.hex, weight: border.border_px, align: 'INSIDE' } }));
      }

      var want = short >= 800 ? radius.short_side_800_plus : short >= 300 ? radius.short_side_300_to_799 : radius.short_side_under_300;
      var r = holder.cornerRadius;
      if (typeof r !== 'number') {
        out.push(finding('images', ['SD-048'], 'warning', slide, n, label + ' has different corner radii. Check by hand: it should be ' + want + ' on all corners.'));
      } else if (r === 0) {
        out.push(finding('images', ['SD-048'], 'warning', slide, n, label + ' has square corners. That is only allowed for edge-to-edge images and illustrations; otherwise the radius should be ' + want + '.'));
      } else if (!near(r, want, 0.5)) {
        out.push(withFix(finding('images', ['SD-048'], 'error', slide, n, label + ' has corner radius ' + px(r) + '. With a shorter side of ' + px(short) + ' px it should be ' + want + '.'),
          'Set radius to ' + want, holder.id, { cornerRadius: want, cornerSmoothing: 1 }));
      }
      if (typeof r === 'number' && r > 0 && typeof holder.cornerSmoothing === 'number' && holder.cornerSmoothing < 0.99) {
        out.push(withFix(finding('images', ['SD-019'], 'error', slide, n, label + ' has corner smoothing ' + Math.round(holder.cornerSmoothing * 100) + '%. It should be ' + border.corner_smoothing_percent + '%.'),
          'Set smoothing to 100%', holder.id, { cornerSmoothing: 1 }));
      }
    });

    nodesNamed(slide, 'Image Placeholder').forEach(function (ph) {
      var filled = ph.hasImageFill || descendantsOf(slide, ph).some(function (d) { return d.hasImageFill; });
      if (!filled) out.push(finding('images', ['SD-067', 'SD-161'], 'warning', slide, ph, 'The image placeholder is still empty. Fill it with the real image; never ship a slide with a placeholder showing.'));
    });
    return out;
  }
};
