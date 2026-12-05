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

- `maestro.log` — suite execution log
- `recipedia-app-logs.txt` — in-app log file (last launch only); `app-logs/launch-NN-pid<pid>.txt` — app log per launch
- `xctest_runner_*.log` — iOS XCTest driver log

Only failed flows and flaky passes (passed after a failed retry attempt) keep their `<flow name>/` folder; app logs
are always kept.

Use the `e2e-ci-debugger` agent or `/e2e-debug` skill for CI failure triage (Claude Code only).
