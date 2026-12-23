---
name: brain-upkeep
description: Use when adding, changing or retiring a rule, token, decision or glossary term in the Novatr Brain repo, extracting rules from a Figma playbook into it, writing a handoff between chats, or checking that the repo is consistent. Explains the rule format, the build script and the never-delete rule.
---

# Keeping the Brain up to date

## Before any change

1. Read `CLAUDE.md` (how to work with Vignesh and the hard rules) and `README.md` (rule format).
2. Read `handoffs/README.md` for milestone status and the list of Figma files.

## Changing or adding a rule

1. Edit only `playbooks/<name>/rules.json`. Never edit `rules/rules.json` by hand: it is generated.
2. New rule: use the next free id in that playbook (`SD`, `RA`, `IM`, `VD`, `NFW`, `MO`). Ids are never reused.
3. Fill every field: `id`, `area`, `statement` (plain words), `check` (`automatic`, `person` or `draft-file`), `values`, `source`, `status`.
4. `source`: for a Figma rule give the page reference and the node id, and set `verified` to `true` only if you read it in Figma yourself in this session. For a decision give the date.
5. Run `npm run build:rules`, then `npm run check:rules`. Commit both the playbook file and `rules/rules.json`.
6. Update the table in the playbook's `README.md` if it lists the rules.

## When a rule's value changes (for example a border goes from 3 px to 4 px)

1. Check the source first. The new value must be in the Figma playbook or decided by Vignesh. Never change a value on your own.
2. Do not edit the old rule's statement or values. Mark the old rule `superseded`, add a new rule with the next free id and the new value, and point the old one to it with `superseded_by`. This keeps the history. (Fixing a typo or adding a note is a plain edit, no new id.)
3. Find every copy of the old value: `npm run find -- --text "3 px"` and look for other rules, other playbooks and `brand/<area>/tokens.json` that repeat it. Change them the same way, or tell Vignesh if another playbook would now disagree.
4. Add an entry to `decisions/log.md` and name the rule ids.
5. Build, check, update the README tables, commit.

## Retiring a rule or decision

Never delete. Set `"status": "superseded"` and `"superseded_by": "<new id>"` on the old rule and add the new rule. In `decisions/log.md`, change the old entry's status to "superseded by" the new entry.

## Recording a decision

Add an entry to `decisions/log.md` in its format (date, status, decided by, decision, why, affects). Name the rule ids it affects.

## Extracting from Figma

- Read only. Never edit a Figma file unless Vignesh asks.
- Copy values exactly. If a value cannot be read, write `null` and add a note. Never fill a gap from memory.
- If Figma and the repo disagree, Figma wins: update the repo and tell Vignesh what changed.
- If two Figma playbooks disagree with each other, record both, pick neither, and ask Vignesh.

## Handing over to another chat

Copy `handoffs/TEMPLATE.md` to `handoffs/YYYY-MM-DD-short-title.md` and fill it in.

## Do not

- Change version numbers on your own.
- Rebuild the Learning Units Engine or the Motion Kit. They read from this repo.
- Add content itself (it stays in Airtable), Novatr for Work copy or asset guidelines, or any website or dashboard.
- Use paid tools.

## Ground rules (always)

- Answer only from this repo. Never guess or invent a rule, value or link. If the repo does not say, say "the Brain does not say" and ask Vignesh.
- Give the rule id (for example SD-011) and its source with every rule you quote.
- A rule marked `"verified": false` (the finder prints `[NOT VERIFIED against Figma]`) comes from a handoff and is not yet checked. Say so when you use it.
- Read a rule's `notes`: they hold open questions and known conflicts. Mention them when they affect the answer.
- A value of `null` means "not known yet". Do not fill it in.
- Where the repo and a Figma playbook disagree, Figma wins. Tell Vignesh about the difference.
- Explain in plain words. Vignesh describes himself as a tech and product beginner.
