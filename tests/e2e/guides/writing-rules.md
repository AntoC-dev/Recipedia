# Writing Rules

How flows are written in this repo.

## Flakes

**Fix the cause, never absorb it.** No `retry` block inside a case or flow, no
erase-and-retype loop, no sleep: they hide the cause and slow every failure. The
only retry layer is the per-case CI wrapper (see
[CI](ci.md#ci-retry-mechanism)), for infrastructure noise. A loop that acts on a
real condition is not a retry: `repeat ... while` reopens the Android photo
picker until it lists the new photo, because it never refreshes while open.

**No blind swipe.** A `swipe` is a fling: the distance depends on its speed and
on frame timing, so it lands somewhere different on each run. Scroll to the
element the next step needs with `scrollUntilVisible` on its id. A `swipe` stays
only where nothing can be targeted:

- unmounted list rows, swiped from the list id in a
  `repeat ... while: notVisible` loop
  ([Text Input](text-input.md#text-input-rules));
- the end-of-list settle in `flows/scrollToEndTarget.yaml`;
- carousel gestures and `flows/performance/*`, where the gesture is the test;
- drags ([Long-press drag](platforms.md#long-press-drag)).

**Center what you scroll to.** Set `centerElement: true` on every
`scrollUntilVisible` (Maestro's default is `false`). Without it the scroll stops
as soon as the target is found, flush against an edge, often behind the app bar
or `BottomActionButton`, and the next tap or assert on it or its neighbours
flakes. Exceptions, where there is no room to centre: the last half-screen of a
list (`flows/scrollToEndTarget.yaml`) and scrolls back to the top of a list.

**`assertNotVisible` far from the edges.** iOS counts an element clipped under
the app bar or `BottomActionButton` as visible; Android drops it from the
hierarchy. To prove a screen did not open at the top, assert away an element
well outside the viewport (`RecipeImage`), not the one next to the section you
scrolled to.

**System UI: search, or set a timeout.** Out-of-process screens (Settings,
pickers) are slow on CI; a long `scrollUntilVisible` there runs out of its 20s
default. Use the screen's search field when it has one, else an explicit
`timeout`.

## Re-render Barriers

Wait for state, never sleep: assert the typed value before blurring (see
[Text Input](text-input.md#text-input-rules)) and wait for the structural change
after a list-mutating tap.

A tap that writes to the database and then re-groups a list finishes long after
the tap itself, especially on CI. Asserting the new layout immediately catches
the list mid-update — the row shows its new state (checkbox ticked) while still
sitting in its old section. Wait for the _structural_ change, never for the
tapped row's own styling.

```yaml
# Wrong: the assertion races the re-render
- tapOn: { id: 'ShoppingScreen::SectionList::Flour' }
- assertNotVisible:
    { id: 'ShoppingScreen::SectionList::ingredientTypes.baking::SubHeader' }

# Right: the barrier is the row leaving the working list
- tapOn: { id: 'ShoppingScreen::SectionList::Flour' }
- extendedWaitUntil:
    notVisible: { id: 'ShoppingScreen::SectionList::Flour' }
    timeout: 30000
    label: 'Wait for Flour to leave the working list'
```

Pick a barrier the state change actually reaches — the shopping flows show the
three shapes:

- `flows/shopping/markIngredientPurchased.yaml` — the row leaves the working
  list for the collapsed purchased block.
- `flows/shopping/markLastIngredientPurchased.yaml` — buying the last item
  clears the list, which opens the purchased block and keeps the row on screen,
  so the all-done state is the barrier instead.
- `flows/shopping/unmarkIngredientPurchased.yaml` — the row stays visible either
  way, so the returning category header is the barrier.

**Snackbars block taps.** The purchase undo snackbar is anchored over the bottom
of the list, so a tap aimed at a row it covers hits the snackbar instead. Flows
that chain taps wait it out with
`flows/shopping/waitForUndoSnackbarToClear.yaml` rather than dismissing it by
hand.

## Selectors and Steps

- Flows, asserts and cases explain themselves through ids and `label`s: no
  comments in YAML. A step that needs explaining gets a better label, or a line
  in these guides.
- Prefer `id:` over `text:`; combine `id:` + `text:` only for list rows that
  share an id. Never `scrollUntilVisible` on `id` + `text` combined: scroll by
  id, then `assertVisible` id + text.
- Inline `${}` is JavaScript and is fine; no `evalScript` steps to compute
  values. Use an inline fallback instead:
  `text: "${FAT.replace('.', DECIMAL_SEPARATOR || '[.]')} g"`.
- No root `env:` block on a case to feed the tree below it: pass values on the
  `runFlow` call (`runFlow: { file: ..., env: { KEY: value } }`).
- Give every command a `label`: labels are what `maestro.log` shows. Helpers
  echo their `VALUE` in labels, so never pass a secret through them.
- Reuse shared asserts and platform-split flows (see
  [Platforms](platforms.md#shared-platform-split-flows)) instead of inlining.

## Setup

- Every case is independent and starts clean with `flows/setupTest.yaml`
  (`flows/launchFreshApp.yaml`); never `launchApp: clearState: true`.
- Device and environment setup lives in the case, not in the CI workflow or a
  shell script: a local `maestro test cases/<x>.yaml` must reproduce the CI run
  with no flags. Exception: OS noise that races the flow is handled in CI setup
  ([emulator settings](ci.md#emulator-settings-android-ci), [Photos](ocr.md)).
- Guard setup steps so they are idempotent: skip when the device is already in
  the target state.
- Write only the flows a test needs: no "restore" counterpart unless a test
  toggles back.

## Assertions

- New UI on a screen → add its `assertVisible` to the existing assert flows of
  that screen (`asserts/...`), not only to the new case. Grep the screen's
  testID prefix in `asserts/` first.
- Keep explicit, labeled `assertVisible` steps in assert files even when a
  preceding `scrollUntilVisible` already proves visibility: assert files are the
  readable checklist of what a screen renders.
- Assert after the actions under test, not before them. Shape: act (several
  actions, e.g. move up and down), assert the section in edit mode, validate,
  assert the saved read-only version.

## Files

- Never run Prettier on E2E YAML: `.prettierrc` has `singleQuote: true` and
  would flip every double quote. Edit YAML by hand.
- `maestro check-syntax <files>` on every edited flow before a device run
  (`pnpm e2e:check-syntax` for all; CI runs it in the `e2e-syntax` job).
- Validate every new or edited flow live (see [Debugging](debugging.md)).
