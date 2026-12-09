---
paths:
  - 'tests/e2e/**'
---

# E2E Tests (Maestro)

Writing or fixing flows: follow `tests/e2e/guides/writing-rules.md`. Then by
task:

| Task                                  | Guide (`tests/e2e/guides/`)      |
| ------------------------------------- | -------------------------------- |
| New case or suite, testIDs            | `structure.md`                   |
| Recipe form, typing, keyboard, search | `text-input.md`                  |
| Platform splits, coordinates, swipes  | `platforms.md`                   |
| OCR / locale / CI wrappers, smoke     | `ocr.md` / `locale.md` / `ci.md` |
| Validate live, troubleshoot           | `debugging.md`                   |

After editing flows/cases/asserts: `maestro check-syntax <edited .yaml files>`
must pass before any device run (`pnpm e2e:check-syntax` = all flows; CI runs it
too). Suite configs (`tests/e2e/*.yaml`) aren't flows: don't pass them.

CI failure triage: `e2e-ci-debugger` agent or `/e2e-debug` skill (Claude Code
only); artifact layout is in the agent.
