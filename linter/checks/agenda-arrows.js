// Check: the arrow rule on the agenda (T08) and on "What we learned in the last session" (T40).
//   SD-181  5 topics is the standard; 4 and 3 are allowed for older sessions
//   SD-011  T08: the row level with the session card gets the one straight arrow (5 → row 4, 4 → row 3, 3 → row 2)
//   SD-182  T40: same grid and same arrow rule as the agenda
//   SD-013  every other arrow branches off the straight line
import { finding, near, px, nodesNamed, outermost, commonShift } from './helpers.js';

var ROW_TOL = 1;     // topic box position
var ROW_HEIGHT = 101; // height of a topic box in the template (SD-011)
var LINE_TOL = 1;    // arrow height / y
var END_TOL = 2;     // arrow start and end x

function isArrowShape(n) { return n.type === 'VECTOR' || n.type === 'LINE'; }

export var agendaArrowsCheck = {
  id: 'agenda-arrows',
  title: 'Agenda arrows',
  rules: ['SD-011', 'SD-013', 'SD-181', 'SD-182'],
  run: function (slide, rules) {
    var ruleId = slide.template === 'T40' ? 'SD-182' : 'SD-011';
    var rows = outermost(slide, nodesNamed(slide, 'Session Topics')).sort(function (a, b) { return a.y - b.y; });
    var arrows = slide.nodes.filter(function (n) { return isArrowShape(n) && /^bracket/i.test(n.name); });
    var isAgenda = slide.template === 'T08' || slide.template === 'T40' || (!slide.template && rows.length >= 2 && arrows.length >= 1);
    if (!isAgenda) return [];
    // Some decks number their templates differently from the playbook, so "T40" there is another layout.
    if (slide.template === 'T40' && !rows.length && !arrows.length) return [];

    var v = rules[ruleId].values;
    var count = rules['SD-181'].values;
    var out = [];
    var n = rows.length;

    if (count.allowed_topic_counts.indexOf(n) === -1) {
      out.push(finding('agenda-arrows', ['SD-181'], 'error', slide, null,
        'Found ' + n + ' topic boxes (layers named "Session Topics"). The slide must have ' + count.allowed_topic_counts.join(', ').replace(/, (\d+)$/, ' or $1') + '.'));
      return out;
    }
    if (n !== count.standard_topic_count) {
      out.push(finding('agenda-arrows', ['SD-181'], 'info', slide, null,
        n + ' topics. ' + count.standard_topic_count + ' is the standard; ' + n + ' is fine only if the draft has ' + n + '.'));
    }

    // 1. Topic boxes at the right heights.
    // Compared by the middle of the box: the real decks use slightly shorter boxes that sit on the same middle line.
    var wantY = v.row_y_by_topic_count[String(n)];
    // If every box is off by the same few pixels, measure everything from there (see commonShift in helpers.js).
    var shift = commonShift(rows.map(function (r) { return r.y + r.height / 2; }), wantY.map(function (y) { return y + ROW_HEIGHT / 2; }));
    rows.forEach(function (row, i) {
      var wantMiddle = wantY[i] + ROW_HEIGHT / 2 + shift;
      if (!near(row.y + row.height / 2, wantMiddle, ROW_TOL)) {
        out.push(finding('agenda-arrows', [ruleId], 'error', slide, row,
          'Topic box ' + (i + 1) + ' is at y ' + px(row.y) + ', should be at y ' + px(wantMiddle - row.height / 2) + ' for a ' + n + '-topic slide.'));
      }
    });

    // 2. One arrow per topic, exactly one of them straight.
    if (!arrows.length) {
      out.push(finding('agenda-arrows', [ruleId], 'warning', slide, null, 'No arrows found (layers named "Bracket"). Check the arrows by hand.'));
      return out;
    }
    if (arrows.length !== n) {
      out.push(finding('agenda-arrows', [ruleId], 'error', slide, null, 'Found ' + arrows.length + ' arrows for ' + n + ' topics. Each topic gets exactly one arrow.'));
    }
    var straight = arrows.filter(function (a) { return a.height <= LINE_TOL; });
    var line = { x_from: v.straight_arrow.x_from, x_to: v.straight_arrow.x_to, y: v.straight_arrow.y + shift };
    var wantRow = v.straight_arrow_row_by_topic_count[String(n)];
    if (straight.length !== 1) {
      out.push(finding('agenda-arrows', [ruleId], 'error', slide, straight[1] || null,
        'Found ' + straight.length + ' straight arrows. There must be exactly one, going to topic ' + wantRow + '.'));
    }
    straight.slice(0, 1).forEach(function (a) {
      if (!near(a.y, line.y, LINE_TOL) || !near(a.x, line.x_from, END_TOL) || !near(a.x + a.width, line.x_to, END_TOL)) {
        out.push(finding('agenda-arrows', [ruleId], 'error', slide, a,
          'The straight arrow runs from x ' + px(a.x) + ' to x ' + px(a.x + a.width) + ' at y ' + px(a.y) + '. It should run from x ' + line.x_from + ' to x ' + line.x_to + ' at y ' + line.y + ' (level with the session card).'));
      }
      var hit = -1;
      rows.forEach(function (row, i) { if (near(row.y + row.height / 2, a.y, END_TOL)) hit = i + 1; });
      if (hit === -1) {
        out.push(finding('agenda-arrows', [ruleId], 'error', slide, a, 'The straight arrow does not line up with any topic box. It should go to topic ' + wantRow + '.'));
      } else if (hit !== wantRow) {
        out.push(finding('agenda-arrows', [ruleId], 'error', slide, a,
          'The straight arrow goes to topic ' + hit + '. With ' + n + ' topics it must go to topic ' + wantRow + '.'));
      }
    });

    // 3. Every other topic has a bent arrow that starts on the straight line and ends at the middle of its box.
    var bent = arrows.filter(function (a) { return a.height > LINE_TOL; });
    var used = {}, withoutArrow = 0;
    rows.forEach(function (row, i) {
      var middle = row.y + row.height / 2;
      if (near(middle, line.y, END_TOL)) return; // this is the straight-arrow row
      var match = bent.filter(function (a) {
        var top = a.y, bottom = a.y + a.height;
        return !used[a.id] && ((near(top, middle, END_TOL) && near(bottom, line.y, END_TOL)) || (near(bottom, middle, END_TOL) && near(top, line.y, END_TOL)));
      })[0];
      if (!match) {
        withoutArrow++;
        out.push(finding('agenda-arrows', ['SD-013'], 'error', slide, row,
          'Topic ' + (i + 1) + ' has no arrow that branches off the straight line (y ' + line.y + ') and ends at the middle of its box (y ' + px(middle) + ').'));
        return;
      }
      used[match.id] = true;
      if (!near(match.x + match.width, line.x_to, END_TOL)) {
        out.push(finding('agenda-arrows', ['SD-013'], 'error', slide, match,
          'The arrow to topic ' + (i + 1) + ' ends at x ' + px(match.x + match.width) + ', should end at x ' + line.x_to + '.'));
      }
    });
    // An arrow that connects nothing is the same problem as the topic it misses, or as the missing straight arrow.
    // So only the arrows that are left over after those are reported.
    var explained = withoutArrow + (straight.length ? 0 : 1);
    bent.filter(function (a) { return !used[a.id]; }).slice(explained).forEach(function (a) {
      out.push(finding('agenda-arrows', ['SD-013'], 'error', slide, a, 'Arrow "' + a.name + '" does not connect the straight line to any topic box.'));
    });
    return out;
  }
};
