# Skill test record

## Test of 2026-12-23 (Part A, milestone 5)

**How it was tested.** A fresh AI session that knew nothing about the project was given only this repo. It was not allowed to use the web, Figma, or anything outside the repo, and not allowed to change files. It was asked six questions and told to give a rule id and source for every rule, and to report everything that was confusing or broken.

| # | Question | Skill used | Result |
| --- | --- | --- | --- |
| 1 | What are the rules for a 4-topic agenda slide? | `session-deck-rules` | **Answered.** Use the 4-topic version of T08 (SD-010); row 3 gets the straight arrow, two rows above and one below (SD-011); arrow style (SD-013); box colour (SD-014); topic names exactly as the draft (SD-015); plus layout, session card and flow rules. Every rule came with its Figma page and node. It also reported the open conflict: some playbook pages still say "exactly five topics". |
| 2 | Building a Module summary Read asset for BIMM module 3: frame width, margins, body size, block order, file name? | `read-asset-rules` | **Answered.** 2352 wide, 100 px margins, body 48 (56 allowed), six blocks in order, name `BIMM_M03_SUM_<Title>`. Reported that the guidelines give no worked example of a full name. |
| 3 | Image of an air handling unit for a concept slide in an MEP deck: generate? prompt, size, extras, after? | `image-rules` | **Answered.** Generate if generic (capture if it is a Revit element, source if a named product); prompt P20; export 1722 × 1960; add the universal negative; then image QC, slide QC, name the layer "AI-generated" and log it. Reported the three open differences with the session deck playbook. |
| 4 | What frame rate for a YouTube video? | `video-rules` | **Answered correctly with "not decided".** Gave both 60 fps (VD-002, verified) and 25 fps at 4K (MO-001, not verified) and said Vignesh must choose. |
| 5 | What size is the H1 for Novatr for Work? | `novatr-for-work-rules` | **Answered correctly with "not decided".** Handoff says 40/48 Medium (NFW-005, not verified); Figma's H1 style is 48/56 Medium. |
| 6 | The screenshot border changes from 3 px to 4 px: what exactly gets edited and run? (described only) | `brain-upkeep` | **Answered.** Found the main rule (SD-019) and the three other rules, the token and the imagery rule that repeat the value. |

The answers were checked against the rules by the session that ran the test.

**Part A "done" test from the PRD:** a fresh session with only the repo can answer "what are the rules for a 4-topic agenda slide?" and every rule points to its source. **Passed** (question 1).

## Problems the test found, and what was done

| Problem | Fixed? |
| --- | --- |
| `npm run find -- --template T23` crashed for 46 of the 51 templates. | Fixed. |
| `--template T08` missed rules that mention T08 without being tagged (for example SD-135, SD-071). | Fixed: it now also matches the template code in the rule text. |
| Searching `--text "frame rate"` matched the two words separately and returned unrelated rules. | Fixed: `--text` now matches the exact phrase. |
| Values and notes were hidden unless `--full` was added, but notes hold the open questions. | Fixed: shown by default. `--short` hides them. |
| `skills/README.md` pointed to this file before it existed. | Fixed. |
| The upkeep skill did not say what to do when only a rule's value changes. | Fixed: a new section, and a decision log entry waiting for Vignesh to confirm. |
| The Read naming rule (RA-037) gives a general pattern that does not fit Module overview, Module summary and Answer key names. | Note added to RA-037. The mismatch is in the Figma guidelines themselves. |
| The Novatr for Work skill and README disagreed on whether Figma already wins for the H1 size. | README reworded: it is a question for Vignesh. |

## Still open after the test (need Vignesh or a Figma change)

- An active QA checklist rule (SD-160) still says "exactly five topics", against SD-010. Flagged in notes; waiting for the answer on Draft 2.
- The agenda slide has three names in the playbook: "Today's agenda", "Today's topics", "What we'll learn today".
- Prompt P20 already contains the slot preset words, and has no [track accent] bracket, while the rules say to add both. The image playbook does not say whether to add them again.
- For equipment such as an air handling unit, the image playbook's route table fits two rows (capture first, or generate).
- The Read guidelines do not say when a Module summary should use 56 instead of 48 for body text.
- The same value is sometimes written in several rules and in `brand/` tokens. Nothing checks automatically that the copies stay the same.
- The rule tables in each playbook `README.md` are written copies and can drift from `rules.json`.

## How to run the test again

Start a new chat with only this repo and ask the six questions above. Compare the answers with this record.
