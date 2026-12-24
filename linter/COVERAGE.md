# Which rules the Playbook Linter checks

Written by `npm run coverage`. Do not edit by hand.

Only rules marked "automatic" (a tool could check them) are listed. Rules that need a person or the draft file are not.
A rule can be listed as checked when the linter covers only part of it; `linter/README.md` says exactly what each check looks for.

| Area | Automatic rules | With a check | Not yet |
| --- | --- | --- | --- |
| Session decks | 95 | 49 | 46 |
| Read assets | 18 | 11 | 7 |
| Imagery | 5 | 0 | 5 |
| Video | 7 | 0 | 7 |
| Motion | 1 | 0 | 1 |
| Novatr for Work | 5 | 0 | 5 |

## Session decks

49 of 95 automatic rules have a check.

| Rule | Checked by | What the rule says |
| --- | --- | --- |
| SD-002 | Banned slides and lines | No "Let's summarise what we learned" slides between topics. |
| SD-004 | Text overlap | No text overlapping shapes. |
| SD-007 | Slide frame | Session templates are coded T01 to T46. Expressive layouts are coded K01 to K05. |
| SD-008 | Fixed sizes | Statement slides (T11 dark, T12 light): the text box is fixed at 1400 × 980 at x 260, y 50, aligned centre horizontally and middle vertically. Long… |
| SD-009 | Fixed sizes | The session introduction (T39) hero image is always 860 × 980, at x 1010, y 50. |
| SD-011 | Agenda arrows, Topic box positions | On the agenda slide (T08), the topic row level with the session card (y 664) always gets one straight arrow. 5 topics: row 4 is straight (three abo… |
| SD-013 | Agenda arrows | Agenda arrows are dashed lines with arrowheads: 3 px, dash 12-10, Gray 300, radius 24 at the elbows. Every branch starts on the straight line. |
| SD-014 | not yet | Agenda topic boxes (Session Topics, Default state) use the light track-colour tint: accent 100. |
| SD-016 | Session card colours | Session cards have three colour states. Current: accent (purple in ARCHI). Completed: Success green. Other sessions: grey, with the whole card at 4… |
| SD-017 | Topic box positions | On progress slides (T09) and the session summary (T35), topic boxes sit at the same heights as the boxes on the agenda (T08), so the slides line up… |
| SD-018 | Banned slides and lines | House rules (T03) has no "Keep your mobile handy" rule. Exactly three rules. |
| SD-019 | Image and screenshot borders | Images and screenshots have a 3 px Gray 300 stroke, inside, with corner smoothing 100%. |
| SD-021 | Banned slides and lines | Starter slides do not include "Put all your questions in the chat box". |
| SD-022 | Wordmark position | The NOVATR wordmark sits top-left at x 50, y 50 on every slide, including dark ones. |
| SD-024 | not yet | One colour system, three track themes. ARCHI and all combined or common decks: accent Purple, secondary Blue. MEP: accent Rose, secondary Orange da… |
| SD-025 | Session card colours | Every track-coloured property is bound to a Track variable (accent/25–950, secondary/25–950). No raw hex on slides. Never mix two tracks' accents. |
| SD-026 | not yet | Neutrals (Gray) and system colours (Success, Warning, Error, Blue, Green) never change with the track. They are bound to primitives, not to accent. |
| SD-027 | Text colours, sizes and styles | Text colour: Gray 800 for titles and body, Gray 600 for secondary text, white on dark slides. Never pure black. |
| SD-030 | Fonts | Two typefaces only: Figtree for every slide text, and Catways (handwritten) for informal callouts only. Never a third typeface. Never Catways for t… |
| SD-032 | Text formatting | Catways: 32–60 px, accent 500 or 400 (Gray 800 on sticky notes), line height 115%, tracking 0. Used for image captions, "You are here!", Food for T… |
| SD-033 | not yet | If Catways is not installed (or in Google Slides), use Figtree Medium Italic and name the layer "Hand note (set font: Catways Regular)". |
| SD-034 | Text colours, sizes and styles | Slide text uses the slide type scale (text styles named Slide/…). |
| SD-035 | Text formatting | Emphasis only by weight (Medium → SemiBold or Bold) and colour (accent 500/600, or the kicker colour). No underline, no strikethrough, no text shad… |
| SD-037 | Text formatting | Tracking: −1% for headings and body; 0 for labels, pills, numbers and Catways. |
| SD-038 | Text colours, sizes and styles | Minimum text sizes: 24 px body, 16 px footnotes and sources, 14 px absolute minimum. 32 px is the target for anything learners must read. |
| SD-040 | not yet | Lists use real list formatting (bullets), list spacing 16, with lead-in words in Bold accent followed by Medium body. |
| SD-042 | Slide frame | Slides are 1920 × 1080, clip content on, no layout grid. Outer margin 50 px: content sits between x 50 and x 1870, y 50 and y 1030. |
| SD-043 | not yet | Two-column split: text x 50–959 (left column ≤ 909 wide), image x 1009–1870 (861 × 980 at 1009, 50), gutter 50. |
| SD-044 | not yet | Content titles are 56 or 64, centred at y 110 on the centre axis (x 960); subtitle 40 Medium at y 192. |
| SD-045 | not yet | Walkthrough slides: topic kicker 28 at y 72, step title 56 at y 107, content from y 212 (title band y 72–169). |
| SD-046 | not yet | Agenda grid: left column at x 142; topic rows at x 947 (with icon) or x 1025 (title only). |
| SD-047 | Corner radius scale | Corner radius scale: 120 for pills, discs and badges; 24 for topic rows, step pills and connector elbows; 16 for cards, tiles and tree boxes; 12 fo… |
| SD-048 | Image and screenshot borders | Image and screenshot corner radius goes by the shorter side: 800 px or more → 24; 300–799 px → 16; under 300 px → 8. Corner smoothing 100%. Radius … |
| SD-049 | Strokes | Strokes are always inside. Cards: accent 300, 3 px. Highlight boxes: accent 500, 4 px. |
| SD-050 | not yet | Dashed lines: connectors 3 px, dash 12-10, radius 24 at elbows (Gray 300 on agenda, accent 300 in diagrams). Concept tiles 2 px, dash 8-4. Step rai… |
| SD-051 | Shadows, blur and blend modes | No shadows, except the mentor's company-logo tile (offset 0/1.8, blur 3.5, black 25%). |
| SD-052 | Shadows, blur and blend modes | Blur is used only on the dark-slide glow ellipses (layer blur 456; 550 on Any Questions). |
| SD-053 | Shadows, blur and blend modes | Blend modes in use: COLOR (accent or Gray 100 tint over images), MULTIPLY (image under a tint), OVERLAY (noise). |
| SD-054 | Kickers, Library parts (discs, timer chip, kicker, hand-drawn marks) | Three background types. Plain white: default for every teaching slide. Light soft: mentor (T04), light statements (T12), topic summary (T20), feedb… |
| SD-055 | not yet | Dark slides mark transitions (a new part, a change of activity). Teaching always happens on white. Never put body copy, screenshots, diagrams or bu… |
| SD-059 | Library parts (discs, timer chip, kicker, hand-drawn marks) | Hand-drawn marks are accents, not structure: never more than two per slide, never on dark slides. |
| SD-060 | not yet | Always insert an instance of a library component; never redraw one by hand. Never detach instances: override text, fills and visibility only. |
| SD-061 | not yet | Label Pill: Studio = Success 500; current session = accent 500; other sessions = Gray 400. Height 44, padding 12/24, gap 12, radius 120; marker 20×… |
| SD-062 | not yet | Number Badge: accent 100 fill, accent 300 inside stroke (2 px S/M, 3 px L), number SemiBold accent 500. Diameters 38 / 50 / 66 for S / M / L. Leade… |
| SD-063 | not yet | Step Pill: Active = accent 100 fill + accent 600 text. Not yet reached = Gray 100 + Gray 400 text. Fixed width (223 in a left rail, or the width of… |
| SD-064 | not yet | Timer Chip: accent 950 fill, radius 16, padding 20/36, gap 12; stopwatch 32 + 40 SemiBold accent 300. Centred above the Revit title. |
| SD-065 | not yet | CTA Button: Welcome-slide button: accent 700, radius 12, padding 20/32, gap 10; play 32 + 40 SemiBold accent 100. |
| SD-066 | Library parts (discs, timer chip, kicker, hand-drawn marks) | Icon Disc: House-rules disc 232×232 (padding 56, icon 120 white). Fills in order: Success 500, Warning 500, Blue 500, Purple 500; fixed, not track … |
| SD-067 | Image and screenshot borders | Image Placeholder: Stand-in for any raster. Fill it with the real image (CROP or FILL) and remove the dashed stroke. Never ship a slide with a plac… |
| SD-068 | not yet | Screenshot Frame: IMAGE fill (CROP), Gray 300 3 px inside stroke, corner smoothing 100%, radius by the shorter side (24 / 16 / 8). |
| SD-069 | not yet | Highlight Box: Place exactly over the UI element on a screenshot. Two layers: accent 500 fill with blend COLOR + accent 500 4 px inside stroke. Rad… |
| SD-070 | not yet | Callout Label: accent 200, radius 16, padding 20/32, 36 Medium Gray 800. Connector: elbow, accent 400, 4 px, dash 8-4, radius 16. MEP variant uses … |
| SD-071 | not yet | Session Topics: Agenda row with four states: Default, Current, Upcoming, Completed. Title pill 845 wide, padding 24/32, radius 24, stroke 4 inside,… |
| SD-072 | not yet | Session Card: 366×214: Box 366×192 at y 22 (Gray 50, radius 16, padding 54/24/24/24) + label pill at (24,0) + 116×115 play disc inside the Box with… |
| SD-073 | not yet | Module Card: 634×202 (Gray 50, radius 16, padding 24, gap 12): 24 SemiBold UPPER Gray 400 heading + 32 SemiBold Gray 800 value. Success 100 disc wi… |
| SD-074 | not yet | Tree Box: Root accent 500 + 48 SemiBold white; child accent 400 + 40 SemiBold white; leaf accent 100 + 24 SemiBold accent 500. Not-yet-revealed = G… |
| SD-075 | not yet | Summary Card: 535 wide × 228 (row 1) or 286 (row 2); Gray 100, stroke accent 300 3 px, radius 16. Badge L straddles the top edge. Title 40 Bold acc… |
| SD-076 | not yet | Concept Tile: 279×279 tiles in a 3×3 grid at x 471/822/1171, y 72/411/751. Outer tiles: dashed accent 500 2 px (dash 8-4), radius 16, caption 20 Se… |
| SD-077 | not yet | Definition Chip and Definition Card: Chip 633×98 at (108,270): white, accent 500 stroke 4, radius 16, 48 Bold accent 500 UPPER. Card 660×400 at (95… |
| SD-078 | not yet | Match Bar: Left bars 840×100 (accent 500) at x 218 with A–E discs; right bars 394×100 (Blue 500) at x 1308 with 1–5 discs. Pitch ≈128 from y 244. 4… |
| SD-079 | not yet | Phase Pill: 250×134, radius 120, 26 SemiBold white, centred; 270 pitch. Past phases warm tints (Warning 200→400), current = accent 500, future = Gr… |
| SD-080 | not yet | Side Tab: Tabs 453×150 at x 50, y 249 + 187·n, radius 16. Active: accent 500 + accent 400 stroke 3 + white text. Inactive: Gray 50 + Gray 100 strok… |
| SD-081 | not yet | Mentor set: Speech Bubble 332×217 at (761,245): accent 200 fill, accent 400 stroke 2, radius 16, 45 SemiBold accent 700. Name Card 485×119 at (1358… |
| SD-082 | Library parts (discs, timer chip, kicker, hand-drawn marks) | Kicker placement: at x 50, first thing below the wordmark. Tile 80×80 (radius 12, icon 56) at y 212; label 32 SemiBold UPPER at y 312; divider 4 px… |
| SD-083 | Kickers | One kicker per slide. Never stack two kickers. Never use a kicker on a dark slide. |
| SD-084 | not yet | Twelve kicker types, each with a fixed colour family. |
| SD-085 | not yet | Kicker label text is fixed per type; do not edit it. Approved wording: "Let's recall!", "Let's think", "Let's discuss!", "Do you remember?", "Note … |
| SD-086 | not yet | Corner kickers sit top-right: tile at (1790,136), label right-aligned ending at x 1870, y 236, no divider. Note down (Blue 700) = learners should c… |
| SD-089 | Fixed positions and titles | T03 House rules: Icon disc colours are fixed (Success, Warning, Blue), never track coloured. Exactly three rules, centred on x 496 / 960 / 1424; ca… |
| SD-093 | Session card colours | T07 Module sessions (A · B · C): Three versions. A · All sessions: every session card in the current (purple) state, no pointer. B · Last session: … |
| SD-094 | Fixed positions and titles | T09 Agenda progress: Repeat before every topic and update the row states each time: completed = Success green with check, current = accent, upcomin… |
| SD-096 | Library parts (discs, timer chip, kicker, hand-drawn marks) | T13 Let’s head to Revit: Timer chip always on, reads "10 mins", centred above the title. "Let's head to Revit" (or the course software) 64 Bold, ce… |
| SD-123 | not yet | T40 What we learned in the last session: Sessions 2+ only. Same grid as the agenda; session card and topic rows green (completed). Dashed brackets … |
| SD-135 | Order of slides in the deck | Opening sequence, in this order: T01 Waiting → T02 Welcome → T03 House rules → T04 Meet your mentor → (T05 Mentor projects, module session 1 only) … |
| SD-136 | not yet | Teaching loop, repeated for each topic: T09 agenda progress → T11 section statement → teaching slides (T15–T19, T23–T38) with kicker moments betwee… |
| SD-137 | Order of slides in the deck | Closing sequence: T35 Let's summarise the session → T34 Quiz instructions → LMS quiz → T22 Feedback please! → T21 Any questions? + breakout timer. … |
| SD-138 | Order of slides in the deck | Exactly one break (T14) per session, at the topic boundary nearest the halfway point. |
| SD-139 | not yet | Every reveal step is its own slide; there is no limit on the number of steps. Not-yet-revealed content stays visible as Gray 400 at 20% (or 30–40% … |
| SD-140 | not yet | Session variants. T05 Mentor projects: module session 1 and first session of a studio only. T06: if needed; yes in the first session of a studio. T… |
| SD-147 | not yet | Inactive or not-yet-reached steps on screenshots are shown greyed (Gray 100 COLOR-blend layer) or at 30–40% opacity: never hidden. |
| SD-148 | Picture fill mode | Image scale mode: CROP; FILL for full-bleed; FIT only for logos. |
| SD-153 | not yet | To theme a deck: set the Track variable mode (ARCHI, MEP or CIVIL) on the whole section, and swap the Background / Dark variant on dark slides to t… |
| SD-155 | not yet | Build decks from templates only: plan the deck as a list of template codes in lesson-flow order, instantiate templates from the 🧩 Slide Templates … |
| SD-156 | not yet | A built slide is a 1920 × 1080 frame (clip on) holding one template instance at 0,0, never detached, plus optional overlays (corner kicker, extra c… |
| SD-161 | Slide template, Text colours, sizes and styles, Text overlap, Image and screenshot borders | The playbook defines a deck linter with these checks and levels. |
| SD-164 | not yet | Icons come only from Untitled UI Icons PRO, line style. Never mix in another icon set, emoji or clip-art. Sizes 24 / 32 / 48 / 56 / 64 / 120. Strok… |
| SD-165 | not yet | System icons have fixed roles and are not repurposed. |
| SD-166 | not yet | Content icons approved for topic visuals. |
| SD-168 | Fixed positions and titles | Fixed wording patterns for recurring moments. |
| SD-171 | Slide names and numbers | Slide frames are named <PREFIX>_M<mm>_LV<ll>_<nn>: two digits, sequential, no gaps. Prefixes: BIMA = Architecture, BIMM = MEP, BIMC = Civil, BIM = … |
| SD-172 | not yet | One Figma page per module, named <TRACK> - M<mm> - PPT Assets. One section per session, named LV<ll> (two digits; never LV1 or "Section 1"). Slides… |
| SD-177 | Text colours, sizes and styles | No white text on light tints (accent 50–200, Gray 50–200) or on any light background. |
| SD-178 | Text contrast | Contrast targets (WCAG 2): 4.5:1 for body text; 3:1 for large text (≥ 24 px bold or ≥ 32 px regular: kickers, pills, titles). |
| SD-181 | Agenda arrows | A session has five topics. The agenda slide (T08) also has 4-topic and 3-topic versions because some older sessions have 3 or 4 topics. Use the ver… |
| SD-182 | Agenda arrows, Topic box positions | The last session recap slide (T40) uses the same grid as the agenda and adapts to the number of topics in the last session. The row level with the … |

## Read assets

11 of 18 automatic rules have a check.

| Rule | Checked by | What the rule says |
| --- | --- | --- |
| RA-002 | Read asset: canvas | Canvas: 2352 px wide for every new asset (existing 2322-wide assets stay as they are). Never resize the width. One tall frame, vertical auto-layout… |
| RA-003 | Read asset: canvas | Margins are 100 px left, right, top and bottom; content width 2152 (x 100 → 2252). 120 px between blocks; 40 px inside a block between head, defini… |
| RA-004 | not yet | Header: title at y 100 (135 Bold, centred on x 1176); subtitle at y 263; first block at y 453. Ending: Sources pill centred, 100 px from the bottom… |
| RA-005 | Read asset: canvas | Height is set by content. Aim for under 20,000 px; split anything over 25,000 px into parts (Part 1, Part 2…). |
| RA-007 | Read asset: fonts, text colours and sizes | Read assets use the Read type scale (text styles named Read/…). Line height 125% (105% for the title). |
| RA-008 | Read asset: fonts, text colours and sizes | Fonts: Figtree for everything; Catways only for hand notes and sticky notes (48–60). Never Sweet Biscuit, Clash Grotesk, Manrope, Inter, Poppins or… |
| RA-009 | Read asset: fonts, text colours and sizes | Text colour: titles, questions and emphasis Gray 800; body Gray 600; definitions in the section colour (accent 600). Never pure black (#000000), ne… |
| RA-010 | Read asset: fonts, text colours and sizes | Text size: body 48 Regular everywhere; captions 40; nothing below 32. Short assets (Module overview, Module summary) may use 56. |
| RA-014 | not yet | Read assets use their own "Read Track" colour set with five tracks. ARCHI: accent Purple, secondary Blue. MEP: accent Rose, secondary Orange dark. … |
| RA-016 | Read asset: corners, strokes and shadows | Radius scale: 120 for pills, discs and badges; 32 for large panels, banners and Food for Thought paper; 24 for cards and images with a short side ≥… |
| RA-017 | Read asset: corners, strokes and shadows | Strokes are always inside, and only 3 px or 5 px. Images and screenshots: Gray 300 3 px. Cards: accent 300 or Gray 300, 3 px. Banners: accent 400 3… |
| RA-018 | Read asset: corners, strokes and shadows | Corner smoothing is 100% on every image, card, panel and banner. No shadows anywhere: never drop shadows on images, cards or text. Blend modes: COL… |
| RA-019 | Read asset: framed images | Framed images: Gray 300 3 px inside stroke, 100% smoothing, radius by the shorter side (≥ 800 → 24; 300–799 → 16; under 300 → 8). Same rule as sess… |
| RA-021 | not yet | Cards and panels. Accent card: white, accent 300 3 px, radius 24, padding 40. Neutral card: Gray 50, Gray 300 3 px, radius 24. Tint panel: accent 5… |
| RA-022 | not yet | Icons come only from the Read icon set (plus the session-deck set on Playbook P135 where needed), at 48 or 64 (stroke 3.5 / 5). Colour: accent 600 … |
| RA-023 | not yet | B2B Digital Training keeps its own client-facing style and is not themed by Read Track. Colours: primary purple #6016b3, deep purple #5a15a8, purpl… |
| RA-033 | not yet | To start an asset: duplicate the template from the 🧩 Page templates page (or insert it from the library), rename it, set the Read Track mode on th… |
| RA-037 | not yet | Asset name: PREFIX_Mnn_Tnn_TYPEn_Title. PREFIX = BIMA / BIMM / BIMC / CAR / PSO. TYPE = PSC (concept or numbered), BSC (software), MO (module overv… |

## Imagery

0 of 5 automatic rules have a check.

| Rule | Checked by | What the rule says |
| --- | --- | --- |
| IM-008 | not yet | Slide image slots. Generate or export at the slot's ratio and at 2× the slot size (a 7:8 card → 1722 × 1960). Never stretch; crop only (CROP scale … |
| IM-009 | not yet | Border means "it is a screenshot": screenshots get Gray 300, 3 px, inside. Photos, renders, cut-outs and illustrations get no border. |
| IM-010 | not yet | Image treatment on slides: no drop shadows (the company-logo tile is the only exception), no rotation, no polaroid frames, no gradients over images… |
| IM-012 | not yet | Image states. Accent tint (accent 500, blend COLOR) is standard on generated and photographic concept images; never on screenshots, mentor or proje… |
| IM-016 | not yet | Dark slides carry no photos: section statements, Revit cues, breaks and Q&A (T11, T13, T14, T21) show only the illustration set, never photos, scre… |

## Video

0 of 7 automatic rules have a check.

| Rule | Checked by | What the rule says |
| --- | --- | --- |
| VD-001 | not yet | Acceptable aspect ratios: 16:9, 1:1 and 9:16. Resolutions for 16:9: 1920 × 1080 (minimum), 2560 × 1440, 3840 × 2160. For 9:16: 1080 × 1920, 1440 × … |
| VD-002 | not yet | All videos are ideally recorded, edited and animated at 60 fps. All animation projects are executed at 60 fps. If footage exists only at a lower fr… |
| VD-003 | not yet | Video codec H.264. Format .mp4 only; .mov only when an alpha channel is needed. Encoding: Variable Bitrate (VBR), 1 pass; target bitrate between 2 … |
| VD-004 | not yet | Standard export preset. Video: H.264, 1920 × 1080, 60 fps, progressive, VBR 1 pass, target 12 Mbps. Audio: AAC, 320 kbps, 48 kHz, stereo. |
| VD-007 | not yet | File naming. Raw files: YYYYMMDD_word_word_word_### with the FILMING date. Edited files: YYYYMMDD_title of video_version### with the DEADLINE/RELEA… |
| VD-014 | not yet | Subtitles (horizontal and square videos): General Sans Semibold, size 50, bottom-middle zone, white fill, shadow 50% opacity, 135°, 5 px distance, … |
| VD-022 | not yet | Thumbnails. Course videos: 1920 × 1080, font 60–120 px. Instagram reel / YouTube shorts: 1080 × 1920, font 45–150 px. YouTube videos: 1280 × 720, f… |

## Motion

0 of 1 automatic rules have a check.

| Rule | Checked by | What the rule says |
| --- | --- | --- |
| MO-001 | not yet | YouTube delivery is 4K at 25 fps. |

## Novatr for Work

0 of 5 automatic rules have a check.

| Rule | Checked by | What the rule says |
| --- | --- | --- |
| NFW-001 | not yet | Use only two fonts: Figtree, and Marjorie as the italic accent. |
| NFW-002 | not yet | Figtree letter spacing is between −2% and −4%. |
| NFW-003 | not yet | Use the Mist blue palette. Do not use the Gold scale. |
| NFW-004 | not yet | Grid: 12 columns, 16 px gutters, 1440 px frame, 80 px margins. |
| NFW-005 | not yet | H1 is 40/48 Medium. Subtitle is 20/28. |
