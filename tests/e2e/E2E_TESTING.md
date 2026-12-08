# E2E Testing Guide for Recipedia

Maestro E2E tests for the Recipedia React Native app. Written for AI agents and
developers editing flows in `tests/e2e/`.

| Doc                                             | Covers                                                                    |
| ----------------------------------------------- | ------------------------------------------------------------------------- |
| [Writing Rules](guides/writing-rules.md)        | How flows are written: flakes, waiting, selectors, setup, assertions      |
| [Structure](guides/structure.md)                | Suites, directory layout, `appId`, testID conventions, adding a case      |
| [Text Input and Keyboard](guides/text-input.md) | Typing helpers, keyboard toolbar chains, dismissal, search bar            |
| [Platforms and Geometry](guides/platforms.md)   | Platform-split flows, coordinate anchoring, swipes, drag, iOS share sheet |
| [OCR](guides/ocr.md)                            | Photo assets, picker order, OCR field flows                               |
| [Language and Region](guides/locale.md)         | `en/`/`fr/` asserts, decimal separators, the `locale-fr` suite            |
| [CI](guides/ci.md)                              | Retry wrappers, Android emulator settings, production smoke build         |
| [Validating and Debugging](guides/debugging.md) | Maestro MCP validation, troubleshooting                                   |

## Running Tests

```bash
pnpm run workflow:build-install::android  # build + install on the emulator

cd tests/e2e
maestro test . --config=settings.yaml # one suite
maestro test cases/settings/1_dark_mode.yaml       # one case, no retry
maestro test cases/settings/ci/1_dark_mode.yaml    # one case, with CI retry
```

Maestro docs: https://docs.maestro.dev/. Project-wide conventions: `AGENTS.md`.
