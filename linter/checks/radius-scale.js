// Corner radius of shapes comes from the scale (SD-047). Pictures are covered by the image check.
import { finding, isBoxLike, isPill, px } from './helpers.js';

export var radiusScaleCheck = {
  id: 'radius-scale',
  title: 'Corner radius scale',
  rules: ['SD-047'],
  run: function (slide, rules) {
    var out = [];
    var scale = Object.keys(rules['SD-047'].values).map(Number);
    var onSlides = scale.filter(function (r) { return r !== 32; }); // 32 is for Read assets only
    var holdsPicture = {};
    slide.nodes.forEach(function (n) { if (n.hasImageFill && n.parentId) holdsPicture[n.parentId] = true; });
    slide.nodes.forEach(function (n) {
      if (!isBoxLike(n) || n.hasImageFill || holdsPicture[n.id]) return;
      var r = n.cornerRadius;
      if (typeof r !== 'number' || r <= 0 || isPill(n)) return;
      if (!(n.fills && n.fills.length) && !n.stroke) return; // nothing is drawn, so the corners cannot be seen
      if (onSlides.some(function (ok) { return Math.abs(ok - r) <= 0.5; })) return;
      out.push(finding('radius-scale', ['SD-047'], 'warning', slide, n, '"' + n.name + '" has corner radius ' + px(r) + '. ' +
        (Math.abs(r - 32) <= 0.5 ? '32 is for Read assets, not slides. ' : '') + 'Slides use ' + onSlides.sort(function (a, b) { return a - b; }).join(', ') + '.'));
    });
    return out;
  }
};
