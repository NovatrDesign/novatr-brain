# Novatr for Work design rules

Design rules for Novatr for Work, the hiring product. The copy and asset guidelines are out of scope.

- Source of the rules: the handoff of 2026-12-23 (six starter rules).
- Figma file given: [Novatr | for work - Landing Page Explorations](https://www.figma.com/design/k3LSYR8jGp0aHvGSz7rWdr/Novatr-%7C-for-work---Landing-Page-Explorations). It holds page designs (landing page versions, challenge pages, print, decks). **It has no written rules page**, so no rule could be confirmed word for word.
- What I did instead (2026-12-23): read two designs and compared them with each rule. The landing page "v04 · Full page" (30 Nov) and "Challenge Pages - 10th DEC".
- **All six rules stay "not verified"** until Vignesh confirms. What Figma shows is written in each rule's `notes` and summarised below.
- Values read from Figma (text styles, colours, spacing, radius) are in `brand/novatr-for-work/tokens.json` under `observed_in_figma`.

## Rules and what Figma shows

| Id | Rule (from the handoff) | Seen in Figma | Match? |
| --- | --- | --- | --- |
| NFW-001 | Use only two fonts: Figtree, and Marjorie as the italic accent. | Figtree everywhere. An italic serif accent is used, but the tool could not name it as Marjorie. The Challenge page also uses Inter for its smallest captions. | Partly |
| NFW-002 | Figtree letter spacing is between −2% and −4%. | Landing page: −2% on body, about −4% on headings, −4.5% on the hero heading. Challenge page: −2 on headings, 0 on body. | Partly |
| NFW-003 | Use the Mist blue palette. Do not use the Gold scale. | Nothing named "Mist" found. Challenge page uses "Blue dark" and "Gray Cool". No Gold seen. | Cannot tell |
| NFW-004 | Grid: 12 columns, 16 px gutters, 1440 px frame, 80 px margins. | 1440 frames: yes. 80 px margins on the Challenge page; 96 px on the landing page section read. Columns and gutters cannot be read. | Partly |
| NFW-005 | H1 is 40/48 Medium. Subtitle is 20/28. | Challenge page: H1 style is 48/56 Medium; 40/48 Medium is the H2 style. A 20/28 style exists (H6, SemiBold). Landing page hero heading is about 107 px. | Differs |
| NFW-006 | Use UK spelling. | Not checked. | Not checked |

## Questions for Vignesh

1. **Where are the Novatr for Work design rules written down?** If there is a guideline page or file, please share the link. If the handoff is the only place, say so and I will mark the handoff as the source of truth.
2. **Which pages do the rules cover?** The starter values (80 px margins, 40/48 heading, 20/28 subtitle) look like the product pages (Challenge page), not the marketing landing page, which uses much larger type and 96 px padding.
3. **H1 size.** Figma's H1 text style is 48/56 Medium; your rule says 40/48 Medium (that is Figma's H2). Figma wins unless you say otherwise. Which is right?
4. **Mist blue.** Which colours make up the Mist blue palette? I found "Blue dark" and "Gray Cool" scales but nothing called Mist.
5. **Inter.** The Challenge page uses Inter for 10 px captions. Is that allowed, or a mistake to fix?
6. **Marjorie.** Please confirm the italic accent on the landing page is Marjorie (the tool shows a fallback font name).

The rules themselves live in `rules.json` in this folder. After editing, run `npm run build:rules`.
