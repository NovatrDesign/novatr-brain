# Skills

Skill files tell an AI session which parts of the Brain to load for which task, so it does not have to read the whole repo. Each skill is a folder with one `SKILL.md`.

| Skill | Use it for | Loads |
| --- | --- | --- |
| `session-deck-rules` | Live-session slide decks: templates, agenda, colours, type, flow | `playbooks/session-decks/`, `brand/learning-content/` |
| `read-asset-rules` | Read assets: the nine types, canvas, type, components, QA | `playbooks/read-assets/` |
| `image-rules` | Any image: route, slots, prompts, QC | `playbooks/imagery/` |
| `video-rules` | Videos and motion: specs, lower thirds, subtitles, audio | `playbooks/video/`, `playbooks/motion/`, `brand/youtube/` |
| `novatr-for-work-rules` | Novatr for Work design (all rules still unverified) | `playbooks/novatr-for-work/`, `brand/novatr-for-work/` |
| `deck-qa` | Checking a built deck or Read asset with the Playbook Linter, and reading its findings | `linter/README.md`, `linter/SNAPSHOT.md` |
| `brain-upkeep` | Adding or changing rules, decisions, handoffs | `README.md`, `CLAUDE.md`, the playbook and `brand/` files being changed, `decisions/`, `handoffs/` |

## How they are picked up

- **Claude Code** in this repo finds them by itself: `.claude/skills` is a link to this folder.
- **Other chats** (for example a claude.ai project): upload the skill folder, or paste the `SKILL.md` text, together with the files it names.

## The rule finder

All skills use one small command to pull out just the rules needed:

```bash
npm run find -- --template T08
```

```bash
npm run find -- --playbook read-assets --tag qa
```

Run `npm run find` with nothing after it to see all options. It only reads `rules/rules.json`; it changes nothing.

## Test record

See `TESTS.md` for the sample questions each skill was tested with and the results.
