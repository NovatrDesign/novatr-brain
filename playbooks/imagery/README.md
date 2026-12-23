# Imagery playbook

Rules for every image used in learning assets: when to generate one, when to capture, build or source it instead, how it sits on a slide, and the prompts to use.

- Source (Figma): [Novatr Image Generation Playbook](https://www.figma.com/design/Zy4BYrf4eUBn7cVOnSdv4w/Novatr-Image-Generation-Playbook), page "📘 Image Generation Playbook v3.0" (5 Nov 2026), pages IG001 to IG084. Extracted 2026-12-23.
- v3.0 replaces all earlier drafts (its own decision 5). The archive pages in the file were not read.
- 36 rules (IM-001 to IM-036), all checked against Figma.
- `prompts.json`: the 30 prompts (P01 to P30) copied word for word, each with its negative prompt, tool settings and a Novatr example.

## In short

- Six image rules apply to every image: no text inside, no annotations inside, stay faithful to the reference, category-specific prompts, nothing unnecessary, real things stay real (IM-001 to IM-005).
- Decide the route first: **generate, capture, build in Figma, or source** (IM-006, IM-007). Software screens, drawings, logos and named buildings are never generated.
- Slide images sit in fixed slots; generate at the slot ratio and 2× its size (IM-008).
- A border means "this is a screenshot": 3 px Gray 300. Photos and renders have no border (IM-009).
- Labels go on top of the image as Figma layers, never inside it (IM-014).
- Every generated image is marked "AI-generated" and logged with its prompt, tool and seed (IM-033).
- Two QC checklists: for the image itself (IM-034) and for the image on the slide (IM-035).

## Differences found (Figma wins; please tell me which side)

1. **Template codes.** The image playbook uses an older template numbering, one higher than the current Learning Design Playbook from T19 onwards (it says T24 for Concept split, which is now T23; T40 for Session introduction, now T39). In the rules I translated the codes to the current numbering by matching template names. `prompts.json` keeps the codes as written. Please confirm the translation, or update the image playbook.
2. **Image corner radius.** The image playbook says "16 default, 32 for half-slide cards and heroes, 24 for wide strips, 12 / 8 for small crops" (IG016). The Learning Design Playbook says radius goes by the shorter side: 24 / 16 / 8 (SD-048). I did not record the image playbook's radius values as a rule until you say which stands.
3. **Accent tint.** The image playbook says the accent tint is "standard" on generated and photographic concept images (IM-012). The Learning Design Playbook calls it "optional" (SD-106, SD-149).
4. **Border on photos.** The image playbook says photos, renders and cut-outs get no border (IM-009). The Learning Design Playbook says "images and screenshots" get the 3 px border (SD-019).
5. **Slot size.** The 7:8 card is 861 × 980 here; Draft 2 of the Learning Design Playbook fixes the session intro image at 860 × 980 (SD-009).

## All rules

| ID | Rule | Check | Source |
| --- | --- | --- | --- |
| IM-001 | No text inside images: no words, letters, numbers, typography, captions or pseudo-text. Put every label in the layout around the image. | needs a person | IG008 |
| IM-002 | No annotations or overlays inside a generated image: no labels, callouts, arrows, pointers, legends, dimensions, UI overlays or diagram marks. | needs a person | IG008 |
| IM-003 | Stay faithful to the reference: match the category's subject, composition, viewpoint, lighting, colour, materials and rendering style. Prompts are category-specific: never force one look onto every category. | needs a person | IG008 |
| IM-004 | Add nothing unnecessary: no extra props, decoration or background detail unless the reference has it or the lesson needs it. | needs a person | IG008 |
| IM-005 | Real things stay real: never generate software screens, real drawings, logos or named buildings and landmarks. Mark AI-generated images "AI-generated" in the file. | needs a person | IG008 |
| IM-006 | First decide the route for every image. Generate: photography, editorial scenes, isometric scenes, 3D model visuals, product cut-outs, characters, sketch art, materials, scale figures. Capture: software UI, Revit/CAD viewports, 2D technical drawings. Build in Figma: labelled diagrams, infographics, process flows, colour scales, icons. Source: logos and standards marks, named buildings and landmarks, third-party artwork. | needs a person | IG012 |
| IM-007 | Choosing the route by lesson moment: a software step is always captured; a model or element concept is captured first and generated only for generic, non-software concepts; a labelled process, comparison or stage list is built in Figma, not an image; mentor portrait, projects and company logos are sourced; a named product, project or published figure uses the official image with a credit line. | needs a person | IG013 |
| IM-008 | Slide image slots. Generate or export at the slot's ratio and at 2× the slot size (a 7:8 card → 1722 × 1960). Never stretch; crop only (CROP scale mode). | automatic | IG015 |
| IM-009 | Border means "it is a screenshot": screenshots get Gray 300, 3 px, inside. Photos, renders, cut-outs and illustrations get no border. | automatic | IG016 |
| IM-010 | Image treatment on slides: no drop shadows (the company-logo tile is the only exception), no rotation, no polaroid frames, no gradients over images except the K01 50% overlay. Keep the subject clear of the outer 5% of the slot. | automatic | IG016 |
| IM-011 | One look per slide: all images on one slide share a category and finish. Across consecutive build slides an image keeps its position, scale and crop; only its state changes. | needs a person | IG016 |
| IM-012 | Image states. Accent tint (accent 500, blend COLOR) is standard on generated and photographic concept images; never on screenshots, mentor or project photos, safety-red products or the illustration set. Greyed state: Gray 100 COLOR layer for an inactive step. Dimmed for builds: opacity 30–40% until revealed; never hidden. | automatic | IG017 |
| IM-013 | An image that may be tinted must be mid-key and close to neutral: no strong colour casts, no pure black or white areas. Images placed on a tinted card can use MULTIPLY so their white background disappears. | needs a person | IG017 |
| IM-014 | Labels go on top of images as live Figma layers, never inside: hand notes (Catways 32–60, accent 500, curved arrow, max two per slide), Callout Labels, Number Badges, Highlight boxes, and pills above a series. Leave 15–20% clear space on the side where labels will sit, keep parts you will point at unobstructed and large, and use a plain or softly blurred background. | needs a person | IG018 |
| IM-015 | Concept images for the 7:8 card (861 × 980): vertical composition, subject centred and filling 70–80% of the height, nothing important in the outer 5%, one large simple subject, plain or softly blurred background. Generate at 7:8 (or 4:5 and crop), 1722 × 1960 px or larger. | needs a person | IG019 |
| IM-016 | Dark slides carry no photos: section statements, Revit cues, breaks and Q&A (T11, T13, T14, T21) show only the illustration set, never photos, screenshots or diagrams. Light statements (T12) have no image. Never generate a background, texture or gradient for a slide: backgrounds are brand assets from the Background / Dark component. | automatic | IG020 |
| IM-017 | Full-bleed photos are only for vision, industry or motivation moments (K01): a calm, low-detail photo with a 50% dark overlay on the text side; white text over the darkest third. | needs a person | IG020 |
| IM-018 | Plan first: write the image list from the slide plan before generating anything. Most images in a session are captures, fixed assets or reuses. Generate only for: session intro hero, discussion, concept, definition (product cut-out), comparison series, Let's think / checkpoint, and vision / industry slides. | needs a person | IG021 |
| IM-019 | Track colour in imagery: one accent per image, written into the prompt as [track accent]. ARCHI #7A5AF8, prompt word "soft violet"; MEP #F63D68, "rose pink"; CIVIL #15B79E, "teal". Never grade the whole image. Screenshots and captures are never recoloured; mentor and project photos are never tinted. An image with two accent colours, or the wrong track's accent, fails QC. | needs a person | IG022 |
| IM-020 | The session illustration set is a small, fixed set of flat-vector scenes, reused and never regenerated: presenter at a screen (T13 Revit cue), learner with phone and music (T14 Break), rating scene (T22 Feedback), hands-and-puzzle artwork (T02 Welcome). Never redraw, re-pose or crop a scene; keep it at the template position. Recolour the whole scene by track. | needs a person | IG024 |
| IM-021 | No other characters on slides: stock or third-party flat characters are replaced with a scene from the illustration set, or a new scene drawn in its style. The v1 character and cartoon prompts are retired for slides. | needs a person | IG024 |
| IM-022 | Mentor imagery is sourced, never generated. Portrait: a real photo of the mentor, background removed, shoulders up, looking at the camera, at least 1500 px tall, in an accent 300 card with the head breaking out above. Project photos: the mentor's own (or credited) photos, radius 16, no tint, no border, one Catways caption each. Company logo: official file only, never redrawn or recoloured. | needs a person | IG025 |
| IM-023 | Capture rules: use the program file or an approved sample model; screen at 100% scale, clean workspace, default theme; crop to the area being taught; export PNG at 2× the placed size; hide personal data, licences, file paths and client names; match the software version taught in the course; add highlights and callouts in Figma, not on the capture. | needs a person | IG027 |
| IM-024 | Build in Figma anything a learner reads: every label is live text, spell-checked and editable; leader lines and arrows are vectors, not generated; numbers and units are checked by the SME; one idea per diagram with a 10% clear margin. A generated image may be the base layer; all text goes on top. | needs a person | IG028 |
| IM-025 | Sourced images: use the owner's official media kit, or licensed stock or Wikimedia Commons with a clear licence; keep the original file and its source link; add a credit line in the asset; log the source in the asset's image sheet; never redraw, recolour or distort a logo or mark. If you cannot license it, use a generic generated alternative. | needs a person | IG029 |
| IM-026 | Every prompt follows the 10-part formula, in this order: 1 Category & medium; 2 Subject; 3 What it must teach; 4 Setting; 5 View; 6 Light & mood; 7 Palette + track accent; 8 Slide wording; 9 Slot & label space; 10 No text. | needs a person | IG031 |
| IM-027 | Add the universal negative prompt to every image, on top of the prompt's own negative. | needs a person | IG032 |
| IM-028 | Change one thing at a time when making variations. For a series or a build sequence, save the prompt and seed of every approved image, reuse both, and change only the [bracket] that should differ. | needs a person | IG032 |
| IM-029 | Pre-generation check: the image teaches the point of the slide and does not just decorate it; the view type is right for the idea; the geometry will survive an SME's look; the palette is neutrals plus at most one track accent; every label will be live text in Figma; if it is not a real capture, it is clearly illustrative and logged as AI-generated. | needs a person | IG032 |
| IM-030 | Tool syntax. ChatGPT: no negative field, add a final line "Avoid: …"; ask for the shape in words. Midjourney: add --no with the negative list and --ar for the ratio, --style raw for a plainer result, parameters at the very end. Adobe Firefly: negative words in the Exclude option; choose the aspect ratio in settings; set Content type to match the category. Stable Diffusion: negative list in Negative prompt; set width × height; fix the seed for a matching series. | needs a person | IG033 |
| IM-031 | Slot presets are added to the end of any category prompt for a session slide. Two modifiers go on every slide image: Zoom-safe and Tint-ready. Make 4 options and keep the seed of the one you pick. | needs a person | IG034 |
| IM-032 | The prompt library has 30 prompts (P01 to P30) in these groups: photography, editorial scenes, isometric scenes, 3D model visuals, product cut-outs, the illustration set, concept sketch, materials, scale figures. Full text in prompts.json. | needs a person | IG035 |
| IM-033 | Every generated image that reaches a slide is logged (one sheet per module, kept next to the deck): layer name, prompt ID + filled brackets, full prompt + negative, tool · model · seed, slot · export size, track, QC result, status. Search the log and reuse before you generate. | needs a person | IG076 |
| IM-034 | Image QC before use (six groups). A fail in groups 1–3 means regenerate; the rest can be fixed in Figma. | needs a person | IG078 |
| IM-035 | Slide QC (six more groups), checked on the slide at the size learners will see it. | needs a person | IG079 |
| IM-036 | Do: export a real Revit or Navisworks 3D view for model concepts; show variants as a series with identical view, scale and light; reuse the topic's images as summary thumbnails with the same crop; credit sourced figures on the slide; write an exact placeholder description when the image is not ready. Don't: put a full-window screenshot in a slot; stretch an image to fill a slot; add drop shadows, frames or rotation; use a generated image with baked-in labels, fake text or the wrong track colour. | needs a person | IG080 |

The rules themselves live in `rules.json` in this folder. After editing, run `npm run build:rules`.
