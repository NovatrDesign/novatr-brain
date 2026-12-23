// Check: only the allowed typefaces are used (rule SD-030).
import { finding } from './helpers.js';

export var fontsCheck = {
  id: 'fonts',
  title: 'Fonts',
  rules: ['SD-030'],
  run: function (slide, rules) {
    var allowed = rules['SD-030'].values.fonts.map(function (f) { return f.toLowerCase(); });
    var out = [];
    slide.nodes.forEach(function (node) {
      if (node.type !== 'TEXT' || !node.fonts) return;
      var wrong = node.fonts.filter(function (family, i, all) {
        return allowed.indexOf(family.toLowerCase()) === -1 && all.indexOf(family) === i;
      });
      if (wrong.length) {
        out.push(finding('fonts', ['SD-030'], 'error', slide, node,
          'Text "' + node.name + '" uses ' + wrong.join(', ') + '. Only ' + rules['SD-030'].values.fonts.join(' and ') + ' are allowed.'));
      }
    });
    return out;
  }
};
