// Kickers: one per slide, never on a dark slide (SD-083). Looks for layers whose name starts with "Kicker".
import { finding, outermost, descendantsOf, norm } from './helpers.js';

export var kickersCheck = {
  id: 'kickers',
  title: 'Kickers',
  rules: ['SD-083', 'SD-054', 'SD-085'],
  run: function (slide, rules) {
    var out = [];
    // SD-085: the label of a kicker is one of the approved wordings (Vignesh, 2026-12-24: the list of six is complete).
    var approved = rules['SD-085'].values.approved_wording;
    outermost(slide, slide.nodes.filter(function (n) { return /^kicker\b/i.test(n.name) && n.type !== 'TEXT'; })).forEach(function (k) {
      descendantsOf(slide, k).filter(function (n) { return n.type === 'TEXT' && n.characters && String(n.characters).trim(); }).forEach(function (label) {
        if (!approved.some(function (a) { return norm(a) === norm(label.characters); })) {
          out.push(finding('kickers', ['SD-085'], 'warning', slide, label, 'The kicker reads "' + String(label.characters).trim() + '". The approved kicker labels are: ' + approved.join(', ') + '.'));
        }
      });
    });
    var kickers = outermost(slide, slide.nodes.filter(function (n) { return /^kicker\b/i.test(n.name) && !/corner/i.test(n.name) && n.type !== 'TEXT'; }));
    if (!kickers.length) return out;
    var max = rules['SD-083'].values.max_per_slide;
    if (kickers.length > max) out.push(finding('kickers', ['SD-083'], 'error', slide, kickers[1], 'This slide has ' + kickers.length + ' kickers. Use one kicker per slide.'));
    if (rules['SD-054'].values.dark.indexOf(slide.template) !== -1) out.push(finding('kickers', ['SD-083'], 'error', slide, kickers[0], 'This is a dark slide (' + slide.template + ') with a kicker. Kickers are never used on dark slides.'));
    return out;
  }
};
