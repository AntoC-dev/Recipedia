# Key invariants

Must hold — violations cause subtle bugs or break CI. UI rules:
[ui-invariants.md](ui-invariants.md).

## Code

- **No `RecipeDatabase.getInstance()` in React components.** Use focused hooks
  (`useRecipes`, `useIngredients`, …). Direct calls bypass
  `useSyncExternalStore` subscriptions → stale UI.
- **No `useCallback`, `useMemo`, `React.memo`.** React Compiler (enabled in
  `app.config.ts`) memoizes; manual memoization interferes with its analysis and
  is dead code.
- **Path aliases, never relative cross-feature imports.**
  `@utils/RecipeDatabase`, `@hooks/useRecipes`,
  `@components/organisms/RecipeImage`, … (defined in `tsconfig.json`).
  `../../utils/RecipeDatabase` across feature boundaries is forbidden.
- **All user-facing strings via i18n.** `useI18n()`; keys in both `en/` and
  `fr/`. No hardcoded English in components.
- **New utility functions outside components need unit tests + TypeDoc.** See
  `CLAUDE.md`.
- **`useScraper()` only in components mounted for scraping.** Consuming it warms
  Pyodide (iOS WebView + ~1 min init). Always-mounted screens (Home FAB) mount
  `UrlRecipeImport` only while its dialog is open.

## Tests

- **Integration tests never mock hooks, DB, or any in-app layer.** Mock only
  irreducible native modules (e.g. `@react-native-ml-kit/text-recognition`,
  `modules/vision-text-recognition`). This is what separates them from unit
  tests.

## Database

- **Schema changes need a migration.** Column without a `PRAGMA`-guarded
  `ALTER TABLE` in `init()` breaks existing installs.
- **Recipe decoding resolves ingredients/tags from in-memory caches, never
  SQL.**
  - Load order in `init()`: `_ingredients`, `_tags` before any recipe decode;
    `_recipes` before menu.
  - Ingredient/tag mutation patches cached recipes in place — never reload all
    recipes from DB.
  - Any new mutation path must leave caches equal to a full reload; asserted for
    every mutation method by the table-driven test in
    `tests/unit/utils/RecipeDatabase.test.tsx`.
- **Bulk validation review never writes to SQLite before Import.** "Add new"
  keeps id-less drafts in review state; `persistDraftMappings` inserts them at
  Import. Undo/skip/leaving the screen leaves the DB untouched.

## OCR parsing

- **No regular expressions in OCR parsing.** Use the `src/utils/TextParsing.ts`
  helpers; persons/time go through `transformOCRInPersons` /
  `transformOCRInTime`.

## Native / privacy

- **Google ML Kit telemetry stays off on Android** (no public opt-out).
  `withMlKitTelemetryDisabled` removes the DataTransport CCT backend → silences
  _every_ SDK logging via CCT. Relies on ML Kit internals: re-check on every ML
  Kit bump.
- **iOS ships no ML Kit.** `expo.autolinking.ios.exclude` (`package.json`) drops
  it; OCR uses Apple Vision (`modules/vision-text-recognition`, iOS 26.0+),
  mapped to ML Kit's result shape.
  - `src/utils/TextRecognizer.ts` is the only place choosing the recognizer.
  - Module uses `RecognizeDocumentsRequest` (`minimumTextHeightFraction` 0);
    returns text-only paragraphs → lines, no geometry.
    `modules/vision-text-recognition/src/recognizeTextWithVision.ts` maps
    paragraphs → blocks, lines → lines. No frames → sideways strip retry never
    runs on iOS.
- **No ingredient quantity scan on iOS.** Vision misses lone digits in narrow
  quantity columns; `canScanIngredientQuantities()` hides the button.
- **GWP-ASan off on Android.** `withGwpAsanDisabled` sets
  `android:gwpAsanMode="never"` in every build. Hermes' vendored Boost.Context
  `make_fcontext` breaks GWP-ASan's frame-pointer stack walker → sampled
  `free()` SIGSEGV (facebook/hermes#2225). Remove once RN ships a fixed Hermes.
