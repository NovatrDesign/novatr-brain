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
export function resolveTemplates(slides, templates) {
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
  // Copies that carry only a number, from the first differently numbered template onwards, cannot be told apart.
  slides.forEach(function (slide) {
    var parts = splitTemplateName(slide.templateName);
    if (!parts || parts.title || !/^T/.test(parts.code) || Number(parts.code.slice(1)) < lowestOdd) return;
    slide.templateAsNamed = parts.code; slide.template = null; slide.templateUncertain = true;
    slide.templateNote = 'This copy is only named "' + slide.templateName + '". The library in this file numbers templates differently from the playbook from T' + lowestOdd + ' on, so the plugin cannot tell which template it is. The checks tied to a template were skipped.';
  });
  if (slides.length) slides[0].templateDifferences = differences;
  return differences;
}
