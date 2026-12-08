# Text Input and Keyboard

## Text Input Rules

`flows/inputText.yaml` (env `TARGET_ID`, `VALUE`) is the base: it types and
asserts the value, without leaving the field. The recipe form (the only screen
with the keyboard toolbar) is filled **in field order in one pass**, chaining
the toolbar between fields instead of closing and reopening the keyboard per
field:

- **Scroll only to reach the first field of a pass, with the keyboard closed**,
  using a plain inline `scrollUntilVisible` (literal `direction`,
  `centerElement`, and a `timeout` only when the default 20s is too short;
  Maestro rejects `direction: ${VAR}` at parse time). Once a field is focused,
  never scroll: the toolbar Next and `KeyboardAwareScrollView` bring the next
  field into view.
- `flows/focusField.yaml` — tap, wait for the keyboard. No scroll.
- `flows/inputAndNext.yaml` — type, then toolbar Next (the next field gains
  focus; the next `inputText` assert is the proof).
- `flows/toolbarNext.yaml` — Next without typing, to hop over a field that keeps
  its value (description, persons, a step title).
- `flows/toolbarPrevious.yaml` — Previous without typing, the mirror of
  `toolbarNext.yaml`.
- `flows/inputAndDone.yaml` — type, then toolbar Done. **Done only on the last
  field of a pass.** It already waits for the keyboard to close, so never follow
  it with `waitForKeyboardDismiss`.
- `flows/replaceText.yaml` — non-empty field: tap at 95% (caret at the end),
  then `flows/replaceFocused.yaml` (clear, check empty, type). Inside a chain
  use `replaceFocused` alone: Next already focused the field with the caret at
  the end, and a second tap can land under the toolbar.
  `flows/replaceAndDone.yaml` is `replaceText` plus the Done.
- `flows/inputAndCommitText.yaml` (also `DISMISS_ID`) — type, then tap a label:
  ingredient names and tags (their dropdown covers the toolbar, #540, so the
  chain stops there and resumes with `focusField`) and screens without the
  toolbar.
- `flows/recipe/addRow.yaml` (`SECTION`: `RecipeIngredients` or
  `RecipePreparation`) — scroll to an add button and tap it. Add **every row up
  front**, keyboard closed (dragging dismisses the keyboard), so a chain never
  needs an add button; Next only reaches rows that already exist.
- Editable ingredient rows have no inline delete: `::ActionsButton` opens a
  Paper menu with `::MoveUpItem` (disabled on the first row), `::MoveDownItem`
  (disabled on the last row), both hidden on a single row, and `::DeleteItem`;
  titles on `::<Item>-title`. Act with
  `flows/recipe/ingredients/moveIngredient.yaml` (`INDEX`, `DIRECTION`: `Up` or
  `Down`) or `deleteIngredientFromRecipe.yaml` (`INDEX`). Recipe edit asserts
  check the menu inline per row (tap, each item with explicit `enabled`), then
  close it with `dismissIngredientActionsMenu.yaml` (`INDEX`: taps the same row
  name input, covered by the menu backdrop).
- `flows/recipe/adding/createTwoIngredientRecipe.yaml` — the one shared fill for
  the Test Recipe family (title, persons, two ingredients, time, one step), all
  values passed as `env`. Opening the form (FAB / add manually, image) and
  validating stay with the caller.

Chain through exact, unique database names with Next (the dropdown hides on an
exact match, so the toolbar stays reachable). An empty or partial name field
opens a dropdown that covers the toolbar (#540): do not hop through it and do
not type a partial name then Next; commit it with a label tap or the iOS Done
key and resume with `focusField` on a field that is still visible.

Next order on the recipe form: title, description, tags (a committed tag is a
chip, but an uncommitted `RecipeTags::List::<n>` input is a stop between the
description and persons), persons, ingredient name/quantity pairs (the unit cell
is text, not a stop), time, step title/content, then the nutrition rows (energy
kcal, kj, fat, saturated fat, carbohydrates, sugars, fiber, protein, salt) and
the portion weight.

```yaml
- runFlow:
    file: '../../focusField.yaml' # adjust relative depth per caller
    env:
      TARGET_ID: 'RecipeTime::NumericTextInput'
    label: 'Focus the time input'
- runFlow:
    file: '../../inputAndDone.yaml'
    env:
      TARGET_ID: 'RecipeTime::NumericTextInput'
      VALUE: '30'
    label: 'Enter the time to prepare'
```

**Assert the typed value before the field is blurred.** `inputText` returns once
the keystrokes are dispatched; on a loaded CI machine a blur (tap elsewhere,
`hideKeyboard`, Done) can land while the last characters are still queued, and
the field commits a partial value (`30` saved as `3`, #525).

**Commit with the toolbar or a label tap, not `pressKey: enter`.** Enter does
not reliably trigger the IME action on Android and inserts a newline in a
multiline input. The dismiss target must be **non-touchable**: the recipe
screens use `keyboardShouldPersistTaps='handled'`, so tapping a plain `Text`
blurs the field, while tapping a button runs its handler and keeps the keyboard
up. Usual targets: `RecipeTime::PrefixText`, `RecipePersons::PrefixText`,
`<NutritionRow>::Text`, `RecipeIngredients::<i>::Unit`.

**Caret mechanics.** `inputText` inserts at the caret, `eraseText` backspaces
before it (50 characters unless `charactersToErase`), and a plain `tapOn` hits
the element centre: `321` typed into a persons field holding `4` commits `4321`.
Place the caret with `tapOn`'s element-relative `point`: `"95%,50%"` end,
`"2%,50%"` start. Never hand-roll `tapOn` + `eraseText` on a field holding more
than a character or two (`replaceFocused.yaml` passes `charactersToErase: 100`
for long OCR titles), and never add a second erase: a field non-empty after an
erase is re-rendered from state; fix that. Pick the helper by intent; all but
`replaceAndDone` leave the field focused:

| Helper                      | Field starts | Ends up holding | Asserts                    |
| --------------------------- | ------------ | --------------- | -------------------------- |
| `flows/inputText.yaml`      | empty        | `VALUE`         | field **is** `VALUE`       |
| `flows/replaceText.yaml`    | non-empty    | `VALUE`         | field **is** `VALUE`       |
| `flows/replaceAndDone.yaml` | non-empty    | `VALUE`         | field **is** `VALUE`       |
| `flows/appendText.yaml`     | non-empty    | old + `VALUE`   | field **contains** `VALUE` |

`VALUE` is both typed and matched as a regex: keep it free of regex
metacharacters.

Fields that start non-empty: persons (seeded from `defaultPersons`, `4` out of
the box), time and persons in OCR mode (`manuallyFill` seeds `0`), and
everything in an editing flow. Fields that start empty: the manual-add form,
freshly added ingredient rows, first-time nutrition values; do not pay
`replaceAndDone.yaml`'s ~4s of Android backspaces there.

Autocomplete fields (`TextInputWithDropDown`) follow the same rules: ingredient
names commit live via `onChangeText`, tags via `onEndEditing` → `onValidate`,
which fires on focus loss.

Suggestions render inline under the field (ingredients: under the whole row) as
`<testID>::AutocompleteList`, rows `<testID>::AutocompleteItem::<name>`, at most
4 visible. The form scrolls a focused field high enough for a full list to clear
the keyboard toolbar, so pick rows with the keyboard up: selecting dismisses it,
while a blur first would commit the typed text. Off-viewport rows are not
mounted: reach them by swiping from the list id in a
`repeat ... while: notVisible` loop. A swipe moves ~6 rows whatever its
duration, so target a row near the end of the list (see
`flows/recipe/adding/manual/en/addAiguillettes.yaml`, `Seafood` tag).

**Multiline inputs are the exception**: Enter is what inserts the newline. Type
each line with `flows/appendText.yaml` (asserts the line landed, does not blur),
insert the newline inline (`pressKey: ENTER` on Android, `tapOn: Return` on
iOS), and blur once at the end —
`flows/recipe/adding/manual/en/addAiguillettes.yaml` is the only such case.

## Keyboard Dismissal

`toolbarDone.yaml` already waits for the keyboard to close. For the other
dismissals (label tap, `hideKeyboard`), wrap them in `waitForAnimationToEnd`
before and after, so Maestro never taps while the keyboard animates.

**Modal dialogs** (ItemDialog, NoteEditDialog, UrlInputDialog): use
`flows/dismissModalKeyboard.yaml`, which holds the split — `hideKeyboard` on
Android, tap the iOS `Done` key (from `returnKeyType="done"`). Do not re-inline
the platform blocks; iOS `pressKey: enter` is flaky on CI simulators.

**Autocomplete, when the flow must pick from the dropdown**: committing the
field fires `onEndEditing` → `onValidate` with the typed text and closes the
dropdown before it can be tapped. `hideKeyboard` (Android only) is the one
dismiss that leaves the field focused, so it is also the only way to reach a
typed-but-unresolved ingredient row — which
`flows/recipe/adding/manual/en/tryAddOnlyImageTitleDescriptionTagPersonIngredient.yaml`
relies on for the "all ingredients known by Recipedia" assertion in
`cases/recipe-create/4_validation_all.yaml`. Everywhere else prefer
`inputAndCommitText.yaml`. iOS autocomplete dismissal is handled case by case.

**Tapping SearchBar without typing**: no keyboard appears on iOS, so guard the
`hideKeyboard` with `when: platform: Android`.

## SearchBar Patterns

While the search bar is focused, the recipe grid
(`SearchScreen::RecipeCards::*`) is **empty**, replaced by the suggestion
dropdown, until `onSubmitEditing` closes it. `pressKey: enter` does not reliably
trigger it on Android.

| Goal                                   | Do                                                                                                                                    |
| -------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------- |
| Open one recipe (top suggestion is it) | Tap `SearchScreen::Suggestions::Item::0`; the filter becomes the full title                                                           |
| Keep exactly the typed text (default)  | `flows/search/commitTypedSearch.yaml`; not `hideKeyboard`, which leaves the dropdown open                                             |
| Clear the search                       | Tap `SearchScreen::SearchBar-clear-icon`, only after typing (always in the hierarchy: never assert it away); clears text and dropdown |
