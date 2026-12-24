// How a picture fills its box (SD-148): FIT is only for logos.
import { finding } from './helpers.js';

export var imageFillCheck = {
  id: 'image-fill',
  title: 'Picture fill mode',
  rules: ['SD-148'],
  run: function (slide) {
    var out = [];
    slide.nodes.forEach(function (n) {
      if (n.hasImageFill && n.imageScaleMode === 'FIT' && !/logo/i.test(n.name)) {
        out.push(finding('image-fill', ['SD-148'], 'warning', slide, n, 'Image "' + n.name + '" is set to Fit. Use Crop (or Fill for a full-bleed picture). Fit is only for logos.'));
      }
    });
    return out;
  }
};
