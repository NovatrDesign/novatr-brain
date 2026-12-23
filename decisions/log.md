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
