// Checks on a few library parts, by layer name (names confirmed on real decks, 2026-12-24):
//   SD-066  house-rule discs ("Rule disc 1…", "LMS disc"): 232 × 232 and 128 × 128; first disc Success 500.
//           The other disc colours (Warning 500, Blue 500, Error 500) have no hex in the Brain yet, so they are not checked.
//   SD-096  "Let's head to …" slide (T13): a "Timer Chip" that reads "10 mins", centred; task line within the length limit
//   SD-082  kicker (not a corner kicker) starts at x 50
//   SD-059  hand-drawn marks: never more than two per slide, never on a dark slide
import { finding, near, px, outermost, descendantsOf, sameHex, norm } from './helpers.js';

var DISC_TOL = 0.5;
var CHIP_CENTRE_TOL = 2;

export var componentsCheck = {
  id: 'components',
  title: 'Library parts (discs, timer chip, kicker, hand-drawn marks)',
  rules: ['SD-066', 'SD-096', 'SD-082', 'SD-059', 'SD-054'],
  run: function (slide, rules, colours) {
    var out = [];

    var disc = rules['SD-066'].values;
    var ruleDiscs = slide.nodes.filter(function (n) { return /^rule disc/i.test(n.name); }).sort(function (a, b) { return a.x - b.x; });
    ruleDiscs.forEach(function (d, i) {
      if (!near(d.width, disc.size_px, DISC_TOL) || !near(d.height, disc.size_px, DISC_TOL)) {
        out.push(finding('components', ['SD-066'], 'error', slide, d, 'House rule disc ' + (i + 1) + ' is ' + px(d.width) + ' × ' + px(d.height) + '. It should be ' + disc.size_px + ' × ' + disc.size_px + '.'));
      }
    });
    var success = colours.palette.Success && colours.palette.Success[500];
    if (ruleDiscs.length && success && disc.fills_in_order[0] === 'Success 500' && ruleDiscs[0].fills && ruleDiscs[0].fills.length &&
        !sameHex(ruleDiscs[0].fills[ruleDiscs[0].fills.length - 1], success)) {
      out.push(finding('components', ['SD-066'], 'error', slide, ruleDiscs[0], 'The first house rule disc is ' + ruleDiscs[0].fills[ruleDiscs[0].fills.length - 1].toUpperCase() +
        '. The disc colours are fixed, in this order: ' + disc.fills_in_order.join(', ') + '. They do not follow the track colour.'));
    }
    slide.nodes.filter(function (n) { return /^lms disc/i.test(n.name); }).forEach(function (d) {
      if (!near(d.width, disc.lms_disc.size_px, DISC_TOL) || !near(d.height, disc.lms_disc.size_px, DISC_TOL)) {
        out.push(finding('components', ['SD-066'], 'error', slide, d, 'The LMS disc is ' + px(d.width) + ' × ' + px(d.height) + '. It should be ' + disc.lms_disc.size_px + ' × ' + disc.lms_disc.size_px + '.'));
      }
    });

    if (slide.template === 'T13') {
      var timer = rules['SD-096'].values;
      var chips = outermost(slide, slide.nodes.filter(function (n) { return /^timer chip/i.test(n.name) && n.type !== 'TEXT'; }));
      if (!chips.length) {
        out.push(finding('components', ['SD-096'], 'warning', slide, null, 'No timer chip found (a layer named "Timer Chip"). On this slide the timer chip is always on.'));
      }
      chips.forEach(function (chip) {
        var words = descendantsOf(slide, chip).filter(function (n) { return n.type === 'TEXT' && n.characters; }).map(function (n) { return n.characters; });
        if (words.length && !words.some(function (w) { return norm(w) === norm(timer.timer_text); })) {
          out.push(finding('components', ['SD-096'], 'warning', slide, chip, 'The timer chip reads "' + words.join(' ') + '". It reads "' + timer.timer_text + '".'));
        }
        var middle = chip.x + chip.width / 2;
        if (!near(middle, slide.width / 2, CHIP_CENTRE_TOL)) {
          out.push(finding('components', ['SD-096'], 'warning', slide, chip, 'The timer chip is centred on x ' + px(middle) + '. It should be centred on the slide (x ' + slide.width / 2 + ').'));
        }
      });
      slide.nodes.filter(function (n) { return n.type === 'TEXT' && /^task\b/i.test(n.name) && n.characters; }).forEach(function (t) {
        var length = String(t.characters).trim().length;
        if (length > timer.task_max_chars) {
          out.push(finding('components', ['SD-096'], 'warning', slide, t, 'The task line is ' + length + ' characters long. Keep it to ' + timer.task_max_chars + ' or fewer ("To" + verb + object, five words at most).'));
        }
      });
    }

    var kicker = rules['SD-082'].values;
    outermost(slide, slide.nodes.filter(function (n) { return /^kicker\b/i.test(n.name) && !/corner/i.test(n.name) && n.type !== 'TEXT'; })).forEach(function (k) {
      if (!near(k.x, kicker.x, 1)) {
        out.push(finding('components', ['SD-082'], 'error', slide, k, 'The kicker starts at x ' + px(k.x) + '. Kickers start at x ' + kicker.x + ', below the wordmark.'));
      }
    });

    var marks = outermost(slide, slide.nodes.filter(function (n) { return /hand-drawn/i.test(n.name) && n.type !== 'TEXT'; }));
    var hand = rules['SD-059'].values;
    if (marks.length > hand.max_per_slide) {
      out.push(finding('components', ['SD-059'], 'error', slide, marks[hand.max_per_slide], 'This slide has ' + marks.length + ' hand-drawn marks. Use at most ' + hand.max_per_slide + ' per slide.'));
    }
    if (marks.length && rules['SD-054'].values.dark.indexOf(slide.template) !== -1) {
      out.push(finding('components', ['SD-059'], 'error', slide, marks[0], 'This is a dark slide (' + slide.template + ') with a hand-drawn mark. Hand-drawn marks are never used on dark slides.'));
    }
    return out;
  }
};
