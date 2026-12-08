# Bulk import pipeline

```
User selects provider (HelloFresh, Quitoque)
        |
        v
BulkImportSettings screen -- provider configuration
        |
        v
BulkImportDiscovery screen
  useDiscoveryWorkflow hook
    BaseRecipeProvider.discoverRecipes()  -- fetches category pages, extracts URLs
        |
        v
  useRecipeScraper hook
    recipe-scraper native module          -- Python scraper extracts structured data
        |
        v
BulkImportValidation screen
  useValidationWorkflow hook
    Phases: initializing → warning → reviewing → importing → complete
    User maps unknown ingredients/tags to existing DB entries or new drafts
        |
        v
  persistDraftMappings()                  -- inserts drafts, writes ids back
  useRecipes.addMultipleRecipes()         -- writes recipes to DB
```

## Providers

- `BaseRecipeProvider` (`src/providers/BaseRecipeProvider.ts`): abstract class
  implementing `RecipeProvider`.
- Concrete (`HelloFreshProvider`, `QuitoqueProvider`) override URL discovery.
  All registered in `ProviderRegistry.ts`.
- Providers only discover URLs. Content extraction = `recipe-scraper` native
  module only.

## Validation phases

| Phase          | Description                                                         |
| -------------- | ------------------------------------------------------------------- |
| `initializing` | Analyse discovered recipes; fuzzy-match ingredients/tags against DB |
| `warning`      | Pre-validation summary of skipped/unrecognized items                |
| `reviewing`    | User maps unknown items; "Add new" = in-memory draft (no id, no DB) |
| `importing`    | Insert drafts once per `normalizeKey`, then batch-write recipes     |
| `complete`     | Summary of imported recipes                                         |
| `error`        | Failure; user goes back, drafts inserted before it stay in the DB   |

## Draft persistence

- Review state holds id-less `TagDraft`/`IngredientDraft` for "Add new";
  undo/skip/leaving drops them, DB untouched.
- `persistDraftMappings` (`src/utils/BatchValidation.ts`) runs at Import: one
  sequential insert per normalized name (first draft wins); every mapping key
  gets the persisted row, then `applyMappingsToRecipes` (each recipe keeps its
  own quantity and note).
- Undo never re-queries the DB (review writes nothing, suggestions stay valid).
  Undoing an "Add new" card drops its draft from other cards' suggestions unless
  another resolved card still maps to it; re-adding a name updates resolved
  cards still holding the older draft.
- Not atomic: a failed insert sets phase `error`; rows inserted before it stay.
