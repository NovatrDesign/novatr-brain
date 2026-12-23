---
name: video-rules
description: Use when planning, editing, exporting, naming or reviewing a Novatr video, or answering questions about video specs: resolution, frame rate, codec, lower thirds, subtitles, supers, transitions, effects, audio clean-up, music, thumbnails, mentor recording set-up, the session video kit (V01 to V04), YouTube delivery and motion rules. Loads the video and motion rules from the Novatr Brain.
---

# Video and motion rules

There are two kinds of video with different styles (VD-029):

- **Marketing, social and general videos** follow the Video Production Playbook (published January 2024): VD-001 to VD-028.
- **Course and session recordings** use the session Video kit so the video matches the slides: VD-029, VD-030.

Motion starter rules (MO-001 to MO-003) come from a handoff and are **not verified**.

## What to load

| Need | Open |
| --- | --- |
| Short summary and open questions | `playbooks/video/README.md`, `playbooks/motion/README.md` |
| All video rules (30) | `playbooks/video/rules.json` |
| Motion rules (3, unverified) | `playbooks/motion/rules.json` |
| YouTube tokens | `brand/youtube/tokens.json` |

```bash
npm run find -- --playbook video --tag specs
npm run find -- --playbook video --tag lower-thirds
npm run find -- --playbook video --text subtitle
npm run find -- --playbook motion
```

Useful tags: `specs`, `export`, `naming`, `delivery`, `lower-thirds`, `supers`, `subtitles`, `transitions`, `effects`, `branding`, `thumbnails`, `audio`, `recording`, `donts`, `video-kit`.

## Things people get wrong

- **Frame rate is an open conflict.** VD-002 says 60 fps; MO-001 says YouTube is 4K at 25 fps. Always state both and say Vignesh has to decide.
- The Video Production Playbook is from January 2024. Its fonts (General Sans, Clash Grotesk) are for marketing and social videos only. Session recordings use Figtree.
- The sizes of the Video kit templates V01 to V04 are not in the Brain yet.
- The Learning Units Engine (LUE) makes the videos. Do not rebuild it; this skill only gives the rules.

## Ground rules (always)

- Answer only from this repo. Never guess or invent a rule, value or link. If the repo does not say, say "the Brain does not say" and ask Vignesh.
- Give the rule id (for example SD-011) and its source with every rule you quote.
- A rule marked `"verified": false` (the finder prints `[NOT VERIFIED against Figma]`) comes from a handoff and is not yet checked. Say so when you use it.
- Read a rule's `notes`: they hold open questions and known conflicts. Mention them when they affect the answer.
- A value of `null` means "not known yet". Do not fill it in.
- Where the repo and a Figma playbook disagree, Figma wins. Tell Vignesh about the difference.
- Explain in plain words. Vignesh describes himself as a tech and product beginner.
