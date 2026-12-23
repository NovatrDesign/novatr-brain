// Check: boxes that must have one fixed size and position.
//   SD-008  statement slides (T11, T12): text box 1400 x 980 at (260, 50), centred both ways
//   SD-009  session introduction (T39): hero image 860 x 980 at (1010, 50)
import { finding, near, px, nodesNamed } from './helpers.js';

var SIZE_TOL = 0.5;
var CENTRE_TOL = 12; // a hugging statement box may sit this far from the exact middle

function boxProblems(node, want) {
  var bad = [];
  if (!near(node.width, want.width, SIZE_TOL) || !near(node.height, want.height, SIZE_TOL)) {
    bad.push('size is ' + px(node.width) + ' × ' + px(node.height) + ', should be ' + want.width + ' × ' + want.height);
  }
  if (!near(node.x, want.x, SIZE_TOL) || !near(node.y, want.y, SIZE_TOL)) {
    bad.push('position is x ' + px(node.x) + ', y ' + px(node.y) + ', should be x ' + want.x + ', y ' + want.y);
  }
  return bad;
}

function biggest(list) {
  return list.slice().sort(function (a, b) { return b.width * b.height - a.width * a.height; })[0] || null;
}

export var fixedSizesCheck = {
  id: 'fixed-sizes',
  title: 'Fixed sizes',
  rules: ['SD-008', 'SD-009'],
  run: function (slide, rules) {
    var out = [];
    var statement = rules['SD-008'].values;
    if (statement.templates[slide.template]) {
      var texts = slide.nodes.filter(function (n) { return n.type === 'TEXT'; });
      var box = nodesNamed(slide, 'Statement').filter(function (n) { return n.type === 'TEXT'; })[0] || biggest(texts);
      if (!box) {
        out.push(finding('fixed-sizes', ['SD-008'], 'warning', slide, null, 'No statement text found on this statement slide.'));
      } else {
        var want = { x: statement.text_box.x, y: statement.text_box.y, width: statement.text_box.width_px, height: statement.text_box.height_px };
        var bad = boxProblems(box, want);
        if (box.alignV && box.alignV !== 'CENTER') bad.push('text is not centred top-to-bottom (middle)');
        // The real decks use a text box that is only as tall as its text and sits in the middle of the slide.
        // That looks the same as the 980-tall, middle-aligned box of the template, so it passes.
        var middleOfSlide = slide.height / 2, middleOfBox = box.y + box.height / 2;
        var hugging = near(box.x, want.x, SIZE_TOL) && near(box.width, want.width, SIZE_TOL) && box.height < want.height;
        if (hugging) {
          bad = near(middleOfBox, middleOfSlide, CENTRE_TOL) ? [] :
            ['its middle is at y ' + px(middleOfBox) + ', should be at y ' + middleOfSlide + ' (the middle of the slide)'];
        }
        if (box.alignH && box.alignH !== 'CENTER') bad.push('text is not centred left-to-right');
        if (bad.length) out.push(finding('fixed-sizes', ['SD-008'], 'error', slide, box, 'Statement text box: ' + bad.join('; ') + '.'));
      }
    }
    var intro = rules['SD-009'].values;
    // Some decks number their templates differently from the playbook, so "T39" there is another layout.
    // Only treat the slide as a session introduction when it has that layout's parts.
    var looksLikeIntro = nodesNamed(slide, 'Session Card').length > 0 || nodesNamed(slide, 'Image Placeholder').length > 0;
    if (slide.template === intro.template && looksLikeIntro) {
      var image = nodesNamed(slide, 'Image Placeholder')[0] ||
        biggest(slide.nodes.filter(function (n) { return n.hasImageFill && n.x >= slide.width / 2 - 1; }));
      if (!image) {
        out.push(finding('fixed-sizes', ['SD-009'], 'warning', slide, null, 'Could not find the session introduction image. Check by hand that it is ' + intro.width_px + ' × ' + intro.height_px + '.'));
      } else {
        var badImage = boxProblems(image, { x: intro.x, y: intro.y, width: intro.width_px, height: intro.height_px });
        if (badImage.length) out.push(finding('fixed-sizes', ['SD-009'], 'error', slide, image, 'Session introduction image: ' + badImage.join('; ') + '.'));
      }
    }
    return out;
  }
};
