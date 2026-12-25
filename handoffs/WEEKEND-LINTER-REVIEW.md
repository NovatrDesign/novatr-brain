# Weekend review: how many of the 1,249 "must fix" findings are real?

Written 24 December 2026, for Monday 28 December. Nothing was changed in Figma, no rule was changed, nothing was merged.

**The short answer: about 1,070 of the 1,249 are real, but only 249 are in the current decks. The Fix button should clear 232 of those. That leaves 17 to fix by hand, on 14 slides.**

- Seven of the eight pages hold three or four versions of the same deck, so one problem is counted several times.
- 150 findings were false alarms or repeats. I fixed the linter, and the corrected total is **1,101**.
- 34 more are a matter of taste: a picture's corner radius is wrong, but you cannot see it.
- The left-most deck on each page is the current one (confirmed by Vignesh, 25 December).

## Per session page

| Page | First count | Corrected | Fix button can do | In the current deck | Of those, Fix button | By hand |
| --- | --- | --- | --- | --- | --- | --- |
| M01_LV01 | 14 | 14 | 12 | 14 | 12 | 2 |
| M01_LV02 | 223 | 153 | 68 | 15 | 14 | 1 |
| M01_LV03 | 94 | 82 | 45 | 8 | 8 | 0 |
| M01_LV04 | 154 | 142 | 91 | 16 | 16 | 0 |
| M02_LV01 | 136 | 121 | 85 | 27 | 23 | 4 |
| M02_LV02 | 210 | 194 | 153 | 47 | 44 | 3 |
| M02_LV03 | 172 | 160 | 106 | 43 | 42 | 1 |
| M02_LV04 | 246 | 235 | 182 | 79 | 73 | 6 |
| **All** | **1,249** | **1,101** | **742** | **249** | **232** | **17** |

No person has clicked a Fix button in Figma yet, so "can do" means it passes the tests only.

## The largest groups

Two groups tie for tenth place, so there are eleven. "Real" means it breaks the rule as written.

| Rule: what is wrong | First count | Corrected | In current decks | What I saw | Fix button |
| --- | --- | --- | --- | --- | --- |
| SD-048: picture corner radius, mostly the retired 32 | 601 | 601 | 141 | 15 pictures: 13 real, 2 taste | Yes |
| SD-013: agenda arrows drawn the old way | 159 | 76 | 0 | All 17 slides: real, but about half the findings were repeats | No |
| SD-049: outline not set to "inside" | 119 | 119 | 72 | 12 of 14 slides: all real, a few pixels, hard to see | Yes |
| SD-017: progress boxes do not line up with the agenda | 116 | 64 | 4 | All 41 slides measured, 10 viewed: 18 real, 23 false alarms | No |
| SD-008: statement text box too wide or too low | 54 | 54 | 1 | 11 slides: all real; most are too wide but still look centred | No |
| SD-182: "last session" recap boxes 20 px low, no straight arrow | 48 | 48 | 0 | All 8 slides: real | No |
| SD-016: wrong colour on session cards | 38 | 38 | 3 | All 10 slides: real; the grey play disc is easy to see, the pill colour is not | No |
| SD-018: four house rules, with "Keep your mobile handy" | 30 | 15 | 0 | 10 slides: all real, each counted twice | No |
| SD-002: "Let's summarise what we learned" between topics | 22 | 24 | 0 | 10 slides: all real, if your answer on summaries stands (question 1) | No |
| SD-011: agenda rows or straight arrow out of place | 17 | 17 | 0 | All 9 slides: real | No |
| SD-027: text in Gray 700 instead of Gray 800 | 17 | 17 | 14 | All 6 slides: real, almost invisible | Yes |

- **Fewer than ten examples:** SD-182, SD-011 and SD-027 do not have ten slides, so I looked at every one.
- **Not on every page:** only SD-048 appears on all eight pages, so the other examples come from the pages where each problem exists. That is six or seven pages for most, five for SD-049 and three for SD-027.
- **The 34 taste cases:** I measured all 130 pictures without a border. On 34, the corners are white on white, so the radius cannot be seen. The Fix button does no harm there, so I left the check alone.

**Rough count of "Fix button: No" problems:** they come to 359, nearly all in old decks. One old template usually causes many findings, so replacing the slide with today's template is quicker than repairing it.

### The 17 to fix by hand in the current decks

| Page | Slide | Problem |
| --- | --- | --- |
| M01_LV01 | ACP_M01_LV01_10 | Session picture is 861 px wide at x 1009; the rule says 860 at 1010. One pixel. |
| M01_LV01 | ACP_M01_LV01_35 | Two "10 mins" timers, one on top of the other. Delete one. |
| M01_LV02 | ACP_M01_LV02_25 | Statement text box is 1533 px wide; the limit is 1400. |
| M02_LV01 | ACP_M02_LV01_07 | Three grey pills are Gray 500 instead of Gray 400. |
| M02_LV01 | ACP_M02_LV01_09 | Agenda has 7 topics (stays flagged, decision B). |
| M02_LV02 | ACP_M02_LV02_06 and _10 | Recap has 7 topics, agenda has 6 (stays flagged, decision B). |
| M02_LV02 | ACP_M02_LV02_16 | The title is there twice, one on top of the other. Delete one. |
| M02_LV03 | ACP_M02_LV03_06 | Recap has 6 topics (stays flagged, decision B). |
| M02_LV04 | ACP_M02_LV04_09 | Session picture is 861 × 974; the rule says 860 × 980. |
| M02_LV04 | ACP_M02_LV04_10 | Agenda has 2 topics (stays flagged, decision B). |
| M02_LV04 | ACP_M02_LV04_11, _39 and _46 | The second topic box sits about 60 px higher than on the agenda, so it jumps when you click through (4 findings). |

## What I fixed in the linter

Ten tests were added. All 176 pass.

1. **Decks side by side were mixed together.** Slides were read straight across the page, jumping from one deck to the next. They are now read one deck at a time. This also uncovered two real SD-002 findings.
2. **Progress slides were blamed for the agenda's mistake.** They are now compared with the agenda of their own deck. If the agenda itself is wrong, it is reported once, on the agenda. When you correct the M01_LV02 agendas, move their progress slides too.
3. **One wrong arrow was reported twice.** Now once.
4. **A fourth house rule was reported twice.** Now once.

## Two new decisions (both answered 25 December)

- **A. Is the left-most deck on each page the current one?** **Answered 25 December: yes, and leave the other decks as they are for now.** So their 852 findings stay in the totals, and nobody needs to act on them.
- **B. What should happen to sessions with 7, 6 or 2 topics?** The rule allows 5, 4 or 3 (SD-181), but M02_LV01 has 7, M02_LV02 has 6 and M02_LV04 has 2. I had recommended regrouping the topics. **Answered 25 December: leave them as they are, and keep them flagged.**

## Ten open questions, with my recommendation

I picked these from `OPEN-QUESTIONS.md` because they change the most. The numbers are the ones used there.

| # | Question | I recommend | What it changes |
| --- | --- | --- | --- |
| 22 | Fix buttons never tried in Figma | Do the five-minute test in `FIX-BUTTON-TEST.md`, on a copy, first thing. | Opens the way to clearing 232 of the 249 findings. |
| 10 | Rebuild the old BIMC decks? | No. If one is still taught, start from the current ACP deck. (I first suggested archiving them. Vignesh, 25 December: leave them as they are for now.) | No repair time is spent on old decks. |
| 31 | Image playbook still gives the old picture radius | Update the image playbook to 24 / 16 / 8, as you decided. | Protects the largest group (601). Until then, people reading that playbook will keep making the same mistake. |
| 11, 33 | Playbooks do not match your border decision | Write it on page P021 and in the image playbook: screenshots and photos get a border, white cut-outs do not. | 323 "check" findings rest on it. Figma wins when the two disagree, so your decision should be in Figma. |
| 1 | Does the T20 topic summary stay? | Retire it as "ends every topic" and keep one summary at the end. | Removes a contradiction. The current decks already have no summary between topics. |
| 9 | Renumber older decks? | Leave the decks. Renumber the shared template library once. | 423 slides were marked "cannot tell" for their template. New decks would no longer have this problem. |
| 16 | "Value" text over "Rectangle 5" | Accept it as the template's design, after a quick look at one card. I would then silence it. | Removes a repeated "check" item from every page. |
| 12 | Templates miss the contrast target | Keep the target. Use Gray 500 for small labels on white (4.97 to 1) instead of Gray 400 (2.58 to 1; the target is 4.5). Leave the dimmed session cards. Warning and Success labels need a designer's choice. | Makes small labels readable in every new deck. |
| 37 | Video at 60 or 25 frames per second? | Use 25 for YouTube, as in your handoff, and record at 25 too, because 60 does not divide evenly into 25. Keep 60 for videos that are not for YouTube. | Every video answer now says "not decided". |
| 47 | Where are the Novatr for Work design rules? | If they were never written down, say so. Then confirm the rules from your handoff one by one, in one sitting. | Finishes most of the last open milestone in Part A. |

## What to know about these numbers

- **The full run was done on 24 December, before the linter fixes.** It covered all eight pages, 1,312 slides and every check: 1,249 must fix, 941 check, 2,096 notes. No check crashed.
- **The corrected totals are calculated, not a second live run.** I replayed the changed checks on the saved results. The same replay with the old checks gave the old numbers exactly. "Check" findings drop from 941 to 933.
- **I looked at samples, not at all 1,101.** "About 1,070 real" assumes the rest of each group is like the ones I saw.
