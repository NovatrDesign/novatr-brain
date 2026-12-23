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
    if (progress) {
      var wantY = rules['SD-011'].values.row_y_by_topic_count[String(rows.length)];
      if (!wantY) {
        out.push(finding('topic-positions', ['SD-017'], 'error', slide, null, 'Found ' + rows.length + ' topic boxes. The slide must have 5, 4 or 3, the same as the agenda.'));
      } else {
        var shift = commonShift(rows.map(function (r) { return r.y + r.height / 2; }), wantY.map(function (y) { return y + TOPIC_ROW_HEIGHT / 2; }));
        rows.forEach(function (row, i) {
          var wantMiddle = wantY[i] + TOPIC_ROW_HEIGHT / 2 + shift; // compared by the middle of the box, as in the agenda check
          if (!near(row.y + row.height / 2, wantMiddle, TOPIC_TOL)) {
            out.push(finding('topic-positions', ['SD-017'], 'error', slide, row, 'Topic box ' + (i + 1) + ' is at y ' + px(row.y) + ', should be at y ' + px(wantMiddle - row.height / 2) + ' to line up with the agenda.'));
          }
        });
      }
    }
    return out;
  },
  // Needs the whole deck: same number of topics as the agenda on the same page.
  runDeck: function (slides) {
    var out = [];
    var counts = slides.filter(function (s) { return s.template === 'T08'; }).map(function (s) { return rowsOf(s).length; })
      .filter(function (n, i, all) { return n > 0 && all.indexOf(n) === i; });
    if (counts.length !== 1) return out; // no agenda here, or several agendas with different counts: cannot compare
    slides.forEach(function (slide) {
      if (slide.template !== 'T09' && slide.template !== 'T35') return;
      var n = rowsOf(slide).length;
      if (n && n !== counts[0]) {
        out.push(finding('topic-positions', ['SD-017'], 'error', slide, null, 'This slide has ' + n + ' topic boxes but the agenda (T08) has ' + counts[0] + '. They must match.'));
      }
    });
    return out;
  }
};
