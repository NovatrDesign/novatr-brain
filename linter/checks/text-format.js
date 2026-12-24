// Text formatting: no underline or strikethrough, tracking, Catways size (SD-035, SD-037, SD-032).
import { finding, withFix, hasText } from './helpers.js';

export var textFormatCheck = {
  id: 'text-format',
  title: 'Text formatting',
  rules: ['SD-035', 'SD-037', 'SD-032'],
  run: function (slide, rules) {
    var out = [];
    var tracking = rules['SD-037'].values, catways = rules['SD-032'].values;
    var okTracking = [tracking.headings_body_percent, tracking.labels_pills_numbers_catways_percent];
    slide.nodes.forEach(function (n) {
      if (!hasText(n)) return;
      var label = 'Text "' + n.name + '"';
      (n.decorations || []).forEach(function (d) {
        out.push(withFix(finding('text-format', ['SD-035'], 'error', slide, n, label + ' uses ' + d.toLowerCase() + '. Show emphasis by weight or colour only.'),
          'Remove ' + d.toLowerCase(), n.id, { textDecoration: 'NONE' }));
      });
      var odd = (n.tracking || []).filter(function (t) { return !okTracking.some(function (ok) { return Math.abs(t - ok) <= 0.05; }); });
      if (odd.length) {
        out.push(finding('text-format', ['SD-037'], 'warning', slide, n, label + ' has letter spacing ' + odd.map(function (t) { return (Math.round(t * 10) / 10) + '%'; }).join(', ') +
          '. Use ' + tracking.headings_body_percent + '% for headings and body, ' + tracking.labels_pills_numbers_catways_percent + ' for labels, pills, numbers and Catways.'));
      }
      if ((n.fonts || []).some(function (f) { return /catways/i.test(f); }) && (n.fonts || []).length === 1) {
        var sizes = n.fontSizes || [];
        var bad = sizes.filter(function (s) { return s < catways.size_px_min || s > catways.size_px_max; });
        if (bad.length) out.push(finding('text-format', ['SD-032'], 'error', slide, n, label + ' is set in Catways at ' + bad.join(', ') + ' px. Catways is used at ' + catways.size_px_min + ' to ' + catways.size_px_max + ' px.'));
      }
    });
    return out;
  }
};
