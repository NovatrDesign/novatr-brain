# Playbook Linter

A Figma plugin that checks a session deck against the Novatr Brain rules and lists what is wrong, slide by slide. It only reads the file, unless you click a **Fix** button on a finding. A fix changes one layer, and Ctrl/Cmd + Z takes it back.

**Status (2026-12-24): Part B milestones 1 to 4 done, plus a second round of additions built while Vignesh was away.** 23 session deck checks, 4 Read asset checks, one-click fixes, "fix all of this kind", hiding, report download and a command-line checker. 176 automatic tests pass.

**Not yet done by a person:** the plugin window and the Fix buttons have never been used inside Figma. Try them on a copy of a deck first. The Read asset checks have run on one real asset only (the worked example in the Read Asset Design Guidelines).

## What it checks

| Check | What it looks for | Rules |
| --- | --- | --- |
| Slide template | The slide holds a library template, placed at 0, 0. | SD-161 |
| Fonts | Any text that uses a typeface other than Figtree or Catways. | SD-030 |
| Text colours, sizes and styles | Black text. White text on a light background. Text under 14 px (must fix) or under 16 px (check). Text without a "Slide/…" text style. Hand notes not yet in Catways. | SD-027, SD-177, SD-038, SD-034, SD-161 |
| Text overlap | Two texts on top of each other. Text that sits half on, half off a picture or shape. Text running off the slide. | SD-004, SD-161 |
| Fixed sizes (statement alignment and width) | Statement slides (T11, T12): text box 1400 × 980 at x 260, y 50, centred both ways. Session introduction (T39): image 860 × 980 at x 1010, y 50. | SD-008, SD-009 |
| Agenda arrows | On the agenda (T08) and "What we learned in the last session" (T40): 5, 4 or 3 topic boxes at the right heights; exactly one straight arrow, level with the session card, going to the right topic (5 topics: topic 4; 4: topic 3; 3: topic 2); every other arrow branches off that line. | SD-011, SD-013, SD-181, SD-182 |
| Topic box positions | On progress slides (T09) and the session summary (T35): topic boxes at the same heights as the agenda, starting at x 947; same number of topics as the agenda of the same deck. If the agenda itself is wrong, that is reported once, on the agenda. On T08 and T40: boxes start at x 1025. | SD-017, SD-182 |
| Session card colours | Each card is one of three states: current (accent pill and disc), completed (green), other (grey, card at 40%). On T07: version A all current; B one green, rest grey; C one current, rest grey. No mixing of two tracks' accents. | SD-016, SD-093, SD-025 |
| Image and screenshot borders | 3 px Gray 300 border, inside, corner smoothing 100%. Corner radius by the shorter side (24 / 16 / 8). Empty image placeholders. | SD-019, SD-048, SD-161 |
| Banned slides and lines | "Keep your mobile handy" and "Put all your questions in the chat box". House rules with more or fewer than three rules. A "Let's summarise what we learned" slide between topics. | SD-018, SD-021, SD-002 |

### Added on 2026-12-24

| Check | What it looks for | Rules |
| --- | --- | --- |
| Slide frame | "Clip content" turned off. A layout grid on the slide. A template code outside T01 to T46 / K01 to K05. | SD-042, SD-007 |
| Slide names and numbers | Two slides with the same number, missing numbers, one-digit numbers. The prefix (BIMA, ACP…) is not checked. | SD-171 |
| Shadows, blur and blend modes | Any shadow (except the company logo tile). Blur on anything but a glow ellipse. Blend modes other than COLOR, MULTIPLY, OVERLAY. | SD-051, SD-052, SD-053 |
| Strokes | A stroke on a shape that is not set to inside. | SD-049 |
| Text formatting | Underline or strikethrough. Letter spacing other than −1% or 0. Catways outside 32 to 60 px. | SD-035, SD-037, SD-032 |
| Text contrast | Text below 4.5:1 (body) or 3:1 (large text) against what is behind it. One note per slide. | SD-178 |
| Corner radius scale | A shape whose radius is not 8, 12, 16, 24 or 120 (32 is for Read assets). | SD-047 |
| Wordmark position | The NOVATR wordmark (layer "Logo") not at x 50, y 50. | SD-022 |
| Kickers | More than one kicker on a slide; a kicker on a dark slide; a kicker label that is not one of the six approved wordings. Looks for layers whose name starts with "Kicker". | SD-083, SD-085 |
| Library parts | House-rule discs not 232 × 232, LMS disc not 128 × 128, first disc not Success 500. On "Let's head to…" slides (T13): no timer chip, a chip that does not read "10 mins", a chip off the centre of the slide, a task line over 30 characters. A kicker that does not start at x 50. More than two hand-drawn marks, or any on a dark slide. | SD-066, SD-096, SD-082, SD-059 |
| Fixed positions and titles | House-rules discs off x 496 / 960 / 1424. Progress slide without one of its two fixed titles. Agenda without "What we'll learn today". | SD-089, SD-094, SD-168 |
| Picture fill mode | A picture set to Fit that is not a logo. | SD-148 |
| Order of slides in the deck | T01 to T04 out of order or after the agenda. T35, T34, T22, T21 out of order. Not exactly one break (T14). Only on a whole deck. | SD-135, SD-137, SD-138 |

These twelve ran once, read-only, on two real pages (192 slides) on 2026-12-24. They were quiet apart from three that were then toned down: contrast (the templates' own Gray 400 and kicker label colours sit below the target, so it is now one note per slide), "no T02 / T04 slide" (no longer reported) and number order (page order is no longer used, only the set of numbers). The toned-down versions are checked by automatic tests only.

### Read assets

Any frame about 2352 px wide and taller than 1500 px is checked as a Read asset.

| Check | What it looks for | Rules |
| --- | --- | --- |
| Canvas | Width other than 2352 (2322 is a note). Background not white. Not a vertical auto-layout. Taller than 20,000 px (check) or 25,000 px (must fix). Text inside the 100 px side margins. | RA-002, RA-005, RA-003 |
| Fonts, text colours and sizes | Fonts other than Figtree and Catways. Text colours that are not allowed. Text under 32 px. Text without a "Read/…" style (note). | RA-008, RA-009, RA-010, RA-007 |
| Corners, strokes and shadows | Radius off the scale (8, 16, 24, 32, 120). Strokes other than 3 or 5 px, or not inside. Shadows. Corner smoothing under 100%. | RA-016, RA-017, RA-018 |
| Framed images | A picture with a border or rounded corners that does not have the 3 px Gray 300 border and the radius for its size. Square pictures with no border are left alone (unframed by design). | RA-019 |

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

## One-click fixes

Some findings show a **Fix** button. One click changes one layer, then the plugin checks again so the list shows what is left.

| Finding | What the fix does |
| --- | --- |
| Picture with no border or the wrong border | Sets a 3 px Gray 300 border, inside |
| Picture with the wrong corner radius | Sets the radius for its size (24 / 16 / 8) and corner smoothing 100% |
| Picture with the wrong corner smoothing | Sets corner smoothing to 100% |
| Session card at the wrong opacity | Sets 40% for "other" sessions, 100% for current and completed |
| Black text | Makes the black part Gray 800 |
| Template nudged off 0, 0 | Moves it back to 0, 0 |

| A shape with a shadow | Removes the shadow |
| A shape whose stroke is not inside | Sets the stroke to inside |
| Underlined or struck-through text | Removes the underline or strikethrough |
| Slide frame with clip content off, or with a layout grid | Turns clip content on; removes the grid |

### Fix all of one kind

Choose **By problem** in the window. Each kind of problem then has a **Fix all N like this** button. The first click only arms it ("Click again to change N layers"); the second click does it. All the changes are one undo step.

### Hide a finding

**Hide** puts a finding out of sight when you have decided it is fine (for example a cut-out picture that needs no border). Hidden findings are remembered on your computer only. Nothing is written into the Figma file, and other people still see them. "Show hidden" and "Un-hide all" bring them back.

Good to know:

- Nothing is fixed without a click. "Fix all like this" needs two clicks.
- Every fix is one undo step: Ctrl/Cmd + Z takes it back.
- You need edit rights on the file. In a view-only file the fix fails and says so.
- The fix writes the colour value itself (for example `#D0D5DD`). It does not link the colour to the Gray 300 colour variable. If your decks must use variables everywhere, re-link after fixing, or tell us and the fix can be changed.
- There is no Fix button where a person has to decide: layout and positions, copy that is too long, fonts, text styles, a pill in the wrong colour, square corners (allowed for some pictures), banned lines, topic counts.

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

## The window

- **Must fix / Check / Notes** chips turn each level on and off. Notes are off at first.
- **Search** filters by slide name, rule number or words.
- **By slide / By problem** changes the grouping. "By problem" is the quick way through a big deck.
- **Download report (CSV)** saves every finding as a spreadsheet file.
- **Download snapshot** saves what the plugin read, so the same checks can run outside Figma (see below).

## Checking outside Figma

```bash
npm run lint:snapshot -- linter-snapshot.json
```

```bash
npm run lint:snapshot -- linter-snapshot.json --md report.md --csv report.csv
```

This runs the same checks on a snapshot file and prints a summary. `--strict` makes it fail when anything is "must fix". The file format is described in `linter/SNAPSHOT.md`, so another tool (for example the Learning Units Engine) can write a snapshot of a deck it has built and have it checked without opening Figma. Nothing in the LUE was changed for this.

## How it recognises slides and templates

- A slide is any frame of 1920 × 1080 on the page (also inside sections). Other frames are skipped and counted.
- The template is read from the name of the template component placed in the slide (for example "T08 · Today's agenda (4 topics)"), or from the frame name if it starts with a code such as `T08`.
- If no code is found, the slide shows "template not recognised" and template-specific checks are skipped. The agenda check still runs when the slide has layers named "Session Topics" and "Bracket".
- The agenda check finds topic boxes by the layer name **Session Topics** and arrows by layer names starting with **Bracket**, as in the Figma templates. If those layers were renamed, it says "check by hand".

### When a file's library is numbered differently from the playbook

Found on 2026-12-24: the ETABS and STAAD.Pro decks link to a template library that is one number ahead of the playbook from T19 on (its "T36 · Let's summarise the session" is T35 in the playbook). The plugin therefore goes by the template's **name**:

- A slide still linked to the library shows the full name. It is checked as the playbook template with that name, and a note says so.
- The first slide gets one "check by hand" item that lists every difference found, so the question reaches Learning Design.
- A copy that carries only a number ("Template · T36") cannot be told apart in such a file. From the first differing number on, its template-specific checks are skipped and a note says why. All other checks still run.

This logic is covered by automatic tests and was tried read-only on three real pages on 2026-12-24 (M01_LV01, M02_LV01, M02_LV02; 495 slides):

- 33 linked slides were recognised by name and checked as the playbook's template (for example the library's T36 as T35).
- 252 copies named only by number (mostly "Template · T27", "T28", "T39") were marked "cannot tell". Before this change they were checked against the playbook template with the same number, which may be the wrong one.
- The other slides were unaffected.

**Decided 2026-12-24 (Vignesh): the playbook's numbering is the current one.** The library in that file carries older numbers. Looking at the layers showed that the number-only copies use the older numbers too. Four of them could be matched with certainty and are now checked as the right playbook template: "Template · T20" (playbook T19), "T27" (T26), "T36" (T35) and "T40" (T39). Three could not be matched and stay "cannot tell": "Template · T24", "T28" and "T39". Vignesh said on 2026-12-24 to leave these unmatched, so their template-specific checks stay off. The list is in `playbooks/session-decks/other-numbering.json`.

"Cannot tell" applies from T19 on, the first number at which that older library differs, and only in files that show at least one differently numbered template.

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
    main.js        Figma side: turns slides and Read assets into snapshots, runs the checks, applies fixes when asked, talks to the window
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
- A check may attach a fix to a finding with `withFix(...)` (see `checks/helpers.js`). The fix is plain data; `applyFix` in `plugin/main.js` is the only code that changes the file.
- To add a check: add a file in `checks/`, list it in `checks/index.js`, add tests. A check has `run(slide, rules, colours)` and, if it needs the whole deck, `runDeck(slides, rules, colours)`.

## Review of the "must fix" findings (2026-12-24, latest numbers)

Full result: `handoffs/WEEKEND-LINTER-REVIEW.md`. The full run with all 23 checks gave 1,249 "must fix", 941 "check" and 2,096 notes. Looking at examples showed four causes of false alarms or repeats, now fixed and tested:

- Decks side by side on a page were read as one, row by row.
- Progress slides (SD-017) were compared with the template instead of their own deck's agenda, so one wrong agenda was reported on every progress slide.
- One wrong agenda arrow (SD-013) was reported twice.
- A fourth house rule (SD-018) was reported twice.

Corrected totals: **1,101 "must fix" and 933 "check"**. These are calculated by replaying the changed checks on the saved results, not from a second live run. The sections below keep the older numbers as a record.

## What the run on the real decks showed (2026-12-23, older; see the 2026-12-24 re-run below)

Run read-only on "M01_LV01 · ETABS" (58 slides) and "M02_LV01 · STAAD Pro" (202 slides, two decks on one page) in the file "Structural Analysis with ETABS & STAAD.Pro".

False alarms found and fixed:

| What the plugin got wrong | Why | Fix |
| --- | --- | --- |
| Almost every slide showed "template not recognised" | Slides hold a copy named "Template · T08" that is no longer linked to the library | The copy's name is now read. The window says how many slides use unlinked copies. |
| Every statement slide failed | The real text box is only as tall as its text and sits in the middle; it looks the same as the template | A hugging box whose middle is within 12 px of the slide's middle passes |
| Every agenda and progress slide failed by 2.5 to 3.5 px | Topic boxes are 94 px tall on the same middle line, or the whole column sits a few px lower | Boxes are compared by their middle; a shift of up to 4 px is fine if all boxes move together |
| 130 "no text style" warnings buried everything else | Most text in these decks has no text style | Now one note per slide, not a warning per layer |
| Slides numbered T39, T40, T35 were checked as the wrong layout | These decks number some templates differently from the playbook | Those checks now run only when the slide has that layout's parts |
| Two labels inside a timer chip "overlap" | They are the chip's own design | Text inside the same small library component is not compared |
| A deck's closing summary counted as "between topics" | The page holds two decks | Checks that compare slides now run per deck (a new deck starts at T01 or when the frame name changes) |

Also fixed: in the built plugin two checks shared a setting name, so one used the other's tolerance. The build now refuses duplicate names.

What it still reports on those pages, and looks real:

- "Keep your mobile handy", four house rules, and "Put all your questions in the chat box" (2 slides each).
- An agenda with 7 topics, and its 7 progress slides.
- A "Let's summarise what we learned" slide between topics (5 slides).
- Session cards with a Gray 500 pill instead of Gray 400.
- One older agenda copy where every topic has its own arrow from the session card (the old design).
- Pictures with corner radius 32 where the rule says 24 or 16 (about 75). Confirmed real on 2026-12-23: 32 is the old rule.
- Pictures with no border (about 65). Answered 2026-12-23: photos need the border too, except a picture with a white background and a cut-out main element. The plugin cannot see that, so a picture with no border is a "check" item with a Fix button.
- Statement text boxes that are narrower than 1400 and sit about 55 px below the middle (18 slides, older template copies).

### The other six pages (2026-12-23)

Run read-only on M01_LV02, LV03, LV04 and M02_LV02, LV03, LV04: 1,052 slides, no check crashed. This run included every fix made after the first two pages.

| Page | Slides | Must fix | Check | Have a Fix button |
| --- | --- | --- | --- | --- |
| M01_LV02 | 187 | 186 | 27 | 77 |
| M01_LV03 | 134 | 89 | 26 | 51 |
| M01_LV04 | 160 | 153 | 32 | 100 |
| M02_LV02 | 235 | 264 | 138 | 221 |
| M02_LV03 | 157 | 215 | 23 | 162 |
| M02_LV04 | 179 | 245 | 30 | 193 |

One more false alarm found and fixed: on M02_LV02, 98 "text runs off the slide" warnings on 8 slides were text that a frame cuts off completely, so nobody sees it. Such text is now left alone. The "Check" number for M02_LV02 above includes those 98. This last fix is checked by an automatic test only.

The same patterns repeat on every page:

- Picture corner radius 32 (527 pictures) and pictures with no border (258). Both have a Fix button.
- Every page holds a BIMC deck built on older template copies (confirmed 2026-12-23: these are old decks, so the findings are real): statement text narrower than 1400 and below the middle (89 slides), an agenda where every topic has its own arrow from the session card, 4-topic progress slides whose boxes start at the top row instead of the second row, and a current session card with a grey play disc.
- "Keep your mobile handy" with four house rules, "Put all your questions in the chat box" and a "Let's summarise what we learned" slide between topics, in every BIMC deck.
- Progress slides with 6 or 2 topic boxes on two pages.
- Gray 700 (#344054) text on 5 slides, which SD-027 lists as not allowed.

Not sure yet: on each page 5 to 10 slides warn that the text "Value" partly overlaps "Rectangle 5". This is the title on the small session cards of the last session pointer slide, which crosses a tinted corner shape. It may be the template's own design.

## Full re-run on all eight session pages (2026-12-24)

Run read-only with every check as shipped (22 deck checks, templates matched by name). Nothing in Figma was changed. No check crashed. The numbers are higher than on 2026-12-23 mainly because twelve checks were added since.

| Page | Slides | Must fix | Check | Notes | One-click fixes | Template "cannot tell" |
| --- | --- | --- | --- | --- | --- | --- |
| M01_LV01 | 58 | 14 | 50 | 86 | 28 | 16 |
| M01_LV02 | 187 | 223 | 73 | 288 | 77 | 49 |
| M01_LV03 | 134 | 94 | 45 | 202 | 51 | 44 |
| M01_LV04 | 160 | 154 | 70 | 257 | 100 | 63 |
| M02_LV01 | 202 | 136 | 96 | 313 | 134 | 71 |
| M02_LV02 | 235 | 210 | 225 | 391 | 235 | 72 |
| M02_LV03 | 157 | 172 | 125 | 260 | 189 | 44 |
| M02_LV04 | 179 | 246 | 183 | 299 | 251 | 64 |
| **All** | **1,312** | **1,249** | **867** | **2,096** | **1,065** | **423** |

333 slides were checked under the playbook's template number instead of the older number in their name.

The biggest groups, across all pages:

- **Image corner radius 32** (SD-048): about 600 images on about 415 slides. 32 was retired; the radius now follows the image size. Has a Fix button.
- **Images with no border** (SD-019): about 320 images. "Check", because a white-background cut-out needs none. Has a Fix button.
- **Strokes set to outside or centre** (SD-049): about 120 shapes, mostly "Step box" rows on a few slides. Has a Fix button.
- **Corner radius off the scale** (SD-047): about 150 shapes on about 20 slides (values such as 4, 13.2 and 20).
- **Statement text box** (SD-008): 107 statement slides where the text box is not the fixed 1400 × 980 box. See the note below the list.
- **Agenda arrows and topic rows** (SD-011, SD-013, SD-017, SD-182): mostly in the BIMC decks, which are old decks (decision of 2026-12-23).
- **"Value" over "Rectangle 5"** (SD-004): on the last session pointer cards on every page. Still not settled whether this is the template's own design.
- **Pictures set to Fit** (SD-148): about 60.
- **Retired lines** (SD-002, SD-018): "Let's summarise what we learned" between topics and "Keep your mobile handy", in the BIMC decks.

**The statement text box group, looked at on 2026-12-24.** It is not a false alarm, but most of it cannot be seen on the slide:

- 46 statement slides (copies in the ACP decks) have the box exactly as the rule says: 1400 × 980 at x 260, y 50, centred both ways. They pass.
- Every statement slide still linked to the older library has a text box that shrinks to fit its text (for example 341 × 120 for "Recap"). So the older library's own T11 and T12 do not follow SD-008. The text still sits in the middle of the slide, so it looks right.
- About 25 slides have a box wider than the 1400 px maximum (1458 to 1848 px wide). On those the text can run wider than the rule allows.
- 7 slides have the text visibly off the middle (its middle is at y 593 or y 643 instead of 540). Six of them are the retired "Put all your questions in the chat box" slide.

Decided 2026-12-24 (Vignesh): a box of the wrong size whose text still looks centred and is no wider than 1400 px is now "check". Too wide or off the middle stays "must fix".

The changed check was then run again, read-only, on all eight pages: of 107 statement findings, 53 are now "check" and 54 stay "must fix". The 54 are boxes wider than 1400 px (up to 2107 px, wider than the slide), two-line statements whose text sits about 70 px below the middle, and the retired "Put all your questions in the chat box" slide. Nearly all are in the BIMC decks. The table above has been adjusted for this (53 moved from "must fix" to "check"); the other checks were not run again for it.

Not looked at one by one: these are counts by kind. Only a person opening the plugin on a page sees each finding.

### The "library parts" check on the real decks (2026-12-24)

Added after the full re-run, and run read-only on all eight pages (1,312 slides, 43 "Let's head to…" slides). It found 20 items, all "check": 18 timer chips about 9 px off the centre of the slide (17 in the BIMC decks, 1 in ACP), one task line of 31 characters, and one "Let's head to…" slide with no timer chip. No house-rule disc, kicker or hand-drawn finding. This run used a simplified reading of the timer chip's text, so chips reading "15 mins" or "20 mins" (seen in the BIMC decks) were not counted here; the plugin itself reads them.

## Known limits

- The checks have run on real slides, but the plugin window has not been opened in Figma by a person yet.
- The Read asset checks ran read-only on one real asset on 2026-12-24: the worked example "Quick Notes - Colour Theory" in the Read Asset Design Guidelines. It came back clean except for four shapes ("Back paper", "Front paper") with corner smoothing 0% where RA-018 says 100%. They have not run on the Learning Design Repo's older assets; expect more findings and some false alarms there.
- The kicker check and the wordmark check go by layer names. Confirmed on two real pages on 2026-12-24: the wordmark layer is "Logo" (128 × 22 at 50, 50 on 244 slides) and kickers are instances named "Kicker".
- "Fix all like this" has only run in tests.
- Template numbers: see "When a file's library is numbered differently from the playbook" above. Until Learning Design confirms which numbering is current, copies named only by number from T19 on are not checked against a template in such files.
- The checks find things by layer name, as in the Figma templates: "Session Topics", "Bracket…", "Session Card", "Label Pill", "Play Disc", "Statement", "Image Placeholder", "Rule disc…". Where a layer was renamed, the plugin says "check by hand" rather than guessing.
- Slide order is read from the canvas, one deck at a time: a wide empty gap (more than two slide widths) starts a new deck; inside a deck, top row first, left to right. Decks placed closer together than that can still be mixed. This matters for the checks that compare slides.
- Image borders: round pictures (mentor photos), edge-to-edge pictures and pictures inside a rounded, clipping card are skipped. The plugin cannot tell a photo from a screenshot, so every other picture is held to the screenshot rule (SD-019).
- Session cards: only the pill, the disc and the card opacity are checked, not the small play icon.
- Text overlap looks at where the letters really are, not at the text box, and ignores overlaps under 8 px.
- Not checked yet: raw colours versus colour variables. See `linter/COVERAGE.md` for every rule without a check.
- House-rule disc colours: only the first disc (Success 500) is checked. The Brain has no hex for Warning 500, Blue 500 or Error 500 (they are `null` in `brand/learning-content/tokens.json` because the playbook page read does not give them), so discs 2 and 3 and the LMS disc colour are not checked.
- Kicker wording (SD-085): any kicker label other than the six approved ones is reported as "check" (Vignesh, 2026-12-24: the list is complete). In decks built on the older library this flags kickers that read "Recap", "Quiz instructions" and "Meet your mentor!". The mentor slide's "Meet your mentor!" kicker stays flagged on purpose (Vignesh, 2026-12-24). Covered by tests; not run on the real decks.
- Frame-name prefixes are not checked: the naming is not established yet (decision of 2026-12-23).
