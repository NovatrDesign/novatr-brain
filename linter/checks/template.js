// Check: every slide holds one library template, placed at 0,0 (from the playbook's own linter list, SD-161).
import { finding, near, px } from './helpers.js';

export var templateCheck = {
  id: 'template',
  title: 'Slide template',
  rules: ['SD-161'],
  run: function (slide) {
    if (!slide.template) {
      return [finding('template', ['SD-161'], 'warning', slide, null, 'No library template recognised on this slide. It may be detached or hand-built. Checks that depend on the template were skipped.')];
    }
    var o = slide.templateOffset;
    if (o && (!near(o.x, 0, 0.5) || !near(o.y, 0, 0.5))) {
      return [finding('template', ['SD-161'], 'error', slide, null, 'The template sits at x ' + px(o.x) + ', y ' + px(o.y) + ' inside the slide. It must sit at 0, 0.')];
    }
    return [];
  }
};
