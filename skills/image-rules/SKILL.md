---
name: image-rules
description: Use when choosing, generating, capturing, sourcing, placing or checking an image for a Novatr session slide or Read asset: AI image prompts, negative prompts, slot sizes and ratios, screenshot borders, tints, annotation layers, the illustration set, mentor photos, image logging and image QC. Loads the imagery rules and the 30-prompt library from the Novatr Brain.
---

# Image rules

Rules for every image in learning assets. They come from the Novatr Image Generation Playbook v3.0 in Figma (5 Nov 2026).

## What to load

| Need | Open |
| --- | --- |
| Short summary and the differences still to settle | `playbooks/imagery/README.md` |
| All rules (36, ids IM-001 to IM-036) | `playbooks/imagery/rules.json` |
| The 30 prompts P01 to P30, word for word, with negatives and tool settings | `playbooks/imagery/prompts.json` |

```bash
npm run find -- --playbook imagery --tag route     # generate, capture, build or source?
npm run find -- --playbook imagery --tag slots     # slot sizes and export sizes
npm run find -- --playbook imagery --tag prompts   # formula, universal negative, presets
npm run find -- --playbook imagery --tag qa        # the two QC checklists
```

## Order of work for any image

1. **Route first** (IM-006, IM-007): generate, capture, build in Figma, or source. Software screens, drawings, logos, named buildings and mentor photos are never generated.
2. **Slot** (IM-008): the template fixes the ratio; export at 2× the slot size.
3. **Prompt**: pick P01 to P30 from `prompts.json`, fill every [bracket], add the slot preset (IM-031).
4. **Negatives**: the prompt's own negative plus the universal negative (IM-027).
5. **Check and log**: image QC (IM-034), slide QC (IM-035), then log it and mark the layer "AI-generated" (IM-033).

## Things people get wrong

- **Template codes.** `prompts.json` and some example values keep the image playbook's older numbering, which is one higher than the current session deck numbering from T19 onwards (its "T24 concept card" is today's T23). The rule statements already use the current codes. This translation is waiting for Vignesh to confirm.
- **Corner radius, tint and photo borders** differ between this playbook and the session deck playbook. The differences are listed in `playbooks/imagery/README.md`. Do not pick a side: tell the user it is open.
- No text or labels inside an image, ever. Labels are Figma layers on top.

## Ground rules (always)

- Answer only from this repo. Never guess or invent a rule, value or link. If the repo does not say, say "the Brain does not say" and ask Vignesh.
- Give the rule id (for example SD-011) and its source with every rule you quote.
- A rule marked `"verified": false` (the finder prints `[NOT VERIFIED against Figma]`) comes from a handoff and is not yet checked. Say so when you use it.
- Read a rule's `notes`: they hold open questions and known conflicts. Mention them when they affect the answer.
- A value of `null` means "not known yet". Do not fill it in.
- Where the repo and a Figma playbook disagree, Figma wins. Tell Vignesh about the difference.
- Explain in plain words. Vignesh describes himself as a tech and product beginner.
