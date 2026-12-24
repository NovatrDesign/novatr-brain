// Small fixed things on named templates: house-rules disc positions (SD-089) and fixed titles (SD-094, SD-168).
import { finding, near, px, norm, hasText } from './helpers.js';

function says(slide, phrase) {
  var want = norm(phrase);
  return slide.nodes.some(function (n) { return hasText(n) && norm(n.characters).indexOf(want) !== -1; });
}

export var fixedLayoutsCheck = {
  id: 'fixed-layouts',
  title: 'Fixed positions and titles',
  rules: ['SD-089', 'SD-094', 'SD-168'],
  run: function (slide, rules) {
    var out = [];
    if (slide.template === 'T03') {
      var want = rules['SD-089'].values.disc_centres_x;
      var discs = slide.nodes.filter(function (n) { return /^rule disc/i.test(n.name); }).sort(function (a, b) { return a.x - b.x; });
      if (discs.length === want.length) {
        discs.forEach(function (d, i) {
          var centre = d.x + d.width / 2;
          if (!near(centre, want[i], 1)) out.push(finding('fixed-layouts', ['SD-089'], 'error', slide, d, 'House rule ' + (i + 1) + ': the disc is centred on x ' + px(centre) + ', should be x ' + want[i] + '.'));
        });
      }
    }
    if (slide.template === 'T09') {
      var t = rules['SD-094'].values;
      if (!says(slide, t.title_first) && !says(slide, t.title_next)) {
        out.push(finding('fixed-layouts', ['SD-094'], 'warning', slide, null, 'The title of an agenda progress slide reads "' + t.title_first + '" for the first topic, then "' + t.title_next + '". Neither was found.'));
      }
    }
    if (slide.template === 'T08') {
      var agendaTitle = rules['SD-168'].values.agenda;
      if (!says(slide, agendaTitle)) out.push(finding('fixed-layouts', ['SD-168'], 'warning', slide, null, 'The agenda title reads "' + agendaTitle + '". It was not found on this slide.'));
    }
    return out;
  }
};
