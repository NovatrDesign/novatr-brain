# Session deck playbook (Learning Design Playbook)

Rules for session decks. Source: the Learning Design Playbook in Figma.

Figma: https://www.figma.com/design/ECqp7tFFYKMZfflt6WjmYs/Learning-Design-Repo

Status: starter rules from the handoff of 2026-12-23. **None are verified against Figma yet.** Where Figma disagrees, Figma wins.

| Id | Rule | How it is checked |
| --- | --- | --- |
| SD-001 | No student activity slides. | automatic |
| SD-002 | No "Let's summarise what we learned" slides between topics. | automatic |
| SD-003 | No extra topics are added beyond what the draft has. | needs the draft file |
| SD-004 | No text overlapping shapes. | automatic |
| SD-005 | Image order must never change from the draft. | needs the draft file |
| SD-006 | Demo slides stay where the draft has them and are never skipped. | needs the draft file |
| SD-007 | Templates are coded T01 to T46. | automatic |
| SD-008 | Statement slides (T11 dark, T12 light): text is centred both ways (horizontally and vertically) and has a fixed maximum width. _(The maximum width value is not in the handoff. To be read from Figma in milestone 2.)_ | automatic |
| SD-009 | The session introduction image is always 860 × 980. | automatic |
| SD-010 | The agenda slide (T08) has 3-topic, 4-topic and 5-topic versions. | automatic |
| SD-011 | On the agenda slide (T08), one arrow is always straight: with 5 topics it is at the 4th box; with 4 topics, the 3rd box; with 3 topics, the 2nd box. | automatic |
| SD-012 | The last session recap slide (T40) follows the same straight-arrow rule as the agenda: 5 topics, the 4th box; 4 topics, the 3rd; 3 topics, the 2nd. | automatic |
| SD-013 | Agenda arrows are dashed lines with arrowheads. Branches start on the straight line. Corners are smoothed. _(Corner radius and dash values are not in the handoff. To be read from Figma in milestone 2.)_ | needs a person |
| SD-014 | Agenda topic boxes use the light course-colour tint. _(Tint colours per course are not in the handoff. To be read from Figma in milestone 2.)_ | automatic |
| SD-015 | The agenda uses the draft's exact session names. | needs the draft file |
| SD-016 | Session cards have three colour states: active is purple, default is grey, completed is green. _(Exact colour values are not in the handoff. To be read from Figma in milestone 2.)_ | automatic |
| SD-017 | Progress slides place topic boxes at the same positions as the agenda boxes. | automatic |
| SD-018 | Starter slides do not include "Keep your mobile handy" or "Put all your questions in the chat box". | automatic |
| SD-019 | Screenshot borders are 3 px. | automatic |
| SD-020 | The latest Figma version is the only source of truth. Edits happen in Figma, never in Google Slides. | needs a person |

The rules themselves live in `rules.json` in this folder. After editing, run `npm run build:rules`.
