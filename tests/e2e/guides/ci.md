# CI

## CI Retry Mechanism

CI runs the wrappers in `cases/{feature}/ci/`, which repeat the original flow on
infrastructure flakiness (ANR dialogs, scroll variance, simulator load) without
hiding app bugs — the original is unchanged and is what runs locally.

```yaml
# cases/settings/ci/1_dark_mode.yaml
name: '1 - Dark Mode Toggle Flow'
appId: 'com.recipedia'
tags:
  - settings
---
- retry:
    maxRetries: 2
    file: '../1_dark_mode.yaml'
```

Copy the original's `name`, `appId`, `tags` and any `env:` defaults into the
wrapper.

## Emulator Settings (Android CI)

`.github/scripts/run-e2e-android.sh` applies these once the device is booted:

```bash
adb shell settings put global hide_error_dialogs 1   # no system crash/ANR dialogs
adb shell settings put global window_animation_scale 0
adb shell settings put global transition_animation_scale 0
adb shell settings put global animator_duration_scale 0
adb shell am force-stop com.google.android.apps.nexuslauncher
```

`hide_error_dialogs 1` stops new ANR dialogs (`Pixel Launcher isn't responding`)
from tripping visibility assertions, but not one already on screen: a launcher
ANR raised during boot stays until the launcher restarts, hence the
`force-stop`. Flows do not handle ANR dialogs: apply the same commands to a
local emulator.

## Production Smoke Build

`smoke` runs on the `production-maestro` EAS profile: `maestro` (release
R8/Hermes, installable APK / simulator build) plus
`EXPO_PUBLIC_DATASET_TYPE=production`, so CI proves the release build boots on
real seed data. It keeps the shared `com.recipedia` id because animations are
off (see `resolveIosBundleId` in `app.config.ts`). Jobs: `build-` /
`e2e-tests-{android,ios}-production-maestro`, internal only, skipped for
dependabot.

**Keep smoke dataset-agnostic**: ids and indices (`RecipeCards::1::Cover`),
never a recipe title; production seed data differs from the test dataset. Only
dataset-agnostic asserts are reused (`assertSearchScreenUI`, `assertMenuEmpty`,
`assertShoppingEmpty`, `assertAppearanceSection`).
