# Read asset playbook

Rules for Read assets: the long vertical reading pages learners scroll through (guides, overviews, summaries, answer keys).

- Source (Figma): [Read Asset Design Guidelines](https://www.figma.com/design/xvpbMN5ox0hz6NSwBSKlt2/Read-Asset-Design-Guidelines), page "📘 Guidelines", v1.0 of 29 Oct 2026, pages R002 to R025. Read in full on 2026-12-23.
- This file replaces Section 08 "Read Assets" of the Learning Design Playbook, which is marked superseded there.
- 40 rules (RA-001 to RA-040), all checked against Figma.
- `components.json`: the 23 Read components (names starting "RA /") and the 9 page templates ("RT /"), with their Figma node ids.

## In short

- One tall frame, 2352 px wide, 100 px margins, 120 px between blocks.
- Figtree for everything, Catways for hand notes only. Body text 48, never anything below 32.
- Five colour tracks: ARCHI, MEP, CIVIL, plus CAREER and PSO (these two exist only for Read assets). B2B Digital Training keeps its own separate style.
- Nine asset types, each with its own template and block order (RA-024 to RA-032).
- Strokes are 3 or 5 px, always inside. No shadows.
- A 12-point QA checklist before publishing (RA-035).

## Questions for Vignesh

1. **Which source counts.** The Learning Design Playbook marks its own Read section as superseded by this file, so I took Read rules only from the Read Asset Design Guidelines. Please confirm.
2. **Small mismatches inside the guidelines.** Module summary length is "6–17k px" on R003 and "6–12k px" on R018. PSO guide is "7–23k" on R003 and "7–15k" on R021. Software guide naming is `Tnn` on R003 and `Lnn` on R015. I recorded both and did not pick one.
3. **Two values I could not read from the page text:** the size of the "Read/AK Answer" text style and the secondary colour of the CAREER track. Both are `null`.
4. **Components.** I recorded the names and sizes of the 23 components but not the inside spec of each (padding, colours). Say if you want that extracted too.

## All rules

| ID | Rule | Check | Source |
| --- | --- | --- | --- |
| RA-001 | There are nine Read asset types: Concept guide, Numbered guide, Software guide, Course overview, Module overview, Module summary, Answer key, Career guide and PSO guide. Use the right template for the type and keep the blocks in the template's order. | needs a person | R003 |
| RA-002 | Canvas: 2352 px wide for every new asset (existing 2322-wide assets stay as they are). Never resize the width. One tall frame, vertical auto-layout, hug height, white fill, with the Read Track mode set on the frame. | automatic | R004 |
| RA-003 | Margins are 100 px left, right, top and bottom; content width 2152 (x 100 → 2252). 120 px between blocks; 40 px inside a block between head, definition and body. | automatic | R004 |
| RA-004 | Header: title at y 100 (135 Bold, centred on x 1176); subtitle at y 263; first block at y 453. Ending: Sources pill centred, 100 px from the bottom edge. | automatic | R004 |
| RA-005 | Height is set by content. Aim for under 20,000 px; split anything over 25,000 px into parts (Part 1, Part 2…). | automatic | R004 |
| RA-006 | Export as PNG or PDF at 1×, with the file name exactly the same as the frame name. Upload to the LMS as is. | needs a person | R004 |
| RA-007 | Read assets use the Read type scale (text styles named Read/…). Line height 125% (105% for the title). | automatic | R005 |
| RA-008 | Fonts: Figtree for everything; Catways only for hand notes and sticky notes (48–60). Never Sweet Biscuit, Clash Grotesk, Manrope, Inter, Poppins or General Sans. | automatic | R006 |
| RA-009 | Text colour: titles, questions and emphasis Gray 800; body Gray 600; definitions in the section colour (accent 600). Never pure black (#000000), near-black (#060507) or loose greys (#cccccc, #d9d9d9, #263238). Never the old purple tints (#b99ef2, #a283e9, #d8c4f7). | automatic | R006 |
| RA-010 | Text size: body 48 Regular everywhere; captions 40; nothing below 32. Short assets (Module overview, Module summary) may use 56. | automatic | R006 |
| RA-011 | Sentence case. UPPER only through the text-case setting on labels, pills and banners. Emphasis by weight (Regular → SemiBold) or accent colour: no underline, no outline text, no shadow. | needs a person | R006 |
| RA-012 | Lists use real list formatting with SemiBold lead-in words; max 6 items before a new block. Body runs at most 2152 wide (1255 beside an image). One idea per paragraph, 4 lines max. | needs a person | R006 |
| RA-013 | Language: British/Indian spelling (colour, summarise); abbreviations spelled out on first use; software terms exactly as on screen. | needs a person | R006 |
| RA-014 | Read assets use their own "Read Track" colour set with five tracks. ARCHI: accent Purple, secondary Blue. MEP: accent Rose, secondary Orange dark. CIVIL: accent Teal, secondary Teal. CAREER (Career Studio): accent Indigo. PSO: accent Error (red), secondary Warning. Set the mode on the asset frame. | automatic | R007 |
| RA-015 | Fixed colour meanings across tracks: Success = correct / completed; Error = incorrect (answer keys); Warning = Food for Thought sticky notes. | needs a person | R007 |
| RA-016 | Radius scale: 120 for pills, discs and badges; 32 for large panels, banners and Food for Thought paper; 24 for cards and images with a short side ≥ 800; 16 for images 300–799, table pills and small cards; 8 for images under 300 and logo tiles. Never radii off the scale (12, 18, 20, 36, 349…). | automatic | R008 |
| RA-017 | Strokes are always inside, and only 3 px or 5 px. Images and screenshots: Gray 300 3 px. Cards: accent 300 or Gray 300, 3 px. Banners: accent 400 3 px. Tips box and tint panels: 5 px (accent 200 / accent 100). Section rule: 5 px left stroke in the section colour. Never 1, 2, 4 or 10 px. | automatic | R008 |
| RA-018 | Corner smoothing is 100% on every image, card, panel and banner. No shadows anywhere: never drop shadows on images, cards or text. Blend modes: COLOR for an accent highlighter over an image; nothing else. | automatic | R008 |
| RA-019 | Framed images: Gray 300 3 px inside stroke, 100% smoothing, radius by the shorter side (≥ 800 → 24; 300–799 → 16; under 300 → 8). Same rule as session decks. Unframed (full-width visuals 2152 wide or bleeding to the edge, illustrations, cut-outs): square corners, no stroke. | automatic | R009 |
| RA-020 | Image quality: export or capture at 2× and crop; never upscale. Max width 2152; beside text 830–900. Captions: 40 Regular Gray 600, 24 px below the image, centred under it. Screenshots: one accent highlight box per UI element taught. | needs a person | R009 |
| RA-021 | Cards and panels. Accent card: white, accent 300 3 px, radius 24, padding 40. Neutral card: Gray 50, Gray 300 3 px, radius 24. Tint panel: accent 50, accent 100 5 px, radius 32 (40 full-bleed). Padding 40 inside cards, 56/72 inside panels and key-takeaway bands. Card grids: rows of 2 (1056 each) or 3 (696 each) with 32 gaps across 2152. | automatic | R010 |
| RA-022 | Icons come only from the Read icon set (plus the session-deck set on Playbook P135 where needed), at 48 or 64 (stroke 3.5 / 5). Colour: accent 600 on an accent 50 tile, white inside accent discs, Gray 500 in tables. No emoji or clip-art. | automatic | R011 |
| RA-023 | B2B Digital Training keeps its own client-facing style and is not themed by Read Track. Colours: primary purple #6016b3, deep purple #5a15a8, purple tint #efedff, pill stroke #cec8ff, sky accent #41b8ff, deep green #126404, light green #7eea8b, text #1d2939. Type: Figtree; title Bold 128; body Medium 60; heads SemiBold 56 / Bold 60; same 32 px floor. Pills: white, #cec8ff 10 px stroke, full radius. No near-black (#060507, #030203, #020202). | automatic | R012 |
| RA-024 | Concept guide template. Use for: ARCHI (Quick Notes, BIM guides, 4D/5D/6D); also PSO with labels WHAT IT IS / WHY IT MATTERS / HOW IT HELPS. Block order: 1. Header: title + subtitle; 2. WHY? section: why it matters, one figure; 3. WHAT? section: definition, 2–3 cards or a figure; 4. HOW? section: process, table or steps; 5. STANDARDS section (optional): codes, norms; 6. Food for Thought: one per guide, after the core; 7. Points to Remember: 3–5 points; 8. Key Takeaways: 1–2 sentences; 9. Sources pill: last block. | needs a person | R013 |
| RA-025 | Numbered guide template. Use for: MEP default; any long technical topic with distinct parts. Block order: 1. Header; 2. Banner L1 "#1 · Part name" per part; 3. Inside a part: WHAT? / HOW? sections, figures, Banner L2 sub-topics, tables, timeline steps; 4. Key Takeaways at the end (or one per part if more than 3 parts); 5. Sources pill. | needs a person | R014 |
| RA-026 | Software guide template. Use for: Procedures in Revit and other tools (Civil BSC, software Quick Notes). Block order: 1. Header; 2. Banner L2 "Before you start" + checklist rows; 3. Banner L1 "#1 · Procedure" per procedure; 4. Timeline steps (one action each, terms exactly as on screen); 5. Screenshot figure after the step it shows; one highlight box per UI element; 6. Software Tips box; 7. Points to Remember; 8. Sources pill. | needs a person | R015 |
| RA-027 | Course overview template. Use for: Module 00 and programme kickoff: where the learner is in the whole programme. Track = the programme's track. Block order: 1. Header: a question title ("How will your next 7 months look?"); 2. "You are here!" marker (Catways) on the current stop; 3. Journey stops in rows of 3: Done (Success) · Current (accent) · Next (grey); 4. Checkpoints between rows (flag-01, Warning); 5. Closing line as Key Takeaways. | needs a person | R016 |
| RA-028 | Module overview template. Use for: One module at a glance, before the first session (all programmes). Block order: 1. Header: "Module nn · Name"; 2. Overview icon row: software, duration, value, model, project, live sessions, recordings; 3. Banner L2 "By the end of this module, you will…" + 3–5 checklist outcomes; 4. Banner L2 "Sessions in this module" + session cards (current = Accent, others = Neutral). | needs a person | R017 |
| RA-029 | Module summary template. Use for: After the last session: what the module covered, for revision. Block order: 1. Header: "Module nn summary"; 2. Banner L2 "What we covered"; 3. Recap cards, 2 per row, one per topic; 4. One key figure; 5. Food for Thought; 6. Key Takeaways. | needs a person | R018 |
| RA-030 | Answer key template. Use for: Quiz and assignment answer keys (all programmes; track = programme). Block order: 1. Header: "Module nn · Quiz answer key"; 2. Per question: AK Question (60 SemiBold, help-square); 3. Options: Default; the right one in State=Correct (Success); Incorrect only when showing a common mistake; 4. AK Reasoning (pencil-02): why, and which session covered it; 5. Sources pill: where the questions come from. | needs a person | R019 |
| RA-031 | Career guide template. Use for: Career Studio readings (CAREER track, Indigo). Block order: 1. Header; 2. WHY? section: the career question; 3. Career map figure; 4. Banner L2 "How to read the career map" + timeline steps; 5. Role cards, 2 per row; 6. Food for Thought; 7. Key Takeaways; 8. Sources pill. | needs a person | R020 |
| RA-032 | PSO guide template. Use for: Project Strategy and Optimisation readings (PSO track, red). Block order: 1. Header; 2. Section Block (WHAT) labelled "What it is"; 3. Section Block (WHY) labelled "Why it matters"; 4. Figure; 5. Section Block (HOW) labelled "How it helps"; 6. Food for Thought; 7. Key Takeaways; 8. Sources pill. | needs a person | R021 |
| RA-033 | To start an asset: duplicate the template from the 🧩 Page templates page (or insert it from the library), rename it, set the Read Track mode on the frame, then edit or reorder the block instances. Never hand-build repeated blocks: use the RA components so a fix happens once. | automatic | R024 |
| RA-034 | Labelled devices come only from this set: WHAT? WHY? HOW? STANDARDS, Food for Thought, Points to Remember, Key Takeaways. Every guide has at least one Food for Thought, and ends with Key Takeaways and Sources. | needs a person | R022 |
| RA-035 | Run the Read QA checklist (12 checks) before publish. | needs a person | R022 |
| RA-036 | Read the whole asset before export: no copy-pasted text from another asset left in place. New wording is marked NEW COPY and approved. | needs a person | R023 |
| RA-037 | Asset name: PREFIX_Mnn_Tnn_TYPEn_Title. PREFIX = BIMA / BIMM / BIMC / CAR / PSO. TYPE = PSC (concept or numbered), BSC (software), MO (module overview), SUM (summary), AK (answer key). Course overview uses M00. | automatic | R024 |
| RA-038 | Figma page: "<TRACK> - Read Assets"; one frame per asset; sections per module. Images: drop real images into placeholders, keep the frame and stroke, and note the source in the caption or Sources pill. | needs a person | R024 |
| RA-039 | Review order: writer content approved first; designer builds; Editor runs the QA checklist before publish. Anything the guidelines do not cover: ask the Learning Design lead, then log it in the changelog. | needs a person | R024 |
| RA-040 | Existing assets (2322-wide Civil assets and other legacy assets) are not reworked; apply the guidelines when an asset is next edited. | needs a person | R025 |

The rules themselves live in `rules.json` in this folder. After editing, run `npm run build:rules`.

## Seen by the Playbook Linter (2026-12-24)

In the guidelines' own worked example ("Quick Notes - Colour Theory", page ⭐ Worked example), four shapes named "Back paper" and "Front paper" have corner smoothing 0%. RA-018 says 100% on every card, panel and banner. Vignesh to say whether the paper shapes are an exception or should be changed in Figma.
