# Validating and Debugging

## Validating Flows with the Maestro MCP Server

**Every new or edited flow is validated live before it is done**: reading source
and screenshots does not prove a selector resolves. The Maestro MCP server is
registered in `.mcp.json`.

Workflow: `list_devices` → `inspect_screen` (read the real hierarchy; never
author a selector from a screenshot, which invents text for icon-only nodes) →
`run` (the flow, or inline YAML chunks; `run` validates syntax).

**Never launch or reload the app.** The local target is a dev build: `launchApp`
lands in the Expo dev-client launcher. Committed cases and `ci/` wrappers count,
as they chain `flows/setupTest.yaml`. Device choice, Metro bootstrap and what to
do when a step needs a relaunch: `.claude/docs/device-dev-build.md`.

## Troubleshooting

| Symptom                               | Cause / fix                                                                                                                                      |
| ------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------ |
| `Element not found`                   | TestID changed, element off-screen (`scrollUntilVisible`), too early (`extendedWaitUntil`), or wrong screen                                      |
| `Flow file does not exist`            | `runFlow.file` is relative to the **current file** — count the `../` levels                                                                      |
| `${VAR}` appears literally            | Missing `env:` on the caller, or a command that does not interpolate (`addMedia`)                                                                |
| OCR picked the wrong image            | Check the asset's EXIF date/offset order (see [OCR](ocr.md)), `galleryPhotoCount`, `modalImageCounter` and the `RECIPE_NAME`/`FIELD_NAME` values |
| Platform block skipped                | `when: platform:` needs `Android` / `iOS`, capitalised                                                                                           |
| Assertion passes locally, fails on CI | A missing barrier — see [Text Input Rules](text-input.md#text-input-rules) and [Re-render Barriers](writing-rules.md#re-render-barriers)         |
| Intermittent                          | Infrastructure only (ANR, simulator load): the [CI retry wrapper](ci.md#ci-retry-mechanism) absorbs it. Anything else: find the missing barrier  |

Maestro docs: https://docs.maestro.dev/
