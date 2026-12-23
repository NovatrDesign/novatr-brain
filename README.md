# Novatr Brain

One place for every rule, design token and decision of the Novatr Learning Design team,
written so both people and AI sessions can read it.

Owner: Vignesh Pillai, Head of Learning Design.

## What is where

| Folder | What it holds |
| --- | --- |
| `brand/` | Design tokens per brand area (learning content, Novatr for Work, YouTube) as JSON. |
| `playbooks/` | One folder per playbook. Each has a `README.md` (readable summary) and a `rules.json` (the rules). **Rules are edited here.** Session decks also have `templates.json` (the T01 to T46 and K01 to K05 catalogue), Read assets have `components.json`, and imagery has `prompts.json` (the 30 image prompts). |
| `rules/` | `rules.json`: all rules in one file. **Generated. Do not edit by hand.** |
| `decisions/` | Dated decision log. Old decisions are marked superseded, never deleted. |
| `glossary/` | Team terms. |
| `handoffs/` | Template for handoffs between chats. |
| `skills/` | Claude skill files: which parts of the Brain to load for which task. Start with `skills/README.md`. |
| `linter/` | The Playbook Linter, a Figma plugin that checks a deck against the rules. Install steps in `linter/README.md`. |
| `scripts/` | The script that builds `rules/rules.json`, and the rule finder (`npm run find`). |

## Rule format

Every rule in `playbooks/<name>/rules.json` looks like this:

```json
{
  "id": "SD-009",
  "area": "session-decks",
  "statement": "The session introduction image is always 860 × 980.",
  "check": "automatic",
  "values": { "width_px": 860, "height_px": 980 },
  "tags": ["images", "session-introduction"],
  "source": { "type": "handoff", "ref": "Handoff and PRD, 2026-12-23 (starter rule)", "figma_node": null, "verified": false },
  "status": "active"
}
```

| Field | Meaning |
| --- | --- |
| `id` | Short permanent code. `SD` session decks, `RA` Read assets, `IM` imagery, `VD` video, `NFW` Novatr for Work, `MO` motion. Never reused. |
| `area` | Which area the rule belongs to. |
| `statement` | The rule in plain words. |
| `check` | How it is checked: `automatic` (a tool can check it), `person` (needs a person), `draft-file` (needs the draft deck to compare against). |
| `values` | The numbers and colours a tool needs. `{}` if none. `null` inside means "not known yet". |
| `source` | Where the rule comes from. `type` is `figma`, `decision` or `handoff`. `ref` is the link or date. `figma_node` is the Figma node. `verified` is `true` once the rule has been checked against the Figma playbook or, for a `decision`, confirmed by Vignesh. |
| `status` | `active` or `superseded`. A superseded rule stays in the file and names its replacement in `superseded_by`. |
| `tags` (optional) | Words to find rules by, such as `agenda` or `T08`. |
| `notes` (optional) | Anything still open about the rule. |

## Changing a rule

1. Edit the rule in `playbooks/<name>/rules.json`.
2. Run `npm run build:rules`. This checks every rule and rewrites `rules/rules.json`.
3. Commit both files.

`npm run check:rules` only checks; it changes nothing. Needs Node (free). No other installs.

## Ground rules

- Where this repo and a Figma playbook disagree, Figma wins. Tell Vignesh about the difference.
- Never guess or invent a rule, value or link. Ask Vignesh.
- See `CLAUDE.md` for how AI sessions should work in this repo.

## Progress

See `decisions/log.md` and the milestone list in `handoffs/`.
