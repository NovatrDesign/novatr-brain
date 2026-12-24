// Strokes on shapes are always inside (SD-049). Pictures are covered by the image check.
import { finding, withFix, isBoxLike } from './helpers.js';

export var strokesCheck = {
  id: 'strokes',
  title: 'Strokes',
  rules: ['SD-049'],
  run: function (slide) {
    var out = [];
    var holdsPicture = {};
    slide.nodes.forEach(function (n) { if (n.hasImageFill && n.parentId) holdsPicture[n.parentId] = true; });
    slide.nodes.forEach(function (n) {
      if (!(isBoxLike(n) || n.type === 'ELLIPSE') || n.hasImageFill || holdsPicture[n.id]) return;
      if (n.stroke && n.stroke.align && n.stroke.align !== 'INSIDE') {
        out.push(withFix(finding('strokes', ['SD-049'], 'error', slide, n, '"' + n.name + '" has its stroke set to ' + n.stroke.align.toLowerCase() + '. Strokes are always inside.'),
          'Set stroke to inside', n.id, { strokeAlign: 'INSIDE' }));
      }
    });
    return out;
  }
};
