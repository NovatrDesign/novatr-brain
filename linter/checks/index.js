// The list of checks, and one function that runs them all.
// To add a check: write a file in this folder, import it here and add it to CHECKS.
import { finding, splitDecks } from './helpers.js';
import { templateCheck } from './template.js';
import { fontsCheck } from './fonts.js';
import { textCheck } from './text.js';
import { overlapCheck } from './overlap.js';
import { fixedSizesCheck } from './fixed-sizes.js';
import { agendaArrowsCheck } from './agenda-arrows.js';
import { topicPositionsCheck } from './topic-positions.js';
import { sessionCardsCheck } from './session-cards.js';
import { imagesCheck } from './images.js';
import { bannedCheck } from './banned.js';

export var CHECKS = [templateCheck, fontsCheck, textCheck, overlapCheck, fixedSizesCheck, agendaArrowsCheck, topicPositionsCheck, sessionCardsCheck, imagesCheck, bannedCheck];

// Rules the plugin cannot check, because they need the draft file or a person's judgement.
// The window lists them once per run as "check by hand".
export var BY_HAND = ['SD-001', 'SD-003', 'SD-005', 'SD-006', 'SD-015'];

// Every rule id the checks need. The build puts exactly these rules into the plugin.
export function neededRuleIds() {
  var ids = [];
  CHECKS.forEach(function (c) { c.rules.forEach(function (id) { if (ids.indexOf(id) === -1) ids.push(id); }); });
  BY_HAND.forEach(function (id) { if (ids.indexOf(id) === -1) ids.push(id); });
  return ids;
}

// slides:  list of snapshots, in deck order (see helpers.js)
// rules:   { "SD-011": { statement, values, source }, ... }
// colours: { palette: { Gray: { "400": "#98A2B3" }, ... }, tracks: { ARCHI: "Purple", ... } }
export function runChecks(slides, rules, colours) {
  var findings = [];
  function safely(check, slide, fn) {
    try {
      findings = findings.concat(fn());
    } catch (e) {
      findings.push(finding(check.id, check.rules, 'warning', slide, null, 'The "' + check.title + '" check could not run' + (slide ? ' on this slide' : '') + ' (' + e.message + '). Check by hand.'));
    }
  }
  slides.forEach(function (slide) {
    CHECKS.forEach(function (check) { safely(check, slide, function () { return check.run(slide, rules, colours); }); });
  });
  // Checks that compare slides with each other run once per deck (a page can hold several decks).
  splitDecks(slides).forEach(function (deck) {
    CHECKS.forEach(function (check) {
      if (check.runDeck) safely(check, deck[0], function () { return check.runDeck(deck, rules, colours); });
    });
  });
  return findings;
}
