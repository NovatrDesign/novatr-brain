# Snapshot format

A snapshot is a plain description of slides and Read assets: sizes, positions, colours and text, nothing else. The checks in `linter/checks` only ever look at snapshots. That is why the same checks run in three places:

- inside Figma (the plugin makes the snapshot from the open page),
- on the command line (`npm run lint:snapshot -- file.json`),
- in any other tool that can write this format, for example the Learning Units Engine checking a deck it has just built.

The plugin's **Download snapshot** button writes this file. A worked example is `linter/test/sample-snapshot.json` (written by the tests).

## The file

```json
{
  "format": "novatr-linter-snapshot-1",
  "page": "name of the Figma page (optional)",
  "slides": [ { …slide… } ],
  "assets": [ { …Read asset… } ]
}
```

A plain list of slides (`[ {…}, {…} ]`) is also accepted.

## A slide or a Read asset

| Field | What it is |
| --- | --- |
| `id`, `name` | Any unique id, and the frame's name (`BIMA_M08_LV01_07`) |
| `width`, `height` | 1920 × 1080 for a slide; about 2352 wide for a Read asset |
| `fills` | Visible fill colours of the frame, as hex, bottom to top |
| `clips` | `true` when "Clip content" is on |
| `layoutGrids` | Number of visible layout grids on the frame |
| `layoutMode` | `VERTICAL`, `HORIZONTAL` or `NONE` (auto-layout) |
| `template` | Template code, `T08`, or `null` when not known |
| `templateName` | Full template name, for example `T07 · Module sessions (B · Last session)` |
| | When `templateName` has a title, the checks trust the title over the number (a library may be numbered differently from the playbook). |
| `templateOffset` | `{ "x": 0, "y": 0 }`: where the template sits inside the slide |
| `nodes` | Every visible layer, parents before children, in layer order (bottom first) |

## A layer (`nodes`)

All positions are measured from the top-left corner of the slide.

| Field | What it is |
| --- | --- |
| `id`, `parentId` | `parentId` is `null` for layers directly in the frame |
| `name`, `type` | Layer name and Figma type (`TEXT`, `FRAME`, `RECTANGLE`, `INSTANCE`, `VECTOR`, …) |
| `x`, `y`, `width`, `height` | The layer's box |
| `fills` | Visible fill colours as hex |
| `hasImageFill`, `imageScaleMode` | `true` for a picture; `CROP`, `FILL` or `FIT` |
| `stroke` | `{ "hex": "#D0D5DD", "weight": 3, "align": "INSIDE" }`, or left out |
| `cornerRadius`, `cornerSmoothing` | A number, or `null` when corners differ; smoothing is 0 to 1 |
| `opacity`, `clips` | Layer opacity (0 to 1); `true` when the layer clips its content |
| `shadows`, `layerBlur`, `blendMode` | Number of shadows; blur radius; blend mode when it is not normal |

Text layers add:

| Field | What it is |
| --- | --- |
| `characters` | The text |
| `fonts`, `fontStyles`, `fontSizes` | Families, styles (`Bold`) and sizes used in the layer |
| `textStyles` | Names of the text styles used (`""` for text with no style) |
| `textColors` | Text colours as hex |
| `decorations` | `UNDERLINE` or `STRIKETHROUGH`, when used |
| `tracking` | Letter spacing, in percent of the font size |
| `alignH`, `alignV` | `LEFT` / `CENTER` / `RIGHT`, `TOP` / `CENTER` / `BOTTOM` |
| `ink` | The box of the drawn letters (smaller than the text box). Width 0 when the text is cut off completely. |

Leave out anything you do not know. A check that needs a missing field stays quiet; it does not guess.

## What comes back

Each finding: `{ check, rules: ["SD-048"], level: "error" | "warning" | "info", slideId, slideName, nodeId, message, fix? }`.
`fix` is data that says what to change (`{ label, nodeId, set: { cornerRadius: 16 } }`); only the Figma plugin applies it.
