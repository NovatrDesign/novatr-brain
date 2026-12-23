// Check: text colours, sizes and text styles.
//   SD-027  never pure black (or the other listed near-blacks) as a text colour
//   SD-177  no white text on a light background
//   SD-038  nothing under 14 px; under 16 px is a warning (levels from the playbook's own list, SD-161)
//   SD-034  slide text uses the "Slide/…" text styles
//   SD-161  hand notes still set in Figtree instead of Catways
import { finding, sameHex, lightness, inside, inkOf, hasText, withFix } from './helpers.js';

// The colour directly behind a piece of text: the topmost filled layer under it, else the slide's own fill.
function backgroundBehind(slide, text) {
  var ink = inkOf(text), found = null;
  for (var i = 0; i < slide.nodes.length; i++) {
    var n = slide.nodes[i];
    if (n.id === text.id) break; // layers after the text are in front of it
    if (n.type === 'TEXT' || !inside(n, ink, 1)) continue;
    if (n.hasImageFill) found = 'image';
    else if (n.fills && n.fills.length) found = n.fills[n.fills.length - 1];
  }
  if (!found && slide.fills && slide.fills.length) found = slide.fills[slide.fills.length - 1];
  return found;
}

function lightTints(colours) {
  var list = ['#FFFFFF'];
  Object.keys(colours.palette).forEach(function (family) {
    ['25', '50', '100', '200'].forEach(function (step) { if (colours.palette[family][step]) list.push(colours.palette[family][step]); });
  });
  return list;
}

export var textCheck = {
  id: 'text',
  title: 'Text colours, sizes and styles',
  rules: ['SD-027', 'SD-177', 'SD-038', 'SD-034', 'SD-161'],
  run: function (slide, rules, colours) {
    var out = [], styleProblems = [];
    var banned = rules['SD-027'].values.errors_as_text;
    var min = rules['SD-038'].values;
    var tints = lightTints(colours);

    slide.nodes.forEach(function (node) {
      if (!hasText(node)) return;
      var label = 'Text "' + node.name + '"';

      (node.textColors || []).forEach(function (hex) {
        if (banned.some(function (b) { return sameHex(b, hex); })) {
          out.push(withFix(finding('text', ['SD-027'], 'error', slide, node, label + ' is ' + hex.toUpperCase() + '. Use Gray 800 (' + rules['SD-027'].values.main.hex + ') for titles and body, never black.'),
            'Make it Gray 800', node.id, { textColor: { from: banned, to: rules['SD-027'].values.main.hex } }));
        }
        if (sameHex(hex, '#FFFFFF')) {
          var behind = backgroundBehind(slide, node);
          if (behind && behind !== 'image' && (tints.some(function (t) { return sameHex(t, behind); }) || lightness(behind) > 0.85)) {
            out.push(finding('text', ['SD-177'], 'error', slide, node, label + ' is white on a light background (' + behind.toUpperCase() + ').'));
          }
        }
      });

      var smallest = Math.min.apply(null, node.fontSizes && node.fontSizes.length ? node.fontSizes : [999]);
      if (smallest < min.absolute_min_px) {
        out.push(finding('text', ['SD-038'], 'error', slide, node, label + ' is ' + smallest + ' px. Nothing may be smaller than ' + min.absolute_min_px + ' px.'));
      } else if (smallest < min.footnote_min_px) {
        out.push(finding('text', ['SD-038'], 'warning', slide, node, label + ' is ' + smallest + ' px. The minimum for footnotes and sources is ' + min.footnote_min_px + ' px.'));
      }

      var isHandNote = /catways|hand note/i.test(node.name);
      var usesCatways = (node.fonts || []).some(function (f) { return /catways/i.test(f); });
      if (isHandNote && !usesCatways) {
        out.push(finding('text', ['SD-161'], 'info', slide, node, label + ' is a hand note but is not set in Catways yet.'));
      }
      if (node.textStyles && !isHandNote && !usesCatways) {
        var off = node.textStyles.filter(function (s) { return !/^Slide\//.test(s); });
        if (off.length) styleProblems.push({ node: node, style: off[0] });
      }
    });

    // One note per slide. On the real decks most text has no text style, so listing every layer buried the real problems.
    if (styleProblems.length) {
      var first = styleProblems[0];
      out.push(finding('text', ['SD-034'], 'info', slide, first.node,
        styleProblems.length + ' text layer' + (styleProblems.length === 1 ? '' : 's') + ' on this slide ' + (styleProblems.length === 1 ? 'has' : 'have') +
        ' no "Slide/…" text style (first one: "' + first.node.name + '").'));
    }
    return out;
  }
};
