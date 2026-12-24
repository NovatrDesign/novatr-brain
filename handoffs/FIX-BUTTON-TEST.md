# Five-minute test of the Fix buttons

For Vignesh, Monday. The Fix buttons have never been clicked inside Figma by a person. Do this on a **copy** of a deck, never on the real file.

You need the Figma desktop app and the plugin installed (steps in `linter/README.md`, "Install").

## Before you start (1 minute)

1. In Figma's file browser, right-click the file "Structural Analysis with ETABS & STAAD.Pro" and choose **Duplicate**. Open the copy.
2. Go to the page that starts with **M01_LV01** (58 slides, the smallest page).
3. Choose **Plugins → Development → Novatr Playbook Linter**.

## The test (4 minutes)

| Step | Click | You should see |
| --- | --- | --- |
| 1 | **Check this page** | A list of findings within a few seconds. Roughly 15 "must fix" and 50 "check". No error message. |
| 2 | Any finding | Figma jumps to that layer and selects it. |
| 3 | In the search box, type `radius 32` | Only the pictures with corner radius 32 stay in the list (about 9). |
| 4 | **Fix** (it reads "Set radius to 24" or "Set radius to 16") on one of them | That picture's corners change. The list checks again and has one finding fewer. |
| 5 | Ctrl+Z (Cmd+Z on a Mac), once | The picture's corners go back to 32. |
| 6 | **Check this page** again, then **By problem**, then **Fix all … like this** on the radius group | The button changes to "Click again to change …". Nothing has changed yet. |
| 7 | The same button a second time | All pictures in that group change. A message says how many were changed. |
| 8 | Ctrl+Z, once | All of them go back in one step. |
| 9 | Clear the search. On a finding that says a picture "has no border", click **Fix** ("Set border") | The picture gets a thin grey border, drawn inside its edge. |
| 10 | **Hide** on any finding | It leaves the list. The window says one finding is hidden and lets you show it again. |
| 11 | **Download report (CSV)** | A file is saved. It opens in Excel or Google Sheets with one row per finding. |

## Tell me if any of these happen

- A Fix button changes the wrong layer, or more than one layer.
- A fix cannot be undone with one Ctrl+Z.
- The list does not refresh after a fix.
- The window shows an error, or stays empty.
- A number is very different from the ones above.

For each, note the step number and the slide name. Then delete the copy of the file.

Numbers above come from a read-only run on 2026-12-24. They can differ a little if the deck has been edited since.
