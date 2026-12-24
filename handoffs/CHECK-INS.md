# Two check-ins waiting for Vignesh

Written 2026-12-24. Ten lines each.

## Part A, milestone 5: skills written and tested

1. Seven skills are in `skills/`: session decks, Read assets, images, video, Novatr for Work, Brain upkeep, and deck QA (added with the linter).
2. Each skill says which files to load for a task, so a new chat does not have to read the whole repo.
3. Test: a fresh AI session was given only the repo, with no web and no Figma, and asked six questions.
4. All six were answered, each rule with its id and source. Two were correctly answered "not decided" (YouTube frame rate, Novatr for Work H1).
5. The PRD's "done" test passed: the rules for a 4-topic agenda slide, every rule pointing to its source.
6. The test found eight problems (for example `npm run find -- --template` crashed for 46 templates). All eight were fixed.
7. One answer in that record is now out of date: it quotes SD-010, which SD-181 replaced after your answer on topic counts.
8. Six items the test left open are in `handoffs/OPEN-QUESTIONS.md` (numbers 13, 14, 29, 35, 36 and 54).
9. Not done: the test was run once, by an AI session. No person has tried the skills.
10. Full record: `skills/TESTS.md`. To check in, say whether the six answers there look right to you.

## Part B, milestone 5: additions to the Playbook Linter

1. This milestone was not in the PRD. It is what was built on 2026-12-24 after the four planned milestones.
2. Checks went from 10 to 23 for session decks, plus 4 for Read assets. 50 of 95 checkable session deck rules now have a check.
3. The window gained filters, search, grouping, "Fix all like this", "Hide", and report and snapshot downloads.
4. More one-click fixes: remove shadow, stroke to inside, remove underline, clip content on, remove layout grid.
5. The same checks run outside Figma on a downloaded snapshot (`npm run lint:snapshot`), and all tests run on GitHub on every push.
6. Finding: the ETABS and STAAD.Pro decks use an older template library, numbered one ahead of the playbook from T19 on. The linter now goes by template name.
7. Your decisions of 2026-12-24 are recorded: playbook numbering is current; a statement box that looks centred is "check"; the six kicker labels are the complete list.
8. Run read-only on all eight session pages (1,312 slides): 1,249 "must fix", 867 "check", 1,065 with a Fix button, no crash.
9. Not tested: the window and every Fix button inside Figma; the kicker wording check and the full "library parts" check on real decks; Read asset checks on older assets.
10. Full record: `linter/README.md`. To check in, do the five-minute test in `handoffs/FIX-BUTTON-TEST.md`.
