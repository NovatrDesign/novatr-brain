---
name: read-asset-rules
description: Use when designing, building, reviewing or answering questions about a Novatr Read asset (long vertical reading page): concept guides, numbered guides, software guides, course and module overviews, module summaries, answer keys, career and PSO guides, their canvas size, type scale, colour tracks, components, naming and QA checklist. Loads the Read asset rules from the Novatr Brain.
---

# Read asset rules

Read assets are tall single frames, 2352 px wide, that learners scroll through. Their rules come from the Read Asset Design Guidelines in Figma (v1.0, 29 Oct 2026).

## What to load

| Need | Open |
| --- | --- |
| Short summary and the open questions | `playbooks/read-assets/README.md` |
| All rules (40, ids RA-001 to RA-040) | `playbooks/read-assets/rules.json` |
| Component and page-template names with Figma node ids | `playbooks/read-assets/components.json` |
| Images in Read assets | RA-019, RA-020 and the `image-rules` skill |

```bash
npm run find -- --playbook read-assets --tag templates   # the nine asset types and their block order
npm run find -- --playbook read-assets --tag canvas
npm run find -- --playbook read-assets --tag qa          # the 12-point QA checklist
npm run find -- --playbook read-assets --text "answer key"
```

Useful tags: `types`, `templates`, `canvas`, `type`, `text`, `fonts`, `colour`, `track`, `radius`, `stroke`, `images`, `cards`, `icons`, `b2b`, `naming`, `qa`, and one tag per asset type (`concept-guide`, `numbered-guide`, `software-guide`, `course-overview`, `module-overview`, `module-summary`, `answer-key`, `career-guide`, `pso-guide`).

## How to answer "how do I build asset type X?"

1. RA-001 says which of the nine types fits and how it is named.
2. The rule tagged with that type gives the block order and length.
3. Canvas, type and colour rules (RA-002 to RA-018) apply to every type.
4. End with the QA checklist (RA-035).

## Things people get wrong

- Read assets have their own colour tracks: ARCHI, MEP, CIVIL, CAREER and PSO. Session decks have only the first three.
- Body text is 48 px. Nothing is ever below 32 px.
- B2B Digital Training has its own separate style (RA-023).
- Section 08 of the Learning Design Playbook is superseded. Do not use Read rules from the session deck playbook.

## Ground rules (always)

- Answer only from this repo. Never guess or invent a rule, value or link. If the repo does not say, say "the Brain does not say" and ask Vignesh.
- Give the rule id (for example SD-011) and its source with every rule you quote.
- A rule marked `"verified": false` (the finder prints `[NOT VERIFIED against Figma]`) comes from a handoff and is not yet checked. Say so when you use it.
- Read a rule's `notes`: they hold open questions and known conflicts. Mention them when they affect the answer.
- A value of `null` means "not known yet". Do not fill it in.
- Where the repo and a Figma playbook disagree, Figma wins. Tell Vignesh about the difference.
- Explain in plain words. Vignesh describes himself as a tech and product beginner.
