---
paths:
  - "tests/e2e/**"
---

# E2E Tests (Maestro)

Test suites in `tests/e2e/` — see `tests/e2e/E2E_TESTING.md` for full guide.

After editing flows/cases/asserts: `maestro check-syntax <edited .yaml files>` must pass before any device run
(`pnpm e2e:check-syntax` = all flows; CI runs it too). Suite configs (`tests/e2e/*.yaml`) aren't flows: don't pass them.

CI artifacts: `maestro-logs-android-<job>` / `maestro-logs-ios-<job>` — job = suite, or grouped suites joined by `+`
(one `<suite>/` folder each)

- `maestro.log` — flow execution log
- `recipedia-app-logs.txt` — app logs (logcat on Android, sim log on iOS)
- `xctest_runner_*.log` — iOS XCTest driver log

Use the `e2e-ci-debugger` agent or `/e2e-debug` skill for CI failure triage (Claude Code only).
