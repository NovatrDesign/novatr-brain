// Slide names: numbered with two digits, no gaps, no doubles (SD-171).
// The prefix (BIMA, ACP…) is not checked: the list of prefixes is not settled yet (see the rule's notes).
// The order on the page is not used either: decks are often laid out in rows, so only the set of numbers is compared.
import { finding } from './helpers.js';

var NUMBERED = /^(.*_)(\d+)\s*$/; // BIMA_M08_LV01_07

export var namingCheck = {
  id: 'naming',
  title: 'Slide names and numbers',
  rules: ['SD-171'],
  run: function () { return []; },
  runDeck: function (deck) {
    var out = [];
    var numbered = deck.filter(function (s) { return NUMBERED.test(s.name || ''); });
    if (deck.length < 3 || numbered.length < deck.length / 2) return out; // not a named deck: nothing to compare
    var seen = {}, lowest = Infinity, highest = -Infinity;
    deck.forEach(function (slide) {
      var m = NUMBERED.exec(slide.name || '');
      if (!m) {
        out.push(finding('naming', ['SD-171'], 'warning', slide, null, 'The slide name "' + slide.name + '" does not end with a number. Slides are named like ' + numbered[0].name + '.'));
        return;
      }
      var n = Number(m[2]);
      if (m[2].length < 2) out.push(finding('naming', ['SD-171'], 'warning', slide, null, 'The slide number in "' + slide.name + '" has one digit. Use two digits (' + m[1] + '0' + m[2] + ').'));
      if (seen[n]) out.push(finding('naming', ['SD-171'], 'error', slide, null, 'Two slides are numbered ' + m[2] + ' ("' + seen[n] + '" and "' + slide.name + '"). Every slide needs its own number.'));
      else seen[n] = slide.name;
      lowest = Math.min(lowest, n); highest = Math.max(highest, n);
    });
    var missing = [];
    for (var k = lowest + 1; k < highest; k++) { if (!seen[k]) missing.push(k); }
    if (missing.length) {
      out.push(finding('naming', ['SD-171'], 'warning', numbered[0], null, 'This deck is numbered ' + lowest + ' to ' + highest + ', but ' + (missing.length === 1 ? 'number ' : 'numbers ') +
        missing.slice(0, 12).join(', ') + (missing.length > 12 ? ' and ' + (missing.length - 12) + ' more' : '') + (missing.length === 1 ? ' is' : ' are') + ' missing. Slides are numbered without gaps.'));
    }
    return out;
  }
};
