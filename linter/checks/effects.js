// Shadows, blur and blend modes (SD-051, SD-052, SD-053).
import { finding, withFix, byId, ancestorsOf } from './helpers.js';

export var effectsCheck = {
  id: 'effects',
  title: 'Shadows, blur and blend modes',
  rules: ['SD-051', 'SD-052', 'SD-053'],
  run: function (slide, rules) {
    var out = [], lookup = byId(slide);
    var exception = String(rules['SD-051'].values.only_exception || '').toLowerCase();
    var allowedBlend = rules['SD-053'].values.allowed;
    slide.nodes.forEach(function (n) {
      var label = '"' + n.name + '"';
      if (n.shadows) {
        var chain = [n].concat(ancestorsOf(n, lookup));
        var allowed = exception && chain.some(function (a) { return a.name.toLowerCase().indexOf(exception) !== -1; });
        if (!allowed) {
          out.push(withFix(finding('effects', ['SD-051'], 'error', slide, n, label + ' has a shadow. Slides use no shadows (only the mentor\'s company logo tile has one).'),
            'Remove shadow', n.id, { removeShadows: true }));
        }
      }
      if (n.layerBlur && n.type !== 'ELLIPSE') {
        out.push(finding('effects', ['SD-052'], 'warning', slide, n, label + ' is blurred (layer blur ' + Math.round(n.layerBlur) + '). Blur is only used on the glow ellipses of dark slides.'));
      }
      if (n.blendMode && allowedBlend.indexOf(n.blendMode) === -1) {
        out.push(finding('effects', ['SD-053'], 'warning', slide, n, label + ' uses the blend mode ' + n.blendMode + '. Only ' + allowedBlend.join(', ') + ' are used.'));
      }
    });
    return out;
  }
};
