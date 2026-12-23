# Playbook Linter

A Figma plugin that checks a session deck against the Novatr Brain rules and lists what is wrong, slide by slide. It only reads the file. It never changes anything.

**Status: Part B milestone 1.** Plugin skeleton and three checks. Tested with automatic tests outside Figma; **not yet run inside Figma on a real deck** (that is the next step, and milestone 3 runs it on the ETABS and STAAD.Pro decks).

## What it checks today

| Check | What it looks for | Rules |
| --- | --- | --- |
| Fonts | Any text that uses a typeface other than Figtree or Catways. | SD-030 |
| Fixed sizes | Statement slides (T11, T12): the text box must be 1400 × 980 at x 260, y 50, centred both ways. Session introduction (T39): the image must be 860 × 980 at x 1010, y 50. | SD-008, SD-009 |
| Agenda arrows | On the agenda (T08) and "What we learned in the last session" (T40): 5, 4 or 3 topic boxes at the right heights; exactly one straight arrow, level with the session card, going to the right topic (5 topics: topic 4; 4 topics: topic 3; 3 topics: topic 2); every other arrow branches off that line. | SD-011, SD-013, SD-181, SD-182 |

Each finding has a level:

- **Must fix**: the slide breaks a rule.
- **Check by hand**: the plugin could not tell (for example it could not find the image).
- **Note**: allowed, but worth knowing (for example "4 topics; 5 is the standard").

Everything else in the playbook still needs a person. More checks come in milestone 2.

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
    fonts.js  fixed-sizes.js  agenda-arrows.js
    index.js       list of checks + runChecks(slides, rules)
  plugin/        The Figma plugin.
    manifest.json
    main.js        Figma side: turns slides into snapshots, runs the checks, talks to the window
    ui.html        the plugin window
    code.js        GENERATED: checks + needed rules + main.js in one file. This is what Figma runs.
  test/          Tests that run without Figma.
  build.mjs      Builds plugin/code.js
```

- Checks take their numbers from `rules/rules.json`, not from the code. The build copies the rules the checks need into `code.js`. If a rule a check uses is superseded, the build stops and says so.
- After changing a check, `main.js` or a rule the checks use:

```bash
npm run build:linter
```

```bash
npm run test:linter
```

- Commit `linter/plugin/code.js` with your change, so the plugin can be installed without running anything.
- To add a check: add a file in `checks/`, list it in `checks/index.js` and in `build.mjs`, add tests.

## Known limits

- Not yet tried inside Figma on a real deck. Real decks may name layers differently from the templates; that is what milestone 3 is for.
- Frame-name prefixes are not checked: the naming is not established yet (decision of 2026-12-23).
- Checks that need the draft file (image order, demo placement, exact topic names) cannot be done from Figma alone. From milestone 2 the plugin will list them as "check by hand".
