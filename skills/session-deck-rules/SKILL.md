---
name: session-deck-rules
description: Use when designing, building, reviewing or answering questions about a Novatr live-session slide deck: slide templates (T01 to T46, K01 to K05), agenda and progress slides, kickers, colours, fonts, type sizes, grid, screenshots, banned slides, deck flow, Figma build practice. Loads the session deck rules from the Novatr Brain.
---

# Session deck rules

Session decks are 1920 × 1080 slides built in Figma and synced to Google Slides. Their rules come from the Learning Design Playbook in Figma.

## What to load

| Need | Open |
| --- | --- |
| Short summary and the open questions | `playbooks/session-decks/README.md` |
| All rules (180, ids SD-001 to SD-180) | `playbooks/session-decks/rules.json` |
| Template catalogue: code, name, when to use, capacity, Figma nodes, related rules | `playbooks/session-decks/templates.json` |
| Colours, fonts, type scale, grid, radius as values | `brand/learning-content/tokens.json` |
| Images on slides | the `image-rules` skill |
| Team words (kicker, LV, track, Revit cue) | `glossary/glossary.md` |

Do not load everything. Use the finder first:

```bash
npm run find -- --template T08          # the template card plus every rule tagged for it
npm run find -- --playbook session-decks --tag agenda
npm run find -- --playbook session-decks --text "screenshot border"
npm run find -- --id SD-011      # one rule with values and notes
```

Useful tags: `templates`, `components`, `colour`, `images`, `agenda`, `progress`, `text`, `type`, `flow`, `layout`, `copy`, `screenshots`, `accessibility`, `kickers`, `build`, `banned-slides`, `track`, `grid`, `fonts`, `arrows`, `session-cards`, and any template code such as `T08` or `K01`.

## How to answer "what are the rules for slide X?"

1. Find the template code in `templates.json` (search by name if you only have a description).
2. Run `npm run find -- --template <code>`.
3. Also run the finder for the topic words (for an agenda: `--tag agenda`), because some rules apply to several templates.
4. Add the rules that apply to every slide: fonts, colours, grid (`--tag fonts`, `--tag grid`) only if the question is about building the slide.
5. List each rule with its id, values, how it is checked, and its source.

## Things people get wrong

- The agenda (T08) has 5, 4 and 3-topic versions. There is no fixed five-topic rule (SD-010, SD-011).
- "Draft 2 (26 Nov)" is treated as the current playbook page. Whether it is approved is an open question in the README.
- Rules about image order, demo placement and exact topic names need the draft file (`"check": "draft-file"`). They cannot be checked from the deck alone.

## Ground rules (always)

- Answer only from this repo. Never guess or invent a rule, value or link. If the repo does not say, say "the Brain does not say" and ask Vignesh.
- Give the rule id (for example SD-011) and its source with every rule you quote.
- A rule marked `"verified": false` (the finder prints `[NOT VERIFIED against Figma]`) comes from a handoff and is not yet checked. Say so when you use it.
- Read a rule's `notes`: they hold open questions and known conflicts. Mention them when they affect the answer.
- A value of `null` means "not known yet". Do not fill it in.
- Where the repo and a Figma playbook disagree, Figma wins. Tell Vignesh about the difference.
- Explain in plain words. Vignesh describes himself as a tech and product beginner.
