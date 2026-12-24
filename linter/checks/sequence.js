// The order of slides in a deck: opening, closing, one break (SD-135, SD-137, SD-138).
// Only runs on a whole deck (one that has a waiting slide and an agenda), so checking a few selected slides stays quiet.
import { finding } from './helpers.js';

function firstIndex(deck, code) { for (var i = 0; i < deck.length; i++) { if (deck[i].template === code) return i; } return -1; }
function lastIndex(deck, code) { for (var i = deck.length - 1; i >= 0; i--) { if (deck[i].template === code) return i; } return -1; }

export var sequenceCheck = {
  id: 'sequence',
  title: 'Order of slides in the deck',
  rules: ['SD-135', 'SD-137', 'SD-138'],
  run: function () { return []; },
  runDeck: function (deck, rules) {
    var out = [];
    if (firstIndex(deck, 'T01') === -1 || firstIndex(deck, 'T08') === -1) return out;
    var NAMES = { T01: 'Waiting', T02: 'Welcome', T03: 'House rules', T04: 'Meet your mentor', T35: 'Let\'s summarise the session', T34: 'Quiz instructions', T22: 'Feedback please', T21: 'Any questions' };

    // Opening: T01, T02, T03, T04 come first and in this order.
    var opening = ['T01', 'T02', 'T03', 'T04'], before = -1, beforeCode = null;
    opening.forEach(function (code) {
      var at = firstIndex(deck, code);
      if (at === -1) return; // a missing opening slide is not reported: real decks number some templates differently
      if (at < before) out.push(finding('sequence', ['SD-135'], 'warning', deck[at], null, code + ' (' + NAMES[code] + ') comes before ' + beforeCode + '. The opening order is T01, T02, T03, T04.'));
      before = Math.max(before, at); beforeCode = code;
    });
    var agendaAt = firstIndex(deck, 'T08');
    opening.forEach(function (code) {
      var at = firstIndex(deck, code);
      if (at > agendaAt) out.push(finding('sequence', ['SD-135'], 'warning', deck[at], null, code + ' (' + NAMES[code] + ') comes after the agenda. It belongs to the opening, before the agenda.'));
    });

    // Closing: those of T35, T34, T22, T21 that are present keep this order.
    var closing = rules['SD-137'].values.order, prev = -1, prevCode = null;
    closing.forEach(function (code) {
      var at = lastIndex(deck, code);
      if (at === -1) return;
      if (at < prev) out.push(finding('sequence', ['SD-137'], 'warning', deck[at], null, code + ' (' + NAMES[code] + ') comes before ' + prevCode + '. The closing order is ' + closing.join(', ') + '.'));
      prev = Math.max(prev, at); prevCode = code;
    });

    // Exactly one break.
    var b = rules['SD-138'].values;
    var breaks = deck.filter(function (s) { return s.template === b.template; });
    if (breaks.length !== b.count) {
      out.push(finding('sequence', ['SD-138'], 'warning', breaks[1] || deck[0], null, 'This deck has ' + breaks.length + ' break slides (' + b.template + '). A session has exactly ' + b.count + '.'));
    }
    return out;
  }
};
