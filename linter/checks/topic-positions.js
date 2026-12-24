// Check: topic boxes line up between the agenda and the progress slides.
//   SD-017  on T09 (progress) and T35 (session summary) the topic boxes sit at the same heights as on the agenda (T08);
//           they start at x 947 there and at x 1025 on the agenda
//   SD-182  T40 uses the agenda grid
// The heights on T08 and T40 themselves are checked by the agenda-arrows check.
import { finding, near, px, nodesNamed, outermost, commonShift } from './helpers.js';

var TOPIC_TOL = 1;
var TOPIC_ROW_HEIGHT = 101; // height of a topic box in the template (SD-011)

function rowsOf(slide) {
  return outermost(slide, nodesNamed(slide, 'Session Topics')).sort(function (a, b) { return a.y - b.y; });
}

function middle(row) { return row.y + row.height / 2; }

export var topicPositionsCheck = {
  id: 'topic-positions',
  title: 'Topic box positions',
  rules: ['SD-017', 'SD-011', 'SD-182'],
  run: function (slide, rules) {
    var out = [], v = rules['SD-017'].values;
    var progress = slide.template === 'T09' || slide.template === 'T35';
    var agenda = slide.template === 'T08' || slide.template === 'T40';
    if (!progress && !agenda) return out;
    var rows = rowsOf(slide);
    // Some decks number their templates differently from the playbook, so "T35" or "T40" there is another layout.
    if (!rows.length && (slide.template === 'T35' || slide.template === 'T40')) return out;
    if (!rows.length) {
      out.push(finding('topic-positions', ['SD-017'], 'warning', slide, null, 'No topic boxes found (layers named "Session Topics"). Check their positions by hand.'));
      return out;
    }
    var wantX = progress ? v.x_on_T09_T35 : v.x_on_T08;
    var xRule = slide.template === 'T40' ? 'SD-182' : 'SD-017';
    rows.forEach(function (row, i) {
      if (!near(row.x, wantX, TOPIC_TOL)) {
        out.push(finding('topic-positions', [xRule], 'error', slide, row, 'Topic box ' + (i + 1) + ' starts at x ' + px(row.x) + ', should start at x ' + wantX + ' on ' + slide.template + '.'));
      }
    });
    return out;
  },
  // Needs the whole deck: the progress slides are compared with the agenda of their own deck.
  // If that agenda is itself wrong (heights or number of topics), the agenda-arrows check says so once, on the agenda.
  runDeck: function (slides, rules) {
    var out = [];
    var byCount = rules['SD-011'].values.row_y_by_topic_count;
    var agendas = slides.filter(function (s) { return s.template === 'T08'; }).map(rowsOf).filter(function (rows) { return rows.length > 0; });
    var counts = agendas.map(function (rows) { return rows.length; }).filter(function (n, i, all) { return all.indexOf(n) === i; });
    slides.forEach(function (slide) {
      if (slide.template !== 'T09' && slide.template !== 'T35') return;
      var rows = rowsOf(slide), n = rows.length;
      if (!n) return;
      var agenda = agendas.filter(function (a) { return a.length === n; })[0];
      var want; // the middle of every box, as in the agenda check
      if (agenda) {
        want = agenda.map(middle);
      } else {
        if (counts.length === 1) {
          out.push(finding('topic-positions', ['SD-017'], 'error', slide, null, 'This slide has ' + n + ' topic boxes but the agenda (T08) has ' + counts[0] + '. They must match.'));
        }
        // No agenda to compare with: use the heights of the template.
        if (!byCount[String(n)]) {
          if (counts.length !== 1) out.push(finding('topic-positions', ['SD-017'], 'error', slide, null, 'Found ' + n + ' topic boxes. The slide must have 5, 4 or 3, the same as the agenda.'));
          return;
        }
        want = byCount[String(n)].map(function (y) { return y + TOPIC_ROW_HEIGHT / 2; });
      }
      var shift = commonShift(rows.map(middle), want);
      rows.forEach(function (row, i) {
        var wantMiddle = want[i] + shift;
        if (!near(middle(row), wantMiddle, TOPIC_TOL)) {
          out.push(finding('topic-positions', ['SD-017'], 'error', slide, row, 'Topic box ' + (i + 1) + ' is at y ' + px(row.y) + ', should be at y ' + px(wantMiddle - row.height / 2) + ' to line up with the agenda.'));
        }
      });
    });
    return out;
  }
};
