# Handoffs

Copy `TEMPLATE.md`, name it `YYYY-MM-DD-short-title.md`, and fill it in whenever work moves from one chat to another.

## Milestones (from the handoff and PRD of 2026-12-23)

Part A: the Brain
1. Repo skeleton, rule format, build script, starter rules entered. Done 2026-12-23.
2. Session deck playbook fully extracted from Figma. Done 2026-12-23 (questions in `playbooks/session-decks/README.md` still open).
3. Read asset, imagery and video playbooks extracted. Done 2026-12-23 (questions in each playbook README still open).
4. Novatr for Work and motion rules and tokens extracted. **Partly done 2026-12-23: no written source found for either. Waiting for Vignesh (see `playbooks/novatr-for-work/README.md` and `playbooks/motion/README.md`).**
5. Skills written, then tested by answering sample questions using only the repo. **Done 2026-12-23, waiting for check-in. Test record: `skills/TESTS.md`.**

Part B: Playbook Linter (starts only after Part A milestone 2)
1. Plugin skeleton and three checks, with install steps. Done 2026-12-23.
2. All version 1 checks. Done 2026-12-23.
3. Run on the ETABS and STAAD.Pro decks; fix false alarms. Done 2026-12-23 on two pages (260 slides). Results in `linter/README.md`.
4. One-click fixes. Done 2026-12-23. Not yet clicked inside Figma by a person.
5. Additions built on 2026-12-24 while Vignesh was away (not in the PRD's list; all described in `linter/README.md`): twelve more session deck checks, Read asset checks, "fix all of this kind", hiding findings, report download, a command-line checker with a documented snapshot format, and automatic checks on GitHub (`.github/workflows/checks.yml`). Waiting for check-in.

## Figma files (links given by Vignesh on 2026-12-23)

| File | Link | Used for |
| --- | --- | --- |
| Learning Design Playbook | https://www.figma.com/design/HsY3BURFNTqquTrWf8TBQJ/Learning-Design-Playbook | Session deck rules and templates (milestone 2, done) |
| Read Asset Design Guidelines | https://www.figma.com/design/xvpbMN5ox0hz6NSwBSKlt2/Read-Asset-Design-Guidelines | Read asset rules (milestone 3, done) |
| Novatr Image Generation Playbook | https://www.figma.com/design/Zy4BYrf4eUBn7cVOnSdv4w/Novatr-Image-Generation-Playbook | Imagery rules and prompts (milestone 3, done) |
| Learning Design Playbook_Video | https://www.figma.com/design/vCz51dWIGsLoTwpmI52om2/Learning-Design-Playbook_Video | Opened in milestone 3. Looks like an older copy (v1.1) of the Learning Design Playbook; nothing taken from it |
| Video Production Playbook | https://www.figma.com/design/gZW92mNsYaCUWlNuevXCPK/Video-Production-Playbook | Video rules (milestone 3, done; "Playbook" page only) |
| Video Engine - Screens | https://www.figma.com/design/qWooaYkvULZ9rlNQ38s94S/Video-Engine---Screens | Opened in milestone 4. Screens of the LUE video tool; no rules taken |
| Sketch - Full Library | https://www.figma.com/design/uZDTkeGoD0WnaEJMrapZXg/Sketch---Full-Library | Opened in milestone 4 (README and Motion pages). Mascot library, still Draft; no rules taken |
| Novatr for work - Landing Page Explorations | https://www.figma.com/design/k3LSYR8jGp0aHvGSz7rWdr/Novatr-%7C-for-work---Landing-Page-Explorations | Milestone 4. Page designs only, no rules page; observed values in `brand/novatr-for-work/tokens.json` |
| Learning Design Repo | https://www.figma.com/design/ECqp7tFFYKMZfflt6WjmYs/Learning-Design-Repo | Finished decks and Read assets (examples, not rules) |
| LUE - Content Assets | https://www.figma.com/design/CeJMtTHanlAAUXYAWhaTWo/LUE---Content-Assets | Sample and test decks |

SuperNova (the design system library) link: still needed.

### Added 2026-12-24 (later)

- Read asset checks tried on the real worked example (clean except corner smoothing on the "paper" shapes).
- Templates are now recognised by name: the ETABS/STAAD.Pro library is numbered one ahead of the playbook from T19 on. See `linter/README.md` and open question 11 in `playbooks/session-decks/README.md`. Needs Vignesh: which numbering is current.
- `npm run coverage` writes `linter/COVERAGE.md` (which automatic rules have a check: 44 of 95 for session decks, 11 of 18 for Read assets).
- Decisions of 2026-12-24 recorded: playbook template numbering is current; statement box that looks centred is "check"; copies T24, T28, T39 stay unmatched.
- New "library parts" check (SD-066, SD-096, SD-082, SD-059) and SD-067 on empty image placeholders. 163 tests.
- Open for Vignesh: hex values for Warning 500, Blue 500 and Error 500; whether the kicker wording list in SD-085 is complete.

### Phase 1 closed on 2026-12-24

- Summary of the phase: `PHASE-1.md` at the top of the repo.
- Every question waiting for Vignesh, with the default taken if he says nothing: `handoffs/OPEN-QUESTIONS.md`.
- The two check-ins waiting for him (Part A milestone 5, Part B milestone 5): `handoffs/CHECK-INS.md`.
- Five-minute test of the Fix buttons, for a person to do in Figma: `handoffs/FIX-BUTTON-TEST.md`.
- The LUE repo is now `NovatrDesign/novatr-lue` (corrected in `CLAUDE.md` and the glossary).

### Weekend homework, 2026-12-24

- Review of the 1,249 "must fix" findings, with recommendations and two new questions: `handoffs/WEEKEND-LINTER-REVIEW.md`. Waiting for Vignesh.
- Four causes of false alarms or repeats fixed in the linter, 10 tests added (176 in total). On the branch `claude/friendly-mayer-f0s6oe`, not merged.
