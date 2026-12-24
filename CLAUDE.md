# Working in the Novatr Brain

This repo holds every rule, design token and decision of the Novatr Learning Design team. Start with `README.md`.

## How to work with Vignesh (the owner)
- Explain in plain words. He describes himself as a tech and product beginner.
- Check in at the end of each milestone before starting the next.
- Ask before using any GitHub or Vercel account other than this repo's.
- Never change version numbers on your own.
- In Figma, read only. Do not edit any file unless he asks.
- Use only free tools.

## Hard rules
- Never guess or invent a rule, value or link. If something is missing, stop and ask Vignesh. Unknown values are written as `null`.
- Where this repo and a Figma playbook disagree, Figma wins. Tell Vignesh about the difference.
- If you cannot open a Figma link, ask Vignesh to connect Figma or export what you need.
- Edit rules only in `playbooks/<name>/rules.json`, then run `npm run build:rules`. Never edit `rules/rules.json` by hand.
- Never delete a rule or decision. Mark it `superseded` and point to its replacement.
- Out of scope: content itself (it stays in Airtable), the Novatr for Work copy and asset guidelines, any website or dashboard.

## Do not rebuild
- Learning Units Engine (LUE), repo `vigneshspillai-98/novatr-lue`: turns raw content into decks, Read assets and videos. It reads rules from this repo.
- motion-design repo (Novatr Motion Kit): reads brand tokens from this repo.

## Finding things
- Which files to load for a task: the skills in `skills/` (start with `skills/README.md`).
- Rules for a task: `npm run find -- --tag agenda` (or `--template T08`, `--playbook read-assets`, `--text "words"`). It reads `rules/rules.json`.
- Checking a built deck or Read asset: the Playbook Linter in `linter/` (`linter/README.md`). All checks: `npm test`.
- Team words: `glossary/glossary.md`.
- Why something is the way it is: `decisions/log.md`.
