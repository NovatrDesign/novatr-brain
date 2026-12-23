// Check: text that collides with something.
//   SD-004  no text overlapping shapes
//   SD-161  two text layers overlapping (copy too long) is an error; text running off the slide is a warning
// It measures where the letters really are (not the text box), and what is really visible of a shape.
import { finding, overlapOf, inside, byId, ancestorsOf, visibleBox, inkOf, hasText } from './helpers.js';

var MIN = 8; // overlaps smaller than this many pixels are ignored

function isShape(n) {
  if (n.type === 'TEXT') return false;
  if (n.hasImageFill) return true;
  return (n.type === 'RECTANGLE' || n.type === 'ELLIPSE') && n.fills && n.fills.length > 0;
}

export var overlapCheck = {
  id: 'overlap',
  title: 'Text overlap',
  rules: ['SD-004', 'SD-161'],
  run: function (slide) {
    var out = [], map = byId(slide);
    var texts = slide.nodes.filter(hasText).filter(function (t) { var i = inkOf(t); return i.width > 0 && i.height > 0; });
    var shapes = slide.nodes.filter(isShape);

    texts.forEach(function (t, i) {
      var ink = inkOf(t);
      if (ink.x < -1 || ink.y < -1 || ink.x + ink.width > slide.width + 1 || ink.y + ink.height > slide.height + 1) {
        out.push(finding('overlap', ['SD-161'], 'warning', slide, t, 'Text "' + t.name + '" runs off the slide.'));
      }
      var parents = ancestorsOf(t, map);
      var components = parents.filter(function (a) { return a.type === 'INSTANCE' && (a.width < slide.width - 1 || a.height < slide.height - 1); });
      texts.slice(i + 1).forEach(function (other) {
        var o = overlapOf(ink, inkOf(other));
        // Two texts inside the same small component (a chip, a pill) are that component's own design, not long copy.
        var sameComponent = ancestorsOf(other, map).some(function (a) { return components.indexOf(a) !== -1; });
        if (o.width > MIN && o.height > MIN && !sameComponent) {
          out.push(finding('overlap', ['SD-004', 'SD-161'], 'error', slide, t, 'Text "' + t.name + '" overlaps text "' + other.name + '". The copy is probably too long.'));
        }
      });
      shapes.forEach(function (s) {
        if (parents.indexOf(s) !== -1) return;
        var box = visibleBox(s, map);
        var o = overlapOf(ink, box);
        if (o.width > MIN && o.height > MIN && !inside(box, ink, 1)) {
          out.push(finding('overlap', ['SD-004'], 'warning', slide, t, 'Text "' + t.name + '" partly overlaps "' + s.name + '". Text should sit fully on a shape or fully off it.'));
        }
      });
    });
    return out;
  }
};
