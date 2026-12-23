# Motion rules

Rules for motion work and YouTube delivery.

Rules come from the handoff of 2026-12-23. To be extracted in milestone 4.

Status: starter rules from the handoff of 2026-12-23. **None are verified against Figma yet.** Where Figma disagrees, Figma wins.

| Id | Rule | How it is checked |
| --- | --- | --- |
| MO-001 | YouTube delivery is 4K at 25 fps. | automatic |
| MO-002 | After Effects files keep every element as its own shape layer. | needs a person |
| MO-003 | Product animations use no shadows and do not rely on blur. | needs a person |

The rules themselves live in `rules.json` in this folder. After editing, run `npm run build:rules`.
