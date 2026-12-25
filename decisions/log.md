# Decision log

Newest first. Never delete an entry. When a decision is replaced, change its status to
`superseded` and name the entry that replaced it.

Format:

```



## 2026-12-25: Sessions with 7, 6 or 2 topics stay as they are and stay flagged
- Status: active
- Decided by: Vignesh, in chat
- Decision: In the current ETABS and STAAD.Pro decks, M02_LV01 has 7 topics, M02_LV02 has 6 and M02_LV04 has 2. They are not regrouped. The Playbook Linter keeps reporting them as "must fix".
- Why: Asked because SD-181 allows 5, 4 or 3 topics. Vignesh answered "Leave topics flagged".
- Affects: Nothing changes. SD-181 and its check stay as they are.

## 2026-12-25: The left-most deck on each ETABS and STAAD.Pro session page is the current one
- Status: active
- Decided by: Vignesh, in chat
- Decision: In the file "Structural Analysis with ETABS & STAAD.Pro", the left-most deck on each session page is the current version. The other decks on those pages are left exactly as they are for now: not archived, moved, deleted or fixed.
- Why: The linter review found that seven of the eight pages hold three or four versions of the same deck, so one problem was counted several times. Vignesh answered: "Left most is current, but let's not do anything to the other slides for now".
- Affects: How linter results on this file are read (`handoffs/WEEKEND-LINTER-REVIEW.md`). No rule and no linter check is changed; the linter still counts every deck on a page.

## 2026-12-24: The six approved kicker labels are the complete list
- Status: active
- Decided by: Vignesh, in chat
- Decision: The approved kicker labels in SD-085 ("Let's recall!", "Let's think", "Let's discuss!", "Do you remember?", "Note down", "Remember") are the complete list. The Playbook Linter reports any other kicker label as "check".
- Why: Asked because the template library in the ETABS and STAAD.Pro file also has kickers that read "Recap", "Quiz instructions" and "Meet your mentor!". Vignesh answered that the list is complete.
- Affects: `linter/checks/kickers.js`. The mentor slide (T04), whose kicker reads "Meet your mentor!" in that library, stays flagged (Vignesh, 2026-12-24: leave it flagged).

## 2026-12-24: A statement text box of the wrong size that still looks centred is "check", not "must fix"
- Status: active
- Decided by: Vignesh, in chat
- Decision: In the Playbook Linter, a statement slide (T11, T12) whose text box is not the fixed 1400 × 980 box of SD-008, but whose text still sits in the middle of the slide and is no wider than 1400 px, is reported as "check". A box wider than 1400 px, or text off the middle, stays "must fix". SD-008 itself is unchanged.
- Why: The older template library's own T11 and T12 use a box that shrinks to its text. About 80 of roughly 110 findings on the ETABS and STAAD.Pro decks were of this kind and cannot be seen on the slide.
- Affects: `linter/checks/fixed-sizes.js`. The rule SD-008 is not changed.

## 2026-12-24: The playbook's template numbering is the current one
- Status: active
- Decided by: Vignesh, in chat
- Decision: Where a deck's template library and the Learning Design Playbook number templates differently, the playbook's numbers are current. The library linked in the ETABS and STAAD.Pro file is one number ahead of the playbook from T19 on (its "T36 · Let's summarise the session" is the playbook's T35); those are older numbers.
- Why: Asked after the Playbook Linter found seven template names with different numbers in that file. Vignesh answered "Playbook numbering".
- Affects: `playbooks/session-decks/other-numbering.json` (the older numbers that were seen), the Playbook Linter's template recognition, open question 11 in `playbooks/session-decks/README.md`. Still open: which playbook templates the copies "Template · T24", "T28" and "T39" are, and whether the older decks get renumbered.

## 2026-12-23: The image border applies to photos too, with one exception
- Status: active
- Decided by: Vignesh Pillai (in chat)
- Decision: The 3 px Gray 300 border (SD-019) applies to screenshots and photos. An image with a white background and a cut-out-like main element needs no border.
- Why: About 320 pictures in the ETABS and STAAD.Pro decks have no border, so the question was whether photos are covered.
- Affects: SD-019 (exception added to its values and notes). The Playbook Linter cannot see what a picture shows, so a picture with no border at all is now a "check" item that names the exception, with a Fix button. A wrong border stays "must fix".

## 2026-12-23: The BIMC decks in the ETABS and STAAD.Pro file are old decks
- Status: active
- Decided by: Vignesh Pillai (in chat, after the linter run on all eight session pages)
- Decision: The BIMC decks in "Structural Analysis with ETABS & STAAD.Pro" are old decks built on older template copies. Where they differ from the current playbook (statement text box, agenda arrows, 4-topic progress rows, grey play disc, retired lines), the playbook is right and the decks are out of date. No rule changed.
- Why: The linter found the same differences in the BIMC deck on every page, so the question was whether the rules or the decks were out of date.
- Affects: SD-008, SD-011, SD-013, SD-016, SD-017, SD-018, SD-021, SD-002 (all confirmed). The Playbook Linter keeps reporting these as "must fix". Not decided: whether or when the BIMC decks get rebuilt.

## 2026-12-23: Image corner radius 32 is retired
- Status: active
- Decided by: Vignesh Pillai (in chat, after the linter run on the ETABS and STAAD.Pro decks)
- Decision: Corner radius 32 on pictures is the old rule. The radius now follows the image size: 24, 16 or 8 by the shorter side, as SD-048 already says. No rule changed.
- Why: About 75 pictures in the two deck pages checked had radius 32, so the question was whether the rule or the decks were out of date. The decks are.
- Affects: SD-048 (confirmed). The Playbook Linter keeps reporting radius 32 as "must fix".

## YYYY-MM-DD: Short title
- Status: active | superseded by YYYY-MM-DD "title"
- Decided by: name
- Decision: what was decided, in plain words.
- Why: the reason.
- Affects: rule ids or folders.
```

---

## 2026-12-23: Answers to the session deck questions
- Status: active
- Decided by: Vignesh Pillai
- Decision: (1) Draft 2 (26 Nov) of the Learning Design Playbook is the approved version. (2) A session has five topics; the 4-topic and 3-topic agenda versions stay for older sessions. (3) Activities are designed separately and are not in the deck; the summary slide comes at the end; no topics beyond the draft; image order and demo slide placement follow the draft; "Put all your questions in the chat box" is no longer used. (4) T40 "What we learned in the last session" adapts to the number of topics, like the agenda. (5) Frame-name prefixes are not established yet. (6) There is no existing deck linter; it is built now as the Playbook Linter.
- Why: Answers to the open questions from milestone 2.
- Affects: SD-001, SD-002, SD-003, SD-005, SD-006, SD-021, SD-181 (replaces SD-010), SD-182 (replaces SD-012), `linter/`.

## 2026-12-23: A changed value means a new rule, not an edited one
- Status: active (proposed by Claude, waiting for Vignesh to confirm)
- Decided by: Claude, milestone 5
- Decision: When a rule's value changes, the old rule is marked `superseded` and a new rule with a new id carries the new value. Typos and added notes are plain edits.
- Why: The handoff says rules are never deleted, only superseded. The milestone 5 test showed the repo did not say what to do when only a value changes.
- Affects: `skills/brain-upkeep/SKILL.md`, all rules.

## 2026-12-23: Session deck rules read from Draft 2 (26 Nov)
- Status: active (waiting for Vignesh to confirm Draft 2 is the approved version)
- Decided by: Claude, milestone 2
- Decision: The session deck rules are extracted from the page "📘 Playbook · Draft 2 (26 Nov)" in the Learning Design Playbook file (HsY3BURFNTqquTrWf8TBQJ), not from the older "📘 Playbook" page.
- Why: Draft 2 is the newer page and was made from Vignesh's feedback note on the canvas (3, 4 and 5-topic agenda, T07 versions, centred statements, 860 × 980 intro image). The handoff's starter rules match Draft 2.
- Affects: SD-001 to SD-180, `playbooks/session-decks/templates.json`, `brand/learning-content/tokens.json`.

## 2026-12-23: Correct Figma file for the session deck playbook
- Status: active
- Decided by: Vignesh Pillai
- Decision: The session deck playbook is the file "Learning Design Playbook" (HsY3BURFNTqquTrWf8TBQJ). The link in the handoff (Learning-Design-Repo, ECqp7tFFYKMZfflt6WjmYs) holds the finished decks and Read assets, not the rules.
- Why: The handoff link had no rules or templates in it.
- Affects: `playbooks/session-decks/`.

## 2026-12-23: Extra playbook folders for Novatr for Work and motion
- Status: active (proposed by Claude, waiting for Vignesh to confirm)
- Decided by: Claude, milestone 1
- Decision: Novatr for Work rules live in `playbooks/novatr-for-work/` and motion rules in `playbooks/motion/`, next to the four playbook folders named in the PRD.
- Why: The PRD lists starter rules for both but names no folder for them, and every rule must sit in a playbook folder for the build script to pick it up.
- Affects: NFW-001 to NFW-006, MO-001 to MO-003.

## 2026-12-23: Rule format extras
- Status: active (proposed by Claude, waiting for Vignesh to confirm)
- Decided by: Claude, milestone 1
- Decision: On top of the PRD's rule fields, rules may carry `tags`, `notes` and `superseded_by`, and `source` carries `verified` (true only once checked against Figma).
- Why: Tags let a session find "all agenda rules" quickly. `verified` shows which starter rules still need checking against the playbook.
- Affects: all rules.

## 2026-12-23: Novatr Brain started
- Status: active
- Decided by: Vignesh Pillai
- Decision: One repo holds every rule, design token and decision, readable by people and AI sessions. Layout and rule format as in the handoff and PRD of 2026-12-23.
- Why: Rules lived in Figma playbooks, chat history and people's heads; every new chat had to be told them again.
- Affects: whole repo.

## 2026-11-05: Image Generation Playbook v3.0 is the one image playbook
- Status: active
- Decided by: recorded in the Image Generation Playbook, page IG082 (decision 5)
- Decision: v3.0 replaces all earlier drafts; earlier pages stay as a read-only archive.
- Why: All drafts were merged into one playbook.
- Affects: `playbooks/imagery/`.

## 2026-11-04: Image decisions 1 to 4
- Status: active
- Decided by: recorded in the Image Generation Playbook, page IG082
- Decision: (1) Screenshot border is 3 px Gray 300 in both playbooks. (2) Accent tint is standard on generated and photographic concept images; never on screenshots, mentor or project photos, safety-red products or the illustration set. (3) CIVIL uses teal #15B79E; whole-scene recolours approved. (4) Any character outside the illustration set is replaced with the illustration set; the v1 character and cartoon prompts are retired for slides.
- Why: Not stated on the page.
- Affects: IM-009, IM-012, IM-019, IM-020, IM-021.

## 2026-10-29: Read Asset Design Guidelines v1.0
- Status: active
- Decided by: recorded in the Read Asset Design Guidelines, page R025
- Decision: 2352 canvas; body 48 everywhere; CAREER and PSO tracks for Read only; B2B kept separate; PSO labels merged into the section block. This file replaces Section 08 of the Learning Design Playbook.
- Why: Built from a study of 230 Read assets in the Learning Design Repo.
- Affects: `playbooks/read-assets/`.
