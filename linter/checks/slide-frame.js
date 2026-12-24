// The slide frame itself: clip content on, no layout grid, a template code that exists (SD-042, SD-007).
import { finding, withFix } from './helpers.js';

export var slideFrameCheck = {
  id: 'slide-frame',
  title: 'Slide frame',
  rules: ['SD-042', 'SD-007'],
  run: function (slide, rules) {
    var out = [];
    if (slide.clips === false) {
      out.push(withFix(finding('slide-frame', ['SD-042'], 'error', slide, null, 'The slide frame has "Clip content" turned off. It must be on.'),
        'Turn on clip content', slide.id, { clips: true }));
    }
    if (slide.layoutGrids > 0) {
      out.push(withFix(finding('slide-frame', ['SD-042'], 'warning', slide, null, 'The slide frame has a layout grid. Slides have no layout grid.'),
        'Remove layout grid', slide.id, { removeLayoutGrids: true }));
    }
    var m = /^([TK])(\d{2})$/.exec(slide.template || '');
    if (m) {
      var v = rules['SD-007'].values, range = m[1] === 'T' ? v.session_templates : v.expressive_layouts;
      var n = Number(m[2]), first = Number(range.first.slice(1)), last = Number(range.last.slice(1));
      if (n < first || n > last) out.push(finding('slide-frame', ['SD-007'], 'warning', slide, null, 'This slide says it uses ' + slide.template + '. Templates run from ' + range.first + ' to ' + range.last + '.'));
    }
    return out;
  }
};
