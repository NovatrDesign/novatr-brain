// The NOVATR wordmark sits at x 50, y 50 (SD-022). Looks for the layer named "Logo" in one of the wordmark sizes.
import { finding, near, px, nodesNamed, outermost } from './helpers.js';

export var wordmarkCheck = {
  id: 'wordmark',
  title: 'Wordmark position',
  rules: ['SD-022'],
  run: function (slide, rules) {
    var v = rules['SD-022'].values;
    var sizes = Object.keys(v.variants).map(function (k) { return String(v.variants[k].size).split('×').map(Number); });
    var marks = outermost(slide, nodesNamed(slide, 'Logo')).filter(function (n) {
      return sizes.some(function (s) { return near(n.width, s[0], 2) && near(n.height, s[1], 2); });
    });
    if (!marks.length) return [];
    if (marks.some(function (n) { return near(n.x, v.x, 1) && near(n.y, v.y, 1); })) return [];
    var n = marks[0];
    return [finding('wordmark', ['SD-022'], 'error', slide, n, 'The NOVATR wordmark is at x ' + px(n.x) + ', y ' + px(n.y) + '. It sits at x ' + v.x + ', y ' + v.y + ' on every slide.')];
  }
};
