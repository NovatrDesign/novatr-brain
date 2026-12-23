# Motion rules

Rules for motion work and YouTube delivery.

- Source of the rules: the handoff of 2026-12-23 (three starter rules).
- **Nothing could be verified in milestone 4.** The motion rules live in the motion-design repo (Novatr Motion Kit), which this session cannot open, and none of the Figma files given holds them.
- Related rules that are verified: general video rules in `playbooks/video/` (VD-001 to VD-030).

| Id | Rule | How it is checked | Note |
| --- | --- | --- | --- |
| MO-001 | YouTube delivery is 4K at 25 fps. | automatic | Conflicts with the Video Production Playbook, which says 60 fps (VD-002). |
| MO-002 | After Effects files keep every element as its own shape layer. | needs a person | |
| MO-003 | Product animations use no shadows and do not rely on blur. | needs a person | The Video Production Playbook allows blur "within reasonable limits" for videos in general (VD-016). |

## What I looked at and did not turn into rules

- **Sketch - Full Library** (the mascot file): page "07 · Motion" has walk, idle and jump cycles with timings, but the file marks them "Draft keys", and its own README says Draft means "Being explored. Don't use." So they are not recorded as rules. The other pages (Foundations, Anatomy, Parts, Expressions, Poses, Props) were not read.
- **Video Engine - Screens**: screens of the LUE video tool (four video recipes: Curriculum video, YouTube video, Speaker with motion graphics, Fully motion graphic). This is the LUE's own product design, not brand rules, so nothing was taken from it.

## Questions for Vignesh

1. **Motion Kit repo.** May I read the motion-design repo? If yes, please give its GitHub name and add it to this session. Otherwise, export the rules you want here.
2. **Frame rate.** 25 fps (your handoff) or 60 fps (Video Production Playbook, January 2024)?
3. **Sketch.** Do you want the Sketch mascot rules in the Brain once they are approved? They would need their own playbook folder.
4. **YouTube brand tokens.** `brand/youtube/tokens.json` only has "4K at 25 fps". Where do the YouTube fonts and colours live?

The rules themselves live in `rules.json` in this folder. After editing, run `npm run build:rules`.
