// The list of checks, and one function that runs them all.
// To add a check: write a file in this folder, import it here and add it to CHECKS.
import { finding } from './helpers.js';
import { fontsCheck } from './fonts.js';
import { fixedSizesCheck } from './fixed-sizes.js';
import { agendaArrowsCheck } from './agenda-arrows.js';

export var CHECKS = [fontsCheck, fixedSizesCheck, agendaArrowsCheck];

// Every rule id the checks need. The build puts exactly these rules into the plugin.
export function neededRuleIds() {
  var ids = [];
  CHECKS.forEach(function (c) { c.rules.forEach(function (id) { if (ids.indexOf(id) === -1) ids.push(id); }); });
  return ids;
}

// slides: list of snapshots (see helpers.js). rules: { "SD-011": { statement, values, source }, ... }
export function runChecks(slides, rules) {
  var findings = [];
  slides.forEach(function (slide) {
    CHECKS.forEach(function (check) {
      try {
        findings = findings.concat(check.run(slide, rules));
      } catch (e) {
        findings.push(finding(check.id, check.rules, 'warning', slide, null, 'The "' + check.title + '" check could not run on this slide (' + e.message + '). Check by hand.'));
      }
    });
  });
  return findings;
}
