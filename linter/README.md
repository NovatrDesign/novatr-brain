# Playbook Linter

A Figma plugin that checks a session deck against the Novatr Brain rules and lists what is wrong, slide by slide. It only reads the file. It never changes anything.

**Status: Part B milestone 2.** All version 1 checks are in. Tested with 74 automatic tests outside Figma; **not yet run inside Figma on a real deck** (milestone 3 runs it on the ETABS and STAAD.Pro decks and removes false alarms).

## What it checks

| Check | What it looks for | Rules |
| --- | --- | --- |
| Slide template | The slide holds a library template, placed at 0, 0. | SD-161 |
| Fonts | Any text that uses a typeface other than Figtree or Catways. | SD-030 |
| Text colours, sizes and styles | Black text. White text on a light background. Text under 14 px (must fix) or under 16 px (check). Text without a "Slide/…" text style. Hand notes not yet in Catways. | SD-027, SD-177, SD-038, SD-034, SD-161 |
| Text overlap | Two texts on top of each other. Text that sits half on, half off a picture or shape. Text running off the slide. | SD-004, SD-161 |
| Fixed sizes (statement alignment and width) | Statement slides (T11, T12): text box 1400 × 980 at x 260, y 50, centred both ways. Session introduction (T39): image 860 × 980 at x 1010, y 50. | SD-008, SD-009 |
| Agenda arrows | On the agenda (T08) and "What we learned in the last session" (T40): 5, 4 or 3 topic boxes at the right heights; exactly one straight arrow, level with the session card, going to the right topic (5 topics: topic 4; 4: topic 3; 3: topic 2); every other arrow branches off that line. | SD-011, SD-013, SD-181, SD-182 |
| Topic box positions | On progress slides (T09) and the session summary (T35): topic boxes at the same heights as the agenda, starting at x 947; same number of topics as the agenda on that page. On T08 and T40: boxes start at x 1025. | SD-017, SD-182 |
| Session card colours | Each card is one of three states: current (accent pill and disc), completed (green), other (grey, card at 40%). On T07: version A all current; B one green, rest grey; C one current, rest grey. No mixing of two tracks' accents. | SD-016, SD-093, SD-025 |
| Image and screenshot borders | 3 px Gray 300 border, inside, corner smoothing 100%. Corner radius by the shorter side (24 / 16 / 8). Empty image placeholders. | SD-019, SD-048, SD-161 |
| Banned slides and lines | "Keep your mobile handy" and "Put all your questions in the chat box". House rules with more or fewer than three rules. A "Let's summarise what we learned" slide between topics. | SD-018, SD-021, SD-002 |

### Listed as "check by hand" on every run

The plugin cannot see the draft file, so it reminds you of these instead of checking them:

- SD-001 No student activity slides.
- SD-003 No topics beyond what the draft has.
- SD-005 Image order as in the draft.
- SD-006 Demo slides where the draft has them.
- SD-015 Topic names exactly as in the draft.

### Levels

- **Must fix**: the slide breaks a rule.
- **Check by hand**: the plugin could not tell for sure (for example a picture with square corners, which is allowed only for edge-to-edge images and illustrations).
- **Note**: allowed, but worth knowing (for example "4 topics; 5 is the standard").

## Install (about 2 minutes, free)

You need the **Figma desktop app** (the browser version cannot load a plugin from your computer).

1. On GitHub, open this repo, click the green **Code** button, then **Download ZIP**. Unzip it somewhere you will keep it, for example your Documents folder.
2. Open the Figma desktop app and open any design file.
3. In the top menu choose **Plugins → Development → Import plugin from manifest…**
4. Pick the file `linter/plugin/manifest.json` inside the folder you unzipped.

That is all. Nothing else needs installing.

## Use

1. Open the deck in Figma and go to the page with the slides.
2. Choose **Plugins → Development → Novatr Playbook Linter**.
3. Click **Check this page**. Or select a few slide frames first and click **Check selected slides**.
4. Click any finding to jump to that layer.

Open **What was checked** at the bottom of the window to see the exact rules and their sources.

## How it recognises slides and templates

- A slide is any frame of 1920 × 1080 on the page (also inside sections). Other frames are skipped and counted.
- The template is read from the name of the template component placed in the slide (for example "T08 · Today's agenda (4 topics)"), or from the frame name if it starts with a code such as `T08`.
- If no code is found, the slide shows "template not recognised" and template-specific checks are skipped. The agenda check still runs when the slide has layers named "Session Topics" and "Bracket".
- The agenda check finds topic boxes by the layer name **Session Topics** and arrows by layer names starting with **Bracket**, as in the Figma templates. If those layers were renamed, it says "check by hand".

## Updating the plugin after a change

When the repo changes, download the ZIP again and replace the old folder (or pull, if you use Git). Figma picks up the new files the next time you run the plugin.

## For whoever works on the code

```
linter/
  checks/        The rule checks. Plain JavaScript, no Figma code. Reusable by the LUE.
    helpers.js     shared helpers and the "snapshot" format the checks read
    template.js  fonts.js  text.js  overlap.js  fixed-sizes.js  agenda-arrows.js
    topic-positions.js  session-cards.js  images.js  banned.js
    index.js       list of checks + runChecks(slides, rules, colours)
  plugin/        The Figma plugin.
    manifest.json
    main.js        Figma side: turns slides into snapshots, runs the checks, talks to the window
    ui.html        the plugin window
    code.js        GENERATED: checks + needed rules + main.js in one file. This is what Figma runs.
  test/          Tests that run without Figma.
  rules-for-checks.mjs   collects the rules and colours the checks need from the Brain
  build.mjs      Builds plugin/code.js
```

- Checks take their numbers from `rules/rules.json` and their colours from `brand/learning-content/tokens.json`, not from the code. The build copies what the checks need into `code.js`. If a rule a check uses is superseded, the build stops and says so.
- After changing a check, `main.js` or a rule the checks use:

```bash
npm run build:linter
```

```bash
npm run test:linter
```

- Commit `linter/plugin/code.js` with your change, so the plugin can be installed without running anything.
- To add a check: add a file in `checks/`, list it in `checks/index.js`, add tests. A check has `run(slide, rules, colours)` and, if it needs the whole deck, `runDeck(slides, rules, colours)`.

## Known limits

- Not yet tried inside Figma on a real deck. Real decks may name layers differently from the templates; expect some false alarms until milestone 3.
- The checks find things by layer name, as in the Figma templates: "Session Topics", "Bracket…", "Session Card", "Label Pill", "Play Disc", "Statement", "Image Placeholder", "Rule disc…". Where a layer was renamed, the plugin says "check by hand" rather than guessing.
- Slide order is read from the canvas: top row first, left to right. This matters only for the "summary between topics" check.
- Image borders: round pictures (mentor photos), edge-to-edge pictures and pictures inside a rounded, clipping card are skipped. The plugin cannot tell a photo from a screenshot, so every other picture is held to the screenshot rule (SD-019).
- Session cards: only the pill, the disc and the card opacity are checked, not the small play icon.
- Text overlap looks at where the letters really are, not at the text box, and ignores overlaps under 8 px.
- Not checked yet: the order of slides in the deck (opening and closing sequence), kickers, raw colours versus colour variables, contrast ratios. These are in the playbook but were not on the version 1 list.
- Frame-name prefixes are not checked: the naming is not established yet (decision of 2026-12-23).
- No one-click fixes yet (milestone 4).
