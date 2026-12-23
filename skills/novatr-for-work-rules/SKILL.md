---
name: novatr-for-work-rules
description: Use when designing or reviewing anything for Novatr for Work, the hiring product (landing page, challenge pages, product screens), or answering questions about its fonts, letter spacing, colours, grid, type sizes and spelling. Loads the Novatr for Work rules and tokens from the Novatr Brain.
---

# Novatr for Work rules

**Read this first: none of these rules is verified.** The six rules (NFW-001 to NFW-006) come from the handoff of 2026-12-23. The Figma file holds page designs but no written rules page, and the designs differ from some of the rules. Every answer from this skill must say so.

## What to load

| Need | Open |
| --- | --- |
| The six rules, what Figma shows for each, and the questions for Vignesh | `playbooks/novatr-for-work/README.md` |
| The rules with values and notes | `playbooks/novatr-for-work/rules.json` |
| Starter tokens, plus values read from the Figma designs (`observed_in_figma`) | `brand/novatr-for-work/tokens.json` |

```bash
npm run find -- --playbook novatr-for-work
```

## How to answer

1. Give the rule from the handoff, with its id, and say it is not verified.
2. Give what Figma shows (from the rule's notes or `observed_in_figma`), and say when it differs. Example: the handoff says H1 is 40/48 Medium; Figma's H1 text style on the Challenge page is 48/56 Medium.
3. Do not decide between them. Figma wins only once Vignesh confirms which page type the rule covers.

Out of scope: the Novatr for Work copy and asset guidelines. Do not ask for them.

## Ground rules (always)

- Answer only from this repo. Never guess or invent a rule, value or link. If the repo does not say, say "the Brain does not say" and ask Vignesh.
- Give the rule id (for example SD-011) and its source with every rule you quote.
- A rule marked `"verified": false` (the finder prints `[NOT VERIFIED against Figma]`) comes from a handoff and is not yet checked. Say so when you use it.
- Read a rule's `notes`: they hold open questions and known conflicts. Mention them when they affect the answer.
- A value of `null` means "not known yet". Do not fill it in.
- Where the repo and a Figma playbook disagree, Figma wins. Tell Vignesh about the difference.
- Explain in plain words. Vignesh describes himself as a tech and product beginner.
