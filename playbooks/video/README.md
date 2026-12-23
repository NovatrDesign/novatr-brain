# Video playbook

Rules for videos. There are two sources, for two kinds of video.

1. **Marketing, social and general videos:** [Video Production Playbook](https://www.figma.com/design/gZW92mNsYaCUWlNuevXCPK/Video-Production-Playbook), page "Playbook", published 1 January 2024. Rules VD-001 to VD-028.
2. **Course and session recordings:** the Video kit (V01 to V04) on page P140 of the [Learning Design Playbook](https://www.figma.com/design/HsY3BURFNTqquTrWf8TBQJ/Learning-Design-Playbook). Rules VD-029 and VD-030.

Extracted 2026-12-23. 30 rules, all checked against Figma.

## In short

- Ratios 16:9, 1:1, 9:16. Minimum 1920 × 1080. H.264, .mp4 (VD-001 to VD-004).
- File naming starts with the date: YYYYMMDD (VD-007).
- Lower thirds: name, then role and company; shown the first time the speaker appears (VD-009 to VD-012).
- Subtitles: General Sans Semibold 50, white, bottom middle (VD-014).
- Lists of allowed and banned transitions and effects (VD-015, VD-016).
- Music is instrumental only; a fixed clean-up order for voice-over audio (VD-023, VD-024).
- Session recordings use Figtree and track colours instead, so the video matches the slides (VD-029).

## Questions for Vignesh

1. **Frame rate conflict.** The Video Production Playbook says everything is made at **60 fps** (VD-002). Your handoff says YouTube delivery is **4K at 25 fps** (MO-001). The playbook is from January 2024, so it may be out of date. Which one stands? I have left both active and flagged. Resolution differs too: the playbook's standard export preset is 1920 × 1080 (VD-004), though it lists 4K as allowed (VD-001).
2. **Is the Video Production Playbook still current?** It is two years old and lists General Sans, Inter and Clash Grotesk as fonts, which the newer Read guidelines ban for Read assets. The Learning Design Playbook itself lists "marketing vs session video typefaces" as an open decision.
3. **Blur.** The playbook allows blur "within reasonable limits" (VD-016); your motion starter rule says product animations do not rely on blur (MO-003). I read these as different cases (videos in general vs product animations). Correct?
4. **Thumbnail sizes.** On pages 85 and 86 two columns sit side by side, and the text order does not say for certain which size belongs to which heading. I matched them by content (VD-022). Please check.
5. **Video kit sizes.** P140 names the four templates V01 to V04 but gives no sizes or positions. They live on a Video Kit page. Say if you want them extracted.
6. **"Learning Design Playbook_Video" file.** This looks like an older copy of the Learning Design Playbook (v1.1, with templates up to T47 and a "T19 Summary cards" page that the current playbook no longer has). I took nothing from it. Is it safe to ignore?
7. **Pages not read** in the Video Production Playbook file: For Mentors, Assets, Typography, Colors & Gradients, Iconography, For Print, Workspace. Say if any of these hold rules you want.

One thing left out on purpose: page 95 shows a shared account log-in. Log-ins do not belong in this repo.

## All rules

| ID | Rule | Check | Source |
| --- | --- | --- | --- |
| VD-001 | Acceptable aspect ratios: 16:9, 1:1 and 9:16. Resolutions for 16:9: 1920 × 1080 (minimum), 2560 × 1440, 3840 × 2160. For 9:16: 1080 × 1920, 1440 × 2560, 2160 × 3840. For 1:1: 1080 × 1080, 1920 × 1920, 2560 × 2560. | automatic | Page 55 |
| VD-002 | All videos are ideally recorded, edited and animated at 60 fps. All animation projects are executed at 60 fps. If footage exists only at a lower frame rate (minimum 24), set the main sequence to 60 fps and use Optical Flow time interpolation on each clip and on export. | automatic | Page 55 |
| VD-003 | Video codec H.264. Format .mp4 only; .mov only when an alpha channel is needed. Encoding: Variable Bitrate (VBR), 1 pass; target bitrate between 2 and 25 Mbps. Record footage at the highest bitrate available. | automatic | Page 56 |
| VD-004 | Standard export preset. Video: H.264, 1920 × 1080, 60 fps, progressive, VBR 1 pass, target 12 Mbps. Audio: AAC, 320 kbps, 48 kHz, stereo. | automatic | Page 61 |
| VD-005 | Raw footage is at least 1920 × 1080 so no upscaling is needed. Never up-res footage by simply scaling it up. Final videos are graded to natural colours: not over- or under-saturated. | needs a person | Page 57 |
| VD-006 | Ballpark video lengths and file sizes by video type. | needs a person | Page 53 |
| VD-007 | File naming. Raw files: YYYYMMDD_word_word_word_### with the FILMING date. Edited files: YYYYMMDD_title of video_version### with the DEADLINE/RELEASE date; include DRAFT in the name until final. Underscores instead of spaces; 2–3 words when possible; names describe the content. | automatic | Page 58 |
| VD-008 | Delivery. Novatr team members deliver: the final MP4, the video script (voice-over and on-screen text) and a zip of all other assets. External designers and agencies deliver final videos in two sizes (HD 1080 and HD 720, .mp4), the script, a source file zip, a super-less master (full resolution without graphics) plus the full version, logos and overlays separately with alpha, and licence files for stock images, video and music. | needs a person | Page 59 |
| VD-009 | Lower thirds: text stays inside the title-safe area; three elements (name; designation or expertise; firm, company or course); appears the first time the speaker is seen; stays up about 3 seconds per line. Name is the first line, bold, the largest text. The second line is regular or medium weight. | needs a person | Page 49 |
| VD-010 | Lower third content by speaker type. Learners/alumni: name; designation, course and cohort. Mentors/IGs: name; designation/expertise, firm/company. Hiring partners: name; designation, firm/company. Internal team: name; designation, Novatr. Other collaborators: name; designation/expertise, firm/company/course. | needs a person | Page 50 |
| VD-011 | Lower third photograph: a high-quality photo of the speaker inside the Novatr O element, background removed along the silhouette. If no photo is available, delete the O element and adjust the text inside the rounded rectangle. | needs a person | Page 51 |
| VD-012 | Lower third don'ts: no underline or italics; no multiple fonts in the same lower third; never placed directly on top of the subject. | needs a person | Page 52 |
| VD-013 | Supers and graphic overlays (marketing and social videos): Clash Grotesk, maximum 120 px, minimum 45 px. A solid colour or gradient layer with suitable opacity may sit behind for readability. Use graphic overlays only when they help tell the story. | needs a person | Page 52 |
| VD-014 | Subtitles (horizontal and square videos): General Sans Semibold, size 50, bottom-middle zone, white fill, shadow 50% opacity, 135°, 5 px distance, 3 px size, 30 px blur. Subtitles are a legibility tool and are not affected by animation or video effects. Keep them clear of social platform UI. For YouTube, also export the subtitle track as a separate .srt file. | automatic | Page 79 |
| VD-015 | Acceptable transitions: dissolve, match cut (highly recommended), clean cut, zooms, fade to white/black, slide and reveal, and light leak only if absolutely necessary (only between stock footage in a natural setting, never in animated sequences). Not acceptable: 3D transitions, swirl, wipes, checkerboard, page roll/turn, blinds. | needs a person | Page 77 |
| VD-016 | Acceptable effects: vignettes, blur and sharpen within reasonable limits, glow, motion tile, stabilise footage, and lens flare only if absolutely necessary. Not acceptable: extreme slow motion or time-lapse, filters that significantly alter the natural look, harsh glitch effects, fish-eye distortion, heavy pixelation, distracting particle effects, excessive tilt-shift, excessive motion blur. | needs a person | Page 78 |
| VD-017 | No watermarks from any other company or creator. Third-party footage is credited by citing the source with the Source Text template (a 1920 × 1080 static frame); the source text must not interfere with the visual underneath. | needs a person | Page 76 |
| VD-018 | Logo: use the static logo frames (horizontal, square, vertical) and the motion logo reveal and outro (horizontal and vertical) from the After Effects project. Never alter brand visual elements like the logo or favicon. | needs a person | Page 62 |
| VD-019 | Call-to-action screens ideally have a button-click animation followed by the Novatr logo reveal. Static backgrounds are of four types: colour fill, gradient, grid, patterns/elements. Motion backgrounds have three elements: Novatr wordmark logo, pattern overlay, moving gradient underlay. | needs a person | Page 81 |
| VD-020 | Video Production Playbook fonts: General Sans, Inter, Clash Grotesk and Figtree. Course colour palettes: BIM Architecture: Purple and Primary; BIM Civil: Teal; Master Computational Design: Blue and Blue Dark. | needs a person | Page 66 |
| VD-021 | Stock assets (photos, videos, music) are used judiciously so the video does not drift from the brand style. Every music track and stock asset needs a valid licence. | needs a person | Page 83 |
| VD-022 | Thumbnails. Course videos: 1920 × 1080, font 60–120 px. Instagram reel / YouTube shorts: 1080 × 1920, font 45–150 px. YouTube videos: 1280 × 720, font 25–100 px. Livestreaming videos: 1280 × 720, font 21–70 px. Background: Novatr gradient with pattern overlays if required. | automatic | Page 84 |
| VD-023 | Voice-over audio workflow, in this order: assemble clips in a new sequence; gain up to 12 dB; Parametric Equalizer with high-pass on; DeEsser and Dynamics if required; Dereverb if there is echo; Hard Limiter (maximum amplitude −0.3 dB); Denoise (up to 70%); export as .mp3 or .wav; re-import and align. Never apply audio effects directly on the final sequence. | needs a person | Page 28 |
| VD-024 | Voice-over: clear, at about 150 words per minute, with natural modulated tone. Music: instrumental only, never tracks with lyrics; genre fits the mood; no metal, rap or dubstep. Starting levels for music: gain −15 dB, volume −5 dB. Sound effects only for subtle effect, synced and never peaking. No funny noises or laugh tracks. | needs a person | Page 29 |
| VD-025 | Mentor recordings: 16:9 at 1920 × 1080; external webcam at eye level with the eyes about one third from the top of the frame; plain white wall behind; no natural light, ring light in front plus one more artificial light; quiet room and an external USB microphone; sit 45–60 cm from the screen; lectures between 5 and 10 minutes; name the file by module and live session number. | needs a person | Page 92 |
| VD-026 | Recording guidelines for shoots: test lighting and audio before shooting; stabilise the camera; always get a landscape recording of the subject for the most versatility; record backup footage and audio; enforce the dress code. | needs a person | Page 87 |
| VD-027 | Characters and animation: character rigs are built in Adobe Illustrator with limbs, body parts and accessories on separate named layers and joints as overlapping circles, then animated in After Effects (Duik Angela). Devices are flat 2D (mobile, laptop, desktop mockups). Background objects have minimal animation that never overpowers the scene. | needs a person | Page 25 |
| VD-028 | Video don'ts: no emojis; no shape-reveal or 3D transitions; no black bars to fake widescreen; do not over-sharpen, over-contrast, oversaturate or undersaturate; no vignettes or effects unless they add value; no poor-quality assets; do not assume you will fix it in post; no spelling, grammar or punctuation errors. | needs a person | Page 24 |
| VD-029 | Two video styles. Marketing and social videos follow the Video Production Playbook (General Sans, Clash Grotesk, its lower thirds and subtitles). Course and session recordings use the session video kit so the video matches the slides: Figtree, track colours, the same dark backgrounds. | needs a person | P140 |
| VD-030 | Session video kit has four templates: V01 Chapter card, V02 Mentor lower third, V03 Subtitle, V04 End card. Chapter cards (V01) go at every topic start; the lower third (V02) appears once, at the mentor's first appearance. V03 subtitles keep the Video Playbook geometry (one bar per line, radius 16, 2 lines max); only the typeface and colour change. | needs a person | P140 |

The rules themselves live in `rules.json` in this folder. After editing, run `npm run build:rules`.
