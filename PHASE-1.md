# Novatr Brain: Phase 1

Closed on 24 December 2026.

## What the Brain is

One repo that holds every rule, design token and decision of the Novatr Learning Design team, written so people and AI sessions can both read it.
It also holds the Playbook Linter, a Figma plugin that checks a built deck or Read asset against those rules.

## How to find a rule

- By topic: `npm run find -- --tag agenda`
- By template: `npm run find -- --template T08`
- By playbook: `npm run find -- --playbook read-assets`
- By words: `npm run find -- --text "frame rate"`
- Or read the summary in `playbooks/<name>/README.md`. All 297 rules are also in one file, `rules/rules.json`.

Rules are edited only in `playbooks/<name>/rules.json`, then `npm run build:rules`. Nothing is deleted: an old rule is marked superseded.

**The LUE app's Rules page shows a dated copy of `rules/rules.json`**, taken on 24 December 2026. A rule changed here after that date does not appear in LUE until the file is copied again.

## How to install the linter

You need the Figma desktop app. It takes about two minutes and is free.

1. On GitHub, open this repo, click **Code**, then **Download ZIP**, and unzip it.
2. In Figma, choose **Plugins → Development → Import plugin from manifest…**
3. Pick `linter/plugin/manifest.json` from the unzipped folder.
4. Open a deck, choose **Plugins → Development → Novatr Playbook Linter**, and click **Check this page**.

Details: `linter/README.md`.

## Coverage

297 rules from 6 playbooks: 295 active, 2 superseded. 10 are not yet verified against Figma (6 Novatr for Work, 3 motion, 1 session decks).
Of the active rules, 131 are ones a tool could check; the rest need a person or the draft file.

| Area | Rules a tool could check | With a check in the linter | Not yet |
| --- | --- | --- | --- |
| Session decks | 95 | 50 | 45 |
| Read assets | 18 | 11 | 7 |
| Imagery | 5 | 0 | 5 |
| Video | 7 | 0 | 7 |
| Motion | 1 | 0 | 1 |
| Novatr for Work | 5 | 0 | 5 |

The list rule by rule is in `linter/COVERAGE.md`. The linter has 23 session deck checks, 4 Read asset checks and 166 automatic tests, which run on GitHub on every push.

## What was tested on real decks

All read-only. Nothing in any Figma file was changed.

- **Structural Analysis with ETABS & STAAD.Pro, all eight session pages (1,312 slides).** Full linter run on 24 December: no check crashed; 1,249 "must fix", 867 "check", 1,065 with a Fix button.
- **Template numbering.** That file uses an older template library, numbered one ahead of the playbook from T19 on. The playbook's numbers are current (decision of 24 December).
- **Statement text boxes**, looked at one group at a time: 53 of 107 findings only differ in how the box is built, and are now "check".
- **"Library parts" check** (house-rule discs, timer chip, kicker position, hand-drawn marks): 20 items on the eight pages, all "check".
- **Read asset checks**, on one asset: the worked example in the Read Asset Design Guidelines. Clean except four shapes with corner smoothing 0%.
- **Skills**: a fresh AI session with only this repo answered six sample questions, each rule with its source (`skills/TESTS.md`).

## What was NOT tested

- **The plugin window and every Fix button inside Figma.** No person has clicked them. They are covered by automatic tests and a pretend browser window only. Test script: `handoffs/FIX-BUTTON-TEST.md`.
- **"Fix all like this", Hide, and the downloads** inside Figma.
- **The kicker wording check** on real decks (added last; tests only).
- **Timer chips that read "15 mins" or "20 mins"**: the real-deck run of the "library parts" check did not count them.
- **The full linter after the last three changes** (statement level, library parts, kicker wording). The totals above are the full run of 24 December with the 53 statement findings moved across.
- **Read asset checks on the older assets** in the Learning Design Repo.
- **The pages Module 00, Kickoff, Graduation and Activities** of the ETABS and STAAD.Pro file, and any other course's decks.
- **Findings one by one.** Real-deck results are counts by kind. Only the statement group was examined closely.
- **The Novatr for Work and motion rules** against a written source. None was found.
- **The command-line checker** on a snapshot downloaded from a real deck.

## What Phase 2 should do first

1. Do the five-minute Fix button test in Figma (`handoffs/FIX-BUTTON-TEST.md`) and fix whatever it shows.
2. Go through `handoffs/OPEN-QUESTIONS.md` with Vignesh. 56 questions are waiting; each has a default.
3. Run the full linter again on the eight pages, so the totals include every check.
4. Get a written source for the Novatr for Work and motion rules (Part A, milestone 4).
5. Agree how the LUE Rules page gets a fresh copy of `rules/rules.json` when a rule changes.
6. Then add checks for the rules listed as "not yet" in `linter/COVERAGE.md`.

## Where things are

| What | Where |
| --- | --- |
| How to work in this repo | `CLAUDE.md`, `README.md` |
| Decisions, with dates | `decisions/log.md` |
| Open questions | `handoffs/OPEN-QUESTIONS.md` |
| The two check-ins waiting for Vignesh | `handoffs/CHECK-INS.md` |
| Linter results in full | `linter/README.md` |
