// Check: banned slides and banned lines.
//   SD-018  House rules (T03): no "Keep your mobile handy"; exactly three rules
//   SD-021  no "Put all your questions in the chat box"
//   SD-002  no "Let's summarise what we learned" slide between topics (the summary comes at the end)
import { finding, norm, hasText } from './helpers.js';

function textWith(slide, phrase) {
  var wanted = norm(phrase);
  return slide.nodes.filter(function (n) { return hasText(n) && norm(n.characters).indexOf(wanted) !== -1; })[0] || null;
}

export var bannedCheck = {
  id: 'banned',
  title: 'Banned slides and lines',
  rules: ['SD-018', 'SD-021', 'SD-002'],
  run: function (slide, rules) {
    var out = [], extraRule = 0;
    ['SD-018', 'SD-021'].forEach(function (id) {
      rules[id].values.banned_text.forEach(function (phrase) {
        var hit = textWith(slide, phrase);
        if (hit && id === 'SD-018') extraRule++;
        if (hit) out.push(finding('banned', [id], 'error', slide, hit, 'This slide says "' + phrase + '". That line is no longer used.'));
      });
    });
    var house = rules['SD-018'].values;
    if (slide.template === house.template) {
      // The banned rule is already reported above; do not count the same rule a second time.
      var discs = slide.nodes.filter(function (n) { return /^rule disc/i.test(n.name); });
      if (discs.length && discs.length !== house.rule_count && discs.length - extraRule !== house.rule_count) {
        out.push(finding('banned', ['SD-018'], 'error', slide, null, 'House rules has ' + discs.length + ' rules. It must have exactly ' + house.rule_count + '.'));
      }
    }
    return out;
  },
  // Needs the whole deck: is the summary slide sitting between topics?
  runDeck: function (slides, rules) {
    var out = [];
    var lastProgress = -1;
    slides.forEach(function (s, i) { if (s.template === 'T09') lastProgress = i; });
    slides.forEach(function (slide, i) {
      rules['SD-002'].values.banned_text.forEach(function (phrase) {
        var hit = textWith(slide, phrase);
        if (!hit) return;
        if (lastProgress === -1) {
          out.push(finding('banned', ['SD-002'], 'warning', slide, hit, 'This slide says "' + phrase + '". That is only allowed at the end of the session, not between topics. Check by hand where it sits.'));
        } else if (i < lastProgress) {
          out.push(finding('banned', ['SD-002'], 'error', slide, hit, 'This slide says "' + phrase + '" and sits between topics. The summary comes only at the end of the session.'));
        }
      });
    });
    return out;
  }
};
