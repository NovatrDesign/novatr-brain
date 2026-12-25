# Open questions for Vignesh

Written 2026-12-24, at the close of Phase 1. Every question that is waiting for an answer, collected from the playbook READMEs, `linter/README.md`, `skills/TESTS.md` and `handoffs/README.md`.

**"Default if you say nothing"** is what the Brain and the linter do today and will keep doing. No default changes a rule. Where the default is "left as `null`" or "both kept", nothing has been guessed.

## Session decks (`playbooks/session-decks/README.md`)

| # | Question | Default if you say nothing |
| --- | --- | --- |
| 1 | Does T20 Topic summary ("ends every topic") stay, given that the summary slide comes only at the end (SD-002)? | Both rules stay as written. The linter only flags the line "Let's summarise what we learned" between topics. |
| 2 | Which slides count as "activity slides" (SD-001)? | Not checked by the linter; listed as "check by hand". |
| 3 | T41 Last session pointer overlaps with the new T07 version B. Is T41 still used? | T41 stays in the template list as active. |
| 4 | Mentor photo card radius: 16 (page P047) or 32 (page P100)? | Not checked. Both values stay noted on T04. |
| 5 | T01 readability line: the rule says 48 px or more, the layer table says 24. | Not checked. Both values stay noted on T01. |
| 6 | Playbook version label: cover says v1.0, footers v1.0 or v1.1, changelog goes to 1.2. | No version number is changed anywhere. |
| 7 | The open decisions the playbook lists itself (P147): CIVIL palette and dark glows, contrast fixes on P144, marketing vs session video typefaces, Catways as a shared team font, the Question corner kicker icon. | Left open, as in the playbook. |
| 8 | The copies "Template · T24", "T28" and "T39" in the ETABS and STAAD.Pro decks: which playbook templates are they? | You said on 2026-12-24 to leave them unmatched. Their template-specific checks stay off. |
| 9 | Do the older decks get renumbered to the playbook's template numbers? | No. The linter reads the older numbers through `other-numbering.json`. |
| 10 | Do the BIMC decks (old decks) get rebuilt, and when? | Not rebuilt. Their findings stay in the results as they are. Vignesh, 2026-12-25: do nothing to them for now. |
| 11 | The image border exception (white-background cut-out) is not written on playbook page P021. Should the playbook be updated? | The exception stays on SD-019 with your chat decision as its source. |
| 12 | The contrast target (SD-178) is not met by the templates' own Gray 400 labels and by Warning and Success labels on white. Change the colours or the target? | The linter reports contrast as a note only, one per slide. |
| 13 | QA checklist rule SD-160 still says "exactly five topics", against the 5, 4 or 3 rule (SD-181). | SD-181 is followed. SD-160 keeps its note. |
| 14 | The agenda slide has three names in the playbook: "Today's agenda", "Today's topics", "What we'll learn today". | The template is called "Today's agenda"; the title checked on the slide is "What we'll learn today" (SD-168). |
| 15 | The mentor slide's kicker reads "Meet your mentor!", which is not one of the six approved labels. | You said on 2026-12-24 to leave it flagged. |

## Playbook Linter (`linter/README.md`)

| # | Question | Default if you say nothing |
| --- | --- | --- |
| 16 | "Value" text partly over "Rectangle 5" on the last session pointer cards: template design or a problem? | Stays a "check" finding on every such card. |
| 17 | One-click fixes write the colour as a hex value, not as a link to a colour variable. Is that acceptable? | Fixes keep writing hex values. |
| 18 | Play icon on session cards: accent 300 or accent 600? | Not checked. |
| 19 | How strict should the linter be about detached templates and missing "Slide/…" text styles? | A slide with no recognised template is "check"; missing text styles are a note. |
| 20 | Hex values for Warning 500, Blue 500 and Error 500 are not in the Brain (`null` in the tokens). | Left `null`. Only the first house-rule disc colour is checked. |
| 21 | Statement slides in the older library use a text box that shrinks to its text. Should those decks be corrected? | Reported as "check" when the text still looks centred (your decision of 2026-12-24). |
| 22 | The plugin window and every Fix button have never been used inside Figma by a person. | Treat as untested. Test script: `handoffs/FIX-BUTTON-TEST.md`. |

## Read assets (`playbooks/read-assets/README.md`)

| # | Question | Default if you say nothing |
| --- | --- | --- |
| 23 | Read rules were taken only from the Read Asset Design Guidelines, because the Learning Design Playbook marks its own Read section as superseded. Correct? | Yes, the guidelines are the only source. |
| 24 | Mismatches inside the guidelines: Module summary length (6–17k or 6–12k px), PSO guide length (7–23k or 7–15k), Software guide naming (`Tnn` or `Lnn`). | Both values recorded; none picked. |
| 25 | Two values not readable from the page: the size of "Read/AK Answer" and the secondary colour of the CAREER track. | Left `null`. |
| 26 | Should the inside spec (padding, colours) of the 23 Read components be extracted? | Not extracted. |
| 27 | "Back paper" and "Front paper" shapes in the worked example have corner smoothing 0%; RA-018 says 100%. Exception, or fix in Figma? | The linter reports them as "check". |
| 28 | The naming pattern RA-037 does not fit Module overview, Module summary and Answer key names. | RA-037 stays as written, with a note. Asset names are not checked. |
| 29 | When does a Module summary use 56 instead of 48 for body text? | Not decided; both sizes allowed as the guidelines say. |

## Imagery (`playbooks/imagery/README.md`)

| # | Question | Default if you say nothing |
| --- | --- | --- |
| 30 | The image playbook uses the older template numbers. I translated them to the playbook's numbers by name. Confirm, or update the image playbook. | The translation stays (it agrees with your decision that the playbook numbering is current). `prompts.json` keeps the codes as written. |
| 31 | Image corner radius: the image playbook still says "16 default, 32 for half-slide cards…". | SD-048 is followed (24 / 16 / 8 by size; 32 retired, your decision of 2026-12-23). The image playbook's values are not a rule. |
| 32 | Accent tint: "standard" (image playbook, IM-012) or "optional" (Learning Design Playbook, SD-106, SD-149)? | Both kept as written. Not checked. |
| 33 | Border on photos: the image playbook says no border on photos (IM-009). | SD-019 is followed (border on screenshots and photos, your decision of 2026-12-23). IM-009 keeps a note about the difference. |
| 34 | Slot size: 861 × 980 (image playbook) or 860 × 980 (SD-009)? | The linter checks 860 × 980 at x 1010. |
| 35 | Prompt P20 already contains the slot preset words and has no [track accent] bracket, while the rules say to add both. Add them again? | Not decided; the prompt is used as written. |
| 36 | Equipment such as an air handling unit fits two rows of the route table (capture first, or generate). | Not decided; both routes named when asked. |

## Video and motion (`playbooks/video/README.md`, `playbooks/motion/README.md`)

| # | Question | Default if you say nothing |
| --- | --- | --- |
| 37 | Frame rate: 60 fps (Video Production Playbook, VD-002) or 4K at 25 fps (your handoff, MO-001)? | Both stay active and flagged. Any answer says "not decided". |
| 38 | Is the Video Production Playbook (January 2024) still current? | Treated as current, with a note about its age. |
| 39 | Blur: allowed "within reasonable limits" (VD-016) vs product animations not relying on blur (MO-003). Read as two different cases. Correct? | Yes, two different cases. |
| 40 | Thumbnail sizes on pages 85 and 86 were matched to headings by content (VD-022). Please check. | Stays as matched. |
| 41 | Should the sizes and positions of the video kit V01 to V04 be extracted? | Not extracted. |
| 42 | Is the "Learning Design Playbook_Video" file (an older copy, v1.1) safe to ignore? | Ignored. It does look like the source of the older template numbers. |
| 43 | Pages not read in the Video Production Playbook: For Mentors, Assets, Typography, Colors & Gradients, Iconography, For Print, Workspace. | Not read. |
| 44 | May the motion-design repo (Novatr Motion Kit) be read? If yes, its GitHub name. | Not read. Motion rules stay "not verified". |
| 45 | Should the Sketch mascot rules go into the Brain once approved? | No. |
| 46 | Where do the YouTube fonts and colours live? | `brand/youtube/tokens.json` keeps only "4K at 25 fps". |

## Novatr for Work (`playbooks/novatr-for-work/README.md`)

| # | Question | Default if you say nothing |
| --- | --- | --- |
| 47 | Where are the Novatr for Work design rules written down? | Your handoff stays the only source; the rules stay "not verified". |
| 48 | Which pages do the rules cover: product pages or the marketing landing page? | Not decided. |
| 49 | H1 size: 40/48 Medium (your rule) or 48/56 Medium (Figma's H1 style)? | NFW-005 stays as you wrote it, flagged as differing from Figma. |
| 50 | Which colours make up the Mist blue palette? | Hex left `null`. |
| 51 | Inter is used for 10 px captions on the Challenge page. Allowed, or a mistake? | NFW-001 stays (Figtree and Marjorie only). |
| 52 | Is the italic accent on the landing page Marjorie? | Stays "not confirmed". |

## Whole repo

| # | Question | Default if you say nothing |
| --- | --- | --- |
| 53 | SuperNova (design system library) link is still needed. | Left `null`. |
| 54 | The same value is sometimes written in several rules and in `brand/` tokens. Nothing checks that the copies stay the same. Build a check? | Not built. A Phase 2 candidate. |
| 55 | The decision log entry on "what to do when only a rule's value changes" is waiting for you to confirm. | The upkeep skill's current steps are followed. |
| 56 | Part A milestone 4 (Novatr for Work, motion): no written source found for either. | Stays "partly done". |

## Added after the linter review (2026-12-24)

Recommendations for these and for ten of the questions above are in `handoffs/WEEKEND-LINTER-REVIEW.md`.

| # | Question | Default if you say nothing |
| --- | --- | --- |
| 57 | Each ETABS and STAAD.Pro session page (except M01_LV01) holds three or four versions of the deck. Is the left-most one the current one, and can the others be archived? | **Answered 2026-12-25:** the left-most deck is current. Do nothing to the others for now. They stay and are still counted. |
| 58 | M02_LV01 has 7 topics, M02_LV02 has 6 and M02_LV04 has 2, but SD-181 allows 5, 4 or 3. Regroup the topics, or allow more? | **Answered 2026-12-25:** leave them flagged. SD-181 stays, the topics are not regrouped, and the linter keeps reporting these agendas. |
