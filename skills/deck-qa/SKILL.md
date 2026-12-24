---
name: deck-qa
description: Use when checking a built Novatr session deck or Read asset against the rules, running or explaining the Playbook Linter (the Figma plugin in /linter), reading its findings or report, deciding whether a finding is real or a false alarm, or adding a check or a one-click fix to it.
---

# Deck QA with the Playbook Linter

The Playbook Linter checks built slides and Read assets against the rules in this repo. It lives in `linter/`.

## Load these

1. `linter/README.md`: what is checked, the levels, the fixes, known limits, and what the runs on real decks showed.
2. `linter/SNAPSHOT.md`: only when checking outside Figma or wiring another tool to the checks.
3. The rule behind a finding: `npm run find -- --text "SD-048"` (or `--tag`, `--template`).

## Ways to run it

- In Figma: the plugin (`linter/plugin/manifest.json`), "Check this page" or "Check selection".
- Outside Figma: `npm run lint:snapshot -- file.json` on a snapshot downloaded from the plugin.
- Through a Figma connection, read-only: build a script from `linter/checks` and `linter/plugin/main.js` and run it on a page. Never use this route to change a file.

## Reading findings

- **Must fix**: breaks a rule. **Check by hand**: the tool could not be sure. **Note**: allowed, worth knowing.
- The plugin cannot see the draft file. SD-001, SD-003, SD-005, SD-006 and SD-015 are always for a person.
- A picture with no border is "check by hand": a picture with a white background and a cut-out main element needs none (SD-019).
- Older decks (for example the BIMC decks in the ETABS and STAAD.Pro file) are built on older template copies. Their findings are real; see `decisions/log.md`.

## Hard rules

- A check never holds a rule value of its own. Values come from `rules/rules.json` (built from `playbooks/<name>/rules.json`). If a value is missing, stop and ask Vignesh.
- A fix is offered only when there is exactly one right answer and nothing else can move.
- In Figma, read only, unless Vignesh asks for a change. The plugin's Fix buttons are his to click.
- After any change in `linter/`: `npm run build:linter`, then `npm test`.
