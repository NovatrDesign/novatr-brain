// Works out which playbook template a slide uses, from the template's NAME, not only its number.
// Why: a deck can be linked to a library that numbers templates differently from the playbook. In the ETABS and
// STAAD.Pro file (read 2026-12-24) the library calls "Let's summarise the session" T36; the playbook calls it T35.
// The name is trusted over the number. Nothing is guessed: a copy that carries only a number ("Template · T36")
// in a file whose library is numbered differently is marked as "cannot tell", and its template checks are skipped.
//
// templates: [{ code: "T35", name: "Let’s summarise the session" }, …] from playbooks/session-decks/templates.json
import { norm } from './helpers.js';

function plainTitle(name) {
  return norm(String(name || '').replace(/\([^)]*\)/g, ' ')).replace(/[^a-z0-9]+/g, ' ').trim();
}

export function splitTemplateName(name) {
  var m = /^\s*(?:Template\s*[·:\-]\s*)?([TK]\d{2})\b\s*[·:\-]?\s*(.*)$/i.exec(name || '');
  return m ? { code: m[1].toUpperCase(), title: m[2].trim() } : null;
}

// Changes the slides in place: sets template (the playbook's code), templateAsNamed, templateUncertain, templateNote.
// copies: { "T36": "T35", … } number-only copies whose real template was read from a file (other-numbering.json).
// olderFrom: the lowest number at which the recorded older library differs (19), so that a page which happens to
// show only late differences still treats earlier number-only copies with care.
export function resolveTemplates(slides, templates, copies, olderFrom) {
  copies = copies || {};
  var byTitle = {};
  templates.forEach(function (t) { byTitle[plainTitle(t.name)] = t.code; });
  var differences = [], seen = {}, lowestOdd = Infinity;
  slides.forEach(function (slide) {
    var parts = splitTemplateName(slide.templateName);
    if (!parts || !parts.title) return;
    var playbookCode = byTitle[plainTitle(parts.title)];
    if (playbookCode === parts.code) return;
    slide.templateAsNamed = parts.code;
    if (playbookCode) {
      slide.template = playbookCode;
      slide.templateNote = 'This file\'s library calls this template ' + parts.code + ' ("' + parts.title + '"). In the playbook it is ' + playbookCode + ', and it was checked as ' + playbookCode + '.';
    } else {
      slide.template = null; slide.templateUncertain = true;
      slide.templateNote = 'This slide uses "' + parts.code + ' · ' + parts.title + '". The playbook has no template with that name, so the checks tied to a template were skipped.';
    }
    if (/^T/.test(parts.code)) lowestOdd = Math.min(lowestOdd, Number(parts.code.slice(1)));
    var key = parts.code + '|' + parts.title;
    if (!seen[key]) { seen[key] = true; differences.push(parts.code + ' · ' + parts.title + (playbookCode ? ' is ' + playbookCode + ' in the playbook' : ' is not in the playbook')); }
  });
  if (!differences.length) return differences;
  if (olderFrom) lowestOdd = Math.min(lowestOdd, olderFrom);
  // Copies that carry only a number, from the first differently numbered template onwards, cannot be told apart.
  slides.forEach(function (slide) {
    var parts = splitTemplateName(slide.templateName);
    if (!parts || parts.title || !/^T/.test(parts.code) || Number(parts.code.slice(1)) < lowestOdd) return;
    slide.templateAsNamed = parts.code;
    if (copies[parts.code]) {
      slide.template = copies[parts.code];
      slide.templateNote = 'This copy is named "' + slide.templateName + '" after an older template library. In the playbook it is ' + copies[parts.code] + ', and it was checked as ' + copies[parts.code] + '.';
      return;
    }
    slide.template = null; slide.templateUncertain = true;
    slide.templateNote = 'This copy is only named "' + slide.templateName + '". The library in this file uses older template numbers from T' + lowestOdd + ' on, and this number has not been matched to a playbook template yet, so the plugin cannot tell which template it is. The checks tied to a template were skipped.';
  });
  if (slides.length) slides[0].templateDifferences = differences;
  return differences;
}
