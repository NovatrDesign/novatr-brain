# Session deck playbook (Learning Design Playbook)

Rules for live-session slide decks.

- Figma file: https://www.figma.com/design/HsY3BURFNTqquTrWf8TBQJ/Learning-Design-Playbook
- Page read: `📘 Playbook · Draft 2 (26 Nov)` (148 pages, read in full on 2026-12-23). It is the newer of the two playbook pages in the file.
- Templates: see `templates.json` in this folder (T01 to T46 and K01 to K05, with Figma node ids).
- The rules themselves live in `rules.json`. After editing, run `npm run build:rules`.

## Where things stand

- 182 rules (SD-010 and SD-012 are superseded by SD-181 and SD-182). Of the first 180: 173 come straight from Figma and point to the playbook page they were read from.
- 7 starter rules from the handoff were **not found in Figma**. They are kept, marked unverified, until Vignesh decides: SD-001, SD-002, SD-003, SD-004, SD-005, SD-006, SD-021.
- Exact layer positions for every template are not copied into this repo; they live in the Figma components listed in `templates.json`.
- Read Assets (playbook Section 08) and the Video kit (P140) are not extracted here. They belong to milestone 3.

## What changed in Draft 2 (26 Nov) compared with the older Playbook page

Eleven pages differ: P046 T03 (three house rules, no "Keep your mobile handy"), P050 T07 (three versions A, B, C), P051 T08 (5, 4 and 3 topics), P052 T09 and P079 T35 (boxes line up with T08), P054 T11 and P055 T12 (fixed 1400 × 980 centred text box), P056 T13 (timer always "10 mins"), P083 T39 (hero image 860 × 980), P084 T40 (straight arrow), P093 opening sequence.

## Open questions for Vignesh

1. ~~Is Draft 2 (26 Nov) the approved version?~~ **Answered 2026-12-23: yes.**
2. ~~Topic count.~~ **Answered 2026-12-23:** five is the standard; 4 and 3 exist for older sessions (SD-181 replaces SD-010).
3. **Mostly answered 2026-12-23** (SD-001, SD-003, SD-005, SD-006, SD-021 confirmed; they are still not written in the Figma playbook). Still open: does T20 Topic summary, which "ends every topic", stay, given that the summary slide should come at the end (SD-002)? And which slides count as activity slides? Original question: Starter rules not found in Figma: no student activity slides (SD-001), no "Let's summarise what we learned" slides between topics (SD-002, possibly in conflict with T20 Topic summary), no extra topics (SD-003), image order (SD-005), demo slides (SD-006), "Put all your questions in the chat box" (SD-021).
4. ~~T40 with 4 or 3 topics.~~ **Answered 2026-12-23:** it adapts like the agenda (SD-182 replaces SD-012). Figma still has only the five-row version.
5. T41 Last session pointer overlaps with the new T07 version B. Is T41 still used?
6. Mentor photo card radius: 16 (P047) or 32 (P100)?
7. T01 readability line: rule says 48 px+, layer table says 24.
8. Frame name prefixes. **Answered 2026-12-23:** the naming is not properly established yet, so prefixes are not checked.
9. Version label: cover says v1.0, footers say v1.0 or v1.1, changelog goes to 1.2.
10. Open decisions listed in the playbook itself (P147): CIVIL palette and dark glows; contrast fixes on P144; marketing vs session video typefaces; Catways as a shared team font; the Question corner kicker icon.
11. **Template numbers in the real decks.** In the ETABS and STAAD.Pro file (checked 2026-12-23) the slide copies named "Template · T40" hold a large image, "Template · T42" is the last session pointer, and "T39", "T27" and "T28" are content layouts. In Draft 2, T39 is the session introduction, T40 the last-session recap and T41 the last session pointer. Which numbering is current? **More facts, read from the file on 2026-12-24:** the slides that are still linked to the library show the library's own names. Seven differ from the playbook: T19 · Summary cards (3×2) (not in the playbook's list; the playbook's T19 is Bullets + screenshot), T22 · Any questions? + breakout timer (playbook T21), T23 · Feedback please! (playbook T22), T35 · Quiz instructions (playbook T34), T36 · Let's summarise the session (playbook T35), T41 · What we learned in the last session (playbook T40), T42 · Last session pointer (playbook T41). T01, T03, T08, T09, T11, T12, T13 and T14 are the same in both. So that library looks one number ahead of the playbook from T19 on, but only these fifteen names were seen; the rest is not known. The Playbook Linter now goes by the template's name, and skips template checks on copies that carry only a number from T19 on in such a file. **Answered 2026-12-24 (Vignesh): the playbook numbering is current.** The older numbers that were seen are listed in `other-numbering.json`. The copies named "Template · T24", "Template · T28" and "Template · T39" stay unmatched (Vignesh, 2026-12-24: leave them).
12. ~~Image corner radius in the real decks.~~ **Answered 2026-12-23:** radius 32 is the old rule. The radius now follows the image size, as in SD-048 (24 / 16 / 8 by the shorter side). Pictures with radius 32 in older decks are real findings.
13. ~~Borders on photos.~~ **Answered 2026-12-23:** the border applies to screenshots and photos. The one exception is an image with a white background and a cut-out-like main element. Recorded on SD-019.

## All rules

| Id | Rule | How it is checked | Source |
| --- | --- | --- | --- |
| SD-001 | No student activity slides. | automatic | handoff, **not verified** |
| SD-002 | No "Let's summarise what we learned" slides between topics. | automatic | handoff, **not verified** |
| SD-003 | No extra topics are added beyond what the draft has. | needs the draft file | handoff, **not verified** |
| SD-004 | No text overlapping shapes. | automatic | handoff, **not verified** |
| SD-005 | Image order must never change from the draft. | needs the draft file | handoff, **not verified** |
| SD-006 | Demo slides stay where the draft has them and are never skipped. | needs the draft file | handoff, **not verified** |
| SD-007 | Session templates are coded T01 to T46. Expressive layouts are coded K01 to K05. | automatic | P002 |
| SD-008 | Statement slides (T11 dark, T12 light): the text box is fixed at 1400 × 980 at x 260, y 50, aligned centre horizontally and middle vertically. Long statements wrap to the next line and stay centred both ways. | automatic | P054 |
| SD-009 | The session introduction (T39) hero image is always 860 × 980, at x 1010, y 50. | automatic | P083 |
| SD-010 (superseded by SD-181) | The agenda slide (T08) has 5-topic, 4-topic and 3-topic versions. Use the version that matches the number of topics in the draft. There is no fixed 5-topic rule. | automatic | P051 |
| SD-011 | On the agenda slide (T08), the topic row level with the session card (y 664) always gets one straight arrow. 5 topics: row 4 is straight (three above, one below). 4 topics: row 3 (two above, one below). 3 topics: row 2 (one above, one below). | automatic | P051 |
| SD-012 (superseded by SD-182) | The last session recap slide (T40) uses the same grid as the agenda. Row 4, level with the session card, gets the straight arrow. | automatic | P084 |
| SD-013 | Agenda arrows are dashed lines with arrowheads: 3 px, dash 12-10, Gray 300, radius 24 at the elbows. Every branch starts on the straight line. | automatic | P021 |
| SD-014 | Agenda topic boxes (Session Topics, Default state) use the light track-colour tint: accent 100. | automatic | P051 |
| SD-015 | The agenda uses the topic names exactly as in the draft. One line each: rewrite, do not shrink. | needs the draft file | P051 |
| SD-016 | Session cards have three colour states. Current: accent (purple in ARCHI). Completed: Success green. Other sessions: grey, with the whole card at 40% opacity. | automatic | P033 |
| SD-017 | On progress slides (T09) and the session summary (T35), topic boxes sit at the same heights as the boxes on the agenda (T08), so the slides line up when you click through. | automatic | P052 |
| SD-018 | House rules (T03) has no "Keep your mobile handy" rule. Exactly three rules. | automatic | P046 |
| SD-019 | Images and screenshots have a 3 px Gray 300 stroke, inside, with corner smoothing 100%. | automatic | P021 |
| SD-020 | The Figma file is the single source of truth. Decks go to Google Slides with Figma's "Sync to Slides". After any change, edit in Figma and re-sync; never edit in Google Slides. | needs a person | P127 |
| SD-021 | Starter slides do not include "Put all your questions in the chat box". | automatic | handoff, **not verified** |
| SD-022 | The NOVATR wordmark sits top-left at x 50, y 50 on every slide, including dark ones. | automatic | P009 |
| SD-023 | Nothing sits within 24 px of the wordmark. It is never placed in the content area, never recoloured outside its three variants, never stretched, never given a background box or shadow. | needs a person | P009 |
| SD-024 | One colour system, three track themes. ARCHI and all combined or common decks: accent Purple, secondary Blue. MEP: accent Rose, secondary Orange dark. CIVIL: accent Teal, secondary Teal (or Warning for Let's Think). | automatic | P010 |
| SD-025 | Every track-coloured property is bound to a Track variable (accent/25–950, secondary/25–950). No raw hex on slides. Never mix two tracks' accents. | automatic | P010 |
| SD-026 | Neutrals (Gray) and system colours (Success, Warning, Error, Blue, Green) never change with the track. They are bound to primitives, not to accent. | automatic | P015 |
| SD-027 | Text colour: Gray 800 for titles and body, Gray 600 for secondary text, white on dark slides. Never pure black. | automatic | P011 |
| SD-028 | System colours always mean the same thing. | needs a person | P015 |
| SD-029 | Gradients are used only in these places: dark-slide glows, soft stars, the Welcome headline, hero italic words on expressive slides, and the Read Assets title. | needs a person | P016 |
| SD-030 | Two typefaces only: Figtree for every slide text, and Catways (handwritten) for informal callouts only. Never a third typeface. Never Catways for titles or body. | automatic | P017 |
| SD-031 | Figtree italics only for: the waiting-slide hint, Read Assets definitions and subtitles, expressive hero words, and Catways fallbacks. | needs a person | P017 |
| SD-032 | Catways: 32–60 px, accent 500 or 400 (Gray 800 on sticky notes), line height 115%, tracking 0. Used for image captions, "You are here!", Food for Thought, LMS pointers and side notes. Sentence case, one short phrase. | automatic | P017 |
| SD-033 | If Catways is not installed (or in Google Slides), use Figtree Medium Italic and name the layer "Hand note (set font: Catways Regular)". | automatic | P017 |
| SD-034 | Slide text uses the slide type scale (text styles named Slide/…). | automatic | P018 |
| SD-035 | Emphasis only by weight (Medium → SemiBold or Bold) and colour (accent 500/600, or the kicker colour). No underline, no strikethrough, no text shadow, no outline text. | automatic | P019 |
| SD-036 | Sentence case for titles and body. Title Case only for Revit task lines, software features, session names and proper names. ALL CAPS only through the text-case setting on kickers, pills, card headings and topic kickers; type them in sentence case. | needs a person | P019 |
| SD-037 | Tracking: −1% for headings and body; 0 for labels, pills, numbers and Catways. | automatic | P019 |
| SD-038 | Minimum text sizes: 24 px body, 16 px footnotes and sources, 14 px absolute minimum. 32 px is the target for anything learners must read. | automatic | P019 |
| SD-039 | Text sizing: single-line display text hugs (Auto width) and is centred by position. Anything that can wrap has a fixed width with Auto height. Grid labels use fixed boxes centred both ways. | needs a person | P019 |
| SD-040 | Lists use real list formatting (bullets), list spacing 16, with lead-in words in Bold accent followed by Medium body. | automatic | P019 |
| SD-041 | Punctuation: curly quotes and apostrophes (’), the ellipsis character (…), and exclamation marks on prompts and cues. | needs a person | P019 |
| SD-042 | Slides are 1920 × 1080, clip content on, no layout grid. Outer margin 50 px: content sits between x 50 and x 1870, y 50 and y 1030. | automatic | P020 |
| SD-043 | Two-column split: text x 50–959 (left column ≤ 909 wide), image x 1009–1870 (861 × 980 at 1009, 50), gutter 50. | automatic | P020 |
| SD-044 | Content titles are 56 or 64, centred at y 110 on the centre axis (x 960); subtitle 40 Medium at y 192. | automatic | P020 |
| SD-045 | Walkthrough slides: topic kicker 28 at y 72, step title 56 at y 107, content from y 212 (title band y 72–169). | automatic | P020 |
| SD-046 | Agenda grid: left column at x 142; topic rows at x 947 (with icon) or x 1025 (title only). | automatic | P020 |
| SD-047 | Corner radius scale: 120 for pills, discs and badges; 24 for topic rows, step pills and connector elbows; 16 for cards, tiles and tree boxes; 12 for kicker tiles, CTA, highlight boxes and the name card; 8 for logo tiles. 32 is for Read Assets cards and banners, never on slide images. | automatic | P021 |
| SD-048 | Image and screenshot corner radius goes by the shorter side: 800 px or more → 24; 300–799 px → 16; under 300 px → 8. Corner smoothing 100%. Radius 0 only for edge-to-edge images, illustrations, or inside a masked card. | automatic | P099 |
| SD-049 | Strokes are always inside. Cards: accent 300, 3 px. Highlight boxes: accent 500, 4 px. | automatic | P021 |
| SD-050 | Dashed lines: connectors 3 px, dash 12-10, radius 24 at elbows (Gray 300 on agenda, accent 300 in diagrams). Concept tiles 2 px, dash 8-4. Step rails 4 px, dash 8-2. | automatic | P021 |
| SD-051 | No shadows, except the mentor's company-logo tile (offset 0/1.8, blur 3.5, black 25%). | automatic | P021 |
| SD-052 | Blur is used only on the dark-slide glow ellipses (layer blur 456; 550 on Any Questions). | automatic | P021 |
| SD-053 | Blend modes in use: COLOR (accent or Gray 100 tint over images), MULTIPLY (image under a tint), OVERLAY (noise). | automatic | P021 |
| SD-054 | Three background types. Plain white: default for every teaching slide. Light soft: mentor (T04), light statements (T12), topic summary (T20), feedback (T22). Dark: waiting and welcome, section statements, Revit cues, break, any questions. | automatic | P023 |
| SD-055 | Dark slides mark transitions (a new part, a change of activity). Teaching always happens on white. Never put body copy, screenshots, diagrams or bullets on a dark slide. | automatic | P023 |
| SD-056 | Dark background recipe, bottom to top: black frame fill, soft stars, glow ellipse(s) with blur 456, noise tile on OVERLAY, wordmark. Use the Background / Dark component and swap its variant to the deck's track; the glows are not variable-driven. | needs a person | P024 |
| SD-057 | Light soft background: white (or Gray 50) frame, two soft stars in accent gradients mostly off-canvas in opposite corners, a white glow ellipse on top (blur 456), then the noise tile (OVERLAY). Wordmark: Light variant. | needs a person | P025 |
| SD-058 | Soft star: always rotated 8–18°, always partly off-canvas, always behind content. Never a bullet, icon, frame or container; never fully on-canvas in the content area. | needs a person | P026 |
| SD-059 | Hand-drawn marks are accents, not structure: never more than two per slide, never on dark slides. | automatic | P027 |
| SD-060 | Always insert an instance of a library component; never redraw one by hand. Never detach instances: override text, fills and visibility only. | automatic | P028 |
| SD-061 | Label Pill: Studio = Success 500; current session = accent 500; other sessions = Gray 400. Height 44, padding 12/24, gap 12, radius 120; marker 20×20 + 24 SemiBold UPPER white. | automatic | P030 |
| SD-062 | Number Badge: accent 100 fill, accent 300 inside stroke (2 px S/M, 3 px L), number SemiBold accent 500. Diameters 38 / 50 / 66 for S / M / L. Leader lines dashed accent 300, 3 px, dash 12-10. | automatic | P030 |
| SD-063 | Step Pill: Active = accent 100 fill + accent 600 text. Not yet reached = Gray 100 + Gray 400 text. Fixed width (223 in a left rail, or the width of the screenshot below it), padding 24, radius 24. Do not reuse the old #ececed + near-white style: unreadable. | automatic | P030 |
| SD-064 | Timer Chip: accent 950 fill, radius 16, padding 20/36, gap 12; stopwatch 32 + 40 SemiBold accent 300. Centred above the Revit title. | automatic | P031 |
| SD-065 | CTA Button: Welcome-slide button: accent 700, radius 12, padding 20/32, gap 10; play 32 + 40 SemiBold accent 100. | automatic | P031 |
| SD-066 | Icon Disc: House-rules disc 232×232 (padding 56, icon 120 white). Fills in order: Success 500, Warning 500, Blue 500, Purple 500; fixed, not track colours. LMS disc 128×128, padding 32, Error 500, log-in-02 icon 64. | automatic | P031 |
| SD-067 | Image Placeholder: Stand-in for any raster. Fill it with the real image (CROP or FILL) and remove the dashed stroke. Never ship a slide with a placeholder visible. | automatic | P032 |
| SD-068 | Screenshot Frame: IMAGE fill (CROP), Gray 300 3 px inside stroke, corner smoothing 100%, radius by the shorter side (24 / 16 / 8). | automatic | P032 |
| SD-069 | Highlight Box: Place exactly over the UI element on a screenshot. Two layers: accent 500 fill with blend COLOR + accent 500 4 px inside stroke. Radius 12 (24 large, 8 small). One highlight box per screenshot. Leader to a label: dashed accent 400, 4 px, dash 8-4. | automatic | P032 |
| SD-070 | Callout Label: accent 200, radius 16, padding 20/32, 36 Medium Gray 800. Connector: elbow, accent 400, 4 px, dash 8-4, radius 16. MEP variant uses filled accent 500 with white 32 SemiBold. | automatic | P032 |
| SD-071 | Session Topics: Agenda row with four states: Default, Current, Upcoming, Completed. Title pill 845 wide, padding 24/32, radius 24, stroke 4 inside, 36 SemiBold line height 125%, one line with ellipsis. With icon: 48 icon + 30 gap + pill = 923 wide. Rows at x 947 (with icon) or 1025 (title only), pitch 133. | automatic | P033 |
| SD-072 | Session Card: 366×214: Box 366×192 at y 22 (Gray 50, radius 16, padding 54/24/24/24) + label pill at (24,0) + 116×115 play disc inside the Box with clip content on, at (270,−20), so the card corner trims it. | automatic | P033 |
| SD-073 | Module Card: 634×202 (Gray 50, radius 16, padding 24, gap 12): 24 SemiBold UPPER Gray 400 heading + 32 SemiBold Gray 800 value. Success 100 disc with layers icon in Success 300, clipped by the card corner. Cards stack at (50,257) and (50,509) under the Studio pill at (50,190). | automatic | P033 |
| SD-074 | Tree Box: Root accent 500 + 48 SemiBold white; child accent 400 + 40 SemiBold white; leaf accent 100 + 24 SemiBold accent 500. Not-yet-revealed = Gray 400 at 20% fill. Padding 20/40 (leaf 20/24), radius 16. Connectors dashed 3 px, dash 12-10, radius 24, accent 300. | automatic | P034 |
| SD-075 | Summary Card: 535 wide × 228 (row 1) or 286 (row 2); Gray 100, stroke accent 300 3 px, radius 16. Badge L straddles the top edge. Title 40 Bold accent 500; body 24 Medium Gray 800. Grid x 75/693/1311, rows y 350/651. | automatic | P034 |
| SD-076 | Concept Tile: 279×279 tiles in a 3×3 grid at x 471/822/1171, y 72/411/751. Outer tiles: dashed accent 500 2 px (dash 8-4), radius 16, caption 20 SemiBold accent 300. Centre tile: accent 100 + 32 SemiBold accent 500. | automatic | P034 |
| SD-077 | Definition Chip and Definition Card: Chip 633×98 at (108,270): white, accent 500 stroke 4, radius 16, 48 Bold accent 500 UPPER. Card 660×400 at (95,410): accent 500, radius 16, 36 Bold white heading + 36 Regular white body, centred, line height 120%. | automatic | P035 |
| SD-078 | Match Bar: Left bars 840×100 (accent 500) at x 218 with A–E discs; right bars 394×100 (Blue 500) at x 1308 with 1–5 discs. Pitch ≈128 from y 244. 40 SemiBold white, radius 16. | automatic | P035 |
| SD-079 | Phase Pill: 250×134, radius 120, 26 SemiBold white, centred; 270 pitch. Past phases warm tints (Warning 200→400), current = accent 500, future = Gray 400. | automatic | P035 |
| SD-080 | Side Tab: Tabs 453×150 at x 50, y 249 + 187·n, radius 16. Active: accent 500 + accent 400 stroke 3 + white text. Inactive: Gray 50 + Gray 100 stroke + Gray 400 text. | automatic | P036 |
| SD-081 | Mentor set: Speech Bubble 332×217 at (761,245): accent 200 fill, accent 400 stroke 2, radius 16, 45 SemiBold accent 700. Name Card 485×119 at (1358,698): accent 25, accent 400 stroke 2, radius 12; name 51 Bold Gray 800, role 30 Regular Gray 600. Company Logo Tile 224×103 at (885,796): accent 25, accent 400 stroke 3, radius 8, the only drop shadow in the system. | automatic | P036 |
| SD-082 | Kicker placement: at x 50, first thing below the wordmark. Tile 80×80 (radius 12, icon 56) at y 212; label 32 SemiBold UPPER at y 312; divider 4 px, 660–909 wide, at y 398; content starts at y 446. Compact placement: tile at y 129–149 when the slide needs the height. | automatic | P038 |
| SD-083 | One kicker per slide. Never stack two kickers. Never use a kicker on a dark slide. | automatic | P038 |
| SD-084 | Twelve kicker types, each with a fixed colour family. | automatic | P039 |
| SD-085 | Kicker label text is fixed per type; do not edit it. Approved wording: "Let's recall!", "Let's think", "Let's discuss!", "Do you remember?", "Note down", "Remember". No other phrasings. Type in sentence case; the component renders UPPER. | automatic | P040 |
| SD-086 | Corner kickers sit top-right: tile at (1790,136), label right-aligned ending at x 1870, y 236, no divider. Note down (Blue 700) = learners should copy this down. Question (Error) = a quiz-style question on a teaching slide. | automatic | P040 |
| SD-087 | T01 Waiting & readability check: Dark background, Opener wordmark. Only slide where the Opener wordmark is used besides T02. Readability-check line must be legible from the back row: keep it 48 px+. Add the two GIFs at runtime in Google Slides; do not bake them into the frame. | needs a person | P044 |
| SD-088 | T02 Welcome to today’s session: Line 1 of the headline stays white; line 2 uses the track text gradient (ARCHI #FF6C6C→#DD7BFF, MEP #FECFEF→#FF989C). Artwork sits under the noise layer, flush to the right edge. Session title, not module title, goes in the sub-line. | needs a person | P045 |
| SD-089 | T03 House rules: Icon disc colours are fixed (Success, Warning, Blue), never track coloured. Exactly three rules, centred on x 496 / 960 / 1424; captions max two lines. LMS reminder stays at the bottom. | automatic | P046 |
| SD-090 | T04 Meet your mentor: Light soft background. Portrait must be background-removed and clipped in the accent 300 card. Underline mark only under the last bio line. Max one company logo tile. | needs a person | P047 |
| SD-091 | T05 Mentor projects: First session of a module only. Up to three project photos, radius 16, equal height. Catways captions with curved arrows; one caption per photo. | needs a person | P048 |
| SD-092 | T06 Studio & module map: Use only when studio context is needed. One module card per module; current module first. Studio pill uses Success 500. | needs a person | P049 |
| SD-093 | T07 Module sessions (A · B · C): Three versions. A · All sessions: every session card in the current (purple) state, no pointer. B · Last session: sessions 2+ only; previous session card green with a green "Last Session" pointer; every other card at 40% with Gray pills. C · You are here: session 1 only; session 1 card purple with a purple "You are here!" pointer; every other card at 40% with Gray pills. B and C are never used in the same session. Connectors are dashed with arrowheads. Session 1: A → C → T39. Session 2 onwards: A → B → T40 → recap → T39. | automatic | P050 |
| SD-094 | T09 Agenda progress: Repeat before every topic and update the row states each time: completed = Success green with check, current = accent, upcoming = grey. Title "Let's start with the first topic!" for the first topic, then "Let's head to the next topic!". | automatic | P052 |
| SD-095 | T10 Let’s discuss: Discuss kicker; one keyword in Warning 400. Image fills the right half (861×980, radius 24). Question ends with a question mark; max three lines. | needs a person | P053 |
| SD-096 | T13 Let’s head to Revit: Timer chip always on, reads "10 mins", centred above the title. "Let's head to Revit" (or the course software) 64 Bold, centred; task line 96 Bold, 14 px below it. Task wording: "To" + verb + object, Title Case, ≤ 5 words. | automatic | P056 |
| SD-097 | T14 Break: Exactly one per session, roughly halfway. Break illustration + timer; nothing else. Dark background, track glow. | needs a person | P057 |
| SD-098 | T15 Screenshot walkthrough (step rail): Topic kicker 28 SemiBold UPPER + step title 56 Bold accent, both centred. Left rail: one Step Pill per step; active = accent. One highlight box per screenshot. | needs a person | P058 |
| SD-099 | T16 Numbered callouts: Numbered badges (size by screenshot scale) with dashed leaders to the exact UI element. Max three screenshots side by side. Numbers follow reading order. | needs a person | P059 |
| SD-100 | T17 Concept grid (3×3): Centre tile filled = concept; eight dashed tiles = examples. Build tiles in reveal order as separate slides. Captions 20 SemiBold, one line. | needs a person | P060 |
| SD-101 | T18 Hierarchy tree: Root → child → leaf; dashed elbow connectors. Reveal level by level; unrevealed = Gray 400 at 20%. Catways note optional. | needs a person | P061 |
| SD-102 | T19 Bullets + screenshot: Lead-in words Bold accent, body Medium Gray 800, 32 px, line height 125%. Max five bullets. Screenshot right, Gray 300 3 px stroke, radius 16. | needs a person | P063 |
| SD-103 | T20 Topic summary: SUMMARY kicker + wide divider. Two columns of bulleted headings with small visuals. Ends every topic. | needs a person | P064 |
| SD-104 | T21 Any questions? + breakout timer: Notched tab top-right announces the breakout countdown. Dark background. Title: "Any questions?". The countdown must match the breakout length announced by the mentor. | needs a person | P065 |
| SD-105 | T22 Feedback please!: Rating illustration from Learning Design Repo node 14:86133. Light Soft background. | needs a person | P066 |
| SD-106 | T23 Concept split: Term + explanation left, one image card right (861×980 at 1009,50, radius 24). Accent COLOR tint on the image is optional (highlighter). Body max 5 lines. | needs a person | P067 |
| SD-107 | T24 Definition card: Outline chip names the term; filled card defines it. Often paired with a screenshot on the right. Definition max 4 lines. | needs a person | P068 |
| SD-108 | T25 Recall + diagram: Recall kicker + title left, tree diagram right. Reuse the original diagram from the earlier session. Unrevealed boxes at Gray 400 20%. | needs a person | P069 |
| SD-109 | T26 Statement + wide image: One sentence above one wide image. Keyword in bold secondary (Let's Think colour) or accent. Image full content width, radius 16. | needs a person | P070 |
| SD-110 | T27 Comparison grid with reveal: Side-by-side variants of one thing. Second row at 30% until revealed (next slide). Same crop and scale for every variant. | needs a person | P071 |
| SD-111 | T28 Statement + side screenshot: Bold statement left with alternating accent phrases. Tall screenshot right with an accent row highlight. Statement max four lines. | needs a person | P072 |
| SD-112 | T29 Horizontal steps + screenshots: Steps across the top, each above its screenshot. Reached steps accent; upcoming grey. Inactive screenshots greyed with a Gray 100 COLOR-blend layer. | needs a person | P073 |
| SD-113 | T30 Note down walkthrough: Note down corner kicker. Dimmed ribbon screenshot with one highlighted crop. One numbered badge per highlight. | needs a person | P074 |
| SD-114 | T31 Vertical progress rail walkthrough: Current node = three concentric circles. Menu path line at the bottom reveals step by step. One step per slide. | needs a person | P075 |
| SD-115 | T32 Where we are in the program: Current studio filled accent; others muted. Bottom bar = Novatr Way of Learning. Reuse unchanged across modules. | needs a person | P076 |
| SD-116 | T33 Match the following: Lettered items accent (A–E), numbered items Blue 500 (1–5). Five pairs max. Answers revealed on the next slide. | needs a person | P077 |
| SD-117 | T34 Quiz instructions: Quiz kicker; large LMS screenshot. Catways callouts point at the start button. | needs a person | P078 |
| SD-118 | T35 Let’s summarise the session: All topics shown completed. Title: "Let's summarise the session". Followed by the quiz. | needs a person | P079 |
| SD-119 | T36 Milestone timeline: Past phases warm tints, current accent, future grey. Tinted brackets group phases. Max seven phases. | needs a person | P080 |
| SD-120 | T37 Side-tab list: Active tab filled accent; rest Gray 50. Image card right in the T23 position. One slide per active tab. | needs a person | P081 |
| SD-121 | T38 Definition list: Term accent SemiBold, description Medium Gray 600, 36 px. Max five terms. Terms in reading order. | needs a person | P082 |
| SD-122 | T39 Session introduction: Studio pill, module card, enlarged session card (549×321), learning objective, hero image right. Objective starts "By the end of this session, you will…". | needs a person | P083 |
| SD-123 | T40 What we learned in the last session: Sessions 2+ only. Same grid as the agenda; session card and topic rows green (completed). Dashed brackets with arrowheads. Topic titles copied from the last session. | automatic | P084 |
| SD-124 | T41 Last session pointer: Sessions 2+ only, before T40. Previous session green; Catways "Last Session" pointer in Success 500. Others at 40%. | needs a person | P085 |
| SD-125 | T42 Concept split + kicker: T23 with a Kicker slot and content starting at y 446. Set the Kicker Type. | needs a person | P134 |
| SD-126 | T43 Definition card + kicker: T24 with a Kicker slot and content starting at y 446. Set the Kicker Type. | needs a person | P134 |
| SD-127 | T44 Definition list + kicker: T38 with a Kicker slot and content starting at y 446. Set the Kicker Type. | needs a person | P134 |
| SD-128 | T45 Process flow: Uses the Flow Node (Primary / Secondary / Muted) and Flow Arrow components. | needs a person | P134 |
| SD-129 | T46 Comparison table: 4 × 5 comparison table: header accent 500, first column accent 50. | needs a person | P134 |
| SD-130 | K01 Vision split (photo + accent panel): Full-bleed photo with 50% dark overlay. Left panel accent 700; highlight bars Warning 300 Bold Italic. | needs a person | P086 |
| SD-131 | K02 Stat statement (dark): Lead line 64 Medium, headline 96 Bold. Gradient words Bold Italic (#F29E62→#C263B5→#8A57FD). One donut stat. | needs a person | P087 |
| SD-132 | K03 Bar chart: Bars accent 600 (Indigo 600 in Kickoff); value label inside the bar top. No axes or gridlines. Max ten bars. | needs a person | P088 |
| SD-133 | K04 Week planner: Seven 120×120 day tiles on a 5 px Gray 300 line. Tile colour = activity; legend below. Title 80 Bold with a Bold Italic accent lead phrase. | needs a person | P089 |
| SD-134 | K05 Phase cards (indigo): Three phase cards on Indigo 800 (#2D31A6). Title 84 SemiBold Warning 300. Card Indigo 700, stroke Indigo 500 3, radius 24; month chip Indigo 200 straddling the top edge. | needs a person | P090 |
| SD-135 | Opening sequence, in this order: T01 Waiting → T02 Welcome → T03 House rules → T04 Meet your mentor → (T05 Mentor projects, module session 1 only) → (T06 Studio details, if needed) → T07 A All sessions → session 1: T07 C You are here; session 2 onwards: T07 B Last session, then T40 last session's concepts → T39 Session introduction → T08 Today's topics. | automatic | P093 |
| SD-136 | Teaching loop, repeated for each topic: T09 agenda progress → T11 section statement → teaching slides (T15–T19, T23–T38) with kicker moments between them → T13 Revit cues → T20 topic summary. | automatic | P094 |
| SD-137 | Closing sequence: T35 Let's summarise the session → T34 Quiz instructions → LMS quiz → T22 Feedback please! → T21 Any questions? + breakout timer. The breakout room follows the last slide. | automatic | P095 |
| SD-138 | Exactly one break (T14) per session, at the topic boundary nearest the halfway point. | automatic | P094 |
| SD-139 | Every reveal step is its own slide; there is no limit on the number of steps. Not-yet-revealed content stays visible as Gray 400 at 20% (or 30–40% opacity): never hidden. No animation within one slide. | automatic | P092 |
| SD-140 | Session variants. T05 Mentor projects: module session 1 and first session of a studio only. T06: if needed; yes in the first session of a studio. T40 and T41: sessions 2+ only. T32: optional; yes in the first session of a studio. | automatic | P096 |
| SD-141 | Session length is 120–150 minutes. Revit cues (T13) as often as the content needs: after every skill the mentor demonstrates (about 5–10 per session). | needs a person | P092 |
| SD-142 | Participation: one Discuss, Recall or Think slide every 8–12 teaching slides. | needs a person | P133 |
| SD-143 | Expressive K layouts are for programme, career or industry moments only (vision, stats, schedules, phases). Max one expressive slide per topic. Never use K layouts for software teaching; use T15, T16, T19 or T29 instead. | needs a person | P110 |
| SD-144 | Charts: no axes, no gridlines, value labels inside bars, one highlighted series at most. | needs a person | P110 |
| SD-145 | Expressive emphasis is Bold Italic + gradient, or Warning 300 on dark; never underline. Expressive palette: Indigo 800 #2D31A6 (phase background), Indigo 700 #3538CD (cards), Indigo 600 #444CE7 (bars), Indigo 500 #6172F3 (stroke), Indigo 200 #C7D7FE (chips), Warning 300 #FEC84B (titles), Warning 400 #FDB022 (keywords), Purple 700 #5925DC (panels). | needs a person | P111 |
| SD-146 | Screenshots: capture at maximum resolution (Retina / 200%+), then crop; never upscale a small capture. Crop out personal data, unrelated toolbars and OS chrome. Crop to the region being taught and enlarge the UI area to at least 2× its default size. | needs a person | P098 |
| SD-147 | Inactive or not-yet-reached steps on screenshots are shown greyed (Gray 100 COLOR-blend layer) or at 30–40% opacity: never hidden. | automatic | P098 |
| SD-148 | Image scale mode: CROP; FILL for full-bleed; FIT only for logos. | automatic | P099 |
| SD-149 | Accent tint on images is an optional highlighter: a rectangle on top with accent fill and blend COLOR. The image layer uses MULTIPLY when it sits on a tint. | needs a person | P099 |
| SD-150 | One illustration set: flat-vector, purple-dominant character scenes (presenter-at-screen for Revit cues, phone/music for break, rating scene for feedback). MEP decks recolour the same scenes rose/peach. | needs a person | P100 |
| SD-151 | No stock photography on teaching slides: only real-world references (products, buildings). Project photos: plain radius 16, no tint. Mentor portraits: background-removed, clipped in an accent 300 card, head breaking out above the top. | needs a person | P100 |
| SD-152 | Annotating images: numbers follow reading order (left → right, top → bottom); number badge size S / M / L chosen by screenshot scale; leaders go to the exact UI pixel. Never annotate with red circles, stock-pack arrows, drop shadows or underlined text. | needs a person | P101 |
| SD-153 | To theme a deck: set the Track variable mode (ARCHI, MEP or CIVIL) on the whole section, and swap the Background / Dark variant on dark slides to the same track. Combined (BIM programme) decks use ARCHI. Never mix two tracks in one section. | automatic | P113 |
| SD-154 | Adding or finalising a track follows the steps on P115, including a contrast check: white on accent 500 must be at least 4.5:1 for 24 px text; if not, use accent 600 fills. | needs a person | P115 |
| SD-155 | Build decks from templates only: plan the deck as a list of template codes in lesson-flow order, instantiate templates from the 🧩 Slide Templates page, never draw a slide from primitives, never start from a blank canvas. | automatic | P117 |
| SD-156 | A built slide is a 1920 × 1080 frame (clip on) holding one template instance at 0,0, never detached, plus optional overlays (corner kicker, extra callout). Overlays never sit on template text. | automatic | P136 |
| SD-157 | Copy that overflows is rewritten, never shrunk. Overflow order: tighten the copy → move detail to the Read Asset → split into two slides of the same template → use the next template down the chooser. Never shrink type below the template size. | needs a person | P133 |
| SD-158 | Choose the template from the content, first match wins. One teaching point = one template. If nothing matches, use T23. | needs a person | P133 |
| SD-159 | MCP build practice: run one slide (or one small group) per call and screenshot after each; load every font style before editing text; bind any new colour to a variable. Raster images cannot be fetched by the MCP: leave the placeholder and list it in the handoff note. | needs a person | P118 |
| SD-160 | Run the QA checklist before every handoff. | needs a person | P120 |
| SD-161 | The playbook defines a deck linter with these checks and levels. | automatic | P137 |
| SD-162 | The golden session (BIMA M08 LV01, 96 slides, on the page "⭐ Golden session · BIMA M08 LV01") is the reference for density, rhythm and copy length. It is lint-clean apart from image placeholders. | needs a person | P138 |
| SD-163 | Rebranding an old Google Slides deck: map old patterns to templates, then add the opening and closing sequences, T09 before every topic, T11 statements, kickers, T20 summaries and one break. Note "old slide n, image m" in each placeholder. | needs a person | P139 |
| SD-164 | Icons come only from Untitled UI Icons PRO, line style. Never mix in another icon set, emoji or clip-art. Sizes 24 / 32 / 48 / 56 / 64 / 120. Stroke grows with size: 32 px or less → 2; 48 → 3.5; 56 → 4; 64 → 5; 120 → 8. | automatic | P135 |
| SD-165 | System icons have fixed roles and are not repurposed. | automatic | P135 |
| SD-166 | Content icons approved for topic visuals. | automatic | P135 |
| SD-167 | Voice: conversational, question-led, short, encouraging, precise. One idea per slide; titles under about 8 words; body under 5 lines. Exclamation marks on invitations and kickers only, never in explanations. Software terms exactly as in the UI. | needs a person | P122 |
| SD-168 | Fixed wording patterns for recurring moments. | automatic | P123 |
| SD-169 | Spelling: British/Indian English (summarise, colour). Revit terms as in Revit. Plain English, short sentences; spell out abbreviations on first use. No banned-word list: judge by clarity. | needs a person | P123 |
| SD-170 | How to write each slide type. | needs a person | P143 |
| SD-171 | Slide frames are named <PREFIX>_M<mm>_LV<ll>_<nn>: two digits, sequential, no gaps. Prefixes: BIMA = Architecture, BIMM = MEP, BIMC = Civil, BIM = combined programme / Kickoff. Each build step is its own frame with the next number. | automatic | P125 |
| SD-172 | One Figma page per module, named <TRACK> - M<mm> - PPT Assets. One section per session, named LV<ll> (two digits; never LV1 or "Section 1"). Slides laid out left → right in presentation order. | automatic | P125 |
| SD-173 | File hygiene. Do: name the layers that carry meaning (Title, Body, Kicker, Screenshot, Highlight); keep instances linked to the library; keep raw captures in a hidden "_source" section. Don't: leave default names (Frame 1000012528) on slides you hand off; detach templates to tweak them (propose a variant instead); nest slides inside other frames or groups; paste screenshots as flattened groups with annotations baked in. | needs a person | P126 |
| SD-174 | Handoff workflow: 1 Build in Figma from templates → 2 QA with the checklist → 3 Review (share the section link with the mentor / LD lead) → 4 Sync to Google Slides with Figma's "Sync to Slides" → 5 Present from Google Slides (GIFs added on T01) → 6 Archive (mark the section ✅ and note the date + version in its name). Decks are not exported as .pptx. | needs a person | P127 |
| SD-175 | Every new deck is reviewed by one designer and one content reviewer (lint result + visual check) before Sync to Slides. | needs a person | P146 |
| SD-176 | Changes to tokens, templates and rules are approved by the system owner (Learning Design lead). Change process: request → check it is not covered by an existing template → prototype in a Figma branch → review with two real slides → merge, publish, add to the changelog and the template index. Deprecate before deleting: mark the component "DEPRECATED – use Txx" for one release, then remove. | needs a person | P146 |
| SD-177 | No white text on light tints (accent 50–200, Gray 50–200) or on any light background. | automatic | P129 |
| SD-178 | Contrast targets (WCAG 2): 4.5:1 for body text; 3:1 for large text (≥ 24 px bold or ≥ 32 px regular: kickers, pills, titles). | automatic | P144 |
| SD-179 | Never use colour alone to carry meaning: completed / current / upcoming rows also change icon; correct / wrong answers also say "Correct" / "Not quite". Never show green vs red as the only difference. | needs a person | P145 |
| SD-180 | Motion: builds are slide-by-slide; no animated transitions beyond Google Slides "dissolve"; no flashing GIFs (T01 GIFs ≤ 3 flashes per second). | needs a person | P145 |
| SD-181 | A session has five topics. The agenda slide (T08) also has 4-topic and 3-topic versions because some older sessions have 3 or 4 topics. Use the version that matches the number of topics in the draft. | automatic | Decision 2026-12-23 |
| SD-182 | The last session recap slide (T40) uses the same grid as the agenda and adapts to the number of topics in the last session. The row level with the session card (y 664) gets the straight arrow: 5 topics: row 4. 4 topics: row 3. 3 topics: row 2. | automatic | Decision 2026-12-23 |
