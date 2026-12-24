// Text contrast against what is right behind it (SD-178). White on light is already reported by the text check (SD-177).
import { finding, hasText, backdropOf, contrastRatio, byId, isDimmed, sameHex } from './helpers.js';

export var contrastCheck = {
  id: 'contrast',
  title: 'Text contrast',
  rules: ['SD-178'],
  run: function (slide, rules) {
    var out = [], low = [], v = rules['SD-178'].values, lookup = byId(slide);
    slide.nodes.forEach(function (n) {
      if (!hasText(n) || !n.textColors || !n.textColors.length) return;
      if (isDimmed(n, lookup)) return; // dimmed on purpose (for example a session that is not active)
      var back = backdropOf(slide, n);
      if (!back || back === 'image') return;
      var size = Math.min.apply(null, n.fontSizes && n.fontSizes.length ? n.fontSizes : [0]);
      var bold = (n.fontStyles || []).some(function (s) { return /bold|black|heavy/i.test(s); });
      var large = size >= 32 || (size >= 24 && bold);
      var need = large ? v.large_text_min : v.body_min;
      var worst = null;
      n.textColors.forEach(function (c) {
        if (sameHex(c, '#FFFFFF')) return;
        var ratio = contrastRatio(c, back);
        if (ratio < need && (worst === null || ratio < worst.ratio)) worst = { ratio: ratio, colour: c };
      });
      if (worst) low.push({ node: n, text: '"' + n.name + '" (' + worst.colour.toUpperCase() + ' on ' + back.toUpperCase() + ', ' + (Math.round(worst.ratio * 10) / 10) + ':1, needs ' + need + ':1)' });
    });
    // One note per slide. Several template colours (Gray 400 labels, Warning and Success kicker labels) sit below the
    // target by design, so this is a note for a person to weigh, not a "must fix".
    if (low.length) out.push(finding('contrast', ['SD-178'], 'info', slide, low[0].node, low.length + ' text layer' + (low.length === 1 ? ' is' : 's are') + ' below the contrast target. First one: ' + low[0].text + '.'));
    return out;
  }
};
