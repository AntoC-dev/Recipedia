# Platforms and Geometry

## Shared Platform-Split Flows

When both platforms reach the same goal a different way, the split lives in one
flow and callers use `runFlow`. Keep a block inline only when it is asymmetric
(one OS does something the other lacks).

| Flow                                                        | Env          | Android / iOS                                        |
| ----------------------------------------------------------- | ------------ | ---------------------------------------------------- |
| `flows/dismissModalKeyboard.yaml`                           | —            | `hideKeyboard` / tap `Done`                          |
| `flows/dismissKeyboardVia.yaml`                             | `KEY`        | `hideKeyboard` / tap `${KEY}` (`Search`, `Return`)   |
| `flows/waitForCheckSettle.yaml`                             | `CHECK_TEXT` | no-op / wait 30s for the checked state to animate    |
| `flows/search/commitTypedSearch.yaml`                       | —            | tap `key_pos_ime_action` / tap `Search`              |
| `flows/recipe/adding/ocr/pickImageSource.yaml`              | —            | camera / gallery (simulator has no camera)           |
| `flows/recipe/adding/ocr/validateWithoutCropping.yaml`      | —            | dispatches to the per-OS crop-validate flows         |
| `asserts/recipe/ocr/en/scanQuantitiesButtonByPlatform.yaml` | —            | scan-quantities button + label visible / not offered |
| `flows/navigation/systemBack.yaml`                          | —            | `back` / tap the AppBar back or Cancel button        |
| `flows/navigation/backFromRootTab.yaml`                     | `TAB_ID`     | back to Home / no back button, tab stays selected    |
| `flows/navigation/dismissKeyboardBeforeBack.yaml`           | —            | `back` dismisses the keyboard / no-op                |

### iOS edge swipe-back is not driven

Maestro's iOS `swipe` is a two-point flick without velocity, which the pop
recognizer rejects. `back-gestures` taps the AppBar back or Cancel button on iOS
(dialogs close because the tap lands on their backdrop); the native swipe is
covered by manual testing only.

## Coordinate Anchoring

CI devices differ per platform (see `guides/ci-setup.md`), so a percentage of
the **screen** resolves to a different element on each target and breaks again
on the next device bump. Prefer, in order:

1. **Semantic** — no geometry at all: `scrollUntilVisible` on the target id.
2. **Element-anchored** — bounds come from the element, not the screen.
3. **Screen-percentage** — only when nothing on screen can be anchored to.

```yaml
# 2. Element-anchored
- tapOn:
    id: 'Some::Input::CustomTextInput'
    point: '95%,50%' # percentage of the ELEMENT's box, device-independent
```

A `point` combined with an `id` survives a device bump untouched. Tier-3 sites
must be re-derived when the CI device changes (top content shifts by the
status-bar inset delta, bottom content by the home-indicator inset). Before
falling back to tier 3, check with `inspect_screen` whether the surface exposes
an identifier; native screens often do. Remaining tier-3 sites: the iOS Photos
picker cells, the end-of-list swipe in `flows/scrollToEndTarget.yaml` and
`flows/performance/*` (Android-only).

Cost notes:

- `centerElement: true` (project default, see
  [Writing Rules](writing-rules.md#flakes); Maestro's default is `false`) adds
  up to ~4 swipes plus hierarchy fetches.
- Last elements of a list (less than half a screen after them): no room left to
  centre, use `flows/scrollToEndTarget.yaml` (env `TARGET_ID`). It also lifts
  the target above `BottomActionButton`.
- A `repeat` loop whose `while` is `notVisible` burns the full lookup window on
  the iteration that succeeds: use it for adaptivity only.

### Scrolls must not start on a multiline input

`scrollUntilVisible` swipes from the screen centre. If that lands inside a
multiline `CustomTextInput` whose text overflows, iOS routes the pan to the
inner `UITextView`, the `ScrollView` never moves, and the step reports COMPLETED
with the target unmoved (`nestedScrollEnabled` is Android-only).
`CustomTextInput` sets `scrollEnabled={false}` when multiline so the field grows
instead; keep it that way, and anchor scrolls with `from: { id: ... }` near
large text fields.

### Long-press drag

Maestro has no drag command. A slow element-anchored swipe acts as one: the
first ~200ms stay under the touch slop, so the long press fires, then the swipe
drags. `recipe-edit` case 1 swipes `RecipeTags::1::Chip` LEFT over 15s, the
duration the slow iOS CI simulator needs. The speed scales with the distance to
the screen edge: re-check the duration when the CI device changes.

## iOS Share Sheet

The share sheet runs out of process: its cells report bounds relative to the
sheet, so `tapOn` a cell lands outside it and dismisses the sheet.
`flows/share/iOS/pickRecipediaInShareSheet.yaml` finds Recipedia's slot from its
neighbours (`leftOf`/`rightOf` stay valid in sheet coordinates), then
`tapShareSheetSlot.yaml` taps that slot by screen percentage. The last slot is
always "More", so Recipedia sits in slots 1–3. Each source flow passes its app
row height (`SHARE_ROW_Y`: Safari 76%, Photos 65%). Percentages are calibrated
on the CI simulator model: recalibrate them if CI changes device.
