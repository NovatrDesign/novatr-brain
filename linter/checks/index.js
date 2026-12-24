// The list of checks, and one function that runs them all.
// To add a check: write a file in this folder, import it here and add it to CHECKS.
import { finding, splitDecks } from './helpers.js';
import { templateCheck } from './template.js';
import { resolveTemplates } from './template-names.js';
import { fontsCheck } from './fonts.js';
import { textCheck } from './text.js';
import { overlapCheck } from './overlap.js';
import { fixedSizesCheck } from './fixed-sizes.js';
import { agendaArrowsCheck } from './agenda-arrows.js';
import { topicPositionsCheck } from './topic-positions.js';
import { sessionCardsCheck } from './session-cards.js';
import { imagesCheck } from './images.js';
import { bannedCheck } from './banned.js';
import { slideFrameCheck } from './slide-frame.js';
import { namingCheck } from './naming.js';
import { effectsCheck } from './effects.js';
import { strokesCheck } from './strokes.js';
import { textFormatCheck } from './text-format.js';
import { wordmarkCheck } from './wordmark.js';
import { fixedLayoutsCheck } from './fixed-layouts.js';
import { sequenceCheck } from './sequence.js';
import { contrastCheck } from './contrast.js';
import { radiusScaleCheck } from './radius-scale.js';
import { kickersCheck } from './kickers.js';
import { componentsCheck } from './components.js';
import { imageFillCheck } from './image-fill.js';
import { READ_CHECKS } from './read-assets.js';

export var CHECKS = [templateCheck, slideFrameCheck, fontsCheck, textCheck, textFormatCheck, contrastCheck, overlapCheck, fixedSizesCheck, agendaArrowsCheck, topicPositionsCheck,
  sessionCardsCheck, imagesCheck, imageFillCheck, strokesCheck, radiusScaleCheck, effectsCheck, wordmarkCheck, kickersCheck, componentsCheck, fixedLayoutsCheck, bannedCheck, sequenceCheck, namingCheck];
export { READ_CHECKS, resolveTemplates };

// Rules the plugin cannot check, because they need the draft file or a person's judgement.
// The window lists them once per run as "check by hand".
export var BY_HAND = ['SD-001', 'SD-003', 'SD-005', 'SD-006', 'SD-015'];

// Every rule id the checks need. The build puts exactly these rules into the plugin.
export function neededRuleIds() {
  var ids = [];
  CHECKS.forEach(function (c) { c.rules.forEach(function (id) { if (ids.indexOf(id) === -1) ids.push(id); }); });
  READ_CHECKS.forEach(function (c) { c.rules.forEach(function (id) { if (ids.indexOf(id) === -1) ids.push(id); }); });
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

// Read assets: every asset is checked on its own.
export function runReadChecks(assets, rules, colours) {
  var findings = [];
  assets.forEach(function (asset) {
    READ_CHECKS.forEach(function (check) {
      try { findings = findings.concat(check.run(asset, rules, colours)); }
      catch (e) { findings.push(finding(check.id, check.rules, 'warning', asset, null, 'The "' + check.title + '" check could not run on this asset (' + e.message + '). Check by hand.')); }
    });
  });
  return findings;
}
