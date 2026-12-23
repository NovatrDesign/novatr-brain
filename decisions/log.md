# Decision log

Newest first. Never delete an entry. When a decision is replaced, change its status to
`superseded` and name the entry that replaced it.

Format:

```
## YYYY-MM-DD: Short title
- Status: active | superseded by YYYY-MM-DD "title"
- Decided by: name
- Decision: what was decided, in plain words.
- Why: the reason.
- Affects: rule ids or folders.
```

---

## 2026-12-23: Session deck rules read from Draft 2 (26 Nov)
- Status: active (waiting for Vignesh to confirm Draft 2 is the approved version)
- Decided by: Claude, milestone 2
- Decision: The session deck rules are extracted from the page "📘 Playbook · Draft 2 (26 Nov)" in the Learning Design Playbook file (HsY3BURFNTqquTrWf8TBQJ), not from the older "📘 Playbook" page.
- Why: Draft 2 is the newer page and was made from Vignesh's feedback note on the canvas (3, 4 and 5-topic agenda, T07 versions, centred statements, 860 × 980 intro image). The handoff's starter rules match Draft 2.
- Affects: SD-001 to SD-180, `playbooks/session-decks/templates.json`, `brand/learning-content/tokens.json`.

## 2026-12-23: Correct Figma file for the session deck playbook
- Status: active
- Decided by: Vignesh Pillai
- Decision: The session deck playbook is the file "Learning Design Playbook" (HsY3BURFNTqquTrWf8TBQJ). The link in the handoff (Learning-Design-Repo, ECqp7tFFYKMZfflt6WjmYs) holds the finished decks and Read assets, not the rules.
- Why: The handoff link had no rules or templates in it.
- Affects: `playbooks/session-decks/`.

## 2026-12-23: Extra playbook folders for Novatr for Work and motion
- Status: active (proposed by Claude, waiting for Vignesh to confirm)
- Decided by: Claude, milestone 1
- Decision: Novatr for Work rules live in `playbooks/novatr-for-work/` and motion rules in `playbooks/motion/`, next to the four playbook folders named in the PRD.
- Why: The PRD lists starter rules for both but names no folder for them, and every rule must sit in a playbook folder for the build script to pick it up.
- Affects: NFW-001 to NFW-006, MO-001 to MO-003.

## 2026-12-23: Rule format extras
- Status: active (proposed by Claude, waiting for Vignesh to confirm)
- Decided by: Claude, milestone 1
- Decision: On top of the PRD's rule fields, rules may carry `tags`, `notes` and `superseded_by`, and `source` carries `verified` (true only once checked against Figma).
- Why: Tags let a session find "all agenda rules" quickly. `verified` shows which starter rules still need checking against the playbook.
- Affects: all rules.

## 2026-12-23: Novatr Brain started
- Status: active
- Decided by: Vignesh Pillai
- Decision: One repo holds every rule, design token and decision, readable by people and AI sessions. Layout and rule format as in the handoff and PRD of 2026-12-23.
- Why: Rules lived in Figma playbooks, chat history and people's heads; every new chat had to be told them again.
- Affects: whole repo.
