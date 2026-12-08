# Structure

## Suites

Each suite has a config at the root of `tests/e2e/` listing its cases and their
order. Configs point at `cases/{feature}/ci/*` so CI gets the retry wrappers;
the originals in the parent directory are what you run locally. Case numbers
restart at 1 in each `cases/{feature}/` directory, so a feature split across
several suites (OCR) gets one directory per suite: `cases/ocr-gallery/`,
`cases/ocr-camera-fr/`, `cases/ocr-fields/`.

```yaml
# settings.yaml
flows:
  - cases/settings/ci/*

executionOrder:
  flowsOrder:
    - '1 - Dark Mode Toggle Flow'
    - '2 - Season Filter Toggle Flow'
```

| Suite                                          | Covers                                                                               |
| ---------------------------------------------- | ------------------------------------------------------------------------------------ |
| `smoke`                                        | Core journeys on the **production dataset** — see [CI](ci.md#production-smoke-build) |
| `app-init`                                     | Launch, onboarding, FAB menu                                                         |
| `back-gestures`                                | System back gesture on every screen, dialog and tab                                  |
| `search` / `search-filters`                    | Search bar behaviour / filter page and chips                                         |
| `recipe-create` / `recipe-edit`                | Manual creation / editing                                                            |
| `recipe-readonly`                              | Read-only recipe screen                                                              |
| `ingredient-dialog`                            | Ingredient dialog interactions                                                       |
| `ocr-gallery` / `ocr-camera-fr` / `ocr-fields` | OCR recipe creation: gallery / camera + French / fields, crop, feedback              |
| `menu` / `shopping`                            | Menu and shopping list                                                               |
| `settings`                                     | Dark mode, language, season filter, default persons                                  |
| `share-import`                                 | Recipe URL / photo shared from Chrome, Safari, Files, Photos                         |
| `tags-db` / `ingredients-db`                   | Tag and ingredient database management                                               |
| `duplicates-*`                                 | Duplicate detection for recipes, tags, ingredients                                   |
| `web` / `web-edge-cases`                       | Website import                                                                       |
| `bulk-import`                                  | Bulk import pipeline                                                                 |
| `locale-fr`                                    | Decimals follow the **device region**, not the language                              |
| `performance`                                  | Flashlight measurement run                                                           |

Adding a suite: create `{suite}.yaml`, list `cases/{feature}/ci/*`, add the
suite to `.github/e2e-suites.json` (flags: see
[CI setup](../../../guides/ci-setup.md#e2e-tests-e2e-maestroyml)).

## Architecture

```
tests/e2e/
├── {suite}.yaml            # suite config
├── cases/{feature}/        # test cases (user journeys)
│   └── ci/                 # retry wrappers used by suite configs
├── flows/{feature}/        # reusable action sequences
├── asserts/{screen}/       # UI verifications, with en/ and fr/ variants
└── assets/                 # OCR images
```

Cases orchestrate, flows act, asserts verify; flow rules are in
[Writing Rules](writing-rules.md). Directory names are lowercase
(`flows/recipe/adding/...`).

## Bundle ID (`appId`)

Every flow declares `appId: 'com.recipedia'`, shared by iOS and Android. Never
change it: Maestro launches by bundle id alone, and only the store build adds
the `.ios` suffix (`resolveIosBundleId` in `app.config.ts`).

## TestID Conventions

Pattern: `{Screen|Component}::{Element}[::{Type|Modifier}]`

```yaml
id: 'SearchScreen::RecipeCards::1' # screen element, indexed
id: 'RecipeTitle::CustomTextInput' # component element with type
id: 'RecipeIngredients::0::QuantityInput::NumericTextInput'
id: 'RecipeValidate-text' # Paper button label child
```

Use the full hierarchy, include the index for list items, append the type when
several elements share a name.

**Paper `Button` labels live on a `-text` child.** The `testID` lands on a
wrapper whose accessibility text is the `accessibilityLabel` prop, not the
visible label. `tapOn` the wrapper id, `assertVisible` the `-text` child:

```yaml
# WRONG — wrapper carries accessibilityLabel, not "Annuler"
- assertVisible:
    { id: 'BulkImportDiscovery::fresh-0::RestoreButton', text: 'Annuler' }
# RIGHT
- assertVisible:
    { id: 'BulkImportDiscovery::fresh-0::RestoreButton-text', text: 'Annuler' }
```

A wrapper `id` + `text` works only when the button has no `accessibilityLabel`.

## Adding Tests

New case in an existing suite:

1. `cases/{feature}/{N}_{name}.yaml` — `name`, `appId`, `tags`, then
   `setupTest.yaml` → actions → assertions.
2. CI wrapper at `cases/{feature}/ci/{N}_{name}.yaml` (see
   [CI Retry Mechanism](ci.md#ci-retry-mechanism)).
3. Add the case `name` to the suite's `executionOrder.flowsOrder`.

Before editing a shared flow, find its callers:

```bash
grep -r "fileName.yaml" tests/e2e --include="*.yaml"
```
